-- ============================================================================
-- nextjs-supabase-starter: Database Schema
-- ============================================================================
-- Run this file in the Supabase SQL Editor to set up your database.
-- It creates the profiles table, Row-Level Security policies, and a trigger
-- that auto-creates a profile row whenever a new user signs up.
-- ============================================================================

-- 1. Create the profiles table
-- Stores user profile data linked to Supabase Auth users.
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  first_name text not null default '',
  last_name text not null default '',
  display_name text not null default '',
  role text not null default 'member' check (role in ('member', 'admin')),
  profile_photo_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Enable Row-Level Security
alter table public.profiles enable row level security;

-- 3. RLS Policies

-- Users can read their own profile
create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

-- Users can update their own profile
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Admins can read all profiles (for the members list page)
create policy "Admins can read all profiles"
  on public.profiles for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- 4. Auto-create profile on signup
-- This trigger function runs whenever a new user is inserted into auth.users.
-- It creates a corresponding row in public.profiles with the user's email.
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 5. Auto-update the updated_at timestamp
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger on_profile_updated
  before update on public.profiles
  for each row execute function public.handle_updated_at();

-- ============================================================================
-- Setup complete! Your profiles table is ready.
--
-- To create your first admin user:
--   1. Sign up through the app
--   2. Run this in the SQL Editor (replace with your email):
--      UPDATE public.profiles SET role = 'admin' WHERE email = 'you@example.com';
-- ============================================================================
