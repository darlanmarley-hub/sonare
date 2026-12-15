import type { SupabaseClient } from 'https://esm.sh/@supabase/supabase-js@2';

interface SendAccessEmailParams {
  admin: SupabaseClient;
  email: string;
  name?: string;
  planoId?: 'anual' | 'vitalicio';
  redirectTo?: string;
}

/**
 * Generates a Supabase recovery/password-setup action link and sends it
 * through the Brevo Transactional Email API.
 */
export async function sendAccessEmailViaBrevo({
  admin,
  email,
  name = 'Estudante',
  planoId = 'anual',
  redirectTo,
}: SendAccessEmailParams): Promise<{ ok: boolean; status?: number; error?: string }> {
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
  const senderEmail = Deno.env.get('BREVO_SENDER_EMAIL') || 'no-reply@sonare.app';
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
