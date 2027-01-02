/**
 * BarbeOne V4.8.25 — Recepcionista IA (Iara)
 * Painel exclusivo de proprietário/gerente. Configura a IA, testa o motor e acompanha conversas.
 */
function aiStatusBadge(status){return status==='open'?'badge-green':status==='handoff'?'badge-yellow':'badge-blue'}
function aiStatusLabel(status){return ({open:'IA atendendo',handoff:'Atendimento humano',closed:'Encerrada'})[status]||status||'Aberta'}
function aiDateTime(v){try{return new Date(v).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'})}catch(_){return '—'}}

function aiWhatsAppStatusLabel(status){return ({connected:'Conectado',connecting:'Conectando',configured:'Configuração salva',disconnected:'Desconectado',error:'Erro',not_configured:'Não configurado'})[status]||'Não configurado'}
function aiWhatsAppStatusBadge(status){return status==='connected'?'badge-green':status==='connecting'||status==='configured'?'badge-blue':status==='error'?'badge-red':'badge-yellow'}
function aiDefaultInstanceName(tenantId){return `barbeone-${String(tenantId||'').replace(/[^a-z0-9]/gi,'').slice(0,10).toLowerCase()||'cliente'}`}

function aiPlanEntitlement(){
 const plan=String(state.account?.plan||tenant()?.plan||'trial').toLowerCase();
 const billingStatus=String(tenant()?.subscriptionStatus||'trial').toLowerCase();
 const trialEndRaw=state.account?.trialEnd||tenant()?.trialEnd||null;
 const trialEnd=trialEndRaw?new Date(trialEndRaw):null;
 const trialActive=!!trialEnd&&!Number.isNaN(trialEnd.getTime())&&trialEnd.getTime()>Date.now();
 const daysLeft=trialActive?Math.max(1,Math.ceil((trialEnd.getTime()-Date.now())/86400000)):0;
 if(billingStatus==='active'){
  if(plan==='business')return {enabled:true,label:'Iara IA no WhatsApp',limit:null,tier:'business'};
  if(plan==='pro')return {enabled:true,label:'Iara Recepcionista IA',limit:null,tier:'pro'};
  return {enabled:false,label:'Iara disponível nos planos Pro e Business',limit:0,tier:plan||'start',reason:'plan_required'};
 }
 if(trialActive)return {enabled:true,label:`Teste completo · ${daysLeft} dia${daysLeft===1?'':'s'}`,limit:null,tier:'trial',trial:true,daysLeft};
 return {enabled:false,label:'Teste grátis encerrado',limit:0,tier:'trial',reason:'trial_expired',daysLeft:0};
}


async function renderAIReceptionist(){
 if(!['owner','manager'].includes(actorRole()))return routeTo('dashboard');
 const t=tenant();
 const entitlement=aiPlanEntitlement();
 $('#content').innerHTML=`<div class="page-head"><div><h2>🤖 Recepcionista IA — Iara</h2><p>Configure a atendente virtual, teste respostas usando os dados reais da barbearia e acompanhe as conversas.</p></div><div style="display:flex;gap:8px;flex-wrap:wrap"><span class="badge badge-blue">Beta</span><span class="badge ${entitlement.enabled?'badge-green':'badge-yellow'}">${esc(entitlement.label)}</span></div></div>
 <div class="panel" style="border-left:4px solid #ff8a00;margin-bottom:14px"><b>🚧 Iara em implantação — em breve</b><p class="muted small" style="margin:6px 0 0">A atendente no WhatsApp ainda não está disponível para uso. Você pode deixar as configurações prontas; avisaremos quando a conexão com o WhatsApp for liberada.</p></div> <div id="aiReceptionistBody"><div class="panel"><div class="empty"><strong>${entitlement.enabled?'Carregando Recepcionista IA...':'Iara indisponível'}</strong>${entitlement.enabled?'Buscando configurações e conversas.':entitlement.reason==='trial_expired'?'Seus 7 dias grátis terminaram. Assine Pro ou Business para continuar usando a Iara.':'Faça upgrade para o plano Pro ou Business para ativar a Recepcionista IA.'}</div></div></div>`;
 if(!entitlement.enabled){
  $('#aiReceptionistBody').innerHTML=`<div class="panel"><div class="page-head"><div><h3>🔒 Iara indisponível</h3><p class="muted">${entitlement.reason==='trial_expired'?'Seu teste grátis de 7 dias terminou. Seus dados continuam salvos. Assine um plano Pro ou Business para reativar a Iara.':'A Iara está disponível nos planos Pro e Business.'}</p></div><span class="badge badge-yellow">${entitlement.reason==='trial_expired'?'Teste encerrado':'Plano com IA necessário'}</span></div><div class="access-box"><b>Plano Pro</b><span>Iara Recepcionista IA no WhatsApp, liberada após a confirmação do pagamento.</span></div><div class="access-box" style="margin-top:10px"><b>Plano Business</b><span>Iara IA no WhatsApp, incluindo consulta, agendamento, cancelamento e remarcação, liberada após a confirmação do pagamento.</span></div><button class="btn btn-primary" id="aiUpgradePlan" style="margin-top:14px">Contratar plano</button></div>`;
  $('#aiUpgradePlan')?.addEventListener('click',()=>routeTo('planos'));
  return;
 }
 try{
  if(!CLOUD_MODE||!window.BarbeCloud?.loadAIReceptionistSettings)throw new Error('A Recepcionista IA precisa do modo nuvem do BarbeOne.');
  const [settings,conversations,whatsappChannel]=await Promise.all([window.BarbeCloud.loadAIReceptionistSettings(t.id),window.BarbeCloud.listAIConversations(t.id,30),window.BarbeCloud.loadAIWhatsAppChannel?window.BarbeCloud.loadAIWhatsAppChannel(t.id):Promise.resolve(null)]);
  const cfg=settings||{enabled:false,assistant_name:'Iara',tone:'profissional e acolhedor',welcome_message:'Olá! Sou a Iara, assistente virtual da barbearia. Como posso ajudar?',business_rules:{},auto_confirm:true,auto_book:true,handoff_enabled:true,handoff_keywords:['humano','atendente','gerente']};
  const rules=cfg.business_rules||{};
  const channel=whatsappChannel||{provider:'meta_cloud',instance_name:'',evolution_base_url:'',connected_number:t.phone||'',connection_status:'not_configured',n8n_webhook_url:'',last_error:null,metadata:{},meta_phone_number_id:'',meta_waba_id:'',meta_business_id:''};
  $('#aiReceptionistBody').innerHTML=`
   <div class="ai-kpi-grid">
    <div class="metric kpi-blue"><span class="metric-label">Seu plano</span><div class="metric-value">${entitlement.tier==='business'?'Business':entitlement.tier==='pro'?'Pro':'Teste grátis'}</div><span class="metric-foot">${entitlement.trial?'Iara liberada durante os 7 dias de teste':'Iara incluída no plano ativo'}</span></div>
    <div class="metric ${cfg.enabled?'kpi-green':''}"><span class="metric-label">Status</span><div class="metric-value">${cfg.enabled?'Ativa':'Pausada'}</div><span class="metric-foot">Atendimento automático</span></div>
    <div class="metric"><span class="metric-label">Conversas</span><div class="metric-value">${conversations.length}</div><span class="metric-foot">Últimas registradas</span></div>
    <div class="metric"><span class="metric-label">Em atendimento</span><div class="metric-value">${conversations.filter(x=>x.status==='open').length}</div><span class="metric-foot">Com a IA</span></div>
    <div class="metric"><span class="metric-label">Transferidas</span><div class="metric-value">${conversations.filter(x=>x.status==='handoff').length}</div><span class="metric-foot">Para humano</span></div>
   </div>
   ${entitlement.trial&&entitlement.daysLeft<=2?`<div class="access-banner" style="margin:0 0 14px"><div><b>⏳ Seu teste termina em ${entitlement.daysLeft} dia${entitlement.daysLeft===1?'':'s'}.</b><span>Assine o Pro ou Business para manter a Iara atendendo seus clientes sem interrupção.</span></div><button class="btn btn-primary btn-sm" id="aiTrialUpgrade">Ver planos</button></div>`:''}
   <div class="grid-2 ai-main-grid">
    <section class="panel"><div class="panel-head"><div><h3>Configuração da Iara</h3><p class="muted small">Somente proprietário e gerente podem alterar.</p></div><label class="ai-switch"><input id="aiEnabled" type="checkbox" ${cfg.enabled?'checked':''}><span></span><b>${cfg.enabled?'Ativa':'Pausada'}</b></label></div>
     <form id="aiSettingsForm" class="settings-form">
      <div class="form-grid"><label class="field">Nome da assistente<input id="aiName" maxlength="40" value="${esc(cfg.assistant_name||'Iara')}"></label><label class="field">Tom de atendimento<select id="aiTone"><option ${cfg.tone==='profissional e acolhedor'?'selected':''}>profissional e acolhedor</option><option ${cfg.tone==='objetivo e rápido'?'selected':''}>objetivo e rápido</option><option ${cfg.tone==='amigável e descontraído'?'selected':''}>amigável e descontraído</option></select></label></div>
      <label class="field">Mensagem de boas-vindas<textarea id="aiWelcome" rows="3" maxlength="500">${esc(cfg.welcome_message||'')}</textarea></label>
      <div class="form-grid"><label class="field">Tolerância de atraso (min)<input id="aiTolerance" type="number" min="0" max="60" value="${Number(rules.toleranceMinutes??t.settings?.appointmentToleranceMinutes??10)}"></label><label class="field">Antecedência mínima (min)<input id="aiLead" type="number" min="0" max="1440" value="${Number(rules.minLeadMinutes??30)}"></label></div>
      <div class="ai-options"><label class="check"><input id="aiAutoBook" type="checkbox" ${cfg.auto_book!==false?'checked':''}> Pode preparar agendamentos</label><label class="check"><input id="aiAutoConfirm" type="checkbox" ${cfg.auto_confirm!==false?'checked':''}> Confirmações automáticas</label><label class="check"><input id="aiHandoff" type="checkbox" ${cfg.handoff_enabled!==false?'checked':''}> Transferir para humano quando necessário</label></div>
      <label class="field">Palavras para chamar humano<input id="aiKeywords" value="${esc((cfg.handoff_keywords||[]).join(', '))}" placeholder="humano, atendente, gerente"></label>
      <label class="field">Regras extras da barbearia<textarea id="aiRules" rows="4" maxlength="1500" placeholder="Ex.: Não prometer encaixe sem consultar agenda. Aos domingos atendemos somente no shopping.">${esc(rules.notes||'')}</textarea></label>
      <button class="btn btn-primary" type="submit">Salvar configuração</button>
     </form>
    </section>
    <section class="panel"><div class="panel-head"><div><h3>📲 WhatsApp oficial da Meta</h3><p class="muted small">Conexão pela WhatsApp Business Platform (Cloud API). Sem QR Code e sem sessão do WhatsApp Web.</p></div><span id="aiWaStatusBadge" class="badge ${aiWhatsAppStatusBadge(channel.connection_status)}">${esc(aiWhatsAppStatusLabel(channel.connection_status))}</span></div>
     <div class="access-banner" style="margin-bottom:14px"><div><b>🛡️ Proteção do número do cliente</b><span>O BarbeOne respeita a janela de 24 horas, exige template aprovado fora da janela e bloqueia envios após opt-out.</span></div></div>
     <div class="grid-2" style="gap:12px">
      <label class="field"><span>Phone Number ID</span><input id="metaPhoneNumberId" placeholder="ID do número na Meta" value="${esc(channel.meta_phone_number_id||'')}"></label>
      <label class="field"><span>WABA ID</span><input id="metaWabaId" placeholder="WhatsApp Business Account ID" value="${esc(channel.meta_waba_id||'')}"></label>
      <label class="field"><span>Meta Business ID</span><input id="metaBusinessId" placeholder="Opcional" value="${esc(channel.meta_business_id||'')}"></label>
      <label class="field"><span>Número conectado</span><input id="metaConnectedNumber" placeholder="Ex.: 5585999999999" value="${esc(channel.connected_number||'')}"></label>
     </div>
     <label class="field" style="margin-top:12px"><span>Access Token permanente / System User</span><input id="metaAccessToken" type="password" autocomplete="off" placeholder="Cole o token da Meta"></label>
     <label class="field" style="margin-top:12px"><span>App Secret da Meta</span><input id="metaAppSecret" type="password" autocomplete="off" placeholder="Usado para validar o webhook"></label>
     <div class="row" style="gap:10px;flex-wrap:wrap;margin-top:14px">
      <button class="btn btn-primary" type="button" id="metaSaveWhatsApp">Salvar conexão oficial</button>
      <button class="btn btn-outline" type="button" id="metaRefreshWhatsApp">Atualizar status</button>
     </div>
     <div id="metaWebhookInfo" class="muted small" style="margin-top:12px">${channel.provider==='meta_cloud'?'✅ Canal configurado para Meta Cloud API.':'Depois de salvar, o BarbeOne mostrará o Webhook URL e o Verify Token para cadastrar na Meta.'}</div>
    </section>
    <section class="panel"><div class="panel-head"><div><h3>Testar a Iara</h3><p class="muted small">O teste consulta serviços, profissionais e agenda reais sem enviar nada ao WhatsApp.</p></div><span class="badge badge-green">Seguro</span></div>
     <div class="ai-chat" id="aiTestChat"><div class="ai-bubble ai-bot"><b>${esc(cfg.assistant_name||'Iara')}</b><span>${esc(cfg.welcome_message||'Olá! Como posso ajudar?')}</span></div></div>
     <form id="aiTestForm" class="ai-chat-form"><input id="aiTestInput" maxlength="1200" placeholder="Ex.: Tem horário amanhã para corte com o Tiago?" autocomplete="off"><button class="btn btn-primary" type="submit">Enviar</button></form>
     <p class="muted small" style="margin-top:8px">O teste é interno. Mensagens reais só são enviadas quando o canal do WhatsApp estiver conectado pelo servidor.</p>
    </section>
   </div>
   <section class="panel" style="margin-top:14px"><div class="panel-head"><div><h3>💬 Caixa de entrada da Iara</h3><p class="muted small">As mensagens dos clientes atendidos pela Iara ficam registradas aqui por barbearia.</p></div><button class="btn btn-outline btn-sm" id="aiRefreshConversations">Atualizar</button></div><div class="ai-inbox-toolbar"><input id="aiConversationSearch" placeholder="Buscar cliente ou telefone..." autocomplete="off"><select id="aiConversationStatus"><option value="">Todos os status</option><option value="open">IA atendendo</option><option value="handoff">Atendimento humano</option><option value="closed">Encerradas</option></select></div><div id="aiConversationList">${aiConversationRows(conversations)}</div></section>`;

  $('#aiTrialUpgrade')?.addEventListener('click',()=>routeTo('planos'));
  const collectAISettings=()=>{const keywords=$('#aiKeywords').value.split(',').map(v=>v.trim().toLowerCase()).filter(Boolean);return {enabled:$('#aiEnabled').checked,assistant_name:$('#aiName').value.trim()||'Iara',tone:$('#aiTone').value,welcome_message:$('#aiWelcome').value.trim(),auto_book:$('#aiAutoBook').checked,auto_confirm:$('#aiAutoConfirm').checked,handoff_enabled:$('#aiHandoff').checked,handoff_keywords:keywords,business_rules:{...rules,toleranceMinutes:Number($('#aiTolerance').value||10),minLeadMinutes:Number($('#aiLead').value||30),notes:$('#aiRules').value.trim()}}};
  const enabled=$('#aiEnabled');
  enabled.onchange=async()=>{
   const label=enabled.closest('.ai-switch').querySelector('b');
   const desired=enabled.checked;
   label.textContent=desired?'Ativando...':'Pausando...';
   enabled.disabled=true;
   try{
    await window.BarbeCloud.saveAIReceptionistSettings(t.id,collectAISettings());
    toast(desired?'Iara ativada para todos os clientes. 🤖':'Iara pausada para todos os clientes. ⏸️');
    renderAIReceptionist();
   }catch(err){
    enabled.checked=!desired;
    label.textContent=enabled.checked?'Ativa':'Pausada';
    toast(err?.message||'Não foi possível alterar o status da Iara.');
   }finally{enabled.disabled=false}
  };
  $('#aiSettingsForm').onsubmit=async e=>{e.preventDefault();const btn=e.currentTarget.querySelector('button[type="submit"]');btn.disabled=true;btn.textContent='Salvando...';try{await window.BarbeCloud.saveAIReceptionistSettings(t.id,collectAISettings());toast('Configuração da Iara salva.');renderAIReceptionist()}catch(err){console.error(err);toast(err?.message||'Não foi possível salvar a configuração.')}finally{btn.disabled=false;btn.textContent='Salvar configuração'}};
  const updateMetaStatus=(res={})=>{
   const ch=res.channel||res||{};
   const status=ch.connection_status||'not_configured';
   const badge=$('#aiWaStatusBadge');
   if(badge){badge.className=`badge ${aiWhatsAppStatusBadge(status)}`;badge.textContent=aiWhatsAppStatusLabel(status)}
   const info=$('#metaWebhookInfo');
   if(info&&res?.configured)info.textContent='✅ Meta Cloud API configurada. Confirme o webhook no painel da Meta e assine o campo messages.';
  };
  const metaRefresh=$('#metaRefreshWhatsApp');
  if(metaRefresh)metaRefresh.onclick=async e=>{const btn=e.currentTarget;btn.disabled=true;btn.textContent='Verificando...';try{const res=await window.BarbeCloud.loadMetaWhatsAppStatus(t.id);updateMetaStatus(res);toast(res?.configured?'Cloud API configurada.':'Cloud API ainda não configurada.')}catch(err){toast(err?.message||'Não foi possível verificar a conexão oficial.')}finally{btn.disabled=false;btn.textContent='Atualizar status'}};
  const metaSave=$('#metaSaveWhatsApp');
  if(metaSave)metaSave.onclick=async e=>{const btn=e.currentTarget;btn.disabled=true;btn.textContent='Salvando...';try{
   const res=await window.BarbeCloud.saveMetaWhatsAppConfig(t.id,{phoneNumberId:$('#metaPhoneNumberId')?.value,wabaId:$('#metaWabaId')?.value,businessId:$('#metaBusinessId')?.value,connectedNumber:$('#metaConnectedNumber')?.value,accessToken:$('#metaAccessToken')?.value,appSecret:$('#metaAppSecret')?.value});
   updateMetaStatus({configured:true,channel:{connection_status:'configured'}});
   const info=$('#metaWebhookInfo');if(info)info.innerHTML=`<b>Webhook URL:</b> ${esc(res?.webhookUrl||'')}<br><b>Verify Token:</b> ${esc(res?.verifyToken||'')}<br><span>Cadastre na Meta e assine o campo <b>messages</b>.</span>`;
   if($('#metaAccessToken'))$('#metaAccessToken').value='';if($('#metaAppSecret'))$('#metaAppSecret').value='';
   toast('Conexão oficial salva com segurança.');
  }catch(err){console.error(err);toast(err?.message||'Não foi possível salvar a Cloud API.')}finally{btn.disabled=false;btn.textContent='Salvar conexão oficial'}};

  $('#aiTestForm').onsubmit=async e=>{e.preventDefault();const input=$('#aiTestInput'),msg=input.value.trim();if(!msg)return;const chat=$('#aiTestChat'),btn=e.currentTarget.querySelector('button');chat.insertAdjacentHTML('beforeend',`<div class="ai-bubble ai-user"><b>Você</b><span>${esc(msg)}</span></div>`);input.value='';btn.disabled=true;btn.textContent='...';chat.scrollTop=chat.scrollHeight;try{const res=await window.BarbeCloud.testAIReceptionist(t.id,msg);chat.insertAdjacentHTML('beforeend',`<div class="ai-bubble ai-bot"><b>${esc(res?.assistantName||cfg.assistant_name||'Iara')}</b><span>${esc(res?.reply||'Não consegui responder agora.')}</span></div>`)}catch(err){chat.insertAdjacentHTML('beforeend',`<div class="ai-bubble ai-error"><b>Falha no teste</b><span>${esc(err?.message||'Não foi possível falar com a Iara.')}</span></div>`)}finally{btn.disabled=false;btn.textContent='Enviar';chat.scrollTop=chat.scrollHeight}};
  let aiInboxRows=conversations;
  const renderInbox=()=>{const q=String($('#aiConversationSearch')?.value||'').trim().toLowerCase(),st=String($('#aiConversationStatus')?.value||'');const filtered=aiInboxRows.filter(c=>(!st||c.status===st)&&(!q||String(c.client_name||'').toLowerCase().includes(q)||String(c.client_phone||c.external_contact_id||'').toLowerCase().includes(q)));$('#aiConversationList').innerHTML=aiConversationRows(filtered)};
  $('#aiRefreshConversations').onclick=async()=>{try{aiInboxRows=await window.BarbeCloud.listAIConversations(t.id,50);renderInbox();toast('Conversas atualizadas.')}catch(err){toast(err?.message||'Não foi possível atualizar as conversas.')}};
  $('#aiConversationSearch').oninput=renderInbox;$('#aiConversationStatus').onchange=renderInbox;
  $('#aiConversationList').onclick=async e=>{
   const returnBtn=e.target.closest('[data-ai-return]');
   if(returnBtn){
    if(!confirm('Devolver esta conversa para a Iara? A próxima mensagem do cliente voltará a ser respondida automaticamente.'))return;
    returnBtn.disabled=true;returnBtn.textContent='Liberando...';
    try{
     await window.BarbeCloud.setAIConversationStatus(t.id,returnBtn.dataset.aiReturn,'open');
     aiInboxRows=await window.BarbeCloud.listAIConversations(t.id,50);
     renderInbox();
     toast(cfg.enabled?'Conversa devolvida para a Iara. 🤖':'Conversa devolvida para a Iara, mas o atendimento automático está pausado. Ative a Iara para ela responder. ⏸️');
    }catch(err){toast(err?.message||'Não foi possível devolver para a Iara.')}
    return;
   }
   const b=e.target.closest('[data-ai-conversation]');
   if(b)openAIConversation(b.dataset.aiConversation,cfg.assistant_name||'Iara');
  };
 }catch(err){console.error('BarbeOne AI panel:',err);$('#aiReceptionistBody').innerHTML=`<div class="panel"><div class="empty"><strong>Recepcionista IA indisponível</strong>${esc(err?.message||'Não foi possível carregar este módulo.')}</div></div>`}
}

function aiConversationRows(rows){return rows.length?`<div class="table-wrap"><table class="table"><thead><tr><th>Cliente</th><th>Canal</th><th>Status</th><th>Última mensagem</th><th>Ações</th></tr></thead><tbody>${rows.map(c=>`<tr><td><b>${esc(c.client_name||c.client_phone||c.external_contact_id||'Cliente')}</b>${c.client_phone?`<br><span class="muted small">${esc(c.client_phone)}</span>`:''}</td><td>${esc(c.channel||'whatsapp')}</td><td><span class="badge ${aiStatusBadge(c.status)}">${esc(aiStatusLabel(c.status))}</span></td><td>${esc(aiDateTime(c.last_message_at))}</td><td><div class="actions"><button class="btn btn-ghost btn-sm" data-ai-conversation="${esc(c.id)}">Abrir</button>${c.status==='handoff'?`<button class="btn btn-primary btn-sm" data-ai-return="${esc(c.id)}">🤖 Devolver para Iara</button>`:''}</div></td></tr>`).join('')}</tbody></table></div>`:`<div class="empty"><strong>Nenhuma conversa ainda</strong>Quando a Iara começar a atender, as conversas aparecerão aqui.</div>`}

async function openAIConversation(id,assistantName='Iara'){try{
 const [rows,conversations]=await Promise.all([window.BarbeCloud.listAIMessages(tenant().id,id,120),window.BarbeCloud.listAIConversations(tenant().id,100)]);
 const conv=conversations.find(c=>c.id===id);
 openModal(`<div class="page-head"><div><h2>Conversa da Recepcionista IA</h2><p>Histórico completo do atendimento.</p></div>${conv?.status==='handoff'?`<button class="btn btn-primary" id="aiReturnFromModal">🤖 Devolver para Iara</button>`:''}</div><div class="ai-chat ai-chat-modal">${rows.length?rows.map(m=>`<div class="ai-bubble ${m.sender_type==='client'?'ai-user':m.sender_type==='ai'?'ai-bot':'ai-human'}"><b>${m.sender_type==='client'?'Cliente':m.sender_type==='ai'?esc(assistantName):m.sender_type==='human'?'Atendente':'Sistema'}</b><span>${esc(m.body||'')}</span><small>${esc(aiDateTime(m.created_at))}</small></div>`).join(''):'<div class="empty">Sem mensagens.</div>'}</div>`);
 $('#aiReturnFromModal')?.addEventListener('click',async()=>{try{await window.BarbeCloud.setAIConversationStatus(tenant().id,id,'open');closeModal();toast(cfg?.enabled?'Conversa devolvida para a Iara. 🤖':'Conversa devolvida, mas a Iara está pausada no geral. Ative a Iara para responder. ⏸️');renderAIReceptionist()}catch(err){toast(err?.message||'Não foi possível devolver para a Iara.')}})
}catch(err){toast(err?.message||'Não foi possível abrir a conversa.')}}
