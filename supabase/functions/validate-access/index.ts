// Supabase Edge Function: validates buyer email against user_plans
// and sends password-setup link via Brevo API (self-contained for Dashboard or CLI deploy).
// Deploy with Verify JWT = OFF (--no-verify-jwt)

import { createClient, type SupabaseClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

async function sendAccessEmailViaBrevo(params: {
  admin: SupabaseClient;
  email: string;
  name?: string;
  planoId?: 'anual' | 'vitalicio';
  redirectTo?: string;
  mode?: 'welcome' | 'recovery';
}): Promise<{ ok: boolean; status?: number; error?: string }> {
  const {
    admin,
    email,
    name = 'Estudante',
    planoId = 'anual',
    redirectTo,
    mode = 'welcome',
  } = params;
  const brevoKey = Deno.env.get('BREVO_API_KEY');
  if (!brevoKey) {
    return { ok: false, error: 'BREVO_API_KEY not configured' };
  }

  const { data: linkData, error: linkErr } = await admin.auth.admin.generateLink({
    type: 'recovery',
    email,
    options: redirectTo ? { redirectTo } : undefined,
  });

  if (linkErr || !linkData?.properties?.action_link) {
    return {
      ok: false,
      error: linkErr?.message || 'Failed to generate access link',
    };
  }

  const actionLink = linkData.properties.action_link;
  const senderEmail = Deno.env.get('BREVO_SENDER_EMAIL') || 'contato@darlanmarley.com';
  const senderName = Deno.env.get('BREVO_SENDER_NAME') || 'Sonare';
  const planLabel = planoId === 'vitalicio' ? 'Acesso Vitalício' : 'Assinatura Anual';

  const isRecovery = mode === 'recovery';
  const subject = isRecovery
    ? 'Recuperação de senha — Sonare'
    : 'Valide seu acesso e crie sua senha no Sonare';
  const heading = isRecovery ? 'Redefinir sua senha' : 'Bem-vindo ao Sonare!';
  const intro = isRecovery
    ? `Olá <strong>${name}</strong>, recebemos uma solicitação para redefinir a senha da sua conta no <strong>Sonare</strong>.`
    : `Olá <strong>${name}</strong>, seu acesso (${planLabel}) está liberado.`;
  const ctaPrompt = isRecovery
    ? 'Clique no botão abaixo para criar uma nova senha e acessar o aplicativo:'
    : 'Clique no botão abaixo para validar seu acesso, criar sua senha e entrar no aplicativo:';
  const ctaLabel = isRecovery ? 'Criar nova senha' : 'Validar acesso e criar senha';

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': brevoKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sender: { name: senderName, email: senderEmail },
      to: [{ email, name }],
      subject,
      htmlContent: `
        <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px;">
          <h2 style="margin: 0 0 12px; color: #ffffff;">${heading}</h2>
          <p style="margin: 0 0 12px; color: #cbd5e1; font-size: 14px; line-height: 1.5;">
            ${intro}
          </p>
          <p style="margin: 0 0 20px; color: #cbd5e1; font-size: 14px; line-height: 1.5;">
            ${ctaPrompt}
          </p>
          <a href="${actionLink}" style="display: inline-block; padding: 12px 22px; background: #10b981; color: #ffffff; text-decoration: none; border-radius: 10px; font-weight: bold; font-size: 14px;">
            ${ctaLabel}
          </a>
          <p style="margin: 20px 0 0; color: #94a3b8; font-size: 12px;">
            Se o botão não abrir, copie e cole este link no navegador:<br />
            <span style="word-break: break-all; color: #a5b4fc;">${actionLink}</span>
          </p>
        </div>
      `,
    }),
  });

  if (!res.ok) {
    const errBody = await res.text();
    return { ok: false, status: res.status, error: errBody };
  }

  return { ok: true, status: res.status };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { email: rawEmail, redirectTo, mode } = (await req.json()) as {
      email?: string;
      redirectTo?: string;
      mode?: 'welcome' | 'recovery';
    };
    const email = rawEmail?.trim().toLowerCase();

    if (!email) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Informe o e-mail usado na compra.' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const admin = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    let user: { id: string; email?: string; user_metadata?: Record<string, unknown> } | undefined;
    for (let page = 1; page <= 20; page++) {
      const { data: usersData, error: listErr } = await admin.auth.admin.listUsers({
        page,
        perPage: 1000,
      });
      if (listErr) throw listErr;
      user = usersData.users.find((u) => u.email?.toLowerCase() === email);
      if (user || usersData.users.length < 1000) break;
    }
    if (!user) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: 'E-mail não encontrado. Verifique se digitou o mesmo e-mail usado na compra.',
        }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { data: planRow, error: planErr } = await admin
      .from('user_plans')
      .select('plano_id, status, data_final')
      .eq('user_id', user.id)
      .limit(1)
      .maybeSingle();

    if (planErr) throw planErr;

    const isExpired =
      planRow?.plano_id === 'anual' &&
      planRow?.data_final &&
      new Date(planRow.data_final).getTime() < Date.now();

    if (!planRow || planRow.status !== 'ativo' || isExpired) {
      return new Response(
        JSON.stringify({
          ok: false,
          error:
            planRow?.status === 'reembolsado'
              ? 'Este acesso foi reembolsado e está inativo.'
              : 'Nenhuma assinatura ativa encontrada para este e-mail.',
        }),
        { status: 403, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const displayName =
      (user.user_metadata?.display_name as string | undefined) || 'Estudante';

    const brevoResult = await sendAccessEmailViaBrevo({
      admin,
      email,
      name: displayName,
      planoId: planRow.plano_id as 'anual' | 'vitalicio',
      redirectTo,
      mode: mode === 'recovery' ? 'recovery' : 'welcome',
    });

    if (!brevoResult.ok) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: brevoResult.error || 'Erro ao enviar e-mail pela Brevo.',
        }),
        { status: 502, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    return new Response(
      JSON.stringify({
        ok: true,
        plano_id: planRow.plano_id,
        brevo_status: brevoResult.status,
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    const errMsg =
      err instanceof Error
        ? err.message
        : err && typeof err === 'object' && 'message' in err
          ? String((err as { message: unknown }).message)
          : JSON.stringify(err);
    return new Response(
      JSON.stringify({
        ok: false,
        error: errMsg || 'Erro interno ao validar acesso.',
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
