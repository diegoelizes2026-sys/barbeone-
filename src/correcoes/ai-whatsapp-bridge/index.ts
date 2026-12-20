import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.57.4';

const SUPABASE_URL = Deno.env.get('SUPABASE_URL') || '';
const SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
const admin = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type':'application/json; charset=utf-8', 'Cache-Control':'no-store' } });
}
function safe(v: unknown, max = 1200) { return String(v ?? '').trim().slice(0, max); }
function digits(v: unknown) { return String(v ?? '').replace(/\D/g,''); }
function toMinutes(v: unknown) { const [h,m]=String(v||'00:00').slice(0,5).split(':').map(Number); return (Number(h)||0)*60+(Number(m)||0); }
function hhmm(n: number) { return `${String(Math.floor(n/60)).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`; }
function todayTz(timeZone='America/Fortaleza') { return new Intl.DateTimeFormat('en-CA',{timeZone,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()); }
function currentMinutesTz(timeZone='America/Fortaleza') {
  const p=new Intl.DateTimeFormat('en-US',{timeZone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());
  return Number(p.find(x=>x.type==='hour')?.value||0)*60+Number(p.find(x=>x.type==='minute')?.value||0);
}
function norm(v: unknown) { return String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim(); }
function authorized(req: Request) {
  if (!SERVICE_ROLE_KEY) return false;
  const token=(req.headers.get('Authorization')||'').replace(/^Bearer\s+/i,'').trim();
  return token === SERVICE_ROLE_KEY;
}
async function logAction(tenantId:string, conversationId:string|null, actionType:string, status:string, input:any={}, result:any={}, errorMessage:string|null=null) {
  await admin.from('ai_action_log').insert({tenant_id:tenantId,conversation_id:conversationId,action_type:actionType,status,input,result,error_message:errorMessage}).then(()=>{});
}
async function saveMessage(tenantId:string, conversationId:string, direction:'inbound'|'outbound', senderType:'client'|'ai'|'human'|'system', body:string, providerMessageId?:string) {
  if (providerMessageId) {
    const { data: existing } = await admin.from('ai_messages').select('id').eq('tenant_id',tenantId).eq('provider_message_id',providerMessageId).limit(1);
    if (existing?.length) return existing[0];
  }
  const { data, error } = await admin.from('ai_messages').insert({tenant_id:tenantId,conversation_id:conversationId,direction,sender_type:senderType,body:safe(body,4000),provider_message_id:providerMessageId||null}).select('id').single();
  if (error) throw error;
  return data;
}
async function getTenantBundle(tenantId:string) {
  const [{data:tenant,error:te},{data:settings,error:se},{data:channel,error:ce}] = await Promise.all([
    admin.from('tenants').select('id,name,phone,address,city,state,open_time,close_time,settings,plan,subscription_status,trial_ends_at').eq('id',tenantId).maybeSingle(),
    admin.from('ai_receptionist_settings').select('*').eq('tenant_id',tenantId).maybeSingle(),
    admin.from('ai_whatsapp_channels').select('*').eq('tenant_id',tenantId).maybeSingle(),
  ]);
  if (te) throw te; if (se) throw se; if (ce) throw ce;
  if (!tenant) throw new Error('Barbearia não encontrada.');
  return {tenant,settings,channel};
}
function operational(tenant:any) {
  const status=String(tenant?.subscription_status||'trial').toLowerCase();
  if(status==='active') return ['pro','business'].includes(String(tenant?.plan||'').toLowerCase());
  const end=tenant?.trial_ends_at?new Date(tenant.trial_ends_at):null;
  return Boolean(end && !Number.isNaN(end.getTime()) && end.getTime()>Date.now());
}

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') return json({ok:false,error:'Método não permitido.'},405);
  if (!authorized(req)) return json({ok:false,error:'Integração não autorizada.'},401);
  try {
    const body=await req.json().catch(()=>({}));
    const action=safe(body?.action,50);
    const tenantId=safe(body?.tenantId,80);
    if(!tenantId) return json({ok:false,error:'tenantId obrigatório.'},400);

    if(action==='context') {
      const bundle=await getTenantBundle(tenantId);
      if(!operational(bundle.tenant)) return json({ok:true,shouldReply:false,reason:'subscription_inactive'});
      if(bundle.settings?.enabled!==true) return json({ok:true,shouldReply:false,reason:'ai_disabled'});
      const externalContactId=safe(body?.externalContactId||body?.clientPhone,120);
      const clientName=safe(body?.clientName||'Cliente',80);
      const clientPhone=digits(body?.clientPhone||externalContactId).slice(-13);
      const message=safe(body?.message,4000);
      const providerMessageId=safe(body?.providerMessageId,180);
      if(!externalContactId||!message) return json({ok:false,error:'Contato e mensagem são obrigatórios.'},400);

      const now=new Date().toISOString();
      // Creating a conversation must never reopen an existing human handoff.
      const { error: createErr } = await admin.from('ai_conversations').upsert({
        tenant_id:tenantId,channel:'whatsapp',external_contact_id:externalContactId,
        client_name:clientName,client_phone:clientPhone,status:'open',
        last_message_at:now,updated_at:now,
        metadata:{provider:'evolution',instance:body?.instanceName||bundle.channel?.instance_name||''}
      },{onConflict:'tenant_id,channel,external_contact_id',ignoreDuplicates:true});
      if(createErr) throw createErr;
      const { data: conv, error: convErr } = await admin.from('ai_conversations')
        .select('*').eq('tenant_id',tenantId).eq('channel','whatsapp')
        .eq('external_contact_id',externalContactId).single();
      if(convErr) throw convErr;
      const {error: touchErr}=await admin.from('ai_conversations')
        .update({last_message_at:now,updated_at:now}).eq('id',conv.id).eq('tenant_id',tenantId);
      if(touchErr) throw touchErr;
      await saveMessage(tenantId,conv.id,'inbound','client',message,providerMessageId||undefined);

      const handoffWords=Array.isArray(bundle.settings?.handoff_keywords)?bundle.settings.handoff_keywords:['humano','atendente','gerente'];
      const wantsHuman=conv.status==='handoff' || conv.status==='closed' || bundle.settings?.handoff_enabled!==false && handoffWords.some((w:string)=>norm(w)&&norm(message).includes(norm(w)));
      if(wantsHuman) {
        await admin.from('ai_conversations').update({status:'handoff',updated_at:now,last_message_at:now}).eq('id',conv.id).eq('tenant_id',tenantId);
        await logAction(tenantId,conv.id,'handoff_requested','success',{message},{reason:'keyword'});
      }

      const [{data:entities,error:ee},{data:recent,error:re}] = await Promise.all([
        admin.from('tenant_entities').select('entity_type,entity_id,data').eq('tenant_id',tenantId).in('entity_type',['professionals','services']),
        admin.from('ai_messages').select('sender_type,body,created_at').eq('tenant_id',tenantId).eq('conversation_id',conv.id).order('created_at',{ascending:false}).limit(12)
      ]);
      if(ee) throw ee; if(re) throw re;
      const professionals=(entities||[]).filter((x:any)=>x.entity_type==='professionals'&&x.data?.active!==false).map((x:any)=>({id:x.entity_id,name:safe(x.data?.name,80)}));
      const services=(entities||[]).filter((x:any)=>x.entity_type==='services'&&x.data?.active!==false).map((x:any)=>({id:x.entity_id,name:safe(x.data?.name,100),price:Number(x.data?.price||0),duration:Math.max(5,Number(x.data?.duration||30))}));
      const rules=bundle.settings?.business_rules||{};
      const timezone=safe(rules.timezone||'America/Fortaleza',80);
      return json({
        ok:true,shouldReply:!wantsHuman,handoff:wantsHuman,conversationId:conv.id,
        assistant:{name:bundle.settings?.assistant_name||'Iara',tone:bundle.settings?.tone||'profissional e acolhedor',welcomeMessage:bundle.settings?.welcome_message||'',autoBook:bundle.settings?.auto_book!==false,autoConfirm:bundle.settings?.auto_confirm!==false},
        tenant:{name:bundle.tenant.name||'Barbearia',phone:bundle.tenant.phone||'',address:bundle.tenant.address||'',city:bundle.tenant.city||'',state:bundle.tenant.state||'',openTime:String(bundle.tenant.open_time||'09:00').slice(0,5),closeTime:String(bundle.tenant.close_time||'20:00').slice(0,5),allowOnlineBooking:bundle.tenant?.settings?.allowOnlineBooking===true},
        rules:{...rules,timezone,today:todayTz(timezone)},professionals,services,recentMessages:(recent||[]).reverse()
      });
    }

    if(action==='availability') {
      const bundle=await getTenantBundle(tenantId);
      if(!operational(bundle.tenant)) return json({ok:false,error:'Plano sem acesso à Iara.'},403);
      if(bundle.settings?.enabled!==true) return json({ok:false,error:'Recepcionista IA desativada.'},403);
      const professionalId=safe(body?.professionalId,120),serviceId=safe(body?.serviceId,120),date=safe(body?.date,10);
      if(!professionalId||!serviceId||!/^\d{4}-\d{2}-\d{2}$/.test(date)) return json({ok:false,error:'Profissional, serviço e data são obrigatórios.'},400);
      const {data:rows,error}=await admin.from('tenant_entities').select('entity_type,entity_id,professional_id,data').eq('tenant_id',tenantId).in('entity_type',['professionals','services','appointments','blockedSlots']);
      if(error) throw error;
      const professional=(rows||[]).find((r:any)=>r.entity_type==='professionals'&&r.entity_id===professionalId&&r.data?.active!==false);
      const service=(rows||[]).find((r:any)=>r.entity_type==='services'&&r.entity_id===serviceId&&r.data?.active!==false);
      if(!professional||!service) return json({ok:false,error:'Profissional ou serviço indisponível.'},400);
      const duration=Math.max(5,Number(service.data?.duration||30));
      const serviceDurations=new Map<string,number>((rows||[]).filter((r:any)=>r.entity_type==='services').map((r:any)=>[r.entity_id,Math.max(5,Number(r.data?.duration||30))]));
      const appointments=(rows||[]).filter((r:any)=>r.entity_type==='appointments'&&String(r.professional_id||r.data?.professionalId||'')===professionalId&&String(r.data?.date||'')===date&&!['cancelled','noshow'].includes(String(r.data?.status||'scheduled').toLowerCase()));
      const blocked=(rows||[]).filter((r:any)=>r.entity_type==='blockedSlots'&&String(r.professional_id||r.data?.professionalId||'')===professionalId&&String(r.data?.date||'')===date);
      const rules=bundle.settings?.business_rules||{}; const timezone=safe(rules.timezone||'America/Fortaleza',80); const today=todayTz(timezone);
      if(date<today) return json({ok:true,slots:[]});
      const minLead=Math.max(0,Number(rules.minLeadMinutes||30)); const current=date===today?currentMinutesTz(timezone):-1;
      const slots:string[]=[]; const open=toMinutes(bundle.tenant.open_time||'09:00'),close=toMinutes(bundle.tenant.close_time||'20:00');
      for(let start=open;start+duration<=close;start+=15){
        const end=start+duration; if(current>=0&&start<current+minLead) continue;
        const blockedConflict=blocked.some((r:any)=>start<toMinutes(r.data?.end)&&end>toMinutes(r.data?.start));
        if(blockedConflict) continue;
        const busy=appointments.some((r:any)=>{const s=toMinutes(r.data?.time);const d=serviceDurations.get(String(r.data?.serviceId||''))||30;return start<s+d&&end>s;});
        if(!busy) slots.push(hhmm(start)); if(slots.length>=12) break;
      }
      await logAction(tenantId,safe(body?.conversationId,80)||null,'check_availability','success',{professionalId,serviceId,date},{slots});
      return json({ok:true,professional:{id:professionalId,name:professional.data?.name||'Profissional'},service:{id:serviceId,name:service.data?.name||'Serviço',price:Number(service.data?.price||0),duration},date,slots});
    }

    if(action==='book') {
      const bundle=await getTenantBundle(tenantId);
      if(!operational(bundle.tenant)) return json({ok:false,error:'Plano sem acesso à Iara.'},403);
      if(bundle.settings?.enabled!==true||bundle.settings?.auto_book===false) return json({ok:false,error:'Agendamento pela IA está desativado.'},403);
      if(bundle.tenant?.settings?.allowOnlineBooking!==true) return json({ok:false,error:'Ative o agendamento online no BarbeOne para a Iara registrar horários.'},409);
      const payload={
        p_tenant_id:tenantId,p_professional_id:safe(body?.professionalId,120),p_service_id:safe(body?.serviceId,120),p_client_name:safe(body?.clientName,80),p_client_phone:safe(body?.clientPhone,30),p_date:safe(body?.date,10),p_time:safe(body?.time,5),p_notes:safe(body?.notes||'Agendado pela Iara no WhatsApp',500)
      };
      const conversationId=safe(body?.conversationId,80)||null;
      const {data,error}=await admin.rpc('create_public_booking',payload);
      if(error){await logAction(tenantId,conversationId,'create_booking','failed',payload,{},String(error.message||''));return json({ok:false,error:String(error.message||'Não foi possível agendar.')},409);}
      const {data:refs}=await admin.from('tenant_entities').select('entity_type,entity_id,data').eq('tenant_id',tenantId).in('entity_type',['professionals','services']).in('entity_id',[payload.p_professional_id,payload.p_service_id]);
      const professional=(refs||[]).find((x:any)=>x.entity_type==='professionals'&&x.entity_id===payload.p_professional_id);
      const service=(refs||[]).find((x:any)=>x.entity_type==='services'&&x.entity_id===payload.p_service_id);
      const result={...(data||{}),clientName:payload.p_client_name,professionalName:professional?.data?.name||'Profissional',serviceName:service?.data?.name||'Serviço'};
      await logAction(tenantId,conversationId,'create_booking','success',payload,result);
      return json({ok:true,booking:result});
    }

    if(action==='outbound') {
      const conversationId=safe(body?.conversationId,80),message=safe(body?.message,4000),providerMessageId=safe(body?.providerMessageId,180);
      if(!conversationId||!message) return json({ok:false,error:'conversationId e mensagem são obrigatórios.'},400);
      await saveMessage(tenantId,conversationId,'outbound','ai',message,providerMessageId||undefined);
      await admin.from('ai_conversations').update({last_message_at:new Date().toISOString(),updated_at:new Date().toISOString()}).eq('tenant_id',tenantId).eq('id',conversationId);
      await logAction(tenantId,conversationId,'whatsapp_reply','success',{},{message});
      return json({ok:true});
    }

    if(action==='handoff') {
      const conversationId=safe(body?.conversationId,80); if(!conversationId) return json({ok:false,error:'conversationId obrigatório.'},400);
      await admin.from('ai_conversations').update({status:'handoff',last_message_at:new Date().toISOString(),updated_at:new Date().toISOString()}).eq('tenant_id',tenantId).eq('id',conversationId);
      await logAction(tenantId,conversationId,'handoff','success',body?.reason?{reason:safe(body.reason,300)}:{});
      return json({ok:true});
    }

    if(action==='connection') {
      const patch:any={updated_at:new Date().toISOString(),last_event_at:new Date().toISOString()};
      const status=safe(body?.status,30); if(['configured','connecting','connected','disconnected','error'].includes(status)) patch.connection_status=status;
      if(body?.connectedNumber!==undefined) patch.connected_number=safe(body.connectedNumber,40);
      if(body?.instanceName!==undefined) patch.instance_name=safe(body.instanceName,120);
      if(body?.lastError!==undefined) patch.last_error=safe(body.lastError,1000)||null;
      if(body?.metadata&&typeof body.metadata==='object') patch.metadata=body.metadata;
      const {error}=await admin.from('ai_whatsapp_channels').update(patch).eq('tenant_id',tenantId); if(error) throw error;
      return json({ok:true});
    }

    return json({ok:false,error:'Ação inválida.'},400);
  } catch(err) {
    console.error('ai-whatsapp-bridge',err);
    return json({ok:false,error:err instanceof Error?err.message:'Falha interna da integração WhatsApp.'},500);
  }
});
