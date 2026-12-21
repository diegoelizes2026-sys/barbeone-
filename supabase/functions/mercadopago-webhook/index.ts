// BarbeOne — recebe os avisos do Mercado Pago e atualiza o plano da barbearia.
// Só aceita avisos assinados com o segredo do webhook; o status é sempre relido na API do Mercado Pago.
import { MP_WEBHOOK_SECRET, json, mp, parseRef, syncTenantFromPreapproval } from '../_shared/mp.ts';

const enc = new TextEncoder();
async function hmacHex(secret: string, msg: string) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(msg));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json({ ok: true });
  const secret = MP_WEBHOOK_SECRET();
  if (!secret) return json({ error: 'webhook não configurado' }, 503);

  const url = new URL(req.url);
  const body = await req.json().catch(() => ({} as any));
  const dataId = String(url.searchParams.get('data.id') || body?.data?.id || '');
  const type = String(url.searchParams.get('type') || body?.type || body?.topic || '');

  const parts = Object.fromEntries(String(req.headers.get('x-signature') || '').split(',').map((p) => p.trim().split('=')));
  const ts = parts.ts || '', v1 = parts.v1 || '';
  const requestId = req.headers.get('x-request-id') || '';
  let manifest = `id:${dataId.toLowerCase()};`;
  if (requestId) manifest += `request-id:${requestId};`;
  manifest += `ts:${ts};`;
  if (!ts || !v1 || !dataId || !safeEqual(await hmacHex(secret, manifest), v1)) return json({ error: 'assinatura inválida' }, 401);

  try {
    let preapprovalId = '';
    if (type === 'subscription_preapproval' || type === 'preapproval') preapprovalId = dataId;
    else if (type === 'subscription_authorized_payment') {
      const pay = await mp(`/authorized_payments/${dataId}`);
      preapprovalId = String(pay?.preapproval_id || '');
    } else return json({ ok: true, ignored: type });
    if (!preapprovalId) return json({ ok: true, ignored: 'sem assinatura' });

    const sub = await mp(`/preapproval/${preapprovalId}`);
    if (!parseRef(sub?.external_reference).tenantId) return json({ ok: true, ignored: 'não é do BarbeOne' });
    const r = await syncTenantFromPreapproval(sub);
    return json({ ok: true, status: r.appStatus });
  } catch (err) {
    console.error('mercadopago-webhook', err);
    return json({ error: 'falha ao processar' }, 500);
  }
});
