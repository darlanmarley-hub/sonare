// Supabase Edge Function: handles SyncPay / checkout purchases & automatic refunds
// Self-contained for Dashboard or CLI deploy.
// Deploy with Verify JWT = OFF (--no-verify-jwt)

import { createClient, type SupabaseClient } from 'https://esm.sh/@supabase/supabase-js@2';

interface WebhookPayload {
  event?: string;
  status?: string;
  email?: string;
  name?: string;
  plan?: 'anual' | 'vitalicio' | 'annual' | 'lifetime' | string;
  plano_id?: 'anual' | 'vitalicio' | string;
  order_id?: string;
  transaction_id?: string;
  syncpay_transaction_id?: string;
  provider?: string;
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-webhook-secret',
};

async function sendAccessEmailViaBrevo(params: {
  admin: SupabaseClient;
  email: string;
  name?: string;
  planoId?: 'anual' | 'vitalicio';
  redirectTo?: string;
}): Promise<{ ok: boolean; status?: number; error?: string }> {
  const { admin, email, name = 'Estudante', planoId = 'anual', redirectTo } = params;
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

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': brevoKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sender: { name: senderName, email: senderEmail },
      to: [{ email, name }],
      subject: 'Valide seu acesso e crie sua senha no Sonare',
      htmlContent: `
        <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px;">
          <h2 style="margin: 0 0 12px; color: #ffffff;">Bem-vindo ao Sonare!</h2>
          <p style="margin: 0 0 12px; color: #cbd5e1; font-size: 14px; line-height: 1.5;">
            Olá <strong>${name}</strong>, seu acesso (${planLabel}) está liberado.
          </p>
          <p style="margin: 0 0 20px; color: #cbd5e1; font-size: 14px; line-height: 1.5;">
            Clique no botão abaixo para validar seu acesso, criar sua senha e entrar no aplicativo:
          </p>
          <a href="${actionLink}" style="display: inline-block; padding: 12px 22px; background: #10b981; color: #ffffff; text-decoration: none; border-radius: 10px; font-weight: bold; font-size: 14px;">
            Validar acesso e criar senha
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

  const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const admin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  let rawEventId: string | null = null;

  try {
    const webhookSecret = Deno.env.get('WEBHOOK_SECRET');
    const incomingSecret =
      req.headers.get('x-webhook-secret') ||
      new URL(req.url).searchParams.get('secret');

    if (webhookSecret && incomingSecret !== webhookSecret) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const payload = (await req.json()) as WebhookPayload;
    const rawEvent = `${payload.event ?? ''} ${payload.status ?? ''}`.trim();

    const { data: loggedEvent } = await admin
      .from('webhook_raw_events')
      .insert({
        provider: payload.provider ?? 'syncpay',
        event_type: rawEvent || 'unknown',
        payload,
        processed: false,
      })
      .select('id')
      .maybeSingle();
    rawEventId = (loggedEvent?.id as string | undefined) ?? null;

    const email = payload.email?.trim().toLowerCase();
    if (!email) {
      throw new Error('Missing customer email');
    }

    const lowerEvent = rawEvent.toLowerCase();
    const isRefund =
      lowerEvent.includes('refund') ||
      lowerEvent.includes('reembols') ||
      lowerEvent.includes('chargeback') ||
      lowerEvent.includes('dispute');
    const isCancel = lowerEvent.includes('cancel');
    const isApproved =
      !isRefund &&
      !isCancel &&
      (lowerEvent.includes('paid') ||
        lowerEvent.includes('approved') ||
        lowerEvent.includes('completed') ||
        lowerEvent.includes('ativo') ||
        lowerEvent.includes('active'));

    const { data: usersData, error: listErr } = await admin.auth.admin.listUsers();
    if (listErr) throw listErr;

    let user = usersData.users.find((u) => u.email?.toLowerCase() === email);

    if (!user && isApproved) {
      const { data: created, error: createErr } = await admin.auth.admin.createUser({
        email,
        email_confirm: true,
        user_metadata: { display_name: payload.name || 'Estudante' },
      });
      if (createErr) throw createErr;
      user = created.user;

      await admin.from('profiles').upsert(
        {
          id: user.id,
          display_name: payload.name || 'Estudante',
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'id' }
      );
    }

    if (!user) {
      if (rawEventId) {
        await admin
          .from('webhook_raw_events')
          .update({ processed: true })
          .eq('id', rawEventId);
      }
      return new Response(JSON.stringify({ ok: true, skipped: 'User not found' }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const rawPlan = String(payload.plano_id ?? payload.plan ?? '').toLowerCase();
    const planoId: 'anual' | 'vitalicio' =
      rawPlan.includes('vital') || rawPlan === 'lifetime' ? 'vitalicio' : 'anual';

    const txId =
      payload.syncpay_transaction_id ?? payload.transaction_id ?? payload.order_id ?? null;
    const now = new Date();

    if (isRefund || isCancel) {
      const { data: existingPlan } = await admin
        .from('user_plans')
        .select('id')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      const planValues = {
        user_id: user.id,
        plano_id: planoId,
        status: isRefund ? 'reembolsado' : 'cancelado',
        syncpay_transaction_id: txId,
        updated_at: now.toISOString(),
      };

      const { error: planErr } = existingPlan
        ? await admin.from('user_plans').update(planValues).eq('id', existingPlan.id)
        : await admin.from('user_plans').insert(planValues);
      if (planErr) throw planErr;
    } else if (isApproved) {
      const dataFinal =
        planoId === 'vitalicio'
          ? null
          : new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000).toISOString();

      const { data: existingPlan } = await admin
        .from('user_plans')
        .select('id')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      const planValues = {
        user_id: user.id,
        plano_id: planoId,
        data_inicio: now.toISOString(),
        data_final: dataFinal,
        status: 'ativo',
        syncpay_transaction_id: txId,
        updated_at: now.toISOString(),
      };

      const { error: planErr } = existingPlan
        ? await admin.from('user_plans').update(planValues).eq('id', existingPlan.id)
        : await admin.from('user_plans').insert(planValues);
      if (planErr) throw planErr;

      const brevoResult = await sendAccessEmailViaBrevo({
        admin,
        email,
        name: payload.name || 'Estudante',
        planoId,
        redirectTo: Deno.env.get('APP_URL') || 'https://sopro-sonare.vercel.app',
      });

      if (rawEventId) {
        await admin
          .from('webhook_raw_events')
          .update({ processed: true })
          .eq('id', rawEventId);
      }

      return new Response(
        JSON.stringify({
          ok: true,
          user_id: user.id,
          plano_id: planoId,
          brevo: brevoResult,
        }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    if (rawEventId) {
      await admin
        .from('webhook_raw_events')
        .update({ processed: true })
        .eq('id', rawEventId);
    }

    return new Response(
      JSON.stringify({ ok: true, user_id: user.id, plano_id: planoId }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Internal error';
    if (rawEventId) {
      await admin
        .from('webhook_raw_events')
        .update({ error_message: message })
        .eq('id', rawEventId);
    }
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
