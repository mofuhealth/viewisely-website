-- Viewisely database setup
-- Paste all of this into Supabase > SQL Editor > New query, then press Run.
-- Safe to run more than once.

-- 1. Wishes sent from the app. Each person can only ever see, add or delete their own.
create table if not exists public.wishes (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  data       jsonb not null,
  sections   text[] not null default '{}',
  source     text not null default 'app',
  created_at timestamptz not null default now(),
  constraint wishes_size check (pg_column_size(data) < 200000)
);
create index if not exists wishes_user_created on public.wishes (user_id, created_at desc);
alter table public.wishes enable row level security;

drop policy if exists "read own wishes"   on public.wishes;
drop policy if exists "add own wishes"    on public.wishes;
drop policy if exists "delete own wishes" on public.wishes;
create policy "read own wishes"   on public.wishes for select to authenticated using (user_id = auth.uid());
create policy "add own wishes"    on public.wishes for insert to authenticated with check (user_id = auth.uid());
create policy "delete own wishes" on public.wishes for delete to authenticated using (user_id = auth.uid());

-- 2. The service each person chooses on the website (no payment is taken yet).
create table if not exists public.selections (
  user_id    uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  service    text not null check (service in ('will', 'will_medical')),
  updated_at timestamptz not null default now()
);
alter table public.selections enable row level security;

drop policy if exists "read own choice"   on public.selections;
drop policy if exists "add own choice"    on public.selections;
drop policy if exists "change own choice" on public.selections;
drop policy if exists "delete own choice" on public.selections;
create policy "read own choice"   on public.selections for select to authenticated using (user_id = auth.uid());
create policy "add own choice"    on public.selections for insert to authenticated with check (user_id = auth.uid());
create policy "change own choice" on public.selections for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "delete own choice" on public.selections for delete to authenticated using (user_id = auth.uid());

-- 3. Waitlist from the home page. Anyone can join; nobody can read it from the website.
create table if not exists public.waitlist (
  id         uuid primary key default gen_random_uuid(),
  email      text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' and length(email) < 255),
  created_at timestamptz not null default now()
);
create unique index if not exists waitlist_email on public.waitlist (lower(email));
alter table public.waitlist enable row level security;

drop policy if exists "join waitlist" on public.waitlist;
create policy "join waitlist" on public.waitlist for insert to anon, authenticated with check (true);

-- 4. Let the app and website reach these tables (row-level security above still limits what each person sees).
grant usage on schema public to anon, authenticated;
grant select, insert, delete on public.wishes to authenticated;
grant select, insert, update, delete on public.selections to authenticated;
grant insert on public.waitlist to anon, authenticated;
