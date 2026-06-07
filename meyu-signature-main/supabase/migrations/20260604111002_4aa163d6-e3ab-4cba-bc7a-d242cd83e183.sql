
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column() FROM anon, authenticated, public;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, app_role) FROM anon, public;
-- has_role must stay callable by authenticated for RLS USING clauses; keep it granted there.
GRANT EXECUTE ON FUNCTION public.has_role(uuid, app_role) TO authenticated;
