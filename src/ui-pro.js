/**
 * BarbeOne — visual profissional (agenda em colunas por profissional, ícones do menu e marca).
 * Carregado depois dos módulos js/*.js: as funções declaradas aqui substituem as da agenda antiga.
 */
const AP_ICONS={
 calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 calendarCheck:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4"/>',
 user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
 receipt:'<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8M8 11h8M8 15h5"/>',
 cash:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
 chart:'<path d="M3 3v18h18"/><path d="M8 17v-6M13 17V7M18 17v-4"/>',
 scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/>',
 bottle:'<path d="M10 2h4v3l2 3v12a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8l2-3z"/><path d="M8 12h8"/>',
 box:'<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>',
 trendDown:'<path d="m22 17-8.5-8.5-5 5L2 7"/><path d="M16 17h6v-6"/>',
 trendUp:'<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
 percent:'<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
 target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
 report:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 18v-2M12 18v-4M16 18v-6"/>',
 bot:'<rect x="3" y="8" width="18" height="12" rx="3"/><path d="M12 8V4M9 4h6"/><circle cx="9" cy="14" r="1"/><circle cx="15" cy="14" r="1"/>',
 bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
 gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
 tag:'<path d="M12 2H2v10l9.3 9.3a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4Z"/><circle cx="7" cy="7" r="1.5"/>',
 star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2-6.2 3.2L7 14.2 2 9.3l6.9-1z"/>',
 ticket:'<path d="M2 9a3 3 0 0 0 0 6v3a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3a3 3 0 0 0 0-6V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2M13 17v2M13 11v2"/>',
 repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
 mail:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
 megaphone:'<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
 smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
 pie:'<path d="M21.2 15.9A10 10 0 1 1 8 2.8"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
 wallet:'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
 card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
 headset:'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
 settings:'<path d="M12.2 2h-.4a2 2 0 0 0-2 2v.2a2 2 0 0 1-1 1.7l-.4.3a2 2 0 0 1-2 0l-.2-.1a2 2 0 0 0-2.7.7l-.2.4a2 2 0 0 0 .7 2.7l.2.1a2 2 0 0 1 1 1.7v.5a2 2 0 0 1-1 1.7l-.2.1a2 2 0 0 0-.7 2.7l.2.4a2 2 0 0 0 2.7.7l.2-.1a2 2 0 0 1 2 0l.4.3a2 2 0 0 1 1 1.7v.2a2 2 0 0 0 2 2h.4a2 2 0 0 0 2-2v-.2a2 2 0 0 1 1-1.7l.4-.3a2 2 0 0 1 2 0l.2.1a2 2 0 0 0 2.7-.7l.2-.4a2 2 0 0 0-.7-2.7l-.2-.1a2 2 0 0 1-1-1.7v-.5a2 2 0 0 1 1-1.7l.2-.1a2 2 0 0 0 .7-2.7l-.2-.4a2 2 0 0 0-2.7-.7l-.2.1a2 2 0 0 1-2 0l-.4-.3a2 2 0 0 1-1-1.7V4a2 2 0 0 0-2-2Z"/><circle cx="12" cy="12" r="3"/>',
 clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
 check:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>',
 lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
 refresh:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
 link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
 left:'<path d="m15 18-6-6 6-6"/>',
 right:'<path d="m9 18 6-6-6-6"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
 info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
 hourglass:'<path d="M5 22h14M5 2h14M17 22v-4.2a2 2 0 0 0-.6-1.4L12 12l-4.4 4.4a2 2 0 0 0-.6 1.4V22M7 2v4.2a2 2 0 0 0 .6 1.4L12 12l4.4-4.4a2 2 0 0 0 .6-1.4V2"/>',
 whatsapp:'<path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>'
};
function apIcon(name,cls=''){return `<svg class="ap-ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${AP_ICONS[name]||AP_ICONS.info}</svg>`}

