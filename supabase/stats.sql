-- Sayt statistikası: sayta girişlər, məqalə oxunmaları, video baxışları.
-- Rəqəmləri YALNIZ adminlər görür (admin panel -> Statistika). Əvvəlcə supabase/admin.sql işə salınmalıdır (is_admin funksiyası).
-- Supabase paneli -> SQL Editor -> New query -> yapışdırıb "Run" edin (bir dəfə; təkrar işə salmaq təhlükəsizdir).

create table if not exists public.site_stats (
    kind  text   not null check (kind in ('site','article','video','app')),
    key   text   not null check (key ~ '^[A-Za-z0-9_-]{1,100}$'),
    count bigint not null default 0 check (count >= 0),
    primary key (kind, key)
);

-- Android tətbiq sayğacları üçün 'app' növü (köhnə cədvəl varsa, məhdudiyyət yenilənir).
alter table public.site_stats drop constraint if exists site_stats_kind_check;
alter table public.site_stats add constraint site_stats_kind_check check (kind in ('site','article','video','app'));

alter table public.site_stats enable row level security;

-- Köhnə açıq oxuma siyasətini sil; indi yalnız adminlər oxuya bilər.
drop policy if exists "saylari_oxu" on public.site_stats;
drop policy if exists "saylari_admin_oxuyur" on public.site_stats;
create policy "saylari_admin_oxuyur" on public.site_stats
    for select to authenticated using (public.is_admin());

-- Sayğacı yalnız bu funksiya 1 vahid artırır; nəticə qaytarmır (say gizli qalır).
drop function if exists public.hit_stat(text, text);
create or replace function public.hit_stat(p_kind text, p_key text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
    if p_kind not in ('site','article','video','app') or p_key !~ '^[A-Za-z0-9_-]{1,100}$' then
        raise exception 'yanlış parametr';
    end if;
    insert into public.site_stats as s (kind, key, count) values (p_kind, p_key, 1)
    on conflict (kind, key) do update set count = s.count + 1;
end;
$$;

revoke all on function public.hit_stat(text, text) from public;
grant execute on function public.hit_stat(text, text) to anon, authenticated;
