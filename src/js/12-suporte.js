/**
 * BarbeOne — Suporte
 * Abertura e acompanhamento de chamados de suporte.
 * Parte do app.js original (V4.8.10), dividido por assunto para facilitar manutenção.
 */
function supportTicketsForActor(){
 const all=tenant().supportTickets||[];
 if(['owner','manager'].includes(actorRole()))return all.slice().sort((a,b)=>String(b.createdAt||'').localeCompare(String(a.createdAt||'')));
 const a=actor();
 return all.filter(x=>(a.professionalId&&String(x.createdByProfessionalId||'')===String(a.professionalId))||((x.createdByEmail||'').toLowerCase()===(a.email||'').toLowerCase()))
   .sort((x,y)=>String(y.createdAt||'').localeCompare(String(x.createdAt||'')));
}
function supportProtocol(){return `BO-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`}
function renderSupport(){
 const tickets=supportTicketsForActor();
 const open=tickets.filter(x=>x.status!=='Resolvido').length;
 $('#content').innerHTML=`<div class="page-head"><div><h2>Central de Suporte</h2><p>Precisa de ajuda com acesso, cobrança, agenda, caixa ou outra função? Fale com o suporte técnico do BarbeOne.</p></div><div class="support-head-actions"><a class="btn btn-whatsapp" href="https://wa.me/5585920100589?text=Quero%20suporte%20t%C3%A9cnico%20do%20BarbeOne" target="_blank" rel="noopener noreferrer" aria-label="Falar com o suporte técnico do BarbeOne pelo WhatsApp"><span class="whatsapp-icon" aria-hidden="true">☎</span> WhatsApp</a><button class="btn btn-primary" id="newSupportTicket">+ Novo chamado</button></div></div>
 <div class="support-whatsapp-card">
  <div class="support-whatsapp-copy">
   <span class="support-whatsapp-badge">SUPORTE TÉCNICO</span>
   <h3>Precisa falar com a equipe do BarbeOne?</h3>
   <p>Atendimento direto pelo WhatsApp para dúvidas e problemas técnicos do sistema.</p>
   <span class="support-whatsapp-number">(85) 92010-0589</span>
  </div>
  <a class="btn btn-whatsapp btn-whatsapp-large" href="https://wa.me/5585920100589?text=Quero%20suporte%20t%C3%A9cnico%20do%20BarbeOne" target="_blank" rel="noopener noreferrer"><span class="whatsapp-icon" aria-hidden="true">☎</span> Falar com suporte no WhatsApp</a>
 </div>
 <div class="cards">${metric('Chamados abertos',open,`${tickets.length} chamado(s) visível(is) para você`,'kpi-blue')}${metric('Canal oficial','WhatsApp + BarbeOne','Escolha atendimento direto ou abra um chamado','kpi-green')}</div>
 <div class="grid-2" style="margin-top:14px">
  <div class="panel"><div class="panel-head"><div><h3>Ajuda rápida</h3><span class="muted small">Dúvidas mais comuns</span></div></div>
   <div class="rank-list">
    <div class="rank-row"><span class="rank-num">1</span><div><b>Pagamento e plano</b><span>O plano pago só é ativado após confirmação do pagamento pelo Mercado Pago.</span></div></div>
    <div class="rank-row"><span class="rank-num">2</span><div><b>Teste gratuito</b><span>Novas contas têm 7 dias grátis. Após o prazo, o acesso é bloqueado até o pagamento ser confirmado.</span></div></div>
    <div class="rank-row"><span class="rank-num">3</span><div><b>Acesso da equipe</b><span>Somente o proprietário pode criar ou alterar credenciais de barbeiros.</span></div></div>
    <div class="rank-row"><span class="rank-num">4</span><div><b>Dados preservados</b><span>Em caso de bloqueio por cobrança, os dados da barbearia permanecem salvos.</span></div></div>
   </div>
  </div>
  <div class="panel"><div class="panel-head"><div><h3>Termos e privacidade</h3><span class="muted small">Documentos oficiais</span></div></div>
   <p class="muted small">Consulte as regras de uso, cobrança, cancelamento e tratamento de dados do BarbeOne.</p>
   <div class="support-legal-actions"><a class="btn btn-outline" href="termos.html" target="_blank" rel="noopener">Termos de Uso / Contrato</a><a class="btn btn-outline" href="privacidade.html" target="_blank" rel="noopener">Política de Privacidade</a></div>
  </div>
 </div>
 <div class="panel" style="margin-top:14px"><div class="panel-head"><div><h3>Meus chamados</h3><span class="muted small">Histórico de solicitações</span></div></div>
 ${tickets.length?`<div class="table-wrap"><table class="table"><thead><tr><th>Protocolo</th><th>Assunto</th><th>Categoria</th><th>Prioridade</th><th>Data</th><th>Status</th><th>Ação</th></tr></thead><tbody>${tickets.map(t=>`<tr><td><b>${esc(t.protocol||t.id)}</b></td><td><b>${esc(t.subject||'-')}</b><br><span class="muted small">${esc((t.message||'').slice(0,90))}${(t.message||'').length>90?'…':''}</span></td><td>${esc(t.category||'Geral')}</td><td><span class="badge ${t.priority==='Alta'?'badge-red':t.priority==='Média'?'badge-yellow':'badge-blue'}">${esc(t.priority||'Normal')}</span></td><td>${t.createdAt?new Date(t.createdAt).toLocaleString('pt-BR'):'-'}</td><td><span class="badge ${t.status==='Resolvido'?'badge-green':'badge-blue'}">${esc(t.status||'Aberto')}</span></td><td>${t.status!=='Resolvido'?`<button class="btn btn-ghost btn-sm" data-resolve-ticket="${t.id}">Marcar resolvido</button>`:'—'}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty"><strong>Nenhum chamado aberto</strong>Quando precisar de ajuda, clique em “Novo chamado”.</div>'}
 </div>`;
 $('#newSupportTicket').onclick=supportTicketModal;
 $$('[data-resolve-ticket]').forEach(b=>b.onclick=()=>{const t=(tenant().supportTickets||[]).find(x=>x.id===b.dataset.resolveTicket);if(!t)return;t.status='Resolvido';t.resolvedAt=new Date().toISOString();t.resolvedBy=actor().name;saveAccount();toast('Chamado marcado como resolvido.');renderSupport()});
}
function supportTicketModal(){
 openModal(`<h2>Novo chamado de suporte</h2><p class="muted small">Descreva o problema com o máximo de detalhes. O protocolo ficará salvo no BarbeOne.</p><form id="supportTicketForm" class="modal-form">
  <div class="split"><label class="field">Categoria<select id="supportCategory"><option>Acesso / Login</option><option>Cobrança / Plano</option><option>Agenda</option><option>Comandas / Caixa</option><option>Profissionais / Comissão</option><option>Erro no sistema</option><option>Outro</option></select></label><label class="field">Prioridade<select id="supportPriority"><option>Normal</option><option>Média</option><option>Alta</option></select></label></div>
  <label class="field full">Assunto<input id="supportSubject" maxlength="100" required placeholder="Ex.: Não consigo fechar uma comanda"></label>
  <label class="field full">Mensagem<textarea id="supportMessage" required maxlength="2000" placeholder="Explique o que aconteceu, em qual tela e o que você tentou fazer."></textarea></label>
  <button class="btn btn-primary full">Abrir chamado</button></form>`);
 $('#supportTicketForm').onsubmit=e=>{e.preventDefault();const subject=$('#supportSubject').value.trim(),message=$('#supportMessage').value.trim();if(!subject||message.length<10)return toast('Descreva melhor o problema para abrir o chamado.');const a=actor();tenant().supportTickets.push({id:uid(),protocol:supportProtocol(),category:$('#supportCategory').value,priority:$('#supportPriority').value,subject,message,status:'Aberto',createdAt:new Date().toISOString(),createdBy:a.name,createdByEmail:a.email||'',createdByRole:actorRole(),createdByProfessionalId:a.professionalId||null});saveAccount();closeModal();toast('Chamado aberto com sucesso.');routeTo('suporte')};
}

