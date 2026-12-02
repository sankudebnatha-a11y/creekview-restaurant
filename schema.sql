-- Run this in Supabase SQL Editor after creating your project.
create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer
set search_path = public
as $$
  select exists (select 1 from public.admin_users where user_id = auth.uid());
$$;

create table if not exists public.site_settings (
  id integer primary key check (id = 1),
  restaurant_name text not null default 'CREEKVIEW Lawns & Restaurant',
  location text not null default 'Mumbai, Thane',
  phone text,
  hero_image_url text,
  updated_at timestamptz not null default now()
);
insert into public.site_settings (id, restaurant_name, location)
values (1, 'CREEKVIEW Lawns & Restaurant', 'Mumbai, Thane')
on conflict (id) do nothing;

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  booking_date date not null,
  booking_time time not null,
  guests integer not null check (guests between 1 and 100),
  special_request text,
  status text not null default 'pending' check (status in ('pending','confirmed','cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  event_date date not null,
  event_time text,
  artist text,
  description text,
  image_url text,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null,
  price numeric(10,2) not null check (price >= 0),
  description text,
  image_url text,
  is_available boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
alter table public.site_settings enable row level security;
alter table public.bookings enable row level security;
alter table public.events enable row level security;
alter table public.menu_items enable row level security;

-- No public signup route is included in the website. Create the sole admin user manually
-- in Supabase Auth, then insert that Auth user's UUID into admin_users.
create policy "admins can read admin list" on public.admin_users for select to authenticated using (public.is_admin());
create policy "public can read site settings" on public.site_settings for select to anon, authenticated using (true);
create policy "admins can manage site settings" on public.site_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "customers can submit booking requests" on public.bookings for insert to anon, authenticated with check (
  length(trim(customer_name)) between 2 and 100 and
  length(regexp_replace(phone, '[^0-9+]', '', 'g')) between 8 and 16 and
  guests between 1 and 100
);
create policy "admins can read bookings" on public.bookings for select to authenticated using (public.is_admin());
create policy "admins can update bookings" on public.bookings for update to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admins can delete bookings" on public.bookings for delete to authenticated using (public.is_admin());

create policy "public can read published events" on public.events for select to anon, authenticated using (is_published = true or public.is_admin());
create policy "admins can manage events" on public.events for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "public can read available menu" on public.menu_items for select to anon, authenticated using (is_available = true or public.is_admin());
create policy "admins can manage menu" on public.menu_items for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Admin bootstrap (run AFTER creating the phone/password Auth user):
-- select id, phone from auth.users;
-- insert into public.admin_users (user_id) values ('PASTE_AUTH_USER_UUID_HERE');

-- IMPORTANT: disable public signups in Supabase Auth settings.
