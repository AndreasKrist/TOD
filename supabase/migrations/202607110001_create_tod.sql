-- TOD: public reading, server-only author writes. Run as a Supabase migration.
create table public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 180),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  excerpt text not null default '' check (char_length(excerpt) <= 320),
  content jsonb not null default '[]'::jsonb,
  featured_image text,
  seo_title text check (char_length(seo_title) <= 70),
  seo_description text check (char_length(seo_description) <= 170),
  status text not null default 'draft' check (status in ('draft', 'published')),
  show_on_home boolean not null default true,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.articles enable row level security;
grant usage on schema public to anon, authenticated;
grant select on public.articles to anon, authenticated;
create policy "Published TOD articles are public" on public.articles for select to anon, authenticated using (status = 'published');

-- Images can be read by the public only; uploads happen through the protected Next.js API route.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('article-images', 'article-images', true, 5000000, array['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
on conflict (id) do nothing;

-- Supabase's RLS auto-enable event helper does not need to be callable through the API.
do $$
begin
  if to_regprocedure('public.rls_auto_enable()') is not null then
    revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
  end if;
end;
$$;
