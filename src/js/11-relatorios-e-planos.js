/**
 * BarbeOne — Relatórios & Planos
 * Indicadores gerenciais do negócio e a tela pública de planos/assinatura.
 * Parte do app.js original (V4.8.10), dividido por assunto para facilitar manutenção.
 */
function renderReports(){if(!['owner', 'manager'].includes(actorRole()))return routeTo('dashboard');const t=tenant(),mrev=monthRevenue(),attCount=monthOrders().length+legacyMonthAppointments().length,ticket=attCount?mrev/attCount:0,newClients=t.clients.filter(c=>daysSince(c.createdAt?.slice(0,10))<30).length,inactive=t.clients.filter(c=>daysSince(c.lastVisit)>45).length,x=cashTotals();$('#content').innerHTML=`<div class="cards">${metric('Faturamento mensal',fmtBRL(mrev),`${attCount} atendimentos`,'kpi-blue')}${metric('Ticket médio',fmtBRL(ticket),'No mês atual','kpi-green')}${metric('Clientes novos',newClients,'Últimos 30 dias','')}${metric('Clientes para recuperar',inactive,'+45 dias sem retorno','kpi-yellow')}</div><div class="grid-2"><div class="panel"><div class="panel-head"><h3>Desempenho por profissional</h3></div>${commissionRows().length?`<div class="rank-list">${commissionRows().sort((a,b)=>b.gross-a.gross).map((x,i)=>`<div class="rank-row"><span class="rank-num">${i+1}</span><div><b>${esc(x.p.name)}</b><span>${x.aps} atendimentos</span></div><b>${fmtBRL(x.gross)}</b></div>`).join('')}</div>`:`<div class="empty">Sem dados</div>`}</div><div class="panel"><div class="panel-head"><h3>Resumo financeiro</h3></div><div class="rank-list"><div class="rank-row"><span class="rank-num">+</span><div><b>Entradas no caixa</b><span>Comandas e lançamentos</span></div><b>${fmtBRL(x.entries)}</b></div><div class="rank-row"><span class="rank-num">-</span><div><b>Despesas</b><span>Caixa</span></div><b>${fmtBRL(x.expenses)}</b></div><div class="rank-row"><span class="rank-num">=</span><div><b>Saldo do caixa</b><span>Entradas menos despesas</span></div><b>${fmtBRL(x.balance)}</b></div></div></div></div>`}

