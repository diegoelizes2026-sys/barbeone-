(() => {
  const cfg = window.BARBEONE_SUPABASE || {};
  const factory = window.supabase?.createClient;
  const enabled = Boolean(factory && cfg.url && cfg.publishableKey);
  if (!enabled) {
    window.BarbeCloud = { enabled: false };
    return;
  }

  // Capture callback intent before Supabase consumes and cleans the URL.
  const initialRecoveryRequested = recoveryUrlRequested();
  const callbackQuery = new URLSearchParams(location.search || '');
  const callbackHash = new URLSearchParams((location.hash || '').replace(/^#/, ''));
  const recoveryLinkError = [callbackQuery, callbackHash].some(params =>
    params.has('error') || params.has('error_code'));

  const client = factory(cfg.url, cfg.publishableKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storageKey: 'barbeone-supabase-auth'
    }
  });

  function recoveryUrlRequested() {
    const search = new URLSearchParams(location.search || '');
    const hash = new URLSearchParams((location.hash || '').replace(/^#/, ''));
    return (
      search.get('password-recovery') === '1' ||
      search.get('type') === 'recovery' ||
      hash.get('type') === 'recovery' ||
      search.has('error') || search.has('error_code') ||
      hash.has('error') || hash.has('error_code') ||
      Boolean(search.get('code')) ||
      Boolean(hash.get('access_token'))
    );
  }

  let passwordRecoveryActive = initialRecoveryRequested;
  let passwordRecoverySession = null;

  client.auth.onAuthStateChange((event, session) => {
    if (event === 'PASSWORD_RECOVERY') {
      passwordRecoveryActive = true;
      passwordRecoverySession = session || null;
    }
  });

  let tenantRealtimeChannel = null;

  function unsubscribeTenantChanges() {
    const channel = tenantRealtimeChannel;
    tenantRealtimeChannel = null;
    if (channel) {
      try { client.removeChannel(channel); } catch (_) {}
    }
  }

  function subscribeTenantChanges(tenantId, onChange) {
    unsubscribeTenantChanges();
    if (!tenantId || typeof onChange !== 'function') return () => {};

    const channelName = `barbeone-tenant-${tenantId}-${Date.now()}`;
    const channel = client
      .channel(channelName)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'tenant_entities',
          filter: `tenant_id=eq.${tenantId}`
        },
        payload => {
          try { onChange(payload); } catch (err) { console.error('BarbeOne realtime handler:', err); }
        }
      )
      .subscribe(status => {
        if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          console.warn('BarbeOne realtime:', status);
        }
      });

    tenantRealtimeChannel = channel;
    return () => {
      if (tenantRealtimeChannel === channel) tenantRealtimeChannel = null;
      try { client.removeChannel(channel); } catch (_) {}
    };
  }

  const collectionKeys = [
    'orders','cash','cashClosings','appointments','clients','professionals','services','goals',
    'blockedSlots','waitingList','packages','serviceCategories','products','messageTemplates',
    'promotions','satisfaction','reminders','loyaltyTransactions','coupons','subscriptionPlans',
    'clientSubscriptions','expenses','inventoryMovements','payrollPeriods','payrollAdjustments','supportTickets','packageSales',
    'productCategories','suppliers','professionalCategories','paymentTypes','cardBrands','expenseTypes','expenseCategories','incomeTypes','incomeCategories','finAccounts','equipments','anamnesisTypes','remunerationTypes','deductionTypes','finMoves','clientAccount','proAccount','tipsBox','commissionPayments'
  ];

  const writableByRole = {
    owner: collectionKeys,
    manager: collectionKeys.filter(k => !['payrollPeriods','payrollAdjustments'].includes(k)),
    cashier: ['appointments','clients','orders','cash','cashClosings','products','inventoryMovements','reminders','waitingList','clientSubscriptions','supportTickets','packageSales','clientAccount','tipsBox','expenses','finMoves','proAccount','commissionPayments'],
    barber: ['clients','orders','supportTickets']
  };

  function defaultTenant(raw = {}) {
    const t = {
      id: raw.id,
      name: raw.name || '',
      phone: raw.phone || '',
      address: raw.address || '',
      city: raw.city || '',
      state: raw.state || '',
      openTime: raw.open_time ? String(raw.open_time).slice(0,5) : '09:00',
      closeTime: raw.close_time ? String(raw.close_time).slice(0,5) : '20:00',
      monthlyGoal: Number(raw.monthly_goal || 0),
      plan: raw.plan || 'trial',
      pendingPlan: raw.pending_plan || null,
      subscriptionStatus: raw.subscription_status || 'trial',
      subscriptionCurrentPeriodEnd: raw.subscription_current_period_end || null,
      billingProvider: raw.billing_provider || null,
      billingEnvironment: raw.billing_environment || 'production',
      billingLastSyncedAt: raw.billing_last_synced_at || null,
      billingLastError: raw.billing_last_error || null,
      mercadopagoSubscriptionId: raw.mercadopago_subscription_id || null,
      trialEnd: raw.trial_ends_at || null,
      onboarded: Boolean(raw.onboarded),
      settings: raw.settings || {},
      cashSession: null
    };
    collectionKeys.forEach(k => { t[k] = []; });
    return t;
  }

  function entityMeta(type, item = {}) {
    const clean = JSON.parse(JSON.stringify(item || {}));
    if (type === 'professionals') delete clean.accessPassword;
    let professionalId = clean.professionalId || null;
    if (type === 'professionals') professionalId = clean.id || null;
    if (type === 'cash' && clean.isProfessionalVale === true) professionalId = clean.professionalId || null;
    // Chamados de equipe precisam levar o vínculo do profissional para que
    // barbeiro/caixa consigam sincronizar apenas os próprios chamados.
    if (type === 'supportTickets') professionalId = clean.createdByProfessionalId || clean.professionalId || null;
    return {
      id: String(clean.id || crypto.randomUUID()),
      professionalId: professionalId ? String(professionalId) : null,
      clientId: clean.clientId ? String(clean.clientId) : null,
      data: clean
    };
  }

  async function authSession() {
    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    return data.session || null;
  }

  async function preparePasswordRecovery(timeoutMs = 10000) {
    const requested = recoveryUrlRequested() || passwordRecoveryActive;
    if (!requested) return { requested: false, session: null };
    if (recoveryLinkError) return { requested: true, session: null };

    passwordRecoveryActive = true;

    // 1) O cliente Supabase pode já ter processado o link automaticamente.
    try {
      const existing = await authSession();
      if (existing) {
        passwordRecoverySession = existing;
        return { requested: true, session: existing };
      }
    } catch (_) {}

    // 2) Fallback para links no fluxo implícito (#access_token=...&refresh_token=...).
    try {
      const hash = new URLSearchParams((location.hash || '').replace(/^#/, ''));
      const accessToken = hash.get('access_token');
      const refreshToken = hash.get('refresh_token');
      if (accessToken && refreshToken) {
        const { data, error } = await client.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken
        });
        if (!error && data?.session) {
          passwordRecoverySession = data.session;
          return { requested: true, session: data.session };
        }
      }
    } catch (_) {}

    // 3) Fallback para PKCE (?code=...).
    try {
      const search = new URLSearchParams(location.search || '');
      const code = search.get('code');
      if (code && typeof client.auth.exchangeCodeForSession === 'function') {
        const { data, error } = await client.auth.exchangeCodeForSession(code);
        if (!error && data?.session) {
          passwordRecoverySession = data.session;
          return { requested: true, session: data.session };
        }
      }
    } catch (_) {}

    // 4) O processamento do redirect pode ser assíncrono; aguarda a sessão por alguns segundos.
    const started = Date.now();
    while (Date.now() - started < timeoutMs) {
      if (passwordRecoverySession) {
        return { requested: true, session: passwordRecoverySession };
      }
      try {
        const current = await authSession();
        if (current) {
          passwordRecoverySession = current;
          return { requested: true, session: current };
        }
      } catch (_) {}
      await new Promise(resolve => setTimeout(resolve, 250));
    }

    return { requested: true, session: null };
  }

  // V4.6.3 — transporte robusto para Edge Functions.
  // Evita o erro genérico "Failed to send a request" do functions.invoke
  // fazendo a chamada HTTP diretamente e retornando a mensagem real do servidor.
  async function invokeEdge(name, { body = {}, requiresAuth = true } = {}) {
    const baseUrl = String(cfg.url || '').replace(/\/+$/, '');
    if (!baseUrl) throw new Error('Supabase não configurado.');

    let session = await authSession();
    if (requiresAuth && !session?.access_token) {
      const refreshed = await client.auth.refreshSession();
      if (refreshed.error) throw refreshed.error;
      session = refreshed.data?.session || null;
    }
    if (requiresAuth && !session?.access_token) {
      throw new Error('Sua sessão expirou. Entre novamente no BarbeOne.');
    }

    const doRequest = async (accessToken) => {
      const headers = { apikey: cfg.publishableKey };
      if (accessToken) headers.Authorization = `Bearer ${accessToken}`;

      let requestBody = body;
      if (!(body instanceof FormData)) {
        headers['Content-Type'] = 'application/json';
        requestBody = JSON.stringify(body ?? {});
      }

      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 30000);
      let response;
      try {
        response = await fetch(`${baseUrl}/functions/v1/${encodeURIComponent(name)}`, {
          method: 'POST',
          headers,
          body: requestBody,
          signal: controller.signal,
          cache: 'no-store'
        });
      } catch (err) {
        if (err?.name === 'AbortError') {
          throw new Error('O servidor demorou para responder. Tente novamente.');
        }
        throw new Error('Não foi possível conectar ao servidor do BarbeOne. Verifique sua internet e tente novamente.');
      } finally {
        clearTimeout(timer);
      }

      const raw = await response.text();
      let data = null;
      try { data = raw ? JSON.parse(raw) : {}; } catch { data = raw ? { error: raw } : {}; }

      if (!response.ok) {
        const message = data?.error || data?.message || `Erro do servidor (${response.status}).`;
        const error = new Error(message);
        error.status = response.status;
        throw error;
      }
      return data || {};
    };

    try {
      return await doRequest(session?.access_token || '');
    } catch (err) {
      // Se o token venceu entre a leitura e a requisição, renova uma vez e repete.
      if (requiresAuth && (err?.status === 401 || /jwt|token|sessão|session/i.test(String(err?.message || '')))) {
        const refreshed = await client.auth.refreshSession();
        if (!refreshed.error && refreshed.data?.session?.access_token) {
          return await doRequest(refreshed.data.session.access_token);
        }
      }
      throw err;
    }
  }

  async function signIn(email, password) {
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  }

  async function signUpOwner(name, email, password) {
    if (String(password).length < 8) {
      throw new Error('Use pelo menos 8 caracteres.');
    }
    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: { data: { full_name: name, app: 'BarbeOne', barbeone_account_type: 'owner', terms_accepted: true, terms_accepted_at: new Date().toISOString(), terms_version: '2026-09-23', privacy_version: '2026-09-23' } }
    });
    if (error) throw error;
    if (!data.session) return { needsEmailConfirmation: true, user: data.user };
    const { data: tenantId, error: rpcError } = await client.rpc('create_owner_tenant', { p_owner_name: name });
    if (rpcError) throw rpcError;
    return { needsEmailConfirmation: false, user: data.user, tenantId };
  }

  async function ensureOwnerTenant(name = '') {
    const { data, error } = await client.rpc('create_owner_tenant', { p_owner_name: name || null });
    if (error) throw error;
    return data;
  }

  async function loadAccount(user) {
    const { data: member, error: memberError } = await client
      .from('tenant_members')
      .select('tenant_id, role, professional_id, active')
      .eq('user_id', user.id)
      .eq('active', true)
      .limit(1)
      .maybeSingle();
    if (memberError) throw memberError;
    if (!member) return null;

    const { data: tenantRow, error: tenantError } = await client
      .from('tenants')
      .select('*')
      .eq('id', member.tenant_id)
      .single();
    if (tenantError) throw tenantError;

    const { data: profile } = await client
      .from('profiles')
      .select('full_name')
      .eq('user_id', user.id)
      .maybeSingle();

    const { data: entities, error: entityError } = await client
      .from('tenant_entities')
      .select('entity_type, entity_id, professional_id, client_id, data')
      .eq('tenant_id', member.tenant_id);
    if (entityError) throw entityError;

    window.BarbeSync.seed(member.tenant_id, entities || []);
    const t = defaultTenant(tenantRow);
    for (const row of entities || []) {
      if (row.entity_type === 'cashSession') {
        t.cashSession = row.data || null;
      } else if (Array.isArray(t[row.entity_type])) {
        const data = row.data || {};
        if (!data.id) data.id = row.entity_id;
        t[row.entity_type].push(data);
      }
    }

    return {
      id: user.id,
      name: profile?.full_name || user.user_metadata?.full_name || user.email?.split('@')[0] || 'Usuário',
      email: user.email || '',
      plan: tenantRow.plan || 'trial',
      trialEnd: tenantRow.trial_ends_at || new Date(Date.now() + 7 * 86400000).toISOString(),
      onboarded: Boolean(tenantRow.onboarded),
      tenant: t,
      cloudMember: {
        tenantId: member.tenant_id,
        role: member.role,
        professionalId: member.professional_id || null
      }
    };
  }



  const BRANDING_BUCKET = 'barbeone-branding';

  async function uploadBrandLogo(tenantId, fileOrBlob) {
    if (!tenantId) throw new Error('Barbearia não identificada para salvar a logo.');
    if (!fileOrBlob) throw new Error('Selecione uma imagem para a logo.');

    const contentType = String(fileOrBlob.type || '').toLowerCase();
    const extByType = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };
    const ext = extByType[contentType];
    if (!ext) throw new Error('Use uma imagem JPG, PNG ou WEBP.');
    if (Number(fileOrBlob.size || 0) > 5 * 1024 * 1024) throw new Error('A logo deve ter no máximo 5 MB.');

    // Caminho principal: função segura no servidor. Ela confirma que o usuário é o proprietário
    // e grava no Storage usando a credencial de serviço sem depender de políticas do navegador.
    try {
      const form = new FormData();
      form.append('action', 'upload');
      form.append('tenantId', String(tenantId));
      form.append('file', fileOrBlob, `logo.${ext}`);
      const data = await invokeEdge('branding-logo-admin', { body: form, requiresAuth: true });
      if (!data?.ok) throw new Error(data?.error || 'Falha ao salvar a logo.');
      if (!data?.path || !data?.url) throw new Error('A logo foi enviada, mas a resposta do servidor ficou incompleta.');
      return { path: data.path, url: data.url };
    } catch (serverError) {
      console.warn('BarbeOne logo server upload fallback:', serverError);
    }

    // Fallback: upload direto com RLS, caso a função esteja temporariamente indisponível.
    const path = `${tenantId}/logo-${Date.now()}.${ext}`;
    const { data, error } = await client.storage.from(BRANDING_BUCKET).upload(path, fileOrBlob, {
      cacheControl: '3600',
      contentType,
      upsert: false
    });
    if (error) throw error;
    const savedPath = data?.path || path;
    const { data: publicData } = client.storage.from(BRANDING_BUCKET).getPublicUrl(savedPath);
    const publicUrl = publicData?.publicUrl || '';
    if (!publicUrl) throw new Error('A logo foi enviada, mas a URL pública não pôde ser criada.');
    return { path: savedPath, url: publicUrl };
  }

  async function removeBrandLogo(path) {
    if (!path) return;
    const tenantId = String(path).split('/')[0] || '';
    try {
      const form = new FormData();
      form.append('action', 'remove');
      form.append('tenantId', tenantId);
      form.append('path', String(path));
      const data = await invokeEdge('branding-logo-admin', { body: form, requiresAuth: true });
      if (data?.ok === false) throw new Error(data.error || 'Falha ao remover a logo.');
      return;
    } catch (serverError) {
      console.warn('BarbeOne logo server remove fallback:', serverError);
    }
    const { error } = await client.storage.from(BRANDING_BUCKET).remove([path]);
    if (error && !/not found/i.test(String(error.message || ''))) throw error;
  }

  // Galeria da página de agendamento: fotos em <tenantId>/gallery/ (só o dono envia/remove, pela política do bucket).
  async function uploadGalleryPhoto(tenantId, blob) {
    if (!tenantId) throw new Error('Barbearia não identificada.');
    if (!blob) throw new Error('Selecione uma foto.');
    const contentType = String(blob.type || '').toLowerCase();
    const ext = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }[contentType];
    if (!ext) throw new Error('Use fotos JPG, PNG ou WEBP.');
    if (Number(blob.size || 0) > 5 * 1024 * 1024) throw new Error('Cada foto deve ter no máximo 5 MB.');
    const path = `${tenantId}/gallery/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { data, error } = await client.storage.from(BRANDING_BUCKET).upload(path, blob, { cacheControl: '31536000', contentType, upsert: false });
    if (error) throw new Error(/row-level|security|permission|policy/i.test(String(error.message || '')) ? 'Somente o proprietário pode enviar fotos da galeria.' : (error.message || 'Falha ao enviar a foto.'));
    const savedPath = data?.path || path;
    const { data: pub } = client.storage.from(BRANDING_BUCKET).getPublicUrl(savedPath);
    if (!pub?.publicUrl) throw new Error('A foto foi enviada, mas o link público não pôde ser criado.');
    return { path: savedPath, url: pub.publicUrl };
  }

  async function removeGalleryPhoto(path) {
    if (!path || !/\/gallery\//.test(String(path))) return;
    const { error } = await client.storage.from(BRANDING_BUCKET).remove([String(path)]);
    if (error && !/not found/i.test(String(error.message || ''))) throw error;
  }

  async function getTenantSettings(tenantId) {
    const { data, error } = await client.from('tenants').select('settings').eq('id', tenantId).single();
    if (error) throw error;
    return data?.settings || {};
  }

  async function loadOrders(tenantId) {
    const { data, error } = await client
      .from('tenant_entities')
      .select('entity_id,data')
      .eq('tenant_id', tenantId)
      .eq('entity_type', 'orders');
    if (error) throw error;
    return (data || []).map(row => {
      window.BarbeSync.received(tenantId, 'orders', row.entity_id, row.data || {});
      const item = { ...(row.data || {}) };
      if (!item.id) item.id = row.entity_id;
      return item;
    });
  }

  async function loadAppointments(tenantId) {
    // V4.8.15: usa a RPC autenticada primeiro. Uma consulta direta sob RLS pode
    // retornar [] sem erro quando a politica filtra as linhas; isso fazia a
    // agenda parecer vazia mesmo com agendamentos existentes no banco.
    try {
      const rpc = await client.rpc('list_tenant_appointments', { p_tenant_id: tenantId });
      if (!rpc.error) {
        return (rpc.data || []).map(row => {
          window.BarbeSync.received(tenantId, 'appointments', row.entity_id, row.data || {});
          const item = { ...(row.data || {}) };
          if (!item.id) item.id = row.entity_id;
          if (!item.professionalId && row.professional_id) item.professionalId = row.professional_id;
          if (!item.clientId && row.client_id) item.clientId = row.client_id;
          return item;
        });
      }
      console.warn('RPC list_tenant_appointments falhou; tentando leitura direta:', rpc.error);
    } catch (err) {
      console.warn('RPC list_tenant_appointments indisponivel; tentando leitura direta:', err);
    }

    const direct = await client
      .from('tenant_entities')
      .select('entity_id,professional_id,client_id,data,updated_at')
      .eq('tenant_id', tenantId)
      .eq('entity_type', 'appointments')
      .order('updated_at', { ascending: true });
    if (direct.error) throw direct.error;

    return (direct.data || []).map(row => {
      window.BarbeSync.received(tenantId, 'appointments', row.entity_id, row.data || {});
      const item = { ...(row.data || {}) };
      if (!item.id) item.id = row.entity_id;
      if (!item.professionalId && row.professional_id) item.professionalId = row.professional_id;
      if (!item.clientId && row.client_id) item.clientId = row.client_id;
      return item;
    });
  }

  async function deleteOpenOrder(tenantId, orderId) {
    const { error } = await client.rpc('delete_open_order', {
      p_tenant_id: tenantId,
      p_order_id: String(orderId)
    });
    if (error) throw error;
  }

  async function updateTenantProfile(account) {
    const t = account.tenant;
    const { error } = await client.rpc('update_tenant_profile', {
      p_tenant_id: t.id,
      p_name: t.name || '',
      p_phone: t.phone || '',
      p_address: t.address || '',
      p_city: t.city || '',
      p_state: t.state || '',
      p_open_time: t.openTime || '09:00',
      p_close_time: t.closeTime || '20:00',
      p_monthly_goal: Number(t.monthlyGoal || 0),
      p_onboarded: Boolean(account.onboarded),
      p_settings: t.settings || {}
    });
    if (error) throw error;
  }

  async function syncAccount(account, role = 'owner', professionalId = null) {
    if (!account?.tenant?.id) return;
    if (role === 'owner' || role === 'manager') await updateTenantProfile(account);
    const allowed = writableByRole[role] || [];
    const payload = {};
    for (const type of allowed) {
      const items = Array.isArray(account.tenant[type]) ? account.tenant[type] : [];
      payload[type] = items.map(item => entityMeta(type, item));
    }
    if (role === 'owner' || role === 'manager' || role === 'cashier') {
      payload.cashSession = account.tenant.cashSession ? [entityMeta('cashSession', account.tenant.cashSession)] : [];
    }

    const changes = window.BarbeSync.changes(account, payload);
    if (!Object.keys(changes).length) return;
    const { error } = await client.rpc('sync_tenant_entities_v2', {
      p_tenant_id: account.tenant.id,
      p_collections: changes
    });
    if (error) throw error;
    window.BarbeSync.committed(account.tenant.id, changes);
  }

  async function setStaffAccess({ tenantId, professionalId, active, role }) {
    const { error } = await client.rpc('set_staff_member_access', {
      p_tenant_id: tenantId,
      p_professional_id: String(professionalId),
      p_active: Boolean(active),
      p_role: role || 'barber'
    });
    if (error) throw error;
  }


  async function upsertStaffAccess({ tenantId, professionalId, fullName, email, password, role, active = true }) {
    const data = await invokeEdge('staff-admin', {
      body: { tenantId, professionalId, fullName, email, password, role, active },
      requiresAuth: true
    });
    if (data?.ok === false) throw new Error(data.error || 'Falha ao administrar acesso');
    return data || { ok: true };
  }



  function publicAppUrl(path = '') {
    const host = String(location.hostname || '').toLowerCase();
    if (host === 'barbeone.com.br' || host === 'www.barbeone.com.br') return `https://barbeone.com.br/${String(path || '').replace(/^\//, '')}`;
    if (location.protocol.startsWith('http')) return `${location.origin}/${String(path || '').replace(/^\//, '')}`;
    return `https://barbeone.com.br/${String(path || '').replace(/^\//, '')}`;
  }


  async function billingProductionHealth() {
    const data = await invokeEdge('billing-production-health', { body: {}, requiresAuth: false });
    if (!data) throw new Error('Não foi possível validar a cobrança de produção.');
    const ready = data.ready === true;
    return {
      ...data,
      ready,
      message: ready ? '' : data.mode === 'missing'
        ? 'A credencial do Mercado Pago ainda não foi cadastrada (BARBEONE_MP_ACCESS_TOKEN).'
        : data.mode === 'test'
        ? 'A credencial do Mercado Pago ainda é de teste. Troque BARBEONE_MP_ACCESS_TOKEN pela credencial de produção.'
        : !data.webhookSecret
          ? 'O segredo do webhook do Mercado Pago ainda não está configurado.'
          : !data.apiOk
            ? 'A credencial do Mercado Pago não foi aceita pela API.'
            : 'A cobrança de produção ainda não pôde ser validada.'
    };
  }

  async function createCheckoutSession(planCode) {
    const data = await invokeEdge('mercadopago-create-subscription', {
      body: { planCode, returnUrl: publicAppUrl('?mercadopago=retorno') },
      requiresAuth: true
    });
    if (data?.error) throw new Error(data.error);
    if (!data?.url) throw new Error('Não foi possível criar a assinatura no Mercado Pago.');
    return data;
  }

  async function manageSubscription(action = 'get', extra = {}) {
    const data = await invokeEdge('mercadopago-manage-subscription', {
      body: { action, ...extra },
      requiresAuth: true
    });
    if (data?.error) throw new Error(data.error);
    return data;
  }

  // Alias mantido para não quebrar chamadas antigas; agora usa o gerenciamento do Mercado Pago.
  async function createPortalSession() {
    return manageSubscription('get');
  }

  async function resetPassword(email) {
    const redirectTo = publicAppUrl('auth.html?password-recovery=1');
    const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo });
    if (error) throw error;
  }

  function isPasswordRecovery() {
    return passwordRecoveryActive;
  }

  async function updatePassword(password) {
    if (recoveryLinkError) {
      throw new Error('Link de recuperação inválido ou expirado. Solicite um novo link em “Esqueci a senha”.');
    }
    if (String(password).length < 8) {
      throw new Error('Use pelo menos 8 caracteres.');
    }

    // updateUser exige uma sessão autenticada. Em links de recuperação,
    // garante que a sessão do link tenha sido criada antes de trocar a senha.
    let session = null;
    try { session = await authSession(); } catch (_) {}
    if (!session && (passwordRecoveryActive || recoveryUrlRequested())) {
      const prepared = await preparePasswordRecovery(6000);
      session = prepared.session;
    }
    if (!session) {
      throw new Error('Link de recuperação inválido ou expirado. Solicite um novo link em “Esqueci a senha”.');
    }

    const { error } = await client.auth.updateUser({ password });
    if (error) {
      if (/auth session missing/i.test(String(error.message || ''))) {
        throw new Error('A sessão do link de recuperação expirou. Solicite um novo link em “Esqueci a senha”.');
      }
      throw error;
    }

    passwordRecoveryActive = false;
    passwordRecoverySession = null;
    if (location.protocol.startsWith('http')) {
      history.replaceState({}, document.title, `${location.origin}${location.pathname}`);
    }
  }



  async function loadBarberGrowthGoal(tenantId, professionalId) {
    if (!tenantId || !professionalId) return 0;
    const { data, error } = await client
      .from('barber_growth_private')
      .select('monthly_goal')
      .eq('tenant_id', tenantId)
      .eq('professional_id', String(professionalId))
      .maybeSingle();
    if (error) throw error;
    return Number(data?.monthly_goal || 0);
  }

  async function saveBarberGrowthGoal(tenantId, professionalId, monthlyGoal) {
    if (!tenantId || !professionalId) throw new Error('Barbeiro não identificado.');
    const session = await authSession();
    const userId = session?.user?.id;
    if (!userId) throw new Error('Sua sessão expirou. Entre novamente no BarbeOne.');
    const goal = Math.max(0, Number(monthlyGoal || 0));
    const { data, error } = await client
      .from('barber_growth_private')
      .upsert({
        tenant_id: tenantId,
        professional_id: String(professionalId),
        user_id: userId,
        monthly_goal: goal,
        updated_at: new Date().toISOString()
      }, { onConflict: 'tenant_id,professional_id' })
      .select('monthly_goal')
      .single();
    if (error) throw error;
    return Number(data?.monthly_goal || goal);
  }


  async function signPayrollPeriod(tenantId, payrollPeriodId) {
    const { data, error } = await client.rpc('sign_payroll_period', {
      p_tenant_id: tenantId,
      p_payroll_period_id: String(payrollPeriodId),
      p_device: String(navigator.userAgent || 'Navegador').slice(0, 220)
    });
    if (error) throw error;
    return data || null;
  }


  async function loadAIReceptionistSettings(tenantId) {
    const { data, error } = await client
      .from('ai_receptionist_settings')
      .select('*')
      .eq('tenant_id', tenantId)
      .maybeSingle();
    if (error) throw error;
    return data || null;
  }

  async function saveAIReceptionistSettings(tenantId, patch = {}) {
    const payload = {
      tenant_id: tenantId,
      enabled: Boolean(patch.enabled),
      assistant_name: String(patch.assistant_name || 'Iara').slice(0, 40),
      tone: String(patch.tone || 'profissional e acolhedor').slice(0, 120),
      welcome_message: String(patch.welcome_message || '').slice(0, 500),
      business_rules: patch.business_rules && typeof patch.business_rules === 'object' ? patch.business_rules : {},
      auto_confirm: patch.auto_confirm !== false,
      auto_book: patch.auto_book !== false,
      handoff_enabled: patch.handoff_enabled !== false,
      handoff_keywords: Array.isArray(patch.handoff_keywords) ? patch.handoff_keywords.slice(0, 20).map(v => String(v).slice(0, 40)) : ['humano','atendente','gerente'],
      updated_at: new Date().toISOString()
    };
    const { data, error } = await client
      .from('ai_receptionist_settings')
      .upsert(payload, { onConflict: 'tenant_id' })
      .select('*')
      .single();
    if (error) throw error;
    return data;
  }



  async function loadAIWhatsAppChannel(tenantId) {
    const { data, error } = await client
      .from('ai_whatsapp_channels')
      .select('*')
      .eq('tenant_id', tenantId)
      .maybeSingle();
    if (error) throw error;
    return data || null;
  }

  async function saveAIWhatsAppChannel(tenantId, patch = {}) {
    const current = await loadAIWhatsAppChannel(tenantId).catch(() => null);
    const status = String(patch.connection_status || current?.connection_status || 'not_configured');
    const allowedStatuses = ['not_configured','configured','connecting','connected','disconnected','error'];
    const payload = {
      tenant_id: tenantId,
      provider: String(patch.provider || current?.provider || 'evolution').slice(0, 40),
      instance_name: String(patch.instance_name ?? current?.instance_name ?? '').slice(0, 120),
      evolution_base_url: String(patch.evolution_base_url ?? current?.evolution_base_url ?? '').slice(0, 500),
      connected_number: String(patch.connected_number ?? current?.connected_number ?? '').slice(0, 40),
      connection_status: allowedStatuses.includes(status) ? status : 'configured',
      n8n_webhook_url: String(patch.n8n_webhook_url ?? current?.n8n_webhook_url ?? '').slice(0, 1000),
      last_error: patch.last_error === undefined ? (current?.last_error || null) : (String(patch.last_error || '').slice(0, 1000) || null),
      metadata: patch.metadata && typeof patch.metadata === 'object' ? patch.metadata : (current?.metadata || {}),
      updated_at: new Date().toISOString()
    };
    const { data, error } = await client
      .from('ai_whatsapp_channels')
      .upsert(payload, { onConflict: 'tenant_id' })
      .select('*')
      .single();
    if (error) throw error;
    return data;
  }

  async function listAIConversations(tenantId, limit = 30) {
    const { data, error } = await client
      .from('ai_conversations')
      .select('*')
      .eq('tenant_id', tenantId)
      .order('last_message_at', { ascending: false })
      .limit(Math.max(1, Math.min(100, Number(limit || 30))));
    if (error) throw error;
    return data || [];
  }

  async function listAIMessages(tenantId, conversationId, limit = 80) {
    const { data, error } = await client
      .from('ai_messages')
      .select('*')
      .eq('tenant_id', tenantId)
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true })
      .limit(Math.max(1, Math.min(200, Number(limit || 80))));
    if (error) throw error;
    return data || [];
  }

  async function setAIConversationStatus(tenantId, conversationId, status) {
    const allowed = ['open','handoff','closed'];
    const next = String(status || '').toLowerCase();
    if (!allowed.includes(next)) throw new Error('Status de conversa inválido.');
    const { data, error } = await client
      .from('ai_conversations')
      .update({ status: next, updated_at: new Date().toISOString() })
      .eq('tenant_id', tenantId)
      .eq('id', conversationId)
      .select('*')
      .single();
    if (error) throw error;
    return data;
  }

  async function testAIReceptionist(tenantId, message) {
    return invokeEdge('ai-receptionist-test', {
      body: { tenantId, message: String(message || '').slice(0, 1200) },
      requiresAuth: true
    });
  }

  async function provisionAIWhatsApp(tenantId) {
    return invokeEdge('ai-whatsapp-provision', {
      body: { tenantId, action: 'provision' },
      requiresAuth: true
    });
  }

  async function refreshAIWhatsAppStatus(tenantId) {
    return invokeEdge('ai-whatsapp-provision', {
      body: { tenantId, action: 'status' },
      requiresAuth: true
    });
  }

  async function refreshAIWhatsAppQR(tenantId) {
    return invokeEdge('ai-whatsapp-provision', {
      body: { tenantId, action: 'qr' },
      requiresAuth: true
    });
  }

  async function loadMetaWhatsAppStatus(tenantId) {
    return invokeEdge('meta-whatsapp-config', {
      body: { tenantId, action: 'status' },
      requiresAuth: true
    });
  }

  async function saveMetaWhatsAppConfig(tenantId, config = {}) {
    return invokeEdge('meta-whatsapp-config', {
      body: {
        tenantId,
        action: 'save',
        phoneNumberId: String(config.phoneNumberId || '').trim(),
        wabaId: String(config.wabaId || '').trim(),
        businessId: String(config.businessId || '').trim(),
        connectedNumber: String(config.connectedNumber || '').trim(),
        accessToken: String(config.accessToken || '').trim(),
        appSecret: String(config.appSecret || '').trim(),
        verifyToken: String(config.verifyToken || '').trim()
      },
      requiresAuth: true
    });
  }

  async function signOut() {
    unsubscribeTenantChanges();
    const { error } = await client.auth.signOut();
    if (error) throw error;
  }

  async function currentUser() {
    const { data, error } = await client.auth.getUser();
    if (error) throw error;
    return data.user || null;
  }

  window.BarbeCloud = {
    enabled,
    client,
    authSession,
    signIn,
    signUpOwner,
    ensureOwnerTenant,
    loadAccount,
    loadAppointments,
    updateTenantProfile,
    uploadBrandLogo,
    uploadGalleryPhoto,
    removeGalleryPhoto,
    removeBrandLogo,
    getTenantSettings,
    loadOrders,
    deleteOpenOrder,
    syncAccount,
    subscribeTenantChanges,
    unsubscribeTenantChanges,
    setStaffAccess,
    upsertStaffAccess,
    billingProductionHealth,
    createCheckoutSession,
    manageSubscription,
    createPortalSession,
    resetPassword,
    isPasswordRecovery,
    preparePasswordRecovery,
    updatePassword,
    loadBarberGrowthGoal,
    saveBarberGrowthGoal,
    signPayrollPeriod,
    loadAIReceptionistSettings,
    saveAIReceptionistSettings,
    loadAIWhatsAppChannel,
    saveAIWhatsAppChannel,
    listAIConversations,
    listAIMessages,
    setAIConversationStatus,
    testAIReceptionist,
    provisionAIWhatsApp,
    refreshAIWhatsAppStatus,
    refreshAIWhatsAppQR,
    loadMetaWhatsAppStatus,
    saveMetaWhatsAppConfig,
    signOut,
    currentUser
  };
})();
