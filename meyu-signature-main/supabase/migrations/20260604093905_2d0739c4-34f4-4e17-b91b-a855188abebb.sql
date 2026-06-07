
-- Enums
create type public.app_role as enum ('customer','boutique','artist','seller','admin');
create type public.application_status as enum ('draft','submitted','pending_review','under_verification','approved','rejected','suspended');

-- Profiles
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  phone text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;
create policy "profiles_select_own" on public.profiles for select to authenticated using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles for insert to authenticated with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update to authenticated using (auth.uid() = id);

-- user_roles
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create policy "user_roles_select_own" on public.user_roles for select to authenticated using (user_id = auth.uid());
create policy "user_roles_select_admin" on public.user_roles for select to authenticated using (public.has_role(auth.uid(),'admin'));
create policy "user_roles_admin_all" on public.user_roles for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- vendor_applications
create table public.vendor_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  status public.application_status not null default 'submitted',
  business_name text,
  full_name text,
  email text,
  phone text,
  address text,
  city text,
  aadhaar text,
  pan text,
  gst text,
  bank_details jsonb,
  social_links jsonb,
  portfolio_urls text[] default '{}',
  document_urls text[] default '{}',
  description text,
  rejection_reason text,
  admin_notes text,
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select, insert, update on public.vendor_applications to authenticated;
grant all on public.vendor_applications to service_role;
alter table public.vendor_applications enable row level security;

create policy "vapps_select_own" on public.vendor_applications for select to authenticated using (user_id = auth.uid());
create policy "vapps_insert_own" on public.vendor_applications for insert to authenticated with check (user_id = auth.uid());
create policy "vapps_update_own_pending" on public.vendor_applications
  for update to authenticated
  using (user_id = auth.uid() and status in ('draft','submitted','under_verification'))
  with check (user_id = auth.uid());
create policy "vapps_select_admin" on public.vendor_applications for select to authenticated using (public.has_role(auth.uid(),'admin'));
create policy "vapps_update_admin" on public.vendor_applications for update to authenticated using (public.has_role(auth.uid(),'admin'));

-- updated_at trigger
create or replace function public.update_updated_at_column()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end $$;

create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.update_updated_at_column();
create trigger vendor_applications_updated_at before update on public.vendor_applications
  for each row execute function public.update_updated_at_column();

-- handle_new_user: create profile + assign customer role
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name, phone)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', new.email), new.raw_user_meta_data->>'phone')
  on conflict (id) do nothing;
  insert into public.user_roles (user_id, role) values (new.id, 'customer')
  on conflict do nothing;
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
