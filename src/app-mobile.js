/**
 * BarbeOne — modo aplicativo no celular.
 * Barra inferior (Comissões, Comandas, Agenda, Clientes, Menu), agenda do dia por profissional,
 * comandas por período, comissões não pagas e menu. Só liga em telas de até 760px; o computador não muda.
 * "Web Admin" no menu volta para a versão completa (lembrado no aparelho).
 */
(function(){
 if(window._boMob)return;window._boMob=true;
 const MQ=window.matchMedia('(max-width:760px)');
 const webAdmin=()=>localStorage.getItem('boWebAdmin')==='1';
 const on=()=>MQ.matches&&!webAdmin()&&!!state.account&&typeof isBarber==='function'&&isBarber();
 const ic=n=>typeof apIcon==='function'?apIcon(n):'';
 const SVG={
  pct:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>',
  doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8M8 9h2"/></svg>',
  cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
  users:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 7h14M5 12h14M5 17h14"/></svg>',
  dollar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
  gift:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v9H5v-9M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>',
  link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
  ext:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>',
  tag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.5"/></svg>',
  help:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/></svg>',
  chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 3v18h18M7 15l4-4 3 3 6-6"/></svg>',
  filt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/><rect x="7" y="4" width="4" height="4" rx="1" fill="currentColor"/><rect x="13" y="10" width="4" height="4" rx="1" fill="currentColor"/><rect x="9" y="16" width="4" height="4" rx="1" fill="currentColor"/></svg>',
  chev:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>'
 };
 const BR=d=>{const [y,m,dd]=String(d||'').split('-');return dd?`${dd}/${m}/${y}`:''};
 const addD=(d,n)=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()+n);return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`};
 const MONTHS=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
 const proList=()=>(tenant().professionals||[]).filter(p=>p.active!==false);
 const myPro=()=>{const a=actor();return a.professionalId||a.professional?.id||''};
 const canCom=()=>isBarber()?!!myPro():canRoute('comissoes');
 const initials=n=>String(n||'BO').split(' ').filter(Boolean).map(x=>x[0]).slice(0,2).join('').toUpperCase();

 // ---------- casca: classe, cabeçalho e barra inferior ----------
 function shell(){
  const app=$('#appView');if(!app)return;
  document.body.classList.toggle('bo-mob',on());
  document.body.classList.toggle('bo-mob-full',MQ.matches&&webAdmin()&&!!state.account&&isBarber());
  if(!$('#boMobHead')){const h=document.createElement('header');h.id='boMobHead';h.innerHTML=`<button type="button" id="boMobBack" aria-label="Voltar">${SVG.back}</button><b id="boMobTitle"></b><span id="boMobAct"></span>`;app.appendChild(h);$('#boMobBack').onclick=()=>mobGo('menu')}
  if(!$('#boMobNav')){const n=document.createElement('nav');n.id='boMobNav';app.appendChild(n)}
  if(!$('#boMobFull')){const f=document.createElement('button');f.id='boMobFull';f.type='button';f.textContent='📱 Modo app';f.onclick=()=>{localStorage.removeItem('boWebAdmin');shell();mobGo('agenda')};app.appendChild(f)}
  navPaint();
 }
 function navPaint(){
  const n=$('#boMobNav');if(!n||!state.account)return;const r=state.route||'',a=actor();
  const photo=(tenant().professionals||[]).find(p=>p.id===myPro())?.photo;
  const tab=(k,label,svg,show)=>show?`<button type="button" data-mob-tab="${k}" class="${r==='mob-'+k||r===k||(k==='comissoes'&&r==='mob-comissoes')?'on':''}">${svg}<span>${label}</span></button>`:'';
  n.innerHTML=tab('comissoes','Comissões',SVG.pct,canCom())+tab('comandas','Comandas',SVG.doc,canRoute('comandas'))
   +`<button type="button" data-mob-tab="agenda" class="mid ${r==='agenda'?'on':''}"><i>${SVG.cal}</i><span>Agenda</span></button>`
   +tab('clientes','Clientes',SVG.users,canRoute('clientes'))
   +`<button type="button" data-mob-tab="menu" class="${r==='mob-menu'||r==='mob-sub'?'on':''}"><em class="av">${photo?`<img src="${esc(photo)}" alt="">`:initials(a.name)}</em><span>Menu</span></button>`;
  $$('[data-mob-tab]').forEach(b=>b.onclick=()=>mobGo(b.dataset.mobTab));
 }
 function head(title,{back=false,act=''}={}){
  if(!$('#boMobHead'))shell();if(!$('#boMobHead'))return;
  $('#boMobTitle').textContent=title;$('#boMobBack').style.visibility=back?'visible':'hidden';$('#boMobAct').innerHTML=act;
 }
 const MOB_TABS=['agenda','comandas','clientes'];
 function mobGo(k){
  closeModal?.();
  if(k==='comissoes')return pseudo('comissoes','Comissões',renderMobCom);
  if(k==='menu')return pseudo('menu','Menu',renderMobMenu);
  routeTo(k);
 }
 function pseudo(k,title,fn){
  state.route='mob-'+k;$('#content')?.setAttribute('data-route','mob-'+k);$('#appView')?.setAttribute('data-route','mob-'+k);
  $('#pageTitle').textContent=title;fn();navPaint();window.scrollTo(0,0);
 }
 // depois de cada troca de tela: título e botão voltar
 const baseRoute=routeTo;
 routeTo=function(r){let out=baseRoute.apply(this,arguments);if(on()&&r!=='dashboard'&&state.route==='dashboard')out=baseRoute.call(this,'agenda');if(on()){const rt=state.route;head($('#pageTitle')?.textContent||'',{back:!MOB_TABS.includes(rt)});navPaint()}return out};

 // ---------- AGENDA ----------
 const PX=2; // pixels por minuto
 const baseAgenda=renderAgenda;
 renderAgenda=function(){if(!on())return baseAgenda.apply(this,arguments);return renderMobAgenda()};
 function renderMobAgenda(){
  const t=tenant(),date=state.agendaDate||todayISO(),pros=isBarber()?proList().filter(p=>p.id===myPro()):proList();
  if(!state.mobPro||!pros.some(p=>p.id===state.mobPro))state.mobPro=(pros.find(p=>p.id===myPro())||pros[0]||{}).id||'';
  const pro=pros.find(p=>p.id===state.mobPro);head('Agenda');
  const base=new Date(date+'T12:00:00'),wk=addD(date,-base.getDay()),days=[...Array(7)].map((_,i)=>addD(wk,i));
  const appts=(t.appointments||[]).filter(a=>a.date===date&&a.professionalId===state.mobPro&&!['cancelled'].includes(a.status));
  const blocks=(t.blockedSlots||[]).filter(b=>b.date===date&&(b.professionalId===state.mobPro||b.allPros));
  let open=timeToMin(t.openTime||'08:00'),close=timeToMin(t.closeTime||'20:00');
  appts.forEach(a=>{open=Math.min(open,timeToMin(a.time));close=Math.max(close,timeToMin(a.time)+serviceDuration(a.serviceId))});
  open=Math.floor(open/60)*60;close=Math.ceil(close/60)*60;const H=(close-open)*PX,y=m=>(m-open)*PX;
  let lines='';for(let m=open;m<=close;m+=15)lines+=`<div class="mag-line ${m%60?'':'hr'}" style="top:${y(m)}px">${m%60?'':`<span>${minToTime(m)}</span>`}</div>`;
  let off='';if(pro&&typeof proIsWorking==='function'){let s=null;for(let m=open;m<=close;m+=15){const w=m<close&&proIsWorking(pro,date,m,m+15);if(!w&&s===null)s=m;if((w||m===close)&&s!==null){off+=`<div class="mag-off" style="top:${y(s)}px;height:${(m-s)*PX}px"></div>`;s=null}}}
  const svc=id=>(t.services||[]).find(s=>s.id===id),cli=a=>(t.clients||[]).find(c=>c.id===a.clientId)?.name||a.clientName||'Cliente';
  const stCls=a=>a.status==='done'?'done':a.status==='noshow'?'noshow':(typeof appointmentConfirmationStatus==='function'&&appointmentConfirmationStatus(a)==='confirmed')?'conf':'sched';
  const cards=appts.map(a=>{const s=timeToMin(a.time),e=s+serviceDuration(a.serviceId);return `<button type="button" class="mag-appt ${stCls(a)}" data-mag-appt="${a.id}" style="top:${y(s)}px;height:${Math.max(28,(e-s)*PX-2)}px"><small>${a.time} - ${minToTime(e)}</small><b>${esc(String(svc(a.serviceId)?.name||'Serviço').toUpperCase())} - ${esc(String(cli(a)).toUpperCase())}</b></button>`}).join('');
  const blk=blocks.map(b=>{const s=timeToMin(b.start),e=timeToMin(b.end);return `<div class="mag-block" style="top:${y(s)}px;height:${(e-s)*PX}px"><small>${b.start} - ${b.end}</small><b>BLOQUEADO${b.reason?' · '+esc(b.reason):''}</b></div>`}).join('');
  const now=apNowMin?apNowMin():0,showNow=date===todayISO()&&now>=open&&now<=close;
  $('#content').innerHTML=`<div class="mag">
   <div class="mag-top"><div class="mag-month"><button type="button" data-mag-week="-7" aria-label="Semana anterior">${SVG.back}</button><b>${MONTHS[base.getMonth()]} ${base.getFullYear()}</b><button type="button" data-mag-week="7" aria-label="Próxima semana" class="fw">${SVG.back}</button></div>
   <div class="mag-week">${days.map(d=>{const x=new Date(d+'T12:00:00');return `<button type="button" data-mag-day="${d}" class="${d===date?'sel':''} ${d===todayISO()?'today':''}"><span>${['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'][x.getDay()]}</span><b>${x.getDate()}</b></button>`}).join('')}</div>
   ${pros.length>1?`<div class="mag-pros">${pros.map(p=>`<button type="button" data-mag-pro="${p.id}" class="${p.id===state.mobPro?'on':''}">${esc(p.name)}</button>`).join('')}</div>`:''}</div>
   ${pro?`<div class="mag-grid" id="magGrid" style="height:${H+20}px">${lines}<div class="mag-col">${off}${blk}${cards}</div>${showNow?`<div class="mag-now" style="top:${y(now)}px"><em>${minToTime(now)}</em></div>`:''}</div>`:'<div class="empty"><strong>Nenhum profissional ativo</strong></div>'}
   ${canCreateAppointment()||canManageAgendaBlocks()?`<button type="button" class="mob-fab" id="magAdd" aria-label="Novo agendamento">${SVG.plus}</button>`:''}</div>`;
  $$('[data-mag-week]').forEach(b=>b.onclick=()=>{state.agendaDate=addD(date,Number(b.dataset.magWeek));renderAgenda()});
  $$('[data-mag-day]').forEach(b=>b.onclick=()=>{state.agendaDate=b.dataset.magDay;renderAgenda()});
  $$('[data-mag-pro]').forEach(b=>b.onclick=()=>{state.mobPro=b.dataset.magPro;renderAgenda()});
  $$('[data-mag-appt]').forEach(b=>b.onclick=e=>{e.stopPropagation();appointmentModal(b.dataset.magAppt)});
  $('#magAdd')?.addEventListener('click',()=>agdNewModal({professionalId:state.mobPro,date}));
  const g=$('#magGrid'),tpH=$('.mag-top')?.offsetHeight||150;if(g){
   g.style.marginTop=(tpH+6)+'px';
   g.onclick=e=>{if(e.target.closest('.mag-appt,.mag-block'))return;if(!canCreateAppointment()&&!canManageAgendaBlocks())return;const r=g.getBoundingClientRect(),m=open+Math.floor((e.clientY-r.top)/PX/15)*15;if(m<open||m>=close)return;agdNewModal({professionalId:state.mobPro,date,time:minToTime(m)})};
   const target=showNow?y(now)-120:(appts[0]?y(timeToMin(appts[0].time))-40:0);setTimeout(()=>window.scrollTo({top:Math.max(0,g.offsetTop+target-tpH-70)}),0);
  }
  // deslizar para o lado troca o dia
  let sx=null;const c=$('.mag');c.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});c.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>70){state.agendaDate=addD(date,dx<0?1:-1);renderAgenda()}},{passive:true});
 }

 // ---------- COMANDAS ----------
 const baseOrders=renderOrders;
 renderOrders=function(){if(!on())return baseOrders.apply(this,arguments);return renderMobOrders()};
 function renderMobOrders(){
  const t=tenant(),st=state.mobOrd||(state.mobOrd={start:todayISO(),end:todayISO(),q:''});head('Comandas');
  const pro=id=>(t.professionals||[]).find(p=>p.id===id)?.name||'-';
  const at=o=>{const ap=o.appointmentId&&(t.appointments||[]).find(a=>a.id===o.appointmentId);const time=ap?.time||(o.createdAt?new Date(o.createdAt).toTimeString().slice(0,5):'');return `${BR(o.date)} ${time}`};
  const match=o=>(!isBarber()||o.professionalId===myPro())&&(!st.q||String(o.number||'').includes(st.q));
  const all=t.orders||[];
  const opened=all.filter(o=>isOrderOpen(o)&&(o.date||'')<=st.end&&match(o)).sort((a,b)=>(b.date||'').localeCompare(a.date||'')||Number(b.number||0)-Number(a.number||0));
  const closed=all.filter(o=>!isOrderOpen(o)&&dateInRange(o.closedDate||o.date,st.start,st.end)&&match(o)).sort((a,b)=>Number(b.number||0)-Number(a.number||0));
  const row=o=>`<button type="button" class="mco-row" data-mco="${o.id}"><div class="l"><b>Cod: ${esc(String(o.number||'-'))}</b><span>${esc(clientNameFor(o))}</span><small>${isOrderOpen(o)?'Valor':esc(orderStateLabel(o))}</small></div><i>${SVG.chev}</i><div class="r"><span>${esc(at(o))}</span><span>${esc(pro(o.professionalId))}</span><b class="${orderState(o)==='cancelled'?'x':''}">${fmtBRL(orderTotal(o))}</b></div></button>`;
  $('#content').innerHTML=`<div class="mco">
   <div class="mob-sec">ESCOLHA O PERÍODO QUE DESEJA FILTRAR</div>
   <div class="mco-card"><div class="mco-dates"><input type="date" id="mcoStart" value="${st.start}"><i></i><input type="date" id="mcoEnd" value="${st.end}"></div>
    <button type="button" class="mob-btn dark" id="mcoGo">Buscar</button>
    <label class="mob-search">${SVG.search}<input id="mcoQ" inputmode="numeric" placeholder="Filtrar por número da comanda" value="${esc(st.q)}"></label></div>
   <div class="mob-sec">COMANDAS ABERTAS</div>${opened.map(row).join('')||'<p class="mob-empty">Nenhuma comanda aberta.</p>'}
   <div class="mob-sec">COMANDAS DO PERÍODO</div>${closed.map(row).join('')||'<p class="mob-empty">Nenhuma comanda fechada no período.</p>'}
   ${canRoute('comandas')?`<button type="button" class="mob-fab" id="mcoAdd" aria-label="Nova comanda">${SVG.plus}</button>`:''}</div>`;
  $('#mcoGo').onclick=()=>{const s=$('#mcoStart').value,e=$('#mcoEnd').value;if(!s||!e||e<s)return toast('Confira o período.');st.start=s;st.end=e;renderOrders()};
  $('#mcoQ').oninput=e=>{st.q=e.target.value.replace(/\D/g,'');const pos=e.target.selectionStart;renderOrders();const q=$('#mcoQ');q.focus();try{q.setSelectionRange(pos,pos)}catch(_){}};
  $$('[data-mco]').forEach(b=>b.onclick=()=>{const o=t.orders.find(x=>x.id===b.dataset.mco);if(!o)return;if(isOrderOpen(o))orderModal(o.id);else viewOrderModal(o.id)});
  $('#mcoAdd')?.addEventListener('click',()=>orderModal());
 }

 // ---------- COMISSÕES (não pagas) ----------
 function renderMobCom(){
  const t=tenant(),st=state.mobCom||(state.mobCom={pro:isBarber()?myPro():(myPro()||proList()[0]?.id||''),start:todayISO(),end:todayISO(),type:'sint',show:'nao',ran:false});
  if(isBarber())st.pro=myPro();
  const label={nao:'Não Pagas',pagas:'Pagas',todas:'Todas'}[st.show];
  head(`Comissões: ${label}`,{act:`<button type="button" id="mcmFilt" aria-label="Mostrar pagas, não pagas ou todas">${SVG.filt}</button>`});
  let out='<p class="mob-hint">Toque no botão acima para filtrar as comissões</p>';
  if(st.ran&&st.pro){
   const paid=finComPaidMap(),lines=finComLines(st.start,st.end,[st.pro]).filter(l=>st.show==='todas'||(st.show==='pagas'?paid.has(l.id):!paid.has(l.id))),sum=finComSum(lines);
   if(st.type==='sint'){
    const rows=FIN_SECS.filter(([k])=>Math.abs(sum.S[k].bruto)>0.004).map(([k,l,sg])=>`<div class="mcm-row"><span>${l}</span><b class="${sg<0?'neg':''}">${sg<0?'- ':''}${fmtBRL(sum.S[k].bruto)}</b></div>`).join('');
    out=rows?`<div class="mcm-card">${rows}<div class="mcm-row tot"><span>${st.show==='pagas'?'Total pago':'Total a receber'}</span><b>${fmtBRL(sum.saldo.bruto)}</b></div></div><div class="mcm-card"><div class="mcm-row"><span>Atendimentos / comandas</span><b>${lines.filter(l=>l.sec==='_rec').length}</b></div><div class="mcm-row"><span>Valor recebido nas comandas</span><b>${fmtBRL(sum.receb.bruto)}</b></div></div>`:'<p class="mob-hint">Nenhuma comissão neste período.</p>';
   }else{
    const det=lines.filter(l=>l.sec!=='_rec').sort((a,b)=>String(b.stamp).localeCompare(String(a.stamp)));
    out=det.length?`<div class="mcm-card">${det.map(l=>{const sec=FIN_SECS.find(s=>s[0]===l.sec)||['','',1];return `<div class="mcm-line"><div><b>${esc(l.item||sec[1])}</b><span>${BR(l.date)}${l.client?' · '+esc(l.client):''} · ${sec[1]}</span></div><b class="${sec[2]<0?'neg':''}">${sec[2]<0?'- ':''}${fmtBRL(l.bruto)}</b></div>`}).join('')}<div class="mcm-row tot"><span>Total</span><b>${fmtBRL(sum.saldo.bruto)}</b></div></div>`:'<p class="mob-hint">Nenhuma comissão neste período.</p>';
   }
  }
  const pros=isBarber()?proList().filter(p=>p.id===st.pro):proList();
  $('#content').innerHTML=`<div class="mcm">
   <label class="mob-field"><span>Profissional</span><select id="mcmPro" ${isBarber()?'disabled':''}>${pros.map(p=>`<option value="${p.id}" ${p.id===st.pro?'selected':''}>${esc(String(p.name).toUpperCase())}</option>`).join('')}</select></label>
   <div class="mcm-dates"><label class="mob-field"><span>Data inicial</span><input type="date" id="mcmStart" value="${st.start}"></label><label class="mob-field"><span>Data final</span><input type="date" id="mcmEnd" value="${st.end}"></label></div>
   <div class="mob-seg"><button type="button" data-mcm-type="sint" class="${st.type==='sint'?'on':''}">Sintético</button><button type="button" data-mcm-type="anal" class="${st.type==='anal'?'on':''}">Analítico</button></div>
   <button type="button" class="mob-btn green" id="mcmGo">Buscar Comissões</button><div id="mcmOut">${out}</div></div>`;
  const read=()=>{st.pro=$('#mcmPro').value;st.start=$('#mcmStart').value;st.end=$('#mcmEnd').value};
  $$('[data-mcm-type]').forEach(b=>b.onclick=()=>{read();st.type=b.dataset.mcmType;renderMobCom()});
  $('#mcmGo').onclick=()=>{read();if(!st.start||!st.end||st.end<st.start)return toast('Confira as datas.');st.ran=true;renderMobCom()};
  $('#mcmFilt').onclick=()=>{read();st.show={nao:'pagas',pagas:'todas',todas:'nao'}[st.show];renderMobCom()};
 }

 // ---------- MENU ----------
 function renderMobMenu(){
  const t=tenant(),a=actor(),acc=state.account||{},pro=(t.professionals||[]).find(p=>p.id===myPro());
  head('Menu');
  const logo=typeof brandLogoSrc==='function'?brandLogoSrc():'';
  const item=(k,color,svg,title,sub)=>`<button type="button" class="mmn-item" data-mmn="${k}"><i style="background:${color}">${svg}</i><div><b>${title}</b><span>${sub}</span></div><em>${SVG.chev}</em></button>`;
  const cad=subItems('cadastros').length,fin=subItems('financeiro').length,slug=t.settings?.bookingSlug;
  $('#content').innerHTML=`<div class="mmn">
   <div class="mmn-banner">${logo?`<img src="${esc(logo)}" alt="">`:''}<b>${esc(t.name||acc.tenant?.name||'Minha barbearia')}</b></div>
   <div class="mmn-me"><em class="av">${pro?.photo?`<img src="${esc(pro.photo)}" alt="">`:initials(a.name)}</em><div><b>${esc(String(a.name||acc.name||'').toUpperCase())}</b><span>${esc(acc.email||'')}</span></div></div>
   ${cad?item('cadastros','#6aa121',SVG.list,'Cadastros','Cadastre seus clientes, profissionais, serviços..'):''}
   ${fin?item('financeiro','#6d28d9',SVG.dollar,'Financeiro','Controle seu caixa e visualize as comissões'):''}
   ${canRoute('mensagens')?item('aniversario','#f59e0b',SVG.gift,'Aniversariantes','Envie parabéns para os aniversariantes'):''}
   ${isBarber()&&canRoute('analitico')?item('analitico','#0ea5e9',SVG.chart,'Meus resultados','Atendimentos, faturamento e comissão do mês'):''}
   ${slug?item('link','#16a34a',SVG.link,'Link de Agendamento','Compartilhe o link para seus clientes agendarem'):''}
   ${canRoute('cupons')?item('cupons','#14b8a6',SVG.tag,'Cupom','Compartilhe um cupom de desconto com seus clientes'):''}
   ${item('webadmin','#0b2240',SVG.ext,'Web Admin','Acesse a versão completa com todas as funcionalidades')}
   ${canRoute('suporte')?item('ajuda','#a3a21b',SVG.help,'Ajuda','Central de ajuda e suporte'):''}
   <button type="button" class="mmn-out" id="mmnOut">Sair</button></div>`;
  $$('[data-mmn]').forEach(b=>b.onclick=()=>{const k=b.dataset.mmn;
   if(k==='cadastros'||k==='financeiro')return pseudo('sub',k==='cadastros'?'Cadastros':'Financeiro',()=>renderSub(k));
   if(k==='aniversario'){state.msgSt=Object.assign(state.msgSt||{},{tab:'aniversario'});return routeTo('mensagens')}
   if(k==='analitico')return routeTo('analitico');
   if(k==='cupons')return routeTo('cupons');
   if(k==='ajuda')return routeTo('suporte');
   if(k==='webadmin'){localStorage.setItem('boWebAdmin','1');shell();return routeTo(canRoute('dashboard')?'dashboard':'agenda')}
   if(k==='link'){const url=`${location.origin}/agendar.html?b=${encodeURIComponent(slug)}`;if(navigator.share)navigator.share({title:t.name||'Agendamento',text:'Agende seu horário:',url}).catch(()=>{});else navigator.clipboard?.writeText(url).then(()=>toast('Link copiado.'),()=>prompt('Copie o link:',url))}
  });
  $('#mmnOut').onclick=()=>$('#logoutBtn')?.click();
 }
 function subItems(k){
  const L=k==='cadastros'?[['clientes','Clientes'],['profissionais','Profissionais'],['servicos','Serviços'],['produtos','Produtos'],['pacotes','Pacotes'],['categorias','Categorias']]:[['caixa','Caixa'],['despesas','Entrada / Saída'],['comissoes','Comissões'],['estoque','Estoque'],['relatorios','Relatórios']];
  return L.filter(([r])=>canRoute(r));
 }
 function renderSub(k){
  head(k==='cadastros'?'Cadastros':'Financeiro',{back:true});
  $('#content').innerHTML=`<div class="mmn sub">${subItems(k).map(([r,l])=>`<button type="button" class="mmn-item slim" data-msub="${r}"><div><b>${l}</b></div><em>${SVG.chev}</em></button>`).join('')}</div>`;
  $$('[data-msub]').forEach(b=>b.onclick=()=>routeTo(b.dataset.msub));
 }

 // ---------- ligação com o app ----------
 const baseShow=showApp;
 showApp=function(){$('#boIntro')?.remove();const r=baseShow.apply(this,arguments);['#appView','#content'].forEach(q=>{const e=$(q);if(e&&e.onclick)e.onclick=null});shell();if(on()&&state._mobStarted!==myPro()){state._mobStarted=myPro();routeTo('agenda')}return r};
 MQ.addEventListener?.('change',()=>{if(!state.account)return;shell();if(on()&&['agenda','comandas'].includes(state.route))routeTo(state.route)});
 if(state.account&&!$('#appView')?.classList.contains('hidden')){shell();if(on()){state._mobStarted=true;routeTo('agenda')}}

 // ---------- tela de entrada no celular (antes do login) ----------
 const SLIDES=[['Sua barbearia no bolso','Agenda, comandas, caixa e comissões no celular, em tempo real.'],['Agenda sem conflito','Seus clientes agendam pelo link e você vê tudo na hora.'],['Comissão sem conta de cabeça','Cada barbeiro vê o quanto tem a receber, sem planilha.'],['Caixa sempre fechado certo','Entradas, saídas e vales conferidos no fim do dia.']];
 function intro(){
  if(!MQ.matches||$('#boIntro')||sessionStorage.getItem('boIntro')==='1')return;
  const mode=new URLSearchParams(location.search).get('mode');if(mode||new URLSearchParams(location.search).get('password-recovery'))return;
  const d=document.createElement('div');d.id='boIntro';let i=0;
  d.innerHTML=`<div class="bi-art"><img src="barbeone-logo.svg" alt=""><b>BarbeOne</b></div><div class="bi-txt"><h2></h2><p></p></div><div class="bi-dots">${SLIDES.map((_,k)=>`<i data-bi="${k}"></i>`).join('')}</div><div class="bi-btns"><button type="button" class="dark" id="biLogin">Já tenho cadastro</button><button type="button" class="light" id="biSignup">Criar uma conta</button></div>`;
  document.body.appendChild(d);
  const paint=()=>{d.querySelector('h2').textContent=SLIDES[i][0];d.querySelector('p').textContent=SLIDES[i][1];d.querySelectorAll('[data-bi]').forEach((x,k)=>x.classList.toggle('on',k===i))};paint();
  const timer=setInterval(()=>{if(!d.isConnected)return clearInterval(timer);i=(i+1)%SLIDES.length;paint()},4000);
  d.querySelectorAll('[data-bi]').forEach(x=>x.onclick=()=>{i=Number(x.dataset.bi);paint()});
  let sx=null;d.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});d.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>50){i=(i+(dx<0?1:SLIDES.length-1))%SLIDES.length;paint()}},{passive:true});
  const close=()=>{clearInterval(timer);sessionStorage.setItem('boIntro','1');d.remove()};
  $('#biLogin').onclick=()=>{close();if(typeof showAuth==='function')showAuth('login')};
  $('#biSignup').onclick=()=>{close();if(typeof showAuth==='function')showAuth('signup')};
 }
 if(typeof showAuth==='function'){const baseAuth=showAuth;showAuth=function(){const r=baseAuth.apply(this,arguments);if(!state.account)intro();return r}}
 if(!state.account&&$('#authView')&&!$('#authView').classList.contains('hidden'))intro();
})();
