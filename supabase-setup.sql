-- Paste this into Supabase → SQL Editor → Run (once).
create table if not exists public.project_inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source text not null default 'contact',
  name text not null,
  company text,
  email text not null,
  scopes text[] not null default '{}',
  budget text,
  timeline text,
  details text
);
grant insert on public.project_inquiries to anon, authenticated;
grant all on public.project_inquiries to service_role;
alter table public.project_inquiries enable row level security;
drop policy if exists "Visitors can send inquiries" on public.project_inquiries;
create policy "Visitors can send inquiries" on public.project_inquiries
  for insert to anon, authenticated with check (true);
-- No select policy: visitors can send but never read inquiries. You read them in Table Editor.
