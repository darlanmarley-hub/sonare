// Supabase Edge Function: handles Greenn & checkout purchases + automatic refunds
// Self-contained for Dashboard or CLI deploy.
// Deploy with Verify JWT = OFF (--no-verify-jwt)

import { createClient, type SupabaseClient } from 'https://esm.sh/@supabase/supabase-js@2';

interface GreennOrGenericPayload {
  // Greenn fields
  event?: string;
  type?: string;
  currentStatus?: string;
  oldStatus?: string;
  client?: { name?: string; email?: string; phone?: string; document?: string };
  customer?: { name?: string; email?: string };
  sale?: { id?: string | number; transaction_code?: string; status?: string };
  contract?: { id?: string | number; status?: string };
  product?: { id?: string | number; name?: string };
  offer?: { id?: string | number; name?: string };
  // Generic / direct fields
  status?: string;
  email?: string;
  name?: string;
  plan?: string;
  plano_id?: string;
  order_id?: string;
  transaction_id?: string;
  syncpay_transaction_id?: string;
  provider?: string;
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type, x-webhook-secret, x-webhook-token',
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
      subject: 'Bem-vindo ao Sonare! Crie sua senha para entrar',
      htmlContent: `
        <div style="font-family: Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px;">
          <h2 style="margin: 0 0 12px; color: #ffffff;">Bem-vindo ao Sonare!</h2>
          <p style="margin: 0 0 12px; color: #cbd5e1; font-size: 14px; line-height: 1.5;">
            Olá <strong>${name}</strong>, sua compra (${planLabel}) foi confirmada e seu acesso está liberado.
          </p>
          <p style="margin: 0 0 20px; color: #cbd5e1; font-size: 14px; line-height: 1.5;">
            Clique no botão abaixo para criar sua senha e entrar automaticamente no aplicativo:
          </p>
          <a href="${actionLink}" style="display: inline-block; padding: 12px 22px; background: #10b981; color: #ffffff; text-decoration: none; border-radius: 10px; font-weight: bold; font-size: 14px;">
            Criar minha senha e acessar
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
    const payload = (await req.json()) as GreennOrGenericPayload & {
      token?: string;
      hottok?: string;
    };

    const expectedSecret =
      Deno.env.get('GREENN_WEBHOOK_TOKEN') || Deno.env.get('WEBHOOK_SECRET');
    const urlParams = new URL(req.url).searchParams;
    const authHeader = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
    const incomingSecret =
      req.headers.get('x-webhook-token') ||
      req.headers.get('x-greenn-token') ||
      req.headers.get('x-hottok') ||
      req.headers.get('x-webhook-secret') ||
      authHeader ||
      urlParams.get('token') ||
      urlParams.get('secret') ||
      urlParams.get('hottok') ||
      payload.token ||
      payload.hottok;

    if (expectedSecret && incomingSecret !== expectedSecret) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    const isGreenn = Boolean(
      payload.client || payload.sale || payload.currentStatus || payload.contract
    );
    const provider = payload.provider ?? (isGreenn ? 'greenn' : 'webhook');

    const statusSignal = String(
      payload.currentStatus ??
        payload.sale?.status ??
        payload.contract?.status ??
        payload.status ??
        payload.event ??
        ''
    ).trim();
    const rawEventLabel = [payload.event, payload.type, statusSignal]
      .filter(Boolean)
      .join(' | ');

    const { data: loggedEvent } = await admin
      .from('webhook_raw_events')
      .insert({
        provider,
        event_type: rawEventLabel || 'unknown',
        payload,
        processed: false,
      })
      .select('id')
      .maybeSingle();
    rawEventId = (loggedEvent?.id as string | undefined) ?? null;

    const email = (
      payload.client?.email ??
      payload.customer?.email ??
      payload.email ??
      ''
    )
      .trim()
      .toLowerCase();

    const customerName =
      payload.client?.name?.trim() ||
      payload.customer?.name?.trim() ||
      payload.name?.trim() ||
      'Estudante';

    if (!email) {
      throw new Error('Missing customer email');
    }

    const lowerStatus = statusSignal.toLowerCase();
    const isRefund =
      lowerStatus.includes('refund') ||
      lowerStatus.includes('reembols') ||
      lowerStatus.includes('chargeback') ||
      lowerStatus.includes('dispute');
    const isCancel =
      lowerStatus.includes('cancel') || lowerStatus.includes('expir');
    const isApproved =
      !isRefund &&
      !isCancel &&
      (lowerStatus === 'paid' ||
        lowerStatus === 'approved' ||
        lowerStatus === 'completed' ||
        lowerStatus === 'active' ||
        lowerStatus === 'ativo' ||
        lowerStatus.includes('paid'));

    if (!isApproved && !isRefund && !isCancel) {
      if (rawEventId) {
        await admin
          .from('webhook_raw_events')
          .update({ processed: true })
          .eq('id', rawEventId);
      }
      return new Response(
        JSON.stringify({ ok: true, ignored_status: statusSignal }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { data: usersData, error: listErr } = await admin.auth.admin.listUsers();
    if (listErr) throw listErr;

    let user = usersData.users.find((u) => u.email?.toLowerCase() === email);

    if (!user && isApproved) {
      const { data: created, error: createErr } = await admin.auth.admin.createUser({
        email,
        email_confirm: true,
        user_metadata: { display_name: customerName },
      });
      if (createErr) throw createErr;
      user = created.user;

      await admin.from('profiles').upsert(
        {
          id: user.id,
          display_name: customerName,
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

    const lifetimeProductId = Deno.env.get('GREENN_VITALICIO_PRODUCT_ID')?.trim();
    const productIdStr = payload.product?.id ? String(payload.product.id) : '';
    const planHints = `${payload.plano_id ?? ''} ${payload.plan ?? ''} ${
      payload.product?.name ?? ''
    } ${payload.offer?.name ?? ''}`.toLowerCase();

    const planoId: 'anual' | 'vitalicio' =
      (lifetimeProductId && productIdStr === lifetimeProductId) ||
      planHints.includes('vital') ||
      planHints.includes('lifetime')
        ? 'vitalicio'
        : 'anual';

    const txId = String(
      payload.sale?.transaction_code ??
        payload.sale?.id ??
        payload.contract?.id ??
        payload.syncpay_transaction_id ??
        payload.transaction_id ??
        payload.order_id ??
        ''
    ) || null;

    const now = new Date();

    if (isRefund || isCancel) {
      const { data: existingPlan } = await admin
        .from('user_plans')
        .select('id')
        .eq('user_id', user.id)
        .limit(1)
        .maybeSingle();

      const planValues = {
        user_id: user.id,
        plano_id: planoId,
        status: isRefund ? 'reembolsado' : 'cancelado',
        syncpay_transaction_id: txId,
      };

      const { error: planErr } = existingPlan
        ? await admin.from('user_plans').update(planValues).eq('id', existingPlan.id)
        : await admin.from('user_plans').insert(planValues);
      if (planErr) throw planErr;

      if (rawEventId) {
        await admin
          .from('webhook_raw_events')
          .update({ processed: true })
          .eq('id', rawEventId);
      }

      return new Response(
        JSON.stringify({
          ok: true,
          provider,
          user_id: user.id,
          status: planValues.status,
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Approved purchase -> activate plan + send Brevo welcome/password email
    const dataFinal =
      planoId === 'vitalicio'
        ? null
        : new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000).toISOString();

    const { data: existingPlan } = await admin
      .from('user_plans')
      .select('id')
      .eq('user_id', user.id)
      .limit(1)
      .maybeSingle();

    const planValues = {
      user_id: user.id,
      plano_id: planoId,
      data_inicio: now.toISOString(),
      data_final: dataFinal,
      status: 'ativo',
      syncpay_transaction_id: txId,
    };

    const { error: planErr } = existingPlan
      ? await admin.from('user_plans').update(planValues).eq('id', existingPlan.id)
      : await admin.from('user_plans').insert(planValues);
    if (planErr) throw planErr;

    const brevoResult = await sendAccessEmailViaBrevo({
      admin,
      email,
      name: customerName,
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
        provider,
        user_id: user.id,
        plano_id: planoId,
        brevo: brevoResult,
      }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : err && typeof err === 'object' && 'message' in err
        ? String((err as { message: unknown }).message)
        : JSON.stringify(err);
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
