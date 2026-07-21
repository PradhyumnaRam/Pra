-- ============================================================
--  e-Purohita — Phase 2 database schema additions
--  Paste this whole file into: Supabase → SQL Editor → New query → Run
-- ============================================================

-- 1. Family profiles (users who can book)
create table if not exists family_profiles (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid unique not null references auth.users(id) on delete cascade,
  name             text not null,
  phone            text not null,
  language_pref    text default 'en' check (language_pref in ('en','kn')),
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

-- 2. Purohit applications (pending registrations)
create table if not exists purohit_applications (
  id               uuid primary key default gen_random_uuid(),
  email            text not null,
  name             text not null,
  phone            text not null,
  location         text,
  languages        text[] not null default '{}',
  experience_years integer,
  bio              text,
  specializations  text[] not null default '{}',
  status           text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at       timestamptz not null default now(),
  unique(email)
);

-- 3. RLS on family_profiles
alter table family_profiles enable row level security;
drop policy if exists "family_public_read" on family_profiles;
drop policy if exists "family_own_all" on family_profiles;

create policy "family_own_read" on family_profiles
  for select to authenticated
  using (user_id = auth.uid());

create policy "family_own_insert" on family_profiles
  for insert to authenticated
  with check (user_id = auth.uid());

create policy "family_own_update" on family_profiles
  for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- 4. RLS on purohit_applications (public insert, admin read/update)
alter table purohit_applications enable row level security;
drop policy if exists "app_public_insert" on purohit_applications;
drop policy if exists "app_admin_all" on purohit_applications;

create policy "app_public_insert" on purohit_applications
  for insert to anon, authenticated
  with check (true);

-- Admin can read and update (we'll check admin status via a function in the app)
create policy "app_read_all" on purohit_applications
  for select to authenticated
  using (true);

create policy "app_update_all" on purohit_applications
  for update to authenticated
  using (true)
  with check (true);

-- 5. Keep updated_at fresh on family_profiles
drop trigger if exists trg_family_updated on family_profiles;
create trigger trg_family_updated
  before update on family_profiles
  for each row execute function set_updated_at();

-- ============================================================
--  Done. Check: new tables family_profiles and purohit_applications exist.
-- ============================================================
