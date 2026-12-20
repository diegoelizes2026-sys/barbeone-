# Banco de dados do BarbeOne (Supabase)

Projeto: `xokqmhsqvjevfvgjoipy` (compartilhado com o site de corretor, tabelas `crs_*`, e com o schema `elizes`).
As tabelas do BarbeOne ficam em `public` e as funções internas no schema `private`.

Arquivos aplicados, em ordem:

1. `..._barbeone_01_tabelas.sql` — tabelas e RLS ligado
2. `..._barbeone_02_permissoes.sql` — quem lê o quê (dono, gerente, caixa, barbeiro)
3. `..._barbeone_03_funcoes.sql` — criar barbearia, sincronizar, agenda, comanda, acessos, folha
4. `..._barbeone_04_agendamento_publico.sql` — agendamento pelo link público + bucket da logo
5. `..._barbeone_05_search_path.sql` — ajuste de segurança

As funções de servidor ficam em `supabase/functions/` (`public-booking` e `staff-admin`).
