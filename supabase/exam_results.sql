-- Sınaq imtahanı nəticələri: hər istifadəçi yalnız öz sətirlərini yaza və oxuya bilir.
-- Supabase paneli -> SQL Editor -> New query -> yapışdırıb "Run" edin (bir dəfə).

create table if not exists public.exam_results (
    id          bigint generated always as identity primary key,
    user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
    exam_id     text not null check (exam_id in ('ksq','bsq','miq')),
    correct     int  not null check (correct >= 0),
    total       int  not null check (total > 0),
    passed      boolean not null,
    time_used   int  not null default 0 check (time_used >= 0),
    created_at  timestamptz not null default now(),
    check (correct <= total)
);

create index if not exists exam_results_user_idx on public.exam_results (user_id, created_at desc);

alter table public.exam_results enable row level security;

drop policy if exists "oz_neticelerini_oxu" on public.exam_results;
create policy "oz_neticelerini_oxu" on public.exam_results
    for select to authenticated using (user_id = auth.uid());

drop policy if exists "oz_neticesini_yaz" on public.exam_results;
create policy "oz_neticesini_yaz" on public.exam_results
    for insert to authenticated with check (user_id = auth.uid());

-- Silmə və dəyişmə siyasəti yoxdur: nəticələr sonradan dəyişdirilə bilməz.
