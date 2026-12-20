CREATE OR REPLACE FUNCTION public.update_tenant_profile(p_tenant_id uuid, p_name text, p_phone text, p_address text, p_city text, p_state text, p_open_time text, p_close_time text, p_monthly_goal numeric, p_onboarded boolean, p_settings jsonb)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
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
    select settings->'branding'
    into v_existing_branding
    from public.tenants
    where id = p_tenant_id;

    if v_existing_branding is null then
      v_settings := v_settings - 'branding';
    else
      v_settings := jsonb_set(v_settings, '{branding}', v_existing_branding, true);
    end if;
  end if;

  update public.tenants
  set name = coalesce(p_name,''),
      phone = coalesce(p_phone,''),
      address = coalesce(p_address,''),
      city = coalesce(p_city,''),
      state = upper(coalesce(p_state,'')),
      open_time = coalesce(nullif(p_open_time,''),'09:00')::time,
      close_time = coalesce(nullif(p_close_time,''),'20:00')::time,
      monthly_goal = greatest(coalesce(p_monthly_goal,0),0),
      onboarded = coalesce(p_onboarded,false),
      settings = v_settings,
      updated_at = now()
  where id = p_tenant_id;
end;
$function$;
CREATE OR REPLACE FUNCTION public.disable_iara_when_plan_ineligible()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if not (
    (lower(coalesce(new.subscription_status,'')) = 'active' and lower(coalesce(new.plan,'')) in ('pro','business'))
    or (lower(coalesce(new.subscription_status,'')) <> 'active' and coalesce(new.trial_ends_at > now(),false))
  ) then
    update public.ai_receptionist_settings
       set enabled = false,
           updated_at = now()
     where tenant_id = new.id
       and enabled = true;
  end if;
  return new;
end;
$function$
;
