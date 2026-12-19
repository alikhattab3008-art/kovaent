-- Kovaent private waitlist
-- Run this once in the Supabase SQL Editor.

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  email text not null unique,
  name text not null default '',
  plan text not null check (plan in ('free', 'plus', 'ultra', 'max')),
  billing text not null check (billing in ('monthly', 'yearly')),
  bonus_credits integer not null default 2000 check (bonus_credits = 2000),
  source text not null default '',
  notification_sent_at timestamptz,
  notification_error text
);

create index if not exists waitlist_created_at_idx on public.waitlist (created_at desc);
create index if not exists waitlist_plan_idx on public.waitlist (plan);

alter table public.waitlist enable row level security;
alter table public.waitlist force row level security;

-- The browser cannot insert, update, or delete rows. The Edge Function uses a
-- server-only secret key to write. Authenticated users can only attempt SELECT,
-- and the policy below permits it solely for Ali's owner account.
revoke all on table public.waitlist from anon, authenticated;
grant select on table public.waitlist to authenticated;

drop policy if exists "Kovaent owner can read waitlist" on public.waitlist;
create policy "Kovaent owner can read waitlist"
  on public.waitlist
  for select
  to authenticated
  using (lower(coalesce(auth.jwt() ->> 'email', '')) = 'ali.khattab3008@gmail.com');

-- There are intentionally no anon policies and no public INSERT policy.
-- Only the deployed waitlist-signup Edge Function can create or update entries.
