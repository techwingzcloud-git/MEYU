
ALTER TYPE public.order_status ADD VALUE IF NOT EXISTS 'accepted' BEFORE 'confirmed';
ALTER TYPE public.order_status ADD VALUE IF NOT EXISTS 'processing' BEFORE 'packed';
