// BarbeOne — agendamento online pelo link público (agendar.html)
// Ações: info | availability | create. Usa a chave de serviço só no servidor.
import { createClient } from 'npm:@supabase/supabase-js@2.57.4';

const admin = createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '', {
  auth: { persistSession: false, autoRefreshToken: false },
});

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

const safe = (v: unknown, max = 200) => String(v ?? '').trim().slice(0, max);
const toMin = (v: unknown) => { const [h, m] = String(v || '00:00').slice(0, 5).split(':').map(Number); return (h || 0) * 60 + (m || 0); };
const hhmm = (n: number) => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function todayTz(tz: string) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}
function nowMinTz(tz: string) {
  const p = new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  return Number(p.find(x => x.type === 'hour')?.value || 0) * 60 + Number(p.find(x => x.type === 'minute')?.value || 0);
}
function operational(t: any) {
  if (String(t?.subscription_status || '').toLowerCase() === 'active') return true;
  const end = t?.trial_ends_at ? new Date(t.trial_ends_at).getTime() : 0;
  return end > Date.now();
}

async function loadTenant(tenantId: string) {
  const { data: tenant, error } = await admin.from('tenants')
    .select('id,name,phone,address,city,state,open_time,close_time,settings,subscription_status,trial_ends_at')
    .eq('id', tenantId).maybeSingle();
  if (error) throw error;
  if (!tenant || !operational(tenant) || tenant.settings?.allowOnlineBooking !== true) return null;
  return tenant;
}

async function catalog(tenantId: string, types: string[]) {
  const { data, error } = await admin.from('tenant_entities')
    .select('entity_type,entity_id,professional_id,data').eq('tenant_id', tenantId).in('entity_type', types);
  if (error) throw error;
  return data || [];
}