/* ---------- menu e marca ---------- */
const AP_NAV_ICONS={agenda:'calendar',clientes:'users',comandas:'receipt',caixa:'cash',dashboard:'chart',profissionais:'users',servicos:'scissors',produtos:'bottle',estoque:'box',despesas:'trendDown',comissoes:'percent',metas:'target',relatorios:'report','ia-recepcionista':'bot',lembretes:'bell',pacotes:'gift',categorias:'tag',clube:'star',cupons:'ticket',assinaturas:'repeat',mensagens:'mail',promocoes:'megaphone',satisfacao:'smile',analitico:'pie',crescimento:'trendUp',folha:'wallet',planos:'card',suporte:'headset',configuracoes:'settings'};
if(typeof NAV!=='undefined')NAV.forEach(item=>{if(AP_NAV_ICONS[item[0]])item[1]=apIcon(AP_NAV_ICONS[item[0]])});
function apBrandWordmark(){document.querySelectorAll('.brand > span, .barbeone-fixed-row strong, .logo > span').forEach(el=>{if(el.textContent.trim()==='BarbeOne'&&!el.querySelector('.bo-one'))el.innerHTML='Barbe<span class="bo-one">One</span>'})}

/* ---------- agenda ---------- */
const AP_ROW=32,AP_STEP=15;
function apCap(s){return s?s.charAt(0).toUpperCase()+s.slice(1):s}
function apLongDate(iso){return apCap(new Date(iso+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}
function apNowMin(){const d=new Date();return d.getHours()*60+d.getMinutes()}
function apInitials(name){return String(name||'?').trim().split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0]).join('').toUpperCase()||'?'}
function apHue(s){let h=0;for(const ch of String(s||''))h=(h*31+ch.charCodeAt(0))%360;return h}
function apStatus(a){
 if(a.status==='cancelled')return {key:'cancelled',label:'Cancelado',icon:'x'};
 if(a.status==='noshow')return {key:'noshow',label:'Não compareceu',icon:'x'};
 if(a.status==='done')return {key:'done',label:'Concluído',icon:'check'};
 const order=(tenant().orders||[]).find(o=>o.appointmentId===a.id);
 if(order&&orderState(order)==='closed')return {key:'done',label:'Concluído',icon:'check'};
 if(a.type==='walkin')return {key:'walkin',label:'Encaixe',icon:'bolt'};
 if(appointmentConfirmationStatus(a)==='confirmed')return {key:'confirmed',label:'Confirmado',icon:'calendarCheck'};
 return {key:'pending',label:'Pendente',icon:'calendar'};
}
function apWhatsLink(phone){const n=typeof normalizePhone==='function'?normalizePhone(phone):String(phone||'').replace(/\D/g,'');if(n.length<10)return '';return `https://wa.me/${n.length<=11?'55'+n:n}`}
function apProStatus(p,list,date,open,close){
 const t=tenant();
 if(date!==todayISO()){const n=list.filter(a=>a.professionalId===p.id&&a.status!=='cancelled').length;return {cls:'muted',label:`${n} agendamento${n===1?'':'s'}`}}
 const now=apNowMin();
 if(now<open||now>=close)return {cls:'muted',label:'Fora do expediente'};
 if((t.blockedSlots||[]).some(b=>b.professionalId===p.id&&b.date===date&&now>=timeToMin(b.start)&&now<timeToMin(b.end)))return {cls:'muted',label:'Bloqueado'};
 if(list.some(a=>a.professionalId===p.id&&!['cancelled','noshow','done'].includes(a.status)&&now>=timeToMin(a.time)&&now<timeToMin(a.time)+serviceDuration(a.serviceId)))return {cls:'busy',label:'Em atendimento'};
 return {cls:'ok',label:'Disponível'};
}

