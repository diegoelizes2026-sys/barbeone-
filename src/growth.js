/* BarbeOne V4.8.7 — Guia de Crescimento do Barbeiro
   Área pessoal do barbeiro. A meta privada não é gravada em tenant_entities. */

function growthClamp(v,min,max){return Math.max(min,Math.min(max,Number(v||0)))}
function growthDateAdd(iso,days){const d=new Date(`${iso}T12:00:00`);d.setDate(d.getDate()+days);return dateISO(d)}
function growthMonthStart(offset=0){const n=new Date();return dateISO(new Date(n.getFullYear(),n.getMonth()+offset,1))}
function growthMonthEnd(offset=0){const n=new Date();return dateISO(new Date(n.getFullYear(),n.getMonth()+offset+1,0))}
function growthMonthLabel(iso){return new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR',{month:'long',year:'numeric'}).replace(/^./,m=>m.toUpperCase())}
function growthDaysInMonth(iso=todayISO()){const d=new Date(`${iso}T12:00:00`);return new Date(d.getFullYear(),d.getMonth()+1,0).getDate()}
function growthDayOfMonth(iso=todayISO()){return Number(String(iso).slice(8,10))||1}
function growthPct(value,total){return total>0?growthClamp(value/total*100,0,100):0}
function growthNum(v,digits=1){return Number(v||0).toLocaleString('pt-BR',{minimumFractionDigits:digits,maximumFractionDigits:digits})}
function growthBar(pct){const p=growthClamp(pct,0,100);return `<div class="growth-progress"><span style="width:${p}%"></span></div>`}
function growthProductUnits(data){
 let units=0;
 (data?.orders||[]).forEach(o=>(o.items||[]).forEach(i=>{if(i.type==='product'||i.productId)units+=Math.max(1,Number(i.qty||1))}));
 units+=(data?.directProductSales||[]).length;
 return units;
}
function growthClientVisitHistory(pid,start,end){
 const t=tenant(),linked=new Set((t.orders||[]).map(o=>o.appointmentId).filter(Boolean)),rows=[];
 (t.orders||[]).filter(o=>o.status==='closed'&&String(o.professionalId)===String(pid)&&dateInRange(o.closedDate||o.date,start,end)).forEach(o=>{
  rows.push({date:o.closedDate||o.date,clientId:o.clientId||'',name:clientNameFor(o),order:o});
 });
 (t.appointments||[]).filter(a=>a.status==='done'&&String(a.professionalId)===String(pid)&&!linked.has(a.id)&&dateInRange(a.date,start,end)).forEach(a=>{
  const c=t.clients.find(x=>String(x.id)===String(a.clientId));rows.push({date:a.date,clientId:a.clientId||'',name:c?.name||a.clientName||'Cliente',appointment:a});
 });
 return rows.sort((a,b)=>a.date.localeCompare(b.date));
}
function growthReturnStats(pid){
 const start=growthDateAdd(todayISO(),-180),visits=growthClientVisitHistory(pid,start,todayISO()),byClient={};
 visits.forEach(v=>{const k=String(v.clientId||v.name||'').trim();if(!k)return;(byClient[k]||(byClient[k]=[])).push(v)});
 const intervals=[],repeat=[];
 Object.values(byClient).forEach(list=>{if(list.length<2)return;repeat.push(list);for(let i=1;i<list.length;i++){const a=new Date(`${list[i-1].date}T12:00:00`),b=new Date(`${list[i].date}T12:00:00`);const days=Math.round((b-a)/86400000);if(days>0&&days<=120)intervals.push(days)}});
 intervals.sort((a,b)=>a-b);
 const avg=intervals.length?intervals.reduce((n,x)=>n+x,0)/intervals.length:0;
 const median=intervals.length?(intervals.length%2?intervals[(intervals.length-1)/2]:(intervals[intervals.length/2-1]+intervals[intervals.length/2])/2):0;
 return {visits,byClient,intervals,repeatClients:repeat.length,averageDays:avg,medianDays:median||avg};
}
function growthWorkPattern(pid){
 const end=todayISO(),start=growthDateAdd(end,-89),data=professionalPeriodData(pid,start,end),active=[...new Set((data.transactions||[]).filter(x=>Number(x.serviceGross||0)>0).map(x=>x.date))];
 const workdaysPerMonth=active.length?growthClamp(active.length/90*30.44,4,27):0;
 const clientsPerWorkday=active.length?data.count/active.length:0;
 const avgCommissionPerClient=data.count?data.serviceCommission/data.count:0;
 const products=growthProductUnits(data),productsPerWorkday=active.length?products/active.length:0;
 const avgProductCommission=products?data.productCommission/products:0;
 return {data,activeDays:active.length,workdaysPerMonth,clientsPerWorkday,avgCommissionPerClient,products,productsPerWorkday,avgProductCommission};
}
function growthPotential(pid){
 const now=todayISO(),start=now.slice(0,8)+'01',data=professionalPeriodData(pid,start,now),elapsed=Math.max(1,growthDayOfMonth(now)),days=growthDaysInMonth(now),pattern=growthWorkPattern(pid),returns=growthReturnStats(pid);
 const currentMonthlyProjection=data.commissionGross/elapsed*days;
 const currentFortnight=currentMonthlyProjection/2;
 const workdays=pattern.workdaysPerMonth||growthClamp((new Set((data.transactions||[]).filter(x=>x.serviceGross>0).map(x=>x.date))).size/elapsed*days,1,27);
 const avgCommission=pattern.avgCommissionPerClient||(data.count?data.serviceCommission/data.count:0);
 const clientsPerDay=pattern.clientsPerWorkday||(data.count/Math.max(1,workdays));
 const clientTarget=clientsPerDay?clientsPerDay+2:0;
 const gainClients=avgCommission>0&&workdays>0?avgCommission*2*workdays:0;

 const returnDays=returns.medianDays||0,targetReturnDays=returnDays?Math.min(returnDays,Math.max(14,Math.round(returnDays*.9))):0;
 const addedReturnVisits=returnDays&&targetReturnDays<returnDays?returns.repeatClients*Math.max(0,(30/targetReturnDays)-(30/returnDays)):0;
 const gainReturn=addedReturnVisits*avgCommission;

 const currentProdPerDay=pattern.productsPerWorkday||0;
 const targetProdPerDay=currentProdPerDay>0?(currentProdPerDay<1?Math.min(1,currentProdPerDay+.5):currentProdPerDay*1.1):((tenant().products||[]).some(p=>p.active!==false)?0.5:0);
 let avgProdCommission=pattern.avgProductCommission||0;
 if(!avgProdCommission&&targetProdPerDay>0){
  const activeProducts=(tenant().products||[]).filter(p=>p.active!==false&&Number(p.price||0)>0);
  const avgPrice=activeProducts.length?activeProducts.reduce((n,p)=>n+Number(p.price||0),0)/activeProducts.length:0;
  avgProdCommission=avgPrice*(Number(data.productRate||0)/100);
 }
 const gainProducts=Math.max(0,targetProdPerDay-currentProdPerDay)*workdays*avgProdCommission;

 const currentTicket=data.ticket||pattern.data.ticket||0,targetTicket=currentTicket?currentTicket*1.1:0;
 const projectedClients=Math.max(data.count/elapsed*days,clientsPerDay*workdays);
 const gainTicket=currentTicket&&projectedClients?((targetTicket-currentTicket)*projectedClients)*(Number(data.serviceRate||0)/100):0;

 const opportunity=gainClients+gainReturn+gainProducts+gainTicket;
 const potentialMonthly=currentMonthlyProjection+opportunity,potentialFortnight=potentialMonthly/2;
 const gapFortnight=Math.max(0,potentialFortnight-currentFortnight),potentialPct=potentialMonthly?growthClamp(currentMonthlyProjection/potentialMonthly*100,0,100):0;

 const appts=(tenant().appointments||[]).filter(a=>String(a.professionalId)===String(pid)&&dateInRange(a.date,growthDateAdd(now,-60),now));
 const considered=appts.filter(a=>['done','cancelled'].includes(a.status)),done=considered.filter(a=>a.status==='done').length;
 const completionRate=considered.length?done/considered.length*100:0;
 return {now,start,data,elapsed,days,pattern,returns,currentMonthlyProjection,currentFortnight,workdays,avgCommission,clientsPerDay,clientTarget,gainClients,returnDays,targetReturnDays,addedReturnVisits,gainReturn,currentProdPerDay,targetProdPerDay,avgProdCommission,gainProducts,currentTicket,targetTicket,projectedClients,gainTicket,opportunity,potentialMonthly,potentialFortnight,gapFortnight,potentialPct,completionRate};
}
function growthEvolution(pid){
 const rows=[];
 for(let off=-3;off<=0;off++){
  const start=growthMonthStart(off),end=off===0?todayISO():growthMonthEnd(off),d=professionalPeriodData(pid,start,end),days=growthDaysInMonth(start),elapsed=off===0?growthDayOfMonth(todayISO()):days,actual=d.commissionGross,display=off===0&&elapsed<days?actual/Math.max(1,elapsed)*days:actual;
  rows.push({offset:off,start,label:new Date(`${start}T12:00:00`).toLocaleDateString('pt-BR',{month:'long'}).replace(/^./,m=>m.toUpperCase()),actual,display,projected:off===0&&elapsed<days});
 }
 rows.forEach((r,i)=>{r.change=i&&rows[i-1].display>0?(r.display-rows[i-1].display)/rows[i-1].display*100:null});
 const deltas=[];for(let i=1;i<rows.length;i++)if(rows[i-1].display>0&&rows[i].display>0)deltas.push(rows[i].display-rows[i-1].display);
 const avgDelta=deltas.length?deltas.reduce((n,x)=>n+x,0)/deltas.length:0;
 const sixMonth=Math.max(0,(rows.at(-1)?.display||0)+avgDelta*6);
 return {rows,avgDelta,sixMonth};
}
function growthDormantClients(pid){
 const visits=growthClientVisitHistory(pid,growthDateAdd(todayISO(),-180),todayISO()),last={};
 visits.forEach(v=>{const k=String(v.clientId||v.name||'').trim();if(!k)return;if(!last[k]||v.date>last[k].date)last[k]=v});
 const today=new Date(`${todayISO()}T12:00:00`);
 return Object.values(last).map(v=>({...v,days:Math.round((today-new Date(`${v.date}T12:00:00`))/86400000)})).filter(v=>v.days>=21).sort((a,b)=>b.days-a.days);
}
function growthLastProductBuyer(pid){
 const orders=(tenant().orders||[]).filter(o=>o.status==='closed'&&String(o.professionalId)===String(pid)).sort((a,b)=>String(b.closedDate||b.date).localeCompare(String(a.closedDate||a.date)));
 for(const o of orders){const item=(o.items||[]).find(i=>i.type==='product'||i.productId);if(item)return {client:clientNameFor(o),product:item.name||tenant().products.find(p=>String(p.id)===String(item.productId))?.name||'produto'};}
 return null;
}

function growthOwnerOverview(){
 if(typeof isOwner!=='function'||!isOwner())return '';
 const t=tenant(),pros=(t.professionals||[]).filter(p=>p.active!==false),now=todayISO(),curStart=now.slice(0,8)+'01',prevStart=growthMonthStart(-1),prevEnd=growthMonthEnd(-1),elapsed=Math.max(1,growthDayOfMonth(now)),days=growthDaysInMonth(now);
 const cur=pros.reduce((n,p)=>n+professionalPeriodData(p.id,curStart,now).gross,0),prev=pros.reduce((n,p)=>n+professionalPeriodData(p.id,prevStart,prevEnd).gross,0),projection=cur/elapsed*days,change=prev>0?(projection-prev)/prev*100:null;
 return `<div class="growth-owner-overview"><div><b>📈 Crescimento geral da equipe</b><span>Visão agregada. Metas pessoais dos barbeiros continuam privadas.</span></div><div><strong>${fmtBRL(projection)}</strong><small>ritmo projetado do mês${change==null?'':` · ${change>=0?'+':''}${growthNum(change,0)}% vs. mês anterior`}</small></div></div>`;
}

function growthMotivation(g,goal,evo){
 if(goal>0&&g.data.commissionGross>=goal)return '🏆 META ALCANÇADA! Você fez o que queria! Qual vai ser a próxima? 🚀';
 const prev=evo.rows[evo.rows.length-2],cur=evo.rows.at(-1),change=prev?.display>0?(cur.display-prev.display)/prev.display*100:0;
 if(change>=5)return `📈 Cresceu ${growthNum(change,0)}% em relação ao mês passado! O esforço está valendo! 💪`;
 if(goal>0&&g.currentMonthlyProjection<goal*.85)return `⚠️ Você está abaixo do ritmo da sua meta. Use as oportunidades abaixo para recuperar ainda neste mês. 💡`;
 if(goal>0&&g.currentMonthlyProjection>=goal)return '✅ Boa! No ritmo atual, você alcança sua meta antes do fim do mês! 🎉';
 return '🚀 Pequenas melhorias todos os dias podem virar um grande resultado no fim do mês.';
}
function growthGoalPath(g,goal){
 const opportunity=Math.max(0,g.opportunity),need=Math.max(0,goal-g.currentMonthlyProjection),fraction=opportunity?growthClamp(need/opportunity,0,1):0;
 let clientTarget=g.clientsPerDay+(g.clientTarget-g.clientsPerDay)*fraction,prodTarget=g.currentProdPerDay+(g.targetProdPerDay-g.currentProdPerDay)*fraction,ticketTarget=g.currentTicket+(g.targetTicket-g.currentTicket)*fraction;
 if(goal>g.potentialMonthly&&g.avgCommission>0&&g.workdays>0){const extra=(goal-g.potentialMonthly)/(g.avgCommission*g.workdays);clientTarget=g.clientTarget+extra;prodTarget=g.targetProdPerDay;ticketTarget=g.targetTicket;}
 return {clientTarget:Math.max(0,clientTarget),prodTarget:Math.max(0,prodTarget),ticketTarget:Math.max(0,ticketTarget)};
}
function growthPrivateLocalKey(){return `barbeone:growth:${tenant()?.id||'local'}:${actor()?.professionalId||'barber'}`}
async function growthLoadPrivateGoal(){
 const key=growthPrivateLocalKey();if(state.growthPrivateGoalKey===key&&state.growthPrivateGoalLoaded)return Number(state.growthPrivateGoal||0);
 let goal=0;
 if(CLOUD_MODE&&window.BarbeCloud?.loadBarberGrowthGoal){goal=await window.BarbeCloud.loadBarberGrowthGoal(tenant().id,actor().professionalId)}else{goal=Number(localStorage.getItem(key)||0)}
 state.growthPrivateGoal=goal;state.growthPrivateGoalLoaded=true;state.growthPrivateGoalKey=key;return goal;
}
async function growthSavePrivateGoal(goal){
 const value=Math.max(0,Number(goal||0));
 let valueSaved=value;if(CLOUD_MODE&&window.BarbeCloud?.saveBarberGrowthGoal)valueSaved=await window.BarbeCloud.saveBarberGrowthGoal(tenant().id,actor().professionalId,value);else localStorage.setItem(growthPrivateLocalKey(),String(value));
 state.growthPrivateGoal=Number(valueSaved||0);state.growthPrivateGoalLoaded=true;state.growthPrivateGoalKey=growthPrivateLocalKey();return state.growthPrivateGoal;
}
function growthOpenGoalModal(current){
 openModal(`<h2>🎯 Minha meta pessoal</h2><p class="muted small">Essa meta é privada. Somente você vê o valor definido aqui.</p><form id="growthGoalForm" class="modal-form"><label class="field full">Quanto quero ganhar por mês (R$)<input id="growthGoalValue" type="number" min="0" step="10" value="${Number(current||0)||''}" placeholder="Ex.: 3500" required></label><div class="access-box full"><b>Privacidade</b><span class="muted small">O proprietário pode acompanhar o desempenho geral da equipe, mas não acessa o valor desta meta pessoal.</span></div><div class="full actions" style="justify-content:flex-end"><button type="button" class="btn btn-ghost" data-close-modal>Cancelar</button><button class="btn btn-primary" type="submit">Salvar minha meta</button></div></form>`);
 $('#growthGoalForm').onsubmit=async e=>{e.preventDefault();const b=e.currentTarget.querySelector('button[type="submit"]'),v=Number($('#growthGoalValue').value||0);if(v<=0)return toast('Informe uma meta maior que zero.');b.disabled=true;b.textContent='Salvando...';try{await growthSavePrivateGoal(v);closeModal();toast('Meta pessoal salva com privacidade.');renderBarberGrowth()}catch(err){console.error(err);toast(err?.message||'Não foi possível salvar sua meta.');b.disabled=false;b.textContent='Salvar minha meta'}};
}
async function renderBarberGrowth(){
 if(!isBarber())return routeTo('dashboard');
 $('#content').innerHTML='<div class="panel"><div class="empty"><strong>📈 Calculando seu crescimento...</strong>Usando seus atendimentos, vendas e histórico real.</div></div>';
 let goal=0;try{goal=await growthLoadPrivateGoal()}catch(err){console.error('BarbeOne growth goal:',err);toast('A meta privada não pôde ser carregada agora.')}
 if(state.route!=='crescimento'||!isBarber())return;
 const pid=actor().professionalId,g=growthPotential(pid),evo=growthEvolution(pid),today=professionalPeriodData(pid,todayISO(),todayISO()),todayProducts=growthProductUnits(today),path=goal>0?growthGoalPath(g,goal):null,dormant=growthDormantClients(pid),buyer=growthLastProductBuyer(pid),monthLabel=growthMonthLabel(g.start),currentPct=g.potentialMonthly?growthPct(g.currentMonthlyProjection,g.potentialMonthly):0;
 const todayClientTarget=path?Math.max(1,Math.ceil(path.clientTarget)):Math.max(1,Math.ceil(g.clientsPerDay||0)),todayProdTarget=path?Math.max(0,Math.ceil(path.prodTarget)):Math.max(0,Math.ceil(g.targetProdPerDay||0)),todayTicket= today.ticket||0;
 const reminders=[];
 if(dormant[0])reminders.push(`📱 Faz ${dormant[0].days} dias que ${esc(dormant[0].name)} não aparece — que tal mandar uma mensagem lembrando de voltar?`);
 if(buyer)reminders.push(`💬 ${esc(buyer.client)} já comprou ${esc(buyer.product)} com você — no próximo atendimento, vale lembrar do produto se fizer sentido.`);
 const afternoon=(tenant().appointments||[]).filter(a=>String(a.professionalId)===String(pid)&&a.date===todayISO()&&String(a.time||'')>='12:00'&&String(a.time||'')<'18:00'&&a.status!=='cancelled').length;
 if(afternoon<=1&&dormant.length>1)reminders.push(`⏰ Sua tarde está com poucos horários. Você tem ${dormant.length} cliente(s) sem voltar há pelo menos 21 dias.`);
 if(goal>0){const weekTarget=goal/4.345,weekStart=new Date(`${todayISO()}T12:00:00`),dow=(weekStart.getDay()+6)%7;weekStart.setDate(weekStart.getDate()-dow);const week=professionalPeriodData(pid,dateISO(weekStart),todayISO());reminders.push(`💰 Meta semanal aproximada: ${fmtBRL(weekTarget)}. Você já gerou ${fmtBRL(week.commissionGross)} nesta semana.`)}
 if(!reminders.length)reminders.push('🔔 Continue registrando seus atendimentos: quanto mais histórico real, mais precisas ficam as sugestões do BarbeOne.');
 const returnText=g.returnDays?(g.targetReturnDays<g.returnDays?`Hoje seus retornos acontecem em cerca de ${growthNum(g.returnDays,0)} dias. Reduzindo para ${growthNum(g.targetReturnDays,0)} dias, o histórico indica potencial de +${fmtBRL(g.gainReturn)}/mês.`:`Seu ciclo observado já é curto, em torno de ${growthNum(g.returnDays,0)} dias. O sistema vai continuar acompanhando sem forçar uma meta menor.`):'Ainda não há retornos suficientes para calcular um ciclo real de recorrência.';
 const productText=g.targetProdPerDay?`Hoje: ${growthNum(g.currentProdPerDay,1)}/dia → alvo realista: ${growthNum(g.targetProdPerDay,1)}/dia. Potencial: +${fmtBRL(g.gainProducts)}/mês.`:'Cadastre produtos e registre vendas para o BarbeOne calcular esta oportunidade.';
 const ticketText=g.currentTicket?`Hoje: ${fmtBRL(g.currentTicket)} por atendimento → cenário +10%: ${fmtBRL(g.targetTicket)}. Potencial na sua comissão: +${fmtBRL(g.gainTicket)}/mês.`:'Ainda não há ticket médio suficiente neste mês para calcular esta oportunidade.';
 const completionText=g.completionRate?`Taxa de atendimentos concluídos nos últimos 60 dias: ${growthNum(g.completionRate,0)}%. ${g.completionRate>=90?'Você já está fazendo isso muito bem! ✅':'Confirmação e pontualidade ajudam a proteger os retornos.'}`:'Conforme sua agenda for sendo concluída, o sistema mede sua consistência.';
 const lastMonth=evo.rows[evo.rows.length-2],curMonth=evo.rows.at(-1),threeAgo=evo.rows[0],growth3=threeAgo.display>0?curMonth.display-threeAgo.display:0;
 $('#content').innerHTML=`
  <div class="access-banner growth-privacy"><div><b>📈 Meu Crescimento · pessoal e confidencial</b><span>O BarbeOne usa somente o seu desempenho real para mostrar caminhos possíveis de evolução.</span></div><span class="badge badge-blue">${esc(actor().name)}</span></div>
  <section class="growth-hero panel"><div class="growth-hero-top"><div><span class="growth-eyebrow">${esc(monthLabel)}</span><h2>Onde você está × onde pode chegar</h2></div><span class="badge badge-green">Atualiza todo dia</span></div><div class="growth-hero-grid"><div><span>✅ RITMO ATUAL</span><b>${fmtBRL(g.currentFortnight)} <small>/ quinzena</small></b><strong>${fmtBRL(g.currentMonthlyProjection)} / mês</strong></div><div><span>🎯 POTENCIAL COM PEQUENAS MUDANÇAS</span><b>${fmtBRL(g.potentialFortnight)} <small>/ quinzena</small></b><strong>${fmtBRL(g.potentialMonthly)} / mês</strong></div></div><div class="growth-gap"><b>💵 Oportunidade calculada: +${fmtBRL(g.gapFortnight)}/quinzena</b><span>${growthNum(currentPct,0)}% do cenário potencial</span></div>${growthBar(currentPct)}<div class="actions growth-actions"><button class="btn btn-primary" id="growthSetGoal">+ DEFINIR MINHA META</button><button class="btn btn-outline" id="growthWhereMoney">📊 ONDE ESTÁ O AUMENTO</button></div><p class="muted small growth-note">Estimativas baseadas no seu histórico registrado no BarbeOne. Não são garantia de renda.</p></section>
  <section class="panel" id="growthMoney"><div class="panel-head"><div><h3>🔍 De onde vem o seu aumento?</h3><span class="muted small">Cada valor abaixo é calculado a partir do seu próprio histórico.</span></div><b>${fmtBRL(g.opportunity)}/mês</b></div><div class="growth-opportunities">
   <article><span class="growth-num">1</span><div><h4>Mais clientes por dia</h4><p>Hoje: <b>${growthNum(g.clientsPerDay,1)}/dia</b>${g.clientTarget?` → cenário: <b>${growthNum(g.clientTarget,1)}/dia</b>`:''}</p><strong>${g.gainClients?`+${fmtBRL(g.gainClients)}/mês`:'Histórico insuficiente'}</strong><small>${g.gainClients?'Cálculo usando sua comissão média por atendimento e seus dias reais de trabalho.':'Registre mais atendimentos para liberar este cálculo.'}</small></div></article>
   <article><span class="growth-num">2</span><div><h4>Clientes voltando no tempo certo</h4><p>${returnText}</p><strong>${g.gainReturn?`+${fmtBRL(g.gainReturn)}/mês`:'Em análise'}</strong><small>O sistema observa os intervalos reais entre visitas do mesmo cliente.</small></div></article>
   <article><span class="growth-num">3</span><div><h4>Venda de produtos</h4><p>${productText}</p><strong>${g.gainProducts?`+${fmtBRL(g.gainProducts)}/mês`:'Em análise'}</strong><small>Usa sua comissão de produtos e o valor real dos produtos cadastrados/vendidos.</small></div></article>
   <article><span class="growth-num">4</span><div><h4>Valor médio por atendimento</h4><p>${ticketText}</p><strong>${g.gainTicket?`+${fmtBRL(g.gainTicket)}/mês`:'Em análise'}</strong><small>Uma evolução de 10% no ticket é usada como cenário, sem alterar seus preços.</small></div></article>
   <article><span class="growth-num">5</span><div><h4>Pontualidade e retenção</h4><p>${completionText}</p><strong>${g.completionRate>=90?'Consistência forte ✅':'Oportunidade de melhorar'}</strong><small>Este indicador não soma dinheiro ao potencial para evitar dupla contagem.</small></div></article>
  </div></section>
  <section class="panel growth-goal-card"><div class="panel-head"><div><h3>🎯 Minha meta do mês</h3><span class="muted small">Privada: somente você vê o valor.</span></div>${goal?`<b>${fmtBRL(goal)}/mês</b>`:'<span class="badge badge-yellow">Ainda não definida</span>'}</div>${goal?`<div class="growth-goal-grid"><div><span>Para buscar ${fmtBRL(goal)}, o caminho calculado é:</span><b>✅ Atender: ${growthNum(path.clientTarget,1)} clientes/dia</b><b>✅ Vender: ${growthNum(path.prodTarget,1)} produto(s)/dia</b><b>✅ Ticket médio: ${fmtBRL(path.ticketTarget)}</b></div><div><span>📅 HOJE JÁ FIZ</span><p>Atendimentos: <b>${today.count} de ${todayClientTarget}</b></p>${growthBar(growthPct(today.count,todayClientTarget))}<p>Vendas de produto: <b>${todayProducts} de ${todayProdTarget}</b></p>${growthBar(todayProdTarget?growthPct(todayProducts,todayProdTarget):100)}<p>Ticket médio: <b>${fmtBRL(todayTicket)} de ${fmtBRL(path.ticketTarget)}</b></p>${growthBar(path.ticketTarget?growthPct(todayTicket,path.ticketTarget):100)}</div></div><div class="growth-tip">💡 ${today.count<todayClientTarget?`Faltam ${Math.max(0,todayClientTarget-today.count)} atendimento(s) para o alvo de hoje. Cada atendimento registrado deixa o plano mais preciso.`:'Você já alcançou o alvo de atendimentos de hoje. Continue protegendo o ticket e os retornos.'}</div>`:`<div class="empty compact"><strong>Defina quanto você quer ganhar por mês</strong>O BarbeOne vai transformar sua meta em um caminho usando clientes por dia, vendas e ticket médio.</div>`}<div class="actions"><button class="btn ${goal?'btn-outline':'btn-primary'}" id="growthChangeGoal">${goal?'ALTERAR META':'DEFINIR META'}</button><button class="btn btn-ghost" id="growthProgress">VER MEU PROGRESSO DO MÊS</button></div></section>
  <section class="panel" id="growthEvolution"><div class="panel-head"><div><h3>📊 Como estou crescendo?</h3><span class="muted small">Sua comissão gerada por mês.</span></div></div><div class="table-wrap"><table class="table growth-evolution-table"><thead><tr><th>Mês</th><th>Resultado</th><th>Variação</th></tr></thead><tbody>${evo.rows.map(r=>`<tr><td><b>${esc(r.label)}</b></td><td>${fmtBRL(r.display)}${r.projected?'<br><span class="muted small">projeção pelo ritmo atual</span>':''}</td><td>${r.change==null?'—':`${r.change>=0?'+':''}${growthNum(r.change,0)}% ${r.change>=0?'✅':'⚠️'}`}</td></tr>`).join('')}</tbody></table></div><div class="growth-evolution-summary"><b>${growth3>0?`📈 Em aproximadamente 3 meses, seu ritmo aumentou ${fmtBRL(growth3)}/mês.`:growth3<0?`📉 Seu ritmo atual está ${fmtBRL(Math.abs(growth3))}/mês abaixo de três meses atrás.`:'📊 Continue registrando dados para formar uma tendência mais longa.'}</b><span>🧮 Mantendo a variação média observada, a estimativa matemática para 6 meses é ${fmtBRL(evo.sixMonth)}/mês. Não é garantia.</span></div></section>
  <section class="panel"><div class="panel-head"><div><h3>🔔 Lembretes que te ajudam</h3><span class="muted small">Sugestões com base no seu histórico, sem cobrança.</span></div></div><div class="growth-reminders">${reminders.slice(0,4).map(x=>`<div>${x}</div>`).join('')}</div></section>
  <section class="growth-motivation">${growthMotivation(g,goal,evo)}</section>`;
 $('#growthSetGoal').onclick=()=>growthOpenGoalModal(goal);
 $('#growthChangeGoal').onclick=()=>growthOpenGoalModal(goal);
 $('#growthWhereMoney').onclick=()=>$('#growthMoney')?.scrollIntoView({behavior:'smooth',block:'start'});
 $('#growthProgress').onclick=()=>$('#growthEvolution')?.scrollIntoView({behavior:'smooth',block:'start'});
}
