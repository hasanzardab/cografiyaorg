-- Oyunların istifadəçi sayı (hər kəsə görünür). Supabase -> SQL Editor -> yapışdırıb "Run" edin (bir dəfə).
create table if not exists public.game_stats (
    game  text   not null,
    day   date   not null,           -- '2000-01-01' = ümumi say
    count bigint not null default 0,
    primary key (game, day)
);
alter table public.game_stats enable row level security; -- birbaşa oxuma/yazma yoxdur

create or replace function public.game_stat(p_game text, p_new boolean, p_today boolean)
returns json
language plpgsql
security definer
set search_path = public
as $$
declare
    all_day constant date := '2000-01-01';
    d date := (now() at time zone 'Asia/Baku')::date;
begin
    if p_game is null or p_game !~ '^oyun-(lovhe|carx|milyoncu|milyoncu-atmosfer|dag-tapmaca|duzenlik-tapmaca|tapmaca-(afrika|amerika|asiya|avropa|azerbaycan|cenubi-amerika|simali-amerika))$' then
        raise exception 'yanlış parametr';
    end if;
    if p_new then
        insert into public.game_stats as s values (p_game, all_day, 1)
        on conflict (game, day) do update set count = s.count + 1;
    end if;
    if p_today then
        insert into public.game_stats as s values (p_game, d, 1)
        on conflict (game, day) do update set count = s.count + 1;
    end if;
    return json_build_object(
        'total', coalesce((select count from public.game_stats where game = p_game and day = all_day), 0),
        'today', coalesce((select count from public.game_stats where game = p_game and day = d), 0));
end;
$$;

revoke all on function public.game_stat(text, boolean, boolean) from public;
grant execute on function public.game_stat(text, boolean, boolean) to anon, authenticated;
