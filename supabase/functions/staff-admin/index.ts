// BarbeOne — o dono cria ou altera o login de um colaborador (barbeiro, caixa, gerente).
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
const strong = (s: string) => /[a-z]/.test(s) && /[A-Z]/.test(s) && /\d/.test(s) && /[^A-Za-z0-9]/.test(s) && s.length >= 12;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ ok: false, error: 'Método não permitido.' }, 405);
  try {
    const token = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').trim();
    const { data: auth, error: authErr } = await admin.auth.getUser(token);
    if (authErr || !auth?.user) return json({ ok: false, error: 'Sua sessão expirou. Entre novamente no BarbeOne.' }, 401);
    const caller = auth.user;

    const body = await req.json().catch(() => ({}));
    const tenantId = safe(body?.tenantId, 60);
    const professionalId = safe(body?.professionalId, 120);
    const fullName = safe(body?.fullName, 120);
    const email = safe(body?.email, 200).toLowerCase();
    const password = String(body?.password ?? '');
    const role = ['manager', 'cashier', 'barber'].includes(String(body?.role)) ? String(body.role) : 'barber';
    const active = body?.active !== false;
    if (!tenantId || !professionalId) return json({ ok: false, error: 'Profissional não identificado.' }, 400);

    const { data: me } = await admin.from('tenant_members').select('role')
      .eq('tenant_id', tenantId).eq('user_id', caller.id).eq('active', true).maybeSingle();
    if (me?.role !== 'owner') return json({ ok: false, error: 'Somente o dono pode administrar acessos.' }, 403);

    const { data: tenant } = await admin.from('tenants').select('subscription_status,trial_ends_at').eq('id', tenantId).maybeSingle();
    const ok = String(tenant?.subscription_status || '').toLowerCase() === 'active' || (tenant?.trial_ends_at && new Date(tenant.trial_ends_at).getTime() > Date.now());
    if (!ok) return json({ ok: false, error: 'Seu teste gratuito terminou. Assine um plano para continuar.' }, 402);

    if (password && !strong(password)) return json({ ok: false, error: 'Use pelo menos 12 caracteres, com maiúscula, minúscula, número e símbolo.' }, 400);

    const { data: existing } = await admin.from('tenant_members').select('user_id,role')
      .eq('tenant_id', tenantId).eq('professional_id', professionalId).maybeSingle();

    let userId = existing?.user_id as string | undefined;
    if (userId) {
      if (existing?.role === 'owner') return json({ ok: false, error: 'Este acesso é do dono.' }, 400);
      const patch: Record<string, unknown> = { user_metadata: { full_name: fullName, app: 'BarbeOne' } };
      if (password) patch.password = password;
      if (email) patch.email = email;
      const { error } = await admin.auth.admin.updateUserById(userId, patch);
      if (error) return json({ ok: false, error: /already|registered|exists/i.test(error.message) ? 'Este e-mail já está em uso.' : error.message }, 400);
    } else {
      if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return json({ ok: false, error: 'Informe um e-mail válido para o acesso.' }, 400);
      if (!password) return json({ ok: false, error: 'Defina uma senha para o primeiro acesso.' }, 400);
      // Nunca assume uma conta que já existe: isso trocaria a senha de outra pessoa.
      const { data: created, error } = await admin.auth.admin.createUser({
        email, password, email_confirm: true, user_metadata: { full_name: fullName, app: 'BarbeOne', barbeone_account_type: 'staff' },
      });
      if (error || !created?.user) {
        const msg = /already|registered|exists/i.test(String(error?.message)) ? 'Este e-mail já tem cadastro. Use outro e-mail para o colaborador.' : String(error?.message || 'Falha ao criar o acesso.');
        return json({ ok: false, error: msg }, 400);
      }
      userId = created.user.id;
    }

    await admin.from('profiles').upsert({ user_id: userId, full_name: fullName, updated_at: new Date().toISOString() }, { onConflict: 'user_id' });
    const { error: memErr } = await admin.from('tenant_members').upsert({
      tenant_id: tenantId, user_id: userId, role, professional_id: professionalId, active, updated_at: new Date().toISOString(),
    }, { onConflict: 'tenant_id,user_id' });
    if (memErr) return json({ ok: false, error: memErr.message }, 400);

    return json({ ok: true, userId });
  } catch (err) {
    console.error('staff-admin', err);
    return json({ ok: false, error: 'Erro ao administrar o acesso. Tente novamente.' }, 500);
  }
});
