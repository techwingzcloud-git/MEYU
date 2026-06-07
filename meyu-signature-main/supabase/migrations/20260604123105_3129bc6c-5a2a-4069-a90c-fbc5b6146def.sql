CREATE TABLE public.return_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  order_item_id uuid REFERENCES public.order_items(id) ON DELETE SET NULL,
  user_id uuid NOT NULL,
  vendor_id uuid NOT NULL,
  reason text NOT NULL,
  status text NOT NULL DEFAULT 'requested',
  refund_amount numeric(12,2),
  inspection_notes text,
  resolved_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.return_requests TO authenticated;
GRANT ALL ON public.return_requests TO service_role;

ALTER TABLE public.return_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "returns_own" ON public.return_requests FOR ALL TO authenticated
  USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "returns_vendor_read" ON public.return_requests FOR SELECT TO authenticated
  USING (vendor_id = auth.uid());
CREATE POLICY "returns_vendor_update" ON public.return_requests FOR UPDATE TO authenticated
  USING (vendor_id = auth.uid()) WITH CHECK (vendor_id = auth.uid());
CREATE POLICY "returns_admin" ON public.return_requests FOR ALL TO authenticated
  USING (has_role(auth.uid(), 'admin')) WITH CHECK (has_role(auth.uid(), 'admin'));

CREATE INDEX returns_vendor_idx ON public.return_requests(vendor_id);
CREATE INDEX returns_order_idx ON public.return_requests(order_id);

CREATE TRIGGER trg_returns_updated BEFORE UPDATE ON public.return_requests
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();