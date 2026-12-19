-- Yaddaş kartları (yaddas-kartlari.html): admin paneldən yüklənən şəkillər üçün anbar.
-- Əvvəlcə supabase/admin.sql faylını (is_admin funksiyası və yeni 'card' növü üçün) işə salın,
-- sonra bunu SQL Editor-də bir dəfə işə salın (təkrar işə salmaq təhlükəsizdir).

-- 1) Hamıya açıq şəkil anbarı (şəkillər saytda göstərilir); yalnız şəkil faylları, maksimum 10 MB
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('cards', 'cards', true, 10485760, array['image/png','image/jpeg','image/webp','image/gif'])
on conflict (id) do update
    set public = excluded.public,
        file_size_limit = excluded.file_size_limit,
        allowed_mime_types = excluded.allowed_mime_types;

-- 2) Oxumaq hamıya açıqdır (ictimai ünvan); yükləmək, dəyişmək və silmək yalnız adminlərə
drop policy if exists "cards_admin_yazir" on storage.objects;
create policy "cards_admin_yazir" on storage.objects
    for all to authenticated
    using (bucket_id = 'cards' and public.is_admin())
    with check (bucket_id = 'cards' and public.is_admin());
