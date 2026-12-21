# Coğrafiya.org - Təhsil Portalı

Abituriyentlər, müəllimlər (MİQ/Sertifikasiya) və coğrafiya həvəskarları üçün statik təhsil portalı: sınaq imtahanları, məqalələr və təhsil xəbərləri.

## Struktur

```
├── index.html        # Əsas səhifə
├── quizzes.html      # Sınaq imtahanları (KSQ/BSQ/MİQ)
├── tools.html        # Oyunlar
├── articles.html     # Məqalələr
├── yaddas-kartlari.html # Yaddaş kartları (şəkilli kartlar, data/cards.json)
├── news.html         # Təhsil xəbərləri (menyuda yoxdur; lentdən və "Təhsil xəbərləri" yazısından açılır)
├── xeriteler.html    # Xəritələr
├── contact.html      # Əlaqə
├── giris.html        # Giriş
├── qeydiyyat.html    # Qeydiyyat
├── parol-yenile.html # Parolun yenilənməsi (e-poçtdakı linkdən açılır)
├── profil.html       # İstifadəçi profili + profil şəkli (menyudakı ad nişanına klik; js/profile.js)
├── 404.html          # Tapılmadı səhifəsi
├── data/news.json    # Xəbər lentinin məlumat mənbəyi
├── data/tests.json   # Əsas səhifədəki "Son əlavə edilmiş testlər"
├── data/articles.json # Məqalələr (articles.html)
├── data/lessons.json  # Videodərslər (articles.html → "Dərslər" bölməsi)
├── data/maps.json    # Xəritələr səhifəsindəki kartlar (xəritələr və simulyasiyalar)
├── data/games.json   # Oyunlar səhifəsindəki oyun kartları
├── sitemap.xml, robots.txt
├── css/style.css     # Ümumi üslublar
└── js/
    ├── tailwind-config.js  # Tailwind rəng və şrift ayarları
    ├── main.js             # Menyu, ikonlar, modal (hamı səhifələr)
    ├── auth.js             # Supabase ilə giriş/qeydiyyat, menyudakı düymələr
    ├── exams.js            # KSQ/BSQ/MİQ imtahan mühərriki (taymer, nömrə lövhəsi, təhlil)
    ├── exams-data.js       # İmtahan sualları (window.EXAMS)
    ├── games.js            # Oyun kartları (data/games.json)
    ├── articles.js         # Məqalələrin siyahısı və axtarışı (data/articles.json)
    ├── lessons.js          # Məqalələr/Dərslər bölmə keçidi, videodərslər və YouTube pleyeri (data/lessons.json)
    ├── ticker.js           # Əsas səhifədəki hərəkətli xəbər lenti
    ├── home-tests.js       # Əsas səhifədə son testlər
    ├── maps.js             # Xəritələr səhifəsi
    └── contact.js          # Əlaqə forması
```

## Lokal işə salmaq

Build tələb olunmur. Qovluqda sadə server başladın:

```bash
python3 -m http.server 8000
```

Sonra `http://localhost:8000` ünvanını açın.

## GitHub Pages ilə yayımlamaq

1. Repozitoriyanı GitHub-a yükləyin.
2. **Settings -> Pages -> Build and deployment** bölməsində *Deploy from a branch* seçin.
3. Branch olaraq `main`, qovluq olaraq `/ (root)` seçib saxlayın.
4. Bir neçə dəqiqədən sonra sayt `https://<istifadəçi>.github.io/<repo>/` ünvanında açılacaq.

## Məqalələrdə şəkillər

Məqalə bloklarında və üz qabığında şəkil ünvanı `https://...` və ya saytın öz qovluğundakı yol (`images/...`) ola bilər.
Avrasiya məqalələri (§22–§29) `images/avrasiya/` yoluna bağlanıb; lazım olan fayl adlarının tam siyahısı
`images/avrasiya/SEKIL-SIYAHISI.md` faylındadır. Şəkli həmin adla yükləyən kimi məqalədə görünür
(fayl yoxdursa şəkil sadəcə göstərilmir).

## Xəritələr

Yalnız Azərbaycanın xəritələri saxlanılıb (rayonlar, faydalı qazıntılar, iqtisadi rayonların anamorfoz xəritəsi).
Türkiyə, İran, Gürcüstan və Rusiya inzibati xəritələri silinib.

## Qeydlər

