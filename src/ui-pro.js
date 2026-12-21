/**
 * BarbeOne — visual profissional: barra azul, menu com submenus e agenda em colunas por profissional.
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

Object.assign(AP_ICONS,{
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 barcode:'<path d="M3 5v14M7 5v14M10 5v14M14 5v14M17 5v14M21 5v14"/>',
 dollar:'<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
 clipboard:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M8 11h8M8 15h6"/>',
 userPlus:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
 search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
 printer:'<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
 chat:'<path d="M21 12a8.5 8.5 0 0 1-12.3 7.6L3 21l1.4-5.1A8.5 8.5 0 1 1 21 12Z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
 gauge:'<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
 help:'<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
 book:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
 register:'<rect x="3" y="10" width="18" height="11" rx="2"/><path d="M7 10V4h10v6M7 14h2M11 14h2M15 14h2M7 17h10"/>',
 caretDown:'<path d="m6 9 6 6 6-6"/>',
 logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'
});

/* ================= MENU LATERAL ================= */
const AP_MENU=[
 {route:'agenda',icon:'calendar',label:'Agenda'},
 {label:'Cadastros',icon:'users',routes:[{r:'clientes',l:'Clientes'},{r:'profissionais',l:'Profissionais'},{r:'servicos',l:'Serviços'},{r:'pacotes',l:'Meus Pacotes',head:'Pacotes',sub:1},{act:'vendaPacotes',l:'Venda de Pacotes',sub:1},{r:'categorias',l:'Categorias',head:'Tipos',sub:1},{act:'tpPagamento',l:'Pagamento',sub:1},{act:'tpDespesas',l:'Despesas',sub:1},{act:'tpReceitas',l:'Receitas',sub:1},{act:'tpContas',l:'Contas',sub:1},{act:'tpEquipamentos',l:'Equipamentos',sub:1},{act:'tpFornecedores',l:'Fornecedores',sub:1},{act:'tpAnamnese',l:'Tipo de Anamnese',sub:1},{act:'tpBandeiras',l:'Bandeiras',sub:1},{act:'tpRemuneracoes',l:'Remunerações',sub:1},{act:'tpDeducoes',l:'Deduções',sub:1},{act:'tpMensagens',l:'Mensagens',sub:1},{r:'produtos',l:'Produtos'},{r:'mensagens',l:'Mensagens p/ Clientes'},{r:'promocoes',l:'Notícias/Promoções'},{r:'satisfacao',l:'Pesquisa de Satisfação'},{r:'lembretes',l:'Lembretes'},{r:'clube',l:'Clube de Clientes'},{r:'cupons',l:'Cupons de Desconto'},{r:'assinaturas',l:'Clubes de Assinatura'}]},
 {label:'Comandas',icon:'receipt',routes:[{r:'comandas',l:'Comandas'},{act:'novaComanda',l:'Nova Comanda'}]},
 {label:'Financeiro',icon:'dollar',routes:[{r:'caixa',l:'Caixa'},{act:'historicoCaixa',l:'Histórico de Caixa'},{r:'despesas',l:'Entrada / Saída'},{r:'comissoes',l:'Comissões'},{act:'finCliente',l:'Conta do Cliente'},{r:'estoque',l:'Estoque'},{act:'finFluxo',l:'Fluxo de Caixa'},{act:'finPro',l:'Conta do Profissional'},{act:'finCaixinha',l:'Caixinha dos Profissionais'}]},
 {route:'dashboard',icon:'gauge',label:'Dashboard',badge:'NOVO'},
 {label:'Relatórios',icon:'chart',routes:[{r:'relatorios',l:'Relatórios'},{r:'analitico',l:'Analítico'},{r:'crescimento',l:'Crescimento'},{r:'metas',l:'Metas'}]},
 {label:'Configurações',icon:'settings',routes:[{r:'configuracoes',l:'Parâmetros'},{act:'listaEspera',l:'Lista de Espera'},{r:'ia-recepcionista',l:'Iara (WhatsApp)'},{r:'planos',l:'Planos'}]},
 {route:'suporte',icon:'help',label:'Ajuda'}
];
const AP_MENU_ACTS={
 novaComanda:{can:()=>typeof canOpenOrder!=='function'||canOpenOrder(),run:()=>orderModal()},
 historicoCaixa:{can:()=>canRoute('caixa'),run:()=>{routeTo('caixa');const d=todayISO();setTimeout(()=>{try{openCashReportModal(addDaysISO(d,-30),d)}catch(e){}},60)}},
 listaEspera:{can:()=>canRoute('agenda'),run:()=>{if(state.route!=='agenda')routeTo('agenda');setTimeout(()=>{try{waitingListModal()}catch(e){}},60)}}
};
window._apOpenGroups=window._apOpenGroups||new Set();
function apNavLabel(r){return (NAV.find(n=>n[0]===r)||[])[2]||r}
function renderNav(){
 const menu=$('#navMenu');if(!menu)return;
 const listed=new Set(AP_MENU.flatMap(g=>g.routes?g.routes.map(x=>x.r).filter(Boolean):[g.route]));
 const extra=NAV.map(n=>n[0]).filter(r=>!listed.has(r)&&canRoute(r));
 const html=AP_MENU.map((g,gi)=>{
  if(g.route){if(!canRoute(g.route))return '';return `<button class="ap-nav-item ${state.route===g.route?'active':''}" data-route="${g.route}">${apIcon(g.icon)}<span>${g.label}</span>${g.badge?`<em class="ap-new">${g.badge}</em>`:''}${state.route===g.route?apIcon('right','ap-nav-chev'):''}</button>`}
  const items=[...g.routes,...(g.label==='Configurações'?extra.map(r=>({r,l:apNavLabel(r)})):[])].filter(x=>x.act?AP_MENU_ACTS[x.act]?.can():canRoute(x.r));if(!items.length)return '';
  const hasActive=items.some(x=>x.r&&x.r===state.route);if(hasActive&&!window._apNavUserToggled)window._apOpenGroups=new Set([gi]);const open=window._apOpenGroups.has(gi);
  return `<div class="ap-nav-group ${open?'open':''} ${hasActive?'has-active':''}"><button class="ap-nav-item" data-ap-group="${gi}">${apIcon(g.icon)}<span>${g.label}</span>${apIcon(open?'caretDown':'left','ap-nav-chev')}</button><div class="ap-nav-sub">${items.map(x=>(x.head?`<div class="ap-nav-subhead">${esc(x.head)}</div>`:'')+(x.act?`<button class="ap-nav-subitem ${x.sub?'ap-nav-sub2':''} ${AP_MENU_ACTS[x.act]?.active?.()?'active':''}" data-ap-act="${x.act}">${esc(x.l)}</button>`:`<button class="ap-nav-subitem ${x.sub?'ap-nav-sub2':''} ${state.route===x.r&&!(x.r==='pacotes'&&state.pkgView==='vendas')&&!(x.r==='categorias'&&state.tiposView&&state.tiposView!=='categorias')&&!(x.r==='despesas'&&state.finView&&state.finView!=='es')&&!(x.r==='caixa'&&state.cashView==='historico')?'active':''}" data-route="${x.r}">${esc(x.l)}</button>`)).join('')}</div></div>`;
 }).join('');
 menu.innerHTML=html;
 $$('#navMenu [data-route]').forEach(b=>b.onclick=()=>{window._apNavUserToggled=false;if(b.dataset.route==='pacotes')state.pkgView='meus';if(b.dataset.route==='categorias')state.tiposView='categorias';if(b.dataset.route==='despesas')state.finView='es';if(b.dataset.route==='caixa')state.cashView='';routeTo(b.dataset.route);$('#sidebar')?.classList.remove('open')});
 $$('#navMenu [data-ap-act]').forEach(b=>b.onclick=()=>{AP_MENU_ACTS[b.dataset.apAct]?.run();$('#sidebar')?.classList.toggle('open',false)});
 $$('#navMenu [data-ap-group]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.apGroup);const was=window._apOpenGroups.has(i);window._apOpenGroups=new Set(was?[]:[i]);window._apNavUserToggled=true;renderNav()});
 apSidebarBrand();
}
function apSidebarBrand(){
 const head=$('#sidebar .sidebar-head');if(!head||!state.account?.tenant)return;
 let box=$('#apShopBrand');if(!box){box=document.createElement('div');box.id='apShopBrand';head.after(box)}
 const t=tenant();let b={};try{b=normalizeBranding()}catch(_){}
 const label=(b.displayName||'').trim()||t.name||'Minha barbearia',src=b.enabled&&typeof brandLogoSrc==='function'?brandLogoSrc(b):'';
 box.innerHTML=`<div class="ap-shop-logo">${src?`<img src="${esc(src)}" alt="Logo ${esc(label)}">`:`<span class="ap-shop-initials">${esc(typeof brandInitials==='function'?brandInitials(label):apInitials(label))}</span>`}</div><button class="ap-shop-name" type="button" ${isOwner()?'data-ap-shop-settings':''} title="${isOwner()?'Personalizar logo e nome':esc(label)}"><span>${esc(label)}</span>${apIcon('caretDown')}</button>${!src&&isOwner()?'<button class="ap-shop-add" type="button" data-ap-shop-settings>Adicionar a logo da barbearia</button>':''}`;
 $$('[data-ap-shop-settings]').forEach(x=>x.onclick=()=>routeTo('configuracoes'));
}

/* ================= BARRA SUPERIOR ================= */
function apRenderTop(){
 const bar=$('#appView .topbar');if(!bar||!state.account?.tenant)return;
 let top=$('#apTop');if(!top){top=document.createElement('div');top.id='apTop';bar.prepend(top)}
 const t=tenant(),a=actor(),onAgenda=state.route==='agenda',barber=isBarber();
 const pros=(t.professionals||[]).filter(p=>p.active!==false),sel=state.agendaProfessionalFilter||'';
 const today=(t.appointments||[]).filter(x=>x.date===todayISO()&&x.status==='scheduled'&&(!barber||x.professionalId===a.professionalId)).length;
 const waiting=(t.waitingList||[]).filter(w=>w.status!=='scheduled').length;
 const icon=(route,name,title,badge,id)=>(!route||canRoute(route))?`<button class="ap-top-ico" ${id?`id="${id}"`:`data-ap-top="${route}"`} title="${title}" aria-label="${title}">${apIcon(name)}${badge?`<em>${badge>99?'99+':badge}</em>`:''}</button>`:'';
 top.innerHTML=`<div class="ap-top-brand"><img src="barbeone-logo.svg" alt=""><b>Barbe<span>One</span></b></div>
  <button class="ap-top-ico ap-top-menu" id="apMenuBtn" title="Mostrar/ocultar menu" aria-label="Menu">${apIcon('menu')}</button>
  ${canRoute('clube')?`<button class="ap-top-ico" data-ap-top="clube" title="Fidelidade" aria-label="Fidelidade">${apIcon('star')}</button>`:''}
  ${onAgenda&&!barber?`<label class="ap-top-pros"><span>Profissionais:</span><select id="apTopPros">${`<option value="">${pros.length} profissiona${pros.length===1?'l selecionado':'is selecionados'}</option>`}${pros.map(p=>`<option value="${p.id}" ${sel===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}</select></label>`:`<b class="ap-top-title">${esc($('#pageTitle')?.textContent||'')}</b>`}
  <div class="ap-top-right">
   ${icon(null,'search','Buscar cliente',0,'apTopSearch')}
   ${icon('estoque','barcode','Estoque')}
   <span class="ap-top-sep"></span>
   ${icon('caixa','dollar','Caixa')}
   ${icon('comandas','clipboard','Comandas')}
   ${icon('agenda','calendar','Agendamentos de hoje a confirmar',today)}
   ${icon('mensagens','mail','Mensagens')}
   ${icon('clientes','userPlus','Clientes',waiting?0:0)}
   <span class="ap-top-sep"></span>
   <div class="ap-top-user"><button id="apUserBtn" type="button" aria-label="Menu do usuário"><span class="ap-top-avatar">${esc(apInitials(a.name||'BO'))}</span>${apIcon('caretDown')}</button>
    <div class="ap-user-menu hidden" id="apUserMenu"><div class="ap-user-head"><b>${esc(a.name||'Usuário')}</b><span>${esc(typeof accessRoleLabel==='function'?accessRoleLabel(a.role):'')}</span></div>${canRoute('configuracoes')?'<button data-ap-top="configuracoes">'+apIcon('settings')+'Configurações</button>':''}${canRoute('planos')?'<button data-ap-top="planos">'+apIcon('card')+'Planos</button>':''}<button id="apLogout">${apIcon('logout')}Sair</button></div>
   </div>
  </div>`;
 $$('#apTop [data-ap-top]').forEach(b=>b.onclick=()=>{$('#apUserMenu')?.classList.add('hidden');routeTo(b.dataset.apTop)});
 $('#apTopSearch')?.addEventListener('click',()=>{if(typeof quickClientSearchModal==='function')quickClientSearchModal();else $('#globalClientSearch')?.click()});
 $('#apMenuBtn').onclick=()=>{if(window.innerWidth<=900)$('#sidebar')?.classList.toggle('open');else document.body.classList.toggle('ap-collapsed')};
 $('#apUserBtn').onclick=e=>{e.stopPropagation();$('#apUserMenu').classList.toggle('hidden')};
 $('#apLogout').onclick=()=>$('#logoutBtn')?.click();
 $('#apTopPros')?.addEventListener('change',e=>{state.agendaProfessionalFilter=e.target.value;renderAgenda()});
 apFloating();
}
document.addEventListener('click',()=>$('#apUserMenu')?.classList.add('hidden'));
function apFloating(){
 const app=$('#appView');if(!app)return;
 if(!$('#apCashTab')&&canRoute('caixa')){const b=document.createElement('button');b.id='apCashTab';b.type='button';b.title='Abrir o caixa';b.innerHTML=`${apIcon('register')}<span>Caixa</span>`;b.onclick=()=>{state.cashDate=state.agendaDate||todayISO();routeTo('caixa')};app.appendChild(b)}
 if(!$('#apChatBtn')&&canRoute('suporte')){const b=document.createElement('button');b.id='apChatBtn';b.type='button';b.title='Ajuda e suporte';b.setAttribute('aria-label','Ajuda e suporte');b.innerHTML=apIcon('chat');b.onclick=()=>routeTo('suporte');app.appendChild(b)}
}

/* ================= AGENDA ================= */
const AP_ROW=26,AP_STEP=15;
const AP_MONTHS=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
function apCap(s){return s?s.charAt(0).toUpperCase()+s.slice(1):s}
function apTitleDate(iso){const d=new Date(iso+'T12:00:00');return `${apCap(d.toLocaleDateString('pt-BR',{weekday:'long'}))}, ${String(d.getDate()).padStart(2,'0')}/${AP_MONTHS[d.getMonth()]}/${d.getFullYear()}`}
function apLongDate(iso){return apCap(new Date(iso+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}
function apNowMin(){const d=new Date();return d.getHours()*60+d.getMinutes()}
function apInitials(name){return String(name||'?').trim().split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0]).join('').toUpperCase()||'?'}
function apStatus(a){
 if(a.status==='cancelled')return {key:'cancelled',label:'Cancelado'};
 if(a.status==='noshow')return {key:'noshow',label:'Não compareceu'};
 const order=(tenant().orders||[]).find(o=>o.appointmentId===a.id);
 if(a.status==='done'||(order&&orderState(order)==='closed'))return {key:'done',label:'Concluído'};
 if(a.type==='walkin')return {key:'walkin',label:'Encaixe'};
 if(appointmentConfirmationStatus(a)==='confirmed')return {key:'confirmed',label:'Confirmado'};
 return {key:'pending',label:'Aguardando confirmação'};
}
function apWhatsLink(phone){const n=typeof normalizePhone==='function'?normalizePhone(phone):String(phone||'').replace(/\D/g,'');if(n.length<10)return '';return `https://wa.me/${n.length<=11?'55'+n:n}`}
function apGo(date){state.agendaDate=date||todayISO();const done=()=>renderAgenda();if(CLOUD_MODE&&typeof refreshAppointmentsFromCloud==='function')refreshAppointmentsFromCloud(false).then(done,done);else done()}

function renderAgenda(){
 const t=tenant(),barber=isBarber(),allPros=barber?t.professionals.filter(p=>p.id===actor().professionalId&&p.active!==false):t.professionals.filter(p=>p.active!==false),date=state.agendaDate;
 if(barber)state.agendaProfessionalFilter=actor().professionalId;
 const proFilter=state.agendaProfessionalFilter||'',catFilter=state.agendaCategoryFilter||'';
 const pros=proFilter?allPros.filter(p=>p.id===proFilter):allPros;
 const list=t.appointments.filter(a=>a.date===date&&(!barber||a.professionalId===actor().professionalId)&&(!proFilter||a.professionalId===proFilter)&&(!catFilter||t.services.find(s=>s.id===a.serviceId)?.categoryId===catFilter));
 const view=state.agendaView||'day',cat=(t.serviceCategories||[]).find(c=>c.id===catFilter);
 $('#content').innerHTML=`${barber?'<div class="access-banner"><div><b>Minha agenda</b><span>Você vê somente seus horários. Clique no atendimento para abrir a comanda.</span></div></div>':''}
 <div class="ap-layout ${barber?'ap-no-side':''}">
  <section class="ap-main">
   <div class="ap-toolbar">
    <div class="ap-tb-left"><button class="ap-dark-btn" id="prevDay" aria-label="Anterior">${apIcon('left')}</button><button class="ap-dark-btn" id="nextDay" aria-label="Próximo">${apIcon('right')}</button><button class="ap-light-btn" id="agendaToday">Hoje</button>${canCreateAppointment()?`<button class="ap-walkin-btn" id="newWalkIn">${apIcon('plus')}Encaixe</button>`:''}</div>
    <div class="ap-tb-center"><button class="ap-title" id="agendaDatePick" type="button" title="Escolher data">${apTitleDate(date)}</button><input class="ap-date-native" id="agendaDate" type="date" value="${date}" tabindex="-1" aria-label="Escolher data">${cat?`<button class="ap-cat-pill" id="apClearCat" title="Remover filtro">${esc(cat.name)} ✕</button>`:''}</div>
    <div class="ap-tb-right"><div class="ap-seg"><button class="${view==='day'?'on':''}" data-agenda-view="day">Dia</button><button class="${view==='week'?'on':''}" data-agenda-view="week">Semana</button><button class="${view==='month'?'on':''}" data-agenda-view="month">Mês</button></div><button class="ap-dark-btn" id="apPrint" title="Imprimir agenda" aria-label="Imprimir agenda">${apIcon('printer')}</button><button class="ap-dark-btn" id="refreshAgendaCloud" title="Atualizar agenda" aria-label="Atualizar agenda">${apIcon('refresh')}</button></div>
   </div>
   ${!pros.length?`<div class="ap-empty">${apIcon('users')}<strong>${barber?'Seu acesso não está ligado a um profissional ativo':'Cadastre sua equipe primeiro'}</strong><span>${barber?'Peça ao proprietário para revisar seu cadastro.':'A agenda mostra uma coluna para cada profissional ativo.'}</span>${!barber?'<button class="ap-light-btn" data-route="profissionais">Cadastrar profissional</button>':''}</div>`:view==='day'?agendaGrid(pros,list,allPros):view==='week'?`<div class="ap-other-view">${agendaWeek(pros)}</div>`:`<div class="ap-other-view">${agendaMonth(pros)}</div>`}
  </section>
  ${!barber?agendaSidePanel():''}
 </div>`;
 $('#refreshAgendaCloud').onclick=async()=>{const btn=$('#refreshAgendaCloud');btn.disabled=true;btn.classList.add('spin');try{const total=await refreshAppointmentsFromCloud(false);renderAgenda();toast(`Agenda atualizada: ${(tenant().appointments||[]).filter(a=>a.date===state.agendaDate).length} agendamento(s) neste dia · ${total} no total.`)}catch(err){console.error(err);toast(`Erro ao atualizar agenda: ${String(err?.message||err).slice(0,140)}`)}finally{btn.disabled=false;btn.classList.remove('spin')}};
 $('#newAppointment')?.addEventListener('click',()=>appointmentModal());$('#newWalkIn')?.addEventListener('click',()=>walkInModal());
 $('#agendaDate').onchange=e=>apGo(e.target.value);
 $('#agendaDatePick').onclick=()=>{const i=$('#agendaDate');try{i.showPicker()}catch(_){i.focus();i.click()}};
 $('#prevDay').onclick=()=>moveAgenda(view==='week'?-7:view==='month'?-30:-1);$('#nextDay').onclick=()=>moveAgenda(view==='week'?7:view==='month'?30:1);$('#agendaToday').onclick=()=>apGo(todayISO());
 $('#apPrint').onclick=()=>window.print();
 $('#apClearCat')?.addEventListener('click',()=>{state.agendaCategoryFilter='';renderAgenda()});
 $$('[data-agenda-view]').forEach(b=>b.onclick=()=>{state.agendaView=b.dataset.agendaView;renderAgenda()});
 $$('#content [data-route]').forEach(b=>b.onclick=()=>routeTo(b.dataset.route));
 bindAgendaInteractions();
 $$('[data-ap-wa]').forEach(a=>a.addEventListener('click',e=>e.stopPropagation()));
 apScrollToStart();apRenderTop();
}
function apRange(list,pros){
 const t=tenant(),open=timeToMin(t.openTime||'08:00'),close=timeToMin(t.closeTime||'20:00');
 let first=open,last=close;
 list.filter(a=>pros.some(p=>p.id===a.professionalId)).forEach(a=>{const s=timeToMin(a.time);first=Math.min(first,s);last=Math.max(last,s+serviceDuration(a.serviceId))});
 return {open,close,start:Math.max(0,Math.floor((first-60)/60)*60),end:Math.min(1440,Math.ceil((last+60)/60)*60)};
}
function agendaGrid(pros,list,allPros){
 const t=tenant(),date=state.agendaDate,{open,close,start,end}=apRange(list,pros),rows=(end-start)/AP_STEP,height=rows*AP_ROW;
 const times=[];for(let m=start;m<end;m+=AP_STEP)times.push(m);
 const y=m=>((m-start)/AP_STEP)*AP_ROW,isToday=date===todayISO(),now=apNowMin(),showNow=isToday&&now>=start&&now<end;
 const num=p=>String(((allPros||pros).findIndex(x=>x.id===p.id))+1).padStart(2,'0');
 const headCells=pros.map(p=>`<div class="ap-ph" title="${esc(p.name)}"><b>${num(p)} ${esc(String(p.name).toUpperCase())}</b><span>${esc(String(p.role||'Barbeiro').toUpperCase())}</span></div>`).join('');
 const timeCol=`<div class="ap-times" style="height:${height}px">${times.map(m=>`<div class="ap-time" style="top:${y(m)}px">${minToTime(m)}</div>`).join('')}</div>`;
 const cols=pros.map(p=>{
  const blocks=(t.blockedSlots||[]).filter(b=>b.professionalId===p.id&&b.date===date);
  const slots=times.map(m=>{const off=m<open||m>=close,blocked=blocks.some(b=>m>=timeToMin(b.start)&&m<timeToMin(b.end)),clickable=!off&&!blocked&&(canCreateAppointment()||canManageAgendaBlocks());return `<div class="ap-slot ${clickable?'can-book':''}" style="top:${y(m)}px" ${clickable?`data-slot-pro="${p.id}" data-slot-time="${minToTime(m)}" data-slot-date="${date}" role="button" tabindex="0" aria-label="${minToTime(m)} com ${esc(p.name)}"`:''}><span class="ap-slot-hint">${minToTime(m)}</span></div>`}).join('');
  const offs=[open>start?`<div class="ap-off" style="top:0;height:${y(open)}px"><span>00:00 - ${minToTime(open)}</span></div>`:'',close<end?`<div class="ap-off" style="top:${y(close)}px;height:${height-y(close)}px"><span>${minToTime(close)} - 23:59</span></div>`:''].join('');
  const blockHtml=blocks.map(b=>{const s=Math.max(start,timeToMin(b.start)),e=Math.min(end,timeToMin(b.end));if(e<=s)return '';const lunch=/almo|intervalo|pausa/i.test(b.reason||'');return `<div class="ap-block ${lunch?'lunch':''}" data-ap-block="${b.id}" style="top:${y(s)+1}px;height:${y(e)-y(s)-2}px" title="${esc(b.reason||'Horário bloqueado')}"><span>${esc(b.start)} - ${esc(b.end)}</span>${lunch?`<small>${esc(b.reason)}</small>`:`<b>BLOQUEADO</b>${b.reason?`<small>${esc(b.reason)}</small>`:''}`}</div>`}).join('');
  const cards=list.filter(a=>a.professionalId===p.id).sort((a,b)=>(a.status==='cancelled')-(b.status==='cancelled')).map(a=>appointmentTimelineCard(a,y(timeToMin(a.time)),(Math.max(AP_STEP,serviceDuration(a.serviceId))/AP_STEP)*AP_ROW)).join('');
  const cmdCards=(t.orders||[]).filter(o=>o.professionalId===p.id&&!o.appointmentId&&(o.date||'')===date&&orderState(o)!=='cancelled').map(o=>{const d=new Date(o.createdAt||date+'T12:00:00'),m0=isNaN(d)?open:d.getHours()*60+d.getMinutes();const dur=Math.max(30,(o.items||[]).filter(i=>i.serviceId).reduce((n,i)=>n+serviceDuration(i.serviceId)*Number(i.qty||1),0));const s0=Math.min(Math.max(start,Math.floor(m0/AP_STEP)*AP_STEP),end-AP_STEP),h=Math.max(22,(Math.min(dur,end-s0)/AP_STEP)*AP_ROW-2),os=orderState(o),total=(o.items||[]).reduce((n,i)=>n+Number(i.unitPrice||0)*Number(i.qty||1),0);return `<div class="ap-card ap-cmd ${os==='closed'?'paid':''}" data-ap-order="${o.id}" style="top:${y(s0)+1}px;height:${h}px" title="Comanda nº ${esc(o.number||'')} · ${esc(o.clientName||'Sem cadastro')}"><div class="ap-card-top"><b>${minToTime(m0)} · COMANDA Nº ${esc(o.number||'')}</b></div><b class="ap-card-name">${esc(String(o.clientName||t.clients.find(c=>c.id===o.clientId)?.name||'Sem cadastro').toUpperCase())}</b><span class="ap-card-info"><i class="ap-chip">${os==='closed'?'PAGO':'NO CAIXA'}</i>${(o.items||[]).length} item(ns) · ${fmtBRL(total)}</span></div>`}).join('');
  return `<div class="ap-col" style="height:${height}px">${slots}${offs}${blockHtml}${cards}${cmdCards}</div>`;
 }).join('');
 return `<div class="ap-board ${state.apBlockMode?'block-mode':''}" id="apBoard" style="--cols:${pros.length}">
  <div class="ap-row ap-head"><div class="ap-corner">Horário</div>${headCells}</div>
  <div class="ap-row ap-body">${timeCol}${cols}${showNow?`<div class="ap-now-line" style="top:${y(now)}px"><em>${minToTime(now)}</em></div>`:''}</div>
  <div class="ap-row ap-foot"><div class="ap-corner">Horário</div>${headCells}</div>
 </div>`;
}
function appointmentTimelineCard(a,top,height){
 const t=tenant(),c=t.clients.find(x=>x.id===a.clientId),s=t.services.find(x=>x.id===a.serviceId),st=apStatus(a),end=minToTime(timeToMin(a.time)+serviceDuration(a.serviceId));
 const order=(t.orders||[]).find(o=>o.appointmentId===a.id),os=order?orderState(order):'';
 const chip=os==='open'?'<i class="ap-chip">NO CAIXA</i>':os==='closed'?'<i class="ap-chip">PAGO</i>':st.key==='walkin'?'<i class="ap-chip">ENCAIXE</i>':'';
 const name=a.clientName||c?.name||'Cliente',phone=a.clientPhone||c?.phone||'',wa=apWhatsLink(phone);
 const h=Math.max(22,height-2),size=h<36?'xs':h<60?'s':'';
 const sub=typeof clubSubscriberButton==='function'?clubSubscriberButton(c?.id||a.clientId):'';
 const svc=String(s?.name||'Serviço').toUpperCase();
 return `<div class="ap-card s-${st.key} ${size?'sz-'+size:''}" data-appt="${a.id}" style="top:${top+1}px;height:${h}px" title="${esc(name)} · ${esc(s?.name||'Serviço')} · ${a.time}–${end} · ${st.label}">
  <div class="ap-card-top"><b>${a.time} - ${end}</b></div>
  <b class="ap-card-name">${esc(String(name).toUpperCase())}${sub}</b>
  <span class="ap-card-info">${chip}${phone?esc(phone)+' - ':''}${esc(svc)}</span>
  ${wa?`<a class="ap-wa" data-ap-wa href="${wa}" target="_blank" rel="noopener" title="Conversar no WhatsApp" aria-label="WhatsApp de ${esc(name)}">${apIcon('whatsapp')}</a>`:''}
 </div>`;
}
function apScrollToStart(){const b=$('#apBoard');if(!b)return;const line=b.querySelector('.ap-now-line'),off=b.querySelector('.ap-off');const top=line?parseFloat(line.style.top)-AP_ROW*6:off?parseFloat(off.style.height)-AP_ROW*4:0;b.scrollTop=Math.max(0,top)}
function bindAgendaInteractions(){
 $$('[data-slot-pro]').forEach(cell=>{const open=()=>{const pro=cell.dataset.slotPro,time=cell.dataset.slotTime,date=cell.dataset.slotDate||state.agendaDate;if(state.apBlockMode&&canManageAgendaBlocks()){agdNewModal({professionalId:pro,date,time},'bloquear')}else if(canCreateAppointment())appointmentModal(null,{professionalId:pro,time,date})};cell.addEventListener('click',open);cell.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}})});
 $$('[data-club-summary]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();openClubSummary(b.dataset.clubSummary)}));
 $$('[data-appt]').forEach(x=>x.addEventListener('click',e=>{e.stopPropagation();appointmentModal(x.dataset.appt)}));
 $$('[data-ap-block]').forEach(x=>x.addEventListener('click',()=>apBlockDetail(x.dataset.apBlock)));
 $$('[data-ap-order]').forEach(x=>x.addEventListener('click',e=>{e.stopPropagation();viewOrderModal(x.dataset.apOrder)}));
 $$('[data-agenda-date]').forEach(b=>b.onclick=()=>{if(b.closest('.ap-other-view'))state.agendaView='day';apGo(b.dataset.agendaDate)});
 $('#apBlockMode')?.addEventListener('change',e=>{state.apBlockMode=e.target.checked;$('#apBoard')?.classList.toggle('block-mode',state.apBlockMode);if(state.apBlockMode)toast('Modo bloqueio: clique no horário que deseja bloquear.')});
 $('#apCategories')?.addEventListener('click',apCategoriesModal);
 $('#freeSlotsBtn')?.addEventListener('click',apFreeSlotsModal);$('#waitingListBtn')?.addEventListener('click',waitingListModal);$('#appointmentListBtn')?.addEventListener('click',appointmentListModal);
 $('#agendaServicesBtn')?.addEventListener('click',()=>routeTo('servicos'));
 $('#apLegendToggle')?.addEventListener('click',()=>{state.apLegendOpen=!state.apLegendOpen;$('#apLegend')?.classList.toggle('open',state.apLegendOpen);$('#apLegendToggle').textContent=state.apLegendOpen?'−':'+'});
 $$('[data-ap-month]').forEach(b=>b.onclick=()=>{const d=new Date(state.agendaDate+'T12:00:00'),day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+Number(b.dataset.apMonth));d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));apGo(`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`)});
 $('#apCalToday')?.addEventListener('click',()=>apGo(todayISO()));
}
function apBlockDetail(id){
 const t=tenant(),b=(t.blockedSlots||[]).find(x=>x.id===id);if(!b)return;const p=t.professionals.find(x=>x.id===b.professionalId);
 openModal(`<h2>Horário bloqueado</h2><p><b>${esc(p?.name||'-')}</b><br>${fmtDate(b.date)} · ${esc(b.start)} – ${esc(b.end)}${b.reason?`<br>Motivo: ${esc(b.reason)}`:''}</p>${canManageAgendaBlocks()?'<button class="btn btn-outline" id="apUnblock">Desbloquear este horário</button>':''}`);
 $('#apUnblock')?.addEventListener('click',()=>{t.blockedSlots=(t.blockedSlots||[]).filter(x=>x.id!==id);saveAccount();closeModal();toast('Horário desbloqueado.');renderAgenda()});
}
function apCategoriesModal(){
 const t=tenant(),cats=t.serviceCategories||[],cur=state.agendaCategoryFilter||'';
 openModal(`<h2>Agenda por categorias</h2><p class="muted small">Mostre na agenda só os atendimentos de uma categoria de serviço.</p><div class="ap-cat-list"><button class="${!cur?'on':''}" data-ap-cat="">Todas as categorias</button>${cats.map(c=>`<button class="${cur===c.id?'on':''}" data-ap-cat="${c.id}">${esc(c.name)}</button>`).join('')}</div>${!cats.length?'<p class="muted small">Nenhuma categoria cadastrada ainda. Crie em Cadastros › Categorias.</p>':''}`);
 $$('[data-ap-cat]').forEach(b=>b.onclick=()=>{state.agendaCategoryFilter=b.dataset.apCat;closeModal();renderAgenda()});
}
function apMonthCells(){const cells=monthCells(state.agendaDate);let last=cells.length;while(last>7&&cells.slice(last-7,last).every(c=>!c.inMonth))last-=7;return cells.slice(0,last)}
function miniCalendar(){
 const base=new Date(state.agendaDate+'T12:00:00'),today=todayISO();
 return `<div class="ap-cal"><div class="ap-cal-head"><button data-ap-month="-1" aria-label="Mês anterior">«</button><b>${apCap(base.toLocaleDateString('pt-BR',{month:'long'}))} ${base.getFullYear()}</b><button data-ap-month="1" aria-label="Próximo mês">»</button></div><div class="ap-cal-week">${['Do','Se','Te','Qu','Qu','Se','Sa'].map(x=>`<span>${x}</span>`).join('')}</div><div class="ap-cal-days">${apMonthCells().map(c=>c.inMonth?`<button class="${c.iso===state.agendaDate?'sel':''} ${c.iso===today?'today':''}" data-agenda-date="${c.iso}">${c.day}</button>`:'<span></span>').join('')}</div><button class="ap-cal-today" id="apCalToday">Hoje</button></div>`;
}
function agendaSidePanel(){
 const t=tenant(),wait=(t.waitingList||[]).filter(w=>w.status!=='scheduled').length;
 const legend=[['confirmed','Confirmado pelo cliente'],['pending','Aguardando confirmação'],['done','Concluído / pago'],['walkin','Encaixe'],['noshow','Não compareceu'],['blocked','Bloqueado'],['off','Fora do expediente']];
 return `<aside class="ap-side">
  <div class="ap-side-top">${canManageAgendaBlocks()?`<label class="ap-check"><input type="checkbox" id="apBlockMode" ${state.apBlockMode?'checked':''}> Bloquear Horário</label>`:''}<button class="ap-teal-btn" id="apCategories">${apIcon('list')}Agenda por Categorias</button></div>
  <div class="ap-box ap-box-blue">${miniCalendar()}
   <div class="ap-side-btns"><button class="ap-gray-btn" id="freeSlotsBtn">${apIcon('calendar')}Horários disponíveis</button><button class="ap-gray-btn" id="appointmentListBtn">${apIcon('list')}Lista de Agendamentos</button><button class="ap-purple-btn" id="waitingListBtn">${apIcon('users')}Lista de Espera${wait?` <em>${wait}</em>`:''}</button></div>
  </div>
  <button class="ap-box ap-box-link" id="agendaServicesBtn">${apIcon('book')}<b>Produtos / Serviços</b></button>
  <div class="ap-box ap-box-blue ap-legend-box"><div class="ap-legend-head">${apIcon('info')}<b>Legenda</b><button id="apLegendToggle" aria-label="Mostrar legenda">${state.apLegendOpen?'−':'+'}</button></div><div class="ap-legend ${state.apLegendOpen?'open':''}" id="apLegend">${legend.map(([k,l])=>`<div><i class="lg-${k}"></i>${l}</div>`).join('')}</div></div>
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
setInterval(()=>{if(state.route==='agenda'&&(state.agendaView||'day')==='day'&&state.agendaDate===todayISO()&&$('#modal')?.classList.contains('hidden')){const b=$('#apBoard');if(b){const top=b.scrollTop;renderAgenda();const nb=$('#apBoard');if(nb)nb.scrollTop=top}}},60000);

/* ================= APLICA ================= */
if(typeof routeTo==='function'&&!window._apRouteWrapped){const original=routeTo;window._apRouteWrapped=true;routeTo=function(r){const out=original.apply(this,arguments);try{apRenderTop()}catch(err){console.error(err)}return out}}
if(typeof applyTenantBranding==='function'&&!window._apBrandWrapped){const original=applyTenantBranding;window._apBrandWrapped=true;applyTenantBranding=function(){const out=original.apply(this,arguments);try{apSidebarBrand()}catch(_){}return out}}
(function apApply(){
 document.body.classList.add('ap-theme');
 try{if($('#navMenu')?.children.length)renderNav()}catch(err){console.error(err)}
 try{if(state.account?.tenant){apRenderTop();if(state.route==='agenda'&&$('#content'))renderAgenda()}}catch(err){console.error('Agenda nova:',err)}
})();

/* ================= CAIXA ================= */
function cxCalendar(viewDate){
 const base=new Date(viewDate+'T12:00:00'),today=todayISO(),cash=tenant().cash||[];
 const days=new Set(cash.map(c=>c.date));
 let cells=monthCells(viewDate),last=cells.length;while(last>7&&cells.slice(last-7,last).every(c=>!c.inMonth))last-=7;cells=cells.slice(0,last);
 return `<div class="ap-cal"><div class="ap-cal-head"><button data-cx-month="-1" aria-label="Mês anterior">«</button><b>${apCap(base.toLocaleDateString('pt-BR',{month:'long'}))} ${base.getFullYear()}</b><button data-cx-month="1" aria-label="Próximo mês">»</button></div><div class="ap-cal-week">${['Do','Se','Te','Qu','Qu','Se','Sa'].map(x=>`<span>${x}</span>`).join('')}</div><div class="ap-cal-days">${cells.map(c=>c.inMonth?`<button class="${c.iso===viewDate?'sel':''} ${c.iso===today?'today':''} ${days.has(c.iso)?'cx-has':''}" data-cx-date="${c.iso}">${c.day}</button>`:'<span></span>').join('')}</div><button class="ap-cal-today" id="cashToday">Hoje</button></div>`;
}
function cxGo(date){state.cashDate=date||todayISO();renderCash()}
function renderCashPage(){
 if(!canManageCash())return routeTo('dashboard');
 const t=tenant(),ses=activeCashSession(),viewDate=state.cashDate||todayISO(),day=cashDayTotals(viewDate),openOrders=(t.orders||[]).filter(isOrderOpen).sort((a,b)=>(b.createdAt||'').localeCompare(a.createdAt||''));
 const canOperate=!!ses&&viewDate===ses.openDate;
 const movements=[...day.transactions].sort((a,b)=>(b.createdAt||b.date||'').localeCompare(a.createdAt||a.date||''));
 const pay=cashPaymentBreakdown(day.transactions),other=Number(pay.Transferência||0)+Number(pay.Outros||0);
 const appts=(t.appointments||[]).filter(a=>a.date===viewDate&&a.status!=='cancelled').sort((a,b)=>(a.time||'').localeCompare(b.time||''));
 const status=ses?`<div class="cx-status open"><span class="cx-dot"></span><div><small>Situação</small><b>Caixa aberto</b></div><div><small>Aberto por</small><b>${esc(ses.openedBy||'-')}</b></div><div><small>Data de abertura</small><b>${fmtDate(ses.openDate)}</b></div><div><small>Valor inicial</small><b>${fmtBRL(ses.openingAmount)}</b></div><button class="cx-close-btn" id="closeCash">${apIcon('lock')}Encerrar caixa</button></div>`:`<div class="cx-status closed"><span class="cx-dot"></span><div><small>Situação</small><b>Caixa fechado</b></div><div><small>Data</small><b>${fmtDate(todayISO())}</b></div><div><small>Responsável</small><b>${esc(actor().name)}</b></div><button class="cx-open-btn" id="openCash">${apIcon('register')}Abrir caixa</button></div>`;
 const other_day=ses&&ses.openDate!==todayISO()?`<div class="cx-alert">${apIcon('info')}<span>O caixa aberto é do dia <b>${fmtDate(ses.openDate)}</b>. Encerre esse caixa para poder receber hoje.</span></div>`:'';
 const receive=a=>{const o=appointmentOrderFor(a.id),st=o?orderState(o):'';if(st==='closed')return '<span class="cx-tag paid">PAGO</span>';if(a.status==='noshow')return '<span class="cx-tag noshow">FALTOU</span>';if(!canOperate)return '<span class="cx-tag muted">Caixa fechado</span>';return `<button class="cx-mini-btn" data-cash-appt-receive="${a.id}">${st==='open'?'Receber':'Criar + receber'}</button>`};
 $('#content').innerHTML=`
 <div class="ap-layout cx-layout">
  <section class="ap-main cx-main">
   <div class="ap-toolbar">
    <div class="ap-tb-left"><button class="ap-dark-btn" id="cxPrev" aria-label="Dia anterior">${apIcon('left')}</button><button class="ap-dark-btn" id="cxNext" aria-label="Próximo dia">${apIcon('right')}</button><button class="ap-light-btn" id="cxTodayBtn">Hoje</button></div>
    <div class="ap-tb-center"><button class="ap-title" id="cxDatePick" type="button" title="Escolher data">Caixa · ${apTitleDate(viewDate)}</button><input class="ap-date-native" id="cashDayInput" type="date" value="${viewDate}" tabindex="-1" aria-label="Escolher data"></div>
    <div class="ap-tb-right"><button class="ap-dark-btn" id="cashReport" title="Relatório de caixa" aria-label="Relatório de caixa">${apIcon('report')}</button><button class="ap-dark-btn" id="cxPrint" title="Imprimir" aria-label="Imprimir">${apIcon('printer')}</button><button class="ap-dark-btn" id="cashRefresh" title="Atualizar" aria-label="Atualizar">${apIcon('refresh')}</button></div>
   </div>
   ${status}${other_day}
   ${ses&&openOrders.length?`<div class="cx-alert warn">${apIcon('info')}<span><b>${openOrders.length} comanda(s) em aberto.</b> Você ainda pode encerrar o caixa; o sistema pedirá confirmação.</span><button class="cx-mini-btn" id="cashResolveOpenOrders">Ver comandas</button></div>`:''}
   <div class="cx-actions">
    <button class="cx-act entry" id="newEntry" ${canOperate?'':'disabled'}>${apIcon('trendUp')}<span>Entrada</span></button>
    <button class="cx-act expense" id="newExpense" ${canOperate?'':'disabled'}>${apIcon('trendDown')}<span>Saída</span></button>
    <button class="cx-act order" id="goOrders">${apIcon('clipboard')}<span>Comandas</span>${openOrders.length?`<em>${openOrders.length}</em>`:''}</button>
    ${canIssueVale()?`<button class="cx-act vale" id="newVale" ${canOperate?'':'disabled'}>${apIcon('wallet')}<span>Vale</span></button>`:''}
   </div>
   <div class="cx-kpis">
    <div class="cx-kpi"><small>Valor inicial</small><b>${fmtBRL(day.opening)}</b></div>
    <div class="cx-kpi in"><small>Entradas</small><b>${fmtBRL(day.entries)}</b></div>
    <div class="cx-kpi out"><small>Saídas</small><b>${fmtBRL(day.expenses)}</b></div>
    <div class="cx-kpi bal"><small>Saldo em caixa</small><b>${fmtBRL(day.balance)}</b></div>
   </div>
   <div class="cx-pay">
    <span class="cx-pay-item pix"><i></i>Pix<b>${fmtBRL(pay.Pix)}</b></span>
    <span class="cx-pay-item debit"><i></i>Débito<b>${fmtBRL(pay['Débito'])}</b></span>
    <span class="cx-pay-item credit"><i></i>Crédito<b>${fmtBRL(pay['Crédito'])}</b></span>
    <span class="cx-pay-item money"><i></i>Dinheiro<b>${fmtBRL(pay.Dinheiro)}</b></span>
    ${other?`<span class="cx-pay-item other"><i></i>Outros<b>${fmtBRL(other)}</b></span>`:''}
   </div>
   <div class="cx-table-head"><b>Movimento do caixa</b><span>${movements.length} lançamento(s)</span><label class="cx-search">${apIcon('search')}<input id="cashSearch" placeholder="Pesquisar lançamento"></label></div>
   <div class="cx-table" id="cashMovementTable">${renderCashMovementRows(movements)}</div>
   ${(t.cashClosings||[]).length?`<div class="cx-table-head"><b>Últimos fechamentos</b></div><div class="cx-table"><div class="table-wrap"><table class="table"><thead><tr><th>Data</th><th>Aberto por</th><th>Fechado por</th><th>Esperado</th><th>Contado</th><th>Diferença</th></tr></thead><tbody>${[...t.cashClosings].sort((a,b)=>String(b.closedAt||'').localeCompare(String(a.closedAt||''))).slice(0,10).map(c=>{const d=Number(c.difference||0);return `<tr><td>${fmtDate(c.date)}</td><td>${esc(c.openedBy||'-')}</td><td>${esc(c.closedBy||'-')}</td><td>${fmtBRL(c.expectedBalance)}</td><td>${fmtBRL(c.countedBalance)}</td><td class="${d===0?'kpi-green':d<0?'negative':'kpi-yellow'}"><b>${fmtBRL(d)}</b></td></tr>`}).join('')}</tbody></table></div></div>`:''}
  </section>
  <aside class="ap-side cx-side">
   <div class="ap-box ap-box-blue">${cxCalendar(viewDate)}</div>
   <div class="ap-box cx-box"><div class="cx-box-head red">${apIcon('clipboard')}<b>Comandas aguardando</b><em>${openOrders.length}</em></div>
    ${openOrders.length?`<div class="cx-list">${openOrders.slice(0,8).map(o=>{const p=(t.professionals||[]).find(x=>x.id===o.professionalId);return `<div class="cx-row"><span class="cx-num">#${esc(String(o.number||''))}</span><div><b>${esc(clientNameFor(o))}</b><small>${esc(p?.name||'-')}</small></div><div class="cx-row-end"><b>${fmtBRL(orderTotal(o))}</b>${canOperate?`<button class="cx-mini-btn" data-cash-close-order="${o.id}">Receber</button>`:''}</div></div>`}).join('')}</div>`:'<p class="cx-empty">Nenhuma comanda pendente.</p>'}
   </div>
   <div class="ap-box cx-box"><div class="cx-box-head">${apIcon('calendar')}<b>Agenda do dia</b><em>${appts.length}</em></div>
    ${appts.length?`<div class="cx-list">${appts.map(a=>{const c=(t.clients||[]).find(x=>x.id===a.clientId),p=(t.professionals||[]).find(x=>x.id===a.professionalId),s=(t.services||[]).find(x=>x.id===a.serviceId);return `<div class="cx-row"><span class="cx-time">${esc(a.time||'--:--')}</span><div><b>${esc(a.clientName||c?.name||'Cliente')}</b><small>${esc(p?.name||'-')} · ${esc(s?.name||'Serviço')}</small></div><div class="cx-row-end">${receive(a)}</div></div>`}).join('')}</div>`:'<p class="cx-empty">Nenhum agendamento neste dia.</p>'}
   </div>
  </aside>
 </div>`;
 const pick=$('#cashDayInput');
 $('#cxDatePick').onclick=()=>{try{pick.showPicker()}catch(_){pick.focus();pick.click()}};
 pick.onchange=e=>cxGo(e.target.value);
 $('#cxPrev').onclick=()=>cxGo(addDaysISO(viewDate,-1));$('#cxNext').onclick=()=>cxGo(addDaysISO(viewDate,1));
 $('#cxTodayBtn').onclick=()=>cxGo(todayISO());$('#cashToday').onclick=()=>cxGo(todayISO());
 $('#cxPrint').onclick=()=>typeof printCashReport==='function'?printCashReport(cashReportData(viewDate,viewDate)):window.print();
 $$('[data-cx-date]').forEach(b=>b.onclick=()=>cxGo(b.dataset.cxDate));
 $$('[data-cx-month]').forEach(b=>b.onclick=()=>{const d=new Date(viewDate+'T12:00:00'),dd=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+Number(b.dataset.cxMonth));d.setDate(Math.min(dd,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));cxGo(`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`)});
 $('#openCash')?.addEventListener('click',openCashModal);$('#closeCash')?.addEventListener('click',()=>closeCashModal());$('#cashResolveOpenOrders')?.addEventListener('click',()=>routeTo('comandas'));
 $('#cashRefresh').onclick=()=>renderCash();$('#cashReport').onclick=()=>openCashReportModal(viewDate,viewDate);
 $('#newEntry').onclick=()=>cashModal('entry');$('#newExpense').onclick=()=>cashModal('expense');$('#newVale')?.addEventListener('click',cashValeModal);$('#goOrders').onclick=()=>routeTo('comandas');
 const search=$('#cashSearch');search.oninput=()=>{const q=search.value.trim().toLowerCase();const filtered=movements.filter(c=>[c.description,c.category,c.method,c.createdBy].some(v=>String(v||'').toLowerCase().includes(q)));$('#cashMovementTable').innerHTML=renderCashMovementRows(filtered);bindCashDeleteButtons()};
 $$('[data-cash-close-order]').forEach(b=>b.onclick=()=>closeOrderModal(b.dataset.cashCloseOrder));$$('[data-cash-appt-receive]').forEach(b=>b.onclick=()=>receiveAppointmentAtCash(b.dataset.cashApptReceive));bindCashDeleteButtons();
 apRenderTop();
}


/* ================= CAIXA EM PAINEL LATERAL (sobre a agenda) ================= */
function renderCash(){
 if(state.route==='caixa')return renderCashPage();
 if(apCashDrawerIsOpen()){apCashDrawerRender();if(state.route==='agenda'&&$('#apBoard'))renderAgenda()}
}
function apCashDrawerIsOpen(){return !!$('#apCashDrawer')?.classList.contains('open')}
function apCashDrawerDate(){const ses=activeCashSession();return ses?.openDate||todayISO()}
function apCashDrawerToggle(force){
 if(!canManageCash())return routeTo('caixa');
 let d=$('#apCashDrawer');
 if(!d){d=document.createElement('div');d.id='apCashDrawer';d.innerHTML='<div class="cxd-shade" data-cxd-close></div><div class="cxd-panel" role="dialog" aria-label="Caixa"><div class="cxd-body" id="cxdBody"></div></div>';$('#appView').appendChild(d);d.querySelector('[data-cxd-close]').onclick=()=>apCashDrawerToggle(false)}
 const open=typeof force==='boolean'?force:!d.classList.contains('open');
 d.classList.toggle('open',open);document.body.classList.toggle('cxd-open',open);
 if(open)apCashDrawerRender();
}
function apCashDrawerRender(){
 const body=$('#cxdBody');if(!body)return;
 const ses=activeCashSession(),date=apCashDrawerDate(),day=cashDayTotals(date),canOperate=!!ses&&date===ses.openDate&&date===todayISO();
 const sort=state.cxdSort||{key:'createdAt',dir:-1},q=(state.cxdSearch||'').toLowerCase();
 let rows=[...day.transactions].filter(c=>!q||[c.description,c.category,c.method,c.createdBy].some(v=>String(v||'').toLowerCase().includes(q)));
 rows.sort((a,b)=>{const k=sort.key;const va=k==='amount'?Number(a.type==='entry'?a.amount:-a.amount):String(a[k]||a.date||'').toLowerCase(),vb=k==='amount'?Number(b.type==='entry'?b.amount:-b.amount):String(b[k]||b.date||'').toLowerCase();return (va>vb?1:va<vb?-1:0)*sort.dir});
 const pay=cashPaymentBreakdown(day.transactions);
 const th=(k,l)=>`<button class="cxd-th ${sort.key===k?'on':''}" data-cxd-sort="${k}">${l}<span>${sort.key===k?(sort.dir>0?'▲':'▼'):'⇅'}</span></button>`;
 const del=c=>c.orderId?'<span class="cxd-badge">Comanda</span>':(c.category==='Vale'&&!isOwner())?'':canDeleteCash()?`<button class="cxd-del" data-cash-del="${c.id}" title="Excluir lançamento" aria-label="Excluir lançamento">${apIcon('x')}</button>`:'';
 body.innerHTML=`
 <button class="cxd-tab" id="cxdTab" type="button" title="Fechar caixa lateral">${apIcon('register')}<span>Caixa</span></button>
 <div class="cxd-head ${ses?'':'closed'}">
  <div class="cxd-info">${ses?`<div>Usuário: <b>${esc(String(ses.openedBy||actor().name||'').toUpperCase())}</b></div><div>Data início: <b>${fmtDate(ses.openDate)}</b></div><div>Valor inicial: <b>${fmtBRL(ses.openingAmount)}</b><button class="cxd-pen" id="cxdEditOpening" title="Alterar valor inicial" aria-label="Alterar valor inicial">${apIcon('pen')}</button></div>`:`<div><b>Caixa fechado</b></div><div>Data: <b>${fmtDate(todayISO())}</b></div><div>Responsável: <b>${esc(actor().name||'')}</b></div>`}</div>
  <div class="cxd-tools">${ses?`<button class="cxd-close-btn" id="closeCash">${apIcon('checkMark')}Encerrar Caixa</button>`:`<button class="cxd-open-btn" id="openCash">${apIcon('register')}Abrir Caixa</button>`}<button class="cxd-ico" id="cxdPrint" title="Imprimir caixa do dia" aria-label="Imprimir">${apIcon('printer')}</button><button class="cxd-ico" id="cxdHelp" title="Ajuda" aria-label="Ajuda">${apIcon('help')}</button><button class="cxd-ico" id="cxdReload" title="Atualizar" aria-label="Atualizar">${apIcon('refresh')}</button><button class="cxd-day-btn" id="cxdViewDay">${apIcon('calendar')}Ver Dia</button></div>
 </div>
 ${ses&&ses.openDate!==todayISO()?`<div class="cx-alert">${apIcon('info')}<span>Este caixa é do dia <b>${fmtDate(ses.openDate)}</b>. Encerre-o para lançar movimentos de hoje.</span></div>`:''}
 <div class="cxd-search"><label>${apIcon('search')}<input id="cxdSearch" placeholder="Pesquisar..." value="${esc(state.cxdSearch||'')}"></label><button class="cxd-reload" id="cxdReload2" title="Atualizar" aria-label="Atualizar">${apIcon('refresh')}</button></div>
 <div class="cxd-table"><div class="cxd-thead">${th('description','Descrição')}${th('amount','Valor')}${th('method','Pagamento')}<span></span></div>
  <div class="cxd-tbody">${rows.length?rows.map(c=>`<div class="cxd-tr"><div><b>${esc(c.description||'-')}</b><small>${esc(c.category||'')}${c.createdBy?' · '+esc(c.createdBy):''}</small></div><div class="${c.type==='entry'?'in':'out'}">${c.type==='entry'?'+':'−'} ${fmtBRL(c.amount)}</div><div>${esc(c.method||'-')}</div><div>${del(c)}</div></div>`).join(''):`<div class="cxd-none">${apIcon('report')}<span>Nenhum registro encontrado</span></div>`}</div>
 </div>
 <div class="cxd-foot">
  <div class="cxd-acts">
   <button class="cxd-act entry" id="newEntry" ${canOperate?'':'disabled'}>${apIcon('up')}Entrada</button>
   <button class="cxd-act expense" id="newExpense" ${canOperate?'':'disabled'}>${apIcon('down')}Saída</button>
   <button class="cxd-act order" id="cxdNewOrder" ${canOperate?'':'disabled'}>${apIcon('plus')}Comanda</button>
   ${canIssueVale()?`<button class="cxd-act vale" id="newVale" ${canOperate?'':'disabled'}>${apIcon('ticket')}Vale</button>`:''}
  </div>
  <div class="cxd-sum">
   <div class="cxd-cols"><div class="cxd-col in"><h4>Entradas</h4><p><span>Valor inicial:</span><b>${fmtBRL(day.opening)}</b></p><p><span>Total de Entradas:</span><b class="g">${fmtBRL(day.entries)}</b></p><p class="cxd-pays"><i>Pix ${fmtBRL(pay.Pix)}</i><i>Débito ${fmtBRL(pay['Débito'])}</i><i>Crédito ${fmtBRL(pay['Crédito'])}</i><i>Dinheiro ${fmtBRL(pay.Dinheiro)}</i></p></div><div class="cxd-col out"><h4>Saídas</h4><p><span>Total de Saídas:</span><b class="r">${fmtBRL(day.expenses)}</b></p></div></div>
   <div class="cxd-saldo">Saldo: <b>${fmtBRL(day.balance)}</b></div>
   <button class="cxd-details" id="cxdDetails">${apIcon('info')}Detalhes</button>
  </div>
 </div>`;
 $('#cxdTab').onclick=()=>apCashDrawerToggle(false);
 $('#openCash')?.addEventListener('click',openCashModal);$('#closeCash')?.addEventListener('click',()=>closeCashModal());
 $('#cxdEditOpening')?.addEventListener('click',apCashEditOpening);
 $('#cxdPrint').onclick=()=>printCashReport(cashReportData(date,date));
 $('#cxdHelp').onclick=()=>toast('Abra o caixa no início do dia, lance entradas, saídas e vales aqui e encerre no fim do expediente. "Ver Dia" abre o caixa completo.');
 const reload=()=>{apCashDrawerRender();toast('Caixa atualizado.')};$('#cxdReload').onclick=reload;$('#cxdReload2').onclick=reload;
 $('#cxdViewDay').onclick=()=>{apCashDrawerToggle(false);state.cashDate=date;routeTo('caixa')};
 $('#cxdDetails').onclick=()=>openCashReportModal(date,date);
 $('#newEntry').onclick=()=>cashModal('entry');$('#newExpense').onclick=()=>cashModal('expense');$('#newVale')?.addEventListener('click',cashValeModal);
 $('#cxdNewOrder').onclick=()=>orderModal();
 const s=$('#cxdSearch');s.oninput=()=>{state.cxdSearch=s.value;const pos=s.selectionStart;apCashDrawerRender();const n=$('#cxdSearch');n.focus();try{n.setSelectionRange(pos,pos)}catch(_){}};
 $$('[data-cxd-sort]').forEach(b=>b.onclick=()=>{const k=b.dataset.cxdSort,cur=state.cxdSort||{key:'createdAt',dir:-1};state.cxdSort={key:k,dir:cur.key===k?-cur.dir:1};apCashDrawerRender()});
 bindCashDeleteButtons();
}
function apCashEditOpening(){
 const ses=activeCashSession();if(!ses||!canManageCash())return;
 openModal(`<h2>Valor inicial do caixa</h2><form id="cxdOpenForm" class="modal-form"><label class="field full">Valor inicial<input id="cxdOpening" type="number" min="0" step="0.01" value="${Number(ses.openingAmount||0)}" required></label><div class="full"><button class="btn btn-primary btn-block">Salvar</button></div></form>`);
 $('#cxdOpenForm').onsubmit=e=>{e.preventDefault();const v=Number($('#cxdOpening').value||0);if(!(v>=0))return;tenant().cashSession.openingAmount=v;saveAccount();closeModal();toast('Valor inicial atualizado.');renderCash()};
}
Object.assign(AP_ICONS,{
 pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
 checkMark:'<path d="M20 6 9 17l-5-5"/>',
 up:'<path d="M12 19V5M5 12l7-7 7 7"/>',
 down:'<path d="M12 5v14M19 12l-7 7-7-7"/>'
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&apCashDrawerIsOpen()&&$('#modal')?.classList.contains('hidden'))apCashDrawerToggle(false)});
if(typeof routeTo==='function'&&!window._cxdRouteWrapped){const original=routeTo;window._cxdRouteWrapped=true;routeTo=function(){if(apCashDrawerIsOpen())apCashDrawerToggle(false);return original.apply(this,arguments)}}
function apFloatingCash(){const b=$('#apCashTab');if(b&&!b._cxd){b._cxd=true;b.title='Abrir o caixa';b.onclick=()=>apCashDrawerToggle(true)}}
const _apFloatingOrig=apFloating;apFloating=function(){_apFloatingOrig();apFloatingCash()};
try{apFloatingCash();if(state.route==='caixa'&&state.account?.tenant&&$('#content'))renderCashPage()}catch(err){console.error('Caixa novo:',err)}

/* ================= COMANDAS (janelas no visual novo) ================= */
Object.assign(AP_ICONS,{
 trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"/>',
 pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
 phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/>',
 coins:'<circle cx="8" cy="8" r="6"/><path d="M18.1 10.4A6 6 0 1 1 10.3 18M7 6h1v4M16.7 13.9l.7.7-2.8 2.8"/>',
 banknote:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>'
});
function cmdPad(n){return String(n||0).padStart(4,'0')}
function cmdParseBRL(s){return Number(String(s||'').replace(/[^\d,-]/g,'').replace(',','.'))||0}
function cmdShop(){
 const t=tenant();let b={};try{b=normalizeBranding()}catch(_){}
 const name=(b.displayName||'').trim()||t.name||'Minha barbearia',logo=b.enabled&&typeof brandLogoSrc==='function'?brandLogoSrc(b):'';
 return {name,logo,address:[t.address,t.city].filter(Boolean).join(' | '),phone:t.phone||'',email:t.email||state.account?.email||'',doc:t.cnpj||t.document||''};
}
function cmdCardReset(){$('#modal .modal-card')?.classList.remove('cmd-card','cmd-wide','cmd-item-card','cli-card');const mc=$('#modalContent');if(mc)delete mc.dataset.orderId}
if(typeof openModal==='function'&&!window._cmdOpenWrapped){const original=openModal;window._cmdOpenWrapped=true;openModal=function(){cmdCardReset();return original.apply(this,arguments)}}

function cmdDecorateOrder(id,apptId){
 const mc=$('#modalContent'),form=$('#orderForm');if(!form||form.dataset.cmd)return;form.dataset.cmd='1';
 const o=id?(tenant().orders||[]).find(x=>x.id===id):null;
 $('#modal .modal-card').classList.add('cmd-card');
 const head=document.createElement('div');head.className='cmd-head';head.innerHTML=`${apIcon('barcode')}<b>${o?`Editar Comanda #${cmdPad(o.number)}`:'Nova Comanda'}</b><button type="button" class="cmd-x" aria-label="Fechar">${apIcon('x')}</button>`;
 mc.querySelector(':scope>h2')?.replaceWith(head);head.querySelector('.cmd-x').onclick=closeModal;
 const hint=mc.querySelector(':scope>p.muted');if(hint){hint.className='cmd-hint';hint.textContent='Pesquise o cliente pelos 4 últimos números do telefone ou cadastre um novo. Depois adicione serviços e produtos.'}
 const cs=form.querySelector('.field.full>span');if(cs)cs.textContent='Cliente:';
 const submit=form.querySelector('button[type="submit"]');
 if(submit){submit.className='cmd-ok';submit.innerHTML=`${apIcon('checkMark')}${isBarber()?'Enviar ao caixa':o?'Salvar Comanda':'Abrir Comanda'}`;
  if(!o){const clr=document.createElement('button');clr.type='button';clr.className='cmd-clear';clr.innerHTML=`${apIcon('trash')}Limpar`;clr.onclick=()=>orderModal(undefined,apptId);submit.after(clr)}
  const foot=submit.parentElement;foot.classList.add('cmd-foot');foot.removeAttribute('style');}
 $('#deleteOrder')?.classList.add('cmd-del-btn');
}

function cmdDecorateCheckout(id){
 const mc=$('#modalContent'),form=$('#closeOrderForm');if(!form||form.dataset.cmd)return;form.dataset.cmd='1';
 const t=tenant(),o=(t.orders||[]).find(x=>x.id===id);if(!o)return;
 const p=(t.professionals||[]).find(x=>x.id===o.professionalId),b=orderBreakdown(o),shop=cmdShop();
 const created=o.createdAt?new Date(o.createdAt):null,when=`${fmtDate(o.date||todayISO())}${created?' '+created.toTimeString().slice(0,5):''}`;
 const clientLabel=o.clientId||o.clientName?clientNameFor(o):'Sem cadastro',phone=o.clientPhone||(t.clients||[]).find(c=>c.id===o.clientId)?.phone||'';
 const g=s=>mc.querySelector(s),field=s=>g(s)?.closest('label');
 const parts={club:g('#clubOrderCheckout'),commission:mc.querySelector(':scope>.access-box'),client:field('#coClient'),name:field('#coClientName'),phone:field('#coClientPhone'),method:field('#coMethod'),amount1:field('#coAmount1'),toggle:g('.payment-split-toggle'),split:g('#coSplitFields'),notes:field('#coNotes'),due:g('#clubAmountDue'),cancel:g('#cancelOrderNoPayment'),noshow:g('#markOrderNoShow'),submit:form.querySelector('button[type="submit"]')};
 if(Object.entries(parts).some(([k,v])=>!v&&k!=='commission'))return;
 $('#modal .modal-card').classList.add('cmd-card','cmd-wide');
 const wrap=document.createElement('div');wrap.className='cmd-co';
 const canAdd=typeof canEditOrder==='function'&&canEditOrder(o);
 wrap.innerHTML=`
 <button type="button" class="cmd-x dark" data-cmd-close aria-label="Fechar">${apIcon('x')}</button>
 <div class="cmd-shop">
  <div class="cmd-logo">${shop.logo?`<img src="${esc(shop.logo)}" alt="">`:`<span>${esc(apInitials(shop.name))}</span>`}</div>
  <div class="cmd-shop-info"><b>${esc(shop.name.toUpperCase())}</b>${shop.address?`<span>${apIcon('pin')}${esc(shop.address)}</span>`:''}${shop.phone?`<span>${apIcon('phone')}Telefone: ${esc(shop.phone)}</span>`:''}${shop.email?`<span>${apIcon('mail')}E-mail: ${esc(shop.email)}</span>`:''}${shop.doc?`<span>${apIcon('report')}CNPJ: ${esc(shop.doc)}</span>`:''}</div>
  <div class="cmd-num"><b>Nº: ${cmdPad(o.number)}</b><span>${esc(when)}</span><small>Profissional: <b>${esc(p?.name||'-')}</b></small></div>
 </div>
 <div class="cmd-client-line">
  <div class="cmd-client"><b>Cliente: ${esc(clientLabel)}</b>${phone?`<span class="cmd-info" title="${esc(phone)}">${apIcon('info')}</span>`:''}<button type="button" class="cmd-assoc-btn" id="cmdAssoc">${apIcon('userPlus')}Associar</button></div>
  <div class="cmd-tools"><button type="button" class="cmd-tool blue" id="cmdPrint" title="Imprimir comanda" aria-label="Imprimir comanda">${apIcon('printer')}</button>${canAdd?`<button type="button" class="cmd-tool brown" id="cmdAddService">${apIcon('plus')}Serviço</button><button type="button" class="cmd-tool purple" id="cmdAddProduct">${apIcon('plus')}Produto</button>`:''}</div>
 </div>
 <div class="cmd-assoc hidden" id="cmdAssocBox">${o.clientId?'':'<p class="cmd-assoc-note">Escolha um cliente cadastrado ou informe nome e telefone para cadastrar.</p>'}<div class="cmd-assoc-grid" data-slot="assoc"></div></div>
 <div class="cmd-items"><div class="cmd-items-head"><span>Tipo</span><span>Valor</span><span>Valor un.</span><span>Qtd</span><span>Item</span><span>Profissional</span></div>
  ${(o.items||[]).length?(o.items||[]).map(i=>`<div class="cmd-items-row"><span><i class="cmd-type ${i.type==='product'||i.productId?'prod':'serv'}">${i.type==='product'||i.productId?'Produto':'Serviço'}</i></span><span><b>${fmtBRL(orderItemTotal(i))}</b></span><span>${fmtBRL(i.unitPrice)}</span><span>${Number(i.qty||1)}</span><span>${esc(i.name||'-')}</span><span>${esc(p?.name||'-')}</span></div>`).join(''):`<div class="cmd-none">${apIcon('report')}<span>Nenhum registro encontrado</span></div>`}
 </div>
 <div class="cmd-boxes">
  <section class="cmd-box"><h4>${apIcon('card')}Formas de pagamento</h4><div class="cmd-box-body" data-slot="pay"></div></section>
  <section class="cmd-box"><h4>${apIcon('coins')}Pagamento</h4><div class="cmd-box-body">
   <p><span>Serviços:</span><b>${fmtBRL(b.service)}</b></p><p><span>Produtos:</span><b>${fmtBRL(b.product)}</b></p>
   <p class="big"><span>Total da comanda:</span><b>${fmtBRL(orderTotal(o))}</b></p>
   <p class="big"><span>Valor a receber:</span><b class="g" data-slot="due"></b></p>
   <div data-slot="club"></div><div data-slot="commission"></div><div data-slot="notes"></div></div></section>
  <section class="cmd-box"><h4>${apIcon('banknote')}Troco</h4><div class="cmd-box-body cmd-troco">
   <label>Recebido<input id="cmdReceived" type="number" min="0" step="0.01" placeholder="0,00" inputmode="decimal"></label>
   <label>Troco<input id="cmdChange" readonly tabindex="-1"></label>
   <small class="muted">Informe quanto o cliente entregou em dinheiro.</small></div></section>
 </div>
 <div class="cmd-foot2"><div class="cmd-foot-left" data-slot="resolve"></div><div class="cmd-foot-right"><button type="button" class="cmd-close-btn" data-cmd-close>${apIcon('x')}Fechar</button><span data-slot="submit"></span></div></div>`;
 const put=(slot,...nodes)=>{const s=wrap.querySelector(`[data-slot="${slot}"]`);nodes.filter(Boolean).forEach(n=>s.appendChild(n))};
 put('assoc',parts.client,parts.name,parts.phone);put('pay',parts.method,parts.amount1,parts.toggle,parts.split);put('due',parts.due);put('club',parts.club);put('commission',parts.commission);put('notes',parts.notes);put('resolve',parts.cancel,parts.noshow);
 parts.submit.className='cmd-ok';parts.submit.innerHTML=`${apIcon('checkMark')}Finalizar Comanda`;put('submit',parts.submit);
 parts.cancel.className='cmd-small red';parts.noshow.className='cmd-small';
 parts.commission?.classList.add('cmd-commission');parts.commission?.removeAttribute('style');
 parts.toggle.querySelector('b')&&(parts.toggle.querySelector('b').textContent='+ Dividir em 2 formas de pagamento');
 form.innerHTML='';form.appendChild(wrap);mc.innerHTML='';mc.appendChild(form);
 $$('[data-cmd-close]').forEach(x=>x.onclick=closeModal);
 $('#cmdAssoc').onclick=()=>$('#cmdAssocBox').classList.toggle('hidden');
 $('#cmdPrint').onclick=()=>cmdPrintOrder(o.id);
 $('#cmdAddService')?.addEventListener('click',()=>cmdAddItemModal(o.id,'service'));$('#cmdAddProduct')?.addEventListener('click',()=>cmdAddItemModal(o.id,'product'));
 const troco=()=>{const rec=Number($('#cmdReceived').value||0),m1=$('#coMethod').value,m2=$('#coMethod2')?.value,split=$('#coUseSplit').checked;
  let cash=0;if(m1==='Dinheiro')cash+=Number($('#coAmount1').value||0);if(split&&m2==='Dinheiro')cash+=Number($('#coAmount2').value||0);
  const base=cash>0?cash:cmdParseBRL($('#clubAmountDue').textContent);$('#cmdChange').value=rec>0?fmtBRL(Math.max(0,rec-base)):'';$('#cmdChange').classList.toggle('short',rec>0&&rec<base)};
 ['#cmdReceived','#coMethod','#coMethod2','#coAmount2','#coUseSplit'].forEach(s=>$(s)?.addEventListener('input',troco));['#coMethod','#coMethod2','#coUseSplit'].forEach(s=>$(s)?.addEventListener('change',troco));
}
function cmdPrintOrder(id){
 const t=tenant(),o=(t.orders||[]).find(x=>x.id===id);if(!o)return;const p=(t.professionals||[]).find(x=>x.id===o.professionalId),shop=cmdShop();
 const rows=(o.items||[]).map(i=>`<tr><td>${esc(i.name||'-')}</td><td style="text-align:center">${Number(i.qty||1)}</td><td style="text-align:right">${fmtBRL(orderItemTotal(i))}</td></tr>`).join('');
 const html=`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Comanda ${cmdPad(o.number)}</title><style>body{font:13px Arial,sans-serif;width:300px;margin:10px auto;color:#000}h1{font-size:16px;margin:0 0 4px;text-align:center}p{margin:2px 0;text-align:center}table{width:100%;border-collapse:collapse;margin:10px 0}th,td{padding:4px 2px;border-bottom:1px dashed #999;text-align:left}.tot{font-size:16px;font-weight:bold;text-align:right}</style></head><body><h1>${esc(shop.name)}</h1>${shop.address?`<p>${esc(shop.address)}</p>`:''}${shop.phone?`<p>${esc(shop.phone)}</p>`:''}<hr><p><b>Comanda Nº ${cmdPad(o.number)}</b> · ${fmtDate(o.date||todayISO())}</p><p>Cliente: ${esc(o.clientId||o.clientName?clientNameFor(o):'Sem cadastro')}</p><p>Profissional: ${esc(p?.name||'-')}</p><table><thead><tr><th>Item</th><th style="text-align:center">Qtd</th><th style="text-align:right">Valor</th></tr></thead><tbody>${rows||'<tr><td colspan="3">Sem itens</td></tr>'}</tbody></table>${(()=>{const b=orderBreakdown(o);return `${b.discount>0?`<p style="text-align:right">Desconto: − ${fmtBRL(b.discount)}</p>`:''}${b.tip>0?`<p style="text-align:right">Gorjeta: + ${fmtBRL(b.tip)}</p>`:''}`})()}<p class="tot">Total: ${fmtBRL(orderTotal(o))}</p>${o.cardNumber?`<p>Cartão: ${esc(o.cardNumber)}</p>`:''}</body></html>`;
 const w=window.open('','_blank','width=420,height=640');if(!w)return toast('O navegador bloqueou a janela de impressão. Libere pop-ups para imprimir.');w.document.open();w.document.write(html);w.document.close();setTimeout(()=>{try{w.focus();w.print()}catch(_){}},200);
}
if(!window._cmdWrapped){window._cmdWrapped=true;
 const oOrder=orderModal;orderModal=function(id,apptId){const r=oOrder.apply(this,arguments);try{cmdDecorateOrder(id,apptId)}catch(err){console.error('Comanda visual:',err)}return r};
 const oClose=closeOrderModal;closeOrderModal=function(id){const r=oClose.apply(this,arguments);try{cmdDecorateCheckout(id)}catch(err){console.error('Comanda visual:',err)}return r};
}

/* ================= COMANDA: DESCONTO, GORJETA E Nº DO CARTÃO ================= */
// Desconto reduz o valor dos itens (e a comissão) na proporção; a gorjeta entra no total cobrado e vai inteira para o profissional.
if(!window._cmdMoneyWrapped){window._cmdMoneyWrapped=true;
 const baseBreakdown=orderBreakdown;
 orderBreakdown=function(o){const b=baseBreakdown(o),gross=b.service+b.product,discount=Math.min(gross,Math.max(0,Number(o?.discount||0))),f=gross>0?(gross-discount)/gross:1,tip=Math.max(0,Number(o?.tip||0));return {...b,service:b.service*f,product:b.product*f,total:gross-discount,itemsGross:gross,discount,tip}};
 orderTotal=function(o){const b=orderBreakdown(o);return b.total+b.tip};
 const baseCommission=orderCommissionData;
 orderCommissionData=function(o,p){const d=baseCommission(o,p),tip=Math.max(0,Number(o?.tip||0));return {...d,tip,serviceCommission:d.serviceCommission+tip,totalCommission:d.totalCommission+tip}};
}
function cmdRound(v){return Math.round(Number(v||0)*100)/100}
function cmdTotalsHtml(o){const b=orderBreakdown(o);return `<p><span>Itens:</span><b>${fmtBRL(b.itemsGross)}</b></p>${b.discount>0?`<p><span>Desconto${o.discountPercent?` (${Number(o.discountPercent)}%)`:''}:</span><b class="r">− ${fmtBRL(b.discount)}</b></p>`:''}${b.tip>0?`<p><span>Gorjeta:</span><b class="g">+ ${fmtBRL(b.tip)}</b></p>`:''}<p class="big"><span>Total da comanda:</span><b>${fmtBRL(orderTotal(o))}</b></p>`}
function cmdExtrasCheckout(id){
 const t=tenant(),o=(t.orders||[]).find(x=>x.id===id),wrap=$('.cmd-co');if(!o||!wrap||wrap.dataset.extras)return;wrap.dataset.extras='1';
 // Nº do cartão no cabeçalho
 const num=wrap.querySelector('.cmd-num');
 num.insertAdjacentHTML('beforeend',`<div class="cmd-card-row"><label for="cmdCardNo">Cartão</label><input id="cmdCardNo" value="${esc(o.cardNumber||'')}" placeholder="Número do cartão" maxlength="30"><button type="button" id="cmdCardSave">Salvar</button></div>`);
 $('#cmdCardSave').onclick=()=>{o.cardNumber=$('#cmdCardNo').value.trim();saveAccount();toast(o.cardNumber?`Cartão ${o.cardNumber} salvo na comanda.`:'Cartão removido da comanda.')};
 $('#cmdCardNo').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#cmdCardSave').click()}});
 // botões de desconto e gorjeta
 const tools=wrap.querySelector('.cmd-tools'),print=$('#cmdPrint');
 print.insertAdjacentHTML('afterend',`<button type="button" class="cmd-tool teal" id="cmdDiscBtn">${apIcon('percent')}Desconto</button><button type="button" class="cmd-tool green" id="cmdTipBtn">${apIcon('plus')}Gorjeta</button>`);
 wrap.querySelector('.cmd-client-line').insertAdjacentHTML('afterend',`<div class="cmd-extra hidden" id="cmdDiscBox"><b>Desconto</b><div class="cmd-seg"><button type="button" data-disc-mode="value" class="${o.discountPercent?'':'on'}">R$</button><button type="button" data-disc-mode="percent" class="${o.discountPercent?'on':''}">%</button></div><input id="cmdDiscValue" type="number" min="0" step="0.01" inputmode="decimal" value="${o.discountPercent?Number(o.discountPercent):Number(o.discount||0)||''}" placeholder="0,00"><button type="button" class="cmd-apply" id="cmdDiscApply">Aplicar</button><button type="button" class="cmd-remove" id="cmdDiscRemove">Remover</button><small class="muted">Itens: ${fmtBRL(orderBreakdown(o).itemsGross)}. A comissão é calculada sobre o valor com desconto.</small></div>
 <div class="cmd-extra hidden" id="cmdTipBox"><b>Gorjeta</b><input id="cmdTipValue" type="number" min="0" step="0.01" inputmode="decimal" value="${Number(o.tip||0)||''}" placeholder="0,00"><button type="button" class="cmd-apply" id="cmdTipApply">Aplicar</button><button type="button" class="cmd-remove" id="cmdTipRemove">Remover</button><small class="muted">A gorjeta entra no valor cobrado e vai inteira para ${esc((t.professionals||[]).find(p=>p.id===o.professionalId)?.name||'o profissional')}.</small></div>`);
 let mode=o.discountPercent?'percent':'value';
 $$('[data-disc-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.discMode;$$('[data-disc-mode]').forEach(x=>x.classList.toggle('on',x===b));$('#cmdDiscValue').placeholder=mode==='percent'?'0':'0,00'});
 $('#cmdDiscBtn').onclick=()=>{$('#cmdDiscBox').classList.toggle('hidden');$('#cmdTipBox').classList.add('hidden');$('#cmdDiscValue').focus()};
 $('#cmdTipBtn').onclick=()=>{$('#cmdTipBox').classList.toggle('hidden');$('#cmdDiscBox').classList.add('hidden');$('#cmdTipValue').focus()};
 // totais
 const totals=document.createElement('div');totals.id='cmdTotals';
 const payBody=wrap.querySelectorAll('.cmd-box')[1].querySelector('.cmd-box-body');
 [...payBody.querySelectorAll(':scope>p')].filter(p=>!p.querySelector('#clubAmountDue')).forEach(p=>p.remove());payBody.prepend(totals);
 const pro=(t.professionals||[]).find(p=>p.id===o.professionalId);const refresh=()=>{totals.innerHTML=cmdTotalsHtml(o);const cb=wrap.querySelector('.cmd-commission b');if(cb)cb.textContent=`Comissão prevista: ${fmtBRL(orderCommissionData(o,pro).totalCommission)}${Number(o.tip||0)>0?' (com gorjeta)':''}`;$('#coClient')?.dispatchEvent(new Event('change'));$('#cmdReceived')?.dispatchEvent(new Event('input'));$('#cmdDiscBtn').classList.toggle('active',Number(o.discount||0)>0);$('#cmdTipBtn').classList.toggle('active',Number(o.tip||0)>0)};
 const save=msg=>{o.updatedAt=new Date().toISOString();o.updatedBy=actor().name;saveAccount();refresh();toast(msg)};
 $('#cmdDiscApply').onclick=()=>{const gross=orderBreakdown(o).itemsGross,v=Number($('#cmdDiscValue').value||0);if(!(v>0))return toast('Informe o valor do desconto.');if(mode==='percent'){if(v>100)return toast('O desconto não pode passar de 100%.');o.discountPercent=cmdRound(v);o.discount=cmdRound(gross*v/100)}else{if(v>gross)return toast(`O desconto não pode passar do valor dos itens (${fmtBRL(gross)}).`);o.discountPercent=0;o.discount=cmdRound(v)}o.discountBy=actor().name;save(`Desconto de ${fmtBRL(o.discount)} aplicado.`);$('#cmdDiscBox').classList.add('hidden')};
 $('#cmdDiscRemove').onclick=()=>{o.discount=0;o.discountPercent=0;$('#cmdDiscValue').value='';save('Desconto removido.')};
 $('#cmdTipApply').onclick=()=>{const v=Number($('#cmdTipValue').value||0);if(!(v>0))return toast('Informe o valor da gorjeta.');o.tip=cmdRound(v);o.tipBy=actor().name;save(`Gorjeta de ${fmtBRL(o.tip)} adicionada.`);$('#cmdTipBox').classList.add('hidden')};
 $('#cmdTipRemove').onclick=()=>{o.tip=0;$('#cmdTipValue').value='';save('Gorjeta removida.')};
 [['#cmdDiscValue','#cmdDiscApply'],['#cmdTipValue','#cmdTipApply']].forEach(([i,b])=>$(i).addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$(b).click()}}));
 refresh();
}
function cmdExtrasOrder(id){
 const form=$('#orderForm');if(!form||form.dataset.extras)return;form.dataset.extras='1';
 const o=id?(tenant().orders||[]).find(x=>x.id===id):null,notes=$('#oNotes')?.closest('label');if(!notes)return;
 notes.insertAdjacentHTML('afterend',`<label class="field full">Nº do cartão<input id="cmdCard" maxlength="30" value="${esc(o?.cardNumber||'')}" placeholder="Número do cartão de controle da barbearia"></label>`);
 cmdStaffTypeField(form,o);
 const original=form.onsubmit;if(typeof original!=='function')return;
 form.onsubmit=async function(e){
  const card=$('#cmdCard')?.value.trim()||'',staff=$('#cmdType')?.value==='staff',proId=isBarber()?actor().professionalId:$('#oPro')?.value,before=new Set((tenant().orders||[]).map(x=>x.id));
  const client=$('#oClient'),prevClient=client?.value||'';if(staff&&client)client.value='staff:'+proId;
  let out;try{out=await original.call(this,e)}finally{if(staff&&client&&client.value==='staff:'+proId)client.value=prevClient}
  const list=tenant().orders||[],target=o?list.find(x=>x.id===o.id):list.find(x=>!before.has(x.id));if(!target)return out;
  let changed=false;
  if((target.cardNumber||'')!==card){target.cardNumber=card;changed=true}
  if(staff){const pro=(tenant().professionals||[]).find(x=>x.id===target.professionalId);Object.assign(target,{orderType:'staff',clientId:'',clientPhone:'',clientName:`Consumo · ${pro?.name||'Profissional'}`});changed=true}
  else if(target.orderType==='staff'){target.orderType='client';changed=true}
  if(changed){saveAccount();if(state.route==='comandas'&&typeof renderOrders==='function')renderOrders()}
  return out};
}
Object.assign(AP_ICONS,{percent:'<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>'});
if(!window._cmdExtrasWrapped){window._cmdExtrasWrapped=true;
 const oOrder=orderModal;orderModal=function(id){const r=oOrder.apply(this,arguments);try{cmdExtrasOrder(id)}catch(err){console.error('Comanda cartão:',err)}return r};
 const oClose=closeOrderModal;closeOrderModal=function(id){const r=oClose.apply(this,arguments);try{cmdExtrasCheckout(id)}catch(err){console.error('Comanda extras:',err)}return r};
}

/* ================= COMANDA DE CONSUMO DO PROFISSIONAL ================= */
function cmdIsStaff(o){return o?.orderType==='staff'}
function cmdStaffTypeField(form,o){
 const clientField=form.querySelector('.order-client-search')?.closest('.field'),newClient=$('#oNewClientFields'),proLabel=$('#oPro')?.closest('label');if(!clientField||!proLabel)return;
 form.insertAdjacentHTML('afterbegin',`<label class="field full">Tipo:<select id="cmdType"><option value="client">Cliente (Atendimento/Venda)</option><option value="staff">Consumo de Profissional</option></select></label>`);
 const sel=$('#cmdType');sel.value=cmdIsStaff(o)?'staff':'client';
 const proTitle=proLabel.firstChild&&proLabel.firstChild.nodeType===3?proLabel.firstChild:null;
 const apply=()=>{const staff=sel.value==='staff';clientField.classList.toggle('cmd-hide',staff);newClient?.classList.toggle('cmd-hide',staff);proLabel.classList.toggle('full',staff);if(proTitle)proTitle.textContent=staff?'Profissional (quem consumiu):':'Profissional';
  const hint=$('.cmd-hint');if(hint)hint.textContent=staff?'Lance os produtos (ou serviços) que o profissional pegou. Ao fechar, o valor pode ser descontado da comissão dele.':'Pesquise o cliente pelos 4 últimos números do telefone ou cadastre um novo. Depois adicione serviços e produtos.';
  const head=$('.cmd-head b');if(head&&!o)head.textContent=staff?'Nova Comanda · Consumo de Profissional':'Nova Comanda'};
 sel.onchange=apply;apply();
}
function cmdAskDebt(debt,cb){
 document.querySelector('#cmdAskDebt')?.remove();
 const d=document.createElement('div');d.id='cmdAskDebt';d.className='cmd-ask';
 d.innerHTML=`<div class="cmd-ask-box" role="dialog" aria-modal="true"><div class="cmd-ask-head"><b>Conta do profissional</b><button type="button" class="cmd-ask-x" data-a="cancel" aria-label="Fechar">×</button></div><p>Valor de pagamento é menor que o valor da comanda.</p><p>Deseja adicionar o saldo de <b>${fmtBRL(debt)}</b> como <b>débito</b> do profissional?</p><div class="cmd-ask-foot"><button type="button" class="cmd-ask-btn green" data-a="yes">Sim</button><button type="button" class="cmd-ask-btn red" data-a="no" title="Fecha só com o valor pago; o resto não é cobrado">Não</button><button type="button" class="cmd-ask-btn blue" data-a="cancel">Cancelar</button></div></div>`;
 document.body.appendChild(d);d.querySelector('[data-a="yes"]').focus();
 d.querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>{d.remove();cb(x.dataset.a)});
}
function cmdConfirmItemDelete(o,idx,after){
 const it=(o.items||[])[idx];if(!it)return;
 document.querySelector('#cmdAskDebt')?.remove();
 const d=document.createElement('div');d.id='cmdAskDebt';d.className='cmd-ask';
 d.innerHTML=`<div class="cmd-ask-box center" role="dialog" aria-modal="true"><h3>Confirmar exclusão:</h3><p>Deseja excluir o item ${esc(it.name||'')}?</p><input id="cmdDelReason" placeholder="Motivo da exclusão" maxlength="200"><div class="cmd-ask-foot center"><button type="button" class="cmd-ask-btn gray" data-a="no">Não</button><button type="button" class="cmd-ask-btn red" data-a="yes">Sim</button></div></div>`;
 document.body.appendChild(d);d.querySelector('#cmdDelReason').focus();
 d.querySelector('[data-a="no"]').onclick=()=>d.remove();
 d.querySelector('[data-a="yes"]').onclick=()=>{const r=d.querySelector('#cmdDelReason').value.trim();if(!r){toast('Informe o motivo da exclusão.');return}
  o.items.splice(idx,1);(o.itemRemovals=o.itemRemovals||[]).push({name:it.name||'',qty:Number(it.qty||1),unitPrice:Number(it.unitPrice||0),reason:r,by:actor().name,at:new Date().toISOString()});
  o.updatedAt=new Date().toISOString();saveAccount();d.remove();toast('Item excluído com sucesso.');after&&after()};
}
function cmdStaffCheckout(id){
 const t=tenant(),o=(t.orders||[]).find(x=>x.id===id);if(!o)return;
 const pro=(t.professionals||[]).find(x=>x.id===o.professionalId),total=orderTotal(o),b=orderBreakdown(o),shop=cmdShop();
 const created=o.createdAt?new Date(o.createdAt):null,when=`${fmtDate(o.date||todayISO())}${created?' '+created.toTimeString().slice(0,5):''}`;
 let saldo=0;try{saldo=professionalPeriodData(o.professionalId,todayISO().slice(0,8)+'01',todayISO()).balance||0}catch(e){}
 const canAdd=typeof canEditOrder==='function'&&canEditOrder(o),canPay=typeof canRoute==='function'&&canRoute('folha'),canSee=typeof canRoute!=='function'||canRoute('comissoes');
 const isProd=i=>i.type==='product'||i.productId;
 openModal(`<form id="cmdStaffForm" class="cmd-co cmd-staff2">
 <button type="button" class="cmd-x dark" data-cmd-close aria-label="Fechar">${apIcon('x')}</button>
 <div class="cmd-shop">
  <div class="cmd-logo">${shop.logo?`<img src="${esc(shop.logo)}" alt="">`:`<span>${esc(apInitials(shop.name))}</span>`}</div>
  <div class="cmd-shop-info"><b>${esc(shop.name.toUpperCase())}</b>${shop.address?`<span>${apIcon('pin')}${esc(shop.address)}</span>`:''}${shop.phone?`<span>${apIcon('phone')}Telefone: ${esc(shop.phone)}</span>`:''}${shop.email?`<span>${apIcon('mail')}E-mail: ${esc(shop.email)}</span>`:''}${shop.doc?`<span>${apIcon('report')}CNPJ: ${esc(shop.doc)}</span>`:''}</div>
  <div class="cmd-num"><b>Nº: ${cmdPad(o.number)}</b><span>${esc(when)}</span><div class="cmd-card-row"><input id="cmdStaffCard" placeholder="Cartão" value="${esc(o.cardNumber||'')}"><button type="button" id="cmdStaffCardSave">Salvar</button></div></div>
 </div>
 <div class="cmd-client-line">
  <div class="cmd-staff-pro"><b>Profissional: ${esc(pro?.name||'-')}</b>
   <div class="cmd-saldo"><span class="${saldo<0?'neg':'pos'}">Saldo na conta do profissional: ${fmtBRL(saldo)}</span>${canSee?'<button type="button" class="cmd-mini blue" id="cmdStaffDetails">Ver detalhes</button>':''}${canPay?'<button type="button" class="cmd-mini orange" id="cmdStaffPayPro">Pagar</button>':''}</div></div>
  <div class="cmd-tools"><button type="button" class="cmd-tool blue" id="cmdPrint" title="Imprimir comanda" aria-label="Imprimir comanda">${apIcon('printer')}</button>${canAdd?`<button type="button" class="cmd-tool brown" id="cmdAddService">${apIcon('plus')}Serviço</button><button type="button" class="cmd-tool purple" id="cmdAddProduct">${apIcon('plus')}Produto</button>`:''}</div>
 </div>
 <div class="cmd-items cmd-items7"><div class="cmd-items-head"><span>Tipo</span><span>Valor</span><span>Valor un.</span><span>Qtd</span><span>Item</span><span>Profissional</span><span>P/ Uso</span><span></span></div>
  ${(o.items||[]).length?(o.items||[]).map((i,idx)=>`<div class="cmd-items-row"><span><i class="cmd-type ${isProd(i)?'prod':'serv'}">${isProd(i)?'Produto':'Serviço'}</i></span><span><b>${fmtBRL(orderItemTotal(i))}</b></span><span>${fmtBRL(i.unitPrice)}</span><span>${Number(i.qty||1)}</span><span>${esc(i.name||'-')}</span><span>${esc(pro?.name||'-')}</span><span>${isProd(i)?'<i class="cmd-uso">Uso</i>':'—'}</span><span class="cmd-row-act">${canAdd?`<button type="button" class="cmd-ico-btn" data-staff-edit title="Editar itens">${apIcon('pen')}</button><button type="button" class="cmd-ico-btn red" data-staff-del="${idx}" title="Excluir item">${apIcon('trash')}</button>`:''}</span></div>`).join(''):`<div class="cmd-none">${apIcon('report')}<span>Nenhum registro encontrado</span></div>`}
 </div>
 <div class="cmd-boxes">
  <section class="cmd-box"><h4>${apIcon('card')}Formas de Pagamento</h4><div class="cmd-box-body cmd-staff-pay">
   <label class="field cmd-col">Tipo de Pagamento<select id="cmdStaffMethod"><option value="">Pagamento</option><option>Crédito</option><option>Débito</option><option>Pix</option><option>Dinheiro</option><option>Transferência</option><option value="barber">Pagamento Comanda Barbeiro</option></select></label>
   <label class="field cmd-col">Valor Pago<input id="cmdStaffAmount" type="number" min="0" step="0.01" inputmode="decimal" value="${total.toFixed(2)}"></label>
   <small class="muted" id="cmdStaffPayHint"></small></div></section>
  <section class="cmd-box"><h4>${apIcon('coins')}Pagamento</h4><div class="cmd-box-body">
   ${b.discount>0?`<p><span>Desconto:</span><b>− ${fmtBRL(b.discount)}</b></p>`:''}
   <p class="big"><span>Total da Comanda:</span><b>${fmtBRL(total)}</b></p>
   <p class="big"><span>Valor Pagamento:</span><b class="g" id="cmdStaffDue">${fmtBRL(total)}</b></p>
   <label class="cmd-chk"><span>Inserir no Caixa? <i class="cmd-q" title="Marcado: o profissional paga agora e o valor entra no caixa. Desmarcado: o valor é descontado do saldo (comissão) dele.">?</i></span><input type="checkbox" id="cmdStaffInsert" checked></label>
   <div class="cmd-staff-note" id="cmdStaffNote"></div>
   <label class="field cmd-col">Observação<textarea id="cmdStaffNotes" rows="2">${esc(o.notes||'')}</textarea></label></div></section>
  <section class="cmd-box"><h4>${apIcon('banknote')}Troco</h4><div class="cmd-box-body cmd-troco">
   <label>Recebido<input id="cmdReceived" type="number" min="0" step="0.01" placeholder="0,00" inputmode="decimal"></label>
   <label>Troco<input id="cmdChange" readonly tabindex="-1"></label>
   <small class="muted">Informe quanto o profissional entregou em dinheiro.</small></div></section>
 </div>
 <p class="muted small cmd-staff-foot">O estoque dos produtos é baixado ao finalizar. Consumo de profissional não gera comissão.</p>
 <div class="cmd-foot2"><div class="cmd-foot-left"><button type="button" class="cmd-small red" id="cmdStaffCancel">Cancelar comanda</button></div><div class="cmd-foot-right"><button type="button" class="cmd-close-btn" data-cmd-close>${apIcon('x')}Fechar</button><button type="submit" class="cmd-ok">${apIcon('checkMark')}Finalizar Comanda</button></div></div>
 </form>`);
 $('#modal .modal-card').classList.add('cmd-card','cmd-wide');
 $$('[data-cmd-close]').forEach(x=>x.onclick=closeModal);
 const paidVal=()=>Math.max(0,Math.min(total,Number($('#cmdStaffAmount').value||0)));
 const sync=()=>{const m=$('#cmdStaffMethod').value,barber=m==='barber';
  if(barber){$('#cmdStaffAmount').value='0.00'}$('#cmdStaffAmount').disabled=barber;
  const paid=barber?0:paidVal(),debt=Math.max(0,total-paid),ins=$('#cmdStaffInsert').checked;
  $('#cmdStaffPayHint').textContent=barber?'O valor todo fica como débito na conta do profissional.':'';
  $('#cmdStaffDue').textContent=fmtBRL(paid);
  $('#cmdStaffNote').innerHTML=debt<=0?(ins?`O profissional paga <b>${fmtBRL(total)}</b> agora e o valor entra no caixa.`:`O profissional paga <b>${fmtBRL(total)}</b> agora (fora do caixa).`):`${paid>0?`Pago agora: <b>${fmtBRL(paid)}</b>. `:''}<b>${fmtBRL(debt)}</b> pode ficar como débito na conta de ${esc(pro?.name||'profissional')} (desconta da comissão).`};
 const troco=()=>{const r=Number($('#cmdReceived').value||0);$('#cmdChange').value=r>0?fmtBRL(Math.max(0,r-($('#cmdStaffMethod').value==='barber'?0:paidVal()))):''};
 $('#cmdStaffInsert').onchange=sync;$('#cmdStaffMethod').onchange=sync;$('#cmdStaffAmount').oninput=sync;$('#cmdReceived').oninput=troco;sync();
 $('#cmdStaffCardSave').onclick=()=>{o.cardNumber=$('#cmdStaffCard').value.trim();saveAccount();toast(o.cardNumber?'Cartão salvo.':'Cartão removido.')};
 $('#cmdPrint').onclick=()=>cmdPrintOrder(o.id);
 $('#cmdAddService')?.addEventListener('click',()=>cmdAddItemModal(o.id,'service'));$('#cmdAddProduct')?.addEventListener('click',()=>cmdAddItemModal(o.id,'product'));
 $('#cmdStaffDetails')?.addEventListener('click',()=>{closeModal();routeTo('comissoes')});
 $('#cmdStaffPayPro')?.addEventListener('click',()=>{closeModal();routeTo('folha')});
 $$('[data-staff-edit]').forEach(x=>x.onclick=()=>orderModal(o.id));
 $$('[data-staff-del]').forEach(x=>x.onclick=()=>cmdConfirmItemDelete(o,Number(x.dataset.staffDel),()=>cmdStaffCheckout(o.id)));
 $('#cmdStaffCancel').onclick=()=>resolveOrderWithoutPayment(o,'cancelled','');
 $('#cmdStaffForm').onsubmit=e=>{
  e.preventDefault();if(!isOrderOpen(o))return toast('Essa comanda já foi resolvida.');
  const m=$('#cmdStaffMethod').value,barber=m==='barber',paid=barber?0:paidVal(),debt=Math.round((total-paid)*100)/100;
  if(paid>0&&!m)return toast('Escolha o tipo de pagamento.');
  if(debt>0)return cmdAskDebt(debt,ans=>{if(ans==='yes')finish(paid,debt,m);else if(ans==='no')finish(paid,0,m)});
  finish(paid,0,m);
 };
 const finish=async(paid,debt,m)=>{
  if(!requireOpenCash()){closeModal();return}
  const stock=applyOrderProductStock(o);if(stock!==true)return toast(stock);
  const ins=$('#cmdStaffInsert').checked,method=m==='barber'||!m?'Conta do profissional':m,notes=$('#cmdStaffNotes').value.trim(),card=$('#cmdStaffCard').value.trim();
  const now=new Date().toISOString(),date=todayISO(),label=`Consumo #${cmdPad(o.number)} · ${pro?.name||'Profissional'}`,courtesy=Math.max(0,Math.round((total-paid-debt)*100)/100);
  const mode=debt>0&&paid>0?'mixed':debt>0?'vale':'paid';
  Object.assign(o,{status:'closed',closedAt:now,closedDate:date,closedBy:actor().name,closedByRole:actorRole(),paymentMethod:debt>0&&paid<=0?'Pagamento Comanda Barbeiro':method,paymentParts:[],serviceCommissionRate:0,productCommissionRate:0,commissionAmount:0,chargedAmount:paid+debt,staffSettlement:mode,staffPaid:paid,staffDebt:debt,staffCourtesy:courtesy,staffInCash:ins,notes,cardNumber:card});
  t.cash=(t.cash||[]).filter(c=>c.orderId!==o.id);
  const base={orderId:o.id,date,createdBy:actor().name,createdByRole:actorRole(),createdAt:now};
  if(paid>0&&ins)t.cash.push({...base,id:uid(),type:'entry',description:label,amount:paid,category:'Consumo profissional',method});
  if(debt>0){
   t.cash.push({...base,id:uid(),type:'entry',description:`${label} (débito do profissional)`,amount:debt,category:'Consumo profissional',method:'Pagamento Comanda Barbeiro'});
   t.cash.push({...base,id:uid(),type:'expense',description:`Débito por consumo #${cmdPad(o.number)} · ${pro?.name||''}`,amount:debt,category:'Vale',method:'Pagamento Comanda Barbeiro',professionalId:o.professionalId,professionalName:pro?.name||'',isProfessionalVale:true});
  }
  const btn=$('#cmdStaffForm .cmd-ok');if(btn)btn.disabled=true;
  try{if(CLOUD_MODE)await syncAccountNow();else saveAccount();closeModal();
   toast(debt>0?`${fmtBRL(debt)} lançado como débito de ${pro?.name||'profissional'}${paid>0?` e ${fmtBRL(paid)} recebido`:''}.`:courtesy>0?`Recebido ${fmtBRL(paid)}. ${fmtBRL(courtesy)} sem cobrança.`:`Consumo de ${fmtBRL(paid)} recebido em ${method}.`);
   routeTo(state.route==='caixa'?'caixa':state.route==='agenda'?'agenda':'comandas')}
  catch(err){console.error('Consumo profissional:',err);toast(err?.message||'Não foi possível finalizar.');if(btn)btn.disabled=false}
 };
}
if(!window._cmdStaffWrapped){window._cmdStaffWrapped=true;
 const oClose=closeOrderModal;closeOrderModal=function(id){const o=(tenant().orders||[]).find(x=>x.id===id);if(cmdIsStaff(o)&&isOrderOpen(o)){if(!canCloseOrder())return toast('Somente Caixa/Recepção, Gerente ou Proprietário pode resolver comandas.');return cmdStaffCheckout(id)}return oClose.apply(this,arguments)};
 const oComm=orderCommissionData;orderCommissionData=function(o,p){const d=oComm(o,p);return cmdIsStaff(o)?{...d,serviceCommission:0,productCommission:0,totalCommission:0,tip:0}:d};
 const oClosed=closedOrders;closedOrders=function(){const l=oClosed.apply(this,arguments);return window._cmdNoStaff?l.filter(o=>!cmdIsStaff(o)):l};
 const oPeriod=professionalPeriodData;professionalPeriodData=function(){window._cmdNoStaff=true;try{return oPeriod.apply(this,arguments)}finally{window._cmdNoStaff=false}};
}

/* ===== Cadastro de cliente (estilo Novo Cadastro) ===== */
const CLI_UFS=[['AC','Acre'],['AL','Alagoas'],['AP','Amapá'],['AM','Amazonas'],['BA','Bahia'],['CE','Ceará'],['DF','Distrito Federal'],['ES','Espírito Santo'],['GO','Goiás'],['MA','Maranhão'],['MT','Mato Grosso'],['MS','Mato Grosso do Sul'],['MG','Minas Gerais'],['PA','Pará'],['PB','Paraíba'],['PR','Paraná'],['PE','Pernambuco'],['PI','Piauí'],['RJ','Rio de Janeiro'],['RN','Rio Grande do Norte'],['RS','Rio Grande do Sul'],['RO','Rondônia'],['RR','Roraima'],['SC','Santa Catarina'],['SP','São Paulo'],['SE','Sergipe'],['TO','Tocantins']];
const CLI_EXTRA=['tel','cpf','rg','sex','cep','address','state','city','district','number','complement'];
const cliCityCache={};
function cliDigits(v){return String(v||'').replace(/\D/g,'')}
function cliMask(kind,v){const d=cliDigits(v);
 if(kind==='cpf'){const x=d.slice(0,11);return x.replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2')}
 if(kind==='cep'){const x=d.slice(0,8);return x.length>5?x.slice(0,5)+'-'+x.slice(5):x}
 if(kind==='phone'){const x=d.slice(0,11);if(x.length<=2)return x.length?'('+x:'';if(x.length<=6)return `(${x.slice(0,2)}) ${x.slice(2)}`;if(x.length<=10)return `(${x.slice(0,2)}) ${x.slice(2,6)}-${x.slice(6)}`;return `(${x.slice(0,2)}) ${x.slice(2,7)}-${x.slice(7)}`}
 return v}
async function cliLoadCities(uf,selected){const box=$('#cCityBox');if(!box)return;
 const asInput=()=>{box.innerHTML=`<input id="cCity" placeholder="Digite a cidade" value="${esc(selected||'')}">`};
 if(!uf){box.innerHTML='<select id="cCity" disabled><option value="">Selecione o estado</option></select>';return}
 box.innerHTML='<select id="cCity" disabled><option value="">Carregando cidades…</option></select>';
 try{let list=cliCityCache[uf];if(!list){const r=await fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${uf}/municipios?orderBy=nome`);if(!r.ok)throw 0;list=(await r.json()).map(m=>m.nome);cliCityCache[uf]=list}
  if($('#cState')?.value!==uf)return;
  const has=selected&&list.some(n=>n.toLowerCase()===String(selected).toLowerCase());
  box.innerHTML=`<select id="cCity"><option value="">Selecione</option>${selected&&!has?`<option selected>${esc(selected)}</option>`:''}${list.map(n=>`<option ${has&&n.toLowerCase()===String(selected).toLowerCase()?'selected':''}>${esc(n)}</option>`).join('')}</select>`}
 catch(e){if($('#cState')?.value===uf)asInput()}}
async function cliLookupCep(){const cep=cliDigits($('#cCep')?.value),st=$('#cCepStatus');if(cep.length!==8)return;
 if(st)st.textContent='Buscando CEP…';
 try{const r=await fetch(`https://viacep.com.br/ws/${cep}/json/`);const j=await r.json();if(j.erro)throw 0;
  if(cliDigits($('#cCep')?.value)!==cep)return;
  if(j.logradouro&&!$('#cAddress').value.trim())$('#cAddress').value=j.logradouro;
  if(j.bairro&&!$('#cDistrict').value.trim())$('#cDistrict').value=j.bairro;
  if(j.uf){$('#cState').value=j.uf;await cliLoadCities(j.uf,j.localidade||'')}
  if(st)st.textContent='';$('#cNumber')?.focus()}
 catch(e){if(st)st.textContent='CEP não encontrado. Preencha o endereço manualmente.'}}
if(typeof clientModal==='function'&&!window._cliModalWrapped){window._cliModalWrapped=true;const original=clientModal;
 clientModal=function(id){const flow=window._cliFlow;window._cliFlow=null;original.apply(this,arguments);
  const form=$('#clientForm');if(!form)return;const handler=form.onsubmit,del=$('#deleteClient');
  const t=tenant(),c=id?t.clients.find(x=>x.id===id):null,v=k=>esc(c?.[k]||'');
  const name=$('#cName').value,phone=$('#cPhone').value,email=$('#cEmail').value,birth=$('#cBirth').value,notes=$('#cNotes').value,mk=$('#cMarketing').checked;
  $('#modal .modal-card')?.classList.add('cmd-card','cli-card');
  $('#modalContent').innerHTML=`<div class="cmd-head">${apIcon('user')}<b>${c?'Editar Cadastro':'Novo Cadastro'}</b><button type="button" class="cmd-x" id="cliX" aria-label="Fechar">${apIcon('x')}</button></div>
  <form id="clientForm" class="cli-form" novalidate>
   <div class="cli-sec"><h3>Dados Pessoais</h3><button class="cli-save">${apIcon('check')}${c?'Salvar':'Cadastrar'}</button></div>
   <div class="cli-grid">
    <label class="cli-f"><span class="cli-l">Nome Completo <i>*</i></span><input id="cName" autocomplete="off" value="${esc(name)}" placeholder="Nome e sobrenome"></label>
    <label class="cli-f"><span class="cli-l">Celular <i>*</i></span><span class="cli-phone"><span class="cli-flag" title="Brasil">🇧🇷 +55</span><input id="cPhone" inputmode="tel" value="${esc(phone)}" placeholder="(85) 99999-9999"></span></label>
    <label class="cli-f"><span class="cli-l">E-mail <span class="cli-q" title="Usado para enviar lembretes e comprovantes">?</span></span><input id="cEmail" type="email" value="${esc(email)}" placeholder="cliente@email.com"></label>
    <label class="cli-f">Telefone<input id="cTel" inputmode="tel" value="${v('tel')}" placeholder="Fixo ou recado"></label>
    <label class="cli-f">CPF<input id="cCpf" inputmode="numeric" value="${v('cpf')}" placeholder="000.000.000-00"></label>
    <label class="cli-f">RG<input id="cRg" value="${v('rg')}"></label>
    <label class="cli-f">Sexo<select id="cSex">${['','Masculino','Feminino','Outro','Prefiro não informar'].map(o=>`<option value="${o}" ${(c?.sex||'')===o?'selected':''}>${o||'Selecione'}</option>`).join('')}</select></label>
    <label class="cli-f">Data Nascimento<input id="cBirth" type="date" value="${esc(birth)}"></label>
    <label class="cli-f">CEP<input id="cCep" inputmode="numeric" value="${v('cep')}" placeholder="00000-000"><small id="cCepStatus"></small></label>
    <label class="cli-f">Endereço Completo<input id="cAddress" value="${v('address')}" placeholder="Rua, avenida…"></label>
    <label class="cli-f">Estado<select id="cState"><option value="">Selecione</option>${CLI_UFS.map(([u,n])=>`<option value="${u}" ${c?.state===u?'selected':''}>${n}</option>`).join('')}</select></label>
    <label class="cli-f">Cidade<span id="cCityBox"></span></label>
    <label class="cli-f">Bairro<input id="cDistrict" value="${v('district')}"></label>
    <label class="cli-f">Número<input id="cNumber" value="${v('number')}"></label>
    <label class="cli-f">Complemento<input id="cComplement" value="${v('complement')}" placeholder="Apto, bloco, referência…"></label>
    <label class="cli-f">Observações<textarea id="cNotes" rows="2">${esc(notes)}</textarea></label>
   </div>
   <label class="cli-check"><input id="cMarketing" type="checkbox" ${mk?'checked':''}> O cliente autorizou receber promoções pelo WhatsApp da barbearia</label>
   <div class="cli-foot"><span id="cliDelSlot"></span><button type="button" class="cmd-close-btn" id="cliCancel">${apIcon('x')}Fechar</button><button class="cmd-ok">${apIcon('check')}${c?'Salvar Cadastro':'Cadastrar'}</button></div>
  </form>`;
  if(del){del.className='cmd-del-btn';$('#cliDelSlot').appendChild(del)}
  cliLoadCities(c?.state||'',c?.city||'');
  $('#cliX').onclick=$('#cliCancel').onclick=()=>{if(flow?.onCancel)flow.onCancel();else closeModal()};if(flow)$('#cliCancel').innerHTML=`${apIcon('left')}Voltar`;
  $('#cPhone').oninput=e=>{e.target.value=cliMask('phone',e.target.value)};
  $('#cTel').oninput=e=>{e.target.value=cliMask('phone',e.target.value)};
  $('#cCpf').oninput=e=>{e.target.value=cliMask('cpf',e.target.value)};
  $('#cCep').oninput=e=>{e.target.value=cliMask('cep',e.target.value);if(cliDigits(e.target.value).length===8)cliLookupCep()};
  $('#cState').onchange=e=>cliLoadCities(e.target.value,'');
  setTimeout(()=>$('#cName')?.focus(),30);
  const nf=$('#clientForm');
  nf.onsubmit=function(e){e.preventDefault();
   const cpf=cliDigits($('#cCpf').value);if(cpf&&cpf.length!==11)return toast('CPF incompleto. Confira os 11 números.');
   const email=$('#cEmail').value.trim();if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return toast('E-mail inválido.');
   const extra={tel:$('#cTel').value.trim(),cpf:cpf?cliMask('cpf',cpf):'',rg:$('#cRg').value.trim(),sex:$('#cSex').value,cep:$('#cCep').value.trim(),address:$('#cAddress').value.trim(),state:$('#cState').value,city:($('#cCity')?.value||'').trim(),district:$('#cDistrict').value.trim(),number:$('#cNumber').value.trim(),complement:$('#cComplement').value.trim()};
   if(cpf){const n=normalizePhone($('#cPhone').value),dup=tenant().clients.find(x=>x.id!==c?.id&&normalizePhone(x.phone||'')!==n&&cliDigits(x.cpf)===cpf);if(dup)return toast(`Esse CPF já pertence a ${dup.name}.`)}
   const n=normalizePhone($('#cPhone').value);
   handler.call(this,e);
   if($('#clientForm'))return;
   const saved=(c&&tenant().clients.find(x=>x.id===c.id))||tenant().clients.find(x=>normalizePhone(x.phone||'')===n);
   if(saved){Object.assign(saved,extra,{updatedAt:new Date().toISOString()});saveAccount()}
   if(flow?.onDone)flow.onDone(saved)};
 }}

/* ===== Lista de clientes (paginada, rápida) ===== */
function cliIndex(){const idx={};const get=id=>idx[id]||(idx[id]={visits:0,paid:0,next:null,linked:new Set()});
 const today=todayISO();
 closedOrders().forEach(o=>{if(!o.clientId)return;const s=get(o.clientId);s.visits++;s.paid+=orderTotal(o);if(o.appointmentId)s.linked.add(o.appointmentId)});
 (tenant().appointments||[]).forEach(a=>{if(!a.clientId)return;const s=get(a.clientId);if(a.status==='done'&&!s.linked.has(a.id))s.visits++;if(a.status==='scheduled'&&a.date>=today&&(!s.next||(a.date+a.time)<(s.next.date+s.next.time)))s.next=a});
 return id=>idx[id]||{visits:0,paid:0,next:null}}
function cliExport(list,kind){const st=cliIndex(),rows=[['Nome','Celular','Telefone','E-mail','CPF','Nascimento','Cidade','UF','Visitas','Total gasto','Última visita']].concat(list.map(c=>{const s=st(c.id);return [c.name,c.phone,c.tel,c.email,c.cpf,c.birth,c.city,c.state,s.visits,s.paid.toFixed(2).replace('.',','),c.lastVisit]}));
 if(kind==='csv'){const csv='\ufeff'+rows.map(r=>r.map(v=>`"${String(v??'').replace(/"/g,'""')}"`).join(';')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download=`clientes-${todayISO()}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);return}
 const w=window.open('','_blank');if(!w)return toast('Libere pop-ups para imprimir.');
 w.document.write(`<html><head><title>Clientes</title><style>body{font:12px Arial;margin:20px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #ccc;padding:4px 6px;text-align:left}th{background:#eee}</style></head><body><h2>Clientes · ${esc(cmdShop().name)}</h2><table><thead><tr>${rows[0].map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(r=>`<tr>${r.map(v=>`<td>${esc(String(v??''))}</td>`).join('')}</tr>`).join('')}</tbody></table></body></html>`);w.document.close();w.focus();w.print()}
if(typeof renderClients==='function'&&!window._cliListWrapped){window._cliListWrapped=true;
 renderClients=function(){
  if(state.route!=='clientes')return;
  if(!['owner','manager','cashier'].includes(actorRole()))return routeTo('dashboard');
  const t=tenant(),cs=state.cliList||(state.cliList={q:'',f:'all',per:25,page:1});
  $('#content').innerHTML=`<div class="cl-page"><div class="cl-head"><h2>Cadastro de Clientes</h2><span class="cl-count" id="clCount"></span></div>
  <div class="cl-bar"><button class="cl-btn green" id="newClient">${apIcon('plus')}Cliente</button><button class="cl-btn teal" id="clRefresh">${apIcon('refresh')}Atualizar</button></div>
  <div class="cl-tools"><div class="cl-exp"><button id="clCsv">Excel</button><button id="clPdf">PDF</button></div>
   <label class="cl-per"><select id="clPer">${[10,25,50,100].map(n=>`<option ${cs.per===n?'selected':''}>${n}</option>`).join('')}</select> resultados por página</label>
   <select id="clientFilter" class="cl-filter">${[['all','Todos'],['new','Novos (30 dias)'],['inactive30','Sem retorno +30 dias'],['inactive45','Sem retorno +45 dias'],['inactive60','Sem retorno +60 dias'],['inactive90','Sem retorno +90 dias']].map(([v,l])=>`<option value="${v}" ${cs.f===v?'selected':''}>${l}</option>`).join('')}</select>
   <label class="cl-search">Pesquisar<input id="clientSearch" value="${esc(cs.q)}" placeholder="Nome, celular, e-mail ou CPF"></label></div>
  <div id="clientTable"></div><div class="cl-pager" id="clPager"></div></div>`;
  const filtered=()=>{const q=cs.q.toLowerCase().trim(),qd=q.replace(/\D/g,'');let list=t.clients;
   if(q)list=list.filter(c=>(`${c.name||''} ${c.email||''}`).toLowerCase().includes(q)||(qd.length>=3&&(String(c.phoneNormalized||c.phone||'').replace(/\D/g,'').includes(qd)||String(c.cpf||'').replace(/\D/g,'').includes(qd))));
   if(cs.f==='new')list=list.filter(c=>daysSince(c.createdAt?.slice(0,10))<30);
   if(cs.f.startsWith('inactive'))list=list.filter(c=>daysSince(c.lastVisit)>Number(cs.f.replace('inactive','')));
   return [...list].sort((a,b)=>String(a.name||'').localeCompare(String(b.name||''),'pt-BR'))};
  const draw=()=>{const list=filtered(),pages=Math.max(1,Math.ceil(list.length/cs.per));cs.page=Math.min(Math.max(1,cs.page),pages);
   const rows=list.slice((cs.page-1)*cs.per,cs.page*cs.per),st=rows.length?cliIndex():null;
   $('#clCount').textContent=`${t.clients.length} cliente(s)`;
   $('#clientTable').innerHTML=rows.length?`<div class="cl-table"><table><thead><tr><th>Nome Completo</th><th>E-mail</th><th>Celular</th><th>Visitas</th><th>Total gasto</th><th>Última visita</th><th>Status</th><th></th></tr></thead><tbody>${rows.map(c=>{const s=st(c.id),n=String(c.phoneNormalized||normalizePhone(c.phone||''));return `<tr><td><b>${esc(c.name||'')}</b>${s.next?`<small>Próximo: ${fmtDate(s.next.date)} ${esc(s.next.time||'')}</small>`:''}</td><td>${esc(c.email||'')}</td><td>${esc(c.phone||'-')}</td><td>${s.visits}</td><td>${fmtBRL(s.paid)}</td><td>${c.lastVisit?fmtDate(c.lastVisit):'Nunca'}</td><td>${daysSince(c.lastVisit)>45?'<span class="cl-tag y">Recuperar</span>':'<span class="cl-tag g">Ativo</span>'}</td><td class="cl-act">${n.length>=10?`<a class="cl-wa" href="https://wa.me/55${n}" target="_blank" rel="noopener" title="WhatsApp">${apIcon('whatsapp')}</a>`:''}<button class="cl-b info" data-client-view="${c.id}">Info</button><button class="cl-b edit" data-client="${c.id}">Editar ${apIcon('pen')}</button></td></tr>`}).join('')}</tbody></table></div>`:`<div class="empty"><strong>Nenhum cliente encontrado</strong>Cadastre clientes ou ajuste a pesquisa.</div>`;
   const from=list.length?(cs.page-1)*cs.per+1:0,to=Math.min(list.length,cs.page*cs.per);
   const nums=[];for(let i=Math.max(1,cs.page-2);i<=Math.min(pages,cs.page+2);i++)nums.push(i);
   $('#clPager').innerHTML=`<span>Mostrando de ${from} até ${to} de ${list.length} registros</span><div><button data-pg="${cs.page-1}" ${cs.page<=1?'disabled':''}>Anterior</button>${nums.map(i=>`<button data-pg="${i}" class="${i===cs.page?'on':''}">${i}</button>`).join('')}<button data-pg="${cs.page+1}" ${cs.page>=pages?'disabled':''}>Próximo</button></div>`;
   $$('#clPager [data-pg]').forEach(x=>x.onclick=()=>{cs.page=Number(x.dataset.pg);draw()});
   $$('[data-client]').forEach(x=>x.onclick=()=>clientModal(x.dataset.client));$$('[data-client-view]').forEach(x=>x.onclick=()=>clientDetailModal(x.dataset.clientView))};
  let timer;$('#clientSearch').oninput=e=>{clearTimeout(timer);timer=setTimeout(()=>{cs.q=e.target.value;cs.page=1;draw()},180)};
  $('#clientFilter').onchange=e=>{cs.f=e.target.value;cs.page=1;draw()};
  $('#clPer').onchange=e=>{cs.per=Number(e.target.value);cs.page=1;draw()};
  $('#newClient').onclick=()=>clientModal();
  $('#clRefresh').onclick=()=>{apBootShow(true);setTimeout(()=>{renderClients();apBootHide()},350)};
  $('#clCsv').onclick=()=>cliExport(filtered(),'csv');$('#clPdf').onclick=()=>cliExport(filtered(),'pdf');
  draw()};
}

/* ===== Tela de carregamento com frase ===== */
const AP_PHRASES=['Não há melhor propaganda que um trabalho bem feito.','Cliente bem atendido sempre volta.','Agenda cheia começa com um bom atendimento.','Pontualidade também é profissionalismo.','Cada corte é o seu cartão de visita.','Organização hoje, lucro amanhã.','Quem cuida do cliente cuida do próprio negócio.','Detalhe faz toda a diferença no resultado.','Caixa fechado certinho, sono tranquilo.','Grandes barbearias são feitas de pequenos cuidados.','O sucesso é a soma de pequenos esforços repetidos todos os dias.','Atendimento de qualidade não sai de moda.'];
function apBootEl(){let d=$('#apBoot');if(!d){d=document.createElement('div');d.id='apBoot';d.innerHTML='<div class="apb-band"><div class="apb-load"><i></i>Carregando…</div><p class="apb-phrase"></p></div>';document.body.appendChild(d)}return d}
function apBootShow(fast){const d=apBootEl();d.querySelector('.apb-phrase').textContent=AP_PHRASES[Math.floor(Math.random()*AP_PHRASES.length)];d.classList.remove('out');d.classList.toggle('fast',!!fast);d.style.display='';d.hidden=false}
function apBootHide(){const d=$('#apBoot');if(!d||d.hidden)return;d.classList.add('out');setTimeout(()=>{d.hidden=true;d.classList.remove('out')},300)}
(()=>{const d=$('#apBoot');if(!d||d.hidden)return;const p=d.querySelector('.apb-phrase');if(p&&!p.textContent.trim())p.textContent=AP_PHRASES[Math.floor(Math.random()*AP_PHRASES.length)];
 const started=Date.now(),vis=el=>el&&!el.classList.contains('hidden')&&el.offsetParent!==null,ready=()=>vis($('#appView'))||[...document.querySelectorAll('#authView,.auth-shell,#onboardingView,.onboarding')].some(vis);
 const tick=()=>{const el=Date.now()-started;if((ready()&&el>900)||el>8000)apBootHide();else setTimeout(tick,120)};tick()})();

/* ===== Nova Comanda simples (abre primeiro, itens depois) ===== */
function cmdTimeOptions(sel){const out=[];for(let h=6;h<=23;h++)for(let m=0;m<60;m+=15){const v=`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`;out.push(`<option ${v===sel?'selected':''}>${v}</option>`)}return out.join('')}
function cmdNowSlot(){const d=new Date(),m=Math.floor(d.getMinutes()/15)*15;return `${String(d.getHours()).padStart(2,'0')}:${String(m).padStart(2,'0')}`}
function cmdNewOrderSimple(kind,pre){pre=pre||{};
 const t=tenant();if(!canOpenOrder())return toast('Seu perfil não tem permissão para lançar comandas.');
 const pros=isBarber()?t.professionals.filter(p=>p.id===actor().professionalId&&p.active!==false):t.professionals.filter(p=>p.active!==false);
 if(!pros.length)return toast('Cadastre ou ative um profissional antes de abrir comandas.');
 const staff=kind==='staff',slot=cmdNowSlot();
 openModal(`<div class="cmd-head">${apIcon('barcode')}<b>Nova Comanda</b><button type="button" class="cmd-x" data-cmd-close aria-label="Fechar">${apIcon('x')}</button></div>
 <form id="cmdNewForm" class="cmd-new" autocomplete="off">
  <label class="cmd-f">Tipo:<select id="cmdType"><option value="client" ${staff?'':'selected'}>Cliente (Atendimento/Venda)</option><option value="staff" ${staff?'selected':''}>Consumo de Profissional</option></select></label>
  <div class="cmd-f ${staff?'cmd-hide':''}" id="cmdClientBox"><span>Cliente:</span>
   <div class="cmd-client-pick"><div class="cmd-combo"><input id="cmdClientQ" placeholder="Sem Cadastro — digite nome ou celular"><input type="hidden" id="cmdClientId"><div class="cmd-combo-list" id="cmdClientList" hidden></div></div><button type="button" class="cmd-new-btn" id="cmdNewClient">${apIcon('plus')}Novo</button></div>
   
  </div>
  <label class="cmd-f">${staff?'Profissional (quem consumiu):':'Profissional:'}<select id="cmdPro" ${isBarber()?'disabled':''}>${pros.map(p=>`<option value="${p.id}" ${pre.pro===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}</select></label>
  <div class="cmd-row2"><label class="cmd-f">Data da Comanda<input id="cmdDate" type="date" value="${esc(pre.date||todayISO())}"></label><label class="cmd-f">Hora*<select id="cmdTime">${cmdTimeOptions(pre.time||slot)}</select></label></div>
  <label class="cmd-f">Observação<textarea id="cmdNotes" rows="2">${esc(pre.notes||'')}</textarea></label>
  <label class="cmd-f">Nº Cartão<input id="cmdCardNew" value="${esc(pre.card||'')}" placeholder="Número do Cartão de Controle do seu Estabelecimento"></label>
  <div class="cmd-new-foot"><button type="submit" class="cmd-open">Abrir Comanda</button><button type="button" class="cmd-reset" id="cmdNewReset">Limpar</button></div>
 </form>`);
 $('#modal .modal-card').classList.add('cmd-card');
 $$('[data-cmd-close]').forEach(x=>x.onclick=closeModal);
 $('#cmdType').onchange=e=>cmdNewOrderSimple(e.target.value);
 $('#cmdNewReset').onclick=()=>cmdNewOrderSimple($('#cmdType').value);
 const q=$('#cmdClientQ'),list=$('#cmdClientList'),hid=$('#cmdClientId');
 const pick=c=>{hid.value=c?c.id:'';q.value=c?`${c.name}${c.phone?' · '+c.phone:''}`:'';list.hidden=true};
 const search=()=>{const s=q.value.trim().toLowerCase(),d=s.replace(/\D/g,'');hid.value='';if(!s){list.hidden=true;return}
  const found=t.clients.filter(c=>String(c.name||'').toLowerCase().includes(s)||(d.length>=3&&String(c.phoneNormalized||c.phone||'').replace(/\D/g,'').includes(d))).slice(0,8);
  list.innerHTML=found.length?found.map(c=>`<button type="button" data-cid="${c.id}"><b>${esc(c.name)}</b><span>${esc(c.phone||'')}</span></button>`).join(''):`<div class="cmd-combo-empty">Nenhum cliente encontrado. Use <b>+ Novo</b>.</div>`;list.hidden=false;
  list.querySelectorAll('[data-cid]').forEach(b=>b.onmousedown=ev=>{ev.preventDefault();pick(t.clients.find(c=>c.id===b.dataset.cid))})};
 let tm;q.oninput=()=>{clearTimeout(tm);tm=setTimeout(search,120)};q.onblur=()=>setTimeout(()=>{list.hidden=true},150);
 q.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();list.querySelector('[data-cid]')?.dispatchEvent(new MouseEvent('mousedown'))}};
 if(pre.clientId){const c0=t.clients.find(c=>c.id===pre.clientId);if(c0)pick(c0)}
 $('#cmdNewClient').onclick=()=>{const keep={pro:$('#cmdPro').value,date:$('#cmdDate').value,time:$('#cmdTime').value,notes:$('#cmdNotes').value,card:$('#cmdCardNew').value};
  window._cliFlow={onDone:c=>cmdNewOrderSimple('client',{...keep,clientId:c?.id||''}),onCancel:()=>cmdNewOrderSimple('client',{...keep,clientId:hid.value})};clientModal()};
 setTimeout(()=>(staff?$('#cmdPro'):q)?.focus(),40);
 $('#cmdNewForm').onsubmit=async e=>{e.preventDefault();
  const type=$('#cmdType').value,proId=isBarber()?actor().professionalId:$('#cmdPro').value,pro=t.professionals.find(p=>p.id===proId);
  let clientId='',clientName='',clientPhone='';
  if(type==='client'){
   clientId=hid.value;
  }else clientName=`Consumo · ${pro?.name||'Profissional'}`;
  const now=new Date().toISOString();
  const o={id:uid(),number:nextOrderNumber(),clientId,clientName,clientPhone,professionalId:proId,date:$('#cmdDate').value||todayISO(),time:$('#cmdTime').value,notes:$('#cmdNotes').value.trim(),cardNumber:$('#cmdCardNew').value.trim(),items:[],status:'open',appointmentId:'',orderType:type==='staff'?'staff':'client',createdAt:now,createdBy:actor().name,createdByRole:actorRole(),updatedBy:actor().name,updatedAt:now};
  t.orders.push(o);
  const btn=$('#cmdNewForm .cmd-open');if(btn){btn.disabled=true;btn.textContent='Abrindo...'}
  try{if(CLOUD_MODE)await syncAccountNow();else saveAccount()}catch(err){console.error('Abrir comanda:',err)}
  toast(`Comanda #${cmdPad(o.number)} aberta. Agora adicione os serviços e produtos.`);
  if(state.route==='comandas'&&typeof renderOrders==='function')renderOrders();
  closeOrderModal(o.id)};
}
function cmdAddItemModal(orderId,kind){
 const t=tenant(),o=(t.orders||[]).find(x=>x.id===orderId);if(!o||!isOrderOpen(o))return toast('Comanda não está aberta.');
 if(typeof canEditOrder==='function'&&!canEditOrder(o))return toast('Sem permissão para alterar esta comanda.');
 const prod=kind==='product',pro=t.professionals.find(p=>p.id===o.professionalId),staff=o.orderType==='staff';
 const opts=prod?t.products.filter(p=>p.active!==false):t.services.filter(s=>s.active!==false);
 if(!opts.length)return toast(prod?'Nenhum produto ativo cadastrado.':'Nenhum serviço ativo cadastrado.');
 const rate=prod?Number(pro?.productCommission||0):Number(pro?.serviceCommission||0);
 openModal(`<form id="cmdItemForm" class="cmd-item-form"><h3>Inserir Novo ${prod?'Produto':'Serviço'}</h3>
  <label class="cmd-f full">${prod?'Produto':'Serviço'}*<select id="ciItem">${opts.map(x=>`<option value="${x.id}" data-price="${Number(prod?(staff&&x.staffPrice!==''&&x.staffPrice!=null?x.staffPrice:x.price||0):(typeof svcPriceFor==='function'?svcPriceFor(x.id,o.professionalId,o.date||todayISO()):x.price||0))}" data-rate="${prod?(x.commission!==''&&x.commission!=null?Number(x.commission):rate):(typeof svcRateFor==='function'?svcRateFor(x.id,o.professionalId,rate):rate)}" data-use="${prod&&x.useOnly?1:0}" data-stock="${prod?Number(x.stock||0):''}">${esc(x.name)}${prod?` · estoque ${Number(x.stock||0)}${x.useOnly?' · uso':''}`:''}</option>`).join('')}</select></label>
  <label class="cmd-f">Valor Unitário<input id="ciUnit" type="number" min="0" step="0.01" inputmode="decimal"></label>
  <label class="cmd-f">Valor Total<input id="ciTotal" readonly tabindex="-1"></label>
  <label class="cmd-f">Quantidade<input id="ciQty" type="number" min="1" step="1" value="1"></label>
  <label class="cmd-f">Comissão<input id="ciRate" value="${staff?'0':rate}% ${staff?'(consumo)':''}" readonly tabindex="-1"></label>
  <label class="cmd-f full">Profissional<input value="${esc(pro?.name||'-')}" readonly tabindex="-1"></label>
  ${prod?`<label class="cmd-chk2 full"><input type="checkbox" id="ciUse" ${staff?'checked':''}> Para uso <small>Produto marcado como uso não será cobrado na comanda (só baixa o estoque).</small></label>`:''}
  <label class="cmd-chk2 full pkg-use" id="ciPkgWrap" hidden><input type="checkbox" id="ciPkg"> Usar pacote do cliente <small id="ciPkgInfo"></small></label>
  <label class="cmd-chk2 full"><input type="checkbox" id="ciCourtesy"> Cortesia <small>Item sem cobrança.</small></label>
  <div class="cmd-item-foot full"><button type="submit" class="cmd-open">Salvar</button><button type="button" class="cmd-back" id="ciBack">Voltar</button></div>
 </form>`);
 $('#modal .modal-card').classList.add('cmd-card','cmd-item-card');
 const sel=$('#ciItem'),unit=$('#ciUnit'),qty=$('#ciQty'),tot=$('#ciTotal');
 const free=()=>($('#ciUse')?.checked)||$('#ciCourtesy').checked||!!$('#ciPkg')?.checked;
 const calc=()=>{const v=free()?0:Number(unit.value||0)*Math.max(1,Number(qty.value||1));tot.value=fmtBRL(v);unit.disabled=free()};
 const fill=()=>{unit.value=Number(sel.selectedOptions[0]?.dataset.price||0).toFixed(2);if(!staff&&$('#ciRate'))$('#ciRate').value=(sel.selectedOptions[0]?.dataset.rate??rate)+'%';if($('#ciUse')&&sel.selectedOptions[0]?.dataset.use==='1')$('#ciUse').checked=true;{const pk=typeof pkgFind==='function'&&!staff?pkgFind(o,prod?'product':'service',sel.value):null;$('#ciPkgWrap').hidden=!pk;$('#ciPkg').checked=!!pk;$('#ciPkgInfo').textContent=pk?`${pk.sale.name} · restam ${pk.left}`:''}calc()};
 sel.onchange=fill;unit.oninput=calc;qty.oninput=calc;$('#ciCourtesy').onchange=calc;$('#ciPkg').onchange=calc;if($('#ciUse'))$('#ciUse').onchange=calc;fill();
 const back=()=>closeOrderModal(o.id);$('#ciBack').onclick=back;
 $('#cmdItemForm').onsubmit=e=>{e.preventDefault();
  const x=opts.find(z=>z.id===sel.value);if(!x)return;const q=Math.max(1,Math.floor(Number(qty.value||1))),useIt=!!$('#ciUse')?.checked,court=$('#ciCourtesy').checked,price=Math.max(0,Number(unit.value||0));
  if(prod){const inOrder=(o.items||[]).filter(i=>i.productId===x.id).reduce((n,i)=>n+Number(i.qty||0),0);if(inOrder+q>Number(x.stock||0))return toast(`Estoque insuficiente de ${x.name}. Disponível: ${Number(x.stock||0)}.`)}
  const item={id:uid(),type:prod?'product':'service',name:x.name,qty:q,unitPrice:(useIt||court)?0:price,listPrice:Number(x.price||0),forUse:useIt,courtesy:court,professionalId:o.professionalId,addedBy:actor().name,addedAt:new Date().toISOString()};
  {const pk=$('#ciPkg')?.checked&&typeof pkgFind==='function'?pkgFind(o,prod?'product':'service',x.id):null;if(pk){if(q>pk.left)return toast(`O pacote tem só ${pk.left} sessão(ões) restante(s).`);item.unitPrice=0;item.forUse=false;item.courtesy=false;item.name=x.name+' · Pacote';item.packageSaleId=pk.sale.id;item.packageItemId=pk.item.id;item.packageName=pk.sale.name}}
  if(prod)item.productId=x.id;else item.serviceId=x.id;
  (o.items=o.items||[]).push(item);if(!prod&&typeof svcAddUseProducts==='function')svcAddUseProducts(o,x.id,q);o.updatedAt=new Date().toISOString();o.updatedBy=actor().name;saveAccount();
  toast('Item da comanda adicionado com sucesso.');back()};
}
if(!window._cmdSimpleWrapped){window._cmdSimpleWrapped=true;
 const origOrder=orderModal;
 const origClose=closeOrderModal;
 closeOrderModal=function(id){const r=origClose.apply(this,arguments);const mc=$('#modalContent');if(mc&&($('#closeOrderForm')||$('#cmdStaffForm')))mc.dataset.orderId=id;return r};
 orderModal=function(id,apptId){if(!id&&!apptId)return cmdNewOrderSimple('client');return origOrder.apply(this,arguments)};
 document.addEventListener('submit',e=>{const f=e.target;if(!f||!['closeOrderForm','cmdStaffForm'].includes(f.id))return;
  const oid=$('#modalContent')?.dataset.orderId,o=oid&&(tenant().orders||[]).find(x=>x.id===oid);
  if(o&&!(o.items||[]).length){e.preventDefault();e.stopImmediatePropagation();toast('Adicione pelo menos um serviço ou produto antes de finalizar.');return}
  if(f.id==='closeOrderForm'&&!$('#coClient')?.value&&!$('#coClientName')?.value.trim())$('#cmdAssocBox')?.classList.remove('hidden')},true);
}

/* ===== Listas no padrão AppBarber (Profissionais e Serviços) ===== */
function apCsv(name,rows){const csv='\ufeff'+rows.map(r=>r.map(v=>`"${String(v??'').replace(/"/g,'""')}"`).join(';')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download=`${name}-${todayISO()}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function apPrintTable(title,rows){const w=window.open('','_blank');if(!w)return toast('Libere pop-ups para imprimir.');w.document.write(`<html><head><title>${esc(title)}</title><style>body{font:12px Arial;margin:20px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #ccc;padding:4px 6px;text-align:left}th{background:#eee}</style></head><body><h2>${esc(title)} · ${esc(cmdShop().name)}</h2><table><thead><tr>${rows[0].map(h=>`<th>${esc(String(h))}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(r=>`<tr>${r.map(v=>`<td>${esc(String(v??''))}</td>`).join('')}</tr>`).join('')}</tbody></table></body></html>`);w.document.close();w.focus();w.print()}
/* cfg: key,title,addLabel,onAdd,tabs[{key,label}],items(tab),text(item),cols[{h,v,csv}],actions(item),bind(),empty */
function apListPage(cfg){
 const st=state['apl_'+cfg.key]||(state['apl_'+cfg.key]={tab:cfg.tabs?.[0]?.key||'',q:'',per:25,page:1});
 $('#content').innerHTML=`<div class="cl-page"><div class="cl-head"><h2>${esc(cfg.title)}</h2><span class="cl-count" id="aplCount"></span></div>
 ${cfg.tabs?`<div class="apl-tabs">${cfg.tabs.map(x=>`<button data-apl-tab="${x.key}" class="${st.tab===x.key?'on':''}">${esc(x.label)}</button>`).join('')}</div>`:''}
 <div class="cl-bar"><div class="apl-left">${cfg.addLabel?`<button class="cl-btn green" id="aplAdd">${apIcon('plus')}${esc(typeof cfg.addLabel==='function'?cfg.addLabel(st.tab):cfg.addLabel)}</button>`:''}${cfg.extraButtons||''}</div><button class="cl-btn teal" id="aplRefresh">${apIcon('refresh')}Atualizar</button></div>
 ${cfg.banner||''}
 <div class="cl-tools"><div class="cl-exp"><button id="aplCsv">Excel</button><button id="aplPdf">PDF</button></div>
  <label class="cl-per"><select id="aplPer">${[10,25,50,100].map(n=>`<option ${st.per===n?'selected':''}>${n}</option>`).join('')}</select> resultados por página</label>
  <label class="cl-search">Pesquisar<input id="aplSearch" value="${esc(st.q)}" placeholder="Pesquisar"></label></div>
 <div id="aplTable"></div><div class="cl-pager" id="aplPager"></div></div>`;
 const cols=()=>typeof cfg.cols==='function'?cfg.cols(st.tab):cfg.cols;
 const filtered=()=>{const q=st.q.toLowerCase().trim();let list=cfg.items(st.tab);if(q)list=list.filter(x=>cfg.text(x).toLowerCase().includes(q));return list};
 const draw=()=>{const list=filtered(),pages=Math.max(1,Math.ceil(list.length/st.per));st.page=Math.min(Math.max(1,st.page),pages);const rows=list.slice((st.page-1)*st.per,st.page*st.per),cs=cols();
  $('#aplCount').textContent=`${list.length} registro(s)`;
  $('#aplTable').innerHTML=rows.length?`<div class="cl-table"><table><thead><tr>${cs.map(c=>`<th>${c.h}</th>`).join('')}<th></th></tr></thead><tbody>${rows.map(x=>`<tr>${cs.map(c=>`<td>${c.v(x)}</td>`).join('')}<td class="cl-act">${cfg.actions(x,st.tab)}</td></tr>`).join('')}</tbody></table></div>`:`<div class="empty"><strong>Nenhum registro encontrado</strong>${cfg.empty?cfg.empty(st.tab):''}</div>`;
  const from=list.length?(st.page-1)*st.per+1:0,to=Math.min(list.length,st.page*st.per),nums=[];for(let i=Math.max(1,st.page-2);i<=Math.min(pages,st.page+2);i++)nums.push(i);
  $('#aplPager').innerHTML=`<span>Mostrando de ${from} até ${to} de ${list.length} registros</span><div><button data-pg="${st.page-1}" ${st.page<=1?'disabled':''}>Anterior</button>${nums.map(i=>`<button data-pg="${i}" class="${i===st.page?'on':''}">${i}</button>`).join('')}<button data-pg="${st.page+1}" ${st.page>=pages?'disabled':''}>Próximo</button></div>`;
  $$('#aplPager [data-pg]').forEach(b=>b.onclick=()=>{st.page=Number(b.dataset.pg);draw()});
  cfg.bind(draw,st.tab)};
 let tm;$('#aplSearch').oninput=e=>{clearTimeout(tm);tm=setTimeout(()=>{st.q=e.target.value;st.page=1;draw()},160)};
 $('#aplPer').onchange=e=>{st.per=Number(e.target.value);st.page=1;draw()};
 $$('[data-apl-tab]').forEach(b=>b.onclick=()=>{st.tab=b.dataset.aplTab;st.page=1;apListPage(cfg)});
 $('#aplAdd')?.addEventListener('click',()=>cfg.onAdd(st.tab));
 $('#aplRefresh').onclick=()=>{apBootShow(true);setTimeout(()=>{apListPage(cfg);apBootHide()},350)};
 const exportRows=()=>{const cs=cols();return [cs.map(c=>c.h)].concat(filtered().map(x=>cs.map(c=>c.csv?c.csv(x):String(c.v(x)).replace(/<[^>]*>/g,''))))};
 $('#aplCsv').onclick=()=>apCsv(cfg.key,exportRows());$('#aplPdf').onclick=()=>apPrintTable(cfg.title,exportRows());
 cfg.extraBind?.();
 draw()}
function apToggle(on,attr,id,title){return `<button type="button" class="apl-sw ${on?'on':''}" ${attr}="${id}" title="${esc(title||'')}" aria-pressed="${on}"><i></i></button>`}

if(typeof renderServices==='function'&&!window._aplServicesWrapped){window._aplServicesWrapped=true;
 renderServices=function(){
  if(!['owner','manager'].includes(actorRole()))return routeTo('dashboard');
  const t=tenant(),catName=id=>(t.serviceCategories||[]).find(c=>c.id===id)?.name||'Sem categoria';
  apListPage({key:'servicos',title:'Cadastro de Serviços',tabs:[{key:'servicos',label:'Serviços'},{key:'combos',label:'Combos'}],
   addLabel:tab=>tab==='combos'?'Combo':'Serviço',onAdd:tab=>tab==='combos'?packageModal():serviceModal(),
   items:tab=>[...(tab==='combos'?(t.packages||[]):t.services)].sort((a,b)=>String(a.name||'').localeCompare(String(b.name||''),'pt-BR',{numeric:true})),
   text:x=>`${x.name||''} ${catName(x.categoryId)}`,
   cols:tab=>tab==='combos'?[
    {h:'Descrição',v:x=>`<b>${esc(x.name||'')}</b>`,csv:x=>x.name},
    {h:'Serviços',v:x=>esc((x.serviceIds||[]).map(id=>t.services.find(s=>s.id===id)?.name).filter(Boolean).join(', ')||'-')},
    {h:'Valor',v:x=>fmtBRL(x.price),csv:x=>Number(x.price||0).toFixed(2).replace('.',',')},
    {h:'Validade',v:x=>`${x.validityDays||30} dias`},
    {h:'Disponível',v:x=>apToggle(x.active!==false,'data-pkg-toggle',x.id,'Ativar/desativar combo'),csv:x=>x.active!==false?'Sim':'Não'}]:[
    {h:'Descrição',v:x=>`<b>${esc(x.name||'')}</b>`,csv:x=>x.name},
    {h:'Valor',v:x=>fmtBRL(x.price),csv:x=>Number(x.price||0).toFixed(2).replace('.',',')},
    {h:'Tempo',v:x=>`${Number(x.duration||0)} min`,csv:x=>x.duration},
    {h:'Categoria',v:x=>esc(catName(x.categoryId)).toUpperCase(),csv:x=>catName(x.categoryId)},
    {h:'Disponível',v:x=>apToggle(x.active!==false,'data-svc-toggle',x.id,'Ativar/desativar serviço'),csv:x=>x.active!==false?'Sim':'Não'}],
   actions:(x,tab)=>tab==='combos'?`<button class="cl-b edit" data-package="${x.id}">Editar ${apIcon('pen')}</button>`:`<button class="cl-b edit" data-service="${x.id}">Editar ${apIcon('pen')}</button><button class="cl-b del" data-svc-del="${x.id}">Excluir ${apIcon('trash')}</button>`,
   empty:tab=>tab==='combos'?'Crie combos de serviços com valor próprio.':'Cadastre corte, barba e os outros serviços da sua loja.',
   bind:draw=>{
    $$('[data-service]').forEach(b=>b.onclick=()=>serviceModal(b.dataset.service));
    $$('[data-package]').forEach(b=>b.onclick=()=>packageModal(b.dataset.package));
    $$('[data-svc-toggle]').forEach(b=>b.onclick=()=>{const s=t.services.find(x=>x.id===b.dataset.svcToggle);if(!s)return;s.active=s.active===false;saveAccount();toast(s.active?'Serviço disponível.':'Serviço indisponível.');draw()});
    $$('[data-pkg-toggle]').forEach(b=>b.onclick=()=>{const s=(t.packages||[]).find(x=>x.id===b.dataset.pkgToggle);if(!s)return;s.active=s.active===false;saveAccount();draw()});
    $$('[data-svc-del]').forEach(b=>b.onclick=()=>{const s=t.services.find(x=>x.id===b.dataset.svcDel);if(!s)return;
     if(t.appointments.some(a=>a.serviceId===s.id)||(t.orders||[]).some(o=>(o.items||[]).some(i=>i.serviceId===s.id)))return toast('Este serviço tem histórico. Desligue em "Disponível" em vez de excluir.');
     if(!confirm(`Excluir o serviço ${s.name}?`))return;t.services=t.services.filter(x=>x.id!==s.id);saveAccount();toast('Serviço excluído.');draw()})}})};
}
if(typeof renderProfessionals==='function'&&!window._aplProsWrapped){window._aplProsWrapped=true;
 renderProfessionals=function(){
  if(!['owner','manager'].includes(actorRole()))return routeTo('dashboard');
  const t=tenant(),plan=typeof effectivePlanForLimits==='function'?effectivePlanForLimits():'',limit=typeof professionalLimitForPlan==='function'?professionalLimitForPlan(plan):Infinity;
  apListPage({key:'profissionais',title:'Cadastro de Profissionais',tabs:[{key:'ativos',label:'Ativos'},{key:'inativos',label:'Inativos'}],
   addLabel:'Profissional',onAdd:()=>proModal(),
   banner:`<p class="apl-note">Plano atual: <b>${esc(plan||'-')}</b> · limite de profissionais ativos: <b>${limit===Infinity?'ilimitado':limit}</b>. Somente o proprietário cria ou troca e-mail e senha de acesso.</p>`,
   items:tab=>[...t.professionals.filter(p=>tab==='inativos'?p.active===false:p.active!==false)].sort((a,b)=>String(a.name||'').localeCompare(String(b.name||''),'pt-BR',{numeric:true})),
   text:p=>`${p.name||''} ${p.accessEmail||''} ${p.phone||''} ${p.role||''}`,
   cols:[
    {h:'Gestor',v:p=>p.accessEnabled===true&&['manager','owner'].includes(inferAccessRole(p))?'Sim':'Não'},
    {h:'Nome Completo',v:p=>`<b>${esc(p.name||'')}</b>`,csv:p=>p.name},
    {h:'E-mail',v:p=>esc(p.accessEmail||p.email||''),csv:p=>p.accessEmail||p.email||''},
    {h:'Celular',v:p=>esc(p.phone||'-'),csv:p=>p.phone},
    {h:'Função',v:p=>esc(p.role||'Profissional'),csv:p=>p.role||'Profissional'},
    {h:'Comissão',v:p=>`${Number(p.serviceCommission||0)}% serv. · ${Number(p.productCommission||0)}% prod.`},
    {h:'Acesso',v:p=>p.accessEnabled===true?`<span class="cl-tag g">${esc(accessRoleLabel(inferAccessRole(p)))}</span>`:'<span class="apl-muted">Sem login</span>',csv:p=>p.accessEnabled===true?accessRoleLabel(inferAccessRole(p)):'Sem login'},
    {h:'Disp',v:p=>apToggle(p.active!==false,'data-pro-toggle',p.id,'Ativar/desativar profissional'),csv:p=>p.active!==false?'Sim':'Não'}],
   actions:p=>`${isOwner()&&p.accessEnabled===true?`<button class="cl-b info" data-pro-password="${p.id}" title="Trocar senha">${apIcon('lock')}Senha</button>`:''}<button class="cl-b edit" data-pro="${p.id}">Editar ${apIcon('pen')}</button>`,
   empty:tab=>tab==='inativos'?'Nenhum profissional inativo.':'Cadastre os profissionais da sua loja.',
   bind:draw=>{
    $$('[data-pro]').forEach(b=>b.onclick=()=>proModal(b.dataset.pro));
    $$('[data-pro-password]').forEach(b=>b.onclick=()=>changeProfessionalPassword(b.dataset.proPassword));
    $$('[data-pro-toggle]').forEach(b=>b.onclick=()=>{const p=t.professionals.find(x=>x.id===b.dataset.proToggle);if(!p)return;
     if(p.active===false){const act=t.professionals.filter(x=>x.active!==false).length;if(act>=limit)return toast(`Seu plano permite até ${limit} profissional(is) ativo(s).`)}
     else if(!confirm(`Desativar ${p.name}? Ele sai da agenda e não recebe novos agendamentos.`))return;
     p.active=p.active===false;saveAccount();toast(p.active?'Profissional ativado.':'Profissional desativado.');renderProfessionals()})}})};
}
if(typeof renderPackages==='function'&&!window._aplPkgWrapped){window._aplPkgWrapped=true;const origPkg=renderPackages;renderPackages=function(){if(state.route==='servicos')return renderServices();return origPkg.apply(this,arguments)}}

/* ===== Comanda: pagamento e associar cliente no padrão AppBarber ===== */
const CMD_PAY_METHODS=['Dinheiro','Pix','Débito','Crédito','Transferência'];
const CMD_BRANDS=['Visa','Mastercard','Elo','Hipercard','American Express','Outra'];
function cmdMoney(v){return Number(v||0).toFixed(2)}
function cmdClientSearch(t,s){s=String(s||'').trim().toLowerCase();const d=s.replace(/\D/g,'');if(!s)return [];
 const name=s.replace(/[\d()\s.-]/g,'');
 const phs=c=>[c.phone,c.phoneNormalized,c.tel].map(x=>String(x||'').replace(/\D/g,'')).filter(Boolean),ends=c=>d&&phs(c).some(x=>x.endsWith(d));
 return t.clients.filter(c=>{if(d.length>=3&&!name)return phs(c).some(x=>x.includes(d));
  return String(c.name||'').toLowerCase().includes(s)||(d.length>=3&&phs(c).some(x=>x.includes(d)))})
 .sort((a,b)=>(ends(a)?0:1)-(ends(b)?0:1)||String(a.name).localeCompare(String(b.name),'pt-BR')).slice(0,10)}
function cmdAssocDialog(o,onPick){
 const t=tenant();$('#cmdAssocDlg')?.remove();
 const cur=t.clients.find(c=>c.id===o.clientId);
 document.body.insertAdjacentHTML('beforeend',`<div class="cmd-dlg-back" id="cmdAssocDlg"><div class="cmd-dlg"><button type="button" class="cmd-dlg-x" aria-label="Fechar">${apIcon('x')}</button>
  <label class="cmd-dlg-l">Cliente</label>
  <div class="cmd-combo"><input id="cmdAssocQ" autocomplete="off" placeholder="Sem Cadastro — digite os 4 últimos números do celular ou o nome" value="${cur?esc(cur.name+(cur.phone?' · '+cur.phone:'')):''}"><div class="cmd-combo-list" id="cmdAssocList" hidden></div></div>
  <button type="button" class="cmd-dlg-new" id="cmdAssocNew">${apIcon('plus')}Novo cliente</button>
  <div class="cmd-dlg-foot"><button type="button" class="cmd-dlg-close">Fechar</button><button type="button" class="cmd-dlg-save" id="cmdAssocSave">Salvar</button></div></div></div>`);
 const dlg=$('#cmdAssocDlg'),q=$('#cmdAssocQ'),list=$('#cmdAssocList');let chosen=cur||null;
 const close=()=>dlg.remove();
 dlg.querySelector('.cmd-dlg-x').onclick=close;dlg.querySelector('.cmd-dlg-close').onclick=close;
 const draw=()=>{const s=q.value.trim();chosen=null;if(!s){list.hidden=true;return}
  const found=cmdClientSearch(t,s);
  list.innerHTML=found.length?found.map(c=>`<button type="button" data-cid="${c.id}"><b>${esc(c.name)}</b><span>${esc(c.phone||'')}</span></button>`).join(''):`<div class="cmd-combo-empty">Nenhum cliente encontrado. Use <b>+ Novo cliente</b>.</div>`;list.hidden=false;
  list.querySelectorAll('[data-cid]').forEach(b=>b.onmousedown=ev=>{ev.preventDefault();chosen=t.clients.find(c=>c.id===b.dataset.cid);q.value=`${chosen.name}${chosen.phone?' · '+chosen.phone:''}`;list.hidden=true})};
 let tm;q.oninput=()=>{clearTimeout(tm);tm=setTimeout(draw,100)};q.onfocus=()=>{if(!chosen&&q.value)draw()};
 q.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const f=list.querySelector('[data-cid]');if(!list.hidden&&f)f.dispatchEvent(new MouseEvent('mousedown'));else $('#cmdAssocSave').click()}};
 $('#cmdAssocSave').onclick=()=>{if(!chosen&&q.value.trim())return toast('Escolha o cliente na lista.');close();onPick(chosen)};
 $('#cmdAssocNew').onclick=()=>{close();window._cliFlow={onDone:c=>{if(c){o.clientId=c.id;o.clientName='';o.clientPhone='';saveAccount()}closeOrderModal(o.id)},onCancel:()=>closeOrderModal(o.id)};clientModal()};
 setTimeout(()=>{q.focus();q.select()},30);
}
function cmdPayRowHtml(i,r){return `<div class="cmd-prow" data-row="${i}">
 <select class="cmd-pm" aria-label="Tipo de pagamento"><option value="">Pagamento</option>${CMD_PAY_METHODS.map(m=>`<option ${r.method===m?'selected':''}>${m}</option>`).join('')}</select>
 <select class="cmd-pb" aria-label="Bandeira" ${payIsCard(r.method)?'':'disabled'}><option value="">Bandeira</option>${(typeof tpBrandsFor==='function'?tpBrandsFor(r.method):CMD_BRANDS).map(m=>`<option ${r.brand===m?'selected':''}>${m}</option>`).join('')}</select>
 <input class="cmd-pv" type="number" min="0" step="0.01" inputmode="decimal" value="${r.amount===''?'':cmdMoney(r.amount)}" placeholder="0.00" aria-label="Valor pago">
 <button type="button" class="cmd-pfill" title="Preencher com o valor que falta">${apIcon('tag')}</button>
 ${i>0?`<button type="button" class="cmd-pdel" title="Remover forma de pagamento">${apIcon('trash')}</button>`:'<span></span>'}</div>`}
function cmdPayCheckout(id){
 const t=tenant(),o=(t.orders||[]).find(x=>x.id===id),wrap=$('.cmd-co'),form=$('#closeOrderForm');if(!o||!wrap||!form||wrap.dataset.pay)return;wrap.dataset.pay='1';
 const boxes=wrap.querySelectorAll('.cmd-box');if(boxes.length<3)return;
 const payBody=boxes[0].querySelector('.cmd-box-body');
 // guarda os campos originais escondidos (outras rotinas ainda leem #coMethod etc.)
 const stash=document.createElement('div');stash.hidden=true;stash.className='cmd-stash';[...payBody.childNodes].forEach(n=>stash.appendChild(n));
 const cliStash=$('#cmdAssocBox');if(cliStash)cliStash.style.display='none';
 const payable=()=>cmdParseBRL($('#clubAmountDue')?.textContent);
 let rows=[{method:'',brand:'',amount:payable()}];
 payBody.innerHTML=`<div class="cmd-phead"><span>Tipo de Pagamento</span><span>Bandeira</span><span>Valor Pago ${apIcon('help')}</span><span></span><span></span></div><div id="cmdPRows"></div><button type="button" class="cmd-padd" id="cmdPAdd">${apIcon('plus')}Forma de Pagamento</button>`;
 payBody.appendChild(stash);
 const summary=boxes[1].querySelector('.cmd-box-body');
 summary.insertAdjacentHTML('beforeend',`<p class="big"><span>Valor Pagamento:</span><b id="cmdPaidSum">0,00</b></p><p class="cmd-pmiss" id="cmdPMiss"></p>
  <label class="cmd-chkline"><span>Inserir no Caixa? <i title="Desmarque se o valor não deve entrar no caixa de hoje (ex.: recebido em outra data).">${apIcon('help')}</i></span><input type="checkbox" id="cmdInCash" checked></label>
  <label class="cmd-chkline"><span>Parcelado?</span><input type="checkbox" id="cmdParc"></label>
  <label class="cmd-chkline cmd-parc hidden" id="cmdParcBox"><span>Parcelas</span><select id="cmdParcN">${[2,3,4,5,6,7,8,9,10,11,12].map(n=>`<option value="${n}">${n}x</option>`).join('')}</select></label>`);
 const read=()=>{rows=$$('#cmdPRows .cmd-prow').map(el=>({method:el.querySelector('.cmd-pm').value,brand:el.querySelector('.cmd-pb').value,amount:el.querySelector('.cmd-pv').value===''?'':Number(el.querySelector('.cmd-pv').value)}))};
 const sum=()=>rows.reduce((n,r)=>n+(Number(r.amount)||0),0);
 const update=()=>{read();const paid=sum(),due=payable(),miss=cmdRound(due-paid);
  $('#cmdPaidSum').textContent=fmtBRL(paid).replace('R$','').trim();
  const m=$('#cmdPMiss');m.textContent=miss>0.009?`Falta receber ${fmtBRL(miss)}`:miss<-0.009?`Valor pago passa ${fmtBRL(-miss)} do total`:'';m.className='cmd-pmiss'+(miss>0.009?' r':miss<-0.009?' y':'');
  $('#cmdParcBox').classList.toggle('hidden',!$('#cmdParc').checked);
  const rec=Number($('#cmdReceived')?.value||0),cash=rows.filter(r=>payIsCash(r.method)).reduce((n,r)=>n+(Number(r.amount)||0),0),base=cash>0?cash:due;
  if($('#cmdChange')){$('#cmdChange').value=rec>0?fmtBRL(Math.max(0,rec-base)):'';$('#cmdChange').classList.toggle('short',rec>0&&rec<base)}};
 const draw=()=>{$('#cmdPRows').innerHTML=rows.map((r,i)=>cmdPayRowHtml(i,r)).join('');
  $$('#cmdPRows .cmd-prow').forEach((el,i)=>{
   el.querySelector('.cmd-pm').onchange=e=>{const card=payIsCard(e.target.value),b=el.querySelector('.cmd-pb');b.disabled=!card;if(!card)b.value='';update()};
   el.querySelector('.cmd-pb').onchange=update;el.querySelector('.cmd-pv').oninput=update;
   el.querySelector('.cmd-pv').onfocus=e=>e.target.select();
   el.querySelector('.cmd-pfill').onclick=()=>{read();const others=rows.reduce((n,r,j)=>j===i?n:n+(Number(r.amount)||0),0);el.querySelector('.cmd-pv').value=cmdMoney(Math.max(0,payable()-others));update()};
   el.querySelector('.cmd-pdel')?.addEventListener('click',()=>{read();rows.splice(i,1);draw()})});update()};
 $('#cmdPAdd').onclick=()=>{read();const rest=Math.max(0,cmdRound(payable()-sum()));rows.push({method:'',brand:'',amount:rest>0?rest:''});draw();$$('#cmdPRows .cmd-pm').pop()?.focus()};
 $('#cmdParc').onchange=update;
 ['input','change'].forEach(ev=>$('#cmdReceived')?.addEventListener(ev,()=>setTimeout(update,0)));
 // total muda (desconto, gorjeta, clube) → atualiza a 1ª linha se ainda for a única
 const due=$('#clubAmountDue');if(due)new MutationObserver(()=>{read();if(rows.length===1){rows[0].amount=payable();draw()}else update()}).observe(due,{childList:true,characterData:true,subtree:true});
 draw();
 // Associar
 const setClient=c=>{o.clientId=c?c.id:'';if(c){o.clientName='';o.clientPhone=''}o.updatedAt=new Date().toISOString();saveAccount();
  const sel=$('#coClient');if(sel){sel.value=o.clientId;sel.dispatchEvent(new Event('change'))}
  const lbl=wrap.querySelector('.cmd-client>b');if(lbl)lbl.textContent=`Cliente: ${c?c.name:'Sem Cadastro'}`;
  toast(c?`Cliente ${c.name} associado à comanda.`:'Comanda sem cadastro de cliente.')};
 const btn=$('#cmdAssoc');if(btn){const nb=btn.cloneNode(true);btn.replaceWith(nb);nb.onclick=()=>cmdAssocDialog(o,setClient)}
 const lbl=wrap.querySelector('.cmd-client>b');if(lbl&&!o.clientId&&!o.clientName)lbl.textContent='Cliente: Sem Cadastro';
 form.dataset.apPay='1';
}
async function cmdPaySubmit(form){
 const t=tenant(),oid=$('#modalContent')?.dataset.orderId,o=oid&&(t.orders||[]).find(x=>x.id===oid);if(!o)return;
 if(!requireOpenCash()){closeModal();return}
 const p=t.professionals.find(x=>x.id===o.professionalId),serviceRate=Number(p?.serviceCommission||0),productRate=Number(p?.productCommission||0),estimatedCommission=Math.max(0,orderCommissionData(o,p).totalCommission-Math.max(0,Number(o.tip||0)));
 const clientId=o.clientId||'';
 const coverage=clubOrderCoverage(o,clientId),payable=cmdRound(coverage.payable||0);
 let parts=$$('#cmdPRows .cmd-prow').map(el=>({method:el.querySelector('.cmd-pm').value,brand:el.querySelector('.cmd-pb').value,amount:cmdRound(el.querySelector('.cmd-pv').value)})).filter(r=>r.amount>0||r.method);
 const inCash=$('#cmdInCash')?.checked!==false,parc=$('#cmdParc')?.checked?Number($('#cmdParcN')?.value||1):1;
 let changeGiven=0;
 if(payable>0){
  if(!parts.length)return toast('Escolha a forma de pagamento e o valor pago.');
  if(parts.some(r=>!r.method))return toast('Escolha o tipo de pagamento em todas as linhas.');
  if(parts.some(r=>!(r.amount>0)))return toast('Informe o valor pago em todas as formas de pagamento.');
  const paid=cmdRound(parts.reduce((n,r)=>n+r.amount,0));
  if(paid<payable-0.009)return toast(`Faltam ${fmtBRL(payable-paid)} para fechar a comanda. Adicione outra forma de pagamento.`);
  if(paid>payable+0.009){const extra=cmdRound(paid-payable),cash=parts.filter(r=>payIsCash(r.method)).reduce((n,r)=>n+r.amount,0);
   if(cash<extra)return toast(`O valor pago passa ${fmtBRL(extra)} do total. Só pagamento em dinheiro pode ter troco.`);
   let left=extra;parts.filter(r=>payIsCash(r.method)).reverse().forEach(r=>{const cut=Math.min(r.amount,left);r.amount=cmdRound(r.amount-cut);left=cmdRound(left-cut)});changeGiven=extra;parts=parts.filter(r=>r.amount>0)}
  if(parc>1&&!parts.some(r=>payIsCredit(r.method)))return toast('Parcelamento só vale para pagamento no Crédito.');
 }else parts=[];
 const stockCheck=applyOrderProductStock(o);if(stockCheck!==true)return toast(stockCheck);
 clubApplyOrderUsage(coverage,o);
 const label=r=>`${r.method}${r.brand?' '+r.brand:''}${payIsCredit(r.method)&&parc>1?` ${parc}x`:''}`;
 let method=payable<=0?'Clube de Assinatura':[...new Set(parts.map(r=>r.method))].join(' + ');
 const now=new Date().toISOString();
 Object.assign(o,{clientId,paymentMethod:method,paymentParts:parts.map(r=>({method:r.method,amount:r.amount,brand:r.brand||'',installments:payIsCredit(r.method)?parc:1})),paymentInCash:inCash,changeGiven,cashierNotes:$('#coNotes')?.value.trim()||'',status:'closed',closedAt:now,closedDate:todayISO(),closedBy:actor().name,closedByRole:actorRole(),closedByProfessionalId:actor().professionalId||'',serviceCommissionRate:serviceRate,productCommissionRate:productRate,commissionAmount:estimatedCommission,clubSubscriptionId:coverage.sub?.id||'',clubCoveredAmount:coverage.coveredAmount,chargedAmount:coverage.payable});
 t.cash=t.cash.filter(c=>c.orderId!==o.id);
 const desc=`Comanda #${String(o.number).padStart(4,'0')} · ${clientNameFor(o)}`;
 if(inCash){
  if(parts.length)parts.forEach((r,idx)=>t.cash.push({id:uid(),orderId:o.id,type:'entry',description:`${desc}${parts.length>1?` · Parte ${idx+1}/${parts.length}`:''}${coverage.coveredAmount>0?' · Clube de Assinatura':''}`,amount:r.amount,date:o.closedDate,category:'Comanda',method:label(r),createdBy:actor().name,createdByRole:actorRole(),createdAt:now}));
  else t.cash.push({id:uid(),orderId:o.id,type:'entry',description:`${desc} · Clube de Assinatura`,amount:0,date:o.closedDate,category:'Comanda',method:'Clube de Assinatura',createdBy:actor().name,createdByRole:actorRole(),createdAt:now});
 }
 if(o.appointmentId){const a=t.appointments.find(x=>x.id===o.appointmentId);if(a)a.status='done'}
 const c=t.clients.find(x=>x.id===clientId);if(c)c.lastVisit=o.closedDate;
 const submit=form.querySelector('button[type="submit"]');if(submit){submit.disabled=true;submit.textContent='Finalizando...'}
 try{if(CLOUD_MODE)await syncAccountNow();else saveAccount();closeModal();
  toast(`Comanda #${String(o.number).padStart(4,'0')} finalizada${method?' em '+method:''}.${changeGiven>0?` Troco: ${fmtBRL(changeGiven)}.`:''}${inCash?'':' (fora do caixa)'}`);
  routeTo(state.route==='caixa'?'caixa':state.route==='agenda'?'agenda':'comandas')}
 catch(err){console.error('BarbeOne fechar comanda:',err);toast(err?.message||'Não foi possível fechar a comanda.');if(submit){submit.disabled=false;submit.innerHTML=`${apIcon('checkMark')}Finalizar Comanda`}}
}
Object.assign(AP_ICONS,{tag:'<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.5"/>'});
if(!window._cmdPayWrapped){window._cmdPayWrapped=true;
 const oClose=closeOrderModal;closeOrderModal=function(id){const r=oClose.apply(this,arguments);try{cmdPayCheckout(id)}catch(err){console.error('Comanda pagamento:',err)}return r};
 document.addEventListener('submit',e=>{const f=e.target;if(!f||f.id!=='closeOrderForm'||f.dataset.apPay!=='1')return;e.preventDefault();e.stopImmediatePropagation();cmdPaySubmit(f)},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#cmdAssocDlg')){e.stopPropagation();$('#cmdAssocDlg').remove()}},true);
}

/* ===== Agenda: "Agendar novo horário" no padrão AppBarber ===== */
function agdTimes(){const out=[];for(let m=0;m<24*60;m+=5)out.push(minToTime(m));return out}
function agdDurOpts(sel){return [10,15,20,30,40,45,50,60,75,90,105,120,150,180,240].map(m=>`<option value="${m}" ${Number(sel)===m?'selected':''}>${m<60?m+' min':Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'')}</option>`).join('')}
function agdSvcRow(i,svc,dur){const t=tenant(),pro=t.professionals.find(x=>x.id===$('#agdPro')?.value),list=t.services.filter(s=>s.active!==false&&(typeof proDoesService!=='function'||!pro||proDoesService(pro,s.id)));
 return `<div class="agd-svc" data-svc-row="${i}"><select class="agd-s"><option value="">Selecione um Serviço</option>${list.map(s=>`<option value="${s.id}" ${svc===s.id?'selected':''}>${esc(s.name)} · ${fmtBRL(s.price)}</option>`).join('')}</select><select class="agd-d"><option value=""></option>${agdDurOpts(dur)}</select>${i>0?`<button type="button" class="agd-del" title="Remover serviço">${apIcon('trash')}</button>`:'<span></span>'}</div>`}
function agdNewModal(preset={},tab='agendar'){
 if(!canCreateAppointment())return toast('Seu perfil não tem permissão para agendar.');
 const t=tenant();if(!t.professionals.length||!t.services.length)return toast('Cadastre pelo menos um profissional e um serviço.');
 const pros=t.professionals.filter(p=>p.active!==false),st={date:preset.date||state.agendaDate||todayISO(),time:preset.time||'09:00',pro:preset.professionalId||pros[0]?.id||'',clientId:preset.clientId||'',notes:preset.notes||'',rows:preset.rows||[{s:preset.serviceId||'',d:preset.serviceId?serviceDuration(preset.serviceId):''}],waitingId:preset.waitingId||''};
 const canBlock=typeof canManageAgendaBlocks==='function'&&canManageAgendaBlocks();
 const cli=t.clients.find(c=>c.id===st.clientId);
 const timeOpts=agdTimes().map(x=>`<option ${x===st.time?'selected':''}>${x}</option>`).join('');
 openModal(`<div class="agd"><div class="agd-head">${apIcon('plus')}<b>Agendar novo horário</b><button type="button" class="cmd-x" aria-label="Fechar">${apIcon('x')}</button></div>
 <div class="agd-tabs"><button type="button" data-agd-tab="agendar">Agendar Horário</button>${canBlock?`<button type="button" data-agd-tab="bloquear">Bloquear Horário <i title="Impede novos agendamentos no intervalo (almoço, folga, compromisso).">${apIcon('help')}</i></button><button type="button" data-agd-tab="desbloquear">Desbloquear Horário</button>`:''}<button type="button" data-agd-tab="recorrente">Agenda Recorrente</button></div>
 <form id="agdForm" class="agd-body" autocomplete="off">
  <div class="agd-g3"><label><b>Dia:</b><span class="agd-ig">${apIcon('calendar')}<input type="date" id="agdDate" value="${st.date}" required></span></label>
   <label><b>Hora Início:</b><span class="agd-ig">${apIcon('clock')}<select id="agdTime">${timeOpts}</select></span></label>
   <label><b>Profissional:</b><select id="agdPro">${pros.map(p=>`<option value="${p.id}" ${st.pro===p.id?'selected':''}>${esc(p.name).toUpperCase()}</option>`).join('')}</select></label></div>
  <div data-pane="agendar recorrente">
   <div class="agd-svc-h"><b>Serviço:</b><b>Duração: <i title="Tempo reservado na agenda. Vem do cadastro do serviço.">${apIcon('help')}</i></b><span></span></div>
   <div id="agdSvcs"></div>
   <button type="button" class="agd-addsvc" id="agdAddSvc">${apIcon('plus')}Adicionar serviço</button>
   <label class="agd-l"><b>Cliente:</b></label>
   <div class="agd-cli"><div class="cmd-combo"><input id="agdClientQ" placeholder="Sem Cadastro — digite o nome ou os 4 últimos números do celular" value="${cli?esc(cli.name+(cli.phone?' · '+cli.phone:'')):''}"><input type="hidden" id="agdClientId" value="${esc(st.clientId)}"><div class="cmd-combo-list" id="agdClientList" hidden></div></div><button type="button" class="agd-plus" id="agdNewCli" title="Cadastrar novo cliente">${apIcon('plus')}</button></div>
   <div data-pane="recorrente" class="agd-g3 agd-rec"><label><b>Repetir:</b><select id="agdEvery"><option value="7">Toda semana</option><option value="14">A cada 15 dias</option><option value="21">A cada 3 semanas</option><option value="28">A cada 4 semanas</option></select></label><label><b>Quantidade de vezes:</b><select id="agdTimes">${[2,3,4,5,6,8,10,12,16,20,24,52].map(n=>`<option ${n===4?'selected':''}>${n}</option>`).join('')}</select></label><label><b>Até:</b><input id="agdUntil" readonly tabindex="-1"></label></div>
   <label class="agd-l"><b>Observações</b></label><textarea id="agdNotes" rows="3" maxlength="500">${esc(st.notes)}</textarea>
  </div>
  <div data-pane="bloquear"><div class="agd-g3"><label><b>Até:</b><select id="agdEnd"></select></label><label class="agd-span2"><b>Motivo:</b><input id="agdReason" placeholder="Almoço, folga, compromisso"></label></div><label class="agd-chk"><input type="checkbox" id="agdAllPros"> Bloquear para todos os profissionais</label></div>
  <div data-pane="desbloquear"><div id="agdBlocks"></div></div>
  <button class="agd-go" id="agdGo">AGENDAR</button>
 </form></div>`);
 $('#modal .modal-card')?.classList.add('agd-card');
 $('.agd-head .cmd-x').onclick=closeModal;
 // serviços
 const readRows=()=>{st.rows=$$('#agdSvcs .agd-svc').map(r=>({s:r.querySelector('.agd-s').value,d:r.querySelector('.agd-d').value}))};
 const drawRows=()=>{$('#agdSvcs').innerHTML=st.rows.map((r,i)=>agdSvcRow(i,r.s,r.d)).join('');
  $$('#agdSvcs .agd-svc').forEach((el,i)=>{el.querySelector('.agd-s').onchange=e=>{el.querySelector('.agd-d').value=e.target.value?String(typeof svcDurFor==='function'?svcDurFor(e.target.value,$('#agdPro')?.value):serviceDuration(e.target.value)):''};el.querySelector('.agd-del')?.addEventListener('click',()=>{readRows();st.rows.splice(i,1);drawRows()})})};
 drawRows();
 $('#agdPro').addEventListener('change',()=>{readRows();drawRows()});
 $('#agdAddSvc').onclick=()=>{readRows();st.rows.push({s:'',d:''});drawRows();$$('#agdSvcs .agd-s').pop()?.focus()};
 // cliente (nome ou 4 últimos dígitos)
 const q=$('#agdClientQ'),list=$('#agdClientList'),hid=$('#agdClientId');
 const pick=c=>{hid.value=c?c.id:'';q.value=c?`${c.name}${c.phone?' · '+c.phone:''}`:'';list.hidden=true};
 const search=()=>{hid.value='';const found=cmdClientSearch(t,q.value);if(!q.value.trim()){list.hidden=true;return}
  list.innerHTML=found.length?found.map(c=>`<button type="button" data-cid="${c.id}"><b>${esc(c.name)}</b><span>${esc(c.phone||'')}</span></button>`).join(''):`<div class="cmd-combo-empty">Nenhum cliente encontrado. Use o <b>+</b> para cadastrar.</div>`;list.hidden=false;
  list.querySelectorAll('[data-cid]').forEach(b=>b.onmousedown=ev=>{ev.preventDefault();pick(t.clients.find(c=>c.id===b.dataset.cid))})};
 let tm;q.oninput=()=>{clearTimeout(tm);tm=setTimeout(search,100)};q.onblur=()=>setTimeout(()=>{list.hidden=true},150);
 q.onkeydown=e=>{if(e.key==='Enter'&&!list.hidden){e.preventDefault();list.querySelector('[data-cid]')?.dispatchEvent(new MouseEvent('mousedown'))}};
 const keep=()=>{readRows();return {date:$('#agdDate').value,time:$('#agdTime').value,professionalId:$('#agdPro').value,notes:$('#agdNotes').value,rows:st.rows,waitingId:st.waitingId}};
 $('#agdNewCli').onclick=()=>{const k=keep(),cur=tab;window._cliFlow={onDone:c=>agdNewModal({...k,clientId:c?.id||''},cur),onCancel:()=>agdNewModal({...k,clientId:hid.value},cur)};clientModal()};
 // bloquear / desbloquear
 const endOpts=()=>{const s=timeToMin($('#agdTime').value),cur=$('#agdEnd').value;$('#agdEnd').innerHTML=agdTimes().filter(x=>timeToMin(x)>s).map(x=>`<option ${x===(cur&&timeToMin(cur)>s?cur:minToTime(Math.min(1435,s+60)))?'selected':''}>${x}</option>`).join('')};
 const drawBlocks=()=>{const d=$('#agdDate').value,pro=$('#agdPro').value,bl=(t.blockedSlots||[]).filter(b=>b.date===d&&b.professionalId===pro).sort((a,b)=>a.start.localeCompare(b.start));
  $('#agdBlocks').innerHTML=bl.length?`<div class="agd-blist">${bl.map(b=>`<div><span><b>${b.start} – ${b.end}</b> ${esc(b.reason||'Bloqueio')}</span><button type="button" data-unblock="${b.id}">Desbloquear</button></div>`).join('')}</div>`:`<p class="agd-empty">Nenhum horário bloqueado para este profissional em ${fmtDate(d)}.</p>`;
  $$('[data-unblock]').forEach(b=>b.onclick=()=>{t.blockedSlots=t.blockedSlots.filter(x=>x.id!==b.dataset.unblock);saveAccount();toast('Horário desbloqueado.');drawBlocks();if(state.route==='agenda')renderAgenda()})};
 const until=()=>{const n=Number($('#agdTimes').value),e=Number($('#agdEvery').value);$('#agdUntil').value=fmtDate(addDaysISO($('#agdDate').value,e*(n-1)))};
 ['#agdEvery','#agdTimes','#agdDate'].forEach(s=>$(s).addEventListener('change',until));
 $('#agdTime').addEventListener('change',endOpts);['#agdDate','#agdPro'].forEach(s=>$(s).addEventListener('change',()=>{if(tab==='desbloquear')drawBlocks()}));
 const setTab=k=>{tab=k;$$('[data-agd-tab]').forEach(b=>b.classList.toggle('on',b.dataset.agdTab===k));
  $$('#agdForm [data-pane]').forEach(p=>p.hidden=!p.dataset.pane.split(' ').includes(k));
  if(k==='agendar')$$('#agdForm [data-pane="recorrente"]').forEach(p=>p.hidden=true);
  const go=$('#agdGo');go.hidden=k==='desbloquear';go.textContent=k==='bloquear'?'BLOQUEAR':k==='recorrente'?'AGENDAR RECORRENTE':'AGENDAR';
  if(k==='bloquear')endOpts();if(k==='desbloquear')drawBlocks();if(k==='recorrente')until()};
 $$('[data-agd-tab]').forEach(b=>b.onclick=()=>setTab(b.dataset.agdTab));setTab(canBlock||!['bloquear','desbloquear'].includes(tab)?tab:'agendar');
 $('#agdForm').onsubmit=async e=>{e.preventDefault();const go=$('#agdGo'),date=$('#agdDate').value,time=$('#agdTime').value,pro=$('#agdPro').value;
  if(tab==='bloquear'){const end=$('#agdEnd').value;if(!end||timeToMin(end)<=timeToMin(time))return toast('O horário final precisa ser maior que o inicial.');
   const ids=$('#agdAllPros').checked?pros.map(p=>p.id):[pro];ids.forEach(id=>t.blockedSlots.push({id:uid(),professionalId:id,date,start:time,end,reason:$('#agdReason').value.trim(),createdBy:actor().name}));
   saveAccount();closeModal();toast(ids.length>1?`Horário bloqueado para ${ids.length} profissionais.`:'Horário bloqueado.');state.agendaDate=date;routeTo('agenda');return}
  readRows();const rows=st.rows.filter(r=>r.s);if(!rows.length)return toast('Selecione um serviço.');
  const clientId=hid.value;if(!clientId)return toast(q.value.trim()?'Escolha o cliente na lista ou cadastre com o botão +.':'Informe o cliente. Use o botão + para cadastrar um novo.');
  const reps=tab==='recorrente'?Number($('#agdTimes').value):1,every=Number($('#agdEvery').value||7),notes=$('#agdNotes').value.trim(),groupId=reps>1||rows.length>1?uid():'';
  const make=[],skipped=[];
  for(let k=0;k<reps;k++){const d=addDaysISO(date,every*k);let m=timeToMin(time),batch=[],bad='';
   for(const r of rows){const data={id:uid(),clientId,clientName:'',clientPhone:'',professionalId:pro,serviceId:r.s,date:d,time:minToTime(m),notes,status:'scheduled',type:'scheduled',confirmationStatus:'pending',reminderSentAt:'',reminderSentBy:'',confirmationUpdatedAt:'',confirmationUpdatedBy:'',createdBy:actor().name,createdAt:new Date().toISOString()};
    if(groupId)data.groupId=groupId;if(reps>1)data.recurring={every,times:reps,index:k+1};
    const dur=Number(r.d||0);if(dur&&dur!==serviceDuration(r.s))data.duration=dur;
    const c=scheduleConflict(data,'')||[...make,...batch].some(x=>x.date===d&&x.time===data.time)&&'Horário repetido.';if(c){bad=c;break}batch.push(data);m+=dur||serviceDuration(r.s)}
   if(bad){if(reps===1)return toast(bad);skipped.push(fmtDate(d))}else make.push(...batch)}
  if(!make.length)return toast('Nenhum horário livre nas datas escolhidas.');
  t.appointments.push(...make);
  if(st.waitingId){const w=(t.waitingList||[]).find(x=>x.id===st.waitingId);if(w)w.status='scheduled'}
  go.disabled=true;go.textContent='Salvando...';
  try{if(CLOUD_MODE){await syncAccountNow();await refreshAppointmentsFromCloud(false)}else saveAccount();
   state.agendaDate=date;state.agendaView='day';state.agendaCategoryFilter='';if(!isBarber()&&state.agendaProfessionalFilter&&state.agendaProfessionalFilter!==pro)state.agendaProfessionalFilter=pro;
   closeModal();toast(reps>1?`${make.length/rows.length} agendamentos recorrentes criados.${skipped.length?` Pulados (ocupado): ${skipped.join(', ')}.`:''}`:'Agendamento salvo e exibido na agenda.');routeTo('agenda')}
  catch(err){console.error('BarbeOne agendar:',err);toast(err?.message||'Não foi possível salvar o agendamento.');go.disabled=false;go.textContent='AGENDAR'}};
}
Object.assign(AP_ICONS,{minus:'<path d="M5 12h14"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'});
if(typeof appointmentModal==='function'&&!window._agdWrapped){window._agdWrapped=true;
 const orig=appointmentModal;
 appointmentModal=function(id,preset={}){if(id||isBarber()||preset?.type==='walkin')return orig.apply(this,arguments);return agdNewModal(preset||{})};
 if(typeof blockScheduleModal==='function'){blockScheduleModal=function(){return agdNewModal({date:state.agendaDate},'bloquear')}}
}

/* ===== Produtos no padrão AppBarber ===== */
function prdCatLabel(k){const c=(typeof INVENTORY_CATEGORIES!=='undefined'?INVENTORY_CATEGORIES:[]).find(x=>x[0]===k);return c?c[2]:'Outros'}
function prdMin(p){return typeof stockMin==='function'?stockMin(p):Number(p.minStock||0)}
function prdModal(id){
 const t=tenant(),p=id?t.products.find(x=>x.id===id):null,cats=typeof INVENTORY_CATEGORIES!=='undefined'?INVENTORY_CATEGORIES:[['other','','Outros']];
 openModal(`<div class="prd"><div class="cmd-head">${apIcon('barcode')}<b>${p?'Editar Produto':'Novo Produto'}</b><button type="button" class="cmd-x" aria-label="Fechar">${apIcon('x')}</button></div>
 <form id="prdForm" class="prd-body" autocomplete="off">
  <div class="prd-g"><label class="prd-span2"><b>Descrição: *</b><input id="prdName" required maxlength="80" value="${esc(p?.name||'')}" placeholder="Ex.: Pomada modeladora"></label>
   <label><b>Código de barras / SKU:</b><input id="prdSku" maxlength="40" value="${esc(p?.sku||'')}"></label></div>
  <div class="prd-g"><label><b>Categoria:</b><select id="prdCat">${cats.map(c=>`<option value="${c[0]}" ${(p?.inventoryCategory||'resale')===c[0]?'selected':''}>${esc(c[2])}</option>`).join('')}</select></label>
   <label><b>Valor de Venda: *</b><input id="prdPrice" type="number" step="0.01" min="0" required value="${p?Number(p.price||0).toFixed(2):''}" placeholder="0.00"></label>
   <label><b>Valor de Custo:</b><input id="prdCost" type="number" step="0.01" min="0" value="${p?Number(p.cost||0).toFixed(2):''}" placeholder="0.00"></label></div>
  <div class="prd-g"><label><b>Margem:</b><input id="prdMargin" readonly tabindex="-1"></label>
   <label><b>${p?'Estoque atual:':'Estoque inicial:'}</b><input id="prdStock" type="number" min="0" step="1" value="${Number(p?.stock||0)}" ${p?'readonly tabindex="-1" title="Use Entrada de Estoque na lista para mudar a quantidade"':''}></label>
   <label><b>Estoque mínimo:</b><input id="prdMin" type="number" min="0" step="1" value="${Number(p?.minStock||0)}"></label></div>
  <div class="prd-checks"><label><input type="checkbox" id="prdActive" ${p?.active===false?'':'checked'}> Disponível para venda</label></div>
  <div class="prd-foot"><button type="button" class="cmd-dlg-close" id="prdCancel">Fechar</button><button class="cmd-dlg-save">Salvar</button></div>
 </form></div>`);
 $('#modal .modal-card')?.classList.add('cmd-card','prd-card');
 const close=()=>{closeModal()};$('.prd .cmd-x').onclick=close;$('#prdCancel').onclick=close;
 const margin=()=>{const v=Number($('#prdPrice').value||0),c=Number($('#prdCost').value||0);$('#prdMargin').value=v>0?`${fmtBRL(v-c)} (${Math.round((v-c)/v*100)}%)`:''};
 ['#prdPrice','#prdCost'].forEach(s=>$(s).oninput=margin);margin();
 setTimeout(()=>$('#prdName').focus(),40);
 $('#prdForm').onsubmit=e=>{e.preventDefault();const name=$('#prdName').value.trim();if(!name)return toast('Informe a descrição do produto.');
  const sku=$('#prdSku').value.trim();if(sku&&t.products.some(x=>x.id!==p?.id&&String(x.sku||'').toLowerCase()===sku.toLowerCase()))return toast('Já existe produto com esse código.');
  const d={name,sku,inventoryCategory:$('#prdCat').value,price:cmdRound($('#prdPrice').value),cost:cmdRound($('#prdCost').value),minStock:Math.max(0,Number($('#prdMin').value||0)),active:$('#prdActive').checked,updatedAt:new Date().toISOString()};
  if(p)Object.assign(p,d);else{const np={id:uid(),...d,stock:Math.max(0,Math.floor(Number($('#prdStock').value||0))),createdAt:d.updatedAt};t.products.push(np);if(np.stock>0&&typeof recordInventoryMovement==='function')recordInventoryMovement({product:np,type:'in',qty:np.stock,notes:'Estoque inicial',source:'manual'})}
  saveAccount();closeModal();toast(p?'Produto atualizado.':'Produto cadastrado.');if(state.route==='produtos')renderProducts()};
}
function prdStockModal(id){
 const t=tenant(),p=t.products.find(x=>x.id===id);if(!p)return;
 openModal(`<div class="prd"><div class="cmd-head">${apIcon('plus')}<b>Entrada de Estoque · ${esc(p.name)}</b><button type="button" class="cmd-x" aria-label="Fechar">${apIcon('x')}</button></div>
 <form id="prdInForm" class="prd-body"><p class="prd-now">Estoque atual: <b>${Number(p.stock||0)}</b> · mínimo ${prdMin(p)}</p>
  <div class="prd-g"><label><b>Quantidade: *</b><input id="prdInQty" type="number" min="1" step="1" required value="1"></label>
   <label><b>Custo unitário:</b><input id="prdInCost" type="number" min="0" step="0.01" value="${Number(p.cost||0).toFixed(2)}"></label>
   <label><b>Data:</b><input id="prdInDate" type="date" value="${todayISO()}"></label></div>
  <label class="prd-l"><b>Observação:</b><input id="prdInNotes" maxlength="120" placeholder="Fornecedor, nota fiscal..."></label>
  <div class="prd-foot"><button type="button" class="cmd-dlg-close" id="prdInCancel">Fechar</button><button class="cmd-dlg-save">Lançar Entrada</button></div></form></div>`);
 $('#modal .modal-card')?.classList.add('cmd-card','prd-card');
 $('.prd .cmd-x').onclick=closeModal;$('#prdInCancel').onclick=closeModal;setTimeout(()=>$('#prdInQty').select(),40);
 $('#prdInForm').onsubmit=e=>{e.preventDefault();const q=Math.floor(Number($('#prdInQty').value||0));if(!(q>0))return toast('Informe a quantidade.');
  const cost=cmdRound($('#prdInCost').value);p.stock=Number(p.stock||0)+q;if(cost>0)p.cost=cost;
  if(typeof recordInventoryMovement==='function')recordInventoryMovement({product:p,type:'in',qty:q,date:$('#prdInDate').value||todayISO(),unitCost:cost,notes:$('#prdInNotes').value.trim()||'Compra / Reposição',source:'manual'});
  saveAccount();closeModal();toast(`Entrada de ${q} un. lançada. Estoque: ${p.stock}.`);if(state.route==='produtos')renderProducts()};
}
if(typeof renderProducts==='function'&&!window._aplProductsWrapped){window._aplProductsWrapped=true;
 productModal=prdModal;
 renderProducts=function(){
  if(state.route!=='produtos')return;
  if(!['owner','manager'].includes(actorRole()))return routeTo('dashboard');
  const t=tenant(),low=p=>Number(p.stock||0)<=prdMin(p);
  apListPage({key:'produtos',title:'Cadastro de Produtos',tabs:[{key:'todos',label:'Produtos'},{key:'baixo',label:`Estoque baixo (${t.products.filter(p=>p.active!==false&&low(p)).length})`},{key:'inativos',label:'Indisponíveis'}],
   addLabel:'Produto',onAdd:()=>prdModal(),
   extraButtons:`<button class="cl-btn blue" id="prdSell">${apIcon('receipt')}Vender produto</button><button class="cl-btn teal" id="prdGoStock">${apIcon('chart')}Estoque</button>`,
   extraBind:()=>{$('#prdSell').onclick=()=>typeof productSaleModal==='function'?productSaleModal():orderModal();$('#prdGoStock').onclick=()=>routeTo('estoque')},
   items:tab=>t.products.filter(p=>tab==='inativos'?p.active===false:tab==='baixo'?p.active!==false&&low(p):p.active!==false).sort((a,b)=>String(a.name||'').localeCompare(String(b.name||''),'pt-BR',{numeric:true})),
   text:p=>`${p.name||''} ${p.sku||''} ${prdCatLabel(p.inventoryCategory)}`,
   cols:[
    {h:'Descrição',v:p=>`<b>${esc(p.name||'')}</b>${p.sku?`<br><small class="muted">${esc(p.sku)}</small>`:''}`,csv:p=>p.name},
    {h:'Valor',v:p=>fmtBRL(p.price),csv:p=>Number(p.price||0).toFixed(2).replace('.',',')},
    {h:'Custo',v:p=>fmtBRL(p.cost),csv:p=>Number(p.cost||0).toFixed(2).replace('.',',')},
    {h:'Estoque',v:p=>`<b class="${low(p)?'prd-low':''}">${Number(p.stock||0)}</b>${low(p)?` <small class="prd-low">mín. ${prdMin(p)}</small>`:''}`,csv:p=>p.stock||0},
    {h:'Categoria',v:p=>esc(prdCatLabel(p.inventoryCategory)).toUpperCase(),csv:p=>prdCatLabel(p.inventoryCategory)},
    {h:'Disponível',v:p=>apToggle(p.active!==false,'data-prd-toggle',p.id,'Ativar/desativar produto'),csv:p=>p.active!==false?'Sim':'Não'}],
   actions:p=>`<button class="cl-b info" data-prd-in="${p.id}">Entrada ${apIcon('plus')}</button><button class="cl-b edit" data-prd-edit="${p.id}">Editar ${apIcon('pen')}</button><button class="cl-b del" data-prd-del="${p.id}">Excluir ${apIcon('trash')}</button>`,
   empty:tab=>tab==='baixo'?'Nenhum produto abaixo do estoque mínimo.':tab==='inativos'?'Nenhum produto indisponível.':'Cadastre pomadas, bebidas e o que mais você vende ou usa.',
   bind:draw=>{
    $$('[data-prd-edit]').forEach(b=>b.onclick=()=>prdModal(b.dataset.prdEdit));
    $$('[data-prd-in]').forEach(b=>b.onclick=()=>prdStockModal(b.dataset.prdIn));
    $$('[data-prd-toggle]').forEach(b=>b.onclick=()=>{const p=t.products.find(x=>x.id===b.dataset.prdToggle);if(!p)return;p.active=p.active===false;saveAccount();toast(p.active?'Produto disponível.':'Produto indisponível.');draw()});
    $$('[data-prd-del]').forEach(b=>b.onclick=()=>{const p=t.products.find(x=>x.id===b.dataset.prdDel);if(!p)return;
     const used=(t.orders||[]).some(o=>(o.items||[]).some(i=>i.productId===p.id))||(t.inventoryMovements||[]).some(m=>m.productId===p.id&&m.notes!=='Estoque inicial');
     if(used)return toast('Este produto tem histórico de vendas ou estoque. Desligue em "Disponível" em vez de excluir.');
     if(!confirm(`Excluir o produto ${p.name}?`))return;t.products=t.products.filter(x=>x.id!==p.id);saveAccount();toast('Produto excluído.');draw()})}})};
}

/* ===== Cadastro de Profissional no padrão AppBarber (abas) ===== */
const PRO_DAYS=['Domingo','Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'];
function proHoursOf(p){return Array.isArray(p?.workHours)?p.workHours:[]}
function proIsWorking(p,date,startMin,endMin){const wh=proHoursOf(p);if(!wh.length)return true;
 const d=new Date(date+'T12:00:00').getDay(),row=wh.find(x=>Number(x.d)===d);if(!row)return false;
 const per=[[row.a1,row.b1],[row.a2,row.b2]].filter(x=>x[0]&&x[1]).map(x=>[timeToMin(x[0]),timeToMin(x[1])]);
 return per.some(([a,b])=>startMin>=a&&endMin<=b)}
function proDoesService(p,serviceId){const ids=Array.isArray(p?.serviceIds)?p.serviceIds:[];return !ids.length||ids.includes(serviceId)}
function proResizePhoto(file){return new Promise((res,rej)=>{if(!file)return res('');if(file.size>1024*1024)return rej(new Error('A imagem precisa ter no máximo 1 MB.'));
 const r=new FileReader();r.onerror=()=>rej(new Error('Não foi possível ler a imagem.'));r.onload=()=>{const img=new Image();img.onerror=()=>rej(new Error('Arquivo de imagem inválido.'));img.onload=()=>{const s=Math.min(1,240/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.82))};img.src=r.result};r.readAsDataURL(file)})}
function proTimeOpts(sel,ph){let o=`<option value="">${ph}</option>`;for(let m=5*60;m<=23*60+45;m+=15){const x=minToTime(m);o+=`<option ${x===sel?'selected':''}>${x}</option>`}return o}
function proModalAB(id,startTab){
 const t=tenant();if(!['owner','manager'].includes(actorRole()))return toast('Sem permissão para gerenciar profissionais.');
 const p=id?t.professionals.find(x=>x.id===id):null,owner=isOwner(),limit=professionalLimitForPlan(effectivePlanForLimits());
 if(!p&&activeProfessionalCount(t)>=limit)return toast(`Seu plano ${effectivePlanForLimits()} permite até ${limit} profissionais ativos. Faça upgrade em Planos.`);
 const role=p?inferAccessRole(p):'barber',hours=JSON.parse(JSON.stringify(proHoursOf(p))),svcIds=new Set(Array.isArray(p?.serviceIds)?p.serviceIds:[]);let photo=p?.photo||'';
 const tabs=[['dados','Dados Pessoais'],['servicos','Serviços'],['horario','Horário de Trabalho'],['usuario','Dados Usuário'],['remun','Remunerações']];
 const services=t.services.filter(s=>s.active!==false),cats=t.serviceCategories||[];
 const svcGroups=[...cats.map(c=>({c,list:services.filter(s=>s.categoryId===c.id)})),{c:{id:'',name:'Sem categoria'},list:services.filter(s=>!cats.some(c=>c.id===s.categoryId))}].filter(g=>g.list.length);
 const saveBtn=`<div class="pro-save"><button type="button" class="pro-savebtn" data-pro-save>Salvar</button></div>`;
 openModal(`<div class="pro"><div class="cmd-head pro-head">${apIcon(p?'pen':'userPlus')}<b>${p?'Editar Profissional':'Novo Cadastro'}</b><button type="button" class="cmd-x" aria-label="Fechar">${apIcon('x')}</button></div>
 <div class="pro-tabs">${tabs.map(([k,l],i)=>`<button type="button" data-pro-tab="${k}">${p?'':`<i>${i+1}</i>`}${l}</button>`).join('')}</div>
 <form id="proFormAB" class="pro-body" autocomplete="off">
 <section data-pro-pane="dados">${saveBtn}
  <label class="pro-chk"><input type="checkbox" id="pbGestor" ${role==='manager'?'checked':''}> Gestor <i title="Gestor pode gerenciar agenda, cadastros e caixa. O login é liberado em Dados Usuário.">${apIcon('help')}</i></label>
  <div class="pro-g2">
   <label><b>Nome Completo*</b><input id="pbName" required maxlength="80" value="${esc(p?.name||'')}" placeholder="Nome Completo"></label>
   <label><b>E-mail</b><input id="pbEmail" type="email" maxlength="120" value="${esc(p?.email||p?.accessEmail||'')}" placeholder="E-mail"></label>
   <label><b>Celular*</b><span class="pro-flag"><em>🇧🇷</em><input id="pbPhone" value="${esc(p?.phone||'')}" placeholder="(85) 99999-9999"></span></label>
   <label><b>Telefone</b><input id="pbTel" value="${esc(p?.tel||'')}" placeholder="Telefone"></label>
   <label><b>CPF/CNPJ</b><span class="pro-doc"><select id="pbDocType"><option value="cpf">CPF</option><option value="cnpj" ${p?.docType==='cnpj'?'selected':''}>CNPJ</option></select><input id="pbDoc" value="${esc(p?.cpf||'')}" placeholder="CPF"></span></label>
   <label><b>RG</b><input id="pbRg" maxlength="20" value="${esc(p?.rg||'')}" placeholder="RG"></label>
   <label><b>Sexo</b><select id="pbSex"><option value="">Sexo</option>${['Masculino','Feminino','Outro'].map(x=>`<option ${p?.sex===x?'selected':''}>${x}</option>`).join('')}</select></label>
   <label><b>Data de Nascimento</b><span class="agd-ig">${apIcon('calendar')}<input id="pbBirth" type="date" value="${esc(p?.birth||'')}"></span></label>
   <label><b>Função</b><select id="pbRole">${[...new Set(['Profissional','Barbeiro','Cabeleireiro','Manicure','Recepção','Caixa','Gerente',...(t.professionalCategories||[]).map(c=>c.name)])].map(x=>`<option ${(p?.role||'Barbeiro')===x?'selected':''}>${x}</option>`).join('')}</select></label>
   <label><b>Apelido <i title="Nome curto que aparece na agenda e no agendamento online.">${apIcon('help')}</i></b><input id="pbNick" maxlength="40" value="${esc(p?.nickname||'')}" placeholder="Apelido"></label>
   <label><b>Imagem</b><span class="pro-file"><span id="pbPhotoName">${photo?'Foto cadastrada':'Selecionar arquivo ...'}</span><button type="button" id="pbPhotoBtn">Procurar</button><input type="file" id="pbPhoto" accept="image/*" hidden></span><small class="muted">Máx. 1Mb ${photo?'· <a href="#" id="pbPhotoDel">remover</a>':''}</small></label>
   <label><b>Disponível no Agendamento Online? <i title="Se Não, o profissional não aparece no link de agendamento online.">${apIcon('help')}</i></b><select id="pbOnline"><option value="1">Sim</option><option value="0" ${p?.onlineBooking===false?'selected':''}>Não</option></select></label>
   <label><b>Obs</b><input id="pbObs" maxlength="200" value="${esc(p?.obs||'')}" placeholder="Obs"></label>
   <label><b>Situação</b><select id="pbActive"><option value="1">Ativo</option><option value="0" ${p?.active===false?'selected':''}>Inativo</option></select></label>
  </div>${photo?`<img class="pro-photo" id="pbPhotoPrev" src="${esc(photo)}" alt="">`:'<img class="pro-photo" id="pbPhotoPrev" alt="" hidden>'}
 </section>
 <section data-pro-pane="servicos">${saveBtn}
  <p class="pro-note">Marque os serviços que este profissional faz. Na agenda e no agendamento online aparecem só os serviços marcados. Sem nenhum marcado, ele faz todos.</p>
  <label class="pro-chk"><input type="checkbox" id="pbSvcAll"> Marcar todos</label>
  <div class="pro-svcs">${svcGroups.map(g=>`<div class="pro-svcg"><b>${esc(g.c.name)}</b>${g.list.map(s=>`<label class="pro-chk"><input type="checkbox" data-pro-svc="${s.id}" ${svcIds.has(s.id)?'checked':''}> ${esc(s.name)} <small class="muted">${fmtBRL(s.price)} · ${Number(s.duration||0)} min</small></label>`).join('')}</div>`).join('')||'<p class="pro-note">Nenhum serviço cadastrado ainda.</p>'}</div>
 </section>
 <section data-pro-pane="horario">${saveBtn}
  <p class="pro-note">Defina os dias e horários de trabalho. Fora deles a agenda não aceita agendamento (o encaixe continua liberado). Sem horários cadastrados vale o horário da barbearia.</p>
  <b>Dia da Semana*</b>
  <div class="pro-days">${PRO_DAYS.map((d,i)=>`<label><input type="checkbox" data-pro-day="${i}"> ${d.replace('-feira','')}</label>`).join('')}</div>
  <div class="pro-g2"><label><b>Hora Entrada* (Período 1)</b><select id="pbA1">${proTimeOpts('','Ex: 08:00')}</select></label><label><b>Hora Saída* (Período 1)</b><select id="pbB1">${proTimeOpts('','Ex: 12:00')}</select></label>
   <label><b>Hora Entrada (Período 2)</b><select id="pbA2">${proTimeOpts('','Ex: 13:30')}</select></label><label><b>Hora Saída (Período 2)</b><select id="pbB2">${proTimeOpts('','Ex: 18:30')}</select></label></div>
  <button type="button" class="pro-addh" id="pbAddH">${apIcon('plus')}Adicionar aos dias marcados</button>
  <div id="pbHours"></div>
 </section>
 <section data-pro-pane="usuario">
  <div class="pro-sub"><button type="button" data-pro-sub="u" class="on">Usuário</button><button type="button" data-pro-sub="a">Acesso</button></div>
  ${owner?`<div data-pro-subpane="u">
   <label class="pro-chk"><input type="checkbox" id="pbAccess" ${p?.accessEnabled===true?'checked':''}> Liberar login deste profissional no BarbeOne</label>
   <label class="pro-l"><b>Usuário (e-mail de login)</b><input id="pbUser" type="email" value="${esc(p?.accessEmail||'')}" placeholder="barbeiro@email.com"></label>
   <label class="pro-l"><b>${p?.accessEnabled?'Nova senha':'Senha'}</b><input id="pbPass" type="password" minlength="8" autocomplete="new-password" placeholder="${p?.accessEnabled?'Deixe em branco para manter':'Mínimo de 8 caracteres'}"></label>
   <label class="pro-l"><b>Confirmar senha</b><input id="pbPass2" type="password" minlength="8" autocomplete="new-password" placeholder="Digite a mesma senha"></label>
   <label class="pro-chk"><input type="checkbox" id="pbShow"> Mostrar senha</label>
   <div class="pro-ufoot"><button type="button" class="pro-savebtn" data-pro-save>${p?'Alterar':'Salvar'}</button>${p?.accessEnabled?`<button type="button" class="pro-off" id="pbDisable">Desativar Usuário</button>`:''}</div></div>
  <div data-pro-subpane="a" hidden><label class="pro-l"><b>Perfil de acesso</b><select id="pbAccessRole"><option value="barber">Barbeiro — própria agenda, comanda e analítico</option><option value="cashier">Caixa / Recepção — recebe pagamentos</option><option value="manager">Gerente — gestão operacional</option></select></label><p class="pro-note">Marcar "Gestor" em Dados Pessoais escolhe o perfil Gerente.</p>${saveBtn}</div>`
  :`<p class="pro-note">Somente o proprietário pode criar ou alterar o login dos profissionais. ${p?.accessEnabled?`Login atual: <b>${esc(p.accessEmail||'')}</b>`:'Este profissional ainda não possui login.'}</p>`}
 </section>
 <section data-pro-pane="remun">${saveBtn}
  <div class="pro-g2"><label><b>Comissão em serviços (%)</b><input id="pbSC" type="number" min="0" max="100" step="0.5" value="${p?.serviceCommission??t.settings?.commissionDefault??40}"></label>
   <label><b>Comissão em produtos (%)</b><input id="pbPC" type="number" min="0" max="100" step="0.5" value="${p?.productCommission??0}"></label></div>
  <p class="pro-note">A comissão é calculada sobre o valor com desconto. Gorjetas vão inteiras para o profissional. Vales e consumo entram em Financeiro › Conta do Profissional.</p>
 </section>
 </form>${p?`<div class="pro-danger"><button type="button" id="pbDelete">Excluir profissional</button></div>`:''}</div>`);
 $('#modal .modal-card')?.classList.add('cmd-card','pro-card');
 $('.pro-head .cmd-x').onclick=closeModal;
 const setTab=k=>{$$('[data-pro-tab]').forEach(b=>b.classList.toggle('on',b.dataset.proTab===k));$$('[data-pro-pane]').forEach(s=>s.hidden=s.dataset.proPane!==k)};
 $$('[data-pro-tab]').forEach(b=>b.onclick=()=>setTab(b.dataset.proTab));setTab(startTab||'dados');
 $$('[data-pro-sub]').forEach(b=>b.onclick=()=>{$$('[data-pro-sub]').forEach(x=>x.classList.toggle('on',x===b));$$('[data-pro-subpane]').forEach(s=>s.hidden=s.dataset.proSubpane!==b.dataset.proSub)});
 // máscaras
 ['#pbPhone','#pbTel'].forEach(s=>$(s).oninput=e=>e.target.value=cliMask('phone',e.target.value));
 const docMask=()=>{const d=cliDigits($('#pbDoc').value);$('#pbDoc').value=$('#pbDocType').value==='cpf'?cliMask('cpf',d):d.slice(0,14).replace(/^(\d{2})(\d)/,'$1.$2').replace(/^(\d{2})\.(\d{3})(\d)/,'$1.$2.$3').replace(/\.(\d{3})(\d)/,'.$1/$2').replace(/(\d{4})(\d)/,'$1-$2');$('#pbDoc').placeholder=$('#pbDocType').value.toUpperCase()};
 $('#pbDoc').oninput=docMask;$('#pbDocType').onchange=docMask;
 // foto
 $('#pbPhotoBtn').onclick=()=>$('#pbPhoto').click();
 $('#pbPhoto').onchange=async e=>{try{photo=await proResizePhoto(e.target.files[0]);$('#pbPhotoName').textContent=e.target.files[0]?.name||'Foto';const im=$('#pbPhotoPrev');im.src=photo;im.hidden=false}catch(err){toast(err.message)}};
 $('#pbPhotoDel')?.addEventListener('click',e=>{e.preventDefault();photo='';$('#pbPhotoPrev').hidden=true;$('#pbPhotoName').textContent='Selecionar arquivo ...'});
 // serviços
 const svcBoxes=()=>$$('[data-pro-svc]');$('#pbSvcAll').checked=svcBoxes().length>0&&svcBoxes().every(b=>b.checked);
 $('#pbSvcAll').onchange=e=>svcBoxes().forEach(b=>b.checked=e.target.checked);
 // horários
 const drawHours=()=>{hours.sort((a,b)=>a.d-b.d);$('#pbHours').innerHTML=hours.length?`<table class="pro-htable"><thead><tr><th>Dia</th><th>Hora Entrada 1</th><th>Hora Saída 1</th><th>Hora Entrada 2</th><th>Hora Saída 2</th><th></th></tr></thead><tbody>${hours.map((h,i)=>`<tr><td>${PRO_DAYS[h.d]}</td><td>${h.a1||'-'}</td><td>${h.b1||'-'}</td><td>${h.a2||'-'}</td><td>${h.b2||'-'}</td><td class="pro-hact"><button type="button" data-h-edit="${i}" title="Editar">${apIcon('pen')}</button><button type="button" data-h-del="${i}" title="Excluir">${apIcon('trash')}</button></td></tr>`).join('')}</tbody></table>`:'<p class="pro-note">Nenhum horário cadastrado.</p>';
  $$('[data-h-del]').forEach(b=>b.onclick=()=>{hours.splice(Number(b.dataset.hDel),1);drawHours()});
  $$('[data-h-edit]').forEach(b=>b.onclick=()=>{const h=hours[Number(b.dataset.hEdit)];$$('[data-pro-day]').forEach(c=>c.checked=Number(c.dataset.proDay)===h.d);$('#pbA1').value=h.a1||'';$('#pbB1').value=h.b1||'';$('#pbA2').value=h.a2||'';$('#pbB2').value=h.b2||''})};
 drawHours();
 $('#pbAddH').onclick=()=>{const days=$$('[data-pro-day]').filter(c=>c.checked).map(c=>Number(c.dataset.proDay)),a1=$('#pbA1').value,b1=$('#pbB1').value,a2=$('#pbA2').value,b2=$('#pbB2').value;
  if(!days.length)return toast('Marque pelo menos um dia da semana.');if(!a1||!b1)return toast('Informe a entrada e a saída do período 1.');
  if(timeToMin(b1)<=timeToMin(a1))return toast('A saída do período 1 precisa ser depois da entrada.');
  if((a2||b2)&&(!a2||!b2))return toast('Informe entrada e saída do período 2, ou deixe os dois em branco.');
  if(a2&&(timeToMin(a2)<timeToMin(b1)||timeToMin(b2)<=timeToMin(a2)))return toast('O período 2 precisa começar depois do período 1 e terminar depois de começar.');
  days.forEach(d=>{const i=hours.findIndex(h=>h.d===d),row={d,a1,b1,a2:a2||'',b2:b2||''};if(i>=0)hours[i]=row;else hours.push(row)});
  $$('[data-pro-day]').forEach(c=>c.checked=false);drawHours();toast('Horário adicionado. Clique em Salvar para gravar.')};
 if(owner){$('#pbAccessRole').value=role;$('#pbGestor').onchange=e=>{if(e.target.checked)$('#pbAccessRole').value='manager';else if($('#pbAccessRole').value==='manager')$('#pbAccessRole').value='barber'};
  $('#pbAccessRole').onchange=e=>{$('#pbGestor').checked=e.target.value==='manager'};
  $('#pbShow').onchange=e=>{$('#pbPass').type=$('#pbPass2').type=e.target.checked?'text':'password'};
  $('#pbPass').oninput=()=>{if($('#pbPass').value)$('#pbAccess').checked=true};
  $('#pbDisable')?.addEventListener('click',async()=>{if(!confirm(`Desativar o login de ${p.name}? Ele não conseguirá mais entrar.`))return;try{if(CLOUD_MODE)await window.BarbeCloud.setStaffAccess({tenantId:t.id,professionalId:p.id,active:false,role:inferAccessRole(p)});p.accessEnabled=false;saveAccount();toast('Usuário desativado.');proModalAB(p.id,'usuario');if(state.route==='profissionais')renderProfessionals()}catch(err){toast(err.message||'Não foi possível desativar.')}})}
 let busy=false;
 const save=async()=>{if(busy)return;
  const name=$('#pbName').value.trim(),phone=$('#pbPhone').value.trim();
  if(!name){setTab('dados');return toast('Informe o nome completo.')}
  if(cliDigits(phone).length<10){setTab('dados');return toast('Informe o celular com DDD.')}
  const email=$('#pbEmail').value.trim().toLowerCase();if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setTab('dados');return toast('E-mail inválido.')}
  const doc=cliDigits($('#pbDoc').value);if(doc&&doc.length!==($('#pbDocType').value==='cpf'?11:14)){setTab('dados');return toast(`${$('#pbDocType').value.toUpperCase()} incompleto.`)}
  const active=$('#pbActive').value==='1';
  if(active&&(!p||p.active===false)){const others=t.professionals.filter(x=>x.id!==p?.id&&x.active!==false).length;if(others>=limit)return toast(`Seu plano ${effectivePlanForLimits()} permite até ${limit} profissionais ativos.`)}
  const ids=svcBoxes().filter(b=>b.checked).map(b=>b.dataset.proSvc),allSvc=ids.length===svcBoxes().length;
  const gestor=$('#pbGestor').checked;
  let data={id:p?.id||uid(),name,phone:cliMask('phone',phone),tel:$('#pbTel').value.trim(),email,docType:$('#pbDocType').value,cpf:$('#pbDoc').value.trim(),rg:$('#pbRg').value.trim(),sex:$('#pbSex').value,birth:$('#pbBirth').value,role:gestor&&!['Gerente'].includes($('#pbRole').value)?$('#pbRole').value:$('#pbRole').value,nickname:$('#pbNick').value.trim(),obs:$('#pbObs').value.trim(),photo,onlineBooking:$('#pbOnline').value==='1',active,serviceIds:allSvc?[]:ids,workHours:hours,
   serviceCommission:Math.min(100,Math.max(0,Number($('#pbSC').value||0))),productCommission:Math.min(100,Math.max(0,Number($('#pbPC').value||0))),
   accessEnabled:p?.accessEnabled||false,accessRole:p?.accessRole||inferAccessRole({...p,role:$('#pbRole').value}),accessEmail:p?.accessEmail||'',accessUserId:p?.accessUserId||null,updatedAt:new Date().toISOString()};
  let newPass='';
  if(owner){let enabled=$('#pbAccess').checked;const user=$('#pbUser').value.trim().toLowerCase();newPass=$('#pbPass').value;const conf=$('#pbPass2').value;
   const accessRole=gestor?'manager':$('#pbAccessRole').value;
   if(enabled&&!user){setTab('usuario');return toast('Informe o e-mail de login (Usuário).')}
   if(!CLOUD_MODE&&enabled&&typeof loginEmailTaken==='function'&&loginEmailTaken(user,p?.id||'')){setTab('usuario');return toast('Esse e-mail já é usado por outro acesso.')}
   if(enabled&&!p?.accessEnabled&&!strongPassword(newPass)){setTab('usuario');return toast('Crie uma senha com pelo menos 8 caracteres.')}
   if(enabled&&newPass&&!strongPassword(newPass)){setTab('usuario');return toast('A senha precisa ter pelo menos 8 caracteres.')}
   if(enabled&&newPass!==conf){setTab('usuario');return toast('A confirmação da senha não confere.')}
   data={...data,accessEnabled:enabled,accessRole,accessEmail:user||data.accessEmail};
   if(!enabled&&!p?.accessEnabled)data.accessRole=accessRole}
  else if(gestor!==(role==='manager'))toast('Somente o proprietário pode mudar o perfil de acesso.');
  busy=true;$$('[data-pro-save]').forEach(b=>{b.disabled=true;b.dataset.txt=b.textContent;b.textContent='Salvando...'});
  try{if(CLOUD_MODE&&owner){const changed=!p||data.accessEnabled!==p.accessEnabled||data.accessRole!==p.accessRole||data.accessEmail!==p.accessEmail||Boolean(newPass);
    if(changed&&(data.accessEnabled||p?.accessEnabled)){const r=await window.BarbeCloud.upsertStaffAccess({tenantId:t.id,professionalId:data.id,fullName:data.name,email:data.accessEmail,password:newPass,role:data.accessRole,active:data.accessEnabled});if(r?.userId)data.accessUserId=r.userId}}
   if(p)Object.assign(p,data);else t.professionals.push(data);
   saveAccount();closeModal();toast(p?'Profissional atualizado.':'Profissional cadastrado.');if(state.route==='profissionais')renderProfessionals();else if(state.route==='agenda')renderAgenda()}
  catch(err){console.error(err);toast(err.message||'Não foi possível salvar o profissional.');busy=false;$$('[data-pro-save]').forEach(b=>{b.disabled=false;b.textContent=b.dataset.txt})}};
 $$('[data-pro-save]').forEach(b=>b.onclick=save);
 $('#proFormAB').onsubmit=e=>{e.preventDefault();save()};
 $('#pbDelete')?.addEventListener('click',async()=>{if(t.appointments.some(a=>a.professionalId===p.id)||(t.orders||[]).some(o=>o.professionalId===p.id))return toast('Este profissional tem atendimentos. Mude a Situação para Inativo em vez de excluir.');
  if(!confirm(`Excluir ${p.name}?`))return;try{if(CLOUD_MODE&&owner&&p.accessEnabled)await window.BarbeCloud.setStaffAccess({tenantId:t.id,professionalId:p.id,active:false,role:inferAccessRole(p)});t.professionals=t.professionals.filter(x=>x.id!==p.id);saveAccount();closeModal();toast('Profissional excluído.');renderProfessionals()}catch(err){toast(err.message||'Não foi possível excluir.')}});
 setTimeout(()=>$('#pbName')?.focus(),40);
}
if(typeof proModal==='function'&&!window._proABWrapped){window._proABWrapped=true;
 proModal=function(id){return proModalAB(id)};
 changeProfessionalPassword=function(id){return proModalAB(id,'usuario')};
 if(typeof scheduleConflict==='function'){const oc=scheduleConflict;scheduleConflict=function(data,excludeId=''){const r=oc.apply(this,arguments);if(r)return r;
  if(data?.type==='walkin'||data?.status==='cancelled')return null;const pro=tenant().professionals.find(x=>x.id===data.professionalId);if(!pro)return null;
  if(!proDoesService(pro,data.serviceId))return `${pro.name} não faz este serviço (veja Profissionais › Serviços).`;
  const s=timeToMin(data.time),e=s+Number(data.duration||serviceDuration(data.serviceId));
  return proIsWorking(pro,data.date,s,e)?null:`Fora do horário de trabalho de ${pro.name}.`}}
}

/* ===== Controle de Estoque (Produtos) no padrão AppBarber ===== */
const STK_UNITS=[['un','Unidade (un)'],['ml','Mililitro (ml)'],['l','Litro (l)'],['g','Grama (g)'],['kg','Quilo (kg)'],['cx','Caixa (cx)'],['pct','Pacote (pct)']];
function stkCats(){const t=tenant();if(!Array.isArray(t.productCategories))t.productCategories=[];return t.productCategories}
function stkSups(){const t=tenant();if(!Array.isArray(t.suppliers))t.suppliers=[];return t.suppliers}
function stkCatName(p){return stkCats().find(c=>c.id===p.categoryId)?.name||(typeof prdCatLabel==='function'&&p.inventoryCategory?prdCatLabel(p.inventoryCategory):'')||'-'}
function stkUnit(p){return p?.unit||'un'}
function stkMoney(v){return Number(v||0).toFixed(2).replace('.',',')}
function stkAskName(title,ph,cb){$('#stkAsk')?.remove();document.body.insertAdjacentHTML('beforeend',`<div class="cmd-dlg-back" id="stkAsk"><div class="cmd-dlg"><button type="button" class="cmd-dlg-x">${apIcon('x')}</button><label class="cmd-dlg-l">${esc(title)}</label><input id="stkAskIn" class="stk-in" maxlength="60" placeholder="${esc(ph)}"><div class="cmd-dlg-foot"><button type="button" class="cmd-dlg-close">Fechar</button><button type="button" class="cmd-dlg-save" id="stkAskOk">Salvar</button></div></div></div>`);
 const d=$('#stkAsk'),close=()=>d.remove();d.querySelector('.cmd-dlg-x').onclick=close;d.querySelector('.cmd-dlg-close').onclick=close;
 const ok=()=>{const v=$('#stkAskIn').value.trim();if(!v)return toast('Informe o nome.');close();cb(v)};$('#stkAskOk').onclick=ok;$('#stkAskIn').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();ok()}if(e.key==='Escape')close()};setTimeout(()=>$('#stkAskIn').focus(),30)}
function stkModal(id,defUse){
 const t=tenant(),p=id?t.products.find(x=>x.id===id):null;let photo=p?.photo||'';
 const catOpts=()=>`<option value="">Categoria</option>${stkCats().map(c=>`<option value="${c.id}" ${p?.categoryId===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}`;
 const supOpts=sel=>`<option value="">Fornecedor</option>${stkSups().map(s=>`<option value="${s.id}" ${sel===s.id?'selected':''}>${esc(s.name)}</option>`).join('')}`;
 const yn=(id,v)=>`<select id="${id}"><option value="1">Sim</option><option value="0" ${v?'':'selected'}>Não</option></select>`;
 openModal(`<div class="stk"><div class="cmd-head stk-head">${apIcon('barcode')}<b>${p?'Editar Cadastro':'Novo Cadastro'}</b><button type="button" class="cmd-x">${apIcon('x')}</button></div>
 <form id="stkForm" class="stk-body" autocomplete="off"><div class="stk-box"><div class="stk-boxh"><span>Dados Gerais</span><button class="stk-save">${p?'Salvar':'Cadastrar'}</button></div>
  <label class="stk-l"><b>Descrição*</b><input id="skName" required maxlength="100" value="${esc(p?.name||'')}" placeholder="Descrição"></label>
  <div class="stk-g2">
   <label><b>Marca</b><input id="skBrand" maxlength="40" value="${esc(p?.brand||'')}" placeholder="Marca"></label>
   <label><b>Categoria</b><span class="stk-plus"><button type="button" id="skCatAdd" title="Nova categoria">${apIcon('plus')}</button><select id="skCat">${catOpts()}</select></span></label>
   <label><b>Valor de Venda(Unitário)</b><span class="stk-rs"><em>R$</em><input id="skPrice" type="number" min="0" step="0.01" value="${p?Number(p.price||0).toFixed(2):''}" placeholder="Valor de Venda"></span></label>
   <label><b>Tipo de Unidade <i title="Como o produto é contado no estoque.">${apIcon('help')}</i></b><select id="skUnit">${STK_UNITS.map(u=>`<option value="${u[0]}" ${stkUnit(p)===u[0]?'selected':''}>${u[1]}</option>`).join('')}</select></label>
   <label><b>Comissão <i title="Deixe em branco para usar a comissão de produtos do profissional.">${apIcon('help')}</i></b><span class="stk-pct"><input id="skCom" type="number" min="0" max="100" step="0.5" value="${p?.commission===''||p?.commission==null?'':Number(p.commission)}" placeholder="Comissão"><em>%</em></span></label>
   <label><b>Fornecedor</b><span class="stk-plus"><button type="button" id="skSupAdd" title="Novo fornecedor">${apIcon('plus')}</button><select id="skSup">${supOpts(p?.supplierId||'')}</select></span></label>
   <label><b>Valor de Venda para Profissionais(Unitário) <i title="Preço cobrado quando o profissional consome o produto (comanda de consumo). Em branco usa o valor de venda.">${apIcon('help')}</i></b><span class="stk-rs"><em>R$</em><input id="skStaff" type="number" min="0" step="0.01" value="${p?.staffPrice?Number(p.staffPrice).toFixed(2):''}" placeholder="Valor de Venda Profissional"></span></label>
   <label><b>Limite mínimo de estoque <i title="Abaixo disso o produto aparece em vermelho.">${apIcon('help')}</i></b><input id="skMin" type="number" min="0" step="1" value="${p?.minStock??''}" placeholder="Limite mínimo de estoque"></label>
   <label><b>Valor de Custo(Unitário)</b><span class="stk-rs"><em>R$</em><input id="skCost" type="number" min="0" step="0.01" value="${p?Number(p.cost||0).toFixed(2):''}" placeholder="Valor de Custo"></span></label>
   <label><b>${p?'Quantidade em estoque':'Estoque inicial'}</b><input id="skStock" type="number" min="0" step="1" value="${Number(p?.stock||0)}" ${p?'readonly tabindex="-1" title="Use + (entrada) ou − (saída) na lista"':''}></label>
   <label><b>Disponível na Venda</b>${yn('skActive',p?.active!==false)}</label>
   <label><b>Apenas para Uso</b>${yn('skUse',p?p.useOnly===true:!!defUse)}</label>
   <label><b>Imagem</b><span class="pro-file"><span id="skPhotoName">${photo?'Foto cadastrada':'Selecionar arquivo ...'}</span><button type="button" id="skPhotoBtn">Procurar</button><input type="file" id="skPhoto" accept="image/*" hidden></span></label>
   <label><b>Código de Barras</b><input id="skSku" maxlength="40" value="${esc(p?.sku||'')}" placeholder="Código de Barras"></label>
  </div></div></form></div>`);
 $('#modal .modal-card')?.classList.add('cmd-card','stk-card');$('.stk-head .cmd-x').onclick=closeModal;
 $('#skCatAdd').onclick=()=>stkAskName('Nova categoria','Ex.: Cosmético, Bar, Estoque',n=>{const c={id:uid(),name:n.toUpperCase()};stkCats().push(c);saveAccount();$('#skCat').innerHTML=catOpts();$('#skCat').value=c.id});
 $('#skSupAdd').onclick=()=>stkAskName('Novo fornecedor','Nome do fornecedor',n=>{const s={id:uid(),name:n};stkSups().push(s);saveAccount();$('#skSup').innerHTML=supOpts(s.id)});
 $('#skPhotoBtn').onclick=()=>$('#skPhoto').click();
 $('#skPhoto').onchange=async e=>{try{photo=await proResizePhoto(e.target.files[0]);$('#skPhotoName').textContent=e.target.files[0]?.name||'Foto'}catch(err){toast(err.message)}};
 setTimeout(()=>$('#skName').focus(),40);
 $('#stkForm').onsubmit=e=>{e.preventDefault();const name=$('#skName').value.trim();if(!name)return toast('Informe a descrição.');
  const sku=$('#skSku').value.trim();if(sku&&t.products.some(x=>x.id!==p?.id&&String(x.sku||'').toLowerCase()===sku.toLowerCase()))return toast('Já existe produto com esse código de barras.');
  const com=$('#skCom').value;if(com!==''&&(Number(com)<0||Number(com)>100))return toast('A comissão deve ficar entre 0 e 100%.');
  const d={name:name.toUpperCase(),brand:$('#skBrand').value.trim().toUpperCase(),categoryId:$('#skCat').value,price:cmdRound($('#skPrice').value),unit:$('#skUnit').value,commission:com===''?'':Number(com),supplierId:$('#skSup').value,staffPrice:$('#skStaff').value===''?'':cmdRound($('#skStaff').value),minStock:Math.max(0,Number($('#skMin').value||0)),cost:cmdRound($('#skCost').value),active:$('#skActive').value==='1',useOnly:$('#skUse').value==='1',photo,sku,updatedAt:new Date().toISOString()};
  if(p)Object.assign(p,d);else{const np={id:uid(),...d,stock:Math.max(0,Math.floor(Number($('#skStock').value||0))),createdAt:d.updatedAt};t.products.push(np);if(np.stock>0&&typeof recordInventoryMovement==='function')recordInventoryMovement({product:np,type:'in',qty:np.stock,notes:'Estoque inicial',source:'manual'})}
  saveAccount();closeModal();toast(p?'Produto atualizado.':'Produto cadastrado.');if(state.route==='produtos')renderProducts()};
}
function stkEntryModal(id){
 const t=tenant(),list=t.products.filter(x=>x.active!==false||x.id===id).sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));let p=id?t.products.find(x=>x.id===id):null;
 if(!list.length)return toast('Cadastre um produto primeiro.');
 const supOpts=sel=>`<option value="">Selecione o Fornecedor</option>${stkSups().map(s=>`<option value="${s.id}" ${sel===s.id?'selected':''}>${esc(s.name)}</option>`).join('')}`;
 const pick=(k,label,help,on)=>`<button type="button" class="stk-pick ${on?'on':''}" data-pick="${k}">${apIcon(on?'checkMark':'x')}${label}${help?` <i title="${esc(help)}">${apIcon('help')}</i>`:''}</button>`;
 openModal(`<div class="stk"><div class="cmd-head stk-head">${apIcon('barcode')}<b id="seTitle">${p?`Entrada do Produto: ${esc(p.name)}`:'Adicionar compra ao estoque'}</b><button type="button" class="cmd-x">${apIcon('x')}</button></div>
 <form id="seForm" class="stk-body" autocomplete="off"><div class="stk-box">
  ${p?'':`<label class="stk-l"><b>Produto*</b><select id="seProd"><option value="">Selecione o produto</option>${list.map(x=>`<option value="${x.id}">${esc(x.name)} · estoque ${Number(x.stock||0)}</option>`).join('')}</select></label>`}
  <div class="stk-g3">
   <label><b>Fornecedor</b><span class="stk-plus r"><select id="seSup">${supOpts(p?.supplierId||'')}</select><button type="button" id="seSupAdd">${apIcon('plus')}</button></span></label>
   <label><b>Data de Lançamento* <i title="Data da compra. Também é a data da conta a pagar.">${apIcon('help')}</i></b><span class="agd-ig">${apIcon('calendar')}<input id="seDate" type="date" value="${todayISO()}" required></span></label>
   <label><b>Número da Nota Fiscal</b><input id="seNf" maxlength="30" placeholder="Nº da Nota Fiscal"></label>
   <label><b>Quantidade*</b><span class="stk-pct"><input id="seQty" type="number" min="1" step="1" value="1" required><em id="seUnit">${stkUnit(p)}</em></span></label>
   <label><b>Valor de Custo Unitário*</b><span class="stk-rs"><em>R$</em><input id="seCost" type="number" min="0" step="0.01" value="${p?.cost?Number(p.cost).toFixed(2):''}" placeholder="Valor Unitário" required></span></label>
   <label><b>Valor do Item na Nota Fiscal <i title="Quantidade × custo unitário. Pode ajustar se a nota tiver desconto ou frete.">${apIcon('help')}</i></b><span class="stk-rs"><em>R$</em><input id="seTotal" type="number" min="0" step="0.01" placeholder="Valor na Nota Fiscal"></span></label>
   <label><b>Data de Validade do Produto</b><span class="agd-ig">${apIcon('calendar')}<input id="seExp" type="date"></span></label>
  </div></div>
  <div class="stk-box"><div class="stk-picks">${pick('payable','Inserir contas a pagar','Cria uma despesa em Financeiro › Entrada/Saída (pendente ou paga).',true)}${pick('cash','Inserir no caixa','Lança a saída do dinheiro no caixa aberto de hoje.',false)}${pick('parc','Parcelado','',false)}${pick('adjust','Ajuste','Só corrige a quantidade, sem lançar nada no financeiro.',false)}</div>
   <div class="stk-g2"><label><b>Tipo de Despesa</b><select id="seExpCat">${(typeof EXPENSE_CATEGORIES!=='undefined'?EXPENSE_CATEGORIES:[['stock','','Estoque / Revenda']]).map(c=>`<option value="${c[0]}" ${c[0]==='stock'?'selected':''}>${esc(c[2])}</option>`).join('')}</select></label>
    <label id="seParcBox" hidden><b>Parcelas</b><select id="seParcN">${[2,3,4,5,6,7,8,9,10,11,12].map(n=>`<option>${n}</option>`).join('')}</select></label>
    <label><b>Tipo de Pagamento</b><select id="sePay"><option value="">Tipo de Pagamento</option><option>Dinheiro</option><option>Pix</option><option>Débito</option><option>Crédito</option><option>Boleto</option><option>Transferência</option></select></label>
    <label><b>Tipo de Bandeira</b><select id="seBrand" disabled><option value="">Sem Bandeira</option>${CMD_BRANDS.map(b=>`<option>${b}</option>`).join('')}</select></label>
    <label><b>Situação da conta</b><select id="seStatus"><option value="pending">Pendente (pagar depois)</option><option value="paid">Paga</option></select></label></div>
   <label class="stk-l"><b>Observações</b><textarea id="seNotes" rows="2" maxlength="300" placeholder="Observações"></textarea></label></div>
  <div class="stk-foot"><button type="button" class="cmd-dlg-close" id="seCancel">Fechar</button><button class="cmd-dlg-save">Lançar Entrada</button></div></form></div>`);
 $('#modal .modal-card')?.classList.add('cmd-card','stk-card','stk-wide');$('.stk-head .cmd-x').onclick=closeModal;$('#seCancel').onclick=closeModal;
 const flags={payable:true,cash:false,parc:false,adjust:false};
 const drawPicks=()=>$$('[data-pick]').forEach(b=>{const on=flags[b.dataset.pick];b.classList.toggle('on',on);b.querySelector('.ap-ico').outerHTML=apIcon(on?'checkMark':'x')});
 $$('[data-pick]').forEach(b=>b.onclick=()=>{const k=b.dataset.pick;flags[k]=!flags[k];
  if(k==='adjust'&&flags.adjust){flags.payable=flags.cash=flags.parc=false}
  if(['payable','cash'].includes(k)&&flags[k])flags.adjust=false;
  if(k==='cash'&&flags.cash){flags.parc=false}
  if(k==='parc'&&flags.parc){flags.cash=false;flags.payable=true;flags.adjust=false}
  drawPicks();$('#seParcBox').hidden=!flags.parc});
 const total=()=>{$('#seTotal').value=(Math.max(0,Number($('#seQty').value||0))*Math.max(0,Number($('#seCost').value||0))).toFixed(2)};
 ['#seQty','#seCost'].forEach(s=>$(s).addEventListener('input',total));total();
 $('#sePay').onchange=e=>{const card=payIsCard(e.target.value);$('#seBrand').disabled=!card;if(!card)$('#seBrand').value=''};
 $('#seProd')?.addEventListener('change',e=>{p=t.products.find(x=>x.id===e.target.value)||null;$('#seUnit').textContent=stkUnit(p);if(p){$('#seCost').value=p.cost?Number(p.cost).toFixed(2):'';if(p.supplierId)$('#seSup').value=p.supplierId;total()}});
 $('#seSupAdd').onclick=()=>stkAskName('Novo fornecedor','Nome do fornecedor',n=>{const s={id:uid(),name:n};stkSups().push(s);saveAccount();$('#seSup').innerHTML=supOpts(s.id)});
 setTimeout(()=>($('#seProd')||$('#seQty')).focus(),40);
 $('#seForm').onsubmit=e=>{e.preventDefault();if(!p)return toast('Selecione o produto.');
  const q=Math.floor(Number($('#seQty').value||0)),cost=cmdRound($('#seCost').value),amount=cmdRound($('#seTotal').value||q*cost),date=$('#seDate').value||todayISO();
  if(!(q>0))return toast('Informe a quantidade.');if(!flags.adjust&&!(cost>0))return toast('Informe o valor de custo unitário.');
  if((flags.cash||flags.payable)&&!flags.adjust&&!(amount>0))return toast('Informe o valor do item na nota fiscal.');
  if(flags.cash&&!$('#sePay').value)return toast('Escolha o tipo de pagamento para lançar no caixa.');
  if(flags.cash&&typeof requireOpenCash==='function'&&!requireOpenCash()){closeModal();return}
  const sup=stkSups().find(s=>s.id===$('#seSup').value),nf=$('#seNf').value.trim(),notes=$('#seNotes').value.trim();
  const desc=`Compra ${p.name} (${q} ${stkUnit(p)})${sup?' · '+sup.name:''}${nf?' · NF '+nf:''}`,now=new Date().toISOString(),method=[$('#sePay').value,$('#seBrand').value].filter(Boolean).join(' ');
  p.stock=Number(p.stock||0)+q;if(cost>0)p.cost=cost;if(sup&&!p.supplierId)p.supplierId=sup.id;
  if(typeof recordInventoryMovement==='function'){const m=recordInventoryMovement({product:p,type:'in',qty:q,date,unitCost:cost,notes:notes||(flags.adjust?'Ajuste de estoque':'Compra / Reposição'),source:'manual'});if(m)Object.assign(m,{supplierId:sup?.id||'',supplierName:sup?.name||'',invoice:nf,expiry:$('#seExp').value||'',amount:flags.adjust?0:amount})}
  if(!flags.adjust){
   if(flags.cash){const ses=typeof activeCashSession==='function'?activeCashSession():null;t.cash.push({id:uid(),type:'expense',description:desc,amount,date:ses?.openDate||todayISO(),category:'Compra de estoque',method,productId:p.id,createdBy:actor().name,createdByRole:actorRole(),createdAt:now})}
   if(flags.payable&&!flags.cash){if(!Array.isArray(t.expenses))t.expenses=[];const n=flags.parc?Number($('#seParcN').value||1):1,part=cmdRound(amount/n),status=$('#seStatus').value;
    for(let i=0;i<n;i++){const d=new Date(date+'T12:00:00');d.setMonth(d.getMonth()+i);const dd=d.toISOString().slice(0,10),eid=uid(),val=i===n-1?cmdRound(amount-part*(n-1)):part;
     t.expenses.push({id:eid,date:dd,category:$('#seExpCat').value,description:`${desc}${n>1?` · parcela ${i+1}/${n}`:''}`,amount:val,recurrence:'unique',status:i===0?status:'pending',paymentDate:i===0&&status==='paid'?date:'',paymentMethod:method,supplierId:sup?.id||'',createdAt:now,updatedAt:now,recurrenceRootId:eid,recurrenceTemplate:false,recurrenceGenerated:false,recurrenceActive:false})}}
  }
  saveAccount();closeModal();toast(`Entrada de ${q} ${stkUnit(p)} lançada. Estoque: ${p.stock}.${flags.cash?' Saída lançada no caixa.':flags.payable&&!flags.adjust?' Conta a pagar criada.':''}`);if(state.route==='produtos')renderProducts()};
}
function stkOutModal(id){
 const t=tenant(),p=t.products.find(x=>x.id===id);if(!p)return;
 const reasons=typeof INVENTORY_REASONS!=='undefined'?INVENTORY_REASONS:{use:'Uso interno',loss:'Perda / Avaria',adjustment:'Ajuste de estoque',other:'Outro'};
 openModal(`<div class="stk"><div class="cmd-head stk-head">${apIcon('barcode')}<b>Saída do Produto: ${esc(p.name)}</b><button type="button" class="cmd-x">${apIcon('x')}</button></div>
 <form id="soForm" class="stk-body"><div class="stk-box"><p class="prd-now">Estoque atual: <b>${Number(p.stock||0)} ${stkUnit(p)}</b></p><div class="stk-g3">
  <label><b>Quantidade*</b><span class="stk-pct"><input id="soQty" type="number" min="1" step="1" value="1"><em>${stkUnit(p)}</em></span></label>
  <label><b>Motivo*</b><select id="soReason">${Object.entries(reasons).filter(([k])=>k!=='sale').map(([k,v])=>`<option value="${k}">${esc(v)}</option>`).join('')}</select></label>
  <label><b>Data</b><input id="soDate" type="date" value="${todayISO()}"></label></div>
  <label class="stk-l"><b>Observações</b><input id="soNotes" maxlength="200" placeholder="Ex.: usado na bancada do Danilo"></label>
  <p class="pro-note">Venda para cliente é lançada pela comanda. Consumo do profissional: use a comanda de consumo.</p></div>
  <div class="stk-foot"><button type="button" class="cmd-dlg-close" id="soCancel">Fechar</button><button class="cmd-dlg-save stk-red">Lançar Saída</button></div></form></div>`);
 $('#modal .modal-card')?.classList.add('cmd-card','stk-card');$('.stk-head .cmd-x').onclick=closeModal;$('#soCancel').onclick=closeModal;
 $('#soForm').onsubmit=e=>{e.preventDefault();const q=Math.floor(Number($('#soQty').value||0));if(!(q>0))return toast('Informe a quantidade.');if(q>Number(p.stock||0))return toast(`Estoque insuficiente: há ${Number(p.stock||0)} ${stkUnit(p)}.`);
  p.stock=Number(p.stock||0)-q;if(typeof recordInventoryMovement==='function')recordInventoryMovement({product:p,type:'out',qty:q,reason:$('#soReason').value,date:$('#soDate').value||todayISO(),notes:$('#soNotes').value.trim(),source:'manual'});
  saveAccount();closeModal();toast(`Saída de ${q} ${stkUnit(p)} lançada. Estoque: ${p.stock}.`);if(state.route==='produtos')renderProducts()};
}
function stkMovesModal(id){
 const t=tenant(),p=t.products.find(x=>x.id===id);if(!p)return;const reasons=typeof INVENTORY_REASONS!=='undefined'?INVENTORY_REASONS:{};
 const rows=(t.inventoryMovements||[]).filter(m=>m.productId===id&&!m.archived).sort((a,b)=>String(b.createdAt||b.date).localeCompare(String(a.createdAt||a.date)));
 openModal(`<div class="stk"><div class="cmd-head stk-head">${apIcon('refresh')}<b>Movimentações: ${esc(p.name)}</b><button type="button" class="cmd-x">${apIcon('x')}</button></div><div class="stk-body">
  <p class="prd-now">Estoque atual: <b>${Number(p.stock||0)} ${stkUnit(p)}</b> · custo ${fmtBRL(p.cost)} · venda ${fmtBRL(p.price)}</p>
  ${rows.length?`<div class="stk-mv"><table><thead><tr><th>Data</th><th>Tipo</th><th>Qtde</th><th>Motivo</th><th>Fornecedor / NF</th><th>Responsável</th></tr></thead><tbody>${rows.map(m=>`<tr><td>${fmtDate(m.date)}</td><td><b class="${m.type==='in'?'stk-in-t':'stk-out-t'}">${m.type==='in'?'Entrada':'Saída'}</b></td><td>${m.type==='in'?'+':'−'}${Number(m.qty||0)}</td><td>${esc(m.type==='out'?(reasons[m.reason]||m.reason||'-'):(m.notes||'Compra'))}${m.type==='out'&&m.notes?` · ${esc(m.notes)}`:''}</td><td>${esc([m.supplierName,m.invoice?'NF '+m.invoice:''].filter(Boolean).join(' · ')||'-')}</td><td>${esc(m.responsible||m.createdBy||'-')}</td></tr>`).join('')}</tbody></table></div>`:'<p class="pro-note">Nenhuma movimentação ainda.</p>'}
  <div class="stk-foot"><button type="button" class="cmd-dlg-close" id="smClose">Fechar</button></div></div></div>`);
 $('#modal .modal-card')?.classList.add('cmd-card','stk-card','stk-wide');$('.stk-head .cmd-x').onclick=closeModal;$('#smClose').onclick=closeModal;
}
function stkSuppliersModal(){
 const t=tenant(),draw=()=>{$('#supList').innerHTML=stkSups().length?stkSups().map(s=>`<div class="stk-sup"><b>${esc(s.name)}</b><span>${esc([s.phone,s.doc].filter(Boolean).join(' · '))}</span><button type="button" data-sup-del="${s.id}">${apIcon('trash')}</button></div>`).join(''):'<p class="pro-note">Nenhum fornecedor cadastrado.</p>';
  $$('[data-sup-del]').forEach(b=>b.onclick=()=>{if(t.products.some(p=>p.supplierId===b.dataset.supDel))return toast('Fornecedor ligado a produtos. Troque o fornecedor dos produtos antes.');t.suppliers=stkSups().filter(s=>s.id!==b.dataset.supDel);saveAccount();draw()})};
 openModal(`<div class="stk"><div class="cmd-head stk-head">${apIcon('users')}<b>Fornecedores</b><button type="button" class="cmd-x">${apIcon('x')}</button></div><form id="supForm" class="stk-body"><div class="stk-box"><div class="stk-g3">
  <label><b>Nome*</b><input id="supName" maxlength="60" placeholder="Nome do fornecedor"></label><label><b>Telefone</b><input id="supPhone" placeholder="(85) 99999-9999"></label><label><b>CNPJ/CPF</b><input id="supDoc" maxlength="20" placeholder="Documento"></label></div>
  <button class="cmd-dlg-save stk-addsup">${apIcon('plus')}Adicionar fornecedor</button></div><div id="supList" class="stk-sups"></div></form></div>`);
 $('#modal .modal-card')?.classList.add('cmd-card','stk-card');$('.stk-head .cmd-x').onclick=closeModal;$('#supPhone').oninput=e=>e.target.value=cliMask('phone',e.target.value);draw();
 $('#supForm').onsubmit=e=>{e.preventDefault();const n=$('#supName').value.trim();if(!n)return toast('Informe o nome do fornecedor.');stkSups().push({id:uid(),name:n,phone:$('#supPhone').value.trim(),doc:$('#supDoc').value.trim()});saveAccount();$('#supName').value=$('#supPhone').value=$('#supDoc').value='';draw();toast('Fornecedor cadastrado.')};
}
if(!window._stkWrapped){window._stkWrapped=true;
 productModal=function(id){return stkModal(id)};
 renderProducts=function(){
  if(state.route!=='produtos')return;
  if(!['owner','manager'].includes(actorRole()))return routeTo('dashboard');
  const t=tenant(),low=p=>Number(p.stock||0)<=prdMin(p);
  const st=state.apl_produtos;if(st&&!['venda','uso','conferencia','inativos'].includes(st.tab))st.tab='venda';
  apListPage({key:'produtos',title:'Controle de Estoque',tabs:[{key:'venda',label:'Disponível pra venda'},{key:'uso',label:'Apenas para uso'},{key:'conferencia',label:'Conferência'},{key:'inativos',label:'Indisponíveis'}],
   addLabel:'Produto',onAdd:tab=>stkModal(null,tab==='uso'),
   extraButtons:`<button class="cl-btn teal" id="stkSup">Fornecedores</button><button class="cl-btn green2" id="stkBuy">${apIcon('plus')}Adicionar compra ao estoque</button>`,
   extraBind:()=>{$('#stkSup').onclick=stkSuppliersModal;$('#stkBuy').onclick=()=>stkEntryModal()},
   items:tab=>t.products.filter(p=>tab==='inativos'?p.active===false&&!p.useOnly:tab==='uso'?p.useOnly===true:tab==='conferencia'?(p.active!==false||p.useOnly):p.active!==false&&!p.useOnly).sort((a,b)=>String(a.name||'').localeCompare(String(b.name||''),'pt-BR',{numeric:true})),
   text:p=>`${p.name||''} ${p.brand||''} ${p.sku||''} ${stkCatName(p)}`,
   cols:tab=>tab==='conferencia'?[
    {h:'Descrição',v:p=>`<b>${esc(p.name||'')}</b>`,csv:p=>p.name},
    {h:'Marca',v:p=>esc(p.brand||'-'),csv:p=>p.brand||''},
    {h:'No sistema',v:p=>`<b>${Number(p.stock||0)}</b> ${stkUnit(p)}`,csv:p=>p.stock||0},
    {h:'Contado',v:p=>`<input class="stk-count" type="number" min="0" step="1" data-count="${p.id}" placeholder="${Number(p.stock||0)}">`,csv:()=>''},
    {h:'Diferença',v:p=>`<span data-diff="${p.id}">-</span>`,csv:()=>''}]:[
    {h:'Descrição',v:p=>`${p.photo?`<img class="stk-thumb" src="${esc(p.photo)}" alt="">`:''}${esc(p.name||'')}`,csv:p=>p.name},
    {h:'Categoria',v:p=>esc(stkCatName(p)).toUpperCase(),csv:p=>stkCatName(p)},
    {h:'Marca',v:p=>esc(p.brand||'-'),csv:p=>p.brand||''},
    {h:'Qtde',v:p=>`<span class="${low(p)?'prd-low':''}" title="${low(p)?`Abaixo do mínimo (${prdMin(p)})`:''}">${Number(p.stock||0)}</span>`,csv:p=>p.stock||0},
    {h:'Valor (R$)',v:p=>stkMoney(p.price),csv:p=>stkMoney(p.price)},
    {h:'Comissão',v:p=>p.commission===''||p.commission==null?'<span class="muted">do prof.</span>':`${Number(p.commission).toFixed(2)}%`,csv:p=>p.commission===''||p.commission==null?'':p.commission}],
   actions:(p,tab)=>tab==='conferencia'?'':`<button class="stk-sq g" data-stk-in="${p.id}" title="Entrada (compra)">${apIcon('plus')}</button><button class="stk-sq r" data-stk-out="${p.id}" title="Saída (uso, perda, ajuste)">${apIcon('minus')}</button><button class="cl-b info" data-stk-mv="${p.id}">Movimentações ${apIcon('refresh')}</button><button class="cl-b edit" data-stk-edit="${p.id}">Editar ${apIcon('pen')}</button><button class="cl-b del" data-stk-del="${p.id}">Excluir ${apIcon('trash')}</button>`,
   empty:tab=>tab==='uso'?'Cadastre aqui o que a barbearia só usa (gilete, toalha, álcool) com "Apenas para Uso: Sim".':tab==='inativos'?'Nenhum produto indisponível.':'Cadastre pomadas, bebidas e o que mais você vende.',
   bind:(draw,tab)=>{
    $$('[data-stk-edit]').forEach(b=>b.onclick=()=>stkModal(b.dataset.stkEdit));
    $$('[data-stk-in]').forEach(b=>b.onclick=()=>stkEntryModal(b.dataset.stkIn));
    $$('[data-stk-out]').forEach(b=>b.onclick=()=>stkOutModal(b.dataset.stkOut));
    $$('[data-stk-mv]').forEach(b=>b.onclick=()=>stkMovesModal(b.dataset.stkMv));
    $$('[data-stk-del]').forEach(b=>b.onclick=()=>{const p=t.products.find(x=>x.id===b.dataset.stkDel);if(!p)return;
     const used=(t.orders||[]).some(o=>(o.items||[]).some(i=>i.productId===p.id))||(t.inventoryMovements||[]).some(m=>m.productId===p.id&&m.notes!=='Estoque inicial');
     if(used)return toast('Este produto tem histórico. Edite e mude "Disponível na Venda" para Não em vez de excluir.');
     if(!confirm(`Excluir o produto ${p.name}?`))return;t.products=t.products.filter(x=>x.id!==p.id);saveAccount();toast('Produto excluído.');draw()});
    if(tab==='conferencia'){const tbl=$('#aplTable');
     $$('[data-count]').forEach(i=>i.oninput=()=>{const p=t.products.find(x=>x.id===i.dataset.count),d=i.value===''?null:Number(i.value)-Number(p.stock||0),el=$(`[data-diff="${p.id}"]`);el.textContent=d==null?'-':d>0?`+${d}`:String(d);el.className=d>0?'stk-in-t':d<0?'stk-out-t':''});
     if(tbl&&!$('#stkApply'))tbl.insertAdjacentHTML('afterend',`<div class="stk-applyrow"><button class="cl-btn green" id="stkApply">${apIcon('checkMark')}Aplicar conferência</button><span class="muted">Ajusta o estoque para a quantidade contada e registra a diferença em Movimentações.</span></div>`);
     $('#stkApply').onclick=()=>{const ch=$$('[data-count]').filter(i=>i.value!=='').map(i=>({p:t.products.find(x=>x.id===i.dataset.count),n:Math.max(0,Math.floor(Number(i.value)))})).filter(x=>x.p&&x.n!==Number(x.p.stock||0));
      if(!ch.length)return toast('Nenhuma diferença para ajustar.');if(!confirm(`Ajustar o estoque de ${ch.length} produto(s)?`))return;
      ch.forEach(({p,n})=>{const d=n-Number(p.stock||0);p.stock=n;recordInventoryMovement?.({product:p,type:d>0?'in':'out',qty:Math.abs(d),reason:'adjustment',notes:'Conferência de estoque',source:'manual'})});
      saveAccount();toast(`Conferência aplicada em ${ch.length} produto(s).`);$('#stkApply').closest('.stk-applyrow')?.remove();draw()}}
    else $('.stk-applyrow')?.remove()}})};
 // comissão por produto: usa a do produto quando cadastrada
 const baseCom=orderCommissionData;
 orderCommissionData=function(o,p){const d=baseCom(o,p),t=tenant(),items=(o?.items||[]).filter(i=>i.type==='product'||i.productId);
  if(!items.some(i=>{const pr=t.products.find(x=>x.id===i.productId);return pr&&pr.commission!==''&&pr.commission!=null}))return d;
  const gross=items.reduce((n,i)=>n+orderItemTotal(i),0),f=gross>0?d.productGross/gross:0;
  const pc=items.reduce((n,i)=>{const pr=t.products.find(x=>x.id===i.productId),rate=pr&&pr.commission!==''&&pr.commission!=null?Number(pr.commission):d.productRate;return n+orderItemTotal(i)*f*rate/100},0);
  return {...d,productCommission:pc,totalCommission:d.totalCommission-d.productCommission+pc}};
}

// ===== Cadastro de Serviço (abas: Serviço, Associar Profissional, Desconto, Produtos, Programar Alteração) =====
const SVC_DAYS=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
function svcHas(v){return v!==''&&v!=null}
function svcLinkOf(s,proId){return (s?.proLinks||[]).find(l=>l.proId===proId)}
function svcDiscountFor(s,date){const d=date||todayISO(),dow=new Date(d+'T12:00:00').getDay();return (s?.discounts||[]).filter(x=>(!x.start||d>=x.start)&&(!x.end||d<=x.end)&&(!(x.days||[]).length||x.days.includes(dow))).reduce((m,x)=>Math.max(m,Number(x.percent||0)),0)}
function svcPriceFor(sid,proId,date){const s=tenant().services.find(x=>x.id===sid);if(!s)return 0;const l=svcLinkOf(s,proId),base=svcHas(l?.price)?Number(l.price):Number(s.price||0),dc=Math.min(100,svcDiscountFor(s,date));return Math.round(base*(1-dc/100)*100)/100}
function svcDurFor(sid,proId){const s=tenant().services.find(x=>x.id===sid),l=svcLinkOf(s,proId);return svcHas(l?.duration)?Number(l.duration):serviceDuration(sid)}
function svcRateFor(sid,proId,fallback){const s=tenant().services.find(x=>x.id===sid),l=svcLinkOf(s,proId);return svcHas(l?.commission)?Number(l.commission):svcHas(s?.commission)?Number(s.commission):Number(fallback||0)}
function svcApplyScheduled(){const t=tenant(),today=todayISO();let changed=false;(t.services||[]).forEach(s=>{const due=(s.scheduledChanges||[]).filter(c=>c.date<=today).sort((a,b)=>a.date.localeCompare(b.date));if(!due.length)return;due.forEach(c=>{if(svcHas(c.price))s.price=Number(c.price);if(svcHas(c.duration))s.duration=Number(c.duration);(s.changeLog=s.changeLog||[]).push({...c,appliedAt:new Date().toISOString()})});s.scheduledChanges=(s.scheduledChanges||[]).filter(c=>c.date>today);changed=true});if(changed)saveAccount();return changed}
function svcAddUseProducts(o,sid,n){const t=tenant(),s=t.services.find(x=>x.id===sid);let miss=[];(s?.products||[]).forEach(l=>{const p=t.products.find(x=>x.id===l.productId);if(!p||p.active===false)return;const q=Math.max(1,Math.round(Number(l.qty||1)*Math.max(1,n||1)));const inOrder=(o.items||[]).filter(i=>i.productId===p.id).reduce((m,i)=>m+Number(i.qty||0),0);if(inOrder+q>Number(p.stock||0)){miss.push(p.name);return}
 (o.items=o.items||[]).push({id:uid(),type:'product',productId:p.id,name:p.name,qty:q,unitPrice:0,listPrice:Number(p.price||0),forUse:true,courtesy:false,professionalId:o.professionalId,addedBy:actor().name,addedAt:new Date().toISOString(),fromServiceId:sid})});
 if(miss.length)toast(`Estoque insuficiente para uso: ${miss.join(', ')}. Produto não lançado na comanda.`)}
function svcDurSel(id,sel,blank){const list=[5,10,15,20,25,30,35,40,45,50,55,60,70,75,80,90,100,105,120,135,150,165,180,210,240];if(svcHas(sel)&&!list.includes(Number(sel)))list.push(Number(sel)),list.sort((a,b)=>a-b);return `<span class="agd-ig">${apIcon('clock')}<select id="${id}">${blank?`<option value="">${blank}</option>`:''}${list.map(m=>`<option value="${m}" ${svcHas(sel)&&Number(sel)===m?'selected':''}>${m<60?m+' min':Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'')}</option>`).join('')}</select></span>`}

function svcModalAB(id,startTab){
 const t=tenant();if(!['owner','manager'].includes(actorRole()))return toast('Sem permissão para gerenciar serviços.');
 svcApplyScheduled();
 const sv=id?t.services.find(x=>x.id===id):null,sid=sv?.id||uid();
 const pros=t.professionals.filter(p=>p.active!==false);
 const doesNow=p=>sv?(typeof proDoesService==='function'?proDoesService(p,sv.id):true):!(Array.isArray(p.serviceIds)&&p.serviceIds.length);
 const initial=new Set(pros.filter(doesNow).map(p=>p.id));
 const d={links:pros.filter(p=>initial.has(p.id)).map(p=>({proId:p.id,commission:'',duration:'',price:'',...(svcLinkOf(sv,p.id)||{})})),
  discounts:JSON.parse(JSON.stringify(sv?.discounts||[])),products:JSON.parse(JSON.stringify(sv?.products||[])),sched:JSON.parse(JSON.stringify(sv?.scheduledChanges||[])),photo:sv?.photo||''};
 let editLink='';
 const tabs=[['servico','Serviço'],['profs','Associar Profissional'],['desconto','Desconto'],['produtos','Produtos'],['programar','Programar Alteração']];
 const cats=t.serviceCategories||[],prods=t.products.filter(p=>p.active!==false);
 const saveBtn=`<div class="pro-save"><button type="button" class="pro-savebtn" data-svc-save>${sv?'Salvar':'Cadastrar'}</button></div>`;
 const help=x=>`<i title="${esc(x)}">${apIcon('help')}</i>`;
 openModal(`<div class="pro svc"><div class="cmd-head pro-head">${apIcon(sv?'pen':'scissors')}<b>${sv?'Editar Serviço':'Novo Cadastro'}</b><button type="button" class="cmd-x" aria-label="Fechar">${apIcon('x')}</button></div>
 <div class="pro-tabs">${tabs.map(([k,l])=>`<button type="button" data-svc-tab="${k}">${l}</button>`).join('')}</div>
 <form id="svcFormAB" class="pro-body" autocomplete="off">
 <section data-svc-pane="servico"><fieldset class="svc-box"><legend>Dados Serviço</legend>
  <div class="pro-g2">
   <label class="svc-full"><b>Descrição*</b><input id="svName" required maxlength="100" value="${esc(sv?.name||'')}" placeholder="Descrição"></label>
   <label><b>Tempo*</b>${svcDurSel('svDur',sv?.duration||30)}</label>
   <label><b>Valor*</b><input id="svPrice" type="number" min="0" step="0.01" inputmode="decimal" value="${sv?Number(sv.price||0).toFixed(2):''}" placeholder="0,00"></label>
   <label><b>Tipo de Preço ${help('“A partir de” mostra o valor como mínimo; o valor final é ajustado na comanda.')}</b><select id="svPType"><option value="igual">Igual a</option><option value="apartir" ${sv?.priceType==='apartir'?'selected':''}>A partir de</option></select></label>
   <label><b>Comissão % ${help('Deixe em branco para usar a comissão de serviço cadastrada em cada profissional.')}</b><input id="svComm" type="number" min="0" max="100" step="0.01" value="${svcHas(sv?.commission)?sv.commission:''}" placeholder="Comissão do profissional"></label>
   <label><b>Tempo de Retorno (Dias) ${help('Em quantos dias o cliente costuma voltar para este serviço.')}</b><input id="svReturn" type="number" min="0" step="1" value="${svcHas(sv?.returnDays)?sv.returnDays:''}" placeholder="Tempo de Retorno (Dias)"></label>
   <label><b>Disponível para Agendamento? ${help('Se Não, o serviço não aparece no agendamento online.')}</b><select id="svOnline"><option value="1">Sim</option><option value="0" ${sv?.onlineBooking===false?'selected':''}>Não</option></select></label>
   <label><b>Categoria</b><select id="svCat"><option value="">Sem categoria</option>${cats.map(c=>`<option value="${c.id}" ${sv?.categoryId===c.id?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>
   <label><b>Simultâneos ${help('Quantos clientes o profissional pode atender ao mesmo tempo neste serviço.')}</b><input id="svSim" type="number" min="1" max="20" step="1" value="${Number(sv?.simultaneous||1)}"></label>
   <label><b>Situação</b><select id="svActive"><option value="1">Ativo</option><option value="0" ${sv?.active===false?'selected':''}>Inativo</option></select></label>
   <label><b>Imagem</b><span class="pro-file"><span id="svPhotoName">${d.photo?'Imagem cadastrada':'Selecionar arquivo ...'}</span><button type="button" id="svPhotoBtn">Procurar</button><input type="file" id="svPhoto" accept="image/png,image/jpeg" hidden></span><small class="muted">PNG ou JPG · máx. 1Mb ${d.photo?'· <a href="#" id="svPhotoDel">remover</a>':''}</small></label>
   <label class="pro-chk svc-chk"><input type="checkbox" id="svShow" ${sv?.showPrice===false?'':'checked'}> Mostrar valor na apresentação</label>
  </div><img class="pro-photo" id="svPhotoPrev" ${d.photo?`src="${esc(d.photo)}"`:'hidden'} alt="">
  ${saveBtn}</fieldset>
  ${sv?'<button type="button" class="svc-del" id="svDelete">'+apIcon('trash')+' Excluir serviço</button>':''}
 </section>
 <section data-svc-pane="profs">${saveBtn}
  <p class="pro-note">Só os profissionais associados fazem este serviço na agenda e no agendamento online. Use o lápis para definir comissão, tempo e valor diferentes para cada profissional.</p>
  <div class="svc-add"><label><b>Profissionais</b><select id="svProSel"></select></label><button type="button" class="svc-assoc" id="svProAdd">${apIcon('plus')} Associar</button></div>
  <div id="svProTable"></div>
 </section>
 <section data-svc-pane="desconto">${saveBtn}
  <p class="pro-note">Desconto automático: ao lançar este serviço na comanda, o valor já vem com o desconto quando a data da comanda estiver dentro do período e dos dias marcados.</p>
  <div class="pro-g2"><label><b>Desconto (%)*</b><input id="svDcPct" type="number" min="1" max="100" step="0.01" placeholder="Ex: 10"></label><span></span>
   <label><b>Data Inicial</b><span class="agd-ig">${apIcon('calendar')}<input id="svDcStart" type="date"></span></label><label><b>Data Final</b><span class="agd-ig">${apIcon('calendar')}<input id="svDcEnd" type="date"></span></label></div>
  <b>Dias da Semana <small class="muted">(nenhum marcado = todos os dias)</small></b>
  <div class="pro-days">${SVC_DAYS.map((x,i)=>`<label><input type="checkbox" data-svc-dcday="${i}"> ${x}</label>`).join('')}</div>
  <div class="svc-add"><span></span><button type="button" class="svc-assoc" id="svDcAdd">${apIcon('plus')} Adicionar</button></div>
  <div id="svDcTable"></div>
 </section>
 <section data-svc-pane="produtos">${saveBtn}
  <div class="svc-add svc-add3"><label><b>Produto</b><select id="svPrdSel">${prods.length?prods.map(p=>`<option value="${p.id}">${esc(p.name)}${p.useOnly?' · uso':''}</option>`).join(''):'<option value="">Nenhum produto cadastrado</option>'}</select></label><label><b>Quantidade</b><input id="svPrdQty" type="number" min="0.01" step="0.01" value="1"></label><button type="button" class="svc-assoc" id="svPrdAdd">${apIcon('plus')} Associar</button></div>
  <p class="svc-warn"><b>Atenção:</b> Os produtos associados a esse serviço serão adicionados automaticamente na comanda como "Para Uso", e não serão cobrados do cliente.</p>
  <div id="svPrdTable"></div>
 </section>
 <section data-svc-pane="programar">${saveBtn}
  <p class="pro-note">Programe uma mudança de valor ou tempo para uma data futura. No dia marcado o serviço é atualizado sozinho.</p>
  <div class="pro-g2"><label><b>Data da Alteração*</b><span class="agd-ig">${apIcon('calendar')}<input id="svScDate" type="date" min="${addDaysISO(todayISO(),1)}"></span></label>
   <label><b>Novo Valor</b><input id="svScPrice" type="number" min="0" step="0.01" placeholder="Manter valor atual"></label>
   <label><b>Novo Tempo</b>${svcDurSel('svScDur','','Manter tempo atual')}</label><span></span></div>
  <div class="svc-add"><span></span><button type="button" class="svc-assoc" id="svScAdd">${apIcon('plus')} Programar</button></div>
  <div id="svScTable"></div>
 </section>
 </form></div>`);
 $('#modal .modal-card')?.classList.add('cmd-card','pro-card','svc-card');
 $('.svc .pro-head .cmd-x').onclick=closeModal;
 const setTab=k=>{$$('[data-svc-tab]').forEach(b=>b.classList.toggle('on',b.dataset.svcTab===k));$$('[data-svc-pane]').forEach(s=>s.hidden=s.dataset.svcPane!==k)};
 $$('[data-svc-tab]').forEach(b=>b.onclick=()=>setTab(b.dataset.svcTab));setTab(startTab||'servico');
 const curName=()=>$('#svName').value.trim()||'(novo serviço)',proName=pid=>{const p=t.professionals.find(x=>x.id===pid);return p?.nickname||p?.name||'Profissional'};
 const empty=(msg)=>`<div class="svc-empty">${msg}</div>`;
 // profissionais
 const drawPros=()=>{const linked=new Set(d.links.map(l=>l.proId)),free=pros.filter(p=>!linked.has(p.id));
  $('#svProSel').innerHTML=free.length?free.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join(''):'<option value="">Todos já associados</option>';
  const basePrice=Number($('#svPrice').value||0),baseDur=Number($('#svDur').value||30),baseComm=$('#svComm').value;
  $('#svProTable').innerHTML=d.links.length?`<table class="svc-table"><thead><tr><th>Serviço</th><th>Profissional</th><th>Comissão(%)</th><th>Tempo do Serviço</th><th>Valor do Serviço</th><th></th></tr></thead><tbody>${d.links.map(l=>{const p=t.professionals.find(x=>x.id===l.proId),defC=svcHas(baseComm)?Number(baseComm):Number(p?.serviceCommission||0);
   if(editLink===l.proId)return `<tr class="svc-editing" data-link="${l.proId}"><td>${esc(curName())}</td><td>${esc(proName(l.proId))}</td><td><input class="svc-in" data-f="commission" type="number" min="0" max="100" step="0.01" value="${esc(l.commission)}" placeholder="${defC}"></td><td><input class="svc-in" data-f="duration" type="number" min="5" step="5" value="${esc(l.duration)}" placeholder="${baseDur}"></td><td><input class="svc-in" data-f="price" type="number" min="0" step="0.01" value="${esc(l.price)}" placeholder="${basePrice.toFixed(2)}"></td><td class="svc-acts"><button type="button" class="svc-ok" data-link-ok="${l.proId}" title="Confirmar">${apIcon('check')}</button></td></tr>`;
   return `<tr><td>${esc(curName())}</td><td>${esc(proName(l.proId))}</td><td>${svcHas(l.commission)?Number(l.commission):`<span class="muted">${defC}</span>`}</td><td>${svcHas(l.duration)?Number(l.duration):`<span class="muted">${baseDur}</span>`} min</td><td>${svcHas(l.price)?fmtBRL(l.price):`<span class="muted">${fmtBRL(basePrice)}</span>`}</td><td class="svc-acts"><button type="button" class="svc-ed" data-link-ed="${l.proId}" title="Editar">${apIcon('pen')}</button><button type="button" class="svc-rm" data-link-rm="${l.proId}" title="Remover">${apIcon('trash')}</button></td></tr>`}).join('')}</tbody></table>`:empty('Nenhum profissional associado. Sem profissional, o serviço não aparece na agenda.');
  $$('[data-link-ed]').forEach(b=>b.onclick=()=>{editLink=b.dataset.linkEd;drawPros()});
  $$('[data-link-rm]').forEach(b=>b.onclick=()=>{d.links=d.links.filter(l=>l.proId!==b.dataset.linkRm);if(editLink===b.dataset.linkRm)editLink='';drawPros()});
  $$('[data-link-ok]').forEach(b=>b.onclick=()=>{const row=b.closest('tr'),l=d.links.find(x=>x.proId===b.dataset.linkOk);row.querySelectorAll('.svc-in').forEach(i=>{l[i.dataset.f]=i.value===''?'':Number(i.value)});editLink='';drawPros()})};
 $('#svProAdd').onclick=()=>{const v=$('#svProSel').value;if(!v)return toast('Todos os profissionais já estão associados.');d.links.push({proId:v,commission:'',duration:'',price:''});drawPros()};
 // descontos
 const drawDc=()=>{$('#svDcTable').innerHTML=d.discounts.length?`<table class="svc-table"><thead><tr><th>Desconto</th><th>Dias</th><th>Período</th><th></th></tr></thead><tbody>${d.discounts.map((x,i)=>`<tr><td><b>${Number(x.percent)}%</b></td><td>${(x.days||[]).length?x.days.map(n=>SVC_DAYS[n]).join(', '):'Todos'}</td><td>${x.start?fmtDate(x.start):'—'} a ${x.end?fmtDate(x.end):'—'}</td><td class="svc-acts"><button type="button" class="svc-rm" data-dc-rm="${i}" title="Remover">${apIcon('trash')}</button></td></tr>`).join('')}</tbody></table>`:empty('Nenhum desconto cadastrado.');
  $$('[data-dc-rm]').forEach(b=>b.onclick=()=>{d.discounts.splice(Number(b.dataset.dcRm),1);drawDc()})};
 $('#svDcAdd').onclick=()=>{const pct=Number($('#svDcPct').value||0),st=$('#svDcStart').value,en=$('#svDcEnd').value;if(!(pct>0&&pct<=100))return toast('Informe o desconto entre 1% e 100%.');if(st&&en&&en<st)return toast('A data final não pode ser antes da inicial.');
  d.discounts.push({id:uid(),percent:pct,start:st,end:en,days:$$('[data-svc-dcday]:checked').map(c=>Number(c.dataset.svcDcday))});$('#svDcPct').value='';$('#svDcStart').value='';$('#svDcEnd').value='';$$('[data-svc-dcday]').forEach(c=>c.checked=false);drawDc()};
 // produtos
 const drawPrd=()=>{$('#svPrdTable').innerHTML=d.products.length?`<table class="svc-table"><thead><tr><th>Produto</th><th>Quantidade</th><th></th></tr></thead><tbody>${d.products.map((x,i)=>{const p=t.products.find(y=>y.id===x.productId);return `<tr><td>${esc(p?.name||'Produto removido')}</td><td>${Number(x.qty)}</td><td class="svc-acts"><button type="button" class="svc-rm" data-prd-rm="${i}" title="Remover">${apIcon('trash')}</button></td></tr>`}).join('')}</tbody></table>`:empty('Nenhum produto associado.');
  $$('[data-prd-rm]').forEach(b=>b.onclick=()=>{d.products.splice(Number(b.dataset.prdRm),1);drawPrd()})};
 $('#svPrdAdd').onclick=()=>{const pid=$('#svPrdSel').value,q=Number($('#svPrdQty').value||0);if(!pid)return toast('Cadastre produtos em Controle de Estoque primeiro.');if(!(q>0))return toast('Informe a quantidade.');const ex=d.products.find(x=>x.productId===pid);if(ex)ex.qty=q;else d.products.push({productId:pid,qty:q});$('#svPrdQty').value='1';drawPrd()};
 // programar
 const drawSc=()=>{d.sched.sort((a,b)=>a.date.localeCompare(b.date));$('#svScTable').innerHTML=d.sched.length?`<table class="svc-table"><thead><tr><th>Data</th><th>Novo Valor</th><th>Novo Tempo</th><th></th></tr></thead><tbody>${d.sched.map((x,i)=>`<tr><td>${fmtDate(x.date)}</td><td>${svcHas(x.price)?fmtBRL(x.price):'<span class="muted">mantém</span>'}</td><td>${svcHas(x.duration)?x.duration+' min':'<span class="muted">mantém</span>'}</td><td class="svc-acts"><button type="button" class="svc-rm" data-sc-rm="${i}" title="Remover">${apIcon('trash')}</button></td></tr>`).join('')}</tbody></table>`:empty('Nenhuma alteração programada.');
  $$('[data-sc-rm]').forEach(b=>b.onclick=()=>{d.sched.splice(Number(b.dataset.scRm),1);drawSc()})};
 $('#svScAdd').onclick=()=>{const dt=$('#svScDate').value,pr=$('#svScPrice').value,du=$('#svScDur').value;if(!dt||dt<=todayISO())return toast('Escolha uma data a partir de amanhã.');if(pr===''&&du==='')return toast('Informe o novo valor ou o novo tempo.');
  d.sched=d.sched.filter(x=>x.date!==dt);d.sched.push({id:uid(),date:dt,price:pr===''?'':Number(pr),duration:du===''?'':Number(du)});$('#svScDate').value='';$('#svScPrice').value='';$('#svScDur').value='';drawSc()};
 // imagem
 $('#svPhotoBtn').onclick=()=>$('#svPhoto').click();
 $('#svPhoto').onchange=async e=>{try{d.photo=await proResizePhoto(e.target.files[0]);$('#svPhotoName').textContent=e.target.files[0]?.name||'Imagem';const im=$('#svPhotoPrev');im.src=d.photo;im.hidden=false}catch(err){toast(err.message)}};
 $('#svPhotoDel')?.addEventListener('click',e=>{e.preventDefault();d.photo='';$('#svPhotoName').textContent='Selecionar arquivo ...';$('#svPhotoPrev').hidden=true});
 ['#svName','#svPrice','#svComm','#svDur'].forEach(s=>$(s).addEventListener('change',drawPros));
 drawPros();drawDc();drawPrd();drawSc();
 // salvar
 const save=()=>{const name=$('#svName').value.trim(),price=$('#svPrice').value,dur=Number($('#svDur').value||0);
  if(!name){setTab('servico');$('#svName').focus();return toast('Informe a descrição do serviço.')}
  if(price===''||Number(price)<0){setTab('servico');$('#svPrice').focus();return toast('Informe o valor do serviço.')}
  if(!(dur>0)){setTab('servico');return toast('Informe o tempo do serviço.')}
  if(t.services.some(s=>s.id!==sid&&String(s.name||'').trim().toLowerCase()===name.toLowerCase()))return toast('Já existe um serviço com essa descrição.');
  if(editLink){const row=$(`tr[data-link="${editLink}"]`),l=d.links.find(x=>x.proId===editLink);row?.querySelectorAll('.svc-in').forEach(i=>{l[i.dataset.f]=i.value===''?'':Number(i.value)});editLink=''}
  const comm=$('#svComm').value,ret=$('#svReturn').value;
  const data={id:sid,name,price:Number(price),duration:dur,priceType:$('#svPType').value,commission:comm===''?'':Math.min(100,Math.max(0,Number(comm))),returnDays:ret===''?'':Math.max(0,Math.floor(Number(ret))),
   onlineBooking:$('#svOnline').value==='1',categoryId:$('#svCat').value,simultaneous:Math.max(1,Math.floor(Number($('#svSim').value||1))),active:$('#svActive').value==='1',photo:d.photo,showPrice:$('#svShow').checked,
   proLinks:d.links.filter(l=>svcHas(l.commission)||svcHas(l.duration)||svcHas(l.price)).map(l=>({proId:l.proId,commission:l.commission,duration:l.duration,price:l.price})),
   discounts:d.discounts,products:d.products,scheduledChanges:d.sched,updatedAt:new Date().toISOString(),updatedBy:actor().name};
  if(sv)Object.assign(sv,data);else t.services.push({...data,createdAt:new Date().toISOString()});
  // sincroniza quem faz o serviço com o cadastro do profissional
  const fin=new Set(d.links.map(l=>l.proId)),others=t.services.filter(s=>s.id!==sid&&s.active!==false).map(s=>s.id);
  t.professionals.forEach(p=>{const was=initial.has(p.id),now=fin.has(p.id);if(was===now||p.active===false)return;const ids=Array.isArray(p.serviceIds)?p.serviceIds:[];
   if(now){if(ids.length&&!ids.includes(sid))p.serviceIds=[...ids,sid]}
   else p.serviceIds=ids.length?ids.filter(x=>x!==sid):others.slice()});
  saveAccount();closeModal();toast(sv?'Serviço atualizado com sucesso.':'Serviço cadastrado com sucesso.');if(state.route==='servicos'||$('#content [data-svc-toggle]'))renderServices()};
 $$('[data-svc-save]').forEach(b=>b.onclick=save);
 $('#svcFormAB').onsubmit=e=>{e.preventDefault();save()};
 $('#svDelete')?.addEventListener('click',()=>{if(t.appointments.some(a=>a.serviceId===sv.id)||(t.orders||[]).some(o=>(o.items||[]).some(i=>i.serviceId===sv.id)))return toast('Inative este serviço: existem agendamentos ou comandas vinculados.');
  if(!confirm(`Excluir o serviço ${sv.name}?`))return;t.services=t.services.filter(x=>x.id!==sv.id);t.professionals.forEach(p=>{if(Array.isArray(p.serviceIds))p.serviceIds=p.serviceIds.filter(x=>x!==sv.id)});saveAccount();closeModal();toast('Serviço excluído.');renderServices()});
}
if(!window._svcABWrapped){window._svcABWrapped=true;
 serviceModal=svcModalAB;
 // comissão por serviço (associação do profissional > serviço > profissional)
 const baseSvcCom=orderCommissionData;
 orderCommissionData=function(o,p){const d=baseSvcCom(o,p);if(typeof cmdIsStaff==='function'&&cmdIsStaff(o))return d;const t=tenant(),proId=o?.professionalId||p?.id,items=(o?.items||[]).filter(i=>i.type!=='product'&&!i.productId&&i.serviceId);
  const has=i=>{const s=t.services.find(x=>x.id===i.serviceId);return s&&(svcHas(s.commission)||svcHas(svcLinkOf(s,proId)?.commission))};
  if(!items.some(has))return d;const tip=Number(d.tip||0),gross=items.reduce((n,i)=>n+orderItemTotal(i),0),f=gross>0?d.serviceGross/gross:0;
  const sc=items.reduce((n,i)=>n+orderItemTotal(i)*f*svcRateFor(i.serviceId,proId,d.serviceRate)/100,0);
  return {...d,serviceCommission:sc+tip,totalCommission:d.totalCommission-d.serviceCommission+sc+tip}};
 // comanda aberta a partir do agendamento: valor do profissional/desconto e produtos de uso
 if(typeof createQuickOrderFromAppointment==='function'){const baseQ=createQuickOrderFromAppointment;createQuickOrderFromAppointment=function(apptId){const had=typeof appointmentOrderFor==='function'?appointmentOrderFor(apptId):null,o=baseQ.apply(this,arguments);
  if(o&&!had){const it=(o.items||[]).find(i=>i.serviceId);if(it){it.listPrice=Number(it.unitPrice||0);it.unitPrice=svcPriceFor(it.serviceId,o.professionalId,o.date);svcAddUseProducts(o,it.serviceId,1)}}return o}}
 if(typeof cmdAddItemModal==='function'){const baseAI=cmdAddItemModal;cmdAddItemModal=function(){svcApplyScheduled();return baseAI.apply(this,arguments)}}
 if(typeof renderServices==='function'){const baseRS=renderServices;renderServices=function(){svcApplyScheduled();return baseRS.apply(this,arguments)}}
}

// ===== Pacotes (Meus Pacotes / Venda de Pacotes) =====
function pkgItemsOf(p){const t=tenant();if(Array.isArray(p?.items))return p.items;const list=(p?.serviceIds||[]).map(sid=>{const s=t.services.find(x=>x.id===sid);return {id:sid,type:'service',refId:sid,sessions:1,price:Number(s?.price||0)}}),sum=list.reduce((n,i)=>n+i.price,0),tot=Number(p?.price||0);if(list.length&&tot>0){let acc=0;list.forEach((i,k)=>{i.price=k===list.length-1?Math.round((tot-acc)*100)/100:Math.round((sum>0?i.price/sum*tot:tot/list.length)*100)/100;acc+=i.price})}return list}
function pkgTotal(p){return Array.isArray(p?.items)?p.items.reduce((n,i)=>n+Number(i.price||0),0):Number(p?.price||0)}
function pkgRefName(type,refId){const t=tenant(),x=(type==='product'?t.products:t.services).find(y=>y.id===refId);return x?.name||'(removido)'}
function pkgDT(iso){if(!iso)return '-';const d=new Date(iso);if(isNaN(d))return fmtDate(String(iso).slice(0,10));return d.toLocaleDateString('pt-BR')+' '+d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}
function pkgUsed(sale,itemId){return (tenant().orders||[]).filter(o=>o.status!=='cancelled').reduce((n,o)=>n+(o.items||[]).filter(i=>i.packageSaleId===sale.id&&i.packageItemId===itemId).reduce((m,i)=>m+Number(i.qty||0),0),0)}
function pkgLeft(sale,it){return Math.max(0,Number(it.sessions||0)-pkgUsed(sale,it.id))}
function pkgSaleState(s){if(s.status==='cancelled')return 'cancelled';if(s.expiresAt&&s.expiresAt<todayISO())return 'expired';if((s.items||[]).every(it=>pkgLeft(s,it)<=0))return 'done';return 'active'}
function pkgFind(o,type,refId,exceptQty){const t=tenant();if(!o?.clientId)return null;const date=o.date||todayISO();
 for(const s of (t.packageSales||[]).filter(x=>x.clientId===o.clientId&&x.status!=='cancelled'&&(!x.expiresAt||x.expiresAt>=date)).sort((a,b)=>String(a.expiresAt||'9999').localeCompare(String(b.expiresAt||'9999')))){
  const it=(s.items||[]).find(i=>i.type===type&&i.refId===refId&&pkgLeft(s,i)>0);if(it)return {sale:s,item:it,left:pkgLeft(s,it)}}return null}
function pkgCanManage(){return ['owner','manager'].includes(actorRole())}

function pkgModalAB(id){
 const t=tenant();if(!pkgCanManage())return toast('Sem permissão para gerenciar pacotes.');
 const p=id?t.packages.find(x=>x.id===id):null;let items=JSON.parse(JSON.stringify(pkgItemsOf(p))),photo=p?.photo||'';
 const yn=(id,v)=>`<select id="${id}"><option value="0">Não</option><option value="1" ${v?'selected':''}>Sim</option></select>`;
 openModal(`<div class="pro pkg"><div class="cmd-head pro-head">${apIcon('gift')}<b>${p?'Editar Pacote':'Novo Pacote'}</b><button type="button" class="cmd-x" aria-label="Fechar">${apIcon('x')}</button></div>
 <form id="pkgFormAB" class="pro-body pkg-body" autocomplete="off"><div class="pkg-top">
  <div class="pkg-left">
   <label><b>Nome*</b><input id="pkName" maxlength="100" value="${esc(p?.name||'')}" placeholder="Nome do Pacote"></label>
   <label><b>Observação</b><textarea id="pkObs" rows="5" maxlength="500">${esc(p?.obs||p?.description||'')}</textarea></label>
   <label><b>Imagem</b><span class="pro-file"><span id="pkPhotoName">${photo?'Imagem cadastrada':'Selecionar arquivo ...'}</span><button type="button" id="pkPhotoBtn">Procurar</button><input type="file" id="pkPhoto" accept="image/png,image/jpeg" hidden></span><small class="muted">JPG/PNG Máx. 1Mb ${photo?'· <a href="#" id="pkPhotoDel">remover</a>':''}</small></label>
  </div>
  <div class="pkg-right pro-g2">
   <label><b>Comissão pela venda <i title="Percentual pago ao profissional que vender o pacote.">${apIcon('help')}</i></b><span class="pkg-suf"><input id="pkComm" type="number" min="0" max="100" step="0.01" value="${svcHas(p?.commission)?p.commission:''}" placeholder="Comissão"><em>%</em></span></label>
   <label><b>Expiração</b><input id="pkExp" type="number" min="0" step="1" value="${svcHas(p?.validityDays)?p.validityDays:''}" placeholder="Dias para Expiração"></label>
   <label><b>Gera Pontos <i title="Se Sim, o cliente ganha pontos no Clube de Clientes ao comprar (1 ponto por real).">${apIcon('help')}</i></b>${yn('pkPoints',p?.points)}</label>
   <label><b>Disponível no app</b>${yn('pkApp',p?.availableApp)}</label>
   <label><b>Disponível p/ Pagamento Online? <i title="Marca o pacote para venda com pagamento online.">${apIcon('help')}</i></b>${yn('pkOnline',p?.onlinePay)}</label>
   <label><b>Quantidade máxima de Parcelas</b><select id="pkParc">${Array.from({length:12},(_,i)=>`<option ${Number(p?.maxInstallments||1)===i+1?'selected':''}>${i+1}</option>`).join('')}</select></label>
  </div></div>
  <img class="pro-photo" id="pkPhotoPrev" ${photo?`src="${esc(photo)}"`:'hidden'} alt="">
  <div class="pkg-items">
   <div class="pkg-addrow"><button type="button" class="pkg-addbtn" id="pkAdd">${apIcon('plus')}Adicionar</button></div>
   <div class="pkg-builder">
    <label><b>Tipo:</b><select id="pkType"><option value="">Tipo</option><option value="service">Serviço</option><option value="product">Produto</option></select></label>
    <label class="pkg-wide"><b>Item:</b><select id="pkItem"><option value=""></option></select></label>
    <label><b>Qtd de sessões para o uso:</b><input id="pkSess" type="number" min="1" step="1"></label>
    <label><b>Valor:</b><input id="pkVal" type="number" min="0" step="0.01" placeholder="Valor"></label>
   </div>
   <div id="pkList"></div>
  </div>
  <div class="pkg-foot"><span>Total: <b id="pkTotal">R$ 0,00</b></span><button type="button" class="pro-savebtn" id="pkSave">Salvar</button></div>
 </form></div>`);
 $('#modal .modal-card')?.classList.add('cmd-card','pro-card','pkg-card');
 $('.pkg .cmd-x').onclick=closeModal;
 const fillItems=()=>{const ty=$('#pkType').value,list=ty==='product'?t.products.filter(x=>x.active!==false):ty==='service'?t.services.filter(x=>x.active!==false):[];
  $('#pkItem').innerHTML='<option value=""></option>'+list.map(x=>`<option value="${x.id}" data-price="${Number(x.price||0)}">${esc(x.name)}</option>`).join('');$('#pkVal').value='';$('#pkSess').value=''};
 const suggest=()=>{const op=$('#pkItem').selectedOptions[0],n=Math.max(1,Number($('#pkSess').value||1));if(op?.value){if(!$('#pkSess').value)$('#pkSess').value='1';$('#pkVal').value=(Number(op.dataset.price||0)*n).toFixed(2)}};
 $('#pkType').onchange=fillItems;$('#pkItem').onchange=suggest;$('#pkSess').oninput=suggest;
 const draw=()=>{$('#pkTotal').textContent=fmtBRL(items.reduce((n,i)=>n+Number(i.price||0),0));
  $('#pkList').innerHTML=items.length?`<table class="svc-table"><thead><tr><th>Tipo</th><th>Item</th><th>Sessões</th><th>Valor</th><th></th></tr></thead><tbody>${items.map((i,k)=>`<tr><td>${i.type==='product'?'Produto':'Serviço'}</td><td>${esc(pkgRefName(i.type,i.refId))}</td><td>${Number(i.sessions)}</td><td>${fmtBRL(i.price)}</td><td class="svc-acts"><button type="button" class="svc-rm" data-pk-rm="${k}" title="Remover">${apIcon('trash')}</button></td></tr>`).join('')}</tbody></table>`:'';
  $$('[data-pk-rm]').forEach(b=>b.onclick=()=>{items.splice(Number(b.dataset.pkRm),1);draw()})};
 $('#pkAdd').onclick=()=>{const ty=$('#pkType').value,ref=$('#pkItem').value,n=Math.floor(Number($('#pkSess').value||0)),v=$('#pkVal').value;
  if(!ty)return toast('Escolha o tipo (Serviço ou Produto).');if(!ref)return toast('Escolha o item.');if(!(n>=1))return toast('Informe a quantidade de sessões.');if(v===''||Number(v)<0)return toast('Informe o valor.');
  const ex=items.find(i=>i.type===ty&&i.refId===ref);if(ex){ex.sessions=n;ex.price=Number(v)}else items.push({id:uid(),type:ty,refId:ref,sessions:n,price:Number(v)});
  $('#pkType').value='';fillItems();draw()};
 $('#pkPhotoBtn').onclick=()=>$('#pkPhoto').click();
 $('#pkPhoto').onchange=async e=>{try{photo=await proResizePhoto(e.target.files[0]);$('#pkPhotoName').textContent=e.target.files[0]?.name||'Imagem';const im=$('#pkPhotoPrev');im.src=photo;im.hidden=false}catch(err){toast(err.message)}};
 $('#pkPhotoDel')?.addEventListener('click',e=>{e.preventDefault();photo='';$('#pkPhotoName').textContent='Selecionar arquivo ...';$('#pkPhotoPrev').hidden=true});
 draw();
 $('#pkSave').onclick=()=>{const name=$('#pkName').value.trim();if(!name){$('#pkName').focus();return toast('Informe o nome do pacote.')}
  if(!items.length)return toast('Adicione pelo menos um serviço ou produto ao pacote.');
  if(t.packages.some(x=>x.id!==p?.id&&String(x.name||'').trim().toLowerCase()===name.toLowerCase()))return toast('Já existe um pacote com esse nome.');
  const comm=$('#pkComm').value,exp=$('#pkExp').value;
  const d={name,obs:$('#pkObs').value.trim(),photo,commission:comm===''?'':Math.min(100,Math.max(0,Number(comm))),validityDays:exp===''?'':Math.max(0,Math.floor(Number(exp))),points:$('#pkPoints').value==='1',availableApp:$('#pkApp').value==='1',onlinePay:$('#pkOnline').value==='1',maxInstallments:Number($('#pkParc').value||1),
   items,price:items.reduce((n,i)=>n+Number(i.price||0),0),serviceIds:[...new Set(items.filter(i=>i.type==='service').map(i=>i.refId))],updatedAt:new Date().toISOString(),updatedBy:actor().name};
  if(p)Object.assign(p,d);else t.packages.push({id:uid(),...d,active:true,createdAt:new Date().toISOString()});
  saveAccount();closeModal();toast(p?'Pacote atualizado com sucesso.':'Pacote cadastrado com sucesso.');if(state.route==='pacotes')renderPackages()};
}

function pkgRenderMeus(){const t=tenant();state.pkgFilter=state.pkgFilter||'todos';
 apListPage({key:'pacotes',title:'Meus Pacotes',addLabel:'Pacote',onAdd:()=>packageModal(),
  banner:`<p class="apl-note">Aqui você pode adicionar e/ou editar os pacotes.</p><div class="pkg-filter"><label><b>Filtro</b><select id="pkgFilter"><option value="todos">Todos</option><option value="ativos" ${state.pkgFilter==='ativos'?'selected':''}>Disponíveis</option><option value="inativos" ${state.pkgFilter==='inativos'?'selected':''}>Indisponíveis</option></select></label><button type="button" class="cl-btn green" id="pkgFilterGo">${apIcon('search')}Filtrar</button></div>`,
  items:()=>[...(t.packages||[])].filter(p=>state.pkgFilter==='ativos'?p.active!==false:state.pkgFilter==='inativos'?p.active===false:true).sort((a,b)=>String(b.createdAt||'').localeCompare(String(a.createdAt||''))),
  text:p=>`${p.name||''} ${p.obs||''}`,
  cols:[{h:'Descrição',v:p=>esc(String(p.name||'').toUpperCase()),csv:p=>p.name},
   {h:'Valor Total',v:p=>fmtBRL(pkgTotal(p)),csv:p=>pkgTotal(p).toFixed(2).replace('.',',')},
   {h:'Data',v:p=>pkgDT(p.createdAt),csv:p=>pkgDT(p.createdAt)},
   {h:'Disponível',v:p=>`<button type="button" class="pkg-badge ${p.active!==false?'on':''}" data-pkg-web="${p.id}" title="Disponível para venda no sistema (clique para alterar)">${apIcon('gauge')}Web</button><button type="button" class="pkg-badge ${p.availableApp?'on':''}" data-pkg-app="${p.id}" title="Disponível no app (clique para alterar)">${apIcon('bolt')}App</button>`,csv:p=>`Web: ${p.active!==false?'Sim':'Não'} · App: ${p.availableApp?'Sim':'Não'}`},
   {h:'Comissão pela Venda',v:p=>`<span class="pkg-pill">${svcHas(p.commission)&&Number(p.commission)>0?`Sim · ${Number(p.commission)}%`:'Não'}</span>`,csv:p=>svcHas(p.commission)&&Number(p.commission)>0?p.commission+'%':'Não'}],
  actions:p=>`<button class="cl-b edit" data-pkg-ed="${p.id}">Editar ${apIcon('pen')}</button><button class="cl-b del" data-pkg-del="${p.id}">Excluir ${apIcon('trash')}</button>`,
  empty:()=>'Crie pacotes de serviços e produtos para vender aos clientes.',
  extraBind:()=>{$('#pkgFilterGo').onclick=()=>{state.pkgFilter=$('#pkgFilter').value;renderPackages()}},
  bind:draw=>{
   $$('[data-pkg-ed]').forEach(b=>b.onclick=()=>packageModal(b.dataset.pkgEd));
   $$('[data-pkg-web]').forEach(b=>b.onclick=()=>{const p=t.packages.find(x=>x.id===b.dataset.pkgWeb);if(!p)return;p.active=p.active===false;saveAccount();toast(p.active?'Pacote disponível para venda.':'Pacote indisponível para venda.');draw()});
   $$('[data-pkg-app]').forEach(b=>b.onclick=()=>{const p=t.packages.find(x=>x.id===b.dataset.pkgApp);if(!p)return;p.availableApp=!p.availableApp;saveAccount();draw()});
   $$('[data-pkg-del]').forEach(b=>b.onclick=()=>{const p=t.packages.find(x=>x.id===b.dataset.pkgDel);if(!p)return;
    if((t.packageSales||[]).some(s=>s.packageId===p.id)||(t.orders||[]).some(o=>(o.items||[]).some(i=>i.packageId===p.id)))return toast('Este pacote já foi vendido. Deixe o "Web" desligado em vez de excluir.');
    if(!confirm(`Excluir o pacote ${p.name}?`))return;t.packages=t.packages.filter(x=>x.id!==p.id);saveAccount();toast('Pacote excluído.');draw()})}})}

function pkgRenderVendas(){const t=tenant();
 const used=s=>(s.items||[]).reduce((n,i)=>n+Math.min(Number(i.sessions||0),pkgUsed(s,i.id)),0),tot=s=>(s.items||[]).reduce((n,i)=>n+Number(i.sessions||0),0);
 apListPage({key:'pkgvendas',title:'Venda de Pacotes',tabs:[{key:'vendas',label:'Vendas de Pacotes'},{key:'cancelados',label:'Pacotes Cancelados'},{key:'expirados',label:'Vendas Expiradas'}],
  addLabel:'Venda',onAdd:()=>pkgSaleModal(false),extraButtons:`<button class="cl-btn orange" id="pkgCustom">${apIcon('plus')}Venda Personalizada</button>`,
  banner:'<p class="apl-note">Aqui você pode realizar a venda de um pacote e/ou ver mais detalhes sobre as vendas. As sessões são usadas na comanda do cliente.</p>',
  items:tab=>[...(t.packageSales||[])].filter(s=>{const st=pkgSaleState(s);return tab==='cancelados'?st==='cancelled':tab==='expirados'?st==='expired':st==='active'||st==='done'}).sort((a,b)=>String(b.soldAt||'').localeCompare(String(a.soldAt||''))),
  text:s=>`${s.name||''} ${s.clientName||''}`,
  cols:[{h:'Descrição',v:s=>`${esc(String(s.name||'').toUpperCase())}${pkgSaleState(s)==='done'?' <span class="pkg-pill">Concluído</span>':''}`,csv:s=>s.name},
   {h:'Cliente',v:s=>esc(s.clientName||'-'),csv:s=>s.clientName},
   {h:'Data',v:s=>pkgDT(s.soldAt),csv:s=>pkgDT(s.soldAt)},
   {h:'Valor',v:s=>fmtBRL(s.price),csv:s=>Number(s.price||0).toFixed(2).replace('.',',')},
   {h:'Sessões',v:s=>`${used(s)}/${tot(s)}`,csv:s=>`${used(s)}/${tot(s)}`},
   {h:'Expiração',v:s=>s.expiresAt?fmtDate(s.expiresAt):'Sem expiração',csv:s=>s.expiresAt||''}],
  actions:s=>`<button class="cl-b view" data-pkg-ver="${s.id}">Ver ${apIcon('search')}</button>`,
  empty:tab=>tab==='vendas'?'Clique em + Venda para vender um pacote.':'',
  extraBind:()=>{$('#pkgCustom').onclick=()=>pkgSaleModal(true)},
  bind:()=>{$$('[data-pkg-ver]').forEach(b=>b.onclick=()=>pkgSaleView(b.dataset.pkgVer))}})}

function pkgSaleModal(custom,preClientId){
 const t=tenant();if(!pkgCanManage())return toast('Sem permissão para vender pacotes.');
 const pkgs=t.packages.filter(p=>p.active!==false&&pkgItemsOf(p).length),pros=t.professionals.filter(p=>p.active!==false);
 if(!custom&&!pkgs.length)return toast('Cadastre um pacote em Meus Pacotes primeiro (ou use Venda Personalizada).');
 const st={clientId:preClientId||'',lines:[],pays:[{method:'',brand:'',amount:'',parc:1}],custom:[]};
 const cli=t.clients.find(c=>c.id===st.clientId);
 openModal(`<div class="pro pkg"><div class="cmd-head pro-head">${apIcon('gift')}<b>${custom?'Venda Personalizada':'Nova Venda'}</b><button type="button" class="cmd-x" aria-label="Fechar">${apIcon('x')}</button></div>
 <div class="pro-body pkg-body"><div class="pkg-sale-top">
  <label class="pkg-cli"><b>Cliente</b><input id="psClientQ" value="${esc(cli?.name||'')}" placeholder="Selecione o Cliente (nome ou 4 últimos dígitos)" autocomplete="off"><div class="pkg-drop" id="psClientList" hidden></div></label>
  ${custom?'':`<label><b>Pacote</b><select id="psPkg"><option value="">Selecione o Pacote</option>${pkgs.map(p=>`<option value="${p.id}">${esc(p.name)} · ${fmtBRL(pkgTotal(p))}</option>`).join('')}</select></label><button type="button" class="pkg-bigadd" id="psAdd">${apIcon('plus')}Adicionar</button>`}
 </div>
 ${custom?`<div class="pkg-custom"><div class="pro-g2"><label><b>Descrição*</b><input id="pcName" maxlength="100" placeholder="Ex: Pacote 4 cortes"></label><label><b>Expiração (dias)</b><input id="pcExp" type="number" min="0" step="1" placeholder="Sem expiração"></label></div>
  <div class="pkg-builder"><label><b>Tipo:</b><select id="pkType"><option value="service">Serviço</option><option value="product">Produto</option></select></label><label class="pkg-wide"><b>Item:</b><select id="pkItem"></select></label><label><b>Qtd de sessões:</b><input id="pkSess" type="number" min="1" step="1" value="1"></label><label><b>Valor:</b><input id="pkVal" type="number" min="0" step="0.01"></label><button type="button" class="pkg-addbtn" id="pcAdd">${apIcon('plus')}Item</button></div></div>`:''}
 <div id="psLines"></div>
 <div class="pkg-pay"><div class="pkg-payhead"><b>Pagamento</b><b>Bandeira</b><b>Valor</b><b>Parcelado</b><span></span></div><div id="psPays"></div>
  <div class="pkg-paybtn"><button type="button" class="pkg-bigadd" id="psAddPay">${apIcon('plus')}Forma de Pagamento</button></div>
  <label class="pkg-seller" id="psSellerWrap" hidden><b>Profissional que vendeu (comissão)</b><select id="psSeller"><option value="">Selecione</option>${pros.map(p=>`<option value="${p.id}" ${actor().professionalId===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}</select></label></div>
 <div class="pkg-resumo"><div class="pkg-resumo-h">Resumo - Valor</div><table><thead><tr><th>Pacote</th><th>Valor</th></tr></thead><tbody id="psResumo"></tbody></table></div>
 <button type="button" class="pkg-buy" id="psBuy" disabled>Comprar</button>
 </div></div>`);
 $('#modal .modal-card')?.classList.add('cmd-card','pro-card','pkg-card');
 $('.pkg .cmd-x').onclick=closeModal;
 // cliente
 const q=$('#psClientQ'),drop=$('#psClientList');
 q.oninput=()=>{st.clientId='';const list=cmdClientSearch(t,q.value).slice(0,8);drop.hidden=!q.value.trim();drop.innerHTML=list.length?list.map(c=>`<button type="button" data-pick="${c.id}"><b>${esc(c.name)}</b><small>${esc(c.phone||'')}</small></button>`).join(''):'<p>Nenhum cliente encontrado.</p>';
  $$('#psClientList [data-pick]').forEach(b=>b.onclick=()=>{const c=t.clients.find(x=>x.id===b.dataset.pick);st.clientId=c.id;q.value=c.name;drop.hidden=true;refresh()});refresh()};
 q.onblur=()=>setTimeout(()=>{drop.hidden=true},200);
 const maxParc=()=>Math.max(1,...st.lines.map(l=>Number(l.maxInstallments||12)),1);
 const total=()=>st.lines.reduce((n,l)=>n+Number(l.price||0),0),comm=()=>st.lines.reduce((n,l)=>n+Number(l.price||0)*Number(l.commission||0)/100,0);
 const paid=()=>st.pays.reduce((n,r)=>n+Number(r.amount||0),0);
 const drawLines=()=>{$('#psLines').innerHTML=`<table class="svc-table pkg-lines"><thead><tr><th>Descrição</th><th>Valor</th><th>Obs</th><th>Expiração</th><th></th></tr></thead><tbody>${st.lines.length?st.lines.map((l,k)=>`<tr><td><b>${esc(l.name)}</b><br><small class="muted">${l.items.map(i=>`${Number(i.sessions)}x ${esc(pkgRefName(i.type,i.refId))}`).join(' · ')}</small></td><td>${fmtBRL(l.price)}</td><td>${esc(l.obs||'')}</td><td>${l.validityDays?`${l.validityDays} dias (${fmtDate(addDaysISO(todayISO(),Number(l.validityDays)))})`:'Sem expiração'}</td><td class="svc-acts"><button type="button" class="svc-rm" data-ps-rm="${k}" title="Remover">${apIcon('trash')}</button></td></tr>`).join(''):'<tr><td colspan="5" class="pkg-none">Nenhum registro encontrado</td></tr>'}</tbody></table>`;
  $$('[data-ps-rm]').forEach(b=>b.onclick=()=>{st.lines.splice(Number(b.dataset.psRm),1);drawLines();refresh()})};
 const drawPays=()=>{const mp=maxParc();$('#psPays').innerHTML=st.pays.map((r,i)=>`<div class="pkg-prow" data-prow="${i}"><select class="ps-pm"><option value="">Tipo de Pagamento</option>${CMD_PAY_METHODS.map(m=>`<option ${r.method===m?'selected':''}>${m}</option>`).join('')}</select>
  <select class="ps-pb" ${payIsCard(r.method)?'':'disabled'}><option value="">Sem Bandeira</option>${(typeof tpBrandsFor==='function'?tpBrandsFor(r.method):CMD_BRANDS).map(m=>`<option ${r.brand===m?'selected':''}>${m}</option>`).join('')}</select>
  <input class="ps-pv" type="number" min="0" step="0.01" value="${r.amount===''?'':Number(r.amount).toFixed(2)}" placeholder="0">
  <select class="ps-pp" ${payIsCredit(r.method)?'':'disabled'}><option value="1">Não</option>${Array.from({length:mp-1},(_,k)=>`<option value="${k+2}" ${Number(r.parc)===k+2?'selected':''}>${k+2}x</option>`).join('')}</select>
  ${i>0?`<button type="button" class="svc-rm ps-del" title="Remover">${apIcon('trash')}</button>`:'<span></span>'}</div>`).join('');
  $$('#psPays .pkg-prow').forEach(row=>{const i=Number(row.dataset.prow),r=st.pays[i];
   row.querySelector('.ps-pm').onchange=e=>{r.method=e.target.value;if(!payIsCard(r.method))r.brand='';if(!payIsCredit(r.method))r.parc=1;if(r.amount===''){const f=Math.max(0,total()-paid());if(f>0)r.amount=Math.round(f*100)/100}drawPays();refresh()};
   row.querySelector('.ps-pb').onchange=e=>{r.brand=e.target.value};row.querySelector('.ps-pp').onchange=e=>{r.parc=Number(e.target.value)};
   row.querySelector('.ps-pv').oninput=e=>{r.amount=e.target.value===''?'':Number(e.target.value);refresh()};
   row.querySelector('.ps-del')?.addEventListener('click',()=>{st.pays.splice(i,1);drawPays();refresh()})})};
 const refresh=()=>{const tt=total(),cc=comm(),pp=paid(),miss=Math.round((tt-pp)*100)/100;
  $('#psSellerWrap').hidden=!(cc>0);
  $('#psResumo').innerHTML=`${st.lines.map(l=>`<tr><td>${esc(l.name)}</td><td>${fmtBRL(l.price)}</td></tr>`).join('')}<tr class="pkg-sum"><td>Valor Total:</td><td>${fmtBRL(tt)}</td></tr><tr class="pkg-sum"><td>Total de Comissões:</td><td>${fmtBRL(cc)}</td></tr>${st.lines.length&&tt>0?`<tr class="pkg-sum ${miss>0.004?'miss':''}"><td>${miss>0.004?'Falta receber:':miss<-0.004?'Troco:':'Pago:'}</td><td>${fmtBRL(Math.abs(miss)>0.004?Math.abs(miss):pp)}</td></tr>`:''}`;
  $('#psBuy').disabled=!st.lines.length||!st.clientId};
 if(!custom)$('#psAdd').onclick=()=>{const p=pkgs.find(x=>x.id===$('#psPkg').value);if(!p)return toast('Selecione o pacote.');
  st.lines.push({packageId:p.id,name:p.name,obs:p.obs||'',price:pkgTotal(p),commission:Number(p.commission||0),validityDays:Number(p.validityDays||0),points:!!p.points,maxInstallments:Number(p.maxInstallments||1),items:JSON.parse(JSON.stringify(pkgItemsOf(p)))});
  $('#psPkg').value='';if(st.pays.length===1&&st.pays[0].amount===''&&st.pays[0].method==='')st.pays[0].amount='';drawLines();drawPays();refresh()};
 if(custom){const fillI=()=>{const ty=$('#pkType').value,list=(ty==='product'?t.products:t.services).filter(x=>x.active!==false);$('#pkItem').innerHTML=list.map(x=>`<option value="${x.id}" data-price="${Number(x.price||0)}">${esc(x.name)}</option>`).join('');sug()},
   sug=()=>{const op=$('#pkItem').selectedOptions[0];$('#pkVal').value=op?(Number(op.dataset.price||0)*Math.max(1,Number($('#pkSess').value||1))).toFixed(2):''};
  $('#pkType').onchange=fillI;$('#pkItem').onchange=sug;$('#pkSess').oninput=sug;fillI();
  $('#pcAdd').onclick=()=>{const name=$('#pcName').value.trim(),ty=$('#pkType').value,ref=$('#pkItem').value,n=Math.floor(Number($('#pkSess').value||0)),v=Number($('#pkVal').value||0);
   if(!name){$('#pcName').focus();return toast('Informe a descrição da venda personalizada.')}if(!ref)return toast('Escolha o item.');if(!(n>=1))return toast('Informe a quantidade de sessões.');
   let l=st.lines[0];if(!l){l={packageId:'',custom:true,name,obs:'Venda personalizada',price:0,commission:0,validityDays:0,points:false,maxInstallments:12,items:[]};st.lines.push(l)}
   l.name=name;l.validityDays=Math.max(0,Math.floor(Number($('#pcExp').value||0)));const ex=l.items.find(i=>i.type===ty&&i.refId===ref);if(ex){ex.sessions=n;ex.price=v}else l.items.push({id:uid(),type:ty,refId:ref,sessions:n,price:v});
   l.price=l.items.reduce((m,i)=>m+Number(i.price||0),0);drawLines();drawPays();refresh()};
  ['#pcName','#pcExp'].forEach(s=>$(s).addEventListener('input',()=>{const l=st.lines[0];if(!l)return;l.name=$('#pcName').value.trim()||l.name;l.validityDays=Math.max(0,Math.floor(Number($('#pcExp').value||0)));drawLines();refresh()}))}
 $('#psAddPay').onclick=()=>{const f=Math.max(0,Math.round((total()-paid())*100)/100);st.pays.push({method:'',brand:'',amount:f>0?f:'',parc:1});drawPays();refresh()};
 drawLines();drawPays();refresh();
 $('#psBuy').onclick=()=>{if(!st.clientId)return toast('Selecione o cliente.');if(!st.lines.length)return toast('Adicione um pacote.');
  const tt=Math.round(total()*100)/100,pays=st.pays.filter(r=>Number(r.amount||0)>0);
  if(pays.some(r=>!r.method))return toast('Escolha o tipo de pagamento.');
  if(pays.some(r=>payIsCredit(r.method)&&!r.brand)||pays.some(r=>payIsDebit(r.method)&&!r.brand))return toast('Escolha a bandeira do cartão.');
  const pp=Math.round(pays.reduce((n,r)=>n+Number(r.amount),0)*100)/100,cashPaid=pays.filter(r=>payIsCash(r.method)).reduce((n,r)=>n+Number(r.amount),0),change=Math.max(0,Math.round((pp-tt)*100)/100);
  if(pp<tt-0.004)return toast(`Falta receber ${fmtBRL(tt-pp)}.`);if(change>0&&change>cashPaid+0.004)return toast('O valor pago passou do total. Só o dinheiro pode gerar troco.');
  const cc=comm(),seller=$('#psSeller').value;if(cc>0&&!seller)return toast('Escolha o profissional que vendeu (comissão).');
  if(tt>0&&!requireOpenCash())return;
  const c=t.clients.find(x=>x.id===st.clientId),now=new Date().toISOString(),today=todayISO(),purchaseId=uid(),sellerPro=t.professionals.find(p=>p.id===seller);
  const parts=pays.map(r=>({method:r.method,brand:r.brand||'',installments:Number(r.parc||1),amount:Number(r.amount)}));if(change>0){const d=parts.find(r=>payIsCash(r.method));d.amount=Math.round((d.amount-change)*100)/100}
  t.packageSales=t.packageSales||[];
  st.lines.forEach(l=>{t.packageSales.push({id:uid(),purchaseId,packageId:l.packageId||'',custom:!!l.custom,name:l.name,obs:l.obs||'',clientId:c.id,clientName:c.name,clientPhone:c.phone||'',price:Number(l.price||0),
   commissionRate:Number(l.commission||0),commissionAmount:Math.round(Number(l.price||0)*Number(l.commission||0))/100,professionalId:seller||'',professionalName:sellerPro?.name||'',
   items:l.items.map(i=>({id:i.id||uid(),type:i.type,refId:i.refId,name:pkgRefName(i.type,i.refId),sessions:Number(i.sessions||1),price:Number(i.price||0)})),
   soldAt:now,date:today,expiresAt:l.validityDays?addDaysISO(today,Number(l.validityDays)):'',status:'active',payments:parts,purchaseTotal:tt,changeGiven:change,soldBy:actor().name,soldByRole:actorRole()});
   if(l.points&&Number(l.price)>0)(t.loyaltyTransactions=t.loyaltyTransactions||[]).push({id:uid(),clientId:c.id,points:Math.floor(Number(l.price)),reason:`Compra do pacote ${l.name}`,date:today,createdBy:actor().name})});
  const label=r=>`${r.method}${r.brand?' '+r.brand:''}${r.installments>1?` ${r.installments}x`:''}`,names=st.lines.map(l=>l.name).join(', ');
  parts.filter(r=>r.amount>0).forEach((r,k,arr)=>t.cash.push({id:uid(),packagePurchaseId:purchaseId,type:'entry',description:`Venda de pacote · ${names} · ${c.name}${arr.length>1?` · Parte ${k+1}/${arr.length}`:''}`,amount:r.amount,date:today,category:'Pacote',method:label(r),createdBy:actor().name,createdByRole:actorRole(),createdAt:now}));
  saveAccount();closeModal();toast(change>0?`Pacote vendido. Troco: ${fmtBRL(change)}.`:'Pacote vendido com sucesso.');
  state.pkgView='vendas';if(state.route==='pacotes')renderPackages()};
}

function pkgSaleView(id){
 const t=tenant(),s=(t.packageSales||[]).find(x=>x.id===id);if(!s)return;const stt=pkgSaleState(s);
 const lbl={active:'Ativo',done:'Concluído',cancelled:'Cancelado',expired:'Expirado'}[stt];
 const uses=[];(t.orders||[]).forEach(o=>(o.items||[]).filter(i=>i.packageSaleId===s.id).forEach(i=>uses.push({o,i})));
 openModal(`<div class="pro pkg"><div class="cmd-head pro-head">${apIcon('gift')}<b>${esc(s.name)}</b><button type="button" class="cmd-x" aria-label="Fechar">${apIcon('x')}</button></div>
 <div class="pro-body pkg-body">
  <div class="pkg-info"><span><b>Cliente</b>${esc(s.clientName||'-')}</span><span><b>Data da venda</b>${pkgDT(s.soldAt)}</span><span><b>Expiração</b>${s.expiresAt?fmtDate(s.expiresAt):'Sem expiração'}</span><span><b>Situação</b><em class="pkg-st ${stt}">${lbl}</em></span><span><b>Valor</b>${fmtBRL(s.price)}</span><span><b>Vendido por</b>${esc(s.soldBy||'-')}${s.professionalName?` · comissão ${esc(s.professionalName)} ${fmtBRL(s.commissionAmount)}`:''}</span></div>
  <table class="svc-table"><thead><tr><th>Tipo</th><th>Item</th><th>Sessões</th><th>Usadas</th><th>Restantes</th></tr></thead><tbody>${(s.items||[]).map(i=>{const u=Math.min(Number(i.sessions),pkgUsed(s,i.id));return `<tr><td>${i.type==='product'?'Produto':'Serviço'}</td><td>${esc(i.name||pkgRefName(i.type,i.refId))}</td><td>${Number(i.sessions)}</td><td>${u}</td><td><b>${Math.max(0,Number(i.sessions)-u)}</b></td></tr>`}).join('')}</tbody></table>
  <b>Pagamento</b><table class="svc-table"><tbody>${(s.payments||[]).length?(s.payments||[]).map(r=>`<tr><td>${esc(r.method)}${r.brand?' '+esc(r.brand):''}${r.installments>1?` ${r.installments}x`:''}</td><td>${fmtBRL(r.amount)}</td></tr>`).join(''):'<tr><td class="pkg-none">Sem pagamento</td></tr>'}${s.purchaseTotal>s.price+0.004?`<tr><td colspan="2" class="muted">Pagamento único da compra de ${fmtBRL(s.purchaseTotal)} (mais de um pacote).</td></tr>`:''}</tbody></table>
  <b>Uso nas comandas</b><table class="svc-table"><tbody>${uses.length?uses.map(({o,i})=>`<tr><td>Comanda #${typeof cmdPad==='function'?cmdPad(o.number):o.number}</td><td>${fmtDate(o.date||'')}</td><td>${Number(i.qty)}x ${esc(i.name)}</td><td>${o.status==='closed'?'Fechada':'Aberta'}</td></tr>`).join(''):'<tr><td class="pkg-none">Nenhuma sessão usada ainda.</td></tr>'}</tbody></table>
  ${s.status==='cancelled'?`<p class="svc-warn"><b>Cancelado</b> em ${pkgDT(s.cancelledAt)} por ${esc(s.cancelledBy||'-')}: ${esc(s.cancelReason||'')}${s.refundAmount?` · estorno ${fmtBRL(s.refundAmount)}`:''}</p>`:''}
  <div class="pkg-foot">${s.status!=='cancelled'&&pkgCanManage()?`<button type="button" class="pkg-cancel" id="pvCancel">${apIcon('x')}Cancelar venda</button>`:'<span></span>'}<button type="button" class="pro-savebtn" id="pvClose">Fechar</button></div>
 </div></div>`);
 $('#modal .modal-card')?.classList.add('cmd-card','pro-card','pkg-card');
 $('.pkg .cmd-x').onclick=closeModal;$('#pvClose').onclick=closeModal;
 $('#pvCancel')?.addEventListener('click',()=>{
  if(uses.some(u=>u.o.status!=='closed'&&u.o.status!=='cancelled'))return toast('Existe comanda aberta usando este pacote. Remova o item ou feche a comanda antes.');
  $('#pkgCancelDlg')?.remove();
  document.body.insertAdjacentHTML('beforeend',`<div class="cmd-dlg-back" id="pkgCancelDlg"><div class="cmd-dlg"><button type="button" class="cmd-dlg-x" aria-label="Fechar">${apIcon('x')}</button><h3>Cancelar venda do pacote</h3>
   <label class="cmd-f">Motivo*<input id="pcReason" maxlength="200" placeholder="Motivo do cancelamento"></label>
   <label class="cmd-f">Valor a devolver ao cliente (estorno no caixa)<input id="pcRefund" type="number" min="0" step="0.01" value="0"></label>
   <label class="cmd-f">Forma de devolução<select id="pcRefundM">${CMD_PAY_METHODS.map(m=>`<option>${m}</option>`).join('')}</select></label>
   <div class="cmd-dlg-foot"><button type="button" class="cmd-dlg-save" id="pcOk">Confirmar cancelamento</button></div></div></div>`);
  const dlg=$('#pkgCancelDlg');dlg.querySelector('.cmd-dlg-x').onclick=()=>dlg.remove();
  $('#pcOk').onclick=()=>{const r=$('#pcReason').value.trim(),ref=Math.max(0,Number($('#pcRefund').value||0));if(r.length<3)return toast('Informe o motivo do cancelamento.');if(ref>Number(s.price)+0.004)return toast('O estorno não pode passar do valor do pacote.');
   if(ref>0&&!requireOpenCash())return;
   s.status='cancelled';s.cancelReason=r;s.cancelledAt=new Date().toISOString();s.cancelledBy=actor().name;s.refundAmount=ref;
   if(ref>0)t.cash.push({id:uid(),packageSaleId:s.id,type:'expense',description:`Estorno de pacote · ${s.name} · ${s.clientName}`,amount:ref,date:todayISO(),category:'Estorno de pacote',method:$('#pcRefundM').value,createdBy:actor().name,createdByRole:actorRole(),createdAt:s.cancelledAt});
   saveAccount();dlg.remove();closeModal();toast('Venda do pacote cancelada.');if(state.route==='pacotes')renderPackages()}});
}

if(!window._pkgABWrapped){window._pkgABWrapped=true;
 packageModal=pkgModalAB;
 renderPackages=function(){if(!pkgCanManage())return routeTo('dashboard');(tenant().packageSales=tenant().packageSales||[]);return state.pkgView==='vendas'?pkgRenderVendas():pkgRenderMeus()};
 AP_MENU_ACTS.vendaPacotes={can:()=>canRoute('pacotes'),active:()=>state.route==='pacotes'&&state.pkgView==='vendas',run:()=>{state.pkgView='vendas';window._apNavUserToggled=false;routeTo('pacotes')}};
 // comanda aberta pelo agendamento: usa a sessão do pacote do cliente
 if(typeof createQuickOrderFromAppointment==='function'){const baseQ2=createQuickOrderFromAppointment;createQuickOrderFromAppointment=function(apptId){const had=typeof appointmentOrderFor==='function'?appointmentOrderFor(apptId):null,o=baseQ2.apply(this,arguments);
  if(o&&!had){const it=(o.items||[]).find(i=>i.serviceId&&!i.packageSaleId);const pk=it&&pkgFind(o,'service',it.serviceId);if(pk){it.listPrice=Number(it.listPrice||it.unitPrice||0);it.unitPrice=0;it.packageSaleId=pk.sale.id;it.packageItemId=pk.item.id;it.packageName=pk.sale.name}}return o}}
}

// ===== Tipos (Categorias, Pagamento, Bandeiras, Despesas, Receitas, Fornecedores) =====
const TP_PAY_DEFAULT=[['Dinheiro','nao'],['Pix','nao'],['Débito','debito'],['Crédito','credito'],['Transferência','nao']];
const TP_BRAND_DEFAULT=['Visa','Mastercard','Elo','Hipercard','American Express','Outra'];
const TP_EXP_KINDS=['Administrativa','Operacional','Pessoal','Financeira','Comercial'];
const TP_INC_KINDS=['Administrativa','Operacional','Financeira','Comercial'];
function tpArr(k){const t=tenant();if(!Array.isArray(t[k]))t[k]=[];return t[k]}
function tpSeed(){const t=tenant();let ch=false;
 if(!tpArr('paymentTypes').length){TP_PAY_DEFAULT.forEach(([n,c],i)=>t.paymentTypes.push({id:uid(),name:n,card:c,points:1,show:true,order:i}));ch=true}
 if(!tpArr('cardBrands').length){TP_BRAND_DEFAULT.forEach((n,i)=>t.cardBrands.push({id:uid(),name:n,active:true,order:i}));ch=true}
 return ch}
function payTypeOf(m){const s=String(m||'').trim().toLowerCase();return (tenant()?.paymentTypes||[]).find(x=>String(x.name||'').trim().toLowerCase()===s)}
function payIsCredit(m){const x=payTypeOf(m);return x?x.card==='credito':m==='Crédito'}
function payIsDebit(m){const x=payTypeOf(m);return x?x.card==='debito':m==='Débito'}
function payIsCard(m){return payIsCredit(m)||payIsDebit(m)}
function payIsCash(m){const x=payTypeOf(m);return x?(x.card==='nao'&&/dinheiro|esp[ée]cie/i.test(x.name)):m==='Dinheiro'}
function payRefresh(){const t=tenant();if(!t)return;
 const pays=(t.paymentTypes||[]).filter(x=>x.show!==false).sort((a,b)=>(a.order??0)-(b.order??0)||String(a.name).localeCompare(String(b.name))).map(x=>x.name);if(pays.length)CMD_PAY_METHODS.splice(0,CMD_PAY_METHODS.length,...pays);
 const br=(t.cardBrands||[]).filter(x=>x.active!==false).map(x=>x.name);if(br.length)CMD_BRANDS.splice(0,CMD_BRANDS.length,...br);
 if(typeof EXPENSE_CATEGORIES!=='undefined'){for(let i=EXPENSE_CATEGORIES.length-1;i>=0;i--)if(String(EXPENSE_CATEGORIES[i][0]).startsWith('xt_'))EXPENSE_CATEGORIES.splice(i,1);
  const last=EXPENSE_CATEGORIES.length?EXPENSE_CATEGORIES.length-1:0;(t.expenseTypes||[]).slice().reverse().forEach(x=>EXPENSE_CATEGORIES.splice(last,0,['xt_'+x.id,'🏷️',x.name]))}}
function tpCanManage(){return ['owner','manager'].includes(actorRole())}
function tpNameTaken(list,name,id){const n=String(name).trim().toLowerCase();return list.some(x=>x.id!==id&&String(x.name||'').trim().toLowerCase()===n)}

// formulário padrão "Dados ..." com Cadastrar / Limpar
function tpForm({title,icon,box,fields,onSave,edit,after,bind}){
 const f=x=>{const req=x.req?'*':'',id='tp_'+x.id;
  if(x.type==='select')return `<label class="tp-f ${x.half?'':'full'}"><b>${esc(x.label)}${req}${x.help?` <i title="${esc(x.help)}">${apIcon('help')}</i>`:''}</b><span class="tp-sel">${x.prefix||''}<select id="${id}">${x.options.map(o=>`<option value="${esc(o[0])}" ${String(x.value??'')===String(o[0])?'selected':''}>${esc(o[1])}</option>`).join('')}</select>${x.clear?`<button type="button" class="tp-x" data-tp-clear="${id}" data-def="${esc(x.clear)}">X</button>`:''}</span></label>`;
  if(x.type==='check')return `<label class="tp-f full tp-chk"><b>${esc(x.label)}</b><input type="checkbox" id="${id}" ${x.value?'checked':''}></label>`;
  if(x.type==='textarea')return `<label class="tp-f full"><b>${esc(x.label)}${req}</b><textarea id="${id}" rows="3" maxlength="300" placeholder="${esc(x.ph||'')}">${esc(x.value||'')}</textarea></label>`;
  return `<label class="tp-f ${x.half?'':'full'}"><b>${esc(x.label)}${req}${x.help?` <i title="${esc(x.help)}">${apIcon('help')}</i>`:''}</b><input id="${id}" ${x.type==='number'?`type="number" min="0" step="${x.step||'1'}"`:x.type==='date'?'type="date"':`maxlength="${x.max||80}"`} value="${esc(x.value||'')}" placeholder="${esc(x.ph||x.label)}" ${x.inputmode?`inputmode="${x.inputmode}"`:''}>${x.note?`<small class="tp-note">${esc(x.note)}</small>`:''}</label>`};
 openModal(`<div class="tp"><div class="tp-head">${apIcon(icon||'plus')}<b>${esc(title)}</b><button type="button" class="cmd-x" aria-label="Fechar">${apIcon('x')}</button></div>
  <form class="tp-body" id="tpForm" autocomplete="off"><div class="tp-box"><h4>${esc(box)}</h4><div class="tp-grid">${fields.map(f).join('')}</div>
  <p class="tp-req">(*) Campos Obrigatórios.</p><div class="tp-btns"><button type="submit" class="tp-save">${edit?'Salvar':'Cadastrar'}</button><button type="button" class="tp-clear" id="tpClear">Limpar</button></div></div></form></div>`);
 $('#modal .modal-card')?.classList.add('cmd-card','tp-card');$('.tp .cmd-x').onclick=closeModal;
 $$('[data-tp-clear]').forEach(b=>b.onclick=()=>{$('#'+b.dataset.tpClear).value=b.dataset.def});
 $('#tpClear').onclick=()=>fields.forEach(x=>{const el=$('#tp_'+x.id);if(!el)return;if(x.type==='check')el.checked=!!x.def;else el.value=x.def??(x.type==='select'?x.options[0][0]:'')});
 setTimeout(()=>$('#tp_'+fields[0].id)?.focus(),40);
 $('#tpForm').onsubmit=e=>{e.preventDefault();const v={};fields.forEach(x=>{const el=$('#tp_'+x.id);v[x.id]=x.type==='check'?el.checked:String(el.value||'').trim()});
  for(const x of fields)if(x.req&&!v[x.id]){$('#tp_'+x.id).focus();return toast(`Informe ${x.label.toLowerCase()}.`)}
  if(onSave(v)!==false){saveAccount();payRefresh();closeModal();if(typeof after==='function')after();else if(state.route==='categorias')renderCategories()}};
 if(typeof bind==='function')bind();
}
// gerenciador pequeno de categorias (despesa / receita)
function tpCatManager(key,title,usedFn){const list=tpArr(key);$('#tpCatDlg')?.remove();
 document.body.insertAdjacentHTML('beforeend',`<div class="cmd-dlg-back" id="tpCatDlg"><div class="cmd-dlg tp-catdlg"><button type="button" class="cmd-dlg-x" aria-label="Fechar">${apIcon('x')}</button><h3>${esc(title)}</h3>
  <div class="tp-catadd"><input id="tpCatIn" maxlength="60" placeholder="Nova categoria"><button type="button" class="tp-save" id="tpCatAdd">${apIcon('plus')}Adicionar</button></div><div id="tpCatList"></div></div></div>`);
 const dlg=$('#tpCatDlg'),close=()=>{dlg.remove();if(state.route==='categorias')renderCategories()};dlg.querySelector('.cmd-dlg-x').onclick=close;
 const draw=()=>{$('#tpCatList').innerHTML=list.length?`<table class="svc-table"><tbody>${list.map(c=>`<tr><td>${esc(c.name)}</td><td class="svc-acts"><button type="button" class="svc-ed" data-cat-ed="${c.id}" title="Renomear">${apIcon('pen')}</button><button type="button" class="svc-rm" data-cat-rm="${c.id}" title="Excluir">${apIcon('trash')}</button></td></tr>`).join('')}</tbody></table>`:'<div class="svc-empty">Nenhuma categoria cadastrada.</div>';
  $$('[data-cat-rm]').forEach(b=>b.onclick=()=>{const c=list.find(x=>x.id===b.dataset.catRm);if(usedFn(c.id))return toast('Categoria em uso. Troque a categoria dos itens antes de excluir.');if(!confirm(`Excluir a categoria ${c.name}?`))return;list.splice(list.indexOf(c),1);saveAccount();draw()});
  $$('[data-cat-ed]').forEach(b=>b.onclick=()=>{const c=list.find(x=>x.id===b.dataset.catEd);stkAskName('Renomear categoria',c.name,v=>{if(tpNameTaken(list,v,c.id))return toast('Já existe uma categoria com esse nome.');c.name=v.toUpperCase();saveAccount();draw()})})};
 const add=()=>{const v=$('#tpCatIn').value.trim();if(!v)return toast('Informe o nome da categoria.');if(tpNameTaken(list,v))return toast('Já existe uma categoria com esse nome.');list.push({id:uid(),name:v.toUpperCase()});$('#tpCatIn').value='';saveAccount();draw()};
 $('#tpCatAdd').onclick=add;$('#tpCatIn').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();add()}};draw();setTimeout(()=>$('#tpCatIn').focus(),30)}

// --- Categorias (Profissional / Produto / Serviço)
const TP_CAT_KEYS={profissional:['professionalCategories','Profissional'],produto:['productCategories','Produto'],servico:['serviceCategories','Serviço']};
function tpCatUsed(kind,c){const t=tenant();if(kind==='servico')return t.services.some(s=>s.categoryId===c.id);if(kind==='produto')return t.products.some(p=>p.categoryId===c.id);return t.professionals.some(p=>String(p.role||'').toLowerCase()===String(c.name||'').toLowerCase())}
function tpCatModal(kind,id){const cur=kind&&id?tpArr(TP_CAT_KEYS[kind][0]).find(x=>x.id===id):null;
 tpForm({title:cur?'Editar Categoria':'Nova Categoria',icon:'mail',box:'Dados Categoria',edit:!!cur,fields:[{id:'name',label:'Descrição',req:true,value:cur?.name||'',ph:'Descrição'},{id:'kind',label:'Tipo',type:'select',req:true,value:kind||'',options:[['','Nenhuma'],['profissional','Profissional'],['produto','Produto'],['servico','Serviço']]}],
  onSave:v=>{if(!v.kind){toast('Escolha o tipo da categoria.');return false}const list=tpArr(TP_CAT_KEYS[v.kind][0]);if(tpNameTaken(list,v.name,cur&&v.kind===kind?cur.id:'')){toast('Já existe uma categoria com esse nome nesse tipo.');return false}
   if(cur&&v.kind!==kind){if(tpCatUsed(kind,cur)){toast('Categoria em uso: não dá para trocar o tipo.');return false}const old=tpArr(TP_CAT_KEYS[kind][0]);old.splice(old.indexOf(cur),1);list.push({...cur,name:v.name.toUpperCase()});toast('Categoria atualizada.');return}
   if(cur){if(kind==='profissional'){const was=cur.name;tenant().professionals.forEach(p=>{if(String(p.role||'').toLowerCase()===String(was).toLowerCase())p.role=v.name.toUpperCase()})}cur.name=v.name.toUpperCase();toast('Categoria atualizada.')}
   else{list.push({id:uid(),name:v.name.toUpperCase(),createdAt:new Date().toISOString()});toast('Categoria cadastrada.')}}})}
function tpRenderCategorias(){state.tpCatFilter=state.tpCatFilter||'';
 const rows=()=>Object.entries(TP_CAT_KEYS).filter(([k])=>!state.tpCatFilter||state.tpCatFilter===k).flatMap(([k,[key,label]])=>tpArr(key).map(c=>({...c,_k:k,_label:label})));
 apListPage({key:'tpcategorias',title:'Categorias',addLabel:'Categoria',onAdd:()=>tpCatModal(state.tpCatFilter||'',''),
  banner:`<p class="apl-note">As Categorias de Profissionais são usadas no cadastro de Profissionais (Função).<br>As Categorias de Serviços são usadas no cadastro de Serviços e nos Rankings.<br>As Categorias de Produtos são usadas no cadastro de Produtos e nos Rankings.</p><div class="pkg-filter"><label><b>Filtro</b><select id="tpCatF"><option value="">Nenhuma</option>${Object.entries(TP_CAT_KEYS).map(([k,[,l]])=>`<option value="${k}" ${state.tpCatFilter===k?'selected':''}>${l}</option>`).join('')}</select></label><button type="button" class="cl-btn blue" id="tpCatGo">${apIcon('search')}Pesquisar</button></div>`,
  items:()=>rows().sort((a,b)=>a._label.localeCompare(b._label)||String(a.name).localeCompare(String(b.name),'pt-BR')),text:c=>`${c.name} ${c._label}`,
  cols:[{h:'Descrição',v:c=>esc(String(c.name||'').toUpperCase()),csv:c=>c.name},{h:'Tipo',v:c=>c._label,csv:c=>c._label}],
  actions:c=>`<button class="cl-b edit" data-tpc-ed="${c._k}:${c.id}">Editar ${apIcon('pen')}</button><button class="cl-b del" data-tpc-del="${c._k}:${c.id}">Excluir ${apIcon('trash')}</button>`,
  extraBind:()=>{$('#tpCatGo').onclick=()=>{state.tpCatFilter=$('#tpCatF').value;renderCategories()}},
  bind:draw=>{$$('[data-tpc-ed]').forEach(b=>b.onclick=()=>{const [k,id]=b.dataset.tpcEd.split(':');tpCatModal(k,id)});
   $$('[data-tpc-del]').forEach(b=>b.onclick=()=>{const [k,id]=b.dataset.tpcDel.split(':'),list=tpArr(TP_CAT_KEYS[k][0]),c=list.find(x=>x.id===id);if(!c)return;if(tpCatUsed(k,c))return toast('Categoria em uso. Troque a categoria dos itens antes de excluir.');if(!confirm(`Excluir a categoria ${c.name}?`))return;list.splice(list.indexOf(c),1);saveAccount();toast('Categoria excluída.');draw()})}})}

// --- Tipos de Pagamento
function tpPayModal(id){const cur=id?tpArr('paymentTypes').find(x=>x.id===id):null;
 tpForm({title:cur?'Editar Tipo Pagamento':'Novo Tipo Pagamento',icon:'plus',box:'Dados Tipo Pagamento',edit:!!cur,fields:[{id:'name',label:'Descrição',req:true,value:cur?.name||'',ph:'Descrição'},
  {id:'card',label:'Cartão?',type:'select',req:true,half:true,value:cur?.card||'nao',options:[['nao','NÃO'],['credito','CRÉDITO'],['debito','DÉBITO']]},
  {id:'points',label:'Multiplicador de pontos',type:'select',half:true,value:String(cur?.points||1),clear:'1',help:'Quantas vezes os pontos do Clube de Clientes valem quando o cliente paga com esta forma.',options:Array.from({length:10},(_,i)=>[String(i+1),String(i+1)])},
  {id:'show',label:'Disponível na apresentação',type:'check',value:cur?cur.show!==false:true,def:true}],
  onSave:v=>{const list=tpArr('paymentTypes');if(tpNameTaken(list,v.name,cur?.id)){toast('Já existe um tipo de pagamento com esse nome.');return false}
   if(cur&&!v.show&&list.filter(x=>x.show!==false&&x.id!==cur.id).length===0){toast('Deixe pelo menos uma forma de pagamento disponível.');return false}
   const d={name:v.name,card:v.card,points:Number(v.points||1),show:v.show};if(cur){Object.assign(cur,d);toast('Tipo de pagamento atualizado.')}else{list.push({id:uid(),...d,order:list.length});toast('Tipo de pagamento cadastrado.')}}})}
function tpRenderPagamento(){if(tpSeed())saveAccount();
 apListPage({key:'tppag',title:'Cadastro de Tipos de Pagamento',addLabel:'Tipo de Pagamento',onAdd:()=>tpPayModal(),extraButtons:`<button class="cl-btn green" id="tpGoBrands">Bandeiras</button>`,
  banner:'<p class="apl-note">As formas marcadas como "Apresentação" aparecem no pagamento da comanda, na venda de pacotes e no caixa. Cartão de crédito permite bandeira e parcelamento; a forma com "Dinheiro" no nome permite troco.</p>',
  items:()=>[...tpArr('paymentTypes')].sort((a,b)=>(a.order??0)-(b.order??0)||String(a.name).localeCompare(String(b.name))),text:x=>x.name,
  cols:[{h:'Descrição',v:x=>esc(String(x.name).toUpperCase())+(x.card!=='nao'?` <span class="pkg-pill">${x.card==='credito'?'Crédito':'Débito'}</span>`:''),csv:x=>x.name},{h:'Apresentação',v:x=>x.show!==false?'Sim':'Não',csv:x=>x.show!==false?'Sim':'Não'}],
  actions:x=>`<button class="cl-b edit" data-tpp-ed="${x.id}">Editar ${apIcon('pen')}</button><button class="cl-b del" data-tpp-del="${x.id}">Excluir ${apIcon('trash')}</button>`,
  extraBind:()=>{$('#tpGoBrands').onclick=()=>{state.tiposView='bandeiras';routeTo('categorias')}},
  bind:draw=>{$$('[data-tpp-ed]').forEach(b=>b.onclick=()=>tpPayModal(b.dataset.tppEd));
   $$('[data-tpp-del]').forEach(b=>b.onclick=()=>{const list=tpArr('paymentTypes'),x=list.find(y=>y.id===b.dataset.tppDel);if(!x)return;if(list.filter(y=>y.show!==false&&y.id!==x.id).length===0)return toast('Deixe pelo menos uma forma de pagamento disponível.');
    if(!confirm(`Excluir o tipo de pagamento ${x.name}? Os lançamentos antigos continuam com o nome.`))return;list.splice(list.indexOf(x),1);saveAccount();payRefresh();toast('Tipo de pagamento excluído.');draw()})}})}

// --- Bandeiras
function tpBrandModal(id){const cur=id?tpArr('cardBrands').find(x=>x.id===id):null;
 tpForm({title:cur?'Editar Bandeira':'Nova Bandeira',icon:'card',box:'Dados Bandeira',edit:!!cur,fields:[{id:'name',label:'Descrição',req:true,value:cur?.name||'',ph:'Ex: Visa'},{id:'active',label:'Disponível',type:'check',value:cur?cur.active!==false:true,def:true}],
  onSave:v=>{const list=tpArr('cardBrands');if(tpNameTaken(list,v.name,cur?.id)){toast('Já existe uma bandeira com esse nome.');return false}if(cur){cur.name=v.name;cur.active=v.active;toast('Bandeira atualizada.')}else{list.push({id:uid(),name:v.name,active:v.active,order:list.length});toast('Bandeira cadastrada.')}}})}
function tpRenderBandeiras(){if(tpSeed())saveAccount();
 apListPage({key:'tpband',title:'Cadastro de Bandeiras',addLabel:'Bandeira',onAdd:()=>tpBrandModal(),extraButtons:`<button class="cl-btn green" id="tpGoPay">Tipos de Pagamento</button>`,
  items:()=>[...tpArr('cardBrands')].sort((a,b)=>(a.order??0)-(b.order??0)),text:x=>x.name,
  cols:[{h:'Descrição',v:x=>esc(String(x.name).toUpperCase()),csv:x=>x.name},{h:'Disponível',v:x=>x.active!==false?'Sim':'Não',csv:x=>x.active!==false?'Sim':'Não'}],
  actions:x=>`<button class="cl-b edit" data-tpb-ed="${x.id}">Editar ${apIcon('pen')}</button><button class="cl-b del" data-tpb-del="${x.id}">Excluir ${apIcon('trash')}</button>`,
  extraBind:()=>{$('#tpGoPay').onclick=()=>{state.tiposView='pagamento';routeTo('categorias')}},
  bind:draw=>{$$('[data-tpb-ed]').forEach(b=>b.onclick=()=>tpBrandModal(b.dataset.tpbEd));
   $$('[data-tpb-del]').forEach(b=>b.onclick=()=>{const list=tpArr('cardBrands'),x=list.find(y=>y.id===b.dataset.tpbDel);if(!x)return;if(!confirm(`Excluir a bandeira ${x.name}?`))return;list.splice(list.indexOf(x),1);saveAccount();payRefresh();toast('Bandeira excluída.');draw()})}})}

// --- Despesas / Receitas (tipos agrupados por categoria)
function tpMoneyCfg(kind){return kind==='despesa'?{key:'expenseTypes',cats:'expenseCategories',title:'Cadastro de Despesas',add:'Despesa',catBtn:'Categoria de Despesa',kinds:TP_EXP_KINDS,box:'Dados da Despesa',mTitle:'Nova Despesa',eTitle:'Editar Despesa',ph:'Exemplo: Conta de Luz',kLabel:'Tipo de Despesa',icon:'tag'}
 :{key:'incomeTypes',cats:'incomeCategories',title:'Cadastro de Receitas',add:'Receitas',catBtn:'Categoria de Receita',kinds:TP_INC_KINDS,box:'Dados Receita',mTitle:'Nova Receita',eTitle:'Editar Receita',ph:'Ex: Receitas Diversas',kLabel:'Tipo de Receita',icon:'plus'}}
function tpMoneyModal(kind,id){const c=tpMoneyCfg(kind),cur=id?tpArr(c.key).find(x=>x.id===id):null,cats=tpArr(c.cats);
 const fields=[{id:'name',label:'Descrição',req:true,value:cur?.name||'',ph:c.ph,half:kind==='despesa'}];
 if(kind==='despesa')fields.push({id:'vale',label:'Vale?',type:'select',half:true,value:cur?.vale?'1':'0',options:[['0','Não'],['1','Sim']],help:'Marque Sim para despesas que são adiantamento (vale) para o profissional.'});
 fields.push({id:'cat',label:kind==='despesa'?'Categoria de Despesa':'Categoria',type:'select',value:cur?.categoryId||'',options:[['','Selecione uma Categoria'],...cats.map(x=>[x.id,x.name])]},{id:'kind',label:c.kLabel,type:'select',value:cur?.kind||c.kinds[0],options:c.kinds.map(k=>[k,k])});
 tpForm({title:cur?c.eTitle:c.mTitle,icon:c.icon,box:c.box,edit:!!cur,fields,onSave:v=>{const list=tpArr(c.key);if(tpNameTaken(list,v.name,cur?.id)){toast('Já existe um cadastro com essa descrição.');return false}
  const d={name:v.name.toUpperCase(),categoryId:v.cat,kind:v.kind,...(kind==='despesa'?{vale:v.vale==='1'}:{})};if(cur){Object.assign(cur,d);toast('Cadastro atualizado.')}else{list.push({id:uid(),...d,createdAt:new Date().toISOString()});toast('Cadastro realizado.')}}})}
function tpRenderMoney(kind){const c=tpMoneyCfg(kind),cats=tpArr(c.cats),catName=id=>cats.find(x=>x.id===id)?.name||'-';
 apListPage({key:'tp'+kind,title:c.title,addLabel:c.add,onAdd:()=>tpMoneyModal(kind),extraButtons:`<button class="cl-btn green" id="tpCatBtn">${c.catBtn}</button>`,
  banner:`<p class="apl-note">${kind==='despesa'?'Os tipos de despesa aparecem em Financeiro › Entrada/Saída (saída do caixa e despesas) e na entrada de estoque.':'Os tipos de receita aparecem em Financeiro › Entrada/Saída (entrada no caixa).'}</p>`,
  items:()=>[...tpArr(c.key)].sort((a,b)=>catName(a.categoryId).localeCompare(catName(b.categoryId),'pt-BR')||String(a.name).localeCompare(String(b.name),'pt-BR')),text:x=>`${x.name} ${catName(x.categoryId)}`,
  cols:[{h:'Descrição',v:x=>`<span hidden data-grp="${esc(catName(x.categoryId))}"></span>${esc(x.name)}`,csv:x=>x.name},...(kind==='despesa'?[{h:'Vale',v:x=>x.vale?'Sim':'Não',csv:x=>x.vale?'Sim':'Não'}]:[]),{h:c.kLabel,v:x=>esc(x.kind||'-'),csv:x=>x.kind}],
  actions:x=>`<button class="cl-b edit" data-tpm-ed="${x.id}">Editar ${apIcon('pen')}</button><button class="cl-b del" data-tpm-del="${x.id}">Excluir ${apIcon('trash')}</button>`,
  extraBind:()=>{$('#tpCatBtn').onclick=()=>tpCatManager(c.cats,c.catBtn==='Categoria de Despesa'?'Categorias de Despesa':'Categorias de Receita',id=>tpArr(c.key).some(x=>x.categoryId===id))},
  bind:draw=>{let last=null;const n=$$('#aplTable thead th').length;$$('#aplTable tbody tr').forEach(tr=>{const g=tr.querySelector('[data-grp]')?.dataset.grp;if(g!==undefined&&g!==last){tr.insertAdjacentHTML('beforebegin',`<tr class="tp-grp"><td colspan="${n}">${esc(g==='-'?'SEM CATEGORIA':g)}</td></tr>`);last=g}});
   $$('[data-tpm-ed]').forEach(b=>b.onclick=()=>tpMoneyModal(kind,b.dataset.tpmEd));
   $$('[data-tpm-del]').forEach(b=>b.onclick=()=>{const list=tpArr(c.key),x=list.find(y=>y.id===b.dataset.tpmDel);if(!x)return;if(!confirm(`Excluir ${x.name}? Os lançamentos antigos continuam com o nome.`))return;list.splice(list.indexOf(x),1);saveAccount();payRefresh();toast('Excluído.');draw()})}})}

// --- Fornecedores
function tpSupModal(id){const cur=id?stkSups().find(x=>x.id===id):null;
 tpForm({title:cur?'Editar Fornecedor':'Novo Fornecedor',icon:'box',box:'Dados Fornecedor',edit:!!cur,fields:[{id:'name',label:'Nome',req:true,value:cur?.name||'',ph:'Nome do fornecedor'},{id:'doc',label:'CNPJ/CPF',half:true,value:cur?.doc||'',ph:'CNPJ/CPF',inputmode:'numeric'},{id:'phone',label:'Telefone',half:true,value:cur?.phone||'',ph:'(85) 99999-9999',inputmode:'tel'},{id:'email',label:'E-mail',half:true,value:cur?.email||'',ph:'E-mail',max:120},{id:'contact',label:'Contato',half:true,value:cur?.contact||'',ph:'Nome do vendedor'},{id:'obs',label:'Obs',type:'textarea',value:cur?.obs||''}],
  onSave:v=>{const list=stkSups();if(tpNameTaken(list,v.name,cur?.id)){toast('Já existe um fornecedor com esse nome.');return false}if(v.email&&!/^\S+@\S+\.\S+$/.test(v.email)){toast('E-mail inválido.');return false}
   const d={name:v.name,doc:v.doc,phone:v.phone,email:v.email,contact:v.contact,obs:v.obs};if(cur){Object.assign(cur,d);toast('Fornecedor atualizado.')}else{list.push({id:uid(),...d,createdAt:new Date().toISOString()});toast('Fornecedor cadastrado.')}}})}
function tpRenderFornecedores(){const t=tenant();
 apListPage({key:'tpforn',title:'Cadastro de Fornecedores',addLabel:'Fornecedor',onAdd:()=>tpSupModal(),
  items:()=>[...stkSups()].sort((a,b)=>String(a.name).localeCompare(String(b.name),'pt-BR')),text:x=>`${x.name} ${x.doc||''} ${x.phone||''} ${x.contact||''}`,
  cols:[{h:'Nome',v:x=>esc(String(x.name).toUpperCase()),csv:x=>x.name},{h:'CNPJ/CPF',v:x=>esc(x.doc||'-'),csv:x=>x.doc},{h:'Telefone',v:x=>esc(x.phone||'-'),csv:x=>x.phone},{h:'Contato',v:x=>esc(x.contact||'-'),csv:x=>x.contact},{h:'Produtos',v:x=>t.products.filter(p=>p.supplierId===x.id).length}],
  actions:x=>`<button class="cl-b edit" data-tpf-ed="${x.id}">Editar ${apIcon('pen')}</button><button class="cl-b del" data-tpf-del="${x.id}">Excluir ${apIcon('trash')}</button>`,
  bind:draw=>{$$('[data-tpf-ed]').forEach(b=>b.onclick=()=>tpSupModal(b.dataset.tpfEd));
   $$('[data-tpf-del]').forEach(b=>b.onclick=()=>{const list=stkSups(),x=list.find(y=>y.id===b.dataset.tpfDel);if(!x)return;if(t.products.some(p=>p.supplierId===x.id)||(t.inventoryMovements||[]).some(m=>m.supplierId===x.id))return toast('Fornecedor com produtos ou entradas no estoque não pode ser excluído.');if(!confirm(`Excluir o fornecedor ${x.name}?`))return;list.splice(list.indexOf(x),1);saveAccount();toast('Fornecedor excluído.');draw()})}})}

if(!window._tpWrapped){window._tpWrapped=true;
 const TP_VIEWS={pagamento:tpRenderPagamento,bandeiras:tpRenderBandeiras,despesas:()=>tpRenderMoney('despesa'),receitas:()=>tpRenderMoney('receita'),fornecedores:tpRenderFornecedores};
 renderCategories=function(){if(!tpCanManage())return routeTo('dashboard');payRefresh();return (TP_VIEWS[state.tiposView]||tpRenderCategorias)()};
 categoryModal=function(id){tpCatModal(id?'servico':'servico',id||'')};
 [['tpPagamento','pagamento'],['tpDespesas','despesas'],['tpReceitas','receitas'],['tpFornecedores','fornecedores'],['tpBandeiras','bandeiras']].forEach(([a,v])=>{AP_MENU_ACTS[a]={can:()=>canRoute('categorias'),active:()=>state.route==='categorias'&&state.tiposView===v,run:()=>{state.tiposView=v;window._apNavUserToggled=false;routeTo('categorias')}}});
 const baseRoute=routeTo;routeTo=function(){try{payRefresh()}catch(_){}return baseRoute.apply(this,arguments)};
 // caixa: categorias e formas de pagamento dos cadastros de Tipos
 if(typeof cashModal==='function'){const baseCash=cashModal;cashModal=function(type){payRefresh();const r=baseCash.apply(this,arguments);const cat=$('#xCategory'),met=$('#xMethod');
  if(cat){const own=tpArr(type==='entry'?'incomeTypes':'expenseTypes').map(x=>x.name),base=[...cat.options].map(o=>o.value);cat.innerHTML=[...new Set([...own,...base])].map(x=>`<option>${esc(x)}</option>`).join('')}
  if(met)met.innerHTML=CMD_PAY_METHODS.map(m=>`<option>${esc(m)}</option>`).join('');return r}}
 if(typeof expenseModal==='function'){const baseExp=expenseModal;expenseModal=function(){payRefresh();return baseExp.apply(this,arguments)}}
}

// ===== Tipos (parte 2): Contas, Equipamentos, Anamnese, Remunerações, Deduções, Bandeiras completas, Fornecedores completos, Mensagens Padrão =====
// cadastros simples só com descrição (e um campo extra opcional)
const TP_SIMPLE={
 contas:{key:'finAccounts',title:'Cadastro de Contas',add:'Conta',mNew:'Nova Conta',mEdit:'Editar Conta',box:'Dados Conta',ph:'Conta',icon:'plus',
  extra:{id:'cashDefault',label:'Conta padrão do caixa',type:'select',options:[['0','Não'],['1','Sim']],help:'A conta padrão recebe os lançamentos do caixa quando nenhuma outra conta for escolhida.'},col:{h:'Padrão do Caixa',v:x=>x.cashDefault?'Sim':'Não'}},
 equipamentos:{key:'equipments',title:'Cadastro de Equipamentos',sub:'Aqui você pode cadastrar os seus equipamentos, eles irão servir como limitadores de serviços simultâneos.',add:'Equipamentos',mNew:'Novo Equipamento',mEdit:'Editar Equipamento',box:'Dados Equipamento',ph:'Ex: Cadeira de barbeiro',icon:'plus',
  extra:{id:'qty',label:'Quantidade',type:'number',req:true,def:'1'},col:{h:'Quantidade',v:x=>Number(x.qty||0)}},
 anamnese:{key:'anamnesisTypes',title:'Cadastro de tipos de Anamnese',sub:'Aqui você pode cadastrar os tipos de anamnese a serem utilizados no cadastro de formulários.',add:'Tipo Anamnese',mNew:'Novo Tipo Anamnese',mEdit:'Editar Tipo Anamnese',box:'Dados Tipo Anamnese',ph:'Tipo Anamnese',icon:'plus'},
 remuneracoes:{key:'remunerationTypes',title:'Cadastro de Tipos de Remuneração',add:'Tipo de Remuneração',mNew:'Nova Remuneração',mEdit:'Editar Remuneração',box:'Dados Remuneração',ph:'Ex: Pagamento de comissão',icon:'coins'},
 deducoes:{key:'deductionTypes',title:'Cadastro de Tipos de Dedução',add:'Tipo de Dedução',mNew:'Nova Dedução',mEdit:'Editar Dedução',box:'Dados Dedução',ph:'Ex: Salário fixo',icon:'coins'}};
function tpSimpleModal(kind,id){const c=TP_SIMPLE[kind],list=tpArr(c.key),cur=id?list.find(x=>x.id===id):null;
 const fields=[{id:'name',label:'Descrição',req:true,value:cur?.name||'',ph:c.ph}];
 if(c.extra)fields.push({...c.extra,value:cur?String(c.extra.type==='select'?(cur[c.extra.id]?'1':'0'):(cur[c.extra.id]??'')):(c.extra.def||c.extra.options?.[0]?.[0]||'')});
 tpForm({title:cur?c.mEdit:c.mNew,icon:c.icon,box:c.box,edit:!!cur,fields,onSave:v=>{if(tpNameTaken(list,v.name,cur?.id)){toast('Já existe um cadastro com essa descrição.');return false}
  const d={name:v.name.toUpperCase()};
  if(kind==='contas'){d.cashDefault=v.cashDefault==='1';if(d.cashDefault)list.forEach(x=>{if(x!==cur)x.cashDefault=false})}
  if(kind==='equipamentos'){const q=Math.floor(Number(v.qty));if(!(q>=1)){toast('Informe a quantidade (1 ou mais).');return false}d.qty=q}
  if(cur){Object.assign(cur,d);toast('Cadastro atualizado.')}else{list.push({id:uid(),...d,createdAt:new Date().toISOString()});toast('Cadastro realizado.')}}})}
function tpRenderSimple(kind){const c=TP_SIMPLE[kind],list=tpArr(c.key);
 apListPage({key:'tps'+kind,title:c.title,addLabel:c.add,onAdd:()=>tpSimpleModal(kind),banner:c.sub?`<p class="apl-note">${c.sub}</p>`:'',
  items:()=>[...list].sort((a,b)=>String(a.name).localeCompare(String(b.name),'pt-BR')),text:x=>x.name,
  cols:[{h:'Descrição',v:x=>esc(x.name),csv:x=>x.name},...(c.col?[{h:c.col.h,v:c.col.v,csv:c.col.v}]:[])],
  actions:x=>`<button class="cl-b edit" data-tps-ed="${x.id}">Editar ${apIcon('pen')}</button><button class="cl-b del" data-tps-del="${x.id}">Excluir ${apIcon('trash')}</button>`,
  bind:draw=>{$$('[data-tps-ed]').forEach(b=>b.onclick=()=>tpSimpleModal(kind,b.dataset.tpsEd));
   $$('[data-tps-del]').forEach(b=>b.onclick=()=>{const x=list.find(y=>y.id===b.dataset.tpsDel);if(!x)return;if(kind==='contas'&&tpArr('cardBrands').some(br=>br.accountId===x.id))return toast('Conta usada em uma bandeira. Troque a conta da bandeira antes.');if(!confirm(`Excluir ${x.name}?`))return;list.splice(list.indexOf(x),1);saveAccount();toast('Excluído.');draw()})}})}

// Bandeiras completas (taxa, tipo de pagamento, dias de recebimento, conta)
tpBrandModal=function(id){const list=tpArr('cardBrands'),cur=id?list.find(x=>x.id===id):null,cards=tpArr('paymentTypes').filter(x=>x.card!=='nao'),accs=tpArr('finAccounts');
 tpForm({title:cur?'Editar Bandeira':'Cadastrar Bandeira',icon:'card',box:'Dados Bandeira',edit:!!cur,fields:[
  {id:'name',label:'Descrição',req:true,value:cur?.name||'',ph:'Descrição'},
  {id:'fee',label:'Taxa (%)',type:'number',req:true,half:true,value:cur?String(cur.fee??0):'',ph:'Taxa',step:'0.01'},
  {id:'payType',label:'Tipo de Pagamento',type:'select',req:true,half:true,value:cur?.paymentTypeId||'',help:'Em qual forma de pagamento (cartão) esta bandeira aparece.',options:[['','Nenhum selecionado'],['all','Todos os cartões'],...cards.map(x=>[x.id,x.name])]},
  {id:'days',label:'Dias para o recebimento dessa bandeira',type:'number',value:cur&&cur.days?String(cur.days):'',ph:'Caso não tenha dias deixe esse campo em branco',help:'Quantos dias a operadora leva para pagar.',note:'Por enquanto a taxa e os dias ficam registrados para conferência: o valor da comanda continua entrando no caixa no dia.'},
  {id:'dayType',label:'Tipo de dias para recebimento',type:'select',value:cur?.dayType||'uteis',options:[['uteis','Dias Úteis'],['corridos','Dias Corridos']],help:'Dias úteis pulam sábado e domingo.'},
  {id:'show',label:'Disponível na apresentação',type:'select',half:true,value:cur&&cur.active===false?'0':'1',options:[['1','Sim'],['0','Não']]},
  {id:'acc',label:'Conta',type:'select',half:true,value:cur?.accountId||'',help:'Conta onde o dinheiro desta bandeira cai.',options:[['','Nenhuma'],...accs.map(x=>[x.id,x.name])]}],
  onSave:v=>{if(tpNameTaken(list,v.name,cur?.id)){toast('Já existe uma bandeira com esse nome.');return false}const fee=Number(String(v.fee).replace(',','.'));if(!(fee>=0&&fee<=100)){toast('Informe a taxa entre 0 e 100%.');return false}
   const days=v.days===''?0:Math.floor(Number(v.days));if(!(days>=0)){toast('Dias para recebimento inválido.');return false}
   const d={name:v.name,fee,paymentTypeId:v.payType,days,dayType:v.dayType,active:v.show==='1',accountId:v.acc};if(cur){Object.assign(cur,d);toast('Bandeira atualizada.')}else{list.push({id:uid(),...d,order:list.length});toast('Bandeira cadastrada.')}}})};
tpRenderBandeiras=function(){if(tpSeed())saveAccount();const ptName=id=>id==='all'?'Todos os cartões':tpArr('paymentTypes').find(x=>x.id===id)?.name||'-';
 apListPage({key:'tpband',title:'Cadastro de Bandeiras',addLabel:'Bandeira',onAdd:()=>tpBrandModal(),extraButtons:`<button class="cl-btn green" id="tpGoPay">Tipos de Pagamento</button>`,
  items:()=>[...tpArr('cardBrands')].sort((a,b)=>(a.order??0)-(b.order??0)),text:x=>x.name,
  cols:[{h:'Descrição',v:x=>esc(String(x.name).toUpperCase()),csv:x=>x.name},{h:'Taxa',v:x=>`${Number(x.fee||0).toFixed(2).replace('.',',')}%`},{h:'Tipo de Pagamento',v:x=>esc(ptName(x.paymentTypeId))},{h:'Recebimento',v:x=>x.days?`${x.days} ${x.dayType==='corridos'?'dias corridos':'dias úteis'}`:'Na hora'},{h:'Disponível na apresentação',v:x=>x.active!==false?'Sim':'Não'}],
  actions:x=>`<button class="cl-b edit" data-tpb-ed="${x.id}">Editar ${apIcon('pen')}</button><button class="cl-b del" data-tpb-del="${x.id}">Excluir ${apIcon('trash')}</button>`,
  extraBind:()=>{$('#tpGoPay').onclick=()=>{state.tiposView='pagamento';routeTo('categorias')}},
  bind:draw=>{$$('[data-tpb-ed]').forEach(b=>b.onclick=()=>tpBrandModal(b.dataset.tpbEd));
   $$('[data-tpb-del]').forEach(b=>b.onclick=()=>{const list=tpArr('cardBrands'),x=list.find(y=>y.id===b.dataset.tpbDel);if(!x)return;if(!confirm(`Excluir a bandeira ${x.name}?`))return;list.splice(list.indexOf(x),1);saveAccount();payRefresh();toast('Bandeira excluída.');draw()})}})};
function tpBrandsFor(method){const pt=payTypeOf(method);return (tenant().cardBrands||[]).filter(b=>b.active!==false&&(!b.paymentTypeId||b.paymentTypeId==='all'||!pt||b.paymentTypeId===pt.id)).map(b=>b.name)}

// Fornecedores completos
const TP_UFS=['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'];
tpSupModal=function(id){const list=stkSups(),cur=id?list.find(x=>x.id===id):null,v=k=>esc(cur?.[k]||'');
 openModal(`<div class="tp"><div class="tp-head">${apIcon('box')}<b>${cur?'Editar Fornecedor':'Novo Fornecedor'}</b><button type="button" class="cmd-x" aria-label="Fechar">${apIcon('x')}</button></div>
 <form class="tp-body" id="tpSupForm" autocomplete="off"><div class="tp-box tp-box-blue"><div class="tp-boxhead"><h4>Dados Cadastrais</h4><button type="submit" class="tp-save">${cur?'Salvar':'Cadastrar'}</button></div><div class="tp-grid">
  <label class="tp-f"><b>Descrição*</b><input id="sfName" maxlength="80" value="${v('name')}" placeholder="Descrição"></label>
  <label class="tp-f"><b>CNPJ</b><input id="sfDoc" maxlength="20" value="${v('doc')}" placeholder="CNPJ" inputmode="numeric"></label>
  <label class="tp-f"><b>Razão Social</b><input id="sfCorp" maxlength="120" value="${v('corporateName')}" placeholder="Razão Social"></label>
  <label class="tp-f"><b>Email</b><input id="sfEmail" maxlength="120" value="${v('email')}" placeholder="Email"></label>
  <label class="tp-f"><b>Telefone</b><input id="sfTel" maxlength="16" value="${v('tel')}" placeholder="Telefone" inputmode="tel"></label>
  <label class="tp-f"><b>Celular</b><input id="sfPhone" maxlength="16" value="${v('phone')}" placeholder="Celular" inputmode="tel"></label>
  <label class="tp-f"><b>CEP</b><input id="sfCep" maxlength="9" value="${v('cep')}" placeholder="CEP" inputmode="numeric"><small class="muted" id="sfCepSt"></small></label>
  <label class="tp-f"><b>Endereço Completo</b><input id="sfAddr" maxlength="160" value="${v('address')}" placeholder="Endereço Completo"></label>
  <label class="tp-f"><b>Estado</b><select id="sfUf"><option value="">Estado</option>${TP_UFS.map(u=>`<option ${cur?.state===u?'selected':''}>${u}</option>`).join('')}</select></label>
  <label class="tp-f"><b>Cidade</b><span id="sfCityBox"><select id="sfCity" disabled><option value="">${cur?.city?esc(cur.city):''}</option></select></span></label>
  <label class="tp-f"><b>Bairro</b><input id="sfDist" maxlength="80" value="${v('district')}" placeholder="Bairro"></label>
  <label class="tp-f"><b>Número</b><input id="sfNum" maxlength="12" value="${v('number')}" placeholder="Número"></label>
  <label class="tp-f full"><b>Complemento</b><input id="sfComp" maxlength="80" value="${v('complement')}" placeholder="Complemento"></label>
  <label class="tp-f full"><b>Observação</b><textarea id="sfObs" rows="3" maxlength="300" placeholder="Observação">${v('obs')}</textarea></label>
 </div></div></form></div>`);
 $('#modal .modal-card')?.classList.add('cmd-card','tp-card');$('.tp .cmd-x').onclick=closeModal;
 const loadCities=async(uf,sel)=>{const box=$('#sfCityBox');if(!uf){box.innerHTML='<select id="sfCity" disabled><option value=""></option></select>';return}
  box.innerHTML='<select id="sfCity" disabled><option>Carregando…</option></select>';
  try{let l=cliCityCache[uf];if(!l){const r=await fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${uf}/municipios?orderBy=nome`);if(!r.ok)throw 0;l=(await r.json()).map(m=>m.nome);cliCityCache[uf]=l}
   if($('#sfUf')?.value!==uf)return;const has=sel&&l.some(n=>n.toLowerCase()===String(sel).toLowerCase());
   box.innerHTML=`<select id="sfCity"><option value="">Selecione</option>${sel&&!has?`<option selected>${esc(sel)}</option>`:''}${l.map(n=>`<option ${has&&n.toLowerCase()===String(sel).toLowerCase()?'selected':''}>${esc(n)}</option>`).join('')}</select>`}
  catch(e){box.innerHTML=`<input id="sfCity" placeholder="Cidade" value="${esc(sel||'')}">`}};
 if(cur?.state)loadCities(cur.state,cur.city||'');
 $('#sfUf').onchange=e=>loadCities(e.target.value,'');
 ['sfTel','sfPhone'].forEach(i=>$('#'+i).oninput=e=>{e.target.value=cliMask('phone',e.target.value)});
 $('#sfCep').oninput=async e=>{e.target.value=cliMask('cep',e.target.value);const cep=cliDigits(e.target.value);if(cep.length!==8)return;$('#sfCepSt').textContent='Buscando CEP…';
  try{const r=await fetch(`https://viacep.com.br/ws/${cep}/json/`),j=await r.json();if(j.erro)throw 0;if(j.logradouro&&!$('#sfAddr').value.trim())$('#sfAddr').value=j.logradouro;if(j.bairro&&!$('#sfDist').value.trim())$('#sfDist').value=j.bairro;if(j.uf){$('#sfUf').value=j.uf;await loadCities(j.uf,j.localidade||'')}$('#sfCepSt').textContent='';$('#sfNum').focus()}
  catch(_){$('#sfCepSt').textContent='CEP não encontrado. Preencha o endereço manualmente.'}};
 setTimeout(()=>$('#sfName').focus(),40);
 $('#tpSupForm').onsubmit=e=>{e.preventDefault();const name=$('#sfName').value.trim(),email=$('#sfEmail').value.trim();if(!name){$('#sfName').focus();return toast('Informe a descrição do fornecedor.')}
  if(tpNameTaken(list,name,cur?.id))return toast('Já existe um fornecedor com esse nome.');if(email&&!/^\S+@\S+\.\S+$/.test(email))return toast('E-mail inválido.');
  const d={name,doc:$('#sfDoc').value.trim(),corporateName:$('#sfCorp').value.trim(),email,tel:$('#sfTel').value.trim(),phone:$('#sfPhone').value.trim(),cep:$('#sfCep').value.trim(),address:$('#sfAddr').value.trim(),state:$('#sfUf').value,city:$('#sfCity')?.value||'',district:$('#sfDist').value.trim(),number:$('#sfNum').value.trim(),complement:$('#sfComp').value.trim(),obs:$('#sfObs').value.trim(),updatedAt:new Date().toISOString()};
  if(cur){Object.assign(cur,d);toast('Fornecedor atualizado.')}else{list.push({id:uid(),...d,createdAt:d.updatedAt});toast('Fornecedor cadastrado.')}
  saveAccount();closeModal();if(state.route==='categorias')renderCategories()}};
function tpSupInfo(id){const x=stkSups().find(s=>s.id===id);if(!x)return;const t=tenant(),prods=t.products.filter(p=>p.supplierId===x.id);
 const row=(l,v)=>v?`<tr><th>${l}</th><td>${esc(v)}</td></tr>`:'';
 openModal(`<div class="tp"><div class="tp-head">${apIcon('info')}<b>${esc(x.name)}</b><button type="button" class="cmd-x" aria-label="Fechar">${apIcon('x')}</button></div><div class="tp-body"><table class="svc-table tp-info">${row('CNPJ',x.doc)}${row('Razão Social',x.corporateName)}${row('Email',x.email)}${row('Telefone',x.tel)}${row('Celular',x.phone)}${row('Endereço',[x.address,x.number,x.complement,x.district].filter(Boolean).join(', '))}${row('Cidade',[x.city,x.state].filter(Boolean).join(' - '))}${row('CEP',x.cep)}${row('Observação',x.obs)}<tr><th>Produtos</th><td>${prods.length?prods.map(p=>esc(p.name)).join(', '):'Nenhum'}</td></tr></table>
 ${x.phone?`<p style="margin-top:12px"><a class="tp-save" target="_blank" rel="noopener" href="${esc(apWhatsLink(x.phone))}">WhatsApp</a></p>`:''}</div></div>`);
 $('#modal .modal-card')?.classList.add('cmd-card','tp-card');$('.tp .cmd-x').onclick=closeModal}
tpRenderFornecedores=function(){const t=tenant();
 apListPage({key:'tpforn',title:'Fornecedores',addLabel:'Fornecedor',onAdd:()=>tpSupModal(),
  items:()=>[...stkSups()].sort((a,b)=>String(a.name).localeCompare(String(b.name),'pt-BR')),text:x=>`${x.name} ${x.doc||''} ${x.obs||''} ${x.phone||''}`,
  cols:[{h:'Fornecedor',v:x=>esc(String(x.name).toUpperCase()),csv:x=>x.name},{h:'CNPJ',v:x=>esc(x.doc||''),csv:x=>x.doc},{h:'Observação',v:x=>esc(x.obs||x.contact||''),csv:x=>x.obs}],
  actions:x=>`<button class="cl-b info" data-tpf-info="${x.id}">Info</button><button class="cl-b edit" data-tpf-ed="${x.id}">Editar ${apIcon('pen')}</button><button class="cl-b del" data-tpf-del="${x.id}">Excluir ${apIcon('trash')}</button>`,
  bind:draw=>{$$('[data-tpf-info]').forEach(b=>b.onclick=()=>tpSupInfo(b.dataset.tpfInfo));$$('[data-tpf-ed]').forEach(b=>b.onclick=()=>tpSupModal(b.dataset.tpfEd));
   $$('[data-tpf-del]').forEach(b=>b.onclick=()=>{const list=stkSups(),x=list.find(y=>y.id===b.dataset.tpfDel);if(!x)return;if(t.products.some(p=>p.supplierId===x.id)||(t.inventoryMovements||[]).some(m=>m.supplierId===x.id))return toast('Fornecedor com produtos ou entradas no estoque não pode ser excluído.');if(!confirm(`Excluir o fornecedor ${x.name}?`))return;list.splice(list.indexOf(x),1);saveAccount();toast('Fornecedor excluído.');draw()})}})};

// Mensagens Padrão (tags + exemplo ao vivo)
const TP_MSG_KINDS=[
 ['lembrete','Lembrete',['cliente','servico','datahora','profissional','empresa','linkconfirmacao'],'olá, {cliente} você agendou {servico} {datahora} {profissional} na {empresa} *Podemos confirmar sua reserva? Responda CONFIRMO ou clique no link abaixo e confirme!*\n{linkconfirmacao}\n\nPara que sua experiência seja ainda melhor, pedimos que, se possível, *compareça com 5 minutos de antecedência.*\nAté breve!'],
 ['aniversario','Aniversário',['cliente','empresa'],'{cliente} 🎉 Parabéns pelo seu aniversário! 🎂\n\nA {empresa} deseja a você um dia cheio de alegria, saúde e muitas conquistas!\nVenha celebrar seu aniversário com a gente. 💈'],
 ['diassemvir','Dias Sem Vir',['cliente','empresa','dias'],'Olá, {cliente}! Tudo bem? 😊 Faz {dias} dias que você não vem na {empresa}. Que tal agendar seu horário? 💙'],
 ['assinantes','Assinantes',['cliente','plano','empresa'],''],
 ['agradecimento','Agradecimento',['cliente','empresa','profissional'],'Olá, {cliente} Tudo bem?\nEsperamos que você tenha ficado satisfeito com o nosso atendimento! Sua opinião nos ajuda a melhorar cada vez mais.\n\nAgradecemos por escolher a {empresa}! 💈']];
const TP_MSG_SAMPLE={cliente:'João da Silva',servico:'Corte',datahora:'21/12/2026 07:57',profissional:'Pedro da Silva',linkconfirmacao:'https://barbeone.com.br/agendar',dias:'30',plano:'Clube Mensal'};
function tpMsgGet(kind){const m=tenant().settings?.msgDefaults||{};return m[kind]??(TP_MSG_KINDS.find(k=>k[0]===kind)?.[3]||'')}
function tpMsgFill(text,vals){const t=tenant(),v={empresa:t.name||'',...vals};return String(text||'').replace(/\{(\w+)\}/g,(m,k)=>v[k]!=null?String(v[k]):m)}
function tpRenderMensagens(){const t=tenant();t.settings=t.settings||{};
 $('#content').innerHTML=`<div class="cl-page tp-msgs"><div class="cl-head"><h2>Mensagens Padrão</h2></div><p class="apl-note">Aqui você pode cadastrar padrões das mensagens automáticas que são enviadas aos seus clientes. Use o botão Tags para colocar dados que mudam (nome do cliente, serviço, data...).</p>
 ${TP_MSG_KINDS.map(([k,l,tags])=>`<section class="tp-msg" data-msg="${k}"><header>${l}</header><div class="tp-msg-body">
  <div><div class="tp-msg-top"><span class="tp-tags"><button type="button" class="tp-tagbtn">Tags ${apIcon('caretDown')}</button><span class="tp-tagmenu" hidden>${tags.map(g=>`<button type="button" data-tag="${g}">${g}</button>`).join('')}</span></span><b>Mensagem</b></div>
   <textarea class="tp-msg-in" rows="7" placeholder="Esse será o seu padrão para mensagens de ${l.toLowerCase()}">${esc(tpMsgGet(k))}</textarea></div>
  <div><b class="tp-msg-lbl">Exemplo da Mensagem</b><div class="tp-msg-prev"></div></div></div>
  <footer><button type="button" class="tp-msg-save">${apIcon('check')}Salvar</button>${t.settings.msgDefaults?.[k]!=null?`<button type="button" class="tp-msg-del">${apIcon('x')}Remover</button>`:''}</footer></section>`).join('')}</div>`;
 $$('.tp-msg').forEach(sec=>{const k=sec.dataset.msg,ta=sec.querySelector('.tp-msg-in'),prev=sec.querySelector('.tp-msg-prev'),menu=sec.querySelector('.tp-tagmenu');
  const upd=()=>{prev.textContent=tpMsgFill(ta.value,TP_MSG_SAMPLE)||(k==='assinantes'?'Essa é a prévia da sua mensagem de assinantes':'')};upd();ta.oninput=upd;
  sec.querySelector('.tp-tagbtn').onclick=()=>{menu.hidden=!menu.hidden};
  sec.querySelectorAll('[data-tag]').forEach(b=>b.onclick=()=>{const tag=`{${b.dataset.tag}}`,s=ta.selectionStart??ta.value.length,e=ta.selectionEnd??s;ta.value=ta.value.slice(0,s)+tag+ta.value.slice(e);ta.focus();ta.selectionStart=ta.selectionEnd=s+tag.length;menu.hidden=true;upd()});
  sec.querySelector('.tp-msg-save').onclick=()=>{t.settings.msgDefaults={...(t.settings.msgDefaults||{}),[k]:ta.value.trim()};saveAccount();toast('Mensagem salva.');tpRenderMensagens()};
  sec.querySelector('.tp-msg-del')?.addEventListener('click',()=>{if(!confirm('Voltar esta mensagem para o padrão do sistema?'))return;const m={...(t.settings.msgDefaults||{})};delete m[k];t.settings.msgDefaults=m;saveAccount();toast('Mensagem removida. Voltou ao padrão.');tpRenderMensagens()})})}

if(!window._tp2Wrapped){window._tp2Wrapped=true;
 const views={contas:()=>tpRenderSimple('contas'),equipamentos:()=>tpRenderSimple('equipamentos'),anamnese:()=>tpRenderSimple('anamnese'),remuneracoes:()=>tpRenderSimple('remuneracoes'),deducoes:()=>tpRenderSimple('deducoes'),mensagens:tpRenderMensagens,fornecedores:()=>tpRenderFornecedores(),bandeiras:()=>tpRenderBandeiras()};
 const baseRC=renderCategories;renderCategories=function(){if(tpCanManage()&&views[state.tiposView]){payRefresh();return views[state.tiposView]()}return baseRC.apply(this,arguments)};
 [['tpContas','contas'],['tpEquipamentos','equipamentos'],['tpAnamnese','anamnese'],['tpRemuneracoes','remuneracoes'],['tpDeducoes','deducoes'],['tpMensagens','mensagens']].forEach(([a,v])=>{AP_MENU_ACTS[a]={can:()=>canRoute('categorias'),active:()=>state.route==='categorias'&&state.tiposView===v,run:()=>{state.tiposView=v;window._apNavUserToggled=false;routeTo('categorias')}}});
 // mensagens padrão usadas no lembrete do agendamento e no clube de assinantes
 if(typeof appointmentReminderMessage==='function'){const baseRem=appointmentReminderMessage;appointmentReminderMessage=function(a){const txt=tenant().settings?.msgDefaults?.lembrete;if(!txt)return baseRem.apply(this,arguments);
  const c=appointmentClient(a),p=appointmentProfessional(a),sv=appointmentService(a),slug=tenant().settings?.bookingSlug;
  return tpMsgFill(txt,{cliente:c?.name||a.clientName||'cliente',servico:sv?.name||'seu atendimento',datahora:`${fmtDate(a.date)} às ${a.time}`,profissional:p?.nickname||p?.name||'',linkconfirmacao:slug?`${location.origin}/agendar.html?b=${encodeURIComponent(slug)}`:''})}}
 if(typeof clubMessageText==='function'){const baseClub=clubMessageText;clubMessageText=function(kind,clientId,subId){const txt=tenant().settings?.msgDefaults?.assinantes;if(!txt||kind==='low'||kind==='renewal')return baseClub.apply(this,arguments);
  const t=tenant(),c=t.clients.find(x=>String(x.id)===String(clientId)),sub=(t.clientSubscriptions||[]).find(x=>String(x.id)===String(subId))||clubCurrentSubscription(clientId,{includeInactive:true}),p=clubSubscriptionPlan(sub);
  return tpMsgFill(txt,{cliente:c?.name||'cliente',plano:p?.name||''})}}
}

/* ================= FINANCEIRO (padrão AppBarber) ================= */
function finArr(k){const t=tenant();if(!Array.isArray(t[k]))t[k]=[];return t[k]}
function finCan(){return ['owner','manager'].includes(actorRole())}
function finAddDays(iso,n,type){const d=new Date(iso+'T12:00:00');let k=0;while(k<n){d.setDate(d.getDate()+1);if(type==='corridos'||(d.getDay()!==0&&d.getDay()!==6))k++}return dateISO(d)}
function finPayType(method){const s=String(method||'').toLowerCase();return [...(tenant().paymentTypes||[])].sort((a,b)=>String(b.name).length-String(a.name).length).find(p=>s.startsWith(String(p.name).toLowerCase()))||null}
function finMethodBase(method){const pt=finPayType(method);return pt?pt.name:(String(method||'').trim().split(' ')[0]||'Outros')}
function finBrandOf(method){const m=' '+String(method||'').toLowerCase()+' ';return (tenant().cardBrands||[]).find(b=>b.name&&m.includes(' '+String(b.name).toLowerCase()+' '))||null}
// taxa e data de recebimento a partir da bandeira cadastrada (Tipos > Bandeiras)
function finCardInfo(method,date){const pt=finPayType(method),card=pt?pt.card&&pt.card!=='nao':/cr[eé]dito|d[eé]bito/i.test(String(method||''));const b=card?finBrandOf(method):null,fee=b?Math.max(0,Number(b.fee||0)):0;
 return {card,brand:b,fee,recv:b&&Number(b.days)>0&&date?finAddDays(date,Number(b.days),b.dayType):date}}
function finCashAcc(){return (tenant().finAccounts||[]).find(a=>a.cashDefault)?.id||''}
function finAccName(id){return id?(tenant().finAccounts||[]).find(a=>a.id===id)?.name||'-':'-'}
function finAccOptions(first='Nenhuma'){return [['',first],...(tenant().finAccounts||[]).map(a=>[a.id,a.name])]}
function finPayOptions(){payRefresh();return [['','Selecione'],...CMD_PAY_METHODS.map(m=>[m,m])]}
function finTypeName(m){if(m.transferId)return 'TRANSFERÊNCIA';if(m.isVale)return 'VALE PROFISSIONAL';if(m.isCommission)return 'PAGAMENTO DE COMISSÃO';const list=tenant()[m.kind==='in'?'incomeTypes':'expenseTypes']||[];return list.find(x=>x.id===m.typeId)?.name||''}
function finDT(iso){if(!iso)return '';const d=new Date(iso);return isNaN(d)?'':`${fmtDate(dateISO(d))} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`}
function finCashOpenToday(){const s=activeCashSession();return s&&s.openDate===todayISO()?s:null}
function finPrint(title,body){const w=window.open('','_blank','width=820,height=900');if(!w)return toast('Libere as janelas pop-up para imprimir.');
 w.document.write(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(title)}</title><style>body{font:13px Arial,sans-serif;color:#111;margin:24px}h1{font-size:18px;margin:0 0 4px}h2{font-size:14px;margin:18px 0 6px}table{width:100%;border-collapse:collapse;margin-top:8px}th,td{border-bottom:1px solid #ddd;padding:6px;text-align:left}td.r,th.r{text-align:right}.muted{color:#666}.sig{margin-top:60px;border-top:1px solid #333;width:320px;padding-top:6px;text-align:center}</style></head><body><h1>${esc(tenant().name||'BarbeOne')}</h1><div class="muted">${esc(title)} · emitido em ${finDT(new Date().toISOString())}</div>${body}<script>setTimeout(()=>print(),250)<\/script></body></html>`);w.document.close()}
function finCSV(head,rows,name){const csv='\ufeff'+[head,...rows].map(r=>r.map(v=>`"${String(v??'').replace(/"/g,'""')}"`).join(';')).join('\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),500)}
function finMoney(v){return `<b class="${v<0?'fin-neg':'fin-pos'}">${fmtBRL(v)}</b>`}
function finGo(view){state.finView=view;window._finKeep=true;if(state.route==='despesas')renderExpenses();else routeTo('despesas')}
function finHeader(title,sub,help){return `<div class="fin-head"><h2>${esc(title)}${help?` <i class="fin-help" title="${esc(help)}">${apIcon('help')}</i>`:''}</h2>${sub?`<p>${esc(sub)}</p>`:''}</div>`}

// ---------- Entrada / Saída ----------
function finPaidRows(){const t=tenant(),rows=[],cashAcc=finCashAcc(),byDay={};
 (t.cash||[]).forEach(c=>{if(!c.date)return;byDay[c.date]=(byDay[c.date]||0)+(c.type==='entry'?1:-1)*Number(c.amount||0)});
 Object.entries(byDay).forEach(([d,v])=>{if(Math.abs(v)<0.005)return;rows.push({id:'cx_'+d,src:'cash',desc:`Saldo do Caixa do dia: ${fmtDate(d)}`,amount:v,due:d,paid:'',type:'',acc:cashAcc,date:d})});
 finArr('finMoves').filter(m=>m.paidDate).forEach(m=>rows.push({id:m.id,src:'move',m,desc:m.description,amount:(m.kind==='in'?1:-1)*Number(m.amount||0),due:m.dueDate||m.paidDate,paid:m.paidDate,type:finTypeName(m),acc:m.accountId||'',date:m.paidDate}));
 (t.expenses||[]).filter(x=>x.status==='paid').forEach(x=>rows.push({id:x.id,src:'exp',x,desc:x.description,amount:-Number(x.amount||0),due:x.date,paid:x.paymentDate||x.date,type:typeof expenseCategoryMeta==='function'?expenseCategoryMeta(x.category)[2]:'',acc:'',date:x.paymentDate||x.date}));
 return rows}
function finPendingRows(kind){const rows=finArr('finMoves').filter(m=>!m.paidDate&&m.kind===kind).map(m=>({id:m.id,src:'move',m,desc:m.description,amount:Number(m.amount||0),due:m.dueDate,type:finTypeName(m),acc:m.accountId||''}));
 if(kind==='out')(tenant().expenses||[]).filter(x=>x.status!=='paid').forEach(x=>rows.push({id:x.id,src:'exp',x,desc:x.description,amount:Number(x.amount||0),due:x.date,type:typeof expenseCategoryMeta==='function'?expenseCategoryMeta(x.category)[2]:'',acc:''}));
 return rows.sort((a,b)=>String(a.due||'').localeCompare(String(b.due||'')))}
function finRenderES(){const today=todayISO(),st=state.finES||(state.finES={tab:'es',start:addDaysISO(today,-15),end:today,acc:'',q:''});
 if(typeof ensureRecurringExpenses==='function'){try{ensureRecurringExpenses(st.end.slice(0,7))}catch(e){}}
 const accSel=`<select id="finAcc">${finAccOptions('Todos').map(o=>`<option value="${o[0]}" ${st.acc===o[0]?'selected':''}>${esc(o[1])}</option>`).join('')}</select>`;
 const tabs=[['es','Entrada/Saída'],['pagar','Contas a Pagar'],['receber','Contas a Receber']];
 let table='',foot='',csv=[];const q=st.q.toLowerCase().trim(),okQ=r=>!q||`${r.desc} ${r.type}`.toLowerCase().includes(q),okAcc=r=>!st.acc||r.acc===st.acc;
 if(st.tab==='es'){const all=finPaidRows().filter(okAcc),prev=all.filter(r=>r.date<st.start).reduce((n,r)=>n+r.amount,0),rows=all.filter(r=>r.date>=st.start&&r.date<=st.end&&okQ(r)).sort((a,b)=>String(a.date).localeCompare(String(b.date))||(a.src==='cash'?-1:1)),mov=all.filter(r=>r.date>=st.start&&r.date<=st.end).reduce((n,r)=>n+r.amount,0),cur=all.filter(r=>r.date<=today).reduce((n,r)=>n+r.amount,0);
  const act=r=>r.src==='cash'?`<button class="fin-ic teal" data-fin-cx="${r.date}" title="Ver o caixa do dia">${apIcon('list')}</button>`:`<button class="fin-ic orange" data-fin-ed="${r.src}:${r.id}" title="Editar">${apIcon('pen')}</button><button class="fin-ic red" data-fin-del="${r.src}:${r.id}" title="Excluir">${apIcon('trash')}</button>${r.src==='move'&&!r.m.transferId&&!r.m.isCommission?`<button class="fin-ic blue" data-fin-undo="${r.src}:${r.id}" title="Estornar baixa (volta para contas a pagar/receber)">${apIcon('refresh')}</button>`:r.src==='exp'?`<button class="fin-ic blue" data-fin-undo="exp:${r.id}" title="Estornar baixa">${apIcon('refresh')}</button>`:''}<button class="fin-ic pink" data-fin-rec="${r.src}:${r.id}" title="Recibo">${apIcon('receipt')}</button>`;
  table=`<table><thead><tr><th>Tipo</th><th>Descrição</th><th>Valor</th><th>Vencimento</th><th>Baixa</th><th>Despesa/Receita</th><th></th></tr></thead><tbody>
   <tr><td><span class="fin-cd ${prev<0?'d':'c'}">${prev<0?'D':'C'}</span></td><td>Saldo Anterior</td><td>${fmtBRL(prev)}</td><td>${fmtDate(st.start)}</td><td></td><td></td><td></td></tr>
   ${rows.map(r=>`<tr><td><span class="fin-cd ${r.amount<0?'d':'c'}">${r.amount<0?'D':'C'}</span></td><td>${esc(r.desc)}</td><td>${fmtBRL(r.amount)}</td><td>${r.due?fmtDate(r.due):''}</td><td>${r.paid&&r.src!=='cash'?fmtDate(r.paid):''}</td><td>${esc(String(r.type||'').toUpperCase())}</td><td class="fin-acts">${act(r)}</td></tr>`).join('')}</tbody></table>`;
  foot=`<div class="fin-tot"><p>${apIcon('help')}Saldo no fim do período: ${finMoney(prev+mov)}</p><p>${apIcon('help')}Saldo movimentado no período: ${finMoney(mov)}</p><p>${apIcon('help')}Saldo Total (Atual): ${finMoney(cur)}</p></div><p class="fin-count">Mostrando ${rows.length+1} registro(s)</p>`;
  csv=[['Tipo','Descrição','Valor','Vencimento','Baixa','Despesa/Receita'],[prev<0?'D':'C','Saldo Anterior',prev.toFixed(2).replace('.',','),fmtDate(st.start),'',''],...rows.map(r=>[r.amount<0?'D':'C',r.desc,r.amount.toFixed(2).replace('.',','),r.due?fmtDate(r.due):'',r.paid?fmtDate(r.paid):'',r.type])];
 }else{const kind=st.tab==='pagar'?'out':'in',rows=finPendingRows(kind).filter(r=>okAcc(r)&&okQ(r)&&(!r.due||r.due<=st.end)),tot=rows.reduce((n,r)=>n+r.amount,0),late=rows.filter(r=>r.due&&r.due<today).reduce((n,r)=>n+r.amount,0);
  table=`<table><thead><tr><th>Descrição</th><th>Valor</th><th>Vencimento</th><th>${kind==='out'?'Despesa':'Receita'}</th><th>Conta</th><th></th></tr></thead><tbody>${rows.map(r=>`<tr class="${r.due&&r.due<today?'fin-late':''}"><td>${esc(r.desc)}</td><td>${fmtBRL(r.amount)}</td><td>${r.due?fmtDate(r.due):''}${r.due&&r.due<today?' <em>vencida</em>':''}</td><td>${esc(String(r.type||'').toUpperCase())}</td><td>${esc(finAccName(r.acc))}</td><td class="fin-acts"><button class="cl-b view" data-fin-pay="${r.src}:${r.id}">${kind==='out'?'Pagar':'Receber'}</button><button class="fin-ic orange" data-fin-ed="${r.src}:${r.id}" title="Editar">${apIcon('pen')}</button><button class="fin-ic red" data-fin-del="${r.src}:${r.id}" title="Excluir">${apIcon('trash')}</button></td></tr>`).join('')||`<tr><td colspan="6" class="fin-empty">Nenhum registro encontrado</td></tr>`}</tbody></table>`;
  foot=`<div class="fin-tot"><p>Total ${kind==='out'?'a pagar':'a receber'} até ${fmtDate(st.end)}: ${finMoney(kind==='out'?-tot:tot)}</p><p>Vencido: ${finMoney(kind==='out'?-late:late)}</p></div>`;
  csv=[['Descrição','Valor','Vencimento','Tipo','Conta'],...rows.map(r=>[r.desc,r.amount.toFixed(2).replace('.',','),r.due?fmtDate(r.due):'',r.type,finAccName(r.acc)])]}
 $('#content').innerHTML=`<div class="cl-page fin">${finHeader('Entrada / Saída')}
  <div class="apl-tabs">${tabs.map(([k,l])=>`<button data-fin-tab="${k}" class="${st.tab===k?'on':''}">${l}</button>`).join('')}</div>
  <div class="fin-btns"><button class="cl-btn green" id="finMov">${apIcon('plus')}Movimentação</button><button class="cl-btn blue" id="finTransf">Transferência entre contas</button><button class="cl-btn orange" id="finVale">${apIcon('user')}Vale</button></div>
  <div class="fin-filter"><label>Data Início<input type="date" id="finS" value="${st.start}"></label><label>Data Fim<input type="date" id="finE" value="${st.end}"></label><label>Conta${accSel}</label><button class="cl-btn green" id="finHoje">Hoje</button><button class="cl-btn blue fin-go" id="finGo">${apIcon('search')}Filtrar</button></div>
  <div class="cl-tools"><div class="cl-exp"><button id="finCsv">Excel</button><button id="finPrint">Imprimir</button></div><label class="cl-search">Pesquisar<input id="finQ" value="${esc(st.q)}" placeholder="Pesquisar"></label></div>
  <div class="cl-table fin-table">${table}</div>${foot}</div>`;
 const apply=()=>{const a=$('#finS').value,b=$('#finE').value;if(!a||!b)return toast('Informe as duas datas.');if(a>b)return toast('A data inicial não pode ser maior que a final.');Object.assign(st,{start:a,end:b,acc:$('#finAcc').value});finRenderES()};
 $('#finGo').onclick=apply;$('#finHoje').onclick=()=>{$('#finS').value=today;$('#finE').value=today;apply()};
 $$('[data-fin-tab]').forEach(b=>b.onclick=()=>{st.tab=b.dataset.finTab;finRenderES()});
 let tm;$('#finQ').oninput=e=>{clearTimeout(tm);tm=setTimeout(()=>{st.q=e.target.value;finRenderES();const i=$('#finQ');i.focus();i.setSelectionRange(i.value.length,i.value.length)},300)};
 $('#finCsv').onclick=()=>finCSV(csv[0],csv.slice(1),`entrada-saida-${st.start}-${st.end}.csv`);
 $('#finPrint').onclick=()=>finPrint(`Entrada / Saída · ${fmtDate(st.start)} a ${fmtDate(st.end)}`,$('.fin-table').innerHTML.replace(/<button[\s\S]*?<\/button>/g,'')+($('.fin-tot')?.outerHTML||''));
 $('#finMov').onclick=()=>finMoveModal('',st.tab==='receber'?'in':'out');$('#finTransf').onclick=finTransferModal;$('#finVale').onclick=finValeModal;
 const find=key=>{const [src,id]=key.split(':');return src==='move'?{src,m:finArr('finMoves').find(x=>x.id===id)}:{src,x:(tenant().expenses||[]).find(x=>String(x.id)===id)}};
 $$('[data-fin-cx]').forEach(b=>b.onclick=()=>openCashReportModal(b.dataset.finCx,b.dataset.finCx));
 $$('[data-fin-ed]').forEach(b=>b.onclick=()=>{const f=find(b.dataset.finEd);if(f.src==='exp'&&f.x)return expenseModal(f.x.id);if(!f.m)return;if(f.m.transferId)return toast('Transferência não pode ser editada. Exclua e lance de novo.');finMoveModal(f.m.id)});
 $$('[data-fin-del]').forEach(b=>b.onclick=()=>{const f=find(b.dataset.finDel);if(f.src==='exp'&&f.x)return deleteExpense(f.x.id);if(!f.m)return;if(f.m.isCommission)return toast('Este lançamento é de pagamento de comissão. Estorne em Comissões > Extratos.');
  if(!confirm(f.m.transferId?'Excluir esta transferência (as duas contas)?':`Excluir "${f.m.description}"?`))return;const t=tenant();t.finMoves=finArr('finMoves').filter(x=>x.id!==f.m.id&&!(f.m.transferId&&x.transferId===f.m.transferId));saveAccount();toast('Lançamento excluído.');finRenderES()});
 $$('[data-fin-undo]').forEach(b=>b.onclick=()=>{const f=find(b.dataset.finUndo);if(!confirm('Estornar a baixa? O lançamento volta para contas a pagar/receber.'))return;if(f.src==='exp'&&f.x){f.x.status='pending';f.x.paymentDate=''}else if(f.m){f.m.paidDate='';f.m.updatedAt=new Date().toISOString()}saveAccount();toast('Baixa estornada.');finRenderES()});
 $$('[data-fin-rec]').forEach(b=>b.onclick=()=>{const f=find(b.dataset.finRec),o=f.m||f.x;if(!o)return;const kind=f.m?f.m.kind:'out';finPrint('Recibo',`<h2>Recibo de ${kind==='in'?'recebimento':'pagamento'}</h2><table><tr><th>Descrição</th><td>${esc(o.description)}</td></tr><tr><th>Valor</th><td>${fmtBRL(Number(o.amount||0))}</td></tr><tr><th>Data</th><td>${fmtDate(f.m?f.m.paidDate||f.m.dueDate:o.paymentDate||o.date)}</td></tr>${f.m?.method?`<tr><th>Forma</th><td>${esc(f.m.method)}</td></tr>`:''}</table><div class="sig">Assinatura</div>`)});
 $$('[data-fin-pay]').forEach(b=>b.onclick=()=>finPayModal(find(b.dataset.finPay)));
}
function finTypeOptions(kind){return [['','Selecione'],...((tenant()[kind==='in'?'incomeTypes':'expenseTypes'])||[]).map(x=>[x.id,x.name])]}
function finMoveModal(id,kindDef='out'){if(!finCan())return toast('Sem permissão.');const list=finArr('finMoves'),cur=id?list.find(x=>x.id===id):null,today=todayISO(),kind=cur?.kind||kindDef;
 const fields=[{id:'kind',label:'Tipo',type:'select',half:true,req:true,value:kind,options:[['out','Saída (despesa)'],['in','Entrada (receita)']]},
  {id:'type',label:'Despesa/Receita',type:'select',half:true,value:cur?.typeId||'',options:finTypeOptions(kind),help:'Cadastre em Tipos > Despesas ou Receitas.'},
  {id:'desc',label:'Descrição',req:true,value:cur?.description||'',ph:'Ex: Aluguel, conta de luz'},
  {id:'amount',label:'Valor',type:'number',step:'0.01',req:true,half:true,value:cur?String(cur.amount):''},
  {id:'due',label:'Vencimento',type:'date',req:true,half:true,value:cur?.dueDate||today},
  {id:'acc',label:'Conta',type:'select',half:true,value:cur?.accountId||'',options:finAccOptions()},
  {id:'method',label:'Forma de pagamento',type:'select',half:true,value:cur?.method||'',options:finPayOptions()},
  {id:'paid',label:'Já foi pago/recebido?',type:'select',half:true,value:cur?(cur.paidDate?'1':'0'):'1',options:[['1','Sim'],['0','Não']]},
  {id:'paidDate',label:'Data da baixa',type:'date',half:true,value:cur?.paidDate||today}];
 if(!cur)fields.push({id:'rep',label:'Repetir (meses)',type:'number',half:true,value:'1',help:'Cria um lançamento por mês, com o mesmo valor (ex.: aluguel).'},{id:'cash',label:'Lançar no caixa aberto?',type:'select',half:true,value:'0',options:[['0','Não'],['1','Sim']],help:'Sim: o valor entra/sai do caixa de hoje em vez do financeiro.'});
 tpForm({title:cur?'Editar Movimentação':'Nova Movimentação',icon:'coins',box:'Dados Movimentação',edit:!!cur,fields,after:()=>renderExpenses(),
  bind:()=>{const k=$('#tp_kind'),ty=$('#tp_type'),pd=$('#tp_paid'),pdd=$('#tp_paidDate');k.onchange=()=>{ty.innerHTML=finTypeOptions(k.value).map(o=>`<option value="${o[0]}">${esc(o[1])}</option>`).join('')};const sync=()=>{pdd.disabled=pd.value!=='1'};pd.onchange=sync;sync()},
  onSave:v=>{const amount=Math.round(Number(String(v.amount).replace(',','.'))*100)/100;if(!(amount>0)){toast('Informe um valor maior que zero.');return false}
   const paid=v.paid==='1',paidDate=paid?(v.paidDate||today):'',now=new Date().toISOString();
   if(cur){Object.assign(cur,{kind:v.kind,typeId:v.type,description:v.desc,amount,dueDate:v.due,accountId:v.acc,method:v.method,paidDate,updatedAt:now});toast('Movimentação atualizada.');return}
   const rep=Math.min(60,Math.max(1,Math.floor(Number(v.rep||1))));
   if(v.cash==='1'){const ses=finCashOpenToday();if(!ses){toast('Abra o caixa de hoje para lançar no caixa.');return false}if(rep>1){toast('Para lançar no caixa use repetir = 1.');return false}if(!v.method){toast('Escolha a forma de pagamento.');return false}
    tenant().cash.push({id:uid(),type:v.kind==='in'?'entry':'expense',description:v.desc,amount,date:ses.openDate,category:finTypeName({kind:v.kind,typeId:v.type})||(v.kind==='in'?'Outros':'Outros'),method:v.method,createdBy:actor().name,createdByRole:actorRole(),createdAt:now});toast('Lançado no caixa de hoje.');return}
   const grp=rep>1?uid():'';for(let i=0;i<rep;i++){const due=i?(()=>{const d=new Date(v.due+'T12:00:00');d.setMonth(d.getMonth()+i);return dateISO(d)})():v.due;
    list.push({id:uid(),kind:v.kind,typeId:v.type,description:rep>1?`${v.desc} (${i+1}/${rep})`:v.desc,amount,dueDate:due,accountId:v.acc,method:v.method,paidDate:i===0?paidDate:'',groupId:grp,createdBy:actor().name,createdAt:now})}
   toast(rep>1?`${rep} lançamentos criados.`:'Movimentação cadastrada.')}})}
function finPayModal(f){const today=todayISO(),kind=f.src==='move'?f.m?.kind:'out',o=f.m||f.x;if(!o)return;
 tpForm({title:kind==='in'?'Receber':'Pagar',icon:'check',box:`${o.description} · ${fmtBRL(Number(o.amount||0))}`,edit:true,after:()=>renderExpenses(),fields:[
  {id:'date',label:'Data da baixa',type:'date',req:true,half:true,value:today},
  ...(f.src==='move'?[{id:'acc',label:'Conta',type:'select',half:true,value:o.accountId||'',options:finAccOptions()},{id:'method',label:'Forma de pagamento',type:'select',value:o.method||'',options:finPayOptions()}]:[])],
  onSave:v=>{if(f.src==='exp'){o.status='paid';o.paymentDate=v.date;o.updatedAt=new Date().toISOString()}else Object.assign(o,{paidDate:v.date,accountId:v.acc,method:v.method,updatedAt:new Date().toISOString()});toast(kind==='in'?'Recebimento registrado.':'Pagamento registrado.')}})}
function finTransferModal(){if(!finCan())return toast('Sem permissão.');const accs=tenant().finAccounts||[];if(accs.length<2)return toast('Cadastre pelo menos duas contas em Tipos > Contas.');
 const opts=accs.map(a=>[a.id,a.name]);
 tpForm({title:'Transferência entre contas',icon:'refresh',box:'Dados Transferência',fields:[
  {id:'from',label:'Conta de origem',type:'select',req:true,half:true,value:opts[0][0],options:opts},{id:'to',label:'Conta de destino',type:'select',req:true,half:true,value:opts[1][0],options:opts},
  {id:'amount',label:'Valor',type:'number',step:'0.01',req:true,half:true},{id:'date',label:'Data',type:'date',req:true,half:true,value:todayISO()},{id:'desc',label:'Descrição',ph:'Ex: Depósito do caixa no banco'}],after:()=>renderExpenses(),
  onSave:v=>{const amount=Math.round(Number(v.amount)*100)/100;if(!(amount>0)){toast('Informe o valor.');return false}if(v.from===v.to){toast('Escolha contas diferentes.');return false}
   const tid=uid(),now=new Date().toISOString(),d=v.desc||'Transferência entre contas',l=finArr('finMoves');
   l.push({id:uid(),kind:'out',transferId:tid,description:`${d} · para ${finAccName(v.to)}`,amount,dueDate:v.date,paidDate:v.date,accountId:v.from,createdBy:actor().name,createdAt:now},{id:uid(),kind:'in',transferId:tid,description:`${d} · de ${finAccName(v.from)}`,amount,dueDate:v.date,paidDate:v.date,accountId:v.to,createdBy:actor().name,createdAt:now});toast('Transferência registrada.')}})}
function finValeModal(){if(typeof canIssueVale==='function'&&!canIssueVale())return toast('Somente o proprietário pode lançar vale para profissional.');const t=tenant(),pros=t.professionals.filter(p=>p.active!==false);if(!pros.length)return toast('Cadastre profissionais primeiro.');
 tpForm({title:'Vale para Profissional',icon:'user',box:'Dados Vale',fields:[
  {id:'pro',label:'Profissional',type:'select',req:true,value:'',options:[['','Selecione'],...pros.map(p=>[p.id,p.name])]},
  {id:'amount',label:'Valor',type:'number',step:'0.01',req:true,half:true},{id:'date',label:'Data',type:'date',req:true,half:true,value:todayISO()},
  {id:'desc',label:'Descrição',ph:'Ex: adiantamento, diária'},{id:'acc',label:'Conta',type:'select',half:true,value:'',options:finAccOptions()},{id:'method',label:'Forma de pagamento',type:'select',half:true,value:'',options:finPayOptions()},
  {id:'cash',label:'Retirar do caixa aberto?',type:'select',value:'0',options:[['0','Não, sai do financeiro'],['1','Sim, sai do caixa de hoje']],note:'O vale é descontado da comissão do profissional.'}],after:()=>{if(state.route==='despesas')renderExpenses();else if(state.route==='comissoes')renderCommissions()},
  onSave:v=>{const p=t.professionals.find(x=>x.id===v.pro),amount=Math.round(Number(v.amount)*100)/100;if(!p){toast('Selecione o profissional.');return false}if(!(amount>0)){toast('Informe o valor.');return false}const now=new Date().toISOString();
   if(v.cash==='1'){const ses=finCashOpenToday();if(!ses){toast('Abra o caixa de hoje para retirar o vale do caixa.');return false}t.cash.push({id:uid(),type:'expense',description:`Vale profissional ${p.name}${v.desc?' · '+v.desc:''}`,amount,date:ses.openDate,category:'Vale',method:v.method||'Dinheiro',professionalId:p.id,professionalName:p.name,isProfessionalVale:true,createdBy:actor().name,createdByRole:actorRole(),createdAt:now})}
   else finArr('finMoves').push({id:uid(),kind:'out',isVale:true,professionalId:p.id,professionalName:p.name,description:`Vale no FINANCEIRO para o profissional ${p.name}${v.desc?': '+v.desc:''}`,amount,dueDate:v.date,paidDate:v.date,accountId:v.acc,method:v.method,createdBy:actor().name,createdAt:now});
   toast(`Vale de ${fmtBRL(amount)} lançado para ${p.name}.`)}})}

// ---------- Comissões ----------
const FIN_SECS=[['vale','Vales/Adiantamentos',-1],['cmd','Comandas de Consumo',-1],['serv','Serviços',1],['prod','Produtos',1],['pkg','Pacotes',1],['tip','Gorjetas',1],['bonus','Bonificações',1],['desc','Descontos',-1],['remun','Remunerações',1],['ded','Deduções',-1],['assin','Assinaturas',1]];
const FIN_COM_TYPES=[['sint','Todos - Sintético',null],['tot','Totais - Analítico',null],['serv','Serviço',['serv']],['prod','Produto',['prod']],['pkg','Pacotes',['pkg']],['spp','Serviço/Produto/Pacotes - Analítico',['serv','prod','pkg']],['vale','Vale / Adiantamento',['vale']],['cmd','Comandas de Profissionais',['cmd']],['bonus','Bonificações',['bonus']],['desc','Descontos',['desc']],['assin','Assinaturas',['assin']]];
function finComPaidMap(){const m=new Map();finArr('commissionPayments').filter(x=>x.kind==='payment').forEach(p=>(p.paidIds||[]).forEach(id=>m.set(id,p.id)));return m}
function finExtenso(v){const U=['','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','quatorze','quinze','dezesseis','dezessete','dezoito','dezenove'],D=['','','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa'],C=['','cento','duzentos','trezentos','quatrocentos','quinhentos','seiscentos','setecentos','oitocentos','novecentos'];
 const g=n=>{if(!n)return '';if(n===100)return 'cem';const h=Math.floor(n/100),r=n%100,p=[];if(h)p.push(C[h]);if(r)p.push(r<20?U[r]:D[Math.floor(r/10)]+(r%10?' e '+U[r%10]:''));return p.join(' e ')};
 const num=n=>{if(!n)return 'zero';const mi=Math.floor(n/1e6),mil=Math.floor(n%1e6/1000),r=n%1000,p=[];if(mi)p.push(mi===1?'um milhão':g(mi)+' milhões');if(mil)p.push(mil===1?'mil':g(mil)+' mil');let s=p.join(' ');if(r)s+=(s?((r<100||r%100===0)?' e ':' '):'')+g(r);return s};
 const cents=Math.round(Math.abs(Number(v)||0)*100),i=Math.floor(cents/100),c=cents%100;let s=i||!c?`${num(i)} ${i===1?'real':'reais'}`:'';if(i>=1e6&&i%1e6===0)s=s.replace(/(milhão|milhões) reais$/,'$1 de reais');if(c)s+=(s?' e ':'')+`${num(c)} ${c===1?'centavo':'centavos'}`;return s.toUpperCase()}
function finComLines(start,end,proIds){const t=tenant(),L=[],ids=new Set(proIds),proOf=id=>t.professionals.find(p=>p.id===id);
 closedOrders().filter(o=>ids.has(o.professionalId)&&dateInRange(o.closedDate||o.date,start,end)&&!(typeof cmdIsStaff==='function'&&cmdIsStaff(o))).forEach(o=>{
  const p=proOf(o.professionalId),cd=orderCommissionData(o,p),b=orderBreakdown(o),date=o.closedDate||o.date,parts=o.paymentParts||[];
  const charged=parts.reduce((n,r)=>n+Number(r.amount||0),0)||Number(o.chargedAmount??orderTotal(o))||0;let fee=0;
  const pays=parts.length?parts.map(r=>{const ci=finCardInfo(`${r.method}${r.brand?' '+r.brand:''}`,date),f=Number(r.amount||0)*ci.fee/100;fee+=f;return {m:finMethodBase(r.method),label:`${r.method}${r.brand?' '+r.brand:''}`,v:Number(r.amount||0),f}}):[{m:o.paymentMethod||'Não informado',label:o.paymentMethod||'Não informado',v:charged,f:0}];
  const fr=charged>0?Math.min(1,fee/charged):0,tip=Number(cd.tip||0),payLabel=pays.map(x=>x.label).join(' + ').toUpperCase(),client=clientNameFor(o),gross=b.itemsGross||b.service+b.product||0,disc=gross>0?(gross-Number(b.discount||0))/gross:1;
  const spread=(items,total,rateOf,sec)=>{const raw=items.map(i=>orderItemTotal(i)*disc*rateOf(i)/100),sum=raw.reduce((n,x)=>n+x,0);items.forEach((i,k)=>{const v=sum>0?raw[k]/sum*total:(items.length?total/items.length:0);if(Math.abs(v)<0.005&&total<=0)return;L.push({id:`o:${o.id}:${sec}:${k}`,sec,pro:o.professionalId,item:i.name||'',date,stamp:o.closedAt||date,bruto:v,liq:v*(1-fr/2),desc:v*(1-fr),client,pay:payLabel,ref:o})})};
  const svc=(o.items||[]).filter(i=>i.type!=='product'&&!i.productId),prd=(o.items||[]).filter(i=>i.type==='product'||i.productId);
  spread(svc,Math.max(0,cd.serviceCommission-tip),i=>typeof svcRateFor==='function'&&i.serviceId?svcRateFor(i.serviceId,o.professionalId,cd.serviceRate):cd.serviceRate,'serv');
  spread(prd,cd.productCommission,i=>{const pr=t.products.find(x=>x.id===i.productId);return pr&&pr.commission!==''&&pr.commission!=null?Number(pr.commission):cd.productRate},'prod');
  if(tip>0)L.push({id:`o:${o.id}:tip`,sec:'tip',pro:o.professionalId,item:'Gorjeta',date,stamp:o.closedAt||date,bruto:tip,liq:tip*(1-fr/2),desc:tip*(1-fr),client,pay:payLabel,ref:o});
  L.push({id:`o:${o.id}:rec`,sec:'_rec',pro:o.professionalId,date,charged,fee,discount:Number(b.discount||0),pays})});
 (t.packageSales||[]).filter(s=>ids.has(s.professionalId)&&s.status!=='cancelled'&&dateInRange(s.date,start,end)&&Number(s.commissionAmount||0)>0).forEach(s=>{const v=Number(s.commissionAmount||0);L.push({id:'p:'+s.id,sec:'pkg',pro:s.professionalId,item:s.name,date:s.date,stamp:s.soldAt||s.date,bruto:v,liq:v,desc:v,client:s.clientName||'',pay:'PACOTE'})});
 finArr('commissionPayments').filter(a=>a.kind==='adjust'&&ids.has(a.professionalId)&&dateInRange(a.date,start,end)).forEach(a=>{const v=Number(a.amount||0);L.push({id:'a:'+a.id,sec:a.adjType,pro:a.professionalId,item:a.description||a.typeName||'',date:a.date,stamp:a.createdAt||a.date,bruto:v,liq:v,desc:v,client:'',pay:'',adj:a})});
 (t.cash||[]).filter(c=>ids.has(c.professionalId)&&(c.category==='Vale'||c.isProfessionalVale===true)&&c.type!=='entry'&&dateInRange(c.date,start,end)).forEach(c=>{const v=Number(c.amount||0);L.push({id:'c:'+c.id,sec:c.method==='Pagamento Comanda Barbeiro'?'cmd':'vale',pro:c.professionalId,item:c.description||'Vale',date:c.date,stamp:c.createdAt||c.date,bruto:v,liq:v,desc:v,client:'',pay:String(c.method||'').toUpperCase()})});
 finArr('finMoves').filter(m=>m.isVale&&m.paidDate&&ids.has(m.professionalId)&&dateInRange(m.paidDate,start,end)).forEach(m=>{const v=Number(m.amount||0);L.push({id:'m:'+m.id,sec:'vale',pro:m.professionalId,item:m.description,date:m.paidDate,stamp:m.createdAt||m.paidDate,bruto:v,liq:v,desc:v,client:'',pay:String(m.method||'FINANCEIRO').toUpperCase()})});
 return L}
function finComSum(lines){const S={},cols=['bruto','liq','desc'];FIN_SECS.forEach(([k])=>S[k]={bruto:0,liq:0,desc:0});let credit={bruto:0,liq:0,desc:0},debit=0,receb={bruto:0,liq:0,desc:0},descontos=0;const pays={};
 lines.forEach(l=>{if(l.sec==='_rec'){receb.bruto+=l.charged;receb.liq+=l.charged-l.fee/2;receb.desc+=l.charged-l.fee;descontos+=l.discount;l.pays.forEach(p=>{const x=pays[p.m]||(pays[p.m]={bruto:0,liq:0,desc:0});x.bruto+=p.v;x.liq+=p.v-p.f/2;x.desc+=p.v-p.f});return}
  const sec=FIN_SECS.find(s=>s[0]===l.sec);if(!sec)return;cols.forEach(c=>S[l.sec][c]+=l[c]);if(sec[2]>0)cols.forEach(c=>credit[c]+=l[c]);else debit+=l.bruto});
 const saldo={bruto:credit.bruto-debit,liq:credit.liq-debit,desc:credit.desc-debit};return {S,credit,debit,saldo,receb,descontos,pays}}
function finComState(){const today=todayISO();return state.finCom||(state.finCom={tab:'com',start:today.slice(0,8)+'01',end:today,type:'sint',show:'nao',proStatus:'ativos',pro:'',unsel:new Set()})}
function finComFiltered(st){const t=tenant(),pros=t.professionals.filter(p=>st.proStatus==='todos'||(st.proStatus==='ativos'?p.active!==false:p.active===false)),proIds=st.pro?[st.pro]:pros.map(p=>p.id),paid=finComPaidMap();
 const all=finComLines(st.start,st.end,proIds),keep=l=>{const lid=l.sec==='_rec'?l.id:l.id;const isPaid=paid.has(lid);return st.show==='todas'||(st.show==='pagas'?isPaid:!isPaid)};
 const lines=all.filter(keep),sel=lines.filter(l=>!st.unsel.has(l.id));return {pros,proIds,lines,sel,sum:finComSum(sel)}}
function finRenderComissoes(){if(!finCan())return routeTo('dashboard');const st=finComState(),t=tenant();
 const proSel=`<select id="fcPro"><option value="">Todos</option>${t.professionals.filter(p=>st.proStatus==='todos'||(st.proStatus==='ativos'?p.active!==false:p.active===false)).map(p=>`<option value="${p.id}" ${st.pro===p.id?'selected':''}>${esc(String(p.name).toUpperCase())}</option>`).join('')}</select>`;
 const head=`<div class="cl-page fin">${finHeader('Comissões/Profissionais','','Comissão de serviços, produtos, pacotes e gorjetas menos vales, consumo e deduções. Bruto, Líquido e Descontado usam a taxa cadastrada em Tipos > Bandeiras.')}
  <div class="apl-tabs"><button data-fc-tab="com" class="${st.tab==='com'?'on':''}">Comissões</button><button data-fc-tab="ext" class="${st.tab==='ext'?'on':''}">Extratos</button></div>`;
 if(st.tab==='ext'){const rows=finArr('commissionPayments').filter(p=>p.kind==='payment'&&dateInRange(p.date,st.start,st.end)&&(!st.pro||p.professionalId===st.pro)).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
  $('#content').innerHTML=head+`<div class="fin-filter"><label>Data Inicial*<input type="date" id="fcS" value="${st.start}"></label><label>Data Final*<input type="date" id="fcE" value="${st.end}"></label><label>Profissionais${proSel}</label><button class="cl-btn blue fin-go" id="fcGo">Pesquisar</button></div>
   <div class="cl-table fin-table"><table><thead><tr><th>Data</th><th>Profissional</th><th>Período</th><th>Base</th><th>Valor pago</th><th>Forma</th><th>Responsável</th><th></th></tr></thead><tbody>${rows.map(p=>`<tr><td>${fmtDate(p.date)}</td><td>${esc(p.professionalName||'')}</td><td>${fmtDate(p.start)} a ${fmtDate(p.end)}</td><td>${({desc:'Descontado',liq:'Líquido',bruto:'Bruto'})[p.basis]||''}</td><td><b>${fmtBRL(p.amount)}</b>${p.caixinha>0?`<small> (+ caixinha ${fmtBRL(p.caixinha)})</small>`:''}</td><td>${esc(p.method||'')}</td><td>${esc(p.createdBy||'')}</td><td class="fin-acts"><button class="fin-ic pink" data-fcx-rec="${p.id}" title="Recibo">${apIcon('receipt')}</button><button class="fin-ic red" data-fcx-del="${p.id}" title="Estornar pagamento">${apIcon('trash')}</button></td></tr>`).join('')||`<tr><td colspan="8" class="fin-empty">Nenhum pagamento no período</td></tr>`}</tbody></table></div><p class="fin-count">Total pago no período: <b>${fmtBRL(rows.reduce((n,p)=>n+Number(p.amount||0),0))}</b></p></div>`;
  finComBindFilters(st);
  $$('[data-fcx-rec]').forEach(b=>b.onclick=()=>{const p=finArr('commissionPayments').find(x=>x.id===b.dataset.fcxRec);if(p)finComReceiptPrint(p.receipt||{})});
  $$('[data-fcx-del]').forEach(b=>b.onclick=()=>{const l=finArr('commissionPayments'),p=l.find(x=>x.id===b.dataset.fcxDel);if(!p||!confirm(`Estornar o pagamento de ${fmtBRL(p.amount)} para ${p.professionalName}? Os itens voltam a aparecer como não pagos.`))return;
   tenant().commissionPayments=l.filter(x=>x.id!==p.id);if(p.moveId)tenant().finMoves=finArr('finMoves').filter(m=>m.id!==p.moveId);if(p.tipsId)tenant().tipsBox=finArr('tipsBox').filter(m=>m.id!==p.tipsId);saveAccount();toast(p.cashId?'Pagamento estornado. A saída lançada no caixa continua lá: lance uma entrada no caixa se o dinheiro voltou.':'Pagamento estornado.');finRenderComissoes()});
  return}
 const d=finComFiltered(st),s=d.sum,one=st.pro?t.professionals.find(p=>p.id===st.pro):null,typ=FIN_COM_TYPES.find(x=>x[0]===st.type)||FIN_COM_TYPES[0];
 let body='';
 if(st.type==='sint'&&!one){const rows=d.pros.filter(p=>d.proIds.includes(p.id)).map(p=>({p,s:finComSum(d.sel.filter(l=>l.pro===p.id))})).filter(x=>x.s.credit.bruto||x.s.debit||x.s.receb.bruto);
  body=`<div class="cl-table fin-table"><table><thead><tr><th>Profissional</th><th>Serviços</th><th>Produtos</th><th>Pacotes</th><th>Gorjetas</th><th>Bonif./Remun.</th><th>Vales/Consumo/Deduções</th><th>Saldo Bruto</th><th>Saldo Líquido</th><th>Saldo Descontado</th><th></th></tr></thead><tbody>${rows.map(({p,s})=>`<tr><td><b>${esc(String(p.name).toUpperCase())}</b></td><td>${fmtBRL(s.S.serv.bruto)}</td><td>${fmtBRL(s.S.prod.bruto)}</td><td>${fmtBRL(s.S.pkg.bruto)}</td><td>${fmtBRL(s.S.tip.bruto)}</td><td>${fmtBRL(s.S.bonus.bruto+s.S.remun.bruto+s.S.assin.bruto)}</td><td class="fin-neg">${fmtBRL(-s.debit)}</td><td>${finMoney(s.saldo.bruto)}</td><td>${finMoney(s.saldo.liq)}</td><td>${finMoney(s.saldo.desc)}</td><td><button class="cl-b view" data-fc-open="${p.id}">Ver</button></td></tr>`).join('')||`<tr><td colspan="11" class="fin-empty">Nenhuma comissão no período</td></tr>`}</tbody></table></div><p class="fin-count">Escolha um profissional para pagar a comissão e gerar o recibo.</p>`}
 else if(st.type==='sint'){const r=(k,l,neg)=>{const x=s.S[k];return `<tr><td class="${neg?'fin-lneg':'fin-lpos'}">${l}</td><td>${fmtBRL(neg?-x.bruto:x.bruto)}</td><td>${neg?'-':fmtBRL(x.liq)}</td><td>${neg?'-':fmtBRL(x.desc)}</td></tr>`};
  body=`<div class="cl-table fin-table fin-sint"><table><thead><tr><th></th><th>Bruto</th><th>Líquido</th><th>Descontado</th></tr></thead><tbody>${r('serv','Serviços')}${r('prod','Produtos')}${r('pkg','Pacotes')}${r('tip','Gorjetas')}${r('bonus','Bonificações')}${r('remun','Remunerações')}${r('assin','Assinaturas')}${r('desc','Desconto',1)}${r('ded','Deduções',1)}${r('cmd','Comandas',1)}${r('vale','Vales',1)}
   <tr><td class="fin-lsaldo">SALDO</td><td>${finMoney(s.saldo.bruto)}</td><td>${finMoney(s.saldo.liq)}</td><td>${finMoney(s.saldo.desc)}</td></tr><tr><td><b>Recebimentos</b></td><td>${fmtBRL(s.receb.bruto)}</td><td>${fmtBRL(s.receb.liq)}</td><td>${fmtBRL(s.receb.desc)}</td></tr><tr><td><b>Descontos</b></td><td>${fmtBRL(s.descontos)}</td><td>-</td><td>-</td></tr>
   <tr class="fin-pm"><td>Forma de Pagamento</td><td>Valor</td><td>Valor (Taxas divididas)</td><td>Valor (Taxas descontadas)</td></tr>${Object.entries(s.pays).map(([m,x])=>`<tr class="fin-pm"><td>${esc(String(m).toUpperCase())}</td><td>${fmtBRL(x.bruto)}</td><td>${fmtBRL(x.liq)}</td><td>${fmtBRL(x.desc)}</td></tr>`).join('')}<tr class="fin-pm"><td colspan="4"><small>Valores informativos sem descontos, para valores com descontos de vales e comandas de consumo consulte as colunas 'Saldo'.</small></td></tr></tbody></table></div>`}
 else{const secs=typ[2]||FIN_SECS.map(x=>x[0]),proName=id=>String(t.professionals.find(p=>p.id===id)?.name||'').toUpperCase();
  body=`<div class="cl-table fin-table fin-ana"><table><thead><tr><th class="fin-ck"><input type="checkbox" id="fcAll" ${d.lines.filter(l=>l.sec!=='_rec'&&secs.includes(l.sec)).every(l=>!st.unsel.has(l.id))?'checked':''}></th><th>Profissional</th><th>Item</th><th>Data</th><th>Bruto</th><th>Líquido</th><th>Descontado</th><th>Cliente</th><th>Pagamento</th></tr></thead><tbody>${secs.map(k=>{const sec=FIN_SECS.find(x=>x[0]===k),ls=d.lines.filter(l=>l.sec===k).sort((a,b)=>String(a.stamp).localeCompare(String(b.stamp))),x=s.S[k];
   return `<tr class="fin-sec ${sec[2]<0?'neg':''}"><td colspan="9">${sec[1].toUpperCase()}</td></tr>${ls.map(l=>`<tr class="${st.unsel.has(l.id)?'':'fin-on'}"><td class="fin-ck"><input type="checkbox" data-fc-ck="${l.id}" ${st.unsel.has(l.id)?'':'checked'}></td><td>${esc(proName(l.pro))}</td><td>${esc(l.item)}</td><td>${l.stamp&&String(l.stamp).length>10?finDT(l.stamp):fmtDate(l.date)}</td><td>${fmtBRL(l.bruto)}</td><td>${fmtBRL(l.liq)}</td><td>${fmtBRL(l.desc)}</td><td>${esc(l.client)}</td><td>${esc(l.pay)}</td></tr>`).join('')}<tr class="fin-subtot"><td></td><td>TOTAL: ${fmtBRL(x.bruto)}</td>${sec[2]>0?`<td>TOTAL LÍQ: ${fmtBRL(x.liq)}</td><td colspan="6">TOTAL DESCONTADO: ${fmtBRL(x.desc)}</td>`:'<td colspan="7"></td>'}</tr>`}).join('')}
   <tr class="fin-sec"><td colspan="9">TOTAIS</td></tr><tr class="fin-totrow"><td></td><td colspan="2">TOTAL BRUTO: <b>${fmtBRL(s.credit.bruto)}</b></td><td colspan="2">TOTAL LÍQUIDO: <b>${fmtBRL(s.credit.liq)}</b></td><td colspan="4">TOTAL DESCONTADO: <b>${fmtBRL(s.credit.desc)}</b></td></tr>
   <tr class="fin-totrow neg"><td></td><td colspan="2">Comandas do Profissional: ${fmtBRL(s.S.cmd.bruto)}</td><td colspan="2">Vale/Adiantamento: ${fmtBRL(s.S.vale.bruto)}</td><td>Descontos: ${fmtBRL(s.S.desc.bruto)}</td><td colspan="3">Deduções: ${fmtBRL(s.S.ded.bruto)}</td></tr>
   <tr class="fin-totrow big"><td></td><td colspan="2">Saldo: ${finMoney(s.saldo.bruto)}</td><td colspan="2">Saldo Líq: ${finMoney(s.saldo.liq)}</td><td colspan="4">Saldo Descontado: ${finMoney(s.saldo.desc)}</td></tr></tbody></table></div><p class="fin-count">${d.sel.filter(l=>l.sec!=='_rec').length} registro(s) selecionado(s) de ${d.lines.filter(l=>l.sec!=='_rec').length}. Desmarque os itens que não devem entrar no pagamento.</p>`}
 $('#content').innerHTML=head+`<div class="fin-box"><div class="fin-filter fin-grid3"><label>Data Inicial*<input type="date" id="fcS" value="${st.start}"></label><label>Data Final*<input type="date" id="fcE" value="${st.end}"></label><label>Tipo<select id="fcType">${FIN_COM_TYPES.map(x=>`<option value="${x[0]}" ${st.type===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></label>
  <label>Mostrar<select id="fcShow">${[['nao','Não Pagas'],['pagas','Pagas'],['todas','Todas']].map(x=>`<option value="${x[0]}" ${st.show===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></label><label>Buscar profissionais:<select id="fcStatus">${[['ativos','Ativos'],['inativos','Inativos'],['todos','Todos']].map(x=>`<option value="${x[0]}" ${st.proStatus===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></label><label>Profissionais${proSel}</label></div>
  <div class="fin-btns between"><div><button class="cl-btn green" id="fcRecalc">Recalcular</button>${one?`<button class="cl-btn teal" id="fcPay">Pagar Comissão</button><button class="cl-btn blue" id="fcRec">Gerar Recibo</button><button class="cl-btn light" id="fcAdd">${apIcon('plus')}Adicionar Valor</button>`:''}</div><button class="cl-btn blue fin-go" id="fcGo">Pesquisar</button></div>
  <div class="fin-legend"><b class="fin-neg">Legenda</b><p><b>Bruto:</b> Valor a receber <i>SEM</i> taxas de cartão descontadas</p><p><b>Líquido:</b> Valor a receber <i>COM</i> taxas de cartão <i>DIVIDIDAS</i></p><p><b>Descontado:</b> Valor a receber <i>COM</i> taxas de cartão <i>DESCONTADAS</i></p></div></div>
  <div class="cl-tools"><div class="cl-exp"><button id="fcCsv">Excel</button><button id="fcPrint">Imprimir</button></div></div>${body}
  ${one?finComAdjList(st):''}</div>`;
 finComBindFilters(st);
 $('#fcRecalc').onclick=()=>{st.unsel=new Set();finRenderComissoes();toast('Comissões recalculadas.')};
 $$('[data-fc-open]').forEach(b=>b.onclick=()=>{st.pro=b.dataset.fcOpen;st.unsel=new Set();finRenderComissoes()});
 $$('[data-fc-ck]').forEach(c=>c.onchange=()=>{c.checked?st.unsel.delete(c.dataset.fcCk):st.unsel.add(c.dataset.fcCk);finRenderComissoes()});
 $('#fcAll')?.addEventListener('change',e=>{const secs=typ[2]||FIN_SECS.map(x=>x[0]);d.lines.filter(l=>secs.includes(l.sec)).forEach(l=>e.target.checked?st.unsel.delete(l.id):st.unsel.add(l.id));finRenderComissoes()});
 $('#fcCsv').onclick=()=>finCSV(['Profissional','Seção','Item','Data','Bruto','Líquido','Descontado','Cliente','Pagamento'],d.sel.filter(l=>l.sec!=='_rec').map(l=>[t.professionals.find(p=>p.id===l.pro)?.name||'',FIN_SECS.find(x=>x[0]===l.sec)?.[1]||l.sec,l.item,fmtDate(l.date),l.bruto.toFixed(2).replace('.',','),l.liq.toFixed(2).replace('.',','),l.desc.toFixed(2).replace('.',','),l.client,l.pay]),`comissoes-${st.start}-${st.end}.csv`);
 $('#fcPrint').onclick=()=>finPrint(`Comissões · ${fmtDate(st.start)} a ${fmtDate(st.end)}${one?' · '+one.name:''}`,($('.fin-table')?.innerHTML||'').replace(/<input[^>]*>/g,''));
 $('#fcPay')?.addEventListener('click',()=>finComPayModal(one,d,st));
 $('#fcRec')?.addEventListener('click',()=>finComReceiptModal(finComReceiptData(one,d,st)));
 $('#fcAdd')?.addEventListener('click',()=>finComAdjModal(one,st));
 $$('[data-fca-del]').forEach(b=>b.onclick=()=>{const l=finArr('commissionPayments'),a=l.find(x=>x.id===b.dataset.fcaDel);if(!a||!confirm('Excluir este lançamento manual?'))return;if(finComPaidMap().has('a:'+a.id))return toast('Este lançamento já entrou em um pagamento. Estorne o pagamento primeiro.');tenant().commissionPayments=l.filter(x=>x.id!==a.id);saveAccount();finRenderComissoes()});
}
function finComBindFilters(st){const go=()=>{const a=$('#fcS').value,b=$('#fcE').value;if(!a||!b)return toast('Informe as duas datas.');if(a>b)return toast('A data inicial não pode ser maior que a final.');Object.assign(st,{start:a,end:b,pro:$('#fcPro').value});if($('#fcType'))Object.assign(st,{type:$('#fcType').value,show:$('#fcShow').value,proStatus:$('#fcStatus').value});st.unsel=new Set();finRenderComissoes()};
 $('#fcGo').onclick=go;$$('[data-fc-tab]').forEach(b=>b.onclick=()=>{st.tab=b.dataset.fcTab;finRenderComissoes()});$('#fcStatus')?.addEventListener('change',()=>{st.proStatus=$('#fcStatus').value;st.pro='';finRenderComissoes()})}
function finComAdjList(st){const l=finArr('commissionPayments').filter(a=>a.kind==='adjust'&&a.professionalId===st.pro&&dateInRange(a.date,st.start,st.end));if(!l.length)return '';const nm=k=>FIN_SECS.find(x=>x[0]===k)?.[1]||k;
 return `<h3 class="fin-sub">Valores adicionados manualmente</h3><div class="cl-table fin-table"><table><thead><tr><th>Data</th><th>Tipo</th><th>Descrição</th><th>Valor</th><th></th></tr></thead><tbody>${l.map(a=>`<tr><td>${fmtDate(a.date)}</td><td>${esc(nm(a.adjType))}${a.typeName?' · '+esc(a.typeName):''}</td><td>${esc(a.description||'')}</td><td>${fmtBRL(a.amount)}</td><td class="fin-acts"><button class="fin-ic red" data-fca-del="${a.id}">${apIcon('trash')}</button></td></tr>`).join('')}</tbody></table></div>`}
function finComAdjModal(p,st){const t=tenant(),opts=k=>[['','Nenhum'],...((k==='ded'?t.deductionTypes:t.remunerationTypes)||[]).map(x=>[x.id,x.name])];
 tpForm({title:'Adicionar Valor',icon:'plus',box:`${p.name}`,fields:[{id:'type',label:'Tipo',type:'select',req:true,half:true,value:'bonus',options:[['bonus','Bonificação (+)'],['remun','Remuneração (+)'],['assin','Assinatura (+)'],['desc','Desconto (-)'],['ded','Dedução (-)']]},
  {id:'sub',label:'Tipo de Remuneração/Dedução',type:'select',half:true,value:'',options:opts('remun'),help:'Cadastre em Tipos > Remunerações e Deduções.'},{id:'amount',label:'Valor',type:'number',step:'0.01',req:true,half:true},{id:'date',label:'Data',type:'date',req:true,half:true,value:st.end},{id:'desc',label:'Descrição',ph:'Ex: Bônus por meta, salário fixo'}],
  bind:()=>{$('#tp_type').onchange=e=>{$('#tp_sub').innerHTML=opts(e.target.value).map(o=>`<option value="${o[0]}">${esc(o[1])}</option>`).join('')}},after:()=>finRenderComissoes(),
  onSave:v=>{const amount=Math.round(Number(v.amount)*100)/100;if(!(amount>0)){toast('Informe o valor.');return false}const list=v.type==='ded'?t.deductionTypes:t.remunerationTypes,sub=(list||[]).find(x=>x.id===v.sub);
   finArr('commissionPayments').push({id:uid(),kind:'adjust',adjType:v.type,typeId:v.sub,typeName:sub?.name||'',professionalId:p.id,professionalName:p.name,amount,date:v.date,description:v.desc||sub?.name||'',createdBy:actor().name,createdAt:new Date().toISOString()});toast('Valor adicionado.')}})}
function finTipsBalance(){return finArr('tipsBox').reduce((n,x)=>n+(x.type==='credit'?1:-1)*Number(x.amount||0),0)}
function finComReceiptData(p,d,st,basis='desc',caixinha=0){const s=d.sum,b=basis,S=s.S,tot=s.credit[b]+Number(caixinha||0),desc=s.debit,t=tenant();
 return {proName:p.name,start:st.start,end:st.end,basis,caixinha:Number(caixinha||0),serv:S.serv[b],prod:S.prod[b],pkg:S.pkg[b],tip:S.tip[b],bonus:S.bonus[b]+S.remun[b],assin:S.assin[b],vale:S.vale.bruto,cmd:S.cmd.bruto,desc:S.desc.bruto+S.ded.bruto,totCom:tot,totDesc:desc,total:tot-desc,empresa:t.name||'',city:[t.city,t.state].filter(Boolean).join(' - ')}}
function finComReceiptHtml(r){const row=(l,v)=>`<tr><td>${l}</td><td>${fmtBRL(v)}</td></tr>`;
 return `<div class="fin-rec"><h2>RECIBO DE PAGAMENTO DE COMISSÕES</h2><p>Declaro para os devidos fins o recebimento de honorário no valor líquido de <b>${fmtBRL(r.total)} (${finExtenso(r.total)})</b>, sendo já descontado valor de ${fmtBRL(r.totDesc)} (${finExtenso(r.totDesc)}) referente a vale adiantamento ou débito de comanda dentro do estabelecimento, referente ao período de ${fmtDate(r.start)} até ${fmtDate(r.end)}, da empresa ${esc(String(r.empresa).toUpperCase())}${r.city?' , '+esc(r.city):''}.</p>
 <p class="fin-rec-who">Profissional: <b>${esc(String(r.proName).toUpperCase())}</b> · ${({desc:'taxas de cartão descontadas',liq:'taxas de cartão divididas',bruto:'sem descontar taxas de cartão'})[r.basis]}</p>
 <table><thead><tr><th></th><th>Valores</th></tr></thead><tbody>${row('Total por Serviços (+):',r.serv)}${row('Total por Produtos (+):',r.prod)}${row('Total por Pacotes (+):',r.pkg)}${row('Total de Gorjetas (+):',r.tip)}${row('Bonificações (+):',r.bonus)}${row('Assinaturas (+):',r.assin)}${r.caixinha?row('Caixinha (+):',r.caixinha):''}${row('Vales (-):',r.vale)}${row('Comandas de consumo (-):',r.cmd)}${row('Descontos (-):',r.desc)}
 <tr class="fin-rec-tot"><td>Total de Comissões: ${fmtBRL(r.totCom)}</td><td>Total de Descontos: ${fmtBRL(r.totDesc)}</td></tr><tr class="fin-rec-big"><td>Total a receber</td><td>${fmtBRL(r.total)}</td></tr></tbody></table>
 <div class="fin-rec-sig"><span>${esc(String(r.proName).toUpperCase())}</span></div></div>`}
function finComReceiptPrint(r){if(!r||!r.proName)return toast('Recibo indisponível.');finPrint('Recibo de pagamento de comissões',`<style>.fin-rec h2{text-align:center;font-size:16px}.fin-rec p{text-align:justify;line-height:1.5}.fin-rec-tot td{background:#ddd;font-weight:bold}.fin-rec-big td{background:#ccc;font-size:16px}.fin-rec-sig{margin:70px auto 0;width:340px;border-top:1px solid #333;text-align:center;padding-top:6px}</style>${finComReceiptHtml(r)}`)}
function finComReceiptModal(r0){let r=r0;const draw=()=>{$('#fcRecBody').innerHTML=finComReceiptHtml(r)};
 openModal(`<div class="tp fin-recm"><div class="tp-head">${apIcon('receipt')}<b>Recibo</b><button type="button" class="cmd-x" aria-label="Fechar">${apIcon('x')}</button></div><div class="fin-rec-wrap"><div class="fin-rec-side"><button id="frPrint">Imprimir</button><button data-fr-b="bruto">Não descontar taxas</button><button data-fr-b="desc">Descontar taxas</button><button data-fr-b="liq">Dividir taxas</button><button class="purple" id="frTips">Utilizar Caixinha</button></div><div id="fcRecBody"></div></div></div>`);
 $('#modal .modal-card')?.classList.add('cmd-card','tp-card','fin-recard');$('.tp .cmd-x').onclick=closeModal;draw();
 const st=finComState(),p=tenant().professionals.find(x=>x.id===st.pro);
 $$('[data-fr-b]').forEach(b=>b.onclick=()=>{r=finComReceiptData(p,finComFiltered(st),st,b.dataset.frB,r.caixinha);draw()});
 $('#frTips').onclick=()=>{const bal=finTipsBalance(),v=prompt(`Valor da caixinha para incluir no recibo (saldo da caixinha: ${fmtBRL(bal)}):`,r.caixinha||'');if(v==null)return;const n=Math.round(Number(String(v).replace(',','.'))*100)/100;if(!(n>=0))return toast('Valor inválido.');if(n>bal+0.001)return toast('Valor maior que o saldo da caixinha.');r=finComReceiptData(p,finComFiltered(st),st,r.basis,n);draw()};
 $('#frPrint').onclick=()=>finComReceiptPrint(r)}
function finComPayModal(p,d,st){const s=d.sum,ids=d.sel.filter(l=>l.sec!=='_rec').map(l=>l.id).concat(d.sel.filter(l=>l.sec==='_rec').map(l=>l.id));if(!ids.length)return toast('Nenhum item selecionado para pagar.');const bal=finTipsBalance();
 tpForm({title:'Pagar Comissão',icon:'coins',box:`${p.name} · ${fmtDate(st.start)} a ${fmtDate(st.end)}`,edit:true,fields:[
  {id:'basis',label:'Valor a pagar',type:'select',req:true,value:'desc',options:[['desc',`Descontado (taxas descontadas) · ${fmtBRL(s.saldo.desc)}`],['liq',`Líquido (taxas divididas) · ${fmtBRL(s.saldo.liq)}`],['bruto',`Bruto (sem taxas) · ${fmtBRL(s.saldo.bruto)}`]]},
  {id:'date',label:'Data do pagamento',type:'date',req:true,half:true,value:todayISO()},{id:'method',label:'Forma de pagamento',type:'select',half:true,value:'Dinheiro',options:finPayOptions()},
  {id:'acc',label:'Conta',type:'select',half:true,value:'',options:finAccOptions()},{id:'cash',label:'Sair do caixa aberto?',type:'select',half:true,value:'0',options:[['0','Não, sai do financeiro'],['1','Sim, sai do caixa de hoje']]},
  {id:'tips',label:'Usar da caixinha (opcional)',type:'number',step:'0.01',value:'',ph:`Saldo da caixinha: ${fmtBRL(bal)}`,note:'O valor sai da Caixinha dos Profissionais e entra no recibo.'}],after:()=>finRenderComissoes(),
  onSave:v=>{const amount=Math.round(s.saldo[v.basis]*100)/100,tips=Math.round(Number(String(v.tips||0).replace(',','.'))*100)/100||0;if(tips<0||tips>bal+0.001){toast('Valor da caixinha maior que o saldo.');return false}
   if(amount<=0&&tips<=0){toast('Saldo zerado ou negativo: não há comissão a pagar. Desmarque vales no modo analítico ou lance o débito na Conta do Profissional.');return false}
   const now=new Date().toISOString(),pay=Math.max(0,amount),id=uid(),receipt=finComReceiptData(p,d,st,v.basis,tips);let cashId='',moveId='',tipsId='';
   if(pay>0){if(v.cash==='1'){const ses=finCashOpenToday();if(!ses){toast('Abra o caixa de hoje para pagar pelo caixa.');return false}cashId=uid();tenant().cash.push({id:cashId,type:'expense',description:`Pagamento de comissão · ${p.name} (${fmtDate(st.start)} a ${fmtDate(st.end)})`,amount:pay,date:ses.openDate,category:'Comissão',method:v.method||'Dinheiro',professionalId:p.id,professionalName:p.name,commissionPaymentId:id,createdBy:actor().name,createdByRole:actorRole(),createdAt:now})}
    else{moveId=uid();finArr('finMoves').push({id:moveId,kind:'out',isCommission:true,commissionPaymentId:id,professionalId:p.id,professionalName:p.name,description:`Pagamento de comissão · ${p.name} (${fmtDate(st.start)} a ${fmtDate(st.end)})`,amount:pay,dueDate:v.date,paidDate:v.date,accountId:v.acc,method:v.method,createdBy:actor().name,createdAt:now})}}
   if(tips>0){tipsId=uid();finArr('tipsBox').push({id:tipsId,type:'debit',amount:tips,description:`Caixinha no pagamento de comissão · ${p.name}`,date:v.date,professionalId:p.id,createdBy:actor().name,createdAt:now})}
   finArr('commissionPayments').push({id,kind:'payment',professionalId:p.id,professionalName:p.name,start:st.start,end:st.end,date:v.date,basis:v.basis,amount:pay,caixinha:tips,method:v.method,accountId:v.acc,paidIds:ids,cashId,moveId,tipsId,receipt,createdBy:actor().name,createdAt:now});
   st.unsel=new Set();toast(`Comissão de ${fmtBRL(pay+tips)} paga para ${p.name}.`);setTimeout(()=>finComReceiptModal(receipt),80)}})}

// ---------- Conta do Cliente / Conta do Profissional / Caixinha ----------
function finLedgerEntryModal({type,title,box,category,owner,key,after}){payRefresh();
 tpForm({title,icon:type==='credit'?'plus':'minus',box,fields:[{id:'amount',label:'Valor',type:'number',step:'0.01',req:true},{id:'desc',label:'Descrição',req:true,ph:'Descrição'},{id:'date',label:'Data',type:'date',req:true,value:todayISO()},
  {id:'cash',label:'Inserir no Caixa?',type:'select',value:'1',options:[['1','Sim'],['0','Não']]},{id:'method',label:'Tipo de Pagamento',type:'select',half:true,value:'',options:[['','Tipo de Pagamento'],...CMD_PAY_METHODS.map(m=>[m,m])]},{id:'brand',label:'Tipo De Bandeira',type:'select',half:true,value:'',options:[['','Sem Bandeira'],...CMD_BRANDS.map(b=>[b,b])]}],after,
  bind:()=>{const c=$('#tp_cash'),m=$('#tp_method'),b=$('#tp_brand'),sync=()=>{m.disabled=c.value!=='1';const card=c.value==='1'&&payIsCard(m.value);b.disabled=!card;if(!card)b.value='';if(card){const ok=tpBrandsFor(m.value);b.innerHTML='<option value="">Sem Bandeira</option>'+ok.map(x=>`<option>${esc(x)}</option>`).join('')}};c.onchange=sync;m.onchange=sync;sync()},
  onSave:v=>{const amount=Math.round(Number(String(v.amount).replace(',','.'))*100)/100;if(!(amount>0)){toast('Informe o valor.');return false}const now=new Date().toISOString();let cashId='';
   if(v.cash==='1'){const ses=finCashOpenToday();if(!ses){toast('Abra o caixa de hoje ou escolha "Inserir no Caixa? Não".');return false}if(!v.method){toast('Escolha o tipo de pagamento.');return false}
    cashId=uid();tenant().cash.push({id:cashId,type:type==='credit'?'entry':'expense',description:`${category} · ${owner.name}: ${v.desc}`,amount,date:ses.openDate,category,method:`${v.method}${v.brand?' '+v.brand:''}`,...(owner.clientId?{clientId:owner.clientId}:{}),createdBy:actor().name,createdByRole:actorRole(),createdAt:now})}
   finArr(key).push({id:uid(),type,amount,description:v.desc,date:v.date,method:v.cash==='1'?`${v.method}${v.brand?' '+v.brand:''}`:'',cashId,...(owner.clientId?{clientId:owner.clientId}:{}),...(owner.professionalId?{professionalId:owner.professionalId}:{}),createdBy:actor().name,createdAt:now});
   toast(type==='credit'?'Crédito lançado.':'Débito lançado.')}})}
function finBal(list){return list.reduce((n,x)=>n+(x.type==='credit'?1:-1)*Number(x.amount||0),0)}
function finLedgerDetails({key,field,id,name,category,onBack}){const moves=finArr(key).filter(x=>x[field]===id).sort((a,b)=>String(b.date).localeCompare(String(a.date))||String(b.createdAt).localeCompare(String(a.createdAt))),bal=finBal(moves),owner={name,[field]:id};
 openModal(`<div class="tp"><div class="tp-head">${apIcon('wallet')}<b>${esc(String(name).toUpperCase())}</b><button type="button" class="cmd-x" aria-label="Fechar">${apIcon('x')}</button></div><div class="tp-body">
  <div class="fin-ledhead"><div><button class="cl-btn green" id="flCred">${apIcon('plus')}Crédito</button><button class="cl-btn red" id="flDeb">${apIcon('minus')}Débito</button></div><span>Saldo: ${finMoney(bal)}</span></div>
  <div class="cl-table fin-table"><table><thead><tr><th>Data</th><th>Descrição</th><th>Valor</th><th>Pagamento</th><th></th></tr></thead><tbody>${moves.map(m=>`<tr><td>${fmtDate(m.date)}</td><td>${esc(m.description)}</td><td>${finMoney((m.type==='credit'?1:-1)*Number(m.amount||0))}</td><td>${esc(m.method||'-')}</td><td class="fin-acts"><button class="fin-ic red" data-fl-del="${m.id}" title="Excluir">${apIcon('trash')}</button></td></tr>`).join('')||'<tr><td colspan="5" class="fin-empty">Nenhum lançamento</td></tr>'}</tbody></table></div></div></div>`);
 $('#modal .modal-card')?.classList.add('cmd-card','tp-card');$('.tp .cmd-x').onclick=()=>{closeModal();onBack()};
 const again=()=>{onBack();finLedgerDetails({key,field,id,name,category,onBack})};
 $('#flCred').onclick=()=>finLedgerEntryModal({type:'credit',title:'Entrada',box:`Crédito · ${name}`,category,owner,key,after:again});
 $('#flDeb').onclick=()=>finLedgerEntryModal({type:'debit',title:'Saída',box:`Débito · ${name}`,category,owner,key,after:again});
 $$('[data-fl-del]').forEach(b=>b.onclick=()=>{const m=finArr(key).find(x=>x.id===b.dataset.flDel);if(!m||!confirm('Excluir este lançamento?'+(m.cashId?' O valor lançado no caixa continua no caixa.':'')))return;tenant()[key]=finArr(key).filter(x=>x.id!==m.id);saveAccount();toast('Lançamento excluído.');again()})}
function finRenderCliente(){const t=tenant(),bal={};finArr('clientAccount').forEach(x=>{bal[x.clientId]=(bal[x.clientId]||0)+(x.type==='credit'?1:-1)*Number(x.amount||0)});const vals=Object.values(bal),deb=vals.filter(v=>v<0).reduce((n,v)=>n+v,0),cred=vals.filter(v=>v>0).reduce((n,v)=>n+v,0);
 apListPage({key:'fincli',title:'Conta Cliente',banner:`<p class="apl-note">Na conta do cliente não é feito nenhum controle financeiro. É simplesmente um controle de crédito e débito de seus clientes. O famoso "Fiado".</p><p class="fin-note"><b>*Para ordenar por clientes com crédito ou débito escolha a ordem abaixo.</b> <select id="fcOrd"><option value="nome">Nome</option><option value="saldo" ${state.finCliOrd==='saldo'?'selected':''}>Saldo (débitos primeiro)</option></select></p><div class="fin-tot fin-tot-sm"><p>Total em débito: ${finMoney(deb)}</p><p>Total com crédito: ${finMoney(cred)}</p><p>Total: <b class="fin-blue">${fmtBRL(deb+cred)}</b></p></div>`,
  items:()=>{const l=[...t.clients];return state.finCliOrd==='saldo'?l.sort((a,b)=>(bal[a.id]||0)-(bal[b.id]||0)):l.sort((a,b)=>String(a.name).localeCompare(String(b.name),'pt-BR'))},text:c=>`${c.name} ${c.phone||''}`,
  cols:[{h:'Nome',v:c=>`<span class="${(bal[c.id]||0)<0?'fin-neg':'fin-pos'}">${esc(String(c.name).toUpperCase())}${c.phone?' - '+esc(c.phone):''}</span>`,csv:c=>c.name},{h:'Saldo',v:c=>(bal[c.id]||0).toFixed(2).replace('.',','),csv:c=>(bal[c.id]||0).toFixed(2)}],
  actions:c=>`<button class="cl-b view" data-fcl="${c.id}">Detalhes</button>`,
  bind:()=>{$$('[data-fcl]').forEach(b=>b.onclick=()=>{const c=t.clients.find(x=>x.id===b.dataset.fcl);if(c)finLedgerDetails({key:'clientAccount',field:'clientId',id:c.id,name:c.name,category:'Conta do Cliente',onBack:finRenderCliente})})},
  extraBind:()=>{}});
 $('#fcOrd').onchange=e=>{state.finCliOrd=e.target.value;finRenderCliente()}}
function finRenderPro(){const t=tenant(),st=state.finProSt||'ativos',bal={};finArr('proAccount').forEach(x=>{bal[x.professionalId]=(bal[x.professionalId]||0)+(x.type==='credit'?1:-1)*Number(x.amount||0)});
 apListPage({key:'finpro',title:'Conta Profissional',banner:`<p class="apl-note">Na conta do profissional não é feito nenhum controle de comissões, vales ou financeiro. É simplesmente um controle de crédito e débito de seus profissionais.</p><div class="fin-filter"><label>Profissionais<select id="fpSt">${[['ativos','Ativos'],['inativos','Inativos'],['todos','Todos']].map(x=>`<option value="${x[0]}" ${st===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></label><button class="cl-btn blue fin-go" id="fpGo">${apIcon('search')}Buscar</button></div>`,
  items:()=>t.professionals.filter(p=>st==='todos'||(st==='ativos'?p.active!==false:p.active===false)),text:p=>p.name,
  cols:[{h:'Nome',v:p=>`<span class="${(bal[p.id]||0)<0?'fin-neg':'fin-pos'}">${esc(String(p.name).toUpperCase())}</span>`,csv:p=>p.name},{h:'Saldo',v:p=>`<span class="${(bal[p.id]||0)<0?'fin-neg':'fin-pos'}">${fmtBRL(bal[p.id]||0)}</span>`,csv:p=>(bal[p.id]||0).toFixed(2)}],
  actions:p=>`<button class="cl-b view" data-fpr="${p.id}">Detalhes</button>`,
  bind:()=>{$$('[data-fpr]').forEach(b=>b.onclick=()=>{const p=t.professionals.find(x=>x.id===b.dataset.fpr);if(p)finLedgerDetails({key:'proAccount',field:'professionalId',id:p.id,name:p.name,category:'Conta do Profissional',onBack:finRenderPro})})}});
 $('#fpGo').onclick=()=>{state.finProSt=$('#fpSt').value;finRenderPro()}}
function finRenderCaixinha(){const today=todayISO(),st=state.finTips||(state.finTips={start:addDaysISO(today,-30),end:today}),all=finArr('tipsBox'),rows=all.filter(x=>dateInRange(x.date,st.start,st.end)).sort((a,b)=>String(b.date).localeCompare(String(a.date))),tot=finBal(all),per=finBal(rows);
 $('#content').innerHTML=`<div class="cl-page fin">${finHeader('"Caixinha"','Saldo compartilhado de gorjetas/caixinha dos profissionais.')}<div class="fin-box"><div class="fin-filter fin-tips"><button class="cl-btn green big" id="ftCred">${apIcon('plus')}Crédito</button><button class="cl-btn red big" id="ftDeb">${apIcon('minus')}Débito</button><label>Data Início<input type="date" id="ftS" value="${st.start}"></label><label>Data Fim<input type="date" id="ftE" value="${st.end}"></label><button class="cl-btn blue fin-go" id="ftGo">Buscar</button></div>
  <div class="fin-tipsbal"><h3>Saldo Total: ${fmtBRL(tot)}</h3><p>Saldo de ${fmtDate(st.start)} até ${fmtDate(st.end)}: ${fmtBRL(per)}</p></div>
  <div class="cl-table fin-table"><table><thead><tr><th>Descrição</th><th>Valor</th><th>Data de Lançamento</th><th>Pagamento</th><th></th></tr></thead><tbody>${rows.map(x=>`<tr><td>${esc(x.description)}</td><td>${finMoney((x.type==='credit'?1:-1)*Number(x.amount||0))}</td><td>${fmtDate(x.date)}</td><td>${esc(x.method||'-')}</td><td class="fin-acts"><button class="fin-ic red" data-ft-del="${x.id}">${apIcon('trash')}</button></td></tr>`).join('')||'<tr><td colspan="5" class="fin-empty">Nenhum registro encontrado</td></tr>'}</tbody></table></div><p class="fin-count">Mostrando ${rows.length} registro(s)</p></div></div>`;
 const owner={name:'Caixinha'};$('#ftCred').onclick=()=>finLedgerEntryModal({type:'credit',title:'Entrada',box:'Crédito na caixinha',category:'Caixinha',owner,key:'tipsBox',after:finRenderCaixinha});$('#ftDeb').onclick=()=>finLedgerEntryModal({type:'debit',title:'Saída',box:'Débito da caixinha',category:'Caixinha',owner,key:'tipsBox',after:finRenderCaixinha});
 $('#ftGo').onclick=()=>{const a=$('#ftS').value,b=$('#ftE').value;if(!a||!b||a>b)return toast('Confira as datas.');Object.assign(st,{start:a,end:b});finRenderCaixinha()};
 $$('[data-ft-del]').forEach(b=>b.onclick=()=>{const x=all.find(y=>y.id===b.dataset.ftDel);if(!x||!confirm('Excluir este lançamento da caixinha?'+(x.cashId?' O valor lançado no caixa continua no caixa.':'')))return;if(finArr('commissionPayments').some(p=>p.tipsId===x.id))return toast('Este débito veio de um pagamento de comissão. Estorne o pagamento em Comissões > Extratos.');tenant().tipsBox=all.filter(y=>y.id!==x.id);saveAccount();finRenderCaixinha()})}

// ---------- Fluxo de Caixa ----------
function finFlows(start,end){const t=tenant(),out=[],orders=new Map((t.orders||[]).map(o=>[o.id,o]));
 (t.cash||[]).filter(c=>dateInRange(c.date,start,end)&&Number(c.amount||0)>0&&c.method!=='Pagamento Comanda Barbeiro').forEach(c=>{const amt=Number(c.amount||0);
  if(c.type!=='entry'){out.push({kind:'out',amount:amt,method:finMethodBase(c.method),cat:c.category||'Outros',date:c.date,desc:c.description});return}
  const ci=finCardInfo(c.method,c.date),fee=amt*ci.fee/100,base={kind:'in',amount:amt,fee,recv:ci.recv,method:finMethodBase(c.method),cat:c.category||'Outros',date:c.date,desc:c.description};
  if(c.orderId&&orders.has(c.orderId)){const b=orderBreakdown(orders.get(c.orderId)),tot=(b.service+b.product+Number(b.tip||0))||1;[['Serviços',b.service],['Produtos',b.product],['Outros',Number(b.tip||0)]].forEach(([item,v])=>{if(v>0)out.push({...base,item,amount:amt*v/tot,fee:fee*v/tot})})}
  else out.push({...base,item:/pacote/i.test(c.category)?'Pacotes':/clube|assinat/i.test(`${c.category} ${c.method}`)?'Assinaturas':/produto/i.test(c.category)||c.isProductSale?'Produtos':'Outros'})});
 finArr('finMoves').filter(m=>m.paidDate&&!m.transferId&&dateInRange(m.paidDate,start,end)).forEach(m=>{const amt=Number(m.amount||0);if(m.kind==='in'){const ci=finCardInfo(m.method,m.paidDate);out.push({kind:'in',amount:amt,fee:amt*ci.fee/100,recv:ci.recv,method:finMethodBase(m.method||'Outros'),cat:finTypeName(m)||'Receitas',item:'Outros',date:m.paidDate,desc:m.description})}else out.push({kind:'out',amount:amt,method:finMethodBase(m.method||'Outros'),cat:finTypeName(m)||'Despesas',date:m.paidDate,desc:m.description})});
 (t.expenses||[]).filter(x=>x.status==='paid'&&dateInRange(x.paymentDate||x.date,start,end)).forEach(x=>out.push({kind:'out',amount:Number(x.amount||0),method:'Outros',cat:typeof expenseCategoryMeta==='function'?expenseCategoryMeta(x.category)[2]:'Despesas',date:x.paymentDate||x.date,desc:x.description}));
 return out}
function finRenderFluxo(){const today=todayISO(),st=state.finFlux||(state.finFlux={tab:'caixa',start:today,end:today});if(st.tab==='painel'&&!st.pset){st.start=addDaysISO(today,-7);st.end=today;st.pset=true}
 const f=finFlows(st.start,st.end),ins=f.filter(x=>x.kind==='in'),outs=f.filter(x=>x.kind==='out'),sum=(l,k='amount')=>l.reduce((n,x)=>n+Number(x[k]||0),0),inB=sum(ins),inL=inB-sum(ins,'fee'),outT=sum(outs),avail=ins.filter(x=>!x.recv||x.recv<=today),avL=sum(avail)-sum(avail,'fee'),rec=ins.filter(x=>x.recv&&x.recv>today),recB=sum(rec),recL=recB-sum(rec,'fee');
 const group=(l,k)=>{const m={};l.forEach(x=>{const g=m[x[k]]||(m[x[k]]={b:0,l:0});g.b+=x.amount;g.l+=x.amount-(x.fee||0)});return m};
 const byPay=group(ins,'method'),byItem=group(ins,'item'),items=['Serviços','Produtos','Pacotes','Assinaturas','Outros'];
 const payBox=`<div class="fin-panel"><h4>Movimentações por tipo de pagamento</h4>${Object.keys(byPay).length?Object.entries(byPay).sort((a,b)=>b[1].b-a[1].b).map(([k,v])=>`<p><b>${esc(k)}:</b> ${fmtBRL(v.b)} | Líquido ${fmtBRL(v.l)}</p>`).join(''):'<p>Sem Movimentações</p>'}</div>`;
 const itemBox=`<div class="fin-panel"><h4>Movimentações por Item<br>Valor Pgto | Valor Líquido</h4>${items.map(k=>`<p><b>${k}:</b> ${fmtBRL(byItem[k]?.b||0)} | ${fmtBRL(byItem[k]?.l||0)}</p>`).join('')}</div>`;
 const card=(cls,big,l1,l2,icon,det)=>`<div class="fin-card ${cls}"><div class="fin-card-b"><b>${big}</b>${l1?`<span>${l1}</span>`:''}<em>${l2}</em><i>${apIcon(icon)}</i></div>${det?`<button data-ff-det="${det}">Detalhes ${apIcon('right')}</button>`:''}</div>`;
 let body='';
 if(st.tab==='caixa')body=`<p class="fin-desc">Movimentações de entrada lançadas no período, detalhando o que já está disponível e o que ainda tem a receber.</p>${finFluxFilter(st)}<div class="fin-cards">${card('cyan',fmtBRL(inB),`Líquido: ${fmtBRL(inL)}`,'Total Movimentado','refresh','in')}${card('green',`Líquido: ${fmtBRL(avL)}`,'','Total Disponível','banknote','avail')}${card('orange',fmtBRL(recB),`Líquido: ${fmtBRL(recL)}`,'Total a Receber','box','rec')}</div><div class="fin-panels">${payBox}${itemBox}</div>`;
 else if(st.tab==='geral'){const byOut=group(outs,'cat');body=`<p class="fin-desc">Movimentações de entrada e saída lançadas no período e saldo movimentado.</p>${finFluxFilter(st)}<div class="fin-cards">${card('green',fmtBRL(inB),`Líquido: ${fmtBRL(inL)}`,'Entrada','plus','in')}${card('red',fmtBRL(outT),`Líquido: ${fmtBRL(outT)}`,'Saída','minus','out')}${card('purple',fmtBRL(inB-outT),`Líquido: ${fmtBRL(inL-outT)}`,'Saldo','refresh','')}</div><div class="fin-panels">${payBox}${itemBox}<div class="fin-panel"><h4>Saídas por categoria</h4>${Object.keys(byOut).length?Object.entries(byOut).sort((a,b)=>b[1].b-a[1].b).map(([k,v])=>`<p><b>${esc(k)}:</b> ${fmtBRL(v.b)}</p>`).join(''):'<p>Sem Movimentações</p>'}</div></div>`}
 else{const byIn=group(ins,'cat'),byOut=group(outs,'cat'),pend=finPendingRows('out').filter(r=>!r.due||r.due<=st.end),pendT=sum(pend);const acc=(cls,title,list)=>`<details class="fin-acc ${cls}"><summary>${title}<span>+</span></summary><div>${list}</div></details>`;
  body=`<div class="fin-filter"><label>Data Inicial:<input type="date" id="ffS" value="${st.start}"></label><label>Data Final:<input type="date" id="ffE" value="${st.end}"></label><button class="cl-btn blue fin-go" id="ffGo">Pesquisar</button></div>
   ${acc('ok',`Faturamentos - Total: ${fmtBRL(inB)}`,Object.entries(byIn).sort((a,b)=>b[1].b-a[1].b).map(([k,v])=>`<p><b>${esc(k)}</b><span>${fmtBRL(v.b)}</span></p>`).join('')||'<p>Sem faturamento no período</p>')}
   ${acc('bad',`Despesas - Total: ${fmtBRL(outT)}`,Object.entries(byOut).sort((a,b)=>b[1].b-a[1].b).map(([k,v])=>`<p><b>${esc(k)}</b><span>${fmtBRL(v.b)}</span></p>`).join('')||'<p>Sem despesas no período</p>')}
   ${acc('',`Provisão de Gastos - Total: ${fmtBRL(pendT)}`,pend.map(r=>`<p><b>${esc(r.desc)}</b><span>${r.due?fmtDate(r.due)+' · ':''}${fmtBRL(r.amount)}</span></p>`).join('')||'<p>Nenhuma conta a pagar até a data final</p>')}`}
 $('#content').innerHTML=`<div class="cl-page fin">${finHeader(st.tab==='painel'?'Painel Financeiro':'Fluxo de Caixa',st.tab==='painel'?'Seu resumo dos últimos dias.':'Seu resumo de fluxo de caixa no período.','Taxas e prazos de recebimento vêm de Tipos > Bandeiras.')}<div class="apl-tabs">${[['caixa','Fluxo de caixa'],['geral','Fluxo Geral'],['painel','Painel Financeiro']].map(([k,l])=>`<button data-ff-tab="${k}" class="${st.tab===k?'on':''}">${l}</button>`).join('')}</div><div class="fin-box">${body}</div></div>`;
 $$('[data-ff-tab]').forEach(b=>b.onclick=()=>{st.tab=b.dataset.ffTab;finRenderFluxo()});
 const go=()=>{const a=$('#ffS').value,b=$('#ffE').value;if(!a||!b||a>b)return toast('Confira as datas.');Object.assign(st,{start:a,end:b});finRenderFluxo()};$('#ffGo').onclick=go;$('#ffHoje')?.addEventListener('click',()=>{$('#ffS').value=today;$('#ffE').value=today;go()});
 $$('[data-ff-det]').forEach(b=>b.onclick=()=>{const k=b.dataset.ffDet,l=k==='out'?outs:k==='avail'?avail:k==='rec'?rec:ins;
  openModal(`<div class="tp"><div class="tp-head">${apIcon('list')}<b>Detalhes · ${fmtDate(st.start)} a ${fmtDate(st.end)}</b><button type="button" class="cmd-x">${apIcon('x')}</button></div><div class="tp-body"><div class="cl-table fin-table"><table><thead><tr><th>Data</th><th>Descrição</th><th>Pagamento</th><th>Valor</th>${k!=='out'?'<th>Taxa</th><th>Recebimento</th>':''}</tr></thead><tbody>${l.map(x=>`<tr><td>${fmtDate(x.date)}</td><td>${esc(x.desc||'')}${x.item?` <small>(${esc(x.item)})</small>`:''}</td><td>${esc(x.method)}</td><td>${fmtBRL(x.amount)}</td>${k!=='out'?`<td>${fmtBRL(x.fee||0)}</td><td>${x.recv?fmtDate(x.recv):''}</td>`:''}</tr>`).join('')||'<tr><td colspan="6" class="fin-empty">Sem Movimentações</td></tr>'}</tbody></table></div></div></div>`);
  $('#modal .modal-card')?.classList.add('cmd-card','tp-card');$('.tp .cmd-x').onclick=closeModal})}
function finFluxFilter(st){return `<div class="fin-filter"><label>Data Início<input type="date" id="ffS" value="${st.start}"></label><label>Data Fim<input type="date" id="ffE" value="${st.end}"></label><button class="cl-btn green" id="ffHoje">Hoje</button><button class="cl-btn blue fin-go" id="ffGo">Pesquisar</button></div>`}

// ---------- Histórico de Caixa ----------
function finRenderHistorico(){const today=todayISO(),st=state.finHist||(state.finHist={type:'todos',start:addDaysISO(today,-7),end:today}),t=tenant(),ses=activeCashSession();
 const rows=[...(t.cashClosings||[]).map(c=>({c,open:false,date:c.date,saldo:Number(c.countedBalance??c.expectedBalance??0),ini:Number(c.openingAmount||0),start:c.openedAt,end:c.closedAt,who:c.openedBy||c.closedBy||''})),...(ses?[{c:ses,open:true,date:ses.openDate,saldo:cashDayTotals(ses.openDate).balance,ini:Number(ses.openingAmount||0),start:ses.openedAt,end:'',who:ses.openedBy||''}]:[])]
  .filter(r=>dateInRange(r.date,st.start,st.end)&&(st.type==='todos'||(st.type==='abertos'?r.open:!r.open))).sort((a,b)=>String(a.date).localeCompare(String(b.date))||String(a.start).localeCompare(String(b.start)));
 $('#content').innerHTML=`<div class="cl-page fin">${finHeader('Histórico de Caixas')}<div class="fin-box"><div class="fin-filter fin-grid3"><label>Tipo:*<select id="fhT">${[['todos','Todos os Caixas'],['abertos','Abertos'],['fechados','Fechados']].map(x=>`<option value="${x[0]}" ${st.type===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></label><label>Data Inicial:*<input type="date" id="fhS" value="${st.start}"></label><label>Data Final:*<input type="date" id="fhE" value="${st.end}"></label></div><div class="fin-btns between"><span></span><button class="cl-btn blue fin-go" id="fhGo">Pesquisar</button></div>
  <div class="cl-tools"><div class="cl-exp"><button id="fhCsv">Excel</button><button id="fhPrint">Imprimir</button></div></div>
  <div class="cl-table fin-table"><table><thead><tr><th>Status</th><th>Saldo</th><th>Valor Inicial</th><th>Data do Caixa</th><th>Data de Início</th><th>Data de Fim</th><th>Responsável</th><th></th></tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${r.open?'<b class="fin-pos">Aberto</b>':'Fechado'}</td><td>${fmtBRL(r.saldo)}</td><td>${fmtBRL(r.ini)}</td><td>${fmtDate(r.date)}</td><td>${finDT(r.start)}</td><td>${finDT(r.end)}</td><td>${esc(String(r.who).toUpperCase())}</td><td class="fin-acts"><button class="fin-ic teal" data-fh-pr="${i}" title="Imprimir">${apIcon('printer')}</button><button class="cl-b view" data-fh-ver="${r.date}">Ver</button>${r.open?`<button class="cl-b orange" data-fh-day="${r.date}">Fechar</button>`:''}<button class="cl-b info" data-fh-day="${r.date}">Ver Dia</button></td></tr>`).join('')||'<tr><td colspan="8" class="fin-empty">Nenhum caixa no período</td></tr>'}</tbody></table></div>
  <div class="fin-tot fin-tot-sm"><p>Total no Período: <b>${fmtBRL(rows.reduce((n,r)=>n+r.saldo,0))}</b></p></div><p class="fin-count">Mostrando ${rows.length} registro(s)</p></div></div>`;
 $('#fhGo').onclick=()=>{const a=$('#fhS').value,b=$('#fhE').value;if(!a||!b||a>b)return toast('Confira as datas.');Object.assign(st,{type:$('#fhT').value,start:a,end:b});finRenderHistorico()};
 $$('[data-fh-ver]').forEach(b=>b.onclick=()=>openCashReportModal(b.dataset.fhVer,b.dataset.fhVer));
 $$('[data-fh-day]').forEach(b=>b.onclick=()=>{state.cashView='';state.cashDate=b.dataset.fhDay;renderCash();renderNav()});
 $$('[data-fh-pr]').forEach(b=>b.onclick=()=>{const r=rows[Number(b.dataset.fhPr)],d=cashDayTotals(r.date);finPrint(`Caixa de ${fmtDate(r.date)}`,`<table><tr><th>Status</th><td>${r.open?'Aberto':'Fechado'}</td></tr><tr><th>Valor inicial</th><td>${fmtBRL(r.ini)}</td></tr><tr><th>Entradas</th><td>${fmtBRL(d.entries)}</td></tr><tr><th>Saídas</th><td>${fmtBRL(d.expenses)}</td></tr><tr><th>Saldo</th><td>${fmtBRL(r.saldo)}</td></tr><tr><th>Início</th><td>${finDT(r.start)}</td></tr><tr><th>Fim</th><td>${finDT(r.end)}</td></tr><tr><th>Responsável</th><td>${esc(r.who)}</td></tr></table><h2>Movimentações</h2><table><tr><th>Descrição</th><th>Pagamento</th><th class="r">Valor</th></tr>${d.transactions.map(c=>`<tr><td>${esc(c.description||'')}</td><td>${esc(c.method||'')}</td><td class="r">${c.type==='entry'?'':'-'}${fmtBRL(Number(c.amount||0))}</td></tr>`).join('')}</table>`)});
 $('#fhCsv').onclick=()=>finCSV(['Status','Saldo','Valor Inicial','Data do Caixa','Início','Fim','Responsável'],rows.map(r=>[r.open?'Aberto':'Fechado',r.saldo.toFixed(2).replace('.',','),r.ini.toFixed(2).replace('.',','),fmtDate(r.date),finDT(r.start),finDT(r.end),r.who]),`historico-caixa-${st.start}-${st.end}.csv`);
 $('#fhPrint').onclick=()=>finPrint(`Histórico de Caixas · ${fmtDate(st.start)} a ${fmtDate(st.end)}`,($('.fin-table').innerHTML||'').replace(/<button[\s\S]*?<\/button>/g,''))}

// ---------- ligação com menu e rotas ----------
if(!window._finWrapped){window._finWrapped=true;
 renderExpenses=function(){if(!finCan())return routeTo('dashboard');const v=state.finView||'es';const fn=({es:finRenderES,cliente:finRenderCliente,fluxo:finRenderFluxo,pro:finRenderPro,caixinha:finRenderCaixinha})[v]||finRenderES;fn();const tt=$('#pageTitle');if(tt)tt.textContent=({es:'Entrada / Saída',cliente:'Conta do Cliente',fluxo:'Fluxo de Caixa',pro:'Conta do Profissional',caixinha:'Caixinha dos Profissionais'})[v]||'Entrada / Saída'};
 renderCommissions=finRenderComissoes;
 const baseCash=renderCash;renderCash=function(){if(state.cashView==='historico'&&state.route==='caixa'){finRenderHistorico();const tt=$('#pageTitle');if(tt)tt.textContent='Histórico de Caixa';return}return baseCash.apply(this,arguments)};
 const baseRoute=routeTo;routeTo=function(r){const user=state.route!==r||window.event?.type==='click';if(!window._finKeep&&user){if(r==='caixa')state.cashView='';if(r==='despesas')state.finView='es'}window._finKeep=false;return baseRoute.apply(this,arguments)};
 AP_MENU_ACTS.historicoCaixa={can:()=>canRoute('caixa'),active:()=>state.route==='caixa'&&state.cashView==='historico',run:()=>{state.cashView='historico';window._finKeep=true;if(state.route==='caixa'){renderCash();renderNav()}else routeTo('caixa')}};
 [['finCliente','cliente'],['finFluxo','fluxo'],['finPro','pro'],['finCaixinha','caixinha']].forEach(([a,v])=>{AP_MENU_ACTS[a]={can:()=>canRoute('despesas'),active:()=>state.route==='despesas'&&state.finView===v,run:()=>{finGo(v);renderNav()}}});
}

/* ================= DASHBOARD (cards e gráficos configuráveis) ================= */
Object.assign(AP_ICONS,{scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/>',crown:'<path d="m2 18 2-11 5 5 3-7 3 7 5-5 2 11z"/><path d="M4 21h16"/>',trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',xcircle:'<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>',repeat:'<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>'});
const DB_CARDS=[
 ['fat','Faturamento Total','dollar','green',1,1],['ticket','Ticket Médio de Comandas','ticket','blue',1,1],['serv','Serviços Realizados','scissors','purple',0,1],['ag','Total de Agendamentos','calendar','orange',0,1],['canc','Agendamentos Cancelados','xcircle','red',0,-1],
 ['novos','Novos Clientes','users','blue',0,1],['prod','Produtos Vendidos','box','yellow',0,1],['pkg','Pacotes Vendidos','gift','purple',0,1],['assin','Assinaturas Vendidas','crown','teal',0,1],['desp','Total de Despesas','receipt','red',1,-1],['mov','Total Movimentado','refresh','green',1,1]];
const DB_CHARTS=[['semana','Agendamentos por dia da semana','Gráfico'],['porProf','Agendamentos por profissional','Gráfico'],['porServ','Agendamentos por serviço','Gráfico'],['fatxdesp','Faturamento x Despesas (últimos 30 dias)','Gráfico'],['pagamento','Faturamento por forma de pagamento','Lista/Gráfico de Pizza'],['top','Top profissionais','Lista/Gráfico de Pizza'],['retorno','Taxa de retorno','Lista/Gráfico de Pizza'],['novosLista','Novos clientes','Lista/Gráfico de Pizza'],['ultimos','Últimos clientes agendados','Lista/Gráfico de Pizza']];
const DB_DEFAULT=['fat','ticket','serv','ag','canc','novos','prod','pkg','assin','desp','semana','novosLista','pagamento','top','fatxdesp','retorno','ultimos'];
const DB_COLORS=['#ef4444','#1a8cff','#f59e0b','#8b5cf6','#22c55e','#2563eb','#ec4899','#14b8a6','#f97316','#64748b'];
function dbWidgets(){const s=tenant().settings||{};return Array.isArray(s.dashWidgets)?s.dashWidgets.filter(k=>DB_CARDS.some(c=>c[0]===k)||DB_CHARTS.some(c=>c[0]===k)):[...DB_DEFAULT]}
function dbSaveWidgets(list){const t=tenant();t.settings=t.settings||{};t.settings.dashWidgets=list;saveAccount()}
function dbState(){const today=todayISO();return state.dash||(state.dash={preset:'7',start:addDaysISO(today,-6),end:today})}
function dbDays(a,b){return Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/864e5)+1}
function dbOrders(a,b){return closedOrders().filter(o=>dateInRange(o.closedDate||o.date,a,b)&&!(typeof cmdIsStaff==='function'&&cmdIsStaff(o)))}
function dbAppts(a,b){return (tenant().appointments||[]).filter(x=>dateInRange(x.date,a,b))}
function dbMetric(k,a,b){const t=tenant();
 switch(k){
  case 'fat':return finFlows(a,b).filter(x=>x.kind==='in').reduce((n,x)=>n+x.amount,0);
  case 'mov':return finFlows(a,b).reduce((n,x)=>n+x.amount,0);
  case 'desp':return finFlows(a,b).filter(x=>x.kind==='out').reduce((n,x)=>n+x.amount,0);
  case 'ticket':{const o=dbOrders(a,b);return o.length?o.reduce((n,x)=>n+orderTotal(x),0)/o.length:0}
  case 'serv':return dbOrders(a,b).reduce((n,o)=>n+(o.items||[]).filter(i=>i.type!=='product'&&!i.productId).reduce((m,i)=>m+Number(i.qty||1),0),0);
  case 'prod':return dbOrders(a,b).reduce((n,o)=>n+(o.items||[]).filter(i=>i.type==='product'||i.productId).reduce((m,i)=>m+Number(i.qty||1),0),0)+(t.cash||[]).filter(c=>c.isProductSale&&dateInRange(c.date,a,b)).length;
  case 'ag':return dbAppts(a,b).length;
  case 'canc':return dbAppts(a,b).filter(x=>x.status==='cancelled').length;
  case 'novos':return (t.clients||[]).filter(c=>c.createdAt&&dateInRange(dateISO(new Date(c.createdAt)),a,b)).length;
  case 'pkg':return (t.packageSales||[]).filter(s=>s.status!=='cancelled'&&dateInRange(s.date,a,b)).length;
  case 'assin':return (t.clientSubscriptions||[]).filter(s=>{const d=s.createdAt?dateISO(new Date(s.createdAt)):s.startDate;return d&&dateInRange(d,a,b)}).length}
 return 0}
function dbSpark(vals,color){const max=Math.max(...vals,0),min=Math.min(...vals,0),r=max-min||1,w=100,h=30,pts=vals.map((v,i)=>[vals.length>1?i/(vals.length-1)*w:w/2,h-2-(v-min)/r*(h-4)]);const line=pts.map(p=>p.map(n=>n.toFixed(1)).join(',')).join(' ');
 return `<svg class="db-spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><polygon points="0,${h} ${line} ${w},${h}" fill="${color}" opacity=".12"/><polyline points="${line}" fill="none" stroke="${color}" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>`}
const DB_HEX={green:'#22a447',blue:'#1a8cff',purple:'#8b5cf6',orange:'#f59e0b',red:'#ef4444',yellow:'#f5b50a',teal:'#14b8a6'};
function dbCard([k,label,icon,color,money,good],st){const v=dbMetric(k,st.start,st.end),n=dbDays(st.start,st.end),pa=addDaysISO(st.start,-n),pb=addDaysISO(st.start,-1),pv=dbMetric(k,pa,pb);
 const pct=pv?((v-pv)/Math.abs(pv))*100:(v?100:0),up=pct>=0,ok=(up?1:-1)*good>=0||pct===0,days=Math.max(7,Math.min(n,31)),vals=[];for(let i=days-1;i>=0;i--){const d=addDaysISO(st.end,-i);vals.push(dbMetric(k,d,d))}
 const fmt=money?fmtBRL(v):Number(v).toLocaleString('pt-BR',{maximumFractionDigits:0});
 return `<div class="db-card c-${color}" data-db-w="${k}"><div class="db-card-tools"><i title="${esc(label)}: comparado com ${fmtDate(pa)} a ${fmtDate(pb)} (${money?fmtBRL(pv):pv})">${apIcon('info')}</i><button data-db-rm="${k}" title="Remover">${apIcon('x')}</button></div>
  <div class="db-card-top"><span class="db-ico">${apIcon(icon)}</span><div><b>${fmt}</b><span>${esc(label)}</span></div></div>
  <div class="db-card-foot"><em class="${ok?'ok':'bad'}">${up?'↑':'↓'} ${Math.abs(pct).toFixed(0)}%</em><small>vs. período anterior</small>${dbSpark(vals,DB_HEX[color])}</div></div>`}
function dbPanel(k,title,icon,body,link){return `<section class="db-panel" data-db-w="${k}"><header><h3>${apIcon(icon)}${esc(title)}</h3><div>${link?`<button class="db-link" data-db-go="${link[1]}">${esc(link[0])}</button>`:''}<i title="${esc(title)}">${apIcon('info')}</i><button data-db-rm="${k}" title="Remover">${apIcon('x')}</button></div></header><div class="db-body">${body}</div></section>`}
function dbBars(items){const max=Math.max(1,...items.map(x=>x[1])),top=Math.ceil(max/5)*5||5;
 return `<div class="db-bars"><div class="db-yax">${[5,4,3,2,1,0].map(i=>`<span>${Math.round(top/5*i)}</span>`).join('')}</div><div class="db-barwrap">${items.map(([l,v],i)=>`<div class="db-vb"><div class="db-barcol"><b>${v}</b><i style="height:${v/top*100}%;background:${DB_COLORS[i%DB_COLORS.length]}"></i></div><span title="${esc(l)}">${esc(l)}</span></div>`).join('')}</div></div>`}
function dbInitials(n){return String(n||'?').trim().split(/\s+/).filter(Boolean).slice(0,2).map(x=>x[0]).join('').toUpperCase()||'?'}
function dbAvatarColor(n){let h=0;for(const ch of String(n||''))h=(h*31+ch.charCodeAt(0))%997;return DB_COLORS[h%DB_COLORS.length]}
function dbChart(k,st){const t=tenant(),ap=dbAppts(st.start,st.end).filter(x=>x.status!=='cancelled');
 const svcName=id=>t.services.find(s=>s.id===id)?.name||'Serviço',proName=id=>t.professionals.find(p=>p.id===id)?.name||'Profissional',cliName=a=>typeof appointmentClient==='function'?(appointmentClient(a)?.name||a.clientName||'Cliente'):(a.clientName||'Cliente');
 if(k==='semana'){const d=[0,0,0,0,0,0,0];ap.forEach(a=>d[new Date(a.date+'T12:00:00').getDay()]++);return dbPanel(k,'Agendamentos por dia da semana','calendar',dbBars(['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map((l,i)=>[l,d[i]])))}
 if(k==='porProf'||k==='porServ'){const m={};ap.forEach(a=>{const n=k==='porProf'?proName(a.professionalId):svcName(a.serviceId);m[n]=(m[n]||0)+1});const it=Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,8);return dbPanel(k,k==='porProf'?'Agendamentos por profissional':'Agendamentos por serviço',k==='porProf'?'users':'scissors',it.length?dbBars(it):'<p class="db-empty">Sem agendamentos no período</p>')}
 if(k==='novosLista'){const cs=(t.clients||[]).filter(c=>c.createdAt).sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt))).slice(0,8),today=todayISO();
  return dbPanel(k,'Novos clientes','users',cs.length?`<ul class="db-list">${cs.map(c=>{const next=(t.appointments||[]).find(a=>a.clientId===c.id&&a.date>=today&&a.status==='scheduled');return `<li><span class="db-av" style="background:${dbAvatarColor(c.name)}">${esc(dbInitials(c.name))}</span><div><b>${esc(c.name)}</b><small>${finDT(c.createdAt)}</small></div><em class="${next?'ok':'new'}">${apIcon('calendar')}${next?'Agendado':'Novo'}</em></li>`}).join('')}</ul>`:'<p class="db-empty">Nenhum cliente novo</p>',['Ver todos','clientes'])}
 if(k==='pagamento'){const m={};finFlows(st.start,st.end).filter(x=>x.kind==='in').forEach(x=>{m[x.method]=(m[x.method]||0)+x.amount});const it=Object.entries(m).sort((a,b)=>b[1]-a[1]),tot=it.reduce((n,x)=>n+x[1],0);let acc=0;const cols=['#22c55e','#1a8cff','#f59e0b','#8b5cf6','#94a3b8','#ef4444','#14b8a6'];
  const grad=it.length?it.map(([,v],i)=>{const s=acc;acc+=v/tot*100;return `${cols[i%cols.length]} ${s}% ${acc}%`}).join(','):'#e5e7eb 0 100%';
  return dbPanel(k,'Faturamento por forma de pagamento','card',`<div class="db-donut-wrap"><div class="db-donut" style="background:conic-gradient(${grad})"><div><b>${fmtBRL(tot)}</b><span>Total</span></div></div><ul class="db-legend">${it.map(([l,v],i)=>`<li><i style="background:${cols[i%cols.length]}"></i><span>${esc(l)}</span><em>${(v/tot*100).toFixed(1).replace('.',',')}%</em><b>${fmtBRL(v)}</b></li>`).join('')||'<li>Sem faturamento no período</li>'}</ul></div>`)}
 if(k==='top'){const m={};dbOrders(st.start,st.end).forEach(o=>{if(!o.professionalId)return;const x=m[o.professionalId]||(m[o.professionalId]={n:0,v:0});x.n++;x.v+=orderTotal(o)});const it=Object.entries(m).sort((a,b)=>b[1].v-a[1].v).slice(0,5),tot=it.reduce((n,[,x])=>n+x.v,0)||1,bc=['#22a447','#1a8cff','#f59e0b','#8b5cf6','#ef4444'];
  return dbPanel(k,'Top profissionais','trophy',it.length?`<ul class="db-top">${it.map(([id,x],i)=>{const p=t.professionals.find(y=>y.id===id),pct=x.v/tot*100;return `<li><span class="db-rank r${i+1}">${i+1}</span>${p?.photo?`<img src="${esc(p.photo)}" alt="">`:`<span class="db-av" style="background:${dbAvatarColor(p?.name)}">${esc(dbInitials(p?.name))}</span>`}<div><b>${esc(p?.name||'Profissional')}</b><small>${x.n} atendimento(s) · ${fmtBRL(x.v)}</small></div><div class="db-prog"><i style="width:${pct}%;background:${bc[i]}"></i></div><em>${pct.toFixed(0)}%</em></li>`}).join('')}</ul>`:'<p class="db-empty">Sem comandas no período</p>',['Ver comissões','comissoes'])}
 if(k==='fatxdesp'){const days=30,pts=[];for(let i=days-1;i>=0;i--){const d=addDaysISO(st.end,-i),f=finFlows(d,d);pts.push([d,f.filter(x=>x.kind==='in').reduce((n,x)=>n+x.amount,0),f.filter(x=>x.kind==='out').reduce((n,x)=>n+x.amount,0)])}
  const max=Math.max(1,...pts.map(p=>Math.max(p[1],p[2]))),top=Math.ceil(max/4/10)*10*4||40,W=600,H=200,x=i=>40+i/(days-1)*(W-50),y=v=>H-20-v/top*(H-35),path=j=>pts.map((p,i)=>`${i?'L':'M'}${x(i).toFixed(1)},${y(p[j]).toFixed(1)}`).join(' ');
  const grid=[0,1,2,3,4].map(i=>`<line x1="40" x2="${W-10}" y1="${y(top/4*i)}" y2="${y(top/4*i)}" stroke="#e5e7eb"/><text x="34" y="${y(top/4*i)+4}" text-anchor="end">${Math.round(top/4*i).toLocaleString('pt-BR')}</text>`).join('');
  const lbl=pts.map((p,i)=>i%3===0||i===days-1?`<text x="${x(i)}" y="${H-4}" text-anchor="middle">${fmtDate(p[0]).slice(0,5)}</text>`:'').join('');
  const dots=j=>pts.map((p,i)=>`<circle cx="${x(i).toFixed(1)}" cy="${y(p[j]).toFixed(1)}" r="3"><title>${fmtDate(p[0])}: ${fmtBRL(p[j])}</title></circle>`).join('');
  return dbPanel(k,'Faturamento x Despesas (últimos 30 dias)','chart',`<div class="db-lg"><span><i style="background:#1a8cff"></i>Faturamento</span><span><i style="background:#ef4444"></i>Despesas</span></div><svg class="db-line" viewBox="0 0 ${W} ${H}">${grid}${lbl}<path d="${path(1)} L${x(days-1)},${y(0)} L${x(0)},${y(0)} Z" fill="#1a8cff" opacity=".08"/><path d="${path(2)} L${x(days-1)},${y(0)} L${x(0)},${y(0)} Z" fill="#ef4444" opacity=".08"/><path d="${path(1)}" fill="none" stroke="#1a8cff" stroke-width="2"/><path d="${path(2)}" fill="none" stroke="#ef4444" stroke-width="2"/><g fill="#1a8cff">${dots(1)}</g><g fill="#ef4444">${dots(2)}</g></svg>`)}
 if(k==='retorno'){const visits={};closedOrders().forEach(o=>{if(!o.clientId)return;(visits[o.clientId]=visits[o.clientId]||new Set()).add(o.closedDate||o.date)});(t.appointments||[]).filter(a=>a.status==='done'&&a.clientId).forEach(a=>(visits[a.clientId]=visits[a.clientId]||new Set()).add(a.date));
  const all=Object.values(visits),ret=all.filter(s=>s.size>=2).length,no=all.length-ret,p=all.length?ret/all.length*100:0;
  return dbPanel(k,'Taxa de retorno','repeat',`<div class="db-donut-wrap"><div class="db-pie" style="background:conic-gradient(#22a447 0 ${p}%,#ef4444 ${p}% 100%)"><b style="left:${p>=100?50:58}%;top:${p>=100?50:62}%">${p.toFixed(0)}%</b>${all.length&&p<100&&p>0?`<b style="left:18%;top:28%">${(100-p).toFixed(0)}%</b>`:''}</div><ul class="db-legend db-legend2"><li><i style="background:#22a447"></i><span>Retornaram (${p.toFixed(0)}%)<small>${ret} clientes</small></span></li><li><i style="background:#ef4444"></i><span>Não retornaram (${(100-p).toFixed(0)}%)<small>${no} clientes</small></span></li></ul></div>`)}
 if(k==='ultimos'){const l=[...(t.appointments||[])].filter(a=>a.status!=='cancelled').sort((a,b)=>String(b.createdAt||b.date+' '+b.time).localeCompare(String(a.createdAt||a.date+' '+a.time))).slice(0,6),stl={scheduled:['Agendado','ok'],done:['Atendido','done'],noshow:['Faltou','bad'],waiting:['Aguardando','new']};
  return dbPanel(k,'Últimos clientes agendados','calendar',l.length?`<div class="db-table"><table><thead><tr><th>Cliente</th><th>Serviço</th><th>Profissional</th><th>Data e Hora</th><th>Status</th></tr></thead><tbody>${l.map(a=>{const n=cliName(a),s=stl[a.status]||['Agendado','ok'];return `<tr><td><span class="db-av sm" style="background:${dbAvatarColor(n)}">${esc(dbInitials(n))}</span><b>${esc(n)}</b></td><td>${apIcon('scissors')}${esc(svcName(a.serviceId))}</td><td>${esc(proName(a.professionalId))}</td><td>${apIcon('calendar')}${fmtDate(a.date)} às ${esc(a.time||'')}</td><td><em class="${s[1]}">${s[0]}</em></td></tr>`}).join('')}</tbody></table></div>`:'<p class="db-empty">Nenhum agendamento</p>',['Ver agenda completa','agenda'])}
 return ''}
function dbRender(){const st=dbState(),w=dbWidgets(),cards=DB_CARDS.filter(c=>w.includes(c[0])).sort((a,b)=>w.indexOf(a[0])-w.indexOf(b[0])),charts=w.filter(k=>DB_CHARTS.some(c=>c[0]===k));
 const groups=[['Card',DB_CARDS.map(c=>[c[0],c[1]])],['Gráfico',DB_CHARTS.filter(c=>c[2]==='Gráfico').map(c=>[c[0],c[1]])],['Lista/Gráfico de Pizza',DB_CHARTS.filter(c=>c[2]!=='Gráfico').map(c=>[c[0],c[1]])]],avail=[...DB_CARDS,...DB_CHARTS].filter(c=>!w.includes(c[0])).length;
 const sel=`<select id="dbAdd"><option value="">Adicionar card ou gráfico (${avail} disponíveis)</option>${groups.map(([g,l])=>`<optgroup label="${g}">${l.map(([k,n])=>`<option value="${k}" ${w.includes(k)?'disabled':''}>${w.includes(k)?'✓ ':''}${esc(n)}${w.includes(k)?' (já em tela)':''}</option>`).join('')}</optgroup>`).join('')}</select>`;
 const pre=[['hoje','Hoje'],['7','7 dias'],['30','30 dias'],['mes','Mês']];
 $('#content').innerHTML=`<div class="db">
  <div class="db-bar"><label class="db-sel">${apIcon('plus')}${sel}</label>
   <div class="db-range"><button id="dbRangeBtn">${apIcon('calendar')}<span>${fmtDate(st.start)} – ${fmtDate(st.end)}</span>${apIcon('caretDown')}</button><div class="db-range-pop hidden" id="dbRangePop"><label>Início<input type="date" id="dbS" value="${st.start}"></label><label>Fim<input type="date" id="dbE" value="${st.end}"></label><button id="dbRangeOk">Aplicar</button></div></div>
   <div class="db-pre">${pre.map(([k,l])=>`<button data-db-pre="${k}" class="${st.preset===k?'on':''}">${l}</button>`).join('')}</div>
   <button class="db-btn green" id="dbAddBtn">${apIcon('plus')}Adicionar</button><button class="db-btn blue" id="dbRefresh">${apIcon('refresh')}Atualizar</button></div>
  <div class="db-cards">${cards.map(c=>dbCard(c,st)).join('')||'<p class="db-empty">Nenhum card. Use "Adicionar card ou gráfico".</p>'}</div>
  <div class="db-grid">${charts.map(k=>dbChart(k,st)).join('')}</div>
  <p class="db-foot"><button class="db-link" id="dbReset">Restaurar painel padrão</button></p></div>`;
 const setRange=(a,b,p)=>{Object.assign(st,{start:a,end:b,preset:p});dbRender()},today=todayISO();
 $$('[data-db-pre]').forEach(b=>b.onclick=()=>{const k=b.dataset.dbPre;if(k==='hoje')setRange(today,today,k);else if(k==='7')setRange(addDaysISO(today,-6),today,k);else if(k==='30')setRange(addDaysISO(today,-29),today,k);else setRange(today.slice(0,8)+'01',today,k)});
 $('#dbRangeBtn').onclick=()=>$('#dbRangePop').classList.toggle('hidden');
 $('#dbRangeOk').onclick=()=>{const a=$('#dbS').value,b=$('#dbE').value;if(!a||!b||a>b)return toast('Confira as datas.');if(dbDays(a,b)>366)return toast('Escolha um período de até 1 ano.');setRange(a,b,'')};
 const add=()=>{const k=$('#dbAdd').value;if(!k)return toast('Escolha um card ou gráfico na lista.');const l=dbWidgets();if(!l.includes(k)){l.push(k);dbSaveWidgets(l)}dbRender()};
 $('#dbAdd').onchange=add;$('#dbAddBtn').onclick=add;$('#dbRefresh').onclick=()=>{dbRender();toast('Painel atualizado.')};
 $$('[data-db-rm]').forEach(b=>b.onclick=()=>{dbSaveWidgets(dbWidgets().filter(k=>k!==b.dataset.dbRm));dbRender()});
 $$('[data-db-go]').forEach(b=>b.onclick=()=>routeTo(b.dataset.dbGo));
 $('#dbReset').onclick=()=>{if(!confirm('Voltar o painel para os cards e gráficos padrão?'))return;dbSaveWidgets([...DB_DEFAULT]);dbRender()}}
if(!window._dbWrapped){window._dbWrapped=true;const baseDash=renderDashboard;renderDashboard=function(){if(['owner','manager'].includes(actorRole())&&!isBarber())return dbRender();return baseDash.apply(this,arguments)}}

/* ================= Conta Digital / Transações / Conta do Cliente na comanda / Envio de mensagens ================= */
// caixa (recepção) também acessa o Financeiro; somente gerente/proprietário exclui ou estorna
function finCanDel(){return ['owner','manager'].includes(actorRole())}
finCan=function(){return ['owner','manager','cashier'].includes(actorRole())};
if(!window._finDelGuard){window._finDelGuard=true;
 document.addEventListener('click',e=>{const b=e.target.closest?.('[data-fin-del],[data-fca-del],[data-fcx-del],[data-fl-del],[data-ft-del]');if(!b||finCanDel())return;e.preventDefault();e.stopImmediatePropagation();toast('Somente gerente ou proprietário pode excluir ou estornar lançamentos.')},true)}

// todas as transações com conta, taxa e data de recebimento
function finTx(start,end){const t=tenant(),out=[],cashAcc=finCashAcc(),S=start||'0000-01-01',E=end||'9999-12-31',r2=v=>Math.round(v*100)/100;
 (t.cash||[]).forEach(c=>{const amt=Number(c.amount||0);if(!(amt>0)||c.method==='Pagamento Comanda Barbeiro'||!dateInRange(c.date,S,E))return;
  if(c.type==='entry'){const ci=finCardInfo(c.method,c.date),fee=r2(amt*ci.fee/100);out.push({id:c.id,src:'cash',kind:'in',date:c.date,desc:c.description||c.category||'Entrada no caixa',cat:c.category||'Caixa',method:c.method||'-',gross:amt,fee,net:r2(amt-fee),acc:ci.brand?.accountId||cashAcc,recv:ci.recv||c.date,at:c.createdAt||''})}
  else out.push({id:c.id,src:'cash',kind:'out',date:c.date,desc:c.description||c.category||'Saída do caixa',cat:c.category||'Caixa',method:c.method||'-',gross:amt,fee:0,net:amt,acc:cashAcc,recv:c.date,at:c.createdAt||''})});
 finArr('finMoves').forEach(m=>{const amt=Number(m.amount||0);if(!m.paidDate||!(amt>0)||!dateInRange(m.paidDate,S,E))return;
  if(m.kind==='in'){const ci=m.transferId?{fee:0,recv:m.paidDate,brand:null}:finCardInfo(m.method,m.paidDate),fee=r2(amt*ci.fee/100);out.push({id:m.id,src:'move',kind:'in',transfer:!!m.transferId,date:m.paidDate,desc:m.description||'Receita',cat:finTypeName(m)||'Receita',method:m.method||(m.transferId?'Transferência':'-'),gross:amt,fee,net:r2(amt-fee),acc:m.accountId||ci.brand?.accountId||(m.transferId?'':cashAcc),recv:ci.recv||m.paidDate,at:m.createdAt||''})}
  else out.push({id:m.id,src:'move',kind:'out',transfer:!!m.transferId,date:m.paidDate,desc:m.description||'Despesa',cat:finTypeName(m)||'Despesa',method:m.method||(m.transferId?'Transferência':'-'),gross:amt,fee:0,net:amt,acc:m.accountId||(m.transferId?'':cashAcc),recv:m.paidDate,at:m.createdAt||''})});
 (t.expenses||[]).filter(x=>x.status==='paid').forEach(x=>{const d=x.paymentDate||x.date,amt=Number(x.amount||0);if(!(amt>0)||!dateInRange(d,S,E))return;out.push({id:x.id,src:'exp',kind:'out',date:d,desc:x.description||'Despesa',cat:typeof expenseCategoryMeta==='function'?expenseCategoryMeta(x.category)[2]:'Despesa',method:'-',gross:amt,fee:0,net:amt,acc:cashAcc,recv:d,at:x.createdAt||''})});
 return out.sort((a,b)=>String(b.date).localeCompare(String(a.date))||String(b.at).localeCompare(String(a.at)))}
function finTxStatus(x,today=todayISO()){return x.kind==='in'&&x.recv>today?'rec':'ok'}

// ---------- Conta Digital ----------
function finRenderDigital(){setTimeout(()=>{const tt=$('#pageTitle');if(state.finView==='digital'){if(tt)tt.textContent='Conta Digital';const tb=$('.ap-top-title');if(tb)tb.textContent='Conta Digital'}});const today=todayISO(),all=finTx(),accs=tenant().finAccounts||[],sum=(l,k='net')=>l.reduce((n,x)=>n+Number(x[k]||0),0);
 const per=id=>{const l=all.filter(x=>(x.acc||'')===id),ins=l.filter(x=>x.kind==='in'),av=ins.filter(x=>x.recv<=today),rec=ins.filter(x=>x.recv>today),outs=l.filter(x=>x.kind==='out'&&x.date<=today);return {saldo:sum(av)-sum(outs),rec:sum(rec),recN:rec.length,last:l[0]}};
 const list=[...accs.map(a=>({id:a.id,name:a.name,def:!!a.cashDefault})),...(all.some(x=>!x.acc)?[{id:'',name:'Sem conta definida',none:true}]:[])].map(a=>({...a,...per(a.id)}));
 const tot=list.reduce((n,a)=>n+a.saldo,0),totRec=list.reduce((n,a)=>n+a.rec,0),m0=today.slice(0,8)+'01',month=all.filter(x=>x.date>=m0&&x.date<=today&&!x.transfer),mIn=sum(month.filter(x=>x.kind==='in'),'gross'),mFee=sum(month.filter(x=>x.kind==='in'),'fee'),mOut=sum(month.filter(x=>x.kind==='out'),'gross');
 const fut={};all.filter(x=>x.kind==='in'&&x.recv>today).forEach(x=>{const g=fut[x.recv]||(fut[x.recv]={n:0,b:0,f:0,l:0});g.n++;g.b+=x.gross;g.f+=x.fee;g.l+=x.net});
 const card=(cls,big,l1,l2,icon)=>`<div class="fin-card ${cls}"><div class="fin-card-b"><b>${big}</b>${l1?`<span>${l1}</span>`:''}<em>${l2}</em><i>${apIcon(icon)}</i></div></div>`;
 $('#content').innerHTML=`<div class="cl-page fin">${finHeader('Conta Digital','Saldo de cada conta da barbearia: o que já está disponível e o que ainda vai cair (cartões).','Taxas e prazos vêm de Tipos > Bandeiras. A conta de cada bandeira define onde o cartão cai; o resto vai para a conta padrão do caixa.')}
 <div class="fin-box"><div class="fin-cards">${card('green',fmtBRL(tot),'','Saldo Disponível','wallet')}${card('orange',fmtBRL(totRec),'','A Receber (cartões)','box')}${card('cyan',fmtBRL(mIn),`Taxas: ${fmtBRL(mFee)}`,'Entradas no mês','plus')}${card('red',fmtBRL(mOut),'','Saídas no mês','minus')}</div>
  ${accs.length?'':`<p class="fin-note">Nenhuma conta cadastrada. Cadastre em <a href="#" id="fdGoAcc">Cadastros &gt; Tipos &gt; Contas</a> e marque uma como conta padrão do caixa.</p>`}
  <div class="fd-accs">${list.map(a=>`<div class="fd-acc ${a.none?'none':''}"><header>${apIcon('wallet')}<b>${esc(a.name)}</b>${a.def?'<span class="fd-tag">Padrão do caixa</span>':''}</header><p class="fd-bal"><small>Saldo disponível</small>${finMoney(a.saldo)}</p><p class="fd-rec"><small>A receber</small><b>${fmtBRL(a.rec)}</b>${a.recN?` <em>(${a.recN} lançamento${a.recN>1?'s':''})</em>`:''}</p><p class="fd-last">${a.last?`Último movimento: ${fmtDate(a.last.date)}`:'Sem movimentos'}</p><footer><button class="cl-btn blue" data-fd-ext="${a.id}">${apIcon('list')}Extrato</button>${!a.none&&accs.length>1&&finCan()?`<button class="cl-btn light" data-fd-tr>${apIcon('refresh')}Transferir</button>`:''}</footer></div>`).join('')||'<p class="fin-empty">Nenhuma movimentação ainda.</p>'}</div>
  <h3 class="fd-h">Próximos recebimentos</h3>
  <div class="cl-table fin-table"><table><thead><tr><th>Data prevista</th><th>Lançamentos</th><th>Valor bruto</th><th>Taxas</th><th>Valor líquido</th></tr></thead><tbody>${Object.entries(fut).sort((a,b)=>a[0].localeCompare(b[0])).map(([d,g])=>`<tr><td>${fmtDate(d)}</td><td>${g.n}</td><td>${fmtBRL(g.b)}</td><td>${fmtBRL(g.f)}</td><td><b>${fmtBRL(g.l)}</b></td></tr>`).join('')||'<tr><td colspan="5" class="fin-empty">Nada a receber. Tudo já está disponível.</td></tr>'}</tbody></table></div></div></div>`;
 $('#fdGoAcc')?.addEventListener('click',e=>{e.preventDefault();if(typeof tpOpen==='function')tpOpen('contas');else if(AP_MENU_ACTS.tpContas)AP_MENU_ACTS.tpContas.run();else routeTo('categorias')});
 $$('[data-fd-ext]').forEach(b=>b.onclick=()=>{const s=state.finTx||(state.finTx={start:addDaysISO(today,-30),end:today,kind:'',method:'',acc:'',status:''});s.acc=b.dataset.fdExt||'_none';finGo('trans');renderNav()});
 $$('[data-fd-tr]').forEach(b=>b.onclick=()=>{finTransferModal();const iv=setInterval(()=>{if(!$('#tp_from')){clearInterval(iv);if(state.finView==='digital')finRenderDigital()}},400)})}

// ---------- Transações ----------
function finRenderTrans(){setTimeout(()=>{const tt=$('#pageTitle');if(state.finView==='trans'){if(tt)tt.textContent='Transações';const tb=$('.ap-top-title');if(tb)tb.textContent='Transações'}});const today=todayISO(),st=state.finTx||(state.finTx={start:addDaysISO(today,-30),end:today,kind:'',method:'',acc:'',status:''});
 const base=finTx(st.start,st.end),methods=[...new Set(base.map(x=>finMethodBase(x.method)))].filter(m=>m&&m!=='-').sort();
 const rows=base.filter(x=>(!st.kind||x.kind===st.kind)&&(!st.method||finMethodBase(x.method)===st.method)&&(!st.acc||(st.acc==='_none'?!x.acc:x.acc===st.acc))&&(!st.status||finTxStatus(x,today)===st.status));
 const ins=rows.filter(x=>x.kind==='in'),outs=rows.filter(x=>x.kind==='out'),sum=(l,k)=>l.reduce((n,x)=>n+Number(x[k]||0),0),inB=sum(ins,'gross'),fee=sum(ins,'fee'),inL=sum(ins,'net'),outT=sum(outs,'gross');
 const sel=(id,cur,opts)=>`<select id="${id}">${opts.map(o=>`<option value="${esc(o[0])}" ${cur===o[0]?'selected':''}>${esc(o[1])}</option>`).join('')}</select>`;
 const accName=id=>id?finAccName(id):'Sem conta';
 $('#content').innerHTML=`<div class="cl-page fin">${finHeader('Transações','Todas as entradas e saídas com forma de pagamento, taxa, conta e data de recebimento.')}<div class="fin-box">
  <div class="fin-filter fd-filter"><label>Data Início<input type="date" id="ftxS" value="${st.start}"></label><label>Data Fim<input type="date" id="ftxE" value="${st.end}"></label>
   <label>Tipo${sel('ftxK',st.kind,[['','Todas'],['in','Entradas'],['out','Saídas']])}</label><label>Pagamento${sel('ftxM',st.method,[['','Todos'],...methods.map(m=>[m,m])])}</label>
   <label>Conta${sel('ftxA',st.acc,[['','Todas'],...(tenant().finAccounts||[]).map(a=>[a.id,a.name]),['_none','Sem conta']])}</label><label>Status${sel('ftxT',st.status,[['','Todos'],['ok','Recebido / Pago'],['rec','A receber']])}</label>
   <button class="cl-btn blue fin-go" id="ftxGo">${apIcon('search')}Pesquisar</button></div>
  <div class="fin-tot fin-tot-sm fd-tot"><p>Entradas: <b class="fin-pos">${fmtBRL(inB)}</b></p><p>Taxas: <b class="fin-neg">${fmtBRL(fee)}</b></p><p>Entradas líquidas: <b class="fin-pos">${fmtBRL(inL)}</b></p><p>Saídas: <b class="fin-neg">${fmtBRL(outT)}</b></p><p>Saldo: <b class="fin-blue">${fmtBRL(inL-outT)}</b></p></div>
  <div class="cl-tools"><div class="cl-exp"><button id="ftxCsv">Excel</button><button id="ftxPrint">Imprimir</button></div></div>
  <div class="cl-table fin-table"><table><thead><tr><th>Data</th><th>Descrição</th><th>Tipo</th><th>Pagamento</th><th>Conta</th><th>Valor</th><th>Taxa</th><th>Líquido</th><th>Recebimento</th><th>Status</th></tr></thead><tbody>${rows.map(x=>`<tr><td>${fmtDate(x.date)}</td><td>${esc(x.desc)}<br><small class="fin-muted">${esc(x.cat)}</small></td><td>${x.kind==='in'?'<span class="fd-b in">Entrada</span>':'<span class="fd-b out">Saída</span>'}</td><td>${esc(x.method)}</td><td>${esc(accName(x.acc))}</td><td>${x.kind==='in'?'':'-'}${fmtBRL(x.gross)}</td><td>${x.fee?fmtBRL(x.fee):'-'}</td><td>${finMoney((x.kind==='in'?1:-1)*x.net)}</td><td>${fmtDate(x.recv)}</td><td>${finTxStatus(x,today)==='rec'?'<span class="fd-b rec">A receber</span>':`<span class="fd-b ok">${x.kind==='in'?'Recebido':'Pago'}</span>`}</td></tr>`).join('')||'<tr><td colspan="10" class="fin-empty">Nenhuma transação no período</td></tr>'}</tbody></table></div><p class="fin-count">Mostrando ${rows.length} registro(s)</p></div></div>`;
 $('#ftxGo').onclick=()=>{const a=$('#ftxS').value,b=$('#ftxE').value;if(!a||!b||a>b)return toast('Confira as datas.');Object.assign(st,{start:a,end:b,kind:$('#ftxK').value,method:$('#ftxM').value,acc:$('#ftxA').value,status:$('#ftxT').value});finRenderTrans()};
 const head=['Data','Descrição','Categoria','Tipo','Pagamento','Conta','Valor','Taxa','Líquido','Recebimento','Status'],n=v=>Number(v||0).toFixed(2).replace('.',','),line=x=>[fmtDate(x.date),x.desc,x.cat,x.kind==='in'?'Entrada':'Saída',x.method,accName(x.acc),n(x.gross),n(x.fee),n((x.kind==='in'?1:-1)*x.net),fmtDate(x.recv),finTxStatus(x,today)==='rec'?'A receber':x.kind==='in'?'Recebido':'Pago'];
 $('#ftxCsv').onclick=()=>finCSV(head,rows.map(line),`transacoes-${st.start}-${st.end}.csv`);
 $('#ftxPrint').onclick=()=>finPrint(`Transações · ${fmtDate(st.start)} a ${fmtDate(st.end)}`,`<table><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rows.map(x=>`<tr>${line(x).map(v=>`<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</table><h2>Entradas ${fmtBRL(inB)} · Taxas ${fmtBRL(fee)} · Saídas ${fmtBRL(outT)} · Saldo ${fmtBRL(inL-outT)}</h2>`)}

if(!window._finDigWrapped){window._finDigWrapped=true;
 const baseExp=renderExpenses;renderExpenses=function(){const v=state.finView;if(v==='digital'||v==='trans'){if(!finCan())return routeTo('dashboard');(v==='digital'?finRenderDigital:finRenderTrans)();const tt=$('#pageTitle');if(tt)tt.textContent=v==='digital'?'Conta Digital':'Transações';return}return baseExp.apply(this,arguments)};
 [['finDigital','digital'],['finTrans','trans']].forEach(([a,v])=>{AP_MENU_ACTS[a]={can:()=>canRoute('despesas'),active:()=>state.route==='despesas'&&state.finView===v,run:()=>{finGo(v);renderNav()}}});
 const fm=AP_MENU.find(g=>g.label==='Financeiro');if(fm&&!fm.routes.some(x=>x.act==='finDigital'))fm.routes.push({act:'finDigital',l:'Conta Digital'},{act:'finTrans',l:'Transações'});
 if(typeof ROLE_ROUTES!=='undefined'&&ROLE_ROUTES.cashier)['despesas','comissoes','estoque'].forEach(r=>{if(!ROLE_ROUTES.cashier.includes(r))ROLE_ROUTES.cashier.push(r)});
}

// ---------- Conta do Cliente como forma de pagamento da comanda ----------
const CMD_CLIENT_ACC='Conta do Cliente';
function cliAccBalance(clientId){return finBal(finArr('clientAccount').filter(x=>x.clientId===clientId))}
if(!window._cmdCliAcc){window._cmdCliAcc=true;
 // adiciona a opção em cada linha de pagamento da comanda
 new MutationObserver(ms=>{if(ms.every(m=>m.target.closest?.('#cmdCliAccHint')||m.target.id==='cmdCliAccHint'))return;$$('#cmdPRows .cmd-pm').forEach(s=>{if(s.querySelector(`option[value="${CMD_CLIENT_ACC}"]`))return;const o=document.createElement('option');o.value=CMD_CLIENT_ACC;o.textContent=CMD_CLIENT_ACC;s.appendChild(o);const r=s.closest('.cmd-prow');if(r?.dataset.cliAcc==='1')s.value=CMD_CLIENT_ACC;
   s.addEventListener('change',()=>{r&&(r.dataset.cliAcc=s.value===CMD_CLIENT_ACC?'1':'');cmdCliAccHint()})});cmdCliAccHint()}).observe(document.body,{childList:true,subtree:true});
 const baseSubmit=cmdPaySubmit;cmdPaySubmit=async function(form){const t=tenant(),oid=$('#modalContent')?.dataset.orderId,o=oid&&(t.orders||[]).find(x=>x.id===oid);
  const accParts=$$('#cmdPRows .cmd-prow').map(el=>({method:el.querySelector('.cmd-pm').value,amount:cmdRound(el.querySelector('.cmd-pv').value)})).filter(r=>r.method===CMD_CLIENT_ACC&&r.amount>0);
  if(accParts.length&&!o?.clientId)return toast('Associe um cliente à comanda para usar "Conta do Cliente".');
  const r=await baseSubmit.apply(this,arguments);
  if(o&&o.status==='closed'){const now=new Date().toISOString(),desc=`Comanda #${String(o.number).padStart(4,'0')}`;
   t.clientAccount=finArr('clientAccount').filter(x=>x.orderId!==o.id);
   const n0=t.cash.length;t.cash=t.cash.filter(c=>!(c.orderId===o.id&&String(c.method||'').startsWith(CMD_CLIENT_ACC)));
   if(accParts.length&&o.clientId){const amount=cmdRound(accParts.reduce((n,x)=>n+x.amount,0));t.clientAccount.push({id:uid(),type:'debit',amount,description:`${desc} paga na conta do cliente`,date:o.closedDate||todayISO(),method:CMD_CLIENT_ACC,orderId:o.id,clientId:o.clientId,createdBy:actor().name,createdAt:now});
    const c=t.clients.find(x=>x.id===o.clientId);saveAccount();toast(`${fmtBRL(amount)} lançado na conta de ${c?.name||'cliente'}. Saldo: ${fmtBRL(cliAccBalance(o.clientId))}.`)}
   else if(t.cash.length!==n0)saveAccount();
   if(o.clientId&&!o._thanksOffered){o._thanksOffered=true;setTimeout(()=>msgThanksOffer(o.id),600)}}
  return r}
}
function cmdCliAccHint(){const rows=$$('#cmdPRows .cmd-prow'),on=rows.some(r=>r.querySelector('.cmd-pm')?.value===CMD_CLIENT_ACC);let h=$('#cmdCliAccHint');
 if(!on){h?.remove();return}const oid=$('#modalContent')?.dataset.orderId,o=oid&&(tenant().orders||[]).find(x=>x.id===oid);
 if(!h){h=document.createElement('p');h.id='cmdCliAccHint';h.className='cmd-cliacc';$('#cmdPRows')?.after(h)}
 const html=o?.clientId?`${apIcon('wallet')} Conta do cliente · saldo atual: ${finMoney(cliAccBalance(o.clientId))}. O valor fica como débito (fiado) e não entra no caixa agora.`:`${apIcon('wallet')} Associe um cliente para lançar na conta dele.`;if(h.dataset.html!==html){h.dataset.html=html;h.innerHTML=html}}

// ---------- Envio de mensagens: Aniversário, Dias sem vir, Agradecimento ----------
function msgPhone(c){return typeof whatsappNumber==='function'?whatsappNumber(c?.phone||''):String(c?.phone||'').replace(/\D/g,'')}
function msgSend(kind,c,vals,mark){const n=msgPhone(c);if(!n)return toast('Cliente sem telefone de WhatsApp.');const txt=tpMsgFill(tpMsgGet(kind),{cliente:String(c.name||'').split(' ')[0]||c.name,...vals});
 if(!txt.trim())return toast('Cadastre a mensagem em Cadastros > Tipos > Mensagens Padrão.');window.open(`https://wa.me/${n}?text=${encodeURIComponent(txt)}`,'_blank','noopener');if(mark){mark();saveAccount()}}
function msgLastVisits(){const t=tenant(),m={};const up=(id,d)=>{if(id&&d&&(!m[id]||d>m[id]))m[id]=d};
 (t.orders||[]).filter(o=>o.status==='closed').forEach(o=>up(o.clientId,o.closedDate||o.date));(t.appointments||[]).filter(a=>a.status==='done').forEach(a=>up(a.clientId,a.date));(t.clients||[]).forEach(c=>up(c.id,c.lastVisit));return m}
function msgBirthMD(c){const b=String(c.birth||c.birthDate||'');let m=b.match(/^\d{4}-(\d{2})-(\d{2})/);if(m)return m[1]+'-'+m[2];m=b.match(/^(\d{2})\/(\d{2})/);return m?m[2]+'-'+m[1]:''}
function msgThanksOffer(orderId){const t=tenant(),o=(t.orders||[]).find(x=>x.id===orderId),c=o&&t.clients.find(x=>x.id===o.clientId);if(!o||!c||!msgPhone(c)||o.thanksSentAt||t.settings?.thanksPrompt===false)return;
 $('#msgOffer')?.remove();const d=document.createElement('div');d.id='msgOffer';d.className='msg-offer';d.innerHTML=`${apIcon('mail')}<span>Enviar agradecimento para <b>${esc(c.name)}</b> no WhatsApp?</span><button class="cl-btn green" id="moSend">Enviar</button><button class="msg-offer-x" id="moX" aria-label="Fechar">${apIcon('x')}</button>`;document.body.appendChild(d);
 const p=t.professionals.find(x=>x.id===o.professionalId);$('#moSend').onclick=()=>{msgSend('agradecimento',c,{profissional:p?.name||''},()=>{o.thanksSentAt=new Date().toISOString()});d.remove()};$('#moX').onclick=()=>d.remove();setTimeout(()=>d.remove(),15000)}
function msgRender(){const t=tenant(),today=todayISO(),st=state.msgSt||(state.msgSt={tab:'aniversario',bday:'hoje',days:Number(t.settings?.daysAwayDefault||30),thanks:'7'});
 if(st.tab==='modelos'){baseRenderMessagesRef();$('#content').insertAdjacentHTML('afterbegin',msgTabs(st));msgBindTabs(st);return}
 const sent=(c,k)=>(c.msgLog||{})[k],mark=(c,k,v)=>()=>{c.msgLog={...(c.msgLog||{}),[k]:v}};let body='',rows=[];
 if(st.tab==='aniversario'){const md=d=>d.slice(5),days=st.bday==='hoje'?[md(today)]:st.bday==='semana'?Array.from({length:7},(_,i)=>md(addDaysISO(today,i))):null,mon=today.slice(5,7),yr=today.slice(0,4);
  rows=t.clients.map(c=>({c,md:msgBirthMD(c)})).filter(x=>x.md&&(days?days.includes(x.md):x.md.slice(0,2)===mon)).sort((a,b)=>a.md.localeCompare(b.md));
  body=`<div class="fin-filter"><label>Aniversariantes<select id="msB">${[['hoje','Hoje'],['semana','Próximos 7 dias'],['mes','Este mês']].map(o=>`<option value="${o[0]}" ${st.bday===o[0]?'selected':''}>${o[1]}</option>`).join('')}</select></label></div>
   <div class="cl-table fin-table"><table><thead><tr><th>Cliente</th><th>Telefone</th><th>Aniversário</th><th>Status</th><th></th></tr></thead><tbody>${rows.map((x,i)=>`<tr><td><b>${esc(x.c.name)}</b></td><td>${esc(x.c.phone||'-')}</td><td>${x.md.slice(3)}/${x.md.slice(0,2)}${x.md===today.slice(5)?' <span class="fd-tag">Hoje</span>':''}</td><td>${sent(x.c,'aniversario')===yr?'<span class="cl-b info">Enviada</span>':'<span class="fin-muted">Não enviada</span>'}</td><td class="fin-acts"><button class="cl-btn green" data-ms="${i}" ${msgPhone(x.c)?'':'disabled'}>${apIcon('mail')}WhatsApp</button></td></tr>`).join('')||'<tr><td colspan="5" class="fin-empty">Nenhum aniversariante no período</td></tr>'}</tbody></table></div>`;
  rows.forEach(x=>{x.send=()=>msgSend('aniversario',x.c,{},mark(x.c,'aniversario',yr))})}
 else if(st.tab==='diassemvir'){const lv=msgLastVisits(),fut=new Set((t.appointments||[]).filter(a=>a.status==='scheduled'&&a.date>=today).map(a=>a.clientId)),lim=addDaysISO(today,-st.days);
  rows=t.clients.filter(c=>lv[c.id]&&lv[c.id]<=lim&&!fut.has(c.id)).map(c=>({c,last:lv[c.id],dias:Math.round((new Date(today+'T12:00:00')-new Date(lv[c.id]+'T12:00:00'))/864e5)})).sort((a,b)=>b.dias-a.dias);
  body=`<div class="fin-filter"><label>Clientes sem vir há pelo menos<input type="number" id="msD" min="1" value="${st.days}" style="width:90px"></label><span class="fin-muted">dias (sem horário marcado)</span><button class="cl-btn blue fin-go" id="msDGo">${apIcon('search')}Buscar</button></div>
   <div class="cl-table fin-table"><table><thead><tr><th>Cliente</th><th>Telefone</th><th>Última visita</th><th>Dias sem vir</th><th>Último envio</th><th></th></tr></thead><tbody>${rows.map((x,i)=>`<tr><td><b>${esc(x.c.name)}</b></td><td>${esc(x.c.phone||'-')}</td><td>${fmtDate(x.last)}</td><td><b>${x.dias}</b></td><td>${sent(x.c,'diassemvir')?fmtDate(sent(x.c,'diassemvir')):'<span class="fin-muted">-</span>'}</td><td class="fin-acts"><button class="cl-btn green" data-ms="${i}" ${msgPhone(x.c)?'':'disabled'}>${apIcon('mail')}WhatsApp</button></td></tr>`).join('')||'<tr><td colspan="6" class="fin-empty">Nenhum cliente nessa situação</td></tr>'}</tbody></table></div>`;
  rows.forEach(x=>{x.send=()=>msgSend('diassemvir',x.c,{dias:x.dias},mark(x.c,'diassemvir',today))})}
 else{const from=addDaysISO(today,-(Number(st.thanks)-1));
  rows=(t.orders||[]).filter(o=>o.status==='closed'&&o.clientId&&dateInRange(o.closedDate||o.date,from,today)).map(o=>({o,c:t.clients.find(x=>x.id===o.clientId),p:t.professionals.find(x=>x.id===o.professionalId)})).filter(x=>x.c).sort((a,b)=>String(b.o.closedAt||'').localeCompare(String(a.o.closedAt||'')));
  body=`<div class="fin-filter"><label>Atendimentos de<select id="msT">${[['1','Hoje'],['3','Últimos 3 dias'],['7','Últimos 7 dias'],['30','Últimos 30 dias']].map(o=>`<option value="${o[0]}" ${st.thanks===o[0]?'selected':''}>${o[1]}</option>`).join('')}</select></label><label class="fd-chk"><input type="checkbox" id="msAsk" ${t.settings?.thanksPrompt===false?'':'checked'} ${['owner','manager'].includes(actorRole())?'':'disabled'}> Perguntar ao finalizar a comanda</label></div>
   <div class="cl-table fin-table"><table><thead><tr><th>Comanda</th><th>Cliente</th><th>Profissional</th><th>Data</th><th>Status</th><th></th></tr></thead><tbody>${rows.map((x,i)=>`<tr><td>#${String(x.o.number).padStart(4,'0')}</td><td><b>${esc(x.c.name)}</b></td><td>${esc(x.p?.name||'-')}</td><td>${fmtDate(x.o.closedDate||x.o.date)}</td><td>${x.o.thanksSentAt?'<span class="cl-b info">Enviada</span>':'<span class="fin-muted">Não enviada</span>'}</td><td class="fin-acts"><button class="cl-btn green" data-ms="${i}" ${msgPhone(x.c)?'':'disabled'}>${apIcon('mail')}WhatsApp</button></td></tr>`).join('')||'<tr><td colspan="6" class="fin-empty">Nenhum atendimento no período</td></tr>'}</tbody></table></div>`;
  rows.forEach(x=>{x.send=()=>msgSend('agradecimento',x.c,{profissional:x.p?.name||''},()=>{x.o.thanksSentAt=new Date().toISOString()})})}
 const kind=TP_MSG_KINDS.find(k=>k[0]===st.tab);
 $('#content').innerHTML=`${msgTabs(st)}<div class="cl-page fin">${finHeader('Envio de Mensagens','Clique em WhatsApp para abrir a conversa com a mensagem pronta. O envio fica marcado.')}<div class="fin-box">${body}<details class="msg-prev"><summary>Mensagem usada (${esc(kind?.[1]||'')})</summary><pre>${esc(tpMsgFill(tpMsgGet(st.tab),{cliente:'{cliente}',dias:'{dias}',profissional:'{profissional}'}))}</pre><button class="cl-btn light" id="msEdit">Editar em Mensagens Padrão</button></details><p class="fin-count">Mostrando ${rows.length} registro(s)</p></div></div>`;
 msgBindTabs(st);
 $$('[data-ms]').forEach(b=>b.onclick=()=>{rows[Number(b.dataset.ms)].send();msgRender()});
 $('#msB')?.addEventListener('change',e=>{st.bday=e.target.value;msgRender()});
 $('#msT')?.addEventListener('change',e=>{st.thanks=e.target.value;msgRender()});
 $('#msAsk')?.addEventListener('change',e=>{t.settings.thanksPrompt=e.target.checked;saveAccount();toast(e.target.checked?'Vai perguntar ao finalizar a comanda.':'Não vai mais perguntar ao finalizar a comanda.')});
 $('#msDGo')?.addEventListener('click',()=>{const n=Math.max(1,Number($('#msD').value||30));st.days=n;if(['owner','manager'].includes(actorRole())){t.settings.daysAwayDefault=n;saveAccount()}msgRender()});
 $('#msEdit')?.addEventListener('click',()=>{if(AP_MENU_ACTS.tpMensagens)AP_MENU_ACTS.tpMensagens.run();else if(typeof tpRenderMensagens==='function')tpRenderMensagens()})}
function msgTabs(st){return `<div class="apl-tabs msg-tabs">${[['aniversario','Aniversário'],['diassemvir','Dias Sem Vir'],['agradecimento','Agradecimento'],['modelos','Mensagens p/ Usuários']].map(([k,l])=>`<button data-ms-tab="${k}" class="${st.tab===k?'on':''}">${l}</button>`).join('')}</div>`}
function msgBindTabs(st){$$('[data-ms-tab]').forEach(b=>b.onclick=()=>{st.tab=b.dataset.msTab;msgRender()})}
let baseRenderMessagesRef=()=>{};
if(!window._msgWrapped&&typeof renderMessages==='function'){window._msgWrapped=true;baseRenderMessagesRef=renderMessages;renderMessages=function(){msgRender();const tt=$('#pageTitle');if(tt)tt.textContent='Mensagens'}}

/* ===== Lateral da agenda no padrão AppBarber: calendário, cardápio, horários disponíveis, vale e abrir caixa ===== */
(function(){
 if(window._agSideV2)return;window._agSideV2=true;
 {const o=openModal;openModal=function(){const c=$('#modal .modal-card');if(c&&window._mcBase!=null)c.className=window._mcBase;return o.apply(this,arguments)};const c0=$('#modal .modal-card');window._mcBase=c0?c0.className:null}
 // Calendário com os dias do mês anterior/seguinte em cinza (clicáveis), 6 semanas
 miniCalendar=function(){
  const base=new Date(state.agendaDate+'T12:00:00'),today=todayISO();
  return `<div class="ap-cal"><div class="ap-cal-head"><button data-ap-month="-1" aria-label="Mês anterior">«</button><b>${apCap(base.toLocaleDateString('pt-BR',{month:'long'}))} ${base.getFullYear()}</b><button data-ap-month="1" aria-label="Próximo mês">»</button></div><div class="ap-cal-week">${['Do','Se','Te','Qu','Qu','Se','Sa'].map(x=>`<span>${x}</span>`).join('')}</div><div class="ap-cal-days">${monthCells(state.agendaDate).map(c=>`<button class="${c.inMonth?'':'out'} ${c.iso===state.agendaDate?'sel':''} ${c.iso===today?'today':''}" data-agenda-date="${c.iso}">${c.day}</button>`).join('')}</div><button class="ap-cal-today" id="apCalToday">Hoje</button></div>`;
 };

 // Cardápio de Produtos / Serviços
 function agCardapio(tab){
  tab=tab||'prod';const t=tenant();
  const list=tab==='prod'?(t.products||[]).filter(p=>p.active!==false&&!p.useOnly):(t.services||[]).filter(s=>s.active!==false);
  const rows=list.map(x=>({n:String(x.name||'').toUpperCase(),v:Number(x.price||0)})).sort((a,b)=>a.n.localeCompare(b.n,'pt-BR'));
  openModal(`<div class="agc"><div class="agc-tabs"><button type="button" data-agc-tab="prod" class="${tab==='prod'?'on':''}">Produtos</button><button type="button" data-agc-tab="svc" class="${tab==='svc'?'on':''}">Serviço</button></div>
   <h2 class="agc-title">Cardápio de ${tab==='prod'?'Produtos':'Serviços'}</h2>
   <div class="agc-bar"><input id="agcQ" placeholder="Pesquisar por ${tab==='prod'?'produto':'serviço'}"><button type="button" id="agcPrint">Imprimir</button></div>
   <div class="agc-list" id="agcList">${rows.map(r=>`<div class="agc-row" data-q="${esc(r.n.toLowerCase())}"><b>${esc(r.n)}</b><span>${fmtBRL(r.v)}</span></div>`).join('')||`<div class="empty compact"><strong>Nenhum ${tab==='prod'?'produto':'serviço'} cadastrado</strong></div>`}</div></div>`);
  $('#modal .modal-card')?.classList.add('ag-wide');
  $$('[data-agc-tab]').forEach(b=>b.onclick=()=>agCardapio(b.dataset.agcTab));
  $('#agcQ').oninput=e=>{const q=e.target.value.trim().toLowerCase();$$('#agcList .agc-row').forEach(r=>r.hidden=!!q&&!r.dataset.q.includes(q))};
  $('#agcPrint').onclick=()=>{const vis=$$('#agcList .agc-row').filter(r=>!r.hidden).map(r=>`<tr><td>${r.children[0].innerHTML}</td><td style="text-align:right">${r.children[1].innerHTML}</td></tr>`).join('');
   const f=document.createElement('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0';document.body.appendChild(f);
   f.contentDocument.write(`<html><head><title>Cardápio</title><style>body{font-family:Arial,sans-serif;padding:24px}h1{text-align:center;font-size:20px}table{width:100%;border-collapse:collapse}td{padding:6px 4px;border-bottom:1px solid #ddd;font-size:13px}</style></head><body><h1>${esc(t.name||'')}<br>Cardápio de ${tab==='prod'?'Produtos':'Serviços'}</h1><table>${vis}</table></body></html>`);f.contentDocument.close();
   setTimeout(()=>{try{f.contentWindow.print()}catch(e){}setTimeout(()=>f.remove(),1000)},200)};
 }
 window.agCardapio=agCardapio;
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#agendaServicesBtn');if(!b)return;e.preventDefault();e.stopImmediatePropagation();agCardapio('prod')},true);

 // Verificar horários disponíveis (Profissional, Serviço, De, Até)
 apFreeSlotsModal=function(){
  const t=tenant(),d0=state.agendaDate||todayISO();
  const pros=t.professionals.filter(p=>p.active!==false&&(!isBarber()||p.id===actor().professionalId));
  const svcs=(t.services||[]).filter(s=>s.active!==false);
  openModal(`<h2 class="agf-h">${apIcon('info')} Verificar horários disponíveis</h2><div class="agf-box"><div class="agf-grid">
   <label>Profissional<select id="agfPro">${pros.length>1?'<option value="">Selecione um Profissional</option>':''}${pros.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select></label>
   <label>Serviço<select id="agfSvc"><option value="">Selecione um Serviço</option>${svcs.map(s=>`<option value="${s.id}">${esc(s.name)} (${serviceDuration(s.id)} min)</option>`).join('')}</select></label>
   <label>De<input type="date" id="agfFrom" value="${d0}"></label><label>Até<input type="date" id="agfTo" value="${d0}"></label></div>
   <div class="agf-act"><button type="button" class="agf-go" id="agfGo">Pesquisar</button></div><div id="agfOut"></div></div>`);
  $('#modal .modal-card')?.classList.add('ag-wide');
  $('#agfGo').onclick=()=>{
   const proId=$('#agfPro').value,svcId=$('#agfSvc').value,from=$('#agfFrom').value,to=$('#agfTo').value,out=$('#agfOut');
   if(!from||!to||to<from)return toast('Confira as datas De e Até.');
   const days=[];for(let d=from;d<=to&&days.length<31;d=addDaysISO(d,1))days.push(d);
   const dur=svcId?serviceDuration(svcId):AP_STEP,open=timeToMin(t.openTime||'08:00'),close=timeToMin(t.closeTime||'20:00'),now=apNowMin(),today=todayISO();
   const list=proId?pros.filter(p=>p.id===proId):pros;
   const html=days.map(date=>{const block=list.map(p=>{
     if(svcId&&Array.isArray(p.serviceIds)&&p.serviceIds.length&&!p.serviceIds.includes(svcId))return '';
     const free=[];for(let m=open;m+dur<=close;m+=AP_STEP){if(date<today||(date===today&&m<now))continue;
      if(typeof proIsWorking==='function'&&!proIsWorking(p,date,m,m+dur))continue;
      const clash=(t.appointments||[]).some(a=>a.date===date&&a.professionalId===p.id&&!['cancelled','noshow'].includes(a.status)&&m<timeToMin(a.time)+serviceDuration(a.serviceId)&&m+dur>timeToMin(a.time))||(t.blockedSlots||[]).some(b=>b.date===date&&b.professionalId===p.id&&m<timeToMin(b.end)&&m+dur>timeToMin(b.start));
      if(!clash)free.push(minToTime(m))}
     return `<div class="ap-free-pro"><b>${esc(p.name)}</b>${free.length?`<div class="ap-free-list">${free.map(h=>`<button class="ap-free" data-free-pro="${p.id}" data-free-time="${h}" data-free-date="${date}">${h}</button>`).join('')}</div>`:'<span class="muted small">Sem horários livres.</span>'}</div>`}).join('');
    return block?`<div class="agf-day"><h4>${apLongDate(date)}</h4>${block}</div>`:''}).join('');
   out.innerHTML=html||'<div class="empty compact"><strong>Nenhum horário encontrado</strong></div>';
   $$('#agfOut [data-free-pro]').forEach(b=>b.onclick=()=>{const o={professionalId:b.dataset.freePro,time:b.dataset.freeTime,date:b.dataset.freeDate};if(svcId)o.serviceId=svcId;closeModal();state.agendaDate=o.date;if(typeof agdNewModal==='function')agdNewModal(o);else appointmentModal(null,o)});
  };
  if(pros.length===1)$('#agfGo').click();
 };
 function addDaysISO(d,n){const x=new Date(d+'T12:00:00');x.setDate(x.getDate()+n);return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`}

 // Vale: Valor, Tipo de Vale (+), Forma de Pagamento, Profissional, Observação
 cashValeModal=function(){
  if(!canIssueVale())return toast('Somente o proprietário pode lançar vale.');
  if(!requireOpenCash())return;
  const t=tenant(),ses=activeCashSession();
  const types=()=>(t.expenseTypes||[]).filter(x=>x.active!==false);
  const pays=(t.paymentTypes||[]).filter(x=>x.show!==false).map(x=>x.name);const payList=pays.length?pays:['Dinheiro','Pix','Cartão de Débito','Cartão de Crédito'];
  openModal(`<h2 class="agv-h">${apIcon('register')} Vale</h2><form id="valeForm" class="agv-form">
   <label>Valor*<input id="valeAmount" type="number" min="0.01" step="0.01" placeholder="Valor" required></label>
   <label>Tipo de Vale*<span class="agv-type"><button type="button" id="valeTypeAdd" title="Novo tipo">+</button><select id="valeType" required></select></span></label>
   <label>Forma de Pagamento<select id="valeMethod"><option value="">Nenhum</option>${payList.map(x=>`<option>${esc(x)}</option>`).join('')}</select></label>
   <label>Profissional<select id="valeProfessional"><option value="">Profissional</option>${t.professionals.filter(p=>p.active!==false).map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select></label>
   <label>Observação<input id="valeNotes"></label>
   <p class="muted small agv-hint">Com profissional, o valor é descontado da comissão dele.</p>
   <div class="agv-foot"><button class="agv-go">Lançar Vale</button></div></form>`);
  const fill=sel=>{const ts=types();$('#valeType').innerHTML=`<option value="">Selecione</option><option value="__vale" ${sel==='__vale'?'selected':''}>VALE PROFISSIONAL</option>`+ts.map(x=>`<option value="${x.id}" ${sel===x.id?'selected':''}>${esc(String(x.name).toUpperCase())}</option>`).join('')};
  fill('__vale');
  $('#valeTypeAdd').onclick=()=>{const n=(prompt('Nome do novo tipo de vale:')||'').trim();if(!n)return;if(!Array.isArray(t.expenseTypes))t.expenseTypes=[];const x={id:uid(),name:n,active:true,createdAt:new Date().toISOString()};t.expenseTypes.push(x);saveAccount();fill(x.id)};
  $('#valeForm').onsubmit=e=>{e.preventDefault();
   const amount=Number($('#valeAmount').value||0),typeId=$('#valeType').value,pro=t.professionals.find(x=>x.id===$('#valeProfessional').value),notes=$('#valeNotes').value.trim(),method=$('#valeMethod').value;
   if(amount<=0)return toast('Informe um valor válido.');if(!typeId)return toast('Selecione o tipo de vale.');
   if(typeId==='__vale'&&!pro)return toast('Selecione o profissional do vale.');
   const tp=types().find(x=>x.id===typeId),label=typeId==='__vale'?'Vale profissional':tp?.name||'Vale';
   const row={id:uid(),type:'expense',description:`${label}${pro?' '+pro.name:''}${notes?' · '+notes:''}`,amount,date:ses.openDate,category:typeId==='__vale'?'Vale':label,method:method||'Dinheiro',notes,createdBy:actor().name,createdByRole:actorRole(),createdAt:new Date().toISOString()};
   if(tp)row.expenseTypeId=tp.id;
   if(pro){row.professionalId=pro.id;row.professionalName=pro.name;row.isProfessionalVale=true}
   t.cash.push(row);state.cashDate=ses.openDate;saveAccount();closeModal();toast(`Vale de ${fmtBRL(amount)} lançado${pro?' para '+pro.name:''}.`);if(state.route==='caixa')renderCash()};
 };

 // Abrir caixa: Data, Valor Inicial, Observação
 openCashModal=function(){
  if(!canManageCash())return toast('Sem permissão para abrir o caixa.');if(activeCashSession())return toast('O caixa já está aberto.');
  openModal(`<h2 class="agv-h">${apIcon('register')} Caixa</h2><form id="openCashForm" class="agv-form">
   <label>Data*<input id="cashOpenDate" type="date" value="${todayISO()}" required></label>
   <label>Valor Inicial*<input id="cashOpeningAmount" type="number" min="0" step="0.01" placeholder="Valor" required></label>
   <label>Observação<input id="cashOpenNotes" placeholder="Observação"></label>
   <div class="agv-foot"><button class="agv-go blue">Abrir Caixa</button></div></form>`);
  $('#openCashForm').onsubmit=e=>{e.preventDefault();const t=tenant(),now=new Date(),d=$('#cashOpenDate').value||todayISO();
   t.cashSession={id:uid(),isOpen:true,openDate:d,openedAt:now.toISOString(),openingAmount:Number($('#cashOpeningAmount').value||0),notes:$('#cashOpenNotes').value.trim(),openedBy:actor().name,openedByRole:actorRole()};
   state.cashDate=d;saveAccount();closeModal();toast('Caixa aberto com sucesso.');if(state.route==='caixa')renderCash()};
 };
})();

/* ===== Agenda: arrastar com o mouse para agendar ou bloquear um intervalo ===== */
(function(){
 if(window._agDrag)return;window._agDrag=true;
 let drag=null,suppressClick=false;
 const clear=()=>$$('.ap-slot.ap-drag-sel').forEach(x=>x.classList.toggle('ap-drag-sel',false));
 const colSlots=cell=>[...cell.parentElement.querySelectorAll(`[data-slot-pro="${cell.dataset.slotPro}"][data-slot-date="${cell.dataset.slotDate}"]`)].sort((a,b)=>timeToMin(a.dataset.slotTime)-timeToMin(b.dataset.slotTime));
 function paint(){
  clear();if(!drag)return;
  const a=Math.min(drag.i0,drag.i1),b=Math.max(drag.i0,drag.i1),list=drag.slots;
  // para no primeiro buraco (horário ocupado, bloqueado ou fora do expediente)
  let lo=drag.i0,hi=drag.i0;
  for(let i=drag.i0;i>a;i--){if(timeToMin(list[i].dataset.slotTime)-timeToMin(list[i-1].dataset.slotTime)!==AP_STEP)break;lo=i-1}
  for(let i=drag.i0;i<b;i++){if(timeToMin(list[i+1].dataset.slotTime)-timeToMin(list[i].dataset.slotTime)!==AP_STEP)break;hi=i+1}
  drag.lo=lo;drag.hi=hi;
  for(let i=lo;i<=hi;i++)list[i].classList.add('ap-drag-sel');
 }
 document.addEventListener('mousedown',e=>{
  if(e.button!==0)return;const cell=e.target.closest&&e.target.closest('[data-slot-pro]');if(!cell||state.route!=='agenda')return;
  const slots=colSlots(cell),i=slots.indexOf(cell);if(i<0)return;
  drag={slots,i0:i,i1:i,lo:i,hi:i,moved:false,pro:cell.dataset.slotPro,date:cell.dataset.slotDate||state.agendaDate};e.preventDefault();paint();
 });
 document.addEventListener('mousemove',e=>{
  if(!drag)return;const y=e.clientY;let idx=-1;
  drag.slots.forEach((s,i)=>{const r=s.getBoundingClientRect();if(y>=r.top&&y<r.bottom)idx=i});
  if(idx<0){const f=drag.slots[0].getBoundingClientRect(),l=drag.slots[drag.slots.length-1].getBoundingClientRect();if(y<f.top)idx=0;else if(y>=l.bottom)idx=drag.slots.length-1;else return}
  if(idx!==drag.i1){drag.i1=idx;drag.moved=true;paint()}
 });
 document.addEventListener('mouseup',()=>{
  if(!drag)return;const d=drag;drag=null;
  if(!d.moved||d.hi===d.lo){clear();return}
  suppressClick=true;setTimeout(()=>{suppressClick=false},50);
  const start=d.slots[d.lo].dataset.slotTime,end=minToTime(timeToMin(d.slots[d.hi].dataset.slotTime)+AP_STEP);
  const canBlock=canManageAgendaBlocks(),block=state.apBlockMode&&canBlock;
  if(!canCreateAppointment()&&!canBlock){clear();return}
  agdNewModal({professionalId:d.pro,date:d.date,time:start},block||!canCreateAppointment()?'bloquear':'agendar');
  const t=$('#agdTime');if(t&&t.value!==start){t.value=start;t.dispatchEvent(new Event('change'))}
  const en=$('#agdEnd');if(en){if(![...en.options].some(o=>o.value===end))en.insertAdjacentHTML('beforeend',`<option>${end}</option>`);en.value=end}
  setTimeout(clear,0);
 });
 document.addEventListener('click',e=>{if(suppressClick&&e.target.closest&&e.target.closest('[data-slot-pro]')){e.preventDefault();e.stopImmediatePropagation()}},true);
})();

// ===== Profissional (barbeiro): agenda horário só na própria agenda; não fecha comanda nem vê caixa =====
if(!window._barberAg){window._barberAg=true;
 const ownPro=()=>actor().professionalId||actor().professional?.id||'';
 const baseCCA=canCreateAppointment;
 canCreateAppointment=function(){if(isBarber())return !billingLocked()&&!!ownPro();return baseCCA.apply(this,arguments)};
 const onlyOwn=sel=>{const s=$(sel);if(!s||!isBarber())return;[...s.options].filter(o=>o.value!==ownPro()).forEach(o=>s.removeChild(o));s.value=ownPro()};
 if(typeof agdNewModal==='function'){const baseNew=agdNewModal;
  agdNewModal=function(preset={},tab){
   if(isBarber()){
    if(preset?.professionalId&&preset.professionalId!==ownPro())return toast('Você só pode agendar na sua própria agenda.');
    preset={...(preset||{}),professionalId:ownPro()};if(tab!=='recorrente')tab='agendar';
   }
   const r=baseNew.call(this,preset,tab);onlyOwn('#agdPro');return r}}
 if(typeof appointmentModal==='function'){const baseAppt=appointmentModal;
  appointmentModal=function(id,preset={}){
   if(isBarber()){
    const a=id&&(tenant().appointments||[]).find(x=>x.id===id);
    if(a&&a.professionalId!==ownPro())return toast('Esse agendamento pertence a outro profissional.');
    if(!a&&preset?.professionalId&&preset.professionalId!==ownPro())return toast('Você só pode agendar na sua própria agenda.');
   }
   const r=baseAppt.apply(this,arguments);onlyOwn('#aPro');return r}}
}

/* Agenda web: janela "Selecione o que deseja fazer" ao clicar no agendamento (padrão AppBarber) */
(function(){
 if(window._apAct)return;window._apAct=true;
 async function apSave(undo,msg){try{if(typeof CLOUD_MODE!=='undefined'&&CLOUD_MODE)await syncAccountNow();else saveAccount();if(msg)toast(msg);return true}catch(err){undo();console.error('BarbeOne agenda ação:',err);toast(err?.message||'Não foi possível salvar. Verifique a internet.');return false}finally{if(state.route==='agenda')renderAgenda()}}
 async function apEnsureOrder(a){let o=appointmentOrderFor(a.id);if(o)return o;if(!canOpenOrder()){toast('Seu perfil não tem permissão para lançar comandas.');return null}o=createQuickOrderFromAppointment(a.id);if(!o){toast('Não foi possível criar a comanda. Confira o serviço do agendamento.');return null}const t=tenant(),id=o.id;const ok=await apSave(()=>{t.orders=t.orders.filter(x=>x.id!==id)});return ok?o:null}
 function fmtWhen(iso){const d=new Date(iso);if(isNaN(d))return '';return d.toLocaleDateString('pt-BR')+' '+d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}
 window.apActionModal=function(id){
  const t=tenant(),a=(t.appointments||[]).find(x=>x.id===id);if(!a)return toast('Agendamento não encontrado.');
  const c=(t.clients||[]).find(x=>x.id===a.clientId),s=(t.services||[]).find(x=>x.id===a.serviceId),p=(t.professionals||[]).find(x=>x.id===a.professionalId);
  const o=appointmentOrderFor(a.id),os=o?orderState(o):'',st=apStatus(a);
  const name=a.clientName||c?.name||'Cliente',phone=a.clientPhone||c?.phone||'',email=c?.email||'',wa=apWhatsLink(phone);
  const end=minToTime(timeToMin(a.time)+serviceDuration(a.serviceId));
  const origin=a.source==='online'?'Agendamento online':a.type==='walkin'?'Encaixe':'Agenda';
  const created=a.createdAt?`${fmtWhen(a.createdAt)}${a.createdBy?' - '+esc(a.createdBy):''}`:'';
  const locked=['cancelled','noshow'].includes(a.status)||os==='closed';
  const canEdit=canCreateAppointment();
  const row=(k,v)=>`<div class="apx-row"><span>${k}</span><div>${v}</div></div>`;
  openModal(`<div class="apx">
   <h2 class="apx-title">${apIcon('info')} Selecione o que deseja fazer</h2>
   ${row('Cliente',`<b>${esc(name)}</b>${canEdit?' <button class="apx-mini blue" id="apxClient" type="button">Alterar cliente</button>':''}${c?' <button class="apx-mini green" id="apxInfo" type="button">Info</button>':''}`)}
   ${row('Serviço',`<b>${esc(String(s?.name||'Serviço').toUpperCase())}</b> <small>- ${esc(a.time)} até ${end}</small>`)}
   ${row('Profissional',`<b>${esc(p?.name||'-')}</b>`)}
   ${row('Situação',`<span class="apx-st s-${st.key}">${esc(st.label)}</span>`)}
   ${row('Origem',esc(origin))}
   ${created?row('Data/Usuário cadastro',`<b>${created}</b>`):''}
   ${row('Valor',`<b>${fmtBRL(Number(s?.price||0))}</b>`)}
   ${o?row('Comanda',`<b>${fmtBRL(orderTotal(o))} | nº ${esc(o.number||'')}</b> <span class="apx-st ${os==='closed'?'s-done':'s-open'}">${os==='closed'?'Paga':os==='open'?'No caixa':esc(os)}</span> <button class="apx-mini blue" id="apxSeeOrder" type="button">Ver</button>`):''}
   ${canEdit?row('Editar','<button class="apx-btn blue" id="apxEdit" type="button">✎ Editar agendamento</button>'):''}
   ${row('Celular',`<b>${esc(phone||'-')}</b>${wa?` <a class="apx-wa" href="${wa}" target="_blank" rel="noopener" title="WhatsApp">${apIcon('whatsapp')}</a>`:''}`)}
   ${email?row('E-mail',`<b>${esc(email)}</b>`):''}
   ${row('Observações',`<div class="apx-obs"><input id="apxNotes" value="${esc(a.notes||'')}" maxlength="300" ${canEdit?'':'disabled'}>${canEdit?'<button class="apx-btn blue" id="apxNotesSave" type="button">Alterar</button>':''}</div>`)}
   ${phone?row('Enviar lembrete','<button class="apx-btn wa" id="apxRemind" type="button">WhatsApp Web</button>'):''}
   <div class="apx-actions">
    ${locked?'':`<button class="apx-btn green" id="apxDone" type="button">Realizado/Comanda</button>`}
    ${locked||!canEdit?'':'<button class="apx-btn red" id="apxNoShow" type="button">Ausência</button><button class="apx-btn gray" id="apxCancel" type="button">Cancelar</button>'}
    ${os==='closed'||locked?'':'<button class="apx-btn purple" id="apxAddSvc" type="button">+ Serviço</button><button class="apx-btn brown" id="apxAddPrd" type="button">+ Produto</button>'}
    <button class="apx-btn blue apx-close" id="apxClose" type="button">Fechar</button>
   </div></div>`);
  const reopen=()=>apActionModal(a.id);
  $('#apxClose').onclick=()=>closeModal();
  $('#apxClient')?.addEventListener('click',()=>{closeModal();appointmentModal(a.id)});
  $('#apxEdit')?.addEventListener('click',()=>{closeModal();appointmentModal(a.id)});
  $('#apxInfo')?.addEventListener('click',()=>{closeModal();clientDetailModal(c.id)});
  $('#apxSeeOrder')?.addEventListener('click',()=>{closeModal();viewOrderModal(o.id)});
  $('#apxRemind')?.addEventListener('click',()=>sendAppointmentReminder(a.id,reopen));
  $('#apxNotesSave')?.addEventListener('click',async()=>{const old=a.notes||'';a.notes=$('#apxNotes').value.trim();if(a.notes===old)return toast('Nada para alterar.');if(await apSave(()=>{a.notes=old},'Observação salva.'))reopen()});
  $('#apxDone')?.addEventListener('click',async()=>{if(os==='closed')return viewOrderModal(o.id);if(canCloseOrder())return receiveAppointmentAtCash(a.id);const ord=await apEnsureOrder(a);if(ord){closeModal();toast('Comanda enviada ao caixa.')}});
  $('#apxNoShow')?.addEventListener('click',async()=>{if(!confirm('Marcar ausência deste cliente?'))return;const old=a.status;a.status='noshow';if(await apSave(()=>{a.status=old},'Ausência registrada.'))closeModal()});
  $('#apxCancel')?.addEventListener('click',async()=>{if(!confirm('Cancelar este agendamento?'))return;const old=a.status;a.status='cancelled';if(await apSave(()=>{a.status=old},'Agendamento cancelado.'))closeModal()});
  const add=async()=>{const ord=await apEnsureOrder(a);if(!ord)return;closeModal();orderModal(ord.id)};
  $('#apxAddSvc')?.addEventListener('click',add);$('#apxAddPrd')?.addEventListener('click',add);
 };
 const baseBind=bindAgendaInteractions;
 bindAgendaInteractions=function(){const r=baseBind.apply(this,arguments);if(!isBarber())$$('[data-appt]').forEach(x=>{const n=x.cloneNode(true);x.replaceWith(n);n.addEventListener('click',e=>{if(e.target.closest('[data-ap-wa]'))return;const cs=e.target.closest('[data-club-summary]');if(cs){e.preventDefault();e.stopPropagation();return openClubSummary(cs.dataset.clubSummary)}e.stopPropagation();apActionModal(n.dataset.appt)})});return r};
})();

/* Agenda web: comanda sem agendamento abre a mesma janela de ações */
(function(){
 if(window._apOrdAct)return;window._apOrdAct=true;
 function fmtWhen(iso){const d=new Date(iso);if(isNaN(d))return '';return d.toLocaleDateString('pt-BR')+' '+d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}
 window.apOrderActionModal=function(id){
  const t=tenant(),o=(t.orders||[]).find(x=>x.id===id);if(!o)return toast('Comanda não encontrada.');
  const c=(t.clients||[]).find(x=>x.id===o.clientId),p=(t.professionals||[]).find(x=>x.id===o.professionalId),os=orderState(o),open=os==='open';
  const name=o.clientName||c?.name||'Cliente avulso',phone=o.clientPhone||c?.phone||'',email=c?.email||'',wa=phone?apWhatsLink(phone):'';
  const items=o.items||[],svcItems=items.filter(i=>!(i.type==='product'||i.productId)),b=orderBreakdown(o);
  const d=new Date(o.createdAt||''),m0=isNaN(d)?null:d.getHours()*60+d.getMinutes(),dur=svcItems.reduce((n,i)=>n+(i.serviceId?serviceDuration(i.serviceId):0)*Number(i.qty||1),0);
  const svcName=svcItems.length?svcItems.map(i=>esc(String(i.name||'Serviço').toUpperCase())).join(' + '):'<span class="muted">Nenhum serviço</span>';
  const when=m0!=null?` <small>- ${minToTime(m0)}${dur?' até '+minToTime(m0+dur):''}</small>`:'';
  const stLabel=os==='closed'?'Paga':open?'No caixa':os==='noshow'?'Ausência':os==='cancelled'?'Cancelada':esc(os);
  const editable=open&&typeof canEditOrder==='function'&&canEditOrder(o),resolver=open&&canCloseOrder();
  const row=(k,v)=>`<div class="apx-row"><span>${k}</span><div>${v}</div></div>`;
  openModal(`<div class="apx">
   <h2 class="apx-title">${apIcon('info')} Selecione o que deseja fazer</h2>
   ${row('Cliente',`<b>${esc(name)}</b>${editable?' <button class="apx-mini blue" id="apxClient" type="button">Alterar cliente</button>':''}${c?' <button class="apx-mini green" id="apxInfo" type="button">Info</button>':''}`)}
   ${row('Serviço',`<b>${svcName}</b>${when}`)}
   ${row('Origem',`Web · comanda sem agendamento`)}
   ${o.createdAt?row('Data/Usuário cadastro',`<b>${fmtWhen(o.createdAt)}${o.createdBy?' - '+esc(o.createdBy):''}</b>`):''}
   ${row('Valor',`<b>${fmtBRL(b.service)}</b>${b.product?` <small>+ ${fmtBRL(b.product)} em produtos</small>`:''}`)}
   ${row('Comanda',`<b>${fmtBRL(b.total)} | nº ${esc(o.number||'')}</b> <span class="apx-st ${os==='closed'?'s-done':open?'s-open':'s-cancelled'}">${stLabel}</span> <button class="apx-mini blue" id="apxSeeOrder" type="button">Ver</button>`)}
   ${editable?row('Editar','<button class="apx-btn blue" id="apxEdit" type="button">✎ Editar comanda</button>'):''}
   ${row('Profissional',`<b>${esc(p?.name||'-')}</b>`)}
   ${row('Celular',`<b>${esc(phone||'-')}</b>${wa?` <a class="apx-wa" href="${wa}" target="_blank" rel="noopener" title="WhatsApp">${apIcon('whatsapp')}</a>`:''}`)}
   ${email?row('E-mail',`<b>${esc(email)}</b>`):''}
   ${row('Observações',`<div class="apx-obs"><input id="apxNotes" value="${esc(o.notes||'')}" maxlength="300" ${editable?'':'disabled'}>${editable?'<button class="apx-btn blue" id="apxNotesSave" type="button">Alterar</button>':''}</div>`)}
   <div class="apx-actions">
    ${open?'<button class="apx-btn green" id="apxDone" type="button">Realizado/Comanda</button>':''}
    ${resolver?'<button class="apx-btn red" id="apxNoShow" type="button">Ausência</button><button class="apx-btn gray" id="apxCancel" type="button">Cancelar</button>':''}
    ${editable?'<button class="apx-btn purple" id="apxAddSvc" type="button">+ Serviço</button><button class="apx-btn brown" id="apxAddPrd" type="button">+ Produto</button>':''}
    <button class="apx-btn blue apx-close" id="apxClose" type="button">Fechar</button>
   </div></div>`);
  const edit=()=>{closeModal();orderModal(o.id)};
  $('#apxClose').onclick=()=>closeModal();
  $('#apxClient')?.addEventListener('click',edit);$('#apxEdit')?.addEventListener('click',edit);
  $('#apxAddSvc')?.addEventListener('click',edit);$('#apxAddPrd')?.addEventListener('click',edit);
  $('#apxInfo')?.addEventListener('click',()=>{closeModal();clientDetailModal(c.id)});
  $('#apxSeeOrder')?.addEventListener('click',()=>{closeModal();viewOrderModal(o.id)});
  $('#apxNotesSave')?.addEventListener('click',async()=>{const old=o.notes||'';o.notes=$('#apxNotes').value.trim();if(o.notes===old)return toast('Nada para alterar.');try{if(typeof CLOUD_MODE!=='undefined'&&CLOUD_MODE)await syncAccountNow();else saveAccount();toast('Observação salva.');apOrderActionModal(o.id)}catch(err){o.notes=old;console.error('BarbeOne obs comanda:',err);toast(err?.message||'Não foi possível salvar. Verifique a internet.')}});
  $('#apxDone')?.addEventListener('click',()=>{
   if(!canCloseOrder()){closeModal();return toast('Comanda já está no caixa. O caixa faz o recebimento.')}
   closeModal();
   if(!activeCashSession()){state.cashDate=todayISO();toast('Abra o caixa para receber o pagamento desta comanda.');return routeTo('caixa')}
   closeOrderModal(o.id);
  });
  const resolve=async st=>{const back=state.route;await resolveOrderWithoutPayment(o,st);if(back==='agenda'&&!isOrderOpen(o))routeTo('agenda')};
  $('#apxNoShow')?.addEventListener('click',()=>resolve('noshow'));$('#apxCancel')?.addEventListener('click',()=>resolve('cancelled'));
 };
 const baseBind=bindAgendaInteractions;
 bindAgendaInteractions=function(){const r=baseBind.apply(this,arguments);if(!isBarber())$$('[data-ap-order]').forEach(x=>{const n=x.cloneNode(true);x.replaceWith(n);n.addEventListener('click',e=>{e.stopPropagation();apOrderActionModal(n.dataset.apOrder)})});return r};
})();
