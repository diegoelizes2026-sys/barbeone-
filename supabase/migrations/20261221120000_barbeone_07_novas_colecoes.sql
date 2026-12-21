-- Novas coleções (pacotes, tipos, estoque e financeiro) aceitas pela sincronização.
do $mig$
declare d text; o text;
begin
  d := pg_get_functiondef('public.sync_tenant_entities_v2'::regproc);
  o := d;
  d := replace(d, $s$'payrollPeriods','payrollAdjustments','supportTickets'];$s$,
    $s$'payrollPeriods','payrollAdjustments','supportTickets','packageSales','productCategories','suppliers',
    'professionalCategories','paymentTypes','cardBrands','expenseTypes','expenseCategories','incomeTypes','incomeCategories',
    'finAccounts','equipments','anamnesisTypes','remunerationTypes','deductionTypes',
    'finMoves','clientAccount','proAccount','tipsBox','commissionPayments'];$s$);
  d := replace(d, $s$'reminders','waitingList','clientSubscriptions','supportTickets');$s$,
    $s$'reminders','waitingList','clientSubscriptions','supportTickets','packageSales','clientAccount','tipsBox');$s$);
  d := replace(d, $s$v_key not in ('supportTickets','orders','appointments','cash','cashClosings','inventoryMovements');$s$,
    $s$v_key not in ('supportTickets','orders','appointments','cash','cashClosings','inventoryMovements','packageSales','clientAccount','tipsBox');$s$);
  if d = o or position('commissionPayments' in d) = 0 or position($s$'packageSales','clientAccount','tipsBox');$s$ in d) = 0
     or position($s$'inventoryMovements','packageSales','clientAccount','tipsBox');$s$ in d) = 0 then
    raise exception 'Definição da função não reconhecida';
  end if;
  execute d;
end
$mig$;

-- Barbeiro não lê dados financeiros de outros profissionais
create or replace function private.barber_restricted_type(p_type text)
returns boolean language sql immutable set search_path to '' as $$
  select p_type in ('cash','cashClosings','cashSession','expenses','payrollPeriods','payrollAdjustments','orders','goals','inventoryMovements',
                    'packageSales','finMoves','proAccount','tipsBox','commissionPayments','finAccounts')
$$;