- Tailwind CSS, Lucide ikonları və Inter şrifti CDN-dən yüklənir, internet bağlantısı lazımdır. Daha sürətli yükləmə üçün Tailwind-i build edilmiş CSS ilə əvəz etmək tövsiyə olunur.
- Əlaqə forması serverə göndərmir, istifadəçinin e-poçt proqramını doldurulmuş halda açır. Real göndərmə üçün Formspree, Netlify Forms və ya öz backend-iniz lazımdır.
- Xəbərlər `data/news.json`-dan, məqalələr `data/articles.json`-dan oxunur.

## Xəbər lenti

Əsas səhifənin yuxarısındakı hərəkətli lent `data/news.json` faylından oxunur.
Yeni xəbər əlavə etmək üçün həmin fayla bir blok əlavə edib saytı yeniləyin: açıq səhifələr 5 dəqiqə ərzində lenti özü yeniləyir (səhifəni yenidən yükləmək lazım deyil).
Hər xəbərin sahələri: `id`, `source` (lentdə görünən ad), `tag` (`dim`, `nazirlik`, `miq`, `cemiyyet` - rəng üçün), `date` (`YYYY-MM-DD`), `title`, `url`.
Ən yeni 10 xəbər göstərilir, son 72 saatın xəbərlərində "YENİ" nişanı olur.
Fayl birbaşa açıldıqda (`file://`) brauzer `fetch`-i bloklayır, ona görə lokal serverlə (`python3 -m http.server`) yoxlayın.

## Testlər və xəritələr

- **Testlər:** əsas səhifədəki "Son Əlavə Edilmiş Testlər" `data/tests.json`-dan oxunur (ən yeni yuxarıda yazılır, ən çox 4 test göstərilir). Bütün kartlar `cat: "imtahan"` olmalıdır; `url` (`quizzes.html?exam=...`) və `meta` (məs. "10 sual · 15 dəq") sahələri doldurulur.
- **Xəritələr:** `xeriteler.html` kartları `data/maps.json`-dan oxuyur. Hər xəritə üçün HTML faylını layihə qovluğuna qoyun və `url` sahəsini həmin fayla yönləndirin.

## Sınaq imtahanları (KSQ, BSQ, MİQ)

- Suallar `js/exams-data.js` faylındadır. Yeni imtahan üçün `window.EXAMS`-in **əvvəlinə** (portalda kartlar bu ardıcıllıqla çıxır) açar əlavə edin, həmçinin `data/tests.json`-un ən yuxarısına kart yazın: `id`, `code`, `kind`, `title`, `level` (`Asan`/`Orta`/`Peşəkar`), `desc`, `pass` (keçid balı), `time` (saniyə, `0` = limitsiz), `shuffle` və `questions` (`q`, `opts`, `ans` indeksi, istəyə görə `img`, `exp`).
- Şəkilli suallar üçün faylları Cloudflare R2-yə `sual1.png` və s. adlarla yükləyin, sualda isə tam ünvanı yazın (məs. `https://img.cografiya.org/miq1/sual1.png`). Fayl yoxdursa imtahan pozulmur, sualın yanında xəbərdarlıq görünür. MİQ-də 15 sual şəkillidir.
- Birbaşa keçid: `quizzes.html?exam=miq` (`ksq`, `bsq`, `bsq2`, `bsq8_1`, `miq`, `lit1`, `lit2`, `lit3`). Əsas səhifədəki kartlar `data/tests.json`-dan gəlir, `cat: "imtahan"` olanlarda `url` və `meta` sahələri istifadə olunur.
- Qonaqların nəticələri yalnız brauzerdə (`localStorage`) saxlanır. Daxil olmuş istifadəçilərin nəticələri Supabase-dəki `exam_results` cədvəlinə yazılır və imtahan səhifəsində "Son cəhdlərim" kimi görünür. Cədvəli yaratmaq üçün `supabase/exam_results.sql` faylını Supabase panelində **SQL Editor**-də bir dəfə işə salın. Cədvəl yoxdursa sayt xəta vermir, nəticə yalnız brauzerdə qalır.
- Bal brauzerdə hesablanır, ona görə hesabdakı nəticələr rəsmi qiymətləndirmə üçün deyil, şəxsi irəliləyiş üçündür.

## Oyunlar

Oyunlar `tools.html#oyunlar` bölməsindədir; kartlar `data/games.json`-dan oxunur. Yeni oyun üçün HTML faylını kök qovluğa qoyun və `games.json`-a kart yazın (`group`: `xerite`, `quiz` və ya `tesadufi`). Köhnə `oyunlar.html` yalnız yönləndirmədir.

