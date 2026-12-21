create table private.signup_attempts (
  id bigint generated always as identity primary key,
  ip_hash text not null,
  created_at timestamptz not null default now()
);
create index signup_attempts_ip_idx on private.signup_attempts(ip_hash, created_at);

-- Registra a tentativa e diz se ainda está dentro do limite (5 por hora por IP).
create or replace function public.barbeone_signup_guard(p_ip_hash text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare v_count int;
begin
  delete from private.signup_attempts where created_at < now() - interval '1 day';
  select count(*) into v_count from private.signup_attempts
   where ip_hash = p_ip_hash and created_at > now() - interval '1 hour';
  if v_count >= 5 then return false; end if;
  insert into private.signup_attempts(ip_hash) values (left(coalesce(p_ip_hash,''),128));
  return true;
end $$;
revoke all on function public.barbeone_signup_guard(text) from public, anon, authenticated;
grant execute on function public.barbeone_signup_guard(text) to service_role;
