// Supabase Edge Function: handles SyncPay / checkout purchases & automatic refunds
// Writes to auth.users, public.profiles, public.user_plans, and public.webhook_raw_events
// Optional Brevo email notification when BREVO_API_KEY secret is set.
// Deploy: supabase functions deploy payment-webhook --no-verify-jwt

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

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

      // Send password setup email (or Brevo welcome email if configured)
      await admin.auth.resetPasswordForEmail(email);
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
      await admin
        .from('user_plans')
        .upsert(
          {
            user_id: user.id,
            plano_id: planoId,
            status: isRefund ? 'reembolsado' : 'cancelado',
            syncpay_transaction_id: txId,
            updated_at: now.toISOString(),
          },
          { onConflict: 'user_id' }
        );
    } else if (isApproved) {
      const dataFinal =
        planoId === 'vitalicio'
          ? null
          : new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000).toISOString();

      await admin
        .from('user_plans')
        .upsert(
          {
            user_id: user.id,
            plano_id: planoId,
            data_inicio: now.toISOString(),
            data_final: dataFinal,
            status: 'ativo',
            syncpay_transaction_id: txId,
            updated_at: now.toISOString(),
          },
          { onConflict: 'user_id' }
        );

      const brevoKey = Deno.env.get('BREVO_API_KEY');
      if (brevoKey) {
        await fetch('https://api.brevo.com/v3/smtp/email', {
          method: 'POST',
          headers: {
            'api-key': brevoKey,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            sender: { name: 'Sonare', email: Deno.env.get('BREVO_SENDER_EMAIL') || 'no-reply@sonare.app' },
            to: [{ email, name: payload.name || 'Estudante' }],
            subject: 'Seu acesso ao Sonare foi liberado!',
            htmlContent: `<p>Olá ${payload.name || 'Estudante'},</p><p>Seu plano <strong>${
              planoId === 'vitalicio' ? 'Vitalício' : 'Anual'
            }</strong> no <strong>Sonare</strong> está ativo! Use seu e-mail (${email}) e o link enviado para definir sua senha e acessar.</p>`,
          }),
        });
      }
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
