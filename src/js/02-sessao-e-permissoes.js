/**
 * BarbeOne — Sessão, Conta & Permissões
 * Login/sessão do usuário, dados da conta (tenant), sincronização em tempo real e as regras de quem pode ver/fazer o quê (dono, gerente, caixa, barbeiro).
 * Parte do app.js original (V4.8.10), dividido por assunto para facilitar manutenção.
 */
function session(){return volatileSession}
function setSession(v){volatileSession=v||null}
function saveAccount(){
 if(CLOUD_MODE&&state.account?.tenant?.id&&!billingLocked()){
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer=setTimeout(()=>{
   const snapshot=window.BarbeSync.capture(state.account);
   const role=actorRole(),professionalId=actor().professionalId||null;
   cloudSyncChain=cloudSyncChain.then(()=>window.BarbeCloud.syncAccount(snapshot,role,professionalId)).catch(err=>{console.error('BarbeOne cloud sync:',err);const m=String(err?.message||'');if(m.includes('ASSINATURA_INATIVA')){toast('Acesso suspenso por pendência na assinatura.');routeTo(isOwner()?'planos':'dashboard');}else if(m.includes('SYNC_CONFLICT'))toast('Dados alterados em outra sessão. Recarregue antes de repetir a alteração.');else toast('Falha ao sincronizar com a nuvem. Verifique a internet.')});
  },180);
 }
}
async function syncAccountNow(){
 if(!CLOUD_MODE||!state.account?.tenant?.id||billingLocked())return;
 clearTimeout(cloudSyncTimer);
 const snapshot=window.BarbeSync.capture(state.account);
 const role=actorRole(),professionalId=actor().professionalId||null;
 const task=()=>window.BarbeCloud.syncAccount(snapshot,role,professionalId);
 cloudSyncChain=cloudSyncChain.then(task);
 try{await cloudSyncChain}catch(err){console.error('BarbeOne cloud sync:',err);cloudSyncChain=Promise.resolve();throw err}
}
function stopTenantRealtime(){
 if(tenantRealtimeStop){try{tenantRealtimeStop()}catch(_){}tenantRealtimeStop=null}
 clearTimeout(realtimeOrdersRefreshTimer);realtimeOrdersRefreshTimer=null;
}
async function refreshOrdersFromCloud(){
 if(!CLOUD_MODE||!state.account?.tenant?.id||!window.BarbeCloud?.loadOrders)return;
 try{
  const orders=await window.BarbeCloud.loadOrders(state.account.tenant.id);
  if(!state.account?.tenant)return;
  state.account.tenant.orders=orders;state.tenant=state.account.tenant;
  if(['dashboard','comandas','caixa','analitico','crescimento','folha'].includes(state.route)&&!$('#appView')?.classList.contains('hidden'))routeTo(state.route);
 }catch(err){console.error('BarbeOne realtime refresh:',err)}
}
async function refreshAppointmentsFromCloud(renderAfter=true){
 if(!CLOUD_MODE||!state.account?.tenant?.id||!window.BarbeCloud?.loadAppointments)throw new Error('Agenda em nuvem indisponível nesta sessão.');
 const appointments=await window.BarbeCloud.loadAppointments(state.account.tenant.id);
 if(!state.account?.tenant)throw new Error('Sessão da barbearia não encontrada.');
 state.account.tenant.appointments=Array.isArray(appointments)?appointments:[];state.tenant=state.account.tenant;
 if(renderAfter&&state.route==='agenda'&&!$('#appView')?.classList.contains('hidden'))renderAgenda();
 return state.account.tenant.appointments.length;
}
function startTenantRealtime(){
 stopTenantRealtime();
 if(!CLOUD_MODE||!state.account?.tenant?.id||!window.BarbeCloud?.subscribeTenantChanges)return;
 tenantRealtimeStop=window.BarbeCloud.subscribeTenantChanges(state.account.tenant.id,payload=>{
  const row=payload?.new&&Object.keys(payload.new).length?payload.new:payload?.old||{},type=String(row.entity_type||''),id=String(row.entity_id||row.data?.id||'');
  if(!id)return;
  if(['orders','appointments','subscriptionPlans','clientSubscriptions','expenses','clients'].includes(type))window.BarbeSync.received(tenant().id,type,id,payload.eventType==='DELETE'?null:row.data);

  if(type==='orders'){
   if(payload.eventType==='DELETE'){
    clearTimeout(realtimeOrdersRefreshTimer);
    realtimeOrdersRefreshTimer=setTimeout(refreshOrdersFromCloud,450);
    return;
   }
   const incoming={...(row.data||{})};if(!incoming.id)incoming.id=id;
   const orders=tenant().orders||[],idx=orders.findIndex(o=>String(o.id)===String(incoming.id)),wasKnown=idx>=0;
   if(idx>=0)orders[idx]=incoming;else orders.push(incoming);tenant().orders=orders;
   if(!wasKnown&&isOrderOpen(incoming)&&incoming.createdByRole==='barber'&&['owner','manager','cashier'].includes(actorRole())){
    toast(`Nova comanda #${String(incoming.number||'').padStart(4,'0')} chegou ao caixa.`);
   }
   if(['dashboard','comandas','caixa','analitico','crescimento','folha'].includes(state.route)&&!$('#appView')?.classList.contains('hidden'))routeTo(state.route);
   return;
  }

  if(type==='appointments'){
   const list=tenant().appointments||[];
   if(payload.eventType==='DELETE'){
    tenant().appointments=list.filter(a=>String(a.id)!==id);
   }else{
    const incoming={...(row.data||{})};if(!incoming.id)incoming.id=id;
    const idx=list.findIndex(a=>String(a.id)===id),wasKnown=idx>=0;
    if(idx>=0)list[idx]=incoming;else list.push(incoming);
    tenant().appointments=list;
    if(!wasKnown&&incoming.source==='online'){
     const p=tenant().professionals.find(x=>String(x.id)===String(incoming.professionalId));
     if(actorRole()!=='barber'||String(actor().professionalId)===String(incoming.professionalId)){
      toast(`Novo agendamento online: ${incoming.time||''}${p?.name?` · ${p.name}`:''}.`);
     }
    }
   }
   if(['dashboard','agenda','lembretes','crescimento'].includes(state.route)&&!$('#appView')?.classList.contains('hidden'))routeTo(state.route);
   return;
  }

  if(type==='subscriptionPlans' || type==='clientSubscriptions'){
   const key=type,list=tenant()[key]||[];
   if(payload.eventType==='DELETE')tenant()[key]=list.filter(x=>String(x.id)!==id);
   else{
    const incoming={...(row.data||{})};if(!incoming.id)incoming.id=id;
    const idx=list.findIndex(x=>String(x.id)===id);
    if(idx>=0)list[idx]=incoming;else list.push(incoming);tenant()[key]=list;
   }
   try{normalizeClubData()}catch(_){}
   if(['assinaturas','clientes','agenda','comandas','caixa','dashboard'].includes(state.route)&&!$('#appView')?.classList.contains('hidden'))routeTo(state.route);
   return;
  }

  if(type==='expenses'){
   const list=tenant().expenses||[];
   if(payload.eventType==='DELETE')tenant().expenses=list.filter(x=>String(x.id)!==id);
   else{
    const incoming={...(row.data||{})};if(!incoming.id)incoming.id=id;
    const idx=list.findIndex(x=>String(x.id)===id);
    if(idx>=0)list[idx]=incoming;else list.push(incoming);tenant().expenses=list;
   }
   if(state.route==='despesas'&&!$('#appView')?.classList.contains('hidden'))routeTo('despesas');
   return;
  }

  if(type==='clients'){
   const list=tenant().clients||[];
   if(payload.eventType==='DELETE')tenant().clients=list.filter(c=>String(c.id)!==id);
   else{
    const incoming={...(row.data||{})};if(!incoming.id)incoming.id=id;
    const idx=list.findIndex(c=>String(c.id)===id);
    if(idx>=0)list[idx]=incoming;else list.push(incoming);
    tenant().clients=list;
   }
   if(['clientes','crescimento'].includes(state.route)&&!$('#appView')?.classList.contains('hidden'))routeTo(state.route);
  }
 });
}
function tenant(){return state.account.tenant}
function onlineBookingLink(){const id=state.account?.tenant?.id||'';return id?`https://barbeone.com.br/agendar?barbearia=${encodeURIComponent(id)}`:''}
function ensureTenantData(){const t=tenant();['orders','cash','cashClosings','appointments','clients','professionals','services','goals','blockedSlots','waitingList','packages','serviceCategories','products','messageTemplates','promotions','satisfaction','reminders','loyaltyTransactions','coupons','subscriptionPlans','clientSubscriptions','expenses','inventoryMovements','payrollPeriods','payrollAdjustments','supportTickets','packageSales','productCategories','suppliers','professionalCategories','paymentTypes','cardBrands','expenseTypes','expenseCategories','incomeTypes','incomeCategories','finAccounts','equipments','anamnesisTypes','remunerationTypes','deductionTypes','finMoves','clientAccount','proAccount','tipsBox','commissionPayments'].forEach(k=>{if(!Array.isArray(t[k]))t[k]=[]});if(!('cashSession' in t))t.cashSession=null;const currentSettings=t.settings&&typeof t.settings==='object'?t.settings:{};const currentBranding=currentSettings.branding&&typeof currentSettings.branding==='object'?currentSettings.branding:{};t.settings={commissionDefault:40,allowOnlineBooking:false,bookingSlug:'',crmAutoRegister:true,loyaltyEnabled:true,appointmentToleranceMinutes:10,...currentSettings,branding:{...DEFAULT_BRANDING,...currentBranding}};normalizeBranding();t.clients.forEach(c=>{if(!c.phoneNormalized)c.phoneNormalized=normalizePhone(c.phone||'')});normalizeClubData();saveAccount();}

