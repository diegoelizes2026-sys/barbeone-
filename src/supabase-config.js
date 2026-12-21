window.BARBEONE_SUPABASE = {
  url: 'https://xokqmhsqvjevfvgjoipy.supabase.co',
  publishableKey: 'sb_publishable_W2E9Y5roGRZpYSBwwGvLFA_fEMM9u_z'
};

// Na tela de login, carrega o cadastro pelo servidor depois que cloud.js estiver pronto.
document.addEventListener('DOMContentLoaded', () => {
  if (document.body?.dataset.page !== 'auth' || !window.BarbeCloud) return;
  const s = document.createElement('script');
  s.src = 'signup.js?v=4.8.47';
  document.head.appendChild(s);
});
