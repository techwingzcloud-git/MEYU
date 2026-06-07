
-- Extend booking_status enum
ALTER TYPE booking_status ADD VALUE IF NOT EXISTS 'in_progress';
ALTER TYPE booking_status ADD VALUE IF NOT EXISTS 'rejected';

-- artist_profiles
CREATE TABLE IF NOT EXISTS public.artist_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text,
  bio text,
  experience_years integer DEFAULT 0,
  profile_image text,
  banner_image text,
  specializations text[] NOT NULL DEFAULT '{}',
  social_links jsonb NOT NULL DEFAULT '{}'::jsonb,
  city text,
  address text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.artist_profiles TO authenticated;
GRANT SELECT ON public.artist_profiles TO anon;
GRANT ALL ON public.artist_profiles TO service_role;
ALTER TABLE public.artist_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "artist_profiles_public_read" ON public.artist_profiles FOR SELECT USING (true);
CREATE POLICY "artist_profiles_owner_all" ON public.artist_profiles FOR ALL TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
CREATE POLICY "artist_profiles_admin_all" ON public.artist_profiles FOR ALL TO authenticated USING (has_role(auth.uid(), 'admin')) WITH CHECK (has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_artist_profiles_updated BEFORE UPDATE ON public.artist_profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- service_packages
CREATE TABLE IF NOT EXISTS public.service_packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  artist_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  category text,
  description text,
  price numeric(12,2) NOT NULL DEFAULT 0,
  duration_minutes integer NOT NULL DEFAULT 60,
  included text[] NOT NULL DEFAULT '{}',
  artists_count integer NOT NULL DEFAULT 1,
  travel_charges numeric(12,2) NOT NULL DEFAULT 0,
  images text[] NOT NULL DEFAULT '{}',
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS service_packages_artist_idx ON public.service_packages(artist_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.service_packages TO authenticated;
GRANT SELECT ON public.service_packages TO anon;
GRANT ALL ON public.service_packages TO service_role;
ALTER TABLE public.service_packages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "service_packages_public_read_active" ON public.service_packages FOR SELECT USING (status = 'active');
CREATE POLICY "service_packages_owner_all" ON public.service_packages FOR ALL TO authenticated USING (artist_id = auth.uid()) WITH CHECK (artist_id = auth.uid());
CREATE POLICY "service_packages_admin_all" ON public.service_packages FOR ALL TO authenticated USING (has_role(auth.uid(), 'admin')) WITH CHECK (has_role(auth.uid(), 'admin'));
CREATE TRIGGER trg_service_packages_updated BEFORE UPDATE ON public.service_packages FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- artist_availability
CREATE TABLE IF NOT EXISTS public.artist_availability (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  artist_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  blocked_date date,
  note text,
  working_hours jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS artist_availability_artist_idx ON public.artist_availability(artist_id);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.artist_availability TO authenticated;
GRANT ALL ON public.artist_availability TO service_role;
ALTER TABLE public.artist_availability ENABLE ROW LEVEL SECURITY;
CREATE POLICY "artist_availability_owner_all" ON public.artist_availability FOR ALL TO authenticated USING (artist_id = auth.uid()) WITH CHECK (artist_id = auth.uid());
CREATE POLICY "artist_availability_public_read" ON public.artist_availability FOR SELECT USING (true);

-- Extend bookings
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS vendor_artist_id uuid REFERENCES auth.users(id) ON DELETE SET NULL;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS package_id uuid REFERENCES public.service_packages(id) ON DELETE SET NULL;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS event_location text;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS notes text;
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS currency text NOT NULL DEFAULT 'INR';
CREATE INDEX IF NOT EXISTS bookings_vendor_artist_idx ON public.bookings(vendor_artist_id);

-- Additional booking policies for artist (vendor)
DROP POLICY IF EXISTS "bookings_artist_select" ON public.bookings;
CREATE POLICY "bookings_artist_select" ON public.bookings FOR SELECT TO authenticated USING (vendor_artist_id = auth.uid());
DROP POLICY IF EXISTS "bookings_artist_update" ON public.bookings;
CREATE POLICY "bookings_artist_update" ON public.bookings FOR UPDATE TO authenticated USING (vendor_artist_id = auth.uid()) WITH CHECK (vendor_artist_id = auth.uid());
DROP POLICY IF EXISTS "bookings_admin_all" ON public.bookings;
CREATE POLICY "bookings_admin_all" ON public.bookings FOR ALL TO authenticated USING (has_role(auth.uid(), 'admin')) WITH CHECK (has_role(auth.uid(), 'admin'));
