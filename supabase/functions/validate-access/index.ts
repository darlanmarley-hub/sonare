// Supabase Edge Function: validates buyer email against user_plans
// and sends password-setup link via Brevo API.
// Deploy: supabase functions deploy validate-access --no-verify-jwt

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { sendAccessEmailViaBrevo } from '../_shared/brevo.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { email: rawEmail, redirectTo } = (await req.json()) as {
      email?: string;
      redirectTo?: string;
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

    const { data: usersData, error: listErr } = await admin.auth.admin.listUsers();
    if (listErr) throw listErr;

    const user = usersData.users.find((u) => u.email?.toLowerCase() === email);
    if (!user) {
      return new Response(
        JSON.stringify({
          ok: false,
          error: 'E-mail não encontrado. Verifique se digitou o mesmo e-mail usado na compra.',
        }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const { data: planRow } = await admin
      .from('user_plans')
      .select('plano_id, status, data_final')
      .eq('user_id', user.id)
      .maybeSingle();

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
    return new Response(
      JSON.stringify({
        ok: false,
        error: err instanceof Error ? err.message : 'Erro interno ao validar acesso.',
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
