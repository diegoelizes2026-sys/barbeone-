create or replace function public.current_tenant_role(p_tenant_id uuid)
returns text language sql stable security definer set search_path = public as $$
  select role from public.tenant_members
   where tenant_id = p_tenant_id and user_id = auth.uid() and active
   limit 1
$$;

create or replace function public.current_tenant_professional(p_tenant_id uuid)
returns text language sql stable security definer set search_path = public as $$
  select professional_id from public.tenant_members
   where tenant_id = p_tenant_id and user_id = auth.uid() and active
   limit 1
$$;

revoke all on function public.current_tenant_role(uuid) from public, anon;
revoke all on function public.current_tenant_professional(uuid) from public, anon;
grant execute on function public.current_tenant_role(uuid) to authenticated;
grant execute on function public.current_tenant_professional(uuid) to authenticated;

-- Libera gravação só com assinatura ativa ou teste gratuito válido.
create or replace function private.assert_billing_access(p_tenant_id uuid)
returns void language plpgsql stable security definer set search_path = public as $$
declare t record;
begin
  select subscription_status, trial_ends_at into t from public.tenants where id = p_tenant_id;
  if not found then raise exception 'Barbearia não encontrada'; end if;
  if lower(coalesce(t.subscription_status,'')) = 'active' then return; end if;
  if t.trial_ends_at is not null and t.trial_ends_at > now() then return; end if;
  raise exception 'Seu teste gratuito terminou. Assine um plano para continuar salvando alterações.';
end $$;
revoke all on function private.assert_billing_access(uuid) from public, anon, authenticated;

-- Tipos que o barbeiro só enxerga quando são dele.
create or replace function private.barber_restricted_type(p_type text)
returns boolean language sql immutable as $$
  select p_type in ('cash','cashClosings','cashSession','expenses','payrollPeriods','payrollAdjustments','orders','goals','inventoryMovements')
$$;

-- tenants
create policy tenants_select on public.tenants for select to authenticated
  using (public.current_tenant_role(id) is not null);

-- profiles
create policy profiles_select on public.profiles for select to authenticated
  using (user_id = auth.uid()
         or exists (select 1 from public.tenant_members me join public.tenant_members other
                     on other.tenant_id = me.tenant_id
                    where me.user_id = auth.uid() and me.active and other.user_id = profiles.user_id
                      and me.role in ('owner','manager')));
create policy profiles_update on public.profiles for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- tenant_members
create policy members_select on public.tenant_members for select to authenticated
  using (user_id = auth.uid() or public.current_tenant_role(tenant_id) in ('owner','manager'));

-- tenant_entities (gravação só pela função sync_tenant_entities_v2)
create policy entities_select on public.tenant_entities for select to authenticated
  using (
    case public.current_tenant_role(tenant_id)
      when 'owner' then true
      when 'manager' then true
      when 'cashier' then entity_type not in ('payrollPeriods','payrollAdjustments')
                          or professional_id = public.current_tenant_professional(tenant_id)
      when 'barber' then not private.barber_restricted_type(entity_type)
                          or professional_id = public.current_tenant_professional(tenant_id)
      else false
    end
  );

-- meta pessoal do barbeiro
create policy growth_select on public.barber_growth_private for select to authenticated
  using (user_id = auth.uid() or public.current_tenant_role(tenant_id) = 'owner');
create policy growth_insert on public.barber_growth_private for insert to authenticated
  with check (user_id = auth.uid() and professional_id = public.current_tenant_professional(tenant_id));
create policy growth_update on public.barber_growth_private for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid() and professional_id = public.current_tenant_professional(tenant_id));

-- recepcionista IA (dono e gerente)
create policy ai_settings_select on public.ai_receptionist_settings for select to authenticated
  using (public.current_tenant_role(tenant_id) in ('owner','manager'));
create policy ai_settings_insert on public.ai_receptionist_settings for insert to authenticated
  with check (public.current_tenant_role(tenant_id) in ('owner','manager'));
create policy ai_settings_update on public.ai_receptionist_settings for update to authenticated
  using (public.current_tenant_role(tenant_id) in ('owner','manager'))
  with check (public.current_tenant_role(tenant_id) in ('owner','manager'));

create policy ai_channels_select on public.ai_whatsapp_channels for select to authenticated
  using (public.current_tenant_role(tenant_id) in ('owner','manager'));
create policy ai_channels_insert on public.ai_whatsapp_channels for insert to authenticated
  with check (public.current_tenant_role(tenant_id) = 'owner');
create policy ai_channels_update on public.ai_whatsapp_channels for update to authenticated
  using (public.current_tenant_role(tenant_id) = 'owner')
  with check (public.current_tenant_role(tenant_id) = 'owner');

create policy ai_conv_select on public.ai_conversations for select to authenticated
  using (public.current_tenant_role(tenant_id) in ('owner','manager','cashier'));
create policy ai_conv_update on public.ai_conversations for update to authenticated
  using (public.current_tenant_role(tenant_id) in ('owner','manager','cashier'))
  with check (public.current_tenant_role(tenant_id) in ('owner','manager','cashier'));

create policy ai_msg_select on public.ai_messages for select to authenticated
  using (public.current_tenant_role(tenant_id) in ('owner','manager','cashier'));

create policy ai_log_select on public.ai_action_log for select to authenticated
  using (public.current_tenant_role(tenant_id) in ('owner','manager'));

-- Nenhum acesso para visitantes anônimos
revoke all on public.tenants, public.profiles, public.tenant_members, public.tenant_entities,
  public.barber_growth_private, public.ai_receptionist_settings, public.ai_whatsapp_channels,
  public.ai_conversations, public.ai_messages, public.ai_action_log from anon;

-- Usuário logado: só leitura + o que as políticas acima permitem
revoke insert, update, delete on public.tenants, public.tenant_members, public.tenant_entities,
  public.ai_messages, public.ai_action_log from authenticated;
revoke insert, delete on public.profiles, public.ai_conversations from authenticated;
revoke delete on public.barber_growth_private, public.ai_receptionist_settings, public.ai_whatsapp_channels from authenticated;
