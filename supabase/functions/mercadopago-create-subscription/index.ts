// BarbeOne — cria a assinatura no Mercado Pago e devolve o link do checkout.
import { PLANS, admin, cors, json, mp, makeRef, ownerFromRequest } from '../_shared/mp.ts';

const ALLOWED_RETURN = ['barbeone.com.br', 'www.barbeone.com.br'];

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'Método não permitido.' }, 405);
  try {
    const body = await req.json().catch(() => ({}));
    const planCode = String(body?.planCode || '').toLowerCase();
    const plan = PLANS[planCode];
    if (!plan) return json({ error: 'Plano inválido.' }, 400);

    const who = await ownerFromRequest(req, body?.tenantId ? String(body.tenantId) : undefined);
    if (!who.ok) return who.error;
    const { user, tenant } = who;
    if (!user.email) return json({ error: 'Sua conta não tem e-mail para a cobrança.' }, 400);

    let backUrl = 'https://barbeone.com.br/?mercadopago=retorno';
    try { const u = new URL(String(body?.returnUrl || '')); if (u.protocol === 'https:' && ALLOWED_RETURN.includes(u.hostname)) backUrl = u.toString(); } catch (_) { /* usa o padrão */ }

    // Já existe assinatura? Ativa: muda de plano pelo gerenciamento. Pendente: cancela a antiga antes de criar outra.
    if (tenant.mercadopago_subscription_id) {
      const old = await mp(`/preapproval/${tenant.mercadopago_subscription_id}`).catch(() => null);
      if (old?.status === 'authorized' || old?.status === 'paused') {
        return json({ error: 'Você já tem uma assinatura. Use "Gerenciar assinatura" para trocar de plano.' }, 409);
      }
      if (old?.status === 'pending') await mp(`/preapproval/${old.id}`, { method: 'PUT', body: { status: 'cancelled' } }).catch(() => null);
    }

    const sub = await mp('/preapproval', {
      method: 'POST',
      idempotencyKey: crypto.randomUUID(),
      body: {
        reason: `BarbeOne ${plan.name}`,
        external_reference: makeRef(tenant.id, planCode),
        payer_email: user.email,
        back_url: backUrl,
        status: 'pending',
        auto_recurring: { frequency: 1, frequency_type: 'months', transaction_amount: plan.amount, currency_id: 'BRL' },
      },
    });
    if (!sub?.init_point) return json({ error: 'O Mercado Pago não devolveu o link de pagamento.' }, 502);

    await admin.from('tenants').update({
      pending_plan: planCode, billing_provider: 'mercadopago', mercadopago_subscription_id: sub.id,
      billing_last_synced_at: new Date().toISOString(), billing_last_error: null, updated_at: new Date().toISOString(),
    }).eq('id', tenant.id);

    return json({ url: sub.init_point, subscriptionId: sub.id });
  } catch (err) {
    console.error('mercadopago-create-subscription', err);
    return json({ error: (err as Error)?.message || 'Não foi possível criar a assinatura.' }, 500);
  }
});
