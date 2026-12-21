-- Yarışlar (yarislar.html). Supabase -> SQL Editor -> New query -> yapışdırıb "Run" edin.
-- Təkrar işə salmaq təhlükəsizdir. Cədvəllərə saytdan birbaşa giriş yoxdur (RLS, siyasət yoxdur):
-- hər şey aşağıdakı funksiyalarla edilir, düzgün cavablar şagirdin brauzerinə göndərilmir.

create table if not exists public.yaris (
    code        text primary key,
    owner       uuid not null references auth.users(id) on delete cascade,
    title       text not null,
    mode        text not null check (mode in ('ferdi','cut','qrup','mekteb')),
    duration    int  not null check (duration between 30 and 7200),
    schools     text[] not null default '{}',
    top_n       int  not null default 10 check (top_n between 1 and 100),
    questions   jsonb not null,          -- [{q, opts, ans, img?}]
    started_at  timestamptz,
    ends_at     timestamptz,
    created_at  timestamptz not null default now()
);
create table if not exists public.yaris_players (
    id        bigint generated always as identity primary key,
    code      text not null references public.yaris(code) on delete cascade,
    token     uuid not null default gen_random_uuid() unique,
    nick      text not null,
    school    text,
    team      text,
    joined_at timestamptz not null default now()
);
create unique index if not exists yaris_players_nick on public.yaris_players (code, lower(nick), coalesce(school,''));
create table if not exists public.yaris_answers (
    player_id bigint not null references public.yaris_players(id) on delete cascade,
    qi        int not null,
    choice    int not null,
    correct   boolean not null,
    points    int not null,
    primary key (player_id, qi)
);
alter table public.yaris         enable row level security;
alter table public.yaris_players enable row level security;
alter table public.yaris_answers enable row level security;

create or replace function public.yaris_status(y public.yaris) returns text
language sql stable as $$
    select case when y.started_at is null then 'lobby'
                when now() >= y.ends_at then 'finished'
                else 'running' end;
$$;

-- Reytinq: fərdi, komanda (üzvlərin ortası), məktəb (hər məktəbdən ən yaxşı N nəfərin ortası;
-- N bütün məktəblər üçün eynidir: top_n və ən kiçik məktəbin iştirakçı sayından kiçiyi).
create or replace function public.yaris_board(p_code text) returns jsonb
language sql stable security definer set search_path = public as $$
    with p as (
        select pl.id, pl.nick, pl.school, pl.team,
               coalesce(sum(a.points),0)::int as score,
               count(a.qi) filter (where a.correct)::int as correct,
               count(a.qi)::int as answered
          from yaris_players pl left join yaris_answers a on a.player_id = pl.id
         where pl.code = p_code group by pl.id
    ), t as (
        select team as name, round(avg(score))::int as score, count(*)::int as size,
               jsonb_agg(nick order by nick) as members
          from p where team is not null group by team
    ), n as (
        select least((select top_n from yaris where code = p_code), min(c))::int as n
          from (select count(*) as c from p where school is not null group by school) x
    ), s as (
        select school as name, round(avg(score))::int as score, count(*)::int as counted
          from (select school, score, row_number() over (partition by school order by score desc) as r
                  from p where school is not null) x, n
         where x.r <= n.n group by school
    )
    select jsonb_build_object(
        'players', coalesce((select jsonb_agg(to_jsonb(p) order by score desc, nick) from p), '[]'),
        'teams',   coalesce((select jsonb_agg(to_jsonb(t) order by score desc, name) from t), '[]'),
        'schools', coalesce((select jsonb_agg(to_jsonb(s) order by score desc, name) from s), '[]'));
$$;

create or replace function public.yaris_create(
    p_title text, p_mode text, p_duration int, p_questions jsonb, p_schools text[] default '{}', p_top_n int default 10)
