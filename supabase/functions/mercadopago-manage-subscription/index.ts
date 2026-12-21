// BarbeOne — consultar, pausar, reativar, cancelar ou trocar o plano da assinatura.
import { PLANS, cors, json, mp, makeRef, ownerFromRequest, publicSub, syncTenantFromPreapproval } from '../_shared/mp.ts';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ error: 'Método não permitido.' }, 405);
  try {
    const body = await req.json().catch(() => ({}));
    const action = String(body?.action || 'get');
    if (!['get', 'pause', 'resume', 'cancel', 'change_plan'].includes(action)) return json({ error: 'Ação inválida.' }, 400);

    const who = await ownerFromRequest(req, body?.tenantId ? String(body.tenantId) : undefined);
    if (!who.ok) return who.error;
    const { tenant } = who;
    const subId = tenant.mercadopago_subscription_id;
    if (!subId) {
      if (action === 'get') return json({ subscription: null, appStatus: tenant.subscription_status, plan: tenant.plan });
      return json({ error: 'Nenhuma assinatura encontrada. Escolha um plano primeiro.' }, 404);
    }

    let sub = await mp(`/preapproval/${subId}`);

    if (action === 'pause') {
      if (sub.status !== 'authorized') return json({ error: 'Só é possível pausar uma assinatura ativa.' }, 409);
      sub = await mp(`/preapproval/${subId}`, { method: 'PUT', body: { status: 'paused' } });
    } else if (action === 'resume') {
      if (sub.status !== 'paused') return json({ error: 'A assinatura não está pausada.' }, 409);
      sub = await mp(`/preapproval/${subId}`, { method: 'PUT', body: { status: 'authorized' } });
    } else if (action === 'cancel') {
      if (sub.status === 'cancelled') return json({ error: 'A assinatura já está cancelada.' }, 409);
      sub = await mp(`/preapproval/${subId}`, { method: 'PUT', body: { status: 'cancelled' } });
    } else if (action === 'change_plan') {
      const planCode = String(body?.planCode || '').toLowerCase();
      const plan = PLANS[planCode];
      if (!plan) return json({ error: 'Plano inválido.' }, 400);
      if (sub.status !== 'authorized') return json({ error: 'Só é possível trocar o plano de uma assinatura ativa.' }, 409);
      sub = await mp(`/preapproval/${subId}`, {
        method: 'PUT',
        body: {
          reason: `BarbeOne ${plan.name}`,
          external_reference: makeRef(tenant.id, planCode),
          auto_recurring: { transaction_amount: plan.amount, currency_id: 'BRL' },
        },
      });
    }

    // A resposta do PUT pode vir incompleta: relê antes de gravar.
    if (action !== 'get') sub = await mp(`/preapproval/${subId}`);
    const synced = await syncTenantFromPreapproval(sub, tenant.id);
    return json({ subscription: publicSub(sub), appStatus: synced.appStatus, plan: synced.tenant?.plan ?? tenant.plan });
  } catch (err) {
    console.error('mercadopago-manage-subscription', err);
    return json({ error: (err as Error)?.message || 'Não foi possível atualizar a assinatura.' }, 500);
  }
});
