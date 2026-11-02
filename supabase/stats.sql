-- Sayt statistikası: sayta girişlər, məqalə oxunmaları, video baxışları.
-- Supabase paneli -> SQL Editor -> New query -> yapışdırıb "Run" edin (bir dəfə).

create table if not exists public.site_stats (
    kind  text   not null check (kind in ('site','article','video')),
    key   text   not null check (key ~ '^[A-Za-z0-9_-]{1,100}$'),
    count bigint not null default 0 check (count >= 0),
    primary key (kind, key)
);

alter table public.site_stats enable row level security;

-- Saylar hamıya açıqdır (yalnız oxumaq); cədvələ birbaşa yazmaq olmaz.
drop policy if exists "saylari_oxu" on public.site_stats;
create policy "saylari_oxu" on public.site_stats
    for select to anon, authenticated using (true);

-- Sayğacı yalnız bu funksiya 1 vahid artırır.
create or replace function public.hit_stat(p_kind text, p_key text)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
    n bigint;
begin
    if p_kind not in ('site','article','video') or p_key !~ '^[A-Za-z0-9_-]{1,100}$' then
        raise exception 'yanlış parametr';
    end if;
    insert into public.site_stats as s (kind, key, count) values (p_kind, p_key, 1)
    on conflict (kind, key) do update set count = s.count + 1
    returning s.count into n;
    return n;
end;
$$;

revoke all on function public.hit_stat(text, text) from public;
grant execute on function public.hit_stat(text, text) to anon, authenticated;
