const BKP_AMEN=['Wi-Fi','Estacionamento','Acessibilidade','Atende crianças','Ar-condicionado','Café / bebidas','TV / games'];
const BKP_PAY=['Dinheiro','Pix','Cartão de crédito','Cartão de débito'];
const BKP_GAL_MAX=12;
function bkpGalleryList(){const g=tenant()?.settings?.bookingPage?.gallery;return Array.isArray(g)?g.filter(x=>x&&x.url).slice(0,BKP_GAL_MAX):[]}
function bkpResizePhoto(file){return new Promise((res,rej)=>{if(!/^image\/(jpeg|png|webp)$/.test(file.type))return rej(new Error('Use fotos JPG, PNG ou WEBP.'));if(file.size>15*1024*1024)return rej(new Error('Foto muito grande (máximo 15 MB).'));const r=new FileReader();r.onerror=()=>rej(new Error('Não foi possível ler a foto.'));r.onload=()=>{const img=new Image();img.onerror=()=>rej(new Error('Arquivo de imagem inválido.'));img.onload=()=>{const s=Math.min(1,1600/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);c.toBlob(b=>b?res(b):rej(new Error('Não foi possível preparar a foto.')),'image/jpeg',.82)};img.src=r.result};r.readAsDataURL(file)})}
async function bkpGallerySave(list){const t=tenant();t.settings.bookingPage={...(t.settings.bookingPage||{}),gallery:list};if(CLOUD_MODE)await syncAccountNow();else saveAccount()}
function bkpGalleryRestore(old){const t=tenant();t.settings.bookingPage={...(t.settings.bookingPage||{}),gallery:old}}
function bkpGalleryRender(){
 const box=$('#bkpGallery');if(!box)return;const list=bkpGalleryList(),own=isOwner();
 box.innerHTML=list.length?list.map((g,i)=>`<div class="bkp-gal-item"><img src="${esc(g.url)}" alt="Foto ${i+1}" loading="lazy">${i===0?'<em>Capa</em>':''}${own?`<div class="bkp-gal-tools">${i>0?`<button type="button" data-gal-cover="${i}" title="Usar como capa">★</button>`:''}<button type="button" data-gal-del="${i}" title="Tirar da galeria">✕</button></div>`:''}</div>`).join(''):'<div class="bkp-gal-empty">Nenhuma foto ainda. Adicione fotos do ambiente, dos cortes e da fachada.</div>';
 $$('[data-gal-del]').forEach(b=>b.onclick=async()=>{
  if(!confirm('Tirar esta foto da galeria?'))return;
  const old=bkpGalleryList(),i=Number(b.dataset.galDel),g=old[i],next=old.filter((_,k)=>k!==i);
  try{await bkpGallerySave(next);bkpGalleryRender();if(window.BarbeCloud?.removeGalleryPhoto&&g?.path)window.BarbeCloud.removeGalleryPhoto(g.path).catch(err=>console.warn('BarbeOne galeria arquivo:',err));toast('Foto tirada da galeria.')}
  catch(err){bkpGalleryRestore(old);bkpGalleryRender();toast(err?.message||'Não foi possível alterar a galeria.')}
 });
 $$('[data-gal-cover]').forEach(b=>b.onclick=async()=>{
  const old=bkpGalleryList(),i=Number(b.dataset.galCover),next=[old[i],...old.filter((_,k)=>k!==i)];
  try{await bkpGallerySave(next);bkpGalleryRender();toast('Capa alterada.')}
  catch(err){bkpGalleryRestore(old);bkpGalleryRender();toast(err?.message||'Não foi possível alterar a capa.')}
 });
}
function bkpGalleryBind(){
 bkpGalleryRender();const inp=$('#bkpGalInput');if(!inp)return;
 inp.onchange=async()=>{
  const files=[...inp.files];inp.value='';if(!files.length)return;
  const t=tenant(),old=bkpGalleryList(),room=BKP_GAL_MAX-old.length;
  if(room<=0)return toast(`A galeria aceita até ${BKP_GAL_MAX} fotos. Tire alguma para adicionar.`);
  if(!window.BarbeCloud?.uploadGalleryPhoto)return toast('Envio de fotos indisponível. Entre novamente e tente de novo.');
  const pick=files.slice(0,room),added=[],st=$('#bkpGalStatus');let fail='';
  for(let i=0;i<pick.length;i++){if(st)st.textContent=`Enviando ${i+1} de ${pick.length}...`;try{const blob=await bkpResizePhoto(pick[i]);added.push(await window.BarbeCloud.uploadGalleryPhoto(t.id,blob))}catch(err){console.error('BarbeOne galeria:',err);fail=err?.message||'Falha ao enviar uma foto.'}}
  if(st)st.textContent='';
  if(added.length){try{await bkpGallerySave([...old,...added]);toast(`${added.length} foto(s) adicionada(s) à galeria.${files.length>room?` Limite de ${BKP_GAL_MAX} fotos.`:''}`)}catch(err){bkpGalleryRestore(old);toast(err?.message||'Não foi possível salvar a galeria.')}}
  bkpGalleryRender();if(fail)toast(fail);
 };
}
/**
 * BarbeOne — Configurações da Conta & Inicialização
 * Tela de configurações (empresa, identidade visual, senha) e a chamada final boot() que inicia o sistema. ESTE ARQUIVO DEVE SER SEMPRE O ÚLTIMO A CARREGAR.
 * Parte do app.js original (V4.8.10), dividido por assunto para facilitar manutenção.
 */
