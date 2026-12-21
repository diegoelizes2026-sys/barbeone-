window.BARBEONE_SUPABASE = {
  url: 'https://xokqmhsqvjevfvgjoipy.supabase.co',
  publishableKey: 'sb_publishable_W2E9Y5roGRZpYSBwwGvLFA_fEMM9u_z'
};

// Na tela do painel: visual novo (agenda por profissional) e cadastro pelo servidor.
(() => {
  if (document.body?.dataset.page !== 'auth') return;
  const boot = document.getElementById('apBoot');
  if (boot) {
    const frases = ['Não há melhor propaganda que um trabalho bem feito.', 'Cliente bem atendido sempre volta.', 'Agenda cheia começa com um bom atendimento.', 'Cada corte é o seu cartão de visita.', 'Organização hoje, lucro amanhã.', 'Quem cuida do cliente cuida do próprio negócio.', 'Detalhe faz toda a diferença no resultado.', 'Grandes barbearias são feitas de pequenos cuidados.', 'Atendimento de qualidade não sai de moda.'];
    const p = boot.querySelector('.apb-phrase');
    if (p) p.textContent = frases[Math.floor(Math.random() * frases.length)];
    setTimeout(() => { boot.hidden = true; boot.style.display = 'none'; }, 10000);
  }
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = 'ui-pro.css?v=4.9.35';
  document.head.appendChild(css);
  const css2 = document.createElement('link');
  css2.rel = 'stylesheet';
  css2.href = 'app-mobile.css?v=4.9.35';
  document.head.appendChild(css2);
  document.addEventListener('DOMContentLoaded', () => {
    if (!window.BarbeCloud) return;
    ['signup.js?v=4.8.48', 'ui-pro.js?v=4.9.35', 'app-mobile.js?v=4.9.35'].forEach(src => {
      const s = document.createElement('script');
      s.src = src;
      s.async = false;
      document.head.appendChild(s);
    });
  });
})();
