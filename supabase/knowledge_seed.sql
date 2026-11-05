-- Avtomatik yaradılıb: python3 supabase/build_seed.py
-- Əvvəlcə ai_knowledge.sql işə salınmalıdır.
delete from public.ai_knowledge where source in ('meqale','video') or source like 'kitab:%';
insert into public.ai_knowledge (source, title, url, content) values
('meqale', 'Üfüqün Cəhətləri. Azimut', 'articles.html', 'Üfüqün 4 əsas və 4 aralıq cəhəti, kompas və Qütb ulduzu ilə istiqamətin təyini, azimutun mənası və tərs azimutun hesablanması.

Yer səthində gözlə görünən hissə üfüq adlanır. Uzaqda göy qübbəsi sanki yerə birləşir, bu birləşmə xətti üfüq xəttidir. Məsafəni və istiqaməti müəyyən etmək üçün əvvəlcə üfüqün cəhətlərini bilmək lazımdır.

Açar sözlər: üfüq, üfüqün cəhətləri, kompas, maqnit qütbləri, azimut, tərs azimut.

Üfüqün cəhətləri

Üfüqün 4 əsas cəhəti var: şimal, canub, şərq, qərb. Onların arasındakı 4 aralıq cəhət isə şimal-şərq, şimal-qərb, canub-şərq və canub-qərbdir. Beləliklə, üfüq üzrə cəmi 8 istiqamət fərqləndirilir.

Qədim insanlar istiqaməti Günəşə baxaraq tapırdılar. Günəş şərqdən çıxır, qərbdə batır, günorta isə canub yarımkürəsinə doğru yüksəlir. Bu hərəkət üfüqdə Günəşin vəziyyətinin dəyişməsi kimi izlənilir.

İstiqaməti necə təyin edirik?'),
('meqale', 'Üfüqün Cəhətləri. Azimut', 'articles.html', '- Kompasla. Maqnitləşmiş əqrəb həmişə maqnit sahəsinin istiqamətini göstərir. Kompas ilk dəfə Çində, eramızdan əvvəl II əsrdə icad edilib.
- Qütb ulduzu ilə (gecə). Qütb ulduzu Şimal qütbünün üzərində yerləşdiyi üçün həmişə şimalı göstərir. Canub yarımkürəsindən bu ulduz görünmür.
- Yerli əlamətlərlə. Yazda qar evlərin damının canub tərəfində daha tez əriyir. Tək ağacın şimal tərəfində gövdədə mamır yaranır, kəsilmiş ağacın illik halqaları şimal tərəfdə bir-birinə daha yaxın olur.
- Naviqatorla (GPS). Müasir dövrdə istiqamət peyk naviqasiyası cihazları ilə də müəyyən edilir.

Maqnit qütbləri

Kompasın əqrəbi Yerin maqnit qütbləri tərəfə yönəlir. Şimal maqnit qütbü Kanada-Arktika arxipelaqı yaxınlığında, canub maqnit qütbü isə Antarktidada, Adeli torpağı yaxınlığındadır. Coğrafiyada şərti olaraq şimal maqnit və şimal coğrafi qütblərinin ekvatora nəzərən eyni yarımkürədə yerləşdiyi qəbul edilir.

Azimut'),
('meqale', 'Üfüqün Cəhətləri. Azimut', 'articles.html', 'Üfüqün istiqamətinin dərəcə ilə ifadəsi azimut adlanır. Şimal istiqaməti 0° və ya 360°, şərq 90°, canub 180°, qərb 270° qəbul edilib. Azimut bucağı şimala olan istiqamətdən başlayaraq saat əqrəbinin hərəkəti istiqamətində obyektə olan istiqamətə qədər ölçülür və 0°–360° arasında qiymət alır.

Tərs azimut

Hərəkətin geriyə, yəni başlanğıc nöqtəyə doğru istiqamətini tapmaq üçün verilən azimutdan istifadə olunur:

- azimut 180°-dən kiçikdirsə, ona 180° əlavə edilir;
- azimut 180°-dən böyükdürsə, ondan 180° çıxılır.

Nümunə. Turistlər A məntəqəsindən B məntəqəsinə 90° azimutla 5 km getdilər. Geri qayıtmaq üçün 90° + 180° = 270° azimutla, yəni qərb istiqamətində getməlidirlər.'),
('meqale', 'Relyefin Kartoqrafik Təsviri. Horizontallar', 'articles.html', 'Nisbi və mütləq hündürlük, horizontal (izohips), kəsmə yüksəklik, berqştrix, izobat və relyef profilinin qurulması.

Yerin səthi dağlardan, dərələrdən və düzənliklərdən ibarətdir. Bu qeyri-hamarlıqların məcmusuna relyef deyilir. Plan və xəritə tərtib edərkən relyef formalarının hündürlüyünü və dərinliyini bilmək lazımdır.

Açar sözlər: nisbi hündürlük, mütləq hündürlük, horizontal, kəsmə yüksəklik, berqştrix, izobat, profil.

Nisbi və mütləq hündürlük

- Nisbi hündürlük — yer səthində bir nöqtənin digərinə nəzərən şaquli xətt üzrə hündürlük fərqidir. Dəyişkəndir, sadə halda məktəb niveli ilə ölçülür.
- Mütləq hündürlük — nöqtənin okean və dəniz səviyyəsindən (0 m) olan hündürlüyüdür.

Horizontallar

Plan və topoqrafik xəritələrdə relyef horizontalların köməyi ilə göstərilir. Eyni mütləq hündürlüyə malik nöqtələri birləşdirən qapalı əyri xətlər horizontal (izohips) adlanır. Horizontallar heç vaxt bir-biri ilə kəsişmir.'),
('meqale', 'Relyefin Kartoqrafik Təsviri. Horizontallar', 'articles.html', 'Qonşu horizontallar arasındakı hündürlük fərqi kəsmə yüksəklik adlanır. Plan və topoqrafik xəritələrdə o bütün hissələrdə sabitdir və nisbətən kiçikdir (məsələn, 10 m). Kəsmə yüksəkliyin qiyməti xətti miqyasın altında yazılır. Kiçik miqyaslı fiziki xəritələrdə isə relyefin mürəkkəbliyindən asılı olaraq kəsmə yüksəklik müxtəlif və daha böyük olur.

Yamacın meylliyi və berqştrix

- Yamaclar dik olan yerlərdə horizontallar sıx, az meylli (hamar) yerlərdə isə seyrək çəkilir.
- Berqştrix horizontallara perpendikulyar çəkilmiş qısa xətlərdir. Onlar suyun axın istiqamətini və yamacın alçalan tərəfini göstərir.
- Qapalı horizontallarda berqştrix daxilə doğru çəkilərsə çökəklik, kənara doğru çəkilərsə qabarıq relyef forması (təpə, dağ) təsvir olunur.
- Horizontalların üzərinə rəqəmlər yazılır; rəqəmin yuxarı tərəfi hündürlüyün artma istiqamətini göstərir.

Rəng və legenda'),
('meqale', 'Relyefin Kartoqrafik Təsviri. Horizontallar', 'articles.html', 'Fiziki xəritələrdə relyef lay-lay rənglənir. Legenda hündürlük və dərinlik şkalası ilə verilir: dərinliklər tünddən açığa doğru mavi çalarlarla, düzənliklər yaşıl, dağlıq sahələr isə sarıdan qəhvəyiyə doğru rənglərlə göstərilir. Hündürlük şkalası quru səthinin relyefini, dərinlik şkalası isə dəniz (göl) dibinin relyefini oxumaq üçündür.

İzobat

Su obyektlərində eyni dərinliyə malik nöqtələri birləşdirən xətlər izobat adlanır.

Relyef profili

Profil Yer səthinin müəyyən hissəsinin şaquli kəsiyinin təsviridir. Ondan relyef formalarının öyrənilməsində, yamacların meylliyinin və torpaq qatlarının yatım formalarının təyinində istifadə olunur. Profil qurmaq üçün xəritədə A–B xətti çəkilir, onun horizontallarla kəsişdiyi nöqtələrin hündürlükləri şaquli şkalada qeyd olunur və nöqtələr hamar xətlə birləşdirilir.'),
('meqale', 'Plan və Planaalma', 'articles.html', 'Planın miqyası, aerofotoplanaalma və yerüstü planaalma, gözayarı planaalma (qütb və marşrut üsulu), menzula və topoqrafik plan.

Kiçik ərazilərin böyük miqyasla və şərti işarələrlə təsvirinə plan deyilir. Planda məktəbin həyəti, parklar, kənd yaşayış məntəqələri, əkin sahələri, otlaqlar, kolluqlar və turizm obyektləri kimi nisbətən kiçik ölçülü ərazilər göstərilir. Planın miqyası 1:10 000 və daha böyük olur.

Açar sözlər: plan, planaalma, aerofotoplanaalma, yerüstü planaalma, gözayarı planaalma, qütb üsulu, marşrut üsulu, menzula, topoqrafik plan.

Planaalmanın növləri

Ərazinin plana alınması iki üsulla aparılır:

- Havadan planaalma (aerofotoplanaalma) — təyyarə, kosmik peyk və helikopterlərdən çəkilmiş şəkillər əsasında aparılır. Bu üsul geniş ərazilərin kartoqrafik təsvirinin hazırlanmasında geniş istifadə olunur.
- Yerüstü planaalma — Yer səthində aparılan ölçmə işləri ilə həyata keçirilir. Dəqiq alətlərlə aparıldıqda dəqiq, sadə alətlərlə aparıldıqda isə gözayarı planaalma adlanır.

Gözayarı planaalma

Gözayarı planaalma ətrafdakı obyektlərin aydın göründüyü kiçik və açıq ərazilərdə həyata keçirilir. İki üsul var:'),
('meqale', 'Plan və Planaalma', 'articles.html', '- Qütb üsulu — mahallın bir nöqtəsindən (qütb nöqtəsi) aparılır. Qütb nöqtəsində menzula yerləşdirilir. Qütb nöqtəsindən görünən obyektlərə qədər məsafələr və istiqamətlər müəyyən edilir, seçilən miqyasa uyğun kiçildilir və şərti işarələrlə planşetdə qeyd olunur.
- Marşrut üsulu — yürüş və ekskursiyalarda istifadə olunur, daha geniş və mürəkkəb relyefli ərazilərin planaalması üçün əlverişlidir. Bu zaman menzula bir neçə nöqtədə qurulur və hər nöqtədən müvafiq obyektlər plana köçürülür.

Topoqrafik plan

Tərtib məqsədinə görə topoqrafik plan xüsusilə seçilir. Topoqrafik plan 1:2000 və daha böyük miqyaslarda hazırlanır. Kiçik ərazilər təsvir olunduğu üçün plan mükəmməl dəqiqliklə verilir. Ondan mühəndis qurğularının və texniki layihələrin hazırlanmasında və tikintisində, faydalı qazıntıların çıxarılmasında, şəhər təsərrüfatı işlərində istifadə olunur.'),
('meqale', 'Dərəcə Toru. Coğrafi Koordinatlar', 'articles.html', 'Meridian və paralellər, coğrafi enlik və uzunluq, 1° qövsün uzunluğu cədvəli və xəritədə iki məntəqə arasındakı məsafənin hesablanması.

Qlobusda və xəritədə meridianların və paralellərin kəsişməsindən əmələ gələn şəbəkə dərəcə toru adlanır. Dərəcə toru əsasında məntəqələrin dəqiq coğrafi mövqeyi müəyyən edilir. Coğrafi qütblər, paralellər və meridianlar dərəcə torunun əsas elementləridir.

Açar sözlər: dərəcə toru, meridian, paralel, ekvator, coğrafi enlik, coğrafi uzunluq, Qrinviç, 1° qövsün uzunluğu.

Paralellər və meridianlar

- Paralellər ekvatora paralel çəkilmiş xəyali çevrələrdir. Ən uzun paralel ekvatordur, qütblərə doğru paralellərin uzunluğu kiçilir. Ekvator qlobusda coğrafi qütblərdən bərabər məsafədə yerləşir və Yeri Şimal və Canub yarımkürələrinə bölür.
- Meridianlar qlobusda coğrafi qütbləri birləşdirən xəyali yarımçevrələrdir. Bütün meridianların uzunluğu bərabərdir. Başlanğıc meridian kimi London yaxınlığındakı Qrinviç rəsədxanasından keçən (0°) meridian qəbul olunub; 180° meridianla birlikdə Yeri Şərq və Qərb yarımkürələrinə bölür.'),
('meqale', 'Dərəcə Toru. Coğrafi Koordinatlar', 'articles.html', 'Ekvatordan qütblərə doğru paralellərin uzunluğunun kiçilməsinin səbəbi Yerin öz oxu ətrafında fırlanması nəticəsində kürə formasının əmələ gəlməsidir.

Meridian və ekvator qövsünün uzunluğu

Coğrafi enlik

Coğrafi enlik — ekvatorla verilən məntəqədən keçən paralel arasında qalan meridian qövsünün dərəcələrlə uzunluğudur. Qiyməti 0°–90° arasında dəyişir. Ekvatordan şimalda yerləşən məntəqələrin enliyi şimal enliyi (şm.e.), canubda yerləşənlərin enliyi isə canub enliyi (c.e.) adlanır.

Coğrafi uzunluq

Coğrafi uzunluq — Qrinviç meridiani ilə verilən məntəqədən keçən meridian arasında qalan paralel qövsünün dərəcələrlə uzunluğudur. Qiyməti 0°–180° arasında dəyişir. Məntəqə Qrinviç meridianından şərqdə yerləşirsə şərq uzunluğu (ş.u.), qərbdə yerləşirsə qərb uzunluğu (q.u.) adlanır. Bakının koordinatları: 40° şm.e., 50° ş.u.

İki məntəqə arasındakı dərəcə fərqinin hesablanması

- Məntəqələr eyni yarımkürədə yerləşirsə, böyük dərəcədən kiçik dərəcə çıxılır.
- Müxtəlif yarımkürələrdə yerləşirsə, dərəcələr toplanır.

Məsafənin hesablanması'),
('meqale', 'Dərəcə Toru. Coğrafi Koordinatlar', 'articles.html', 'Xəritədə iki məntəqə arasında məsafəni hesablamaq üçün əvvəlcə onlar arasındakı dərəcə fərqi tapılır, sonra məntəqələr paralel üzərində yerləşirsə paralelin, meridian üzərində yerləşirsə meridianın 1°-lik qövsünün uzunluğuna vurulur.

Nümunə 1. Ekvator üzərində A (35° ş.u.) və B (137° ş.u.) məntəqələri arasındakı məsafə: 137° − 35° = 102°; ekvatorda 1° qövs 111,3 km olduğundan 102 · 111,3 = 11 352,6 km.

Nümunə 2. Bakıdan 0° azimutda (şimal) 7770 km məsafədə yerləşən A məntəqəsinin koordinatları: 1° meridian qövsü 111 km olduğundan 7770 : 111 = 70°. Bakı 40° şm.e.-dədir, 40° + 70° = 110° alınır. Enlik 90°-dən böyük ola bilməz, deməli yol qütbdən keçir: 110° − 90° = 20° qütbdən sonrakı məsafədir, enlik 90° − 20° = 70° şm.e. Qütbdən keçdiyi üçün uzunluq əks tərəfə keçir: 180° − 50° = 130° q.u. Cavab: A məntəqəsi 70° şm.e., 130° q.u.-da yerləşir.'),
('meqale', 'Coğrafiya Xəritələri və Onların Təsnifatı', 'articles.html', 'Xəritənin tərifi, miqyasa, əhatə etdiyi əraziyə və məzmuna görə təsnifat, siyasi, fiziki, topoqrafik, tematik və kompleks xəritələr.

Coğrafiya xəritəsi Yer kürəsinin və ya onun bir hissəsinin ümumiləşdirilmiş, riyazi əsaslarla müstəvi üzərində kiçildilmiş təsviridir.

Açar sözlər: siyasi xəritə, fiziki xəritə, kontur xəritə, atlas, topoqrafik xəritə, tematik xəritə, kompleks xəritə.

Miqyasa görə

Əhatə etdiyi əraziyə görə

- dünyanın və yarımkürələrin xəritələri;
- materiklərin, okeanların və onların bir hissəsinin xəritələri;
- ölkələrin və onların bir hissəsinin xəritələri.

Məzmununa görə

Məzmununa görə xəritələr ümumcoğrafi və xüsusi (tematik) olur.'),
('meqale', 'Coğrafiya Xəritələri və Onların Təsnifatı', 'articles.html', '- Ümumcoğrafi xəritələrə fiziki və iqtisadi xəritələr daxildir. Onlarda bütün coğrafi obyektlər (çaylar, göllər, sərhədlər, şəhərlər, faydalı qazıntılar) eyni səviyyədə göstərilir. Belə xəritələr ərazi ilə ümumi tanışlıq üçün tərtib edilir.
- Siyasi xəritədə ölkələr, dövlət sərhədləri, paytaxtlar və iri şəhərlər qeyd olunur.
- Fiziki xəritələrdə dağlıq yerlər qəhvəyi, ovalıqlar yaşıl, okean və dənizlər mavi rənglə verilir.
- Topoqrafik xəritələr də ümumcoğrafi qrupa aiddir. Onlarda rənglərin mənası fiziki xəritələrdəkindən fərqlənə bilər: su obyektləri hər iki xəritədə göy rənglə verilir, lakin fiziki xəritədə yaşıl rəng ovalıqları, topoqrafik xəritədə isə bitki örtüyünü göstərir.
- Xüsusi (tematik) xəritələrdə hər hansı bir mövzu və ya hadisə daha müfəssəl təsvir olunur: iqlim, torpaq, bitki örtüyü, siyasi-inzibati bölgü, əhalinin sıxlığı, kənd təsərrüfatı xəritələri və s.
- Bir neçə təbii və sosial-iqtisadi elementin birgə təsvir olunduğu tematik xəritələr kompleks xəritələr adlanır; onlar hadisələr arasındakı qarşılıqlı əlaqəni göstərmək üçün hazırlanır.'),
('meqale', 'Coğrafiya Xəritələri və Onların Təsnifatı', 'articles.html', 'Müxtəlif məzmunlu xəritələrin toplusu atlas adlanır. Üzərində coğrafi obyektlərin təsvir edilmədiyi rəngsiz xəritələr isə kontur xəritələr adlanır.'),
('meqale', 'Kartoqrafik Təsvir Üsulları', 'articles.html', 'Tematik xəritələrdə keyfiyyət fonu, izoxətlər, hərəkət xətləri, areal, nöqtələr üsulu, kartoqram, kartodiaqram və xəritə-sxem.

Tematik xəritələrdə müxtəlif təsvir üsulları tətbiq edilir. Hər üsul müəyyən növ coğrafi məlumatı göstərmək üçün daha münasibdir.

Açar sözlər: keyfiyyət fonu, izoxətlər, hərəkət xətləri, areal üsulu, nöqtələr üsulu, kartoqram, kartodiaqram, xəritə-sxem.

İzoxətlər üsulu

İzoxətlər üsulu ilə xəritədə hər hansı hadisə və prosesləri xarakterizə etmək olur. İqlim xəritəsində havanın temperaturunun, atmosfer təzyiqinin, yağıntıların paylanması, fiziki xəritələrdə isə relyefi ifadə edən horizontallar izoxətlərin köməyi ilə təsvir olunur.

Areal üsulu

Areal üsulu ilə xəritələrdə təsvir olunan coğrafi obyektlərin yayıldığı ərazilər göstərilir. Areallar əvvəlcə kontur xətlərlə çəkilir, sonra isə göstərilən elementlərin yayılma sahəsi rənglənir və ya müxtəlif şərti işarələrlə təsvir edilir.

Nöqtələr üsulu'),
('meqale', 'Kartoqrafik Təsvir Üsulları', 'articles.html', 'Nöqtələr üsulu ilə coğrafi obyektlərin ərazi üzrə yayılması və kəmiyyət göstəriciləri ifadə edilir. Məsələn, əhalinin yerləşməsini göstərən xəritədə hər nöqtə müəyyən sayda insanı (məsələn, 100 nəfəri) bildirir; nöqtələrin sıxlığı ərazidə əhalinin necə paylandığını göstərir.

Kartoqram və kartodiaqram

Kartoqram hər hansı göstəricinin ərazi daxilində dəyişməsini vizual əks etdirən təsvirdir; xəritədə məlumat müxtəlif ştrixlər, rənglər və nöqtələrlə verilir. Kartodiaqram coğrafiya xəritəsi ilə diaqramın sintezidir: burada məlumatlar xəritələrdə handasi fiqurlar (daha çox dairə və sütunlar) vasitəsilə verilir, fiqurların ölçüləri göstəricilərin kəmiyyətini əks etdirir.

Xəritə-sxem

Ərazinin öyrənilməsində xəritələrlə yanaşı xəritə-sxemlərdən də istifadə edilir. Xəritə-sxem sadələşdirilmiş və ümumiləşdirilmiş, şərti işarəli coğrafi tasvirdir; onda coğrafi məlumatların aydın və anlaşıqlı üsulla göstərilməsinə çalışılır.'),
('meqale', 'Kartoqrafik Proyeksiyalar', 'articles.html', 'Proyeksiyanın mahiyyəti, 4 təhrif növü, təhrif xüsusiyyətinə (konform, ekvivalent, ixtiyari) və köməkçi səthə görə növlər, məsafə təhrifinin hesablanması.

Yer kürə formasında olduğu üçün onu qlobusda daha düzgün təsvir etmək mümkündür. Xəritə isə müstəvi üzərində təsvir olduğu üçün orada təhriflər yaranır. Kartoqrafik proyeksiya — Yerin kürə səthinin müstəvi üzərində təsvirinin riyazi üsuludur.

Açar sözlər: kartoqrafik proyeksiya, təhrif, konform, ekvivalent, ixtiyari proyeksiya, silindrik, konus, azimutal, çoxüzlü.

Qlobusun səthini müstəvidə göstərərkən onun dilimlərə bölünən hissələri arasında boşluqlar yaranır; xəritə isə ardıcıl (kəsilməz) təsvir olduğu üçün bu boşluqlar doldurulmalıdır. Boşluqların doldurulması təhriflərin yaranmasına səbəb olur. Təhriflərdən tamamilə qaçmaq mümkün deyil, lakin müxtəlif proyeksiyalarla onları müəyyən qədər azaltmaq olar.

Təhrifin 4 növü

- Bucaq (istiqamət) təhrifi;
- Sahə təhrifi;
- Məsafə (uzunluq) təhrifi;
- Forma təhrifi.

Təhrif xüsusiyyətinə görə proyeksiyalar'),
('meqale', 'Kartoqrafik Proyeksiyalar', 'articles.html', '- Bərabərbucaqlı (konform) — istiqamətlər və bucaqlar təhrif olunmur, lakin sahə, məsafə və forma təhrifi çox olur. Dəniz naviqasiyasında və aviasiyada istifadə edilir. İlk dəniz naviqasiya xəritəsi 1569-cu ildə N. Merkator tərəfindən tərtib edilib.
- Bərabərsahəli (ekvivalent) — sahə təhrifi yoxdur, lakin bucaq, məsafə və forma təhrifləri çox olur. Materik və okeanların sahəsini hesablamaq üçün əlverişlidir.
- İxtiyari (sərbəst) — bütün təhrif növləri müəyyən qədər özünü göstərir. Belə xəritələr tədris prosesi üçün daha əhəmiyyətlidir.

Köməkçi səthə görə proyeksiyalar

Köməkçi həndəsi səthin növünə görə proyeksiyalar 4 qrupa bölünür:

Azərbaycan Respublikasının xəritələri ən çox bərabərbucaqlı və konus proyeksiyalarında tərtib olunur. Lakin çoxüzlü proyeksiyada tərtib olunmuş xəritələri də vardır.

Təhrifin hesablanması (nümunə)

Məsələ. Coğrafi koordinatları A (40° şm.e., 40° ş.u.) və B (20° c.e., 40° ş.u.) olan iki məntəqə arasında məsafə 1:10 000 000 miqyaslı xəritədə 50 sm-dir. Xəritədə məsafə təhrifini hesablayın.'),
('meqale', 'Kartoqrafik Proyeksiyalar', 'articles.html', 'Həlli. İki məntəqə eyni meridian üzərindədir: 40° + 20° = 60° fərq. Həqiqi məsafə 60 · 111 = 6660 km. Miqyasa görə xəritədə məsafə 50 sm · 100 km = 5000 km (1 sm = 100 km). Məsafə təhrifi: 6660 − 5000 = 1660 km.'),
('meqale', 'Kartoqrafik Tədqiqat Üsulları', 'articles.html', 'Kartoqrafik modelləşdirmə və onun 3 prinsipi, vizual, kartometrik və qrafik tədqiqat üsulları, anamorfoz xəritələr və coğrafi informasiya sistemi.

Kartoqrafik modelləşdirmə coğrafiya xəritələri (fiziki, siyasi, iqtisadi və s.) dünyanı və ya hər hansı bir ərazini daha aydın təsvir edən modellərdir. Onlar kartoqrafik modelləşdirmə ilə yaradılır.

Açar sözlər: kartoqrafik modelləşdirmə, riyazi əsas, generalizasiya, şərti işarələr, vizual, kartometrik və qrafik tədqiqat, anamorfoz.

Modelləşdirmənin mərhələləri

- Makana (obyekt, hadisə və prosesə) dair coğrafi informasiyanın alınması;
- İnformasiyanın təhlil edilməsi;
- İnformasiya əsasında xəritələrin tərtib edilməsi.

Modelləşdirmənin 3 prinsipi

- Riyazi əsas — kartoqrafik proyeksiyaların köməyi ilə Yerin kürə səthindən müstəvi səthə keçid təmin edilir.
- Kartoqrafik generalizasiya (ümumiləşdirmə) — miqyas, məqsəd və məzmundan asılı olaraq obyektlər seçilir və ümumiləşdirilir.
- Kartoqrafik işarələr — şərti işarələr qəbul edilir.

Kartoqrafik tədqiqat üsulları'),
('meqale', 'Kartoqrafik Tədqiqat Üsulları', 'articles.html', '- Vizual təhlil — müvafiq xəritələrdən ərazinin relyefi, çay şəbəkəsi, iqlim xüsusiyyətləri, bitki və heyvanlar aləminin müxtəlifliyi, əhalinin yerləşməsi, nəqliyyat magistralları və s. haqqında məlumat alınır. Xəritələrdən obyekt, hadisə və proseslərin keyfiyyət və bəzi kəmiyyət göstəricilərini oxumaq və bir sıra coğrafi qanunauyğunluqları aşkar etmək mümkündür.
- Kartometrik tədqiqat — coğrafi koordinatların təyin olunması, hündürlük, uzunluq və sahələrin ölçülməsi, miqyasa əsasən məsafələrin hesablanması və digər kəmiyyət göstəricilərinin təhlilidir. Kartometrik təhlil lokal və qlobal xarakterli olur.
- Qrafik təhlil — xəritələrə əsasən qurulmuş qrafik təsvirlər vasitəsilə aparılan tədqiqatlardır. Məsələn, ərazinin profili, qrafik və xətti diaqramlar, statistik məlumatların əyani təsviridir.

Qrafik və xətti diaqramlarda məlumatlar bir-biri ilə birləşdirilmiş nöqtələr vasitəsilə təsvir olunur; qrafiklər coğrafi kəmiyyətlər (hadisə, proses) arasında asılılığı əks etdirir.

Anamorfoz xəritələr'),
('meqale', 'Kartoqrafik Tədqiqat Üsulları', 'articles.html', 'Ölkə daxilində daha “güclü mərkəz”lərlə yanaşı, “zəif əyalətlər” də mövcuddur. Kartoqrafik təsvirlərdə bu fərqləri əks etdirmək üçün son illərdə anamorfoz xəritələrdən istifadə olunur. Anamorfoz xəritələr ənənəvi xəritələrdən tamamilə fərqlənir: onlar riyazi statistika üsulları əsasında tərtib edilir və ərazilərin ölçüsü real sahəyə deyil, göstəricinin qiymətinə uyğun dəyişdirilir.

Coğrafi İnformasiya Sistemi (CİS)

Müasir texnologiyalar coğrafi məlumatların sürətlə alınmasına, işlənilməsinə və proqnozlaşdırılmasına imkan verir. Bu sahədə Coğrafi İnformasiyalar Sistemi (CİS) böyük əhəmiyyətə malikdir. CİS vasitəsilə kompüterdə xüsusi proqrama və statistik materiallara əsasən kompleks rəqəmsal xəritələr tərtib edilir. İnsanlar obyekt, hadisə və prosesləri öyrənmək, onları daha aydın təsvir etmək və ya nümayiş etdirmək üçün modellər yaradır; coğrafiyada müxtəlif modellərdən istifadə olunur, məsələn üçölçülü xəritə — sahənin üçölçülü təsvirini verir.'),
('meqale', 'İnsan İnkişafı İndeksi', 'articles.html', 'İnsan İnkişafı İndeksinin hesablanma göstəriciləri (ömür, təhsil, gəlir), ölkələrin 4 qrupa bölünməsi və 2022-ci il üzrə reytinq.

Dünyanın müxtəlif regionlarında yerləşən ölkələrin iqtisadi, sosial və mədəni inkişafı, əhalinin demoqrafik göstəriciləri arasında kəskin fərqlər vardır. Ona görə bu göstəricilərdən istifadə edilməsi əsasında bütün dünya ölkələrinin müqayisə edilməsi çətindir. Buna baxmayaraq, BMT-nin ekspertləri tərəfindən “İnsan İnkişafı İndeksi” kəmiyyəti müəyyən edilir. Bu kəmiyyətlər əsasında hər il ölkələrin sırası verilir.

Açar sözlər: İnsan İnkişafı İndeksi. Təhsil göstəriciləri. Sağlamlıq göstəriciləri. Ekologi göstəricilər. İqtisadi göstəricilər.

İnsan İnkişafı İndeksi (İİİ)

Dünya ölkələrinin inkişaf səviyyəsini və bu ölkələrdə yaşayan əhalinin həyat səviyyəsini müqayisə etmək üçün İnsan İnkişafı İndeksi (İİİ) göstəricisi hesablanır. 1990-cı ildən BMT-nin İnkişaf Proqramı çərçivəsində “İnsan İnkişafı haqqında Məruzə” hazırlanır və hər il çap edilir. Proqramda göstərilir ki, iqtisadi inkişafın məqsədi insanların həyat səviyyəsini yüksəltmək, onların əmək potensialından tam istifadə etməkdir.

İndeksin hesablanması'),
('meqale', 'İnsan İnkişafı İndeksi', 'articles.html', 'İnsan İnkişafı İndeksini hesablamaq üçün aşağıdakılar müəyyən edilir:

- Uzun və sağlam ömür (orta ömür uzunluğu əsasında hesablanır);
- Təhsil səviyyəsi (böyüklər arasında savadlılıq, həmçinin ibtidai, orta və ali məktəblərdə təhsil alanların say nisbəti əsasında hesablanır);
- Layiqli yaşayış standartları (gəlir əsasında hesablanan alıcılıq qabiliyyəti).

Ölkələrin qruplaşdırılması

BMT-nin hesabatlarında İnsan İnkişafı İndeksi 0,800-dən yuxarı olan ölkələr çox yüksək, 0,799–0,700 arasında əmsala malik olan ölkələr yüksək, 0,550–0,699 arasında əmsala malik olan ölkələr orta, 0,350–0,549 arasında əmsala malik olan ölkələr aşağı inkişaf səviyyəsinə aid edilir.

Xəritədə ölkələr 5 qrupa ayrılıb: çox yüksək, yüksək, orta, aşağı və məlumat yoxdur.

2022-ci il üzrə reytinq

2022-ci il üçün tərtib edilmiş siyahıya əsasən İnsan İnkişafı İndeksinə görə ilk beş yerdə İsveçrə, Norveç, İslandiya, Avstraliya və Danimarka durur. 158 ölkə arasında son beş yer Burundi, Burkina-Faso, Çad, Niger, MAR-a məxsusdur. Azərbaycan 0,745 bal ilə 91-ci yeri tutur.'),
('meqale', 'Kartoqrafik Təsvirlərin Elementləri. Miqyas', 'articles.html', 'Miqyasın növləri (ədədi, izahlı, xətti), şərti işarələrin 3 qrupu və miqyasa əsasən məsafə və sahənin hesablanma düsturları.

Yer səthindəki coğrafi obyektlərin kartoqrafik təsvirini tərtib etmək üçün aşağıda verilmiş anlayışlardan istifadə olunur:

- miqyas;
- şərti işarələr;
- üfüqün cəhətləri, azimut;
- dərəcə toru.

Miqyas

Miqyas – Yer səthinin kartoqrafik təsvirlərdə necə dəfə kiçildiyini göstərən kəsr ədədidir. Kartoqrafik təsvirlərin 1 sm-nə Yer səthində uyğun gələn məsafəyə miqyasın kəmiyyəti deyilir.

Miqyas yazılışına görə 3 növə bölünür (Şəkil 2):

- ədədi
- izahlı (adlı)
- xətti (qrafik)

Ədədi miqyas – surəti vahid, məxrəci isə Yer səthindəki coğrafi obyektlərin kiçilmə dərəcəsini göstərən yuvarlaq rəqəmdən ibarət olan kəsrdir (1:600 000; 1:1 000 000 və s.). Miqyasın məxrəcindəki rəqəm böyüdükcə, miqyas kiçilir. Məsələn, 1:1000 və 1:10 000 ədədi miqyaslı kartoqrafik təsvirlərdə ölçülər müvafiq olaraq 1000 və 10 000 dəfə kiçildilib.'),
('meqale', 'Kartoqrafik Təsvirlərin Elementləri. Miqyas', 'articles.html', 'İzahlı miqyas – ədədi miqyası izah edir. Məsələn, 1:600 000 ədədi miqyasda verilən kartoqrafik təsvirin 1 sm-nə Yer səthində 600 000 sm həqiqi məsafə uyğundur. Bunu metr və ya kilometrlə ifadə etsək, onda 1 sm – 6000 m və ya 1 sm – 6 km alınar.

Xətti miqyas – ədədi və izahlı miqyasın qrafik şəklində təsviridir. Ondan istifadə etməklə, heç bir hesablama aparmadan kartoqrafik təsvirlərdə parçanın həqiqi məsafəsini təyin etmək olar. 1:500 000 adi miqyası izahlı miqyasla ifadə etsək, 1 sm = 5 km olur. Yəni 500 000 sm-i 5 km-ə çevirmiş oluruq (çünki 1 km = 100 000 sm olduğundan 500 000 : 100 000 = 5 km).

Baş və xüsusi miqyas. Xəritənin hər yerində miqyas eyni olmur. Xəritədə yazılan miqyas baş miqyasdır. Baş miqyas təhrifsiz ərazilər üçün nəzərdə tutulur. Xəritənin digər hissələrində xüsusi miqyasdan istifadə edilir. Xüsusi miqyas baş miqyasdan kiçik və ya böyük ola bilər. Qlobusda yalnız baş miqyas olur.

Şərti işarələr

Şərti işarələr coğrafi obyektlərin nəzərdə tutulan əsas əlamətlərini sadələşdirilmiş şəkildə göstərməyə imkan verir. Məsələn: bitki örtüyü və su obyektləri öz rəngləri ilə, zavod və fabriklər isə xarici görünüşünə uyğun işarə ilə göstərilir.'),
('meqale', 'Kartoqrafik Təsvirlərin Elementləri. Miqyas', 'articles.html', 'Şərti işarələr 3 əsas qrupa bölünür:

- Konturlu (sahəvi) şərti işarələr. Bunların köməyi ilə təsvir edilən obyektin sahəsini (meşə, çəmən, bağ, göl və s.) miqyasa əsasən hesablamaq olar.
- Xətti şərti işarələr. Bunların köməyi ilə təsvir edilən obyektin uzunluğunu (yollar, rabitə xətləri, çaylar və s.) miqyasa əsasən hesablamaq olar.
- Miqyassız şərti işarələr. Bunların köməyi ilə təsvir edilən obyektlərin (su quyusu, körpü, dəyirman, zavod, məktəb və s.) yalnız mövqeyini (yerini) təyin etmək olar (Şəkil 1).

Miqyasa əsasən hesablama

- H.m. – həqiqi məsafə, ölçü vahidi: m, km
- X.m. – xəritədəki məsafə, ölçü vahidi: sm
- M – xəritənin miqyası
- H.s. – həqiqi sahə, ölçü vahidi: m², km²
- X.s. – xəritədəki sahə, ölçü vahidi: sm²'),
('meqale', 'Qlobus və Onun Coğrafi Əhəmiyyəti', 'articles.html', 'Qlobus – Yerin kiçildilmiş modelidir. Qlobusun tarixi, miqyas üzrə növləri və əsas xüsusiyyətləri haqqında ətraflı məlumat.

Qlobus – Yerin kiçildilmiş modelidir. Qlobusda bütün coğrafi obyektlər Yer səthində olduğu kimi təsvir olunur. O, Yerin formasını daha düzgün əks etdirir.

İlk qlobusu b.e.ə. II əsrdə yaşamış yunan kartoqrafı Krates Malosski düzəltmişdir. X-XI əsrlərdə Səmərqənddə yaşamış Türk dünyasının məşhur alimi Əbu Reyhan Biruni Şərqdə ilk dəfə gildən qlobus hazırlamışdır.

1492-ci ildə alman alimi Martin Behaym qlobus hazırlamış və onu "Yer alması" adlandırmışdır. Onun tərtib etdiyi qlobus bizim dövrə gəlib çatan ən qədim qlobusdur və Almaniyada, Nürnberq şəhərindəki muzeydə saxlanılır.

Miqyasına görə qlobusların növləri

Qlobusda eyni anda Yerin yarısı görünür, meridianlar və paralellər hər yerdə bir-birinə perpendikulyar çəkilir. Üzərində fiziki və siyasi xəritə təsvir olunur.'),
('meqale', 'Coğrafiya Elminin İnkişaf Mərhələləri və Tarixi Şəxsiyyətlər', 'articles.html', 'Qədim dövrdən müasir dövrədək coğrafiya elminin inkişafı, böyük coğrafi kəşflər, görkəmli alimlər və səyyahların elmi nailiyyətləri.

Coğrafiya elmi bəşəriyyətin yaranmasından bu günə qədər uzun və zəngin inkişaf yolu keçmişdir. Yerin quruluşunun, iqliminin, dənizlərin və materiklərin öyrənilməsi müxtəlif dövrlərdə yaşamış alim və səyyahların fəaliyyəti sayəsində mümkün olmuşdur. Coğrafiya elminin inkişafını beş əsas mərhələyə bölmək olar.

1. Qədim dövr

Qədim dövrdə coğrafiya əsasən Yerin forması, ölçüləri və məlum ərazilərin təsviri ilə inkişaf etməyə başlamışdır.

Aristotel (b.e.ə. IV əsr): Yerin kürə formasında olmasına dair elmi əsaslandırmalar təqdim etmişdir.

Eratosfen (b.e.ə. III əsr): Yerin çevrəsinin uzunluğunu hesablamış və "coğrafiya" terminini işlətmişdir. Coğrafiyanın müstəqil elm kimi inkişafına mühüm töhfə vermişdir.

Kratet Malosski (b.e.ə. II əsr): Qədim dövrdə qlobus hazırlayan alimlərdən biri olmuşdur.

Hipparx (b.e.ə. II əsr): Coğrafi koordinat sisteminin inkişafına, enlik və uzunluq anlayışlarının tətbiqinə töhfə vermişdir.'),
('meqale', 'Coğrafiya Elminin İnkişaf Mərhələləri və Tarixi Şəxsiyyətlər', 'articles.html', 'Strabon (I əsr): "Coğrafiya" əsərində qədim dövrdə məlum olan ərazilər, o cümlədən Kür və Araz çayları və Xəzər dənizi haqqında məlumatlar vermişdir.

Klavdi Ptolemey (II əsr): "Coğrafiya" əsərini yazmış, paralel və meridianlardan istifadə etmiş, müxtəlif məntəqələrin koordinatlarını göstərmişdir.

2. Orta əsrlər dövrü

Orta əsrlərdə Şərq alimləri coğrafi biliklərin, astronomiyanın, xəritəçiliyin və Yer ölçülərinin öyrənilməsinin inkişafına mühüm töhfələr vermişlər.

Əl-Biruni (X-XI əsrlər): Yerin ölçülərini hesablamış, coğrafiya və astronomiya sahələrində mühüm tədqiqatlar aparmışdır.

Nəsirəddin Tusi (XIII əsr): 1259-cu ildə Marağa rəsədxanasının yaradılmasına rəhbərlik etmiş, astronomiyanın inkişafına töhfə vermişdir.

Kəriməddin Salmasi (XIII əsr): Orta əsrlərdə coğrafi təsvirlər və qlobuslarla bağlı fəaliyyəti ilə əlaqələndirilən şəxsiyyətlərdəndir.

Nikolay Kopernik (XV-XVI əsrlər): Yerin və digər planetlərin Günəş ətrafında hərəkət etdiyini əsas götürən heliosentrik sistem nəzəriyyəsini irəli sürmüşdür.

3. Böyük coğrafi kəşflər dövrü'),
('meqale', 'Coğrafiya Elminin İnkişaf Mərhələləri və Tarixi Şəxsiyyətlər', 'articles.html', 'XV-XVII əsrlərdə dəniz səyahətləri genişlənmiş, yeni dəniz yolları və ərazilər haqqında məlumatlar toplanmışdır. Bu dövr dünya xəritəsinin dəqiqləşməsində mühüm rol oynamışdır.

Martin Behaym (1492): Bu günədək qorunub saxlanılan ən qədim Yer qlobusunu hazırlamışdır. Qlobus "Yer alması" adı ilə tanınır.

Xristofor Kolumb (1492): Atlantik okeanını keçərək Amerika qitəsinə çatmışdır.

Vasko da Qama (1497-1499): Afrikanın cənubundan keçərək Avropadan Hindistana dəniz yolunu açmışdır.

Fernan Magellan (1519-1521): İlk dünya səyahətinə rəhbərlik etmiş, lakin səyahət zamanı Filippində həlak olmuşdur.

Xuan Sebastyan Elkano (1522): Magellanın başladığı dünya səyahətini başa çatdırmışdır.

Gerard Merkator (XVI əsr): 1569-cu ildə məşhur dünya xəritəsini hazırlamışdır. "Atlas" adlı xəritələr toplusu 1595-ci ildə nəşr edilmişdir.

Villem Yanszon (1606): Avstraliya sahillərinə çatmış ilk avropalı səyyahlardan biri hesab olunur.

Abel Tasman (1642-1644): Tasmaniya və Yeni Zelandiya ərazilərini avropalılara tanıtmışdır.

4. Yeni dövr

Yeni dövrdə coğrafi kəşflərlə yanaşı, elmi ekspedisiyalar, fiziki və iqtisadi coğrafiyanın inkişafı, təbiət hadisələrinin öyrənilməsi də genişlənmişdir.'),
('meqale', 'Coğrafiya Elminin İnkişaf Mərhələləri və Tarixi Şəxsiyyətlər', 'articles.html', 'Semyon Dejnyov (XVII əsr): Asiyanın şimal-şərq sahillərini tədqiq etmiş və Asiya ilə Şimali Amerikanı ayıran boğazdan keçmişdir.

Ceyms Kuk (XVIII əsr): Üç böyük Sakit okean ekspedisiyasına rəhbərlik etmiş, Avstraliya, Yeni Zelandiya və Sakit okean adalarının xəritələşdirilməsinə töhfə vermişdir.

Vitus Berinq (XVIII əsr): Asiyanın şimal-şərq sahillərini və Şimali Amerika istiqamətindəki dəniz yollarını tədqiq etmişdir.

Mixail Lomonosov (XVIII əsr): Coğrafiya elminin, kartoqrafiyanın və iqtisadi coğrafiyanın inkişafına töhfə vermişdir.

İmmanuel Kant və Pyer Laplas (XVIII əsr): Günəş sisteminin yaranmasına dair kosmoqonik fərziyyələr irəli sürmüşlər.

Aleksandr Humboldt (1799-1804): Cənubi və Mərkəzi Amerikada tədqiqatlar aparmış, iqlim, bitki örtüyü və yüksəklik qurşaqları arasındakı əlaqələri öyrənmişdir.

Faddey Bellinshauzen və Mixail Lazarev (1820): Antarktida ətrafında ekspedisiya apararaq materikin kəşfində mühüm rol oynamışlar.

Ceyms Klark Ross (1831, 1841): Şimal maqnit qütbünün yerləşdiyi ərazinin müəyyənləşdirilməsində və Antarktika tədqiqatlarında mühüm rol oynamışdır.

A. Aleksandrov (1847): Bazardüzü zirvəsinə ilk qalxan şəxs kimi bəzi mənbələrdə qeyd olunur.'),
('meqale', 'Coğrafiya Elminin İnkişaf Mərhələləri və Tarixi Şəxsiyyətlər', 'articles.html', 'Devid Livinqston (XIX əsr): Afrikada tədqiqatlar aparmış, Zambezi çayını, Viktoriya şəlaləsini və bir sıra gölləri öyrənmişdir.

Çellencer ekspedisiyası (1872-1876): Dünya okeanının dərinliklərini, suyunun xüsusiyyətlərini və canlı aləmini sistemli şəkildə tədqiq etmişdir.

Robert Piri (1909): Şimal qütbünə çatdığını bildirmişdir, lakin bu nailiyyətin təsdiqi ilə bağlı mübahisələr mövcuddur.

Roald Amundsen (1911): Cənub qütbünə çatan ilk insan olmuşdur. Robert Skottun ekspedisiyası isə 1912-ci ildə qütbə çatmışdır.

Alfred Vegener (XX əsrin əvvəlləri): Materiklərin dreyfi nəzəriyyəsini irəli sürmüşdür.

Atom buzqıran gəmisi Arktika (1977): Şimal qütbünə suüstü dəniz marşrutu ilə çatan ilk gəmi olmuşdur.

5. Ən yeni dövr

Müasir dövrdə coğrafiya elmi peyk texnologiyaları, məsafədən zondlama, rəqəmsal xəritəçəkmə və coğrafi informasiya sistemlərinin tətbiqi ilə sürətlə inkişaf etmişdir.

Rocer Tomlinson (XX əsr): Müasir Coğrafi İnformasiya Sistemlərinin (CİS/GIS) inkişafında əsas rol oynamış və bu sahənin banilərindən biri hesab edilmişdir.'),
('meqale', 'Coğrafiya Elminin İnkişaf Mərhələləri və Tarixi Şəxsiyyətlər', 'articles.html', 'Tur Heyerdal (XX əsr): "Kon-Tiki" salı ilə Sakit okeanda səyahət etmiş, qədim insanların okeanlar vasitəsilə uzaq məsafələrə səyahət edə bilməsi ehtimalını araşdırmışdır.

Nəticə: Coğrafiya elmi qədim dövrdə Yerin forması və ölçülərinin öyrənilməsindən başlayaraq müasir dövrdə peyk müşahidələri və rəqəmsal xəritəçəkməyə qədər böyük inkişaf yolu keçmişdir. Alimlərin və səyyahların tədqiqatları Yer haqqında biliklərin genişlənməsinə və müasir coğrafiyanın formalaşmasına şərait yaratmışdır.'),
('meqale', 'Böyük Qafqazın Landşaft Tipləri və Hündürlük Qurşaqlığı', 'articles.html', 'Qafqaz dağ sistemində hündürlük qurşaqlığı qanunauyğunluqları, nival zonadan meşə zonasına qədər dəyişən landşaftlar.

Qafqaz dağ sistemi Avrasiyanın mühüm iqlimayırıcı silsiləsidir. Azərbaycan ərazisində Böyük Qafqazın cənub və şərq yamacları yerləşir. Burada nival, subnival, dağ-çəmən, dağ-meşə və dağ-bozqır landşaftları ardıcıl olaraq bir-birini əvəz edir.'),
('meqale', 'Dünya Okeanında Şorluq və Temperatur Paylanması', 'articles.html', 'Ekvatordan qütblərə doğru okean sularının temperaturunun və şorluğunun dəyişmə amilləri.

Dünya okeanının orta şorluğu 35 promilledir (‰). Ən yüksək şorluq tropik enliklərdə (Qırmızı dəniz 42‰) buxarlanmanın yüksək olması səbəbindən müşahidə olunur.'),
('meqale', 'Xəzər Dənizinin Səviyyə Tərəddüdləri və Ekologiyası', 'articles.html', 'Dünyanın ən böyük gölü olan Xəzər dənizində son illərdə müşahidə olunan səviyyə enmələrinin səbəbləri.

Xəzər dənizi qapalı su hövzəsinə malik olub dünya göllərinin ümumi sahəsinin 44%-ni təşkil edir. Dəniz səviyyəsinin tərəddüdü iklim dəyişiklikləri və Volqa çayının axımı ilə sıx bağlıdır.'),
('meqale', 'Dünya Əhalisinin Demoqrafik Keçid Mərhələləri', 'articles.html', 'Təbii artım tipləri, urbanizasiya səviyyəsi və inkişaf etmiş ölkələrdə qocalma problemi.

Demoqrafik keçid 4 mərhələdən ibarətdir. İnkişaf etməkdə olan ölkələrdə yüksək doğum və azalan ölüm göstəriciləri demoqrafik partlayışa səbəb olur.'),
('meqale', 'Qlobal İqlim Dəyişmələri və Azərbaycanın Su Ehtiyatları', 'articles.html', 'İstiləşmənin şirin su mənbələrinə, buzlaqlara və kənd təsərrüfatına təsiri.

Qlobal temperatur artımı Azərbaycanın dağ buzlaqlarının sahəsinin kiçilməsinə və çayların sululuğunun azalmasına gətirib çıxarır. Xüsusilə Kür-Araz ovalığında su ehtiyatlarından səmərəli istifadə önəm kəsb edir.'),
('video', 'Azərbaycanın iqtisadi-coğrafi mövqeyi', 'https://youtu.be/PvGYzdUvMFs', 'Azərbaycanın iqtisadi-coğrafi mövqeyi haqqında videodərsdə ölkəmizin coğrafi yerləşməsi, qonşu dövlətlərlə iqtisadi əlaqələri, nəqliyyat yolları, Xəzər dənizinə çıxışı və beynəlxalq iqtisadi münasibətlərdə rolu izah olunur.'),
('video', 'Günlər necə dəyişir?', 'https://youtu.be/DBsW01t3YrQ', 'Videoda dünya üzrə gün və saatın necə dəyişdiyi vizual şəkildə izah olunur.'),
('video', 'Saat qurşaqları nədir 🌍  Dünya saat fərqləri sadə izah', 'https://youtu.be/G8Usp-f-CzI', 'Videoda saat qurşaqlarının nə olduğu və dünya üzrə saat fərqlərinin necə yarandığı sadə dillə izah olunur.'),
('video', 'Dünyanın siyasi xəritəsinin formalaşması', 'https://youtu.be/P2JH5dIRAlo', 'Videoda dünyanın siyasi xəritəsinin tarixi inkişaf prosesində necə formalaşdığı izah olunur.'),
('video', 'Atmosferin tərkibi və quruluşu (izahlı)', 'https://youtu.be/Vu4QnnQUW_c', 'Videoda atmosferin tərkibi və təbəqələr üzrə quruluşu izahlı şəkildə təqdim olunur.'),
('video', 'Fəsillərin yaranması (izahlı)', 'https://youtu.be/mh8Nw41Lazo', 'Videoda fəsillərin yaranma səbəbləri izahlı şəkildə göstərilir.'),
('video', 'Yerin günəş ətrafında hərəkəti', 'https://youtu.be/Adrj0OFEFKg', 'Videoda Yerin Günəş ətrafında hərəkəti və bu hərəkətin nəticələri izah olunur.'),
('video', 'Xəzər dənizi haqqında ümumi məlumat', 'https://youtu.be/GQBcyMjTaLo', 'Videoda Xəzər dənizinin coğrafi xüsusiyyətləri haqqında ümumi məlumat verilir.'),
('video', 'Paletka məsələləri. Xəritə üzərində hesablamalar', 'https://youtu.be/SnS_0hOd7i8', 'Videoda paletka istifadə edərək xəritə üzərində hesablama məsələlərinin həlli göstərilir.'),
('video', 'Coğrafiya Məsələ 1. Horizontallar.', 'https://youtu.be/4bnDIZ8caJk', 'Videoda horizontallarla bağlı coğrafiya məsələsinin həlli addım-addım izah olunur.'),
('video', 'Materiklərin ən yüksək nöqtələri', 'https://youtu.be/NZ4bLXcN5dI', 'Videoda materiklərin ən yüksək nöqtələri haqqında məlumat verilir.'),
('video', 'Yerin daxili quruluşu. İzahlı video dərs.', 'https://youtu.be/NT8HSGyGlVc', 'Videoda Yerin daxili quruluşu izahlı video dərs şəklində təqdim olunur.'),
('video', 'Relyefin təsviri. Nisbi və mütləq hündürlük. Horizontallar.', 'https://youtu.be/o1OAq5lBt-4', 'Videoda relyefin təsviri, nisbi və mütləq hündürlük və horizontallar izah olunur.'),
('video', 'Günəş şüalarının düşmə bucağının hesablanması', 'https://youtu.be/q_7g5i43j48', 'Videoda Günəş şüalarının düşmə bucağının necə hesablandığı göstərilir.'),
('video', 'DAĞLAR', 'https://youtu.be/tShs4c2cDaE', 'Videoda dağlar, onların yaranması və xüsusiyyətləri haqqında məlumat verilir.'),
('video', 'RELYEF haqqında ümumi məlumat', 'https://youtu.be/QxwZwRTOnU8', 'Videoda relyef və onun əsas formaları haqqında ümumi məlumat verilir.'),
('video', 'Hidrosfer', 'https://youtu.be/uiSXsSzlkb8', 'Videoda hidrosfer və onun tərkib hissələri haqqında məlumat verilir.'),
('video', 'Eratosfenin hesablamaları', 'https://youtu.be/-iiE4SKu3UA', 'Videoda Eratosfenin Yerin ölçülərini hesablama üsulu izah olunur.'),
('video', 'Fəsillərin Yaranması', 'https://youtu.be/6AlXEpaLKxM', 'Videoda fəsillərin yaranmasının səbəbləri izah olunur.'),
('video', 'İnsanın İnkişaf Səviyyəsi', 'https://youtu.be/4ESYHuu7zWo', 'Videoda insanın inkişaf səviyyəsi və onun göstəriciləri haqqında məlumat verilir.'),
('video', 'Kinşasa şəhərindən görüntülər.', 'https://youtu.be/rxK3xb5TgJI', 'Videoda Kinşasa şəhərindən görüntülər təqdim olunur.'),
('video', 'Xəzər dənizi haqqında qısa məlumat', 'https://youtu.be/SV82bqMn0NU', 'Videoda Xəzər dənizi haqqında qısa məlumat verilir.'),
('video', 'Dünya əhalisi, demoqrafik problemlər.', 'https://youtu.be/gDxnkH7riYw', 'Videoda dünya əhalisi və demoqrafik problemlər izah olunur.'),
('video', 'Amazon meşələri, Transamazon xətti (Görüntülər)', 'https://youtu.be/YON05_JeglE', 'Videoda Amazon meşələri və Transamazon xəttindən görüntülər təqdim olunur.'),
('video', 'Cənubi Amerika haqqında', 'https://youtu.be/CPf9TsBLMuk', 'Videoda Cənubi Amerika materikinin coğrafiyası haqqında məlumat verilir.'),
('video', 'Xəritələrin təsnifatı', 'https://youtu.be/dNSxP_Z4FDI', 'Videoda xəritələrin təsnifatı və növləri izah olunur.'),
('video', 'Azərbaycan Respublikasının relyefi', 'https://youtu.be/vJoG4wLOlIs', 'Videoda Azərbaycan Respublikasının relyefi və əsas relyef formaları izah olunur.'),
('video', 'Afrika haqqında', 'https://youtu.be/Gc_V3Zk1uVI', 'Videoda Afrika materikinin coğrafiyası haqqında məlumat verilir.'),
('video', 'Avstraliya Şəhərləri', 'https://youtu.be/sSDzIK3KF7U', 'Videoda Avstraliyanın şəhərləri haqqında məlumat verilir.'),
('video', 'Zərdab rayonunun kəndlərindən görüntülər', 'https://youtu.be/gWxR88baFKE', 'Videoda Zərdab rayonunun kəndlərindən görüntülər təqdim olunur.'),
('kitab:README', 'README', null, 'Dərslik mətnlərini bura .txt fayl kimi qoyun (məs: 9-cu-sinif-cografiya.txt).
Mövzu başlığını ayrıca sətirdə "# " ilə yazın, məs:  # Litosfer və relyef
PDF-dirsə, əvvəl mətnə çevirin:  pdftotext -layout kitab.pdf kitab.txt
Sonra:  python3 supabase/build_seed.py  və yaranan supabase/knowledge_seed.sql-i SQL Editor-da işə salın.'),
('kitab:umumi fiziki cografiya 1 bolme kartoqrafik tesvirler', 'Kartoqrafik təsvirlər — qısa konspekt', null, 'Ümumi fiziki coğrafiya, I bölmə, mövzular 2.3–2.10. Ətraflı izah saytdakı məqalələrdədir; burada yalnız əsas anlayışlar və düsturlar verilir.'),
('kitab:umumi fiziki cografiya 1 bolme kartoqrafik tesvirler', '2.3. Üfüqün Cəhətləri. Azimut', null, 'Üfüqün 4 əsas (şimal, canub, şərq, qərb) və 4 aralıq cəhəti var. İstiqamət kompasla, Qütb ulduzu ilə, yerli əlamətlərlə və GPS-lə təyin olunur. Azimut şimaldan saat əqrəbi istiqamətində 0°–360° ölçülür; tərs azimut ±180° ilə tapılır.'),
('kitab:umumi fiziki cografiya 1 bolme kartoqrafik tesvirler', '2.4. Relyefin Kartoqrafik Təsviri. Horizontallar', null, 'Relyef Yer səthinin qeyri-hamarlıqlarının məcmusudur. Mütləq hündürlük dəniz səviyyəsindən, nisbi hündürlük isə nöqtələr arasında ölçülür. Horizontallar eyni hündürlüklü nöqtələri birləşdirir, kəsişmir; sıx olduqda yamac dikdir. Berqştrix yamacın alçalma istiqamətini göstərir. İzobat eyni dərinlikli nöqtələri birləşdirir. Profil relyefin şaquli kəsiyidir.'),
('kitab:umumi fiziki cografiya 1 bolme kartoqrafik tesvirler', '2.5. Plan və Planaalma', null, 'Plan 1:10 000 və daha böyük miqyaslıdır. Planaalma havadan (aerofotoplanaalma) və yerüstü aparılır; yerüstü dəqiq və ya gözayarı olur. Gözayarı planaalma qütb və marşrut üsulları ilə edilir; topoqrafik plan 1:2000 və daha böyük miqyasda hazırlanır.'),
('kitab:umumi fiziki cografiya 1 bolme kartoqrafik tesvirler', '2.6. Dərəcə Toru. Coğrafi Koordinatlar', null, 'Dərəcə toru meridian və paralellərdən ibarətdir. Meridian 20 004,5 km (1° ≈ 111,1 km), ekvator 40 076 km (1° ≈ 111,3 km). Enlik 0°–90° (şm.e./c.e.), uzunluq 0°–180° (ş.u./q.u.), başlanğıc meridian Qrinvicdir. Məsafə = dərəcə fərqi × 1° qövsün uzunluğu. Bakı: 40° şm.e., 50° ş.u.'),
('kitab:umumi fiziki cografiya 1 bolme kartoqrafik tesvirler', '2.7. Coğrafiya Xəritələri və Onların Təsnifatı', null, 'Miqyasa görə: böyük (1:10 000–1:200 000, topoqrafik), orta (1:200 000–1:1 000 000, icmal-topoqrafik), kiçik (1:1 000 000-dan kiçik, icmal). Məzmununa görə: ümumcoğrafi (fiziki, siyasi, iqtisadi, topoqrafik) və tematik (kompleks daxil). Xəritələr toplusu atlasdır; rəngsiz xəritə kontur xəritədir.'),
('kitab:umumi fiziki cografiya 1 bolme kartoqrafik tesvirler', '2.8. Kartoqrafik Təsvir Üsulları', null, 'Üsullar: keyfiyyət fonu, izoxətlər, hərəkət xətləri, areal, nöqtələr, kartoqram (orta göstərici, rənglə), kartodiaqram (xəritə üzərində diaqram), xəritə-sxem.'),
('kitab:umumi fiziki cografiya 1 bolme kartoqrafik tesvirler', '2.9. Kartoqrafik Proyeksiyalar', null, 'Proyeksiya Yer səthinin müstəvidə riyazi təsviridir; 4 təhrif növü var (bucaq, sahə, məsafə, forma). Təhrifə görə: konform, ekvivalent, ixtiyari. Köməkçi səthə görə: silindrik, konus, azimutal, çoxüzlü. Məsafə təhrifi = həqiqi məsafə − xəritədəki məsafə (məsələn, 6660 − 5000 = 1660 km).'),
('kitab:umumi fiziki cografiya 1 bolme kartoqrafik tesvirler', '2.10. Kartoqrafik Tədqiqat Üsulları', null, 'Modelləşdirmənin 3 prinsipi: riyazi əsas, generalizasiya, şərti işarələr. Tədqiqat üsulları: vizual, kartometrik, qrafik. Anamorfoz xəritələrdə ərazi göstəricinin qiymətinə görə deformasiya olunur. CİS kompüterdə rəqəmsal xəritə yaratmağa imkan verir.'),
('kitab:umumi fiziki cografiya 1 bolme kartoqrafik tesvirler', 'Tez-tez verilən suallar (kartoqrafik təsvirlər)', null, 'Azimut nədir?
Üfüqün istiqamətinin dərəcə ilə ifadəsidir; şimaldan saat əqrəbi istiqamətində 0°–360° ölçülür. Şimal 0°, şərq 90°, canub 180°, qərb 270°.

Tərs azimut necə tapılır?
Azimut 180°-dən kiçikdirsə 180° əlavə edilir, böyükdürsə 180° çıxılır. Məsələn, 90° azimutun tərsi 270°-dir.

Nisbi və mütləq hündürlüyün fərqi nədir?
Nisbi hündürlük iki nöqtə arasındakı hündürlük fərqidir və dəyişkəndir; mütləq hündürlük nöqtənin okean və dəniz səviyyəsindən (0 m) hündürlüyüdür.

Horizontal nədir?
Eyni mütləq hündürlüyə malik nöqtələri birləşdirən qapalı əyri xətdir (izohips). Horizontallar bir-biri ilə kəsişmir. Qonşu horizontallar arasındakı hündürlük fərqi kəsmə yüksəklikdir.

Berqştrix nə göstərir?
Horizontallara perpendikulyar çəkilən qısa xətdir; yamacın alçalan tərəfini və suyun axın istiqamətini göstərir.

İzobat nədir?
Su obyektində eyni dərinliyə malik nöqtələri birləşdirən xəttdir.

Plan hansı miqyasda olur?
Plan 1:10 000 və daha böyük miqyasda tərtib olunur; topoqrafik plan 1:2000 və daha böyük miqyasda hazırlanır.'),
('kitab:umumi fiziki cografiya 1 bolme kartoqrafik tesvirler', 'Tez-tez verilən suallar (kartoqrafik təsvirlər)', null, 'Qütb və marşrut üsulunun fərqi nədir?
Qütb üsulunda planaalma bir nöqtədən (qütb nöqtəsindən) aparılır; marşrut üsulunda menzula bir neçə nöqtədə qurulur və geniş, mürəkkəb ərazilər üçün əlverişlidir.

Meridianın və ekvatorun uzunluğu nə qədərdir?
Meridian 20 004,5 km (1° ≈ 111,1 km), ekvator 40 076 km-dir (1° ≈ 111,3 km).

Coğrafi enlik və uzunluğun hüdudları nədir?
Enlik 0°–90° (şm.e. və ya c.e.), uzunluq 0°–180° (ş.u. və ya q.u.) arasında dəyişir.

Bakının coğrafi koordinatları nədir?
40° şm.e. və 50° ş.u.

Xəritələr miqyasa görə necə bölünür?
Böyük miqyaslı (1:10 000–1:200 000, topoqrafik), orta miqyaslı (1:200 000–1:1 000 000, icmal-topoqrafik) və kiçik miqyaslı (1:1 000 000-dan kiçik, icmal) xəritələr.

Konform və ekvivalent proyeksiyanın fərqi nədir?
Konform proyeksiyada bucaqlar və istiqamətlər təhrif olunmur (naviqasiya üçün), ekvivalent proyeksiyada isə sahələr təhrif olunmur (materik və okean sahələrini hesablamaq üçün).

Kartoqrafik proyeksiyalar köməkçi səthə görə neçə qrupa bölünür?
Dörd qrupa: silindrik, konus, azimutal və çoxüzlü.'),
('kitab:umumi fiziki cografiya 1 bolme kartoqrafik tesvirler', 'Tez-tez verilən suallar (kartoqrafik təsvirlər)', null, 'Kartoqram ilə kartodiaqramın fərqi nədir?
Kartoqram göstəricinin ərazi vahidləri üzrə orta qiymətini rəng və ştrixlə, kartodiaqram isə xəritə üzərində diaqram fiqurları (dairə, sütun) ilə göstərir.

Kartoqrafik modelləşdirmənin 3 prinsipi hansılardır?
Riyazi əsas, kartoqrafik generalizasiya (ümumiləşdirmə) və şərti işarələr.

Kartoqrafik tədqiqatın üsulları hansılardır?
Vizual, kartometrik və qrafik təhlil.');
