// BarbeOne — diz se a cobrança real está pronta (sem revelar nenhum segredo).
import { MP_TOKEN, MP_WEBHOOK_SECRET, MP_API, cors, json } from '../_shared/mp.ts';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  const token = MP_TOKEN();
  const mode = !token ? 'missing' : token.startsWith('TEST-') ? 'test' : 'production';
  const webhookSecret = Boolean(MP_WEBHOOK_SECRET());
  let apiOk = false;
  if (token) {
    try {
      const r = await fetch(`${MP_API}/users/me`, { headers: { Authorization: `Bearer ${token}` } });
      apiOk = r.ok;
      await r.body?.cancel();
    } catch (_) { apiOk = false; }
  }
  return json({ ready: mode === 'production' && apiOk && webhookSecret, mode, apiOk, webhookSecret });
});