returns text language plpgsql security definer set search_path = public as $$
declare v_code text; q jsonb; v_schools text[];
begin
    if auth.uid() is null then raise exception 'AUTH'; end if;
    if length(trim(coalesce(p_title,''))) not between 1 and 100 then raise exception 'TITLE'; end if;
    if coalesce(jsonb_typeof(p_questions),'') <> 'array' or jsonb_array_length(p_questions) not between 1 and 100
       or length(p_questions::text) > 200000 then raise exception 'QUESTIONS'; end if;
    for q in select * from jsonb_array_elements(p_questions) loop
        if coalesce(q->>'q','') = '' or coalesce(jsonb_typeof(q->'opts'),'') <> 'array'
           or coalesce(jsonb_typeof(q->'ans'),'') <> 'number' then raise exception 'QUESTIONS'; end if;
        if jsonb_array_length(q->'opts') not between 2 and 6
           or (q->>'ans')::int not between 0 and jsonb_array_length(q->'opts') - 1 then raise exception 'QUESTIONS'; end if;
    end loop;
    select coalesce(array_agg(distinct trim(x)), '{}') into v_schools
      from unnest(coalesce(p_schools,'{}')) x where trim(x) <> '';
    if p_mode = 'mekteb' and cardinality(v_schools) < 2 then raise exception 'SCHOOLS'; end if;
    -- 30 gündən köhnə yarışlar silinir
    delete from yaris where created_at < now() - interval '30 days';
    if (select count(*) from yaris where owner = auth.uid()) >= 50 then raise exception 'LIMIT'; end if;
    loop
        v_code := (100000 + floor(random() * 900000))::int::text;
        begin
            insert into yaris (code, owner, title, mode, duration, schools, top_n, questions)
            values (v_code, auth.uid(), trim(p_title), p_mode, p_duration,
                    case when p_mode = 'mekteb' then v_schools else '{}' end, coalesce(p_top_n,10), p_questions);
            return v_code;
        exception when unique_violation then null;
        end;
    end loop;
end $$;

