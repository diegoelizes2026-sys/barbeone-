-- Caixa (recepção) passa a usar as telas do Financeiro: grava lançamentos, mas não apaga.
do $mig$
declare d text; n text;
begin
  d := pg_get_functiondef('public.sync_tenant_entities_v2'::regproc);
  n := replace(d,
    $a$'reminders','waitingList','clientSubscriptions','supportTickets','packageSales','clientAccount','tipsBox');$a$,
    $b$'reminders','waitingList','clientSubscriptions','supportTickets','packageSales','clientAccount','tipsBox',
                             'expenses','finMoves','proAccount','commissionPayments');$b$);
  n := replace(n,
    $a$'inventoryMovements','packageSales','clientAccount','tipsBox');$a$,
    $b$'inventoryMovements','packageSales','clientAccount','tipsBox','expenses','finMoves','proAccount','commissionPayments');$b$);
  if n = d or position($c$'proAccount','commissionPayments');$c$ in n) = 0
     or (length(n) - length(replace(n, $c$'commissionPayments');$c$, ''))) / length($c$'commissionPayments');$c$) < 2 then
    raise exception 'sync_tenant_entities_v2: trecho do caixa não encontrado';
  end if;
  execute n;
end
$mig$;