const isActive = (r: any) => r.data?.active !== false && r.data?.onlineBooking !== false;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return json({ ok: false, error: 'Método não permitido.' }, 405);
  try {
    const body = await req.json().catch(() => ({}));
    const action = safe(body?.action, 20);
    const tenantId = safe(body?.tenantId, 60);
    if (!UUID.test(tenantId)) return json({ ok: false, error: 'Link de agendamento inválido.' }, 400);

    const tenant = await loadTenant(tenantId);
    if (!tenant) return json({ ok: false, error: 'Esta barbearia não está aceitando agendamentos online no momento.' }, 404);
    const tz = safe(tenant.settings?.timezone || 'America/Fortaleza', 60);
    const today = todayTz(tz);

    if (action === 'info') {
      const rows = await catalog(tenantId, ['professionals', 'services', 'serviceCategories']);
      const photo = (v: unknown) => { const x = String(v || ''); return /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(x) && x.length < 120000 ? x : ''; };
      const activePros = rows.filter(r => r.entity_type === 'professionals' && isActive(r) && r.data?.onlineBooking !== false);
      const professionals = activePros
        .map(r => ({ id: r.entity_id, name: safe(r.data?.nickname || r.data?.name, 80) || 'Profissional', photo: photo(r.data?.photo), serviceIds: Array.isArray(r.data?.serviceIds) ? r.data.serviceIds.slice(0, 300).map((x: unknown) => safe(x, 120)) : [] }));
      const services = rows.filter(r => r.entity_type === 'services' && isActive(r) && r.data?.onlineBooking !== false)
        .map(r => ({ id: r.entity_id, name: safe(r.data?.name, 100) || 'Serviço', price: r.data?.showPrice === false ? null : Number(r.data?.price || 0), priceFrom: safe(r.data?.priceType, 20) === 'from', duration: Math.max(5, Number(r.data?.duration || 30)), categoryId: safe(r.data?.categoryId, 120), photo: photo(r.data?.photo) }));
      const usedCats = new Set(services.map(x => x.categoryId).filter(Boolean));
      const categories = rows.filter(r => r.entity_type === 'serviceCategories' && r.data?.active !== false && usedCats.has(r.entity_id))
        .map(r => ({ id: r.entity_id, name: safe(r.data?.name, 60) || 'Categoria' }));
      // horário de atendimento por dia da semana (0=domingo): junta o horário dos profissionais; sem cadastro vale o da barbearia
      const open0 = String(tenant.open_time || '09:00').slice(0, 5), close0 = String(tenant.close_time || '20:00').slice(0, 5);
      const hours = Array.from({ length: 7 }, (_, d) => {
        let lo = 9999, hi = -1, any = false;
        for (const r of activePros) {
          const wh = Array.isArray(r.data?.workHours) ? r.data.workHours : [];
          if (!wh.length) { any = true; lo = Math.min(lo, toMin(open0)); hi = Math.max(hi, toMin(close0)); continue; }
          const row = wh.find((h: any) => Number(h?.d) === d);
          if (!row) continue;
          for (const [a, z] of [[row.a1, row.b1], [row.a2, row.b2]]) if (a && z) { any = true; lo = Math.min(lo, toMin(a)); hi = Math.max(hi, toMin(z)); }
        }
        if (!activePros.length) return { open: open0, close: close0 };
        return any && hi > lo ? { open: hhmm(lo), close: hhmm(hi) } : null;
      });
      const pg = tenant.settings?.bookingPage || {};
      const list = (v: unknown, n: number) => Array.isArray(v) ? v.slice(0, n).map(x => safe(x, 40)).filter(Boolean) : [];
      // galeria: só aceita fotos do próprio salão no bucket público do BarbeOne
      const galPath = `/storage/v1/object/public/barbeone-branding/${tenantId}/gallery/`;
      const okGal = (u: string) => { try { const x = new URL(u); return x.protocol === 'https:' && x.hostname.endsWith('.supabase.co') && x.pathname.startsWith(galPath) && !x.search && /^[A-Za-z0-9._\-/]+$/.test(x.pathname); } catch (_) { return false; } };
      const gallery = (Array.isArray(pg.gallery) ? pg.gallery : []).map((g: any) => safe(g?.url, 500)).filter(okGal).slice(0, 12);
      const page = { about: safe(pg.about, 1200), instagram: safe(pg.instagram, 60).replace(/^@/, ''), whatsapp: safe(pg.whatsapp, 30), amenities: list(pg.amenities, 12), payments: list(pg.payments, 12), gallery };
      const b = tenant.settings?.branding || {};
      return json({
        ok: true, today,
        tenant: {
          name: tenant.name || 'Barbearia', phone: safe(tenant.phone, 40), address: tenant.address || '', city: tenant.city || '', state: tenant.state || '',
          hours, page,
          openTime: String(tenant.open_time || '09:00').slice(0, 5), closeTime: String(tenant.close_time || '20:00').slice(0, 5),
          branding: { displayName: safe(b.displayName, 80), primaryColor: safe(b.primaryColor, 20), secondaryColor: safe(b.secondaryColor, 20), logoUrl: safe(b.logoUrl, 500) },
        },
        professionals, services, categories,
      });
    }

    if (action === 'availability') {
      const professionalId = safe(body?.professionalId, 120), serviceId = safe(body?.serviceId, 120), date = safe(body?.date, 10);
      if (!professionalId || !serviceId || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return json({ ok: false, error: 'Escolha profissional, serviço e data.' }, 400);
      if (date < today) return json({ ok: true, slots: [] });
      const rows = await catalog(tenantId, ['professionals', 'services', 'appointments', 'blockedSlots']);
      const prof = rows.find(r => r.entity_type === 'professionals' && r.entity_id === professionalId && isActive(r));
      const serv = rows.find(r => r.entity_type === 'services' && r.entity_id === serviceId && isActive(r));
      if (!prof || !serv || prof.data?.onlineBooking === false || serv.data?.onlineBooking === false) return json({ ok: false, error: 'Profissional ou serviço indisponível.' }, 400);
      const proServices = Array.isArray(prof.data?.serviceIds) ? prof.data.serviceIds.map(String) : [];
      if (proServices.length && !proServices.includes(serviceId)) return json({ ok: false, error: 'Este profissional não faz o serviço escolhido.' }, 400);
      const duration = Math.max(5, Number(serv.data?.duration || 30));
      const durations = new Map(rows.filter(r => r.entity_type === 'services').map(r => [r.entity_id, Math.max(5, Number(r.data?.duration || 30))]));
      const ofDay = (r: any) => String(r.professional_id || r.data?.professionalId || '') === professionalId && String(r.data?.date || '') === date;
      const appts = rows.filter(r => r.entity_type === 'appointments' && ofDay(r) && !['cancelled', 'noshow'].includes(String(r.data?.status || 'scheduled').toLowerCase()));
      const blocks = rows.filter(r => r.entity_type === 'blockedSlots' && ofDay(r));
      const open = toMin(tenant.open_time || '09:00'), close = toMin(tenant.close_time || '20:00');
      const minStart = date === today ? nowMinTz(tz) + 30 : -1;
      const slots: string[] = [];
      // horário de trabalho do profissional (Cadastro de Profissional › Horário de Trabalho); sem cadastro vale o da barbearia
      const wh = Array.isArray(prof.data?.workHours) ? prof.data.workHours : [];
      let periods: [number, number][] = [[open, close]];
      if (wh.length) {
        const day = new Date(`${date}T12:00:00Z`).getUTCDay();
        const row = wh.find((h: any) => Number(h?.d) === day);
        periods = row ? [[row.a1, row.b1], [row.a2, row.b2]].filter(x => x[0] && x[1]).map(x => [toMin(x[0]), toMin(x[1])] as [number, number]) : [];
      }
      for (const [pStart, pEnd] of periods) for (let start = pStart; start + duration <= pEnd; start += 15) {
        const end = start + duration;
        if (start < minStart) continue;
        if (blocks.some(r => start < toMin(r.data?.end) && end > toMin(r.data?.start))) continue;
        if (appts.some(r => { const s = toMin(r.data?.time); const d = durations.get(String(r.data?.serviceId || '')) || 30; return start < s + d && end > s; })) continue;
        slots.push(hhmm(start));
      }
      return json({ ok: true, slots });
    }

    if (action === 'create') {
      if (safe(body?.website, 100)) return json({ ok: false, error: 'Não foi possível confirmar o agendamento.' }, 400); // campo isca contra robôs
      const payload = {
        p_tenant_id: tenantId,
        p_professional_id: safe(body?.professionalId, 120),
        p_service_id: safe(body?.serviceId, 120),
        p_client_name: safe(body?.clientName, 80),
        p_client_phone: safe(body?.clientPhone, 30),
        p_date: safe(body?.date, 10),
        p_time: safe(body?.time, 5),
        p_notes: safe(body?.notes, 500),
        p_whatsapp_consent: body?.whatsappServiceConsent === true,
        p_source: 'online',
      };
      const { data, error } = await admin.rpc('create_public_booking', payload);
      if (error) return json({ ok: false, error: String(error.message || 'Não foi possível agendar.') }, 409);
      const rows = await catalog(tenantId, ['professionals', 'services']);
      const prof = rows.find(r => r.entity_type === 'professionals' && r.entity_id === payload.p_professional_id);
      const serv = rows.find(r => r.entity_type === 'services' && r.entity_id === payload.p_service_id);
      return json({ ok: true, booking: { ...(data || {}), professionalName: prof?.data?.name || 'Profissional', serviceName: serv?.data?.name || 'Serviço' } });
    }

    return json({ ok: false, error: 'Ação inválida.' }, 400);
  } catch (err) {
    console.error('public-booking', err);
    return json({ ok: false, error: 'Erro ao processar o agendamento. Tente novamente.' }, 500);
  }
});
