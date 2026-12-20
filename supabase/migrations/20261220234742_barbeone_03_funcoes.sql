-- Cria (ou devolve) a barbearia do usuário logado como dono
create or replace function public.create_owner_tenant(p_owner_name text default null)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); v_tenant uuid; v_name text;
begin
  if v_uid is null then raise exception 'Faça login para continuar'; end if;
  select tenant_id into v_tenant from public.tenant_members where user_id = v_uid and active limit 1;
  if v_tenant is not null then return v_tenant; end if;
  perform pg_advisory_xact_lock(hashtextextended('owner:' || v_uid::text, 0));
  select tenant_id into v_tenant from public.tenant_members where user_id = v_uid limit 1;
  if v_tenant is not null then return v_tenant; end if;
  v_name := left(coalesce(nullif(trim(p_owner_name),''),
                          (select raw_user_meta_data->>'full_name' from auth.users where id = v_uid), ''), 120);
  insert into public.profiles(user_id, full_name) values (v_uid, v_name)
    on conflict (user_id) do update set full_name = coalesce(nullif(excluded.full_name,''), profiles.full_name), updated_at = now();
  insert into public.tenants(owner_id) values (v_uid) returning id into v_tenant;
  insert into public.tenant_members(tenant_id, user_id, role) values (v_tenant, v_uid, 'owner');
  return v_tenant;
end $$;

