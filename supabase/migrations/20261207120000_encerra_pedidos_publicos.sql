-- ============================================================
-- UMADGOV 2026: encerra os pedidos pelo site (vendas da camisa terminaram)
--
-- Rode INTEIRO no SQL Editor do Supabase. Pode rodar de novo sem problema.
--
-- ORDEM: rode DEPOIS que o site novo (sem /pedido e /consulta) estiver no ar
-- na Vercel. Antes disso o site antigo ainda chama estas funções.
--
-- O que muda:
--   1. create_pedido deixa de ser chamável pela API por qualquer pessoa,
--      logada ou não (o REVOKE vale para anon E authenticated, então nem o
--      admin logado consegue chamá-la). Só o dono do banco e a service_role.
--   2. get_pedido_by_numero, idem: a consulta "Meu Pedido" saiu do site.
--   3. O anon perde o uso da sequência do número do pedido, que só servia
--      para criar pedido.
--
-- O que NÃO muda: o painel /admin (admin/moderador) continua lendo, editando
-- e apagando pedidos pelas policies da tabela; nenhum dado é apagado.
--
-- Para reabrir as vendas em outro ano: GRANT EXECUTE das duas funções
-- TO anon (ver supabase-setup.sql) e restaurar o fluxo do commit f4547aa.
-- ============================================================

BEGIN;

REVOKE ALL ON FUNCTION public.create_pedido(TEXT, TEXT, TEXT, TEXT, TEXT, INTEGER, NUMERIC, TEXT, TEXT)
  FROM PUBLIC, anon, authenticated;

REVOKE ALL ON FUNCTION public.get_pedido_by_numero(TEXT)
  FROM PUBLIC, anon, authenticated;

REVOKE USAGE ON SEQUENCE public.pedidos_numero_seq FROM anon;

COMMIT;

-- Conferência: as duas linhas devem mostrar anon_pode = false, e a última
-- consulta, anon_usa_sequencia = false.
SELECT p.proname,
       has_function_privilege('anon', p.oid, 'EXECUTE') AS anon_pode,
       has_function_privilege('authenticated', p.oid, 'EXECUTE') AS logado_pode
FROM pg_proc p
JOIN pg_namespace n ON n.oid = p.pronamespace
WHERE n.nspname = 'public'
  AND p.proname IN ('create_pedido', 'get_pedido_by_numero');

SELECT has_sequence_privilege('anon', 'public.pedidos_numero_seq', 'USAGE') AS anon_usa_sequencia;
