-- Oyun suallarını admin paneldən redaktə etmək üçün (SQL Editor-də bir dəfə işə salın)
alter table public.site_content drop constraint if exists site_content_kind_check;
alter table public.site_content add constraint site_content_kind_check check (kind in ('exam','news','fact','article','lesson','card','game'));
