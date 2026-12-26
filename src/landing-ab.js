// Página de venda: menu fixo que fica branco ao rolar e menu do celular.
(() => {
  const nav = document.getElementById('nav'), tog = document.getElementById('navTog'), links = document.getElementById('navLinks');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const setOpen = open => {
    nav.classList.toggle('open', open);
    tog.setAttribute('aria-expanded', String(open));
    tog.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    tog.querySelector('use').setAttribute('href', open ? '#g-close' : '#g-menu');
  };
  tog?.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  links?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
})();

// Aparecer ao rolar e botão fixo "Testar 7 dias grátis" no celular.
(() => {
  document.documentElement.classList.add('js');
  const els = document.querySelectorAll('.rv');
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0, rootMargin: '0px 0px -40px 0px' }) : null;
  els.forEach(el => io ? io.observe(el) : el.classList.add('in'));
  setTimeout(() => els.forEach(el => el.classList.add('in')), 2500);
  const m = document.getElementById('mcta'), hero = document.querySelector('.hero');
  if (m && hero) addEventListener('scroll', () => m.classList.toggle('on', scrollY > hero.offsetHeight - 80 && innerHeight + scrollY < document.body.scrollHeight - 160), { passive: true });
})();
