/**
 * BarbeOne — Autenticação & Estrutura do App
 * Telas de login/cadastro/onboarding, toast/modal e a estrutura geral do painel (menu, topo, troca de tela).
 * Parte do app.js original (V4.8.10), dividido por assunto para facilitar manutenção.
 */
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._timer);t._timer=setTimeout(()=>t.classList.remove('show'),2400)}
function openModal(html){$('#modalContent').innerHTML=html;$('#modal').classList.remove('hidden')}
function closeModal(){$('#modal').classList.add('hidden');$('#modalContent').innerHTML=''}
document.addEventListener('click',e=>{const target=e.target instanceof Element?e.target:null;if(target?.closest('[data-close-modal]'))closeModal()});

async function startCloudSession(user){
 let acc=await window.BarbeCloud.loadAccount(user);
 if(!acc){
  if(user?.user_metadata?.barbeone_account_type==='owner'){
   await window.BarbeCloud.ensureOwnerTenant(user.user_metadata?.full_name||'');
   acc=await window.BarbeCloud.loadAccount(user);
  }else throw new Error('Este acesso ainda não foi vinculado a uma barbearia. Peça ao proprietário para recriar o acesso.');
 }
 state.account=acc;state.tenant=acc.tenant;
 const m=acc.cloudMember||{role:'owner',professionalId:null};
 setSession({accountId:acc.id,userType:m.role==='owner'?'owner':'staff',professionalId:m.professionalId||null,cloud:true});
 ensureTenantData();state.actor=currentActor();
 if(m.role!=='owner'&&!state.actor)throw new Error('O profissional vinculado a este login não foi encontrado.');
 if(!acc.onboarded&&m.role==='owner')showOnboarding();
 else if(!acc.onboarded){await window.BarbeCloud.signOut();setSession(null);throw new Error('A barbearia ainda não concluiu a configuração inicial.');}
 else showApp();
}

async function boot(){
 bindAuth();
 if(!CLOUD_MODE){
  showAuth();
  document.querySelectorAll('#authView form input, #authView form button').forEach(el=>{if('disabled' in el)el.disabled=true});
  return toast('Conexão segura indisponível. O acesso foi bloqueado; tente novamente em instantes.');
 }
 try{
  const recovery=await window.BarbeCloud.preparePasswordRecovery?.();
  if(recovery?.requested){
   if(recovery.session)return showNewPasswordForm();
   showAuth('login');
   openModal(`<h2>Link inválido ou expirado</h2><p>Solicite um novo e-mail para criar sua senha. Use o link da mensagem mais recente.</p><button class="btn btn-primary full" id="requestNewRecovery">Enviar novo link</button>`);
   $('#requestNewRecovery').onclick=()=>$('#forgotPassword').click();
   return;
  }
  const cs=await window.BarbeCloud.authSession();
  if(!cs){
   if(document.body?.dataset?.page==='auth'){const mode=new URLSearchParams(location.search||'').get('mode')||'login';return showAuth(mode)}
   return showLanding();
  }
  await startCloudSession(cs.user);
  const qp=new URLSearchParams(location.search||'');
  if(qp.get('mercadopago')==='retorno'&&isOwner()){
    try{await window.BarbeCloud.manageSubscription('get')}catch(err){console.warn('BarbeOne retorno Mercado Pago:',err)}
    routeTo('planos');
    if(location.protocol.startsWith('http'))history.replaceState({},document.title,location.pathname);
  }
 }catch(err){console.error(err);toast(err.message||'Não foi possível abrir sua conta online.');showLanding()}
}
function showNewPasswordForm(){
 showAuth('login');
 openModal(`<h2>Criar nova senha</h2><p class="muted small">Digite uma senha nova para sua conta do BarbeOne.</p><form id="newPasswordForm" class="modal-form"><label class="field full">Nova senha<input id="newPassword" type="password" autocomplete="new-password" minlength="8" required placeholder="Mínimo de 8 caracteres"></label><label class="field full">Confirmar nova senha<input id="confirmNewPassword" type="password" autocomplete="new-password" minlength="8" required placeholder="Digite novamente"></label><button class="btn btn-primary full" id="saveNewPassword">Salvar nova senha</button></form>`);
 $('#newPasswordForm').onsubmit=async ev=>{ev.preventDefault();const password=$('#newPassword').value,confirmPassword=$('#confirmNewPassword').value,button=$('#saveNewPassword');if(!strongPassword(password))return toast('Use pelo menos 8 caracteres.');if(password!==confirmPassword)return toast('As senhas não são iguais.');button.disabled=true;button.textContent='Salvando...';try{await window.BarbeCloud.updatePassword(password);await window.BarbeCloud.signOut();closeModal();showAuth('login');$('#loginPassword').value='';toast('Senha alterada. Entre com a nova senha.')}catch(err){console.error(err);toast(err.message||'Não foi possível alterar a senha. Solicite um novo link em “Esqueci a senha”.');button.disabled=false;button.textContent='Salvar nova senha'}};
}

