/**
 * BarbeOne — Despesas, Comissões & Metas
 * Controle de despesas (inclusive recorrentes), cálculo de comissão por profissional e metas da equipe.
 * Parte do app.js original (V4.8.10), dividido por assunto para facilitar manutenção.
 */
const EXPENSE_CATEGORIES=[
 ['rent','🏢','Aluguel'],
 ['supplies','🧴','Produtos / Insumos'],
 ['utilities','💡','Utilidades (energia, água, internet)'],
 ['staff','💼','Pessoal (salários, comissões)'],
 ['taxes','🧾','Impostos / Taxas'],
 ['equipment','🛒','Equipamentos'],
 ['stock','📦','Estoque / Revenda'],
 ['other','🔖','Outros']
];
function expenseCategoryMeta(id){return EXPENSE_CATEGORIES.find(x=>x[0]===id)||EXPENSE_CATEGORIES.at(-1)}
function expenseCategoryText(id){const x=expenseCategoryMeta(id);return `${x[1]} ${x[2]}`}
function expenseMonthParts(ym=state.expensesMonth){const [y,m]=String(ym||todayISO().slice(0,7)).split('-').map(Number);return {y:y||new Date().getFullYear(),m:m||new Date().getMonth()+1}}
function expenseMonthEndISO(ym=state.expensesMonth){const {y,m}=expenseMonthParts(ym),d=new Date(y,m,0);return dateISO(d)}
function previousExpenseMonth(ym=state.expensesMonth){const {y,m}=expenseMonthParts(ym),d=new Date(y,m-2,1);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`}
function expenseRowsForMonth(ym=state.expensesMonth){return (tenant().expenses||[]).filter(x=>String(x.date||'').slice(0,7)===ym)}
function expenseRevenueForMonth(ym=state.expensesMonth){
 const t=tenant(),linked=new Set((t.orders||[]).map(o=>o.appointmentId).filter(Boolean));
 const orders=(t.orders||[]).filter(o=>o.status==='closed'&&String(o.closedDate||o.date||'').slice(0,7)===ym).reduce((n,o)=>n+orderTotal(o),0);
 const legacy=(t.appointments||[]).filter(a=>a.status==='done'&&String(a.date||'').slice(0,7)===ym&&!linked.has(a.id)).reduce((n,a)=>n+appointmentRevenue(a),0);
 const manual=(t.cash||[]).filter(c=>c.type==='entry'&&!c.orderId&&String(c.date||'').slice(0,7)===ym).reduce((n,c)=>n+Number(c.amount||0),0);
 return orders+legacy+manual;
}
function expenseMonthTotals(ym=state.expensesMonth){const rows=expenseRowsForMonth(ym),revenue=expenseRevenueForMonth(ym),expenses=rows.reduce((n,x)=>n+Number(x.amount||0),0),paid=rows.filter(x=>x.status==='paid').reduce((n,x)=>n+Number(x.amount||0),0),pending=expenses-paid;return {rows,revenue,expenses,paid,pending,profit:revenue-expenses,pct:revenue?expenses/revenue*100:0}}
function expenseMonthlyOccurrence(baseDate,offset){const [y,m,d]=String(baseDate).split('-').map(Number),tmp=new Date(y,m-1+offset,1),last=new Date(tmp.getFullYear(),tmp.getMonth()+1,0).getDate();return dateISO(new Date(tmp.getFullYear(),tmp.getMonth(),Math.min(d,last)))}
function expenseWeeklyOccurrence(baseDate,offset){const d=new Date(String(baseDate)+'T12:00:00');d.setDate(d.getDate()+7*offset);return dateISO(d)}
function ensureRecurringExpenses(targetYm=state.expensesMonth){
 const t=tenant(),end=expenseMonthEndISO(targetYm);let changed=false;
 const templates=(t.expenses||[]).filter(x=>x.recurrenceTemplate===true&&['monthly','weekly'].includes(x.recurrence)&&x.recurrenceActive!==false);
 const keys=new Set((t.expenses||[]).map(x=>x.recurrenceKey).filter(Boolean));
 templates.forEach(root=>{
  const rootId=root.recurrenceRootId||root.id,start=String(root.date||todayISO());let i=1,guard=0;
  while(guard++<260){
   const occurrence=root.recurrence==='weekly'?expenseWeeklyOccurrence(start,i):expenseMonthlyOccurrence(start,i);
   if(!occurrence||occurrence>end)break;
   const key=`${rootId}|${occurrence}`;
   if(!keys.has(key)){
    t.expenses.push({id:uid(),date:occurrence,category:root.category,description:root.description,amount:Number(root.amount||0),recurrence:root.recurrence,status:'pending',paymentDate:'',recurrenceTemplate:false,recurrenceGenerated:true,recurrenceRootId:rootId,recurrenceKey:key,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()});
    keys.add(key);changed=true;
   }
   i++;
  }
 });
 if(changed)saveAccount();
 return changed;
}
function expenseCSV(rows,filename='despesas.csv'){
 const lines=[['Data','Categoria','Descrição','Valor','Status','Data do pagamento','Repetição'],...rows.map(x=>[x.date,expenseCategoryMeta(x.category)[2],x.description,Number(x.amount||0).toFixed(2).replace('.',','),x.status==='paid'?'Paga':'Pendente',x.paymentDate||'',x.recurrence==='monthly'?'Mensal':x.recurrence==='weekly'?'Semanal':'Única'])];
 const csv='\ufeff'+lines.map(r=>r.map(v=>`"${String(v??'').replace(/"/g,'""')}"`).join(';')).join('\n');
 const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),500);
}
function expenseStatusBadge(x){return x.status==='paid'?'<span class="badge badge-green">✅ Paga</span>':'<span class="badge badge-yellow">⏳ Pendente</span>'}
function renderExpenses(){
 if(!['owner','manager'].includes(actorRole()))return routeTo('dashboard');
 ensureRecurringExpenses(state.expensesMonth);
 const t=tenant(),tot=expenseMonthTotals(state.expensesMonth),prev=expenseMonthTotals(previousExpenseMonth(state.expensesMonth));
 const categories=[...new Set(tot.rows.map(x=>x.category))];
 const statusFilter=state.expenseFilter||'all',categoryFilter=state.expenseCategory||'all';
 const filtered=tot.rows.filter(x=>(statusFilter==='all'||x.status===statusFilter)&&(categoryFilter==='all'||x.category===categoryFilter)).sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))||String(b.createdAt||'').localeCompare(String(a.createdAt||'')));
 const monthLabel=new Date(`${state.expensesMonth}-01T12:00:00`).toLocaleDateString('pt-BR',{month:'long',year:'numeric'});
 const compare=prev.expenses>0?((tot.expenses-prev.expenses)/prev.expenses*100):null;
 const categoryTotals=EXPENSE_CATEGORIES.map(c=>{const value=tot.rows.filter(x=>x.category===c[0]).reduce((n,x)=>n+Number(x.amount||0),0);return {c,value,pct:tot.expenses?value/tot.expenses*100:0}}).filter(x=>x.value>0).sort((a,b)=>b.value-a.value);
 $('#content').innerHTML=`
  <div class="page-head expense-head"><div><h2>Controle de Despesas</h2><p>Registre custos sem alterar as movimentações existentes do Caixa.</p></div><div class="expense-head-actions"><label class="field expense-month-field">📅 Mês/Ano<input id="expenseMonth" type="month" value="${esc(state.expensesMonth)}"></label><button class="btn btn-primary" id="newExpenseRecord">+ CADASTRAR DESPESA</button></div></div>
  <div class="panel expense-overview"><div class="panel-head"><div><h3>📊 Visão geral · ${esc(monthLabel)}</h3><span class="muted small">Receitas − despesas = lucro líquido</span></div></div><div class="expense-overview-grid"><div><span>💰 Total Receitas</span><b class="kpi-green">${fmtBRL(tot.revenue)}</b></div><div><span>📉 Total Despesas</span><b class="negative">${fmtBRL(tot.expenses)}</b></div><div><span>✅ Lucro Líquido</span><b class="${tot.profit<0?'negative':'kpi-blue'}">${fmtBRL(tot.profit)}</b></div><div><span>📊 % Despesas</span><b>${tot.pct.toFixed(1)}%</b><small>do faturamento</small></div></div></div>
  <div class="expense-tabs"><button class="btn ${state.expenseTab==='list'?'btn-primary':'btn-outline'} btn-sm" data-expense-tab="list">Lançamentos</button><button class="btn ${state.expenseTab==='summary'?'btn-primary':'btn-outline'} btn-sm" data-expense-tab="summary">Resumo</button></div>
  ${state.expenseTab==='summary'?`
   <div class="grid-2 expense-summary-grid"><div class="panel"><div class="panel-head"><div><h3>Despesas por categoria</h3><span class="muted small">Valor e participação no total do mês</span></div><button class="btn btn-outline btn-sm" id="expenseExportSummary">Exportar</button></div>${categoryTotals.length?`<div class="rank-list">${categoryTotals.map((x,i)=>`<div class="rank-row"><span class="rank-num">${x.c[1]}</span><div><b>${esc(x.c[2])}</b><span>${x.pct.toFixed(1)}% do total</span></div><b>${fmtBRL(x.value)}</b></div>`).join('')}</div>`:'<div class="empty"><strong>Sem despesas no período</strong>Cadastre uma despesa para visualizar o resumo.</div>'}</div><div class="panel"><div class="panel-head"><h3>Comparativo mensal</h3></div><div class="rank-list"><div class="rank-row"><span class="rank-num">M</span><div><b>Mês atual</b><span>${esc(monthLabel)}</span></div><b>${fmtBRL(tot.expenses)}</b></div><div class="rank-row"><span class="rank-num">←</span><div><b>Mês anterior</b><span>${esc(new Date(`${previousExpenseMonth(state.expensesMonth)}-01T12:00:00`).toLocaleDateString('pt-BR',{month:'long',year:'numeric'}))}</span></div><b>${fmtBRL(prev.expenses)}</b></div><div class="rank-row"><span class="rank-num">%</span><div><b>Variação</b><span>${compare===null?'Sem base anterior':compare>0?'Aumento de despesas':'Redução de despesas'}</span></div><b class="${compare!==null&&compare>0?'negative':'kpi-green'}">${compare===null?'—':`${compare>0?'+':''}${compare.toFixed(1)}%`}</b></div><div class="rank-row"><span class="rank-num">✓</span><div><b>Pagas / Pendentes</b><span>${fmtBRL(tot.paid)} pagas</span></div><b class="kpi-yellow">${fmtBRL(tot.pending)}</b></div></div></div></div>`:`
   <div class="panel"><div class="filter-bar expense-filter-bar"><button class="btn ${statusFilter==='all'?'btn-primary':'btn-outline'} btn-sm" data-expense-filter="all">Todas</button><button class="btn ${statusFilter==='pending'?'btn-primary':'btn-outline'} btn-sm" data-expense-filter="pending">Pendentes</button><button class="btn ${statusFilter==='paid'?'btn-primary':'btn-outline'} btn-sm" data-expense-filter="paid">Pagas</button><select class="control" id="expenseCategoryFilter"><option value="all">Por categoria: Todas</option>${EXPENSE_CATEGORIES.map(c=>`<option value="${c[0]}" ${categoryFilter===c[0]?'selected':''}>${c[1]} ${esc(c[2])}</option>`).join('')}</select><button class="btn btn-outline btn-sm expense-export" id="expenseExport">Exportar</button></div>${filtered.length?`<div class="table-wrap"><table class="table expense-table"><thead><tr><th>Data</th><th>Categoria</th><th>Descrição</th><th>Valor</th><th>Status</th><th>Repetição</th><th></th></tr></thead><tbody>${filtered.map(x=>`<tr><td>${fmtDate(x.date)}</td><td>${esc(expenseCategoryText(x.category))}</td><td><b>${esc(x.description||'-')}</b>${x.paymentDate?`<span class="expense-sub">Pago em ${fmtDate(x.paymentDate)}</span>`:''}</td><td><b class="negative">${fmtBRL(x.amount)}</b></td><td>${expenseStatusBadge(x)}</td><td>${x.recurrence==='monthly'?'🔁 Mensal':x.recurrence==='weekly'?'🔁 Semanal':'Única'}</td><td><div class="actions"><button class="btn btn-outline btn-sm" data-expense-edit="${x.id}">Editar</button>${x.status==='pending'?`<button class="btn btn-primary btn-sm" data-expense-paid="${x.id}">Marcar paga</button>`:`<button class="btn btn-ghost btn-sm" data-expense-pending="${x.id}">Pendente</button>`}<button class="btn btn-danger btn-sm" data-expense-delete="${x.id}">Excluir</button></div></td></tr>`).join('')}</tbody></table></div>`:`<div class="empty"><strong>Nenhuma despesa cadastrada</strong>Use “+ CADASTRAR DESPESA” para começar.</div>`}</div>`}`;
 $('#expenseMonth').onchange=e=>{state.expensesMonth=e.target.value||todayISO().slice(0,7);renderExpenses()};
 $('#newExpenseRecord').onclick=()=>expenseModal();
 $$('[data-expense-tab]').forEach(b=>b.onclick=()=>{state.expenseTab=b.dataset.expenseTab;renderExpenses()});
 $$('[data-expense-filter]').forEach(b=>b.onclick=()=>{state.expenseFilter=b.dataset.expenseFilter;renderExpenses()});
 $('#expenseCategoryFilter')?.addEventListener('change',e=>{state.expenseCategory=e.target.value;renderExpenses()});
 $('#expenseExport')?.addEventListener('click',()=>expenseCSV(filtered,`despesas-${state.expensesMonth}.csv`));
 $('#expenseExportSummary')?.addEventListener('click',()=>expenseCSV(tot.rows,`resumo-despesas-${state.expensesMonth}.csv`));
 $$('[data-expense-edit]').forEach(b=>b.onclick=()=>expenseModal(b.dataset.expenseEdit));
 $$('[data-expense-paid]').forEach(b=>b.onclick=()=>setExpenseStatus(b.dataset.expensePaid,'paid'));
 $$('[data-expense-pending]').forEach(b=>b.onclick=()=>setExpenseStatus(b.dataset.expensePending,'pending'));
 $$('[data-expense-delete]').forEach(b=>b.onclick=()=>deleteExpense(b.dataset.expenseDelete));
}
function expenseModal(id=''){
 if(!['owner','manager'].includes(actorRole()))return toast('Sem permissão para controlar despesas.');
 const t=tenant(),x=id?t.expenses.find(e=>String(e.id)===String(id)):null,isEdit=Boolean(x),rec=x?.recurrence||'unique',status=x?.status||'paid',date=x?.date||todayISO();
 openModal(`<h2>${isEdit?'Editar despesa':'Cadastrar despesa'}</h2><form id="expenseForm" class="modal-form"><label class="field">📅 Data<input id="expenseDate" type="date" required value="${esc(date)}"></label><label class="field">🏷️ Categoria<select id="expenseCategory" required>${EXPENSE_CATEGORIES.map(c=>`<option value="${c[0]}" ${x?.category===c[0]?'selected':''}>${c[1]} ${esc(c[2])}</option>`).join('')}</select></label><label class="field full">📝 Descrição<input id="expenseDescription" required maxlength="140" value="${esc(x?.description||'')}" placeholder="Ex.: Aluguel do ponto"></label><label class="field">💰 Valor (R$)<input id="expenseAmount" type="number" step="0.01" min="0.01" required value="${x?Number(x.amount||0):''}"></label><div class="field"><span>🔁 Repetição</span><div class="expense-radio-row"><label class="check"><input type="radio" name="expenseRecurrence" value="unique" ${rec==='unique'?'checked':''}> Única</label><label class="check"><input type="radio" name="expenseRecurrence" value="monthly" ${rec==='monthly'?'checked':''}> Mensal</label><label class="check"><input type="radio" name="expenseRecurrence" value="weekly" ${rec==='weekly'?'checked':''}> Semanal</label></div></div><div class="field full"><span>✅ Status</span><div class="expense-radio-row"><label class="check"><input type="radio" name="expenseStatus" value="pending" ${status==='pending'?'checked':''}> Pendente</label><label class="check"><input type="radio" name="expenseStatus" value="paid" ${status==='paid'?'checked':''}> Paga</label></div></div><label class="field full" id="expensePaymentDateWrap">Data do pagamento<input id="expensePaymentDate" type="date" value="${esc(x?.paymentDate||(status==='paid'?date:''))}"></label><div class="full expense-form-actions"><button class="btn btn-primary" type="submit">SALVAR</button><button class="btn btn-outline" type="button" data-close-modal>CANCELAR</button></div></form>`);
 const syncPayment=()=>{const paid=$('input[name="expenseStatus"]:checked')?.value==='paid',wrap=$('#expensePaymentDateWrap'),input=$('#expensePaymentDate');wrap?.classList.toggle('hidden',!paid);if(input){input.required=paid;if(paid&&!input.value)input.value=$('#expenseDate').value||todayISO()}};
 $$('input[name="expenseStatus"]').forEach(r=>r.onchange=syncPayment);syncPayment();
 $('#expenseForm').onsubmit=e=>{e.preventDefault();const recurrence=$('input[name="expenseRecurrence"]:checked')?.value||'unique',newStatus=$('input[name="expenseStatus"]:checked')?.value||'pending',now=new Date().toISOString(),data={date:$('#expenseDate').value,category:$('#expenseCategory').value,description:$('#expenseDescription').value.trim(),amount:Number($('#expenseAmount').value||0),recurrence,status:newStatus,paymentDate:newStatus==='paid'?$('#expensePaymentDate').value:'',updatedAt:now};if(!data.date||!data.description||!(data.amount>0))return toast('Preencha data, descrição e valor.');if(newStatus==='paid'&&!data.paymentDate)return toast('Informe a data do pagamento.');
  if(x){const wasTemplate=x.recurrenceTemplate===true,root=x.recurrenceRootId||x.id;Object.assign(x,data);x.recurrenceRootId=root;x.recurrenceTemplate=recurrence!=='unique'&&!x.recurrenceGenerated;x.recurrenceActive=x.recurrenceTemplate;if(wasTemplate){t.expenses=t.expenses.filter(e=>!(e.recurrenceGenerated===true&&String(e.recurrenceRootId)===String(root)&&String(e.date||'')>todayISO()));}}
  else{const id=uid();t.expenses.push({id,...data,createdAt:now,recurrenceRootId:id,recurrenceTemplate:recurrence!=='unique',recurrenceGenerated:false,recurrenceActive:recurrence!=='unique'});}
  saveAccount();closeModal();ensureRecurringExpenses(state.expensesMonth);toast(isEdit?'Despesa atualizada.':'Despesa cadastrada.');renderExpenses();
 };
}
function setExpenseStatus(id,status){const x=(tenant().expenses||[]).find(e=>String(e.id)===String(id));if(!x)return;x.status=status;x.paymentDate=status==='paid'?todayISO():'';x.updatedAt=new Date().toISOString();saveAccount();toast(status==='paid'?'Despesa marcada como paga.':'Despesa marcada como pendente.');renderExpenses()}
function deleteExpense(id){const t=tenant(),x=(t.expenses||[]).find(e=>String(e.id)===String(id));if(!x)return;if(x.recurrenceTemplate===true){if(!confirm('Excluir esta despesa recorrente e impedir novas cópias? Os lançamentos anteriores serão mantidos.'))return;const root=x.recurrenceRootId||x.id;t.expenses=t.expenses.filter(e=>String(e.id)!==String(x.id)&&!(e.recurrenceGenerated===true&&String(e.recurrenceRootId)===String(root)&&String(e.date||'')>=todayISO()));}else{if(!confirm('Excluir esta despesa?'))return;t.expenses=t.expenses.filter(e=>String(e.id)!==String(id));}saveAccount();toast('Despesa excluída.');renderExpenses()}

