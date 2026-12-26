// BarbeOne — página pública de agendamento (agendar.html?barbearia=<id>)
(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const cfg = window.BARBEONE_SUPABASE || {};
  const params = new URLSearchParams(location.search);
  const tenantId = params.get('barbearia') || params.get('tenant') || params.get('id') || '';
  const endpoint = cfg.url ? `${String(cfg.url).replace(/\/+$/, '')}/functions/v1/public-booking` : '';
  let info = null;
  const pick = { service: null, pro: null, date: '', time: '' };
  let step = 1, loadingSlots = false, cat = '', slotReq = 0;
  let gallery = [], lightIdx = 0, touchX = null;

  const esc = v => String(v ?? '').replace(/[&<>'"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[ch]));
  const brl = v => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const img = v => /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(String(v || '')) || /^https:\/\//.test(String(v || '')) ? String(v) : '';
  const initial = n => String(n || '?').trim().charAt(0).toUpperCase() || '?';
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const dateLabel = v => v ? new Date(`${v}T12:00:00`).toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' }) : '';
  const digits = v => String(v || '').replace(/\D/g, '');
  const waLink = v => { let n = digits(v); if (n.length < 10) return ''; if (!n.startsWith('55')) n = '55' + n; return `https://wa.me/${n}`; };
  const DAYS = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
  const ICON = {
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M3 21l1.7-4.7A9 9 0 1 1 8 19.6Z"/><path d="M9 9c0 3 3 6 6 6l1.2-1.6-2-1-1 .8a5 5 0 0 1-2.4-2.4l.8-1-1-2Z"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="m5 12 5 5L20 7"/></svg>',
    wifi: '<svg viewBox="0 0 24 24"><path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r=".8"/></svg>',
    car: '<svg viewBox="0 0 24 24"><path d="M5 17h14v-5l-2-5H7l-2 5Z"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/></svg>',
    access: '<svg viewBox="0 0 24 24"><circle cx="12" cy="4.5" r="1.5"/><path d="M6 8h12M12 8v13M8 21l4-7 4 7"/></svg>',
    kid: '<svg viewBox="0 0 24 24"><circle cx="12" cy="6" r="3"/><path d="M8 21v-6l-2-3 3-2h6l3 2-2 3v6"/></svg>',
    snow: '<svg viewBox="0 0 24 24"><path d="M12 2v20M4 6l16 12M20 6 4 18"/></svg>',
    coffee: '<svg viewBox="0 0 24 24"><path d="M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z"/><path d="M17 9h2a2 2 0 0 1 0 4h-2"/></svg>',
    tv: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/></svg>'
  };
  const amenIcon = name => { const n = name.toLowerCase(); return n.includes('wi') ? ICON.wifi : n.includes('estaciona') ? ICON.car : n.includes('acess') ? ICON.access : n.includes('crian') ? ICON.kid : n.includes('ar') && n.includes('cond') ? ICON.snow : n.includes('café') || n.includes('cafe') || n.includes('bebida') ? ICON.coffee : n.includes('tv') || n.includes('game') ? ICON.tv : ICON.check; };

  async function call(action, extra = {}) {
    if (!endpoint || !cfg.publishableKey) throw new Error('Serviço de agendamento indisponível.');
    let response;
    try {
      response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: cfg.publishableKey, Authorization: `Bearer ${cfg.publishableKey}` },
        body: JSON.stringify({ action, tenantId, ...extra }),
        cache: 'no-store'
      });
    } catch (_) { throw new Error('Não foi possível conectar. Verifique sua internet e tente novamente.'); }
    const data = await response.json().catch(() => ({}));
    if (!response.ok || data?.ok === false) throw new Error(data?.error || 'Não foi possível concluir a operação.');
    return data;
  }

  function showError(message) {
    $('#bookingLoading').classList.add('hidden');
    $('#bkPage').classList.add('hidden');
    $('#bookingError').classList.remove('hidden');
    $('#bookingErrorText').textContent = message;
    $$('[data-book]').forEach(b => b.classList.add('hidden'));
  }

  /* ---------- página ---------- */
  const priceHtml = s => s.price == null ? '<span class="bk-price">Sob consulta</span>' : `<span class="bk-price">${s.priceFrom ? '<small>a partir de</small>' : ''}${brl(s.price)}</span>`;
  const icoHtml = (photo, name) => `<div class="bk-ico">${img(photo) ? `<img src="${esc(img(photo))}" alt="" loading="lazy">` : esc(initial(name))}</div>`;
  const svcRow = (s, btn = true) => `<div class="bk-svc" data-svc="${esc(s.id)}">${icoHtml(s.photo || info.tenant.branding?.logoUrl, s.name)}<div class="bk-svc-txt"><b>${esc(s.name)}</b><div class="bk-meta">${priceHtml(s)}<span>${ICON.clock}${s.duration} min</span></div></div>${btn ? '<button class="bk-btn bk-btn-sm" type="button">Agendar</button>' : ''}</div>`;

  function renderBrand() {
    const t = info.tenant, b = t.branding || {}, name = b.displayName || t.name || 'Barbearia';
    if (/^#[0-9a-f]{3,8}$/i.test(b.primaryColor || '')) document.documentElement.style.setProperty('--brand', b.primaryColor);
    if (/^#[0-9a-f]{3,8}$/i.test(b.secondaryColor || '')) document.documentElement.style.setProperty('--brand2', b.secondaryColor);
    $('#bookingName').textContent = name;
    document.title = `Agendar · ${name}`;
    const addr = [t.address, t.city && t.state ? `${t.city} - ${t.state}` : t.city || t.state].filter(Boolean).join(' · ');
    $('#bookingAddress').textContent = addr || 'Agende seu horário online';
    const logo = img(b.logoUrl);
    if (logo) { $('#bookingLogo').src = logo; $('#bookingLogo').classList.remove('hidden'); $('#bookingMark').classList.add('hidden'); }
    else $('#bookingMark').textContent = initial(name);
    gallery = (Array.isArray(t.page?.gallery) ? t.page.gallery : []).filter(u => /^https:\/\/[A-Za-z0-9.-]+\.supabase\.co\/storage\/v1\/object\/public\/[A-Za-z0-9._\-/]+$/.test(String(u))).slice(0, 12);
    if (gallery.length) {
      const shown = gallery.slice(0, 3), extra = gallery.length - shown.length;
      $('#bkHero').className = `bk-hero bk-gal n${shown.length}`;
      $('#bkHero').innerHTML = shown.map((u, i) => `<button type="button" data-gal="${i}" aria-label="Ver foto ${i + 1} de ${gallery.length}"><img src="${esc(u)}" alt="" ${i ? 'loading="lazy"' : ''}>${i === 0 ? `<span class="bk-gal-count">1/${gallery.length}</span>` : ''}${i === shown.length - 1 && extra > 0 ? `<span class="bk-gal-more">+${extra} ${extra === 1 ? 'imagem' : 'imagens'}</span>` : ''}</button>`).join('');
      $$('[data-gal]').forEach(b => b.onclick = () => openLight(Number(b.dataset.gal)));
    } else {
      $('#bkHero').innerHTML = logo ? `<div class="bk-hero-bg" style="background-image:url('${esc(logo)}')"></div><img class="bk-hero-logo" src="${esc(logo)}" alt="">` : `<div class="bk-hero-name">${esc(name)}</div>`;
    }
    // localização
    if (addr) { $('#bkAddrFull').textContent = addr; $('#bkMapLink').href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} ${addr}`)}`; }
    else $('#bkLocation').classList.add('hidden');
    // horários
    const today = new Date(`${info.today}T12:00:00`).getDay();
    const hours = Array.isArray(t.hours) && t.hours.length === 7 ? t.hours : DAYS.map(() => ({ open: t.openTime, close: t.closeTime }));
    const order = [1, 2, 3, 4, 5, 6, 0];
    $('#bkHours').innerHTML = order.map(d => { const h = hours[d]; return `<div class="${d === today ? 'today' : ''}"><span>${DAYS[d]}${d === today ? '<em>Hoje</em>' : ''}</span>${h ? `<span>${esc(h.open)} - ${esc(h.close)}</span>` : '<span class="closed">Fechado</span>'}</div>`; }).join('');
    // dados da página (Configurações › Página de agendamento)
    const pg = t.page || {};
    if (pg.about) { $('#bkAbout').textContent = pg.about; $('#bkAbout').classList.remove('hidden'); }
    if (pg.amenities?.length) { $('#bkAmenList').innerHTML = pg.amenities.map(a => `<div>${amenIcon(a)}<span>${esc(a)}</span></div>`).join(''); $('#bkAmenities').classList.remove('hidden'); }
    if (pg.payments?.length) { $('#bkPay').innerHTML = pg.payments.map(p => `<span>${esc(p)}</span>`).join(''); $('#bkPayCard').classList.remove('hidden'); }
    const ig = String(pg.instagram || '').replace(/[^A-Za-z0-9._]/g, ''), wa = waLink(pg.whatsapp || t.phone);
    const social = [ig ? `<a class="bk-round" href="https://instagram.com/${esc(ig)}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.ig}</a>` : '', wa ? `<a class="bk-round" href="${esc(wa)}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICON.wa}</a>` : ''].join('');
    if (social) { $('#bkSocial').innerHTML = social; $('#bkSocialCard').classList.remove('hidden'); }
    const phones = [...new Set([t.phone, pg.whatsapp].filter(p => digits(p).length >= 10))];
    if (phones.length) {
      $('#bkContact').innerHTML = phones.map(p => `<a class="bk-contact" href="${esc(waLink(p))}" target="_blank" rel="noopener">${ICON.phone}<span>${esc(phoneMask(p))}</span><button type="button" data-copy="${esc(p)}" aria-label="Copiar telefone">${ICON.copy}</button></a>`).join('');
      $('#bkContactCard').classList.remove('hidden');
    }
  }

  function renderTabs() {
    const tabs = [['servicos', 'Serviços'], ['profissionais', 'Profissionais']];
    $('#bkTabs').innerHTML = tabs.map(([k, l], i) => `<button type="button" role="tab" class="${i ? '' : 'on'}" data-tab="${k}">${l}</button>`).join('');
    $$('[data-tab]').forEach(b => b.onclick = () => { $$('[data-tab]').forEach(x => x.classList.toggle('on', x === b)); $$('[data-pane]').forEach(p => p.classList.toggle('hidden', p.dataset.pane !== b.dataset.tab)); });
  }

  function servicesFiltered(q, onlyCat) {
    const term = q.trim().toLowerCase();
    return info.services.filter(s => (!term || s.name.toLowerCase().includes(term)) && (!onlyCat || s.categoryId === onlyCat));
  }
  function renderServices() {
    const list = servicesFiltered($('#bkSearch').value, cat);
    $('#bkServices').innerHTML = list.length ? list.map(s => svcRow(s)).join('') : '<div class="bk-empty">Nenhum serviço encontrado.</div>';
    $$('#bkServices [data-svc]').forEach(r => r.onclick = () => openSheet(r.dataset.svc));
  }
  function renderCats() {
    const cats = info.categories || [];
    if (!cats.length) return;
    $('#bkCats').innerHTML = `<button type="button" class="on" data-cat="">Todos</button>` + cats.map(c => `<button type="button" data-cat="${esc(c.id)}">${esc(c.name)}</button>`).join('');
    $$('[data-cat]').forEach(b => b.onclick = () => { cat = b.dataset.cat; $$('[data-cat]').forEach(x => x.classList.toggle('on', x === b)); renderServices(); });
  }
  function renderFeatured() {
    const feat = info.services.filter(s => img(s.photo)).slice(0, 6);
    if (feat.length < 2) return;
    $('#bkFeatured').innerHTML = feat.map(s => `<button type="button" class="bk-feat" data-svc="${esc(s.id)}">${icoHtml(s.photo, s.name)}<div class="bk-svc-txt"><b>${esc(s.name)}</b><div class="bk-meta">${priceHtml(s)}<span>${ICON.clock}${s.duration} min</span></div></div></button>`).join('');
    $('#bkFeatured').classList.remove('hidden');
    $$('#bkFeatured [data-svc]').forEach(r => r.onclick = () => openSheet(r.dataset.svc));
  }
  function renderPros() {
    $('#bkPros').innerHTML = info.professionals.map(p => `<button type="button" class="bk-pro" data-pro="${esc(p.id)}">${icoHtml(p.photo, p.name)}<b>${esc(p.name)}</b><span class="bk-btn bk-btn-sm">Agendar</span></button>`).join('');
    $$('#bkPros [data-pro]').forEach(b => b.onclick = () => openSheet('', b.dataset.pro));
  }

  /* ---------- galeria em tela cheia ---------- */
  function showLight() { $('#bkLightImg').src = gallery[lightIdx]; $('#bkLightCount').textContent = `${lightIdx + 1} / ${gallery.length}`; const many = gallery.length > 1; $('#bkLightPrev').classList.toggle('hidden', !many); $('#bkLightNext').classList.toggle('hidden', !many); }
  function openLight(i) { if (!gallery.length) return; lightIdx = i; showLight(); $('#bkLight').classList.remove('hidden'); document.body.classList.add('bk-lock'); }
  function closeLight() { $('#bkLight').classList.add('hidden'); if ($('#bkSheet').classList.contains('hidden')) document.body.classList.remove('bk-lock'); }
  function stepLight(d) { if (gallery.length < 2) return; lightIdx = (lightIdx + d + gallery.length) % gallery.length; showLight(); }

  /* ---------- janela de agendamento ---------- */
  const prosFor = s => info.professionals.filter(p => !s || !p.serviceIds?.length || p.serviceIds.includes(s.id));
  const servicesFor = p => info.services.filter(s => !p || !p.serviceIds?.length || p.serviceIds.includes(s.id));

  function openSheet(serviceId = '', proId = '') {
    pick.service = info.services.find(s => s.id === serviceId) || null;
    pick.pro = info.professionals.find(p => p.id === proId) || null;
    pick.date = info.today; pick.time = '';
    if (pick.service && pick.pro && !prosFor(pick.service).includes(pick.pro)) pick.pro = null;
    $('#bkSheet').classList.remove('hidden');
    document.body.classList.add('bk-lock');
    if (!pick.service) goStep(1);
    else if (!pick.pro) { const ps = prosFor(pick.service); if (ps.length === 1) { pick.pro = ps[0]; goStep(3); } else goStep(2); }
    else goStep(3);
  }
  function closeSheet() { $('#bkSheet').classList.add('hidden'); document.body.classList.remove('bk-lock'); }

  function goStep(n) {
    step = n;
    $$('.bk-step').forEach(s => s.classList.toggle('hidden', Number(s.dataset.step) !== n));
    const titles = { 1: 'Escolha o serviço', 2: 'Escolha o profissional', 3: 'Escolha o horário', 4: 'Seus dados', 5: 'Pronto!' };
    $('#bkSheetTitle').textContent = titles[n];
    $('#bkStepLabel').textContent = n <= 4 ? `Passo ${n} de 4` : '';
    $('#bkProgress').style.width = `${Math.min(n, 4) * 25}%`;
    $('#bkBack').disabled = n === 1 || n === 5;
    $('.bk-sheet-body').scrollTop = 0;
    if (n === 1) renderStepServices();
    if (n === 2) renderStepPros();
    if (n === 3) { renderDays(); loadSlots(); }
    if (n === 4) renderSummary();
  }
  function back() {
    if (step === 4) return goStep(3);
    if (step === 3) return goStep(prosFor(pick.service).length > 1 ? 2 : 1);
    if (step === 2) return goStep(1);
  }

  function renderStepServices() {
    const list = servicesFor(pick.pro).filter(s => s.name.toLowerCase().includes($('#bkStepSearch').value.trim().toLowerCase()));
    $('#bkStepServices').innerHTML = list.length ? list.map(s => svcRow(s, false)).join('') : '<div class="bk-empty">Nenhum serviço encontrado.</div>';
    $$('#bkStepServices [data-svc]').forEach(r => r.onclick = () => {
      pick.service = info.services.find(s => s.id === r.dataset.svc);
      if (pick.pro && prosFor(pick.service).includes(pick.pro)) return goStep(3);
      const ps = prosFor(pick.service);
      if (ps.length === 1) { pick.pro = ps[0]; return goStep(3); }
      pick.pro = null; goStep(2);
    });
  }
  function renderStepPros() {
    const list = prosFor(pick.service);
    $('#bkStepPros').innerHTML = list.length ? list.map(p => `<button type="button" class="bk-pro" data-pro="${esc(p.id)}">${icoHtml(p.photo, p.name)}<b>${esc(p.name)}</b></button>`).join('') : '<div class="bk-empty">Nenhum profissional faz este serviço online.</div>';
    $$('#bkStepPros [data-pro]').forEach(b => b.onclick = () => { pick.pro = info.professionals.find(p => p.id === b.dataset.pro); pick.time = ''; goStep(3); });
  }
  function renderDays() {
    const start = new Date(`${info.today}T12:00:00`), days = [];
    for (let i = 0; i < 21; i++) { const d = new Date(start); d.setDate(d.getDate() + i); days.push(d); }
    const sel = new Date(`${pick.date}T12:00:00`);
    const ml = sel.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }); $('#bkMonth').textContent = ml.charAt(0).toUpperCase() + ml.slice(1);
    const inStrip = days.some(d => iso(d) === pick.date);
    const extra = inStrip ? [] : [sel];
    $('#bkDays').innerHTML = [...days, ...extra].map(d => `<button type="button" class="bk-day ${iso(d) === pick.date ? 'on' : ''}" data-day="${iso(d)}"><small>${iso(d) === info.today ? 'Hoje' : d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')}</small><b>${d.getDate()}</b></button>`).join('');
    $$('[data-day]').forEach(b => b.onclick = () => { pick.date = b.dataset.day; pick.time = ''; renderDays(); loadSlots(); });
    const di = $('#bookingDate'); di.min = info.today;
    const max = new Date(start); max.setDate(max.getDate() + 90); di.max = iso(max); di.value = pick.date;
    $('.bk-day.on')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  async function loadSlots() {
    const req = ++slotReq, hint = $('#bookingSlotsHint'), box = $('#bookingSlots');
    box.innerHTML = ''; hint.classList.remove('hidden');
    if (!pick.service || !pick.pro || !pick.date) { hint.textContent = 'Escolha serviço, profissional e dia.'; return; }
    hint.textContent = 'Buscando horários disponíveis...'; loadingSlots = true;
    try {
      const data = await call('availability', { professionalId: pick.pro.id, serviceId: pick.service.id, date: pick.date });
      if (req !== slotReq) return;
      const slots = data.slots || [];
      if (!slots.length) { hint.textContent = 'Não há horários disponíveis nesse dia. Escolha outro dia.'; return; }
      hint.classList.add('hidden');
      box.innerHTML = slots.map(t => `<button type="button" class="bk-slot" data-time="${esc(t)}">${esc(t)}</button>`).join('');
      $$('.bk-slot').forEach(b => b.onclick = () => { pick.time = b.dataset.time; goStep(4); });
    } catch (err) {
      if (req === slotReq) hint.textContent = err?.message || 'Não foi possível carregar os horários.';
    } finally { if (req === slotReq) loadingSlots = false; }
  }
  function renderSummary() {
    const s = pick.service, p = pick.pro;
    $('#bookingSummary').innerHTML = `<b>${esc(s.name)}</b> com <b>${esc(p.name)}</b><br>${esc(dateLabel(pick.date))} às <b>${esc(pick.time)}</b>${s.price == null ? '' : ` · ${s.priceFrom ? 'a partir de ' : ''}${brl(s.price)}`} · ${s.duration} min`;
    $('#bookingFormError').classList.add('hidden');
    setTimeout(() => $('#bookingClientName').focus(), 50);
  }

  function phoneMask(value) {
    const n = digits(value).slice(0, 11);
    if (n.length <= 2) return n;
    if (n.length <= 6) return `(${n.slice(0, 2)}) ${n.slice(2)}`;
    if (n.length <= 10) return `(${n.slice(0, 2)}) ${n.slice(2, 6)}-${n.slice(6)}`;
    return `(${n.slice(0, 2)}) ${n.slice(2, 7)}-${n.slice(7)}`;
  }

  async function submit(event) {
    event.preventDefault();
    if (loadingSlots) return;
    const errorBox = $('#bookingFormError');
    errorBox.classList.add('hidden');
    const data = {
      clientName: $('#bookingClientName').value.trim(),
      clientPhone: $('#bookingClientPhone').value.trim(),
      professionalId: pick.pro?.id || '', serviceId: pick.service?.id || '',
      date: pick.date, time: pick.time,
      notes: $('#bookingNotes').value.trim(),
      whatsappServiceConsent: Boolean($('#bookingWhatsappConsent')?.checked),
      website: $('#bookingWebsite').value
    };
    if (!data.clientName || digits(data.clientPhone).length < 10) {
      errorBox.textContent = 'Preencha seu nome e um WhatsApp válido.';
      errorBox.classList.remove('hidden');
      return;
    }
    const btn = $('#bookingSubmit');
    btn.disabled = true; btn.textContent = 'Confirmando...';
    try {
      const result = await call('create', data);
      const b = result.booking || {};
      $('#bookingSuccessSummary').innerHTML = `
        <div><span>Cliente</span><b>${esc(b.clientName || data.clientName)}</b></div>
        <div><span>Profissional</span><b>${esc(b.professionalName || pick.pro.name)}</b></div>
        <div><span>Serviço</span><b>${esc(b.serviceName || pick.service.name)}</b></div>
        <div><span>Data</span><b>${esc(dateLabel(b.date || data.date))}</b></div>
        <div><span>Horário</span><b>${esc(b.time || data.time)}</b></div>`;
      goStep(5);
    } catch (err) {
      errorBox.textContent = `${err?.message || 'Não foi possível confirmar o agendamento.'} Escolha outro horário.`;
      errorBox.classList.remove('hidden');
    } finally { btn.disabled = false; btn.textContent = 'Confirmar agendamento'; }
  }

  async function init() {
    if (!tenantId) return showError('O link está incompleto. Peça um novo link de agendamento à barbearia.');
    try {
      info = await call('info');
      info.services = info.services || []; info.professionals = info.professionals || [];
      $('#bookingLoading').classList.add('hidden');
      if (!info.professionals.length || !info.services.length) { renderBrand(); return showError('A barbearia ainda não possui profissionais e serviços disponíveis para agendamento online.'); }
      renderBrand(); renderTabs(); renderCats(); renderFeatured(); renderServices(); renderPros();
      $('#bkPage').classList.remove('hidden');
    } catch (err) { showError(err?.message || 'Não foi possível abrir o agendamento.'); }
  }

  $$('[data-book]').forEach(b => b.addEventListener('click', () => info && openSheet()));
  $('#bkSearch').addEventListener('input', renderServices);
  $('#bkStepSearch').addEventListener('input', renderStepServices);
  $('#bkClose').addEventListener('click', closeSheet);
  $('#bkLightClose').addEventListener('click', closeLight);
  $('#bkLightPrev').addEventListener('click', e => { e.stopPropagation(); stepLight(-1); });
  $('#bkLightNext').addEventListener('click', e => { e.stopPropagation(); stepLight(1); });
  $('#bkLight').addEventListener('click', e => { if (e.target === e.currentTarget) closeLight(); });
  $('#bkLight').addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  $('#bkLight').addEventListener('touchend', e => { if (touchX == null) return; const dx = e.changedTouches[0].clientX - touchX; touchX = null; if (Math.abs(dx) > 40) stepLight(dx < 0 ? 1 : -1); });
  document.addEventListener('keydown', e => { if ($('#bkLight').classList.contains('hidden')) return; if (e.key === 'Escape') closeLight(); if (e.key === 'ArrowRight') stepLight(1); if (e.key === 'ArrowLeft') stepLight(-1); });
  $('#bkBack').addEventListener('click', back);
  $('#bkSheet').addEventListener('click', e => { if (e.target === e.currentTarget) closeSheet(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#bkLight').classList.contains('hidden') && !$('#bkSheet').classList.contains('hidden')) closeSheet(); });
  $('#bookingDate').addEventListener('change', e => { if (e.target.value && e.target.value >= info.today) { pick.date = e.target.value; pick.time = ''; renderDays(); loadSlots(); } });
  $('#bookingClientPhone').addEventListener('input', e => { e.target.value = phoneMask(e.target.value); });
  $('#bookingForm').addEventListener('submit', submit);
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-copy]'); if (!c) return;
    e.preventDefault(); e.stopPropagation();
    navigator.clipboard?.writeText(c.dataset.copy).then(() => { c.innerHTML = ICON.check; setTimeout(() => { c.innerHTML = ICON.copy; }, 1500); }).catch(() => {});
  });
  $('#bookingAgain').addEventListener('click', () => {
    $('#bookingNotes').value = '';
    if ($('#bookingWhatsappConsent')) $('#bookingWhatsappConsent').checked = false;
    closeSheet();
  });

  init();
})();
