-- PRASANN category image management
-- Run once in Supabase Dashboard > SQL Editor.
create table if not exists public.category_images (
  category text primary key check (category in ('snacks','indian','south','fast','sweets')),
  image_url text not null,
  updated_at timestamptz not null default now()
);

alter table public.category_images enable row level security;

drop policy if exists "category images public read" on public.category_images;
create policy "category images public read"
on public.category_images for select
to anon, authenticated
using (true);

drop policy if exists "category images admin write" on public.category_images;
create policy "category images admin write"
on public.category_images for all
to authenticated
using (exists (select 1 from public.admins where user_id = auth.uid()))
with check (exists (select 1 from public.admins where user_id = auth.uid()));
