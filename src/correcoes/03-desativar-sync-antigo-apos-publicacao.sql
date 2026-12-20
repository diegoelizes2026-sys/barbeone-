-- APLICAR SOMENTE DEPOIS DE PUBLICAR O FRONTEND QUE USA sync_tenant_entities_v2.
-- Sessões antigas precisarão atualizar a página.
REVOKE EXECUTE ON FUNCTION public.sync_tenant_entities(uuid,jsonb) FROM PUBLIC, anon, authenticated;