function professionalMonthGross(proId){const orderGross=monthOrders().filter(o=>o.professionalId===proId).reduce((n,o)=>n+orderTotal(o),0),legacyGross=legacyMonthAppointments().filter(a=>a.professionalId===proId).reduce((n,a)=>n+appointmentRevenue(a),0),now=new Date(),directProductGross=(tenant().cash||[]).filter(c=>c.isProductSale===true&&c.professionalId===proId).filter(c=>{const d=new Date(c.date+'T12:00:00');return d.getFullYear()===now.getFullYear()&&d.getMonth()===now.getMonth()}).reduce((n,c)=>n+Number(c.amount||0),0);return orderGross+legacyGross+directProductGross}
function professionalMonthCount(proId){return monthOrders().filter(o=>o.professionalId===proId).length+legacyMonthAppointments().filter(a=>a.professionalId===proId).length}
function commissionRows(){
 const t=tenant(),now=todayISO(),start=now.slice(0,8)+'01';
 return t.professionals.map(p=>{const d=professionalPeriodData(p.id,start,now);return {p,aps:d.count,gross:d.gross,commission:d.commissionGross,vales:d.valeTotal,balance:d.balance,net:d.gross-d.commissionGross}})
}
function renderCommissions(){
 if(!['owner','manager'].includes(actorRole()))return routeTo('dashboard');
 const rows=commissionRows(),sum=rows.reduce((n,x)=>n+x.balance,0);
 $('#content').innerHTML=`<div class="page-head"><div><h2>Comissões do mês</h2><p>Comissão gerada menos vales/adiantamentos lançados para cada profissional.</p></div><span class="badge badge-blue">Saldo total a pagar: ${fmtBRL(sum)}</span></div>${rows.length?`<div class="table-wrap"><table class="table"><thead><tr><th>Profissional</th><th>Atendimentos</th><th>Faturamento</th><th>% serviços / produtos</th><th>Comissão gerada</th><th>Vales</th><th>Saldo a pagar</th></tr></thead><tbody>${rows.map(x=>`<tr><td><b>${esc(x.p.name)}</b></td><td>${x.aps}</td><td>${fmtBRL(x.gross)}</td><td>${Number(x.p.serviceCommission||0)}% / ${Number(x.p.productCommission||0)}%</td><td><b class="kpi-yellow">${fmtBRL(x.commission)}</b></td><td class="negative"><b>- ${fmtBRL(x.vales)}</b></td><td><b class="${x.balance<0?'negative':'kpi-green'}">${fmtBRL(x.balance)}</b></td></tr>`).join('')}</tbody></table></div>`:`<div class="empty"><strong>Cadastre profissionais</strong>As comissões aparecerão aqui automaticamente.</div>`}`
}


