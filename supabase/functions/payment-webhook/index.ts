import { createClient, type SupabaseClient } from 'https://esm.sh/@supabase/supabase-js@2';

type Lang = 'pt' | 'en' | 'es' | 'it';

interface Payload {
  event?: string; type?: string; currentStatus?: string; status?: string;
  email?: string; name?: string; plan?: string; plano_id?: string;
  lang?: string; language?: string; locale?: string;
  order_id?: string; transaction_id?: string; provider?: string;
  token?: string; hottok?: string;
  client?: { name?: string; email?: string; country?: string };
  customer?: { name?: string; email?: string; country?: string };
  sale?: { id?: string | number; transaction_code?: string; status?: string };
  contract?: { id?: string | number; status?: string };
  product?: { id?: string | number; name?: string };
  offer?: { id?: string | number; name?: string };
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-webhook-secret, x-webhook-token',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

function normalizeLang(raw?: string | null): Lang | null {
  if (!raw) return null;
  const v = raw.trim().toLowerCase();
  if (v === 'en' || v.startsWith('en-') || v.startsWith('en_') || v.includes('english') || v.includes('ingl')) return 'en';
  if (v === 'es' || v.startsWith('es-') || v.startsWith('es_') || v.includes('espa') || v.includes('span')) return 'es';
  if (v === 'it' || v.startsWith('it-') || v.startsWith('it_') || v.includes('ital')) return 'it';
  if (v === 'pt' || v.startsWith('pt-') || v.startsWith('pt_') || v.includes('portug')) return 'pt';
  return null;
}

function resolvePurchaseLang(urlParams: URLSearchParams, payload: Payload): Lang {
  const fromQuery = normalizeLang(urlParams.get('lang') || urlParams.get('language') || urlParams.get('idioma'));
  if (fromQuery) return fromQuery;

  const fromPayload = normalizeLang(payload.lang || payload.language || payload.locale);
  if (fromPayload) return fromPayload;

  const productId = String(payload.product?.id ?? '').trim();
  if (productId) {
    if (productId === Deno.env.get('GREENN_PRODUCT_ID_EN')?.trim()) return 'en';
    if (productId === Deno.env.get('GREENN_PRODUCT_ID_ES')?.trim()) return 'es';
    if (productId === Deno.env.get('GREENN_PRODUCT_ID_IT')?.trim()) return 'it';
    if (productId === Deno.env.get('GREENN_PRODUCT_ID_PT')?.trim()) return 'pt';
  }

  const hintText = `${payload.product?.name ?? ''} ${payload.offer?.name ?? ''}`.toLowerCase();
  if (hintText.includes('[en]') || hintText.includes('english') || hintText.includes('inglês') || hintText.includes('ingles')) return 'en';
  if (hintText.includes('[es]') || hintText.includes('español') || hintText.includes('espanhol') || hintText.includes('spanish')) return 'es';
  if (hintText.includes('[it]') || hintText.includes('italiano') || hintText.includes('italian')) return 'it';

  return 'pt';
}

const WELCOME_EMAIL_COPY: Record<Lang, {
  defaultName: string;
  annualLabel: string;
  lifetimeLabel: string;
  subject: string;
  heading: string;
  confirmed: (name: string, plan: string) => string;
  prompt: string;
  cta: string;
  directLink: string;
}> = {
  pt: {
    defaultName: 'Estudante',
    annualLabel: 'Assinatura Anual',
    lifetimeLabel: 'Acesso Vitalício',
    subject: 'Bem-vindo ao Sonare! Crie sua senha para entrar',
    heading: 'Bem-vindo ao Sonare!',
    confirmed: (name, plan) => `Olá <strong>${name}</strong>, sua compra (${plan}) foi confirmada.`,
    prompt: 'Clique abaixo para criar sua senha e entrar no aplicativo:',
    cta: 'Criar minha senha e acessar',
    directLink: 'Link direto:',
  },
  en: {
    defaultName: 'Student',
    annualLabel: 'Annual Subscription',
    lifetimeLabel: 'Lifetime Access',
    subject: 'Welcome to Sonare! Create your password to sign in',
    heading: 'Welcome to Sonare!',
    confirmed: (name, plan) => `Hi <strong>${name}</strong>, your purchase (${plan}) is confirmed.`,
    prompt: 'Click below to create your password and access the app:',
    cta: 'Create my password & enter',
    directLink: 'Direct link:',
  },
  es: {
    defaultName: 'Estudiante',
    annualLabel: 'Suscripción Anual',
    lifetimeLabel: 'Acceso Vitalicio',
    subject: '¡Bienvenido a Sonare! Crea tu contraseña para entrar',
    heading: '¡Bienvenido a Sonare!',
    confirmed: (name, plan) => `Hola <strong>${name}</strong>, tu compra (${plan}) ha sido confirmada.`,
    prompt: 'Haz clic abajo para crear tu contraseña y entrar en la aplicación:',
    cta: 'Crear mi contraseña y entrar',
    directLink: 'Enlace directo:',
  },
  it: {
    defaultName: 'Studente',
    annualLabel: 'Abbonamento Annuale',
    lifetimeLabel: 'Accesso a Vita',
    subject: 'Benvenuto in Sonare! Crea la tua password per accedere',
    heading: 'Benvenuto in Sonare!',
    confirmed: (name, plan) => `Ciao <strong>${name}</strong>, il tuo acquisto (${plan}) è stato confermato.`,
    prompt: 'Clicca qui sotto per creare la tua password ed entrare nell’app:',
    cta: 'Crea la mia password e accedi',
    directLink: 'Link diretto:',
  },
};

async function sendAccessEmailViaBrevo(
  admin: SupabaseClient,
  email: string,
  name: string,
  planoId: 'anual' | 'vitalicio',
  redirectTo: string,
  lang: Lang
) {
  const brevoKey = Deno.env.get('BREVO_API_KEY');
  if (!brevoKey) return { ok: false, error: 'BREVO_API_KEY not configured' };

  const redirectWithLang = `${redirectTo.replace(/\/$/, '')}/?lang=${lang}`;
  const { data: linkData, error: linkErr } = await admin.auth.admin.generateLink({
    type: 'recovery', email, options: { redirectTo: redirectWithLang },
  });
  const actionLink = linkData?.properties?.action_link;
  if (linkErr || !actionLink) return { ok: false, error: linkErr?.message || 'Failed to generate link' };

  const senderEmail = Deno.env.get('BREVO_SENDER_EMAIL') || 'contato@darlanmarley.com';
  const senderName = Deno.env.get('BREVO_SENDER_NAME') || 'Sonare';
  const copy = WELCOME_EMAIL_COPY[lang];
  const planLabel = planoId === 'vitalicio' ? copy.lifetimeLabel : copy.annualLabel;

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': brevoKey, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      sender: { name: senderName, email: senderEmail },
      to: [{ email, name }],
      subject: copy.subject,
      htmlContent: `<div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;padding:24px;background:#0f172a;color:#f8fafc;border-radius:12px;"><h2 style="margin:0 0 12px;color:#fff;">${copy.heading}</h2><p style="margin:0 0 12px;color:#cbd5e1;font-size:14px;">${copy.confirmed(name, planLabel)}</p><p style="margin:0 0 20px;color:#cbd5e1;font-size:14px;">${copy.prompt}</p><a href="${actionLink}" style="display:inline-block;padding:12px 22px;background:#10b981;color:#fff;text-decoration:none;border-radius:10px;font-weight:bold;font-size:14px;">${copy.cta}</a><p style="margin:20px 0 0;color:#94a3b8;font-size:12px;">${copy.directLink} <span style="word-break:break-all;color:#a5b4fc;">${actionLink}</span></p></div>`,
    }),
  });
  return res.ok ? { ok: true, status: res.status } : { ok: false, status: res.status, error: await res.text() };
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  let rawEventId: string | null = null;
  try {
    const payload = (await req.json()) as Payload;
    const expectedSecret = Deno.env.get('GREENN_WEBHOOK_TOKEN') || Deno.env.get('WEBHOOK_SECRET');
    const urlParams = new URL(req.url).searchParams;
    const incomingSecret =
      req.headers.get('x-webhook-token') || req.headers.get('x-greenn-token') ||
      req.headers.get('x-hottok') || req.headers.get('x-webhook-secret') ||
      req.headers.get('authorization')?.replace(/^Bearer\s+/i, '') ||
      urlParams.get('token') || urlParams.get('secret') || urlParams.get('hottok') ||
      payload.token || payload.hottok;
    if (expectedSecret && incomingSecret !== expectedSecret) return json({ error: 'Unauthorized' }, 401);

    const lang = resolvePurchaseLang(urlParams, payload);
    const copy = WELCOME_EMAIL_COPY[lang];
    const isGreenn = Boolean(payload.client || payload.sale || payload.currentStatus || payload.contract);
    const provider = payload.provider ?? (isGreenn ? 'greenn' : 'webhook');
    const statusSignal = String(payload.currentStatus ?? payload.sale?.status ?? payload.contract?.status ?? payload.status ?? payload.event ?? '').trim();

    const { data: logged } = await admin.from('webhook_raw_events').insert({
      provider, event_type: [payload.event, payload.type, statusSignal, `lang:${lang}`].filter(Boolean).join(' | ') || 'unknown',
      payload, processed: false,
    }).select('id').maybeSingle();
    rawEventId = (logged?.id as string | undefined) ?? null;

    const email = (payload.client?.email ?? payload.customer?.email ?? payload.email ?? '').trim().toLowerCase();
    const customerName = payload.client?.name?.trim() || payload.customer?.name?.trim() || payload.name?.trim() || copy.defaultName;
    if (!email) throw new Error('Missing customer email');

    const s = statusSignal.toLowerCase();
    const isRefund = s.includes('refund') || s.includes('reembols') || s.includes('chargeback') || s.includes('dispute');
    const isCancel = s.includes('cancel') || s.includes('expir');
    const isApproved = !isRefund && !isCancel && (s === 'paid' || s === 'approved' || s === 'completed' || s === 'active' || s === 'ativo' || s.includes('paid'));
    if (!isApproved && !isRefund && !isCancel) {
      if (rawEventId) await admin.from('webhook_raw_events').update({ processed: true }).eq('id', rawEventId);
      return json({ ok: true, ignored_status: statusSignal, lang });
    }

    let user: { id: string; email?: string; user_metadata?: Record<string, unknown> } | undefined;
    for (let page = 1; page <= 20; page++) {
      const { data: usersData, error: listErr } = await admin.auth.admin.listUsers({ page, perPage: 1000 });
      if (listErr) throw listErr;
      user = usersData.users.find((u) => u.email?.toLowerCase() === email);
      if (user || usersData.users.length < 1000) break;
    }

    if (!user && isApproved) {
      const { data: created, error: createErr } = await admin.auth.admin.createUser({
        email, email_confirm: true, user_metadata: { display_name: customerName, language: lang },
      });
      if (createErr) throw createErr;
      user = created.user;
    } else if (user) {
      await admin.auth.admin.updateUserById(user.id, {
        user_metadata: { ...(user.user_metadata ?? {}), display_name: customerName, language: lang },
      });
    }

    if (!user) {
      if (rawEventId) await admin.from('webhook_raw_events').update({ processed: true }).eq('id', rawEventId);
      return json({ ok: true, skipped: 'User not found', lang });
    }

    await admin.from('profiles').upsert(
      { id: user.id, display_name: customerName, language: lang, updated_at: new Date().toISOString() },
      { onConflict: 'id' }
    );

    const lifetimeId = Deno.env.get('GREENN_VITALICIO_PRODUCT_ID')?.trim();
    const hints = `${payload.plano_id ?? ''} ${payload.plan ?? ''} ${payload.product?.name ?? ''} ${payload.offer?.name ?? ''}`.toLowerCase();
    const planoId: 'anual' | 'vitalicio' = (lifetimeId && String(payload.product?.id ?? '') === lifetimeId) || hints.includes('vital') || hints.includes('lifetime') ? 'vitalicio' : 'anual';
    const txId = String(payload.sale?.transaction_code ?? payload.sale?.id ?? payload.contract?.id ?? payload.transaction_id ?? payload.order_id ?? '') || null;

    const { data: existingPlan } = await admin.from('user_plans').select('id').eq('user_id', user.id).limit(1).maybeSingle();
    const now = new Date();
    const planValues = isRefund || isCancel
      ? { user_id: user.id, plano_id: planoId, language: lang, status: isRefund ? 'reembolsado' : 'cancelado', greenn_transaction_id: txId }
      : { user_id: user.id, plano_id: planoId, language: lang, data_inicio: now.toISOString(), data_final: planoId === 'vitalicio' ? null : new Date(now.getTime() + 365 * 86400000).toISOString(), status: 'ativo', greenn_transaction_id: txId };

    const { error: planErr } = existingPlan
      ? await admin.from('user_plans').update(planValues).eq('id', existingPlan.id)
      : await admin.from('user_plans').insert(planValues);
    if (planErr) throw planErr;

    // Store buyer in the dedicated per-language table: buyers_pt, buyers_en, buyers_es, or buyers_it
    const buyerTable = `buyers_${lang}`;
    const buyerRow = isRefund || isCancel
      ? {
          user_id: user.id,
          email,
          display_name: customerName,
          plano_id: planoId,
          status: isRefund ? 'reembolsado' : 'cancelado',
          greenn_transaction_id: txId,
          provider,
          updated_at: now.toISOString(),
        }
      : {
          user_id: user.id,
          email,
          display_name: customerName,
          plano_id: planoId,
          status: 'ativo',
          data_inicio: now.toISOString(),
          data_final: planoId === 'vitalicio' ? null : new Date(now.getTime() + 365 * 86400000).toISOString(),
          greenn_transaction_id: txId,
          provider,
          updated_at: now.toISOString(),
        };

    const { error: buyerErr } = await admin.from(buyerTable).upsert(buyerRow, { onConflict: 'user_id' });
    if (buyerErr) throw buyerErr;

    const brevo = isApproved
      ? await sendAccessEmailViaBrevo(admin, email, customerName, planoId, Deno.env.get('APP_URL') || 'https://sopro-sonare.vercel.app', lang)
      : undefined;

    if (rawEventId) await admin.from('webhook_raw_events').update({ processed: true }).eq('id', rawEventId);
    return json({ ok: true, provider, lang, buyer_table: buyerTable, user_id: user.id, plano_id: planoId, ...(brevo ? { brevo } : { status: planValues.status }) });
  } catch (err) {
    const message = err instanceof Error ? err.message : err && typeof err === 'object' && 'message' in err ? String((err as { message: unknown }).message) : JSON.stringify(err);
    if (rawEventId) await admin.from('webhook_raw_events').update({ error_message: message }).eq('id', rawEventId);
    return json({ error: message }, 500);
  }
});