function bindPasswordVisibility(){
 const items=[
  ['showLoginPassword','loginPassword'],
  ['showBarberPassword','barberLoginPassword'],
  ['showSignupPassword','signupPassword']
 ];
 items.forEach(([checkboxId,inputId])=>{
  const checkbox=document.getElementById(checkboxId);
  const input=document.getElementById(inputId);
  if(!checkbox||!input)return;
  checkbox.checked=false;
  input.type='password';
  checkbox.onchange=()=>{
   input.type=checkbox.checked?'text':'password';
  };
 });
}

function selectAuthTab(tab='login'){
 $$('.auth-tab').forEach(b=>b.classList.toggle('active',b.dataset.authTab===tab));
 $('#loginForm').classList.toggle('hidden',tab!=='login');
 $('#barberLoginForm').classList.toggle('hidden',tab!=='barber');
 $('#signupForm').classList.toggle('hidden',tab!=='signup');
}
function bindAuth(){
 bindPasswordVisibility();
 $$('.auth-tab').forEach(btn=>btn.addEventListener('click',()=>{
  selectAuthTab(btn.dataset.authTab);
 }));
 $$('[data-open-auth]').forEach(btn=>btn.addEventListener('click',()=>showAuth(btn.dataset.openAuth||'login')));
 $('#backToLanding')?.addEventListener('click',showLanding);
 $('#heroTrialCta')?.addEventListener('click',()=>selectAuthTab('signup'));
 $$('[data-auth-go]').forEach(b=>b.addEventListener('click',()=>{selectAuthTab(b.dataset.authGo);document.querySelector('.auth-card')?.scrollIntoView({block:'start'})}));
 $('#loginForm').addEventListener('submit',async e=>{e.preventDefault();const email=$('#loginEmail').value.trim().toLowerCase(),pass=$('#loginPassword').value;
  if(!CLOUD_MODE)return toast('Conexão segura indisponível. Acesso bloqueado.');
  try{const {user}=await window.BarbeCloud.signIn(email,pass);const acc=await window.BarbeCloud.loadAccount(user);if(!acc)throw new Error('Conta sem barbearia vinculada.');if(acc.cloudMember?.role==='barber'){await window.BarbeCloud.signOut();return toast('Barbeiro: entre pela aba "Sou barbeiro".')}await startCloudSession(user)}catch(err){console.error(err);toast(err.message||'E-mail ou senha inválidos.')}
 });
 $('#barberLoginForm').addEventListener('submit',async e=>{e.preventDefault();const email=$('#barberLoginEmail').value.trim().toLowerCase(),pass=$('#barberLoginPassword').value;
  if(!CLOUD_MODE)return toast('Conexão segura indisponível. Acesso bloqueado.');
  try{const {user}=await window.BarbeCloud.signIn(email,pass);const acc=await window.BarbeCloud.loadAccount(user);if(!acc||acc.cloudMember?.role!=='barber'){await window.BarbeCloud.signOut();return toast('Este login não é de barbeiro.')}await startCloudSession(user)}catch(err){console.error(err);toast(err.message||'E-mail ou senha do barbeiro inválidos.')}
 });
 $('#signupForm').addEventListener('submit',async e=>{e.preventDefault();const name=$('#signupName').value.trim(),email=$('#signupEmail').value.trim().toLowerCase(),pass=$('#signupPassword').value;
  if(!CLOUD_MODE)return toast('Conexão segura indisponível. Cadastro bloqueado.');
  if(!strongPassword(pass))return toast('Use pelo menos 8 caracteres.');
  if(!$('#termsCheck')?.checked)return toast('Para criar a conta, leia e aceite os Termos de Uso e a Política de Privacidade.');
  try{const r=await window.BarbeCloud.signUpOwner(name,email,pass);if(r.needsEmailConfirmation){toast('Conta criada. Confirme seu e-mail e depois entre no BarbeOne.');return}await startCloudSession(r.user)}catch(err){console.error(err);toast(err.message||'Não foi possível criar sua conta.')}
 });
 $('#forgotPassword').addEventListener('click',()=>{
  if(!CLOUD_MODE)return toast('Conexão segura indisponível. Recuperação bloqueada.');
  openModal(`<h2>Recuperar senha</h2><p class="muted small">Informe seu e-mail. O Supabase enviará o link seguro para redefinir a senha.</p><form id="resetPasswordForm" class="modal-form"><label class="field full">E-mail<input id="resetEmail" type="email" required value="${esc($('#loginEmail')?.value||'')}"></label><button class="btn btn-primary full">Enviar recuperação</button></form>`);
  $('#resetPasswordForm').onsubmit=async ev=>{ev.preventDefault();const email=$('#resetEmail').value.trim().toLowerCase(),button=ev.currentTarget.querySelector('button[type="submit"],button:not([type])');if(!email)return toast('Informe seu e-mail.');button.disabled=true;button.textContent='Enviando...';try{await window.BarbeCloud.resetPassword(email);closeModal();toast('Link enviado. Confira também a caixa de spam.')}catch(err){console.error(err);toast(err.message||'Não foi possível enviar o e-mail. Tente novamente em alguns minutos.');button.disabled=false;button.textContent='Enviar recuperação'}};
 });
}
function showLanding(){document.body.classList.remove('barbeone-app-mode');closeModal();const landing=$('#landingView');if(!landing){location.href='index.html';return}landing.classList.remove('hidden');$('#authView')?.classList.add('hidden');$('#onboardingView')?.classList.add('hidden');$('#appView')?.classList.add('hidden');window.scrollTo({top:0,behavior:'auto'})}
function showAuth(tab='login'){document.body.classList.remove('barbeone-app-mode');closeModal();const auth=$('#authView');if(!auth){location.href=`auth.html?mode=${encodeURIComponent(tab)}`;return}$('#landingView')?.classList.add('hidden');auth.classList.remove('hidden');$('#onboardingView')?.classList.add('hidden');$('#appView')?.classList.add('hidden');selectAuthTab(tab);window.scrollTo({top:0,behavior:'auto'})}
function showOnboarding(){
 document.body.classList.remove('barbeone-app-mode');
 $('#landingView')?.classList.add('hidden');$('#authView')?.classList.add('hidden');$('#appView')?.classList.add('hidden');$('#onboardingView')?.classList.remove('hidden');renderOnboarding(1);
}

