-- Profissional (barbeiro) pode criar e editar agendamentos apenas da própria agenda.
-- Não pode apagar agendamentos, mexer na agenda de outro profissional, fechar comanda nem lançar no caixa.
-- Aplicado em produção como migração "barber_own_appointments" (alteração pontual de public.sync_tenant_entities_v2).
-- Cópia da versão anterior: private.function_backups (name = 'sync_tenant_entities_v2').
do $mig$
declare d text; d0 text;
begin
  d0 := pg_get_functiondef('public.sync_tenant_entities_v2(uuid,jsonb)'::regprocedure);
  d := replace(d0, $a$v_allowed := v_key in ('clients','orders','supportTickets');$a$,
                   $a$v_allowed := v_key in ('clients','orders','supportTickets','appointments');$a$);
  if d = d0 then raise exception 'passo 1 não aplicado'; end if;
  d0 := d;
  d := replace(d0, $a$      if v_role in ('barber','cashier') and v_key='supportTickets' and v_exists and v_current_prof is distinct from v_self_prof then$a$,
$a$      if v_role='barber' and v_key='appointments' and v_exists and v_current_prof is distinct from v_self_prof then
        raise exception 'Barbeiro só pode alterar os próprios agendamentos';
      end if;
      if v_role in ('barber','cashier') and v_key='supportTickets' and v_exists and v_current_prof is distinct from v_self_prof then$a$);
  if d = d0 then raise exception 'passo 2 não aplicado'; end if;
  d0 := d;
  d := replace(d0, $a$      if v_role in ('barber','cashier') and v_key='supportTickets' and coalesce(v_prof,'')<>coalesce(v_self_prof,'') then$a$,
$a$      if v_role='barber' and v_key='appointments' and (v_self_prof is null or coalesce(v_prof,'')<>v_self_prof) then
        raise exception 'Barbeiro só pode agendar na própria agenda';
      end if;
      if v_role in ('barber','cashier') and v_key='supportTickets' and coalesce(v_prof,'')<>coalesce(v_self_prof,'') then$a$);
  if d = d0 then raise exception 'passo 3 não aplicado'; end if;
  execute d;
end $mig$;