const ROLE_ROUTES={
 owner:['dashboard','agenda','clientes','profissionais','servicos','pacotes','categorias','produtos','clube','cupons','assinaturas','mensagens','ia-recepcionista','promocoes','satisfacao','lembretes','comandas','caixa','despesas','estoque','folha','comissoes','metas','relatorios','planos','suporte','configuracoes'],
 manager:['dashboard','agenda','clientes','profissionais','servicos','pacotes','categorias','produtos','clube','cupons','assinaturas','mensagens','ia-recepcionista','promocoes','satisfacao','lembretes','comandas','caixa','despesas','estoque','comissoes','metas','relatorios','suporte'],
 cashier:['dashboard','agenda','clientes','produtos','lembretes','comandas','caixa','suporte'],
 barber:['dashboard','agenda','comandas','analitico','crescimento','folha','suporte']
};
function inferAccessRole(p){if(p?.accessRole)return p.accessRole;const r=(p?.role||'').toLowerCase();if(r.includes('gerente'))return 'manager';if(r.includes('recep')||r.includes('caixa'))return 'cashier';return 'barber'}
function currentActor(){
 if(!state.account)return null;
 if(CLOUD_MODE&&state.account.cloudMember){
  const m=state.account.cloudMember,role=m.role||'barber';
  if(role==='owner')return {type:'owner',role:'owner',name:state.account.name,email:state.account.email,professionalId:null};
  const p=tenant().professionals.find(x=>String(x.id)===String(m.professionalId));
  if(!p||p.active===false)return null;
  return {type:'staff',role,name:p.name,email:state.account.email||p.accessEmail||'',professionalId:p.id,professional:p};
 }
 const ss=session();if(!ss)return null;if(ss.userType==='staff'){const p=tenant().professionals.find(x=>x.id===ss.professionalId);if(!p||p.active===false||p.accessEnabled===false)return null;return {type:'staff',role:inferAccessRole(p),name:p.name,email:p.accessEmail||'',professionalId:p.id,professional:p}}return {type:'owner',role:'owner',name:state.account.name,email:state.account.email,professionalId:null}
}
function actor(){return state.actor||currentActor()||{type:'owner',role:'owner',name:'Administrador'}}
function actorRole(){return actor().role||'owner'}
function isOwner(){return actorRole()==='owner'}
function isBarber(){return actorRole()==='barber'}
function billingAccessAllowed(){
 if(!CLOUD_MODE)return true;
 const t=state.account?.tenant;
 if(!t)return true;
 const status=String(t.subscriptionStatus||'trial').toLowerCase();
 if(status==='active')return true;
 // Regra comercial fixa: toda conta tem somente 7 dias grátis, definidos em
 // trial_ends_at no momento do cadastro. Checkout pendente, pagamento recusado,
 // cancelamento ou nova tentativa de contratação nunca renovam esse prazo.
 const trialEndRaw=state.account?.trialEnd||t.trialEnd||null;
 if(!trialEndRaw)return false;
 const end=new Date(trialEndRaw);
 return !Number.isNaN(end.getTime())&&end.getTime()>Date.now();
}
function billingLocked(){return CLOUD_MODE&&!billingAccessAllowed()}
function canRoute(r){
 if(billingLocked()){
  if(actorRole()==='owner')return ['planos','suporte'].includes(r);
  return r==='suporte';
 }
 return (ROLE_ROUTES[actorRole()]||[]).includes(r)
}
function canOpenOrder(){return !billingLocked()&&['owner','manager','barber'].includes(actorRole())}
function canCloseOrder(){return !billingLocked()&&['owner','manager','cashier'].includes(actorRole())}
function canCreateOrder(){return canOpenOrder()}
function canEditOrder(o){return !billingLocked()&&isOrderOpen(o)&&(['owner','manager'].includes(actorRole())||(actorRole()==='barber'&&o?.professionalId===actor().professionalId))}
function canCreateAppointment(){return !billingLocked()&&['owner','manager','cashier'].includes(actorRole())}
function canManageCash(){return !billingLocked()&&['owner','manager','cashier'].includes(actorRole())}
function canIssueVale(){return !billingLocked()&&actorRole()==='owner'}
function canDeleteCash(){return !billingLocked()&&['owner','manager'].includes(actorRole())}
function accessRoleLabel(r){return ({owner:'Proprietário',manager:'Gerente',cashier:'Caixa / Recepção',barber:'Profissional'})[r]||r}