function renderOnboarding(step){
 $('#onboardingProgress').style.width=`${step*25}%`; const root=$('#onboardingStep'); const t=tenant();
 if(step===1) root.innerHTML=`<h2>Vamos configurar sua barbearia</h2><p>Essas informações aparecem no painel da sua barbearia.</p><div class="onboard-grid"><label class="field">Nome da barbearia<input id="obName" value="${esc(t.name)}" placeholder="Ex.: Seu Elizes Barbearia"></label><label class="field">WhatsApp<input id="obPhone" value="${esc(t.phone)}" placeholder="(85) 99999-9999"></label><label class="field full">Endereço<input id="obAddress" value="${esc(t.address)}" placeholder="Rua, número, bairro"></label><label class="field">Cidade<input id="obCity" value="${esc(t.city)}"></label><label class="field">Estado<input id="obState" maxlength="2" value="${esc(t.state)}" placeholder="CE"></label></div><div class="onboard-actions"><span></span><button class="btn btn-primary" id="obNext">Continuar →</button></div>`;
 if(step===2) root.innerHTML=`<h2>Defina o horário de funcionamento</h2><p>Você poderá mudar isso depois em Configurações.</p><div class="onboard-grid"><label class="field">Abre às<input id="obOpen" type="time" value="${t.openTime}"></label><label class="field">Fecha às<input id="obClose" type="time" value="${t.closeTime}"></label><label class="field">Meta mensal<input id="obGoal" type="number" min="0" step="100" value="${t.monthlyGoal}"></label><label class="field">Comissão padrão (%)<input id="obCommission" type="number" min="0" max="100" value="${t.settings.commissionDefault}"></label></div><div class="onboard-actions"><button class="btn btn-ghost" id="obBack">← Voltar</button><button class="btn btn-primary" id="obNext">Continuar →</button></div>`;
 if(step===3) root.innerHTML=`<h2>Cadastre seus primeiros serviços</h2><p>Você pode começar agora ou cadastrar mais depois.</p><div id="obServiceList" class="rank-list"></div><div class="onboard-grid" style="margin-top:14px"><label class="field">Serviço<input id="obsName" placeholder="Corte masculino"></label><label class="field">Preço<input id="obsPrice" type="number" min="0" step="0.01" placeholder="50,00"></label><label class="field">Duração (min)<input id="obsDuration" type="number" min="5" step="5" value="30"></label><div class="field" style="justify-content:end"><button class="btn btn-outline" id="obAddService">+ Adicionar serviço</button></div></div><div class="onboard-actions"><button class="btn btn-ghost" id="obBack">← Voltar</button><button class="btn btn-primary" id="obNext">Continuar →</button></div>`;
 if(step===4) root.innerHTML=`<h2>Pronto para começar</h2><p>O BarbeOne está configurado. Agora cadastre sua equipe, clientes e comece a usar a agenda e o caixa.</p><div class="panel"><div class="panel-head"><h3>Resumo</h3><span class="badge badge-blue">7 dias grátis</span></div><div class="rank-list"><div class="rank-row"><span class="rank-num">1</span><div><b>${esc(t.name||'Sua barbearia')}</b><span>${esc(t.city||'Cidade')} ${esc(t.state||'')}</span></div><span>Configurado</span></div><div class="rank-row"><span class="rank-num">2</span><div><b>${t.services.length} serviço(s)</b><span>Prontos para agendamento</span></div><span>OK</span></div><div class="rank-row"><span class="rank-num">3</span><div><b>Equipe</b><span>Cadastre profissionais no painel</span></div><span>Pendente</span></div></div></div><div class="onboard-actions"><button class="btn btn-ghost" id="obBack">← Voltar</button><button class="btn btn-primary" id="obFinish">Abrir meu painel</button></div>`;
 bindOnboarding(step);
 if(step===3) renderObServices();
}
function bindOnboarding(step){
 $('#obBack')?.addEventListener('click',()=>renderOnboarding(step-1));
 $('#obNext')?.addEventListener('click',()=>{
  const t=tenant();
  if(step===1){t.name=$('#obName').value.trim();t.phone=$('#obPhone').value.trim();t.address=$('#obAddress').value.trim();t.city=$('#obCity').value.trim();t.state=$('#obState').value.trim().toUpperCase();if(!t.name)return toast('Informe o nome da barbearia.');}
  if(step===2){t.openTime=$('#obOpen').value;t.closeTime=$('#obClose').value;t.monthlyGoal=Number($('#obGoal').value||0);t.settings.commissionDefault=Number($('#obCommission').value||0)}
  saveAccount();renderOnboarding(step+1);
 });
 $('#obAddService')?.addEventListener('click',()=>{const name=$('#obsName').value.trim();const price=Number($('#obsPrice').value);const duration=Number($('#obsDuration').value);if(!name||!price)return toast('Informe serviço e preço.');tenant().services.push({id:uid(),name,price,duration,active:true});saveAccount();$('#obsName').value='';$('#obsPrice').value='';renderObServices();});
 $('#obFinish')?.addEventListener('click',()=>{state.account.onboarded=true;saveAccount();showApp();});
}
function renderObServices(){const r=$('#obServiceList');if(!r)return;r.innerHTML=tenant().services.length?tenant().services.map(s=>`<div class="rank-row"><span class="rank-num">✂</span><div><b>${esc(s.name)}</b><span>${s.duration} min</span></div><b>${fmtBRL(s.price)}</b></div>`).join(''):`<div class="empty"><strong>Nenhum serviço ainda</strong>Adicione pelo menos o serviço principal.</div>`}

