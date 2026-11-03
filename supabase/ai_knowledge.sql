-- Coğrafiya AI bilik bazası. Supabase -> SQL Editor -> New query -> yapışdırıb "Run" (bir dəfə).
-- Cədvəl məxfidir: saytdan birbaşa oxunmur, yalnız Edge Function (service_role) axtarır.

-- Azərbaycan hərflərini sadələşdirir (ə->e, ı->i, ş->s ...) ki, axtarış hərf fərqindən asılı olmasın.
create or replace function public.az_norm(t text)
returns text
language sql
immutable
as $$
    select lower(translate(coalesce(t, ''),
        'İIƏÖÜÇŞĞəöüçşğı',
        'iieoucsgieoucsgi'));
$$;

create table if not exists public.ai_knowledge (
    id       bigserial primary key,
    source   text not null,            -- məs: 'kitab:9-cu sinif', 'meqale', 'video'
    title    text not null,            -- bölmənin / mövzunun adı
    url      text,                     -- varsa, saytdakı keçid
    content  text not null,            -- parça (təxminən 500-1500 simvol)
    fts      tsvector generated always as (
                 to_tsvector('simple', public.az_norm(title || ' ' || content))
             ) stored
);

create index if not exists ai_knowledge_fts_idx on public.ai_knowledge using gin (fts);
create index if not exists ai_knowledge_source_idx on public.ai_knowledge (source);

alter table public.ai_knowledge enable row level security;   -- siyasət yoxdur = anon üçün bağlı
revoke all on public.ai_knowledge from anon, authenticated;

-- Axtarış: sorğudakı sözlərin ilk 6 hərfi (şəkilçilərə qarşı) ilə uyğunlaşdırır.
create or replace function public.search_knowledge(q text, n int default 5)
returns table (id bigint, source text, title text, url text, content text, rank real)
language plpgsql
stable
security definer
set search_path = public
as $$
declare
    tq tsquery;
    terms text;
begin
    select string_agg(distinct left(w, 6) || ':*', ' | ')
      into terms
      from regexp_split_to_table(regexp_replace(public.az_norm(q), '[^a-z0-9 ]', ' ', 'g'), '\s+') as w
     where length(w) >= 3;
    if terms is null then return; end if;
    tq := to_tsquery('simple', terms);
    return query
        select k.id, k.source, k.title, k.url, k.content, ts_rank(k.fts, tq) as rank
          from public.ai_knowledge k
         where k.fts @@ tq
         order by rank desc
         limit greatest(1, least(n, 8));
end;
$$;

revoke all on function public.search_knowledge(text, int) from public, anon, authenticated;
grant execute on function public.search_knowledge(text, int) to service_role;
