create table admins (user_id uuid primary key references auth.users on delete cascade);
create table posts (id bigint generated always as identity primary key, title text not null, slug text unique not null,
  category text not null, tags text[] default '{}', cover text, body text not null, status text not null default 'draft',
  published_at timestamptz default now(), created_at timestamptz default now());
create table subscribers (email text primary key check (length(email) < 255), created_at timestamptz default now());
create function is_admin() returns boolean language sql security definer set search_path = public as
  $$ select exists (select 1 from admins where user_id = auth.uid()) $$;
alter table admins enable row level security;
alter table posts enable row level security;
alter table subscribers enable row level security;
create policy "read live" on posts for select using (status = 'published' and published_at <= now());
create policy "admin posts" on posts for all using (is_admin()) with check (is_admin());
create policy "join" on subscribers for insert with check (true);
create policy "admin reads" on subscribers for select using (is_admin());
insert into storage.buckets (id, name, public) values ('media', 'media', true);
create policy "admin upload" on storage.objects for insert with check (bucket_id = 'media' and is_admin());
