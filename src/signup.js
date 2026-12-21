// BarbeOne — cadastro do dono pela função de servidor "barbeone-signup".
// O projeto Supabase não aceita cadastro público direto, então a conta é criada
// no servidor e, em seguida, o dono entra e a barbearia é criada.
(() => {
  const cloud = window.BarbeCloud;
  const cfg = window.BARBEONE_SUPABASE || {};
  if (!cloud?.enabled || !cfg.url) return;

  cloud.signUpOwner = async function signUpOwner(name, email, password) {
    if (String(password).length < 8) {
      throw new Error('Use pelo menos 8 caracteres.');
    }
    let response;
    try {
      response = await fetch(`${String(cfg.url).replace(/\/+$/, '')}/functions/v1/barbeone-signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: cfg.publishableKey },
        body: JSON.stringify({ name, email, password, termsAccepted: true }),
        cache: 'no-store'
      });
    } catch (_) {
      throw new Error('Não foi possível conectar ao servidor do BarbeOne. Verifique sua internet e tente novamente.');
    }
    const data = await response.json().catch(() => ({}));
    if (!response.ok || data?.ok === false) throw new Error(data?.error || 'Não foi possível criar a conta.');

    const session = await cloud.signIn(email, password);
    const tenantId = await cloud.ensureOwnerTenant(name);
    return { needsEmailConfirmation: false, user: session?.user || null, tenantId };
  };
})();