function renderGoals(){if(!['owner', 'manager'].includes(actorRole()))return routeTo('dashboard');const t=tenant(),rows=commissionRows();$('#content').innerHTML=`<div class="page-head"><div><h2>Metas da equipe</h2><p>Acompanhe faturamento realizado contra a meta individual.</p></div><button class="btn btn-primary" id="setGoals">Definir metas</button></div>${t.professionals.length?`<div class="cards">${t.professionals.map(p=>{const goal=t.goals.find(g=>g.professionalId===p.id)?.amount||0,real=rows.find(x=>x.p.id===p.id)?.gross||0,pct=goal?Math.min(100,real/goal*100):0;return `<div class="metric"><span class="metric-label">${esc(p.name)}</span><div class="metric-value">${fmtBRL(real)}</div><span class="metric-foot">Meta: ${fmtBRL(goal)}</span><div class="progress-line"><span style="width:${pct}%"></span></div><span class="muted small">${pct.toFixed(0)}% atingido</span></div>`}).join('')}</div>`:`<div class="empty"><strong>Sem profissionais</strong>Cadastre a equipe para criar metas individuais.</div>`}`;$('#setGoals').onclick=()=>goalModal()}
function goalModal(){const t=tenant();if(!t.professionals.length)return toast('Cadastre profissionais primeiro.');openModal(`<h2>Metas mensais</h2><form id="goalForm" class="settings-form">${t.professionals.map(p=>{const g=t.goals.find(x=>x.professionalId===p.id)?.amount||0;return `<label class="field">${esc(p.name)}<input type="number" min="0" step="100" data-goal-pro="${p.id}" value="${g}"></label>`}).join('')}<button class="btn btn-primary">Salvar metas</button></form>`);$('#goalForm').onsubmit=e=>{e.preventDefault();t.goals=$$('[data-goal-pro]').map(i=>({professionalId:i.dataset.goalPro,amount:Number(i.value||0)}));saveAccount();closeModal();toast('Metas atualizadas.');renderGoals()}}


// ===== V4.8.5 — Controle de Estoque =====