function renderAgenda(){
 const t=tenant(),barber=isBarber(),allPros=barber?t.professionals.filter(p=>p.id===actor().professionalId&&p.active!==false):t.professionals.filter(p=>p.active!==false),date=state.agendaDate;
 if(barber)state.agendaProfessionalFilter=actor().professionalId;
 const proFilter=state.agendaProfessionalFilter||'',catFilter=state.agendaCategoryFilter||'';
 const pros=proFilter?allPros.filter(p=>p.id===proFilter):allPros;
 const list=t.appointments.filter(a=>a.date===date&&(!barber||a.professionalId===actor().professionalId)&&(!proFilter||a.professionalId===proFilter)&&(!catFilter||t.services.find(s=>s.id===a.serviceId)?.categoryId===catFilter));
 const active=list.filter(a=>a.status!=='cancelled');
 const confirmed=active.filter(a=>a.status==='done'||appointmentConfirmationStatus(a)==='confirmed').length;
 const pending=active.filter(a=>a.status==='scheduled'&&appointmentConfirmationStatus(a)!=='confirmed').length;
 const view=state.agendaView||'day';
 const cats=t.serviceCategories||[];
 const tools=`<div class="ap-icon-tools">${canCreateAppointment()?`<button class="ap-icon-btn" id="refreshAgendaCloud" title="Atualizar agenda" aria-label="Atualizar agenda">${apIcon('refresh')}</button><button class="ap-icon-btn" id="agendaReminders" title="Lembretes" aria-label="Lembretes">${apIcon('bell')}</button>`:''}${isOwner()&&t.settings?.allowOnlineBooking?`<button class="ap-icon-btn" id="copyOnlineBooking" title="Copiar link de agendamento online" aria-label="Copiar link de agendamento online">${apIcon('link')}</button>`:''}</div>`;
 const createBtns=canCreateAppointment()?`<button class="ap-btn ap-btn-walkin" id="newWalkIn">${apIcon('plus')}Encaixe</button><button class="ap-btn ap-btn-primary" id="newAppointment">${apIcon('plus')}Agendamento</button>`:'';
 $('#content').innerHTML=`${barber?'<div class="access-banner"><div><b>Minha agenda</b><span>Você vê somente seus horários. Clique no atendimento para abrir a comanda.</span></div></div>':''}
 <div class="ap-toolbar">
  <div class="ap-nav">
   <button class="ap-square" id="prevDay" aria-label="Dia anterior">${apIcon('left')}</button>
   <button class="ap-square" id="nextDay" aria-label="Próximo dia">${apIcon('right')}</button>
   <button class="ap-btn ap-btn-light" id="agendaToday">Hoje</button>
   <div class="ap-date-wrap">
    <button class="ap-date" id="agendaDatePick" type="button">${apIcon('calendar')}<span><b>${apLongDate(date)}</b><small>${active.length} atendimento${active.length===1?'':'s'} · ${confirmed} confirmado${confirmed===1?'':'s'} · ${pending} pendente${pending===1?'':'s'}</small></span></button>
    <input class="ap-date-native" id="agendaDate" type="date" value="${date}" aria-label="Escolher data" tabindex="-1">
   </div>
  </div>
  <div class="ap-tools">
   <div class="ap-seg" role="tablist"><button class="${view==='day'?'on':''}" data-agenda-view="day">Dia</button><button class="${view==='week'?'on':''}" data-agenda-view="week">Semana</button><button class="${view==='month'?'on':''}" data-agenda-view="month">Mês</button></div>
   ${!barber?`<select id="agendaProFilter" class="ap-select" aria-label="Profissional"><option value="">${allPros.length} profissiona${allPros.length===1?'l':'is'}</option>${allPros.map(p=>`<option value="${p.id}" ${proFilter===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}</select>`:''}
   ${cats.length?`<select id="agendaCatFilter" class="ap-select" aria-label="Categoria"><option value="">Todas as categorias</option>${cats.map(c=>`<option value="${c.id}" ${catFilter===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select>`:''}
   ${tools}${createBtns}
  </div>
 </div>
 <div class="ap-layout ${barber?'ap-no-side':''}"><section class="ap-main">${!pros.length?`<div class="ap-empty">${apIcon('users')}<strong>${barber?'Seu acesso não está ligado a um profissional ativo':'Cadastre sua equipe primeiro'}</strong><span>${barber?'Peça ao proprietário para revisar seu cadastro.':'A agenda mostra uma coluna para cada profissional ativo.'}</span>${!barber?'<button class="ap-btn ap-btn-primary" data-route="profissionais">Cadastrar profissional</button>':''}</div>`:view==='day'?agendaGrid(pros,list):view==='week'?agendaWeek(pros):agendaMonth(pros)}</section>${!barber?agendaSidePanel():''}</div>`;
 $('#refreshAgendaCloud')?.addEventListener('click',async()=>{const btn=$('#refreshAgendaCloud');if(btn){btn.disabled=true;btn.classList.add('spin')}try{const total=await refreshAppointmentsFromCloud(false);renderAgenda();const dayCount=(tenant().appointments||[]).filter(a=>a.date===state.agendaDate).length;toast(`Agenda atualizada: ${dayCount} agendamento(s) neste dia · ${total} no total.`)}catch(err){console.error('Falha ao atualizar agenda:',err);toast(`Erro ao atualizar agenda: ${String(err?.message||err).slice(0,140)}`)}finally{if(btn){btn.disabled=false;btn.classList.remove('spin')}}});
 $('#newAppointment')?.addEventListener('click',()=>appointmentModal());$('#newWalkIn')?.addEventListener('click',()=>walkInModal());$('#agendaReminders')?.addEventListener('click',()=>routeTo('lembretes'));
 $('#copyOnlineBooking')?.addEventListener('click',async()=>{const link=onlineBookingLink();try{await navigator.clipboard.writeText(link);toast('Link de agendamento copiado.')}catch(_){prompt('Copie o link de agendamento:',link)}});
 const goDate=async v=>{state.agendaDate=v||todayISO();if(CLOUD_MODE&&typeof refreshAppointmentsFromCloud==='function')await refreshAppointmentsFromCloud(false);renderAgenda()};
 $('#agendaDate').onchange=e=>goDate(e.target.value);
 $('#agendaDatePick').onclick=()=>{const i=$('#agendaDate');try{i.showPicker()}catch(_){i.focus();i.click()}};
 $('#prevDay').onclick=()=>moveAgenda(view==='week'?-7:-1);$('#nextDay').onclick=()=>moveAgenda(view==='week'?7:1);$('#agendaToday').onclick=()=>goDate(todayISO());
 $$('[data-agenda-view]').forEach(b=>b.onclick=()=>{state.agendaView=b.dataset.agendaView;renderAgenda()});
 $('#agendaProFilter')?.addEventListener('change',e=>{state.agendaProfessionalFilter=e.target.value;renderAgenda()});$('#agendaCatFilter')?.addEventListener('change',e=>{state.agendaCategoryFilter=e.target.value;renderAgenda()});
 $$('#content [data-route]').forEach(b=>b.onclick=()=>routeTo(b.dataset.route));
 $$('[data-ap-month]').forEach(b=>b.onclick=()=>{const d=new Date(state.agendaDate+'T12:00:00'),day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+Number(b.dataset.apMonth));const last=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();d.setDate(Math.min(day,last));goDate(`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`)});
 $('#freeSlotsBtn')?.addEventListener('click',apFreeSlotsModal);
 $$('[data-ap-wa]').forEach(a=>a.addEventListener('click',e=>e.stopPropagation()));
 bindAgendaInteractions();if(typeof bindAgendaCashQuickPanel==='function')bindAgendaCashQuickPanel();
 apScrollToNow();apBrandWordmark();
}

function apRange(list,pros){
 const t=tenant(),open=timeToMin(t.openTime||'08:00'),close=timeToMin(t.closeTime||'20:00');
 let first=open,last=close;
 list.filter(a=>pros.some(p=>p.id===a.professionalId)).forEach(a=>{const s=timeToMin(a.time);first=Math.min(first,s);last=Math.max(last,s+serviceDuration(a.serviceId))});
 const start=Math.max(0,Math.floor((first-60)/60)*60),end=Math.min(1440,Math.ceil((last+60)/60)*60);
 return {open,close,start,end};
}
function agendaGrid(pros,list){
 const t=tenant(),date=state.agendaDate,{open,close,start,end}=apRange(list,pros),rows=Math.max(1,(end-start)/AP_STEP),height=rows*AP_ROW;
 const times=[];for(let m=start;m<end;m+=AP_STEP)times.push(m);
 const y=m=>((m-start)/AP_STEP)*AP_ROW;
 const isToday=date===todayISO(),now=apNowMin(),showNow=isToday&&now>=start&&now<end;
 const timeCol=`<div class="ap-times" style="height:${height}px">${times.map(m=>`<div class="ap-time ${m%60===0?'hour':''}" style="top:${y(m)}px">${minToTime(m)}</div>`).join('')}${showNow?`<div class="ap-now-pill" style="top:${y(now)}px">${minToTime(now)}</div>`:''}</div>`;
 const cols=pros.map(p=>{
  const blocks=(t.blockedSlots||[]).filter(b=>b.professionalId===p.id&&b.date===date);
  const slots=times.map(m=>{const off=m<open||m>=close,blocked=blocks.some(b=>m>=timeToMin(b.start)&&m<timeToMin(b.end)),past=isToday&&m+AP_STEP<=now,clickable=canCreateAppointment()&&!off&&!blocked;return `<div class="ap-slot ${m%60===0?'hour':''} ${clickable?'can-book':''} ${past?'past':''}" style="top:${y(m)}px;height:${AP_ROW}px" ${clickable?`data-slot-pro="${p.id}" data-slot-time="${minToTime(m)}" data-slot-date="${date}" role="button" tabindex="0" aria-label="Agendar ${minToTime(m)} com ${esc(p.name)}"`:''}>${clickable?`<span class="ap-slot-hint">${apIcon('plus')} ${minToTime(m)}</span>`:''}</div>`}).join('');
  const offTop=open>start?`<div class="ap-off" style="top:0;height:${y(open)}px"><span>Fora do expediente</span></div>`:'';
  const offBottom=close<end?`<div class="ap-off" style="top:${y(close)}px;height:${height-y(close)}px"><span>Fora do expediente</span></div>`:'';
  const blockHtml=blocks.map(b=>{const s=Math.max(start,timeToMin(b.start)),e=Math.min(end,timeToMin(b.end));if(e<=s)return '';return `<div class="ap-block" style="top:${y(s)+2}px;height:${y(e)-y(s)-4}px">${apIcon('lock')}<b>Bloqueado</b><span>${esc(b.start)} – ${esc(b.end)}</span>${b.reason?`<small>${esc(b.reason)}</small>`:''}</div>`}).join('');
  const cards=list.filter(a=>a.professionalId===p.id).sort((a,b)=>(a.status==='cancelled')-(b.status==='cancelled')).map(a=>{const s=timeToMin(a.time),d=Math.max(AP_STEP,serviceDuration(a.serviceId));return appointmentTimelineCard(a,y(s),(d/AP_STEP)*AP_ROW)}).join('');
  return `<div class="ap-col" style="height:${height}px">${slots}${offTop}${offBottom}${blockHtml}${cards}</div>`;
 }).join('');
 const heads=pros.map(p=>{const st=apProStatus(p,list,date,open,close),hue=apHue(p.name);return `<div class="ap-pro"><span class="ap-avatar" style="--h:${hue}">${p.photo?`<img src="${esc(p.photo)}" alt="">`:esc(apInitials(p.name))}</span><div><b title="${esc(p.name)}">${esc(p.name)}</b><span class="ap-pro-st ${st.cls}"><i></i>${st.label}</span></div></div>`}).join('');
 return `<div class="ap-board" id="apBoard" style="--cols:${pros.length}"><div class="ap-head"><div class="ap-corner">${apIcon('clock')}Horário</div>${heads}</div><div class="ap-body">${timeCol}${cols}${showNow?`<div class="ap-now-line" style="top:${y(now)}px"></div>`:''}</div></div>`;
}
function appointmentTimelineCard(a,top,height){
 const t=tenant(),c=t.clients.find(x=>x.id===a.clientId),s=t.services.find(x=>x.id===a.serviceId),st=apStatus(a),end=minToTime(timeToMin(a.time)+serviceDuration(a.serviceId));
 const order=(t.orders||[]).find(o=>o.appointmentId===a.id),os=order?orderState(order):'';
 const chip=os==='open'?'<span class="ap-chip ap-chip-cash">No caixa</span>':os==='closed'?'<span class="ap-chip ap-chip-paid">Pago</span>':'';
 const name=a.clientName||c?.name||'Cliente',phone=a.clientPhone||c?.phone||'',wa=apWhatsLink(phone);
 const h=Math.max(22,height-4),size=h<50?'xs':h<84?'s':'';
 const subscriber=typeof clubSubscriberButton==='function'?clubSubscriberButton(c?.id||a.clientId):'';
 return `<div class="ap-card s-${st.key} ${size?'sz-'+size:''}" data-appt="${a.id}" style="top:${top+2}px;height:${h}px" title="${esc(name)} · ${esc(s?.name||'Serviço')} · ${a.time}–${end}">
  <div class="ap-card-status">${apIcon(st.icon)}<span>${st.label}</span>${chip}</div>
  <b class="ap-card-name">${esc(name)}${subscriber}</b>
  <span class="ap-card-service">${esc(s?.name||'Serviço')}</span>
  <div class="ap-card-foot"><span>${apIcon('clock')}${a.time} – ${end}</span>${wa?`<a class="ap-wa" data-ap-wa href="${wa}" target="_blank" rel="noopener" title="Abrir conversa no WhatsApp" aria-label="WhatsApp de ${esc(name)}">${apIcon('whatsapp')}</a>`:''}</div>
 </div>`;
}
function apScrollToNow(){const board=$('#apBoard');if(!board)return;const line=board.querySelector('.ap-now-line'),first=board.querySelector('.ap-card');const target=line?parseFloat(line.style.top)-AP_ROW*4:first?parseFloat(first.style.top)-AP_ROW*2:board.querySelector('.ap-off')?parseFloat(board.querySelector('.ap-off').style.height)-AP_ROW:0;board.scrollTop=Math.max(0,target)}
setInterval(()=>{if(state.route==='agenda'&&(state.agendaView||'day')==='day'&&state.agendaDate===todayISO()&&!document.querySelector('.modal:not(.hidden)')){const b=$('#apBoard');if(b){const top=b.scrollTop;renderAgenda();const nb=$('#apBoard');if(nb)nb.scrollTop=top}}},60000);

function apMonthCells(){const cells=monthCells(state.agendaDate);let last=cells.length;while(last>7&&cells.slice(last-7,last).every(c=>!c.inMonth))last-=7;return cells.slice(0,last)}
function miniCalendar(){
 const base=new Date(state.agendaDate+'T12:00:00'),today=todayISO(),t=tenant();
 const busy=new Set((t.appointments||[]).filter(a=>a.status!=='cancelled').map(a=>a.date));
 return `<div class="ap-cal"><div class="ap-cal-head"><button class="ap-cal-nav" data-ap-month="-1" aria-label="Mês anterior">${apIcon('left')}</button><b>${apCap(base.toLocaleDateString('pt-BR',{month:'long',year:'numeric'}))}</b><button class="ap-cal-nav" data-ap-month="1" aria-label="Próximo mês">${apIcon('right')}</button></div><div class="ap-cal-week">${['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map(x=>`<span>${x}</span>`).join('')}</div><div class="ap-cal-days">${apMonthCells().map(c=>c.inMonth?`<button class="${c.iso===state.agendaDate?'sel':''} ${c.iso===today?'today':''} ${busy.has(c.iso)?'busy':''}" data-agenda-date="${c.iso}">${c.day}</button>`:'<span></span>').join('')}</div></div>`;
}
function apCashCard(){
 if(typeof canManageCash!=='function'||!canManageCash())return '';
 const t=tenant(),date=state.agendaDate||todayISO(),aps=(t.appointments||[]).filter(a=>a.date===date&&a.status!=='cancelled');
 let wN=0,wV=0,oN=0,oV=0,pN=0,pV=0;const queue=[];
 aps.forEach(a=>{const o=appointmentOrderFor(a.id),st=o?orderState(o):'';if(st==='closed'){pN++;pV+=orderTotal(o)}else if(st==='open'){oN++;oV+=orderTotal(o);queue.push({a,st})}else if(a.status!=='noshow'){wN++;wV+=Number(t.services.find(s=>s.id===a.serviceId)?.price||0);queue.push({a,st})}});
 const ses=activeCashSession();
 const rows=queue.sort((x,y)=>(x.a.time||'').localeCompare(y.a.time||'')).slice(0,4).map(({a,st})=>{const c=t.clients.find(x=>x.id===a.clientId);return `<div class="ap-cash-row"><div><b>${esc(a.time)} · ${esc(c?.name||a.clientName||'Cliente')}</b><span>${esc(t.professionals.find(p=>p.id===a.professionalId)?.name||'-')}</span></div><button class="ap-mini-btn ${st==='open'?'primary':''}" data-agenda-cash-receive="${a.id}">${st==='open'?'Receber':'Caixa'}</button></div>`}).join('');
 return `<div class="ap-card-box"><div class="ap-box-head"><b>${apIcon('cash')}Caixa ${date===todayISO()?'de hoje':'do dia'}</b><span class="ap-pill ${ses?'green':'red'}">${ses?'Caixa aberto':'Caixa fechado'}</span></div><div class="ap-kpis"><div>${apIcon('hourglass')}<span>Aguardando</span><b>${wN}</b><small>${fmtBRL(wV)}</small></div><div class="blue">${apIcon('cash')}<span>No caixa</span><b>${oN}</b><small>${fmtBRL(oV)}</small></div><div class="green">${apIcon('check')}<span>Pagos</span><b>${pN}</b><small>${fmtBRL(pV)}</small></div></div>${rows?`<div class="ap-cash-list">${rows}</div>`:''}<button class="ap-link-btn" id="agendaGoCash">Abrir visão do caixa ${apIcon('right')}</button></div>`;
}
function agendaSidePanel(){
 const t=tenant(),wait=(t.waitingList||[]).filter(w=>w.status!=='scheduled').length;
 const legend=[['confirmed','Confirmado','Agendamento confirmado pelo cliente'],['done','Concluído','Atendimento finalizado'],['pending','Pendente','Aguardando confirmação'],['walkin','Encaixe','Cliente atendido sem horário marcado'],['noshow','Não compareceu','Cliente faltou'],['blocked','Bloqueado','Horário indisponível'],['off','Fora do expediente','Fora do horário de funcionamento']];
 return `<aside class="ap-side">
  <div class="ap-card-box">${miniCalendar()}${typeof canManageAgendaBlocks!=='function'||canManageAgendaBlocks()?`<button class="ap-outline-btn" id="blockSchedule">${apIcon('lock')}Bloquear horário</button>`:''}</div>
  ${apCashCard()}
  <div class="ap-card-box ap-links">
   <button id="freeSlotsBtn">${apIcon('calendar')}<span>Horários disponíveis</span>${apIcon('right','chev')}</button>
   <button id="appointmentListBtn">${apIcon('list')}<span>Lista de agendamentos</span>${apIcon('right','chev')}</button>
   <button id="waitingListBtn">${apIcon('users')}<span>Lista de espera</span>${wait?`<em>${wait}</em>`:''}${apIcon('right','chev')}</button>
   <button id="agendaServicesBtn">${apIcon('scissors')}<span>Serviços</span>${apIcon('right','chev')}</button>
  </div>
  <div class="ap-card-box"><div class="ap-box-head"><b>${apIcon('info')}Legenda de status</b></div><div class="ap-legend">${legend.map(([k,l,d])=>`<div><i class="lg-${k}"></i><span><b>${l}</b> – ${d}</span></div>`).join('')}</div></div>
 </aside>`;
}
function apFreeSlotsModal(){
 const t=tenant(),date=state.agendaDate,open=timeToMin(t.openTime||'08:00'),close=timeToMin(t.closeTime||'20:00'),isToday=date===todayISO(),now=apNowMin();
 const pros=t.professionals.filter(p=>p.active!==false&&(!isBarber()||p.id===actor().professionalId));
 const busy=(p,m)=>(t.appointments||[]).some(a=>a.date===date&&a.professionalId===p.id&&!['cancelled','noshow'].includes(a.status)&&m<timeToMin(a.time)+serviceDuration(a.serviceId)&&m+AP_STEP>timeToMin(a.time))||(t.blockedSlots||[]).some(b=>b.date===date&&b.professionalId===p.id&&m<timeToMin(b.end)&&m+AP_STEP>timeToMin(b.start));
 const body=pros.map(p=>{const free=[];for(let m=open;m+AP_STEP<=close;m+=AP_STEP){if(isToday&&m<now)continue;if(!busy(p,m))free.push(minToTime(m))}return `<div class="ap-free-pro"><b>${esc(p.name)}</b>${free.length?`<div class="ap-free-list">${free.map(h=>`<button class="ap-free" data-free-pro="${p.id}" data-free-time="${h}">${h}</button>`).join('')}</div>`:'<span class="muted small">Sem horários livres neste dia.</span>'}</div>`}).join('');
 openModal(`<h2>Horários disponíveis</h2><p class="muted small">${apLongDate(date)} · clique em um horário para agendar.</p><div class="ap-free-wrap">${body||'<div class="empty compact"><strong>Nenhum profissional ativo</strong></div>'}</div>`);
 $$('[data-free-pro]').forEach(b=>b.onclick=()=>{closeModal();appointmentModal(null,{professionalId:b.dataset.freePro,time:b.dataset.freeTime,date})});
}

/* ---------- aplica no que já está na tela ---------- */
function apTopbarIcons(){const a=$('#quickAgendaTab .topbar-primary-icon'),c=$('#quickCashTab .topbar-primary-icon');if(a&&!a.querySelector('svg'))a.innerHTML=apIcon('calendar');if(c&&!c.querySelector('svg'))c.innerHTML=apIcon('cash')}
(function apApply(){
 apBrandWordmark();apTopbarIcons();
 try{if($('#navMenu')?.children.length)renderNav()}catch(_){}
 try{if(state.route==='agenda'&&$('#content'))renderAgenda()}catch(err){console.error('Agenda nova:',err)}
 document.addEventListener('click',()=>setTimeout(apBrandWordmark,0),true);
})();
