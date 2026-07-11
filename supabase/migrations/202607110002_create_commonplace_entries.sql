-- A lightweight, public collection of sourced notes, quotations, and ideas.
create table public.commonplace_entries (
  id uuid primary key default gen_random_uuid(),
  source text not null check (char_length(source) between 1 and 180),
  source_url text check (char_length(source_url) <= 1000),
  content text not null check (char_length(content) between 1 and 12000),
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.commonplace_entries enable row level security;
grant select on public.commonplace_entries to anon, authenticated;
grant select, insert, update, delete on public.commonplace_entries to service_role;
create policy "Published commonplace entries are public"
  on public.commonplace_entries for select to anon, authenticated
  using (status = 'published');
