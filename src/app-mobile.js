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
  if(!$('#boMobHead')){const h=document.createElement('header');h.id='boMobHead';h.innerHTML=`<button type="button" id="boMobBack" aria-label="Voltar">${SVG.back}</button><b id="boMobTitle"></b><span id="boMobAct"></span>`;app.appendChild(h);$('#boMobBack').onclick=()=>{const f=state.mobBack;if(typeof f==='function')f();else mobGo('menu')}}
  if(!$('#boMobNav')){const n=document.createElement('nav');n.id='boMobNav';app.appendChild(n)}
  if(!$('#boMobFull')){const f=document.createElement('button');f.id='boMobFull';f.type='button';f.textContent='📱 Modo app';f.onclick=()=>{localStorage.removeItem('boWebAdmin');shell();mobGo('agenda')};app.appendChild(f)}
  navPaint();themeColor?.();
 }
 function navPaint(){
  const n=$('#boMobNav');if(!n||!state.account)return;const r=state.route||'',a=actor();
  const photo=(tenant().professionals||[]).find(p=>p.id===myPro())?.photo;
  const tab=(k,label,svg,show)=>show?`<button type="button" data-mob-tab="${k}" class="${r==='mob-'+k||r===k||(k==='comissoes'&&r==='mob-comissoes')?'on':''}">${svg}<span>${label}</span></button>`:'<span class="mob-gap"></span>';
  n.innerHTML=tab('comissoes','Comissões',SVG.pct,canCom())+tab('comandas','Comandas',SVG.doc,canRoute('comandas'))
   +`<button type="button" data-mob-tab="agenda" class="mid ${r==='agenda'?'on':''}"><i>${SVG.cal}</i><span>Agenda</span></button>`
   +(canRoute('clientes')?tab('clientes','Clientes',SVG.users,true):canRoute('analitico')?tab('analitico','Resultados',SVG.chart,true):'<span class="mob-gap"></span>')
   +`<button type="button" data-mob-tab="menu" class="${r==='mob-menu'||r==='mob-sub'?'on':''}"><em class="av">${photo?`<img src="${esc(photo)}" alt="">`:initials(a.name)}</em><span>Menu</span></button>`;
  $$('[data-mob-tab]').forEach(b=>b.onclick=()=>mobGo(b.dataset.mobTab));
 }
 function head(title,{back=false,act=''}={}){
  if(!$('#boMobHead'))shell();if(!$('#boMobHead'))return;
  $('#boMobTitle').textContent=title;$('#boMobBack').style.visibility=back?'visible':'hidden';$('#boMobAct').innerHTML=act;
 }
 const MOB_TABS=['agenda','comandas','clientes','analitico'];
 function mobGo(k){
  closeModal?.();
  if(k==='comissoes')return pseudo('comissoes','Comissões',renderMobCom);
  if(k==='menu')return pseudo('menu','Menu',renderMobMenu);
  routeTo(k);
 }
 function pseudo(k,title,fn){
  state.mobBack=null;state.route='mob-'+k;$('#content')?.setAttribute('data-route','mob-'+k);$('#appView')?.setAttribute('data-route','mob-'+k);
  $('#pageTitle').textContent=title;fn();navPaint();window.scrollTo(0,0);
 }
 // depois de cada troca de tela: título e botão voltar
 const baseRoute=routeTo;
 routeTo=function(r){state.mobBack=null;let out=baseRoute.apply(this,arguments);if(on()&&r!=='dashboard'&&state.route==='dashboard')out=baseRoute.call(this,'agenda');if(on()){const rt=state.route;head($('#pageTitle')?.textContent||'',{back:!MOB_TABS.includes(rt)});navPaint()}return out};

 // ---------- AGENDA ----------
 const PX=1.6; // pixels por minuto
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
  const cards=appts.map(a=>{const s=timeToMin(a.time),e=s+serviceDuration(a.serviceId);return `<button type="button" class="mag-appt ${stCls(a)}" data-mag-appt="${a.id}" style="top:${y(s)}px;height:${Math.max(28,(e-s)*PX-2)}px"><small>${a.time} - ${minToTime(e)}</small><b>${esc(String(svc(a.serviceId)?.name||'Serviço').toUpperCase())} - ${esc(String(cli(a)).toUpperCase())}</b>${(o=>o&&!['cancelled'].includes(orderState(o))?`<em class="mag-tag ${isOrderOpen(o)?'op':'ok'}">${isOrderOpen(o)?'Comanda aberta':esc(orderStateLabel(o))}</em>`:'')(appointmentOrderFor(a.id))}</button>`}).join('');
  const loose=(t.orders||[]).filter(o=>o.professionalId===state.mobPro&&!o.appointmentId&&(o.date||'')===date&&orderState(o)!=='cancelled');
  const cmdCards=loose.map(o=>{const d=new Date(o.createdAt||date+'T12:00:00'),m0=isNaN(d)?open:d.getHours()*60+d.getMinutes();const dur=Math.max(30,(o.items||[]).filter(i=>i.serviceId).reduce((n,i)=>n+serviceDuration(i.serviceId)*Number(i.qty||1),0));const s0=Math.min(Math.max(open,m0),close-30);return `<button type="button" class="mag-appt cmd" data-mag-cmd="${o.id}" style="top:${y(s0)}px;height:${Math.max(28,Math.min(dur,close-s0)*PX-2)}px"><small>${minToTime(m0)} · Comanda nº ${esc(String(o.number||''))}</small><b>${esc(String(clientNameFor(o)).toUpperCase())}</b><em class="mag-tag ${isOrderOpen(o)?'op':'ok'}">${isOrderOpen(o)?'Comanda aberta · '+fmtBRL(orderTotal(o)):esc(orderStateLabel(o))}</em></button>`}).join('');
  const blk=blocks.map(b=>{const s=timeToMin(b.start),e=timeToMin(b.end);return `<div class="mag-block" style="top:${y(s)}px;height:${(e-s)*PX}px"><small>${b.start} - ${b.end}</small><b>BLOQUEADO${b.reason?' · '+esc(b.reason):''}</b></div>`}).join('');
  const now=apNowMin?apNowMin():0,showNow=date===todayISO()&&now>=open&&now<=close;
  $('#content').innerHTML=`<div class="mag">
   <div class="mag-top"><div class="mag-month"><button type="button" data-mag-week="-7" aria-label="Semana anterior">${SVG.back}</button><b>${MONTHS[base.getMonth()]} ${base.getFullYear()}</b><button type="button" data-mag-week="7" aria-label="Próxima semana" class="fw">${SVG.back}</button></div>
   <div class="mag-week">${days.map(d=>{const x=new Date(d+'T12:00:00');return `<button type="button" data-mag-day="${d}" class="${d===date?'sel':''} ${d===todayISO()?'today':''}"><span>${['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'][x.getDay()]}</span><b>${x.getDate()}</b></button>`}).join('')}</div>
   ${pros.length>1?`<div class="mag-pros">${pros.map(p=>`<button type="button" data-mag-pro="${p.id}" class="${p.id===state.mobPro?'on':''}">${esc(p.name)}</button>`).join('')}</div>`:''}</div>
   ${pro?`<div class="mag-grid" id="magGrid" style="height:${H+20}px">${lines}<div class="mag-col">${off}${blk}${cards}${cmdCards}</div>${showNow?`<div class="mag-now" style="top:${y(now)}px"><em>${minToTime(now)}</em></div>`:''}</div>`:'<div class="empty"><strong>Nenhum profissional ativo</strong></div>'}
   ${canCreateAppointment()||canManageAgendaBlocks()?`<button type="button" class="mob-fab" id="magAdd" aria-label="Novo agendamento">${SVG.plus}</button>`:''}</div>`;
  $$('[data-mag-week]').forEach(b=>b.onclick=()=>{state.agendaDate=addD(date,Number(b.dataset.magWeek));renderAgenda()});
  $$('[data-mag-day]').forEach(b=>b.onclick=()=>{state.agendaDate=b.dataset.magDay;renderAgenda()});
  $$('[data-mag-pro]').forEach(b=>b.onclick=()=>{state.mobPro=b.dataset.magPro;renderAgenda()});
  $$('[data-mag-appt]').forEach(b=>b.onclick=e=>{e.stopPropagation();mobApptSheet(b.dataset.magAppt)});
  $$('[data-mag-cmd]').forEach(b=>b.onclick=e=>{e.stopPropagation();mobCmdView(b.dataset.magCmd)});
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
  $$('[data-mco]').forEach(b=>b.onclick=()=>{const o=t.orders.find(x=>x.id===b.dataset.mco);if(!o)return;mobCmdView(o.id)});
  $('#mcoAdd')?.addEventListener('click',mobCmdNew);
 }

 // ---------- COMANDA NO CELULAR: + → Nova Comanda → itens → Inserir Produto/Serviço ----------
 const CART='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 7H6.2"/><circle cx="9" cy="19" r="1.6"/><circle cx="17" cy="19" r="1.6"/></svg>';
 const USER='<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8.5" r="4.5"/><path d="M3 21c1-4.5 4.6-7 9-7s8 2.5 9 7z"/></svg>';
 const nowLocal=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,16)};
 const money=v=>Number(String(v??'').replace(/\./g,'').replace(',','.'))||0;
 const moneyTxt=v=>Number(v||0).toFixed(2).replace('.',',');
 async function cmdSync(){try{if(CLOUD_MODE)await syncAccountNow();else saveAccount();return true}catch(err){console.error('BarbeOne comanda:',err);toast(err?.message||'Não foi possível salvar. Verifique a internet e tente de novo.');return false}}
 function mobPage(k,title,fn,back){state.route='mob-'+k;$('#pageTitle').textContent=title;fn();head(title,{back:true});state.mobBack=back;navPaint();window.scrollTo(0,0)}
 function mobOrderOf(id){return (tenant().orders||[]).find(o=>o.id===id)}
 function mobCanEdit(o){return !!o&&isOrderOpen(o)&&(!isBarber()||o.professionalId===myPro())}

 // lista para escolher (cliente, produto ou serviço)
 function mobPicker(title,placeholder,items,onPick,{free=false,freeLabel='Sem cadastro'}={}){
  openModal(`<div class="mpk"><h3>${esc(title)}</h3><label class="mpk-q">${SVG.search}<input id="mpkQ" placeholder="${esc(placeholder)}" autocomplete="off"></label><div class="mpk-list" id="mpkList"></div></div>`);
  $('#modal .modal-card')?.classList.add('mpk-card');
  const draw=()=>{const q=($('#mpkQ').value||'').trim(),ql=q.toLowerCase(),qd=q.replace(/\D/g,'');
   const list=items.filter(x=>!q||String(x.name).toLowerCase().includes(ql)||(qd.length>=3&&String(x.phone||'').replace(/\D/g,'').includes(qd))).slice(0,60);
   let html='';
   if(free)html+=`<button type="button" class="mpk-it" data-free="">${'<i class="mpk-ic u">'+USER+'</i>'}<b>${esc(freeLabel)}</b></button>`;
   if(free&&q&&!qd.length&&!list.some(x=>String(x.name).toLowerCase()===ql))html+=`<button type="button" class="mpk-it" data-free="${esc(q)}"><i class="mpk-ic u">${USER}</i><b>Usar “${esc(q)}” sem cadastro</b></button>`;
   html+=list.map(x=>`<button type="button" class="mpk-it" data-pk="${esc(x.id)}"><i class="mpk-ic">${x.photo?`<img src="${esc(x.photo)}" alt="">`:x.icon||''}</i><b>${esc(String(x.name).toUpperCase())}${x.sub?`<small>${esc(x.sub)}</small>`:''}</b></button>`).join('');
   $('#mpkList').innerHTML=html||'<p class="mob-empty">Nada encontrado.</p>';
   $$('#mpkList [data-pk]').forEach(b=>b.onclick=()=>{const x=items.find(i=>String(i.id)===b.dataset.pk);closeModal();onPick(x)});
   $$('#mpkList [data-free]').forEach(b=>b.onclick=()=>{closeModal();onPick({id:'',name:b.dataset.free})});
  };
  $('#mpkQ').oninput=draw;draw();
 }
 const clientItems=()=>(tenant().clients||[]).filter(c=>c.active!==false).map(c=>({id:c.id,name:c.name||'Cliente',phone:c.phone||'',sub:c.phone||'',icon:USER})).sort((a,b)=>a.name.localeCompare(b.name));
 const pickClient=cb=>mobPicker('Escolha o cliente','Nome ou 4 últimos números do telefone',clientItems(),cb,{free:true});

 // 1) Nova comanda
 function mobCmdNew(){
  if(isBarber()&&!myPro())return toast('Seu login não está vinculado a um profissional.');
  const st={type:'client',clientId:'',clientName:'',date:nowLocal(),notes:'',card:''};
  const read=()=>{st.date=$('#mcnDate')?.value||st.date;st.notes=$('#mcnNotes')?.value||'';st.card=$('#mcnCard')?.value||''};
  const draw=()=>{const cn=st.clientId?(tenant().clients.find(c=>c.id===st.clientId)?.name||''):st.clientName;
   const me=(tenant().professionals||[]).find(p=>p.id===myPro())?.name||actor().name||'';
   $('#content').innerHTML=`<div class="mcn"><p class="mcn-lbl">Abrir comanda para:</p>
    <div class="mob-seg"><button type="button" data-mcn-t="client" class="${st.type==='client'?'on':''}">Cliente</button><button type="button" data-mcn-t="staff" class="${st.type==='staff'?'on':''}">Profissional</button></div>
    <label class="mob-field"><span>Data</span><input type="datetime-local" id="mcnDate" value="${st.date}"></label>
    ${st.type==='client'?`<button type="button" class="mob-pick ${cn?'':'ph'}" id="mcnCli">${cn?esc(cn)+(st.clientId?'':' <small>(sem cadastro)</small>'):'Escolha o cliente (opcional)'}</button>`:`<div class="mob-pick">${esc(me)} <small>(consumo do profissional)</small></div>`}
    <label class="mob-field np"><input id="mcnNotes" placeholder="Observação" value="${esc(st.notes)}"></label>
    <label class="mob-field np"><input id="mcnCard" placeholder="Nº Card (opcional)" value="${esc(st.card)}"></label>
    <div class="mob-bottom"><button type="button" class="mob-btn dark" id="mcnSave">Salvar</button></div></div>`;
   $$('[data-mcn-t]').forEach(b=>b.onclick=()=>{read();st.type=b.dataset.mcnT;draw()});
   $('#mcnCli')?.addEventListener('click',()=>{read();pickClient(x=>{st.clientId=x.id||'';st.clientName=x.id?'':(x.name||'');draw()})});
   $('#mcnSave').onclick=async()=>{read();const btn=$('#mcnSave');btn.disabled=true;btn.textContent='Salvando...';
    const t=tenant(),pro=(t.professionals||[]).find(p=>p.id===myPro()),staff=st.type==='staff',d=st.date?new Date(st.date):new Date(),now=new Date().toISOString();
    const o={id:uid(),number:nextOrderNumber(),clientId:staff?'':st.clientId,clientName:staff?`Consumo · ${pro?.name||'Profissional'}`:(st.clientId?'':st.clientName.trim()),clientPhone:'',professionalId:myPro(),date:(st.date||todayISO()).slice(0,10),notes:st.notes.trim(),cardNumber:st.card.trim(),items:[],status:'open',orderType:staff?'staff':'client',appointmentId:'',createdAt:isNaN(d)?now:d.toISOString(),createdBy:actor().name,createdByRole:actorRole(),updatedBy:actor().name,updatedAt:now};
    t.orders=t.orders||[];t.orders.push(o);
    if(!await cmdSync()){t.orders=t.orders.filter(x=>x.id!==o.id);btn.disabled=false;btn.textContent='Salvar';return}
    toast(`Comanda nº ${o.number} aberta.`);mobCmdView(o.id)};
  };
  mobPage('cmd-new','Nova Comanda',draw,()=>mobGo('comandas'));
 }

 // 2) Comanda aberta: cliente, itens e botões + produto / + serviço
 function mobCmdView(id){
  const draw=()=>{const o=mobOrderOf(id);if(!o)return mobGo('comandas');const ed=mobCanEdit(o),staff=o.orderType==='staff';
   const cName=staff?(o.clientName||'Consumo do profissional'):(o.clientId?clientNameFor(o):(o.clientName||'Sem cadastro'));
   const it=o.items||[];
   const items=it.length?it.map(i=>`<div class="mcv-it"><div><b>${esc(i.name||'Item')}</b><span>${Number(i.qty||1)} x ${fmtBRL(i.unitPrice||0)}${i.forUse?' · para uso':''}${i.courtesy?' · cortesia':''}</span></div><b>${fmtBRL(orderItemTotal(i))}</b>${ed?`<button type="button" class="mcv-del" data-mcv-del="${esc(i.id)}" aria-label="Remover item">×</button>`:''}</div>`).join(''):`<div class="mcv-empty"><i>${CART}</i><b>Nenhum item cadastrado</b><span>${ed?'Toque nos botões abaixo para inserir itens na comanda':'Esta comanda não tem itens.'}</span></div>`;
   $('#content').innerHTML=`<div class="mcv"><div class="mob-sec">CLIENTE</div>
    <button type="button" class="mcv-cli" id="mcvCli" ${ed&&!staff?'':'disabled'}><i>${USER}</i><b>${esc(cName)}</b>${ed&&!staff?`<em>${SVG.chev}</em>`:''}</button>
    <div class="mob-sec">ITENS</div><div class="mcv-items">${items}</div>
    <div class="mcv-foot">${ed?`<div class="mcv-chips"><button type="button" class="p" data-mcv-add="product">+ produto</button><button type="button" class="s" data-mcv-add="service">+ serviço</button></div>`:''}
     <div class="mcv-tot"><span>Valor total</span><b>${fmtBRL(orderTotal(o))}</b></div>
     ${ed?`<button type="button" class="mob-btn dark" id="mcvSend">${isBarber()?'Enviar ao caixa':'Salvar comanda'}</button><p class="mcv-note">${isBarber()?'O caixa recebe o pagamento e fecha a comanda.':''}</p>`:`<p class="mcv-note">${esc(orderStateLabel(o))}</p>`}</div></div>`;
   $('#mcvCli')?.addEventListener('click',()=>{if(!ed||staff)return;pickClient(async x=>{const prev={clientId:o.clientId,clientName:o.clientName};o.clientId=x.id||'';o.clientName=x.id?'':(x.name||'');o.updatedAt=new Date().toISOString();o.updatedBy=actor().name;if(!await cmdSync())Object.assign(o,prev);draw()})});
   $$('[data-mcv-del]').forEach(b=>b.onclick=async()=>{if(!confirm('Remover este item da comanda?'))return;const prev=[...(o.items||[])];o.items=prev.filter(i=>i.id!==b.dataset.mcvDel);o.updatedAt=new Date().toISOString();if(!await cmdSync())o.items=prev;draw()});
   $$('[data-mcv-add]').forEach(b=>b.onclick=()=>mobCmdItem(id,b.dataset.mcvAdd));
   $('#mcvSend')?.addEventListener('click',async()=>{const btn=$('#mcvSend');btn.disabled=true;o.updatedAt=new Date().toISOString();o.updatedBy=actor().name;if(await cmdSync()){toast(isBarber()?`Comanda nº ${o.number} enviada ao caixa.`:'Comanda salva.');mobGo('comandas')}else btn.disabled=false});
  };
  const o=mobOrderOf(id);mobPage('cmd','Comanda nº '+(o?.number||''),draw,()=>mobGo('comandas'));
 }

 // 3) Inserir produto / serviço
 function mobCmdItem(id,kind){
  const prod=kind==='product',t=tenant(),st={x:null,price:0,qty:1,use:false,court:false};
  const opts=prod?(t.products||[]).filter(p=>p.active!==false).map(p=>({id:p.id,name:p.name,photo:p.photo||'',price:Number(p.price||0),stock:Number(p.stock||0),use:p.useOnly===true,sub:`Estoque: ${Number(p.stock||0)}${p.useOnly?' · uso':''}`,icon:CART})):(t.services||[]).filter(s=>s.active!==false).map(s=>({id:s.id,name:s.name,price:Number(s.price||0),sub:fmtBRL(s.price||0),icon:SVG.cal}));
  const total=()=>st.use||st.court?0:st.price*st.qty;
  const paint=()=>{const v=$('#mciVal');if(v){v.disabled=st.use||st.court}$('#mciQty').textContent=st.qty;$('#mciTot').textContent=fmtBRL(total())};
  const draw=()=>{
   $('#content').innerHTML=`<div class="mci"><div class="mob-sec">ADICIONAR ITEM</div>
    <button type="button" class="mob-pick ${st.x?'':'ph'}" id="mciPick">${st.x?esc(String(st.x.name).toUpperCase()):prod?'Produto':'Serviço'}</button>
    <label class="mob-field"><span>Valor</span><input id="mciVal" inputmode="decimal" value="${moneyTxt(st.price)}"></label>
    <p class="mci-lbl">Quantidade</p><div class="mci-qty"><button type="button" id="mciMinus" aria-label="Diminuir">−</button><b id="mciQty">${st.qty}</b><button type="button" id="mciPlus" aria-label="Aumentar">+</button></div>
    ${prod?`<label class="mci-tg"><div><b>Para uso</b><small>*O produto marcado como para uso NÃO SERÁ contabilizado na comanda.</small></div><input type="checkbox" id="mciUse" ${st.use?'checked':''}><i></i></label>`:''}
    <label class="mci-tg"><div><b>Cortesia</b></div><input type="checkbox" id="mciCourt" ${st.court?'checked':''}><i></i></label>
    <div class="mci-tot"><b>TOTAL</b><em id="mciTot">${fmtBRL(total())}</em></div>
    <div class="mob-bottom"><button type="button" class="mob-btn dark" id="mciSave">Salvar</button></div></div>`;
   $('#mciPick').onclick=()=>mobPicker(prod?'Escolha o produto':'Escolha o serviço',prod?'Digite o nome do produto':'Digite o nome do serviço',opts,x=>{st.x=x;st.price=x.price;if(prod&&x.use)st.use=true;draw()});
   $('#mciVal').oninput=e=>{st.price=Math.max(0,money(e.target.value));paint()};
   $('#mciMinus').onclick=()=>{st.qty=Math.max(1,st.qty-1);paint()};
   $('#mciPlus').onclick=()=>{st.qty+=1;paint()};
   $('#mciUse')?.addEventListener('change',e=>{st.use=e.target.checked;paint()});
   $('#mciCourt').onchange=e=>{st.court=e.target.checked;paint()};
   paint();
   $('#mciSave').onclick=async()=>{const o=mobOrderOf(id);if(!mobCanEdit(o))return toast('Esta comanda não pode mais ser alterada.');
    if(!st.x)return toast(prod?'Escolha o produto.':'Escolha o serviço.');
    if(prod){const inOrder=(o.items||[]).filter(i=>i.productId===st.x.id).reduce((n,i)=>n+Number(i.qty||0),0);if(inOrder+st.qty>st.x.stock)return toast(`Estoque insuficiente de ${st.x.name}. Disponível: ${st.x.stock}.`)}
    const prev=[...(o.items||[])],free=st.use||st.court;
    const item={id:uid(),type:prod?'product':'service',name:st.x.name,qty:st.qty,unitPrice:free?0:st.price,listPrice:st.x.price,forUse:st.use,courtesy:st.court,professionalId:o.professionalId,addedBy:actor().name,addedAt:new Date().toISOString()};
    if(prod)item.productId=st.x.id;else item.serviceId=st.x.id;
    (o.items=o.items||[]).push(item);if(!prod&&typeof svcAddUseProducts==='function')svcAddUseProducts(o,st.x.id,st.qty);
    o.updatedAt=new Date().toISOString();o.updatedBy=actor().name;
    const btn=$('#mciSave');btn.disabled=true;btn.textContent='Salvando...';
    if(!await cmdSync()){o.items=prev;btn.disabled=false;btn.textContent='Salvar';return}
    toast('Item adicionado.');mobCmdView(id)};
  };
  mobPage('cmd-item',prod?'Inserir Produto':'Inserir Serviço',draw,()=>mobCmdView(id));
 }

 // ---------- tocar no horário da agenda: abrir/ver a comanda daquele atendimento ----------
 function mobApptSheet(id){
  const t=tenant(),a=(t.appointments||[]).find(x=>x.id===id);if(!a)return;
  const o=appointmentOrderFor(a.id),svc=(t.services||[]).find(s=>s.id===a.serviceId),cli=(t.clients||[]).find(c=>c.id===a.clientId)?.name||a.clientName||'Cliente';
  const mine=!isBarber()||a.professionalId===myPro(),canOpen=mine&&!o&&!['cancelled','noshow'].includes(a.status)&&(isBarber()||canRoute('comandas'));
  openModal(`<div class="mpk mas"><h3>${esc(cli)}</h3><p class="mas-sub">${BR(a.date)} · ${esc(a.time)} · ${esc(svc?.name||'Serviço')}</p>
   ${o?`<button type="button" class="mob-btn dark" id="masView">Ver comanda nº ${esc(String(o.number||''))}${isOrderOpen(o)?'':' · '+esc(orderStateLabel(o))}</button>`:''}
   ${canOpen?`<button type="button" class="mob-btn green" id="masOpen">Abrir comanda</button>`:''}
   ${mine?`<button type="button" class="mas-link" id="masEdit">Editar agendamento</button>`:''}</div>`);
  $('#modal .modal-card')?.classList.add('mpk-card');
  $('#masView')?.addEventListener('click',()=>{closeModal();mobCmdView(o.id)});
  $('#masEdit')?.addEventListener('click',()=>{closeModal();appointmentModal(a.id)});
  $('#masOpen')?.addEventListener('click',async()=>{const btn=$('#masOpen');btn.disabled=true;btn.textContent='Abrindo...';
   let ord=createQuickOrderFromAppointment(a.id);
   if(!ord){ord={id:uid(),number:nextOrderNumber(),clientId:a.clientId||'',clientName:a.clientName||'',clientPhone:a.clientPhone||'',professionalId:a.professionalId,date:a.date||todayISO(),notes:a.notes||'',items:[],status:'open',appointmentId:a.id,createdAt:new Date().toISOString(),createdBy:actor().name,createdByRole:actorRole(),updatedBy:actor().name,updatedAt:new Date().toISOString()};t.orders.push(ord)}
   if(!ord.orderType)ord.orderType='client';
   if(!await cmdSync()){t.orders=t.orders.filter(x=>x.id!==ord.id);btn.disabled=false;btn.textContent='Abrir comanda';return}
   closeModal();toast(`Comanda nº ${ord.number} aberta. O caixa já vê na agenda.`);mobCmdView(ord.id)});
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
   ${canInstall()?item('instalar','#1e7fd9',SVG.plus,'Instalar aplicativo',isIOS?'Coloque o BarbeOne na tela inicial do iPhone':'Coloque o BarbeOne na tela inicial do celular'):''}
   ${isProApp()?'':item('webadmin','#0b2240',SVG.ext,'Web Admin','Acesse a versão completa com todas as funcionalidades')}
   ${canRoute('suporte')?item('ajuda','#a3a21b',SVG.help,'Ajuda','Central de ajuda e suporte'):''}
   <button type="button" class="mmn-out" id="mmnOut">Sair</button></div>`;
  $$('[data-mmn]').forEach(b=>b.onclick=()=>{const k=b.dataset.mmn;
   if(k==='cadastros'||k==='financeiro')return pseudo('sub',k==='cadastros'?'Cadastros':'Financeiro',()=>renderSub(k));
   if(k==='aniversario'){state.msgSt=Object.assign(state.msgSt||{},{tab:'aniversario'});return routeTo('mensagens')}
   if(k==='analitico')return routeTo('analitico');
   if(k==='cupons')return routeTo('cupons');
   if(k==='ajuda')return routeTo('suporte');
   if(k==='instalar')return doInstall();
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
 showApp=function(){$('#boIntro')?.remove();const r=baseShow.apply(this,arguments);document.body.classList.remove('bo-auth-pro');$('#authView')?.classList.add('hidden');window.scrollTo(0,0);if(isProApp()&&state.account&&!isBarber())setTimeout(()=>toast('Este app é do profissional. A gestão da barbearia fica em barbeone.com.br no navegador.'),600);['#appView','#content'].forEach(q=>{const e=$(q);if(e&&e.onclick)e.onclick=null});shell();if(on()&&state._mobStarted!==myPro()){state._mobStarted=myPro();routeTo('agenda')}return r};
 MQ.addEventListener?.('change',()=>{if(!state.account)return;shell();if(on()&&['agenda','comandas'].includes(state.route))routeTo(state.route)});
 if(state.account&&!$('#appView')?.classList.contains('hidden')){shell();if(on()){state._mobStarted=true;routeTo('agenda')}}

 // ---------- PWA: instalar na tela inicial (Android e iPhone) ----------
 const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 // app instalado (PWA) = app só do profissional; gestão e fechamento de comanda ficam na versão web
 function isProApp(){return standalone()||new URLSearchParams(location.search).get('app')==='pro'}
 if(isProApp()){
  document.documentElement.classList.add('bo-pro-app');
  if(typeof showLanding==='function'){const baseLanding=showLanding;showLanding=function(){if(typeof showAuth==='function'&&$('#authView'))return showAuth('barber');return baseLanding.apply(this,arguments)}}
 }
 const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 let installEvt=null;
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;if(state.route==='mob-menu')renderMobMenu()});
 window.addEventListener('appinstalled',()=>{installEvt=null;toast('App instalado na tela inicial.')});
 const canInstall=()=>!standalone()&&(!!installEvt||isIOS);
 async function doInstall(){
  if(installEvt){installEvt.prompt();try{await installEvt.userChoice}catch(_){}installEvt=null;if(state.route==='mob-menu')renderMobMenu();return}
  openModal(`<div class="mpk"><h3>Instalar no iPhone</h3><ol class="pwa-ios"><li>Toque no botão <b>Compartilhar</b> <span class="pwa-share">⬆︎</span> na barra do Safari.</li><li>Escolha <b>Adicionar à Tela de Início</b>.</li><li>Toque em <b>Adicionar</b>. O ícone do BarbeOne aparece na sua tela.</li></ol><button type="button" class="mob-btn dark" id="pwaOk">Entendi</button></div>`);
  $('#modal .modal-card')?.classList.add('mpk-card');$('#pwaOk').onclick=closeModal;
 }
 function themeColor(){let m=document.querySelector('meta[name="theme-color"]');if(!m)return;if(!m.dataset.orig)m.dataset.orig=m.content;m.content=document.body.classList.contains('bo-mob')?'#ffffff':m.dataset.orig}
 document.documentElement.classList.toggle('bo-standalone',standalone());
 if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(err=>console.warn('BarbeOne app offline:',err)));

 // ---------- login do app (celular): tela do profissional, como no AppBarber ----------
 if(typeof selectAuthTab==='function'){const baseTab=selectAuthTab;
  selectAuthTab=function(tab='login'){
   const pwa=isProApp();
   if(pwa)tab='barber';
   const r=baseTab.call(this,tab);
   document.body.classList.toggle('bo-auth-pro',pwa);
   proLoginDecor();return r}}
 function proLoginDecor(){
  const f=$('#barberLoginForm');if(!f||f.dataset.boPro)return;f.dataset.boPro='1';
  f.insertAdjacentHTML('afterbegin',`<div class="bap-brand"><img src="barbeone-logo.svg" alt=""><b>BarbeOne</b><span>Área do Profissional</span></div>`);
  const sub=f.querySelector('button[type=submit]');if(sub&&isProApp())sub.textContent='Entrar';
 }

 // ---------- tela de entrada no celular (antes do login) ----------
 const SLIDES=[['Sua barbearia no bolso','Agenda, comandas, caixa e comissões no celular, em tempo real.'],['Agenda sem conflito','Seus clientes agendam pelo link e você vê tudo na hora.'],['Comissão sem conta de cabeça','Cada barbeiro vê o quanto tem a receber, sem planilha.'],['Caixa sempre fechado certo','Entradas, saídas e vales conferidos no fim do dia.']];
 function intro(){
  if(!MQ.matches||isProApp()||$('#boIntro')||sessionStorage.getItem('boIntro')==='1')return;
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
 if(!state.account&&$('#authView')&&!$('#authView').classList.contains('hidden')&&typeof selectAuthTab==='function')selectAuthTab($('.auth-tab.active')?.dataset.authTab||'login');
})();
