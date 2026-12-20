create or replace function private.hhmm_to_min(p text)
returns integer language sql immutable as $$
  select coalesce(nullif(split_part(left(coalesce(p,'00:00'),5),':',1),'')::int,0)*60
       + coalesce(nullif(split_part(left(coalesce(p,'00:00'),5),':',2),'')::int,0)
$$;

-- Agendamento feito pelo link público ou pela Iara (só a chave de serviço executa)
create or replace function public.create_public_booking(
  p_tenant_id uuid, p_professional_id text, p_service_id text, p_client_name text, p_client_phone text,
  p_date text, p_time text, p_notes text default '', p_whatsapp_consent boolean default false, p_source text default 'online')
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  t record; v_prof jsonb; v_serv jsonb; v_tz text; v_today date; v_now_min int; v_date date;
  v_start int; v_dur int; v_end int; v_open int; v_close int; v_phone text; v_name text;
  v_client_id text; v_appt_id text; v_appt jsonb; v_now text;
begin
  select * into t from public.tenants where id = p_tenant_id;
  if not found then raise exception 'Barbearia não encontrada.'; end if;
  if lower(coalesce(t.subscription_status,'')) <> 'active' and not coalesce(t.trial_ends_at > now(), false) then
    raise exception 'Agendamento online indisponível no momento.';
  end if;
  if coalesce((t.settings->>'allowOnlineBooking')::boolean,false) is not true then
    raise exception 'Esta barbearia não está aceitando agendamentos online.';
  end if;

  v_name := left(trim(coalesce(p_client_name,'')),80);
  v_phone := right(regexp_replace(coalesce(p_client_phone,''),'\D','','g'),13);
  if length(v_name) < 2 or length(v_phone) < 10 then raise exception 'Informe nome e WhatsApp válidos.'; end if;
  if p_date !~ '^\d{4}-\d{2}-\d{2}$' or p_time !~ '^\d{2}:\d{2}$' then raise exception 'Data ou horário inválido.'; end if;
  v_date := p_date::date;

  select data into v_prof from public.tenant_entities
   where tenant_id=p_tenant_id and entity_type='professionals' and entity_id=p_professional_id;
  select data into v_serv from public.tenant_entities
   where tenant_id=p_tenant_id and entity_type='services' and entity_id=p_service_id;
  if v_prof is null or coalesce((v_prof->>'active')::boolean,true) is false
     or v_serv is null or coalesce((v_serv->>'active')::boolean,true) is false then
    raise exception 'Profissional ou serviço indisponível.';
  end if;

  v_tz := coalesce(nullif(t.settings->>'timezone',''),'America/Fortaleza');
  v_today := (now() at time zone v_tz)::date;
  v_now_min := extract(hour from (now() at time zone v_tz))::int*60 + extract(minute from (now() at time zone v_tz))::int;
  if v_date < v_today or v_date > v_today + 90 then raise exception 'Escolha uma data entre hoje e os próximos 90 dias.'; end if;

  v_start := private.hhmm_to_min(p_time);
  v_dur := greatest(5, coalesce(nullif(v_serv->>'duration','')::numeric,30)::int);
  v_end := v_start + v_dur;
  v_open := extract(hour from t.open_time)::int*60 + extract(minute from t.open_time)::int;
  v_close := extract(hour from t.close_time)::int*60 + extract(minute from t.close_time)::int;
  if v_start < v_open or v_end > v_close then raise exception 'Horário fora do funcionamento da barbearia.'; end if;
  if v_date = v_today and v_start < v_now_min + 30 then raise exception 'Escolha um horário com pelo menos 30 minutos de antecedência.'; end if;

  perform pg_advisory_xact_lock(hashtextextended('sync:' || p_tenant_id::text,0));

  if exists (
    select 1 from public.tenant_entities a
     left join public.tenant_entities s on s.tenant_id=a.tenant_id and s.entity_type='services' and s.entity_id=a.data->>'serviceId'
     where a.tenant_id=p_tenant_id and a.entity_type='appointments'
       and coalesce(a.professional_id, a.data->>'professionalId') = p_professional_id
       and a.data->>'date' = p_date
       and lower(coalesce(a.data->>'status','scheduled')) not in ('cancelled','noshow')
       and v_start < private.hhmm_to_min(a.data->>'time') + greatest(5,coalesce(nullif(s.data->>'duration','')::numeric,30)::int)
       and v_end > private.hhmm_to_min(a.data->>'time')
  ) or exists (
    select 1 from public.tenant_entities b
     where b.tenant_id=p_tenant_id and b.entity_type='blockedSlots'
       and coalesce(b.professional_id, b.data->>'professionalId') = p_professional_id
       and b.data->>'date' = p_date
       and v_start < private.hhmm_to_min(b.data->>'end') and v_end > private.hhmm_to_min(b.data->>'start')
  ) then
    raise exception 'Esse horário acabou de ser ocupado. Escolha outro.';
  end if;

  v_now := to_char(now() at time zone 'utc','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"');
  select entity_id into v_client_id from public.tenant_entities
   where tenant_id=p_tenant_id and entity_type='clients'
     and right(regexp_replace(coalesce(data->>'phone',''),'\D','','g'),11) = right(v_phone,11)
   limit 1;
  if v_client_id is null then
    v_client_id := gen_random_uuid()::text;
    insert into public.tenant_entities(tenant_id,entity_type,entity_id,data)
    values (p_tenant_id,'clients',v_client_id, jsonb_build_object(
      'id',v_client_id,'name',v_name,'phone',v_phone,'notes','','source',left(coalesce(p_source,'online'),20),
      'whatsappServiceConsent',coalesce(p_whatsapp_consent,false),'createdAt',v_now,'updatedAt',v_now,'lastVisit',''));
  end if;

  v_appt_id := gen_random_uuid()::text;
  v_appt := jsonb_build_object('id',v_appt_id,'clientId',v_client_id,'clientName',v_name,'clientPhone',v_phone,
    'professionalId',p_professional_id,'serviceId',p_service_id,'date',p_date,'time',p_time,
    'notes',left(coalesce(p_notes,''),500),'status','scheduled','type','appointment','source',left(coalesce(p_source,'online'),20),
    'confirmationStatus','pending','reminderSentAt','','reminderSentBy','','confirmationUpdatedAt','','confirmationUpdatedBy','',
    'whatsappServiceConsent',coalesce(p_whatsapp_consent,false),'createdAt',v_now);
  insert into public.tenant_entities(tenant_id,entity_type,entity_id,professional_id,client_id,data)
  values (p_tenant_id,'appointments',v_appt_id,p_professional_id,v_client_id,v_appt);

  return jsonb_build_object('id',v_appt_id,'date',p_date,'time',p_time,'clientName',v_name,
    'professionalId',p_professional_id,'serviceId',p_service_id);
end $$;

revoke all on function public.create_public_booking(uuid,text,text,text,text,text,text,text,boolean,text) from public, anon, authenticated;
grant execute on function public.create_public_booking(uuid,text,text,text,text,text,text,text,boolean,text) to service_role;

-- Bucket público para a logo da barbearia
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('barbeone-branding','barbeone-branding', true, 5242880, array['image/png','image/jpeg','image/webp'])
on conflict (id) do nothing;

create policy barbeone_branding_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'barbeone-branding'
              and public.current_tenant_role(((storage.foldername(name))[1])::uuid) = 'owner');
create policy barbeone_branding_delete on storage.objects for delete to authenticated
  using (bucket_id = 'barbeone-branding'
         and public.current_tenant_role(((storage.foldername(name))[1])::uuid) = 'owner');