-- Şagird qoşulur (hesab tələb olunmur). p_nick boşdursa yalnız yarış haqqında məlumat qaytarılır.
create or replace function public.yaris_join(p_code text, p_nick text default null, p_school text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare y yaris; v_token uuid; v_nick text := trim(coalesce(p_nick,''));
begin
    select * into y from yaris where code = p_code for update;
    if not found then raise exception 'NOTFOUND'; end if;
    if yaris_status(y) <> 'lobby' then raise exception 'STARTED'; end if;
    if v_nick = '' then
        return jsonb_build_object('title', y.title, 'mode', y.mode, 'schools', to_jsonb(y.schools));
    end if;
    if length(v_nick) > 40 then raise exception 'NICK'; end if;
    if y.mode = 'mekteb' and not coalesce(p_school = any(y.schools), false) then raise exception 'SCHOOL'; end if;
    if (select count(*) from yaris_players where code = p_code) >= 500 then raise exception 'FULL'; end if;
    begin
        insert into yaris_players (code, nick, school)
        values (p_code, v_nick, case when y.mode = 'mekteb' then p_school end)
        returning token into v_token;
    exception when unique_violation then raise exception 'TAKEN';
    end;
    return jsonb_build_object('token', v_token);
end $$;

-- Şagirdin ekranı
create or replace function public.yaris_state(p_token uuid)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare pl yaris_players; y yaris; st text; r jsonb;
begin
    select * into pl from yaris_players where token = p_token;
    if not found then raise exception 'NOTFOUND'; end if;
    select * into y from yaris where code = pl.code;
    st := yaris_status(y);
    r := jsonb_build_object('status', st, 'title', y.title, 'mode', y.mode, 'nick', pl.nick, 'id', pl.id,
        'school', pl.school, 'team', pl.team,
        'mates', coalesce((select jsonb_agg(nick order by nick) from yaris_players
                            where code = pl.code and team = pl.team and id <> pl.id), '[]'),
        'seconds_left', greatest(0, ceil(extract(epoch from y.ends_at - now())))::int,
        'answered', coalesce((select jsonb_agg(qi) from yaris_answers where player_id = pl.id), '[]'));
    if st = 'running' then
        r := r || jsonb_build_object('questions',
            (select jsonb_agg(e.q - 'ans' - 'exp' order by e.i)
               from jsonb_array_elements(y.questions) with ordinality e(q, i)));
    elsif st = 'finished' then
        r := r || jsonb_build_object('board', yaris_board(pl.code));
    end if;
    return r;
end $$;

-- Cavab: hər suala bir dəfə. Bal = 100 + 50 × (qalan vaxt / ümumi vaxt), səhv cavab 0.
create or replace function public.yaris_answer(p_token uuid, p_qi int, p_choice int)
returns void language plpgsql security definer set search_path = public as $$
declare pl yaris_players; y yaris; q jsonb; ok boolean; frac numeric;
begin
    select * into pl from yaris_players where token = p_token;
    if not found then raise exception 'NOTFOUND'; end if;
    select * into y from yaris where code = pl.code;
    if yaris_status(y) <> 'running' then raise exception 'CLOSED'; end if;
    q := y.questions -> p_qi;
    if p_qi is null or p_qi < 0 or q is null or p_choice is null
       or p_choice not between 0 and jsonb_array_length(q->'opts') - 1 then raise exception 'BAD'; end if;
    ok := p_choice = (q->>'ans')::int;
    frac := greatest(0, least(1, extract(epoch from y.ends_at - now())::numeric / y.duration));
    insert into yaris_answers (player_id, qi, choice, correct, points)
    values (pl.id, p_qi, p_choice, ok, case when ok then 100 + round(50 * frac)::int else 0 end)
    on conflict do nothing;
end $$;

-- Müəllim funksiyaları (yalnız yarışı yaradan)
create or replace function public.yaris_own(p_code text) returns public.yaris
language plpgsql stable security definer set search_path = public as $$
declare y yaris;
begin
    select * into y from yaris where code = p_code and owner = auth.uid();
    if not found then raise exception 'NOTFOUND'; end if;
    return y;
end $$;

create or replace function public.yaris_host(p_code text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare y yaris := yaris_own(p_code); st text;
begin
    st := yaris_status(y);
    return jsonb_build_object('code', y.code, 'title', y.title, 'mode', y.mode, 'status', st, 'top_n', y.top_n,
        'seconds_left', greatest(0, ceil(extract(epoch from y.ends_at - now())))::int,
        'total', jsonb_array_length(y.questions),
        'board', yaris_board(p_code),
        'questions', case when st <> 'finished' then '[]'::jsonb else (
            select jsonb_agg(jsonb_build_object('q', e.q->>'q', 'right', e.q->'opts'->>((e.q->>'ans')::int),
                     'ok', (select count(*) from yaris_answers a join yaris_players p on p.id = a.player_id
                             where p.code = p_code and a.qi = e.i - 1 and a.correct)) order by e.i)
              from jsonb_array_elements(y.questions) with ordinality e(q, i)) end);
end $$;

create or replace function public.yaris_list()
returns jsonb language sql stable security definer set search_path = public as $$
    select coalesce(jsonb_agg(jsonb_build_object('code', y.code, 'title', y.title, 'mode', y.mode,
             'status', yaris_status(y)) order by y.created_at desc), '[]')
      from yaris y where y.owner = auth.uid();
$$;

-- p_teams: {"<iştirakçı id>": "Komanda adı"}
create or replace function public.yaris_set_teams(p_code text, p_teams jsonb)
returns void language plpgsql security definer set search_path = public as $$
declare y yaris := yaris_own(p_code);
begin
    if y.started_at is not null then raise exception 'STARTED'; end if;
    update yaris_players set team = left(p_teams->>(id::text), 40) where code = p_code;
end $$;

create or replace function public.yaris_start(p_code text)
returns void language plpgsql security definer set search_path = public as $$
declare y yaris := yaris_own(p_code);
begin
    select * into y from yaris where code = p_code for update;
    if y.started_at is not null then raise exception 'STARTED'; end if;
    if not exists (select 1 from yaris_players where code = p_code) then raise exception 'EMPTY'; end if;
    if y.mode in ('cut','qrup') and exists (select 1 from yaris_players where code = p_code and team is null)
        then raise exception 'TEAMS'; end if;
    update yaris set started_at = now(), ends_at = now() + make_interval(secs => y.duration) where code = p_code;
end $$;

create or replace function public.yaris_finish(p_code text)
returns void language plpgsql security definer set search_path = public as $$
declare y yaris := yaris_own(p_code);
begin
    update yaris set ends_at = now() where code = p_code and started_at is not null and ends_at > now();
end $$;

create or replace function public.yaris_remove(p_code text, p_player bigint)
returns void language plpgsql security definer set search_path = public as $$
declare y yaris := yaris_own(p_code);
begin
    delete from yaris_players where code = p_code and id = p_player;
end $$;

create or replace function public.yaris_delete(p_code text)
returns void language plpgsql security definer set search_path = public as $$
declare y yaris := yaris_own(p_code);
begin
    delete from yaris where code = p_code;
end $$;

-- İcazələr
revoke execute on function public.yaris_board(text), public.yaris_own(text) from public, anon, authenticated;
revoke execute on function
    public.yaris_create(text,text,int,jsonb,text[],int), public.yaris_host(text), public.yaris_list(),
    public.yaris_set_teams(text,jsonb), public.yaris_start(text), public.yaris_finish(text),
    public.yaris_remove(text,bigint), public.yaris_delete(text) from public, anon;
grant execute on function
    public.yaris_create(text,text,int,jsonb,text[],int), public.yaris_host(text), public.yaris_list(),
    public.yaris_set_teams(text,jsonb), public.yaris_start(text), public.yaris_finish(text),
    public.yaris_remove(text,bigint), public.yaris_delete(text) to authenticated;
grant execute on function public.yaris_join(text,text,text), public.yaris_state(uuid),
    public.yaris_answer(uuid,int,int) to anon, authenticated;