-- Atualiza os dados da barbearia (dono e gerente; gerente não altera a marca)
create or replace function public.update_tenant_profile(p_tenant_id uuid, p_name text, p_phone text, p_address text, p_city text, p_state text, p_open_time text, p_close_time text, p_monthly_goal numeric, p_onboarded boolean, p_settings jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare
  v_role text := public.current_tenant_role(p_tenant_id);
  v_settings jsonb := coalesce(p_settings,'{}'::jsonb);
  v_existing_branding jsonb;
begin
  if v_role is null or v_role not in ('owner','manager') then
    raise exception 'Sem permissão para atualizar a empresa';
  end if;
  perform private.assert_billing_access(p_tenant_id);
  if v_role = 'manager' then
    select settings->'branding' into v_existing_branding from public.tenants where id = p_tenant_id;
    if v_existing_branding is null then v_settings := v_settings - 'branding';
    else v_settings := jsonb_set(v_settings, '{branding}', v_existing_branding, true); end if;
  end if;
  update public.tenants
     set name = left(coalesce(p_name,''),120),
         phone = left(coalesce(p_phone,''),40),
         address = left(coalesce(p_address,''),200),
         city = left(coalesce(p_city,''),80),
         state = upper(left(coalesce(p_state,''),2)),
         open_time = coalesce(nullif(p_open_time,''),'09:00')::time,
         close_time = coalesce(nullif(p_close_time,''),'20:00')::time,
         monthly_goal = greatest(coalesce(p_monthly_goal,0),0),
         onboarded = coalesce(p_onboarded,false),
         settings = v_settings,
         updated_at = now()
   where id = p_tenant_id;
end $$;

-- Desliga a Iara quando o plano não dá direito a ela
create or replace function private.disable_iara_when_plan_ineligible()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not (
    (lower(coalesce(new.subscription_status,'')) = 'active' and lower(coalesce(new.plan,'')) in ('pro','business'))
    or (lower(coalesce(new.subscription_status,'')) <> 'active' and coalesce(new.trial_ends_at > now(),false))
  ) then
    update public.ai_receptionist_settings set enabled = false, updated_at = now()
     where tenant_id = new.id and enabled = true;
  end if;
  return new;
end $$;
create trigger tenants_disable_iara after update of plan, subscription_status, trial_ends_at on public.tenants
  for each row execute function private.disable_iara_when_plan_ineligible();

-- Sincronização segura (cada alteração leva o dado que a tela viu)
create or replace function public.sync_tenant_entities_v2(p_tenant_id uuid, p_collections jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare
  v_role text := public.current_tenant_role(p_tenant_id);
  v_self_prof text := public.current_tenant_professional(p_tenant_id);
  v_known text[] := array['orders','cash','cashClosings','cashSession','appointments','clients','professionals','services','goals',
    'blockedSlots','waitingList','packages','serviceCategories','products','messageTemplates','promotions','satisfaction',
    'reminders','loyaltyTransactions','coupons','subscriptionPlans','clientSubscriptions','expenses','inventoryMovements',
    'payrollPeriods','payrollAdjustments','supportTickets'];
  v_key text; v_items jsonb; v_item jsonb; v_entity_id text; v_prof text; v_client text;
  v_allowed boolean; v_delete_all boolean; v_effective_plan text; v_plan_limit integer;
  v_active_professionals integer; v_existing_status text; v_current jsonb; v_current_prof text; v_exists boolean;
begin
  if v_role is null then raise exception 'Usuário não pertence à barbearia'; end if;
  perform private.assert_billing_access(p_tenant_id);
  perform pg_advisory_xact_lock(hashtextextended('sync:' || p_tenant_id::text,0));
  if p_collections is null or jsonb_typeof(p_collections) <> 'object' then raise exception 'Payload inválido'; end if;

  for v_key, v_items in select key, value from jsonb_each(p_collections) loop
    if not (v_key = any(v_known)) then raise exception 'Coleção % desconhecida', v_key; end if;
    if jsonb_typeof(v_items) <> 'array' then raise exception 'Coleção % inválida', v_key; end if;
    if jsonb_array_length(v_items) > 5000 then raise exception 'Muitas alterações de uma vez em %', v_key; end if;
    v_allowed := false; v_delete_all := false;
    if v_role = 'owner' then
      v_allowed := true;
      v_delete_all := v_key not in ('orders','appointments');
    elsif v_role = 'manager' then
      v_allowed := v_key not in ('payrollPeriods','payrollAdjustments');
      v_delete_all := v_allowed and v_key not in ('orders','appointments');
    elsif v_role = 'cashier' then
      v_allowed := v_key in ('appointments','clients','orders','cash','cashClosings','cashSession','products','inventoryMovements',
                             'reminders','waitingList','clientSubscriptions','supportTickets');
      -- caixa não apaga lançamentos nem fechamentos de caixa
      v_delete_all := v_allowed and v_key not in ('supportTickets','orders','appointments','cash','cashClosings','inventoryMovements');
    elsif v_role = 'barber' then
      v_allowed := v_key in ('clients','orders','supportTickets');
      v_delete_all := false;
    end if;
    if not v_allowed then raise exception 'Perfil % não pode alterar %', v_role, v_key; end if;

    for v_item in select value from jsonb_array_elements(v_items) loop
      v_entity_id := left(coalesce(nullif(v_item->>'id',''),gen_random_uuid()::text),120);
      v_prof := nullif(v_item->>'professionalId','');
      v_client := nullif(v_item->>'clientId','');
      if not (v_item ? 'expected') then raise exception 'SYNC_BASELINE_REQUIRED'; end if;
      select data, professional_id into v_current, v_current_prof
        from public.tenant_entities
       where tenant_id=p_tenant_id and entity_type=v_key and entity_id=v_entity_id
       for update;
      v_exists := found;
      if v_role='barber' and v_key='orders' and v_exists and v_current_prof is distinct from v_self_prof then
        raise exception 'Barbeiro só pode alterar a própria comanda';
      end if;
      if v_role in ('barber','cashier') and v_key='supportTickets' and v_exists and v_current_prof is distinct from v_self_prof then
        raise exception 'Colaborador só pode alterar o próprio chamado';
      end if;
      if (v_exists and v_current is distinct from v_item->'expected')
         or (not v_exists and v_item->'expected' <> 'null'::jsonb) then
        if v_exists and coalesce(v_item->>'op','upsert')='upsert' and v_current = v_item->'data' then continue; end if;
        raise exception 'SYNC_CONFLICT: dados alterados em outra sessão. Atualize a página antes de repetir a alteração.';
      end if;
      if v_item->>'op'='delete' then
        if not v_exists then continue; end if;
        if not v_delete_all then raise exception 'Exclusão não permitida para esta coleção'; end if;
        delete from public.tenant_entities where tenant_id=p_tenant_id and entity_type=v_key and entity_id=v_entity_id;
        continue;
      end if;
      if jsonb_typeof(coalesce(v_item->'data','{}'::jsonb)) <> 'object' then raise exception 'Registro inválido em %', v_key; end if;
      if v_role='barber' and v_key='orders' and coalesce(v_prof,'')<>coalesce(v_self_prof,'') then
        raise exception 'Barbeiro só pode alterar a própria comanda';
      end if;
      if v_role='barber' and v_key='orders' and coalesce(v_item->'data'->>'status','open') in ('closed','cancelled','noshow') then
        v_existing_status := v_current->>'status';
        if coalesce(v_existing_status,'open') not in ('closed','cancelled','noshow') then
          raise exception 'Barbeiro não pode fechar, cancelar ou marcar ausência em comanda';
        else continue; end if;
      end if;
      if v_role in ('barber','cashier') and v_key='supportTickets' and coalesce(v_prof,'')<>coalesce(v_self_prof,'') then
        raise exception 'Colaborador só pode alterar o próprio chamado';
      end if;
      if v_key='orders' and v_exists
         and coalesce(v_current->>'status','open') in ('closed','cancelled','noshow')
         and coalesce(v_item->'data'->>'status','open') is distinct from v_current->>'status' then
        raise exception 'Comanda encerrada não pode ser reaberta pela sincronização';
      end if;
      insert into public.tenant_entities(tenant_id,entity_type,entity_id,professional_id,client_id,data,updated_at)
      values(p_tenant_id,v_key,v_entity_id,v_prof,v_client,coalesce(v_item->'data','{}'::jsonb),now())
      on conflict (tenant_id,entity_type,entity_id) do update
        set professional_id=excluded.professional_id, client_id=excluded.client_id, data=excluded.data, updated_at=now();
    end loop;
  end loop;

  if p_collections ? 'professionals' then
    select plan into v_effective_plan from public.tenants where id=p_tenant_id;
    v_plan_limit := case v_effective_plan when 'start' then 3 when 'pro' then 8 else null end;
    if v_plan_limit is not null then
      select count(*) into v_active_professionals from public.tenant_entities
       where tenant_id=p_tenant_id and entity_type='professionals' and coalesce((data->>'active')::boolean,true);
      if v_active_professionals>v_plan_limit then raise exception 'Limite de profissionais do plano excedido'; end if;
    end if;
  end if;
end $$;

-- Agenda da barbearia
create or replace function public.list_tenant_appointments(p_tenant_id uuid)
returns table(entity_id text, professional_id text, client_id text, data jsonb, updated_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if public.current_tenant_role(p_tenant_id) is null then raise exception 'Usuário não pertence à barbearia'; end if;
  return query
    select e.entity_id, e.professional_id, e.client_id, e.data, e.updated_at
      from public.tenant_entities e
     where e.tenant_id = p_tenant_id and e.entity_type = 'appointments'
     order by e.updated_at;
end $$;

-- Excluir comanda em aberto
create or replace function public.delete_open_order(p_tenant_id uuid, p_order_id text)
returns void language plpgsql security definer set search_path = public as $$
declare v_role text := public.current_tenant_role(p_tenant_id); v_row record;
begin
  if v_role is null then raise exception 'Usuário não pertence à barbearia'; end if;
  perform private.assert_billing_access(p_tenant_id);
  select data, professional_id into v_row from public.tenant_entities
   where tenant_id=p_tenant_id and entity_type='orders' and entity_id=p_order_id for update;
  if not found then return; end if;
  if coalesce(v_row.data->>'status','open') <> 'open' then raise exception 'Só é possível excluir comanda em aberto'; end if;
  if v_role = 'barber' and v_row.professional_id is distinct from public.current_tenant_professional(p_tenant_id) then
    raise exception 'Barbeiro só pode excluir a própria comanda';
  end if;
  delete from public.tenant_entities where tenant_id=p_tenant_id and entity_type='orders' and entity_id=p_order_id;
end $$;

-- Ativar/desativar acesso de colaborador (somente dono)
create or replace function public.set_staff_member_access(p_tenant_id uuid, p_professional_id text, p_active boolean, p_role text default 'barber')
returns void language plpgsql security definer set search_path = public as $$
begin
  if public.current_tenant_role(p_tenant_id) is distinct from 'owner' then raise exception 'Somente o dono pode alterar acessos'; end if;
  if p_role not in ('manager','cashier','barber') then raise exception 'Perfil inválido'; end if;
  update public.tenant_members set active = coalesce(p_active,false), role = p_role, updated_at = now()
   where tenant_id = p_tenant_id and professional_id = p_professional_id and role <> 'owner';
end $$;

-- Barbeiro confirma o recebimento da folha
create or replace function public.sign_payroll_period(p_tenant_id uuid, p_payroll_period_id text, p_device text default '')
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_prof text := public.current_tenant_professional(p_tenant_id); v_row record; v_sig jsonb; v_name text;
begin
  if public.current_tenant_role(p_tenant_id) is null then raise exception 'Usuário não pertence à barbearia'; end if;
  select data, professional_id into v_row from public.tenant_entities
   where tenant_id=p_tenant_id and entity_type='payrollPeriods' and entity_id=p_payroll_period_id for update;
  if not found then raise exception 'Folha não encontrada'; end if;
  if v_prof is null or coalesce(v_row.professional_id, v_row.data->>'professionalId') is distinct from v_prof then
    raise exception 'Somente o próprio profissional pode confirmar o recebimento';
  end if;
  if v_row.data->'signature' is not null and jsonb_typeof(v_row.data->'signature') = 'object' then
    return jsonb_build_object('signature', v_row.data->'signature');
  end if;
  select full_name into v_name from public.profiles where user_id = auth.uid();
  v_sig := jsonb_build_object('confirmedAt', to_char(now() at time zone 'utc','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"'),
    'userId', auth.uid(), 'name', coalesce(v_name,''), 'device', left(coalesce(p_device,''),220),
    'token', encode(extensions.gen_random_bytes(12),'hex'));
  update public.tenant_entities
     set data = data || jsonb_build_object('signature', v_sig, 'status', 'paid', 'signedAt', v_sig->>'confirmedAt'),
         updated_at = now()
   where tenant_id=p_tenant_id and entity_type='payrollPeriods' and entity_id=p_payroll_period_id;
  return jsonb_build_object('signature', v_sig);
end $$;

revoke all on function public.create_owner_tenant(text), public.update_tenant_profile(uuid,text,text,text,text,text,text,text,numeric,boolean,jsonb),
  public.sync_tenant_entities_v2(uuid,jsonb), public.list_tenant_appointments(uuid), public.delete_open_order(uuid,text),
  public.set_staff_member_access(uuid,text,boolean,text), public.sign_payroll_period(uuid,text,text) from public, anon;
grant execute on function public.create_owner_tenant(text), public.update_tenant_profile(uuid,text,text,text,text,text,text,text,numeric,boolean,jsonb),
  public.sync_tenant_entities_v2(uuid,jsonb), public.list_tenant_appointments(uuid), public.delete_open_order(uuid,text),
  public.set_staff_member_access(uuid,text,boolean,text), public.sign_payroll_period(uuid,text,text) to authenticated;
revoke all on function private.disable_iara_when_plan_ineligible() from public, anon, authenticated;