function showApp(){
 document.body.classList.add('barbeone-app-mode');
 state.actor=currentActor();
 $('#landingView')?.classList.add('hidden');$('#authView')?.classList.add('hidden');$('#onboardingView')?.classList.add('hidden');$('#appView')?.classList.remove('hidden');
 const a=actor();$('#userAvatar').textContent=(a.name||'BO').split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();
 $('#userName').textContent=a.name||'Usuário';$('#userRole').textContent=accessRoleLabel(a.role);$('#userAvatar').title=`${a.name} · ${accessRoleLabel(a.role)}`;
 applyTenantBranding();renderNav();bindAppStatic();startTenantRealtime();routeTo(billingLocked()&&isOwner()?'planos':'agenda');updateTrial();
}
function bindAppStatic(){
 $('#logoutBtn').onclick=async()=>{stopTenantRealtime();try{if(CLOUD_MODE)await window.BarbeCloud.signOut()}catch(err){console.error(err)}setSession(null);state.account=null;state.tenant=null;state.actor=null;showLanding()};
 $('#openSidebar').onclick=()=>$('#sidebar').classList.add('open'); $('#closeSidebar').onclick=()=>$('#sidebar').classList.remove('open');
 $('#quickAppointment').style.display=canCreateAppointment()?'':'none';$('#quickWalkIn').style.display=canCreateAppointment()?'':'none';$('#quickOrder').style.display=canCreateOrder()?'':'none';
 $('#quickAppointment').onclick=()=>appointmentModal(); $('#quickWalkIn').onclick=()=>walkInModal(); $('#quickOrder').onclick=()=>orderModal();
 const agendaTab=$('#quickAgendaTab'),cashTab=$('#quickCashTab');
 if(agendaTab){agendaTab.style.display=canRoute('agenda')?'':'none';agendaTab.onclick=()=>routeTo('agenda')}
 if(cashTab){cashTab.style.display=canRoute('caixa')?'':'none';cashTab.onclick=()=>routeTo('caixa')}
 $('#globalClientSearch')?.addEventListener('click',quickClientSearchModal);
 $$('[data-route]').forEach(b=>b.onclick=()=>routeTo(b.dataset.route));
}
function quickClientSearchModal(){
 const t=tenant();
 openModal(`<div class="easy-search-modal"><h2>Buscar cliente</h2><p class="muted small">Digite nome ou os últimos números do telefone.</p><input id="easyClientSearchInput" class="control search" autocomplete="off" placeholder="Nome ou telefone..." autofocus><div id="easyClientSearchResults" class="easy-search-results"></div></div>`);
 const draw=()=>{
  const q=String($('#easyClientSearchInput')?.value||'').trim().toLowerCase();
  const digitsQ=q.replace(/\D/g,'');
  const rows=(t.clients||[]).filter(c=>!q||String(c.name||'').toLowerCase().includes(q)||(digitsQ&&normalizePhone(c.phone||'').includes(digitsQ))).slice(0,12);
  $('#easyClientSearchResults').innerHTML=rows.length?rows.map(c=>`<button type="button" class="easy-client-result" data-easy-client="${c.id}"><span class="easy-client-avatar">${esc(String(c.name||'C').trim().charAt(0).toUpperCase())}</span><span><b>${esc(c.name||'Cliente')}</b><small>${esc(c.phone||'Sem telefone')}</small></span><strong>Abrir →</strong></button>`).join(''):`<div class="empty compact"><strong>Nenhum cliente</strong>Tente outro nome ou telefone.</div>`;
  $$('[data-easy-client]').forEach(b=>b.onclick=()=>{const id=b.dataset.easyClient;closeModal();routeTo('clientes');setTimeout(()=>clientDetailModal(id),0)});
 };
 $('#easyClientSearchInput').oninput=draw;draw();setTimeout(()=>$('#easyClientSearchInput')?.focus(),40);
}
function renderNav(){
 const allowed=NAV.filter(([r])=>canRoute(r));
 const byRoute=new Map(allowed.map(x=>[x[0],x]));
 const grouped=new Set(NAV_GROUPS.flatMap(g=>g.routes));
 const more=allowed.filter(([r])=>!grouped.has(r));
 const moreActive=more.some(([r])=>state.route===r);
 if(moreActive)window._barbeOneMoreOpen=true;
 const navButton=([r,i,l])=>`<button class="nav-item ${state.route===r?'active':''}" data-route="${r}"><span class="nav-icon">${i}</span><span>${l}</span></button>`;
 const groups=NAV_GROUPS.map(g=>{
  const rows=g.routes.map(r=>byRoute.get(r)).filter(Boolean);
  return rows.length?`<div class="nav-section"><span class="nav-section-label">${g.label}</span>${rows.map(navButton).join('')}</div>`:'';
 }).join('');
 const moreHtml=more.length?`<div class="nav-section nav-section-more"><button type="button" id="navMoreToggle" class="nav-more-toggle"><span>•••</span><b>Mais</b><small>${window._barbeOneMoreOpen?'−':'+'}</small></button><div id="navMoreItems" class="nav-more-items ${window._barbeOneMoreOpen?'':'hidden'}">${more.map(navButton).join('')}</div></div>`:'';
 $('#navMenu').innerHTML=groups+moreHtml;
 $$('#navMenu [data-route]').forEach(b=>b.onclick=()=>{routeTo(b.dataset.route);$('#sidebar').classList.remove('open')});
 $('#navMoreToggle')?.addEventListener('click',()=>{window._barbeOneMoreOpen=!window._barbeOneMoreOpen;renderNav()});
}
function updateTrial(){const a=actor();const planBtn=$('.sidebar-plan [data-route="planos"]');if(a.type==='staff'){if(billingLocked()){$('#planLabel').textContent='Acesso suspenso';$('#trialLabel').textContent='Assinatura da barbearia pendente';}else{$('#planLabel').textContent=`Acesso: ${accessRoleLabel(a.role)}`;$('#trialLabel').textContent=tenant().name||'Equipe BarbeOne';}if(planBtn)planBtn.style.display='none';return}const billingStatus=tenant().subscriptionStatus||'trial';const billingEnd=tenant().subscriptionCurrentPeriodEnd?new Date(tenant().subscriptionCurrentPeriodEnd):null;const end=state.account.plan==='trial'?new Date(state.account.trialEnd):(billingEnd||new Date(state.account.trialEnd));const days=Math.max(0,Math.ceil((end.getTime()-Date.now())/86400000));$('#planLabel').textContent=state.account.plan==='trial'?'Teste gratuito':`Plano ${state.account.plan}`;if(state.account.plan==='trial')$('#trialLabel').textContent=billingLocked()?'Teste grátis encerrado · escolha um plano':days<=2?`⚠ ${days} dia(s) restante(s) · sistema completo liberado`:`${days} dias restantes · acesso completo`;else if(billingStatus==='trial')$('#trialLabel').textContent=days<=2?`⚠ Teste grátis · ${days} dia(s) restante(s)`:`Teste grátis · ${days} dias restantes`;else if(billingStatus==='active')$('#trialLabel').textContent='Assinatura ativa';else if(billingStatus==='blocked'){if(billingAccessAllowed()){const trialEndRaw=state.account?.trialEnd||tenant().trialEnd||null,trialEndDate=trialEndRaw?new Date(trialEndRaw):null,daysLeft=trialEndDate&&!Number.isNaN(trialEndDate.getTime())?Math.max(0,Math.ceil((trialEndDate.getTime()-Date.now())/86400000)):0;$('#trialLabel').textContent=`Aguardando pagamento · ${daysLeft} dia(s) de teste`}else{$('#trialLabel').textContent='Assinatura pausada/bloqueada'}}else if(billingStatus==='past_due')$('#trialLabel').textContent='Pagamento pendente';else if(billingStatus==='cancelled')$('#trialLabel').textContent='Assinatura cancelada';else $('#trialLabel').textContent=`Status: ${billingStatus}`;if(planBtn)planBtn.style.display=''}