## Giriş və qeydiyyat (Supabase)

Sayt statik olduğu üçün hesablar Supabase Auth ilə idarə olunur (pulsuz plan kifayətdir).

1. supabase.com-da layihə yaradın.
2. **Project Settings -> API** bölməsindən `Project URL` və `anon public` açarını götürüb `js/auth.js` faylındakı `SUPABASE_URL` və `SUPABASE_ANON_KEY` yerinə yazın. `service_role` açarını heç vaxt reponun içinə qoymayın.
3. **Authentication -> URL Configuration** bölməsində *Site URL* olaraq `https://cografiya.org` yazın, *Redirect URLs*-ə `https://cografiya.org/**` əlavə edin.
4. *Confirm email* seçimini açıq saxlayın, minimum parol uzunluğunu 8 edin.
5. Real istifadədən əvvəl **Authentication -> SMTP** bölməsində öz e-poçt xidmətinizi (məsələn, Resend və ya Brevo) qoşun. Supabase-in daxili göndərməsi yalnız sınaq üçündür və çox məhdud limitlə işləyir.

   **Məktubların `cografiya.org` adından getməsi üçün:**
   - SMTP xidmətində `cografiya.org` domenini təsdiqləyin (DNS-də SPF, DKIM və DMARC qeydləri əlavə edin).
   - Supabase -> **Authentication -> Emails -> SMTP Settings** -> *Enable Custom SMTP*: *Sender email* `noreply@cografiya.org`, *Sender name* `Coğrafiya.org`, host/port/istifadəçi/parol xidmətdən.
   - **Authentication -> Emails -> Templates** bölməsində `supabase/email-templates/` qovluğundakı HTML-i uyğun şablona yapışdırın: `confirm-signup.html` -> *Confirm sign up* (mövzu: `Coğrafiya.org - Hesabınızı təsdiqləyin`), `reset-password.html` -> *Reset password* (mövzu: `Coğrafiya.org - Parolun yenilənməsi`). `{{ .ConfirmationURL }}` dəyişənini silməyin.
   - Saytdakı e-poçt linkləri həmişə `https://cografiya.org/` ünvanına qayıdır (`js/auth.js` -> `SITE_URL`), ona görə Supabase-də *Redirect URLs* siyahısında `https://cografiya.org/**` mütləq olmalıdır.

Menyudakı düymələr `#auth-menu` (masaüstü, 1280px və yuxarı) və `#auth-menu-mobile` (mobil menyu) bloklarına `js/auth.js` tərəfindən yazılır. Daha dar masaüstü ekranlarda "Giriş" və "Qeydiyyat" altlıq (footer) linklərindədir. Qeydiyyatda ad və sinif istifadəçinin hesab məlumatında (`user_metadata`) saxlanır.

## İdarə paneli (admin.html)

Kodu dəyişmədən və GitHub-a yükləmədən imtahan, məqalə, videodərs, xəbər və günün faktı əlavə etmək üçün `admin.html` səhifəsi var. Məzmun Supabase-dəki `site_content` cədvəlinə yazılır, sayt onu hər açılışda oxuyur (`js/dynamic.js`). Supabase əlçatmaz olsa sayt köhnə statik fayllarla (`exams-data.js`, `data/*.json`) olduğu kimi işləyir.

**Bir dəfəlik quraşdırma**

1. Supabase -> SQL Editor-də `supabase/admin.sql` faylını işə salın.
2. Saytda öz hesabınızla qeydiyyatdan keçin, sonra SQL Editor-də faylın sonundakı `insert into public.admins ...` sətrini e-poçtunuzla işə salın.
3. `https://cografiya.org/admin.html` ünvanından daxil olun.

**İmkanlar**

