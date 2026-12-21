// BarbeOne — peças comuns da cobrança pelo Mercado Pago.
// Os segredos têm nomes próprios do BarbeOne porque este projeto do Supabase é
// compartilhado com outro sistema que também usa Mercado Pago.
import { createClient } from 'npm:@supabase/supabase-js@2.57.4';

export const MP_TOKEN = () => (Deno.env.get('BARBEONE_MP_ACCESS_TOKEN') ?? '').trim();
export const MP_WEBHOOK_SECRET = () => (Deno.env.get('BARBEONE_MP_WEBHOOK_SECRET') ?? '').trim();
export const MP_API = 'https://api.mercadopago.com';

export const PLANS: Record<string, { name: string; amount: number }> = {
  start: { name: 'Start', amount: 49.99 },
  pro: { name: 'Pro', amount: 89.99 },
  business: { name: 'Business', amount: 129.99 },
};

export const admin = createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '', {
  auth: { persistSession: false, autoRefreshToken: false },
});

export const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
export const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

export async function mp(path: string, init: { method?: string; body?: unknown; idempotencyKey?: string } = {}) {
  const token = MP_TOKEN();
  if (!token) throw new Error('A cobrança ainda não está configurada (credencial do Mercado Pago ausente).');
  const headers: Record<string, string> = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
  if (init.idempotencyKey) headers['X-Idempotency-Key'] = init.idempotencyKey;
  const res = await fetch(MP_API + path, { method: init.method || 'GET', headers, body: init.body ? JSON.stringify(init.body) : undefined });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    console.error('mercadopago', path, res.status, JSON.stringify(data).slice(0, 500));
    const msg = String((data as any)?.message || (data as any)?.error || `Mercado Pago respondeu ${res.status}`);
    throw new Error(msg);
  }
  return data as any;
}

// Quem chamou e de qual barbearia é dono.
export async function ownerFromRequest(req: Request, wantedTenant?: string) {
  const token = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').trim();
  const { data: auth, error } = await admin.auth.getUser(token);
  if (error || !auth?.user) return { ok: false as const, error: json({ error: 'Sua sessão expirou. Entre novamente no BarbeOne.' }, 401) };
  let q = admin.from('tenant_members').select('tenant_id').eq('user_id', auth.user.id).eq('role', 'owner').eq('active', true);
  if (wantedTenant) q = q.eq('tenant_id', wantedTenant);
  const { data: rows } = await q.order('created_at', { ascending: true }).limit(1);
  const tenantId = rows?.[0]?.tenant_id as string | undefined;
  if (!tenantId) return { ok: false as const, error: json({ error: 'Somente o dono da barbearia pode gerenciar a assinatura.' }, 403) };
  const { data: tenant } = await admin.from('tenants').select('*').eq('id', tenantId).maybeSingle();
  if (!tenant) return { ok: false as const, error: json({ error: 'Barbearia não encontrada.' }, 404) };
  return { ok: true as const, user: auth.user, tenant };
}

// external_reference = "<tenantId>:<plano>"
export const makeRef = (tenantId: string, plan: string) => `${tenantId}:${plan}`;
export const parseRef = (ref: unknown) => {
  const [tenantId, plan] = String(ref || '').split(':');
  const okId = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(tenantId || '');
  return { tenantId: okId ? tenantId : '', plan: PLANS[plan] ? plan : '' };
};

// Traduz o status do Mercado Pago para o BarbeOne e grava na barbearia.
export async function syncTenantFromPreapproval(sub: any, expectTenantId?: string) {
  const { tenantId, plan } = parseRef(sub?.external_reference);
  if (!tenantId || (expectTenantId && tenantId !== expectTenantId)) throw new Error('Assinatura não pertence a esta barbearia.');
  const { data: tenant } = await admin.from('tenants').select('*').eq('id', tenantId).maybeSingle();
  if (!tenant) return { tenant: null, appStatus: null, ignored: true };
  // Só a assinatura registrada na barbearia muda o plano (evita uma assinatura antiga sobrescrever a atual).
  if (tenant.mercadopago_subscription_id && tenant.mercadopago_subscription_id !== sub.id) {
    return { tenant, appStatus: tenant.subscription_status, ignored: true };
  }
  const st = String(sub?.status || '');
  const next = sub?.next_payment_date || null;
  const patch: Record<string, unknown> = {
    billing_provider: 'mercadopago',
    mercadopago_subscription_id: sub.id,
    billing_last_synced_at: new Date().toISOString(),
    billing_last_error: null,
    updated_at: new Date().toISOString(),
  };
  if (st === 'authorized') {
    patch.subscription_status = 'active';
    if (plan) patch.plan = plan;
    patch.pending_plan = null;
    if (next) patch.subscription_current_period_end = next;
  } else if (st === 'paused') {
    patch.subscription_status = 'blocked';
  } else if (st === 'cancelled' || st === 'canceled') {
    // Quem cancela continua usando até o fim do período já pago.
    const end = tenant.subscription_current_period_end ? new Date(tenant.subscription_current_period_end) : null;
    if (tenant.subscription_status === 'active' && end && end.getTime() > Date.now()) {
      const trialEnd = tenant.trial_ends_at ? new Date(tenant.trial_ends_at) : null;
      if (!trialEnd || trialEnd < end) patch.trial_ends_at = end.toISOString();
    }
    patch.subscription_status = 'cancelled';
    patch.pending_plan = null;
  } else if (st === 'pending') {
    if (plan) patch.pending_plan = plan;
  }
  const { data: updated, error } = await admin.from('tenants').update(patch).eq('id', tenantId).select('*').maybeSingle();
  if (error) throw error;
  return { tenant: updated, appStatus: updated?.subscription_status };
}

export const publicSub = (s: any) => ({
  id: s?.id,
  status: s?.status,
  amount: s?.auto_recurring?.transaction_amount ?? null,
  nextPaymentDate: s?.next_payment_date ?? null,
  payerEmail: s?.payer_email || null,
  reason: s?.reason || null,
});
