
-- Cart items table for persistent customer cart
CREATE TABLE public.cart_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
  size TEXT,
  color TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, product_id, size, color)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.cart_items TO authenticated;
GRANT ALL ON public.cart_items TO service_role;

ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "cart_own" ON public.cart_items
  FOR ALL TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

CREATE TRIGGER trg_cart_items_updated BEFORE UPDATE ON public.cart_items
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Public directory of approved vendors so the marketplace can show business names
CREATE OR REPLACE VIEW public.vendor_directory
WITH (security_invoker = true)
AS
SELECT
  va.user_id,
  va.role,
  va.business_name,
  va.city,
  va.description,
  va.portfolio_urls,
  va.social_links,
  va.submitted_at
FROM public.vendor_applications va
WHERE va.status = 'approved';

GRANT SELECT ON public.vendor_directory TO anon, authenticated;

-- Allow public to read approved vendor applications minimal fields via a permissive policy
CREATE POLICY "vapps_public_read_approved" ON public.vendor_applications
  FOR SELECT TO anon, authenticated
  USING (status = 'approved');

GRANT SELECT ON public.vendor_applications TO anon;
