-- Profil sinxronizasiyası (sayt + tətbiq) və yeni testlərin nəticələri.
-- Supabase → SQL Editor → New query → hamısını yapışdırıb "Run". Təkrar işə salmaq təhlükəsizdir.
-- Profilin vahid yeri: auth.users.raw_user_meta_data (saytın istifadə etdiyi sahələr).

-- 1) Köhnə tətbiq cədvəli (yalnız bir dəfəlik köçürmə üçün)
create table if not exists public.app_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.app_profiles enable row level security;
alter table public.app_profiles add column if not exists migrated boolean not null default false;

-- Saytda boş olan sahələri tətbiqdəki köhnə məlumatla doldurur (sayt üstündür).
update auth.users u set raw_user_meta_data = coalesce(u.raw_user_meta_data, '{}'::jsonb) || coalesce((
  select jsonb_object_agg(m.site, p.data ->> m.app)
  from (values ('name','full_name'), ('school','institution'), ('grade','grade'),
               ('city','region'), ('about','bio'), ('photo','avatar')) as m(app, site)
  where coalesce(p.data ->> m.app, '') <> ''
    and coalesce(u.raw_user_meta_data ->> m.site, '') = ''
    and (m.app <> 'photo' or length(p.data ->> 'photo') <= 3200)
), '{}'::jsonb)
from public.app_profiles p
where p.user_id = u.id and not p.migrated;
update public.app_profiles set migrated = true where not migrated;

-- 2) Tətbiq eyni funksiyaları çağırır, amma indi onlar saytın məlumatını oxuyur və yazır.
create or replace function public.profile_get() returns jsonb
language sql security definer set search_path = '' as $$
  select jsonb_build_object(
    'name',   coalesce(raw_user_meta_data ->> 'full_name', ''),
    'school', coalesce(raw_user_meta_data ->> 'institution', ''),
    'grade',  coalesce(raw_user_meta_data ->> 'grade', ''),
    'city',   coalesce(raw_user_meta_data ->> 'region', ''),
    'about',  coalesce(raw_user_meta_data ->> 'bio', ''),
    'photo',  coalesce(raw_user_meta_data ->> 'avatar', ''))
  from auth.users where id = auth.uid();
$$;

create or replace function public.profile_set(p_data jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare
  patch jsonb := '{}'::jsonb;
  photo text := p_data ->> 'photo';
begin
  if auth.uid() is null then raise exception 'AUTH'; end if;
  if jsonb_typeof(p_data) <> 'object' or length(p_data::text) > 400000 then raise exception 'DATA'; end if;
  -- Yalnız göndərilən sahələr dəyişir; saytdakı digər sahələr (doğum tarixi, status, fənn, qrup) qalır.
  if coalesce(p_data ->> 'name', '') <> '' then patch := patch || jsonb_build_object('full_name', left(p_data ->> 'name', 80)); end if;
  if p_data ? 'school' then patch := patch || jsonb_build_object('institution', left(p_data ->> 'school', 100)); end if;
  if p_data ? 'grade'  then patch := patch || jsonb_build_object('grade', left(p_data ->> 'grade', 40)); end if;
  if p_data ? 'city'   then patch := patch || jsonb_build_object('region', left(p_data ->> 'city', 60)); end if;
  if p_data ? 'about'  then patch := patch || jsonb_build_object('bio', left(p_data ->> 'about', 300)); end if;
  -- Şəkil giriş tokeninə düşür, ona görə yalnız kiçik şəkil qəbul edilir.
  if photo = '' or (length(photo) <= 3200 and photo ~ '^data:image/(webp|jpeg|png);base64,[A-Za-z0-9+/=]+$') then
    patch := patch || jsonb_build_object('avatar', photo);
  end if;
  update auth.users set raw_user_meta_data = coalesce(raw_user_meta_data, '{}'::jsonb) || patch, updated_at = now()
  where id = auth.uid();
end $$;

revoke execute on function public.profile_get(), public.profile_set(jsonb) from public, anon;
grant execute on function public.profile_get(), public.profile_set(jsonb) to authenticated;

-- 3) Köhnə məhdudiyyət yalnız ksq/bsq/miq nəticələrini qəbul edirdi.
alter table if exists public.exam_results drop constraint if exists exam_results_exam_id_check;
alter table if exists public.exam_results add constraint exam_results_exam_id_check check (exam_id ~ '^[A-Za-z0-9_-]{1,60}$');
