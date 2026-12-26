-- Admin panel (admin.html): imtahan və xəbər məzmunu bazada saxlanılır, sayt onu dinamik oxuyur.
-- Supabase paneli -> SQL Editor -> New query -> yapışdırıb "Run" edin (bir dəfə).

-- 1) Adminlər cədvəli (yalnız burada olan istifadəçilər yaza bilər)
create table if not exists public.admins (
    user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.admins enable row level security;
-- Heç bir siyasət yoxdur: cədvəli yalnız SQL Editor (service) dəyişə bilər.

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
    select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- 2) Məzmun cədvəli: kind = 'exam' | 'news' | 'fact' | 'article' | 'lesson' | 'card'
create table if not exists public.site_content (
    kind        text not null,
    id          text not null check (id ~ '^[A-Za-z0-9_-]{1,60}$'),
    data        jsonb not null,
    published   boolean not null default true,
    sort        int not null default 0,
    created_at  timestamptz not null default now(),
    updated_at  timestamptz not null default now(),
    primary key (kind, id)
);
-- Növlər: exam, news, fact, article, lesson, card (kod təkrar işə salınanda da təhlükəsizdir)
alter table public.site_content drop constraint if exists site_content_kind_check;
alter table public.site_content add constraint site_content_kind_check check (kind in ('exam','news','fact','article','lesson','card','game'));

create index if not exists site_content_kind_idx on public.site_content (kind, published, sort desc, created_at desc);

alter table public.site_content enable row level security;

drop policy if exists "hami_dərc_olunanı_oxuyur" on public.site_content;
create policy "hami_dərc_olunanı_oxuyur" on public.site_content
    for select to anon, authenticated using (published or public.is_admin());

drop policy if exists "admin_yazir" on public.site_content;
create policy "admin_yazir" on public.site_content
    for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- 3) Özünüzü admin edin (e-poçtu dəyişin, sonra bu sətri ayrıca işə salın):
-- insert into public.admins (user_id) select id from auth.users where email = 'SIZIN_EPOCT@example.com';
