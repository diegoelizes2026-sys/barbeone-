CREATE OR REPLACE FUNCTION public.sync_tenant_entities_v2(p_tenant_id uuid, p_collections jsonb)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_role text := public.current_tenant_role(p_tenant_id);
  v_self_prof text := public.current_tenant_professional(p_tenant_id);
  v_key text;
  v_items jsonb;
  v_item jsonb;
  v_entity_id text;
  v_prof text;
  v_client text;
  v_allowed boolean;
  v_delete_all boolean;
  v_effective_plan text;
  v_plan_limit integer;
  v_active_professionals integer;
  v_existing_status text;
  v_current jsonb;
  v_current_prof text;
  v_exists boolean;
begin
  if v_role is null then raise exception 'Usuário não pertence à barbearia'; end if;
  perform private.assert_billing_access(p_tenant_id);
  perform pg_advisory_xact_lock(hashtextextended('sync:' || p_tenant_id::text,0));
  if p_collections is null or jsonb_typeof(p_collections) <> 'object' then raise exception 'Payload inválido'; end if;

  for v_key, v_items in select key, value from jsonb_each(p_collections)
  loop
    if jsonb_typeof(v_items) <> 'array' then raise exception 'Coleção % inválida', v_key; end if;
    v_allowed := false; v_delete_all := false;

    if v_role = 'owner' then
      v_allowed := true;
      v_delete_all := v_key not in ('orders','appointments');
    elsif v_role = 'manager' then
      v_allowed := v_key not in ('subscriptionPlans','clientSubscriptions','payrollPeriods','payrollAdjustments');
      v_delete_all := v_allowed and v_key not in ('orders','appointments');
    elsif v_role = 'cashier' then
      v_allowed := v_key in ('appointments','clients','orders','cash','cashClosings','cashSession','products','reminders','waitingList','supportTickets');
      v_delete_all := v_allowed and v_key not in ('supportTickets','orders','appointments');
    elsif v_role = 'barber' then
      v_allowed := v_key in ('clients','orders','supportTickets');
      v_delete_all := false;
    end if;

    if not v_allowed then raise exception 'Perfil % não pode alterar %', v_role, v_key; end if;

    for v_item in select value from jsonb_array_elements(v_items)
    loop
      v_entity_id := coalesce(nullif(v_item->>'id',''),gen_random_uuid()::text);
      v_prof := nullif(v_item->>'professionalId','');
      v_client := nullif(v_item->>'clientId','');
      if not (v_item ? 'expected') then raise exception 'SYNC_BASELINE_REQUIRED'; end if;
      select data,professional_id into v_current,v_current_prof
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
        if v_exists and coalesce(v_item->>'op','upsert')='upsert'
           and v_current = v_item->'data' then continue; end if;
        raise exception 'SYNC_CONFLICT: dados alterados em outra sessão. Atualize a página antes de repetir a alteração.';
      end if;
      if v_item->>'op'='delete' then
        if not v_delete_all then raise exception 'Exclusão não permitida para esta coleção'; end if;
        delete from public.tenant_entities where tenant_id=p_tenant_id and entity_type=v_key and entity_id=v_entity_id;
        continue;
      end if;


      if v_role='barber' and v_key='orders' and coalesce(v_prof,'')<>coalesce(v_self_prof,'') then
        raise exception 'Barbeiro só pode alterar a própria comanda';
      end if;

      if v_role='barber' and v_key='orders' and coalesce(v_item->'data'->>'status','open') in ('closed','cancelled','noshow') then
        select data->>'status' into v_existing_status
        from public.tenant_entities
        where tenant_id=p_tenant_id and entity_type='orders' and entity_id=v_entity_id;
        if coalesce(v_existing_status,'open') not in ('closed','cancelled','noshow') then
          raise exception 'Barbeiro não pode fechar, cancelar ou marcar ausência em comanda';
        else
          continue;
        end if;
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
      set professional_id=excluded.professional_id,
          client_id=excluded.client_id,
          data=excluded.data,
          updated_at=now()
;
    end loop;
  end loop;
  if p_collections ? 'professionals' then
    select plan into v_effective_plan from public.tenants where id=p_tenant_id;
    v_plan_limit := case v_effective_plan when 'start' then 3 when 'pro' then 8 else null end;
    if v_plan_limit is not null then
      select count(*) into v_active_professionals from public.tenant_entities
        where tenant_id=p_tenant_id and entity_type='professionals'
        and coalesce((data->>'active')::boolean,true);
      if v_active_professionals>v_plan_limit then raise exception 'Limite de profissionais excedido'; end if;
    end if;
  end if;
end;
$function$

;
REVOKE ALL ON FUNCTION public.sync_tenant_entities_v2(uuid,jsonb) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.sync_tenant_entities_v2(uuid,jsonb) TO authenticated;
