(() => {
  const $ = s => document.querySelector(s);
  const cfg = window.BARBEONE_SUPABASE || {};
  const params = new URLSearchParams(location.search);
  const tenantId = params.get('barbearia') || params.get('tenant') || params.get('id') || '';
  const endpoint = cfg.url ? `${String(cfg.url).replace(/\/+$/, '')}/functions/v1/public-booking` : '';
  let info = null;
  let selectedTime = '';
  let loadingSlots = false;

  const esc = value => String(value ?? '').replace(/[&<>'"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[ch]));
  const brl = value => value == null ? 'Valor sob consulta' : Number(value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const dateLabel = value => value ? new Date(`${value}T12:00:00`).toLocaleDateString('pt-BR', { weekday:'long', day:'2-digit', month:'long' }) : '';

  async function call(action, extra = {}) {
    if (!endpoint || !cfg.publishableKey) throw new Error('Serviço de agendamento indisponível.');
    let response;
    try {
      response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': cfg.publishableKey,
          'Authorization': `Bearer ${cfg.publishableKey}`
        },
        body: JSON.stringify({ action, tenantId, ...extra }),
        cache: 'no-store'
      });
    } catch (_) {
      throw new Error('Não foi possível conectar. Verifique sua internet e tente novamente.');
    }
    const data = await response.json().catch(() => ({}));
    if (!response.ok || data?.ok === false) throw new Error(data?.error || 'Não foi possível concluir a operação.');
    return data;
  }

  function showError(message) {
    $('#bookingLoading').classList.add('hidden');
    $('#bookingForm').classList.add('hidden');
    $('#bookingError').classList.remove('hidden');
    $('#bookingErrorText').textContent = message;
  }

  function setBrand(tenant) {
    const b = tenant.branding || {};
    document.documentElement.style.setProperty('--brand', b.primaryColor || '#1473ff');
    document.documentElement.style.setProperty('--brand2', b.secondaryColor || '#0d5ed7');
    $('#bookingName').textContent = b.displayName || tenant.name || 'Barbearia';
    const address = [tenant.address, tenant.city, tenant.state].filter(Boolean).join(' · ');
    $('#bookingAddress').textContent = address || `Atendimento das ${tenant.openTime} às ${tenant.closeTime}`;
    const logo = $('#bookingLogo'), mark = $('#bookingMark');
    if (b.logoUrl) {
      logo.src = b.logoUrl;
      logo.classList.remove('hidden');
      mark.classList.add('hidden');
    } else {
      mark.textContent = String((b.displayName || tenant.name || 'B').trim().charAt(0) || 'B').toUpperCase();
    }
    document.title = `Agendar · ${b.displayName || tenant.name || 'Barbearia'}`;
  }

  function populate() {
    const pro = $('#bookingProfessional'), service = $('#bookingService');
    pro.innerHTML = '<option value="">Escolha o profissional</option>' + info.professionals.map(p => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('');
    service.innerHTML = '<option value="">Escolha o serviço</option>' + info.services.map(s => `<option value="${esc(s.id)}">${esc(s.name)} · ${brl(s.price)} · ${s.duration} min</option>`).join('');
    const date = $('#bookingDate');
    date.min = info.today;
    const max = new Date(`${info.today}T12:00:00`); max.setDate(max.getDate() + 90);
    date.max = `${max.getFullYear()}-${String(max.getMonth()+1).padStart(2,'0')}-${String(max.getDate()).padStart(2,'0')}`;
    date.value = info.today;
  }

  function selectedProfessional() { return info?.professionals?.find(p => p.id === $('#bookingProfessional').value); }
  function selectedService() { return info?.services?.find(s => s.id === $('#bookingService').value); }

  function updateSummary() {
    const p = selectedProfessional(), s = selectedService(), date = $('#bookingDate').value;
    const summary = $('#bookingSummary');
    if (!p || !s || !date || !selectedTime) {
      summary.classList.add('hidden');
      $('#bookingSubmit').disabled = true;
      return;
    }
    summary.innerHTML = `<b>${esc(s.name)}</b> com <b>${esc(p.name)}</b><br>${esc(dateLabel(date))} às <b>${esc(selectedTime)}</b> · ${brl(s.price)} · ${s.duration} min`;
    summary.classList.remove('hidden');
    $('#bookingSubmit').disabled = false;
  }

  async function loadSlots() {
    const professionalId = $('#bookingProfessional').value;
    const serviceId = $('#bookingService').value;
    const date = $('#bookingDate').value;
    selectedTime = '';
    $('#bookingTime').value = '';
    $('#bookingSlots').innerHTML = '';
    updateSummary();
    if (!professionalId || !serviceId || !date) {
      $('#bookingSlotsHint').classList.remove('hidden');
      $('#bookingSlotsHint').textContent = 'Escolha profissional, serviço e data.';
      return;
    }
    loadingSlots = true;
    $('#bookingSlotsHint').classList.remove('hidden');
    $('#bookingSlotsHint').textContent = 'Buscando horários disponíveis...';
    try {
      const data = await call('availability', { professionalId, serviceId, date });
      const slots = data.slots || [];
      if (!slots.length) {
        $('#bookingSlotsHint').textContent = 'Não há horários disponíveis nessa data. Escolha outro dia.';
        return;
      }
      $('#bookingSlotsHint').classList.add('hidden');
      $('#bookingSlots').innerHTML = slots.map(time => `<button type="button" class="booking-slot" data-time="${esc(time)}">${esc(time)}</button>`).join('');
      document.querySelectorAll('.booking-slot').forEach(btn => btn.addEventListener('click', () => {
        document.querySelectorAll('.booking-slot').forEach(x => x.classList.remove('selected'));
        btn.classList.add('selected');
        selectedTime = btn.dataset.time || '';
        $('#bookingTime').value = selectedTime;
        updateSummary();
      }));
    } catch (err) {
      $('#bookingSlotsHint').classList.remove('hidden');
      $('#bookingSlotsHint').textContent = err?.message || 'Não foi possível carregar os horários.';
    } finally { loadingSlots = false; }
  }

  function phoneMask(value) {
    let n = String(value || '').replace(/\D/g, '').slice(0, 11);
    if (n.length <= 2) return n;
    if (n.length <= 6) return `(${n.slice(0,2)}) ${n.slice(2)}`;
    if (n.length <= 10) return `(${n.slice(0,2)}) ${n.slice(2,6)}-${n.slice(6)}`;
    return `(${n.slice(0,2)}) ${n.slice(2,7)}-${n.slice(7)}`;
  }

  async function submit(event) {
    event.preventDefault();
    if (loadingSlots) return;
    const errorBox = $('#bookingFormError');
    errorBox.classList.add('hidden');
    const data = {
      clientName: $('#bookingClientName').value.trim(),
      clientPhone: $('#bookingClientPhone').value.trim(),
      professionalId: $('#bookingProfessional').value,
      serviceId: $('#bookingService').value,
      date: $('#bookingDate').value,
      time: selectedTime,
      notes: $('#bookingNotes').value.trim(),
      whatsappServiceConsent: Boolean($('#bookingWhatsappConsent')?.checked),
      website: $('#bookingWebsite').value
    };
    if (!data.clientName || data.clientPhone.replace(/\D/g,'').length < 10 || !data.professionalId || !data.serviceId || !data.date || !data.time) {
      errorBox.textContent = 'Preencha nome, WhatsApp, profissional, serviço, data e horário.';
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
        <div><span>Profissional</span><b>${esc(b.professionalName || selectedProfessional()?.name || '')}</b></div>
        <div><span>Serviço</span><b>${esc(b.serviceName || selectedService()?.name || '')}</b></div>
        <div><span>Data</span><b>${esc(dateLabel(b.date || data.date))}</b></div>
        <div><span>Horário</span><b>${esc(b.time || data.time)}</b></div>`;
      $('#bookingForm').classList.add('hidden');
      $('#bookingSuccess').classList.remove('hidden');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      errorBox.textContent = err?.message || 'Não foi possível confirmar o agendamento.';
      errorBox.classList.remove('hidden');
      await loadSlots();
    } finally {
      btn.textContent = 'Confirmar agendamento';
      updateSummary();
    }
  }

  async function init() {
    if (!tenantId) return showError('O link está incompleto. Peça um novo link de agendamento à barbearia.');
    try {
      info = await call('info');
      setBrand(info.tenant);
      populate();
      $('#bookingLoading').classList.add('hidden');
      if (!info.professionals?.length || !info.services?.length) return showError('A barbearia ainda não possui profissionais e serviços disponíveis para agendamento online.');
      $('#bookingForm').classList.remove('hidden');
    } catch (err) { showError(err?.message || 'Não foi possível abrir o agendamento.'); }
  }

  function filterServices() {
    const p = selectedProfessional(), ids = Array.isArray(p?.serviceIds) ? p.serviceIds : [], sel = $('#bookingService'), cur = sel.value;
    const list = info.services.filter(s => !ids.length || ids.includes(s.id));
    sel.innerHTML = '<option value="">Escolha o serviço</option>' + list.map(s => `<option value="${esc(s.id)}">${esc(s.name)} · ${brl(s.price)} · ${s.duration} min</option>`).join('');
    if (list.some(s => s.id === cur)) sel.value = cur;
  }
  $('#bookingProfessional').addEventListener('change', filterServices);
  $('#bookingProfessional').addEventListener('change', loadSlots);
  $('#bookingService').addEventListener('change', loadSlots);
  $('#bookingDate').addEventListener('change', loadSlots);
  $('#bookingClientPhone').addEventListener('input', e => { e.target.value = phoneMask(e.target.value); });
  $('#bookingForm').addEventListener('submit', submit);
  $('#bookingAgain').addEventListener('click', () => {
    $('#bookingSuccess').classList.add('hidden');
    $('#bookingForm').classList.remove('hidden');
    selectedTime = '';
    $('#bookingTime').value = '';
    $('#bookingNotes').value = '';
    if ($('#bookingWhatsappConsent')) $('#bookingWhatsappConsent').checked = false;
    $('#bookingFormError').classList.add('hidden');
    loadSlots();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  init();
})();