- **İmtahanlar:** yeni imtahan yaratmaq, sualları əlavə/silmək/sıralamaq, düzgün cavabı seçmək, şəkil yolu və izah yazmaq, JSON ilə kütləvi sual yükləmək, dərc etmək/gizlətmək, "önə çıxar", silmək. Saytdakı köhnə statik imtahanı "Köçür və aç" ilə bazaya köçürüb redaktə etmək olar (eyni id olduqda dərc edilmiş versiya statik olanı əvəz edir).
- **Xəbər lenti:** əl ilə xəbər əlavə etmək; avtomatik toplanan `data/news.json` ilə birləşib tarixə görə sıralanır.
- Admin imtahanları əsas səhifədəki "Son əlavə edilmiş testlər"də də avtomatik görünür (`data/tests.json`-a toxunmaq lazım deyil).
- **Günün faktı:** əsas səhifədəki "Günün coğrafi faktı" kartı (`js/daily-fact.js`) hər gün gecə yarısı avtomatik növbəti fakta keçir, heç bir server və ya cron lazım deyil. Siyahı `data/facts.json` (hazır faktlar) və admin paneldəki "Günün faktı" bölməsindəndir. Faktda konkret tarix seçsəniz, həmin gün məhz o göstərilir (məs. bayram və ya tarixi gün); tarixsiz faktlar ümumi növbəyə qoşulur. Mövcud quraşdırmada `supabase/admin.sql` faylını təkrar işə salın (təhlükəsizdir), çünki cədvələ yeni `fact` növü əlavə olunub.
- **Məqalələr və Videodərslər:** panelin "Məqalələr" və "Videodərslər" bölmələri `data/articles.json` və `data/lessons.json` fayllarını əl ilə dəyişmək ehtiyacını aradan qaldırır. Admin məzmunu bazada (`kind = 'article'` / `'lesson'`) saxlanılır və JSON-dakılarla birlikdə, tarixə görə göstərilir (`js/articles.js`, `js/lessons.js`). JSON faylları olduğu kimi qalır:
  - Məqalə redaktorunda abzas, alt başlıq, siyahı, cədvəl, şəkil və qalereya blokları var; mətni yapışdırıb (`## Başlıq`, `- maddə`) bloklara çevirmək də olur.
  - Videodərs üçün YouTube linkini yapışdırmaq kifayətdir (video ID avtomatik tanınır). Eyni video iki dəfə göstərilmir.
  - Siyahıdakı "Köçür və aç" hazır (JSON) elementi redaktə üçün bazaya köçürür: eyni id/video ilə yadda saxlanılan versiya JSON-dakını əvəz edir. "Saytdan gizlət" JSON-dakı elementi silmədən saytdan çıxarır, "Yenidən göstər" qaytarır.
  - "Gizlət" bazadakı elementi dərc etmədən saxlayır. Mövcud quraşdırmada `supabase/admin.sql` faylını təkrar işə salın (təhlükəsizdir), çünki cədvələ yeni `article` və `lesson` növləri əlavə olunub.
- Yazma icazəsi yalnız `admins` cədvəlindəki hesablara verilir (RLS). Oxumaq hamıya açıqdır, ancaq dərc olunmuş sətirlər görünür.

## Yarışlar (yarislar.html)

Fərdi, cütlərlə, qruplarla və məktəblərarası yarış. Müəllim hesabla daxil olur, şagirdlər 6 rəqəmli kodla hesabsız qoşulur.

**Quraşdırma (bir dəfə):** Supabase -> SQL Editor-də `supabase/yaris.sql` faylını işə salın.

- Bal: düzgün cavab `100 + 50 × (qalan vaxt / ümumi vaxt)`, səhv cavab 0.
- Komanda balı üzvlərin ortasıdır. Məktəb balı hər məktəbdən eyni sayda ən yaxşı nəticənin ortasıdır.
- Cavablar serverdə yoxlanılır. Ancaq saytdakı hazır imtahanların cavabları `js/exams-data.js`-də açıqdır; ciddi yarış üçün "Öz suallarım" seçin.
- İstənilən qeydiyyatlı istifadəçi yarış yarada bilər. 30 gündən köhnə yarışlar yeni yarış yaradılanda silinir.

## Oyunlar, xəritələr və simulyasiyalar

GeoAtlas-dan köçürülən səhifələr saytın başlıq/altlıq qabığında və yaşıl-mavi temasında açılır, menyular dəyişməyib. Xəritə və simulyasiya kartları `data/maps.json`-dan oxunur (`xeriteler.html`).

- `oyun-*.html` - quiz, çarx, milyonçu və tapmacalar (siyahı: `tools.html#oyunlar`, `data/games.json`)
- `xerite-*.html` - ölkə və Azərbaycan xəritələri (`js/*-regions.js` məlumat skriptləri)
- `simulyasiya-*.html` - tam ekran simulyasiyalar; orijinal faylları `sim/` qovluğundadır
- `css/geoatlas-port.css` - köçürülən səhifələrin ortaq üslubu (hamısı `.ga` daxilində məhdudlaşdırılıb, saytın qalan hissəsinə təsir etmir)
- Yeni xəritə/oyun əlavə etmək: HTML faylı kök qovluğa qoyulur və `data/maps.json`-a kart yazılır.

