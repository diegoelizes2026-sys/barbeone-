// BarbeOne — cadastro do dono da barbearia.
// O projeto Supabase tem o cadastro público desligado (é compartilhado com outro site),
// então a conta é criada aqui, no servidor, com limite de tentativas por IP.
import { createClient } from 'npm:@supabase/supabase-js@2.57.4';

const admin = createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '', {
  auth: { persistSession: false, autoRefreshToken: false },
});
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const safe = (v: unknown, max = 200) => String(v ?? '').trim().slice(0, max);
const strong = (s: string) => /[a-z]/.test(s) && /[A-Z]/.test(s) && /\d/.test(s) && /[^A-Za-z0-9]/.test(s) && s.length >= 12 && s.length <= 72;

async function sha256(text: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ ok: false, error: 'Método não permitido.' }, 405);
  try {
    const body = await req.json().catch(() => ({}));
    const name = safe(body?.name, 80);
    const email = safe(body?.email, 200).toLowerCase();
    const password = String(body?.password ?? '');
    if (name.length < 2) return json({ ok: false, error: 'Informe seu nome.' }, 400);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ ok: false, error: 'Informe um e-mail válido.' }, 400);
    if (!strong(password)) return json({ ok: false, error: 'Use pelo menos 12 caracteres, com maiúscula, minúscula, número e símbolo.' }, 400);
    if (body?.termsAccepted !== true) return json({ ok: false, error: 'Aceite os Termos de Uso e a Política de Privacidade.' }, 400);

    const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'sem-ip';
    const { data: allowed, error: guardErr } = await admin.rpc('barbeone_signup_guard', { p_ip_hash: await sha256('barbeone:' + ip) });
    if (guardErr) throw guardErr;
    if (allowed !== true) return json({ ok: false, error: 'Muitas tentativas de cadastro. Tente novamente em 1 hora.' }, 429);

    const now = new Date().toISOString();
    const { data, error } = await admin.auth.admin.createUser({
      email, password, email_confirm: true,
      user_metadata: {
        full_name: name, app: 'BarbeOne', barbeone_account_type: 'owner',
        terms_accepted: true, terms_accepted_at: now, terms_version: '2026-09-23', privacy_version: '2026-09-23',
      },
    });
    if (error || !data?.user) {
      if (/already|registered|exists/i.test(String(error?.message))) {
        return json({ ok: false, error: 'Este e-mail já tem cadastro. Use a aba Entrar ou "Esqueci a senha".' }, 409);
      }
      throw error || new Error('Falha ao criar a conta.');
    }
    return json({ ok: true, userId: data.user.id });
  } catch (err) {
    console.error('barbeone-signup', err);
    return json({ ok: false, error: 'Não foi possível criar a conta agora. Tente novamente.' }, 500);
  }
});
