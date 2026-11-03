-- Avtomatik yaradılıb: python3 supabase/build_seed.py
-- Əvvəlcə ai_knowledge.sql işə salınmalıdır.
delete from public.ai_knowledge where source in ('meqale','video') or source like 'kitab:%';
insert into public.ai_knowledge (source, title, url, content) values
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
Sonra:  python3 supabase/build_seed.py  və yaranan supabase/knowledge_seed.sql-i SQL Editor-da işə salın.');