## Məqalələr

Məqalələr `data/articles.json` faylındadır (və ya admin paneldən əlavə olunur, yuxarıya bax). Faylda yeni məqalə üçün `items`-ə blok əlavə edin: `id`, `date` (`YYYY-MM-DD`), `read` (oxuma dəqiqəsi), `tag`, `color` (`geo`, `ocean`, `amber`, `purple`), `title`, `summary`, `body`, `image` (https ünvanı, istəyə görə), `alt`. Faylda yerləşmə sırasının əhəmiyyəti yoxdur: məqalələr `date`-ə görə sıralanır, ən yenisi əvvəldə görünür. Əsas səhifədə ən yeni 3 məqalə göstərilir, son 7 gündə əlavə olunanlarda "YENİ" nişanı olur.

## Dərslər (videodərslər)

`articles.html` səhifəsində iki bölmə var: **Məqalələr** və **Dərslər**. Keçid düymələri başlığın altındadır; birbaşa keçid üçün `articles.html#dersler` ünvanından istifadə edin. Dərslər `data/lessons.json` faylından və admin paneldən oxunur. Faylda yeni dərs üçün `items`-ə blok əlavə edin:

```json
{
  "date": "2026-10-30",
  "tag": "7-ci sinif",
  "color": "geo",
  "title": "Litosfer plitələri",
  "summary": "Qısa təsvir (2-3 cümlə).",
  "youtube": "https://youtu.be/XXXXXXXXXXX",
  "duration": 12
}
```

- `title` və `youtube` mütləqdir. `youtube` sahəsinə video linki (`watch?v=`, `youtu.be`, `shorts`) və ya 11 simvollu video ID yazılır. Linkdəki `?t=90` və ya `"start": 90` videonu həmin saniyədən başladır.
- `playlist` (istəyə görə): playlist linki və ya ID-si. `youtube` olmadan yalnız `playlist` yazılsa, kart bütöv playlisti açır.
- `date` (`YYYY-MM-DD`), `duration` (dəqiqə), `summary`, `tag` (mövzu və ya sinif), `color` (`geo`, `ocean`, `amber`, `purple`) istəyə görədir. Eyni `tag`-dan ən azı iki fərqli olduqda yuxarıda mövzu süzgəci düymələri görünür.
- Üst səviyyədə `"channel": "https://www.youtube.com/@kanalın"` yazılsa, "YouTube kanalı" düyməsi çıxır.
- Video saytın içində `youtube-nocookie.com` pleyerində açılır. Yoxlamanı `file://` ilə yox, `http://` və ya Cloudflare ünvanında edin, əks halda YouTube xəta göstərir.

## Xəbərlərin avtomatik yenilənməsi

`.github/workflows/update-news.yml` hər 3 saatdan bir `scripts/update-news.mjs` skriptini işə salır. Skript edu.gov.az xəbər səhifəsini oxuyub `data/news.json`-a yeni xəbərləri əlavə edir və dəyişiklik varsa commit edir (sayt yenidən yayımlanır).

- Avtomatik xəbərlərin `id`-si `auto-` ilə başlayır. Əl ilə yazdığınız xəbərlərə (DİM, MİQ və s.) toxunulmur.
- 45 gündən köhnə və ən yeni 15-dən kənar avtomatik xəbərlər silinir.
- Parse alınmasa fayl dəyişmir, GitHub Actions uğursuz görünür və bildiriş gəlir.
- Əl ilə yoxlamaq: GitHub → Actions → "Təhsil xəbərlərini yenilə" → Run workflow. Lokal: `node scripts/update-news.mjs`.

## Production build və optimallaşdırma

- Ortaq header/footer `js/layout.js`-də saxlanılır; səhifələrdəki 7 menyu variantı aktiv menyu vəziyyətini qoruyur.
- Amerika, Afrika, Asiya və Avropa tapmacaları `js/tapmaca-engine.js` mühərrikindən, regiona məxsus məlumatları isə `data/tapmaca/*.json` fayllarından istifadə edir.
- Azərbaycan tapmacası ayrıca quruluşa malik olduğundan bu mərhələdə ayrıca saxlanılıb.
- Xəritə regionlarının məlumatları `data/regions/*.json` fayllarına çıxarılıb; müvafiq xəritə səhifəsi yalnız öz JSON faylını yükləyir.
- Günəş sistemi teksturaları `img/solar/` qovluğundadır. Məqalə şəkli WebP formatına keçirilib.
- `js/i18n.js` heç bir səhifədə istifadə edilmədiyi üçün silinib. `css/geoatlas-port.css` yalnız onu tələb edən 7 səhifədə saxlanılır.

