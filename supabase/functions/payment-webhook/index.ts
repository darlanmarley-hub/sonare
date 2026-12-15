// Supabase Edge Function: handles checkout purchase & automatic refund webhooks
// Supports annual ('annual') and lifetime ('lifetime') plans.
// Deploy with: supabase functions deploy payment-webhook --no-verify-jwt
// Required secrets: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, WEBHOOK_SECRET

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

interface WebhookPayload {
  event?: string; // e.g. 'order.paid' | 'order.refunded' | 'subscription.canceled'
  status?: string; // e.g. 'paid' | 'approved' | 'refunded' | 'chargeback' | 'canceled'
  email?: string;
  name?: string;
  plan?: 'annual' | 'lifetime' | string;
  order_id?: string;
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
    const email = payload.email?.trim().toLowerCase();
    if (!email) {
      return new Response(JSON.stringify({ error: 'Missing customer email' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const admin = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const rawEvent = `${payload.event ?? ''} ${payload.status ?? ''}`.toLowerCase();
    const isRefund =
      rawEvent.includes('refund') ||
      rawEvent.includes('reembolso') ||
      rawEvent.includes('chargeback') ||
      rawEvent.includes('dispute');
    const isCancel = rawEvent.includes('cancel');
    const isApproved =
      !isRefund &&
      !isCancel &&
      (rawEvent.includes('paid') ||
        rawEvent.includes('approved') ||
        rawEvent.includes('completed') ||
        rawEvent.includes('active'));

    // Find existing user by email or create on approved purchase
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

      // Send password setup / recovery email automatically so customer can log in
      await admin.auth.resetPasswordForEmail(email);
    }

    if (!user) {
      return new Response(JSON.stringify({ ok: true, skipped: 'User not found' }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const planType: 'annual' | 'lifetime' =
      String(payload.plan ?? '').toLowerCase().includes('vital') ||
      String(payload.plan ?? '').toLowerCase() === 'lifetime'
        ? 'lifetime'
        : 'annual';

    const now = new Date();

    if (isRefund || isCancel) {
      await admin
        .from('user_subscriptions')
        .upsert(
          {
            user_id: user.id,
            plan_type: planType,
            status: isRefund ? 'refunded' : 'canceled',
            provider: payload.provider ?? 'webhook',
            external_order_id: payload.order_id ?? null,
            refunded_at: isRefund ? now.toISOString() : null,
            updated_at: now.toISOString(),
          },
          { onConflict: 'user_id' }
        );
    } else if (isApproved) {
      const expiresAt =
        planType === 'lifetime'
          ? null
          : new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000).toISOString();

      await admin
        .from('user_subscriptions')
        .upsert(
          {
            user_id: user.id,
            plan_type: planType,
            status: 'active',
            provider: payload.provider ?? 'webhook',
            external_order_id: payload.order_id ?? null,
            starts_at: now.toISOString(),
            expires_at: expiresAt,
            refunded_at: null,
            updated_at: now.toISOString(),
          },
          { onConflict: 'user_id' }
        );
    }

    return new Response(
      JSON.stringify({ ok: true, user_id: user.id, plan_type: planType }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Internal error' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
