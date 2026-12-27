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

// Popup do teste grátis: aparece uma vez (depois de 8 s ou ao rolar metade da página) e não volta por 7 dias depois de fechado.
(() => {
  const pop = document.getElementById('pop');
  if (!pop) return;
  const KEY = 'boPopTrial', WAIT = 7 * 864e5;
  try { if (Date.now() - Number(localStorage.getItem(KEY) || 0) < WAIT) return; } catch (_) {}
  let shown = false, lastFocus = null, timer = null;
  const remember = () => { try { localStorage.setItem(KEY, String(Date.now())); } catch (_) {} };
  const close = () => {
    if (!shown || pop.classList.contains('hidden')) return;
    pop.classList.add('hidden'); document.body.classList.remove('pop-open'); remember();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };
  const open = () => {
    if (shown) return; shown = true; clearTimeout(timer); removeEventListener('scroll', onScroll);
    if (document.getElementById('nav')?.classList.contains('open')) return;
    lastFocus = document.activeElement;
    pop.classList.remove('hidden'); document.body.classList.add('pop-open');
    pop.querySelector('.pop-card')?.focus({ preventScroll: true });
  };
  const onScroll = () => { if (scrollY + innerHeight > document.body.scrollHeight * 0.5) open(); };
  timer = setTimeout(open, 8000);
  addEventListener('scroll', onScroll, { passive: true });
  pop.querySelectorAll('[data-pop-close]').forEach(el => el.addEventListener('click', close));
  pop.querySelectorAll('a').forEach(a => a.addEventListener('click', remember));
  addEventListener('keydown', e => {
    if (pop.classList.contains('hidden')) return;
    if (e.key === 'Escape') return close();
    if (e.key !== 'Tab') return;
    const f = [...pop.querySelectorAll('a,button')].filter(x => x.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  window.boShowPop = open; // usado só em testes
})();