### Tailwind CSS-i lokal build etmək

Tailwind-in CDN versiyası build-dən əvvəl geri uyğunluq üçün saxlanılır. Production CSS yaratmaq və HTML səhifələrini avtomatik lokal CSS-ə keçirmək üçün:

```bash
npm install
npm run build
```

Build bütün HTML/JS fayllarını skan edir, `css/tailwind.css` yaradır və Service Worker keş versiyasını mənbə fayllarının heşindən avtomatik yeniləyir. Build uğurla tamamlandıqdan sonra CDN əvəzinə lokal CSS istifadə olunur.


## Yaddaş kartları

`yaddas-kartlari.html` səhifəsi (menyuda "Yaddaş kartları") şəkilli kartları `data/cards.json` faylından oxuyur (`js/cards.js`). Kartı böyütmək, yükləmək, paylaşmaq, mövzuya görə süzmək və axtarmaq olur; qonşu karta ox düymələri və ya telefonda sürüşdürmə ilə keçilir. Birbaşa keçid: `yaddas-kartlari.html#kartin-id`.

Yeni kart əlavə etmək:
1. Şəkli Cloudflare R2-də `kartlar/` qovluğuna yükləyin (`https://img.cografiya.org/kartlar/fayl-adi.png`).
2. `data/cards.json`-da `items` siyahısına blok əlavə edin: `id` (unikal, ingilis hərfləri və defis), `date` (`YYYY-MM-DD`), `tag` (mövzu; süzgəc düymələri bundan yaranır), `title`, `image` (fayl adı və ya tam https ünvanı), `alt`, istəyə görə `w` və `h` (şəklin piksel ölçüsü, səhifənin atlamasının qarşısını alır). Ən yeni kart əvvəldə görünür, son 7 gündə əlavə olunanlarda "YENİ" nişanı olur.
3. Kartı gizlətmək üçün blokda `"hidden": true` yazın.

"Yüklə" düyməsinin işləməsi üçün R2 bucket-ının CORS qaydasında `https://cografiya.org` üçün `GET` icazəsi olmalıdır; olmasa, düymə şəkli yeni tabda açır.

### Admin paneldən kart əlavə etmək

`admin.html` → **Yaddaş kartları** tabı. "Yeni kart" ilə şəkli kompüterdən yükləyin (PNG/JPG/WEBP/GIF, maks. 10 MB) və ya R2 ünvanını/fayl adını yazın; "Çoxlu şəkil yüklə" ilə bir neçə şəkli bir dəfəyə qaralama kimi yükləyib sonra adlandırıb dərc edə bilərsiniz. Admin kartları `data/cards.json`-dakılarla birlikdə göstərilir; eyni `id` olarsa admin versiyası JSON-dakını əvəz edir, "Gizlət" və ya "Saytdan gizlət" isə kartı saytdan çıxarır. Kartı siləndə Supabase-ə yüklənmiş şəkil də silinir (R2 şəkillərinə toxunulmur).

Bir dəfəlik quraşdırma (Supabase → SQL Editor): əvvəlcə `supabase/admin.sql`, sonra `supabase/cards.sql` işə salın (yeni `card` növü və `cards` şəkil anbarı yaranır).

### Kart qrupları (üz qabığı + altında açılan kartlar)

Bir neçə kartı bir üz qabığının altında toplamaq üçün `data/cards.json`-da üz qabığına `"group": "qrup-adi", "cover": true`, onun altındakı kartlara yalnız `"group": "qrup-adi"` yazın. Saytda üz qabığı adi kart kimi görünür, üzərinə klikləyəndə qrupun kartları altında açılır; üz qabığının özünü böyütmək üçün şəklin sağ üst küncündəki böyütmə düyməsi var. Admin paneldə eyni şey kart formasındakı "Qrup" sahəsi və "Bu, qrupun üz qabığıdır" xanası ilədir. Hazırda "ekzogen-relyef" qrupu belədir.