function renderSettings(){
 if(!['owner'].includes(actorRole()))return routeTo('dashboard');
 const t=tenant(),branding=normalizeBranding();const existingLogoPath=branding.logoPath||'';let draftLogo=brandLogoSrc(branding),draftLogoUrl=branding.logoUrl||'',draftLogoPath=branding.logoPath||'',draftLogoDataUrl=branding.logoDataUrl||'',pendingLogoBlob=null,pendingLogoPreview='',removeLogoRequested=false;
 const a=actor();
 const billingStatus=String(t.subscriptionStatus||'trial').toLowerCase();
 const activePlan=billingStatus==='active'&&state.account.plan!=='trial'?state.account.plan:'trial';
 const pendingPlan=t.pendingPlan||'';
 const planNames={trial:'Teste gratuito',start:'Start',pro:'Pro',business:'Business'};
 const planPrices={start:49.99,pro:89.99,business:129.99};
 const displayPlan=activePlan!=='trial'?activePlan:(pendingPlan||'trial');
 const planValue=planPrices[displayPlan]||0;
 const endDate=t.subscriptionCurrentPeriodEnd?new Date(t.subscriptionCurrentPeriodEnd):new Date(state.account.trialEnd);
 const endLabel=!Number.isNaN(endDate.getTime())?endDate.toLocaleDateString('pt-BR'):'—';
 const statusMap={trial:'Teste gratuito',active:'Ativo',blocked:'Bloqueado',past_due:'Pagamento pendente',cancelled:'Cancelado'};
 const statusText=statusMap[billingStatus]||billingStatus;
 const statusClass=billingStatus==='active'?'badge-green':billingStatus==='trial'?'badge-blue':billingStatus==='past_due'?'badge-yellow':'badge-red';
 const paymentText=billingStatus==='active'?'Confirmado pelo Mercado Pago':billingStatus==='trial'?'Sem cobrança durante o teste':'Aguardando regularização';
 const planHeadline=billingStatus==='active'?'PRÓXIMA COBRANÇA / VENCIMENTO':billingStatus==='trial'?'SEU TESTE GRATUITO TERMINA EM':'STATUS DA ASSINATURA';
 const planDate=billingStatus==='active'||billingStatus==='trial'?endLabel:statusText;
 const bookingLink=onlineBookingLink();const bkp=(t.settings&&t.settings.bookingPage)||{};

 $('#content').innerHTML=`
 <div class="account-config-shell">
  <div class="account-tabs" role="tablist" aria-label="Configuração da conta">
   <button class="account-tab active" type="button" data-settings-tab="conta">Conta</button>
   <button class="account-tab" type="button" data-settings-tab="empresa">Empresa</button>
   <button class="account-tab" type="button" data-settings-tab="identidade">Identidade visual</button>
   <button class="account-tab" type="button" data-settings-tab="operacao">Operação</button>
   <button class="account-tab" type="button" data-settings-tab="senha">Alterar senha</button>
   <button class="account-tab" type="button" data-settings-tab="documentos">Documentos e suporte</button>
  </div>

  <section class="account-pane active" data-settings-pane="conta">
   <div class="account-card">
    <div class="account-card-head">
     <div><span class="account-eyebrow">INFORMAÇÕES DA CONTA</span><h2>${planHeadline}: <strong>${esc(planDate)}</strong></h2><p>Veja o plano, cobrança e situação atual da sua conta BarbeOne.</p></div>
     <div class="account-plan-actions">
      <button class="btn btn-outline" type="button" id="accountChangePlan">${billingStatus==='active'?'Trocar plano':'Escolher plano'}</button>
      <button class="btn btn-primary" type="button" id="accountManagePlan">Gerenciar assinatura</button>
     </div>
    </div>

    <div class="account-summary-grid">
     <div><span>Plano atual</span><b>${esc(planNames[activePlan]||activePlan)}</b>${pendingPlan&&billingStatus!=='active'?`<small>Plano escolhido: ${esc(planNames[pendingPlan]||pendingPlan)} · aguardando pagamento</small>`:''}</div>
     <div><span>Status</span><b><span class="badge ${statusClass}">${esc(statusText)}</span></b></div>
     <div><span>Valor mensal</span><b>${displayPlan==='trial'?'R$ 0,00':fmtBRL(planValue)}</b><small>${billingStatus==='trial'?'Durante o teste gratuito':'Cobrança recorrente'}</small></div>
     <div><span>Conta</span><b>${esc(a.email||'E-mail não informado')}</b><small>Proprietário</small></div>
    </div>

    <div class="account-table-head">
     <div><label>Resultados por página <select disabled><option>10</option></select></label></div>
     <label class="account-search">Pesquisar<input type="search" id="accountBillingSearch" placeholder="Plano ou status"></label>
    </div>
    <div class="account-table-wrap">
     <table class="account-table">
      <thead><tr><th>Plano</th><th>Periodicidade</th><th>Valor</th><th>Vencimento</th><th>Pagamento</th><th>Status</th></tr></thead>
      <tbody id="accountBillingRows">
       <tr data-billing-row="${esc((planNames[displayPlan]||displayPlan)+' '+statusText)}">
        <td><b>BarbeOne ${esc(planNames[displayPlan]||displayPlan)}</b>${pendingPlan&&billingStatus!=='active'?'<small>Aguardando confirmação do checkout</small>':''}</td>
        <td>Mensal</td>
        <td>${displayPlan==='trial'?'R$ 0,00':fmtBRL(planValue)}</td>
        <td>${esc(endLabel)}</td>
        <td>${esc(paymentText)}</td>
        <td><span class="badge ${statusClass}">${esc(statusText)}</span></td>
       </tr>
      </tbody>
     </table>
    </div>
    <div class="account-note"><span>ℹ</span><div><b>Pagamento seguro</b><p>O BarbeOne não armazena dados completos de cartão. Checkout e recorrência são processados pelo Mercado Pago.</p></div></div>
   </div>
  </section>

  <section class="account-pane" data-settings-pane="empresa">
   <div class="panel account-section-panel"><div class="panel-head"><div><h3>Dados da empresa</h3><p class="muted small">Informações principais da barbearia.</p></div></div>
    <form id="companyForm" class="settings-form">
     <label class="field">Nome<input id="setName" value="${esc(t.name)}"></label>
     <label class="field">WhatsApp<input id="setPhone" value="${esc(t.phone)}"></label>
     <label class="field">Endereço<input id="setAddress" value="${esc(t.address)}"></label>
     <div class="split"><label class="field">Cidade<input id="setCity" value="${esc(t.city)}"></label><label class="field">Estado<input id="setState" maxlength="2" value="${esc(t.state)}"></label></div>
     <button class="btn btn-primary">Salvar dados</button>
    </form>
   </div>
  </section>

  <section class="account-pane" data-settings-pane="identidade">
   <div class="panel account-section-panel">
    <div class="panel-head"><div><h3>Identidade visual da barbearia</h3><p class="muted small" style="margin:5px 0 0">Personalize somente a área interna da sua empresa. Outros clientes do BarbeOne não são afetados.</p></div><span class="badge badge-blue">Somente proprietário</span></div>
    <form id="brandingForm" class="settings-form">
     <div class="branding-auto-note"><b>Personalização automática</b><span>Ao salvar, a logo, o nome e as cores passam a valer em todo o painel, inclusive Agenda, menus, botões, calendários, comandas e relatórios.</span></div>
     <div class="brand-preview-card" id="brandPreview" style="--preview-primary:${esc(branding.primaryColor)};--preview-secondary:${esc(branding.secondaryColor)}">
      <div class="brand-preview-logo-wrap"><img id="brandPreviewLogo" class="brand-preview-logo ${brandLogoSrc(branding)?'':'hidden'}" ${brandLogoSrc(branding)?`src="${esc(brandLogoSrc(branding))}"`:''} alt="Prévia da logo"><span id="brandPreviewMark" class="brand-preview-mark ${brandLogoSrc(branding)?'hidden':''}">${esc(brandInitials(branding.displayName||t.name||'BarbeOne'))}</span></div>
      <div class="brand-preview-copy"><b id="brandPreviewName">${esc(branding.displayName||t.name||'Minha barbearia')}</b><span>Prévia da identidade visual no painel</span></div>
     </div>
     <div class="branding-controls">
      <label class="field full">Nome exibido no painel<input id="brandDisplayName" maxlength="60" value="${esc(branding.displayName||t.name||'')}" placeholder="Ex.: Barbearia Seu Elizes"></label>
      <label class="field">Cor principal<div class="color-field-row"><input id="brandPrimary" type="color" value="${esc(branding.primaryColor)}"><input id="brandPrimaryText" type="text" maxlength="7" value="${esc(branding.primaryColor)}" aria-label="Código da cor principal"></div></label>
      <label class="field">Cor secundária<div class="color-field-row"><input id="brandSecondary" type="color" value="${esc(branding.secondaryColor)}"><input id="brandSecondaryText" type="text" maxlength="7" value="${esc(branding.secondaryColor)}" aria-label="Código da cor secundária"></div></label>
      <div class="field full"><span>Paletas rápidas</span><div class="theme-swatches"><button type="button" class="theme-swatch" data-theme="#1473ff,#0d5ed7" title="Azul BarbeOne" style="background:linear-gradient(135deg,#1473ff,#0d5ed7)"></button><button type="button" class="theme-swatch" data-theme="#f28c18,#b95c00" title="Laranja" style="background:linear-gradient(135deg,#f28c18,#b95c00)"></button><button type="button" class="theme-swatch" data-theme="#d4a72c,#7b5b00" title="Dourado" style="background:linear-gradient(135deg,#d4a72c,#7b5b00)"></button><button type="button" class="theme-swatch" data-theme="#16a085,#0c6b59" title="Verde" style="background:linear-gradient(135deg,#16a085,#0c6b59)"></button><button type="button" class="theme-swatch" data-theme="#8b5cf6,#5b21b6" title="Roxo" style="background:linear-gradient(135deg,#8b5cf6,#5b21b6)"></button><button type="button" class="theme-swatch" data-theme="#ef4444,#991b1b" title="Vermelho" style="background:linear-gradient(135deg,#ef4444,#991b1b)"></button></div></div>
      <div class="field full"><span>Logo da barbearia</span><div class="branding-logo-actions"><input id="brandLogoFile" class="branding-native-file" type="file" accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp"><button class="btn btn-ghost btn-sm" id="removeBrandLogo" type="button">Remover logo</button><span id="brandLogoFileName" class="branding-file-name">${brandLogoSrc(branding)?'Logo salva no perfil':'Nenhuma imagem selecionada'}</span></div><span class="branding-note">Clique em Escolher imagem no próprio campo acima. O navegador abre a biblioteca/arquivos do aparelho. Depois de escolher, a logo é enviada e salva automaticamente no perfil da barbearia.</span></div>
     </div>
     <div class="branding-actions"><button class="btn btn-primary" type="submit">Salvar personalização</button><button class="btn btn-outline" id="resetBranding" type="button">Restaurar padrão BarbeOne</button></div>
    </form>
   </div>
  </section>

  <section class="account-pane" data-settings-pane="operacao">
   <div class="panel account-section-panel"><div class="panel-head"><div><h3>Operação</h3><p class="muted small">Horários, metas e regras do dia a dia.</p></div></div>
    <form id="opsForm" class="settings-form">
     <div class="split"><label class="field">Abertura<input id="setOpen" type="time" value="${t.openTime}"></label><label class="field">Fechamento<input id="setClose" type="time" value="${t.closeTime}"></label></div>
     <label class="field">Meta mensal<input id="setGoal" type="number" value="${t.monthlyGoal}"></label>
     <label class="field">Comissão padrão (%)<input id="setComm" type="number" min="0" max="100" value="${t.settings.commissionDefault}"></label>
     <label class="field">Tolerância de atraso (min)<input id="setTolerance" type="number" min="0" max="60" value="${Number(t.settings.appointmentToleranceMinutes??10)}"></label>
     <div class="field full online-booking-settings">
      <span>Agendamento online pelo link</span>
      <label class="check online-booking-toggle"><input id="setOnline" type="checkbox" ${t.settings?.allowOnlineBooking?'checked':''}> Permitir que clientes agendem sozinhos pelo link público</label>
      <div class="online-booking-link-row"><input id="setBookingLink" value="${esc(bookingLink)}" readonly aria-label="Link público de agendamento"><button class="btn btn-outline" type="button" id="copyBookingLink">Copiar link</button><a class="btn btn-ghost" id="openBookingLink" href="${esc(bookingLink)}" target="_blank" rel="noopener">Abrir</a></div>
      <span class="muted small">O cliente escolhe barbeiro, serviço, data, horário e pode escrever uma observação. Ao confirmar, o horário entra na agenda do profissional em tempo real.</span>
     </div>
     <div class="field full online-booking-settings bkp-settings">
      <span>Página de agendamento (o que o cliente vê no link)</span>
      <label class="field">Sobre a barbearia<textarea id="bkpAbout" rows="3" maxlength="1200" placeholder="Ex.: Há mais de 10 anos transformando cortes em experiências.">${esc(bkp.about||'')}</textarea></label>
      <div class="split"><label class="field">Instagram<input id="bkpIg" maxlength="60" placeholder="@suabarbearia" value="${esc(bkp.instagram||'')}"></label><label class="field">WhatsApp da barbearia<input id="bkpWa" maxlength="30" placeholder="(85) 99999-9999" value="${esc(bkp.whatsapp||t.phone||'')}"></label></div>
      <span class="muted small">Comodidades</span>
      <div class="bkp-checks">${BKP_AMEN.map(a=>`<label class="check"><input type="checkbox" data-bkp-amen value="${esc(a)}" ${(bkp.amenities||[]).includes(a)?'checked':''}> ${esc(a)}</label>`).join('')}</div>
      <span class="muted small">Formas de pagamento</span>
      <div class="bkp-checks">${BKP_PAY.map(a=>`<label class="check"><input type="checkbox" data-bkp-pay value="${esc(a)}" ${(bkp.payments||[]).includes(a)?'checked':''}> ${esc(a)}</label>`).join('')}</div>
      <span class="muted small">Galeria de fotos (até ${BKP_GAL_MAX}) — a primeira foto é a capa</span>
      <div class="bkp-gallery" id="bkpGallery"></div>
      ${isOwner()?`<div class="bkp-gal-actions"><label class="btn btn-outline btn-sm bkp-gal-add">+ Adicionar fotos<input id="bkpGalInput" type="file" accept="image/jpeg,image/png,image/webp" multiple hidden></label><span class="muted small" id="bkpGalStatus"></span></div>`:'<span class="muted small">Somente o proprietário pode alterar a galeria.</span>'}
      <span class="muted small">A logo, as fotos dos serviços e dos profissionais, as categorias e o horário de trabalho de cada profissional também aparecem na página.</span>
     </div>
     <button class="btn btn-primary">Salvar operação</button>
    </form>
   </div>
  </section>

  <section class="account-pane" data-settings-pane="senha">
   <div class="panel account-section-panel account-security-card">
    <div class="panel-head"><div><h3>Alterar senha</h3><p class="muted small">Atualize a senha do proprietário logado.</p></div><span class="badge ${CLOUD_MODE?'badge-green':'badge-yellow'}">${CLOUD_MODE?'Conta protegida':'Modo local'}</span></div>
    <form id="ownerPasswordForm" class="settings-form account-password-form">
     <label class="field">Nova senha<input id="ownerNewPassword" type="password" minlength="8" autocomplete="new-password" placeholder="Mínimo de 8 caracteres"></label>
     <label class="field">Confirmar nova senha<input id="ownerConfirmPassword" type="password" minlength="8" autocomplete="new-password" placeholder="Digite novamente"></label>
     <label class="check"><input id="ownerShowPassword" type="checkbox"> Mostrar senha</label>
     <button class="btn btn-primary" type="submit">Alterar senha</button>
    </form>
    <div class="account-divider"></div>
    <div class="panel-head"><div><h3>Segurança e dados</h3><p class="muted small">${CLOUD_MODE?'Autenticação online e isolamento por barbearia estão ativos. Os dados operacionais são sincronizados com o Supabase e protegidos por RLS.':'Modo local ativo neste navegador.'}</p></div></div>
    <button class="btn btn-danger btn-sm" id="clearDemo">${CLOUD_MODE?'Sair e limpar cache deste navegador':'Limpar meus dados deste navegador'}</button>
   </div>
  </section>

  <section class="account-pane" data-settings-pane="documentos">
   <div class="panel account-section-panel"><div class="panel-head"><div><h3>Documentos e suporte</h3><p class="muted small">Contrato, privacidade e atendimento BarbeOne.</p></div></div>
    <div class="support-legal-actions"><a class="btn btn-outline" href="termos.html" target="_blank" rel="noopener">Termos de Uso / Contrato</a><a class="btn btn-outline" href="privacidade.html" target="_blank" rel="noopener">Política de Privacidade</a><a class="btn btn-outline" href="tratamento-dados.html" target="_blank" rel="noopener">Tratamento de dados (DPA)</a><button class="btn btn-outline" type="button" id="exportAccountData">Exportar meus dados</button><button class="btn btn-outline" type="button" id="privacyRequest">Privacidade / exclusão</button><button class="btn btn-primary" type="button" id="openSupportFromSettings">Abrir suporte</button><a class="btn btn-whatsapp" href="https://wa.me/5585920100589?text=Quero%20suporte%20t%C3%A9cnico%20do%20BarbeOne" target="_blank" rel="noopener noreferrer"><span class="whatsapp-icon" aria-hidden="true">☎</span> WhatsApp</a></div>
   </div>
  </section>
 </div>`;

 const switchSettingsTab=(name)=>{
  $$('.account-tab',$('#content')).forEach(btn=>btn.classList.toggle('active',btn.dataset.settingsTab===name));
  $$('[data-settings-pane]',$('#content')).forEach(p=>p.classList.toggle('active',p.dataset.settingsPane===name));
 };
 $$('.account-tab',$('#content')).forEach(btn=>btn.onclick=()=>switchSettingsTab(btn.dataset.settingsTab));
 $('#accountChangePlan')?.addEventListener('click',()=>routeTo('planos'));
 $('#accountManagePlan')?.addEventListener('click',()=>routeTo('planos'));
 $('#accountBillingSearch')?.addEventListener('input',e=>{
  const q=String(e.target.value||'').trim().toLowerCase();
  $$('[data-billing-row]',$('#accountBillingRows')).forEach(row=>row.style.display=!q||String(row.dataset.billingRow||'').toLowerCase().includes(q)?'':'none');
 });
 $('#exportAccountData')?.addEventListener('click',()=>{
  const exportedAt=new Date().toISOString();
  const payload={format:'BarbeOne account export',version:'1.0',exportedAt,account:{id:state.account?.id||null,name:state.account?.name||'',email:state.account?.email||'',plan:state.account?.plan||'trial',tenant:state.account?.tenant||null}};
  const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json;charset=utf-8'});
  const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=`barbeone-export-${todayISO()}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Exportação preparada. Guarde o arquivo em local seguro.');
 });
 $('#privacyRequest')?.addEventListener('click',()=>{
  const cfg=window.BARBEONE_LEGAL||{};const email=String(cfg.privacyEmail||cfg.supportEmail||'').trim();
  const subject=encodeURIComponent('Solicitação de privacidade / LGPD — BarbeOne');
  const body=encodeURIComponent(`Olá, solicito atendimento de privacidade para a conta ${a.email||''}. Motivo: [descrever acesso, correção, exportação, exclusão ou outra solicitação].`);
  if(email){location.href=`mailto:${email}?subject=${subject}&body=${body}`;return}
  const wa=String(cfg.supportWhatsApp||'').replace(/\D/g,'');if(wa){window.open(`https://wa.me/${wa}?text=${body}`,'_blank','noopener');return}
  routeTo('suporte');
 });

 const preview=()=>{
  const name=($('#brandDisplayName').value||t.name||'Minha barbearia').trim(),p=isHexColor($('#brandPrimaryText').value)?$('#brandPrimaryText').value:$('#brandPrimary').value,s=isHexColor($('#brandSecondaryText').value)?$('#brandSecondaryText').value:$('#brandSecondary').value;
  $('#brandPreview').style.setProperty('--preview-primary',p);$('#brandPreview').style.setProperty('--preview-secondary',s);$('#brandPreviewName').textContent=name||'Minha barbearia';$('#brandPreviewMark').textContent=brandInitials(name);
  [$('#appView'),$('#modal'),$('#toast')].filter(Boolean).forEach(el=>{el.style.setProperty('--blue',p);el.style.setProperty('--blue2',s)});
  if(draftLogo){$('#brandPreviewLogo').src=draftLogo;$('#brandPreviewLogo').classList.remove('hidden');$('#brandPreviewMark').classList.add('hidden')}else{$('#brandPreviewLogo').removeAttribute('src');$('#brandPreviewLogo').classList.add('hidden');$('#brandPreviewMark').classList.remove('hidden')}
 };
 const applyDraftTheme=()=>{const primary=$('#brandPrimaryText').value.trim().toLowerCase(),secondary=$('#brandSecondaryText').value.trim().toLowerCase();if(!isHexColor(primary)||!isHexColor(secondary))return;const current=normalizeBranding();t.settings.branding={...current,enabled:true,displayName:$('#brandDisplayName').value.trim().slice(0,60),primaryColor:primary,secondaryColor:secondary};applyTenantBranding()};
 const bindColor=(picker,text)=>{picker.oninput=()=>{text.value=picker.value;preview();applyDraftTheme()};text.oninput=()=>{const v=text.value.trim();if(isHexColor(v))picker.value=v;preview();applyDraftTheme()}};
 bindColor($('#brandPrimary'),$('#brandPrimaryText'));bindColor($('#brandSecondary'),$('#brandSecondaryText'));$('#brandDisplayName').oninput=()=>{preview();applyDraftTheme()};
 $$('.theme-swatch',$('#brandingForm')).forEach(btn=>btn.onclick=()=>{const [p,s]=btn.dataset.theme.split(',');$('#brandPrimary').value=p;$('#brandPrimaryText').value=p;$('#brandSecondary').value=s;$('#brandSecondaryText').value=s;preview();applyDraftTheme()});

 $('#brandLogoFile').onchange=async e=>{
  const file=e.target.files?.[0];if(!file)return;
  const fileName=$('#brandLogoFileName'),oldBrand=JSON.parse(JSON.stringify(normalizeBranding())),oldPath=oldBrand.logoPath||'';
  const allowed=['image/png','image/jpeg','image/webp'];
  try{
   if(!allowed.includes(String(file.type||'').toLowerCase()))throw new Error('Use uma imagem JPG, PNG ou WEBP.');
   if(file.size>5*1024*1024)throw new Error('A logo deve ter no máximo 5 MB.');
   if(fileName)fileName.textContent='Enviando e salvando...';
   if(pendingLogoPreview)URL.revokeObjectURL(pendingLogoPreview);
   pendingLogoPreview=URL.createObjectURL(file);draftLogo=pendingLogoPreview;preview();
   const preparedLogo=await optimizeLogoForUpload(file);

   let logoUrl='',logoPath='',logoDataUrl='';
   if(CLOUD_MODE){
    if(!window.BarbeCloud?.uploadBrandLogo||!window.BarbeCloud?.updateTenantProfile)throw new Error('Envio da logo ainda não está disponível.');
    const uploaded=await window.BarbeCloud.uploadBrandLogo(t.id,preparedLogo);
    logoUrl=uploaded.url;logoPath=uploaded.path;
    t.settings.branding={...normalizeBranding(),enabled:true,logoUrl,logoPath,logoDataUrl:''};
    await window.BarbeCloud.updateTenantProfile(state.account);
    if(oldPath&&oldPath!==logoPath&&window.BarbeCloud?.removeBrandLogo){try{await window.BarbeCloud.removeBrandLogo(oldPath)}catch(_){}}
    if(window.BarbeCloud?.getTenantSettings){const saved=await window.BarbeCloud.getTenantSettings(t.id);if(saved?.branding)t.settings.branding={...DEFAULT_BRANDING,...saved.branding};}
   }else{
    logoDataUrl=await new Promise((resolve,reject)=>{const r=new FileReader();r.onerror=()=>reject(new Error('Falha ao salvar a imagem.'));r.onload=()=>resolve(String(r.result||''));r.readAsDataURL(preparedLogo)});
    t.settings.branding={...normalizeBranding(),enabled:true,logoUrl:'',logoPath:'',logoDataUrl};saveAccount();
   }

   normalizeBranding();applyTenantBranding();draftLogo=brandLogoSrc(normalizeBranding());draftLogoUrl=normalizeBranding().logoUrl||'';draftLogoPath=normalizeBranding().logoPath||'';draftLogoDataUrl=normalizeBranding().logoDataUrl||'';pendingLogoBlob=null;removeLogoRequested=false;
   if(pendingLogoPreview){URL.revokeObjectURL(pendingLogoPreview);pendingLogoPreview=''}
   if(fileName)fileName.textContent='Logo salva no perfil da barbearia';
   preview();toast('Logo salva no perfil da barbearia. Ela continuará após sair, entrar novamente ou reiniciar.');
  }catch(err){console.error('BarbeOne logo upload:',err);t.settings.branding=oldBrand;normalizeBranding();applyTenantBranding();draftLogo=brandLogoSrc(oldBrand);draftLogoUrl=oldBrand.logoUrl||'';draftLogoPath=oldBrand.logoPath||'';draftLogoDataUrl=oldBrand.logoDataUrl||'';if(pendingLogoPreview){URL.revokeObjectURL(pendingLogoPreview);pendingLogoPreview=''}e.target.value='';if(fileName)fileName.textContent=brandLogoSrc(oldBrand)?'Logo salva no perfil':'Nenhuma imagem selecionada';preview();toast(err?.message||'Não foi possível enviar a logo. Verifique a internet e tente novamente.');}
 };
 $('#removeBrandLogo').onclick=async()=>{
  const previous=JSON.parse(JSON.stringify(normalizeBranding())),oldPath=previous.logoPath||'';
  if(!brandLogoSrc(previous))return toast('Não há logo para remover.');
  if(!confirm('Remover a logo salva desta barbearia?'))return;
  try{
   t.settings.branding={...previous,enabled:true,logoUrl:'',logoPath:'',logoDataUrl:''};applyTenantBranding();
   if(CLOUD_MODE&&window.BarbeCloud?.updateTenantProfile){await window.BarbeCloud.updateTenantProfile(state.account);if(oldPath&&window.BarbeCloud?.removeBrandLogo){try{await window.BarbeCloud.removeBrandLogo(oldPath)}catch(_){}}}else saveAccount();
   draftLogo='';draftLogoUrl='';draftLogoPath='';draftLogoDataUrl='';pendingLogoBlob=null;removeLogoRequested=false;$('#brandLogoFile').value='';$('#brandLogoFileName').textContent='Nenhuma imagem selecionada';preview();toast('Logo removida do perfil da barbearia.');
  }catch(err){t.settings.branding=previous;applyTenantBranding();toast(err?.message||'Não foi possível remover a logo.');}
 };
 $('#brandingForm').onsubmit=async e=>{
  e.preventDefault();
  const primary=$('#brandPrimaryText').value.trim().toLowerCase(),secondary=$('#brandSecondaryText').value.trim().toLowerCase();
  if(!isHexColor(primary)||!isHexColor(secondary))return toast('Informe cores válidas no formato #RRGGBB.');
  const previous=JSON.parse(JSON.stringify(normalizeBranding())),saveBtn=$('#brandingForm button[type="submit"]');
  if(saveBtn){saveBtn.disabled=true;saveBtn.textContent=pendingLogoBlob?'Enviando logo...':'Salvando...'}
  try{
   let logoUrl=draftLogoUrl,logoPath=draftLogoPath,logoDataUrl=draftLogoDataUrl;
   if(CLOUD_MODE&&pendingLogoBlob){
    if(!window.BarbeCloud?.uploadBrandLogo)throw new Error('Envio da logo ainda não está disponível.');
    const uploaded=await window.BarbeCloud.uploadBrandLogo(t.id,pendingLogoBlob);logoUrl=uploaded.url;logoPath=uploaded.path;logoDataUrl='';
   }else if(!CLOUD_MODE&&pendingLogoBlob){
    logoDataUrl=await new Promise((resolve,reject)=>{const r=new FileReader();r.onerror=()=>reject(new Error('Falha ao salvar a imagem.'));r.onload=()=>resolve(r.result);r.readAsDataURL(pendingLogoBlob)});logoUrl='';logoPath='';
   }
   if(removeLogoRequested){if(CLOUD_MODE&&existingLogoPath&&window.BarbeCloud?.removeBrandLogo)await window.BarbeCloud.removeBrandLogo(existingLogoPath);logoUrl='';logoPath='';logoDataUrl=''}
   t.settings.branding={enabled:true,displayName:$('#brandDisplayName').value.trim().slice(0,60),logoUrl,logoPath,logoDataUrl,primaryColor:primary,secondaryColor:secondary};
   applyTenantBranding();
   if(CLOUD_MODE&&window.BarbeCloud?.updateTenantProfile){
    await window.BarbeCloud.updateTenantProfile(state.account);
    if(window.BarbeCloud?.getTenantSettings){const saved=await window.BarbeCloud.getTenantSettings(t.id);if(saved?.branding)t.settings.branding={...DEFAULT_BRANDING,...saved.branding};}
   }else saveAccount();
   normalizeBranding();applyTenantBranding();
   pendingLogoBlob=null;removeLogoRequested=false;draftLogo=brandLogoSrc(normalizeBranding());draftLogoUrl=normalizeBranding().logoUrl||'';draftLogoPath=normalizeBranding().logoPath||'';draftLogoDataUrl=normalizeBranding().logoDataUrl||'';
   if(pendingLogoPreview){URL.revokeObjectURL(pendingLogoPreview);pendingLogoPreview=''}
   $('#brandLogoFile').value='';$('#brandLogoFileName').textContent=brandLogoSrc(normalizeBranding())?'Logo salva no perfil':'Nenhuma imagem selecionada';preview();
   toast('Personalização salva na conta. Ela continuará após sair ou reiniciar.');
  }catch(err){console.error('BarbeOne branding save:',err);t.settings.branding=previous;applyTenantBranding();toast(err?.message||'Não foi possível salvar a personalização. Tente novamente.')}
  finally{if(saveBtn){saveBtn.disabled=false;saveBtn.textContent='Salvar personalização'}}
 };
 $('#resetBranding').onclick=async()=>{if(!confirm('Restaurar a identidade visual padrão do BarbeOne para esta barbearia?'))return;const previous=JSON.parse(JSON.stringify(normalizeBranding())),oldPath=previous.logoPath||'';t.settings.branding={...DEFAULT_BRANDING};draftLogo='';draftLogoUrl='';draftLogoPath='';draftLogoDataUrl='';pendingLogoBlob=null;removeLogoRequested=false;applyTenantBranding();try{if(CLOUD_MODE&&oldPath&&window.BarbeCloud?.removeBrandLogo)await window.BarbeCloud.removeBrandLogo(oldPath);if(CLOUD_MODE&&window.BarbeCloud?.updateTenantProfile)await window.BarbeCloud.updateTenantProfile(state.account);else saveAccount();toast('Padrão BarbeOne restaurado.');renderSettings()}catch(err){console.error('BarbeOne branding reset:',err);t.settings.branding=previous;applyTenantBranding();toast(err?.message||'Não foi possível restaurar o padrão.')}};
 $('#companyForm').onsubmit=async e=>{
  e.preventDefault();
  const newName=$('#setName').value.trim();
  Object.assign(t,{name:newName,phone:$('#setPhone').value.trim(),address:$('#setAddress').value.trim(),city:$('#setCity').value.trim(),state:$('#setState').value.trim().toUpperCase()});
  const currentBrand=normalizeBranding();
  t.settings.branding={...currentBrand,displayName:newName};
  applyTenantBranding();
  try{
   if(CLOUD_MODE&&window.BarbeCloud?.updateTenantProfile){
    await window.BarbeCloud.updateTenantProfile(state.account);
    if(window.BarbeCloud?.getTenantSettings){const saved=await window.BarbeCloud.getTenantSettings(t.id);if(saved?.branding)t.settings.branding={...DEFAULT_BRANDING,...saved.branding};}
   }else saveAccount();
   normalizeBranding();applyTenantBranding();
   toast('Dados atualizados. O nome exibido da barbearia também foi sincronizado.');
  }catch(err){console.error('BarbeOne company save:',err);toast(err?.message||'Não foi possível salvar os dados da empresa.');}
 };
 $('#copyBookingLink')?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(bookingLink);toast('Link público copiado.')}catch(_){prompt('Copie o link:',bookingLink)}});
 bkpGalleryBind();
 $('#opsForm').onsubmit=async e=>{e.preventDefault();const btn=e.currentTarget.querySelector('button[type="submit"]');t.openTime=$('#setOpen').value;t.closeTime=$('#setClose').value;t.monthlyGoal=Number($('#setGoal').value||0);t.settings.commissionDefault=Number($('#setComm').value||0);t.settings.appointmentToleranceMinutes=Math.max(0,Math.min(60,Number($('#setTolerance').value||10)));t.settings.allowOnlineBooking=$('#setOnline').checked;t.settings.bookingPage={gallery:bkpGalleryList(),about:$('#bkpAbout').value.trim().slice(0,1200),instagram:$('#bkpIg').value.trim().replace(/^@/,'').slice(0,60),whatsapp:$('#bkpWa').value.trim().slice(0,30),amenities:$$('[data-bkp-amen]:checked').map(x=>x.value),payments:$$('[data-bkp-pay]:checked').map(x=>x.value)};if(btn){btn.disabled=true;btn.textContent='Salvando...'}try{if(CLOUD_MODE)await syncAccountNow();else saveAccount();toast(t.settings.allowOnlineBooking?'Agendamento online ativado. O link já pode ser compartilhado.':'Agendamento online desativado.')}catch(err){console.error('BarbeOne online booking settings:',err);toast(err?.message||'Não foi possível salvar o agendamento online.')}finally{if(btn){btn.disabled=false;btn.textContent='Salvar operação'}}};

 $('#ownerShowPassword')?.addEventListener('change',e=>{const type=e.target.checked?'text':'password';$('#ownerNewPassword').type=type;$('#ownerConfirmPassword').type=type});
 $('#ownerPasswordForm')?.addEventListener('submit',async e=>{
  e.preventDefault();
  const p=$('#ownerNewPassword').value,c=$('#ownerConfirmPassword').value,btn=e.currentTarget.querySelector('button[type="submit"]');
  if(p!==c)return toast('As senhas não conferem.');
  if(!window.BarbeCloud?.updatePassword)return toast('Alteração de senha indisponível.');
  btn.disabled=true;btn.textContent='Alterando...';
  try{await window.BarbeCloud.updatePassword(p);$('#ownerNewPassword').value='';$('#ownerConfirmPassword').value='';toast('Senha alterada com sucesso.')}
  catch(err){console.error(err);toast(err?.message||'Não foi possível alterar a senha.')}
  finally{btn.disabled=false;btn.textContent='Alterar senha'}
 });
 $('#openSupportFromSettings')?.addEventListener('click',()=>routeTo('suporte'));
 $('#clearDemo').onclick=async()=>{if(!confirm('Deseja sair com segurança deste navegador? Seus dados continuarão salvos na nuvem.'))return;try{await window.BarbeCloud.signOut()}catch(err){console.error(err)}setSession(null);location.reload()};
}

boot();
