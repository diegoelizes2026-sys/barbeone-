window.BARBEONE_SUPABASE = {
  url: 'https://xokqmhsqvjevfvgjoipy.supabase.co',
  publishableKey: 'sb_publishable_W2E9Y5roGRZpYSBwwGvLFA_fEMM9u_z'
};

// Na tela do painel: visual novo (agenda por profissional) e cadastro pelo servidor.
(() => {
  if (document.body?.dataset.page !== 'auth') return;
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = 'ui-pro.css?v=4.9.0';
  document.head.appendChild(css);
  document.addEventListener('DOMContentLoaded', () => {
    if (!window.BarbeCloud) return;
    ['signup.js?v=4.8.47', 'ui-pro.js?v=4.9.0'].forEach(src => {
      const s = document.createElement('script');
      s.src = src;
      s.async = false;
      document.head.appendChild(s);
    });
  });
})();