function renderPlans(){
  if(!['owner'].includes(actorRole()))return routeTo('dashboard');
  const current=state.account.plan;
  const status=tenant().subscriptionStatus||'trial';
  const environment='production';
  const currentOk=current!=='trial'&&status==='active';
  const billingEnd=tenant().subscriptionCurrentPeriodEnd?new Date(tenant().subscriptionCurrentPeriodEnd):null;
  const billingEndLabel=billingEnd&&!Number.isNaN(billingEnd.getTime())?billingEnd.toLocaleDateString('pt-BR'):'—';
  const statusLabel=(status==='blocked'&&billingAccessAllowed())?'Aguardando pagamento (teste ativo)':({trial:'Teste grátis',active:'Ativa',blocked:'Pausada / bloqueada',past_due:'Pagamento pendente',cancelled:'Cancelada'})[status]||status;
  const pendingCheckout=state.account.plan==='trial'&&tenant().pendingPlan?`<span class="badge badge-yellow">Aguardando pagamento: ${esc(tenant().pendingPlan)}</span>`:'';
  $('#content').innerHTML=`<div class="page-head"><div><h2>Planos do BarbeOne</h2><p>7 dias grátis com o sistema completo, incluindo a Iara. Depois do teste, assine Start para continuar com o sistema + link de agendamento, ou Pro para continuar também com a Iara no WhatsApp.</p></div><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span class="badge badge-green">${current==='trial'?'Teste gratuito':`Plano ${esc(current)}`}</span><span class="badge">Status: ${esc(statusLabel)}</span><span class="badge badge-green">Cobrança: Produção</span>${pendingCheckout}${billingEnd?`<span class="badge">Próxima cobrança / fim do teste: ${esc(billingEndLabel)}</span>`:''}${CLOUD_MODE&&current!=='trial'&&status==='active'?'<button class="btn btn-outline btn-sm" id="manageSubscription">Gerenciar assinatura</button>':''}</div></div><div class="plan-grid">${plan('start','Start','49,99','Até 3 profissionais',['Agenda e clientes','Serviços','Caixa e comandas','Comissões, metas e relatórios','Link público de agendamento online','Iara não incluída após o teste'],current,status)}${plan('pro','Pro','89,99','Até 8 profissionais',['Tudo do Start','Equipe ampliada','Relatórios completos','Personalização com logo e cores','Iara Recepcionista IA no WhatsApp'],current,status,true)}${plan('business','Business','129,99','Profissionais ilimitados',['Tudo do Pro','Equipe sem limite','Permissões de acesso','Iara IA no WhatsApp','Consulta, agenda, cancelamento e remarcação pelo WhatsApp'],current,status)}</div><div class="panel" style="margin-top:14px"><h3>Cobrança real pelo Mercado Pago</h3><p class="muted small">O BarbeOne não armazena dados de cartão. O checkout, a recorrência e os pagamentos são processados pelo Mercado Pago, e o plano só é liberado conforme o status confirmado pelo provedor.</p><div id="billingHealth" class="access-banner" style="margin-top:12px"><div><b>Verificando cobrança de produção…</b><span>Validando credencial real e webhook antes de abrir o checkout.</span></div></div></div>`;
  const billingHealthBox=$('#billingHealth');
  const planButtons=$$('[data-plan]');
  if(CLOUD_MODE&&window.BarbeCloud?.billingProductionHealth){
    window.BarbeCloud.billingProductionHealth().then(health=>{
      const ready=health?.ready===true;
      if(billingHealthBox){
        billingHealthBox.classList.toggle('billing-health-ok',ready);
        billingHealthBox.classList.toggle('billing-health-error',!ready);
        billingHealthBox.innerHTML=ready
          ? '<div><b>✓ Cobrança de produção verificada</b><span>Credencial real do Mercado Pago, API e webhook estão configurados.</span></div>'
          : `<div><b>⚠ Cobrança real ainda não está pronta</b><span>${esc(health?.message||'Confira a credencial de produção e o segredo do webhook no Mercado Pago.')}</span></div>`;
      }
      planButtons.forEach(btn=>{if(!ready&&!btn.textContent.includes('Plano atual')){btn.disabled=true;btn.title='Cobrança de produção não verificada';}});
    }).catch(err=>{
      console.error('BarbeOne billing health:',err);
      if(billingHealthBox)billingHealthBox.innerHTML='<div><b>⚠ Não foi possível validar a cobrança agora</b><span>Tente novamente antes de contratar um plano.</span></div>';
      planButtons.forEach(btn=>{if(!btn.textContent.includes('Plano atual'))btn.disabled=true;});
    });
  }
  $$('[data-plan]').forEach(b=>b.onclick=async()=>{
    const planCode=b.dataset.plan;
    if(current===planCode&&currentOk)return toast('Este já é o seu plano atual.');
    if(!CLOUD_MODE)return toast('Conexão segura indisponível. Operação bloqueada.');
    b.disabled=true;
    b.textContent=current!=='trial'&&status==='active'?'Alterando plano...':'Ir para checkout...';
    try{
      let out;
      if(current!=='trial'&&status==='active'){
        out=await window.BarbeCloud.manageSubscription('change_plan',{planCode});
        toast(`Plano alterado para ${planCode}.`);
        b.textContent='Plano alterado';
        setTimeout(()=>location.reload(),700);
        return;
      }
      out=await window.BarbeCloud.createCheckoutSession(planCode);
      if(out?.url){location.href=out.url;return;}
      throw new Error('Mercado Pago não retornou a confirmação da assinatura.');
    }
    catch(err){console.error(err);toast(err.message||'Falha ao atualizar a assinatura no Mercado Pago.');b.disabled=false;b.textContent='Escolher plano'}
  });
  $('#manageSubscription')?.addEventListener('click',async e=>{
    const btn=e.currentTarget;btn.disabled=true;btn.textContent='Carregando...';
    try{
      const out=await window.BarbeCloud.manageSubscription('get');
      const s=out.subscription||{};
      const appStatus=out.appStatus||status;
      const label=({trial:'Teste grátis',active:'Ativa',blocked:'Pausada / bloqueada',past_due:'Pagamento pendente',cancelled:'Cancelada'})[appStatus]||({authorized:'Ativa',pending:'Pendente',paused:'Pausada',canceled:'Cancelada'})[s.status]||s.status||'—';
      const amount=s.amount!=null?fmtBRL(Number(s.amount)):'—';
      openModal(`<h2>Assinatura Mercado Pago</h2><div class="panel"><p><b>Plano:</b> ${esc(out.plan||current)}</p><p><b>Status:</b> ${esc(label)}</p><p><b>Valor recorrente:</b> ${esc(amount)}</p><p><b>Próxima cobrança:</b> ${s.nextPaymentDate?new Date(s.nextPaymentDate).toLocaleString('pt-BR'):'—'}</p><p><b>Pagador:</b> ${esc(s.payerEmail||'—')}</p><p class="muted small">As cobranças e o meio de pagamento são processados pelo Mercado Pago.</p></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">${s.status==='authorized'?'<button class="btn btn-outline" data-mp-action="pause">Pausar cobrança</button>':''}${s.status==='paused'?'<button class="btn btn-primary" data-mp-action="resume">Reativar assinatura</button>':''}${!['canceled','cancelled'].includes(s.status)?'<button class="btn btn-danger" data-mp-action="cancel">Cancelar assinatura</button>':''}</div>`);
      $$('[data-mp-action]').forEach(x=>x.onclick=async()=>{
        const action=x.dataset.mpAction;
        if(action==='cancel'&&!confirm('Cancelar a assinatura agora? Uma assinatura cancelada não pode ser reativada.'))return;
        if(action==='pause'&&!confirm('Pausar a cobrança desta assinatura?'))return;
        x.disabled=true;
        try{const result=await window.BarbeCloud.manageSubscription(action);const msg=action==='cancel'?'Assinatura cancelada.':action==='pause'?'Assinatura pausada.':'Assinatura reativada.';toast(msg);closeModal();setTimeout(()=>location.reload(),600)}catch(err){console.error(err);toast(err.message||'Falha ao atualizar assinatura.');x.disabled=false}
      });
    }catch(err){console.error(err);toast(err.message||'Falha ao carregar assinatura.')}finally{btn.disabled=false;btn.textContent='Gerenciar assinatura'}
  });
}
function plan(id,name,price,sub,features,current,status,featured=false){const activeCurrent=current===id&&status==='active';return `<div class="plan-card ${featured?'featured':''}">${featured?'<span class="plan-badge">MAIS ESCOLHIDO</span>':''}<h3>${name}</h3><span class="muted small">${sub}</span><div class="price">R$ ${price}<small>/mês</small></div><ul>${features.map(f=>`<li>${f}</li>`).join('')}</ul><button class="btn ${activeCurrent?'btn-outline':'btn-primary'} btn-block" data-plan="${id}">${activeCurrent?'Plano atual':'Escolher '+name}</button></div>`}


