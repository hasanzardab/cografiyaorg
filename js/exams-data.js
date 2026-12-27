// Sınaq imtahanlarının sualları (KSQ, BSQ, MİQ). Yeni imtahan əlavə etmək üçün bu obyektə yeni açar yazın (ən yeni imtahanı obyektin ƏN ƏVVƏLİNƏ yazın: portalda kartlar bu ardıcıllıqla göstərilir).
// Sahələr: pass (keçid balı), time (saniyə, 0 = vaxt limiti yoxdur), questions[{q, opts, ans, img?, exp?}]
// Word (.docx) başlığı üçün istəyə bağlı sahələr: grade (sinif, məs. 6), num (imtahan nömrəsi, məs. 2) və sualda pts (bal; verilməsə 1 yazılır); pass (keçid üçün tələb olunan bal).
// grade və num verilməsə, başlıqdakı "6-cı sinif" və koddakı sonuncu rəqəmdən (məs. "KSQ 2") götürülür.
// img: şəkil yolu (məs. "https://img.cografiya.org/miq1/sual1.png"); fayl yoxdursa şəkil gizlədilir.
window.EXAMS = {
 "ksq10-1-asan": {
  "id": "ksq10-1-asan",
  "code": "KSQ 1",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 1 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Yer səma cismidir (Giriş daxil) – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 1,
  "questions": [
   {
    "q": "Kainatın “Böyük partlayış” nəticəsində yarandığını iddia edən nəzəriyyəyə görə, o nə vaxt meydana gəlib?",
    "opts": [
     "20,5 milyard il əvvəl",
     "1,5 milyard il əvvəl",
     "13,8 milyard il əvvəl",
     "4,6 milyard il əvvəl"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Ərazidə müşahidə və cihaz ölçmələri ilə məlumat toplayan coğrafi tədqiqat metodu hansıdır?",
    "opts": [
     "Çöl tədqiqatı metodu",
     "Ədəbiyyat təhlili",
     "Kartoqrafik metod",
     "Tarixi metod"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Coğrafi obyektdə müəyyən dövr ərzində baş verən dəyişikliklər hansı metodla öyrənilir?",
    "opts": [
     "Sorğu metodu",
     "Riyazi metod",
     "Tarixi metod",
     "Aerokosmik metod"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Yer səthində hər 100 m dərinlikdə temperaturun təqribən 3 °C artması necə adlanır?",
    "opts": [
     "Geotermik pillə",
     "İstilik balansı",
     "Geotermik qradiyent",
     "Maqnit anomaliyası"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Temperaturun 1 °C artması üçün lazım olan dərinlik necə adlanır?",
    "opts": [
     "Geotermik qradiyent",
     "İzotermik səth",
     "Eroziya bazisi",
     "Geotermik pillə"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Yer kürəsi yaranarkən ağır maddələr mərkəzə yığılaraq hansı təbəqəni əmələ gətirib?",
    "opts": [
     "Atmosferi",
     "Mantiyanı",
     "Yer qabığını",
     "Nüvəni"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Şimal və cənub maqnit qütblərini birləşdirən xətlər necə adlanır?",
    "opts": [
     "Coğrafi paralellər",
     "Maqnit meridianları",
     "İzoterm xətləri",
     "Saat qurşaqları"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Günəşdən kosmik fəzaya fasiləsiz gələn ionlaşmış hissəciklərin axını necə adlanır?",
    "opts": [
     "Günəş küləyi",
     "Meteor yağışı",
     "Günəş ləkəsi",
     "Qütb parıltısı"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Dövrümüzə qədər gəlib çatan ilk qlobusu kim hazırlayıb?",
    "opts": [
     "Martin Behaym",
     "Eratosfen",
     "Xristofor Kolumb",
     "İsaak Nyuton"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Yerin dəniz səviyyəsinə uyğun gələn xəyali səthlə müəyyən edilən forması necə adlanır?",
    "opts": [
     "Konus",
     "Geoid",
     "Düzgün kürə",
     "Kub"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Ekvator çevrəsinin uzunluğu təqribən nə qədərdir?",
    "opts": [
     "20 004 km",
     "12 756 km",
     "63 710 km",
     "40 076 km"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Yerin qütblərdən basıq, ellipsoid formada olduğunu kim söyləyib?",
    "opts": [
     "İ.Nyuton",
     "N.Kopernik",
     "F.Magellan",
     "K.Ptolemey"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "İlkin atmosfer əsasən hansı tərkibdə olub?",
    "opts": [
     "Ozon və helium",
     "Karbon qazı və su buxarı",
     "Oksigen və arqon",
     "Azot və oksigen"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "İlkin Yer qabığı əsasən hansı süxurdan ibarət olub?",
    "opts": [
     "Qumdaşı",
     "Mərmər",
     "Əhəngdaşı",
     "Bazalt"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Bir meridiandan digərinə 1° uzunluq fərqi neçə dəqiqəlik vaxt fərqi yaradır?",
    "opts": [
     "1 dəqiqə",
     "15 dəqiqə",
     "4 dəqiqə",
     "60 dəqiqə"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Qütb parıltısının yaranmasında Günəş küləyi ilə yanaşı əsas rol oynayan amil hansıdır?",
    "opts": [
     "Vulkan püskürmələri",
     "Yerin maqnit sahəsi",
     "Okean cərəyanları",
     "Ayın cazibəsi"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq10-1-orta": {
  "id": "ksq10-1-orta",
  "code": "KSQ 1",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 1 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Yer səma cismidir (Giriş daxil) – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 1,
  "questions": [
   {
    "q": "Planetlərin qızmar günəşəbənzər cismin parçalanması haqqında fərziyyə kimlərin adı ilə bağlıdır?",
    "opts": [
     "İ.Kant və P.Laplas",
     "N.Kopernik və Q.Qaliley",
     "Eratosfen və Ptolemey",
     "A.Vegener və E.Züss"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "“Böyük sıxılma” adlanan yanaşmaya görə kainatın gələcəyi necə olacaq?",
    "opts": [
     "Ölçüsü dəyişməz qalacaq",
     "Sıxılıb minimal ölçüyə çatacaq",
     "Daim sürətlə genişlənəcək",
     "Yalnız planetlər böyüyəcək"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Qara dəliyi ən düzgün xarakterizə edən fikir hansıdır?",
    "opts": [
     "Cazibəsindən işıq belə çıxa bilmir",
     "Planetlərdən qopmuş buz kütləsidir",
     "Güclü işıq saçan gənc ulduzdur",
     "Günəş sisteminin ən böyük peykidir"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Geotermik pillənin 33 m-dən az olması hansı ərazi üçün daha səciyyəvidir?",
    "opts": [
     "Qərbi Avstraliya platforması",
     "Daimi donuşluq rayonları",
     "Qədim Şərqi Avropa platforması",
     "Seysmik fəal Yapon adaları"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Geotermik pillənin orta qiyməti 33 m olarsa, temperaturun 30 °C artması üçün təqribən neçə metr dərinliyə enmək lazımdır?",
    "opts": [
     "330 m",
     "1650 m",
     "3300 m",
     "990 m"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Yer qabığında dərinliyə doğru temperaturun artmasının səbəbi deyil:",
    "opts": [
     "Günəş şüalarının dərinə keçməsi",
     "Süxurların sıxlığının artması",
     "Radioaktiv maddələrin parçalanması",
     "Təzyiqin yüksəlməsi"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Yerin maqnit sahəsinin yaranmasını dərslik necə izah edir?",
    "opts": [
     "Atmosferdə ildırımların çaxması ilə",
     "Okean sularının duzlu olması ilə",
     "Ayın Yer ətrafında hərəkəti ilə",
     "Ağır metalların sürtünmədən maqnitlənməsi ilə"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Qütb parıltısını hansı ərazidə müşahidə etmək ehtimalı daha yüksəkdir?",
    "opts": [
     "Turan ovalığında",
     "İndoneziyada",
     "Taymır yarımadasında",
     "Azərbaycanda"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Eratosfen Yer çevrəsinin uzunluğunu hesablamaq üçün nədən istifadə edib?",
    "opts": [
     "Şaquli dirəyin kölgəsindən",
     "Gəminin hərəkət sürətindən",
     "Ayın tutulma müddətindən",
     "Kompasın əqrəbindən"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Yerin qütblərdən basıq olmasının nəticəsi hansıdır?",
    "opts": [
     "Bütün paralellər bərabərdir",
     "Radiuslar müxtəlif uzunluqdadır",
     "Meridian ekvatordan uzundur",
     "Gecə və gündüz həmişə bərabərdir"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Saat 12:00-da 45° ş.u.-dakı məntəqədən 75° ş.u.-dakı məntəqədə yerli vaxt neçədir?",
    "opts": [
     "15:00",
     "14:00",
     "10:00",
     "13:00"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "21 martda 40° şm.e.-də günorta günəş şüalarının düşmə bucağı neçə dərəcədir?",
    "opts": [
     "40°",
     "66,5°",
     "50°",
     "73,5°"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Planetimizin təbəqələrindən hansı digərlərindən sonra formalaşıb?",
    "opts": [
     "Mantiya",
     "Biosfer",
     "Litosfer",
     "Nüvə"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "49° ş.u. və 94° ş.u.-da yerləşən iki məntəqə arasında yerli vaxt fərqi nə qədərdir?",
    "opts": [
     "45 dəqiqə",
     "4 saat",
     "2 saat",
     "3 saat"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Şərq yarımkürəsində martın 15-i olan anda tarix dəyişmə xəttinin o tayında, Qərb yarımkürəsində hansı tarixdir?",
    "opts": [
     "Martın 16-sı",
     "Martın 17-si",
     "Martın 14-ü",
     "Martın 15-i"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Yerin şimal yarımkürəsindəki maqnit qütbünün fiziki baxımdan “cənub qütbü” sayılması nə ilə izah olunur?",
    "opts": [
     "Qütblər coğrafi qütblərlə üst-üstə düşür",
     "Qüvvə xətləri yalnız ekvatorda yaranır",
     "Qüvvə xətləri Arktikada Yerə daxil olur",
     "Kompas əqrəbi qərbə yönəlir"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq10-1-cetin": {
  "id": "ksq10-1-cetin",
  "code": "KSQ 1",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 1 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Yer səma cismidir (Giriş daxil) – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 1,
  "questions": [
   {
    "q": "Coğrafiyanı astronomiya ilə birgə tədqiq etdiyi məsələdən fərqləndirən cəhət nədir?",
    "opts": [
     "Canlıların daxili quruluşunu öyrənməsi",
     "Yerin hərəkətinin təbii şəraitə təsirini öyrənməsi",
     "Ulduzların kimyəvi tərkibini təyin etməsi",
     "Qalaktikaların uzaqlaşma sürətini ölçməsi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Boksit yatağı yaxınlığında ucuz enerjili SES tikilməsi qərarında hansı elmlərin birgə nəticəsi daha vacibdir?",
    "opts": [
     "Astronomiya və paleontologiya",
     "Okeanologiya və etnoqrafiya",
     "Kartoqrafiya və botanika",
     "Geologiya və iqtisadi coğrafiya"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Su anbarının tikintisinin nəticələrini əvvəlcədən müəyyən etmək üçün hansı yanaşma əsasdır?",
    "opts": [
     "Coğrafi proqnozlaşdırma",
     "Paleontoloji təhlil",
     "Kosmoqonik fərziyyə",
     "Toponimik araşdırma"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Geotermik pillə 33 m, səthdəki daimi temperatur 12 °C olarsa, 1320 m dərinlikdə temperatur təqribən nə qədər olar?",
    "opts": [
     "40 °C",
     "28 °C",
     "52 °C",
     "64 °C"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "İ.Kant–P.Laplas fərziyyəsinin şübhə altına alınmasına səbəb olan fikir hansıdır?",
    "opts": [
     "Yer öz oxu ətrafında fırlanmır",
     "Yerin daxilində ərinti üstünlük təşkil etmir",
     "Günəş sistemində asteroid yoxdur",
     "Kainatın yaşı hesablana bilməz"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Yerdə atmosfer yarandıqdan sonra kütləvi yağışlara səbəb olan əsas proses hansıdır?",
    "opts": [
     "Radioaktiv parçalanmanın güclənməsi",
     "Meteoritlərin düşməsinin artması",
     "Səthin soyuması ilə buxarın kondensasiyası",
     "Günəş küləyinin zəifləməsi"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Yerin təbəqələrinin yaranma ardıcıllığı (qədimdən cavana) hansında düzgündür?",
    "opts": [
     "Atmosfer – litosfer – mantiya – nüvə",
     "Litosfer – nüvə – atmosfer – mantiya",
     "Nüvə – mantiya – litosfer – atmosfer",
     "Mantiya – atmosfer – nüvə – litosfer"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Maqnit qütblərinin yerdəyişməsinə biosferin uyğunlaşa biləcəyini hansı arqument əsaslandırır?",
    "opts": [
     "Dəyişiklik uzun müddət ərzində baş verir",
     "Maqnit sahəsi canlılara aid deyil",
     "Yerdəyişmə ildə minlərlə kilometrdir",
     "Qütblər yalnız bir dəfə yer dəyişib"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Eratosfen İsgəndəriyyə–Siyena məsafəsini 800 km, bunun çevrənin 1/50 hissəsi olduğunu götürüb. Bu iki məntəqə arasındakı bucaq fərqi nə qədərdir?",
    "opts": [
     "7,2°",
     "16°",
     "5°",
     "12,5°"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "22 iyunda 40° şm.e.-də günorta günəş şüalarının düşmə bucağı neçədir?",
    "opts": [
     "50°",
     "66,5°",
     "26,5°",
     "73,5°"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "22 dekabrda şimala 14° meyilli yamac 40° şm.e.-dədir. Yamac səthinə günorta şüalarının düşmə bucağı neçədir?",
    "opts": [
     "26,5°",
     "40,5°",
     "12,5°",
     "64°"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Pekində (117° ş.u.) yerli vaxt 17:40-dır. Yerli vaxtın 13:40 olduğu məntəqənin uzunluq dairəsi hansıdır?",
    "opts": [
     "63° ş.u.",
     "57° ş.u.",
     "177° ş.u.",
     "87° ş.u."
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Günorta günəş şüaları 21 martda 58° bucaq altında düşən məntəqə Cənub yarımkürəsindədirsə, onun enliyi nədir?",
    "opts": [
     "58° c.e.",
     "34,5° c.e.",
     "8,5° c.e.",
     "32° c.e."
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "1 : 100 000 000 miqyaslı qlobusda 4500 km-lik məsafə neçə santimetr olar?",
    "opts": [
     "4,5 sm",
     "9 sm",
     "0,45 sm",
     "45 sm"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Ekvator çevrəsi 40 076 km, meridian çevrəsi 40 009 km olması nəyi sübut edir?",
    "opts": [
     "Yerin ekvatordan basıq olmasını",
     "Yerin fırlanmadığını",
     "Yerin düzgün kürə olmasını",
     "Yerin qütblərdən basıq olmasını"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Seysmik rayonda 2 km dərinlikdə temperatur qədim platformadakından yüksəkdir. Bu, geotermik göstəricilər haqqında nəyi bildirir?",
    "opts": [
     "Hər iki ərazidə pillə eynidir",
     "Seysmik rayonda pillə kiçikdir",
     "Seysmik rayonda pillə böyükdür",
     "Platformada qradiyent daha böyükdür"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq10-2-asan": {
  "id": "ksq10-2-asan",
  "code": "KSQ 2",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 2 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Yer səthinin təsviri – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 2,
  "questions": [
   {
    "q": "Qlobus səthi müstəvi üzərinə köçürülərkən yaranan xətalar necə adlanır?",
    "opts": [
     "Təhriflər",
     "Proyeksiyalar",
     "Legendalar",
     "Koordinatlar"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Xəritədə meridian və paralellərin yaratdığı şəbəkə necə adlanır?",
    "opts": [
     "Kartoqrafik şəbəkə",
     "Topoqrafik legenda",
     "İzoxətlər sistemi",
     "Miqyas xətti"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Xəritənin şərti işarələr göstərilən hissəsi necə adlanır?",
    "opts": [
     "Proyeksiya",
     "Miqyas",
     "Azimut",
     "Legenda"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Miqyas, məzmun və təyinata görə zəruri obyektlərin seçilib ümumiləşdirilməsi necə adlanır?",
    "opts": [
     "Topoqrafik planalma",
     "Kartoqrafik proyeksiya",
     "Kartoqrafik generalizasiya",
     "Aerokosmik təsvir"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Bərabərbucaqlı proyeksiyalarda nə, demək olar ki, təhrif edilmir?",
    "opts": [
     "İstiqamət və bucaqlar",
     "Obyektlərin ölçüləri",
     "Sahələr",
     "Məsafələr"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Sahələrin düzgün verildiyi proyeksiya necə adlanır?",
    "opts": [
     "İxtiyari",
     "Bərabərbucaqlı",
     "Bərabərsahəli",
     "Azimutal"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Paralel və meridianların düz bucaq altında kəsişən düz xətlər olduğu proyeksiya hansıdır?",
    "opts": [
     "Konus",
     "Azimutal",
     "Polikonik",
     "Silindrik"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Paralellərin qövs, meridianların bir mərkəzdən çıxan düz xətlər olduğu proyeksiya hansıdır?",
    "opts": [
     "Konus",
     "Azimutal",
     "Ortodromik",
     "Silindrik"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Xəritədə təhriflərin olmadığı xətt necə adlanır?",
    "opts": [
     "Başlanğıc meridian",
     "İzobat xətti",
     "Sıfır təhriflər xətti",
     "Tarix dəyişmə xətti"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Dünya xəritələri əsasən hansı proyeksiyada çəkilir?",
    "opts": [
     "Perspektiv",
     "Konus",
     "Azimutal",
     "Silindrik"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Antarktidanın xəritəsi üçün ən əlverişli proyeksiya hansıdır?",
    "opts": [
     "Konus",
     "Azimutal",
     "Bərabərbucaqlı silindrik",
     "Silindrik"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Konus proyeksiyasında tərtib edilən xəritədə hansı ərazilər daha az təhrif olunur?",
    "opts": [
     "Cənub tropiki",
     "Mülayim enliklər",
     "Ekvatorboyu ərazilər",
     "Qütb nöqtəsi"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Məsafələrin baş miqyasla dəqiq hesablandığı yer hansıdır?",
    "opts": [
     "Xəritənin künclərində",
     "Xəritənin kənarlarında",
     "Sıfır təhriflər xətti boyu",
     "Bütün meridianlar boyu"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Obyektlərin demək olar ki, hamısının göstərildiyi xəritə hansıdır?",
    "opts": [
     "Siyasi dünya xəritəsi",
     "Yarımkürələr xəritəsi",
     "İqlim qurşaqları xəritəsi",
     "Topoqrafik xəritə"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "“Generalizasiya” sözünün mənşəyi olan latın sözü “generalis” nə deməkdir?",
    "opts": [
     "Xətt, ölçü",
     "Ümumi, əsas",
     "Yer, təsvir",
     "Kiçik, dəqiq"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Bərabəraralıqlı proyeksiyalarda hansı göstərici düzgün verilir?",
    "opts": [
     "Sahə",
     "Məsafə",
     "Forma",
     "Bucaq"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq10-2-orta": {
  "id": "ksq10-2-orta",
  "code": "KSQ 2",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 2 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Yer səthinin təsviri – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 2,
  "questions": [
   {
    "q": "Materik və okeanların sahələrini hesablamaq üçün hansı proyeksiyalı xəritə əlverişlidir?",
    "opts": [
     "Bərabərbucaqlı",
     "Silindrik bərabərbucaqlı",
     "Bərabəraralıqlı",
     "Bərabərsahəli"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Gəmiçilikdə istiqaməti düzgün müəyyən etmək üçün hansı proyeksiya daha əlverişlidir?",
    "opts": [
     "Bərabərbucaqlı",
     "İxtiyari",
     "Bərabəraralıqlı",
     "Bərabərsahəli"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Meridian və paralellər arasındakı bucağın 90°-dən fərqli olması nəyi göstərir?",
    "opts": [
     "Təhrifin olmadığını",
     "Miqyasın böyük olduğunu",
     "Sahələrin düz verildiyini",
     "Bucaqların təhrif edildiyini"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Bucaqların təhrif olunması coğrafi obyektlərdə birbaşa nəyin dəyişməsinə səbəb olur?",
    "opts": [
     "Formanın",
     "Adın",
     "Mütləq hündürlüyün",
     "Coğrafi enliyin"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Eyni ölçülü vərəqdə hansı ərazinin xəritəsində generalizasiya ən güclü olar?",
    "opts": [
     "Dünyanın",
     "Abşeron yarımadasının",
     "Avrasiyanın",
     "Azərbaycanın"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Siyasi xəritə ilə fiziki xəritə müqayisə olunanda hansı fikir doğrudur?",
    "opts": [
     "Fiziki xəritədə daha az məlumat olur",
     "Siyasi xəritə daha çox ümumiləşdirilir",
     "Siyasi xəritədə miqyas olmur",
     "Fiziki xəritədə su obyekti olmur"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Kiçik ərazilərin topoqrafik xəritələri haqqında doğru fikir hansıdır?",
    "opts": [
     "Şərti işarələri az olur",
     "Güclü ümumiləşdirilir",
     "Təhriflər çox kiçik olur",
     "Miqyası çox kiçik olur"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Konus proyeksiyasında qlobus konusla hansı enlik yaxınlığında kəsişəndə həmin paralel boyu təhrif olmur?",
    "opts": [
     "60°",
     "0°",
     "23,5°",
     "90°"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Paralel üzrə 1° qövs 40-cı enlikdə 85,4 km-dir. Bakı (50° ş.u.) ilə Ankara (33° ş.u.) arasında məsafə təqribən nədir?",
    "opts": [
     "1700 km",
     "854 km",
     "1452 km",
     "1887 km"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Meridian üzrə 1° qövs təqribən 111 km-dir. Eyni meridianda 15° şm.e. ilə 15° c.e. arasında məsafə nə qədərdir?",
    "opts": [
     "4440 km",
     "1665 km",
     "2220 km",
     "3330 km"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Xəritənin miqyası 1 : 30 000 000-dur. 10 sm-lik məsafə yerdə neçə km-dir?",
    "opts": [
     "300 km",
     "30 000 km",
     "1300 km",
     "3000 km"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Dünya xəritəsində Qrenlandiyanın Avstraliyadan böyük görünməsi nə ilə izah olunur?",
    "opts": [
     "Qrenlandiyanın buzla örtülməsi ilə",
     "Yüksək enliklərdə sahə təhrifi ilə",
     "Xəritənin miqyassız olması ilə",
     "Avstraliyanın okeanda yerləşməsi ilə"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Kartoqrafik proyeksiyalar təhrif xüsusiyyətinə görə hansı qruplara ayrılır?",
    "opts": [
     "Silindrik, konus, azimutal",
     "Bərabərbucaqlı, bərabərsahəli, ixtiyari",
     "Fiziki, siyasi, iqtisadi",
     "Kiçik, orta, böyük miqyaslı"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Həndəsi fiqurlara görə proyeksiyaların qrupu hansıdır?",
    "opts": [
     "Bərabərbucaqlı, bərabərsahəli, ixtiyari",
     "Topoqrafik, icmal, tematik",
     "Silindrik, konus, azimutal",
     "Fiziki, siyasi, ümumcoğrafi"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Geoloji xəritədə su obyektlərinin də göstərilməsinin səbəbi nədir?",
    "opts": [
     "Xəritəni daha rəngli etmələri",
     "Xəritənin məzmunu ilə bağlı olmaları",
     "Proyeksiyanı müəyyən etmələri",
     "Miqyası əvəz etmələri"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Ekvatorboyu ərazilərin xəritəsi üçün hansı proyeksiya daha uyğundur?",
    "opts": [
     "Konus",
     "Qütb azimutal",
     "Silindrik",
     "Psevdokonus"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq10-2-cetin": {
  "id": "ksq10-2-cetin",
  "code": "KSQ 2",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 2 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Yer səthinin təsviri – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 2,
  "questions": [
   {
    "q": "40° paralel üzrə 20° q.u. ilə 40° ş.u. arasındakı məsafə xəritədə 20 sm-dir (1° = 85,4 km). Xüsusi miqyas təqribən nədir?",
    "opts": [
     "1 sm-də 171 km",
     "1 sm-də 85 km",
     "1 sm-də 256 km",
     "1 sm-də 512 km"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Dünya xəritəsinin miqyası 1 : 30 000 000-dur. 0° meridianda 15° şm.e. və 15° c.e. nöqtələri arasında 10 sm ölçülüb (1° = 111 km). Təhrif təqribən nə qədərdir?",
    "opts": [
     "330 km",
     "33 km",
     "660 km",
     "1110 km"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "1 : 600 000 miqyaslı xəritədə 38° və 42° şm.e. arasında meridian üzrə 70 sm ölçülüb (1° = 111 km). Təhrif neçə km-dir?",
    "opts": [
     "24 km",
     "70 km",
     "48 km",
     "12 km"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "1 : 500 000 miqyaslı xəritədə 40° paraleldə 45° və 50° ş.u. arası 80 sm-dir (1° = 85,4 km). Təhrif neçə km-dir?",
    "opts": [
     "13 km",
     "54 km",
     "80 km",
     "27 km"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "50° c.e.-də 1° paralel qövsü 71,7 km-dir. 30° ş.u. ilə 70° ş.u. arasında məsafə nə qədərdir?",
    "opts": [
     "2151 km",
     "3416 km",
     "2868 km",
     "4440 km"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Qrenlandiya 2,2 mln km², Afrika 30 mln km²-dir. Sahə nisbətinin düzgün saxlanması üçün hansı proyeksiya seçilməlidir?",
    "opts": [
     "Bərabərbucaqlı",
     "Bərabərsahəli",
     "Bərabəraralıqlı",
     "Perspektiv"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Xəritədə paralellər çevrə, meridianlar isə mərkəzdən çıxan radiuslar şəklindədir. Bu xəritədə ən çox hansı ərazi təsvir edilib?",
    "opts": [
     "Hindistan",
     "Antarktida",
     "Amazoniya",
     "Saxara"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Eyni vərəqdə verilən ərazilərin xəritələrində generalizasiyanın artma sırası hansıdır?",
    "opts": [
     "Azərbaycan – Abşeron – Dünya – Asiya",
     "Abşeron – Azərbaycan – Asiya – Dünya",
     "Asiya – Dünya – Abşeron – Azərbaycan",
     "Dünya – Asiya – Azərbaycan – Abşeron"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Kanadanın ərazisi mülayim və yüksək enliklərdədir. Onun xəritəsi ilə İndoneziyanın xəritəsi üçün uyğun proyeksiya cütü hansıdır?",
    "opts": [
     "Konus – azimutal",
     "Silindrik – konus",
     "Konus – silindrik",
     "Silindrik – azimutal"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "İki nöqtə arasında xəritədə miqyasla tapılan məsafə 3500 km, dərəcə şəbəkəsi ilə 3330 km-dir. Nəticə nədir?",
    "opts": [
     "Təhrif 6830 km-dir",
     "Təhrif 170 km-dir",
     "Təhrif yoxdur",
     "Baş miqyas yanlış yazılıb"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Bərabərbucaqlı xəritədə sahə hesablamaq niyə məqsədəuyğun deyil?",
    "opts": [
     "Meridianlar göstərilmir",
     "Miqyas ümumiyyətlə olmur",
     "Sahə və forma güclü təhrif olunur",
     "Bucaqlar tamamilə itirilir"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Xəritədə 2 sm yerdə 50 km-ə uyğundur. Ədədi miqyas hansıdır?",
    "opts": [
     "1 : 2 500 000",
     "1 : 1 000 000",
     "1 : 250 000",
     "1 : 5 000 000"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Hansı halda xəritədəki obyektlərin sayı daha çox olar (eyni vərəq ölçüsündə)?",
    "opts": [
     "Ərazi genişləndikdə",
     "Miqyasın məxrəci artdıqda",
     "Generalizasiya gücləndikdə",
     "Miqyas böyüdükdə"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Qlobusdan müstəvi xəritəyə keçiddə “dilimlər” arasındakı boşluqların doldurulması nə ilə nəticələnir?",
    "opts": [
     "Obyektlərin dartılıb təhrif olunması ilə",
     "Meridianların tam yox olması ilə",
     "Yerin ölçülərinin dəqiqləşməsi ilə",
     "Miqyasın hər yerdə eyniləşməsi ilə"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "80 sm² sahəli göl 1 : 100 000 miqyaslı xəritədədir. Gölün həqiqi sahəsi nə qədərdir?",
    "opts": [
     "0,8 km²",
     "8 km²",
     "800 km²",
     "80 km²"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Ekvatorda yerləşən A və B arasında 22,5° uzunluq fərqi var (1° = 111,3 km). Məsafə təqribən nədir?",
    "opts": [
     "2225 km",
     "1252 km",
     "5008 km",
     "2504 km"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "ksq10-3-asan": {
  "id": "ksq10-3-asan",
  "code": "KSQ 3",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 3 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Yer qabığının inkişaf tarixi – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 3,
  "questions": [
   {
    "q": "Yerin geoloji inkişaf tarixində ən böyük zaman vahidi hansıdır?",
    "opts": [
     "Era",
     "Dövr",
     "Epoxa",
     "Eon"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Süxurların tərkibində canlı qalıqları tapılmadığı üçün “gizli həyat” adlanan eon hansıdır?",
    "opts": [
     "Kriptozoy",
     "Kaynozoy",
     "Mezozoy",
     "Fanerozoy"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Süxurların bir-birinə nəzərən təyin olunan yaşı necə adlanır?",
    "opts": [
     "Nisbi yaş",
     "Mütləq yaş",
     "Radioaktiv yaş",
     "Bioloji yaş"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Süxurların mütləq yaşı hansı metodla təyin edilir?",
    "opts": [
     "Vizual müşahidə",
     "Radioaktiv metod",
     "Sorğu metodu",
     "Kartoqrafik metod"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Qədim orqanizm qalıqlarını öyrənən elm hansıdır?",
    "opts": [
     "Petroqrafiya",
     "Geomorfologiya",
     "Paleontologiya",
     "Seysmologiya"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Yer qabığının cavan və hərəkətli sahələri necə adlanır?",
    "opts": [
     "Qalxanlar",
     "Sineklizlər",
     "Platformalar",
     "Geosinklinallar"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Yer qabığının qədim və sabit hissələri necə adlanır?",
    "opts": [
     "Geosinklinallar",
     "Antiklinallar",
     "Platformalar",
     "Riftlər"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Azərbaycanın ən yüksək zirvəsi hansıdır?",
    "opts": [
     "Babadağ",
     "Bazardüzü",
     "Şahdağ",
     "Gamışdağ"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Azərbaycan ərazisinin 4/5 hissəsini hansı eranın çökmə süxurları əhatə edir?",
    "opts": [
     "Kaynozoy",
     "Mezozoy",
     "Paleozoy",
     "Proterozoy"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Palçıq vulkanları başqa necə adlandırılır?",
    "opts": [
     "Sönmüş vulkanlar",
     "Qalxanvari vulkanlar",
     "Psevdovulkanlar",
     "Sualtı vulkanlar"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Süxurların dağılması və daşınması prosesi necə adlanır?",
    "opts": [
     "Akkumulyasiya",
     "Denudasiya",
     "Vulkanizm",
     "Metamorfizm"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Süxurların toplanması prosesi necə adlanır?",
    "opts": [
     "Denudasiya",
     "Abraziya",
     "Aşınma",
     "Akkumulyasiya"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Yağış və qar sularının süxurları yuması ilə yaranan quru dərələr hansılardır?",
    "opts": [
     "Estuarilər",
     "Kanyonlar",
     "Troqlar",
     "Yarğanlar"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Dəniz dalğalarının fəaliyyəti ilə yaranan düzənliklər necə adlanır?",
    "opts": [
     "Abraziya düzənlikləri",
     "Lava yaylaları",
     "Morena düzənlikləri",
     "Allüvial düzənliklər"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Gilli süxurları kəsən çayların yaratdığı geniş dərələr necə adlandırılır?",
    "opts": [
     "Dar dərbəndlər",
     "U-şəkilli dərələr",
     "V-şəkilli dərələr",
     "Kanyonlar"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "İnsanların yaratdığı kanal, bənd və yollar hansı relyef formasına aiddir?",
    "opts": [
     "Tektonik relyef",
     "Arid relyef",
     "Antropogen relyef",
     "Buzlaq relyefi"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq10-3-orta": {
  "id": "ksq10-3-orta",
  "code": "KSQ 3",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 3 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Yer qabığının inkişaf tarixi – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 3,
  "questions": [
   {
    "q": "Platformanın kristallik bünövrəsi əsasən hansı süxurlardan təşkil olunub?",
    "opts": [
     "Maqmatik və metamorfik",
     "Duz və əhəngdaşı",
     "Gil və qum",
     "Yalnız çökmə"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Aşağıdakılardan hansı cavan platformadır?",
    "opts": [
     "Antarktida platforması",
     "Şərqi Avropa platforması",
     "Sibir platforması",
     "Turan platforması"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Aşağıdakılardan hansı qədim platformadır?",
    "opts": [
     "Skif",
     "Qərbi Sibir",
     "Turan",
     "Sibir"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Geosinklinalın inkişafının birinci mərhələsində nə baş verir?",
    "opts": [
     "Dağlar tam aşınıb hamarlanır",
     "Platforma qalxanı yaranır",
     "Qırışıqlar buzlaqla örtülür",
     "Yer qabığı enir, çökmələr toplanır"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Sinklinal və antiklinal nəyi ifadə edir?",
    "opts": [
     "Lava və kül örtüyünü",
     "Aşınma və çökmə prosesini",
     "Enmə və qalxma qırışıqlarını",
     "Cavan və qədim platformanı"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Süxurlar normal yatıbsa, onların nisbi yaşı barədə hansı fikir doğrudur?",
    "opts": [
     "Yaş yalnız rənglə müəyyən edilir",
     "Bütün qatlar eyni yaşdadır",
     "Alt qat üst qatdan qədimdir",
     "Üst qat alt qatdan qədimdir"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Uranın parçalanmasına əsasən süxurun yaşını müəyyən etmək üçün nəyin miqdarı ölçülür?",
    "opts": [
     "Silisiumun",
     "Qurğuşunun",
     "Kalsiumun",
     "Alüminiumun"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Fanerozoy süxurlarında canlı qalıqlarının bol olmasının səbəbi nədir?",
    "opts": [
     "Vulkanların tam sönməsi",
     "Süxurların yaşının naməlum olması",
     "Orqanizmlərdə skeletin formalaşması",
     "Okeanların quruması"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Palçıq vulkanları püskürən zaman səthə çıxan gil-palçıq kütləsi necə adlanır?",
    "opts": [
     "Salza",
     "Morena",
     "Lava",
     "Maqma"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Azərbaycanda palçıq vulkanlarının yaranmasına səbəb olan şərait hansıdır?",
    "opts": [
     "Qalın buzlaq örtüyü",
     "Seysmiklik və çökmə süxurlar",
     "Qranit bünövrənin səthə çıxması",
     "Qədim platforma və qalxanlar"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Böyük Qafqaz hansı istiqamətdə uzanır?",
    "opts": [
     "Şimal-qərbdən cənub-şərqə",
     "Cənub-qərbdən şimal-şərqə",
     "Şimaldan cənuba",
     "Qərbdən şimala"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Hansı silsilə Kiçik Qafqaza aiddir?",
    "opts": [
     "Talış dağları",
     "Murovdağ",
     "Baş Suayrıcı",
     "Yan silsilə"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Kvars qumları əsasən hansı sahədə istifadə olunur?",
    "opts": [
     "Şüşə istehsalında",
     "Alüminium əridilməsində",
     "Gübrə istehsalında",
     "Yanacaq istehsalında"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Bentonit gilinin Azərbaycanda məşhur yatağı hansıdır?",
    "opts": [
     "Daşkəsən",
     "Neftçala",
     "Hacıvəli",
     "Daşsalahlı"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Yarğanın inkişafının son mərhələsində yaranan, dibi bitki ilə örtülən dərə necə adlanır?",
    "opts": [
     "Karst",
     "Qobu",
     "Kanyon",
     "Troq"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Azərbaycanda Dövlət Təbiət Qoruğu statusu verilən obyektlər hansılardır?",
    "opts": [
     "Neft buruqları",
     "Duz mədənləri",
     "Palçıq vulkanları qrupu",
     "Daş karxanaları"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq10-3-cetin": {
  "id": "ksq10-3-cetin",
  "code": "KSQ 3",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 3 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Yer qabığının inkişaf tarixi – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 3,
  "questions": [
   {
    "q": "Geoloji xəritədə bir ərazidə Mezozoy çökmə və vulkanik süxurları geniş yayılıb. Bu, hansı ərazi ola bilər?",
    "opts": [
     "Abşeron sahilləri",
     "Kür-Araz ovalığı",
     "Böyük və Kiçik Qafqaz dağları",
     "Samur-Dəvəçi ovalığı"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Geosinklinaldan platformaya keçidin düzgün ardıcıllığı hansıdır?",
    "opts": [
     "Qırışma – hamarlanma – ilk enmə",
     "Enmə – qırışma və qalxma – hamarlanma",
     "Qalxma – hamarlanma – çökmə toplanması",
     "Hamarlanma – enmə – qalxma"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Platformada faydalı qazıntıların yerləşməsi barədə hansı mühakimə daha əsaslıdır?",
    "opts": [
     "Yanacaq yalnız kristallik bünövrədədir",
     "Bütün filizlər yalnız çökmə örtükdədir",
     "Neft qalxanda, filizlər üst qatdadır",
     "Filizlər qalxanda, yanacaq çökmə örtükdədir"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Filiz yataqlarının Kiçik Qafqazda çox olmasını ən yaxşı nə izah edir?",
    "opts": [
     "Keçmiş maqmatik proseslərin güclü olması",
     "Dəniz abraziyasının güclü olması",
     "Allüvial çöküntülərin qalınlığı",
     "Arid iqlimin hökm sürməsi"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Qafqaz dağları ildə orta hesabla 1 sm qalxarsa, 5 m hündürləşmək üçün nə qədər vaxt lazımdır?",
    "opts": [
     "500 il",
     "50 il",
     "200 il",
     "5000 il"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Tavalar ildə 2 sm aralanarsa, 500 min ildə onların arasındakı məsafə nə qədər artar?",
    "opts": [
     "100 km",
     "25 km",
     "10 km",
     "1 km"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Arid iqlimli, bitki örtüyü seyrək gilli ərazidə hansı relyef formalarının yaranması daha çox gözlənilir?",
    "opts": [
     "Yarğan, qobu və bedlendlər",
     "Abraziya terrasları",
     "Troq dərələri və morenalar",
     "Karst quyuları və mağaralar"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Kür-Araz ovalığının daxili və Xəzərsahili hissələrində üstün düzənlik tipləri müvafiq olaraq hansılardır?",
    "opts": [
     "Lava və morena",
     "Morena və allüvial",
     "Abraziya və buzlaq",
     "Allüvial və abraziya"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Dördüncü dövrün vulkan külləri və lavaları harada üstünlük təşkil edir?",
    "opts": [
     "Samur-Dəvəçi ovalığında",
     "Abşeron sahilində",
     "Kür-Araz ovalığında",
     "Qarabağ vulkanik yaylasında"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Atlantik okeanının dibində orta okean silsiləsindən uzaqlaşdıqca süxurların yaşı necə dəyişir?",
    "opts": [
     "Azalır",
     "Dəyişmir",
     "Əvvəl artıb sonra sıfır olur",
     "Artır"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Bir kəsilişdə alt qatda balıq, orta qatda dinozavr, üst qatda mamont qalığı var. Hansı nəticə doğrudur?",
    "opts": [
     "Dinozavrlı qat ən cavandır",
     "Mamontlu qat ən qədimdir",
     "Balıqlı qat nisbi yaşca ən qədimdir",
     "Qatların yaşı müqayisə edilə bilməz"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Hansı faydalı qazıntı – yataq uyğunluğu düzgündür?",
    "opts": [
     "Kvars qumu – Daşsalahlı",
     "Dəmir filizi – Daşkəsən",
     "Bentonit gili – Neftçala",
     "Çökmə duz – Daşkəsən"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "İslandiyada tavaların aralandığı ərazidə hansı hadisələr daha çox gözlənilir?",
    "opts": [
     "Qalın platforma örtüyünün yaranması",
     "Vulkanizm və zəlzələlər",
     "Geotermik pillənin çox böyüməsi",
     "Dağların tam hamarlanması"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Azərbaycanda mineral bulaqların iqtisadi əhəmiyyəti ən çox hansı sahədə özünü göstərir?",
    "opts": [
     "Qara metallurgiyada",
     "Şüşə istehsalında",
     "Kurort-turizm sahəsində",
     "Meşə təsərrüfatında"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Zəngəzur və Dərələyəz silsilələri əsasən hansı ərazidə yerləşir?",
    "opts": [
     "Naxçıvanda",
     "Abşeronda",
     "Şirvanda",
     "Lənkəranda"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Bazardüzü (4466 m) Babadağdan (3629 m) neçə metr hündürdür?",
    "opts": [
     "937 m",
     "837 m",
     "1137 m",
     "737 m"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq10-4-asan": {
  "id": "ksq10-4-asan",
  "code": "KSQ 4",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 4 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "İqlim ehtiyatları – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 4,
  "questions": [
   {
    "q": "Günəş istiliyinin təsiri ilə suyun maye halından qaz halına keçməsi necə adlanır?",
    "opts": [
     "Sublimasiya",
     "İnfiltrasiya",
     "Kondensasiya",
     "Buxarlanma"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Müəyyən temperaturda səthdən maksimum buxarlana bilən suyun miqdarı necə adlanır?",
    "opts": [
     "Mütləq rütubət",
     "Faktik buxarlanma",
     "Mümkün buxarlanma",
     "Nisbi rütubət"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Yer kürəsində neçə istilik qurşağı ayrılır?",
    "opts": [
     "13",
     "7",
     "3",
     "5"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "1 m³ havada olan su buxarının qramlarla miqdarı necə adlanır?",
    "opts": [
     "Rütubətlilik əmsalı",
     "Mütləq rütubətlilik",
     "Buxarlanma qabiliyyəti",
     "Nisbi rütubətlilik"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Yağıntının mümkün buxarlanmaya nisbəti nəyi göstərir?",
    "opts": [
     "Rütubətlilik əmsalını",
     "Nisbi rütubəti",
     "Mütləq rütubəti",
     "İstilik balansını"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Rütubətlilik əmsalı 1-dən kiçik olan quraq iqlim necə adlanır?",
    "opts": [
     "Arid iqlim",
     "Nival iqlim",
     "Humid iqlim",
     "Musson iqlimi"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Kür-Araz ovalığında orta illik temperatur təqribən nə qədərdir?",
    "opts": [
     "+4,5 °C",
     "0 °C",
     "+24,5 °C",
     "+14,5 °C"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Azərbaycanda ərazinin 50%-dən çoxunu əhatə edən iqlim tipi hansıdır?",
    "opts": [
     "Mülayim-isti",
     "Soyuq iqlim",
     "Yarımsəhra və quru çöl",
     "Dağ-tundra"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Azərbaycanda dağ-tundra iqlimi hansı hündürlükdən yuxarıda yayılıb?",
    "opts": [
     "2700 m",
     "4400 m",
     "600 m",
     "1000 m"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "İstixana qazlarının 65%-ni hansı qaz təşkil edir?",
    "opts": [
     "Metan",
     "Ozon",
     "Arqon",
     "Karbon qazı"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Aqroiqlim ehtiyatlarında fəal temperaturların cəmi hansı həddən yuxarı temperaturlara görə hesablanır?",
    "opts": [
     "0 °C",
     "+20 °C",
     "+10 °C",
     "+5 °C"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "2012-ci ildə günəş panelləri istehsal edən “Azgüntex” zavodu hansı şəhərdə tikilib?",
    "opts": [
     "Sumqayıtda",
     "Mingəçevirdə",
     "Şirvanda",
     "Gəncədə"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Tropik səhra iqliminin formalaşmasında materiklərin qərb sahillərindən keçən hansı amil rol oynayır?",
    "opts": [
     "İsti cərəyanlar",
     "Qərb küləkləri",
     "Soyuq cərəyanlar",
     "Musson küləkləri"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Düzənliklərdən dağlara doğru havanın temperaturu necə dəyişir?",
    "opts": [
     "Artır",
     "Əvvəl artıb sonra sabit qalır",
     "Dəyişmir",
     "Azalır"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Materiklərin şərq sahillərində rütubətli tropik iqlimi hansı küləklər formalaşdırır?",
    "opts": [
     "Qütb küləkləri",
     "Passatlar",
     "Qərb küləkləri",
     "Fyonlar"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "İqlim dəyişmələri ilə bağlı 1979-cu ildə beynəlxalq konfrans hansı şəhərdə keçirilib?",
    "opts": [
     "Bakıda",
     "Cenevrədə",
     "Kiotoda",
     "Parisdə"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq10-4-orta": {
  "id": "ksq10-4-orta",
  "code": "KSQ 4",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 4 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "İqlim ehtiyatları – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 4,
  "questions": [
   {
    "q": "Tropik səhralarda temperatur yüksək olsa da faktik buxarlanmanın az olmasının səbəbi nədir?",
    "opts": [
     "Küləklərin olmaması",
     "Havanın nisbi rütubətinin yüksək olması",
     "Günəş şüasının az düşməsi",
     "Yağıntıların az olması"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Rütubətlilik əmsalı 0,2, mümkün buxarlanma 1000 mm-dirsə, illik yağıntı nə qədərdir?",
    "opts": [
     "500 mm",
     "800 mm",
     "200 mm",
     "2000 mm"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "İllik yağıntı 300 mm, mümkün buxarlanma 1200 mm-dirsə, rütubətlilik əmsalı neçədir?",
    "opts": [
     "4",
     "0,4",
     "0,25",
     "0,9"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Arid ərazilərdə hansı təsərrüfat üstünlük təşkil edir?",
    "opts": [
     "Yay otlaqları və maralçılıq",
     "Suvarma əkinçiliyi və qış otlaqları",
     "Dəmyə çayçılıq və meşəçilik",
     "Torf çıxarılması və ovçuluq"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Azərbaycanda rütubətlilik əmsalı vahiddən böyük olan ərazilər hansılardır?",
    "opts": [
     "Yüksək və orta dağlıqlar",
     "Abşeron yarımadası",
     "Kür-Araz ovalığı",
     "Araz boyu düzənliklər"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Yayı isti və rütubətli, qışı isti və quraq keçən iqlimin yaranmasında əsas amillər hansılardır?",
    "opts": [
     "Zəlzələlər və vulkanizm",
     "Süxurların tərkibi və torpaq növü",
     "Əhalinin sıxlığı və sənaye",
     "Coğrafi enlik və hava kütlələrinin dəyişməsi"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Əkinçilik üçün ən əlverişli aqroiqlim şəraiti harada olar?",
    "opts": [
     "İstilik çox, əmsal sıfıra yaxın",
     "İstilik az, əmsal vahiddən çox böyük",
     "İstilik az, əmsal sıfıra yaxın",
     "İstilik kifayət, əmsal vahidə yaxın"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Tropik səhralarda əkinçilik əsasən hansı mənbələrin hesabına mümkündür?",
    "opts": [
     "Buzlaqların birbaşa əriməsi",
     "Tranzit çaylar və yeraltı sular",
     "Bol atmosfer yağıntıları",
     "Bataqlıq suları"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Kür-Araz ovalığında və Abşeronda fəal temperaturların cəmi neçədir?",
    "opts": [
     "1500 °C civarında",
     "3500 °C-dən yüksək",
     "7000 °C-dən yüksək",
     "1000 °C-dən aşağı"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "XX əsrdə Yer kürəsində orta illik temperatur təqribən nə qədər artıb?",
    "opts": [
     "0,6 °C",
     "4 °C",
     "6 °C",
     "2,5 °C"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "BMT proqnozlarına görə XXI əsrin sonuna orta illik temperatur nə qədər arta bilər?",
    "opts": [
     "10 °C-yə qədər",
     "15 °C-yə qədər",
     "4 °C-yə qədər",
     "0,4 °C-yə qədər"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "İqlimə antropogen təsirə aid olmayan hansıdır?",
    "opts": [
     "Yer oxunun meyilliliyinin dəyişməsi",
     "Zərərli qazların atmosferə atılması",
     "Atmosferdə aerozolların artması",
     "İstixana effektinin güclənməsi"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Azərbaycanda günəşli saatların ən az olduğu ərazilərdən biri hansıdır?",
    "opts": [
     "Naxçıvan düzənlikləri",
     "Kür-Araz ovalığı",
     "Abşeron yarımadası",
     "Lənkəran ovalığı"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "İqlim tipləri hansı qurşaqlarda daha çox ayrılır?",
    "opts": [
     "Yalnız ekvatorial",
     "Tropik, subtropik və mülayim",
     "Subarktik və subantarktik",
     "Arktik və antarktik"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Azərbaycanda düzənlikdən yüksək dağlığa iqlim tiplərinin bir-birini əvəz etməsinə əsas səbəb nədir?",
    "opts": [
     "Saat qurşağının dəyişməsi",
     "Əhalinin azalması",
     "Mütləq hündürlüyün artması",
     "Coğrafi uzunluğun dəyişməsi"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Qədim buzlaşmanın nəticəsi hansıdır?",
    "opts": [
     "Təbii zonaların yerdəyişməsi",
     "Yerin fırlanmasının dayanması",
     "Ekvatorun yerinin dəyişməsi",
     "Günəşin ölçüsünün dəyişməsi"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq10-4-cetin": {
  "id": "ksq10-4-cetin",
  "code": "KSQ 4",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 4 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "İqlim ehtiyatları – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 4,
  "questions": [
   {
    "q": "Ekvatorial meşə (yağıntı 2000 mm, buxarlanma qabiliyyəti 1500 mm) üçün rütubətlilik əmsalı təqribən neçədir?",
    "opts": [
     "0,75",
     "1,3",
     "0,5",
     "3,5"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Rütubətlilik əmsalı 1,5, illik yağıntı 900 mm-dirsə, mümkün buxarlanma nə qədərdir?",
    "opts": [
     "750 mm",
     "600 mm",
     "2400 mm",
     "1350 mm"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Üç ərazidə yağıntı/mümkün buxarlanma belədir: A – 400/1000, B – 600/600, C – 250/1250 mm. Quraqlığın artma sırası hansıdır?",
    "opts": [
     "C – A – B",
     "A – B – C",
     "B – A – C",
     "B – C – A"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Dağ ətəyində (200 m) temperatur +18 °C-dirsə, hər 100 m-də 0,6 °C azalma ilə 2200 m hündürlükdə nə qədər olar?",
    "opts": [
     "+12 °C",
     "+6 °C",
     "+4,8 °C",
     "+9 °C"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Düzənlikdə temperaturu +15 °C olan yerlə zirvədə 0 °C olan yer arasında hündürlük fərqi təqribən nə qədərdir?",
    "opts": [
     "4000 m",
     "900 m",
     "1500 m",
     "2500 m"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Havada faktik su buxarı 9 q/m³, həmin temperaturda doyma həddi 15 q/m³-dirsə, nisbi rütubət neçə faizdir?",
    "opts": [
     "40%",
     "67%",
     "24%",
     "60%"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Eyni mütləq rütubətdə havanın temperaturu yüksəlsə, nisbi rütubət necə dəyişər?",
    "opts": [
     "Azalar",
     "Dəyişməz",
     "Həmişə 100% olar",
     "Artar"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Buxarlanma qabiliyyəti yüksək, faktik buxarlanma isə ən az olan ərazi hansıdır?",
    "opts": [
     "Saxara səhrası",
     "Konqo hövzəsi",
     "Amazon ovalığı",
     "Sakit okeanın tropik hissəsi"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Eyni enlikdə Atakama sahili quraq, Braziliyanın cənub-şərq sahili rütubətlidir. Əsas səbəb nədir?",
    "opts": [
     "Günəş şüalarının düşmə bucağı fərqi",
     "Gündüzün uzunluğunun fərqi",
     "Soyuq və isti cərəyanların fərqi",
     "Vaxt qurşaqlarının fərqi"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "İqlim qurşaqlarının sərhədlərinin paralellərdən kənara çıxmasını hansı amillər qrupu izah edir?",
    "opts": [
     "Relyef, okeana yaxınlıq, cərəyanlar",
     "Saat qurşaqları, tarix xətti, meridian",
     "Miqyas, proyeksiya, legenda",
     "Süxur yaşı, qırışıqlıq, faydalı qazıntı"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Naxçıvanda Araz çayından Zəngəzur dağlarına doğru hansı iqlim ardıcıllığı gözlənilir?",
    "opts": [
     "Soyuq – dağ-tundra – quru çöl – mülayim",
     "Quru çöl – mülayim – soyuq – dağ-tundra",
     "Dağ-tundra – soyuq – mülayim – quru çöl",
     "Mülayim – quru çöl – dağ-tundra – soyuq"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Atmosferdə aerozolların kəskin artması ilk növbədə nəyə səbəb ola bilər?",
    "opts": [
     "Geotermik pillənin kiçilməsinə",
     "Yer oxunun meyilliliyinin artmasına",
     "Səthə çatan Günəş şüasının azalmasına",
     "Maqnit qütblərinin yer dəyişməsinə"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "İnkişaf etmiş ölkələr aqroiqlim ehtiyatı az olsa da kənd təsərrüfatında nə üçün öndədir?",
    "opts": [
     "İl boyu vegetasiya dövrü var",
     "Suvarmaya ehtiyac duymurlar",
     "Fəal temperatur cəmi daha yüksəkdir",
     "Elm və texnikadan geniş istifadə edirlər"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "İqlimin qlobal istiləşməsinin nəticəsi sayıla bilməz:",
    "opts": [
     "Dağ buzlaqlarının geri çəkilməsi",
     "Quraqlıq ərazilərinin artması",
     "Materik buzlaqlarının genişlənməsi",
     "Dünya okeanının səviyyəsinin qalxması"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Günəşli saatların az olduğu ərazidə günəş elektrik stansiyası tikmək üçün hansı yanaşma düzgündür?",
    "opts": [
     "Yüksək buludluluq olan yeri seçmək",
     "Yağıntısı ən çox olan yamacı seçmək",
     "Rütubətlilik əmsalı ən böyük yeri seçmək",
     "Daha çox günəşli saatı olan ərazini seçmək"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Çay şəbəkəsi seyrək, torpaq şoranlaşmağa meyilli, bitki örtüyü yarımsəhra olan ərazidə rütubətlilik əmsalı necədir?",
    "opts": [
     "Vahiddən xeyli kiçikdir",
     "Vahiddən xeyli böyükdür",
     "Vahidə bərabərdir",
     "Təxminən ikiyə bərabərdir"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq10-5-asan": {
  "id": "ksq10-5-asan",
  "code": "KSQ 5",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 5 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Quru suları – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 5,
  "questions": [
   {
    "q": "Çayın qolları ilə birlikdə tutduğu sahə necə adlanır?",
    "opts": [
     "Çay dərəsi",
     "Çay hövzəsi",
     "Suayırıcı",
     "Subasar"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Çay hövzələrini bir-birindən ayıran şərti xətt necə adlanır?",
    "opts": [
     "Suayırıcı",
     "Yataq",
     "Mənsəb",
     "Mənbə"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Çayların dağıdıcı fəaliyyəti necə adlanır?",
    "opts": [
     "Akkumulyasiya",
     "Transqressiya",
     "Kondensasiya",
     "Eroziya"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Çayın mənsəbində qollara ayrılaraq gətirdiyi çöküntülərdən yaratdığı düzənlik necə adlanır?",
    "opts": [
     "Estuari",
     "Delta",
     "Liman",
     "Terras"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Çay mənsəbinin dənizə doğru genişlənən qıfvarı forması necə adlanır?",
    "opts": [
     "Meandr",
     "Kanyon",
     "Delta",
     "Estuari"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Azərbaycan ərazisində təqribən neçə çay var?",
    "opts": [
     "8400",
     "350",
     "1200",
     "25 000"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Quru üzərində hərəkət edən buz toplantıları necə adlanır?",
    "opts": [
     "Morenlər",
     "Aysberqlər",
     "Buzlaqlar",
     "Sellər"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Buzlaqlar qurunun təqribən neçə faizini tutur?",
    "opts": [
     "11%",
     "45%",
     "29%",
     "3%"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Bataqlıqların yaranmasında əsas rol oynayan sfaqnum nədir?",
    "opts": [
     "Ağac",
     "Balıq",
     "Süxur",
     "Mamır"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Birinci suyadavamlı layın üzərində yerləşən yeraltı sular necə adlanır?",
    "opts": [
     "Qrunt suları",
     "Layarası sular",
     "Mineral sular",
     "Artezian suları"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Xəzər dənizinin səviyyəsi Dünya okeanı səviyyəsindən təqribən neçə metr aşağıdır?",
    "opts": [
     "270 m",
     "7 m",
     "27 m",
     "127 m"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Xəzərin suyuna ən güclü təsir göstərən çay hansıdır?",
    "opts": [
     "Terek",
     "Kür",
     "Ural",
     "Volqa"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Azərbaycanda buzlaqlar əsasən hansı zirvələrdə yayılıb?",
    "opts": [
     "Babadağ və Kəpəz",
     "Bazardüzü və Şahdağ",
     "Kömürgöy və Dəmirlidağ",
     "Gəmiqaya və Ziyarət"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Selin tərkibində daş və palçıq kütləsi neçə faizə çata bilər?",
    "opts": [
     "10–15%",
     "1–2%",
     "70–80%",
     "100%"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Çaylarda suyun yataqdan çıxaraq ətrafı basması ilə nəticələnən ani yüksəlmə necə adlanır?",
    "opts": [
     "Eroziya bazisi",
     "Daşqın",
     "Estuari",
     "Azsulu dövr"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Xəzər dənizində yaşayan qiymətli balıq qrupu hansıdır?",
    "opts": [
     "Tuna balıqları",
     "Treska balıqları",
     "Nərə balıqları",
     "Köpək balıqları"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq10-5-orta": {
  "id": "ksq10-5-orta",
  "code": "KSQ 5",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 5 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Quru suları – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 5,
  "questions": [
   {
    "q": "Çayın yuxarı axınında hansı proses daha intensivdir?",
    "opts": [
     "Yan eroziya",
     "Akkumulyasiya",
     "Delta yaranması",
     "Dib eroziyası"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Çayların eroziya bazisi nəyin səviyyəsinə uyğun gəlir?",
    "opts": [
     "Qar xəttinin",
     "Suayırıcının",
     "Mənsəbin",
     "Mənbənin"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Başlanğıcını yüksək dağlıqdan götürən və buzlaqla qidalanan çaylar nə vaxt bolsulu olur?",
    "opts": [
     "Yalnız yanvarda",
     "Yayda",
     "Qışda",
     "Payızın sonunda"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Aşağıdakı çaylardan hansı delta yaradır?",
    "opts": [
     "Parana",
     "Nil",
     "Yenisey",
     "Ob"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Aşağıdakı çaylardan hansı estuari yaradır?",
    "opts": [
     "Ob",
     "Qanq",
     "Lena",
     "Volqa"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Kür çayının qidalanmasında hansı mənbə üstündür?",
    "opts": [
     "Qar suları",
     "Buzlaq suları",
     "Yağış suları",
     "Yeraltı sular"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Araz çayının qidalanmasında hansı mənbə üstündür?",
    "opts": [
     "Buzlaq suları",
     "Yeraltı sular",
     "Yağış suları",
     "Qar suları"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Azərbaycanda yayda quruyan çaylar əsasən nə ilə qidalanır?",
    "opts": [
     "Buzlaq suları ilə",
     "Artezian suları ilə",
     "Göl suları ilə",
     "Yağış suları ilə"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Qidasında yeraltı suların payı ən yüksək olan çay hansıdır?",
    "opts": [
     "Həkəri",
     "Qanıxçay",
     "Tərtərçay",
     "Türyançay"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Əsas çay və qollarının uzunluqları cəmi 1400 km, hövzə sahəsi 800 km²-dir. Çay şəbəkəsinin sıxlığı neçədir?",
    "opts": [
     "600 km/km²",
     "2,2 km/km²",
     "1,75 km/km²",
     "0,57 km/km²"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Alt bataqlıqlar haqqında hansı fikir doğrudur?",
    "opts": [
     "Torf qatı olmur",
     "Yalnız yağıntı ilə qidalanır",
     "Suayırıcılarda yerləşir",
     "Qurudulub əkinə yararlı edilə bilər"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Xəzərdə duzluluq hansı istiqamətdə artır?",
    "opts": [
     "Sahildən dibə doğru yox olur",
     "Şimaldan cənuba",
     "Cənubdan şimala",
     "Qərbdən mərkəzə"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Beton örtüksüz kanallardan sızan sular hansı problemi yaradır?",
    "opts": [
     "Yarğanların quruması",
     "Zəlzələlərin artması",
     "Şoranlaşma və bataqlaşma",
     "Qar xəttinin enməsi"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Qar xəttinin hündürlüyünün coğrafi enliyə görə dəyişməsinin səbəbi nədir?",
    "opts": [
     "Süxurların yaşının fərqlənməsi",
     "Yerin maqnit sahəsinin olması",
     "Meridianların uzunluğunun eyniliyi",
     "İqlimin enlikdən asılı olması"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Dənizdə üzən nəhəng buz parçaları necə yaranır?",
    "opts": [
     "Örtük buzlağının kənarı qırılır",
     "Dəniz dibində torf toplanır",
     "Dağ çayları tamamilə donur",
     "Yağış damcıları buzlayır"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Böyük artezian hövzələrindən biri haradadır?",
    "opts": [
     "Avstraliyada",
     "Kubada",
     "İslandiyada",
     "Yaponiyada"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq10-5-cetin": {
  "id": "ksq10-5-cetin",
  "code": "KSQ 5",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 5 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Quru suları – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 5,
  "questions": [
   {
    "q": "Çayın mənbəyi 3500 m, mənsəbi 740 m hündürlükdədir, uzunluğu 1200 km-dir. Orta meyillilik neçədir?",
    "opts": [
     "2,3 m/km",
     "3,5 m/km",
     "0,6 m/km",
     "23 m/km"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Uzunluğu 2000 km olan çayın mənbəyi 3200 m, mənsəbi 200 m hündürlükdədir. Meyilliliyi neçədir?",
    "opts": [
     "15 m/km",
     "1,5 m/km",
     "1,6 m/km",
     "0,67 m/km"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "1 : 15 000 000 miqyaslı xəritədə çayın uzunluğu 4 sm-dir. Onun düşməsi 900 m olarsa, meyilliliyi neçədir?",
    "opts": [
     "2,25 m/km",
     "15 m/km",
     "0,67 m/km",
     "1,5 m/km"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Çayın orta su sərfi 200 m³/san, ildə 31,5 · 10⁶ saniyə var. İllik axım nə qədərdir?",
    "opts": [
     "6,3 km³",
     "1,58 km³",
     "63 km³",
     "0,63 km³"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Mənsəbinə yaxın güclü qabarma və dəniz cərəyanları olan çayda hansı forma gözlənilir?",
    "opts": [
     "Gətirmə konusu",
     "Estuari",
     "Qollu delta",
     "Axmaz göl"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Su anbarı tikilməsi çayın hidroqrafını necə dəyişər?",
    "opts": [
     "Azsulu dövrdə çay mütləq quruyar",
     "Daşqınlar daha da kəskinləşər",
     "Səviyyə tərəddüdü azalar",
     "Qidalanma mənbəyi buzlağa çevrilər"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Arid ərazidə suvarılan ovalıqda qrunt suları qalxır. Ən məqsədəuyğun tədbir hansıdır?",
    "opts": [
     "Suvarma normasının artırılması",
     "Kollektor-drenaj şəbəkəsinin qurulması",
     "Yeni su anbarlarının ovalıqda tikilməsi",
     "Kanalların betonsuz genişləndirilməsi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Qrunt suları ilə layarası suları fərqləndirən əsas cəhət hansıdır?",
    "opts": [
     "Layarası su iki suyadavamlı lay arasındadır",
     "Qrunt suyu həmişə daha dərindədir",
     "Layarası su yalnız buxardan yaranır",
     "Qrunt suyu çirklənməyə məruz qalmır"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Xəzər səviyyəsinin kəskin enməsinin iqtisadi nəticəsi hansı ola bilər?",
    "opts": [
     "Sahilboyu bataqlıqların genişlənməsi",
     "Volqanın suyunun duzlaşması",
     "Limanlarda gəmiçiliyin çətinləşməsi",
     "Sahil yaşayış məntəqələrini su basması"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Xəzərin ekoloji problemlərinin həllinin yalnız birgə mümkün olmasının əsas səbəbi nədir?",
    "opts": [
     "Göldə balıq ehtiyatı yoxdur",
     "Volqa Azərbaycandan axır",
     "Xəzər Dünya okeanının körfəzidir",
     "Qapalı hövzə bir neçə dövlətə sahildir"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Bataqlığın yaranma mərhələlərinin düzgün ardıcıllığı hansıdır?",
    "opts": [
     "Torf – durğun su – mamır yayılması",
     "Durğun su – mamır yayılması – torf",
     "Torf – buzlaşma – durğun su",
     "Mamır yayılması – torf – çayın yaranması"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Su ehtiyatı məhdud, əhalisi artan ölkə üçün hansı tədbir suya tələbatı ödəməklə tükənməni azaldar?",
    "opts": [
     "Təkrar istifadə və qənaətli suvarma",
     "Açıq torpaq kanallarının çoxaldılması",
     "Çirkab suların çaylara axıdılması",
     "Qrunt sularının limitsiz çıxarılması"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Kür çayında qar suları 52%, yeraltı sular 30%-dir. Yağış sularının payı neçədir?",
    "opts": [
     "16%",
     "28%",
     "22%",
     "18%"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Sel təhlükəsi hansı ərazidə daha yüksəkdir?",
    "opts": [
     "Qədim platforma düzənliyində qışda",
     "Hamar ovalıqda uzunmüddətli quraqlıqda",
     "Sıx meşəli yamacda zəif çiskində",
     "Seyrək bitkili dik yamacda güclü leysanda"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Volqanın axımı bir neçə il ardıcıl azalarsa, Xəzərdə ilk gözlənilən dəyişiklik hansıdır?",
    "opts": [
     "Şimalda duzluluğun azalması",
     "Gölün okeanla birləşməsi",
     "Səviyyənin enməsi",
     "Sahilin su altında qalması"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Bazardüzü buzlaqları əriyib yox olsa, oradan qidalanan çaylarda nə gözlənilər?",
    "opts": [
     "Eroziya bazisinin kəskin qalxması",
     "Delta sahəsinin sürətlə böyüməsi",
     "Yay sululuğunun azalması",
     "Qışda daşqınların daimiləşməsi"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq10-6-asan": {
  "id": "ksq10-6-asan",
  "code": "KSQ 6",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 6 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Coğrafi təbəqə – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 6,
  "questions": [
   {
    "q": "Coğrafi təbəqənin orta qalınlığı təqribən nə qədərdir?",
    "opts": [
     "5–10 km",
     "500–550 km",
     "50–55 km",
     "2900 km"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Coğrafi təbəqə komponentlərinin qarşılıqlı təsiri və bir-birindən asılılığı hansı qanunauyğunluqdur?",
    "opts": [
     "Ritmiklik",
     "Zonallıq",
     "Bütövlük",
     "Azonallıq"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Hadisə və proseslərin müəyyən zamandan bir nizamlı təkrarlanması necə adlanır?",
    "opts": [
     "Bütövlük",
     "Azonallıq",
     "Antropogenlik",
     "Ritmiklik"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Sutkalıq ritmlər Yerin hansı hərəkəti ilə bağlıdır?",
    "opts": [
     "Litosfer tavaları üzrə",
     "Öz oxu ətrafında",
     "Günəş ətrafında",
     "Qalaktika mərkəzi ətrafında"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Coğrafi enlikdən asılı olaraq dəyişən amillər necə adlanır?",
    "opts": [
     "Zonal amillər",
     "Tektonik amillər",
     "Daxili amillər",
     "Azonal amillər"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Nadir və nəsli kəsilməkdə olan canlılar haqqında rəsmi dövlət sənədi hansıdır?",
    "opts": [
     "Yaşıl sənəd",
     "Qırmızı kitab",
     "Ağ kitab",
     "Kadastr xəritəsi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Hirkan Milli Parkı harada yerləşir?",
    "opts": [
     "Abşeron yarımadasında",
     "Murovdağın yamacında",
     "Ceyrançöldə",
     "Talış dağlarının ətəklərində"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Kiçik Qafqaz vilayətinin ən yüksək zirvəsi hansıdır?",
    "opts": [
     "Kəpəz",
     "Gamışdağ",
     "Kömürköy",
     "Bazardüzü"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Azərbaycanda neçə fiziki-coğrafi vilayət ayrılır?",
    "opts": [
     "8",
     "12",
     "3",
     "5"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Azərbaycanda ən çox yağıntı hansı vilayətdə müşahidə edilir?",
    "opts": [
     "Lənkəran",
     "Kür dağarası çökəkliyi",
     "Orta Araz",
     "Kiçik Qafqaz"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "“Mineral suların muzeyi” adlandırılan vilayət hansıdır?",
    "opts": [
     "Lənkəran",
     "Orta Araz (Naxçıvan)",
     "Böyük Qafqaz",
     "Kür dağarası çökəkliyi"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Coğrafi təbəqənin antropogen (müasir) mərhələsi nə vaxtdan başlayır?",
    "opts": [
     "500 il əvvəldən",
     "3 milyard il əvvəldən",
     "40 min il əvvəldən",
     "580 milyon il əvvəldən"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Akademik H.Əliyev adına Zəngəzur Milli Parkı hansı ərazidədir?",
    "opts": [
     "Qubada",
     "Lənkəranda",
     "Naxçıvanda",
     "Şirvanda"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Aşağıdakılardan hansı azonal amildir?",
    "opts": [
     "Relyef",
     "Torpaq",
     "İqlim",
     "Bitki örtüyü"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Aşağıdakılardan hansı zonal amildir?",
    "opts": [
     "Torpaq",
     "Relyef forması",
     "Süxurların yaşı",
     "Tektonik quruluş"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Göygöl hansı landşaft qurşağında yerləşir?",
    "opts": [
     "Dağ-tundra",
     "Subnival",
     "Yarımsəhra",
     "Meşə"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "ksq10-6-orta": {
  "id": "ksq10-6-orta",
  "code": "KSQ 6",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 6 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Coğrafi təbəqə – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 6,
  "questions": [
   {
    "q": "Meşə qırıldıqdan sonra torpağın yuyulması və çayların rejiminin dəyişməsi hansı qanunauyğunluğu göstərir?",
    "opts": [
     "Enlik zonallığını",
     "Ritmikliyi",
     "Bütövlüyü",
     "Yüksəklik qurşaqlılığını"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "İlin fəsillərinin bir-birini əvəz etməsi ilə bağlı təbiət dəyişiklikləri hansıdır?",
    "opts": [
     "Azonallıq",
     "İllik ritm",
     "Geoloji mərhələ",
     "Sutkalıq ritm"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Komponentlər arasında qarşılıqlı asılılıq əsasən nəyin nəticəsində yaranır?",
    "opts": [
     "Maddələr dövranının",
     "Maqnit meyilliliyinin",
     "Xəritə proyeksiyasının",
     "Saat qurşaqlarının"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Coğrafi təbəqənin biogen mərhələsində atmosferin qaz tərkibinin dəyişməsinə əsas səbəb nə olub?",
    "opts": [
     "Platformaların yaranması",
     "İnsanın sənaye fəaliyyəti",
     "Bitki örtüyünün inkişafı",
     "Buzlaqların əriməsi"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "İnsan fəaliyyəti nəticəsində ekoloji problemlərin yarandığı mərhələ hansıdır?",
    "opts": [
     "Antropogen",
     "Biogenəqədərki",
     "Biogen",
     "Kriptozoy"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Kür dağarası çökəkliyinin əsas iqlim tipi hansıdır?",
    "opts": [
     "Yarımsəhra və quru çöl",
     "Bol yağıntılı soyuq",
     "Dağ-tundra",
     "Rütubətli tropik"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Kür dağarası çökəkliyinin hansı hissəsində qışı quraq keçən mülayim-isti iqlim hakimdir?",
    "opts": [
     "Qanıx–Əyriçay vadisində",
     "Şirvan düzündə",
     "Ceyrançöldə",
     "Muğan düzündə"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Kiçik Qafqazın vulkanik yaylasından axan Tərtər və Həkəri çayları əsasən nə ilə qidalanır?",
    "opts": [
     "Yalnız yağışla",
     "Kanal suları ilə",
     "Buzlaq suları ilə",
     "Yeraltı sularla"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Böyük Qafqazın cənub və cənub-şərq yamacı neçə ballıq zəlzələ zonasına aiddir?",
    "opts": [
     "3–4",
     "8–9",
     "1–2",
     "11–12"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Talış dağlarında süxurlar əsasən hansı mənşəlidir?",
    "opts": [
     "Müasir dəniz qumları",
     "Paleogenin vulkanik süxurları",
     "Antropogenin buzlaq çöküntüləri",
     "Proterozoyun qranitləri"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Azərbaycanda ən qədim süxurlar hansı vilayətdə aşkar edilib?",
    "opts": [
     "Böyük Qafqaz",
     "Kür çökəkliyi",
     "Lənkəran",
     "Orta Araz"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Ceyranların və su quşlarının qorunduğu Şirvan Milli Parkı hansı ərazidədir?",
    "opts": [
     "Samur-Dəvəçi ovalığında",
     "Talış dağlarında",
     "Qarabağ yaylasında",
     "Cənub-Şərqi Şirvan düzündə"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Lənkəran vilayətində ilin isti dövründə suvarma çətinliyinin səbəbi nədir?",
    "opts": [
     "Çayların buzlaqlarla qidalanması",
     "Ərazidə çayların olmaması",
     "Yağıntının çoxunun soyuq dövrdə düşməsi",
     "İl boyu yağıntının demək olar ki olmaması"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Fiziki-coğrafi rayonlaşdırmada hansı əlamət əsas götürülmür?",
    "opts": [
     "Relyef",
     "İnzibati sərhədlər",
     "İqlim",
     "Geoloji quruluş"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Naxçıvandakı Batabat və Qanlıgöl mənşəyinə görə hansı göllərdir?",
    "opts": [
     "Tektonik",
     "Buzlaq",
     "Uçqun",
     "Laqun"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Qida zənciri coğrafi təbəqənin hansı xüsusiyyətinə misaldır?",
    "opts": [
     "Azonallıq",
     "Ritmiklik",
     "Yüksəklik qurşaqlılığı",
     "Bütövlük"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "ksq10-6-cetin": {
  "id": "ksq10-6-cetin",
  "code": "KSQ 6",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 6 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Coğrafi təbəqə – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 6,
  "questions": [
   {
    "q": "Talış dağlarında ətəkdə meşə, yuxarıda quraq landşaftların olmasının səbəbi nədir?",
    "opts": [
     "Yuxarıda süxurların daha cavan olması",
     "Dənizdən uzaqda buzlaqların olması",
     "Hündürlüyə doğru temperaturun artması",
     "Hündürlüyə doğru yağıntının azalması"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Coğrafi təbəqənin qanunauyğunluqları üzrə hansı uyğunluq düzgündür?",
    "opts": [
     "Bataqlığın qurudulması ilə quşların azalması – bütövlük",
     "Enlik üzrə torpaqların dəyişməsi – ritmiklik",
     "Süxur tərkibinin fərqi – zonallıq",
     "Gecə-gündüzün əvəzlənməsi – azonallıq"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Ekvatordan qütblərə doğru təbii zonaların əvəzlənməsinin əsas səbəbi nədir?",
    "opts": [
     "Maqnit anomaliyalarının yayılması",
     "Günəş istiliyinin qeyri-bərabər paylanması",
     "Daxili qüvvələrin təsiri",
     "Süxurların yaşının dəyişməsi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Eyni enlikdə yerləşən iki ərazinin landşaftı kəskin fərqlidir. Ən ehtimallı izah hansıdır?",
    "opts": [
     "Azonal amillərin təsiri",
     "Coğrafi enliyin fərqi",
     "Tarix dəyişmə xətti",
     "Sutkalıq ritm"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Böyük Qafqazda Xəzər sahilindən Bazardüzüyə qalxanda landşaftların dəyişməsi nə adlanır?",
    "opts": [
     "Enlik zonallığı",
     "Meridional zonallıq",
     "Yüksəklik qurşaqlılığı",
     "İllik ritmiklik"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Hansı yataq – vilayət – istifadə məntiqi düzgündür?",
    "opts": [
     "Torf – Gamışdağ – tikinti",
     "Neft – Talış zirvələri – yanacaq",
     "Mineral sular – Orta Araz – müalicə turizmi",
     "Buzlaqlar – Kür çökəkliyi – enerji"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Qanıx–Əyriçay – Acınohur–Ceyrançöl xətti üzrə landşaft necə dəyişər?",
    "opts": [
     "Rütubətli meşələrdən quraq çöllərə",
     "Yarımsəhradan ekvatorial meşəyə",
     "Buzlaqlardan tundraya",
     "Quraq çöldən daimi qarlığa"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Yayı quraq, çayları palçıqlı sel yaradan, mineral suları bol vilayət hansıdır?",
    "opts": [
     "Kür dağarası çökəkliyi",
     "Lənkəran",
     "Antarktida",
     "Orta Araz"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Ərazinin 60%-dən çoxunun 1000 m-dən yüksəkdə yerləşdiyi vilayət hansıdır?",
    "opts": [
     "Orta Araz",
     "Abşeron",
     "Lənkəran",
     "Kür çökəkliyi"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Kür dağarası çökəkliyində su anbarları və kanalların tikilməsinin əsas səbəbi nədir?",
    "opts": [
     "Buzlaqların geniş yayılması",
     "Ərazidə artıq rütubətin toplanması",
     "Quraq iqlimdə suvarmaya ehtiyac",
     "Dağ-tundra landşaftının qorunması"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Gamışdağ (3724 m) Kömürköydən (2493 m) neçə metr hündürdür?",
    "opts": [
     "1021 m",
     "1131 m",
     "1331 m",
     "1231 m"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Tuqay meşələrini qorumaq üçün yasaqlıqlar əsasən harada yaradılmalıdır?",
    "opts": [
     "Abşeron şorsularında",
     "Kür çayı boyunca",
     "Murovdağ zirvəsində",
     "Bazardüzü yamacında"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Bütövlük qanununa əsaslanan təbiətdən istifadə prinsipi hansıdır?",
    "opts": [
     "Təsiri yalnız inzibati sərhəddə ölçmək",
     "Yalnız bir komponenti ayrıca nəzərə almaq",
     "Nəticələri tikintidən sonra yoxlamamaq",
     "Layihənin bütün komponentlərə təsirini qiymətləndirmək"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Lənkəranda 400–1800 mm illik yağıntının 80%-i soyuq dövrdə düşür. 1500 mm yağıntılı yerdə bu nə qədərdir?",
    "opts": [
     "800 mm",
     "1200 mm",
     "1420 mm",
     "300 mm"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Hansı zəncirdə zonal komponentin dəyişməsi düzgün göstərilib?",
    "opts": [
     "Temperatur azalır – buxarlanma artır – səhra yaranır",
     "Yağıntı azalır – bitki seyrəlir – torpaqda humus azalır",
     "Bitki azalır – eroziya zəifləyir – humus çoxalır",
     "Yağıntı azalır – meşə sıxlaşır – bataqlıq genişlənir"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Azərbaycanda nisbətən kiçik ərazidə zəngin bioloji müxtəlifliyin olmasının əsas səbəbi nədir?",
    "opts": [
     "İqlimin hər yerdə rütubətli olması",
     "Bütün ölkədə eyni torpağın yayılması",
     "Relyef və iqlimin müxtəlifliyi",
     "Ərazinin tam düzənlik olması"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq10-7-asan": {
  "id": "ksq10-7-asan",
  "code": "KSQ 7",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 7 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Dünya əhalisi – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 7,
  "questions": [
   {
    "q": "2022-ci ildə Yer kürəsində əhalinin orta sıxlığı 1 km²-də neçə nəfər olub?",
    "opts": [
     "15",
     "117",
     "59",
     "250"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Əhalinin yerləşməsinin əsas göstəricisi hansıdır?",
    "opts": [
     "Saat qurşağı",
     "Əhali sıxlığı",
     "Orta ömür uzunluğu",
     "İxracın həcmi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Dünya əhalisinin əksəriyyəti hansı yarımkürədə yaşayır?",
    "opts": [
     "Cənub və Qərb",
     "Şimal və Şərq",
     "Şimal və Qərb",
     "Cənub və Şərq"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Mərkəzdə iri şəhər, ətrafında peyk şəhərlər olan kompakt məskunlaşma necə adlanır?",
    "opts": [
     "Fazenda",
     "Aqlomerasiya",
     "Meqalopolis",
     "Suburbanizasiya"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Şəhər aqlomerasiyalarının qovuşması ilə yaranan iri məskunlaşma forması necə adlanır?",
    "opts": [
     "Meqalopolis",
     "Peyk şəhər",
     "Ranço",
     "Favela"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Əhalinin şəhər mərkəzindən kənarlara və kəndlərə köçməsi necə adlanır?",
    "opts": [
     "Yalançı urbanizasiya",
     "Aqlomerasiya",
     "Deportasiya",
     "Suburbanizasiya"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Latın Amerikasında əlverişsiz şəraitli kasıb şəhər rayonları necə adlanır?",
    "opts": [
     "Gecəqondu",
     "Bidonvil",
     "Favela",
     "Ranço"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Dünyanın ən iri şəhər aqlomerasiyası hansıdır?",
    "opts": [
     "Nyu-York",
     "Tokio",
     "San-Paulu",
     "Mexiko"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Aqlomerasiyalarda havanın çirklənməsindən yaranan tüstü dumanı necə adlanır?",
    "opts": [
     "Smerç",
     "Samum",
     "Sirokko",
     "Smoq"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Azərbaycanda əhalinin orta sıxlığı 1 km²-də neçə nəfərdir?",
    "opts": [
     "59",
     "1075",
     "227",
     "117"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Azərbaycanda əhali sıxlığı ən çox harada müşahidə edilir?",
    "opts": [
     "Naxçıvan dağlarında",
     "Ceyrançöldə",
     "Yüksək dağlıqda",
     "Abşeron yarımadasında"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Azərbaycanda “uzunömürlülər diyarı” adlandırılan vilayət hansıdır?",
    "opts": [
     "Lənkəran",
     "Şirvan",
     "Quba-Xaçmaz",
     "Abşeron"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "1900-cü ildə Azərbaycanda əhalinin sayı təqribən nə qədər olub?",
    "opts": [
     "5 milyon",
     "500 min",
     "2 milyon",
     "8 milyon"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Azərbaycan əhalisinin neçə faizi düzən və 500 m-ə qədər hündürlükdə yaşayır?",
    "opts": [
     "91%",
     "43%",
     "76%",
     "23%"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Tokaydo meqalopolisi hansı ölkədədir?",
    "opts": [
     "Yaponiyada",
     "ABŞ-da",
     "Braziliyada",
     "İngiltərədə"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "2020-ci ildə ÜST hansı xəstəliklə bağlı pandemiya elan edib?",
    "opts": [
     "Koronavirus",
     "Çiçək",
     "Malyariya",
     "Vəba"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq10-7-orta": {
  "id": "ksq10-7-orta",
  "code": "KSQ 7",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 7 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Dünya əhalisi – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 7,
  "questions": [
   {
    "q": "Aşağıdakılardan hansı əhali sıxlığı yüksək olan ölkədir?",
    "opts": [
     "Avstraliya",
     "Banqladeş",
     "Monqolustan",
     "Kanada"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Avstraliya əhalisinin 91%-i ərazinin neçə faizində cəmlənib?",
    "opts": [
     "1%",
     "10%",
     "75%",
     "45%"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Dünya əhalisinin təqribən 80%-i okean səviyyəsindən hansı hündürlüyə qədər yaşayır?",
    "opts": [
     "50 m",
     "2000 m",
     "3000 m",
     "500 m"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Əhalinin ekvatorial meşələrdə seyrək məskunlaşmasının səbəbi nədir?",
    "opts": [
     "Daimi donuşluq",
     "İfrat rütubətlənmə",
     "Orta illik temperaturun aşağı olması",
     "Rütubət çatışmazlığı"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Yaponiyada yaşayış məntəqəsinin şəhər sayılması üçün əhali sayı neçədən çox olmalıdır?",
    "opts": [
     "1000",
     "30 min",
     "5000",
     "200"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Qərbi Avropadakı iki meqalopolis birlikdə necə adlandırılır?",
    "opts": [
     "“Göy banan”",
     "“Yaşıl qurşaq”",
     "“Qızıl üçbucaq”",
     "“Ağ zolaq”"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Kəndlilərin iş yerlərindən artıq sayda şəhər ətrafına axını necə adlanır?",
    "opts": [
     "Reurbanizasiya",
     "Suburbanizasiya",
     "Yalançı urbanizasiya",
     "Meqalopolisləşmə"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "ABŞ-dakı meqalopolislərdən biri hansıdır?",
    "opts": [
     "Bos-Vaş",
     "Tokaydo",
     "Reynboyu",
     "Parana"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Yüksək əhali sıxlığının sosial-psixoloji fəsadı hansıdır?",
    "opts": [
     "Cinayətkarlığın artması",
     "Boş torpaqların çoxalması",
     "İşçi qüvvəsinin yox olması",
     "Şəhərlərin boşalması"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Əhalinin sürətli təbii artımı ilə bağlı problemin həll yollarına aid olmayan hansıdır?",
    "opts": [
     "Tibbi maarifləndirmə",
     "Azuşaqlı ailələrin təbliği",
     "Nikah yaşının aşağı salınması",
     "Ailə planlaşdırılması"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Sahəsi 86,6 min km², əhalisi 10 mln 153 min olan Azərbaycanda orta sıxlıq təqribən neçədir?",
    "opts": [
     "85 nəf./km²",
     "171 nəf./km²",
     "11 nəf./km²",
     "117 nəf./km²"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Qusarın sahəsi 1489 km², əhalisi 99 700 nəfərdir. Sıxlıq təqribən neçədir?",
    "opts": [
     "67 nəf./km²",
     "670 nəf./km²",
     "15 nəf./km²",
     "149 nəf./km²"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Azərbaycanda əhalinin neçə faizi Bakı aqlomerasiyasının payına düşür (təqribən)?",
    "opts": [
     "5%",
     "76%",
     "53%",
     "23%-ə qədər"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Azərbaycanın əhalisinin sayına görə ən böyük şəhərlər sırasına aid olan hansıdır?",
    "opts": [
     "Şəki",
     "Quba",
     "Lənkəran",
     "Sumqayıt"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Milyonçu şəhərlərin çoxu harada yerləşir?",
    "opts": [
     "Okeaniyanın ada dövlətlərində",
     "Antarktida sahillərində",
     "İnkişaf etməkdə olan Asiya ölkələrində",
     "Şimali Avropada"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Şəhərlər qurunun cəmi 2–3%-ni tutsa da, onların payına nə düşür?",
    "opts": [
     "Şirin suyun mənbələrinin çoxu",
     "Meşə ehtiyatlarının yarısı",
     "Əhali və istehsalın yarıdan çoxu",
     "Əkin sahələrinin hamısı"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq10-7-cetin": {
  "id": "ksq10-7-cetin",
  "code": "KSQ 7",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 7 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Dünya əhalisi – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 7,
  "questions": [
   {
    "q": "Çinin əhalisi 1447 mln, urbanizasiya 60,3%-dir. Şəhər əhalisi təqribən nə qədərdir?",
    "opts": [
     "873 mln",
     "603 mln",
     "1087 mln",
     "574 mln"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Hindistanda əhali 1399 mln, urbanizasiya 34,5%-dir. Kənd əhalisi təqribən nə qədərdir?",
    "opts": [
     "483 mln",
     "345 mln",
     "1054 mln",
     "916 mln"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "ABŞ-da əhali 334 mln, urbanizasiya 82,5%-dir; İndoneziyada 277 mln və 56%. Şəhər əhalisinin fərqi təqribən nə qədərdir?",
    "opts": [
     "27 mln",
     "120 mln",
     "220 mln",
     "57 mln"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Urbanizasiya səviyyəsi aşağı, lakin şəhər əhalisi çox sürətlə artan ölkə hansı qrupa daha uyğundur?",
    "opts": [
     "İnkişaf etməkdə olan",
     "Əhalisi qocalan Avropa",
     "Yüksək inkişaf etmiş",
     "Əhalisi azalan postsənaye"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Azərbaycanda şəhərlilər əhalinin 53%-i, Bakıda isə şəhər əhalisinin 43%-i yaşayır. Bakının ümumi əhalidəki payı təqribən neçədir?",
    "opts": [
     "81%",
     "23%",
     "43%",
     "10%"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "10 mln 153 min əhalinin 53%-i şəhərlidirsə, kənd əhalisi təqribən nə qədərdir?",
    "opts": [
     "4,8 mln",
     "3,2 mln",
     "5,4 mln",
     "6,1 mln"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "A ölkəsi: 30 mln nəfər, 600 min km²; B ölkəsi: 9 mln nəfər, 45 min km². Hansı fikir doğrudur?",
    "opts": [
     "B-nin sıxlığı 50 nəf./km²-dir",
     "A-nın sıxlığı B-dən 3 dəfə çoxdur",
     "Sıxlıqlar bərabərdir",
     "B-nin sıxlığı A-dan 4 dəfə çoxdur"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Ölkənin orta sıxlığı 20 nəf./km², lakin əhalinin 90%-i sahilin 10%-lik zolağındadır. Zolaqda sıxlıq nə qədərdir?",
    "opts": [
     "200 nəf./km²",
     "90 nəf./km²",
     "180 nəf./km²",
     "18 nəf./km²"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Bakıya əhali axınını azaltmaq üçün ən məqsədəuyğun tədbir hansıdır?",
    "opts": [
     "Yeni zavodları yalnız Bakıda tikmək",
     "Kənd infrastrukturunu ixtisar etmək",
     "Sənayeni Abşeronda cəmləmək",
     "Regionlarda iş yerləri yaratmaq"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "İri şəhərlərdə torpaq çatışmazlığı problemini azaltmaq üçün dərslikdə göstərilən tədbir hansıdır?",
    "opts": [
     "Gecəqonduların genişləndirilməsi",
     "Sənayenin mərkəzdə artırılması",
     "Göydələnlərin tikilməsi",
     "Parkların ləğv edilməsi"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "İnkişaf etmiş və inkişaf etməkdə olan ölkələrdə əhalinin şəhər ətrafında artması niyə fərqli hadisədir?",
    "opts": [
     "İkincidə əhali şəhərdən kəndə qaçır",
     "Hər ikisində yalnız kənd təsərrüfatı əsasdır",
     "Birincidə aclıq, ikincidə ekologiya əsasdır",
     "Birincidə rahatlıq, ikincidə iş axtarışı əsasdır"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Milyardlarla ton tullantı və nəqliyyat sıxlığı olan aqlomerasiyada ekoloji yükü nə azaldar?",
    "opts": [
     "Çirkab suların süzülmədən axıdılması",
     "Fərdi avtomobillərin artırılması",
     "İctimai nəqliyyat və tullantı emalı",
     "Yaşıllıqların tikintiyə verilməsi"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Gənc əhalinin payı sürətlə artan ölkədə hansı problem daha çox gözlənilir?",
    "opts": [
     "Pensiyaçıların üstünlük təşkil etməsi",
     "İşsizliyin artması",
     "Məktəblərin boş qalması",
     "İşçi qüvvəsinin kəskin çatışmazlığı"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Hansı ərazidə əhalinin zəif məskunlaşmasının səbəbi yanlış verilib?",
    "opts": [
     "Yüksək dağlıq – sərt relyef və iqlim",
     "Tropik səhra – ifrat rütubət",
     "Qütbətrafı – aşağı temperatur",
     "Ekvatorial meşə – ifrat rütubət"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Banqladeşin yüksək sıxlığı ilə Avstraliyanın aşağı sıxlığını müqayisədə hansı nəticə düzgündür?",
    "opts": [
     "Əhalisi az ölkədə şəhər olmur",
     "Sıxlıq yalnız ölkənin uzunluğundan asılıdır",
     "Sıxlıq əhali və ərazinin nisbətindən asılıdır",
     "Ərazisi böyük ölkə həmişə sıx olur"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Kanadada 1000, ABŞ-da 2500, Hindistanda 5000 nəfərlik hədd şəhər üçündür. 3000 nəfərlik məntəqə harada şəhər sayılmaz?",
    "opts": [
     "Hindistanda",
     "ABŞ-da",
     "Kanadada",
     "Heç birində sayılmaz"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq10-8-asan": {
  "id": "ksq10-8-asan",
  "code": "KSQ 8",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 8 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Siyasi münasibətlər – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 8,
  "questions": [
   {
    "q": "Dünyanın siyasi xəritəsinin formalaşmasında neçə əsas mərhələ ayrılır?",
    "opts": [
     "4",
     "2",
     "9",
     "6"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Ölkənin digər ölkə və coğrafi obyektlərə nəzərən vəziyyəti necə adlanır?",
    "opts": [
     "Dövlət quruluşu",
     "Coğrafi mövqe",
     "İqtisadi zona",
     "Neytral ərazi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Qlobal miqyasda siyasi-coğrafi mövqe necə adlanır?",
    "opts": [
     "Fiziki mövqe",
     "Mezo mövqe",
     "Geosiyasi mövqe",
     "Mikro mövqe"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Dövlətin su sərhədi sahildən neçə dəniz mili məsafədə qəbul olunur?",
    "opts": [
     "3",
     "200",
     "12",
     "500"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Sahildən 200 milədək olan su akvatoriyası necə adlanır?",
    "opts": [
     "Sərhəd zolağı",
     "İqtisadi zona",
     "Neytral sular",
     "Daxili dəniz"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "1 dəniz mili neçə metrdir?",
    "opts": [
     "1000 m",
     "1852 m",
     "1609 m",
     "2500 m"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "SSRİ hansı ildə dağılıb?",
    "opts": [
     "2000-ci ildə",
     "1945-ci ildə",
     "1985-ci ildə",
     "1991-ci ildə"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "SSRİ-nin yerində neçə müstəqil dövlət yaranıb?",
    "opts": [
     "15",
     "27",
     "12",
     "9"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "SSRİ-nin tərkibindən çıxan ölkələrin çoxu hansı təşkilatda birləşib?",
    "opts": [
     "MDB",
     "ASEAN",
     "Aİ",
     "OPEK"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Ölkənin qonşu ölkələrə nəzərən mövqeyi hansıdır?",
    "opts": [
     "Makro mövqe",
     "Mikro mövqe",
     "Mezo mövqe",
     "Fiziki mövqe"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Vətən müharibəsi neçə gün davam edib?",
    "opts": [
     "44 gün",
     "100 gün",
     "1 il",
     "30 gün"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Vətən müharibəsi hansı tarixdə başlayıb?",
    "opts": [
     "20 sentyabr 1994",
     "25 oktyabr 2019",
     "10 noyabr 2020",
     "27 sentyabr 2020"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "“Əsrin müqaviləsi” hansı ildə bağlanıb?",
    "opts": [
     "2020",
     "1991",
     "1994",
     "2001"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Siyasi xəritənin Yeni dövrü hansı hadisələrlə başlayır?",
    "opts": [
     "II Dünya müharibəsi ilə",
     "SSRİ-nin dağılması ilə",
     "Sənaye robotlarının yaranması ilə",
     "Böyük Coğrafi kəşflərlə"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Azərbaycan hansı iki qitənin qovşağında yerləşir?",
    "opts": [
     "Asiya və Afrika",
     "Asiya və Amerika",
     "Avropa və Asiya",
     "Avropa və Afrika"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "2019-cu ildə Bakıda XVIII sammiti keçirilən hərəkat hansıdır?",
    "opts": [
     "Olimpiya Hərəkatı",
     "Yaşıllar Hərəkatı",
     "Qırmızı Xaç Hərəkatı",
     "Qoşulmama Hərəkatı"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "ksq10-8-orta": {
  "id": "ksq10-8-orta",
  "code": "KSQ 8",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 8 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Siyasi münasibətlər – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 8,
  "questions": [
   {
    "q": "Ölkənin regiondakı mövqeyi hansı səviyyəyə aiddir?",
    "opts": [
     "Qlobal mövqe",
     "Makro mövqe",
     "Mikro mövqe",
     "Mezo mövqe"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Ölkənin dünyadakı iqtisadi və siyasi mərkəzlərə nəzərən mövqeyi hansıdır?",
    "opts": [
     "Sərhəd mövqeyi",
     "Mezo mövqe",
     "Makro mövqe",
     "Mikro mövqe"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Ölkənin materik, okean, dağ və düzənliklərə nəzərən mövqeyi necə adlanır?",
    "opts": [
     "Fiziki-coğrafi mövqe",
     "Siyasi-coğrafi mövqe",
     "İqtisadi-coğrafi mövqe",
     "Geosiyasi mövqe"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "İqtisadi zonadakı təbii ehtiyatlar kimin ixtiyarındadır?",
    "opts": [
     "Yalnız sahilyanı dövlətin",
     "Bütün dəniz dövlətlərinin",
     "Yalnız ada dövlətlərinin",
     "İlk gələn gəminin"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Aşağıdakılardan hansı bütün dövlətlərə açıq neytral sular sayılır?",
    "opts": [
     "Liman akvatoriyası",
     "200 mildən kənardakı sular",
     "12 mil daxilindəki sular",
     "Ölkənin daxili gölləri"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Formal müstəqil olub güclü xarici dövlətin diktəsi ilə idarə olunan hökumət necə adlanır?",
    "opts": [
     "Federativ hökumət",
     "Marionet hökumət",
     "Neytral dövlət",
     "Müvəqqəti parlament"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Ölkələri hissələrə bölmək siyasəti necə adlanır?",
    "opts": [
     "Separatizm",
     "Qloballaşma",
     "Neytrallıq",
     "İnteqrasiya"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Sahəsinin ölçüsünə görə ölkələrin təsnifatı hansıdır?",
    "opts": [
     "İnkişaf etmiş və etməkdə olan",
     "Respublika və monarxiya",
     "Ada, yarımada, sahil",
     "İri, böyük, kiçik, mikro"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Torpaq qurutmaqla ərazisini böyüdən ölkələrdən biri hansıdır?",
    "opts": [
     "Monqolustan",
     "Niderland",
     "Boliviya",
     "Nepal"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "SSRİ və sosializm sisteminin dağılması hansı yarımmərhələyə aiddir?",
    "opts": [
     "1940–1960-cı illər",
     "1960–1980-ci illər",
     "1990-cı illərdən indiyə qədər",
     "I Dünya müharibəsi dövrü"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "I Dünya müharibəsi və Rusiyada oktyabr inqilabı ilk növbədə nəyə səbəb oldu?",
    "opts": [
     "Aİ-nin yaranmasına",
     "SSRİ-nin dağılmasına",
     "Antarktidanın bölünməsinə",
     "Avropada sərhədlərin dəyişməsinə"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Döyüş əməliyyatlarında dağlıq ərazidə maneəni əsasən nə yaradır?",
    "opts": [
     "Coğrafi uzunluq",
     "Xəritənin proyeksiyası",
     "Relyef xüsusiyyətləri",
     "Saat qurşaqları"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Qarabağ ərazisinə aid silsilə hansıdır?",
    "opts": [
     "Murovdağ",
     "Dərələyəz",
     "Baş Qafqaz",
     "Talış"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Azərbaycanın türk dövlətləri arasında əsas iqtisadi rolu necə səciyyələnir?",
    "opts": [
     "İkinci dərəcəli xammal idxalçısı",
     "Yalnız turist göndərən",
     "Təcrid olunmuş",
     "Əlaqələndirici"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Azad edilmiş ərazilərdə yaradılan sənaye parkı hansıdır?",
    "opts": [
     "Qəbələ Aqroparkı",
     "Ağdam Sənaye Parkı",
     "Sumqayıt Dəniz Parkı",
     "Naftalan Texnoparkı"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Aşağıdakılardan hansı materikdaxili ölkədir?",
    "opts": [
     "Yaponiya",
     "Madaqaskar",
     "Monqolustan",
     "İtaliya"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq10-8-cetin": {
  "id": "ksq10-8-cetin",
  "code": "KSQ 8",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 8 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Siyasi münasibətlər – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 8,
  "questions": [
   {
    "q": "Sahildən 150 mil məsafədə neft yatağı aşkar edilib. Onu istifadə etmək hüququ kimə məxsusdur?",
    "opts": [
     "Gəmisi ilk gələn ölkəyə",
     "Bütün dövlətlərə bərabər",
     "Sahilyanı dövlətə",
     "Qonşu materikdaxili ölkəyə"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Sahildən 120 mil məsafədən keçən xarici yük gəmisi haqqında hansı fikir doğrudur?",
    "opts": [
     "Gəmi dövlət sərhədini pozmuş sayılır",
     "İqtisadi zonada nəqliyyat məqsədli keçid sərbəstdir",
     "Zona yalnız sahil dövlətinin gəmilərinə açıqdır",
     "Gəmi oradan yalnız hava ilə keçə bilər"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Ölkənin 12 millik zolağının eni təqribən neçə kilometrdir?",
    "opts": [
     "370 km",
     "22 km",
     "12 km",
     "18 km"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "200 millik iqtisadi zonanın eni təqribən neçə kilometrdir?",
    "opts": [
     "520 km",
     "370 km",
     "320 km",
     "200 km"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "İsveçrə materikdaxili olsa da yüksək inkişaf edib. Bu nümunə hansı nəticəni əsaslandırır?",
    "opts": [
     "Materikdaxili ölkələr həmişə kasıb olur",
     "Geosiyasi mövqe inkişafa təsir etmir",
     "Yalnız ada ölkələri inkişaf edə bilər",
     "Dənizə çıxışın olmaması inkişafı tam müəyyən etmir"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Azərbaycanın İCM-ni yaxşılaşdıran amil hansıdır?",
    "opts": [
     "Beynəlxalq nəqliyyat dəhlizlərinin qovşağında olması",
     "Okeana birbaşa açıq çıxışının olması",
     "Ərazisinin tamamilə düzənlik olması",
     "Bütün qonşu ölkələrlə quru sərhədinin olmaması"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Mövqe səviyyələri üzrə Azərbaycan üçün hansı uyğunluq düzgündür?",
    "opts": [
     "Dünya mərkəzlərinə nəzərən mövqe – mikro",
     "Qonşulara nəzərən mövqe – makro",
     "Qafqazdakı mövqe – makro",
     "Gürcüstana nəzərən mövqe – mikro"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Siyasi xəritədə kəmiyyət dəyişikliyinə misal hansıdır?",
    "opts": [
     "Monarxiyanın respublikaya çevrilməsi",
     "Paytaxtın adının dəyişdirilməsi",
     "Ölkənin ittifaqdan suverenlik statusu alması",
     "Müharibə ilə ərazinin zəbt edilməsi"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Qarşıdakı illərdə siyasi xəritədə dövlətlərin sayının artmasına dərslikdə hansı səbəb göstərilir?",
    "opts": [
     "Xəritə miqyaslarının böyüməsi",
     "Materiklərin parçalanma sürəti",
     "Etnik prinsipli dövlət yaratma meyilləri",
     "Ölkələrin kütləvi birləşmə istəyi"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Vətən müharibəsində Şuşa əməliyyatının uğurunu hansı amil daha yaxşı izah edir?",
    "opts": [
     "Relyefin nəzərə alınması və gözlənilməz istiqamət",
     "Ərazinin tam meşəsiz və hamar olması",
     "Dəniz donanmasının sahildən dəstəyi",
     "Düzənlik ərazidə artilleriyanın üstünlüyü"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Ölkənin iqtisadi-coğrafi mövqeyini qiymətləndirərkən hansı amil daha əsasdır?",
    "opts": [
     "Xəritədə hansı rənglə göstərilməsi",
     "Bayrağındakı rənglərin sayı",
     "Ölkənin adının uzunluğu",
     "Bazarlara və nəqliyyat yollarına yaxınlıq"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Hansı ölkə cütünün hər ikisi ada dövlətidir?",
    "opts": [
     "Yaponiya və Madaqaskar",
     "Hindistan və Kuba",
     "İtaliya və Koreya",
     "İspaniya və İslandiya"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Hansı fikir müstəmləkəçiliyin siyasi xəritəyə təsirini düzgün əks etdirir?",
    "opts": [
     "Qədim dövrdə bütün koloniyalar müstəqil oldu",
     "Yeni dövrdə Avropa dövlətləri ərazilərini genişləndirdi",
     "Müstəmləkələr yalnız XX əsrin sonunda yarandı",
     "Kəşflər dövlətlərin ərazilərinə təsir etmədi"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Azərbaycanın Vətən müharibəsi zamanı mövqeyinin BMT-də müdafiəsinə hansı əlaqələr kömək etdi?",
    "opts": [
     "Qoşulmama Hərəkatı ölkələrinin dəstəyi",
     "OPEK-in neft kvotaları",
     "MERKOSUR-un iqtisadi bazarı",
     "ASEAN-ın hərbi öhdəlikləri"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Müharibədən əvvəlki hansı uzunmüddətli amil qələbənin iqtisadi bazasını gücləndirdi?",
    "opts": [
     "Dəmir yollarının sökülməsi",
     "Beynəlxalq əməkdaşlıqdan imtina",
     "1994-cü ildən neft müqavilələri ilə gəlirlərin artması",
     "Kənd əhalisinin sayının kəskin azaldılması"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Ölkənin sahil xəttindən 250 mil kənardakı balıq ehtiyatları barədə hansı fikir doğrudur?",
    "opts": [
     "İqtisadi zonanın daxilindədir",
     "Sahil dövlətinin ərazi sularındadır",
     "Neytral sulardadır",
     "Dövlətin daxili sularıdır"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq10-9-asan": {
  "id": "ksq10-9-asan",
  "code": "KSQ 9",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 9 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Elmi-texniki inqilab və iqtisadiyyat – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 9,
  "questions": [
   {
    "q": "XX əsrin ikinci yarısında elm və texnikada baş verən inqilabi sıçrayış necə adlanır?",
    "opts": [
     "Demoqrafik partlayış",
     "Yaşıl inqilab",
     "Sənaye çevrilişi",
     "Elmi-texniki inqilab"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "ETİ-nin bütün sahələri əhatə etməsi onun hansı əlamətidir?",
    "opts": [
     "Əmtəəlik",
     "Universallıq",
     "Monosentriklik",
     "Zonallıq"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Biotexnologiyanın əsas sahəsi hansıdır?",
    "opts": [
     "Gəmiqayırma",
     "Dağ-mədən işi",
     "Gen mühəndisliyi",
     "Toxuculuq"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Kənd təsərrüfatının maddi istehsalın əsas mənbəyi olduğu mərhələ hansıdır?",
    "opts": [
     "Sənaye",
     "İnformasiya",
     "Aqrar",
     "Postsənaye"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "ETTKİ (R&D) nəyi ifadə edir?",
    "opts": [
     "Ekoloji tarazlıq və təbiəti mühafizə",
     "Əhalinin təbii artımı və köçü",
     "Elmi-tədqiqat və konstruktor işləri",
     "Beynəlxalq dəniz daşımaları"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Dünyada ən böyük boksit hasilatı rayonlarından biri hansıdır?",
    "opts": [
     "Skandinaviya",
     "Alyaska",
     "And dağları",
     "York yarımadası"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Çəltik əsasən hansı ərazilərdə becərilir?",
    "opts": [
     "Tayqa meşələrində",
     "Asiyanın musson zonalarında",
     "Tundra zonasında",
     "Tropik səhralarda"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "İstehsal olunan şəkərin 60%-ni hansı bitki verir?",
    "opts": [
     "Günəbaxan",
     "Qarğıdalı",
     "Şəkər qamışı",
     "Şəkər çuğunduru"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Beynəlxalq yükdaşımaların çoxu hansı nəqliyyat növü ilə həyata keçirilir?",
    "opts": [
     "Dəniz",
     "Hava",
     "Avtomobil",
     "Dəmir yolu"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Ən gənc və dinamik nəqliyyat növü hansıdır?",
    "opts": [
     "Hava",
     "Dəniz",
     "Dəmir yolu",
     "Çay"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Ölkələrin müəyyən məhsul üzrə ixtisaslaşıb mübadilə aparması necə adlanır?",
    "opts": [
     "Ekoloji audit",
     "Beynəlxalq coğrafi əmək bölgüsü",
     "Kartoqrafik generalizasiya",
     "Regional demoqrafik siyasət"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Ekoloji vəziyyətin normalara uyğunluğunun kompleks öyrənilməsi necə adlanır?",
    "opts": [
     "Ekoloji audit",
     "Monitorinq xəritəsi",
     "Rekreasiya",
     "Ekoloji norma"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Panama və Süveyş nəyin nümunəsidir?",
    "opts": [
     "Dəmir yollarının",
     "Hava limanlarının",
     "Təbii boğazların",
     "Dəniz kanallarının"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Zərifyunlu qaragül qoyunçuluğu ilə seçilən ölkə hansıdır?",
    "opts": [
     "Braziliya",
     "Türkmənistan",
     "Niderland",
     "Yaponiya"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Ümumi buğda ixracatçılarından biri hansıdır?",
    "opts": [
     "İsveçrə",
     "Sinqapur",
     "Yaponiya",
     "Kanada"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Azərbaycanda havanı çirkləndirən əsas mənbələrdən biri hansıdır?",
    "opts": [
     "Nəqliyyat",
     "Kitabxanalar",
     "Arıçılıq",
     "Balıqçılıq"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq10-9-orta": {
  "id": "ksq10-9-orta",
  "code": "KSQ 9",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 9 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Elmi-texniki inqilab və iqtisadiyyat – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 9,
  "questions": [
   {
    "q": "XX əsrin 70-ci illərindən mikroprosessorlarla əlaqədar ETİ necə adlandırıldı?",
    "opts": [
     "Hərbi-texniki inqilab",
     "Mikroelektronika inqilabı",
     "Neolit inqilabı",
     "Yaşıl inqilab"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Elm və istehsalın birləşməsi nəticəsində yaranan mərkəzlər hansılardır?",
    "opts": [
     "Texnoparklar",
     "Favelalar",
     "Aqlomerasiyalar",
     "Fazendalar"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Xidmət 81,6%, sənaye 17,1%, kənd təsərrüfatı 1,3% olan ölkə hansı mərhələdədir?",
    "opts": [
     "Postsənaye",
     "Sənaye",
     "Aqrar",
     "Sənayeyəqədərki"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Sənaye 10%, kənd təsərrüfatı 60%, xidmət 30% olan ölkənin təsərrüfatı hansı tipdir?",
    "opts": [
     "Postsənaye",
     "İnformasiya",
     "Aqrar",
     "Sənaye"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "İnkişaf etməkdə olan ölkələrdə təsərrüfatın ərazi quruluşunun hansı forması üstündür?",
    "opts": [
     "Polisentrik",
     "Halqavari",
     "Üfüqi",
     "Monosentrik"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Braziliya və Qazaxıstan zəif inkişaf etmiş ərazilərin inkişafı üçün nə ediblər?",
    "opts": [
     "Şəhərləri birləşdiriblər",
     "Sənayeni ləğv ediblər",
     "Sərhədləri bağlayıblar",
     "Paytaxtı köçürüblər"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "“Yaşıl inqilab” hansı təsərrüfat sahəsinə aiddir?",
    "opts": [
     "Kənd təsərrüfatı",
     "Dağ-mədən sənayesi",
     "Meşə sənayesi",
     "Nəqliyyat maşınqayırması"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Əmtəəlik kənd təsərrüfatının əsas xüsusiyyəti hansıdır?",
    "opts": [
     "Məhsuldarlığın çox aşağı olması",
     "Yalnız ailə tələbatını ödəməsi",
     "İxrac istiqamətli olması",
     "Maşınsız aparılması"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Yun və kətan parça istehsalı əsasən harada cəmlənib?",
    "opts": [
     "İnkişaf etmiş ölkələrdə",
     "Qütb rayonlarında",
     "Ada dövlətlərində",
     "Tropik Afrikada"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Polad əridilməsinin mərkəzi hazırda xüsusilə hansı ölkəyə keçib?",
    "opts": [
     "Portuqaliyaya",
     "Çinə",
     "İslandiyaya",
     "İsveçrəyə"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Çoxlu gəmilərin Panama və Liberiya bayrağı altında üzməsinin səbəbi nədir?",
    "opts": [
     "Yükü hava ilə daşımaq",
     "Vergidən yayınmaq",
     "Gəmini daha sürətli etmək",
     "Kanallardan yan keçmək"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Böyük İpək yolu marşrutuna daxil olan şəhər cütü hansıdır?",
    "opts": [
     "Lima və Santyaqo",
     "London və Paris",
     "Qahirə və Keyptaun",
     "Bakı və Daşkənd"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "ETİ nəticəsində təbii xammalın əvəzlənməsində hansı meyil var?",
    "opts": [
     "Yalnız ağac xammalına qayıdış",
     "Material tutumunun artırılması",
     "Süni sintetik xammala keçid",
     "Xammal emalının dayandırılması"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Atlantadakı Hartsfild–Cekson hansı obyektdir?",
    "opts": [
     "Texnopolis",
     "Dəniz limanı",
     "Hava limanı",
     "Neft kəməri"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Ən çirkli su hövzələri sırasında göstərilən hansıdır?",
    "opts": [
     "Ross dənizi",
     "Aralıq dənizi",
     "Bofort dənizi",
     "Ueddell dənizi"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Ekoloji sistemlərin müəyyən ərazidə tarazlıq vəziyyəti necə adlandırılır?",
    "opts": [
     "Antropogen yük",
     "Ekoloji audit",
     "Ekoloji böhran",
     "Ekoloji norma"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "ksq10-9-cetin": {
  "id": "ksq10-9-cetin",
  "code": "KSQ 9",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "10-cu sinif · KSQ 9 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Elmi-texniki inqilab və iqtisadiyyat – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 10,
  "num": 9,
  "questions": [
   {
    "q": "Eyni məhsulu istehsal edən iki zavoddan yeni texnologiyalı olan üçün hansı nəticə daha gözlənilir?",
    "opts": [
     "Enerji sərfinin mütləq artması",
     "Eyni xərclə keyfiyyətin düşməsi",
     "Az xammal və enerji ilə çox məhsul",
     "Çox işçi ilə az məhsul"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Elmtutumlu sahələr nə üçün əsasən inkişaf etmiş ölkələrdə yerləşir?",
    "opts": [
     "Xammal yataqları yalnız oradadır",
     "Tədqiqata investisiya və ixtisaslı kadr çoxdur",
     "Ucuz və ixtisassız işçi qüvvəsi boldur",
     "İqlimi bütün zavodlara daha uyğundur"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Boksitdən alüminium istehsal edən zavodu yerləşdirərkən hansı amil xüsusilə vacibdir?",
    "opts": [
     "Otlaqların genişliyi",
     "Balıq ehtiyatlarının bolluğu",
     "Münbit əkin torpağı",
     "Ucuz elektrik enerjisi"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Filiz hasil edən ölkə ilə emal edən ölkə arasındakı əlaqə nəyi artırır?",
    "opts": [
     "Uzaq məsafəli dəniz daşımalarını",
     "Yerli suvarma tələbatını",
     "Kənd yaşayışının seyrəkliyini",
     "Daxili balıqçılığın həcmini"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Sahəsi 700 km², dəmir yolunun uzunluğu 350 km olan ölkədə 100 km²-ə düşən yol sıxlığı nə qədərdir?",
    "opts": [
     "200 km",
     "50 km",
     "0,5 km",
     "2 km"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Sənaye 65%, kənd təsərrüfatı 15%, xidmət 20% göstəricisi hansı quruluşa uyğundur?",
    "opts": [
     "İstehlak",
     "Postsənaye",
     "Aqrar",
     "Sənaye"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Bir zonada buğda, digərində çəltik üçün əlverişli şərait var. Çəltik zonası hansıdır?",
    "opts": [
     "Arid yüksək yayla",
     "İsti və rütubətli musson ovalığı",
     "Quraq mülayim çöl",
     "Soyuq tayqa düzənliyi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "İstehsal həcmi buğdaya yaxın olsa da dünya bazarına çəltiyin az çıxması nə ilə izah olunur?",
    "opts": [
     "Yalnız yem kimi istifadə edilir",
     "Uzun müddət saxlanmır",
     "Becərildiyi ölkələrdə daha çox istehlak olunur",
     "İldə yalnız bir dəfə az məhsul verir"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Hansı tədbir sənaye tullantıları ilə su çirklənməsini mənbədə azaldır?",
    "opts": [
     "Qapalı su dövranı və təmizləyici qurğular",
     "Çirkli suyu dəniz dibinə boşaltmaq",
     "Zavodun borusunu hündürləşdirmək",
     "Tullantını daha uzaq çaya axıtmaq"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Havaya kükürd və azot birləşmələrinin atılması ilk növbədə nəyə səbəb olur?",
    "opts": [
     "Qabarma hadisəsinə",
     "Qütb parıltısına",
     "Turşulu yağışlara",
     "Geotermik anomaliyaya"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "ETİ dövründə AİS-lərin yaranması hansı tərkib hissəni göstərir?",
    "opts": [
     "Ərazinin monosentrikləşməsini",
     "Əl əməyinin genişlənməsini",
     "İdarəetmənin avtomatlaşdırılmasını",
     "Xammal hasilatının artmasını"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Hansı yerləşdirmə qərarı regional siyasətin məqsədinə daha uyğundur?",
    "opts": [
     "Bütün yeni zavodları paytaxtda toplamaq",
     "İş yerlərini yalnız liman şəhərində yaratmaq",
     "Kənd yollarının tikintisini dayandırmaq",
     "Geridə qalan rayonda infrastrukturlu müəssisə açmaq"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Gəmi Qara dənizdən Aralıq dənizinə, oradan Hind okeanına çıxmaq istəyir. Süni keçid hansıdır?",
    "opts": [
     "Süveyş kanalı",
     "Kil kanalı",
     "La-Manş boğazı",
     "Panama kanalı"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Hörmüz boğazının bağlanması dünya bazarında ilk növbədə hansı yükə təsir edər?",
    "opts": [
     "Yun",
     "Qəhvə",
     "Kətan",
     "Neft"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Meşə və biotopların yalnız 5–10%-i qalan ərazilər barədə hansı nəticə doğrudur?",
    "opts": [
     "İnsan təsiri demək olar yoxdur",
     "Təbii ekosistemlər ağır pozulub",
     "Biomüxtəliflik əvvəlkindən çox artıb",
     "Ekoloji tarazlıq tam qorunub"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Neft emalı, metallurgiya və kimya zavodları cəmlənən şəhərdə ekoloji monitorinqdə ilk nə yoxlanılmalıdır?",
    "opts": [
     "Hava, su və torpağın çirklənmə dərəcəsi",
     "Küçələrin adlandırılması qaydası",
     "Əhalinin danışdığı dillər",
     "Şəhərin coğrafi uzunluğu"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "bsq11-1": {
  "id": "bsq11-1",
  "code": "BSQ 1",
  "kind": "Böyük Summativ Qiymətləndirmə",
  "title": "11-ci sinif · BSQ 1",
  "level": "Qarışıq",
  "icon": "🎓",
  "desc": "Xəritə, təbiətdən səmərəli istifadə və demoqrafik mənzərə (1–3-cü bölmələr).",
  "pass": 50,
  "time": 3600,
  "shuffle": true,
  "grade": 11,
  "num": 1,
  "questions": [
   {
    "q": "Ərazinin kiçildilmiş, ümumiləşdirilmiş və şərti işarələrlə təqdim olunmuş modeli necə adlanır?",
    "opts": [
     "Statistik cədvəl",
     "Aerofotoşəkil",
     "Qrafik təsvir",
     "Kartoqrafik təsvir"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Miqyas və məzmundan asılı olaraq obyektlərin seçilib ümumiləşdirilməsi necə adlanır?",
    "opts": [
     "Vizual təhlil",
     "Operativ kartoqrafiya",
     "Kartoqrafik generalizasiya",
     "Kartometrik təhlil"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Xəritədə koordinatların, uzunluq və sahələrin hesablanması hansı metoda aiddir?",
    "opts": [
     "Qrafik təhlil",
     "Kartometrik təhlil",
     "Vizual təhlil",
     "Statistik sorğu"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Topoqrafik xəritə əsasında ərazinin profilinin qurulması hansı metoddur?",
    "opts": [
     "Qrafik təhlil",
     "Vizual təhlil",
     "Kartometrik təhlil",
     "Sorğu metodu"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Kəmiyyətləri müqayisə etmək üçün əsasən hansı diaqramdan istifadə olunur?",
    "opts": [
     "Sahəvi",
     "Dairəvi",
     "Xətti profil",
     "Sütunlu"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Əhalisi çox olan ölkələrin ərazisinin qabarıq göstərildiyi xəritə hansıdır?",
    "opts": [
     "Kontur xəritə",
     "Topoqrafik xəritə",
     "Anamorfoz xəritə",
     "Fiziki xəritə"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Coğrafi məlumatları toplayan, saxlayan, emal edən və nümayiş etdirən sistem necə adlanır?",
    "opts": [
     "CİS",
     "BMM",
     "TMK",
     "AİZ"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Yer qabığında dərinliyə doğru hər 33 m-də temperatur 1°C artır. Bu göstərici necə adlanır?",
    "opts": [
     "İstilik qurşağı",
     "İstixana effekti",
     "Geotermik pillə",
     "Passionarlıq"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Kaynozoyda başlayıb müasir dövrədək davam edən tektonik proseslər necə adlanır?",
    "opts": [
     "Ekzogen",
     "Arxeoloji",
     "Neotektonik",
     "Paleotektonik"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Elektrik enerjisinin 20%-dən çoxunu GeoES-lərdən alan ölkə hansıdır?",
    "opts": [
     "Polşa",
     "İslandiya",
     "Niderland",
     "Norveç"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Azərbaycanda Talış ətəklərindəki isti suların temperaturu hansı intervaldadır?",
    "opts": [
     "4–15°C",
     "38–64°C",
     "100–120°C",
     "80–95°C"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Toz burulğanı Ərəbistan yarımadasında necə adlanır?",
    "opts": [
     "Tayfun",
     "Briz",
     "Sirokko",
     "Həbib"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Ozon qatı Yer səthindən təqribən hansı hündürlükdə yerləşir?",
    "opts": [
     "80–90 km",
     "20–25 km",
     "2–5 km",
     "200–250 km"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Çayda suyun səviyyəsinin zamandan asılılıq qrafiki necə adlanır?",
    "opts": [
     "Kartoqram",
     "Hidroqraf",
     "Klimatoqram",
     "Profil"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Qohum dillərin məcmusu necə adlanır?",
    "opts": [
     "Etnogenez",
     "Tayfa",
     "Millət",
     "Dil ailəsi"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Etnogenezin düzgün ardıcıllığı hansıdır?",
    "opts": [
     "Nəsil, tayfa, xalq, millət",
     "Xalq, nəsil, tayfa, millət",
     "Millət, xalq, tayfa, nəsil",
     "Tayfa, nəsil, millət, xalq"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Etnosun yaranmasının landşaftla əlaqəsini kim əsaslandırmışdır?",
    "opts": [
     "L.N.Qumilyov",
     "F.Maknamer",
     "İ.Qaspıralı",
     "Abraham Maslou"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Etnosun ətrafdan daha çox enerji qəbul edib fəaliyyətə çevirməsi necə adlanır?",
    "opts": [
     "Urbanizasiya",
     "Assimilyasiya",
     "Passionarlıq",
     "Generalizasiya"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "İnsan İnkişafı İndeksinin əsas göstəricilərinə hansı aiddir?",
    "opts": [
     "Orta ömür, adambaşına ÜDM, təhsil",
     "İxrac, idxal, valyuta məzənnəsi",
     "Ərazi, əhali sayı, meşə sahəsi",
     "Yol uzunluğu, liman sayı, neft hasilatı"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "İşçinin bir iş yerindən digərinə keçməsi ilə bağlı işsizlik hansıdır?",
    "opts": [
     "Dövri",
     "Friksion",
     "Gizli",
     "Struktur"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Texnoloji inkişaf nəticəsində bir ixtisasa ehtiyacın azalması ilə yaranan işsizlik hansıdır?",
    "opts": [
     "Struktur",
     "Mövsümi",
     "Dövri",
     "Friksion"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Təbii işsizliyə hansılar daxildir?",
    "opts": [
     "Friksion və struktur",
     "Friksion və dövri",
     "Yalnız dövri",
     "Dövri və struktur"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Əmək ehtiyatları 6842 min nəfərdən 6894 min nəfərə çatıb. Artım təxminən neçə faizdir?",
    "opts": [
     "7,6%",
     "5,2%",
     "0,52%",
     "0,76%"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Azərbaycanda 2022-ci ildə əhalinin yaş tərkibində ən böyük pay hansı qrupundur?",
    "opts": [
     "65 yaşdan yuxarı",
     "0–14 yaş",
     "Hər üç qrup bərabərdir",
     "15–64 yaş"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Bakı iqtisadi rayonunda milli tərkibin müxtəlifliyi əsasən nə ilə bağlıdır?",
    "opts": [
     "Kənd təsərrüfatının üstünlüyü ilə",
     "Dağlıq relyefin yaratdığı təcridlə",
     "XIX–XX əsrlərdə neft sənayesinin inkişafı ilə",
     "Son illərdə turizmin zəifləməsi ilə"
    ],
    "ans": 2,
    "pts": 4
   }
  ]
 },
 "bsq11-2": {
  "id": "bsq11-2",
  "code": "BSQ 2",
  "kind": "Böyük Summativ Qiymətləndirmə",
  "title": "11-ci sinif · BSQ 2",
  "level": "Qarışıq",
  "icon": "🎓",
  "desc": "İqtisadi inkişaf, qlobal problemlər və beynəlxalq inteqrasiya (4–6-cı bölmələr).",
  "pass": 50,
  "time": 3600,
  "shuffle": true,
  "grade": 11,
  "num": 2,
  "questions": [
   {
    "q": "2015-ci ildə BMT-də dünya liderlərinin qəbul etdiyi inkişaf modeli hansıdır?",
    "opts": [
     "Dayanıqlı inkişaf",
     "Tam iqtisadi inteqrasiya",
     "Passionar inkişaf",
     "Güzəştli ticarət"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Təbii sərvət ixracının iqtisadiyyatın digər sahələrinə mənfi təsiri necə adlanır?",
    "opts": [
     "Ticarət balansı",
     "Demoqrafik keçid",
     "İstixana effekti",
     "Holland sindromu"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "“Əsrin müqaviləsi” hansı ildə bağlanmışdır?",
    "opts": [
     "2006",
     "1991",
     "2000",
     "1994"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Müasir dövrdə ölkənin iqtisadi inkişafını xarakterizə edən iki əsas göstərici hansıdır?",
    "opts": [
     "İİİ və CİS",
     "İxrac və kredit",
     "BMM və AİZ",
     "ÜDM və ÜMM"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Gəlir əldə etmək üçün qoyulan kapital necə adlanır?",
    "opts": [
     "Vergi",
     "Lizinq",
     "Subsidiya",
     "İnvestisiya"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "1980-ci ildən kənd təsərrüfatında başlayan dövr necə adlanır?",
    "opts": [
     "Biotexnoloji inqilab",
     "Neolit inqilabı",
     "Sənaye çevrilişi",
     "Demoqrafik inqilab"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Bakı–Tbilisi–Ceyhan boru kəməri hansı ildə istifadəyə verilmişdir?",
    "opts": [
     "1999",
     "1994",
     "2019",
     "2006"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "İxrac və idxal arasındakı münasibət necə adlanır?",
    "opts": [
     "Valyuta məzənnəsi",
     "İstehlak səbəti",
     "Ticarət balansı",
     "Dövlət büdcəsi"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Neft, qaz və daş kömür hansı enerji mənbələridir?",
    "opts": [
     "Bioloji və bərpa olunan",
     "Alternativ və ekoloji təmiz",
     "Tükənən və bərpa olunmayan",
     "Tükənməyən və bərpa olunan"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Günəş enerjisindən istifadəyə əsaslanan sahə necə adlanır?",
    "opts": [
     "Hidroenergetika",
     "Geotermiya",
     "Helioenergetika",
     "Bioenergetika"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Hazırda dünyanın ən nəhəng günəş elektrik stansiyalarından bir neçəsi harada yerləşir?",
    "opts": [
     "İslandiyada",
     "Kaliforniyada",
     "Sibirdə",
     "Qrenlandiyada"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Qabarma-çəkilmə elektrik stansiyaları harada qurulur?",
    "opts": [
     "Dağ zirvələrində",
     "Meşə massivlərində",
     "Okean və dəniz sahillərində",
     "Səhraların mərkəzində"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Hidrosferdəki suyun təxminən neçə faizi okean və dənizlərdədir?",
    "opts": [
     "97%",
     "3%",
     "70%",
     "50%"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Ərzaq təhlükəsizliyinə nəzarət edən BMT təşkilatı hansıdır?",
    "opts": [
     "FAO (ƏKTT)",
     "UNESCO",
     "IAEA",
     "UNWTO"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "İl ərzində insanın sağlamlığı üçün minimum ehtiyacların toplusu necə adlanır?",
    "opts": [
     "İstehlak səbəti",
     "Qida piramidası",
     "Valyuta ehtiyatı",
     "Ticarət balansı"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Tullantıların emal edilib yenidən istifadə olunması prosesi necə adlanır?",
    "opts": [
     "İnvestisiya",
     "Utilizasiya",
     "Assimilyasiya",
     "Generalizasiya"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Beynəlxalq iqtisadi inteqrasiyanın ən sadə forması hansıdır?",
    "opts": [
     "İqtisadi ittifaq",
     "Güzəştli ticarət zonası",
     "İqtisadi və valyuta birliyi",
     "Tam inteqrasiya"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Avropa İttifaqı hazırda neçə dövləti birləşdirir?",
    "opts": [
     "27",
     "15",
     "50",
     "33"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Atom enerjisi üzrə beynəlxalq agentlik hansıdır?",
    "opts": [
     "UNESCO",
     "IAEA",
     "FAO",
     "ICESCO"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Aşağıdakılardan hansı dünya maliyyə mərkəzidir?",
    "opts": [
     "Şuşa",
     "Manaus",
     "Reykyavik",
     "Sinqapur"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Geri qaytarılmaq şərti ilə müddətli və faizlə verilən pul vəsaiti nədir?",
    "opts": [
     "Kredit",
     "Dividend",
     "İnvestisiya qrantı",
     "Dotasiya"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Lizinq kreditdən əsasən nə ilə fərqlənir?",
    "opts": [
     "Yalnız dövlətlərarası bağışlamadır",
     "Yalnız bir günlük verilir",
     "Uzunmüddətlidir, adətən əlavə girov istəmir",
     "Faizsiz və müddətsiz nağd puldur"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "1945-ci ildən bəri dünyada cəmi neçə müharibəsiz gün olduğu hesablanır?",
    "opts": [
     "260",
     "26",
     "1000",
     "365"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Vahid türk dili ideyası kimə məxsusdur?",
    "opts": [
     "L.N.Qumilyov",
     "Abraham Maslou",
     "İsmayıl bəy Qaspıralı",
     "M.F.Axundzadə"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Dil və mənşəyə görə Azərbaycan türkləri hansı qola aiddir?",
    "opts": [
     "Bulqar",
     "Oğuz",
     "Uyğur",
     "Qıpçaq"
    ],
    "ans": 1,
    "pts": 4
   }
  ]
 },
 "ksq9-1-asan": {
  "id": "ksq9-1-asan",
  "code": "KSQ 1",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 1 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Relyef və onun təsərrüfata təsiri (Giriş daxil) – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 1,
  "questions": [
   {
    "q": "Coğrafi informasiyanın ən geniş yayılmış təqdimetmə üsulu hansıdır?",
    "opts": [
     "Musiqi əsərləri",
     "Bədii rəsmlər",
     "Şifahi hekayələr",
     "Kartoqrafik təsvirlər"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Xəritə tərtibi ilə məşğul olan elm necə adlanır?",
    "opts": [
     "Demoqrafiya",
     "Kartoqrafiya",
     "Hidrologiya",
     "Geologiya"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Coğrafi informasiyalar hansı mənbədən əldə edilir?",
    "opts": [
     "Yalnız bədii ədəbiyyat",
     "Yalnız qədim sikkələr",
     "Peyk stansiyaları və çöl tədqiqatları",
     "Yalnız əfsanə və rəvayətlər"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Topoqrafik xəritədə horizontallar hansı rəngdə çəkilir?",
    "opts": [
     "Qəhvəyi",
     "Yaşıl",
     "Qara",
     "Mavi"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Horizontallar hansı nöqtələri birləşdirir?",
    "opts": [
     "Yağıntısı eyni olan nöqtələri",
     "Təzyiqi eyni olan nöqtələri",
     "Mütləq hündürlüyü eyni olan nöqtələri",
     "Temperaturu eyni olan nöqtələri"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Skandinaviya dağlarının ən hündür zirvəsi hansıdır?",
    "opts": [
     "Tubkal",
     "Monblan",
     "Mitçell",
     "Qalxepiggen"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Alp dağlarının ən yüksək zirvəsi hansıdır?",
    "opts": [
     "Monblan",
     "Kostyuşko",
     "Ağrıdağ",
     "Dəmavənd"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Quruya daxil olan ensiz, dərin və sıldırım sahilli körfəzlər necə adlanır?",
    "opts": [
     "Qraben",
     "Polder",
     "Kanyon",
     "Fyord"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Dənizin dayazlığından qurudularaq alınan ərazilər necə adlanır?",
    "opts": [
     "Plato",
     "Polder",
     "Fyord",
     "Sipər"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Platformaların kristallik bünövrəsinin səthə çıxan hissəsi necə adlanır?",
    "opts": [
     "Sipər (qalxan)",
     "Antiklinal",
     "Geosinklinal",
     "Çökmə örtük"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Dünyanın ən böyük səhrası hansıdır?",
    "opts": [
     "Qobi",
     "Kalahari",
     "Atakama",
     "Böyük Səhra"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Atlas dağlarının ən yüksək nöqtəsi hansıdır?",
    "opts": [
     "Elbrus",
     "Akonkaqua",
     "Tubkal",
     "Kilimancaro"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Kilimancaro zirvəsi hansı mənşəlidir?",
    "opts": [
     "Vulkanik",
     "Eol",
     "Karst",
     "Buzlaq"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Şimali Amerikanın ən yüksək zirvəsi hansıdır?",
    "opts": [
     "Akonkaqua",
     "Mak-Kinli (Denali)",
     "Qalxepiggen",
     "Mitçell"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Avstraliyanın ən yüksək zirvəsi hansıdır?",
    "opts": [
     "Tubkal",
     "Kostyuşko",
     "Blan",
     "Uluru"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Türkiyənin ən yüksək zirvəsi hansıdır?",
    "opts": [
     "İsmayıl Somoni piki",
     "Dəmavənd",
     "Ağrıdağ",
     "Monblan"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq9-1-orta": {
  "id": "ksq9-1-orta",
  "code": "KSQ 1",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 1 (Orta)",
  "level": "Orta",
  "icon": "📘",
  "desc": "Relyef və onun təsərrüfata təsiri (Giriş daxil) – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 1,
  "questions": [
   {
    "q": "Kartoqram nəyi əks etdirir?",
    "opts": [
     "Yalnız relyef formalarını",
     "Dövlət sərhədlərinin tarixini",
     "Yalnız yolların uzunluğunu",
     "Kəmiyyət göstəricisinin ərazi daxilində dəyişməsini"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Kartodiaqram nədir?",
    "opts": [
     "Qlobus ilə planın birləşməsi",
     "Xəritə ilə diaqramın birləşməsi",
     "Qrafik ilə şəklin birləşməsi",
     "Mətn ilə cədvəlin birləşməsi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Sadələşdirilmiş və ümumiləşdirilmiş şərti işarəli coğrafi təsvir necə adlanır?",
    "opts": [
     "Xəritə-sxem",
     "Kosmik şəkil",
     "Aerofotoşəkil",
     "Qrafik"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Miqyasa görə 1 sm 500 m-ə bərabərdirsə, xəritədəki 7 sm yol neçə kilometrdir?",
    "opts": [
     "3,5 km",
     "0,7 km",
     "5,7 km",
     "35 km"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Dairə formalı qapalı horizontallar nəyi göstərə bilər?",
    "opts": [
     "Meşə və ya kolluğu",
     "Təpə və ya çökəkliyi",
     "Çay və ya kanalı",
     "Yol və ya körpünü"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Fyordların yaranmasının əsas səbəbi nədir?",
    "opts": [
     "Əhəngdaşının suda həll olması",
     "Küləyin qumu sahilə toplaması",
     "Buzlaq dərələrinin dəniz suyu ilə dolması",
     "Vulkan lavasının soyuması"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Alp dağları hansı litosfer tavalarının toqquşmasından yaranmışdır?",
    "opts": [
     "Afrika və Avrasiya",
     "Hind-Avstraliya və Sakit okean",
     "Afrika və Cənubi Amerika",
     "Avrasiya və Şimali Amerika"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Yunanıstan və Sloveniyada mağaraların geniş yayılması hansı süxurla bağlıdır?",
    "opts": [
     "Bazalt",
     "Əhəngdaşı",
     "Qranit",
     "Qumdaşı"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Platforma düzənliklərində süxur layları əsasən necə yatır?",
    "opts": [
     "Qırışıq",
     "Şaquli",
     "Nizamsız",
     "Üfüqi"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Qırmızı dənizin yaranmasına hansı proses səbəb olmuşdur?",
    "opts": [
     "Qədim buzlaqların əriməsi",
     "Çay eroziyasının güclənməsi",
     "Tavaların toqquşması ilə yaranan qırışıqlar",
     "Tavaların ayrılması ilə yaranan qırılmalar"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Turfan çökəkliyinin mütləq hündürlüyü neçədir?",
    "opts": [
     "-405 m",
     "-16 m",
     "-155 m",
     "-86 m"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Kordilyer dağlarının hansı hissəsi Sakit okeanın “Odlu halqası”na daxildir?",
    "opts": [
     "Appalaçi dağları",
     "Qayalı dağlar",
     "Sahil sıra dağları",
     "Böyük düzənliklər"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Qabarıq qırışıq struktur necə adlanır?",
    "opts": [
     "Sinklinal",
     "Qraben",
     "Sipər",
     "Antiklinal"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "İki qırılma arasında enmə nəticəsində yaranan struktur hansıdır?",
    "opts": [
     "Antiklinal",
     "Horst",
     "Qraben",
     "Sipər"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "“Kəllə qənd” relyef forması hansı ərazidə aşınma nəticəsində yaranmışdır?",
    "opts": [
     "Braziliya yaylasında",
     "Qərbi Sibir ovalığında",
     "Atlas dağlarında",
     "And dağlarında"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Kiçik Qafqaz qalxma zonası hansı əraziləri əhatə edir?",
    "opts": [
     "Kür-Araz ovalığını",
     "Kiçik Qafqazı və Talış dağlarını",
     "Abşeron yarımadasını",
     "Böyük Qafqazı və Qobustanı"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq9-1-cetin": {
  "id": "ksq9-1-cetin",
  "code": "KSQ 1",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 1 (Çətin)",
  "level": "Çətin",
  "icon": "📕",
  "desc": "Relyef və onun təsərrüfata təsiri (Giriş daxil) – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 1,
  "questions": [
   {
    "q": "Xəritədə ərazilərin məhsuldarlığı ştrixlərlə göstərilib. Hansı üsuldan istifadə edilmişdir?",
    "opts": [
     "Topoqrafik plan",
     "Aerofotoşəkil",
     "Kartodiaqram",
     "Kartoqram"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Şəhərlərdə sənaye sahələrinin payı xəritə üzərində dairələrlə verilib. Bu hansı üsuldur?",
    "opts": [
     "Kartoqram",
     "Sinoptik xəritə",
     "Kartodiaqram",
     "Xəritə-sxem"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Horizontalların sıx yerləşdiyi yamac haqqında hansı nəticə doğrudur?",
    "opts": [
     "Ərazi bataqlıqdır",
     "Ərazi düzənlikdir",
     "Yamac dikdir",
     "Yamac maildir"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "500 m-ə 1 sm uyğun gələn xəritənin ədədi miqyası hansıdır?",
    "opts": [
     "1 : 500",
     "1 : 500 000",
     "1 : 5 000",
     "1 : 50 000"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "30 m hündürlükdəki bulaqdan 70 m hündürlükdəki gölə qalxan şagird neçə metr nisbi hündürlük qət edir?",
    "opts": [
     "70 m",
     "30 m",
     "40 m",
     "100 m"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Sipərlərdə filiz hasilatının sərfəli olmasının səbəbi nədir?",
    "opts": [
     "Filizlər səthə yaxın yerləşir",
     "Çökmə qat çox qalındır",
     "Süxurlar üfüqi və yumşaqdır",
     "Ərazidə zəlzələlər tez-tez baş verir"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Düzgün uyğunluğu seçin.",
    "opts": [
     "Horst — qalxmış blok, qraben — enmiş blok",
     "Sipər — dərin nov, qraben — zirvə",
     "Antiklinal — çökək, sinklinal — qabarıq",
     "Horst — enmiş blok, qraben — qalxmış blok"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Yaponiya və Kuril adalarında zəlzələ və sunamilərin tez-tez olmasının səbəbi nədir?",
    "opts": [
     "Ərazinin qədim platforma üzərində olması",
     "Ərazinin tavaların toqquşma zonasında yerləşməsi",
     "Buzlaqların sürətlə əriməsi",
     "Karst proseslərinin güclü olması"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Hansı zirvə daha hündürdür?",
    "opts": [
     "Kilimancaro",
     "Mak-Kinli",
     "Monblan",
     "İsmayıl Somoni piki"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Zirvələri hündürlüyün artması sırası ilə düzün.",
    "opts": [
     "Kostyuşko, Tubkal, Monblan, Kilimancaro",
     "Kostyuşko, Monblan, Tubkal, Kilimancaro",
     "Monblan, Tubkal, Kostyuşko, Kilimancaro",
     "Tubkal, Kostyuşko, Kilimancaro, Monblan"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Hansı sıra yalnız cavan qırışıqlıq dağlarından ibarətdir?",
    "opts": [
     "Skandinaviya, Alp",
     "Alp, Atlas",
     "Appalaçi, Atlas",
     "Skandinaviya, Appalaçi"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Quraq iqlimdə süxurların xarici amillərin təsiri ilə parçalanması necə adlanır?",
    "opts": [
     "Arid denudasiya",
     "Buzlaq akkumulyasiyası",
     "Abraziya",
     "Karstlaşma"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Cənubi Amerikadakı tepui dağları nə ilə fərqlənir?",
    "opts": [
     "Aktiv vulkan konusları ilə",
     "Şişuclu buzlaq zirvələri ilə",
     "Masayabənzər yastı zirvəli olması ilə",
     "Qum təpələrindən ibarət olması ilə"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Ərəbistan platformasının səthinə hansı amillər daha çox təsir etmişdir?",
    "opts": [
     "Bol yağış və karst",
     "Fiziki aşınma və külək",
     "Buzlaq və daimi donuşluq",
     "Dəniz dalğaları və qabarma"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Avropada turizm gəlirləri yüksək olan İsveçrə və Avstriyada bu sahənin əsas təbii əsası nədir?",
    "opts": [
     "Tropik meşələr",
     "Geniş dəniz çimərlikləri",
     "Fyordlu sahillər",
     "Alp dağlarının relyefi və buzlaqları"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Avstraliya mineral xammalı əsasən hansı ölkəyə ixrac edir?",
    "opts": [
     "Norveçə",
     "Yaponiyaya",
     "Misirə",
     "Braziliyaya"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq9-2-asan": {
  "id": "ksq9-2-asan",
  "code": "KSQ 2",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 2 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "İqlim və onun təsərrüfatda rolu – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 2,
  "questions": [
   {
    "q": "Günəşin şüalandırdığı enerji necə adlanır?",
    "opts": [
     "Geotermal enerji",
     "Günəş tutulması",
     "Kinetik enerji",
     "Günəş radiasiyası"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Yaz gecə-gündüz bərabərliyi hansı gündür?",
    "opts": [
     "23 sentyabr",
     "22 dekabr",
     "22 iyun",
     "21 mart"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Payız gecə-gündüz bərabərliyi hansı gündür?",
    "opts": [
     "23 sentyabr",
     "22 dekabr",
     "22 iyun",
     "21 mart"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "22 dekabrda Günəş harada zenitdə olur?",
    "opts": [
     "Qütb dairəsində",
     "Ekvatorda",
     "Cənub tropikində",
     "Şimal tropikində"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "21 martda Günəş hansı xətt üzərində zenitdə olur?",
    "opts": [
     "Qrinviç meridianı",
     "Ekvator",
     "Şimal tropiki",
     "Cənub tropiki"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Qonşu saat qurşaqları arasında vaxt fərqi nə qədərdir?",
    "opts": [
     "2 saat",
     "15 saat",
     "1 saat",
     "4 dəqiqə"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Sıfırıncı saat qurşağının ortasından hansı meridian keçir?",
    "opts": [
     "Qrinviç",
     "45° ş.u.",
     "180°",
     "90° ş.u."
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Yer üzərində neçə saat qurşağı var?",
    "opts": [
     "12",
     "24",
     "15",
     "36"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Günəş enerjisi ekoloji baxımdan necədir?",
    "opts": [
     "Təmiz, lakin tükənən",
     "Çirkləndirici, lakin ucuz",
     "Çirkləndirici və tükənən",
     "Təmiz və tükənməyən"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Gün ərzində ən qısa kölgə nə vaxt olur?",
    "opts": [
     "Günorta",
     "Səhər",
     "Axşam",
     "Gecə yarısı"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Güclü yağışlarla müşayiət olunan tropik siklon necə adlanır?",
    "opts": [
     "Musson",
     "Briz",
     "Tayfun",
     "Passat"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Meteoroloji məlumatların rəqəm və simvollarla göstərildiyi xəritə hansıdır?",
    "opts": [
     "Tektonik xəritə",
     "Siyasi xəritə",
     "Sinoptik xəritə",
     "Topoqrafik xəritə"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Şimal yarımkürəsinin soyuqluq qütbləri hansılardır?",
    "opts": [
     "Temza və Dunay",
     "Oymyakon və Verxoyansk",
     "Vostok və Amundsen",
     "Debunca və Asvan"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "ABŞ-da xüsusi proqnozlaşdırma xidməti yaradılmış güclü qasırğa hadisəsi hansıdır?",
    "opts": [
     "Tornado",
     "Sunami",
     "Briz",
     "Fön"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Sahel Böyük Səhradan hansı tərəfdə yerləşir?",
    "opts": [
     "Qərbdəki okeanda",
     "Cənubda",
     "Şimalda",
     "Aralıq dənizi sahilində"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Azərbaycanda illik yağıntının ən az düşdüyü ərazilərdən biri hansıdır?",
    "opts": [
     "Lənkəran ovalığı",
     "Böyük Qafqazın cənub yamacı",
     "Talışın ətəkləri",
     "Abşeronun cənub sahili"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "ksq9-2-orta": {
  "id": "ksq9-2-orta",
  "code": "KSQ 2",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 2 (Orta)",
  "level": "Orta",
  "icon": "📘",
  "desc": "İqlim və onun təsərrüfatda rolu – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 2,
  "questions": [
   {
    "q": "Şimal yarımkürəsində dağların hansı yamacı daha çox istilik alır?",
    "opts": [
     "Şimal",
     "Heç biri istilik almır",
     "Cənub",
     "Hər ikisi bərabər"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "21 martda ekvatorda günorta Günəş harada görünür?",
    "opts": [
     "Cənub üfüqündə",
     "Qərb üfüqündə",
     "Şimal üfüqündə",
     "Zenitdə"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Günorta Günəş cənubda görünürsə, kölgə hansı tərəfə düşür?",
    "opts": [
     "Cənuba",
     "Şərqə",
     "Qərbə",
     "Şimala"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Saat qurşağının orta meridianını tapmaq üçün qurşağın nömrəsi neçəyə vurulur?",
    "opts": [
     "24",
     "4",
     "15",
     "30"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Şərqə doğru hərəkət etdikcə qurşaq vaxtı necə dəyişir?",
    "opts": [
     "İrəli gedir",
     "Dəyişmir",
     "Geri qalır",
     "Günorta ilə bərabərləşir"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Günəş şüalarının atmosfer sərhədindən əks olunub kosmosa qayıdan hissəsi təxminən neçə faizdir?",
    "opts": [
     "50%",
     "19%",
     "34%",
     "7%"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Atmosferdə udulan və səpələnən günəş enerjisi təxminən neçə faizdir?",
    "opts": [
     "34%",
     "47%",
     "70%",
     "19%"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Vaxtın irəli-geri çəkilməsi ideyası ilk dəfə 1908-ci ildə harada həyata keçirilmişdir?",
    "opts": [
     "Fransada",
     "Böyük Britaniyada",
     "ABŞ-da",
     "Azərbaycanda"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Yay-qış vaxtına keçidin əsas məqsədlərindən biri nədir?",
    "opts": [
     "Saat qurşaqlarının sayının azaldılması",
     "Elektrik enerjisinə qənaət",
     "Yağıntının artırılması",
     "Gecələrin uzadılması"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Dağlarda günəşli sahə ilə kölgəlik arasında pambığın məhsuldarlıq fərqi nəyi göstərir?",
    "opts": [
     "Kölgə qoza sayını artırır",
     "İşığın bitkiyə təsiri yoxdur",
     "Günəş işığı məhsuldarlığa müsbət təsir edir",
     "Məhsul yalnız torpaqdan asılıdır"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Kamerunda yerləşən Debunca nəyi ilə məşhurdur?",
    "opts": [
     "Çox yüksək illik yağıntısı ilə",
     "Ən uzun quraqlığı ilə",
     "Ən güclü tornadoları ilə",
     "Ən aşağı temperaturu ilə"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Sahel ölkələrində kənd təsərrüfatını məhdudlaşdıran əsas amil nədir?",
    "opts": [
     "Quraqlıq",
     "Həddən artıq yağıntı",
     "Daimi donuşluq",
     "Günəş istiliyinin azlığı"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Ekvatorial enliklərdə gündüz və gecə uzunluğu necədir?",
    "opts": [
     "Fərq azdır",
     "Gündüz həmişə iki dəfə uzundur",
     "Gecə həmişə iki dəfə uzundur",
     "Fərq 6 aydır"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Subarktik qurşaqda yerləşən Şimali Avropada ərazinin nə qədəri kənd təsərrüfatında istifadə olunur?",
    "opts": [
     "20–28%",
     "2–8%",
     "40–48%",
     "60–68%"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Aralıq dənizi sahili ölkələrinin təbii turizm ehtiyatları əsasən nə ilə bağlıdır?",
    "opts": [
     "Sıx ekvatorial meşələr",
     "Əlverişli iqlim və dəniz sahilləri",
     "Daimi buzlaqlar",
     "Qütb gündüzləri"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Avstraliya ərazisinin yarıdan çoxu hansı atmosfer təzyiqi zonasındadır?",
    "opts": [
     "Qütb alçaq təzyiqi",
     "Alçaq təzyiq",
     "Ekvatorial alçaq təzyiq",
     "Yüksək təzyiq"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "ksq9-2-cetin": {
  "id": "ksq9-2-cetin",
  "code": "KSQ 2",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 2 (Çətin)",
  "level": "Çətin",
  "icon": "📕",
  "desc": "İqlim və onun təsərrüfatda rolu – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 2,
  "questions": [
   {
    "q": "III saat qurşağında saat 10:00-dırsa, IX qurşaqda saat neçədir?",
    "opts": [
     "04:00",
     "16:00",
     "13:00",
     "19:00"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "VII saat qurşağında saat 15:00-dır. Qərb yarımkürəsindəki XXIII qurşaqda saat neçədir?",
    "opts": [
     "07:00",
     "21:00",
     "23:00",
     "09:00"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "XVIII saat qurşağı qərb yarımkürəsindədir. Onunla V qurşaq arasında vaxt fərqi neçə saatdır?",
    "opts": [
     "23",
     "7",
     "11",
     "13"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "V saat qurşağının orta meridianı hansıdır?",
    "opts": [
     "60° ş.u.",
     "90° ş.u.",
     "75° ş.u.",
     "45° ş.u."
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Orta meridianı 45° ş.u. olan qurşaq hansıdır?",
    "opts": [
     "IV",
     "V",
     "III",
     "II"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Qrinviçdə saat 12:00 olanda 60° ş.u. meridianında yerli vaxt neçədir?",
    "opts": [
     "16:00",
     "14:00",
     "18:00",
     "08:00"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "22 iyunda Şimal qütb dairəsindən şimalda nə müşahidə olunur?",
    "opts": [
     "Qütb gecəsi",
     "Gecə-gündüz bərabərliyi",
     "Zenit vəziyyəti",
     "Qütb gündüzü"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Bakıda 21 martda səhər Günəş üfüqün hansı tərəfində görünür?",
    "opts": [
     "Şimal-qərbdə",
     "Cənub-qərbdə",
     "Şimalda",
     "Cənub-şərqdə"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Bakıda günortadan sonra (16:00) Günəş cənub-qərbdədirsə, kölgə hara düşür?",
    "opts": [
     "Şimal-şərqə",
     "Cənub-şərqə",
     "Şimal-qərbə",
     "Cənub-qərbə"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Günəş cənubda, yamac isə şimala baxırsa, düşmə bucağını tapmaq üçün yamacın meyilliyi ilə nə edilir?",
    "opts": [
     "Düşmə bucağına bölünür",
     "Düşmə bucağından çıxılır",
     "Düşmə bucağına əlavə edilir",
     "Düşmə bucağına vurulur"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Düzənlikdə günəş şüasının düşmə bucağı 50°-dir. Günəşə baxan 10° meyilli yamacda bucaq neçədir?",
    "opts": [
     "10°",
     "40°",
     "60°",
     "50°"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Qütbə yaxın ərazilərdə gündüz uzun olsa da havanın soyuq olmasının səbəbi nədir?",
    "opts": [
     "Günəşin Yerdən çox uzaqlaşması",
     "Şüaların düşmə bucağının kiçik olması",
     "Gündüzün qısalması",
     "Atmosferin olmaması"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Tropik enliklərdən fərqli olaraq ekvatorial ölkələrdə saatı dəyişməyə ehtiyacın az olmasının səbəbi nədir?",
    "opts": [
     "Günəşin heç vaxt zenitdə olmaması",
     "Saat qurşağının olmaması",
     "Elektrik enerjisindən istifadə edilməməsi",
     "Gündüz uzunluğunun il boyu az dəyişməsi"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Səthə çatan radiasiyanın 40%-i əks olunursa, 100 vahidin neçəsi udulur?",
    "opts": [
     "40",
     "34",
     "140",
     "60"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Böyük Qafqazın yüksək dağlığında 3000 m-dən yuxarıda radiasiyanın yenidən artmasını nə ilə izah etmək olar?",
    "opts": [
     "Günəşin yaxınlaşma fəsli ilə",
     "Buludluluğun azalması ilə",
     "Bitki örtüyünün sıxlaşması ilə",
     "Buludluluğun artması ilə"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Dağın yamaclarında təsərrüfatı planlaşdırarkən ilk növbədə nə nəzərə alınmalıdır?",
    "opts": [
     "Yamacın istiqaməti və meyilliyi",
     "Ən yaxın limanın adı",
     "Saat qurşağının nömrəsi",
     "Ölkənin idarə forması"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq9-3-asan": {
  "id": "ksq9-3-asan",
  "code": "KSQ 3",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 3 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Su ehtiyatları və onların iqtisadi əhəmiyyəti – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 3,
  "questions": [
   {
    "q": "Norveç Avropada hansı ehtiyatlara görə birincidir?",
    "opts": [
     "Daş duz",
     "Neft şisti",
     "Uran",
     "Hidroenerji"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Temza çayı hansı şəhərdən axır?",
    "opts": [
     "Roma",
     "Paris",
     "Berlin",
     "London"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Volqa çayı gəmiçilik kanalı ilə hansı çaya birləşdirilir?",
    "opts": [
     "Don",
     "Kür",
     "Oka",
     "Ural"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Asiyanın ən uzun çayı hansıdır?",
    "opts": [
     "Qanq",
     "Yantszı",
     "Xuanxe",
     "Mekonq"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Çincə adı “sarı” mənasını verən çay hansıdır?",
    "opts": [
     "Lena",
     "Amur",
     "Xuanxe",
     "Yantszı"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Dəclə və Fərat çayları hansı ovalıqdan axır?",
    "opts": [
     "Amazon",
     "Mesopotamiya",
     "Hind-Qanq",
     "Turan"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Dünyanın ən böyük şirinsulu göllər sistemi hansı materikdədir?",
    "opts": [
     "Şimali Amerika",
     "Avstraliya",
     "Afrika",
     "Cənubi Amerika"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Niaqara şəlaləsi hansı materikdədir?",
    "opts": [
     "Avrasiya",
     "Şimali Amerika",
     "Afrika",
     "Cənubi Amerika"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "İtaypu SES-i hansı çay üzərindədir?",
    "opts": [
     "Parana",
     "Amazon",
     "Nil",
     "Orinoko"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Dünyanın ən hündür dağ göllərindən biri hansıdır?",
    "opts": [
     "Ladoqa",
     "Viktoriya",
     "Titikaka",
     "Eyr"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Şimali Afrikanın ən böyük su sərvəti hansı çaydır?",
    "opts": [
     "Niger",
     "Nil",
     "Konqo",
     "Zambezi"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Afrikanın sahəsinə görə ən böyük gölü hansıdır?",
    "opts": [
     "Tanqanika",
     "Nyasa",
     "Çad",
     "Viktoriya"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Avstraliyanın ən böyük çay sistemi hansıdır?",
    "opts": [
     "Dunay",
     "Amur",
     "Kolorado",
     "Murrey–Darlinq"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Avstraliyanın ən böyük gölü hansıdır?",
    "opts": [
     "Arqayl",
     "Hiller",
     "Eyr",
     "Torrens"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Avropada gəmiçilik baxımından Qara dənizi Şimal dənizinə hansı kanal yolu bağlayır?",
    "opts": [
     "Dunay–Mayn–Reyn",
     "Volqa–Don",
     "Süveyş",
     "Panama"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Türkiyəni Cənub-Qərbi Asiyanın nəyi adlandırırlar?",
    "opts": [
     "“Yaşıl damı”",
     "“Neft qapısı”",
     "“Su kranı”",
     "“Taxıl anbarı”"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq9-3-orta": {
  "id": "ksq9-3-orta",
  "code": "KSQ 3",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 3 (Orta)",
  "level": "Orta",
  "icon": "📘",
  "desc": "Su ehtiyatları və onların iqtisadi əhəmiyyəti – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 3,
  "questions": [
   {
    "q": "Sibir çaylarından hansı sutoplayıcı sahəsinin böyüklüyünə görə fərqlənir?",
    "opts": [
     "Yenisey",
     "Ob",
     "Amur",
     "Lena"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Sibir çaylarından hansı bol sululuğuna görə fərqlənir?",
    "opts": [
     "Yenisey",
     "Ob",
     "İrtış",
     "Lena"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Sayan-Şuşenski SES-i yaxınlığında hansı sənaye inkişaf etmişdir?",
    "opts": [
     "Şəkər istehsalı",
     "Toxuculuq",
     "Alüminium istehsalı",
     "Balıq emalı"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Skandinaviya göl çökəkliklərinin əksəriyyəti hansı mənşəlidir?",
    "opts": [
     "Karst və vulkanik",
     "Eol və sürüşmə",
     "Buzlaq və tektonik",
     "Laqun və süni"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Düzənlik relyefi çay nəqliyyatına hansı üstünlüyü verir?",
    "opts": [
     "Şəlalələrin sayını çoxaldır",
     "Çayların axın sürətini artırır",
     "Hidroenerji ehtiyatını maksimum edir",
     "Gəmiçilik kanallarının çəkilməsini asanlaşdırır"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Dağ çaylarından əsasən hansı məqsədlə istifadə olunur?",
    "opts": [
     "Dəniz balıqçılığı",
     "Okean gəmiçiliyi",
     "Elektrik enerjisi istehsalı",
     "Duz istehsalı"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Ölü dəniz harada yerləşir?",
    "opts": [
     "Asiyanın ən dərin Qxor çökəkliyində",
     "Sibir platformasının üzərində",
     "Turan ovalığının mərkəzində",
     "Tibet yaylasının şimalında"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Amazonun il boyu bol sulu olmasının səbəbi nədir?",
    "opts": [
     "Ekvatorial qurşaq və müxtəlif yarımkürələrdən qidalanan qollar",
     "Hövzəsində küləklərin zəif olması",
     "Üzərində çoxlu su anbarının olması",
     "Yalnız And buzlaqlarının əriməsi"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Okean gəmiləri Amazonla hansı limana qədər qalxır?",
    "opts": [
     "Lima",
     "Manaus",
     "Resifi",
     "Monteviideo"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Parana çayının bolsulu dövrü hansı aylara düşür?",
    "opts": [
     "Mart–may",
     "Dekabr–fevral",
     "Sentyabr–noyabr",
     "İyun–avqust"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Tanqanika gölü nə ilə fərqlənir?",
    "opts": [
     "Afrikanın ən böyük sahəli gölüdür",
     "Dünyanın ən duzlu gölüdür",
     "Afrikanın ən dərin gölüdür",
     "Materikin süni gölüdür"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Dünyada şirin su çatışmazlığından əziyyət çəkən ölkələrin sayı neçədən çoxdur?",
    "opts": [
     "150",
     "20",
     "200",
     "80"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Dəniz sularının şirinləşdirilməsi neçədən çox ölkədə tətbiq edilir?",
    "opts": [
     "30",
     "10",
     "180",
     "100"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Okean şelfindən çıxarılan ən mühüm sərvətlər hansılardır?",
    "opts": [
     "Dəmir və mis",
     "Neft və təbii qaz",
     "Mərmər və qranit",
     "Qrafit və kükürd"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Yukon çayı təbiətinə görə hansı çayları xatırladır?",
    "opts": [
     "Sibir çaylarını",
     "Afrikanın tropik çaylarını",
     "Avstraliyanın quruyan çaylarını",
     "Aralıq dənizi çaylarını"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Nil üzərindəki iri su anbarı hansıdır?",
    "opts": [
     "Arqayl",
     "Atatürk",
     "Keban",
     "Nasir"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "ksq9-3-cetin": {
  "id": "ksq9-3-cetin",
  "code": "KSQ 3",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 3 (Çətin)",
  "level": "Çətin",
  "icon": "📕",
  "desc": "Su ehtiyatları və onların iqtisadi əhəmiyyəti – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 3,
  "questions": [
   {
    "q": "Bənddən hansı tərəfdə su anbarı yaranır?",
    "opts": [
     "Yalnız deltanın qurtaracağında",
     "Yuxarıda, dərənin enli hissəsində",
     "Çayın axmadığı suayırıcıda",
     "Aşağıda, çayın mənsəbində"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Üç Dərə layihəsinin əsas müsbət nəticələrindən biri hansıdır?",
    "opts": [
     "Daşqın təhlükəsinin azalması",
     "Çayın axınının tam dayanması",
     "Əhalinin köçürülməsinə ehtiyacın olmaması",
     "Ərazilərin su altında qalmaması"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "SES-lər istilik elektrik stansiyalarından ekoloji baxımdan niyə üstündür?",
    "opts": [
     "Çayın təbii rejiminə təsir etmir",
     "Balıqların miqrasiyasını asanlaşdırır",
     "Heç bir ərazini su altında qoymur",
     "Atmosferə karbon qazı atılmasını azaldır"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Norveçdə enerjiyə tələbatın neçə faizi SES-lərlə ödənilir?",
    "opts": [
     "36%",
     "76%",
     "56%",
     "96%"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Hansı ölkədə hidroenerji resurslarının mənimsənilmə faizi daha yüksəkdir?",
    "opts": [
     "İtaliya",
     "Hər üçündə eynidir",
     "Fransa",
     "İsveçrə"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Eyr gölünün sahəsinin quraqlıqda kiçilməsi nə ilə izah olunur?",
    "opts": [
     "Yağıntıdan asılı qidalanma və güclü buxarlanma ilə",
     "Okeana güclü axarı olması ilə",
     "Buzlaqların sürətlə əriməsi ilə",
     "Qabarma və çəkilmə hadisəsi ilə"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Missisipidə 2005-ci ildə hansı hadisə nəticəsində Yeni Orleanı su basdı?",
    "opts": [
     "Sunami şəhərə çatdı",
     "Katrina qasırğası dambaları dağıtdı",
     "Buzlaqlar qəfil əridi",
     "Su anbarı quraqlıqdan çatladı"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Cənubi Amerikanın İtaypu SES-i Paraqvayın elektrik tələbatının neçə faizini ödəyir?",
    "opts": [
     "7%",
     "90%",
     "20%",
     "50%"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Amazonun uzunluğu hansı çayların qovuşduğu yerdən hesablanır?",
    "opts": [
     "Rio-Neqru və Madeyra",
     "Maranyon və Ukayali",
     "Parana və Paraqvay",
     "Orinoko və Apure"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Hansı uyğunluq səhvdir?",
    "opts": [
     "Sitarium — İndoneziya",
     "Katatumbo — Marakaybo",
     "Tuqela — Afrika",
     "Temza — Fransa"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Asiyada axarsız hövzəyə tökülən çaylar hansılardır?",
    "opts": [
     "Amur, Yantszı, Xuanxe",
     "Qanq, Mekonq, Hind",
     "Ob, Yenisey, Lena",
     "Amudərya, Sırdərya, Tarim"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Yantszı hövzəsində Çin əhalisinin hansı hissəsi məskunlaşıb?",
    "opts": [
     "3/4",
     "1/10",
     "1/4",
     "2/3"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Kolumbiya və Kolorado çaylarının hidroenerji ilə zəngin olmasının səbəbi nədir?",
    "opts": [
     "Dağlıq ərazilərdən axmaları",
     "Axarsız göllərə tökülmələri",
     "Geniş ovalıqlardan axmaları",
     "İlboyu donmuş olmaları"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Azərbaycanda SES-lər ümumi elektrik enerjisinin təxminən neçə faizini verir (dərsliyə görə)?",
    "opts": [
     "47%",
     "27%",
     "7%",
     "67%"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Xuanxe və Yantszını birləşdirən süni su yolu necə adlanır?",
    "opts": [
     "Böyük kanal",
     "Panama kanalı",
     "Volqa–Don kanalı",
     "Süveyş kanalı"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Daşqınların tez-tez olmasına baxmayaraq Asiyanın musson çay vadilərində əhalinin sıx olmasının səbəbi nədir?",
    "opts": [
     "Qütb gündüzlərinin olması",
     "Zəlzələlərin tam olmaması",
     "Əkinçilik üçün münbit şərait",
     "Faydalı qazıntıların tükənməsi"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq9-4-asan": {
  "id": "ksq9-4-asan",
  "code": "KSQ 4",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 4 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Bioehtiyatlar və ekologiya – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 4,
  "questions": [
   {
    "q": "İnsanların istifadə edə biləcəyi bitki və canlı aləmə nə deyilir?",
    "opts": [
     "Rekreasiya",
     "İqlim ehtiyatı",
     "Mineral ehtiyat",
     "Bioloji ehtiyat"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Şimali Amerikada şirəsi sənaye əhəmiyyətli olan ağac hansıdır?",
    "opts": [
     "Qayınağacı",
     "Baobab",
     "Palma",
     "Heveya"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Tundra və meşə-tundrada qiymətli xəzi olan mühüm heyvan hansıdır?",
    "opts": [
     "Zebra",
     "Kenquru",
     "Şimal tülküsü",
     "Anakonda"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Amerika çöllərinin Şimal materikindəki adı nədir?",
    "opts": [
     "Pampa",
     "Preri",
     "Selva",
     "Savanna"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Cənubi Amerikada subtropik çöl zonası necə adlanır?",
    "opts": [
     "Tayqa",
     "Preri",
     "Sahel",
     "Pampa"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Cənubi Amerikanın ekvatorial meşələri necə adlanır?",
    "opts": [
     "Pampa",
     "Preri",
     "Selva",
     "Tundra"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Malyariya dərmanı hazırlanan ağac hansıdır?",
    "opts": [
     "Qayın",
     "Kinə ağacı",
     "Balsa",
     "Qırmızı ağac"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Dünyada ən yüngül oduncaqlı ağac hansıdır?",
    "opts": [
     "Akasiya",
     "Balsa",
     "Heveya",
     "Palıd"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Avstraliyada qoyunçuluqda məşhur cins hansıdır?",
    "opts": [
     "Merinos",
     "Balbas",
     "Qarakul",
     "Romanov"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Antarktidaya dair konvensiya hansı ildə imzalanıb?",
    "opts": [
     "1975",
     "1959",
     "1945",
     "1992"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "İnsanın iştirakı olmadan yaranan komplekslər necə adlanır?",
    "opts": [
     "Sənaye kompleksləri",
     "Antropogen landşaftlar",
     "Təbii landşaftlar",
     "Mədəni landşaftlar"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Su anbarı hansı landşafta aiddir?",
    "opts": [
     "Azonal təbii",
     "Zonal təbii",
     "Antropogen",
     "İntrazonal təbii"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Azonal landşaftları yaradan əsas amil nədir?",
    "opts": [
     "Relyef",
     "Enlik",
     "Saat qurşağı",
     "Meridian"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Beynəlxalq müstəqil ekoloji təşkilat hansıdır?",
    "opts": [
     "NATO",
     "OPEC",
     "UNESCO",
     "“Qrinpis”"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Heveyadan nə alınır?",
    "opts": [
     "Kofe",
     "Pambıq",
     "Kinə",
     "Kauçuk"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Antarktidanın buz örtüyünün maksimum qalınlığı nə qədərdir?",
    "opts": [
     "4500 m",
     "450 m",
     "8000 m",
     "1500 m"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq9-4-orta": {
  "id": "ksq9-4-orta",
  "code": "KSQ 4",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 4 (Orta)",
  "level": "Orta",
  "icon": "📘",
  "desc": "Bioehtiyatlar və ekologiya – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 4,
  "questions": [
   {
    "q": "Yer kürəsinin buz örtüyünün təxminən neçə faizi Antarktidadadır?",
    "opts": [
     "90%",
     "70%",
     "10%",
     "50%"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Qovunağacının başqa adı nədir?",
    "opts": [
     "Batat",
     "Maniok",
     "Papayya",
     "Heveya"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Qummiarabik hansı bitkinin gövdəsindən axan qatrandır?",
    "opts": [
     "Qayınağacı",
     "Seneqal akasiyası",
     "Balsa",
     "Heveya"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Savannalar Afrika ərazisinin neçə faizini əhatə edir?",
    "opts": [
     "20%",
     "10%",
     "40%",
     "70%"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Transamazon magistralı hansı iki şəhəri birləşdirir?",
    "opts": [
     "Lima və Resifi",
     "Bogota və Santyaqo",
     "Lima və Karakas",
     "Manaus və Buenos-Ayres"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Tropik səhraların zəif mənimsənilməsinin səbəbi nədir?",
    "opts": [
     "Rütubət çatışmazlığı",
     "Süxurların donmuş olması",
     "İfrat rütubət",
     "Günəş istiliyinin azlığı"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Qütb səhralarının zəif mənimsənilmə səbəblərindən biri hansıdır?",
    "opts": [
     "Rütubətin azlığı və istilik",
     "Bitki örtüyünün sıxlığı",
     "Günəş istiliyinin çatışmazlığı",
     "Əhalinin həddən çox olması"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Pambıq və şəkər qamışında məhsuldarlığın artmasının səbəbi nədir?",
    "opts": [
     "Meşələrin artırılması",
     "Suvarmadan imtina edilməsi",
     "Əkin sahələrinin azaldılması",
     "Genetik modifikasiya olunmuş sortlar"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Şirin yeraltı suların təsiri ilə formalaşan landşaftlar necə adlanır?",
    "opts": [
     "Zonal",
     "Antropogen",
     "Qütb",
     "İntrazonal"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Ətraf mühit ekoloji vəziyyətinə görə neçə qrupa ayrılır?",
    "opts": [
     "7",
     "3",
     "4",
     "5"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Təbiətin özünü bərpa edə bildiyi vəziyyət hansıdır?",
    "opts": [
     "Kollaps",
     "Faciəli",
     "Böhran",
     "Müvazinət"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Bioloji məhsuldarlığın əbədi itirildiyi vəziyyət hansıdır?",
    "opts": [
     "Böhran",
     "Müvazinət",
     "Kollaps",
     "Təbii"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Azərbaycanda landşaftlar neçə sinfə bölünür?",
    "opts": [
     "5",
     "2",
     "3",
     "4"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Antarktika sözünün mənası nəyi ifadə edir?",
    "opts": [
     "Arktikanın əksi",
     "Ağ torpaq",
     "Buzlu materik",
     "Cənub səhrası"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "ABŞ və Kanadanın iri taxıl ixracatçısı olması hansı zonadan istifadə ilə bağlıdır?",
    "opts": [
     "Tayqa",
     "Çöl zonası",
     "Tropik səhra",
     "Tundra"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Ekoloji monitorinqdə gün boyu aramsız tədqiqat aparan hansıdır?",
    "opts": [
     "Mobil post",
     "Stasionar laboratoriya",
     "Mini-laboratoriya",
     "Sorğu anketi"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq9-4-cetin": {
  "id": "ksq9-4-cetin",
  "code": "KSQ 4",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 4 (Çətin)",
  "level": "Çətin",
  "icon": "📕",
  "desc": "Bioehtiyatlar və ekologiya – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 4,
  "questions": [
   {
    "q": "“Ətraf mühitin qorunmasına dair qanunlar və maarifləndirmə tədbirləri sistemi” hansı anlayışdır?",
    "opts": [
     "Ekoloji böhran",
     "Ekoloji monitorinq",
     "Demoqrafik siyasət",
     "Ekoloji siyasət"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Torpaqların monitorinqində hansı meyar istifadə olunur?",
    "opts": [
     "Duzluluq və eroziya dərəcəsi",
     "Qırılmış meşələrin yaşı",
     "Günəşli saatların sayı",
     "Əhalinin cins tərkibi"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Şimal materiklərinin təbii zonalarının daha çox dəyişməsinin səbəbi nədir?",
    "opts": [
     "Daimi donuşluğun geniş olması",
     "Əhalinin demək olar olmaması",
     "Əlverişli relyef, iqlim və münbit torpaq",
     "Bioloji ehtiyatların kasıblığı"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Hansı sıra yalnız Cənub materiklərindən ibarətdir (materik kimi bütövlükdə Cənub yarımkürəsində)?",
    "opts": [
     "Avstraliya, Antarktida",
     "Afrika, Avrasiya",
     "Avrasiya, Avstraliya",
     "Şimali Amerika, Antarktida"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Qanq vadisindəki dağ yamaclarında çay plantasiyaları üçün hansı üsul tətbiq olunur?",
    "opts": [
     "Şirinləşdirmə",
     "Terraslama",
     "Meşəsalma",
     "Polderləşdirmə"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Amazon meşələrinin sürətlə azalmasının səbəbi hansıdır?",
    "opts": [
     "Buzlaşmanın güclənməsi",
     "Oduncaq tədarükü və plantasiyalar",
     "Yağıntının həddən artıq azlığı",
     "Əhalinin şəhərlərdən köçməsi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Antarktidada daş kömürün olması nəyi göstərir?",
    "opts": [
     "Materikdə sənaye inkişaf edib",
     "Materikdə keçmişdə zəngin bitki örtüyü olub",
     "Materik həmişə buzla örtülü olub",
     "Materik vulkanlardan ibarətdir"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Antarktidanın coğrafi mövqeyinə xas xüsusiyyət hansıdır?",
    "opts": [
     "Yalnız Qərb yarımkürəsindədir",
     "Şimal tropikində yerləşir",
     "Ekvator onu yarıya bölür",
     "Bütün sahillərdən yalnız şimala baxır"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Antarktida əvvəllər hansı qədim materikin tərkibində olub?",
    "opts": [
     "Baltika",
     "Avrasiya",
     "Lavrasiya",
     "Hondvana"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "GMO məhsulları ilə bağlı dərslikdə hansı fikir vurğulanır?",
    "opts": [
     "Heç bir ölkədə becərilmir",
     "İnsana zərərsizliyi tam sübut olunub",
     "Məhsuldarlığı həmişə azaldır",
     "İnsana təsiri hələ tam öyrənilməyib"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Atom-elektrik stansiyasında partlayış nəticəsində yaşayışı təhlükəli olan ərazi hansı vəziyyətə nümunədir?",
    "opts": [
     "Təbii vəziyyət",
     "Zonal qanunauyğunluq",
     "Faciəli vəziyyət",
     "Müvazinət vəziyyəti"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Ekoloji böhran zamanı əsas təhlükə nədir?",
    "opts": [
     "Günəş radiasiyasının yox olması",
     "Saat qurşaqlarının dəyişməsi",
     "Canlıların gələcək mövcudluğunun təhdid altında qalması",
     "Relyefin tamamilə hamarlaşması"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Cəngəlliklərdə palmanın neçədən çox növü var?",
    "opts": [
     "100",
     "30",
     "500",
     "10"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Antarktidaya dair konvensiyaya görə materik kimə məxsusdur?",
    "opts": [
     "Ona ilk çatan dövlətə",
     "Cənub yarımkürəsi ölkələrinə",
     "Heç bir dövlətə",
     "BMT-nin baş katibinə"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Braziliya qozu nə ilə zəngindir ki, “əti əvəz edən” adlanır?",
    "opts": [
     "Duzlarla",
     "Zülallarla",
     "Təbii kauçukla",
     "Lifli selüloza ilə"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Argentinada taxılçılığın inkişafı hansı sahənin də inkişafına səbəb olub?",
    "opts": [
     "Heyvandarlığın",
     "Dağ-mədən sənayesinin",
     "Alüminium sənayesinin",
     "Dəniz turizminin"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq9-5-asan": {
  "id": "ksq9-5-asan",
  "code": "KSQ 5",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 5 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Qədim və müasir sivilizasiyalar – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 5,
  "questions": [
   {
    "q": "Sivilizasiyadan əvvəlki ilk insan birlikləri necə adlanır?",
    "opts": [
     "Qəbilələr",
     "Respublikalar",
     "Korporasiyalar",
     "İttifaqlar"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Qədim sivilizasiya mərkəzlərindən biri hansıdır?",
    "opts": [
     "Braziliya",
     "Şumer",
     "Kanada",
     "Avstraliya"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Müasir dövrdə ən güclü sivilizasiyalar hansılardır?",
    "opts": [
     "Şərq və Qərb",
     "İnka və Astek",
     "Roma və Yunan",
     "Şumer və Maya"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Türk xalqlarının II əsrdən başlayan böyük miqrasiyası necə adlanır?",
    "opts": [
     "Böyük Coğrafi kəşflər",
     "Xalqların böyük köçü",
     "Səlib yürüşü",
     "Sənaye inqilabı"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Qədim ticarət yolu hansıdır?",
    "opts": [
     "Böyük kanal",
     "TANAP",
     "İpək yolu",
     "Transamazon"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Hazırda neçə müstəqil türk dövləti var (dərsliyə görə)?",
    "opts": [
     "9",
     "12",
     "3",
     "6"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Azərbaycan Demokratik Respublikası hansı ildə yaranıb?",
    "opts": [
     "1920",
     "1905",
     "1991",
     "1918"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Azərbaycanda sovet hakimiyyəti hansı ildə qurulub?",
    "opts": [
     "1937",
     "1920",
     "1918",
     "1922"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Bakıda 2016-cı ildən hansı yarış keçirilir?",
    "opts": [
     "Qış Olimpiadası",
     "Dünya futbol çempionatı",
     "Tur de Frans",
     "“Formula-1”"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "I Avropa Oyunları Bakıda hansı ildə keçirilib?",
    "opts": [
     "2012",
     "2015",
     "2017",
     "2019"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "2023-cü il üçün “Türk dünyasının mədəniyyət paytaxtı” hansı şəhər olub?",
    "opts": [
     "Şuşa",
     "Şəki",
     "Bakı",
     "Gəncə"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "TANAP hansı məhsulu nəql edir?",
    "opts": [
     "Neft",
     "Kömür",
     "Elektrik",
     "Təbii qaz"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Aralıq dənizi qədimdən nəyin inkişafı ilə seçilib?",
    "opts": [
     "Maralçılığın",
     "Ağac axıdılmasının",
     "Gəmiçiliyin",
     "Qış idmanının"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "“Böyük yeddilik” hansı qısa adla tanınır?",
    "opts": [
     "G-20",
     "BRİKS",
     "G-7",
     "OPEC"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Türklərin köçəri həyatda istifadə etdiyi yaşayış yeri hansıdır?",
    "opts": [
     "Yurta",
     "İqlu",
     "Kottec",
     "Viqvam"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Azərbaycan hansı iki qitənin qovşağında yerləşir?",
    "opts": [
     "Avropa və Afrika",
     "Asiya və Afrika",
     "Avropa və Asiya",
     "Asiya və Amerika"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq9-5-orta": {
  "id": "ksq9-5-orta",
  "code": "KSQ 5",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 5 (Orta)",
  "level": "Orta",
  "icon": "📘",
  "desc": "Qədim və müasir sivilizasiyalar – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 5,
  "questions": [
   {
    "q": "Sivilizasiyalar əsasən harada formalaşıb?",
    "opts": [
     "Antarktida sahillərində",
     "Okeanın dərinliyində",
     "Buzlaq zirvələrində",
     "Çay və dəniz sahillərində"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Sivilizasiyanın inkişafını ləngidə bilən amil hansıdır?",
    "opts": [
     "Ticarətin genişlənməsi",
     "Müharibə və epidemiya",
     "Elmin inkişafı",
     "Yazının yayılması"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Yerli xalqlar arasında “əriyib” qarışmaq necə adlanır?",
    "opts": [
     "Urbanizasiya",
     "Sənayeləşmə",
     "Emiqrasiya",
     "Assimilyasiya"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Slavyan mədəniyyəti əsasən hansı təbii mühitlə bağlıdır?",
    "opts": [
     "Meşə",
     "Tundra",
     "Okean",
     "Səhra"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Qərb sivilizasiyasının müasir sərhədlərinə Avropadan kənarda hansı ərazi daxildir?",
    "opts": [
     "Avstraliya və Yeni Zelandiya",
     "Ərəbistan yarımadası",
     "Mərkəzi Afrika",
     "Orta Asiya səhraları"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "TANAP kəmərinin uzunluğu neçədir?",
    "opts": [
     "854 km",
     "1854 km",
     "5000 km",
     "3000 km"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Şimal–Cənub nəqliyyat yolu layihəsi ilk olaraq hansı ölkələr arasında qəbul edilib?",
    "opts": [
     "Misir, İsrail, İtaliya",
     "Çin, Yaponiya, Koreya",
     "Rusiya, İran, Hindistan",
     "Türkiyə, Gürcüstan, Yunanıstan"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Azərbaycanın 2022-ci ildə xarici ticarət dövriyyəsi neçə mlrd. dollar olub?",
    "opts": [
     "52,6",
     "152,6",
     "300",
     "12,6"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "ADR-in əsas ideologiyası nəyə yönəlmişdi?",
    "opts": [
     "Müstəmləkələr yaratmağa",
     "Köçəri həyata qayıtmağa",
     "Şərq və Qərb mədəniyyətinin sintezinə",
     "Dünyadan tam təcrid olunmağa"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Azərbaycan xalqının formalaşmasında hansı tayfalar mühüm rol oynayıb?",
    "opts": [
     "Viking, got, hun-alman",
     "Maya, inka, astek",
     "Zulu, masai, bantu",
     "Oğuz, qıpçaq, qarluq"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "VII əsrdə ərəblərin Qafqaza yürüşü nə ilə nəticələndi?",
    "opts": [
     "İslam dininin yayılması ilə",
     "Sovet hakimiyyəti ilə",
     "Xristianlığın ləğvi və köçlə",
     "Sənaye inqilabı ilə"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "YUNESKO-nun mədəni irs siyahısında olan Azərbaycan nümunəsi hansıdır?",
    "opts": [
     "Kəllə qənd",
     "Niaqara",
     "Muğam",
     "Uluru"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "G-7-yə 1976-cı ildə hansı ölkənin qoşulması ilə bu ad yaranıb?",
    "opts": [
     "Rusiya",
     "İtaliya",
     "Yaponiya",
     "Kanada"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "1950-ci illərdən iqtisadi gücü sürətlə artan Asiya ölkəsi hansıdır?",
    "opts": [
     "Nepal",
     "Yaponiya",
     "Monqolustan",
     "Əfqanıstan"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Şimali Afrika ölkəsi hansıdır?",
    "opts": [
     "Sloveniya",
     "Xorvatiya",
     "Tunis",
     "İsrail"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Qaqauz və karaimlər hansı irqin əlamətlərinə malikdir?",
    "opts": [
     "Negroid",
     "Avropoid",
     "Monqoloid",
     "Avstraloid"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq9-5-cetin": {
  "id": "ksq9-5-cetin",
  "code": "KSQ 5",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 5 (Çətin)",
  "level": "Çətin",
  "icon": "📕",
  "desc": "Qədim və müasir sivilizasiyalar – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 5,
  "questions": [
   {
    "q": "Hansı xronoloji ardıcıllıq düzgündür?",
    "opts": [
     "İslamın yayılması, ölkənin bölünməsi, ADR, sovet dövrü",
     "ADR, islamın yayılması, sovet dövrü, bölünmə",
     "Sovet dövrü, ADR, bölünmə, islamın yayılması",
     "Bölünmə, ADR, islamın yayılması, sovet dövrü"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "XVIII əsrin sonu – XIX əsrin əvvəlində Azərbaycan ərazisi uğrunda hansı dövlətlər müharibə aparırdı?",
    "opts": [
     "Çin və Monqolustan",
     "İran və Rusiya",
     "Britaniya və Fransa",
     "Osmanlı və Misir"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Türk xalqlarının zahiri görünüşü haqqında doğru fikir hansıdır?",
    "opts": [
     "Hamısı yalnız avropoiddir",
     "Heç bir irqi əlamətə malik deyil",
     "Hamısı yalnız monqoloiddir",
     "Müxtəlif irqlərin əlamətlərini daşıyırlar"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Uyğur, yakut və qırğızlar əsasən hansı irqin əlamətlərinə malikdir?",
    "opts": [
     "Avropoid",
     "Monqoloid",
     "Avstraloid",
     "Negroid"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Avropa–Asiya sərhədi barədə doğru fikir hansıdır?",
    "opts": [
     "Okeanla ayrıldığı üçün mübahisəsizdir",
     "Müxtəlif dövrlərdə fərqli xətlər qəbul edilib",
     "Yalnız siyasi sərhədlərlə eynidir",
     "Qədimdən heç vaxt dəyişməyib"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Güclü sivilizasiyalar haqqında doğru nəticə hansıdır?",
    "opts": [
     "Heç vaxt təbiətdən asılı olmur",
     "Yalnız bir materikdə yaranır",
     "Əbədi dəyişməz qalır",
     "Zəifləyə və yerini başqasına verə bilər"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "G-20-də Qərbi Avropa ölkələrindən hansı qrup ayrıca təmsil olunur?",
    "opts": [
     "Belçika, Niderland, Avstriya, İsveç",
     "Britaniya, Almaniya, Fransa, İtaliya",
     "Norveç, Danimarka, İsveçrə, İslandiya",
     "Portuqaliya, Yunanıstan, İrlandiya, Malta"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Azərbaycanın coğrafi mövqeyinin qədim şəhərlərin inkişafına təsiri nə ilə bağlı idi?",
    "opts": [
     "Okeana birbaşa çıxışı ilə",
     "Ekvatora yaxınlığı ilə",
     "Qütb qurşağında olması ilə",
     "Ticarət yolları üzərində yerləşməsi ilə"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "XX əsrin əvvəlində xalqı islam kimliyindən milli kimliyə keçirmək kimlərin arzusu idi?",
    "opts": [
     "Avropada təhsil almış ziyalıların",
     "Köçəri tayfa başçılarının",
     "Xarici tacirlərin",
     "Orta əsr hökmdarlarının"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Ərazisindən Şimal–Cənub magistralının keçməsi Azərbaycana nə verir?",
    "opts": [
     "Yeni iqlim qurşağı",
     "Zəlzələ təhlükəsinin azalması",
     "Tranzit gəlirləri və iqtisadi inkişaf",
     "Okean limanları"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Hansı ölkə türk dövlətlərindən deyil?",
    "opts": [
     "Özbəkistan",
     "Türkmənistan",
     "Qırğızıstan",
     "Tacikistan"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Səhra və yarımsəhra ərazilərinin kənd təsərrüfatı üçün üstünlüyü nədir?",
    "opts": [
     "İstiliksevən bitkilər üçün bol Günəş istiliyi",
     "Daimi donuşluq",
     "Təbii rütubətin çoxluğu",
     "Sıx meşə örtüyü"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Ekvatorial meşə ölkələrində bataqlıqlaşmanın səbəbi nədir?",
    "opts": [
     "Güclü buxarlanma və quraqlıq",
     "Daimi donuşluq",
     "Həddən artıq yağıntı",
     "Küləklərin qum gətirməsi"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Buzlaq və donuşluq zonasının iqtisadi əhəmiyyəti əsasən nədədir?",
    "opts": [
     "Çay və çəltik plantasiyalarında",
     "Pambıq və kakao əkinində",
     "Neft, mis, qızıl kimi ehtiyatlarda",
     "Sıx kənd yaşayışında"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Mədəniyyətlərin Azərbaycanda Şərq–Qərb sintezi hansı sahədə də özünü göstərir?",
    "opts": [
     "Xarici investisiyalar və beynəlxalq banklarla əməkdaşlıqda",
     "Çayların axarında",
     "Saat qurşaqlarının ləğvində",
     "Relyefin dəyişməsində"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Hazırda Qərbdən Şərqə yox, Şərqdən Qərbə mədəni axının artmasının əsas vasitəsi nədir?",
    "opts": [
     "Buzlaqların hərəkəti",
     "Qabarmalar",
     "İnsanların miqrasiyası",
     "Saat fərqi"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq9-6-asan": {
  "id": "ksq9-6-asan",
  "code": "KSQ 6",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 6 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Dünya əhalisinin müxtəlifliyi – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 6,
  "questions": [
   {
    "q": "Əhalinin təbii artımı nəyin fərqidir?",
    "opts": [
     "Şəhər və kənd əhalisi",
     "Gələnlər və gedənlər",
     "Kişilər və qadınlar",
     "Doğum və ölüm"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Ölümün az, doğumun çox olması ilə əhalinin kəskin artması necə adlanır?",
    "opts": [
     "Demoqrafik qocalma",
     "Demoqrafik partlayış",
     "Urbanizasiya",
     "Depopulyasiya"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Əhalinin sayını tənzimləmək üçün dövlət tədbirləri necə adlanır?",
    "opts": [
     "Demoqrafik siyasət",
     "Gömrük siyasəti",
     "Ekoloji siyasət",
     "Vergi siyasəti"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Təbii artımın kəskin dəyişməsi necə adlanır?",
    "opts": [
     "Demoqrafik yük",
     "İşsizlik",
     "Demoqrafik inqilab",
     "Miqrasiya"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Doğumun ən yüksək olduğu region hansıdır?",
    "opts": [
     "Afrika",
     "Avstraliya",
     "Şimali Amerika",
     "Avropa"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Dərsliyə görə əmək ehtiyatları hansı yaş qrupunu əhatə edir?",
    "opts": [
     "0–15",
     "65 yaşdan yuxarı",
     "10–40",
     "16–65"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Yaşlı əhalinin payı ən çox olan ölkə (dərsliyə görə) hansıdır?",
    "opts": [
     "İsveç",
     "Uqanda",
     "Mali",
     "Niger"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Təbii artıma görə dünyada birinci yeri tutan ölkə (dərsliyə görə) hansıdır?",
    "opts": [
     "İtaliya",
     "Fransa",
     "Yaponiya",
     "Niger"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Ölkəyə daimi yaşamağa gəlmək necə adlanır?",
    "opts": [
     "Urbanizasiya",
     "İmmiqrasiya",
     "Emiqrasiya",
     "Assimilyasiya"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Ölkəni tərk edib getmək necə adlanır?",
    "opts": [
     "Reemiqrasiya",
     "İmmiqrasiya",
     "Emiqrasiya",
     "Turizm"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Azərbaycanda Ailə Məcəlləsində ideal ailə hansı sayılır?",
    "opts": [
     "Uşaqsız",
     "Yeddiuşaqlı",
     "Üçuşaqlı",
     "Birüşaqlı"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Almaniyada xarici işçilər necə adlandırılır?",
    "opts": [
     "Turist",
     "Qastarbayter",
     "Missioner",
     "Ekspedisiyaçı"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Yaş-cins piramidası nəyi göstərir?",
    "opts": [
     "Nəqliyyat yollarının sıxlığını",
     "Sənaye sahələrinin yerini",
     "Əhalinin yaş və cins tərkibini",
     "Ölkənin relyef quruluşunu"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "2023-cü ildə Azərbaycan əhalisinin sayı nə qədər olub?",
    "opts": [
     "10 milyondan çox",
     "8 milyon",
     "5 milyondan az",
     "15 milyondan çox"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Dünyanın əsas immiqrasiya regionlarından biri hansıdır?",
    "opts": [
     "Sahel",
     "Qərbi Avropa",
     "Antarktida",
     "Mərkəzi Afrika"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "İş axtaran, lakin işi olmayan əmək qabiliyyətlilər kimlərdir?",
    "opts": [
     "Məşğullar",
     "Uşaqlar",
     "Təqaüdçülər",
     "İşsizlər"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "ksq9-6-orta": {
  "id": "ksq9-6-orta",
  "code": "KSQ 6",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 6 (Orta)",
  "level": "Orta",
  "icon": "📘",
  "desc": "Dünya əhalisinin müxtəlifliyi – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 6,
  "questions": [
   {
    "q": "Demoqrafik yük nəyi ifadə edir?",
    "opts": [
     "Əhalinin ərazi vahidinə nisbətini",
     "Kişilərin qadınlara nisbətini",
     "Doğulanların ölənlərə nisbətini",
     "Əmək qabiliyyəti olmayanların məşğul əhaliyə nisbətini"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "XX əsrin əvvəlində ölümün azalmasının əsas səbəbi nə idi?",
    "opts": [
     "Səhiyyənin və həyat şəraitinin yaxşılaşması",
     "Kənd əməyinin artması",
     "Müharibələrin artması",
     "Epidemiyaların yayılması"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Aqrar ölkələrdə doğumun yüksək olmasının səbəblərindən biri hansıdır?",
    "opts": [
     "Ailə planlaşdırması",
     "Qadınların ictimai fəallığı",
     "Şəhər həyat tərzi",
     "İşçi qüvvəsinə ehtiyac"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Təbii artımın XX əsrin II yarısında azalmasına hansı amil təsir edib?",
    "opts": [
     "Kənd əhalisinin artması",
     "Təbabətin geriləməsi",
     "Təhsilin zəifləməsi",
     "Ailə planlaşdırması siyasəti"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Demoqrafik partlayışın ən başlıca problemi hansıdır?",
    "opts": [
     "Yaşlıların çoxluğu",
     "Şəhərlərin boşalması",
     "Ərzaq problemi",
     "İşçi qıtlığı"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Afrika ölkələrinin əksəriyyətində təbii artım hər 1000 nəfərə neçədir?",
    "opts": [
     "50–60",
     "25–35",
     "8–10",
     "2–5"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "BƏƏ və Küveytdə işləyən əhalinin neçə faizi mühacirdir?",
    "opts": [
     "80–90%",
     "50–55%",
     "30–40%",
     "10–20%"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Demoqrafik qocalmanın başlanğıcı yaşlıların hansı payı ilə müəyyən edilir?",
    "opts": [
     "30–35%",
     "2–4%",
     "5–7%",
     "12–14%"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Azərbaycanda 2023-cü ildə təbii artım hər 1000 nəfərə neçə olub?",
    "opts": [
     "24,6",
     "14,6",
     "4,6",
     "0,6"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Azərbaycanda cins tərkibində doğru göstərici hansıdır?",
    "opts": [
     "Kişilər 55%, qadınlar 45%",
     "Qadınlar 50,1%, kişilər 49,9%",
     "Qadınlar 60%, kişilər 40%",
     "Kişilər 52%, qadınlar 48%"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Azərbaycanda orta ömür müddəti neçə yaşdır (2023)?",
    "opts": [
     "72,6",
     "62,6",
     "83,8",
     "82,2"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Hindistanda hər 1000 kişiyə neçə qadın düşür?",
    "opts": [
     "1100",
     "500",
     "940",
     "1040"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Dünya əhalisinin neçə faizi məşğul əhalidir?",
    "opts": [
     "90%",
     "45%",
     "15%",
     "70%"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Lüksemburqda əcnəbilərin payı təxminən neçə faizdir?",
    "opts": [
     "87%",
     "47%",
     "7%",
     "17%"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Doğumun məhdudlaşdırılmasının qadağan olduğu ölkə hansıdır?",
    "opts": [
     "İsveç",
     "Fransa",
     "Səudiyyə Ərəbistanı",
     "Yaponiya"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "İmmiqrantların əsas köç səbəbi nədir?",
    "opts": [
     "Yüksək əməkhaqqı və yaxşı həyat şəraiti",
     "Sənayenin olmaması",
     "Quraqlıq axtarışı",
     "Daha aşağı həyat səviyyəsi"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq9-6-cetin": {
  "id": "ksq9-6-cetin",
  "code": "KSQ 6",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 6 (Çətin)",
  "level": "Çətin",
  "icon": "📕",
  "desc": "Dünya əhalisinin müxtəlifliyi – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 6,
  "questions": [
   {
    "q": "Ölkədə 4 mln. əmək ehtiyatı, onlardan 0,6 mln. işsiz var. İşsizlik səviyyəsi neçədir?",
    "opts": [
     "15%",
     "40%",
     "24%",
     "6%"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Ölkədə doğum 30‰, ölüm 8‰-dir. Təbii artım neçədir?",
    "opts": [
     "12‰",
     "22‰",
     "3,7‰",
     "38‰"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Əhalisi 10 mln. olan ölkədə 3,5 mln. uşaq, 2 mln. təqaüdçü, 0,5 mln. yayınan var. Əmək ehtiyatı neçə mln.-dur?",
    "opts": [
     "6,5",
     "4",
     "6",
     "8"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Piramidanın oturacağı enli, zirvəsi dardırsa, bu nəyi göstərir?",
    "opts": [
     "Doğum çox aşağıdır",
     "Yaşlıların payı çox yüksəkdir",
     "Doğum yüksək, uşaqların payı çoxdur",
     "Təbii artım mənfidir"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Yaşlı qruplarda qadınların üstünlüyü nə ilə bağlıdır?",
    "opts": [
     "Qadınların daha uzunömürlü olması ilə",
     "Kişilərin hamısının mühacirəti ilə",
     "Qadınların gec evlənməsi ilə",
     "Qızların daha çox doğulması ilə"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Uşaqların payı 40–45%, yaşlıların payı 5%-dən azdırsa, ölkə üçün nə səciyyəvidir?",
    "opts": [
     "Mənfi təbii artım",
     "Demoqrafik qocalma",
     "Çox uzun orta ömür",
     "Ənənəvi artım tipi və yüksək doğum"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Dərsliyin təsnifatında I tip əhali artımı nə ilə səciyyələnir?",
    "opts": [
     "Doğum və ölüm çox yüksək",
     "Demoqrafik partlayış",
     "Doğum və ölüm aşağı, təbii artım az",
     "Doğum çox yüksək, ölüm aşağı"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Avstraliyada əhali artımı əsasən nə hesabına baş verir?",
    "opts": [
     "Emiqrasiya",
     "Çox yüksək doğum",
     "Ölümün artması",
     "İmmiqrasiya"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "2023-cü ildə Azərbaycana 2869 nəfər gəlib, 1069 nəfər gedib. Miqrasiya saldosu neçədir?",
    "opts": [
     "+1800",
     "−1800",
     "+3938",
     "+1069"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Doğulanların 53%-i oğlandırsa, 1000 körpədən neçəsi qızdır?",
    "opts": [
     "470",
     "460",
     "503",
     "530"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Şəhərləşmənin doğuma təsiri adətən necədir?",
    "opts": [
     "Ailədə uşaq sayı artır",
     "Heç bir təsiri olmur",
     "Demoqrafik partlayış yaradır",
     "Ailədə uşaq sayı azalır"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Dünyada hər 100 məşğul şəxs təxminən neçə uşaq və təqaüdçünü təmin edir?",
    "opts": [
     "10",
     "70",
     "30",
     "150"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "İşləmək istəməyən və fəal iş axtarmayan yetkin şəxs hansı qrupa aid edilir?",
    "opts": [
     "Təqaüdçülər",
     "Məşğullar",
     "İşsizlər",
     "İşləməkdən yayınanlar"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Xarici işçiyə xüsusi icazə tələb olunmayan hal hansıdır?",
    "opts": [
     "Sərhədi qanunsuz keçən şəxs",
     "Vizasız ezamiyyətə gedən hər kəs",
     "Avropa Birliyi vətəndaşının üzv ölkədə işləməsi",
     "İnkişaf etməkdə olan ölkədən gəliş"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Asiya, Afrika, Latın Amerikasında əhalinin çoxluğunun səbəbi nədir?",
    "opts": [
     "Güclü immiqrasiya",
     "Yüksək doğum və nisbətən aşağı ölüm",
     "Uzunmüddətli demoqrafik qocalma",
     "Aşağı doğum və yüksək ölüm"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Qərbi Avropa hökumətlərinin demoqrafik siyasəti əsasən nəyə yönəlib?",
    "opts": [
     "Kənd əməyinin artırılmasına",
     "Orta ömrün azaldılmasına",
     "Doğumun artırılmasına",
     "Doğumun məhdudlaşdırılmasına"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq9-7-asan": {
  "id": "ksq9-7-asan",
  "code": "KSQ 7",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 7 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "İqtisadi-sosial həyat və onun inkişaf yolları – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 7,
  "questions": [
   {
    "q": "İqtisadiyyatın neçə sektoru var (dərsliyə görə)?",
    "opts": [
     "6",
     "2",
     "3",
     "4"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Təbiətdən birbaşa istifadə edən sahələr hansı sektora aiddir?",
    "opts": [
     "Dördüncü",
     "Birinci",
     "Üçüncü",
     "İkinci"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Ehtiyatların emalı hansı sektora aiddir?",
    "opts": [
     "Üçüncü",
     "Birinci",
     "İkinci",
     "Dördüncü"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Xidmət sahələri hansı sektoru təşkil edir?",
    "opts": [
     "İkinci",
     "Birinci",
     "Üçüncü",
     "Dördüncü"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Filizlərin əridilməsi və prokat hansı sahəyə aiddir?",
    "opts": [
     "Yüngül sənaye",
     "Qida sənayesi",
     "Metallurgiya",
     "Maşınqayırma"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Geyim və ayaqqabı istehsalı hansı sahədir?",
    "opts": [
     "Meşə sənayesi",
     "Energetika",
     "Kimya sənayesi",
     "Yüngül sənaye"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Qida sənayesi xammalı əsasən haradan alır?",
    "opts": [
     "Energetikadan",
     "Metallurgiyadan",
     "Rabitədən",
     "Kənd təsərrüfatından"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "İstehsal vasitələri istehsal edən sənaye necə adlanır?",
    "opts": [
     "Yüngül sənaye",
     "Qida sənayesi",
     "Ağır sənaye",
     "Xidmət"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Məhsulun istehsalı və daşınmasına çəkilən xərc necə adlanır?",
    "opts": [
     "Maya dəyəri",
     "Vergi",
     "Faiz",
     "Mənfəət"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Müəyyən qiymətlə məhsul almaq istəyi necə adlanır?",
    "opts": [
     "Tələb",
     "Rəqabət",
     "Təklif",
     "Gəlir"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Gəlir əldə etmək üçün biznes yaradan şəxs kimdir?",
    "opts": [
     "İstehlakçı",
     "İşsiz",
     "Təqaüdçü",
     "Sahibkar"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Dövlət büdcəsinə icbari ödəniş necə adlanır?",
    "opts": [
     "Mənfəət",
     "Vergi",
     "Kredit",
     "Səhm"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Dövlət xidmətlərini bir yerdən göstərən Azərbaycan modeli hansıdır?",
    "opts": [
     "“Silikon vadisi”",
     "“ASAN xidmət”",
     "“Təmiz şəhər”",
     "“Qrinpis”"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "“Tüstüsüz sənaye” adlanan sahə hansıdır?",
    "opts": [
     "Kimya",
     "Turizm",
     "Metallurgiya",
     "Energetika"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "ABŞ-ın yüksək texnologiya mərkəzi hansıdır?",
    "opts": [
     "Silikon vadisi",
     "Böyük düzənliklər",
     "Yeni Orlean",
     "Ölüm dərəsi"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Filizin qarışıqlardan təmizlənməsi necə adlanır?",
    "opts": [
     "Saflaşdırma",
     "Qəlibləmə",
     "Qaynaq",
     "Prokat"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq9-7-orta": {
  "id": "ksq9-7-orta",
  "code": "KSQ 7",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 7 (Orta)",
  "level": "Orta",
  "icon": "📘",
  "desc": "İqtisadi-sosial həyat və onun inkişaf yolları – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 7,
  "questions": [
   {
    "q": "Kənd təsərrüfatının təbiətdən asılılığını nə azaldır?",
    "opts": [
     "Əl əməyi",
     "İstixana və fermalar",
     "Quraqlıq",
     "Meşələrin qırılması"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Ölkədə Daşkəsən filizsaflaşdırma müəssisəsi hansı prinsiplə yerləşdirilib?",
    "opts": [
     "Limana yaxınlıq",
     "İstehlakçıya yaxınlıq",
     "Turizmə yaxınlıq",
     "Xammala yaxınlıq"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Alüminium sənayesi əsasən haraya yaxın yerləşdirilir?",
    "opts": [
     "Meşə zolaqlarına",
     "Turizm mərkəzlərinə",
     "Ucuz elektrik enerjisinə",
     "Taxıl sahələrinə"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Gəncədəki alüminium müəssisəsinə xammal haradan gəlir?",
    "opts": [
     "Zəylik alunit yatağından",
     "Naftalandan",
     "Daşkəsən neft yatağından",
     "Neft Daşlarından"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Zəngin mis yataqları əsasən hansı qurşaqdadır?",
    "opts": [
     "Turan düzənliyində",
     "Sahel qurşağında",
     "Alp ovalığında",
     "And mis qurşağında"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "İşgüzar xidmətə aid nümunə hansıdır?",
    "opts": [
     "Reklam",
     "Dərzi",
     "Kimyəvi təmizləmə",
     "Bərbərxana"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Fərdi xidmətə aid nümunə hansıdır?",
    "opts": [
     "Reklam",
     "Bank marketinqi",
     "Dərzi",
     "Hüquq məsləhətxanası"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Sosial xidmətə aid nümunə hansıdır?",
    "opts": [
     "Prokat",
     "Səhiyyə",
     "Reklam",
     "Bərbərxana"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Qrafikdə tələb və təklifin kəsişdiyi nöqtə nədir?",
    "opts": [
     "Maya nöqtəsi",
     "Tarazlıq nöqtəsi",
     "Vergi nöqtəsi",
     "Böhran nöqtəsi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Eyni məhsul istehsalçıları arasındakı yarış necə adlanır?",
    "opts": [
     "Rəqabət",
     "Kooperasiya",
     "İnhisar",
     "İnflyasiya"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Arıçılıq əsasən harada inkişaf edir?",
    "opts": [
     "Qütb buzlaqlarında",
     "Dağlıq ərazilərdə və çəmənliklərdə",
     "Sıx sənaye şəhərlərində",
     "Tropik səhralarda"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Maralçılıq hansı ərazilər üçün səciyyəvidir?",
    "opts": [
     "Subtropik sahillər",
     "Tropik səhralar",
     "Şimal rayonları",
     "Ekvatorial meşələr"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Aqroiqlim ehtiyatlarına hansı aiddir?",
    "opts": [
     "Mis filizinin ehtiyatı",
     "Yolların uzunluğu",
     "Zavodların sayı",
     "Günəşli saatların cəmi"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Dünyada turizmdə çalışanların sayı neçədən çoxdur?",
    "opts": [
     "30 milyon",
     "1 milyard",
     "3 milyon",
     "300 milyon"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Turizmin ənənəvi “SSS” etalonu nəyi ifadə edir?",
    "opts": [
     "Dəniz, günəş, qum",
     "Sənaye, su, səhra",
     "Dağ, qar, meşə",
     "Şəhər, muzey, bazar"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Üçüncü sektorda çalışanların payı ən yüksək olan ölkələr hansılardır?",
    "opts": [
     "Uqanda və Ruanda",
     "Efiopiya və Mozambik",
     "ABŞ və Yaponiya",
     "Nepal və Butan"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq9-7-cetin": {
  "id": "ksq9-7-cetin",
  "code": "KSQ 7",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "9-cu sinif · KSQ 7 (Çətin)",
  "level": "Çətin",
  "icon": "📕",
  "desc": "İqtisadi-sosial həyat və onun inkişaf yolları – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 9,
  "num": 7,
  "questions": [
   {
    "q": "Bir ton süxurdan 5–10 kq mis alınır. Buna görə saflaşdırma müəssisəsi harada qurulmalıdır?",
    "opts": [
     "Yatağın yaxınlığında",
     "İstehlak bazarında",
     "Turizm zonasında",
     "Uzaq limanda"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Xaricdən dəniz yolu ilə gətirilən xammalla işləyən zavod harada qurulmalıdır?",
    "opts": [
     "Materikin mərkəzində",
     "Yüksək dağlarda",
     "Sahilboyunda",
     "Buzlaq zonasında"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "20 ton süxurdan ən çox neçə kq mis almaq olar (1 tondan 5–10 kq)?",
    "opts": [
     "30 kq",
     "100 kq",
     "200 kq",
     "2000 kq"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Alma fermerdən 2 manata alınır, tələb artanda market 3 manat təklif edir. 200 kq üçün nə qədər ödəniləcək?",
    "opts": [
     "500 manat",
     "600 manat",
     "203 manat",
     "400 manat"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Qiymət sabit qalıb tələb artsa, təklif isə dəyişməsə nə yaranar?",
    "opts": [
     "Qıtlıq",
     "Maya dəyərinin sıfırlanması",
     "Artıq məhsul",
     "İşsizliyin mütləq artımı"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Geridə qalmış ölkələrin təsərrüfat quruluşu üçün nə səciyyəvidir?",
    "opts": [
     "Əhalinin çoxu dördüncü sektorda çalışır",
     "Ağır sənaye üstünlük təşkil edir",
     "Əhalinin çoxu birinci sektorda çalışır",
     "Xidmət payı 70%-dir"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Dördüncü sektora hansı aiddir?",
    "opts": [
     "Ağac emalı",
     "Elmi tədqiqat və informasiya idarəetməsi",
     "Taxılçılıq",
     "Kömür hasilatı"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Silikon vadisi tipli müəssisələr üçün əsas yerləşdirmə amili nədir?",
    "opts": [
     "Ucuz filiz yatağı",
     "Meşə ehtiyatı",
     "Geniş otlaqlar",
     "Yüksək ixtisaslı kadrlar"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "İqtisadi-coğrafi mövqe müəssisə üçün nəyi ifadə edir?",
    "opts": [
     "Sahibkarın yaşadığı ölkə",
     "Binanın rəngi və ölçüsü",
     "Magistral, enerji və su mənbəyinə yaxınlığı",
     "Yalnız dəniz səviyyəsindən hündürlüyü"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Maralçılıq, atçılıq, arıçılıq misalları nəyi göstərir?",
    "opts": [
     "Sənaye torpaqdan asılıdır",
     "Bütün sahələr sahildə yerləşir",
     "Heyvandarlıq iqlimdən asılı deyil",
     "Heyvandarlıq təbii şəraitdən asılıdır"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Azərbaycan 1900-cü ilə qədər hansı tipli ölkə idi?",
    "opts": [
     "Yüksək texnologiyalı",
     "Aqrar",
     "Postindustrial",
     "Turizm ölkəsi"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Azərbaycanda adambaşına illik gəlir 2000-ci ildə 508,9, 2023-cü ildə 6844,9 manatdır. Artım təxminən neçə dəfədir?",
    "opts": [
     "3 dəfə",
     "13 dəfə",
     "7 dəfə",
     "20 dəfə"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "“ASAN xidmət” mərkəzlərində göstərilən xidmət növü neçədən çoxdur?",
    "opts": [
     "360",
     "1000",
     "36",
     "160"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Kimya sənayesinin mahiyyəti nədir?",
    "opts": [
     "Ərzaq məhsullarının satışı",
     "Elektrik enerjisinin daşınması",
     "Yalnız oduncaq tədarükü",
     "Təbii materialları əvəz edən süni materiallar"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Mineral xammalın 90%-dən çoxu neçəyə qədər ehtiyatın payına düşür?",
    "opts": [
     "20",
     "50",
     "200",
     "5"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "LLLL turizm istiqamətinə hansı xüsusiyyət daxildir?",
    "opts": [
     "Turistlərin sayının limitsiz artırılması",
     "Kütləvi çimərlik istirahəti",
     "Ağır sənayenin tanıtımı",
     "Turist sayının məhdudlaşdırılması"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "bsq9-1": {
  "id": "bsq9-1",
  "code": "BSQ 1",
  "kind": "Böyük Summativ Qiymətləndirmə",
  "title": "9-cu sinif · BSQ 1",
  "level": "Qarışıq",
  "icon": "🎓",
  "desc": "Yer kürəsinin təbiəti və onun təsərrüfat əhəmiyyəti – 1-ci bölmə üzrə.",
  "pass": 50,
  "time": 3600,
  "shuffle": true,
  "grade": 9,
  "num": 1,
  "questions": [
   {
    "q": "Coğrafi xəritədə kəmiyyətin ərazi üzrə dəyişməsini ştrix və rənglə göstərən üsul hansıdır?",
    "opts": [
     "Plan",
     "Xəritə-sxem",
     "Kartoqram",
     "Kartodiaqram"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Horizontallar bir-birinə yaxındırsa, yamac necədir?",
    "opts": [
     "Bataqlıq",
     "Düz",
     "Dik",
     "Mail"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Miqyas 1 : 50 000-dirsə, xəritədəki 4 sm həqiqətdə neçə kilometrdir?",
    "opts": [
     "8 km",
     "2 km",
     "0,2 km",
     "20 km"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Skandinaviyada fyordların yaranması nə ilə bağlıdır?",
    "opts": [
     "Vulkan püskürmələri",
     "Küləyin akkumulyasiyası",
     "Qədim buzlaqların fəaliyyəti",
     "Karst prosesləri"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Platformalara hansı iri relyef formaları uyğundur?",
    "opts": [
     "Vulkan konusları",
     "Geniş düzənliklər",
     "Cavan hündür dağlar",
     "Dərin okean novları"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Qırılmalar arasında qalxmış blok necə adlanır?",
    "opts": [
     "Fyord",
     "Sinklinal",
     "Qraben",
     "Horst"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "23 sentyabrda Günəş harada zenitdə olur?",
    "opts": [
     "Cənub qütbündə",
     "Ekvatorda",
     "Cənub tropikində",
     "Şimal tropikində"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "II saat qurşağında saat 09:00-dırsa, VI qurşaqda saat neçədir?",
    "opts": [
     "11:00",
     "13:00",
     "15:00",
     "05:00"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Orta meridianı 60° ş.u. olan saat qurşağı hansıdır?",
    "opts": [
     "III",
     "VI",
     "V",
     "IV"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Şimal yarımkürəsində cənub yamaclarının daha isti olmasının səbəbi nədir?",
    "opts": [
     "Daha hündürdə yerləşməsi",
     "Küləyin olmaması",
     "Yağıntının daha çox olması",
     "Günəş şüalarının daha böyük bucaqla düşməsi"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Güclü yağışlar gətirən tropik siklon hansıdır?",
    "opts": [
     "Dağ-dərə küləyi",
     "Briz",
     "Fön",
     "Tayfun"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Avropada hidroenerji ehtiyatlarına görə lider ölkə hansıdır?",
    "opts": [
     "Norveç",
     "Polşa",
     "Niderland",
     "Danimarka"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Volqa və Don çaylarının birləşdirilməsi nəyə xidmət edir?",
    "opts": [
     "Su yolunun qısaldılmasına",
     "Daşqınların artırılmasına",
     "Buzlaqların qorunmasına",
     "Duzlu su alınmasına"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Sututarına görə Ob, bol sululuğuna görə hansı çay fərqlənir?",
    "opts": [
     "Yenisey",
     "Ural",
     "Temza",
     "Don"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Amazonun bol sulu olmasının əsas səbəbi nədir?",
    "opts": [
     "Yeraltı duzlu sular",
     "Axarsız hövzədə olması",
     "Ekvatorial iqlimin bol yağıntıları",
     "Qütb buzlarının əriməsi"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Nil çayı hansı ərazinin əsas su sərvətidir?",
    "opts": [
     "Şimali Afrikanın",
     "Şimali Avropanın",
     "Mərkəzi Asiyanın",
     "Qərbi Avstraliyanın"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Cənubi Amerikanın ekvatorial meşələri necə adlanır?",
    "opts": [
     "Selva",
     "Pampa",
     "Tayqa",
     "Preri"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Antarktida haqqında doğru fikir hansıdır?",
    "opts": [
     "Buz örtüyü yoxdur",
     "Heç bir dövlətə məxsus deyil",
     "Sıx daimi əhalisi var",
     "Bitki aləminə görə ən zəngindir"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Yerli amillərin təsiri ilə yaranan landşaft necə adlanır?",
    "opts": [
     "Zonal",
     "Qütb",
     "İntrazonal",
     "Antropogen"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Ətraf mühitin vəziyyətinin müşahidə və qiymətləndirilməsi necə adlanır?",
    "opts": [
     "Ekoloji monitorinq",
     "Kartoqrafiya",
     "Ekoloji böhran",
     "Demoqrafik siyasət"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Ən ağır, bərpası mümkün olmayan ekoloji vəziyyət hansıdır?",
    "opts": [
     "Müvazinət",
     "Böhran",
     "Təbii",
     "Kollaps"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Qrand-Kuli SES hansı çay üzərindədir?",
    "opts": [
     "Yukon",
     "Missisipi",
     "Kolorado",
     "Kolumbiya"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Quraqlığın əsas problem olduğu Afrika zonası hansıdır?",
    "opts": [
     "Sahel",
     "Qvineya sahili",
     "Konqo hövzəsi",
     "Debunca"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Gəmiçilik, münbit torpaq və suvarma baxımından hansı ərazilər tarixən sıx məskunlaşıb?",
    "opts": [
     "Daimi donuşluqlar",
     "Asiyanın iri çay vadiləri",
     "Yüksək buzlaqlar",
     "Qütb səhraları"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Azərbaycanın iri relyef formaları hansı proseslər nəticəsində yaranıb?",
    "opts": [
     "Buzlaşma",
     "Eol",
     "Tektonik",
     "Antropogen"
    ],
    "ans": 2,
    "pts": 4
   }
  ]
 },
 "bsq9-2": {
  "id": "bsq9-2",
  "code": "BSQ 2",
  "kind": "Böyük Summativ Qiymətləndirmə",
  "title": "9-cu sinif · BSQ 2",
  "level": "Qarışıq",
  "icon": "🎓",
  "desc": "Cəmiyyət və iqtisadiyyat – 2-ci bölmə üzrə.",
  "pass": 50,
  "time": 3600,
  "shuffle": true,
  "grade": 9,
  "num": 2,
  "questions": [
   {
    "q": "Sivilizasiyaların əksəriyyəti hansı ərazilərdə formalaşıb?",
    "opts": [
     "Açıq okeanda",
     "Buzlaqlar üzərində",
     "Qütb səhralarında",
     "Çay və dəniz sahillərində"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Türk xalqlarının Avropaya qədər yayılması hansı hadisə ilə bağlıdır?",
    "opts": [
     "Xalqların böyük köçü",
     "Böyük Coğrafi kəşflər",
     "Sənaye inqilabı",
     "Dünya müharibəsi"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Aşağıdakılardan hansı müstəqil türk dövlətidir?",
    "opts": [
     "Qırğızıstan",
     "Gürcüstan",
     "Monqolustan",
     "Tacikistan"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "ADR hansı ildə yaranıb?",
    "opts": [
     "1991",
     "1920",
     "1828",
     "1918"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Azərbaycanı Avropa bazarı ilə bağlayan qaz kəməri layihəsinin Türkiyə hissəsi necə adlanır?",
    "opts": [
     "TANAP",
     "Dunay–Mayn",
     "Transamazon",
     "İtaypu"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "G-20 qrupu necə qiymətləndirilir?",
    "opts": [
     "Qütb tədqiqatçıları",
     "Dünyanın güc mərkəzləri",
     "Ada dövlətləri",
     "Ən kasıb ölkələr"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Demoqrafik partlayış nə zaman baş verir?",
    "opts": [
     "Doğum və ölüm bərabər olanda",
     "Emiqrasiya artanda",
     "Doğum az, ölüm çox olanda",
     "Doğum çox, ölüm az olanda"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Demoqrafik siyasətin məqsədi nədir?",
    "opts": [
     "Relyefi dəyişmək",
     "Saat qurşaqlarını müəyyən etmək",
     "Əhalinin sayını tənzimləmək",
     "Meşələri artırmaq"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Doğum 12‰, ölüm 14‰ olarsa, təbii artım neçədir?",
    "opts": [
     "26‰",
     "0‰",
     "+2‰",
     "−2‰"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "5 mln. əmək ehtiyatının 0,4 mln.-u işsizdir. İşsizlik səviyyəsi neçədir?",
    "opts": [
     "40%",
     "4%",
     "12%",
     "8%"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Demoqrafik partlayışın müşahidə olunduğu region hansıdır?",
    "opts": [
     "Yaponiya",
     "Afrika",
     "Qərbi Avropa",
     "Şimali Avropa"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Qərbi Avropaya gələn əməkçi immiqrantların əsas məqsədi nədir?",
    "opts": [
     "İş və yüksək gəlir",
     "Quraqlıq ərazi tapmaq",
     "Köçəri maldarlıq",
     "Buzlaq tədqiqi"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Azərbaycanda orta ömür müddəti hansı qrupda daha yüksəkdir?",
    "opts": [
     "Uşaqlıqda ölənlərdə",
     "Hər ikisində bərabərdir",
     "Qadınlarda",
     "Kişilərdə"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Faydalı qazıntı hasilatı hansı sektora aiddir?",
    "opts": [
     "Üçüncü",
     "Birinci",
     "Dördüncü",
     "İkinci"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Maşınqayırma hansı sektora aiddir?",
    "opts": [
     "İkinci",
     "Birinci",
     "Dördüncü",
     "Üçüncü"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Bank və nəqliyyat hansı sektora aiddir?",
    "opts": [
     "Heç birinə",
     "Birinci",
     "İkinci",
     "Üçüncü"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Alüminium zavodunun yerləşdirilməsinə ən güclü təsir edən amil hansıdır?",
    "opts": [
     "Meşə massivi",
     "Ucuz elektrik enerjisi",
     "Turist axını",
     "Otlaq sahələri"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Mis filizi saflaşdırma müəssisəsi harada qurulur?",
    "opts": [
     "Uzaq limanda",
     "İstehlakçıya yaxın",
     "Yatağa yaxın",
     "Paytaxtın mərkəzində"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Tələb və təklif əsasında qurulan iqtisadi münasibətlər necə adlanır?",
    "opts": [
     "Bazar iqtisadiyyatı",
     "Planlı iqtisadiyyat",
     "Natural təsərrüfat",
     "Ənənəvi mübadilə"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Tələb və təklifin bərabərləşdiyi nöqtə necə adlanır?",
    "opts": [
     "Maya dəyəri",
     "Tarazlıq nöqtəsi",
     "Demoqrafik yük",
     "Qıtlıq nöqtəsi"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Kənd təsərrüfatının yerləşməsinə ən çox nə təsir edir?",
    "opts": [
     "İqlim, torpaq, relyef və su",
     "Muzeylərin sayı",
     "Dövlətin bayrağı",
     "Saat qurşağının nömrəsi"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Turizmi cəlbedici edən amil hansıdır?",
    "opts": [
     "Zəif xidmət səviyyəsi",
     "Nəqliyyatın olmaması",
     "Siyasi sabitlik və zəngin təbiət",
     "Yüksək cinayətkarlıq"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Azərbaycanda 1940–1990-cı illərdə nəyin inkişafı xüsusilə fərqlənirdi?",
    "opts": [
     "Köçəri maldarlığın",
     "İnformasiya sektorunun",
     "Sənaye sahələrinin",
     "Yalnız turizmin"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Azərbaycan hansı dənizdən istifadə hüququna malikdir?",
    "opts": [
     "Qırmızı",
     "Qara",
     "Xəzər",
     "Aralıq"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "“ASAN xidmət” hansı xidmət növünə nümunədir?",
    "opts": [
     "Aqrar istehsal",
     "Sosial xidmət",
     "Ağır sənaye",
     "Mineral hasilat"
    ],
    "ans": 1,
    "pts": 4
   }
  ]
 },
 "ksq8-1-asan": {
  "id": "ksq8-1-asan",
  "code": "KSQ 1",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "8-ci sinif · KSQ 1 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Coğrafi düşüncə – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 8,
  "num": 1,
  "questions": [
   {
    "q": "Məlum olan ən qədim xəritələri hansı sivilizasiyalar tərtib etmişdir?",
    "opts": [
     "Maya, inka və astek",
     "Roma, viking və slavyan",
     "Babil, Misir və yunan",
     "Hind, yapon və koreya"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "İmago Mundi nədir?",
    "opts": [
     "İlk qlobus",
     "Coğrafiya dərsliyi",
     "Qədim Babil xəritəsi",
     "Müasir CİS proqramı"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "\"Coğrafiya\" terminini elmə ilk dəfə gətirən alim kimdir?",
    "opts": [
     "Eratosfen",
     "Ptolemey",
     "Aristotel",
     "Strabon"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Aristotel Yerin kürə formasında olmasını hansı hadisəyə əsaslanaraq söyləmişdi?",
    "opts": [
     "Fəsillərin dəyişməsinə",
     "Qabarma və çəkilməyə",
     "Vulkan püskürməsinə",
     "Ay tutulmasına"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "XVI əsrdə ilk atlası yaradan kimdir?",
    "opts": [
     "Ceyms Kuk",
     "Gerard Merkator",
     "Piri Rəis",
     "Kristofor Kolumb"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "1492-ci ildə Amerikanı kəşf edən səyyah kimdir?",
    "opts": [
     "Xristofor Kolumb",
     "Fernan Magellan",
     "Ameriqo Vespuççi",
     "Vasko da Qama"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Avropadan Hindistana ilk dəniz yolunu kim kəşf etmişdir?",
    "opts": [
     "Abel Tasman",
     "Vasko da Qama",
     "Vitus Berinq",
     "Semyon Dejnyov"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Antarktida qitəsini kim kəşf etmişdir?",
    "opts": [
     "Amundsen və Skott",
     "Humboldt və Kuk",
     "Livinqston və Piri",
     "Bellinshauzen və Lazarev"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Marağada rəsədxana quran Azərbaycan alimi kimdir?",
    "opts": [
     "Nəsirəddin Tusi",
     "Həsən bəy Zərdabi",
     "Abbasqulu ağa Bakıxanov",
     "Əbdürrəşid Bakuvi"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Azərbaycan dilində ilk coğrafiya dərsliklərinin müəllifi kimdir?",
    "opts": [
     "Hacı Zeynalabdin Şirvani",
     "Qafur Rəşad Mirzəzadə",
     "Həsən Əliyev",
     "Budaq Budaqov"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Coğrafi tədqiqatlar hansı iki istiqamətdə aparılır?",
    "opts": [
     "Tematik və regional",
     "Qədim və orta əsr",
     "Daxili və xarici",
     "Yazılı və şifahi"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Tədqiqatın birbaşa ərazidə aparılması hansı metoddur?",
    "opts": [
     "Modelləşdirmə",
     "Riyazi-statistik metod",
     "Uzaqdan zondlama",
     "Çöl tədqiqatı"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Coğrafi tədqiqatın birinci mərhələsi hansıdır?",
    "opts": [
     "Tədqiqatın təqdim olunması",
     "Məlumatların təhlil edilməsi",
     "Tədqiqat sualının müəyyən olunması",
     "Nəticələrin ümumiləşdirilməsi"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "CİS nədən ötrü nəzərdə tutulmuş rəqəmsal metoddur?",
    "opts": [
     "Gəmilərin sürətini artırmaq",
     "Yalnız hava proqnozunu radio ilə yaymaq",
     "Məkan məlumatlarını toplamaq, təhlil etmək və xəritələşdirmək",
     "Qədim əlyazmaları tərcümə etmək"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "VR abreviaturası nəyi bildirir?",
    "opts": [
     "Vulkan rəsədxanası",
     "Virtual reallıq",
     "Vizual rayonlaşdırma",
     "Virtual rabitə"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "\"Divani lüğət-it-türk\" əsərinin müəllifi kimdir?",
    "opts": [
     "Övliya Çələbi",
     "Əl-Biruni",
     "İbn Sina",
     "Mahmud Kaşğari"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "ksq8-1-orta": {
  "id": "ksq8-1-orta",
  "code": "KSQ 1",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "8-ci sinif · KSQ 1 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Coğrafi düşüncə – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 8,
  "num": 1,
  "questions": [
   {
    "q": "Eratosfenin coğrafiyaya töhfəsi hansıdır?",
    "opts": [
     "Amazon meşələrinin CİS xəritəsini qurmuşdur",
     "İlk qlobusu gildən hazırlamışdır",
     "Avstraliyanın qitə olduğunu sübut etmişdir",
     "Yerin ölçülərini müasir rəqəmlərə yaxın hesablamışdır"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Meridian və paralellərdən istifadə edərək xəritə tərtib edən qədim alim kimdir?",
    "opts": [
     "Strabon",
     "Ptolemey",
     "Herodot",
     "Aristotel"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Strabonun \"Coğrafiya\" kitabının Azərbaycan üçün əhəmiyyəti nədir?",
    "opts": [
     "Azərbaycan dilində ilk dərslik olmuşdur",
     "Azərbaycanın ilk CİS xəritəsini əks etdirmişdir",
     "Azərbaycanın təbiəti haqqında ilk dəfə məlumat vermişdir",
     "Marağa rəsədxanasının hesabatı olmuşdur"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Merkator xəritəsi nə üçün naviqasiyada böyük əhəmiyyət daşıyırdı?",
    "opts": [
     "Riyazi hesablamalar əsasında tərtib edildiyinə görə",
     "Peyk şəkillərindən hazırlandığına görə",
     "Gil lövhə üzərində həkk olunduğuna görə",
     "Yalnız bir şəhəri təsvir etdiyinə görə"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Böyük coğrafi kəşflər dövründə avropalıları dəniz səyahətinə sövq edən əsas məqsəd nə idi?",
    "opts": [
     "Antarktidada elmi stansiya qurmaq",
     "Okean dibinin dərinliyini ölçmək",
     "Zəngin Şərq ölkələrinə dəniz yolu tapmaq",
     "Vulkanların püskürməsini izləmək"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Amerikanın Hindistan deyil, yeni qitə olduğunu kim sübut etmişdir?",
    "opts": [
     "Vasko da Qama",
     "Xristofor Kolumb",
     "Ceyms Kuk",
     "Ameriqo Vespuççi"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Magellanın ölümündən sonra dünya səyahətini kim davam etdirmişdir?",
    "opts": [
     "D.Livinqston",
     "X.Elkano",
     "A.Tasman",
     "V.Yanson"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Cənubi Amerikanın geoloji xəritəsini tərtib edən tədqiqatçı kimdir?",
    "opts": [
     "D.Livinqston",
     "R.Amundsen",
     "A.Humboldt",
     "R.Piri"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "D.Livinqston əsasən hansı qitəni tədqiq etmişdir?",
    "opts": [
     "Antarktida",
     "Avstraliya",
     "Afrika",
     "Cənubi Amerika"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "\"Yeni dünya\" adı hansı ərazilərə verilmişdi?",
    "opts": [
     "Yalnız Şimal qütbü ətrafına",
     "Avropa, Asiya və Şimali Afrikaya",
     "Aralıq dənizi sahillərinə",
     "Qərb yarımkürəsində kəşf edilmiş qitələrə"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Aşağıdakılardan hansı tematik tədqiqata aiddir?",
    "opts": [
     "Qafqazın təbiət və əhalisinin birlikdə öyrənilməsi",
     "Avropanın bütün xüsusiyyətlərinin öyrənilməsi",
     "Cənub-Qərbi Asiyanın kompleks təsviri",
     "Müxtəlif ərazilərdə urbanizasiyanın öyrənilməsi"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Peyk, təyyarə və dronlarla Yer səthi ilə təmassız məlumat toplanması necə adlanır?",
    "opts": [
     "Uzaqdan zondlama",
     "Ekspedisiya",
     "Kartometrik ölçmə",
     "Çöl tədqiqatı"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Cədvəl, diaqram və qrafiklərlə məlumatın təhlili hansı metoda aiddir?",
    "opts": [
     "Riyazi-statistik",
     "Çöl tədqiqatı",
     "Kartoqrafik",
     "Modelləşdirmə"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Aşağıdakılardan hansı ikinci mənbəyə aiddir?",
    "opts": [
     "Yerli sakinlə tədqiqatçının müsahibəsi",
     "Elmi məqalə",
     "Ərazidə aparılan müşahidə",
     "Sahədən götürülən torpaq nümunəsi"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Aşağıdakılardan hansı fiziki coğrafiyaya aid elm sahəsidir?",
    "opts": [
     "Sənaye coğrafiyası",
     "Geomorfologiya",
     "Turizm coğrafiyası",
     "Siyasi coğrafiya"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Piri Rəisin dənizçilik haqqında əsəri hansıdır?",
    "opts": [
     "Kitabi-Bəhriyyə",
     "Səyahətnamə",
     "Gülüstani-İrəm",
     "Dərbəndnamə"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq8-1-cetin": {
  "id": "ksq8-1-cetin",
  "code": "KSQ 1",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "8-ci sinif · KSQ 1 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Coğrafi düşüncə – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 8,
  "num": 1,
  "questions": [
   {
    "q": "Alimləri yaşadıqları dövrə görə qədimdən yeniyə doğru düzün.",
    "opts": [
     "Aristotel – Eratosfen – Ptolemey",
     "Ptolemey – Aristotel – Eratosfen",
     "Eratosfen – Ptolemey – Aristotel",
     "Aristotel – Ptolemey – Eratosfen"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Hadisələrin düzgün xronoloji ardıcıllığı hansıdır?",
    "opts": [
     "Kolumbun səyahəti – Tasmanın kəşfləri – Antarktidanın kəşfi",
     "Tasmanın kəşfləri – Antarktidanın kəşfi – Kolumbun səyahəti",
     "Kolumbun səyahəti – Antarktidanın kəşfi – Tasmanın kəşfləri",
     "Antarktidanın kəşfi – Kolumbun səyahəti – Tasmanın kəşfləri"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Səyyah və kəşf uyğunluqlarından hansı səhvdir?",
    "opts": [
     "A.Tasman – Tasmaniya",
     "R.Piri – Şimal qütbü",
     "S.Dejnyov – Berinq boğazı",
     "V.Yanson – Alyaska"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "C.Kukun Avstraliya ilə bağlı nailiyyəti V.Yansonun fikrindən nə ilə fərqlənir?",
    "opts": [
     "Kuk onun ada deyil, müstəqil qitə olduğunu sübut etmişdir",
     "Kuk onun Asiyanın yarımadası olduğunu göstərmişdir",
     "Kuk onu Hindistanın sahili hesab etmişdir",
     "Kuk onu Antarktidanın hissəsi saymışdır"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Böyük coğrafi kəşflərin nəticəsi olmayan hansıdır?",
    "opts": [
     "Mədəniyyətlərin qarşılıqlı təsiri",
     "Süni peyklərlə Yerin müşahidəsinə başlanması",
     "Vahid Dünya okeanının varlığının sübutu",
     "Yeni ticarət yollarının açılması"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Azərbaycan alimi və əsəri uyğunluqlarından hansı düzdür?",
    "opts": [
     "Ə.Bakuvi – \"Qafqaz coğrafiyası\"",
     "A.Bakıxanov – \"Qəribə kəşflər\"",
     "H.Zərdabi – \"Gülüstani-İrəm\"",
     "Q.R.Mirzəzadə – \"Torpaq, su və hava\""
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Hansı alim coğrafi rayonlaşdırma və iqlim qurşaqlarına bölünmə barədə yazmışdır?",
    "opts": [
     "Hacı Zeynalabdin Şirvani",
     "Həsən bəy Zərdabi",
     "Nəsirəddin Tusi",
     "Əbdürrəşid Bakuvi"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Əl-Biruninin xidmətlərinə aid olmayan hansıdır?",
    "opts": [
     "Yerin ölçülərini hesablamışdır",
     "Gildən Yerin kiçildilmiş modelini düzəltmişdir",
     "Yerin Günəş ətrafında hərəkətini söyləmişdir",
     "1513-cü ildə dünya xəritəsini hazırlamışdır"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "\"Ağıllı kənd\" konsepsiyasında coğrafiya əsasən hansı sahə ilə inteqrasiya olunur?",
    "opts": [
     "Qədim dillərin öyrənilməsi ilə",
     "Arxeoloji qazıntılarla",
     "Ənənəvi sənətkarlıqla",
     "İnformasiya-kommunikasiya texnologiyaları ilə"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Tədqiqatçı Amazonda meşə qırılması, yanğın yerləri və ölkə sərhədlərini laylar şəklində birləşdirir. Bu hansı metoddur?",
    "opts": [
     "CİS",
     "Yazılı hesabat",
     "Riyazi qrafik qurma",
     "Çöl müsahibəsi"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Qütblər və sıx cəngəlliklər kimi əlçatmaz ərazilərdəki dəyişiklikləri illərlə izləmək üçün ən əlverişli metod hansıdır?",
    "opts": [
     "Sorğu keçirilməsi",
     "Çöl tədqiqatı",
     "Uzaqdan zondlama",
     "Maket hazırlanması"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "\"Amazon meşələrinin qırılması hansı problemlərə səbəb ola bilər?\" sualının nəticəsinə aid olmayan hansıdır?",
    "opts": [
     "Yanğın riskinin artması",
     "Biomüxtəlifliyin artması",
     "Torpaq eroziyası",
     "Qlobal istiləşmənin güclənməsi"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Regional tədqiqatlarla bağlı düzgün fikir hansıdır?",
    "opts": [
     "Ölkələrin iqtisadi inkişafı ilə əlaqəsi yoxdur",
     "Ekoloji problemlərin həllinə kömək etmir",
     "XX əsrin ikinci yarısına qədər üstünlük təşkil etmişdir",
     "Yalnız bir mövzunu bütün dünyada izləyir"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Fermer quraqlığın bitkilərə təsirini simulyasiya edib suvarma planı qurur. Bu nəyə nümunədir?",
    "opts": [
     "Poster təqdimatının hazırlanmasına",
     "Tarixi mənbənin tərcüməsinə",
     "VR texnologiyasının əkinçiliyə tətbiqinə",
     "Kartoqrafik proyeksiyanın seçilməsinə"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Bakıya sürətli miqrasiya barədə tədqiqatda hansı nəticə problem kimi göstərilə bilər?",
    "opts": [
     "Sosial obyektlərə tələbatın yox olması",
     "Əhali sıxlığının azalması",
     "Nəqliyyat sıxlığının artması",
     "Ekoloji tarazlığın yaxşılaşması"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Tədqiqat nəticəsinin elmi jurnalda bütün mərhələlər izah edilib ədəbiyyatla əlaqələndirilməsi hansı təqdimat üsuludur?",
    "opts": [
     "Poster təqdimatı",
     "Elmi məqalə",
     "Video təqdimat",
     "Slayd təqdimatı"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq8-2-asan": {
  "id": "ksq8-2-asan",
  "code": "KSQ 2",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "8-ci sinif · KSQ 2 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Su planeti – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 8,
  "num": 2,
  "questions": [
   {
    "q": "Duzlu sulardan və buzlardan ibarət nəhəng hövzə necə adlanır?",
    "opts": [
     "Su anbarı",
     "Artezian hövzəsi",
     "Sutoplayıcı hövzə",
     "Dünya okeanı"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Qədim vahid okean necə adlanırdı?",
    "opts": [
     "Tetis",
     "Sarmat",
     "Pantalas",
     "Pangeya"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Okeanın quruya daxil olan və ondan adalar, yarımadalarla ayrılan hissəsi nədir?",
    "opts": [
     "Bərzəx",
     "Dəniz",
     "Boğaz",
     "Arxipelaq"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "İki quru hissəsini birləşdirən ensiz quru parçası nə adlanır?",
    "opts": [
     "Boğaz",
     "Bərzəx",
     "Körfəz",
     "Yarımada"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Qrup şəklində yerləşən adalar necə adlanır?",
    "opts": [
     "Qraben",
     "Arxipelaq",
     "Delta",
     "Atol"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Dünya okeanının orta duzluluğu nə qədərdir?",
    "opts": [
     "35‰",
     "42‰",
     "19‰",
     "3,5‰"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Ən böyük körfəz hansıdır?",
    "opts": [
     "Hudzon",
     "Meksika",
     "Benqal",
     "Fandi"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Çayın töküldüyü su hövzəsi necə adlanır?",
    "opts": [
     "Mənsəb",
     "Məcra",
     "Mənbə",
     "Suayırıcı"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Dünyanın ən uzun çayı hansıdır?",
    "opts": [
     "Nil",
     "Amazon",
     "Yansızı",
     "Volqa"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Azərbaycanda Xəzər istisna olmaqla ən böyük göl hansıdır?",
    "opts": [
     "Ağgöl",
     "Göygöl",
     "Masazır",
     "Sarısu"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Azərbaycanın ən dərin gölü hansıdır?",
    "opts": [
     "Tufan gölü",
     "Böyük Alagöl",
     "Batabat gölü",
     "Göygöl"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Dünyanın ən dərin gölü hansıdır?",
    "opts": [
     "Xəzər",
     "Tanqanika",
     "Baykal",
     "Ladoqa"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Yavaş hərəkət edən qalın buz kütləsi necə adlanır?",
    "opts": [
     "Buzlaq",
     "Aysberq",
     "Rif",
     "Atol"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Azərbaycanın çayları hansı su hövzəsinə aiddir?",
    "opts": [
     "Aralıq dənizinə",
     "Qırmızı dənizə",
     "Xəzər dənizinə",
     "Qara dənizə"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Okean suyunun temperaturu dərinliyə doğru necə dəyişir?",
    "opts": [
     "Əvvəl kəskin artır",
     "Azalır",
     "Hər yerdə eyni qalır",
     "Artır"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Azərbaycanda mineral bulaqlar ən çox hansı ərazidə yayılmışdır?",
    "opts": [
     "Lənkəran ovalığında",
     "Abşeronda",
     "Şirvan düzündə",
     "Naxçıvanda"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "ksq8-2-orta": {
  "id": "ksq8-2-orta",
  "code": "KSQ 2",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "8-ci sinif · KSQ 2 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Su planeti – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 8,
  "num": 2,
  "questions": [
   {
    "q": "Elmi fərziyyəyə görə okean sularının çox hissəsi Yer səthinə necə gəlmişdir?",
    "opts": [
     "Çayların süxurları yumasından əmələ gəlmişdir",
     "Vulkan püskürmələrinin buxarı soyuyub yağışa çevrilmişdir",
     "Yalnız qütb buzlaqlarının əriməsindən yaranmışdır",
     "Qabarma dalğalarının sahilə gətirdiyi sudur"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Dünya okeanının kompleks öyrənilməsinə hansı gəminin tədqiqatları ilə başlanmışdır?",
    "opts": [
     "\"Titanik\"",
     "\"Santa Mariya\"",
     "\"Hans Hettoft\"",
     "\"Çellencer\""
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Mərcan adaları harada yaranır?",
    "opts": [
     "Şirinsulu dağ göllərində",
     "Soyuq qütb sularında",
     "İsti tropik sularda",
     "Çay mənbələrində"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Eyni duzluluğa malik nöqtələri birləşdirən xətlər necə adlanır?",
    "opts": [
     "İzoqalin",
     "İzohips",
     "İzobat",
     "İzoterm"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Sahilboyunda okeana tökülən böyük çaylar duzluluğa necə təsir edir?",
    "opts": [
     "Şirin su gətirib onu azaldır",
     "Duz gətirib onu iki dəfə artırır",
     "Onu heç cür dəyişdirmir",
     "Buxarlanmanı artırıb onu yüksəldir"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Qabarma və çəkilmənin əsas səbəbi nədir?",
    "opts": [
     "Çayların daşması",
     "Sualtı vulkanların püskürməsi",
     "Ay və Günəşin cazibəsi",
     "Passat küləklərinin əsməsi"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Tropik enliklərdə soyuq okean cərəyanları sahil ərazilərdə nəyə şərait yaradır?",
    "opts": [
     "Buzlaqların əriməsinə",
     "Sıx meşələrin inkişafına",
     "Səhraların yaranmasına",
     "Yağıntının bollaşmasına"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Çay hövzələrini bir-birindən ayıran sərhəd necə adlanır?",
    "opts": [
     "Subasar",
     "Suayırıcı",
     "Astana",
     "Estuari"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Volqa kimi bir çayda ən çox su yazda olursa, onun əsas qida mənbəyi hansıdır?",
    "opts": [
     "Qar suları",
     "Musson yağışları",
     "Yeraltı sular",
     "Buzlaq suları"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Asuan bəndinin inşasından sonra Nil çayında nə baş vermişdir?",
    "opts": [
     "Daşqınlar güclənmişdir",
     "Çay tamamilə qurumuşdur",
     "Daşqınlar azalmışdır",
     "Astanaların sayı ikiqat artmışdır"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Yer qabığının çatlar boyu enməsi ilə yaranan göllər hansılardır?",
    "opts": [
     "Eol gölləri",
     "Tektonik göllər",
     "Karst gölləri",
     "Axmaz göllər"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Axarlı göl hansıdır?",
    "opts": [
     "Yalnız çay tökülən göl",
     "Özündən çay başlayan göl",
     "Heç bir çayla əlaqəsi olmayan göl",
     "Suyu yalnız buxarlanan göl"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Xəzər dənizinə çay axımının böyük hissəsini hansı çay gətirir?",
    "opts": [
     "Volqa",
     "Kür",
     "Ural",
     "Terek"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "İki suyadavamlı süxur layı arasında yerləşən sular necə adlanır?",
    "opts": [
     "Səth axını suları",
     "Qrunt suları",
     "Atmosfer suları",
     "Layarası (artezian) sular"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Okean suyu hansı temperaturda donur?",
    "opts": [
     "−20 °C-də",
     "+4 °C-də",
     "Dəqiq 0 °C-də",
     "Təxminən −2 °C-də"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Azərbaycanın ən uzun kanalı hansıdır?",
    "opts": [
     "Yuxarı Qarabağ",
     "Baş Muğan",
     "Baş Mil",
     "Samur-Abşeron"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "ksq8-2-cetin": {
  "id": "ksq8-2-cetin",
  "code": "KSQ 2",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "8-ci sinif · KSQ 2 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Su planeti – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 8,
  "num": 2,
  "questions": [
   {
    "q": "Okeanların yaranma ardıcıllığı ilə bağlı düzgün fikir hansıdır?",
    "opts": [
     "Hind okeanı Pantalasdan əvvəl mövcud olmuşdur",
     "Sakit və Arktik okeanlar Atlantikdən əvvəl yaranmışdır",
     "Atlantik okeanı Sakit okeandan daha qədimdir",
     "Beş okeanın hamısı eyni vaxtda yaranmışdır"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Körfəzlərin suyunun xassələrinin okeandan az fərqlənməsinin səbəbi nədir?",
    "opts": [
     "Sərhəddə sualtı maneələrin olmaması",
     "Suyunun okeana qarışa bilməməsi",
     "Onların hamısının qütblərdə yerləşməsi",
     "Körfəzlərə heç bir çayın tökülməməsi"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Aysberqlərin suda batmamasının səbəbi nədir?",
    "opts": [
     "Buzun tərkibində çoxlu duz olur",
     "Su donanda sıxılıb ağırlaşır",
     "Su donanda genişlənib sıxlığını azaldır",
     "Cərəyanlar onları aşağıdan isidir"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Qırmızı dənizin yüksək duzluluğunu ən yaxşı hansı amillər izah edir?",
    "opts": [
     "Yüksək enlikdə yerləşməsi və zəif buxarlanma",
     "Bol yağıntı və iri çayların tökülməsi",
     "İsti quraq iqlim və böyük çayların tökülməməsi",
     "Soyuq iqlim və buzlaqların əriməsi"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "2 ton Qırmızı dəniz suyu (42‰) buxarlandırılsa, təqribən neçə kq duz qalar?",
    "opts": [
     "42 kq",
     "84 kq",
     "21 kq",
     "840 kq"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Şimali Atlantika cərəyanı olmasaydı, sahilboyu ölkələrdə nə gözlənilərdi?",
    "opts": [
     "İqlim daha isti olardı",
     "Temperatur heç dəyişməzdi",
     "İqlim daha soyuq olardı",
     "Ekvatorial meşələr yaranardı"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Bir çayda suyun səviyyəsi ən çox yayda, dağlarda güclü ərimə vaxtı artır. Onun əsas qidalanması hansıdır?",
    "opts": [
     "Yeraltı sular",
     "Qış yağışları",
     "Süni kanallar",
     "Buzlaq suları"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Azərbaycanın hansı çayları əsasən yeraltı sularla qidalanır və bunun səbəbi nədir?",
    "opts": [
     "Xəzərə tökülən Abşeron çayları – bol buzlaqların olması",
     "Talış çayları – yağıntının heç düşməməsi",
     "Samur və Qudyalçay – daimi donuşluğun yayılması",
     "Araza tökülənlər – sukeçirən vulkan süxurlarının yayılması"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Abşeron-Qobustan çaylarının yayda Xəzərə çatmadan qurumasının səbəbi nədir?",
    "opts": [
     "Suyunun karst göllərinə tökülməsi",
     "Əsasən yağışla qidalanmaları və yayda yağışın olmaması",
     "Hamısının üzərində SES tikilməsi",
     "Mənbələrinin qalın buzlaqlardan başlaması"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Kür boyunca yerləşən Sarısu, Ağgöl və Hacıqabul göllərinin mənşəyi nədir?",
    "opts": [
     "Axmaz göllər",
     "Vulkan gölləri",
     "Uçqun-bənd gölləri",
     "Buzlaq gölləri"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Göl və onun mənşəyi uyğunluqlarından hansı səhvdir?",
    "opts": [
     "Tufan gölü – eol",
     "Göygöl – uçqun-bənd",
     "Ağzıbirçala – laqun",
     "Böyükşor – relikt"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Xəzərin həm tektonik, həm də relikt göl sayılmasının səbəbi nədir?",
    "opts": [
     "Küləyin açdığı çuxurda yaranması",
     "Vulkan kraterində su toplanması",
     "Buzlaq çökəkliyinin su ilə dolması",
     "Tetisin qalığı olması və tava hərəkətləri ilə ayrılması"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Xəzərin səviyyəsinin 2005-ci ildən sonra enməsinə aid edilməyən amil hansıdır?",
    "opts": [
     "Tökülən çaylarda çoxlu su anbarı tikilməsi",
     "İqlim dəyişmələri",
     "Volqada çay axımının kəskin artması",
     "Dənizin dibinin seysmik aktivliyi"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Çayda suyun səviyyəsinin il ərzində dəyişməsini göstərən diaqram necə adlanır?",
    "opts": [
     "Hidroqraf",
     "Klimatoqram",
     "Anamorfoz",
     "Profil"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Dağlarda qar xətti ekvatordan qütblərə doğru necə dəyişir?",
    "opts": [
     "Hər enlikdə eyni hündürlükdə qalır",
     "Əvvəl yüksəlir, sonra tamamilə yox olur",
     "Yüksəlir və qütblərdə 5000 m-i keçir",
     "Alçalır və qütblərdə dəniz səviyyəsinə enir"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Bataqlıqların iqlimə təsiri ilə bağlı düzgün fikir hansıdır?",
    "opts": [
     "Metanı udur və oksigeni tamamilə azaldır",
     "Karbon qazını udur, eyni zamanda metan yaradır",
     "Yalnız karbon qazı buraxır, heç udmur",
     "Atmosferə heç bir təsir göstərmir"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq8-3-asan": {
  "id": "ksq8-3-asan",
  "code": "KSQ 3",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "8-ci sinif · KSQ 3 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Yer kürəsinin canlı örtüyü – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 8,
  "num": 3,
  "questions": [
   {
    "q": "Torpağın üst qatının yuyulub aparılması necə adlanır?",
    "opts": [
     "Meliorasiya",
     "Humuslaşma",
     "Rekultivasiya",
     "Eroziya"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Dünya Torpaq Günü nə vaxt qeyd olunur?",
    "opts": [
     "22 mart",
     "5 dekabr",
     "5 iyun",
     "22 aprel"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Torpaqda çürümüş bitki və heyvan qalıqlarından yaranan üzvi qat necə adlanır?",
    "opts": [
     "Gips",
     "Ana süxur",
     "Humus",
     "Torf-mərgəl"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Torpağın ən aşağı C qatında nə yerləşir?",
    "opts": [
     "Toplanma qatı",
     "Çürüntü qatı",
     "Yuyulma qatı",
     "Ana süxur"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Ən münbit torpaq tipi hansıdır?",
    "opts": [
     "Qara torpaqlar",
     "Podzol torpaqlar",
     "Tundra-qleyli torpaqlar",
     "Boz torpaqlar"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Səhra və yarımsəhralarda hansı torpaqlar geniş yayılmışdır?",
    "opts": [
     "Qırmızı-sarı ferralit",
     "Qonur meşə",
     "Boz və boz-qonur",
     "Podzol"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "İynəyarpaqlı meşələrdə hansı torpaqlar yayılmışdır?",
    "opts": [
     "Şabalıdı",
     "Podzol",
     "Qırmızı-qonur",
     "Qara"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Çayların gətirdiyi çöküntülərlə zəngin torpaqlar necə adlanır?",
    "opts": [
     "Allüvial",
     "Podzol",
     "Şoran",
     "İbtidai"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Lənkəran ovalığının rütubətli subtropiklərində hansı torpaq yayılmışdır?",
    "opts": [
     "Boz-qonur torpaqlar",
     "Şabalıdı torpaqlar",
     "Qara torpaqlar",
     "Sarı torpaqlar"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Dəmirağac hansı milli parkda qorunur?",
    "opts": [
     "Abşeron",
     "Şahdağ",
     "Göygöl",
     "Hirkan"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Üç əsas bitki formasiyası hansılardır?",
    "opts": [
     "Mamır, şibyə və yosun",
     "Palıd, fıstıq və vələs",
     "Ot, kol və meşə",
     "Savanna, step və preri"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Kontinental qurşağın iynəyarpaqlı meşələrində hansı ağaclar üstündür?",
    "opts": [
     "Şam, küknar, sidr",
     "Nar, tut, sumaq",
     "Palıd, fıstıq, vələs",
     "Qovaq, söyüd, iydə"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Cənubi Amerikanın çölləri necə adlanır?",
    "opts": [
     "Savanna",
     "Preri",
     "Pampa",
     "Tundra"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Yalnız müəyyən bir ərazidə təbii yayılan bitkilər necə adlanır?",
    "opts": [
     "Kserofit",
     "Endemik",
     "Efemer",
     "Mədəni"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Azərbaycan ərazisinin neçə faizi meşələrlə örtülüdür?",
    "opts": [
     "11,8%",
     "45%",
     "1,7%",
     "25%"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Kür çayı boyu uzanan meşələr necə adlanır?",
    "opts": [
     "Tayqa meşələri",
     "Tuqay meşələri",
     "Ekvatorial meşələr",
     "Hirkan meşələri"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq8-3-orta": {
  "id": "ksq8-3-orta",
  "code": "KSQ 3",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "8-ci sinif · KSQ 3 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Yer kürəsinin canlı örtüyü – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 8,
  "num": 3,
  "questions": [
   {
    "q": "Torpaqəmələgətirən amillər sırasına hansı daxil deyil?",
    "opts": [
     "Canlı orqanizmlər",
     "Siyasi sərhədlər",
     "Zaman",
     "Ana süxur"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "1 sm torpağın əmələ gəlməsinə təxminən nə qədər vaxt lazımdır?",
    "opts": [
     "100–300 il",
     "1 milyon il",
     "10–20 il",
     "1–3 il"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Münbit torpağın tərkibində süxur payı təqribən nə qədərdir?",
    "opts": [
     "45%",
     "75%",
     "5%",
     "25%"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Torpağın üzvi tərkibi onun təqribən neçə faizini təşkil edir?",
    "opts": [
     "25%",
     "5%",
     "45%",
     "50%"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Torpaqda humus artdıqca nə baş verir?",
    "opts": [
     "Rəngi qırmızılaşır, duzu çoxalır",
     "Rəngi tündləşir, münbitliyi artır",
     "Rəngi ağarır, su saxlaya bilmir",
     "Rəngi açılır, münbitliyi azalır"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "A1 qatından aşağıda yerləşən A2 horizontu necə adlanır?",
    "opts": [
     "Çürüntü qatı",
     "Ana süxur qatı",
     "Toplanma qatı",
     "Yuyulma qatı"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Ferralit torpaqlarının qırmızı rəngi nə ilə bağlıdır?",
    "opts": [
     "Torfun yanması ilə",
     "Duz kristallarının toplanması ilə",
     "Dəmir və alüminium birləşmələri ilə",
     "Humusun həddindən çox olması ilə"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Qara torpaqlar Azərbaycanın hansı rayonlarında rast gəlinir?",
    "opts": [
     "Saatlı və Sabirabad",
     "Abşeron və Sumqayıt",
     "Şamaxı və İsmayıllı",
     "Salyan və Neftçala"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Fıstıq və vələs hansı torpaqların üzərindəki meşələrdə yayılmışdır?",
    "opts": [
     "Şoran",
     "Bataqlıq-çəmən",
     "Boz-qonur",
     "Qonur dağ-meşə"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Abşeron və Qobustan üçün səciyyəvi torpaq hansıdır?",
    "opts": [
     "Boz-qonur",
     "Qara",
     "Sarı",
     "Qonur dağ-meşə"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Sahel zonası harada yerləşir?",
    "opts": [
     "Avstraliyanın şərq sahilində",
     "Asiyada Himalayın şimalında",
     "Cənubi Amerikada Amazon boyunca",
     "Afrikada böyük səhranın cənubunda"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Kənd təsərrüfatında torpağın məhsuldarlığını artıran tədbirlərin hamısı necə adlanır?",
    "opts": [
     "Deqradasiya",
     "Meliorasiya",
     "Urbanizasiya",
     "Eroziya"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Meyilli dağ yamaclarında eroziyanı azaltmaq üçün hansı üsul tətbiq olunur?",
    "opts": [
     "Fasiləsiz monokultura",
     "Otlaqların sıx otarılması",
     "Həddindən artıq suvarma",
     "Terras üsulu"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Günəş şüası bol olan yamaclarda hansı bitkilər üstünlük təşkil edir?",
    "opts": [
     "Kölgə və rütubətsevən",
     "Yalnız mamır və şibyə",
     "İşıq və istisevən",
     "Yalnız iynəyarpaqlı"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Azərbaycan meşələrində hansı üç ağac üstünlük təşkil edir?",
    "opts": [
     "Şam, küknar, sidr",
     "Söyüd, iydə, zirinc",
     "Fıstıq, vələs, palıd",
     "Dəmirağac, azat, cökə"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Aşağıdakılardan hansı relikt bitkidir?",
    "opts": [
     "Saqqızağacı",
     "Kəklikotu",
     "Yovşan",
     "Dəvətikanı"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq8-3-cetin": {
  "id": "ksq8-3-cetin",
  "code": "KSQ 3",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "8-ci sinif · KSQ 3 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Yer kürəsinin canlı örtüyü – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 8,
  "num": 3,
  "questions": [
   {
    "q": "Düzənlikdə torpaq qatının dağ yamaclarına nisbətən qalın olmasının əsas səbəbi nədir?",
    "opts": [
     "Güclü eroziya və üst qatın daim aparılması",
     "Temperaturun sıfırdan aşağı qalması",
     "Canlı orqanizmlərin tamamilə olmaması",
     "Çöküntülərin toplanması və yuyulmanın zəifliyi"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Bol yağıntılı ekvatorial meşələrdə torpaqda humusun az olmasının səbəbi nədir?",
    "opts": [
     "Torpaqda duzun toplanması",
     "Üst münbit qatın güclü yuyulması",
     "Temperaturun çox aşağı olması",
     "Bitki qalıqlarının heç düşməməsi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Torpağın horizontlarının yuxarıdan aşağıya düzgün ardıcıllığı hansıdır?",
    "opts": [
     "A1 – A2 – B – C",
     "A1 – B – A2 – C",
     "A2 – A1 – C – B",
     "C – B – A2 – A1"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Ətəyi quraq iqlimli dağda ətəkdən zirvəyə doğru hansı dəyişmə gözlənilir?",
    "opts": [
     "Ferralit torpaqlardan tundraya keçilir",
     "Bütün yamacda yalnız boz torpaq qalır",
     "İbtidai torpaqlardan başlayıb boz torpaqlara keçilir",
     "Boz torpaqlardan başlayıb ibtidai torpaqlara keçilir"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Suvarma kanalları beton örtüksüz çəkiləndə torpaqda hansı zəncir baş verir?",
    "opts": [
     "Qrunt suyu enir, humus kəskin artır",
     "Duz yuyulur, torpaq münbitləşir",
     "Eroziya dayanır, meşə bərpa olunur",
     "Qrunt suyu qalxır, buxarlanır, duz torpaqda qalır"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Torpağın şoranlaşmasının qarşısını almaq üçün ən uyğun tədbir hansıdır?",
    "opts": [
     "Suvarmanın fasiləsiz artırılması",
     "Kollektor-drenaj sisteminin qurulması",
     "Səthin asfaltla örtülməsi",
     "Meşə zolaqlarının kəsilməsi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Çirklənmiş torpaqların yenidən bərpa edilməsi necə adlanır?",
    "opts": [
     "Deqradasiya",
     "Urbanizasiya",
     "Rekultivasiya",
     "Fotosintez"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Şəhərləşmənin sel və eroziyanı artırmasının səbəbi nədir?",
    "opts": [
     "Parklar torpağa duz gətirir",
     "Asfalt və beton suyun torpağa hopmasına mane olur",
     "Binalar yağıntının miqdarını iki dəfə artırır",
     "Yollar torpağın humusunu çoxaldır"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Verilmiş əlamətlər hansı torpağa aiddir: dağ torpağı, mülayim-isti quraq meşə, palıd ağacları?",
    "opts": [
     "Qəhvəyi dağ-meşə",
     "İbtidai çimli",
     "Qonur dağ-meşə",
     "Sarı subtropik"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Torpaq və yayıldığı ərazi uyğunluqlarından hansı səhvdir?",
    "opts": [
     "Tundra-qleyli – tropik savanna",
     "Qara – çöllərin ot bitkiləri",
     "İbtidai – qütb qurşağı",
     "Şabalıdı – kontinental quru çöl"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Azərbaycanda endemik və relikt bitkilərlə bağlı düzgün fikir hansıdır?",
    "opts": [
     "Yovşan endemik, şoranotu reliktdir",
     "Saqqızağacı endemik, Eldar şamı mədənidir",
     "Qarabağ dağ laləsi endemik, gürcü palıdı reliktdir",
     "Azat ağacı efemer, Xəzər zəfəranı reliktdir"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Azərbaycanda düzənlikdən dağa doğru bitki örtüyünün tipik ardıcıllığı hansıdır?",
    "opts": [
     "Subalp – yarımsəhra – alp çəmənliyi – meşə",
     "Alp çəmənliyi – meşə – yarımsəhra – subalp",
     "Yarımsəhra – meşə – subalp – alp çəmənliyi",
     "Meşə – yarımsəhra – alp – subalp çəmənliyi"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Subalp və alp çəmənlikləri necə fərqlənir?",
    "opts": [
     "Alpda yalnız kollar, subalpda mamır bitir",
     "Alpda sıx meşə, subalpda səhra bitkiləri olur",
     "Subalp alp qurşağından yuxarıda yerləşir",
     "Subalpda otlar hündürboylu, alpda alçaqboyludur"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "İynəyarpaqlı meşələrin Azərbaycan meşə sahəsində payı və nümunəsi düzgün verilib:",
    "opts": [
     "85% – Eldar şamı",
     "1,7% – vələs",
     "1,7% – Eldar şamı",
     "11,8% – palıd"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "FAO-nun Sahel ölkələrində səhralaşmaya qarşı dəstəklədiyi tədbir hansıdır?",
    "opts": [
     "Quraqlığadavamlı ağacların əkilməsi",
     "Suvarma metodlarından imtina edilməsi",
     "Heyvan sayının nəzarətsiz artırılması",
     "Meşələrin əkin üçün tam qırılması"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Kür sahilindən uzaqlaşdıqca Tuqay landşaftında bitkilər hansı qaydada dəyişir?",
    "opts": [
     "Sahildə səhra, sonra ekvatorial meşə",
     "Sahildə söyüd və iydəli kolluq, sonra Tuqay meşəsi",
     "Sahildə alp çəmənliyi, sonra küknar meşəsi",
     "Sahildə küknar meşəsi, sonra mamır örtüyü"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq8-4-asan": {
  "id": "ksq8-4-asan",
  "code": "KSQ 4",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "8-ci sinif · KSQ 4 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Əhali – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 8,
  "num": 4,
  "questions": [
   {
    "q": "Əhalinin say və tərkibinin coğrafi dəyişməsini öyrənən elm necə adlanır?",
    "opts": [
     "Geomorfologiya",
     "Demoqrafiya",
     "Kartoqrafiya",
     "Hidrologiya"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "İl ərzində doğulanlarla ölənlərin fərqi nə adlanır?",
    "opts": [
     "Təbii artım",
     "Əhali sıxlığı",
     "Urbanizasiya",
     "Mexaniki hərəkət"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "İnsanların bir yerdən başqa yerə köçməsi necə adlanır?",
    "opts": [
     "Miqrasiya",
     "Assimilyasiya",
     "Siyahıyaalma",
     "Məskunlaşma"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Dünyada neçə əsas irq ayırd edilir?",
    "opts": [
     "3",
     "5",
     "2",
     "7"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Şəhər əhalisinin artması və şəhər həyat tərzinin yayılması prosesi hansıdır?",
    "opts": [
     "Demoqrafik böhran",
     "Meliorasiya",
     "Urbanizasiya",
     "İmmiqrasiya"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Əhalinin sayının kəskin artması necə adlanır?",
    "opts": [
     "Əhalinin qocalması",
     "Demoqrafik böhran",
     "Demoqrafik inqilab",
     "Demoqrafik partlayış"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Aşağıdakılardan hansı dünyəvi dindir?",
    "opts": [
     "Hinduizm",
     "İudaizm",
     "Buddizm",
     "Sintoizm"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Yaşadığı yeri müharibə və ya fəlakət səbəbindən məcburən tərk edən şəxs kimdir?",
    "opts": [
     "Məcburi köçkün",
     "Beynəlxalq investor",
     "Mövsümi işçi",
     "Turist"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Azərbaycanda siyahıyaalma neçə ildən bir keçirilir?",
    "opts": [
     "5 ildən bir",
     "10 ildən bir",
     "2 ildən bir",
     "25 ildən bir"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Azərbaycan əhalisinin sayı 2026-cı ildə təqribən nə qədərdir?",
    "opts": [
     "8,5 milyon",
     "10,3 milyon",
     "12,9 milyon",
     "15 milyon"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Yaş tərkibinə görə əhali hansı üç qrupa bölünür?",
    "opts": [
     "Kişilər, qadınlar, uşaqlar",
     "İşləyənlər, işsizlər, tələbələr",
     "Şəhərlilər, kəndlilər, köçərilər",
     "Uşaqlar, yetkinlər, yaşlılar"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Azərbaycanda miqrasiya məsələlərini hansı qurum tənzimləyir?",
    "opts": [
     "Dövlət Məşğulluq Agentliyi",
     "Dövlət Turizm Agentliyi",
     "Dövlət Statistika Komitəsi",
     "Dövlət Miqrasiya Xidməti"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Ölkə daxilində baş verən köç hansı miqrasiyadır?",
    "opts": [
     "Xarici",
     "Qeyri-qanuni",
     "Daxili",
     "Emiqrasiya"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Əhalinin yaş və cins qruplarını göstərən təsvir necə adlanır?",
    "opts": [
     "Hidroqraf",
     "Klimatoqram",
     "Əhali piramidası",
     "Sinoptik xəritə"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Azərbaycanda məcburi köçkünlərin doğma yurda qayıdışı proqramı necə adlanır?",
    "opts": [
     "\"Əsrin müqaviləsi\"",
     "\"Böyük Qayıdış\"",
     "\"Yaşıl enerji\"",
     "\"Ağıllı şəhər\""
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Qısa müddətdə yerli mirvariçilik ölkəsindən neft hesabına zəngin dövlətə çevrilən hansıdır?",
    "opts": [
     "İtaliya",
     "Nepal",
     "Nigeriya",
     "Qətər"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "ksq8-4-orta": {
  "id": "ksq8-4-orta",
  "code": "KSQ 4",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "8-ci sinif · KSQ 4 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Əhali – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 8,
  "num": 4,
  "questions": [
   {
    "q": "Demoqrafik keçid modeli neçə mərhələdən ibarətdir?",
    "opts": [
     "7",
     "4",
     "3",
     "5"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "DKM-in hansı mərhələsində doğum çox, ölüm az olduğu üçün əhali sürətlə artır?",
    "opts": [
     "4-cü",
     "5-ci",
     "2-ci",
     "1-ci"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "DKM-in 5-ci mərhələsinə nümunə hansı ölkədir?",
    "opts": [
     "Yaponiya",
     "Nigeriya",
     "Hindistan",
     "İndoneziya"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Dövlətin əhali sayını tənzimləmək üçün gördüyü tədbirlər necə adlanır?",
    "opts": [
     "Demoqrafik siyasət",
     "Siyahıyaalma",
     "Miqrasiya axını",
     "Məskunlaşma iyerarxiyası"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "İş axtarmayan əmək qabiliyyətli yetkinlər hansı qrupa aid edilir?",
    "opts": [
     "İşləməkdən yayınanlar",
     "Məşğul əhali",
     "Təqaüdçülər",
     "İşsizlər"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Savadlılıq səviyyəsi hansı yaş qrupu üçün hesablanır?",
    "opts": [
     "15 yaş və yuxarı",
     "65 yaş və yuxarı",
     "18–45 yaş",
     "6 yaş və yuxarı"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Dünya əhalisinin neçə faizi hazırda şəhərlərdə yaşayır?",
    "opts": [
     "42%",
     "57%",
     "25%",
     "85%"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Əhalinin nəqliyyat yolları və ya su mənbələri boyunca yerləşməsi hansı modeldir?",
    "opts": [
     "Radial",
     "Dairəvi iyerarxik",
     "Xətti",
     "Dağınıq"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "İxtisaslı mütəxəssislərin inkişaf etmiş ölkələrə cəlb olunması necə adlanır?",
    "opts": [
     "Daxili miqrasiya",
     "Beyin köçü",
     "Geri qayıdış",
     "Məcburi köç"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Tarixdə ilk siyahıyaalma e.ə. 4000-ci ildə harada aparılmışdır?",
    "opts": [
     "Osmanlıda",
     "Romada",
     "Babilistanda",
     "İngiltərədə"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Siyahıyaalmada mobil operator və sosial media məlumatlarının istifadəsi hansı mənbəyə aiddir?",
    "opts": [
     "Kilsə kitablarına",
     "Gil lövhələrə",
     "Papirus qeydlərinə",
     "Böyük verilənlərə"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Əhali tədqiqatında birinci mənbəyə hansı aiddir?",
    "opts": [
     "Rəsmi statistika",
     "Beynəlxalq hesabat",
     "Sorğu-anket",
     "Elmi məqalə"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Dünya Əhali Günü hansı tarixdə qeyd olunur?",
    "opts": [
     "5 dekabr",
     "11 iyul",
     "22 mart",
     "1 oktyabr"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Azərbaycanda əhalinin neçə faizi şəhərlərdə yaşayır?",
    "opts": [
     "68,2%",
     "80,1%",
     "35,8%",
     "54,5%"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Azərbaycanda orta ömür müddəti dərsliyə görə nə qədərdir?",
    "opts": [
     "69,1 yaş",
     "75,9 yaş",
     "82,7 yaş",
     "64,3 yaş"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Azərbaycan dili hansı dil ailəsinə aiddir?",
    "opts": [
     "Sami-Hami",
     "Hind-Avropa",
     "Qafqaz",
     "Altay"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "ksq8-4-cetin": {
  "id": "ksq8-4-cetin",
  "code": "KSQ 4",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "8-ci sinif · KSQ 4 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Əhali – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 8,
  "num": 4,
  "questions": [
   {
    "q": "Ölkədə 80 000 nəfər doğulmuş, 50 000 nəfər ölmüşdür. Ölkəyə 10 000 nəfər köçmüşdür. Təbii artım neçə nəfərdir?",
    "opts": [
     "20 000",
     "130 000",
     "30 000",
     "40 000"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Ölkənin əhalisi 6 milyon nəfər, ərazisi 120 min km²-dir. Əhali sıxlığı 1 km²-də neçə nəfərdir?",
    "opts": [
     "50",
     "20",
     "72",
     "500"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Əmək ehtiyatları 8 milyon, işsizlər 0,6 milyon nəfərdir. İşsizlik səviyyəsi neçə faizdir?",
    "opts": [
     "6%",
     "13,3%",
     "0,75%",
     "7,5%"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Əhali 4 000 min nəfərdən 4 100 min nəfərə çatmışdır. Artım neçə faizdir?",
    "opts": [
     "2,5%",
     "2,4%",
     "1%",
     "10%"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Əhali 10 mln, 16 yaşadək 3 mln, təqaüdçülər 1,5 mln, işləməkdən yayınanlar 0,5 mln nəfərdir. Əmək ehtiyatları neçə mln-dur?",
    "opts": [
     "7",
     "4,5",
     "5",
     "5,5"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Geniş oturacaqlı, zirvəsi ensiz əhali piramidası nəyi göstərir?",
    "opts": [
     "Doğumun sürətlə azalmasını",
     "Doğumun yüksək, uşaqların payının çox olmasını",
     "Yaşlıların əhalidə üstünlük təşkil etməsini",
     "Əhalinin qocaldığını və azaldığını"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Orta ömür müddətinin artıb doğumun azalması uzun müddətdə nəyə gətirib çıxarır?",
    "opts": [
     "Demoqrafik partlayışın başlanmasına",
     "Uşaqların payının yüksəlməsinə",
     "İşçi qüvvəsinin sürətlə çoxalmasına",
     "Pensiya və səhiyyə yükünün artmasına"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Hansı tədbir Azərbaycanda əhalinin daha bərabər paylanmasına xidmət edir?",
    "opts": [
     "Kəndlərdən paytaxta köçün təşviq edilməsi",
     "Dağ rayonlarında xidmət obyektlərinin bağlanması",
     "Regionlarda sənaye zonaları və güzəştli kredit verilməsi",
     "Bütün yeni müəssisələrin Bakıda cəmləşdirilməsi"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "\"Böyük Qayıdış\" çərçivəsində köçkünlərin qayıtması istiqamət və xarakterinə görə hansı miqrasiyadır?",
    "opts": [
     "Mövsümi xarici miqrasiya",
     "Könüllü daxili miqrasiya",
     "Məcburi xarici miqrasiya",
     "Qeyri-qanuni miqrasiya"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "İmmiqrasiyanın mənfi nəticəsi hansıdır?",
    "opts": [
     "İş yerləri uğrunda rəqabətin güclənməsi",
     "İxtisaslı kadrların gəlməsi",
     "Ölkələrarası əlaqələrin genişlənməsi",
     "İşçi qüvvəsinin tamamlanması"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Hansı ardıcıllıq əhali tədqiqatının mərhələlərini düzgün göstərir?",
    "opts": [
     "Təhlil – təqdimat – sual və plan – məlumat toplama",
     "Sual və plan – məlumat toplama – təhlil – təqdimat",
     "Təqdimat – məlumat toplama – sual və plan – təhlil",
     "Məlumat toplama – təqdimat – təhlil – sual və plan"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Azərbaycanda təbii artımın azalmasının səbəblərinə hansı daxildir?",
    "opts": [
     "Doğulanların sayının kəskin artması",
     "Erkən və çoxuşaqlı ailələrin artması",
     "Azuşaqlı ailələrin çoxalması",
     "İşləyən qadınların sayının azalması"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Yüksək dağlıq ərazilərdə əhalinin seyrək olmasını hansı amil ən yaxşı izah edir?",
    "opts": [
     "Sərt iqlim və əlverişsiz relyef",
     "Məhsuldar geniş düzənliklər",
     "İri sənaye və nəqliyyat mərkəzləri",
     "Mülayim iqlim və bol iş yerləri"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Qətərdə əhalinin milli tərkibinin kəskin dəyişməsinin əsas səbəbi nədir?",
    "opts": [
     "Mirvari ovunun yenidən canlanması",
     "Yerli əhalidə doğumun çox yüksək olması",
     "Ölkənin ərazisinin genişlənməsi",
     "Neft iqtisadiyyatına xarici işçilərin cəlb edilməsi"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Azərbaycanın əmək ehtiyatları barədə hansı fikir səhvdir?",
    "opts": [
     "Məşğul əhali işsizlərdən çoxdur",
     "Təbii artım və immiqrasiya onun artımına təsir edir",
     "Bakı və Sumqayıtda sənaye və xidmət üstündür",
     "Ölkə ərazisi üzrə bərabər paylanmışdır"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Siyahıyaalmanın tarixi ilə bağlı hansı uyğunluq düzdür?",
    "opts": [
     "Çinin Han dövrü – 580 milyon əhali saymaq",
     "Misirlilər – piramida tikintisi üçün işçi sayını müəyyən etmək",
     "Babillilər – onlayn platformadan istifadə etmək",
     "\"Domesday kitabı\" – Osmanlı vergi dəftəri olmaq"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq8-5-asan": {
  "id": "ksq8-5-asan",
  "code": "KSQ 5",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "8-ci sinif · KSQ 5 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Regionlar – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 8,
  "num": 5,
  "questions": [
   {
    "q": "Oxşar təbii, iqtisadi, siyasi və sosial xüsusiyyətlərə malik ərazi necə adlanır?",
    "opts": [
     "Qitə",
     "Məskunlaşma",
     "Kəndlər qrupu",
     "Region"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Azərbaycan hansı iki qitənin qovşağında yerləşir?",
    "opts": [
     "Avropa və Afrika",
     "Asiya və Afrika",
     "Asiya və Avropa",
     "Asiya və Amerika"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Sahəsinə və əhalisinə görə ən böyük qitə hansıdır?",
    "opts": [
     "Asiya",
     "Şimali Amerika",
     "Afrika",
     "Avropa"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Asiya neçə makroregiona ayrılır?",
    "opts": [
     "8",
     "6",
     "3",
     "4"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Dərslikdə dünyanın ən isti, təbii resurslarla zəngin regionu kimi hansı göstərilir?",
    "opts": [
     "Mərkəzi Asiya",
     "Şimali Amerika",
     "Avropa",
     "Afrika"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Avstraliya və Okeaniya regionunun ən böyük ölkəsi hansıdır?",
    "opts": [
     "Avstraliya",
     "Papua-Yeni Qvineya",
     "Yeni Zelandiya",
     "Fici"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Sahəsinə görə dünyanın ikinci ölkəsi hansıdır?",
    "opts": [
     "Kanada",
     "Braziliya",
     "ABŞ",
     "Çin"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Azərbaycan ərazisi hazırda neçə inzibati rayona bölünür?",
    "opts": [
     "19",
     "14",
     "63",
     "67"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Azərbaycanda neçə iqtisadi region var?",
    "opts": [
     "5",
     "14",
     "10",
     "19"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Azərbaycan neçə təbii vilayətə bölünür?",
    "opts": [
     "7",
     "3",
     "5",
     "14"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Azərbaycanın ən hündür zirvəsi hansıdır?",
    "opts": [
     "Qapıcıq",
     "Gamışdağ",
     "Kömürköy",
     "Bazardüzü"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Göygöl hansı təbii vilayətdə yerləşir?",
    "opts": [
     "Orta Araz",
     "Lənkəran",
     "Kiçik Qafqaz",
     "Böyük Qafqaz"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Lənkəran vilayətinin ən hündür nöqtəsi hansıdır?",
    "opts": [
     "Şahdağ zirvəsi",
     "Kömürköy zirvəsi",
     "Qırxqız zirvəsi",
     "Böyük Kirs"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Palçıq vulkanlarının əksəriyyəti harada yerləşir?",
    "opts": [
     "Qobustan-Abşeronda",
     "Ceyrançöldə",
     "Talış dağlarında",
     "Naxçıvanda"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Türk Dövlətləri Təşkilatının qısa adı hansıdır?",
    "opts": [
     "MDB",
     "TDT",
     "QDİƏT",
     "ASEAN"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Avropa neçə makroregiona ayrılır?",
    "opts": [
     "8",
     "6",
     "4",
     "2"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq8-5-orta": {
  "id": "ksq8-5-orta",
  "code": "KSQ 5",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "8-ci sinif · KSQ 5 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Regionlar – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 8,
  "num": 5,
  "questions": [
   {
    "q": "Ərazini xüsusiyyətlərinə görə regionlara ayırmaq necə adlanır?",
    "opts": [
     "Modelləşdirmə",
     "Qloballaşma",
     "Regionlaşma",
     "Urbanizasiya"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Tayqa meşələri regionu hansı region tipinə aiddir?",
    "opts": [
     "İqtisadi",
     "Siyasi",
     "Təbii",
     "Tarixi-mədəni"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Asiyanın ən kasıb makroregionu hansıdır?",
    "opts": [
     "Cənubi Asiya",
     "Şərqi Asiya",
     "Cənub-Qərbi Asiya",
     "Şimali Asiya"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Dünyada neft ehtiyatlarının böyük hissəsi Asiyanın hansı regionundadır?",
    "opts": [
     "Şərqi Asiya",
     "Cənub-Şərqi Asiya",
     "Cənub-Qərbi Asiya",
     "Cənubi Asiya"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Sinqapur hansı regionun ən varlı ölkəsidir?",
    "opts": [
     "Cənubi Asiya",
     "Mərkəzi Asiya",
     "Şimali Asiya",
     "Cənub-Şərqi Asiya"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Sahilboyu fyordları ilə seçilən region hansıdır?",
    "opts": [
     "Şimali Avropa",
     "Şərqi Avropa",
     "Qərbi Afrika",
     "Cənubi Avropa"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Zeytun, üzüm və sitrus becərilən, turizmdə lider Avropa regionu hansıdır?",
    "opts": [
     "Şimali Avropa",
     "Cənubi Avropa",
     "Skandinaviyanın şimalı",
     "Şərqi Avropa"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Mis hasilatı ilə fərqlənən Zambiya Afrikanın hansı regionundadır?",
    "opts": [
     "Qərbi Afrika",
     "Şərqi Afrika",
     "Mərkəzi Afrika",
     "Şimali Afrika"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Portuqal dilinin üstün olduğu Latın Amerikası ölkəsi hansıdır?",
    "opts": [
     "Meksika",
     "Çili",
     "Argentina",
     "Braziliya"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "İnsanın inkişaf indeksi hansı göstəriciləri əsas götürür?",
    "opts": [
     "Neft, qaz və kömür hasilatı",
     "Ərazi, sərhəd və ordu",
     "Səhiyyə, təhsil və gəlir",
     "Çay, göl və meşə sayı"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Orxon-Yenisey abidələri hansı dövlətə aiddir?",
    "opts": [
     "Qızıl Orda dövlətinə",
     "Səlcuq dövlətinə",
     "Osmanlı imperiyasına",
     "Göytürk xaqanlığına"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "TÜRKPA və Beynəlxalq Türk Mədəniyyəti və İrsi Fondu hansı şəhərdə yerləşir?",
    "opts": [
     "Ankara",
     "Bakı",
     "Daşkənd",
     "Astana"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Çar Rusiyası dövründə quberniyalar daxilindəki kiçik inzibati vahidlər necə adlanırdı?",
    "opts": [
     "Qəza",
     "Xanlıq",
     "Rayon",
     "Vilayət"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Kür dağarası çökəkliyində ən yüksək temperatur harada qeydə alınmışdır?",
    "opts": [
     "Şəkidə",
     "Lənkəranda",
     "Qubada",
     "Kürdəmirdə"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Orta Araz vilayətinin ən hündür zirvəsi hansıdır?",
    "opts": [
     "Bazardüzü",
     "Qapıcıq",
     "Tufandağ",
     "Gamışdağ"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Endemik və relikt bitkilərin ən çox yayıldığı təbii vilayət hansıdır?",
    "opts": [
     "Lənkəran",
     "Kür dağarası",
     "Orta Araz",
     "Böyük Qafqaz"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq8-5-cetin": {
  "id": "ksq8-5-cetin",
  "code": "KSQ 5",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "8-ci sinif · KSQ 5 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Regionlar – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 8,
  "num": 5,
  "questions": [
   {
    "q": "Relyef əsas götürülərək aparılan regionlaşmada regionun sərhədi nə ilə müəyyən olunur?",
    "opts": [
     "Dövlət sərhədləri ilə",
     "Dağların və düzənliklərin sərhədləri ilə",
     "İnzibati rayon xətləri ilə",
     "Dini icmaların yayılması ilə"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Regionların miqyasca böyükdən kiçiyə düzgün ardıcıllığı hansıdır?",
    "opts": [
     "Mikroregion – mezoregion – makroregion",
     "Mezoregion – makroregion – mikroregion",
     "Makroregion – mezoregion – mikroregion",
     "Makroregion – mikroregion – mezoregion"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Azərbaycanın eyni vaxtda aid olduğu regionlar hansı variantda düzgündür?",
    "opts": [
     "Cənubi Qafqaz, Xəzəryanı, Cənub-Qərbi Asiya",
     "Cənubi Asiya, Xəzəryanı, Şimali Afrika",
     "Mərkəzi Asiya, Cənubi Qafqaz, Şərqi Avropa",
     "Şərqi Asiya, Cənubi Qafqaz, Skandinaviya"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Afrikanın zəngin resurslarına baxmayaraq kasıb qalmasının əsas səbəblərindən biri nədir?",
    "opts": [
     "Yalnız yüksək texnologiya ixrac edilməsi",
     "Ucuz xammal ixracından az gəlir əldə edilməsi",
     "Təbii artımın çox aşağı olması",
     "Mineral ehtiyatların tamamilə olmaması"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Region və xüsusiyyət uyğunluqlarından hansı səhvdir?",
    "opts": [
     "Şərqi Asiya – əsas sənaye regionu",
     "Mərkəzi Asiya – quraq iqlim, səhra və çöllər",
     "Şimali Asiya – əsasən rütubətli tropik meşələr",
     "Cənub-Şərqi Asiya – çəltik və kauçuk ixracı"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "İİİ göstəricisi 0,760 olan ölkə dərslikdəki bölgüyə görə hansı səviyyəyə aiddir?",
    "opts": [
     "Orta",
     "Aşağı",
     "Yüksək",
     "Təsnif edilmir"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Şimal-Cənub dəhlizi ilə bağlı düzgün fikir hansıdır?",
    "opts": [
     "Xəzərin şərq sahili ilə Hindistanı Yaponiyaya bağlayır",
     "Qara dənizdən keçib Türkiyəni Misirlə birləşdirir",
     "Naxçıvandan keçib Avropanı Çinlə dəniz yolu ilə bağlayır",
     "Xəzərin Azərbaycan sahili boyu Rusiyanı İranla birləşdirir"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "XIX əsrdə hansı qəzalar Bakı quberniyasının tərkibində idi?",
    "opts": [
     "Gəncə, Qazax, Zəngəzur",
     "Naxçıvan, İrəvan, Sürməli",
     "Şamaxı, Quba, Lənkəran",
     "Şəki, Ərəş, Cavanşir"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "1930-cu ildə rayonlar əsasən hansı əlamət nəzərə alınmaqla qruplaşdırılmışdı?",
    "opts": [
     "Dağ zirvələrinin hündürlüyü",
     "Əhalinin dini mənsubiyyəti",
     "Təsərrüfat sahələri üzrə ixtisaslaşma",
     "Çayların uzunluğu"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Böyük Qafqazda sürüşmələrin tez-tez baş verməsi nə ilə bağlıdır?",
    "opts": [
     "Çökmə süxurların geniş yayılması",
     "Daimi donuşluq ərazilər",
     "Qumlu səhraların üstünlüyü",
     "Vulkan lavasından ibarət yayla"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Lənkəran ovalığında yayda torpaqların suvarılmasının səbəbi nədir?",
    "opts": [
     "Yağıntıların əsasən ilin soyuq aylarında düşməsi",
     "İl boyu heç bir yağıntı düşməməsi",
     "Yeraltı suların tamamilə olmaması",
     "Xəzərdən heç bir hava axını gəlməməsi"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Kür-Araz ovalığında torpaqların şoranlaşmasının səbəb-nəticə zənciri hansıdır?",
    "opts": [
     "Meşə salınması – qrunt suyunun enməsi – duzun artması",
     "Bol yağıntı – buzlaq əriməsi – qara torpaq yaranması",
     "Drenaj qurulması – səthin susuzlaşması – humusun çoxalması",
     "Örtüksüz kanallar – qrunt suyunun qalxması – duz toplanması"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Orta Araz vilayətini digər dağlıq ərazilərdən fərqləndirən əlamət hansıdır?",
    "opts": [
     "Yalnız rütubətli subtropik iqlim",
     "Meşələrə rast gəlinməməsi",
     "Faydalı qazıntıların olmaması",
     "Çay şəbəkəsinin tam olmaması"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Qanıx-Əyriçay çökəkliyi Kür dağarası vilayətinin digər rayonlarından nə ilə fərqlənir?",
    "opts": [
     "Meşənin heç inkişaf etməməsi ilə",
     "Ən az yağıntı alan düz olması ilə",
     "Yarımsəhra bitkilərinin tam üstünlüyü ilə",
     "Yağıntının daha çox, 1000 mm-ə qədər olması ilə"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Qarabağ yaylası ilə bağlı düzgün fikir hansıdır?",
    "opts": [
     "Buzlağın açdığı dərin laqundur",
     "Vulkan lavasından yaranmış yüksək platodur",
     "Çay çöküntülərindən yaranmış alçaq düzənlikdir",
     "Palçıq vulkanlarının yaratdığı adadır"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Relikt ağac və qorunduğu yer uyğunluğu hansı variantda düzdür?",
    "opts": [
     "Eldar şamı – Bəsitçay qoruğu",
     "Çinar – Ellər oyuğu",
     "Dəmirağac – Qarayazı qoruğu",
     "Saqqızağacı – Sultanbud meşəsi"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "ksq8-6-asan": {
  "id": "ksq8-6-asan",
  "code": "KSQ 6",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "8-ci sinif · KSQ 6 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Təbii yaşayış mühiti – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 8,
  "num": 6,
  "questions": [
   {
    "q": "Canlıların bir-biri və ətraf mühitlə qarşılıqlı əlaqəsini öyrənən elm hansıdır?",
    "opts": [
     "Meteorologiya",
     "Ekologiya",
     "Demoqrafiya",
     "Geomorfologiya"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Canlı varlıqlar hansı komponentlərə aiddir?",
    "opts": [
     "Biotik",
     "Abiotik",
     "Antropogen",
     "Litogen"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Süxurlar, hava və su hansı komponentlərdir?",
    "opts": [
     "Konsument",
     "Biotik",
     "Produsent",
     "Abiotik"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Canlı və cansız komponentlərin qarşılıqlı əlaqədə olduğu sistem necə adlanır?",
    "opts": [
     "Populyasiya",
     "Ekosistem",
     "Habitat",
     "Qida zənciri"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Növün yaşaması və çoxalması üçün tələb olunan təbii yaşayış mühiti necə adlanır?",
    "opts": [
     "Atmosfer",
     "Biom",
     "Habitat",
     "Region"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Ekosistemdə üzvi maddəni yaradan orqanizmlər hansılardır?",
    "opts": [
     "Bitkilər",
     "Otyeyən heyvanlar",
     "Yırtıcılar",
     "Leşyeyənlər"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Ölmüş orqanizmləri parçalayan bakteriya və göbələklər necə adlanır?",
    "opts": [
     "Produsentlər",
     "Yırtıcılar",
     "Konsumentlər",
     "Redusentlər"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Fotosintez zamanı bitki hansı qazı udur?",
    "opts": [
     "Oksigeni",
     "Metanı",
     "Hidrogeni",
     "Karbon qazını"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Tayqada hansı ağaclar üstünlük təşkil edir?",
    "opts": [
     "Zeytun və limon",
     "İynəyarpaqlılar",
     "Kaktuslar",
     "Lianalar və fikuslar"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Şimali Amerikada çöllər necə adlanır?",
    "opts": [
     "Savanna",
     "Step",
     "Preri",
     "Pampa"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Azərbaycanda 3200 m-dən yüksəkdə hansı ekosistem var?",
    "opts": [
     "Qayalıq-nival",
     "Yarımsəhra",
     "Bataqlıq",
     "Meşə"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "COP29 konfransı 2024-cü ildə hansı şəhərdə keçirilmişdir?",
    "opts": [
     "Bakıda",
     "Parisdə",
     "Romada",
     "Nyu-Yorkda"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Bakıda məişət tullantılarını emal edən sənaye parkı hansı qəsəbədədir?",
    "opts": [
     "Mərdəkanda",
     "Balaxanıda",
     "Lökbatanda",
     "Binəqədidə"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Ətyeyən heyvanlar əsasən nə ilə qidalanır?",
    "opts": [
     "Günəş enerjisi ilə",
     "Mineral duzlarla",
     "Otyeyən heyvanlarla",
     "Yarpaqlarla"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Çində kütləvi şəkildə hansı quşlar məhv edilmişdi?",
    "opts": [
     "Kəkliklər",
     "Qaşqaldaqlar",
     "Qartallar",
     "Sərçələr"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Dünyada mövcud meşələrin yarısı hansı meşələrdir?",
    "opts": [
     "Tayqa meşələri",
     "Qarışıq meşələr",
     "Tropik meşələr",
     "Codyarpaqlı meşələr"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq8-6-orta": {
  "id": "ksq8-6-orta",
  "code": "KSQ 6",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "8-ci sinif · KSQ 6 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Təbii yaşayış mühiti – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 8,
  "num": 6,
  "questions": [
   {
    "q": "Çində sərçələrin kütləvi məhvindən sonra nə baş verdi?",
    "opts": [
     "Zərərverici həşəratlar artdı və aclıq başladı",
     "Çəyirtkələr tamamilə yox oldu",
     "Taxıl istehsalı illərlə davamlı olaraq yüksəldi",
     "Meşələrin sahəsi iki dəfə genişləndi"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "BMT \"Dayanıqlı inkişafın 17 məqsədi\" proqramını hansı ildə qəbul etmişdir?",
    "opts": [
     "2015",
     "2009",
     "2024",
     "1990"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Eyni növdən olan və uzun müddət eyni ərazidə yaşayan canlılar qrupu necə adlanır?",
    "opts": [
     "Populyasiya",
     "Biom",
     "Formasiya",
     "Ekosistem"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Hansı lokal miqyaslı ekosistemdir?",
    "opts": [
     "Tayqa zonası",
     "Tropik meşələr biomu",
     "Səhra qurşağı",
     "Gölməçə"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Qlobal miqyasda oxşar iqlim və ekosistem xüsusiyyətli geniş ərazilər necə adlanır?",
    "opts": [
     "Habitat",
     "Biom",
     "Populyasiya",
     "Təbii rayon"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Havaya azotun qaytarılması və torpaqdan bitkiyə ötürülməsində əsas rol oynayan canlılar hansılardır?",
    "opts": [
     "Gəmiricilər",
     "Yırtıcı quşlar",
     "Bakteriyalar",
     "Sürünənlər"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Uzun və şaxtalı qış, mamır, şibyə və bataqlıqlar hansı bioma xasdır?",
    "opts": [
     "Savanna",
     "Tundra",
     "Codyarpaqlı kolluq",
     "Səhra"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Zeytun, dəfnə və limonun yayıldığı biom hansıdır?",
    "opts": [
     "Mamır-şibyəli tundra",
     "Codyarpaqlı həmişəyaşıl meşə və kolluqlar",
     "Qütb buzlaqları",
     "İynəyarpaqlı tayqa meşələri"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Azərbaycanda biotik komponentlərin zənginliyinə görə hansı ekosistem seçilir?",
    "opts": [
     "Bataqlıqsız quru çöl",
     "Yarımsəhra",
     "Meşə",
     "Qayalıq-nival"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Azərbaycanda yarımsəhra ekosisteminin illik yağıntısı nə qədərdir?",
    "opts": [
     "800–1200 mm",
     "200–400 mm",
     "600–1300 mm",
     "1500–2000 mm"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Qafqaz uları və Qafqaz tetrası hansı ekosistemdə yaşayır?",
    "opts": [
     "Bataqlıq",
     "Düzən meşəsi",
     "Yarımsəhra",
     "Çəmənlik"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Oxçuçayda canlı aləmin məhv olma təhlükəsinin səbəbi nədir?",
    "opts": [
     "Buzlaqların sürətlə əriməsi",
     "Çayın üzərində meşə salınması",
     "Mis kombinatlarının tullantı suları",
     "Balıqların təbii köçü"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Azərbaycanda atmosferə atılan tullantıların yarıdan çoxu hansı mənbədəndir?",
    "opts": [
     "Palçıq vulkanlarından",
     "Kənd evlərinin sobalarından",
     "Təyyarə limanlarından",
     "Avtomobillərdən"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "\"Təmiz şəhər\" ASC hansı ildə yaradılmışdır?",
    "opts": [
     "1999",
     "2020",
     "2009",
     "2015"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Balaxanıda tullantıların yandırılmasından nə əldə olunur?",
    "opts": [
     "Elektrik enerjisi",
     "İçməli su",
     "Təbii qaz yatağı",
     "Mineral gübrə yatağı"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Zonallığı pozaraq azonallıq yaradan amil hansıdır?",
    "opts": [
     "Günəş işığının düşmə vaxtı",
     "İqlim qurşaqları",
     "Coğrafi enlik",
     "Dağlar"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "ksq8-6-cetin": {
  "id": "ksq8-6-cetin",
  "code": "KSQ 6",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "8-ci sinif · KSQ 6 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Təbii yaşayış mühiti – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 8,
  "num": 6,
  "questions": [
   {
    "q": "Hansı qida zənciri düzgün qurulmuşdur?",
    "opts": [
     "Quş – taxıl – pələng – tülkü",
     "Tülkü – taxıl – quş – pələng",
     "Taxıl – quş – tülkü – pələng",
     "Pələng – quş – taxıl – tülkü"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Meşədə yarpaqlar çürüməsə, yəni redusentlər yox olsa, nə baş verər?",
    "opts": [
     "Ekosistemə heç bir təsir olmaz",
     "Humusun miqdarı sürətlə artar",
     "Torpağa qida maddələrinin qayıtması dayanar",
     "Bitkilərə mineral maddə axını güclənər"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Ağacların kütləvi kəsilməsindən sonrakı düzgün nəticə zənciri hansıdır?",
    "opts": [
     "Buxarlanma artır – yeraltı su enir – eroziya güclənir",
     "Buxarlanma azalır – yeraltı su qalxır – humus artır",
     "Yağış suyu çox hopur – eroziya dayanır – bitki artır",
     "Oksigen artır – torpaq bərkiyir – heyvan növləri çoxalır"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Təbiətdə tarazlığın pozulması ilə bağlı düzgün fikir hansıdır?",
    "opts": [
     "İnsan təsirinin nəticəsi həmişə bir günə aradan qalxır",
     "Bir komponentin dəyişməsi digərlərinə təsir etmir",
     "Təbii pozulmadan sonra təbiət özünü heç vaxt tənzimləmir",
     "İnsan təsiri ilə pozulan tarazlıq çətin və gec bərpa olunur"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Dayanıqlı inkişafın mahiyyətini ən düzgün ifadə edən hansıdır?",
    "opts": [
     "Gələcək nəsilləri nəzərə alaraq sərvətlərdən istifadə",
     "Yalnız süni materiallardan istifadəyə keçilməsi",
     "Təbii sərvətlərdən istifadənin tamamilə dayandırılması",
     "İstehsalın resurs sərfinə baxmadan artırılması"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Azərbaycan ekosistemlərinin aşağıdan yuxarı düzgün ardıcıllığı hansıdır?",
    "opts": [
     "Yarımsəhra – çöl – meşə – çəmənlik – qayalıq-nival",
     "Çöl – yarımsəhra – çəmənlik – meşə – qayalıq-nival",
     "Meşə – yarımsəhra – çöl – qayalıq-nival – çəmənlik",
     "Yarımsəhra – meşə – çöl – qayalıq-nival – çəmənlik"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Əlamətlər: yayda 13–18 °C, 600–1300 mm yağıntı, maral və qonur ayı. Bu hansı ekosistemdir?",
    "opts": [
     "Çöl",
     "Qayalıq-nival",
     "Meşə",
     "Yarımsəhra"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Kür-Araz ovalığının ekosisteminə xas olmayan hansıdır?",
    "opts": [
     "Şor yeraltı suların bataqlıq yaratması",
     "Gürzə və kərtənkələlərin yaşaması",
     "Dəvətikanı bitkisinin yayılması",
     "İl ərzində 1200 mm yağıntı düşməsi"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Qlobal ekosistemdən lokala doğru düzgün sıra hansıdır?",
    "opts": [
     "Yer planeti – meşədəki tala – tayqa",
     "Meşədəki tala – Yer planeti – tayqa",
     "Tayqa – meşədəki tala – Yer planeti",
     "Yer planeti – tayqa – meşədəki tala"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Yaşıl bitki və yosunların inkişafı qədim atmosferi necə dəyişdi?",
    "opts": [
     "Azot atmosferdən itdi",
     "Oksigenin miqdarı artdı",
     "Karbon qazı kəskin çoxaldı",
     "Oksigen tamamilə yox oldu"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Hündür dağlarda heyvan növlərinin az olmasını hansı amillər izah edir?",
    "opts": [
     "Yüksək təzyiq, isti hava və bol oksigen",
     "Oksigen azlığı, aşağı temperatur və təzyiq",
     "Sıx çoxyaruslu meşələrin kölgəsi",
     "Həddindən artıq istilik və çox uzun yay"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Faydalı qazıntıların açıq çıxarılması barədə düzgün fikir hansıdır?",
    "opts": [
     "Yerin bir neçə təbəqəsinə eyni vaxtda təsir edir",
     "Yalnız hidrosferə təsir edən təbii prosesdir",
     "Biosferin zənginləşməsinə səbəb olur",
     "Yalnız atmosferə toz buraxır, relyefi dəyişmir"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Azərbaycanda suvarma zamanı su itkisini azaltmaq üçün ən uyğun tədbir hansıdır?",
    "opts": [
     "Suvarmada normadan artıq su vermək",
     "Boru sistemindəki nasazlıqları saxlamaq",
     "Açıq torpaq arxların sayını artırmaq",
     "Kanalların dibinə bərk örtük çəkmək"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Hansı tədbir bir ailənin tullantı probleminin həllinə birbaşa töhfəsidir?",
    "opts": [
     "Plastik qabları həyətdə yandırmaq",
     "Bütün tullantıları bir torbaya yığmaq",
     "Tullantıları növünə görə ayrı qablaşdırmaq",
     "Meyvə qalıqlarını şüşə ilə qarışdırmaq"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Balaxanı Sənaye Parkında yandırma ilə bağlı düzgün fikir hansıdır?",
    "opts": [
     "Yandırmadan əvvəl çeşidləmə aparılmır",
     "Zəhərli qazlar tutulur, kül yol inşaatında işlədilir",
     "Qazlar süzülmədən atmosferə buraxılır",
     "Kül içməli su anbarlarına tökülür"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Hündürlüyə qalxdıqca dağ ekosistemlərinin dəyişməsi nəyə bənzəyir?",
    "opts": [
     "Qərbdən şərqə doğru saat qurşaqlarının dəyişməsinə",
     "Ekvatordan qütblərə doğru biomların növbələşməsinə",
     "Sahildən dərinliyə duzluluğun dəyişməsinə",
     "Gecə ilə gündüzün bir-birini əvəz etməsinə"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq11-1-asan": {
  "id": "ksq11-1-asan",
  "code": "KSQ 1",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "11-ci sinif · KSQ 1 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Xəritə – coğrafi informasiya vasitəsidir – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 11,
  "num": 1,
  "questions": [
   {
    "q": "Ərazinin kiçildilmiş, ümumiləşdirilmiş və şərti işarələrlə təqdim olunmuş modeli necə adlanır?",
    "opts": [
     "Anamorfoz",
     "Sütunlu diaqram",
     "Kartoqrafik təsvir",
     "Coğrafi koordinat"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Aşağıdakılardan hansı kartoqrafik təsvirdir?",
    "opts": [
     "Qlobus",
     "Termometr",
     "Vulkan maketi",
     "Tellurium"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Yer səthinin müəyyən hissəsinin şaquli kəsiyinin təsviri necə adlanır?",
    "opts": [
     "Azimut",
     "Proyeksiya",
     "Profil",
     "Miqyas"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Koordinatların təyini və məsafələrin ölçülməsi hansı təhlil üsuluna aiddir?",
    "opts": [
     "Vizual",
     "Statistik",
     "Kartometrik",
     "Qrafik"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Kəmiyyətlərin bütöv içərisindəki nisbətini ən əyani göstərən hansıdır?",
    "opts": [
     "Xətti qrafik",
     "Dərəcə toru",
     "Relyef profili",
     "Dairəvi diaqram"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "CİS nəyin qısaltmasıdır?",
    "opts": [
     "Coğrafi inteqrasiya sazişi",
     "Coğrafi iqlim stansiyaları",
     "Coğrafi ixtisaslaşma sahələri",
     "Coğrafi informasiya sistemləri"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Dünyanın istənilən nöqtəsində obyektin koordinatlarını təyin edən sistem hansıdır?",
    "opts": [
     "ASK",
     "GPS",
     "İİİ",
     "SES"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Relyef profili fiziki xəritədə əsasən nəyin köməyi ilə qurulur?",
    "opts": [
     "Horizontalların",
     "İqtisadi rayon sərhədlərinin",
     "Sənaye işarələrinin",
     "Nəqliyyat yollarının"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Miqyası 1 : 1 000 000 olan xəritədə 1 sm yerdə neçə kilometrə uyğundur?",
    "opts": [
     "10 km",
     "1000 km",
     "100 km",
     "1 km"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Zaman üzrə dəyişmə dinamikasını göstərmək üçün ən əlverişli təsvir hansıdır?",
    "opts": [
     "Qlobus",
     "Xətti qrafik",
     "Siyasi xəritə",
     "Dairəvi diaqram"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Plan, xəritə və qlobus hansı ümumi adla adlandırılır?",
    "opts": [
     "Qrafik diaqramlar",
     "Coğrafi modellər toplusu olan maketlər",
     "Statistik cədvəllər",
     "Kartoqrafik təsvirlər"
    ],
    "ans": 3,
    "pts": 8,
    "exp": "Kartoqrafik təsvirlər."
   },
   {
    "q": "Kartoqrafik tədqiqatın əsas təhlil üsulları hansılardır?",
    "opts": [
     "Vizual, kartometrik, qrafik",
     "Kartometrik, laboratoriya, sorğu",
     "Qrafik, tarixi, iqtisadi",
     "Vizual, kimyəvi, bioloji"
    ],
    "ans": 0,
    "pts": 8,
    "exp": "Vizual, kartometrik və qrafik təhlil."
   },
   {
    "q": "Uyğunluğu müəyyən edin: 1) vizual; 2) kartometrik; 3) qrafik təhlil. a) profilin qurulması; b) çayın uzunluğunun ölçülməsi; c) xəritəyə baxaraq relyefin öyrənilməsi.",
    "opts": [
     "1–b, 2–c, 3–a",
     "1–c, 2–b, 3–a",
     "1–c, 2–a, 3–b",
     "1–a, 2–b, 3–c"
    ],
    "ans": 1,
    "pts": 8,
    "exp": "1 – c; 2 – b; 3 – a."
   },
   {
    "q": "Kartoqrafik modelləşdirmə hansı üç prinsipə əsaslanır?",
    "opts": [
     "Profil, qrafik, statistik cədvəl",
     "Generalizasiya, assimilyasiya, miqyas",
     "Riyazi əsas, miqrasiya, diaqramlar",
     "Riyazi əsas, generalizasiya, kartoqrafik işarələr"
    ],
    "ans": 3,
    "pts": 8,
    "exp": "Riyazi əsas, kartoqrafik generalizasiya, kartoqrafik işarələr."
   },
   {
    "q": "Miqyası 1 : 2 000 000 olan xəritədə iki şəhər arasında məsafə 6 sm-dir. Yerdəki məsafə neçədir?",
    "opts": [
     "12 km",
     "60 km",
     "120 km",
     "1200 km"
    ],
    "ans": 2,
    "pts": 9,
    "exp": "1 sm = 20 km; 6 × 20 = 120 km."
   },
   {
    "q": "Təsərrüfatın yerləşməsinə təsir edən üç qrup amil hansıdır?",
    "opts": [
     "Ekvatorial, tropik, mülayim",
     "Təbii, iqtisadi, sosial",
     "Friksion, struktur, dövri",
     "Riyazi, qrafik, vizual"
    ],
    "ans": 1,
    "pts": 9,
    "exp": "Təbii (relyef, iqlim), iqtisadi (xammala, enerjiyə, nəqliyyata yaxınlıq), sosial (əhalinin məskunlaşması, əmək ehtiyatları)."
   }
  ]
 },
 "ksq11-1-orta": {
  "id": "ksq11-1-orta",
  "code": "KSQ 1",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "11-ci sinif · KSQ 1 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Xəritə – coğrafi informasiya vasitəsidir – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 11,
  "num": 1,
  "questions": [
   {
    "q": "Miqyas, məqsəd və məzmundan asılı olaraq obyektlərin seçilib ümumiləşdirilməsi necə adlanır?",
    "opts": [
     "Coğrafi koordinatlaşdırma",
     "Kartoqrafik proyeksiya",
     "Kartoqrafik generalizasiya",
     "Kartometrik təhlil"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Yerin kürə səthindən müstəviyə keçidi nə təmin edir?",
    "opts": [
     "Diaqramlar",
     "Riyazi əsas",
     "Statistik cədvəl",
     "Şərti rənglər"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Xəritəyə əsasən ərazidəki bütün çayların ümumi uzunluğunun hesablanması hansı təhlildir?",
    "opts": [
     "Qlobal kartometrik",
     "Lokal kartometrik",
     "Vizual keyfiyyət",
     "Qrafik profil"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Ölkələrin ərazisinin hər hansı göstəriciyə mütənasib təhrif edildiyi xəritə hansıdır?",
    "opts": [
     "Kontur xəritə",
     "Anamorfoz xəritə",
     "Topoqrafik xəritə",
     "Fiziki xəritə"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Kənd təsərrüfatı xəritələrində əkin sahələri əsasən hansı üsulla göstərilir?",
    "opts": [
     "Hərəkət xətləri üsulu",
     "Areal üsulu",
     "Xətti işarələr üsulu",
     "İzoxətlər üsulu"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Hansı müəssisə, adətən, xammal mənbəyinə yaxın yerləşdirilir?",
    "opts": [
     "Pambıqtəmizləmə",
     "Elmi-tədqiqat mərkəzi",
     "Elektron cihazqayırma",
     "Dəzgahqayırma"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Alüminium istehsalı niyə SES-lərə yaxın yerləşdirilir?",
    "opts": [
     "Turizmlə bağlıdır",
     "Sitrus xammalı işlədir",
     "Çox enerji tələb edir",
     "Çox əmək tələb edir"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "CİS-in adi xəritədən əsas üstünlüyü nədir?",
    "opts": [
     "Kompütersiz işləmək imkanı vermək",
     "Miqyasdan istifadəni qadağan etmək",
     "Məlumatı təbəqələrlə saxlayıb tez axtarmaq",
     "Yalnız relyefi rənglərlə göstərmək"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Dairəvi diaqramda 25 %-lik paya hansı sektor bucağı uyğundur?",
    "opts": [
     "45°",
     "25°",
     "180°",
     "90°"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Horizontallar arasında kəsim hündürlüyü 10 m-dir. 100 m horizontalından yamacla yuxarı beşinci horizontalın hündürlüyü neçədir?",
    "opts": [
     "105 m",
     "500 m",
     "140 m",
     "150 m"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Azərbaycanda neft hasilatı və mineral sudoldurma müəssisələrinin yerləşməsinə hansı amil daha güclü təsir edir?",
    "opts": [
     "İnzibati rayonların sayı",
     "Elmi mərkəzlərə yaxınlıq",
     "Turizm marşrutlarına yaxınlıq",
     "Təbii ehtiyatlara yaxınlıq"
    ],
    "ans": 3,
    "pts": 8,
    "exp": "Təbii ehtiyatlar (xammal) amili: müəssisələr ehtiyat mənbələrinə yaxın yerləşdirilir, daşınma xərci azalır."
   },
   {
    "q": "Miqyası 1 : 500 000 olan xəritədə yerdəki 40 km məsafə neçə santimetrlə göstərilər?",
    "opts": [
     "20 sm",
     "4 sm",
     "80 sm",
     "8 sm"
    ],
    "ans": 3,
    "pts": 8,
    "exp": "1 sm = 5 km; 40 : 5 = 8 sm."
   },
   {
    "q": "Sudan istifadənin 60 %-i kənd təsərrüfatına, 30 %-i sənayeyə, 10 %-i məişətə düşür. Sektor bucaqları hansıdır?",
    "opts": [
     "216°, 108°, 36°",
     "60°, 30°, 10°",
     "180°, 120°, 60°",
     "240°, 90°, 30°"
    ],
    "ans": 0,
    "pts": 8,
    "exp": "216°, 108°, 36°."
   },
   {
    "q": "A rayonu: 4 min km², 620 min nəfər; B rayonu: 6 min km², 318 min nəfər. Əhali sıxlığı (nəfər/km²) neçədir?",
    "opts": [
     "A – 155, B – 53",
     "A – 155, B – 190",
     "A – 53, B – 155",
     "A – 248, B – 19"
    ],
    "ans": 0,
    "pts": 8,
    "exp": "A: 155 nəfər/km²; B: 53 nəfər/km². A-da sıxlıq təxminən 2,9 dəfə çoxdur."
   },
   {
    "q": "Coğrafi xəritənin vizual təhlilinin düzgün ardıcıllığı hansıdır?",
    "opts": [
     "Ərazinin səciyyəsi – nəticə – riyazi əsas – təsvir üsulu",
     "Riyazi əsas – təsvir üsulu – ərazinin səciyyəsi – nəticə",
     "Nəticə – riyazi əsas – təsvir üsulu – səciyyə",
     "Təsvir üsulu – nəticə – səciyyə – riyazi əsas"
    ],
    "ans": 1,
    "pts": 9,
    "exp": "1) Riyazi əsasın (miqyas, koordinatlar) müəyyən edilməsi; 2) təsvir üsulunun aydınlaşdırılması; 3) ərazinin ümumi coğrafi səciyyəsi; 4) nəticə."
   },
   {
    "q": "Xəritədə sənaye mərkəzlərinin bir-birinə çox yaxın olması nədən xəbər verir?",
    "opts": [
     "Əhalinin seyrək, yolların az olmasından",
     "Ərazidə yalnız otlaqların yayılmasından",
     "Şəhərlərin çox, əhalinin və yolların sıx olmasından",
     "Ərazinin yüksək dağlıq və məskunlaşmamış olmasından"
    ],
    "ans": 2,
    "pts": 9,
    "exp": "Şəhərlərin sayı çox, əhali sıxlığı yüksək, nəqliyyat şəbəkəsi sıxdır."
   }
  ]
 },
 "ksq11-1-cetin": {
  "id": "ksq11-1-cetin",
  "code": "KSQ 1",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "11-ci sinif · KSQ 1 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Xəritə – coğrafi informasiya vasitəsidir – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 11,
  "num": 1,
  "questions": [
   {
    "q": "Eyni ərazinin müxtəlif illərə aid xəritələrinin müqayisəsi ilk növbədə nəyi öyrənməyə imkan verir?",
    "opts": [
     "Yerin forma dəyişikliyini",
     "Ərazidə baş vermiş dəyişiklikləri",
     "Xəritənin çap xərcini",
     "Dərəcə torunun tarixini"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Hansı halda kartometrik deyil, vizual təhlil aparılır?",
    "opts": [
     "İki şəhər arasında azimut ölçüldükdə",
     "Gölün sahəsi palet ilə hesablandıqda",
     "Yolun uzunluğu kurvimetrlə tapıldıqda",
     "Meşələrin yayılma xarakteri gözlə müəyyən edildikdə"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Anamorfoz əhali xəritəsində sahəsi böyük, əhalisi az olan Kanada necə görünər?",
    "opts": [
     "Real sahəsinə nisbətən böyümüş",
     "Çindən daha iri",
     "Real sahəsinə nisbətən kiçilmiş",
     "Heç bir dəyişiklik olmadan"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Sənaye xəritəsində sellüloz-kağız mərkəzləri ərazidə nəyin olduğuna dolayı işarə edir?",
    "opts": [
     "Alüminium filizinin",
     "Pambıq sahələrinin",
     "Duz yataqlarının",
     "Meşə massivlərinin"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Yaponiyanın iri sənaye mərkəzlərinin liman şəhərlərində yerləşməsinin əsas səbəbi nədir?",
    "opts": [
     "Gətirilmə xammaldan asılılıq",
     "Dağ relyefinin üstünlüyü",
     "Əhalinin azlığı",
     "Zəngin filiz yataqları"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Hansı hal təsərrüfatın yerləşməsinin ənənəvi qanunauyğunluğundan kənara çıxmadır?",
    "opts": [
     "Balıq konservi zavodunun sahildə yerləşməsi",
     "Şəkər zavodunun çuğundur sahəsinə yaxınlığı",
     "Alüminium zavodunun SES yaxınlığında olması",
     "Xammalı olmayan ölkədə iri metallurgiyanın inkişafı"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Horizontalların bir-birinə çox sıx yerləşməsi nəyi göstərir?",
    "opts": [
     "Miqyasın dəyişdiyini",
     "Yamacın dik olduğunu",
     "Ərazinin bataqlıq olduğunu",
     "Yamacın maili olmadığını"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Qrafik təhlilə nümunə hansıdır?",
    "opts": [
     "Horizontallar əsasında profil qurulması",
     "Xəritədə dənizin adının oxunması",
     "Obyektin koordinatlarının tapılması",
     "Şərti işarənin mənasının öyrənilməsi"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Qrafikdə profil qurarkən şaquli oxun bölgüsü nəyə əsasən seçilir?",
    "opts": [
     "Xəritə vərəqinin rənginə",
     "Əhalinin orta sıxlığına",
     "Xətt üzrə minimum və maksimum hündürlüyə",
     "Ərazidəki şəhərlərin sayına"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "CİS-də \"relyef\", \"yollar\" və \"əhali\" məlumatlarının üst-üstə qoyulması nəyə imkan verir?",
    "opts": [
     "Əhalinin təbii artımını azaltmağa",
     "Koordinat sistemini ləğv etməyə",
     "Onlar arasında əlaqəni təhlil etməyə",
     "Relyefi dəyişdirməyə"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Eyni meridianda 10° və 46° şm.e.-də yerləşən məntəqələr arasında 1 : 20 000 000 miqyaslı xəritədə 20 sm var (1° ≈ 111 km). Təhrif neçə km-dir?",
    "opts": [
     "0,4 km",
     "4 km",
     "400 km",
     "40 km"
    ],
    "ans": 1,
    "pts": 8,
    "exp": "Miqyasa görə: 20 × 200 = 4000 km. Qövsə görə: 36 × 111 = 3996 km. Fərq: 4 km."
   },
   {
    "q": "Profil xətti üzrə hündürlüklər: A = –10 m, B = 240 m, C = 990 m. A ilə C arasında nisbi hündürlük neçədir?",
    "opts": [
     "1240 m",
     "1000 m",
     "980 m",
     "750 m"
    ],
    "ans": 1,
    "pts": 8,
    "exp": "990 – (–10) = 1000 m. Üfüqi və şaquli oxlar çəkilir; kəsişmə məsafələri üfüqi oxa köçürülür; hündürlüklərə uyğun nöqtələr qoyulur; nöqtələr xətlə birləşdirilir."
   },
   {
    "q": "Hansı sırada bütün cütlüklər aqrar-sənaye əlaqəsinə uyğundur?",
    "opts": [
     "Üzümçülük – şərabçılıq; pambıqçılıq – pambıqtəmizləmə",
     "Üzümçülük – ipəkçilik; çayçılıq – şərabçılıq",
     "Baramaçılıq – şəkər istehsalı; meyvəçilik – metallurgiya",
     "Pambıqçılıq – konserv; taxılçılıq – ipəkçilik"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Zavoda yer seçmək üçün CİS-ə daxil ediləcək ən uyğun təbəqələr hansılardır?",
    "opts": [
     "Yalnız ərazinin adı və inzibati sərhədi",
     "Xəritənin rəngi, şrifti, kağız ölçüsü, çap tarixi",
     "Relyef, xammal və enerji, nəqliyyat, əhali",
     "Dil ailələri, saat qurşaqları, dəniz dərinliyi, ulduzlar"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "“Sənaye xəritəsinə əsasən əhali sıxlığı haqqında nəticə çıxarmaq olar” fikrini ən düzgün qiymətləndirən hansıdır?",
    "opts": [
     "Yalnız dolayı nəticə olar, dəqiqlik üçün əhali xəritəsi lazımdır",
     "Heç bir nəticə çıxarmaq olmaz, əlaqə ümumiyyətlə yoxdur",
     "Dəqiq rəqəm alınır, başqa mənbəyə ehtiyac yoxdur",
     "Sənaye mərkəzi çox olan yerdə əhali həmişə seyrəkdir"
    ],
    "ans": 0,
    "pts": 9,
    "exp": "Dəqiq müəyyən etmək olmaz: sənaye mərkəzlərinin sıxlığına görə yalnız dolayı nəticə çıxarılır; dəqiq göstərici üçün əhali sıxlığı xəritəsi və statistika lazımdır."
   },
   {
    "q": "a) illər üzrə buğda istehsalı; b) rayonların sayının müqayisəsi; c) torpaq fondunun strukturu. Ən uyğun sıra hansıdır?",
    "opts": [
     "a – sütunlu, b – dairəvi, c – xətti",
     "a – dairəvi, b – xətti, c – sütunlu",
     "a – dairəvi, b – sütunlu, c – xətti",
     "a – xətti, b – sütunlu, c – dairəvi"
    ],
    "ans": 3,
    "pts": 9,
    "exp": "a) xətti qrafik – dinamika; b) sütunlu – müqayisə; c) dairəvi – bütövün hissələri."
   }
  ]
 },
 "ksq11-2-asan": {
  "id": "ksq11-2-asan",
  "code": "KSQ 2",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "11-ci sinif · KSQ 2 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Təbiətdən səmərəli istifadə – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 11,
  "num": 2,
  "questions": [
   {
    "q": "Geotermal elektrik stansiyaları hansı enerjidən istifadə edir?",
    "opts": [
     "Yerin daxili istiliyindən",
     "Küləyin enerjisindən",
     "Dəniz qabarmalarından",
     "Günəş şüalarından"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Azərbaycanın Kəlbəcər rayonunda yerləşən məşhur termal bulaq hansıdır?",
    "opts": [
     "Turşsu",
     "Badamlı",
     "Sirab",
     "İstisu"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Aşağıdakılardan hansı bərpa olunmayan təbii ehtiyatdır?",
    "opts": [
     "Neft",
     "Çay suyu",
     "Külək enerjisi",
     "Günəş enerjisi"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Tayfun əsasən hansı regionda baş verən qasırğaya verilən addır?",
    "opts": [
     "Şimali Avropa",
     "Mərkəzi Afrika",
     "Cənub-Şərqi Asiya",
     "Antarktida"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Abşeron üçün səciyyəvi olan güclü küləyin adı nədir?",
    "opts": [
     "Səmum",
     "Xəmsin",
     "Sirokko",
     "Xəzri"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Ozon qatı əsasən atmosferin hansı təbəqəsindədir?",
    "opts": [
     "Termosfer",
     "Mezosfer",
     "Stratosfer",
     "Troposfer"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "İstixana effekti yaradan qaz hansıdır?",
    "opts": [
     "Helium",
     "Azot (N₂)",
     "Arqon",
     "Karbon qazı"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Dünyada suyun ən çox istifadə olunduğu sahə hansıdır?",
    "opts": [
     "Kənd təsərrüfatı",
     "Məişət",
     "Nəqliyyat",
     "Sənaye"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Lənkəran ovalığında hansı torpaqlar yayılıb?",
    "opts": [
     "Boz-qonur torpaqlar",
     "Dağ-qara torpaqlar",
     "Sarı torpaqlar",
     "Dağ-çəmən torpaqları"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Meşə ehtiyatları əsasən hansı iqlim qurşaqlarında cəmlənib?",
    "opts": [
     "Tropik və arktik",
     "Mülayim və ekvatorial",
     "Antarktik və tropik",
     "Arktik və subarktik"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Vulkan püskürmələrinin müsbət nəticəsi hansıdır?",
    "opts": [
     "Yolların dağılması",
     "Torpağın minerallarla zənginləşməsi",
     "İnsan tələfatının baş verməsi",
     "Yaşayış məntəqələrinin külə basılması"
    ],
    "ans": 1,
    "pts": 8,
    "exp": "Mənfi: dağıntı, insan tələfatı. Müsbət: torpağın minerallarla zənginləşməsi, geotermal enerji, termal bulaqlar, filiz yataqları."
   },
   {
    "q": "Hansı sırada yalnız təhlükəli meteoroloji hadisələr verilib?",
    "opts": [
     "Zəlzələ, vulkan, sürüşmə",
     "Qasırğa, dolu, toz burulğanı",
     "Sunami, qeyzer, dolu",
     "Şaxta, zəlzələ, vulkan"
    ],
    "ans": 1,
    "pts": 8,
    "exp": "Qasırğa, leysan, dolu, çovğun, şaxta, duman, toz burulğanı və s."
   },
   {
    "q": "Uyğunluğu müəyyən edin: 1) Masazır gölü; 2) Göygöl; a) içməli su və istirahət; b) duz istehsalı.",
    "opts": [
     "1–a, 2–b",
     "1–b, 2–a",
     "Hər ikisi – b",
     "Hər ikisi – a"
    ],
    "ans": 1,
    "pts": 8,
    "exp": "1 – b; 2 – a."
   },
   {
    "q": "Sel nədir?",
    "opts": [
     "Səhrada güclü küləyin qaldırdığı qum burulğanı",
     "Yerin dərinliyindən çıxan isti su fontanı",
     "Dağ çayında qəfil yaranan palçıqlı, daşlı axın",
     "Dəniz dibindəki zəlzələdən yaranan nəhəng dalğa"
    ],
    "ans": 2,
    "pts": 8,
    "exp": "Dağ çayı yatağında leysan və ya qar-buzun sürətlə əriməsi nəticəsində yaranan palçıqlı, daşlı axın."
   },
   {
    "q": "Mineral ehtiyatlardan səmərəli istifadə yolu hansıdır?",
    "opts": [
     "Hasilatın nəzarətsiz artırılması",
     "Yataqdakı ehtiyatın yalnız bir hissəsinin çıxarılması",
     "Tullantıların atılıb yenidən istifadə edilməməsi",
     "Xammaldan kompleks istifadə"
    ],
    "ans": 3,
    "pts": 9,
    "exp": "Tam hasilat, kompleks istifadə, “kasıb” filizlərin emala cəlb edilməsi, tullantılardan təkrar istifadə."
   },
   {
    "q": "Hansı sırada meşələrin azalma səbəbləri göstərilib?",
    "opts": [
     "Əkin üçün qırılma, tikinti materialı, yanğınlar",
     "Terraslaşdırma, təkrar emal, meşəsalma",
     "Meşəsalma, qoruqların yaradılması, nəzarət",
     "Hidroponika, kağız qənaəti, qoruqlar"
    ],
    "ans": 0,
    "pts": 9,
    "exp": "Əkin sahəsi üçün qırılma, tikinti və mebel materialı, yanacaq, meşə yanğınları."
   }
  ]
 },
 "ksq11-2-orta": {
  "id": "ksq11-2-orta",
  "code": "KSQ 2",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "11-ci sinif · KSQ 2 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Təbiətdən səmərəli istifadə – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 11,
  "num": 2,
  "questions": [
   {
    "q": "Yerin dərinliyinə doğru hər 33 m-də temperaturun 1 °C artması necə adlanır?",
    "opts": [
     "Geotermik pillə",
     "İstixana effekti",
     "Temperatur amplitudu",
     "Deflyasiya"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Kaynozoy erasından bəri davam edən tektonik proseslər necə adlanır?",
    "opts": [
     "Ekzogen",
     "Meteoroloji",
     "Neotektonik",
     "Paleotektonik"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Təminolunma T = E / H düsturunda H nəyi ifadə edir?",
    "opts": [
     "İllik hasilatı",
     "Əhalinin sayını",
     "Yatağın dərinliyini",
     "Ehtiyatın həcmini"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Küləyin qum hissəciklərini sovurub aparması necə adlanır?",
    "opts": [
     "Assimilyasiya",
     "Akkumulyasiya",
     "Denudasiya",
     "Deflyasiya"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Sənaye ölkələrinin istixana qazı tullantılarının məhdudlaşdırılmasını nəzərdə tutan 1997-ci il sənədi hansıdır?",
    "opts": [
     "Torpaq kadastrı",
     "Kioto protokolu",
     "Meşə fondu",
     "BMT İnkişaf Proqramı"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Turşulu yağışların əsas səbəbi nədir?",
    "opts": [
     "Ozon qatının qalınlaşması",
     "Atmosferə atılan zərərli qazlar",
     "Neotektonik hərəkətlər",
     "Çay deltasında lil yığılması"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Qışda donan Lena və Yenisey çaylarının üzərindən nə üçün istifadə olunur?",
    "opts": [
     "Avtomobil yolu kimi",
     "Geotermal enerji üçün",
     "Suvarma kanalı kimi",
     "Duz hasilatı üçün"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Daşqınların təsirini azaltmaq üçün tədbir hansıdır?",
    "opts": [
     "Sahil meşələrinin qırılması",
     "Çay deltasının lildən təmizlənməsi",
     "Bəndlərin yerli əhali tərəfindən uçurulması",
     "Çay yatağında evlərin tikilməsi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Kür-Araz ovalığında şoranlaşmanın əsas səbəbi nədir?",
    "opts": [
     "Meşələrin həddən artıq sıxlığı",
     "Vulkan püskürmələri",
     "Sunami dalğaları",
     "Suvarmanın düzgün aparılmaması"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Meşələrini qoruyub meşə materiallarını idxal edən ölkəyə nümunə hansıdır?",
    "opts": [
     "İndoneziya",
     "Niger",
     "Braziliya",
     "Yaponiya"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "1,6 mlrd. ton kömür ehtiyatı ildə 64 mln. ton hasil edilərsə, neçə ilə tükənər?",
    "opts": [
     "25 il",
     "2,5 il",
     "250 il",
     "40 il"
    ],
    "ans": 0,
    "pts": 8,
    "exp": "T = 1600 : 64 = 25 il."
   },
   {
    "q": "Tayfun və toz burulğanının düzgün müqayisəsi hansıdır?",
    "opts": [
     "Hər ikisi yalnız qütb dənizləri üzərində yaranır",
     "Tayfun səhrada yaranır və qurudur, toz burulğanı isə rütubətlidir",
     "Tayfun dəniz üzərində yaranır və rütubətlidir, toz burulğanı isə qurudur",
     "Hər ikisi güclü leysanla müşayiət olunur"
    ],
    "ans": 2,
    "pts": 8,
    "exp": "Tayfun: tropik enliklərdə dəniz üzərində, rütubət yüksək. Toz burulğanı: mülayim və tropik səhra-yarımsəhralarda, rütubət çox aşağı (10 %-dən az)."
   },
   {
    "q": "Yaponiyada zəlzələdən dağıntıları azaltmaq üçün nədən istifadə olunur?",
    "opts": [
     "Çay yatağında salınan yüngül tikililərdən",
     "Vulkan yamaclarında sıx tikintidən",
     "Şarnir dayaqlardan və davamlı konstruksiyalardan",
     "Bünövrəsiz hündür daş divarlardan"
    ],
    "ans": 2,
    "pts": 8,
    "exp": "Zəlzələyə davamlı konstruksiyalar, şarnir dayaqlar, damda su çəni."
   },
   {
    "q": "Ozon qatının nazikləşməsinə səbəb və onun nəticəsi hansı cütlükdə düzgündür?",
    "opts": [
     "Azot (N₂) – immunitetin güclənməsi",
     "Oksigen – yoluxucu xəstəliklərin yox olması",
     "Su buxarı – ultrabənövşəyi şüaların tam tutulması",
     "Freon qazı – dəri və göz xəstəlikləri"
    ],
    "ans": 3,
    "pts": 8,
    "exp": "Səbəb: freon qazı, azot gübrələri və digər kimyəvi maddələr. Təsir: dəri və göz xəstəlikləri, bədxassəli şişlər, immunitetin zəifləməsi."
   },
   {
    "q": "Neft ehtiyatı 1,8 mlrd. ton, əhali 45 mln. nəfərdir. Adambaşına neçə ton düşür?",
    "opts": [
     "4 ton",
     "25 ton",
     "40 ton",
     "400 ton"
    ],
    "ans": 2,
    "pts": 9,
    "exp": "1800 mln. : 45 mln. = 40 ton."
   },
   {
    "q": "Torpaq nə üçün “tükənən, lakin bərpa olunan” ehtiyat sayılır?",
    "opts": [
     "Heç vaxt münbitliyini itirmir və sahəsi daim artır",
     "Münbitliyini itirə bilər, düzgün tədbirlərlə bərpa olunur",
     "Yalnız vulkan püskürməsi ilə istifadəyə yararlı olur",
     "Bir dəfə istifadədən sonra neft kimi tamamilə yanır"
    ],
    "ans": 1,
    "pts": 9,
    "exp": "Eroziya, şoranlaşma və düzgün olmayan istifadə münbitliyi itirir; meliorasiya və düzgün becərmə ilə onu bərpa etmək mümkündür, lakin vaxt və xərc tələb edir."
   }
  ]
 },
 "ksq11-2-cetin": {
  "id": "ksq11-2-cetin",
  "code": "KSQ 2",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "11-ci sinif · KSQ 2 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Təbiətdən səmərəli istifadə – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 11,
  "num": 2,
  "questions": [
   {
    "q": "Vulkanik ərazilərdə əhalinin sıx məskunlaşmasını ən yaxşı izah edən amil hansıdır?",
    "opts": [
     "Püskürmələrin tam proqnozlaşdırılması",
     "İqlimin həmişə soyuq olması",
     "Külün torpağı minerallarla zənginləşdirməsi",
     "Zəlzələlərin heç baş verməməsi"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Potensial mineral ehtiyatların hazırda istismar olunmamasının səbəbi hansıdır?",
    "opts": [
     "Heç vaxt istifadə oluna bilməməsi",
     "Bərpa olunan ehtiyat olması",
     "Yalnız okeanlarda yerləşməsi",
     "Dərində yerləşməsi və ya tərkibinin kasıb olması"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Neft və filiz metallarını fərqləndirən düzgün fikir hansıdır?",
    "opts": [
     "Hər ikisi qısa müddətdə bərpa olunur",
     "Neft bərpa olunur, metal bərpa olunmur",
     "Metal təkrar əridilə bilər, yanmış neft qayıtmır",
     "Yanmış neft təkrar əridilib istifadə olunur"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Sirokko hansı regionda toz burulğanına verilən addır?",
    "opts": [
     "Cənubi Avropa",
     "Ərəbistan yarımadası",
     "Cənub-Şərqi Asiya",
     "Şimali Amerika"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "İqlimin quraq olduğu ərazilərdən axan tranzit çayların hövzəsində nə müşahidə olunur?",
    "opts": [
     "Əhalinin demək olar ki, olmaması",
     "Əhali sıxlığının yüksək olması",
     "Daim buz örtüyünün olması",
     "Suvarma əkinçiliyinin qeyri-mümkünlüyü"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Hansı ardıcıllıq səbəb–nəticə baxımından düzgündür?",
    "opts": [
     "Okean səviyyəsinin qalxması – istixana qazları – soyuma – buzların əriməsi",
     "Soyuma – buzların əriməsi – karbon qazının yox olması – istiləşmə",
     "İstixana qazları – istiləşmə – buzların əriməsi – okean səviyyəsinin qalxması",
     "Buzların əriməsi – istixana qazları – okean səviyyəsinin enməsi – istiləşmə"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "“Torpaqsız əkinçilik” (hidroponika) hansı ölkələr üçün daha əlverişlidir?",
    "opts": [
     "Soyuq və buzlu: yalnız Qrenlandiya",
     "Münbit qara torpaqlı ölkələr üçün",
     "Meşəli və rütubətli: Braziliya, Konqo",
     "İsti və quraq: İsrail, Küveyt, BƏƏ"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "800 m-ə qədər dağətəyində suvarma zamanı münbit qatın yuyulmasını artıran nədir?",
    "opts": [
     "Səthin meyilliyinin 2°-dən yüksək olması",
     "Relyefin tam düz olması",
     "Humusun olmaması ilə əlaqədar suyun donması",
     "Geotermal suların çoxluğu"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Azərbaycan ərazisində bəzən yağan “palçıq yağışları” nə ilə bağlıdır?",
    "opts": [
     "Termal bulaqların buxarı ilə",
     "Uzaq səhralardan gələn toz hissəcikləri ilə",
     "Ozon qatının qalınlaşması ilə",
     "Xəzərdəki sunami ilə"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Sel təhlükəsini azaltmaq üçün ən məqsədəuyğun kompleks hansıdır?",
    "opts": [
     "Çay yatağının tikililərlə daraldılması",
     "Hidrotexniki qurğular və yamacların meşələşdirilməsi",
     "Yamaclarda mal-qara otarılmasının artırılması",
     "Meşələrin qırılıb əkin sahəsinə çevrilməsi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "İldə 120 000 ton neft (şərti yanacaq əmsalı 1,4) kömürlə (1,0) əvəz edilərsə, nə qədər kömür lazımdır?",
    "opts": [
     "120 000 ton",
     "264 000 ton",
     "168 000 ton",
     "85 700 ton"
    ],
    "ans": 2,
    "pts": 8,
    "exp": "120 000 × 1,4 = 168 000 ton."
   },
   {
    "q": "Səthdə temperatur 15 °C, geotermik pillə 33 m – 1 °C-dir. 990 m dərinlikdə temperatur neçədir?",
    "opts": [
     "48 °C",
     "30 °C",
     "33 °C",
     "45 °C"
    ],
    "ans": 3,
    "pts": 8,
    "exp": "990 : 33 = 30 °C artım; 15 + 30 = 45 °C. İstixana və binaların qızdırılmasında, müalicədə istifadə oluna bilər."
   },
   {
    "q": "A: 360 mln. ton ehtiyat, 9 mln. ton illik hasilat; B: 500 mln. ton ehtiyat, 20 mln. ton hasilat. Düzgün nəticə hansıdır?",
    "opts": [
     "A – 25 il, B – 40 il: B daha yaxşı təmin olunub",
     "A – 40 il, B – 25 il: A daha yaxşı təmin olunub",
     "Hər iki ölkə 30 il təmin olunub",
     "Ehtiyatı çox olduğundan B daha uzun müddət təmin olunub"
    ],
    "ans": 1,
    "pts": 8,
    "exp": "A: 40 il; B: 25 il. Ehtiyatı az olsa da, A daha yaxşı təmin olunub."
   },
   {
    "q": "2010-cu il Kür daşqınının səbəbləri hansı sırada düzgün verilib?",
    "opts": [
     "Uzunmüddətli yağış, qarın erkən əriməsi, lil yığılması",
     "Quraqlıq, buzlaqların artması, suyun azalması",
     "Vulkan püskürməsi, sunami, toz burulğanı",
     "Zəlzələ, qabarma, passat küləkləri"
    ],
    "ans": 0,
    "pts": 8,
    "exp": "Təbii: uzunmüddətli yağışlar, qarın vaxtından tez əriməsi. Digər: lilin toplanması, torpaq bəndlərinin uçurulması, bəndlərə yaxın tikinti. Həll: lildən təmizləmə, bəndlərin bərpası, tikinti zolağının gözlənilməsi."
   },
   {
    "q": "Su anbarının faydaları və riski hansı variantda düzgündür?",
    "opts": [
     "Səhralaşmanın artırılması; suvarmanın dayanması",
     "Vulkanların sönməsi; ozon qatının dağılması riski",
     "Zəlzələlərin qarşısının alınması; heç bir risk yoxdur",
     "Enerji və suvarma; bəndin dağılma riski"
    ],
    "ans": 3,
    "pts": 9,
    "exp": "Fayda: enerji, suvarma, su təchizatı, daşqının tənzimlənməsi. Risk: zəlzələ, daşqın və ya suyun artıq yığılması ilə bəndin dağılması."
   },
   {
    "q": "Meşələrin qırılmasının nəticələri hansı sırada düzgündür?",
    "opts": [
     "İstiləşmə, eroziya, növ müxtəlifliyinin azalması",
     "Səhralaşmanın dayanması, havanın təmizlənməsi",
     "Karbon qazının azalması, sellərin yox olması, münbitliyin artması",
     "Eroziyanın zəifləməsi, heyvan növlərinin artması"
    ],
    "ans": 0,
    "pts": 9,
    "exp": "Karbon qazının udulması azalır (istiləşmə); eroziya və sel artır; bitki və heyvan müxtəlifliyi azalır; səhralaşma güclənir."
   }
  ]
 },
 "ksq11-3-asan": {
  "id": "ksq11-3-asan",
  "code": "KSQ 3",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "11-ci sinif · KSQ 3 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Dünyanın demoqrafik mənzərəsi – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 11,
  "num": 3,
  "questions": [
   {
    "q": "Eyni etnik mənsubiyyətli (dil, mədəniyyət və s.) insanların birliyi necə adlanır?",
    "opts": [
     "Məşğulluq",
     "Miqrasiya",
     "Etnos",
     "Urbanizasiya"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Etnosun yaranmasından yox olmasına qədər keçdiyi inkişaf prosesi necə adlanır?",
    "opts": [
     "Demoqrafik partlayış",
     "İmmiqrasiya",
     "Assimilyasiya",
     "Etnogenez"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Qan qohumlarının birliyi hansıdır?",
    "opts": [
     "Nəsil",
     "Dil ailəsi",
     "Millət",
     "Xalq"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Azərbaycan dili hansı dil ailəsinin türk qrupuna daxildir?",
    "opts": [
     "Altay",
     "Hind-Avropa",
     "Çin-Tibet",
     "Qafqaz"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Demoqrafik keçid neçə mərhələdən ibarətdir?",
    "opts": [
     "3",
     "4",
     "2",
     "6"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Təbii artım necə hesablanır?",
    "opts": [
     "Əhalinin sayı əraziyə bölünür",
     "Doğum göstəricisindən ölüm göstəricisi çıxılır",
     "Doğum və ölüm göstəriciləri toplanır",
     "İmmiqrantlardan emiqrantlar çıxılır"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Əmək ehtiyatlarının keyfiyyət göstəricisi hansıdır?",
    "opts": [
     "Yaş tərkibi",
     "Cins tərkibi",
     "Ümumi say",
     "Savadlılıq səviyyəsi"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "İİİ hansı hədlər arasında dəyişir?",
    "opts": [
     "0 – 1000",
     "0 – 10",
     "0 – 1",
     "1 – 100"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "İşləmək istəyən, lakin iş tapa bilməyən əhalinin vəziyyəti necə adlanır?",
    "opts": [
     "Əmək miqrasiyası",
     "İşsizlik",
     "Tam məşğulluq",
     "Təbii azalma"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "İqtisadi səbəblərlə iş üçün başqa ölkəyə köçmə necə adlanır?",
    "opts": [
     "Əmək miqrasiyası",
     "Passionarlıq",
     "Etnogenez",
     "Təbii artım"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "“Nəsil – … – xalq – …” ardıcıllığını tamamlayın.",
    "opts": [
     "millət, tayfa",
     "irq, etnos",
     "tayfa, dil ailəsi",
     "tayfa, millət"
    ],
    "ans": 3,
    "pts": 8,
    "exp": "Nəsil – tayfa – xalq – millət."
   },
   {
    "q": "İşsizliyin üç növü hansıdır?",
    "opts": [
     "İlkin, orta, yekun",
     "Təbii, mexaniki, süni",
     "Friksion, struktur, dövri",
     "Kəmiyyət, keyfiyyət, sosial"
    ],
    "ans": 2,
    "pts": 8,
    "exp": "Friksion, struktur, dövri."
   },
   {
    "q": "Doğum 16 ‰, ölüm 6 ‰-dir. Təbii artım neçədir?",
    "opts": [
     "22 ‰",
     "96 ‰",
     "10 ‰",
     "6 ‰"
    ],
    "ans": 2,
    "pts": 8,
    "exp": "16 – 6 = 10 ‰."
   },
   {
    "q": "İİİ-nin əsas göstəriciləri hansılardır?",
    "opts": [
     "Ömür müddəti, adambaşına ÜDM, təhsil",
     "Meşə sahəsi, neft ehtiyatı, iqlim",
     "Ərazi, əhali sayı, sərhəd uzunluğu",
     "Doğum, miqrasiya, şəhərlərin sayı"
    ],
    "ans": 0,
    "pts": 8,
    "exp": "Orta ömür müddəti, adambaşına ÜDM, təhsil səviyyəsi."
   },
   {
    "q": "Düzgün fikri seçin.",
    "opts": [
     "Hər iki anlayış yalnız turisti bildirir",
     "Hər iki anlayış ölkədaxili köçü bildirir",
     "İmmiqrant ölkədən gedən, emiqrant ölkəyə gələndir",
     "İmmiqrant ölkəyə gələn, emiqrant ölkədən gedəndir"
    ],
    "ans": 3,
    "pts": 9,
    "exp": "İmmiqrant – ölkəyə gələn; emiqrant – ölkədən gedən."
   },
   {
    "q": "Miqrantları daha çox cəlb edən ölkələr hansılardır?",
    "opts": [
     "Niger, Çad, Mali",
     "ABŞ, Kanada, Avstraliya",
     "Əfqanıstan, Nepal, Laos",
     "Banqladeş, Myanma, Kamboca"
    ],
    "ans": 1,
    "pts": 9,
    "exp": "ABŞ, Kanada, Avstraliya, Qərbi Avropa, İran körfəzi ölkələri."
   }
  ]
 },
 "ksq11-3-orta": {
  "id": "ksq11-3-orta",
  "code": "KSQ 3",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "11-ci sinif · KSQ 3 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Dünyanın demoqrafik mənzərəsi – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 11,
  "num": 3,
  "questions": [
   {
    "q": "L.N.Qumilyov etnosun özünü bərpasını nə ilə əlaqələndirir?",
    "opts": [
     "Friksion işsizliklə",
     "Urbanizasiya ilə",
     "Demoqrafik siyasətlə",
     "Passionarlıqla"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Ölümün azaldığı, doğumun yüksək qaldığı mərhələ hansıdır?",
    "opts": [
     "III mərhələ",
     "II mərhələ",
     "IV mərhələ",
     "I mərhələ"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Latın Amerikasının əksər ölkələri demoqrafik keçidin hansı mərhələsindədir?",
    "opts": [
     "III",
     "I",
     "II",
     "IV"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Dünya əmək ehtiyatlarında İEÖ-lərin payı təxminən neçə faizdir?",
    "opts": [
     "35 %",
     "50 %",
     "75 %",
     "16 %"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "İİİ-si 0,750 olan ölkə hansı qrupa aiddir?",
    "opts": [
     "Orta",
     "Yüksək",
     "Aşağı",
     "Çox yüksək"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Müəssisəyə robotların gətirilməsi ilə fəhlənin işsiz qalması hansı işsizlikdir?",
    "opts": [
     "Dövri",
     "Mövsümi",
     "Struktur",
     "Friksion"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Universiteti bitirib ilk iş yerini axtaran məzunun işsizliyi hansıdır?",
    "opts": [
     "Friksion",
     "Struktur",
     "Texnoloji",
     "Dövri"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Hansı işsizlik növləri birlikdə təbii işsizlik sayılır?",
    "opts": [
     "Struktur və dövri",
     "Friksion və struktur",
     "Dövri və kütləvi",
     "Friksion və dövri"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "İran körfəzi ölkələrinə əsas miqrant axını haradan gəlir?",
    "opts": [
     "Şimali Amerika və Qərbi Avropadan",
     "Yaponiya və Cənubi Koreyadan",
     "Cənubi Asiya və qonşu ərəb ölkələrindən",
     "Avstraliya və Yeni Zelandiyadan"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "İnkişaf səviyyəsi yüksək olsa da, immiqrasiya mərkəzi sayılmayan ölkə hansıdır?",
    "opts": [
     "Avstraliya",
     "ABŞ",
     "Kanada",
     "Yaponiya"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Əhali 52 185,2 min nəfərdən 52 218,5 min nəfərə çatıb, artımın 12,9 min nəfəri miqrasiya hesabınadır. Təbii artım neçədir?",
    "opts": [
     "46,2 min",
     "12,9 min",
     "20,4 min",
     "33,3 min"
    ],
    "ans": 2,
    "pts": 8,
    "exp": "Ümumi artım 33,3 min; təbii artım 33,3 – 12,9 = 20,4 min nəfər."
   },
   {
    "q": "Əmək ehtiyatları 6842 min nəfərdən 6894 min nəfərə artıb. Artım neçədir?",
    "opts": [
     "94 min nəfər, ≈1,4 %",
     "52 min nəfər, ≈7,6 %",
     "52 min nəfər, ≈0,76 %",
     "46 min nəfər, ≈0,67 %"
    ],
    "ans": 2,
    "pts": 8,
    "exp": "52 min nəfər; 52 : 6842 × 100 ≈ 0,76 %."
   },
   {
    "q": "Demoqrafik keçidin IV mərhələsi üçün nə səciyyəvidir?",
    "opts": [
     "Təbii artım aşağıdır, əhalinin sayı sabitləşir",
     "Demoqrafik partlayış baş verir",
     "Ölüm azalır, doğum yüksək qalır",
     "Doğum və ölüm çox yüksəkdir"
    ],
    "ans": 0,
    "pts": 8,
    "exp": "Doğum-ölüm fərqi az, təbii artım aşağı, əhalinin sayı sabitləşir; İEÖ-lərin əksəriyyəti."
   },
   {
    "q": "Həyat keyfiyyətini həyat şəraitindən nə fərqləndirir?",
    "opts": [
     "Maddi vəziyyəti tamamilə nəzərə almaması",
     "Ekoloji, mədəni və sosial amilləri də nəzərə alması",
     "Yalnız adambaşına gəliri ölçməsi",
     "Yalnız əhalinin sayını əks etdirməsi"
    ],
    "ans": 1,
    "pts": 8,
    "exp": "Həyat şəraiti maddi vəziyyətlə, adambaşına iqtisadi göstəricilərlə ölçülür; həyat keyfiyyəti ekoloji, mədəni və sosial amilləri də nəzərə alır."
   },
   {
    "q": "İqtisadi fəal əhali 5000 min, işsizlər 300 min nəfərdir. İşsizlik səviyyəsi neçədir?",
    "opts": [
     "16,7 %",
     "60 %",
     "3 %",
     "6 %"
    ],
    "ans": 3,
    "pts": 9,
    "exp": "300 : 5000 × 100 = 6 %."
   },
   {
    "q": "Hansı tədbir dövlətin məşğulluq siyasətinə aiddir?",
    "opts": [
     "Peşə hazırlığı proqramlarının həyata keçirilməsi",
     "Peşə kurslarının bağlanması",
     "Vakansiyalar barədə məlumatın gizlədilməsi",
     "Müəssisələrin fəaliyyətinin dayandırılması"
    ],
    "ans": 0,
    "pts": 9,
    "exp": "Peşə hazırlığı proqramları, vakansiya bazası, kredit və müavinətlər, köçənlərə güzəştlər, hüquqi baza."
   }
  ]
 },
 "ksq11-3-cetin": {
  "id": "ksq11-3-cetin",
  "code": "KSQ 3",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "11-ci sinif · KSQ 3 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Dünyanın demoqrafik mənzərəsi – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 11,
  "num": 3,
  "questions": [
   {
    "q": "Hansı proses etnosun başqa xalqa qarışıb yox olmasını ifadə edir?",
    "opts": [
     "Generalizasiya",
     "Passionarlıq",
     "Assimilyasiya",
     "İmmiqrasiya"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Etnogenezin passionarlığın ən yüksək həddə çatdığı mərhələsi üçün nə səciyyəvidir?",
    "opts": [
     "Sakit həyat tərzinin üstünlüyü",
     "İdeya uğrunda yox olmağa belə hazır olmaq",
     "Ənənələrin unudulması və tənəzzül",
     "Tarix səhnəsindən silinmək"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Demoqrafik partlayışın birbaşa səbəbi nədir?",
    "opts": [
     "Ölüm sabit qalarkən doğumun kəskin azalması",
     "Doğumun və ölümün eyni vaxtda yüksək olması",
     "Doğum yüksək qalarkən ölümün kəskin azalması",
     "Emiqrantların sayının kəskin artması"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "ÜDM-i eyni olan iki ölkənin İİİ-si nə üçün fərqli ola bilər?",
    "opts": [
     "ÜDM İİİ hesablanmasında istifadə edilmir",
     "Ömür müddəti və təhsil səviyyəsi fərqli ola bilər",
     "İİİ yalnız ərazi sahəsindən asılıdır",
     "İİİ yalnız əhalinin sayı ilə ölçülür"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Ouken qanunauyğunluğuna görə (dərslikdəki göstərici ilə) ÜDM-in 5 % artımı işsizliyi necə dəyişər?",
    "opts": [
     "Təxminən 10 % azaldar",
     "Təxminən 5 % artırar",
     "Təxminən 1 % artırar",
     "Təxminən 2 % azaldar"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Tam məşğulluq nə deməkdir?",
    "opts": [
     "Yalnız təbii işsizliyin mövcud olması",
     "Dövri işsizliyin üstünlük təşkil etməsi",
     "Ölkədə heç bir işsizin olmaması",
     "Bütün əhalinin, o cümlədən uşaqların işləməsi"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Gənc kişi immiqrantların axını qəbul edən ölkənin əhali tərkibinə necə təsir edir?",
    "opts": [
     "İqtisadi fəal əhalinin sayı azalır",
     "Gənclərin və kişilərin payı artır",
     "Yaşlıların və qadınların payı artır",
     "Yaş tərkibi dəyişmir, say azalır"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Aşağıdakılardan hansı mənfi miqrasiya saldosudur?",
    "opts": [
     "Gedənlərin gələnlərdən çox olması",
     "Gələnlərin gedənlərdən çox olması",
     "Ölənlərin gedənlərdən çox olması",
     "Doğulanların ölənlərdən az olması"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Hasilat sənayesinin emaledicidən xeyli üstün olduğu birtərəfli iqtisadiyyat üçün nə gözlənilir?",
    "opts": [
     "İşsizliyin daha yüksək olması",
     "Əmək ehtiyatlarının itməsi",
     "İşsizliyin tamamilə yox olması",
     "İİİ-nin mütləq 1 olması"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "2022-ci ildə Azərbaycan əhalisinin yaş tərkibində hansı qrup üstündür?",
    "opts": [
     "0–14 və 65-dən yuxarı birlikdə",
     "0–14 yaş",
     "65 yaşdan yuxarı",
     "15–64 yaş"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Gözlənilən ömür 72 ildir (minimum 25, maksimum 85). Uzunömürlülük indeksi neçədir?",
    "opts": [
     "≈0,72",
     "≈0,78",
     "≈0,85",
     "≈0,55"
    ],
    "ans": 1,
    "pts": 8,
    "exp": "(72 – 25) : (85 – 25) = 47 : 60 ≈ 0,78."
   },
   {
    "q": "Əmək ehtiyatları: 2018 – 6842, 2019 – 6894, 2020 – 6940 min nəfər. Düzgün nəticə hansıdır?",
    "opts": [
     "Say artır, artım sürəti azalır",
     "Say və artım sürəti dəyişmir",
     "Say artır, artım sürəti də artır",
     "Say azalır, azalma sürəti artır"
    ],
    "ans": 0,
    "pts": 8,
    "exp": "≈ 0,76 % və ≈ 0,67 %. Say artır, lakin artım sürəti azalır."
   },
   {
    "q": "Doğum yüksəkdir, ölüm sürətlə azalır. Bu, hansı mərhələdir və hansı problemi yarada bilər?",
    "opts": [
     "III mərhələ – əhalinin kəskin azalması",
     "IV mərhələ – demoqrafik partlayış",
     "I mərhələ – əhalinin qocalması",
     "II mərhələ – iş yeri və məktəb çatışmazlığı"
    ],
    "ans": 3,
    "pts": 8,
    "exp": "II mərhələ. İşsizlik, ərzaq, mənzil, məktəb və səhiyyəyə yük, ehtiyatların azalması."
   },
   {
    "q": "Almaniya üçün immiqrasiyanın müsbət və mənfi nəticəsi hansı variantda düzgündür?",
    "opts": [
     "Əhali qocalır; işçi çatışmazlığı tam aradan qalxır",
     "İşçi qüvvəsi azalır; mədəni müxtəliflik itir",
     "Gənclərin payı azalır; müavinət xərcləri yox olur",
     "Fəal əhali artır; sosial gərginlik yarana bilər"
    ],
    "ans": 3,
    "pts": 8,
    "exp": "Müsbət: fəal əhali və gənclər artır, işçi çatışmazlığı azalır, mədəni zənginləşmə. Mənfi: müavinət xərci, sosial gərginlik, milli kimliklə bağlı narahatlıq."
   },
   {
    "q": "Əhali 83 756 658 nəfərdir, il ərzində 259 646 miqrant gəlib. Başqa dəyişiklik nəzərə alınmasa, əhali neçə olar?",
    "opts": [
     "83 497 012",
     "84 006 304",
     "84 016 304",
     "86 353 118"
    ],
    "ans": 2,
    "pts": 9,
    "exp": "84 016 304 nəfər. Doğum, ölüm və emiqrantların sayı lazımdır."
   },
   {
    "q": "İİİ-nin üç indeksi 0,90; 0,80; 0,70-dir. Ədədi orta və qrup hansıdır? (sadələşdirilmiş hesablama)",
    "opts": [
     "0,70 – yüksək",
     "0,75 – yüksək",
     "0,80 – çox yüksək",
     "0,80 – orta"
    ],
    "ans": 2,
    "pts": 9,
    "exp": "0,80 – çox yüksək. Tədbirlər: səhiyyənin, təhsilin yaxşılaşdırılması, gəlirlərin artırılması."
   }
  ]
 },
 "ksq11-4-asan": {
  "id": "ksq11-4-asan",
  "code": "KSQ 4",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "11-ci sinif · KSQ 4 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "İqtisadi inkişafın istiqamətləri – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 11,
  "num": 4,
  "questions": [
   {
    "q": "Gələcək nəsillərin tələbatlarını ödəməsini təhlükə altında qoymayan inkişaf necə adlanır?",
    "opts": [
     "Sürətli urbanizasiya",
     "Ekstensiv inkişaf",
     "Dayanıqlı inkişaf",
     "Birtərəfli inkişaf"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "\"Dayanıqlı inkişaf\" konsepsiyası 1992-ci ildə hansı şəhərdə keçirilən konfransda qəbul edilmişdir?",
    "opts": [
     "Kioto",
     "Rio-de-Janeyro",
     "Helsinki",
     "Nyu-York"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "ÜDM nəyi ifadə edir?",
    "opts": [
     "Ölkə daxilində bir ildə istehsal edilən məhsul və xidmətlərin pulla dəyərini",
     "Ölkənin bir ildəki ixracının dəyərini",
     "Dövlət büdcəsinin illik xərclərini",
     "Ölkəyə qoyulan xarici investisiyaların cəmini"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Aşağıdakılardan hansı iqtisadi inkişaf modelidir?",
    "opts": [
     "Alp modeli",
     "Yapon modeli",
     "Misir modeli",
     "Kanar modeli"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Daimi işlə təminata zəmanət və uzunmüddətli planlaşdırma hansı model üçün səciyyəvidir?",
    "opts": [
     "Çin modeli",
     "Yapon modeli",
     "ABŞ modeli",
     "Alman modeli"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Gəlir əldə etmək üçün qoyulan kapital necə adlanır?",
    "opts": [
     "İnvestisiya",
     "İnflyasiya",
     "Subsidiya",
     "Rüsum"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Texniki avadanlıqların uzunmüddətli icarəsi necə adlanır?",
    "opts": [
     "Sığorta",
     "İstiqraz",
     "Lizinq",
     "Holdinq"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Beynəlxalq Valyuta Fondunun baş qərargahı hansı şəhərdədir?",
    "opts": [
     "Ciddə",
     "Brüssel",
     "Vaşinqton",
     "Manila"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Azərbaycan ərazisi hazırda neçə iqtisadi rayona bölünür?",
    "opts": [
     "11",
     "10",
     "12",
     "14"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Sahəsinə görə ən böyük iqtisadi rayon hansıdır?",
    "opts": [
     "Bakı",
     "Dağlıq Şirvan",
     "Naxçıvan",
     "Qarabağ"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Sitrus meyvəçiliyi və çayçılıq hansı iqtisadi rayonun ixtisaslaşma sahəsidir?",
    "opts": [
     "Abşeron-Xızı",
     "Qazax-Tovuz",
     "Mil-Muğan",
     "Lənkəran-Astara"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Ölkənin kimya sənayesi mərkəzi hesab olunan şəhər hansıdır?",
    "opts": [
     "Lənkəran",
     "Şəki",
     "Naftalan",
     "Sumqayıt"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Bakı-Tbilisi-Ceyhan əsas ixrac neft kəməri hansı ildə istifadəyə verilmişdir?",
    "opts": [
     "2006",
     "1997",
     "2001",
     "2010"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Ən ucuz nəqliyyat növü hansıdır?",
    "opts": [
     "Dəniz nəqliyyatı",
     "Dəmir yolu nəqliyyatı",
     "Hava nəqliyyatı",
     "Avtomobil nəqliyyatı"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "İnkişaf etmiş ölkələrin ÜDM strukturunda hansı sahələrin payı daha yüksəkdir?",
    "opts": [
     "Kənd təsərrüfatı və balıqçılıq",
     "Emaledici sənaye və xidmət",
     "Hasilat sənayesi və kənd təsərrüfatı",
     "Meşə təsərrüfatı və ovçuluq"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Genetikası dəyişdirilmiş məhsullar hansı abreviatura ilə göstərilir?",
    "opts": [
     "TMK",
     "AİZ",
     "GMO",
     "ÜMM"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq11-4-orta": {
  "id": "ksq11-4-orta",
  "code": "KSQ 4",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "11-ci sinif · KSQ 4 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "İqtisadi inkişafın istiqamətləri – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 11,
  "num": 4,
  "questions": [
   {
    "q": "Dayanıqlı inkişaf modelinin üç əsas istiqaməti hansılardır?",
    "opts": [
     "Hərbi, siyasi və dini",
     "Demoqrafik, etnik və mədəni",
     "Sosial, iqtisadi və ekoloji",
     "Sənaye, ticarət və turizm"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "ÜMM-i ÜDM-dən fərqləndirən əsas cəhət nədir?",
    "opts": [
     "Xidmət sahələri nəzərə alınmır",
     "Yalnız ixrac olunan məhsullar hesablanır",
     "Milli şirkətlərin ölkə xaricindəki istehsalı da nəzərə alınır",
     "Yalnız sənaye məhsulları hesablanır"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Təbii sərvətlərin satışından asılılıq nəticəsində digər istehsal sahələrinin zəifləməsi necə adlanır?",
    "opts": [
     "\"Holland sindromu\"",
     "\"Demoqrafik partlayış\"",
     "\"Yaşıl inqilab\"",
     "\"Biotexnoloji inqilab\""
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "İqtisadiyyatın sosial yönümlü və tənzimlənən bazar iqtisadiyyatı olması hansı modelə aiddir?",
    "opts": [
     "Yapon modeli",
     "Alman modeli",
     "Çin modeli",
     "ABŞ modeli"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Ayrı-ayrı sahələrdə fəaliyyət göstərən şirkətlərin tam birləşmədən birgə fəaliyyəti necə adlanır?",
    "opts": [
     "Ofşor",
     "Kredit",
     "Lizinq",
     "Holdinq"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Asiya İnkişaf Bankının baş qərargahı harada yerləşir?",
    "opts": [
     "Ciddə",
     "Sinqapur",
     "Manila",
     "Tokio"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Hansı sıra sənayenin III (müasir) inkişaf mərhələsinə aid sahələrdən ibarətdir?",
    "opts": [
     "Mikroelektronika, robot istehsalı, aerokosmik sənaye",
     "Dəmir filizi, toxuculuq, gön-dəri sənayesi",
     "Kömür, dəmir filizi, toxuculuq sənayesi",
     "Kömür, metallurgiya, tikinti sənayesi"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "\"Yaşıl inqilab\" zamanı suvarmanın düzgün aparılmaması hansı problemə səbəb olmuşdur?",
    "opts": [
     "Ozon dəliyinin yaranmasına",
     "Zəlzələlərin artmasına",
     "Torpaqların şoranlaşmasına",
     "Vulkanların fəallaşmasına"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Orqanik kənd təsərrüfatı məhsullarının becərilməsində nədən istifadə olunmur?",
    "opts": [
     "Mal peyinindən",
     "Növbəli əkin sistemindən",
     "Bitki tullantılarından",
     "Süni gübrə və pestisidlərdən"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Qərbdə Türkiyə və İranla həmsərhəd olan, Azərbaycanın əsas ərazisindən aralı yerləşən iqtisadi rayon hansıdır?",
    "opts": [
     "Lənkəran-Astara",
     "Naxçıvan",
     "Şərqi Zəngəzur",
     "Qazax-Tovuz"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Dəmir filizi və alunit ehtiyatları hansı iqtisadi rayonda dağ-mədən sənayesi üçün baza yaradır?",
    "opts": [
     "Gəncə-Daşkəsən",
     "Mil-Muğan",
     "Bakı",
     "Lənkəran-Astara"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Cəbrayıl, Kəlbəcər, Laçın, Qubadlı və Zəngilan hansı iqtisadi rayona daxildir?",
    "opts": [
     "Şirvan-Salyan",
     "Mərkəzi Aran",
     "Qarabağ",
     "Şərqi Zəngəzur"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Bakı-Supsa neft kəməri hansı dənizin sahilində başa çatır?",
    "opts": [
     "Azov dənizi",
     "Qara dəniz",
     "Baltik dənizi",
     "Aralıq dənizi"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Ölkədə ÜDM 80 mlrd dollar, ÜDM-də xarici şirkətlərin payı 15 mlrd, milli şirkətlərin xaricdəki istehsalı 10 mlrd dollardır. ÜMM neçədir?",
    "opts": [
     "105 mlrd dollar",
     "55 mlrd dollar",
     "85 mlrd dollar",
     "75 mlrd dollar"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "ÜDM-i 300 mlrd dollar, əhalisi 30 mln nəfər olan ölkədə adambaşına ÜDM nə qədərdir?",
    "opts": [
     "10 000 dollar",
     "100 000 dollar",
     "9 000 dollar",
     "1 000 dollar"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Dünya sənayesində \"çirkli\" ağır sənaye sahələrinin İEOÖ-lərə köçürülməsinin əsas nəticəsi nədir?",
    "opts": [
     "Həmin ölkələrdə sənayenin tam dayanması",
     "Həmin ölkələrdə ekoloji gərginliyin artması",
     "İEOÖ-lərdə əmək ehtiyatlarının azalması",
     "İEÖ-lərdə xammal ehtiyatlarının çoxalması"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq11-4-cetin": {
  "id": "ksq11-4-cetin",
  "code": "KSQ 4",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "11-ci sinif · KSQ 4 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "İqtisadi inkişafın istiqamətləri – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 11,
  "num": 4,
  "questions": [
   {
    "q": "Hansı halda iqtisadi artım dayanıqlı inkişafa ziddir?",
    "opts": [
     "Təkrar emal genişləndirildikdə",
     "Yeni iş yerləri açıldıqda",
     "Gəlir təbii ehtiyatların bərpası nəzərə alınmadan tükədilməsi hesabına artdıqda",
     "Aztullantılı texnologiya tətbiq edildikdə"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "ÜDM-in ümumi həcmi yüksək, adambaşına düşən miqdarı isə aşağı olan ölkə hansıdır?",
    "opts": [
     "Hindistan",
     "Avstraliya",
     "Norveç",
     "İsveçrə"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "ÜDM 60,4 mlrd dollar, ÜDM-də xarici şirkətlərin payı 12 mlrd, milli şirkətlərin xaricdəki istehsalı 33,9 mlrd dollardır. ÜMM-i hesablayın.",
    "opts": [
     "106,3 mlrd dollar",
     "82,3 mlrd dollar",
     "14,5 mlrd dollar",
     "38,5 mlrd dollar"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "ÜMM 38,5 mlrd, ÜDM 47 mlrd, milli şirkətlərin xaricdəki istehsalı 12 mlrd dollardır. ÜDM-də xarici şirkətlərin payı nə qədərdir?",
    "opts": [
     "26,5 mlrd dollar",
     "8,5 mlrd dollar",
     "3,5 mlrd dollar",
     "20,5 mlrd dollar"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "A ölkəsi: ÜDM 500 mlrd dollar, əhali 100 mln. B ölkəsi: ÜDM 200 mlrd dollar, əhali 10 mln. Hansı fikir doğrudur?",
    "opts": [
     "B ölkəsində adambaşına ÜDM 4 dəfə çoxdur",
     "Hər iki ölkədə adambaşına ÜDM eynidir",
     "A ölkəsində adambaşına ÜDM 2,5 dəfə çoxdur",
     "B ölkəsində adambaşına ÜDM 2 dəfə azdır"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Uyğunluğu müəyyən edin: 1. İnvestisiya 2. Holdinq 3. Lizinq; a) texniki avadanlığın uzunmüddətli icarəsi, b) gəlir üçün qoyulan kapital, c) şirkətlərin birliyi.",
    "opts": [
     "1-b, 2-a, 3-c",
     "1-b, 2-c, 3-a",
     "1-c, 2-b, 3-a",
     "1-a, 2-b, 3-c"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Transmilli korporasiyalarla bağlı düzgün fikir hansıdır?",
    "opts": [
     "Ölkələrin iqtisadiyyatına təsir imkanı yoxdur",
     "Yalnız bir ölkə daxilində fəaliyyət göstərir",
     "Baş kompaniyaların əksəriyyəti İEOÖ-lərdə yerləşir",
     "Baş kompaniyaların əksəriyyəti İEÖ-lərdə, filialları isə daha çox İEOÖ-lərdə yerləşir"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "İmişlidə şəkər zavoduna qoyulan investisiyanın nəticəsi olmayan hansıdır?",
    "opts": [
     "Quşçuluq üçün yem əldə edilməsi",
     "Yeni iş yerlərinin yaranması",
     "Şəkər idxalından asılılığın artması",
     "Fermer təsərrüfatlarının inkişafı"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Sahibkar üzümçülüyə 300 000 manat qoymuşdur. 20 ildə ümumi gəliri 750 000, bu dövrdə əlavə xərci 360 000 manatdır. Xalis mənfəət nə qədərdir?",
    "opts": [
     "450 000 manat",
     "390 000 manat",
     "90 000 manat",
     "150 000 manat"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Hansı sıra BTC kəmərinin ərazisindən keçdiyi ölkələri göstərir?",
    "opts": [
     "Azərbaycan, Gürcüstan, Türkiyə",
     "Azərbaycan, Rusiya, Türkiyə",
     "Azərbaycan, Gürcüstan, Rusiya",
     "Azərbaycan, İran, Türkiyə"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "BTC kəmərinin ümumi uzunluğu 1767 km, Azərbaycan hissəsi 443 km-dir. Azərbaycan hissəsinin payı təxminən neçə faizdir?",
    "opts": [
     "44 %",
     "25 %",
     "61 %",
     "14 %"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Dağlıq Şirvanın iqtisadi-coğrafi mövqeyinin əlverişsiz sayılmasının əsas səbəbi hansıdır?",
    "opts": [
     "Bakıya nisbətən yaxın yerləşməsi",
     "Mineral suların olması",
     "Meşə ehtiyatlarının olması",
     "Xarici ölkəyə və Xəzər dənizinə çıxışının olmaması"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Hansı iqtisadi rayonun həm Rusiyaya gedən nəqliyyat yolu üzərində yerləşməsi, həm də Xəzərə çıxışı var?",
    "opts": [
     "Şəki-Zaqatala",
     "Qazax-Tovuz",
     "Gəncə-Daşkəsən",
     "Quba-Xaçmaz"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Mil-Muğanda hansı təsərrüfat sahələrinin inkişafı daha səmərəlidir?",
    "opts": [
     "Pambıqçılıq və şəkər çuğundurunun emalı",
     "Neft hasilatı və neft maşınqayırması",
     "Dağ turizmi və meşə sənayesi",
     "Filiz hasilatı və qara metallurgiya"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "İEOÖ-lərin \"geri qalmış əyalət və inkişaf etmiş mərkəz\" modelinə Angoladan hansı misaldır?",
    "opts": [
     "Bütün əyalətlərin bərabər inkişafı",
     "Sənayenin yalnız kəndlərdə yerləşməsi",
     "Luandanın əyalətlərdən xeyli irəlidə olması",
     "Kənd əhalisinin şəhər əhalisindən zəngin olması"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Kənd təsərrüfatında intensiv inkişafa nümunə hansıdır?",
    "opts": [
     "Köhnə avadanlıqla otlaq sahəsini genişləndirmək",
     "Elmi yeniliklər tətbiq edərək eyni sahədən daha çox məhsul götürmək",
     "İşçi qüvvəsinin sayını artırmaq",
     "Məhsulu artırmaq üçün yeni torpaqlar əkmək"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq11-5-asan": {
  "id": "ksq11-5-asan",
  "code": "KSQ 5",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "11-ci sinif · KSQ 5 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Qlobal problemlər və onların həlli yolları – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 11,
  "num": 5,
  "questions": [
   {
    "q": "Aşağıdakılardan hansı bərpa olunmayan enerji mənbəyidir?",
    "opts": [
     "Daş kömür",
     "Qabarma enerjisi",
     "Günəş enerjisi",
     "Külək enerjisi"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Günəş şüalarından alınan enerji necə adlanır?",
    "opts": [
     "Bioenergetika",
     "Geotermal energetika",
     "Hidroenergetika",
     "Helioenergetika"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Külək elektrik stansiyalarının qısa adı hansıdır?",
    "opts": [
     "SES",
     "AES",
     "İES",
     "KES"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Peyindən, bitki və məişət tullantılarından alınan yanacaq necə adlanır?",
    "opts": [
     "Kerosin",
     "Bioyanacaq",
     "Koks",
     "Mazut"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Hidrosferdəki suyun təxminən neçə faizi okeanların duzlu suyudur?",
    "opts": [
     "70 %",
     "50 %",
     "97 %",
     "3 %"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Oğuz-Qəbələ-Bakı kəməri nəyi nəql edir?",
    "opts": [
     "Neft",
     "İçməli su",
     "Neft məhsulları",
     "Təbii qaz"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "BMT-nin Ərzaq və Kənd Təsərrüfatı Təşkilatı hansıdır?",
    "opts": [
     "UNESCO",
     "FAO",
     "AEBA",
     "NATO"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Dünyada əhalinin ərzaq təminatında əsas pay hansı sahəyə məxsusdur?",
    "opts": [
     "Bitkiçiliyə",
     "Ovçuluğa",
     "Balıqçılığa",
     "Heyvandarlığa"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "İl ərzində insanın minimum ehtiyaclarını ödəyən mal və xidmətlərin cəmi necə adlanır?",
    "opts": [
     "Qızıl ehtiyatı",
     "Dövlət büdcəsi",
     "Qiymətli kağız",
     "İstehlak səbəti"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Pulun alıcılıq qabiliyyətinin aşağı düşməsi necə adlanır?",
    "opts": [
     "İnteqrasiya",
     "Utilizasiya",
     "İnvestisiya",
     "İnflyasiya"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Tullantıların xammal kimi istifadə edilməsi prosesi necə adlanır?",
    "opts": [
     "Utilizasiya",
     "Meliorasiya",
     "Urbanizasiya",
     "Miqrasiya"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Qida qalıqlarının təbii çürüməsindən alınan gübrə necə adlanır?",
    "opts": [
     "Qranul",
     "Selitra",
     "Kompost",
     "Superfosfat"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Aşağıdakı tullantılardan hansı təbiətdə ən tez parçalanır?",
    "opts": [
     "Alüminium qab",
     "Plastik qab",
     "Qida tullantıları",
     "Şüşə"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Tullantıların məhv edilməsinin ən ucuz üsulu hansıdır?",
    "opts": [
     "Xüsusi sobada yandırılma",
     "Çeşidləyib emal etmə",
     "Basdırılma",
     "Təkrar emal"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "\"Azgüntex\" zavodu nə istehsal edir?",
    "opts": [
     "Külək turbinləri",
     "Günəş batareyaları",
     "Su filtrləri",
     "Bioqaz qurğuları"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "İçməli suyun ən keyfiyyətli mənbəyi hansı su hesab olunur?",
    "opts": [
     "Artezian suyu",
     "Bataqlıq suyu",
     "Dəniz suyu",
     "Kanal suyu"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq11-5-orta": {
  "id": "ksq11-5-orta",
  "code": "KSQ 5",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "11-ci sinif · KSQ 5 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Qlobal problemlər və onların həlli yolları – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 11,
  "num": 5,
  "questions": [
   {
    "q": "Alternativ enerji mənbələrinə tələbatın artmasının əsas səbəbi nədir?",
    "opts": [
     "Əhalinin sayının azalması",
     "Günəşli günlərin sayının artması",
     "Elektrik enerjisinə tələbin azalması",
     "Mineral yanacaq ehtiyatlarının tükənməsi"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Azərbaycanda Günəş enerjisi ehtiyatları ilə zəngin ərazilər hansı sırada göstərilib?",
    "opts": [
     "Abşeron, Kür-Araz ovalığı, Naxçıvan",
     "Böyük Qafqazın zirvələri, Lənkəran dağları",
     "Kəlbəcər dağları və Göygöl ətrafı",
     "Şəki-Zaqatala və Qusar meşələri"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Qabarma-çəkilmə elektrik stansiyaları harada tikilir?",
    "opts": [
     "Materiklərin daxili hissələrində",
     "Dəniz və okean sahillərində",
     "Səhraların mərkəzində",
     "Yüksək dağ zirvələrində"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Braziliyada etanol əsasən hansı bitkidən alınır?",
    "opts": [
     "Raps",
     "Qarğıdalı",
     "Şəkər qamışı",
     "Günəbaxan"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Bioqaz istehsalının tullantıları nə kimi istifadə olunur?",
    "opts": [
     "Metal xammalı",
     "Tikinti materialı",
     "Üzvi gübrə",
     "İçməli su"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "İçməli su qıtlığının kəskinləşməsinin əsas səbəbləri hansılardır?",
    "opts": [
     "Buzlaqların sahəsinin genişlənməsi",
     "Okean suyunun çoxalması",
     "Yağıntının hər yerdə artması",
     "Əhalinin artımı və iqtisadiyyatın inkişafı"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Eyni su mənbəyindən iki və daha artıq ölkənin istifadə etdiyi hövzə necə adlanır?",
    "opts": [
     "Daxili hövzə",
     "Artezian hövzəsi",
     "Axarsız hövzə",
     "Transsərhəd hövzə"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Azərbaycanda istifadə olunan suyun ən çox hissəsi hansı sahəyə sərf olunur?",
    "opts": [
     "Kənd təsərrüfatına",
     "Məişətə",
     "Nəqliyyata",
     "Sənayeyə"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Araz çayının ekoloji vəziyyətinin ağırlaşmasına hansı çay vasitəsilə axıdılan çirkli sular səbəb olur?",
    "opts": [
     "Samur",
     "Qabırrı",
     "Qanıx",
     "Oxçuçay"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Keçmiş müstəmləkə ölkələrində ərzaq probleminin səbəblərindən biri hansıdır?",
    "opts": [
     "Əhalinin təbii artımının mənfi olması",
     "Çoxsahəli kənd təsərrüfatının inkişafı",
     "Əkin sahələrinin ixracyönlü plantasiyalara ayrılması",
     "Ərzaq istehsalının tələbatı aşması"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Kifayət qədər qida qəbul etsə də, orqanizmdə mineral və vitamin çatışmazlığı necə adlanır?",
    "opts": [
     "Ərzaq təhlükəsizliyi",
     "Gizli aclıq",
     "Kritik aclıq",
     "İnflyasiya"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Qida piramidasının ən geniş (əsas) hissəsini hansı məhsullar təşkil edir?",
    "opts": [
     "Un məhsulları",
     "Piy, yağ və şirniyyat",
     "Süd məhsulları",
     "Ət və balıq"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Səhm və istiqrazla bağlı düzgün fikir hansıdır?",
    "opts": [
     "Hər ikisi yalnız nağd pul növüdür",
     "İstiqraz borc sənədi, səhm isə mülkiyyət sənədidir",
     "Hər ikisinin gəliri həmişə sabitdir",
     "Səhm borc sənədi, istiqraz mülkiyyət sənədidir"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Tullantıların utilizasiyasında ən əlverişli üsul hansıdır?",
    "opts": [
     "Təkrar emal",
     "Okeana atılma",
     "Açıq havada yandırılma",
     "Basdırılma"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Tullantılardan istifadəni və onların idarə olunmasını öyrənən elm sahəsi necə adlanır?",
    "opts": [
     "Demoqrafiya",
     "Pedologiya",
     "Harbologiya",
     "Hidrologiya"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Tullantılar yandırılan zavodlardan nə əldə etmək mümkündür?",
    "opts": [
     "Metal filizi",
     "İstilik və elektrik enerjisi",
     "İçməli su",
     "Təbii gübrə və yem"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq11-5-cetin": {
  "id": "ksq11-5-cetin",
  "code": "KSQ 5",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "11-ci sinif · KSQ 5 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Qlobal problemlər və onların həlli yolları – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 11,
  "num": 5,
  "questions": [
   {
    "q": "Aşağıdakı ölkələrdən hansıların enerji balansında külək enerjisi mühüm yer tutur?",
    "opts": [
     "Küveyt və Qətər",
     "Boliviya və Paraqvay",
     "Çad və Sudan",
     "Danimarka və Niderland"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Biodizel xammalı ilə bölgə uyğunluğu hansı sırada səhvdir?",
    "opts": [
     "Filippin - kokos yağı",
     "ABŞ - soya",
     "Avropa - günəbaxan",
     "İndoneziya - raps"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Aşağıdakı fikirlərdən hansı doğrudur?",
    "opts": [
     "Su ehtiyatının çox olması əhalinin su ilə tam təminatı demək deyil, adambaşına miqdar da nəzərə alınmalıdır",
     "Suyun keyfiyyəti təminata aid deyil",
     "Ümumi su ehtiyatı çox olan ölkədə su problemi ola bilməz",
     "İçməli su ehtiyatı bütün ölkələrdə bərabər paylanıb"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Hidrosferin həcminin neçə faizi istifadəyə yararlı içməli su resursu sayılır?",
    "opts": [
     "97 %",
     "2 %",
     "17 %",
     "30 %"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Azərbaycanda 1,5 mln ha suvarılan torpaqdan 40 min ha şoranlaşıbsa, bu, təxminən neçə faizdir?",
    "opts": [
     "27 %",
     "0,3 %",
     "2,7 %",
     "6 %"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Suriya ilə İsrail arasındakı toqquşmaların səbəblərindən biri hansı su mənbəyinə nəzarət iddiasıdır?",
    "opts": [
     "Dəclə çayı",
     "Hind çayı",
     "Nil çayı",
     "İordan çayı"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Azərbaycan çaylarının çirklənməsinin qonşu ölkələrlə bağlı olmasının səbəbi nədir?",
    "opts": [
     "Çayların hamısının ölkə daxilində başlaması",
     "Ölkədə artezian sularının olmaması",
     "İri çayların əsasən tranzit olması",
     "Çayların okeana tökülməsi"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Azərbaycanda adambaşına gündəlik un məmulatı norması 370 qramdır. Bir nəfərin illik norması təxminən nə qədərdir?",
    "opts": [
     "135 kq",
     "1350 kq",
     "74 kq",
     "370 kq"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Gündə 1800 kilokaloridən az qida qəbul edən əhali hansı qrupa aid edilir?",
    "opts": [
     "Gizli aclıq keçirənlər",
     "Qida norması ilə təmin olunanlar",
     "Aclıq problemi olmayanlar",
     "Aclıq çəkənlər"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Ərzaq təhlükəsizliyi tələbinə görə taxıl ehtiyatı illik tələbatdan ən azı nə qədər artıq olmalıdır?",
    "opts": [
     "9 aylıq",
     "3 illik",
     "2 aylıq",
     "1 həftəlik"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Belçikada əhali 10,8 mln, ÜDM 467 mlrd dollardır; Banqladeşdə əhali 142 mln, ÜDM 258,6 mlrd dollardır. Nəticə nədir?",
    "opts": [
     "Alıcılıq qabiliyyəti təxminən eynidir",
     "Belçikada alıcılıq qabiliyyəti xeyli yüksəkdir",
     "Banqladeşdə alıcılıq qabiliyyəti yüksəkdir",
     "Banqladeşdə adambaşına ÜDM daha çoxdur"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Uyğunluğu müəyyən edin: 1. Səhm 2. İstiqraz 3. İnflyasiya; a) borc sənədi, b) mülkiyyət sənədi, c) alıcılıq qabiliyyətinin düşməsi.",
    "opts": [
     "1-a, 2-b, 3-c",
     "1-b, 2-a, 3-c",
     "1-c, 2-a, 3-b",
     "1-b, 2-c, 3-a"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Hansı sırada tullantılar parçalanma müddətinin artmasına görə düzülüb?",
    "opts": [
     "Qida - kağız - alüminium qab - şüşə",
     "Qida - şüşə - kağız - alüminium qab",
     "Şüşə - alüminium qab - kağız - qida",
     "Kağız - qida - şüşə - alüminium qab"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Almaniyanın qonşu ölkələrdən zibil idxal etməsinin səbəbi nədir?",
    "opts": [
     "Ölkədə tullantıların çeşidlənməməsi",
     "Zibilyandıran zavodlar üçün tullantının çatışmaması",
     "Təkrar emal zavodlarının olmaması",
     "Torpağa basdırmaq üçün boş sahələrin çoxluğu"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Tullantıların yandırılmasının əsas mənfi cəhəti hansıdır?",
    "opts": [
     "Zibilin həcminin artması",
     "Heç bir enerji alınmaması",
     "Tüstüdə ağır metallar və zəhərli qazların olması",
     "Qrunt sularının birbaşa qurudulması"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "İki sukeçirməyən lay arasında yerləşməsi artezian suyuna hansı üstünlüyü verir?",
    "opts": [
     "Çirklənmədən daha yaxşı qorunur",
     "Yalnız qış aylarında yaranır",
     "Duzluluğu okean suyuna bərabər olur",
     "Tez buxarlanır"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq11-6-asan": {
  "id": "ksq11-6-asan",
  "code": "KSQ 6",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "11-ci sinif · KSQ 6 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Beynəlxalq inteqrasiya və qloballaşma – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 11,
  "num": 6,
  "questions": [
   {
    "q": "\"İnteqrasiya\" sözünün mənası nədir?",
    "opts": [
     "Qovuşma, birləşmə",
     "Rəqabət",
     "Parçalanma",
     "Köçürülmə"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Avropa İttifaqının mənzil-qərargahı hansı şəhərdədir?",
    "opts": [
     "Roma",
     "Vyana",
     "Brüssel",
     "Paris"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Beynəlxalq iqtisadi inteqrasiyanın ən sadə forması hansıdır?",
    "opts": [
     "Güzəştli ticarət zonası",
     "Gömrük ittifaqı",
     "İqtisadi ittifaq",
     "Ümumi bazar"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Atom enerjisi üzrə beynəlxalq agentlik hansı sırada göstərilib?",
    "opts": [
     "AEBA",
     "ALADİ",
     "ASEAN",
     "UNESCO"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "UNESCO hansı sahələrdə əməkdaşlığı əhatə edir?",
    "opts": [
     "Neft ticarəti",
     "Dəniz nəqliyyatı",
     "Hərbi müdafiə",
     "Təhsil, elm və mədəniyyət"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "İlk beynəlxalq maliyyə mərkəzi hansı şəhərdə yaranmışdır?",
    "opts": [
     "London",
     "Tokio",
     "Sinqapur",
     "Pekin"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "\"BMM\" nə deməkdir?",
    "opts": [
     "Beynəlxalq məlumat mərkəzi",
     "Beynəlxalq maliyyə mərkəzi",
     "Birləşmiş millətlər missiyası",
     "Bakı maliyyə müəssisəsi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Geri qaytarılmaq şərti ilə müəyyən müddətə faizlə verilən pul nədir?",
    "opts": [
     "Əmanət kartı",
     "Səhm",
     "Kredit",
     "Rüsum"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Dünya bazarında qızıl hansı ölçü vahidi ilə hesablanır?",
    "opts": [
     "Mil",
     "Gektar",
     "Barrel",
     "Unsiya"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "\"AİZ\" abreviaturası nəyi ifadə edir?",
    "opts": [
     "Asiya inkişaf zonası",
     "Azad iqtisadi zona",
     "Avropa investisiya zonası",
     "Aqrar istehsal zonası"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Azərbaycanda Azad İqtisadi Zona hansı qəsəbədə yaradılır?",
    "opts": [
     "Buzovna",
     "Ələt",
     "Nabran",
     "Basqal"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "NATO nə vaxt yaradılmışdır?",
    "opts": [
     "1919-cu ildə",
     "1949-cu ildə",
     "1973-cü ildə",
     "1991-ci ildə"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Hazırda sülh rəmzi hesab olunan quş hansıdır?",
    "opts": [
     "Leylək",
     "Qartal",
     "Qaranquş",
     "Ağ göyərçin"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Müstəqil türk dövlətlərindən biri hansıdır?",
    "opts": [
     "Başqırdıstan",
     "Tatarıstan",
     "Çuvaşiya",
     "Qırğızıstan"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Dünya azərbaycanlılarının həmrəylik günü nə vaxtdır?",
    "opts": [
     "28 may",
     "9 noyabr",
     "31 dekabr",
     "18 oktyabr"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Azərbaycan Respublikasının sahəsi nə qədərdir?",
    "opts": [
     "96,6 min km²",
     "120 min km²",
     "86,6 min km²",
     "66,8 min km²"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq11-6-orta": {
  "id": "ksq11-6-orta",
  "code": "KSQ 6",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "11-ci sinif · KSQ 6 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Beynəlxalq inteqrasiya və qloballaşma – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 11,
  "num": 6,
  "questions": [
   {
    "q": "Aşağıdakılardan hansı sahəvi beynəlxalq təşkilatdır?",
    "opts": [
     "Müstəqil Dövlətlər Birliyi",
     "ASEAN",
     "Avropa İttifaqı",
     "OPEK"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Üzv ölkələr arasında mal, xidmət, kapital və işçi qüvvəsinin sərbəst hərəkəti hansı mərhələyə xasdır?",
    "opts": [
     "Gömrük ittifaqı",
     "Güzəştli ticarət zonası",
     "Ümumi bazar",
     "Azad ticarət zonası"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Vahid valyutanın tətbiqi hansı mərhələdə nəzərdə tutulur?",
    "opts": [
     "Ümumi bazar",
     "Gömrük ittifaqı",
     "İqtisadi və valyuta birliyi",
     "Azad ticarət zonası"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Hazırda tam iqtisadi inteqrasiyaya nail olmuş dövlət hansı hesab olunur?",
    "opts": [
     "Boliviya",
     "Braziliya",
     "İndoneziya",
     "ABŞ"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "1967-ci ildə təsis edilən regional təşkilat hansıdır?",
    "opts": [
     "Türk Dövlətləri Təşkilatı",
     "ASEAN",
     "ALADİ",
     "NAFTA"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Dünyanın bir çox ölkəsində filialları olan iri şirkətlər necə adlanır?",
    "opts": [
     "Transmilli korporasiyalar",
     "Kiçik müəssisələr",
     "Fermer təsərrüfatları",
     "Kommunal idarələr"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Səhm sahibinə hansı hüququ verir?",
    "opts": [
     "Gömrük rüsumu yığmaq",
     "Əmlakdan pay almaq",
     "Yalnız sabit faizlə borc qaytarmaq",
     "Valyuta buraxmaq"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Lizinqin kreditdən fərqi hansıdır?",
    "opts": [
     "Yalnız dövlətlərə verilir",
     "Uzun müddətə, əsasən avadanlıq şəklində verilir",
     "Həmişə nağd pulla verilir",
     "Geri ödəniş tələb etmir"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Qızıl ehtiyatına görə dünyada birinci yeri hansı ölkə tutur?",
    "opts": [
     "Hindistan",
     "İsveçrə",
     "Almaniya",
     "ABŞ"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "AİZ-in yaradılmasında əsas məqsəd nədir?",
    "opts": [
     "Xarici ticarəti qadağan etmək",
     "İnvestisiya cəlb etmək və yeni iş yerləri açmaq",
     "Gömrük rüsumlarını artırmaq",
     "Ölkəni dünya bazarından təcrid etmək"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "1985-ci ildə yaradılan Cəbəl-Əli AİZ-i hansı ölkədədir?",
    "opts": [
     "Misir",
     "Küveyt",
     "Birləşmiş Ərəb Əmirlikləri",
     "Səudiyyə Ərəbistanı"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Ələtin AİZ üçün seçilməsinə səbəb olmayan amil hansıdır?",
    "opts": [
     "Yüksək dağlıq relyefi",
     "Dəmir yolu və avtomobil magistrallarının üzərində olması",
     "Dəniz sahilində yerləşməsi",
     "Paytaxta yaxınlığı"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Münaqişələrin həllində BMT-nin əsas prinsipi nədir?",
    "opts": [
     "Münaqişəni kəskinləşdirmək",
     "Ərazi mübahisəsini güclə həll etmək",
     "Problemləri dinc vasitələrlə həll etmək",
     "Üçüncü tərəfin iştirakını qadağan etmək"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "ATƏT-in yaranma prosesi 1973-cü ildə hansı şəhərdə başlamışdır?",
    "opts": [
     "Helsinki",
     "Cenevrə",
     "Madrid",
     "London"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Ümumi türk dili ideyası kimə məxsusdur?",
    "opts": [
     "Mirzə Kazım bəyə",
     "Abbasqulu ağa Bakıxanova",
     "Həsən bəy Zərdabiyə",
     "İsmayıl bəy Qaspıralıya"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Aşağıdakılardan hansı Oğuz qrupuna aid türk xalqıdır?",
    "opts": [
     "Qaqauzlar",
     "Qırğızlar",
     "Qazaxlar",
     "Başqırdlar"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq11-6-cetin": {
  "id": "ksq11-6-cetin",
  "code": "KSQ 6",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "11-ci sinif · KSQ 6 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Beynəlxalq inteqrasiya və qloballaşma – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 11,
  "num": 6,
  "questions": [
   {
    "q": "İnteqrasiya mərhələlərinin düzgün ardıcıllığı hansıdır?",
    "opts": [
     "Güzəştli ticarət - azad ticarət - gömrük ittifaqı - ümumi bazar",
     "Ümumi bazar - gömrük ittifaqı - azad ticarət - güzəştli ticarət",
     "Azad ticarət - güzəştli ticarət - ümumi bazar - gömrük ittifaqı",
     "Gömrük ittifaqı - azad ticarət - güzəştli ticarət - ümumi bazar"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Azad ticarət zonası ilə gömrük ittifaqını fərqləndirən əsas cəhət hansıdır?",
    "opts": [
     "Azad ticarət zonasında iqtisadi siyasət tam birləşir",
     "Gömrük ittifaqında üzvlər arasında ticarət qadağandır",
     "Azad ticarət zonasında vahid valyuta olur",
     "Gömrük ittifaqında üçüncü ölkələrə münasibətdə rüsumlar ortaq tənzimlənir"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Uyğunluğu müəyyən edin: 1. ASEAN 2. NAFTA 3. İƏT; a) Cənub-Şərqi Asiya, b) Şimali Amerika, c) müsəlman ölkələri.",
    "opts": [
     "1-b, 2-a, 3-c",
     "1-a, 2-c, 3-b",
     "1-a, 2-b, 3-c",
     "1-c, 2-b, 3-a"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Hansı sırada yalnız beynəlxalq maliyyə mərkəzləri verilmişdir?",
    "opts": [
     "London, Basqal, Nyu-York, Ələt",
     "London, Nyu-York, Honkonq, Sinqapur",
     "Sinqapur, Kazan, Abakan, Tokio",
     "Tokio, Nalçik, Komrat, London"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "31 min dollar təhsil haqqı üçün 1 dollar 1,70 manatdırsa, nə qədər manat lazımdır?",
    "opts": [
     "52 700 manat",
     "31 170 manat",
     "54 250 manat",
     "18 235 manat"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "1000 manatı 1,70 satış kursu ilə dollara dəyişib dərhal 1,69 alış kursu ilə geri dəyişsək, itki təxminən nə qədərdir?",
    "opts": [
     "59 manat",
     "10 manat",
     "5,9 manat",
     "0,6 manat"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "10 unsiya qızıl neçə qramdır?",
    "opts": [
     "311 q",
     "100 q",
     "283,5 q",
     "31,1 q"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Hansı fikir AİZ-lər barədə doğrudur?",
    "opts": [
     "Orada xarici investisiya qadağandır",
     "Müəssisələr daha mürəkkəb qaydada qeydiyyata alınır",
     "Güzəştlər sayəsində beynəlxalq şirkətlər üçün cəlbedicidir",
     "Yalnız İEÖ-lərdə yaradıla bilər"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "\"Xüsusi iqtisadi zonalar haqqında\" Azərbaycan qanunu nə vaxt qəbul edilmişdir?",
    "opts": [
     "2001-ci ildə",
     "2009-cu ildə",
     "1994-cü ildə",
     "2018-ci ildə"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Uyğunluğu müəyyən edin: 1. Texnopark 2. Ofşor zona 3. Azad liman; a) elm və texnologiya, b) maliyyə güzəştləri, c) güzəştli yük və ticarət əməliyyatları.",
    "opts": [
     "1-a, 2-c, 3-b",
     "1-b, 2-a, 3-c",
     "1-c, 2-b, 3-a",
     "1-a, 2-b, 3-c"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Münaqişənin mərhələlərinin düzgün ardıcıllığı hansıdır?",
    "opts": [
     "Atəşkəs - ziddiyyət - siyasi tənzimləmə - hərbi həll cəhdi",
     "Ziddiyyətin kəskinləşməsi - hərbi həll cəhdi - atəşkəs - siyasi tənzimləmə",
     "Siyasi tənzimləmə - atəşkəs - ziddiyyət - hərbi həll cəhdi",
     "Hərbi həll cəhdi - siyasi tənzimləmə - ziddiyyət - atəşkəs"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Aşağıdakılardan hansı müharibənin demoqrafik nəticəsidir?",
    "opts": [
     "Meşə ekosisteminin pozulması",
     "Torpaq örtüyünün zədələnməsi",
     "Əhalinin yaş-cins tərkibinin kəskin dəyişməsi",
     "Körpü və yolların dağılması"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Türk dünyası birliyinin möhkəmlənməsinə mane olan amil hansıdır?",
    "opts": [
     "Xalqların uzun tarixi dövrdə bir-birindən uzaq düşməsi",
     "Dil və tarixi köklərin yaxınlığı",
     "El sənətlərinin ümumiliyi",
     "Coğrafi toponimlərin oxşarlığı"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Ankarada (təxminən 40° şm.e.) gecə-gündüz bərabərliyi günü günorta Günəş şüalarının düşmə bucağı təxminən neçə dərəcədir?",
    "opts": [
     "40°",
     "50°",
     "73,5°",
     "26,5°"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Azərbaycanla bağlı hansı fikir səhvdir?",
    "opts": [
     "Müstəqillik 1991-ci ildə bərpa edilmişdir",
     "Cümhuriyyət 1918-ci il mayın 28-də yaradılmışdır",
     "Sərhədlərin ümumi uzunluğu 3474 km-dir",
     "Azərbaycan Xalq Cümhuriyyəti 70 il yaşamışdır"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Beynəlxalq iqtisadi inteqrasiyanın ölkə iqtisadiyyatına müsbət təsirlərinə aid olmayan hansıdır?",
    "opts": [
     "Elmi-texniki tərəqqinin sürətlənməsi",
     "Ticarət əlaqələrinin sadələşməsi",
     "Təbii ehtiyatlardan səmərəli istifadə imkanlarının genişlənməsi",
     "Hərbi müdaxilə təhlükəsinin artması"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "miq2": {
  "id": "miq2",
  "code": "MİQ 2",
  "kind": "Müəllimlərin İşə Qəbulu",
  "title": "Coğrafiya müəllimliyi üzrə sınaq 2",
  "level": "Peşəkar",
  "icon": "🎓",
  "desc": "Xəritə-sxem, diaqram və hesablama tipli 22 tapşırıq.",
  "pass": 15,
  "time": 1980,
  "shuffle": true,
  "questions": [
   {
    "q": "Mənsəbin mütləq hündürlüyünə görə doğru sıraları müəyyən edin (okean səviyyəsi / okean səviyyəsindən hündür / okean səviyyəsindən aşağı):\nI. Xuanxe / Orinoko / Lena\nII. Nil / Darlinq / Araz\nIII. Missuri / Sırdərya / Volqa\nIV. Limpopo / Mavi Nil / Ural",
    "opts": [
     "II, III",
     "I, II",
     "III, IV",
     "I, IV",
     "II, IV"
    ],
    "ans": 4
   },
   {
    "q": "Uyğunluq pozulmuşdur:",
    "opts": [
     "Ərazisinin bir hissəsi Turan ovalığında yerləşir – 2, 3",
     "Bir-biri ilə quru sərhədinə malikdir – 1, 5",
     "Təbii qaz hasil edilir – 2, 5",
     "Qeyri-türk dövlətləri ilə həmsərhəddir – 3, 4",
     "Ərazisində muxtar respublika mövcuddur – 1, 4"
    ],
    "ans": 4,
    "img": "https://img.cografiya.org/miq2/s32.png"
   },
   {
    "q": "Uyğunluğu müəyyən edin.\nRegionlar:\n1. Orta Avropa\n2. Şimali Avropa\n3. Cənub-Şərqi Asiya\nMonarxiya idarəetmə formasına malik olan dövlətlər:\na. Norveç\nb. San-Marino\nc. Pakistan\nd. Belçika\ne. Bruney",
    "opts": [
     "1 – d; 2 – a; 3 – e",
     "1 – a; 2 – b; 3 – e",
     "1 – d; 2 – a; 3 – c",
     "1 – b; 2 – d; 3 – c",
     "1 – a; 2 – b; 3 – c"
    ],
    "ans": 0
   },
   {
    "q": "Xəritə-sxemdə 1 və 2 rəqəmləri ilə göstərilmiş inzibati rayonların oxşar xüsusiyyətlərini müəyyən edin.\n1. Kiçik Qafqaz tektonik qalxma zonasında yerləşir.\n2. Dağ-kserofit bitkiləri geniş yayılmışdır.\n3. Metallurgiya sənayesinin inkişafı üçün lazım olan xammallar var.\n4. Ərazisindən keçən çaylar, əsasən, yeraltı sularla qidalanır.\n5. Ərazisində dağlıq relyef üstünlük təşkil edir.\n6. Çayları Xəzər dənizi hövzəsinə aiddir.",
    "opts": [
     "2, 4, 6",
     "1, 2, 5",
     "1, 5, 6",
     "1, 2, 4",
     "3, 4, 5"
    ],
    "ans": 2,
    "img": "https://img.cografiya.org/miq2/s34.png"
   },
   {
    "q": "Ağır sənaye rayonlarında toxuculuq müəssisələrinin yerləşdirilməsində məqsəd:",
    "opts": [
     "sənaye tullantılarından səmərəli istifadə etmək",
     "qadın əmək ehtiyatlarını işlə təmin etmək",
     "ağır sənaye müəssisələrinin xammala olan tələbatını ödəmək",
     "əhalini qida məhsulları ilə təmin etmək",
     "digər sənaye rayonları ilə daha sıx əməkdaşlıq etmək"
    ],
    "ans": 1
   },
   {
    "q": "Quru səthində hansı hallarda havanın nisbi rütubətliliyi azalar?\n1. havanın temperaturu yüksələrsə\n2. qalxan hava axınları üstünlük təşkil edərsə\n3. enən hava axınları üstün olarsa\n4. havanın temperaturu aşağı düşərsə\n5. buxarlanma qabiliyyəti artarsa\n6. isti atmosfer cəbhəsi yaranarsa",
    "opts": [
     "1, 3, 5",
     "3, 4, 6",
     "2, 4, 6",
     "1, 2, 6",
     "3, 4, 5"
    ],
    "ans": 0
   },
   {
    "q": "A və B nöqtələrinə aid olmayan əlamətlər:\n1. Dağın müxtəlif yamaclarında yerləşirlər.\n2. Çökəkliyin kənarında yerləşirlər.\n3. C nöqtəsindən müxtəlif nisbi hündürlükdə yerləşirlər.\n4. C nöqtəsindən hündürdə yerləşirlər.\n5. C nöqtəsindən aşağıda yerləşirlər.\n6. Ən hündür nöqtədirlər.",
    "opts": [
     "1, 4, 6",
     "2, 3, 6",
     "1, 3, 5",
     "2, 4, 6",
     "2, 3, 5"
    ],
    "ans": 3,
    "img": "https://img.cografiya.org/miq2/s37.png"
   },
   {
    "q": "Xəritə-sxemdə rəqəmlərlə verilmiş ərazilər üçün doğru xüsusiyyətləri müəyyən edin.\n1 – Psevdovulkanlar geniş yayılmışdır.\n2 – Kiçik Qafqaz tektonik qalxma zonasında yerləşir.\n3 – Arid-denudasion relyef formaları inkişaf etmişdir.\n4 – Kaynozoy erasının Neogen yaşlı süxurları yayılmışdır.",
    "opts": [
     "3, 4",
     "2, 3",
     "2, 4",
     "1, 2",
     "1, 3"
    ],
    "ans": 0,
    "img": "https://img.cografiya.org/miq2/s38.png"
   },
   {
    "q": "A və B nöqtələri arasındakı ən qısa məsafə miqyası 1:32 500 000 olan xəritədə 16 sm-dir. Bu xəritədə məsafənin neçə kilometr təhrif olunduğunu hesablayın.",
    "opts": [
     "124",
     "86",
     "76",
     "146",
     "38"
    ],
    "ans": 2,
    "img": "https://img.cografiya.org/miq2/s39.png"
   },
   {
    "q": "Xəritə-sxemdə rəqəmlərlə verilən iqtisadi rayonlarla bağlı doğru əlamətləri müəyyən edin.\nI. 1, 2, 5 – əhalinin milli tərkibi yekcinsdir.\nII. 2, 3, 5 – ərazisində olan bütün şəhərlər inzibati rayon mərkəzidir.\nIII. 2, 5, 6 – metallurgiyanın inkişafı üçün xammal bazasına malikdir.\nIV. 1, 3, 4 – ərazisinin bir hissəsi okean səviyyəsindən aşağıdadır.\nV. 3, 4, 6 – həm dəmyə, həm də suvarma əkinçiliyinin inkişafı üçün əlverişli şərait var.\nVI. 1, 4, 6 – rekreasiya və turizmin inkişafı üçün geniş imkanlara malikdir.",
    "opts": [
     "I, III, V",
     "II, IV, VI",
     "I, IV, V",
     "II, III, VI",
     "II, III, IV"
    ],
    "ans": 0,
    "img": "https://img.cografiya.org/miq2/s40.png"
   },
   {
    "q": "Doğru olmayan sıraları müəyyən edin.\n1. Orta Sibir – denudasion düzənlik – qədim platforma – 500 m-dən çoxdur\n2. İran – denudasion düzənlik – geosinklinal – 500 m-dən çoxdur\n3. La-Plata – allüvial düzənlik – qədim platforma – 200 m-dən azdır\n4. Kür-Araz – akkumulyativ düzənlik – cavan platforma – 200 m-ə qədərdir\n5. Braziliya – denudasion düzənlik – geosinklinal – 500 m-dən çoxdur",
    "opts": [
     "2, 3",
     "1, 3",
     "4, 5",
     "1, 5",
     "2, 4"
    ],
    "ans": 2
   },
   {
    "q": "Sxemə əsasən doğru olanları müəyyən edin.",
    "opts": [
     "2, 4, 6",
     "3, 4, 5",
     "2, 3, 5",
     "1, 3, 5",
     "1, 2, 6"
    ],
    "ans": 4,
    "img": "https://img.cografiya.org/miq2/s42.png"
   },
   {
    "q": "Uyğunluğu müəyyən edin.\n1. Tundra\n2. Codyarpaqlı həmişəyaşıl meşələr və kolluqlar\n3. Rütubətli ekvatorial meşələr\na. Yalnız şimal yarımkürəsi üçün xarakterikdir.\nb. Buxarlanma qabiliyyəti ilboyu yüksək olur.\nc. Avstraliyanın cənub-qərbində yayılmışdır.\nd. Əsas iqlim qurşağı daxilində yaranır.\ne. Qışda mülayim hava kütlələri hakimdir.",
    "opts": [
     "1 – a, e; 2 – d; 3 – b",
     "1 – d; 2 – b; 3 – c, e",
     "1 – b; 2 – c, e; 3 – a",
     "1 – a; 2 – c, e; 3 – b, d",
     "1 – c, e; 2 – a, b; 3 – d"
    ],
    "ans": 3
   },
   {
    "q": "İqlim diaqramının aid olduğu iqlim yarımtipinin yayıldığı fiziki-coğrafi rayonlar:\n1. Lənkəran\n2. Qanıx-Əyriçay\n3. Qarabağ\n4. Şamaxı\n5. Qazax-Qarabağ\n6. Samur-Dəvəçi",
    "opts": [
     "1, 2, 3",
     "1, 5, 6",
     "1, 3, 4",
     "2, 4, 6",
     "4, 5, 6"
    ],
    "ans": 2,
    "img": "https://img.cografiya.org/miq2/s44.png"
   },
   {
    "q": "Eyler-Venn diaqramına əsasən uyğunluğu müəyyən edin.\n1. Soyuq və dağ-tundra iqlim tipi yayılmışdır.\n2. Ərazisində dağ buzlaqları formalaşmışdır.\n3. Dağ meşələri geniş yayılmışdır.\n4. Çayları əsasən cənub və cənub-qərb istiqamətində axırlar.\n5. Ərazisində Mezozoy erasının süxurları mövcuddur.\n6. Azərbaycan ərazisində ən qədim süxurlar buradadır.",
    "opts": [
     "I – 3, 5; II – 2; III – 4; IV – 1, 6",
     "I – 1, 3; II – 6; III – 2; IV – 4, 5",
     "I – 2, 4; II – 1, 5; III – 3; IV – 6",
     "I – 3; II – 6; III – 2, 4; IV – 1, 5",
     "I – 1; II – 2, 4; III – 5; IV – 3, 6"
    ],
    "ans": 3,
    "img": "https://img.cografiya.org/miq2/s45.png"
   },
   {
    "q": "İki yarımkürədə yerləşən materiklərin oxşar xüsusiyyətləri:\n1. Subtropik iqlim qurşağında bərabər rütubətli iqlim tipi formalaşır.\n2. Dağ silsilələri Sakit okeanın iqlimə təsirini azaldır.\n3. Şimala doğru havanın orta illik temperaturu azalır.\n4. Ekvatorial iqlim qurşağı yoxdur.\n5. Şərq sahillərindən isti okean cərəyanı keçir.\n6. Mülayim iqlim qurşağı daha geniş sahə tutur.",
    "opts": [
     "1, 3, 4",
     "1, 3, 6",
     "2, 5, 6",
     "2, 3, 6",
     "2, 4, 5"
    ],
    "ans": 4
   },
   {
    "q": "Dəniz nəqliyyatının beynəlxalq daşımalarda digər nəqliyyat növləri ilə rəqabət apara bilməsinin səbəbləri:\n1. Daşıma xərclərinin daha az olması\n2. Sürətinin yüksək olması\n3. Digər nəqliyyat növlərində ETİ-nin nailiyyətlərinin zəif tətbiq edilməsi\n4. Yükgötürmə qabiliyyətinin yüksək olması\n5. Qitələrarası yükdaşımalara tələbatın artması\n6. Gəmi istehsalının çox ucuz başa gəlməsi",
    "opts": [
     "1, 2, 5",
     "1, 4, 5",
     "2, 4, 6",
     "1, 3, 6",
     "3, 4, 5"
    ],
    "ans": 1
   },
   {
    "q": "Verilmiş fikirlərin aid olduğu faydalı qazıntı üçün doğru xüsusiyyətləri müəyyən edin.\n– İdxalçıları Yaponiya, Braziliya, Qərbi Avropadır.\n– İxracatçıları Avstraliya, ABŞ, CAR-dır.\n– Yandırılarkən 1 kq-ın verdiyi istilik 7000 kkal-yə bərabərdir.\n1. Paleozoy erasında formalaşmışdır.\n2. Respublikamızda zəngin ehtiyatları mövcuddur.\n3. Maqmatik mənşəli süxurlarda əmələ gəlir.\n4. Dünyada ən çox ixrac olunan yanacaq növüdür.\n5. Şərti yanacaq vahidi kimi qəbul edilir.\n6. Üzvi mənşəli çökmə süxurdur.",
    "opts": [
     "1, 4, 5",
     "1, 3, 4",
     "2, 3, 4",
     "1, 5, 6",
     "2, 5, 6"
    ],
    "ans": 3
   },
   {
    "q": "İki xarici ölkə ilə həmsərhəd olan inzibati rayonlar:",
    "opts": [
     "Culfa, Qazax, Qəbələ",
     "Ordubad, Balakən, Zaqatala",
     "Zəngilan, Qusar, Şəmkir",
     "Şəki, Gədəbəy, Şərur",
     "Tovuz, Şəki, Zəngilan"
    ],
    "ans": 1
   },
   {
    "q": "Dünyada zeytun və üzüm yığımına görə fərqlənən ölkələr:",
    "opts": [
     "Misir, İrlandiya, İspaniya",
     "Polşa, Mərakeş, Türkiyə",
     "İtaliya, İspaniya, Fransa",
     "Tunis, Macarıstan, Kipr",
     "Əlcəzair, Azərbaycan, Finlandiya"
    ],
    "ans": 2
   },
   {
    "q": "Uyğunluğu müəyyən edin.\nGöllərin mənşəyi:\n1. Relikt\n2. Axmaz\n3. Uçqun\nGöllər:\na. Batabat\nb. Böyükşor\nc. Ağgöl\nd. Maralgöl\ne. Böyük Alagöl",
    "opts": [
     "1 – c; 2 – e; 3 – b",
     "1 – b; 2 – c; 3 – a",
     "1 – b; 2 – a; 3 – c",
     "1 – a; 2 – d; 3 – e",
     "1 – a; 2 – b; 3 – d"
    ],
    "ans": 1
   },
   {
    "q": "Xəzər dənizinin orta duzluluğu 11‰ olan 2 t suyundan alınan duzun miqdarı ilə Dünya okeanının orta duzluluğa malik 2 ton suyundan alınan duzun miqdarı arasındakı fərqi hesablayın (kq-la).",
    "opts": [
     "35",
     "48",
     "39",
     "13",
     "50"
    ],
    "ans": 1
   }
  ]
 },
 "ksq6-9": {
  "id": "ksq6-9",
  "code": "KSQ 9",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif: KSQ 9",
  "level": "Orta",
  "icon": "📗",
  "desc": "Ölkələrin coğrafi mövqeyi, əhali, irqlər və dinlər.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "questions": [
   {
    "q": "Yarımadada yerləşən ölkəni tapın.",
    "opts": [
     "Tailand",
     "Çin",
     "B. Britaniya",
     "Qazaxıstan"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "İki materikdə yerləşən ölkələr.",
    "opts": [
     "Rusiya, Qazaxıstan",
     "Misir, Panama",
     "Türkiyə, Qazaxıstan",
     "Azərbaycan, Türkmənistan"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Adada yerləşən ölkələri müəyyən edin.",
    "opts": [
     "Yaponiya, S. Ərəbistanı",
     "Koreya, Hindistan",
     "Filippin, İslandiya",
     "Madaqaskar, Türkiyə"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Mikro dövlətləri seçin.",
    "opts": [
     "Vatikan, İran",
     "Fransa, San-Marino",
     "Maldiv, Yəmən",
     "Monako, Andorra"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Müvafiq olaraq Avropoid və Monqoloid irqinə mənsub xalqların yaşadığı ərazi.",
    "opts": [
     "Şimali Afrika, Mərkəzi Asiya",
     "Şərqi Asiya, Okeaniya",
     "Şimali Amerika, Avstraliya",
     "Yeni Zelandiya, Cənubi Asiya"
    ],
    "ans": 0,
    "pts": 10
   },
   {
    "q": "Naxçıvan MR-nın Ermənistanla sərhədi hansı təbii obyektlərdən keçir?",
    "opts": [
     "Sudur silsiləsi, Qabırrı çayı",
     "Şərqi Göyçə, Candargöl",
     "Araz çayı, Bolqarçay",
     "Dərələyəz, Zəngəzur"
    ],
    "ans": 3,
    "pts": 10
   },
   {
    "q": "Yerli dinlərə sitayiş edən ölkələri seçin.\n1 - İsrail, 2 - Türkiyə, 3 - Albaniya, 4 - Nepal, 5 - Yaponiya, 6 - Vatikan.",
    "opts": [
     "3, 5, 6",
     "1, 4, 5",
     "2, 4, 6",
     "1, 2, 6"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "Təbii artım göstəricisi müvafiq olaraq yüksək, orta və aşağı olan ölkələr.",
    "opts": [
     "Misir, İtaliya, Rusiya",
     "Keniya, Türkiyə, Almaniya",
     "Çin, Braziliya, Avstriya",
     "Fransa, Efiopiya, ABŞ"
    ],
    "ans": 1,
    "pts": 15
   },
   {
    "q": "Küveyt və Oman üçün ümumi olan xüsusiyyət.",
    "opts": [
     "Cırtdan dövlətlərdir",
     "Böyük əraziyə sahibdirlər",
     "Neft ixrac edirlər",
     "Temperatur il boyu aşağıdır"
    ],
    "ans": 2,
    "pts": 15
   },
   {
    "q": "İqtisadi-coğrafi mövqe nəyi ifadə edir?",
    "opts": [
     "Ərazinin ekvatora və başlanğıc meridiana görə yerləşməsini",
     "Ərazinin iqtisadi əhəmiyyətli obyektlərə görə yerləşməsini",
     "Ərazinin relyefinin və faydalı qazıntılarının xüsusiyyətlərini",
     "Ərazinin əhalisinin sayını və milli tərkibini"
    ],
    "ans": 1,
    "exp": "İqtisadi-coğrafi mövqe ərazinin nəqliyyat yollarına, bazarlara, xammal mənbələrinə və sənaye mərkəzlərinə görə yerləşməsidir.",
    "pts": 20
   }
  ],
  "grade": 6
 },
 "ksq7-bolme1": {
  "id": "ksq7-bolme1",
  "code": "KSQ 1",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "7-ci sinif: KSQ, 1-ci bölmə",
  "level": "Qarışıq",
  "icon": "📗",
  "desc": "Coğrafi mövqe (1–5 asan, 6–11 orta, 12–16 çətin).",
  "pass": 50,
  "time": 2700,
  "shuffle": false,
  "grade": 7,
  "num": 1,
  "questions": [
   {
    "q": "Obyektin coğrafi koordinatlarla ifadə olunan dəqiq yeri necə adlanır?",
    "opts": [
     "Nisbi mövqe",
     "Siyasi mövqe",
     "İqtisadi mövqe",
     "Mütləq mövqe"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Azərbaycan hansı regionda yerləşir?",
    "opts": [
     "Skandinaviya",
     "Mərkəzi Amerika",
     "Cənubi Qafqaz",
     "Balkan"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Azərbaycanın şərq tərəfi hansı su hövzəsi ilə əhatə olunur?",
    "opts": [
     "Aral gölü",
     "Aralıq dənizi",
     "Qara dəniz",
     "Xəzər dənizi"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "GPS (QMS) sistemində Yer səthinə siqnal göndərən nədir?",
    "opts": [
     "Seysmoqraflar",
     "Süni peyklər",
     "Barometrlər",
     "Meteoroloji qutular"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "CİS nə deməkdir?",
    "opts": [
     "Coğrafi İqlim Stansiyası",
     "Coğrafi İnformasiya Sistemləri",
     "Ciddi İzləmə Siqnalı",
     "Cənubi İqtisadi Sahə"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Aşağıdakılardan hansı nisbi mövqeyə aid nümunədir?",
    "opts": [
     "Bakının koordinatlarının dərəcə ilə göstərilməsi",
     "Obyektin coğrafi enliyinin təyin edilməsi",
     "Obyektin coğrafi uzunluğunun təyin edilməsi",
     "Rotterdamın Şimal dənizi sahilində yerləşməsi"
    ],
    "ans": 3,
    "pts": 6
   },
   {
    "q": "6-lı şəbəkə koordinat sisteminin 4-lü sistemdən üstünlüyü nədir?",
    "opts": [
     "Obyektin kvadrat daxilindəki yerini daha dəqiq göstərir",
     "Yalnız dövlət sərhədlərini göstərir",
     "Miqyasdan istifadəni aradan qaldırır",
     "Daha böyük ərazini əhatə edir"
    ],
    "ans": 0,
    "pts": 6
   },
   {
    "q": "Azərbaycanın hansı dövlətlə quru sərhədi ən uzundur?",
    "opts": [
     "Gürcüstan",
     "Ermənistan",
     "Türkiyə",
     "Rusiya"
    ],
    "ans": 1,
    "pts": 6
   },
   {
    "q": "CİS-in əsas elementlərinə aid olmayan hansıdır?",
    "opts": [
     "Faydalı qazıntı yataqları",
     "Proqram təminatı",
     "Coğrafi məlumatlar",
     "Mütəxəssislər"
    ],
    "ans": 0,
    "pts": 6
   },
   {
    "q": "Sinqapurun coğrafi mövqeyi ilə bağlı düzgün fikir hansıdır?",
    "opts": [
     "Heç bir ölkə ilə quru sərhədi yoxdur",
     "Cənubi Amerikada yerləşir",
     "Okeana çıxışı olmayan ölkədir",
     "Materikin daxili hissəsində yerləşir"
    ],
    "ans": 0,
    "pts": 6
   },
   {
    "q": "Xəzər dənizinə çıxış Azərbaycana hansı üstünlüyü verir?",
    "opts": [
     "Quru sərhədlərinin sayının artması",
     "Ticarət və nəqliyyat əlaqələrinin genişlənməsi",
     "Okean sahilində fyordların yaranması",
     "Vulkanik təhlükənin yox olması"
    ],
    "ans": 1,
    "pts": 6
   },
   {
    "q": "Ölkənin fiziki-coğrafi və iqtisadi-coğrafi mövqeyi haqqında hansı fikir doğrudur?",
    "opts": [
     "İqtisadi-coğrafi mövqe fiziki-coğrafi mövqedən daha sürətlə dəyişə bilər",
     "İqtisadi-coğrafi mövqe heç vaxt dəyişmir",
     "Fiziki-coğrafi mövqe hər il dəyişir",
     "Hər ikisi yalnız enliklə müəyyən olunur"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "4-lü şəbəkədə koordinatı \"2851\" olan məktəb haqqında nə demək olar?",
    "opts": [
     "Onun coğrafi enliyi 28°, uzunluğu 51°-dir",
     "Məktəbə qədər məsafə 2851 metrdir",
     "Onun dənizdən hündürlüyü 2851 metrdir",
     "Onun yerləşdiyi kvadrat müəyyən edilir"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Limanda gəmilərin toqquşmasının qarşısını almaq üçün CİS xəritəsində ən vacib lay hansıdır?",
    "opts": [
     "Kənd təsərrüfatı sahələri",
     "Torpaq tipləri",
     "Gəmilərin hərəkət marşrutları",
     "Əhalinin yaş tərkibi"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Azərbaycan 38°-42° şimal enlikləri və 44°-51° şərq uzunluqları arasındadır. Hansı nöqtə bu çərçivəyə daxildir?",
    "opts": [
     "40° c.e., 49° ş.u.",
     "49° şm.e., 40° ş.u.",
     "40° şm.e., 49° ş.u.",
     "36° şm.e., 49° ş.u."
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Aşağıdakı ərazilərdən hansının mövqeyi ticarət üçün ən əlverişlidir?",
    "opts": [
     "Buzla örtülü qütb adası",
     "Okeandan uzaqda yerləşən yüksək dağlıq ölkə",
     "Beynəlxalq dəniz yollarının kəsişməsində yerləşən sahil ölkəsi",
     "Nəqliyyat yolu olmayan səhra ərazisi"
    ],
    "ans": 2,
    "pts": 8
   }
  ]
 },
 "ksq7-bolme2": {
  "id": "ksq7-bolme2",
  "code": "KSQ 2",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "7-ci sinif: KSQ, 2-ci bölmə",
  "level": "Qarışıq",
  "icon": "📗",
  "desc": "Yerin daxili prosesləri (1–5 asan, 6–11 orta, 12–16 çətin).",
  "pass": 50,
  "time": 2700,
  "shuffle": false,
  "grade": 7,
  "num": 2,
  "questions": [
   {
    "q": "Yerin mərkəzində hansı təbəqə yerləşir?",
    "opts": [
     "Mantiya",
     "Yer qabığı",
     "Astenosfer",
     "Nüvə"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Yer səthinə çıxan və qazlarını itirən maqma necə adlanır?",
    "opts": [
     "Gil",
     "Qum",
     "Kül",
     "Lava"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Litosferin dərin çatlarla ayrılan iri parçaları necə adlanır?",
    "opts": [
     "Litosfer tavaları",
     "Dağ aşırımları",
     "Seysmik dalğalar",
     "Okean novları"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Zəlzələ zamanı Yerin daxilində təkanların başladığı yer necə adlanır?",
    "opts": [
     "Hiposentr",
     "Rift",
     "Krater",
     "Episentr"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Qədim vahid materik necə adlanır?",
    "opts": [
     "Pangeya",
     "Qondvana",
     "Tetis",
     "Pantalas"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Okean tipli Yer qabığının kontinent tipli Yer qabığından fərqi nədir?",
    "opts": [
     "Dağların altında yerləşir",
     "Daha nazikdir, qalınlığı 5-10 km-dir",
     "Yalnız maye maddələrdən ibarətdir",
     "Daha qalındır, qalınlığı 70 km-dir"
    ],
    "ans": 1,
    "pts": 6
   },
   {
    "q": "Palçıq vulkanlarının ətrafında daha çox hansı ehtiyatlara rast gəlinir?",
    "opts": [
     "Boksit və dəmir",
     "Qızıl və almaz",
     "Neft və təbii qaz",
     "Daş kömür və torf"
    ],
    "ans": 2,
    "pts": 6
   },
   {
    "q": "Qeyzerlərin yaranma səbəbi nədir?",
    "opts": [
     "Buzlaqların əriməsi",
     "Maqmanın yeraltı suları qızdırması",
     "Yağış suyunun çaylarda toplanması",
     "Küləyin süxurları aşındırması"
    ],
    "ans": 1,
    "pts": 6
   },
   {
    "q": "Son püskürməsi bir neçə əsr əvvəl olmuş, lakin maqma ocağı qalan vulkan necə adlanır?",
    "opts": [
     "Sönmüş vulkan",
     "Yatmış vulkan",
     "Aktiv vulkan",
     "Palçıq vulkanı"
    ],
    "ans": 1,
    "pts": 6
   },
   {
    "q": "P və S dalğaları ilə bağlı düzgün fikir hansıdır?",
    "opts": [
     "S dalğaları daha sürətlidir, P dalğaları suda yayılmır",
     "Hər iki dalğa yalnız Yer səthində yaranır",
     "P dalğaları daha sürətlidir, S dalğaları suda yayılmır",
     "Hər iki dalğa eyni sürətlə yayılır"
    ],
    "ans": 2,
    "pts": 6
   },
   {
    "q": "Göygöl hansı hadisə nəticəsində yaranmışdır?",
    "opts": [
     "1902-ci il Şamaxı zəlzələsi",
     "1139-cu il Gəncə zəlzələsi zamanı Kəpəz dağının uçması",
     "2000-ci il Bakı zəlzələsi",
     "Sualtı palçıq vulkanının püskürməsi"
    ],
    "ans": 1,
    "pts": 6
   },
   {
    "q": "Temperatur hər 33 m-də 1°C artırsa, 3300 m dərinlikdə temperatur səthdəkindən neçə dərəcə yüksək olar?",
    "opts": [
     "33°C",
     "10°C",
     "330°C",
     "100°C"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "İslandiyada vulkan və qeyzerlərin çox olmasını nə ilə izah etmək olar?",
    "opts": [
     "Litosfer tavalarının sərhədində yerləşməsi ilə",
     "Yağıntının bol olması ilə",
     "Qədim platformanın mərkəzində olması ilə",
     "Ekvatora yaxınlığı ilə"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Okean və kontinent tavaları toqquşduqda okeanda nə yaranır?",
    "opts": [
     "Geniş şelf düzənliyi",
     "Sakit dib düzənliyi",
     "Dərin okean çökəkliyi (nov)",
     "Orta okean silsiləsi"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Sunami açıq okeandan sahilə yaxınlaşdıqda necə dəyişir?",
    "opts": [
     "Sürəti və hündürlüyü artır",
     "Sürəti artır, hündürlüyü azalır",
     "Heç bir dəyişiklik olmur",
     "Sürəti azalır, hündürlüyü artır"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Eyni gücdə iki zəlzələdən hansı episentrdə daha çox dağıntı törədər?",
    "opts": [
     "Hər ikisi həmişə eyni dağıntı törədər",
     "Episentri okeanın ortasında olan",
     "Hiposentri səthə yaxın olan",
     "Hiposentri çox dərində olan"
    ],
    "ans": 2,
    "pts": 8
   }
  ]
 },
 "ksq7-bolme3": {
  "id": "ksq7-bolme3",
  "code": "KSQ 3",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "7-ci sinif: KSQ, 3-cü bölmə",
  "level": "Qarışıq",
  "icon": "📗",
  "desc": "Yer səthinin quruluşu (1–5 asan, 6–11 orta, 12–16 çətin).",
  "pass": 50,
  "time": 2700,
  "shuffle": false,
  "grade": 7,
  "num": 3,
  "questions": [
   {
    "q": "Yer səthindəki nahamarlıqların cəmi necə adlanır?",
    "opts": [
     "Relyef",
     "Litosfer",
     "İqlim",
     "Miqyas"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Mütləq hündürlük haradan hesablanır?",
    "opts": [
     "Ən yaxın çaydan",
     "Dağın ətəyindən",
     "Okean (dəniz) səviyyəsindən",
     "Yaşayış məntəqəsindən"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Hündürlüyü 2500 m-dən çox olan dağlar hansı qrupa aiddir?",
    "opts": [
     "Hündür dağlar",
     "Alçaq dağlar",
     "Təpələr",
     "Orta dağlar"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Aşağıdakılardan hansı düzənliyin hündürlüyünə görə növüdür?",
    "opts": [
     "Krater",
     "Silsilə",
     "Aşırım",
     "Ovalıq"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Yer səthində neçə okean ayırd edilir?",
    "opts": [
     "4",
     "5",
     "7",
     "3"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Relyef formalarından hansı planetar formaya aiddir?",
    "opts": [
     "Çay dərəsi",
     "Dağ yamacındakı çökəklik",
     "Mağara",
     "Qitələr"
    ],
    "ans": 3,
    "pts": 6
   },
   {
    "q": "Aşınmış süxurların çökək ərazilərdə toplanması prosesi necə adlanır?",
    "opts": [
     "Püskürmə",
     "Akkumulyasiya",
     "Eroziya",
     "Denudasiya"
    ],
    "ans": 1,
    "pts": 6
   },
   {
    "q": "Xarici qüvvələrin aşındırdığı dağların yerində qalan relyef forması necə adlanır?",
    "opts": [
     "Cavan dağlar",
     "Şahid dağlar",
     "Sualtı silsilələr",
     "Vulkan konusları"
    ],
    "ans": 1,
    "pts": 6
   },
   {
    "q": "Orta okean silsilələri harada yaranır?",
    "opts": [
     "Litosfer tavalarının toqquşma zonasında",
     "Qədim platformanın mərkəzində",
     "Çay mənsəblərində",
     "Litosfer tavalarının ayrılma zonasında"
    ],
    "ans": 3,
    "pts": 6
   },
   {
    "q": "Azərbaycanın relyefi əsasən hansı tavaların toqquşması nəticəsində formalaşmışdır?",
    "opts": [
     "Ərəbistan və Avrasiya",
     "Afrika və Cənubi Amerika",
     "Hind və Antarktida",
     "Sakit okean və Naska"
    ],
    "ans": 0,
    "pts": 6
   },
   {
    "q": "Azərbaycanda Qapıcıq zirvəsi hansı dağlarda yerləşir?",
    "opts": [
     "Talış",
     "Kiçik Qafqaz",
     "Bozdağ",
     "Böyük Qafqaz"
    ],
    "ans": 1,
    "pts": 6
   },
   {
    "q": "Qitə və ən hündür nöqtə uyğunluğunda səhv olan hansıdır?",
    "opts": [
     "Şimali Amerika - Denali",
     "Antarktida - Vinson massivi",
     "Afrika - Akonkaqua",
     "Avrasiya - Comolunqma"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Dağın ətəyi dəniz səviyyəsindən 600 m, zirvəsi isə 2100 m yüksəkdədir. Nisbi və mütləq hündürlüyü müəyyən edin.",
    "opts": [
     "Nisbi 2700 m, mütləq 600 m",
     "Nisbi 600 m, mütləq 2700 m",
     "Nisbi 1500 m, mütləq 2100 m",
     "Nisbi 2100 m, mütləq 1500 m"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Yer səthi 510 mln km², quru isə 149 mln km²-dir. Suyun sahəsi nə qədərdir?",
    "opts": [
     "261 mln km²",
     "659 mln km²",
     "349 mln km²",
     "361 mln km²"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Tyan-Şan qədim dağ olsa da, hündürdür. Bunun səbəbi nədir?",
    "opts": [
     "Tektonik hərəkətlərlə yenidən qalxması",
     "Buzlaqların onu yüksəltməsi",
     "Vulkan külü ilə örtülməsi",
     "Heç vaxt aşınmaya məruz qalmaması"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Okean dibində sahildən dərinliyə doğru düzgün ardıcıllıq hansıdır?",
    "opts": [
     "Kontinent yamacı - şelf - abissal düzənlik",
     "Abissal düzənlik - şelf - kontinent yamacı",
     "Şelf - kontinent yamacı - abissal düzənlik",
     "Şelf - abissal düzənlik - kontinent yamacı"
    ],
    "ans": 2,
    "pts": 8
   }
  ]
 },
 "ksq7-bolme4": {
  "id": "ksq7-bolme4",
  "code": "KSQ 4",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "7-ci sinif: KSQ, 4-cü bölmə",
  "level": "Qarışıq",
  "icon": "📗",
  "desc": "Hava şəraiti (1–5 asan, 6–11 orta, 12–16 çətin).",
  "pass": 50,
  "time": 2700,
  "shuffle": false,
  "grade": 7,
  "num": 4,
  "questions": [
   {
    "q": "Havanın temperaturu hansı cihazla ölçülür?",
    "opts": [
     "Barometr",
     "Flüger",
     "Hiqrometr",
     "Termometr"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Atmosfer təzyiqini ölçən cihaz hansıdır?",
    "opts": [
     "Termometr",
     "Anemometr",
     "Yağışölçən",
     "Barometr"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Havanın üfüqi istiqamətdə yerdəyişməsi necə adlanır?",
    "opts": [
     "Buxarlanma",
     "Külək",
     "Rütubət",
     "Kondensasiya"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Havada olan su buxarının miqdarı ilə bağlı göstərici necə adlanır?",
    "opts": [
     "Təzyiq",
     "Rütubətlilik",
     "İzoterm",
     "Buludluluq"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Aşağıdakılardan hansı buluddan düşməyən yağıntıdır?",
    "opts": [
     "Qar",
     "Dolu",
     "Yağış",
     "Şeh"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Küləyin əsmə istiqaməti hansıdır?",
    "opts": [
     "Həmişə cənubdan şimala",
     "Alçaq təzyiqdən yüksək təzyiqə",
     "Yüksək təzyiqdən alçaq təzyiqə",
     "Həmişə şərqdən qərbə"
    ],
    "ans": 2,
    "pts": 6
   },
   {
    "q": "Eyni temperatura malik nöqtələri birləşdirən xətlər necə adlanır?",
    "opts": [
     "Horizontallar",
     "Meridianlar",
     "İzotermlər",
     "İzobatlar"
    ],
    "ans": 2,
    "pts": 6
   },
   {
    "q": "Sahildə gündüz və gecə istiqamətini dəyişən yerli külək hansıdır?",
    "opts": [
     "Briz",
     "Passat",
     "Musson",
     "Tornado"
    ],
    "ans": 0,
    "pts": 6
   },
   {
    "q": "\"Külək gülü\" diaqramı nəyi göstərir?",
    "opts": [
     "Havanın nisbi rütubətini",
     "Müəyyən dövrdə küləklərin istiqamət üzrə təkrarlanmasını",
     "Buludların hündürlüyünü",
     "Yağıntının illik miqdarını"
    ],
    "ans": 1,
    "pts": 6
   },
   {
    "q": "Günün ən aşağı temperaturu açıq havada adətən nə vaxt müşahidə olunur?",
    "opts": [
     "Günəş batan anda",
     "Günəş çıxmazdan az əvvəl",
     "Günortadan 2-3 saat sonra",
     "Gecə saat 22-də"
    ],
    "ans": 1,
    "pts": 6
   },
   {
    "q": "Azərbaycanda ən az yağıntı hansı ərazidə düşür?",
    "opts": [
     "Böyük Qafqazın yüksək dağlığı",
     "Talış dağlarının ətəkləri",
     "Lənkəran ovalığı",
     "Abşeron yarımadası və Qobustanın cənub-şərqi"
    ],
    "ans": 3,
    "pts": 6
   },
   {
    "q": "Dağın ətəyində temperatur 24°C-dir. 3000 m yüksəklikdə temperatur təxminən neçə olar?",
    "opts": [
     "-6°C",
     "18°C",
     "6°C",
     "21°C"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Saat 06, 09, 12, 15, 18, 21, 00 və 03-də temperatur 5, 9, 15, 22, 18, 15, 12, 8°C olmuşdur. Orta sutkalıq temperatur neçədir?",
    "opts": [
     "17°C",
     "11°C",
     "13°C",
     "15°C"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Havanın 1 m³-də 8,5 q su buxarı var, həmin temperaturda maksimum miqdar 17 q-dır. Nisbi rütubət neçə faizdir?",
    "opts": [
     "50 %",
     "85 %",
     "17 %",
     "200 %"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Su buxarının miqdarı dəyişmədən havanın temperaturu artarsa, nisbi rütubət necə dəyişər?",
    "opts": [
     "Azalar",
     "Mütləq 100 % olar",
     "Dəyişməz",
     "Artar"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Dağı aşıb küləktutmayan yamacla enən hava necə olur?",
    "opts": [
     "İsti və quru",
     "Soyuq və rütubətli",
     "Soyuq və buludlu",
     "İsti və rütubətli"
    ],
    "ans": 0,
    "pts": 8
   }
  ]
 },
 "ksq7-bolme5": {
  "id": "ksq7-bolme5",
  "code": "KSQ 5",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "7-ci sinif: KSQ, 5-ci bölmə",
  "level": "Qarışıq",
  "icon": "📗",
  "desc": "İqlim (1–5 asan, 6–11 orta, 12–16 çətin).",
  "pass": 50,
  "time": 2700,
  "shuffle": false,
  "grade": 7,
  "num": 5,
  "questions": [
   {
    "q": "Hava göstəricilərinin çoxillik təkrarlanan rejimi necə adlanır?",
    "opts": [
     "Hava proqnozu",
     "Hava şəraiti",
     "Hava kütləsi",
     "İqlim"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "İqlimi formalaşdıran ən mühüm amil hansıdır?",
    "opts": [
     "Dövlət sərhədi",
     "Coğrafi enlik",
     "Əhalinin sayı",
     "Coğrafi uzunluq"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "V.Köppen təsnifatına görə neçə əsas iqlim qurşağı var?",
    "opts": [
     "7",
     "12",
     "5",
     "3"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Ən soyuq və sərt iqlim qurşağı hansıdır?",
    "opts": [
     "Qütb",
     "Tropik",
     "Mülayim",
     "Quraq"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Azərbaycanda ərazinin təxminən yarısını hansı iqlim tipi tutur?",
    "opts": [
     "Soyuq",
     "Mülayim isti",
     "Yarımsəhra və quru çöl",
     "Dağ-tundra"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "İlboyu yüksək temperatur və bol yağıntı hansı qurşağa xasdır?",
    "opts": [
     "Tropik",
     "Quraq",
     "Kontinental",
     "Qütb"
    ],
    "ans": 0,
    "pts": 6
   },
   {
    "q": "Hansı amil iqlimi əmələ gətirən amillərə aid deyil?",
    "opts": [
     "Relyef",
     "Ölkənin inzibati bölgüsü",
     "Hava kütlələri",
     "Okean cərəyanları"
    ],
    "ans": 1,
    "pts": 6
   },
   {
    "q": "Dəniz hava kütlələri kontinental hava kütlələrindən nə ilə fərqlənir?",
    "opts": [
     "Yalnız quru üzərində yaranır",
     "Daha rütubətlidir",
     "Yalnız soyuqdur",
     "Daha qurudur"
    ],
    "ans": 1,
    "pts": 6
   },
   {
    "q": "Yay və qış arasında kəskin temperatur fərqi, uzun sərt qış hansı qurşaq üçün səciyyəvidir?",
    "opts": [
     "Kontinental",
     "Mülayim",
     "Quraq",
     "Tropik"
    ],
    "ans": 0,
    "pts": 6
   },
   {
    "q": "Azərbaycanda 2700 m-dən yüksəkdə hansı iqlim tipi yayılıb?",
    "opts": [
     "Yarımsəhra",
     "Mülayim isti",
     "Dağ-tundra",
     "Quru çöl"
    ],
    "ans": 2,
    "pts": 6
   },
   {
    "q": "Su və quru səthinin qızması barədə düzgün fikir hansıdır?",
    "opts": [
     "Quru gec qızır və gec soyuyur",
     "Su tez qızır və tez soyuyur",
     "Hər ikisi eyni sürətlə qızır",
     "Su gec qızır və gec soyuyur"
    ],
    "ans": 3,
    "pts": 6
   },
   {
    "q": "Oymyakonda havanın çox soyumasında relyefin rolu nədir?",
    "opts": [
     "Dağlar okeandan gələn yumşaq havanın qarşısını kəsir",
     "Vulkanlar Günəş şüalarını tamamilə tutur",
     "Ərazinin dəniz sahilində olması havanı soyudur",
     "Düzənlik isti havanın daxil olmasını sürətləndirir"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "İqlim diaqramında ilboyu temperatur 25-27°C, hər ay yağıntı boldur. Bu hansı qurşaqdır?",
    "opts": [
     "Kontinental",
     "Quraq",
     "Qütb",
     "Tropik"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "İllik yağıntı çox az, buxarlanma yüksək, gecə-gündüz temperatur fərqi kəskindir. Bu hansı qurşaqdır?",
    "opts": [
     "Tropik",
     "Qütb",
     "Quraq",
     "Mülayim"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Böyük Qafqazın şimal-şərqində sahildən Bazardüzüyə qalxdıqca iqlim tiplərinin ardıcıllığı hansıdır?",
    "opts": [
     "Yarımsəhra - soyuq - mülayim isti - dağ-tundra",
     "Yarımsəhra - mülayim isti - soyuq - dağ-tundra",
     "Dağ-tundra - soyuq - mülayim isti - yarımsəhra",
     "Mülayim isti - yarımsəhra - dağ-tundra - soyuq"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Azərbaycanda iqlim tiplərinin müxtəlifliyinin əsas səbəblərindən biri hansıdır?",
    "opts": [
     "Bütün ərazinin eyni hündürlükdə olması",
     "Ölkənin okeanla əhatə olunması",
     "Ölkənin ekvatorda yerləşməsi",
     "Relyefin və hündürlüyün müxtəlifliyi"
    ],
    "ans": 3,
    "pts": 8
   }
  ]
 },
 "ksq7-bolme6": {
  "id": "ksq7-bolme6",
  "code": "KSQ 6",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "7-ci sinif: KSQ, 6-cı bölmə",
  "level": "Qarışıq",
  "icon": "📗",
  "desc": "Mağaradan göydələnə (1–5 asan, 6–11 orta, 12–16 çətin).",
  "pass": 50,
  "time": 2700,
  "shuffle": false,
  "grade": 7,
  "num": 6,
  "questions": [
   {
    "q": "Əhalinin təbii artımı nədir?",
    "opts": [
     "Ölənlərlə gedənlərin sayının cəmi",
     "Gələnlərlə gedənlərin sayı arasındakı fərq",
     "Doğulanlarla ölənlərin sayı arasındakı fərq",
     "Doğulanlarla gələnlərin sayının cəmi"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Hazırda əhalisinin sayına görə dünyada birinci ölkə hansıdır?",
    "opts": [
     "İndoneziya",
     "Çin",
     "Hindistan",
     "ABŞ"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Azərbaycanda ən qədim yaşayış məskənlərindən biri hansıdır?",
    "opts": [
     "Alov qüllələri",
     "Azıx mağarası",
     "Xırdalan şəhəri",
     "Ağalı kəndi"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Latınca \"urbs\" sözündən yaranan \"urban\" nəyi bildirir?",
    "opts": [
     "Şəhər yaşayış mühitini",
     "Boş əraziləri",
     "Kənd yaşayış mühitini",
     "Dağlıq ərazini"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Azərbaycanda əhalinin siyahıya alınması adətən neçə ildən bir keçirilir?",
    "opts": [
     "25",
     "2",
     "10",
     "50"
    ],
    "ans": 2,
    "pts": 4
   },
   {
    "q": "Dünyada əhali sayı hansı əsrdən daha sürətlə artmağa başlamışdır?",
    "opts": [
     "XVII əsr",
     "XX əsr",
     "XV əsr",
     "XII əsr"
    ],
    "ans": 1,
    "pts": 6
   },
   {
    "q": "Urban və rural arasında keçid təşkil edən yaşayış məntəqəsi hansıdır?",
    "opts": [
     "Qəsəbə",
     "Yaylaq",
     "Paytaxt",
     "Aqlomerasiya"
    ],
    "ans": 0,
    "pts": 6
   },
   {
    "q": "2023-cü ildə UNESCO-nun Dünya irsi siyahısına daxil edilən yüksək dağ kəndi hansıdır?",
    "opts": [
     "Xınalıq",
     "Lahıc",
     "Ağalı",
     "Basqal"
    ],
    "ans": 0,
    "pts": 6
   },
   {
    "q": "Əhali artımının yüksək olduğu ölkələrə nümunə hansıdır?",
    "opts": [
     "Yaponiya",
     "Almaniya",
     "Niger",
     "Litva"
    ],
    "ans": 2,
    "pts": 6
   },
   {
    "q": "Litvada əhalinin azalması hansı problemi yarada bilər?",
    "opts": [
     "Məktəblərin sıxlığının artması",
     "İşsizlərin sayının kəskin artması",
     "Uşaq bağçalarının çatmaması",
     "İşçi qüvvəsinin çatışmazlığı"
    ],
    "ans": 3,
    "pts": 6
   },
   {
    "q": "Azərbaycanda əhalinin sıx məskunlaşması barədə düzgün fikir hansıdır?",
    "opts": [
     "Əhali bütün ərazidə bərabər paylanıb",
     "Şəhərlərdə əhali daha sıx yerləşir",
     "Yüksək dağlıqda əhali ən sıxdır",
     "Kəndlərdə sıxlıq şəhərlərdən yüksəkdir"
    ],
    "ans": 1,
    "pts": 6
   },
   {
    "q": "Rayonda hər 1000 nəfərə 13 doğum və 7 ölüm düşür. Təbii artım neçədir?",
    "opts": [
     "1000 nəfərə 13 nəfər",
     "1000 nəfərə 6 nəfər",
     "1000 nəfərə 20 nəfər",
     "1000 nəfərə 7 nəfər"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Əhalisi 2 mln olan ölkədə il ərzində 40 min doğum, 16 min ölüm olmuşdur. Təbii artım neçə faizdir?",
    "opts": [
     "0,8 %",
     "12 %",
     "2,8 %",
     "1,2 %"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Çində \"bir ailə - bir uşaq\" siyasətinin uzunmüddətli nəticəsi hansıdır?",
    "opts": [
     "Kənd əhalisinin şəhər əhalisindən sürətlə artması",
     "Doğumun iki dəfə çoxalması",
     "Əhali artımının sürətlənməsi",
     "Əhali artımının zəifləməsi və sonradan əhalinin azalması"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Sumqayıtın Corat qəsəbəsi inkişaf edərsə, hansı dəyişiklik ən çox gözlənilər?",
    "opts": [
     "Şəhər tipli həyat tərzinin güclənməsi",
     "Kənd təsərrüfatının yeganə məşğuliyyətə çevrilməsi",
     "Əhalinin tamamilə köçməsi",
     "Sənaye və ticarətin yox olması"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Siyahıyaalma məlumatlarına görə rayonda uşaqların sayı kəskin artıb. İlk növbədə nə planlaşdırılmalıdır?",
    "opts": [
     "Neft emalı zavodu",
     "Pensiyaçılar evi",
     "Dəniz limanı",
     "Bağça və məktəblər"
    ],
    "ans": 3,
    "pts": 8
   }
  ]
 },
 "ksq7-bolme7": {
  "id": "ksq7-bolme7",
  "code": "KSQ 7",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "7-ci sinif: KSQ, 7-ci bölmə",
  "level": "Qarışıq",
  "icon": "📗",
  "desc": "İqtisadi fəaliyyət (1–5 asan, 6–11 orta, 12–16 çətin).",
  "pass": 50,
  "time": 2700,
  "shuffle": false,
  "grade": 7,
  "num": 7,
  "questions": [
   {
    "q": "İqtisadi fəaliyyətin mərhələləri hansılardır?",
    "opts": [
     "Buxarlanma, kondensasiya, yağıntı",
     "İstehsal, daşınma, istehlak",
     "Doğum, ölüm, miqrasiya",
     "Püskürmə, soyuma, aşınma"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Xammal hasilatı və kənd təsərrüfatı hansı sektora aiddir?",
    "opts": [
     "I sektor",
     "IV sektor",
     "II sektor",
     "III sektor"
    ],
    "ans": 0,
    "pts": 4
   },
   {
    "q": "Emaledici sənaye hansı sektora daxildir?",
    "opts": [
     "IV sektor",
     "I sektor",
     "III sektor",
     "II sektor"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Aşağıdakılardan hansı xidmət sektoruna aiddir?",
    "opts": [
     "Neft hasilatı",
     "Turizm",
     "Taxılçılıq",
     "Maşınqayırma"
    ],
    "ans": 1,
    "pts": 4
   },
   {
    "q": "Azərbaycan neçə iqtisadi rayona bölünür?",
    "opts": [
     "10",
     "67",
     "12",
     "14"
    ],
    "ans": 3,
    "pts": 4
   },
   {
    "q": "Elmi tədqiqatlar və informasiya texnologiyaları hansı sektora aiddir?",
    "opts": [
     "II sektor",
     "IV sektor",
     "III sektor",
     "I sektor"
    ],
    "ans": 1,
    "pts": 6
   },
   {
    "q": "Yeni ideyalar əsasında yaradılan və kapital tələb edən layihələr necə adlanır?",
    "opts": [
     "İstehlak",
     "Logistika",
     "Startap",
     "İxrac"
    ],
    "ans": 2,
    "pts": 6
   },
   {
    "q": "Silikon vadisinin formalaşmasında mühüm rol oynayan universitet hansıdır?",
    "opts": [
     "Oksford",
     "Sorbonna",
     "Stenford",
     "Kembric"
    ],
    "ans": 2,
    "pts": 6
   },
   {
    "q": "Azərbaycanda elektrik enerjisinin təxminən 60 %-i hansı şəhərdə istehsal olunur?",
    "opts": [
     "Mingəçevir",
     "Gəncə",
     "Sumqayıt",
     "Şirvan"
    ],
    "ans": 0,
    "pts": 6
   },
   {
    "q": "Ələt Azad İqtisadi Zonasının yaradılmasında məqsəd nədir?",
    "opts": [
     "Xarici kapitalı və innovasiyaları cəlb etmək",
     "Kənd təsərrüfatını ləğv etmək",
     "Xarici ticarəti dayandırmaq",
     "Gömrük rüsumlarını artırmaq"
    ],
    "ans": 0,
    "pts": 6
   },
   {
    "q": "Müalicəvi nefti ilə turistləri cəlb edən şəhər hansıdır?",
    "opts": [
     "Lənkəran",
     "Şəki",
     "İmişli",
     "Naftalan"
    ],
    "ans": 3,
    "pts": 6
   },
   {
    "q": "Çörəyin süfrəyə gəlməsində sektorların düzgün ardıcıllığı hansıdır?",
    "opts": [
     "Taxıl becərmək - un və çörək istehsalı - mağazada satış",
     "Çörək bişirmək - taxıl becərmək - satış",
     "Mağazada satış - taxıl becərmək - un istehsalı",
     "Un istehsalı - mağazada satış - taxıl becərmək"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "İşçi qüvvəsinin çox hissəsi III və IV sektorda çalışan ölkə haqqında nə demək olar?",
    "opts": [
     "Yalnız xammal ixrac edir",
     "Əsasən aqrar ölkədir",
     "İqtisadi inkişaf səviyyəsi yüksəkdir",
     "Sənayesi ümumiyyətlə yoxdur"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Almaniyanın güclü iqtisadiyyatı əsasən nəyə əsaslanır?",
    "opts": [
     "Kənd əhalisinin çoxluğuna",
     "Yüksəkixtisaslı işçi qüvvəsi və ucuz idxal xammalına",
     "Yüksək təbii artıma",
     "Tükənməyən yerli neft ehtiyatlarına"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Uyğunluğu müəyyən edin: 1. Kapital 2. İşçi qüvvəsi 3. Sahibkarlıq; a) fiziki və zehni qabiliyyətli insanlar, b) zavod, maşın, pul vəsaiti, c) istehsal təşkil edib gəlir əldə etmək.",
    "opts": [
     "1-b, 2-c, 3-a",
     "1-c, 2-a, 3-b",
     "1-b, 2-a, 3-c",
     "1-a, 2-b, 3-c"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Sitrus meyvəçiliyi üzrə ixtisaslaşmaq üçün ən əlverişli iqtisadi rayon hansıdır?",
    "opts": [
     "Dağlıq Şirvan",
     "Şərqi Zəngəzur",
     "Abşeron-Xızı",
     "Lənkəran-Astara"
    ],
    "ans": 3,
    "pts": 8
   }
  ]
 },
 "ksq7-1": {
  "id": "ksq7-1",
  "code": "KSQ 1",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "7-ci sinif: KSQ 1",
  "level": "Orta",
  "icon": "📗",
  "desc": "Coğrafi biliklər və böyük coğrafi kəşflər.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "questions": [
   {
    "q": "Uyğunluğu müəyyən edin:\nI. Yeni Dünyadan gətirilənlər\nII. Köhnə Dünyadan aparılanlar\n1. Kinə, 2. Malyariya, 3. Paxla, 4. Banan, 5. Bibər, 6. Arı",
    "opts": [
     "I – 1, 4, 6; II – 2, 3, 5",
     "I – 1, 3, 5; II – 2, 4, 6",
     "I – 1, 5, 6; II – 2, 3, 4",
     "I – 2, 4, 5; II – 1, 3, 6",
     "I – 2, 3, 6; II – 1, 4, 5"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "İlk coğrafi biliklərin yarandığı ölkələr:",
    "opts": [
     "Yunanıstan, Misir",
     "Hindistan, Rusiya",
     "Yaponiya, İspaniya",
     "Çin, Braziliya",
     "Yunanıstan, Avstraliya"
    ],
    "ans": 0,
    "pts": 10
   },
   {
    "q": "Düzgün olan ifadəni müəyyən edin:",
    "opts": [
     "Yeni obyektləri layihələşdirir – bu necə baş verir",
     "İzah edir – müəyyən vaxtdan sonra nə baş verəcək",
     "İdarə edir – nə, harada tikilməli",
     "Təsvir edir – harada nə yerləşir, necə yaşayır, necə inkişaf edir",
     "Proqnoz verir – nail olmaq üçün nə etmək lazımdır"
    ],
    "ans": 3,
    "pts": 10
   },
   {
    "q": "X. Kolumbun səyahətinin məqsədi:",
    "opts": [
     "Hindistana quru yolu axtarmaq",
     "Yeni Dünyanı kəşf etmək",
     "Yerin kürə şəklində olmasını sübut etmək",
     "Hindistana dəniz yolu axtarmaq",
     "Vest-Hind adalarını kəşf etmək"
    ],
    "ans": 3,
    "pts": 10
   },
   {
    "q": "Böyük coğrafi kəşflər dövrünün səyyahları:",
    "opts": [
     "Marko Polo, Piri Rəis",
     "Mahmud Qaşqari, X. Kolumb",
     "F. Magellan, Marko Polo",
     "Piri Rəis, Mahmud Qaşqari",
     "Vasko da Qama, A. Vespuççi"
    ],
    "ans": 4,
    "pts": 10
   },
   {
    "q": "Uyğunluğu müəyyən edin:\nI. Vasko da Qama, II. F. Magellan, III. X. Kolumb\n1. Yeni Dünyanı kəşf etmişdir\n2. İlk dünya səyahətinə çıxmışdır\n3. Hindistana ilk dəniz yolunu kəşf edib",
    "opts": [
     "I-3, II-2, III-1",
     "I-2, II-3, III-1",
     "I-2, II-1, III-3",
     "I-1, II-3, III-2",
     "I-3, II-1, III-2"
    ],
    "ans": 0,
    "pts": 10
   },
   {
    "q": "Xəritədə verilən marşrut xətti hansı səyyaha məxsusdur?",
    "opts": [
     "F. Magellan",
     "V. da Qama",
     "X. Kolumb",
     "A. Tasman",
     "V. Yanson"
    ],
    "ans": 1,
    "pts": 10,
    "img": "https://img.cografiya.org/ksq/g7k1_q7.png"
   },
   {
    "q": "Düzgün olmayan ifadəni müəyyən edin:",
    "opts": [
     "CİS vasitəsilə rəqəmsal xəritələr tərtib edilir",
     "Rezervasiyalar – təbii şəraiti əlverişsiz olan ərazilər",
     "Yeni Dünyadan gətirilmişdir – qarğıdalı, ananas, hindtoyuğu və s.",
     "Köhnə Dünyadan aparılmışdır – kələm, toyuq, soğan və s.",
     "Avstraliyanı kəşf etmişdir – R. Amundsen"
    ],
    "ans": 4,
    "pts": 10
   },
   {
    "q": "Antarktida materikini kəşf etmiş səyyahlar:",
    "opts": [
     "R. Skott və P. Rəis",
     "F. Magellan və X. Kolumb",
     "F. Bellinshauzen və M. Lazarev",
     "R. Amundsen və R. Skott",
     "C. Kuk və A. Tasman"
    ],
    "ans": 2,
    "pts": 10
   },
   {
    "q": "Məntiqi ardıcıllığı müəyyən edin:\n1. Biliklərin toplanması\n2. Tələbat\n3. Elmin inkişafı\n4. Mənimsəmə və öyrənmə",
    "opts": [
     "2, 4, 1, 3",
     "3, 4, 1, 2",
     "2, 1, 4, 3",
     "4, 2, 1, 3",
     "1, 3, 4, 2"
    ],
    "ans": 0,
    "pts": 10
   }
  ],
  "grade": 7
 },
 "ksq7-1-v2": {
  "id": "ksq7-1-v2",
  "code": "KSQ 1 (II)",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "7-ci sinif: KSQ 1 (II)",
  "level": "Orta",
  "icon": "📗",
  "desc": "1-ci tədris vahidi (II variant).",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "questions": [
   {
    "q": "Yer haqqında ilkin biliklərin inkişafında hansı ölkələrin xidmətləri böyük olmuşdur?",
    "opts": [
     "Almaniya, Rusiya, Fransa",
     "Çin, Hindistan, Misir",
     "Yunanıstan, Kanada, Avstraliya",
     "ABŞ, Fransa, İspaniya"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "Hansı sırada yalnız Köhnə Dünya əraziləri verilmişdir?",
    "opts": [
     "Avropa, Asiya, Şimali Afrika",
     "Avropa, Şimali Amerika, Asiya",
     "Cənubi Amerika, Şimali Afrika, Asiya",
     "Şimali Amerika, Cənubi Amerika, Avropa"
    ],
    "ans": 0,
    "pts": 10
   },
   {
    "q": "XV–XVII əsrlərin Böyük coğrafi kəşflər dövrü olduğunu təsdiq edən cüt hansıdır?",
    "opts": [
     "Amundsen – Cənub qütbü, Piri – Şimal qütbü",
     "Marko Polo – Amerika, Kuk – Hindistan",
     "Lazarev – Antarktida, Skott – Cənub qütbü",
     "Kolumb – Amerika, Vasko da Qama – Hindistana dəniz yolu"
    ],
    "ans": 3,
    "pts": 10
   },
   {
    "q": "Hindistana dəniz yolunun kəşfi kimin adı ilə bağlıdır?",
    "opts": [
     "X. Kolumb",
     "F. Magellan",
     "Vasko da Qama",
     "C. Kuk"
    ],
    "ans": 2,
    "pts": 10
   },
   {
    "q": "Coğrafiya elminin vəzifəsi (I) və informasiya mənbəyi (II) hansı sırada düzgün verilib?",
    "opts": [
     "I – xəritə, atlas; II – proqnoz vermək",
     "I – təbiət və cəmiyyəti öyrənmək, proqnoz vermək; II – xəritə, peyk şəkli",
     "I – ədədləri öyrənmək; II – düsturlar",
     "I – dil qaydalarını öyrənmək; II – lüğət"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "X. Kolumbun səyahəti hansı nəticəni verdi?",
    "opts": [
     "Qərbdə yeni torpaqların kəşfi",
     "Yerin kürə formasının sübut edilməsi",
     "Okeanların vahidliyinin təsdiqi",
     "Hindistana dəniz yolunun kəşfi"
    ],
    "ans": 0,
    "pts": 10
   },
   {
    "q": "Avropalıların Amerikaya gəlişinin müsbət (I) və mənfi (II) nəticəsi hansıdır?",
    "opts": [
     "I – yerli əhalinin azalması; II – ticarətin genişlənməsi",
     "I – yeni xəstəliklər; II – yeni bitkilər",
     "I – köləlik; II – at və buğdanın gətirilməsi",
     "I – bitki və heyvan mübadiləsi; II – yerli əhalinin qırılması"
    ],
    "ans": 3,
    "pts": 10
   },
   {
    "q": "Köhnə Dünyadan gətirilənlər (I) və Yeni Dünyadan aparılanlar (II):",
    "opts": [
     "I – kartof, pomidor; II – buğda, at",
     "I – qarğıdalı, kakao; II – toyuq, soğan",
     "I – buğda, at; II – kartof, qarğıdalı",
     "I – tütün, at; II – buğda, kələm"
    ],
    "ans": 2,
    "pts": 10
   },
   {
    "q": "Böyük coğrafi kəşflər dövrünə aid səyyahlar:",
    "opts": [
     "R. Skott, M. Lazarev, X. Kolumb",
     "V. da Qama, F. Magellan, X. Kolumb",
     "C. Kuk, R. Skott, M. Lazarev",
     "F. Magellan, R. Skott, M. Lazarev"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "Antarktidanı kəşf etmiş səyyahlar:",
    "opts": [
     "F. Bellinshauzen və M. Lazarev",
     "R. Skott və P. Rəis",
     "F. Magellan və X. Kolumb",
     "R. Amundsen və R. Skott"
    ],
    "ans": 0,
    "pts": 10
   }
  ],
  "grade": 7
 },
 "ksq7-2": {
  "id": "ksq7-2",
  "code": "KSQ 2",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "7-ci sinif: KSQ 2",
  "level": "Orta",
  "icon": "📗",
  "desc": "Xəritə, plan, coğrafi koordinatlar.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "questions": [
   {
    "q": "Dərəcə toru əsasında məntəqələrin nəyi müəyyən edilir?",
    "opts": [
     "Coğrafi əraziləri",
     "Coğrafi enliyi və uzunluğu",
     "Coğrafi obyektləri",
     "Materiklərin yerləşməsi"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Sidney hansı yarımkürələrdə yerləşir?",
    "opts": [
     "Cənub və Şərq",
     "Şimal və Şərq",
     "Cənub və Qərb",
     "Şimal və Qərb"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Braziliya şəhəri Ekvatora və Qrinviç meridianına görə harada yerləşir?",
    "opts": [
     "Cənubda, şərqdə",
     "Şimalda, qərbdə",
     "Şimalda, şərqdə",
     "Cənubda, qərbdə"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Coğrafi qütbləri birləşdirən yarımçevrələr (I) və Ekvatora paralel çevrələr (II):",
    "opts": [
     "I – paralel; II – meridian",
     "I – horizontal; II – meridian",
     "I – meridian; II – paralel",
     "I – tropik; II – horizontal"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "A məntəqəsi Ekvatordan 6660 km şimaldadır, B isə A-dan 2220 km cənubdadır. A-nın coğrafi enliyi:",
    "opts": [
     "40° şm.e.",
     "60° şm.e.",
     "20° şm.e.",
     "66° şm.e."
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Əlaqəni qurun: 1 sm-də 50 m; 500 m; 500 km.",
    "opts": [
     "1:5 000; 1:50 000; 1:50 000 000",
     "1:50 000; 1:5 000; 1:5 000 000",
     "1:5 000 000; 1:50 000; 1:5 000",
     "1:50 000 000; 1:50 000; 1:5 000"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Bakıdan şərqə və qərbə eyni sürətlə uçan iki təyyarə hansı koordinatda rastlaşar?",
    "opts": [
     "40° şm.e., 50° q.u.",
     "50° şm.e., 130° şq.u.",
     "Rastlaşmazlar",
     "40° şm.e., 130° q.u."
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Okean səviyyəsindən ölçülən hündürlük necə adlanır?",
    "opts": [
     "Nisbi hündürlük",
     "Kəsmə hündürlüyü",
     "Mütləq hündürlük",
     "Horizontal"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Ədədi miqyasları tapın: 1 sm = 250 km və 1 sm = 5 km.",
    "opts": [
     "1:250 000 və 1:5 000",
     "1:25 000 000 və 1:500 000",
     "1:2 500 000 və 1:50 000",
     "1:25 000 və 1:500"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "1:40 000 miqyasında 1 sm neçə metrdir?",
    "opts": [
     "400 m",
     "40 m",
     "4 000 m",
     "40 000 m"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Plan alma neçə üsulla aparılır?",
    "opts": [
     "3",
     "5",
     "7",
     "2"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Planda relyef nəyin köməyi ilə təsvir edilir?",
    "opts": [
     "Mütləq hündürlüyün",
     "Meridianların",
     "Horizontalların",
     "Temperaturun"
    ],
    "ans": 2,
    "pts": 8
   }
  ],
  "grade": 7
 },
 "ksq7-2-v2": {
  "id": "ksq7-2-v2",
  "code": "KSQ 2 (II)",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "7-ci sinif: KSQ 2 (II)",
  "level": "Orta",
  "icon": "📗",
  "desc": "2-ci tədris vahidi (II variant).",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "questions": [
   {
    "q": "Avrasiyanın şimal ucqar nöqtəsi 72° şm.e.-dədir. Şimal qütbünə qədər məsafə:",
    "opts": [
     "7992 km",
     "1998 km",
     "1800 km",
     "2220 km"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "Eyni hündürlüklü nöqtələri birləşdirən əyri xətlər:",
    "opts": [
     "Horizontal",
     "Nisbi hündürlük",
     "Kəsmə hündürlüyü",
     "Bergştrix"
    ],
    "ans": 0,
    "pts": 10
   },
   {
    "q": "Əlaqəni qurun: 1 sm-də 50 km; 500 m; 500 km.",
    "opts": [
     "1:50 000; 1:5 000; 1:500 000",
     "1:50 000 000; 1:50 000; 1:5 000 000",
     "1:500 000; 1:5 000; 1:5 000 000",
     "1:5 000 000; 1:50 000; 1:50 000 000"
    ],
    "ans": 3,
    "pts": 10
   },
   {
    "q": "Planşet və üçayaq birlikdə necə adlanır?",
    "opts": [
     "Marşrut üsulu",
     "Qütb üsulu",
     "Menzula",
     "Nivelir"
    ],
    "ans": 2,
    "pts": 10
   },
   {
    "q": "İki qonşu horizontal arasındakı hündürlük fərqi:",
    "opts": [
     "Horizontal",
     "Kəsmə hündürlüyü",
     "Bergştrix",
     "Mütləq hündürlük"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "40° şm.e.-dən Şimal qütbünə, Ekvatora və 40° c.e.-yə qədər məsafələr:",
    "opts": [
     "5550; 4440; 8880 km",
     "4440; 5550; 8880 km",
     "5550; 4440; 0 km",
     "4000; 4440; 8000 km"
    ],
    "ans": 0,
    "pts": 10
   },
   {
    "q": "Sxemdə A və B nöqtələri arasında dərəcə və məsafə fərqi:",
    "opts": [
     "50°; 5550 km",
     "20°; 2220 km",
     "10°; 1110 km",
     "30°; 3330 km"
    ],
    "ans": 3,
    "pts": 10,
    "img": "https://img.cografiya.org/ksq7/g7k2_ab.png"
   },
   {
    "q": "1:400 000 miqyaslı xəritədə məsafə 3 sm-dir. Həqiqi məsafə:",
    "opts": [
     "120 m",
     "1,2 km",
     "12 km",
     "4 km"
    ],
    "ans": 2,
    "pts": 10
   },
   {
    "q": "Okean səviyyəsindən ölçülən hündürlük:",
    "opts": [
     "Kəsmə hündürlüyü",
     "Mütləq hündürlük",
     "Nisbi hündürlük",
     "Horizontal"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "Bakı (40° şm.e.) ilə Ekvator arasındakı məsafə:",
    "opts": [
     "4440 km",
     "5550 km",
     "4000 km",
     "2000 km"
    ],
    "ans": 0,
    "pts": 10
   }
  ],
  "grade": 7
 },
 "ksq7-3": {
  "id": "ksq7-3",
  "code": "KSQ 3",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "7-ci sinif: KSQ 3",
  "level": "Orta",
  "icon": "📗",
  "desc": "Günəş sistemi, Yerin hərəkəti.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "questions": [
   {
    "q": "Hansı sırada yalnız daxili planetlər verilib?",
    "opts": [
     "Yupiter, Saturn, Uran, Neptun",
     "Merkuri, Venera, Yer, Mars",
     "Venera, Yer, Mars, Yupiter",
     "Merkuri, Saturn, Yer, Uran"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "Bakıda (50° şq.u.) saat 8:00-dır. Tokio (140° şq.u.), Ankara (33° şq.u.), Vaşinqton (70° q.u.):",
    "opts": [
     "14:00; 6:52; 0:00",
     "2:00; 9:08; 16:00",
     "14:00; 9:08; 0:00",
     "12:00; 7:00; 1:00"
    ],
    "ans": 0,
    "pts": 10
   },
   {
    "q": "Yerli vaxt nəyə deyilir?",
    "opts": [
     "Eyni paralel üzərindəki vaxta",
     "Ekvatordan hesablanan vaxta",
     "Qonşu meridianlar arasındakı vaxt fərqinə",
     "Eyni meridian üzərindəki vaxta"
    ],
    "ans": 3,
    "pts": 10
   },
   {
    "q": "Hansı fikir doğrudur?",
    "opts": [
     "Günəş şüaları 30° enliklərdə zenitdə olur",
     "Yer öz oxu ətrafında 365 günə dövr edir",
     "Yer oxunun meyilliyi orbital hərəkət zamanı dəyişmir",
     "22 dekabrda Cənub yarımkürəsində qışdır"
    ],
    "ans": 2,
    "pts": 10
   },
   {
    "q": "Planetlərin Günəş ətrafında hərəkət yolu:",
    "opts": [
     "Ağ yol",
     "Orbit",
     "Kainat",
     "Bürclər"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "Kiçikdən böyüyə düzün: 1) Günəş sistemi 2) Ay 3) Yer 4) Qalaktika 5) Kainat",
    "opts": [
     "2, 3, 1, 4, 5",
     "3, 2, 1, 4, 5",
     "2, 3, 4, 1, 5",
     "5, 4, 1, 3, 2"
    ],
    "ans": 0,
    "pts": 10
   },
   {
    "q": "Günəşdən uzaqlığa görə planetlərin düzgün sırası:",
    "opts": [
     "Venera, Merkuri, Yer, Mars, Yupiter, Saturn, Uran, Neptun",
     "Merkuri, Venera, Yer, Mars, Saturn, Yupiter, Uran, Neptun",
     "Merkuri, Venera, Mars, Yer, Yupiter, Saturn, Neptun, Uran",
     "Merkuri, Venera, Yer, Mars, Yupiter, Saturn, Uran, Neptun"
    ],
    "ans": 3,
    "pts": 10
   },
   {
    "q": "21 martda Günəş şüalarının düşmə bucağı: 30° c.e.; 66,5° şm.e.; 23,5° c.e.; 70° şm.e.",
    "opts": [
     "30°; 66,5°; 23,5°; 70°",
     "60°; 47°; 90°; 43,5°",
     "60°; 23,5°; 66,5°; 20°",
     "83,5°; 23,5°; 43°; 20°"
    ],
    "ans": 2,
    "pts": 10
   },
   {
    "q": "22 iyunda düşmə bucağı: 40° şm.e.; 40° c.e.; 20° c.e.; 20° şm.e.",
    "opts": [
     "50°; 50°; 70°; 70°",
     "73,5°; 26,5°; 46,5°; 86,5°",
     "26,5°; 73,5°; 86,5°; 46,5°",
     "63,5°; 16,5°; 43,5°; 83,5°"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "Yerin öz oxu (I) və Günəş ətrafında (II) hərəkətinin nəticəsi:",
    "opts": [
     "I – gecə-gündüzün əvəzlənməsi; II – fəsillərin əvəzlənməsi",
     "I – fəsillər; II – gecə-gündüz",
     "I – qabarma; II – saat qurşaqları",
     "I – iqlim qurşaqları; II – Koriolis qüvvəsi"
    ],
    "ans": 0,
    "pts": 10
   }
  ],
  "grade": 7
 },
 "ksq7-4": {
  "id": "ksq7-4",
  "code": "KSQ 4",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "7-ci sinif: KSQ 4",
  "level": "Orta",
  "icon": "📗",
  "desc": "Litosfer və relyef.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "questions": [
   {
    "q": "Morfostruktur formaları seçin: 1.Mağara 2.Sıra dağlar 3.Okean novu 4.Moren təpə 5.Vulkan krateri 6.Barxan 7.Orta okean silsiləsi 8.Sirklər",
    "opts": [
     "1, 4, 6, 8",
     "2, 3, 5, 7",
     "1, 2, 3, 4",
     "5, 6, 7, 8"
    ],
    "ans": 1,
    "pts": 12
   },
   {
    "q": "Boşluqları doldurun: canlıların təsiri ilə ...; istidən genişlənmə və soyuqdan sıxılma ilə ...; suda həll olma ilə ... aşınma baş verir.",
    "opts": [
     "bioloji; fiziki; kimyəvi",
     "fiziki; kimyəvi; bioloji",
     "kimyəvi; bioloji; fiziki",
     "bioloji; kimyəvi; fiziki"
    ],
    "ans": 0,
    "pts": 11
   },
   {
    "q": "Xəritədə 1, 3 və 6 rəqəmləri hansı dağlardır?",
    "opts": [
     "Appalaç, And, Alp",
     "Kordilyer, Appalaç, Himalay",
     "And, Kordilyer, Ural",
     "Kordilyer, And, Ural"
    ],
    "ans": 3,
    "pts": 11,
    "img": "https://img.cografiya.org/ksq7/g7k4_map.jpg"
   },
   {
    "q": "Xəritədə 2, 4 və 5 rəqəmləri:",
    "opts": [
     "Kordilyer, Qafqaz, Ural",
     "Appalaç, Qafqaz, Alp",
     "Appalaç, Alp, Skandinaviya",
     "And, Alp, Skandinaviya"
    ],
    "ans": 2,
    "pts": 11,
    "img": "https://img.cografiya.org/ksq7/g7k4_map.jpg"
   },
   {
    "q": "Xəritədə 7, 8 və 9 rəqəmləri:",
    "opts": [
     "Alp, Tyan-Şan, Atlas",
     "Qafqaz, Himalay, Böyük Suayrıcı",
     "Ural, Himalay, Atlas",
     "Qafqaz, Altay, Kordilyer"
    ],
    "ans": 1,
    "pts": 11,
    "img": "https://img.cografiya.org/ksq7/g7k4_map.jpg"
   },
   {
    "q": "Düzgün ifadəni müəyyən edin:",
    "opts": [
     "Filizçayda polimetal yataqları yayılmışdır",
     "Kəlbəcərdə zəngin alunit yataqları var",
     "Qızıl yataqları Abşerondadır",
     "Xörək duzuna Lənkəranda rast gəlinir"
    ],
    "ans": 0,
    "pts": 11
   },
   {
    "q": "Sxemdə 1, 2, 3, 4, 5 hansı formalardır?",
    "opts": [
     "Materik yamacı, şelf, okean novu, ada, okean yatağı",
     "Şelf, okean yatağı, okean novu, vulkan, ada",
     "Okean novu, şelf, okean yatağı, silsilə, sahil ovalığı",
     "Şelf, okean novu, okean yatağı, orta okean silsiləsi, materik yamacı"
    ],
    "ans": 3,
    "pts": 11,
    "img": "https://img.cografiya.org/ksq7/g7k4_ocean.jpg"
   },
   {
    "q": "Akkumulyativ düzənlikləri seçin: 1.Amazon 2.Dekan 3.Missisipi 4.Qərbi Sibir 5.Braziliya 6.Qobi 7.Orta Sibir 8.Xəzəryanı",
    "opts": [
     "2, 5, 6, 7",
     "1, 2, 3, 5",
     "1, 3, 4, 8",
     "4, 6, 7, 8"
    ],
    "ans": 2,
    "pts": 11
   },
   {
    "q": "4466, 3904, 3724, 3616, 2725 m hündürlüklərə uyğun zirvələr:",
    "opts": [
     "Bazardüzü, Gamışdağ, Qapıcıq, Böyük Kirs, Dəlidağ",
     "Bazardüzü, Qapıcıq, Gamışdağ, Dəlidağ, Böyük Kirs",
     "Qapıcıq, Bazardüzü, Dəlidağ, Gamışdağ, Böyük Kirs",
     "Bazardüzü, Dəlidağ, Böyük Kirs, Qapıcıq, Gamışdağ"
    ],
    "ans": 1,
    "pts": 11,
    "img": "https://img.cografiya.org/ksq7/g7k4_peaks.jpg"
   }
  ],
  "grade": 7
 },
 "ksq7-6": {
  "id": "ksq7-6",
  "code": "KSQ 6",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "7-ci sinif: KSQ 6",
  "level": "Orta",
  "icon": "📗",
  "desc": "Hidrosfer.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "questions": [
   {
    "q": "Dünya okeanının hissələrinə aiddir:",
    "opts": [
     "Çay, dəniz, göl",
     "Dəniz, körfəz, boğaz",
     "Bərzəx, kanal, göl",
     "Yeraltı su, boğaz, kanal"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "Səhv fikri müəyyən edin:",
    "opts": [
     "Qrenlandiya, Madaqaskar, Kalimantan vulkanik adalardır",
     "Materik mənşəli adalar tektonik hərəkətlərlə bağlıdır",
     "Mərcan adaları poliplərin qalıqlarından yaranır",
     "Yaxın yerləşən adalar qrupu arxipelaq adlanır"
    ],
    "ans": 0,
    "pts": 10
   },
   {
    "q": "Xəzərə (I), Kürə (II), Araza (III) tökülən çaylar: 1.Qusarçay 2.Astaraçay 3.Həkəri 4.Tərtər 5.Naxçıvançay 6.Oxçuçay 7.Sumqayıtçay",
    "opts": [
     "I – 2,3; II – 1,7; III – 4,5,6",
     "I – 4,7; II – 1,2; III – 3,5,6",
     "I – 1,2,4; II – 7; III – 3,5,6",
     "I – 1,2,7; II – 4; III – 3,5,6"
    ],
    "ans": 3,
    "pts": 10
   },
   {
    "q": "Çay və göllərin əsas çirklənmə mənbələri:",
    "opts": [
     "Yağış, qar və buzlaq suları",
     "Balıqlar, su bitkiləri, plankton",
     "Sənaye, məişət və kənd təsərrüfatı tullantıları",
     "Qabarma, çəkilmə, cərəyanlar"
    ],
    "ans": 2,
    "pts": 10
   },
   {
    "q": "Qruplaşdırmada hansı sıra yalnız Sakit okeana aiddir?",
    "opts": [
     "Madaqaskar, Qırmızı dəniz, Yapon adaları",
     "Filippin dənizi, Berinq dənizi, Yapon adaları, Kolorado çayı",
     "Aralıq dənizi, Amazon, Missisipi",
     "Yenisey, Berinq dənizi, Amazon"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "Amazon çayı hansı materikdədir?",
    "opts": [
     "Cənubi Amerika",
     "Şimali Amerika",
     "Afrika",
     "Avrasiya"
    ],
    "ans": 0,
    "pts": 10
   },
   {
    "q": "Ən dərin (1620 m) şirinsulu göl:",
    "opts": [
     "Tanqanika",
     "Ladoqa",
     "Yuxarı göl",
     "Baykal"
    ],
    "ans": 3,
    "pts": 10
   },
   {
    "q": "Ekvatoru iki dəfə kəsən çay:",
    "opts": [
     "Amazon",
     "Nil",
     "Konqo",
     "Niger"
    ],
    "ans": 2,
    "pts": 10
   },
   {
    "q": "Qraben mənşəli göllər:",
    "opts": [
     "Xəzər, Miçiqan, Viktoriya",
     "Baykal, Tanqanika, Nyasa",
     "Yuxarı göl, Çad, Eyr",
     "Balxaş, Marakaybo, Aral"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "Buzlaq mənşəli göllər:",
    "opts": [
     "Böyük Kölə, Ladoqa, Yuxarı göl",
     "Atabaska, Xəzər, Balxaş",
     "Xəzər, Baykal, Titikaka",
     "Ladoqa, Oneqa, Nyasa"
    ],
    "ans": 0,
    "pts": 10
   }
  ],
  "grade": 7
 },
 "ksq7-7": {
  "id": "ksq7-7",
  "code": "KSQ 7",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "7-ci sinif: KSQ 7",
  "level": "Orta",
  "icon": "📗",
  "desc": "Biosfer və torpaq.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "questions": [
   {
    "q": "Passiv üzən (I), dibdə yaşayan az hərəkətli (II), fəal üzən (III) canlılar:",
    "opts": [
     "bentos, nekton, plankton",
     "plankton, bentos, nekton",
     "nekton, bentos, plankton",
     "plankton, nekton, bentos"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "Torpaqəmələgəlmədə iştirak etməyənlər: 1.İqlim 2.Mars planeti 3.Relyef 4.Ana süxur 5.Neft kəmərləri 6.Canlılar 7.Zaman 8.İnsan 9.Fabriklər",
    "opts": [
     "2, 5, 9",
     "4, 3, 1",
     "6, 8, 9",
     "1, 2, 4"
    ],
    "ans": 0,
    "pts": 10
   },
   {
    "q": "Düzgün olmayan ifadə:",
    "opts": [
     "Qara torpaqlar çöl zonasında geniş yayılıb",
     "Torpaq tipləri Ekvatordan qütblərə doğru dəyişir",
     "Rütubətli ekvatorial meşələrdə qırmızı-sarı ferralit torpaqlar yayılıb",
     "İsti iqlimli ərazilərdə tundra-qleyli torpaqlar yayılıb"
    ],
    "ans": 3,
    "pts": 10
   },
   {
    "q": "Korlanmış torpaqların bərpası:",
    "opts": [
     "Terraslaşma",
     "Kulturologiya",
     "Rekultivasiya",
     "Biosenoz"
    ],
    "ans": 2,
    "pts": 10
   },
   {
    "q": "Başqa ərazilərdə rast gəlinməyən bitkilər:",
    "opts": [
     "Relikt",
     "Endemik",
     "Rəngarəng",
     "Çobanyastığı"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "Lənkəran ovalığı və Talışda daha geniş yayılan torpaq:",
    "opts": [
     "Sarı torpaqlar",
     "Qara və şabalıdı",
     "Boz torpaqlar",
     "Dağ-çəmən"
    ],
    "ans": 0,
    "pts": 10
   },
   {
    "q": "Milli park və qoruqların yaradılmasında məqsəd:",
    "opts": [
     "Təbiətin korlanması",
     "Otlaqların çoxaldılması",
     "Balıqçılığın inkişafı",
     "Təbiətin mühafizəsi"
    ],
    "ans": 3,
    "pts": 10
   },
   {
    "q": "Kür-Araz, Naxçıvan düzənləri, Abşeron-Qobustanda yayılan torpaq:",
    "opts": [
     "Dağ-çəmən",
     "Dağ-meşə",
     "Boz torpaqlar",
     "Sarı torpaqlar"
    ],
    "ans": 2,
    "pts": 10
   },
   {
    "q": "Torpaqları mühafizə tədbirləri:",
    "opts": [
     "Meşələri qırmaq, həddindən artıq otarmaq",
     "Meşəzolağı salmaq, terraslaşdırma, düzgün suvarma",
     "Yamacı yuxarıdan aşağı şumlamaq",
     "Bol-bol kimyəvi gübrə vermək"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "Boz, podzol və ferralit torpaqlara uyğun ölkələr:",
    "opts": [
     "Misir/Liviya; Rusiya/Kanada; Konqo/Braziliya",
     "Konqo/Braziliya; Misir/Liviya; Rusiya/Kanada",
     "Rusiya/Kanada; Konqo/Braziliya; Misir/Liviya",
     "Misir/Liviya; Konqo/Braziliya; Rusiya/Kanada"
    ],
    "ans": 0,
    "pts": 10
   }
  ],
  "grade": 7
 },
 "ksq7-8": {
  "id": "ksq7-8",
  "code": "KSQ 8",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "7-ci sinif: KSQ 8",
  "level": "Orta",
  "icon": "📗",
  "desc": "Əhali və dünyanın siyasi xəritəsi.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "questions": [
   {
    "q": "Regionları uyğunlaşdırın: İtaliya, Braziliya, Hindistan, Nigeriya.",
    "opts": [
     "Latın Amerikası, Qərbi Avropa, Afrika, Cənubi Asiya",
     "Qərbi Avropa, Latın Amerikası, Cənubi Asiya, Afrika",
     "Qərbi Avropa, Afrika, Cənubi Asiya, Latın Amerikası",
     "Cənubi Asiya, Latın Amerikası, Qərbi Avropa, Afrika"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "Hansı sırada yalnız türk dövlətləri verilib?",
    "opts": [
     "Azərbaycan, Türkiyə, Qazaxıstan, Özbəkistan",
     "Türkiyə, İran, Tacikistan, Qırğızıstan",
     "Azərbaycan, Gürcüstan, Türkmənistan, Türkiyə",
     "Qazaxıstan, Monqolustan, Tacikistan, Özbəkistan"
    ],
    "ans": 0,
    "pts": 10
   },
   {
    "q": "Üçlükdən kənar ölkə və üçlüyün ümumi cəhəti: Hindistan, ABŞ, Yaponiya, Nigeriya",
    "opts": [
     "ABŞ; qalanları monarxiyadır",
     "Hindistan; qalanları inkişaf etmiş ölkədir",
     "Nigeriya; qalanları unitar dövlətdir",
     "Yaponiya; qalanları federativ respublikadır"
    ],
    "ans": 3,
    "pts": 10
   },
   {
    "q": "Şimali Amerika (I) və Şimali Afrika (II) əhalisinin əsas dil ailəsi:",
    "opts": [
     "I – Altay; II – Ural",
     "I – Ural; II – Hind-Avropa",
     "I – Hind-Avropa; II – Afroasiya",
     "I – Afroasiya; II – Altay"
    ],
    "ans": 2,
    "pts": 10
   },
   {
    "q": "Dövlət idarəetmə formaları:",
    "opts": [
     "Unitar, respublika",
     "Respublika, monarxiya",
     "Respublika, federativ",
     "Monarxiya, unitar"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "Dövlət inzibati (quruluş) formaları:",
    "opts": [
     "Federativ, unitar",
     "Respublika, monarxiya",
     "Monarxiya, unitar",
     "Respublika, federativ"
    ],
    "ans": 0,
    "pts": 10
   },
   {
    "q": "Əhalinin məskunlaşmasına təsir edən amillər:",
    "opts": [
     "İqtisadi, siyasi, humanitar",
     "Təbii, elmi, müharibə",
     "Geoloji, iqtisadi, hidroloji",
     "Təbii, iqtisadi, tarixi"
    ],
    "ans": 3,
    "pts": 10
   },
   {
    "q": "Hansı sırada yalnız seyrək məskunlaşmış ərazilər verilib?",
    "opts": [
     "Şərqi Asiya, Qərbi Avropa, Kanada",
     "Hindistan yarımadası, Amazon, Böyük Səhra",
     "Amazon ovalığı, Böyük Səhra, Mərkəzi Avstraliya, Kanada",
     "Cənub-Şərqi Asiya, Skandinaviya, Qərbi Avropa"
    ],
    "ans": 2,
    "pts": 10
   },
   {
    "q": "Türklər hansı dil ailəsinə aiddir?",
    "opts": [
     "Ural",
     "Altay",
     "Hind-Avropa",
     "Qafqaz"
    ],
    "ans": 1,
    "pts": 10
   },
   {
    "q": "Dünyada ən çox yayılmış dillər:",
    "opts": [
     "Çin, ingilis, hind, ispan",
     "Yunan, latın, erməni, gürcü",
     "İsveç, fin, eston, macar",
     "Polyak, çex, yapon, koreya"
    ],
    "ans": 0,
    "pts": 10
   }
  ],
  "grade": 7
 },
 "ksq7-9": {
  "id": "ksq7-9",
  "code": "KSQ 9",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "7-ci sinif: KSQ 9",
  "level": "Orta",
  "icon": "📗",
  "desc": "İqtisadiyyat və ətraf mühit.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "questions": [
   {
    "q": "Bakı–Tbilisi–Ceyhan kəmərinin keçdiyi ölkələr: 1.Rusiya 2.Almaniya 3.Türkiyə 4.Azərbaycan 5.İran 6.Gürcüstan",
    "opts": [
     "1, 4, 5",
     "3, 4, 6",
     "2, 3, 4",
     "4, 5, 6"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Azərbaycanın üzv olduğu təşkilatlar:",
    "opts": [
     "BMT, QDİƏT, GUAM",
     "İKT, ASEAN, OPEK",
     "NATO, GUAM, ATƏT",
     "İKT, BMT, NATO"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Səhralaşmanın daha kəskin olduğu ölkə hansı rəqəmlə göstərilib?",
    "opts": [
     "1",
     "2",
     "5",
     "3"
    ],
    "ans": 3,
    "pts": 8,
    "img": "https://img.cografiya.org/ksq7/g7k9_eco.jpg"
   },
   {
    "q": "Daşqınların daha tez-tez baş verdiyi ölkə:",
    "opts": [
     "1",
     "2",
     "4",
     "3"
    ],
    "ans": 2,
    "pts": 8,
    "img": "https://img.cografiya.org/ksq7/g7k9_eco.jpg"
   },
   {
    "q": "Terrikon təpələrin səciyyəvi olduğu ölkə:",
    "opts": [
     "2",
     "5",
     "3",
     "4"
    ],
    "ans": 1,
    "pts": 8,
    "img": "https://img.cografiya.org/ksq7/g7k9_eco.jpg"
   },
   {
    "q": "Təbii (I) və kapital (II) resurslar: a)binalar b)torpaq c)meşə d)faydalı qazıntılar e)avadanlıq",
    "opts": [
     "I – b, c, d; II – a, e",
     "I – a, e; II – b, c, d",
     "I – a, b; II – c, d, e",
     "I – c, e; II – a, b, d"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Faydalı qazıntı çıxarılarkən lazımsız süxurlardan yaranan təpələr:",
    "opts": [
     "Məişət tullantısı",
     "Sənaye çirkab suyu",
     "Barxan",
     "Terrikon"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Azərbaycanın üzv olma ardıcıllığı: 1.BMT 2.MDB 3.İKT",
    "opts": [
     "1, 2, 3",
     "2, 1, 3",
     "3, 1, 2",
     "1, 3, 2"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Uyğunluq: terrikon, daşqın, səhralaşma. Səhralaşma hansı ölkələrə uyğundur?",
    "opts": [
     "Polşa, Ukrayna, Banqladeş",
     "Misir, Niger, Türkmənistan",
     "Qazaxıstan, CAR, Meksika",
     "Norveç, İslandiya, Finlandiya"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "İnsan fəaliyyəti ilə daha çox bağlı ekoloji problemlər:",
    "opts": [
     "Məişət tullantıları, səhralaşma",
     "Terrikon təpələr, daşqın",
     "Quraqlıq, daşqın",
     "Zəlzələ, vulkan"
    ],
    "ans": 0,
    "pts": 7
   },
   {
    "q": "Uyğunluq: Lənkəran, Naxçıvan, Kür-Araz, Abşeron.",
    "opts": [
     "pambıq; çay; neft; ərik-şaftalı",
     "neft; pambıq; çay; ərik-şaftalı",
     "ərik-şaftalı; neft; çay; pambıq",
     "çay; ərik-şaftalı; pambıq; neft"
    ],
    "ans": 3,
    "pts": 7
   },
   {
    "q": "Sənaye və xidmət sahələrinin üstün olduğu ölkələr:",
    "opts": [
     "1, 3, 7, 9, 4",
     "1, 2, 3, 4, 5",
     "2, 5, 6, 8, 10",
     "3, 6, 7, 9, 10"
    ],
    "ans": 2,
    "pts": 7,
    "img": "https://img.cografiya.org/ksq7/g7k9_econ.jpg"
   },
   {
    "q": "1992–1993-cü illərin aprel–may aylarında işğal edilmiş rayonlar:",
    "opts": [
     "Şuşa, Ağdam, Kəlbəcər",
     "Kəlbəcər, Şuşa, Laçın",
     "Kəlbəcər, Laçın, Zəngilan",
     "Ağdam, Ağdərə, Cəbrayıl"
    ],
    "ans": 1,
    "pts": 7
   }
  ],
  "grade": 7
 },
 "miq": {
  "id": "miq",
  "code": "MİQ",
  "kind": "Müəllimlərin İşə Qəbulu",
  "title": "Coğrafiya müəllimliyi üzrə sınaq",
  "level": "Peşəkar",
  "icon": "🎓",
  "desc": "Xəritə-sxem, diaqram və hesablama tipli tapşırıqlarla real imtahan formatına yaxın peşəkar sınaq.",
  "pass": 28,
  "time": 3600,
  "shuffle": true,
  "passMsg": "Keçid həddini üstələmisən. Coğrafiya müəllimliyi sınağına yaxşı hazırsan.",
  "failMsg": "Keçid həddinə çatmadın. Xəritə, diaqram və hesablama tipli tapşırıqları bir daha nəzərdən keçirib yenidən sına.",
  "questions": [
   {
    "q": "Xəritə-sxemə əsasən 1 və 3 rəqəmləri ilə göstərilmiş iqtisadi rayonları 2 və 4 rəqəmləri ilə göstərilən iqtisadi rayonlardan fərqləndirən əlaməti müəyyən edin:",
    "opts": [
     "İnzibati rayon mərkəzi olmayan şəhərə malikdirlər",
     "Yay və qış otlaqlarına malikdirlər",
     "İki fiziki-coğrafi vilayətdə yerləşirlər",
     "Çayları daxili axarsız (qapalı) hövzəyə aiddir",
     "Qışı quraq keçən mülayim-isti iqlim yarımtipinə rast gəlir"
    ],
    "ans": 2,
    "img": "https://img.cografiya.org/miq1/sual1.png"
   },
   {
    "q": "Xəritə-sxemə əsasən türkdilli dövlət qurumlarını müəyyən edin:",
    "opts": [
     "2, 3",
     "3, 5",
     "2, 4",
     "1, 5",
     "2, 6"
    ],
    "ans": 0,
    "img": "https://img.cografiya.org/miq1/sual2.png"
   },
   {
    "q": "A məntəqəsində Günəş 06:20-də çıxırsa, gündüzlə gecənin uzunluqları arasındakı fərqi hesablayın:",
    "opts": [
     "40 dəqiqə",
     "20 dəqiqə",
     "100 dəqiqə",
     "160 dəqiqə",
     "80 dəqiqə"
    ],
    "ans": 4
   },
   {
    "q": "Doğru olmayan fikirləri müəyyən edin:\n1. Rütubətlənmə əmsalının vahiddən kiçik olduğu ərazidə səhra və yarımsəhralar yaranır\n2. Podzol torpaqlar qütb işıqlanma qurşağında daha geniş yayılmışdır\n3. Qırmızı-qonur torpaqların yayıldığı ərazilərdə orta illik temperatur qəhvəyi torpaqların yayıldığı ərazilərdəkindən yüksəkdir\n4. Afrikada ekvatorial iqlim qurşağı qərbdən şərqə doğru tam zolaq əmələ gətirir\n5. Böyük Suayrıcı dağlarının qərb ətəkləri boyu səhra təbii zonası rast gəlir\n6. Cənubi Amerika subtropik iqlim qurşağı daxilində yalnız iki iqlim vilayəti (tipi) yayılmışdır",
    "opts": [
     "2, 3, 5",
     "2, 5, 6",
     "1, 3, 5",
     "2, 4, 6",
     "1, 3, 6"
    ],
    "ans": 3
   },
   {
    "q": "Verilmiş iqlim diaqramına aid olduğu iqlim qurşağı üçün doğru fikirləri müəyyən edin:\n1. Florida yarımadası bütövlükdə bu iqlim qurşağında yerləşir\n2. Avrasiyada yayılmış bütün tiplərində qış daha rütubətli keçir\n3. Cənubi Azərbaycana rast gəlir\n4. Kanar adalarında rast gəlməsə də, bu adaların aid olduğu ölkədə yayılmışdır\n5. Yayıldığı bütün materiklərin yalnız cənub hissəsində rast gəlir",
    "opts": [
     "3, 4",
     "1, 3",
     "2, 4",
     "1, 5",
     "2, 5"
    ],
    "ans": 0,
    "img": "https://img.cografiya.org/miq1/sual5.png"
   },
   {
    "q": "Eyler-Venn diaqramına və xəritə-sxemə əsasən uyğunluğu müəyyən edin:\na. Federativ inzibati-ərazi quruluşuna malikdir\nb. Əhalinin əksəriyyəti Ural dil ailəsinə məxsusdur\nc. Neytral ölkə olub, NATO təşkilatına üzv deyil\nd. Ərazisindən Dunay çayı keçir\ne. Slovakiya və Sloveniya ilə quru sərhədinə malikdir",
    "opts": [
     "I – 4, II – 3",
     "I – 4, II – 5",
     "I – 1, II – 2",
     "I – 1, II – 3",
     "I – 2, II – 5"
    ],
    "ans": 0,
    "img": "https://img.cografiya.org/miq1/sual6.png"
   },
   {
    "q": "Ərazisi üç yarımkürədə yerləşən hansı ölkələrin xəritələrinin silindirik proyeksiyada tərtib edilməsi daha məqsədəuyğundur?\n1. Qabon\n2. Keniya\n3. Nigeriya\n4. Kolumbiya\n6. P.Y.Qvineya",
    "opts": [
     "1, 4",
     "1, 2, 6",
     "2, 3, 6",
     "2, 3, 4",
     "2, 5, 6"
    ],
    "ans": 1
   },
   {
    "q": "Kiçik Qafqaz tektonik zonasında yerləşən mineral bulaqları müəyyən edin:\n1. Donuzütən\n2. Şirlan\n3. Şıx\n4. Xaşı\n5. Aşağı Ağköprü\n6. Cimi",
    "opts": [
     "1, 3, 4",
     "2, 3, 5",
     "2, 4, 6",
     "1, 5, 6",
     "1, 2, 3"
    ],
    "ans": 1
   },
   {
    "q": "Cənubi və Şimali Amerika üçün ümumi əlamətləri müəyyən edin:\n1. NAFTA təşkilatına üzv ölkələr yerləşir\n2. Səhralar digər materiklərə nisbətən daha az sahə tutur\n3. Çaylarının tökülüşü dörd okeana aiddir\n4. Daxili (axarsız) hövzə Afrikaya nisbətən daha kiçik sahə tutur\n5. Suburbanizasiya prosesi səciyyəvidir\n6. Təbii qaz hasil edən ölkələr mövcuddur",
    "opts": [
     "1, 3, 5",
     "1, 4, 6",
     "2, 4, 6",
     "1, 2, 4",
     "2, 3, 5"
    ],
    "ans": 2
   },
   {
    "q": "Doğru olmayan fikirləri müəyyən edin:\n1. Monqollar və Ahıska türkləri eyni dil ailəsinə məxsubdur\n2. İvanpa Solar stansiyası yerləşdiyi ölkə Şimal qütb dairəsi ilə kəsişir\n3. Salvador respublikasının sahillərini iki okean suları yuyur\n4. Yer səthinin hər kvadrat santimetr sahəsinə ildə 800 mm yağıntı düşür\n5. Fransanın ərazisi üç yarımkürədə yerləşir və bu ölkənin ərazisində mülayim-kontinental iqlim tipi yayılmışdır\n6. Araz çayının qidalanmasında ən az payı yağış suları, Kür çayında isə yeraltı sular təşkil edir",
    "opts": [
     "3, 4, 6",
     "2, 3, 5",
     "1, 3, 5",
     "2, 4, 6",
     "3, 4, 5"
    ],
    "ans": 2
   },
   {
    "q": "Eyni materikdə yerləşən, lakin eroziya bazisi müxtəlif okeanlar olan çayları müəyyən edin:",
    "opts": [
     "Saluin və Fərat",
     "Don və Taxo",
     "Tuqela və İravadi",
     "Şm.Dvina və Luara",
     "Maqdalena və San-Fransisko"
    ],
    "ans": 3
   },
   {
    "q": "Əgər Yer kürəsi sxemdəki vəziyyəti alsaydı, aşağıdakı fikirlərdən hansını demək olmazdı?",
    "opts": [
     "Günəşin zenitdə olduğu ərazinin sahəsi azalardı",
     "Qütb işıqlanma qurşağının sahəsi artardı",
     "Mülayim işıqlanma qurşağının sahəsi azalardı",
     "Qış gündönümündə Bakı şəhərinə günəş şüalarının düşmə bucağı daha kiçik olardı",
     "Yay gündönümündə Bakıda günorta vaxtı şaquli dirəyin kölgəsi daha qısa olardı"
    ],
    "ans": 0,
    "img": "https://img.cografiya.org/miq1/sual12.png"
   },
   {
    "q": "Doğru fikirləri müəyyən edin:\n1. Filippin arxipelaqı subekvatorial və ekvatorial iqlim qurşağında yerləşir\n2. Siciliya adasında yağıntılar əsasən iyun, iyul, avqust aylarında düşür\n3. Şimal yarımkürəsində səth örtüyünün istilik tutumu Cənub yarımkürəsinə nisbətən daha çoxdur\n4. Orta Sibirdə sutkalıq temperatur amplitudu illik temperatur amplitudundan çoxdur\n5. Braziliya ərazisində ekvatorial, subekvatorial və tropik iqlim qurşaqları yayılmışdır\n6. Karpat dağları əhalinin təbii artımının II tipinə aid olan ölkələrin və İƏO-ların ərazisində yerləşir",
    "opts": [
     "1, 5, 6",
     "4, 5, 6",
     "2, 3, 4",
     "1, 3, 5",
     "1, 2, 3"
    ],
    "ans": 0
   },
   {
    "q": "Xəritə-sxemdə Qarabağ iqtisadi rayonuna aid olan və olmayan inzibati rayonlar göstərilmişdir. Bu iqtisadi rayona aid olmayan inzibati rayonların ümumi xüsusiyyətlərini müəyyən edin:\n1. Kürün sağ sahilində yerləşirlər, pambıqçılıq inkişaf etmişdir\n2. Arazın sol sahilində yerləşirlər, payızlıq buğda əkin sahələri var\n3. Eyni iqtisadi rayona aiddirlər\n4. Həm suvarma, həm də dəmyə əkinçiliyi inkişaf etmişdir\n5. 2020-ci il Vətən müharibəsi zamanı işğaldan azad edilibdir",
    "opts": [
     "2, 3, 5",
     "1, 5, 6",
     "1, 2, 3",
     "1, 4, 6",
     "2, 3, 4"
    ],
    "ans": 0,
    "img": "https://img.cografiya.org/miq1/sual14.png"
   },
   {
    "q": "Xocavənd inzibati rayonuna aid olan əlamətləri müəyyən edin:\n1. Gəlinqaya zirvəsi yerləşir\n2. Ərazisindən Zəfər yolu keçir\n3. Hadrut qəsəbəsi bu inzibati rayonundadır\n4. Ərazisindən Həkəri çayı keçir\n5. Köndələnçayın mənbəyi yerləşir\n6. Laçın, Qubadlı və Şuşa inzibati rayonları ilə həmsərhəddir",
    "opts": [
     "2, 3, 5",
     "1, 5, 6",
     "1, 2, 3",
     "1, 4, 6",
     "2, 3, 4"
    ],
    "ans": 0
   },
   {
    "q": "Doğru fikirləri müəyyən edin:\n1. Quru səthindən buxarlanan suyun miqdarı yağıntıların miqdarından çox olmaz\n2. Vettern gölünün yerləşdiyi ölkə Rusiya ilə həmsərhəddir\n3. Buxarlanma qabiliyyətinin kəmiyyəti Afrika materikinin şimalında cənubuna nisbətən çoxdur\n4. Buxarlanmanın ən böyük qiyməti tropik səhralarda, ən kiçik qiyməti isə okeanların tropik enliklərində müşahidə olunur\n5. Bakı iqtisadi rayonunda ölkə əhalisinin 53 %-i cəmləşmişdir\n6. Ağcabədi və Neftçalada orta illik temperatur Culfa və Xaçmazdan daha yüksəkdir",
    "opts": [
     "1, 3, 6",
     "1, 3, 5",
     "2, 4, 6",
     "2, 4, 5",
     "1, 2, 3"
    ],
    "ans": 0
   },
   {
    "q": "Eyler-Venn diaqramına əsasən göllərlə bağlı uyğunluğu müəyyən edin:\n1. Aid olduğu materikin sahəsinə görə ən böyük göldür\n2. Atlantik okeanı hövzəsinə aiddir\n3. Sahillərində üç və daha çox ölkə yerləşir\n4. İki yarımkürədə yerləşir",
    "opts": [
     "I – 4, II – 3, III – 1, IV – 2",
     "I – 4, II – 3, III – 2, IV – 1",
     "I – 1, II – 3, III – 4, IV – 2",
     "I – 3, II – 4, III – 2, IV – 1",
     "I – 1, II – 2, III – 3, IV – 4"
    ],
    "ans": 1,
    "img": "https://img.cografiya.org/miq1/sual17.png"
   },
   {
    "q": "Doğru olmayan fikri müəyyən edin:",
    "opts": [
     "1 rəqəmi ilə göstərilən ölkədə Orisaba və Popokatepetl vulkanları yerləşir",
     "2 rəqəmi ilə göstərilən ölkə ALADİ təşkilatının üzvüdür və bu ölkənin ərazisində Ukayali və Maranyon çayları yerləşir",
     "3 rəqəmi ilə göstərilən ölkə Fransanın asılı ərazisidir",
     "4 rəqəmi ilə göstərilən ölkədə formalaşan təbii zonalardan hər hansı biri Korsika adasında rast gəlir",
     "Yerin xəyali oxunun orbit müstəvisinə meylliyi 55° meyilli olsaydı 5 rəqəmi ilə göstərilən ölkədə Günəş zenitdə olardı"
    ],
    "ans": 2,
    "img": "https://img.cografiya.org/miq1/sual18.png"
   },
   {
    "q": "Ölkə əhalisinin sayı 2014-cü ildə 23 550 min nəfər, 2021-ci ildə isə 24 850 min nəfər olmuşdur. Bu artımın 310 900 nəfəri mexaniki artım hesabına yaranıbsa, hər 1000 nəfərə illik təbii artımı hesablayın (Nəzərə alın ki, keçən dövr ərzində təbii artım sabit qalmışdır).",
    "opts": [
     "12 nəfər",
     "8 nəfər",
     "5 nəfər",
     "6 nəfər",
     "3 nəfər"
    ],
    "ans": 3
   },
   {
    "q": "Xəritə-sxemdə rəqəmlərlə verilmiş ölkələrə uyğun gələn əlamətləri müəyyən edin:\na. G-20 ölkələri qrupuna daxildir\nb. Sokotra adası bu ölkəyə məxsusdur\nc. İnzibati-ərazi quruluşuna görə digər üç ölkədən fərqlənir\nd. Ərazisində dünyanın ən dərin çökəkliyi yerləşir\ne. İƏO-lar qrupuna daxildir",
    "opts": [
     "1-d, 2-a, 3-c, 4-b",
     "1-c, 2-a, 3-b, 4-d",
     "1-b, 2-d, 3-a, 4-c",
     "1-e, 2-c, 3-a, 4-b",
     "1-b, 2-a, 3-c, 4-d"
    ],
    "ans": 0,
    "img": "https://img.cografiya.org/miq1/sual20.png"
   },
   {
    "q": "Torpaqlara aid doğru fikirləri müəyyən edin:\n1. Torpaqlarda humusun miqdarı səthdən aşağıya doğru artır\n2. Çürüntüsü çox, hissəciklərin ölçüsü iri və məsaməli olan torpaqlar strukturlu torpaqlar adlanır\n3. Torpaqlar zonal təbii komponentlərə daxildir\n4. Dünyanın torpaq fondunun yarıdan çoxunu boz torpaqlar formalaşdırır\n5. Rütubətli və isti iqlim şəraitində, dəmir birləşmələrinin üstün olduğu ərazilərdə torpaqlar qırmızı rəngdədir\n6. Arid zonalarda torpaqların suvarılması prosesi rekultivasiya adlanır",
    "opts": [
     "1, 4, 6",
     "1, 3, 5",
     "1, 2, 4",
     "2, 3, 6",
     "2, 3, 5"
    ],
    "ans": 4
   },
   {
    "q": "Kür dağarası çökəkliyi vilayətinə aid olan xüsusiyyətləri müəyyən edin:\n1. Qışı quraq keçən mülayim-isti iqlim yarımtipi yayılmışdır\n2. Şabalıdı və qəhvəyi torpaqlar üstünlük təşkil edir\n3. Gölləri əsasən çay dərə mənşəlidir\n4. Ərazisində yarımsəhra və quru çöl, həmçinin intrazonal landşafta rast gəlinir\n5. Mümbit torpaqlarda sitrus bitkiləri becərilir\n6. İki xarici ölkə ilə həmsərhəddir",
    "opts": [
     "1, 3, 4",
     "2, 4, 6",
     "1, 3, 5",
     "1, 2, 6",
     "3, 4, 6"
    ],
    "ans": 0
   },
   {
    "q": "Xəritə-sxemə əsasən uyğunluğu müəyyən edin:\na. Viktoriya, Tanqanika və Nyasa göllərinin hər üçünün sahilində yerləşir\nb. Koysan dil ailəsinə malik olan xalqlar üstünlük təşkil edir\nc. Konstitusiyalı monarxiyadır\nd. Unitar respublikadır\ne. Niger-Kordofan dil ailəsinə mənsub olan xalqlar üstünlük təşkil edir\nf. Zəngin fosfat yataqlarına malikdir",
    "opts": [
     "1-cf, 2-ae, 3-bd",
     "1-ac, 2-ef, 3-bd",
     "1-bd, 2-ae, 3-cf",
     "1-cf, 2-ab, 3-de",
     "1-ab, 2-de, 3-cf"
    ],
    "ans": 0,
    "img": "https://img.cografiya.org/miq1/sual23.png"
   },
   {
    "q": "ETİ üçün doğru fikirləri müəyyən edin:\n1. Yeni materialların istehsalı ETİ dövründə istehsalın inkişafının istiqamətlərindən biridir\n2. Maşınqayırmada yeni sahələrin yaranması və köhnə sahələrin sıradan çıxması ETİ-nin təsərrüfatın sahəvi strukturuna təsirinin təzahürüdür\n3. Postsənaye ölkələrdə əhalinin çox hissəsi II və III sektorda çalışır\n4. ETİ-nin təsərrüfatın ərazi strukturuna təsiri İƏO-lərdə təkmərkəzli formanın üstün olmasına səbəb olmuşdur\n5. Texnopolis və texnoparkların yaranması ETİ dövrünün təsərrüfatın inkişafına təsirinin nəticəsidir\n6. ETİ dövründə ekstremal şəraitə malik olan ərazilərin mənimsənilməsi zəifləmişdir",
    "opts": [
     "1, 2, 5",
     "3, 4, 5",
     "1, 3, 5",
     "2, 3, 6",
     "2, 4, 6"
    ],
    "ans": 0
   },
   {
    "q": "Sxemdə 5 fərqli məntəqədə iki həftə üçün nisbi rütubətliliyin orta göstəriciləri verilmişdir. İkinci həftədə orta nisbi rütubətliliyi nəzərə alaraq, hansı məntəqədə havanın temperaturunun artdığını müəyyən edin:",
    "opts": [
     "III və V",
     "I və III",
     "I və II",
     "II və IV",
     "IV və V"
    ],
    "ans": 1,
    "img": "https://img.cografiya.org/miq1/sual25.png"
   },
   {
    "q": "8° c.e-də yerləşən düzənliyin şimala meylliyi 5°-dir. Hər dəfə bu düzənliyə Günəş şüaları günorta vaxtı 71,5° bucaqla düşür. Həmin tarixlərdə Günəşin zenitdə olduğu enliklər arasındakı məsafə 1:22 200 000 miqyaslı xəritədə neçə sm olar?",
    "opts": [
     "17,1",
     "5,8",
     "18,5",
     "11,1",
     "15,8"
    ],
    "ans": 2
   },
   {
    "q": "Valdiz, Ninbo və Kure limanlarının yerləşdiyi ölkələr üçün ümumi əlamətləri müəyyən edin:\n1. Sahillərini yalnız bir okean suları yuyur\n2. İri xammal ixracatçısıdır\n3. Ərazisində musson iqlim tipinə rast gəlir\n4. Çaltık əkin sahələri mövcuddur\n5. Ərazisindən 40° şimal en xətti keçir\n6. Türkdilli ölkələrlə quru sərhədinə malikdir",
    "opts": [
     "1, 2, 3",
     "1, 2, 6",
     "2, 3, 6",
     "1, 4, 5",
     "3, 4, 5"
    ],
    "ans": 4
   },
   {
    "q": "Doğru fikirləri müəyyən edin:\n1. Qayalı dağlar və Sixote-Alin dağları Meksika yaylası ilə eyni dağəmələgəlmə mərhələsində yaranmışdır\n2. Xəzər dənizinin sahillərinin mütləq hündürlüyü Eyr gölünün sahillərinin mütləq hündürlüyündən daha çoxdur\n3. Kamçatkada və Yeni Zelandiyanın cənubunda mülayim-dəniz iqlim tipi yayılmışdır\n4. Ölkəmizdə yalnız Kiçik Qafqaz tektonik zonasında landşaft inversiyası müşahidə edilir\n5. Yeraltı sular və bataqlıqlardan qidalanan çayların su sərfi il ərzində kəskin şəkildə dəyişir\n6. Gədəbəy və Yardımlı rayonlarında yura dövrünün çöküntülərinə rast gəlinir",
    "opts": [
     "1, 2, 6",
     "2, 4, 5",
     "1, 3, 4",
     "1, 5, 6",
     "2, 3, 4"
    ],
    "ans": 0
   },
   {
    "q": "Cədvələ əsasən uyğunluğu müəyyən edin:",
    "opts": [
     "1, 4, 6",
     "1, 2, 3",
     "2, 3, 6",
     "2, 4, 6",
     "1, 4, 5"
    ],
    "ans": 0,
    "img": "https://img.cografiya.org/miq1/sual29.png"
   },
   {
    "q": "Doğru variantı müəyyən edin:\n1. Ekvatorial – humid – laterit\n2. Mülayim – arid – çimli-podzol\n3. Subtropik – humid – sarı\n4. Mülayim – humid – tundra-qleyli\n5. Tropik – arid – boz\n6. Arktik – arid – ibtidai",
    "opts": [
     "1, 2, 4",
     "2, 4, 5",
     "1, 3, 6",
     "1, 4, 5",
     "1, 3, 5"
    ],
    "ans": 2
   },
   {
    "q": "Verilən məntəqələri illik yağıntının miqdarının azalması ardıcıllığı ilə düzün:\n1. Şpitsbergen\n2. Havay\n3. Mindanao\n4. Korsika",
    "opts": [
     "1, 3, 4, 2",
     "2, 1, 3, 4",
     "2, 3, 4, 1",
     "3, 2, 1, 4",
     "2, 3, 1, 4"
    ],
    "ans": 2
   },
   {
    "q": "Qarayazı və Beşitçay qoruqlarının yerləşdiyi iqtisadi rayonlara oxşar xüsusiyyətləri müəyyən edin:\n1. Yay otlaqlarına malikdirlər\n2. Civə yataqları mövcuddur\n3. Bütün inzibati rayonlar xarici ölkə ilə həmsərhəddir\n4. Əlvan metallurgiya xammalına malikdirlər\n5. Qışı quraq keçən mülayim-isti iqlim və mülayim yarımsəhra və quru çöl iqlim yarımtipinə rast gəlinir\n6. Rayon mərkəzi olmayan şəhərə malikdir",
    "opts": [
     "1, 4, 5",
     "1, 2, 3",
     "2, 3, 6",
     "4, 5, 6",
     "1, 4, 6"
    ],
    "ans": 0
   },
   {
    "q": "Doğru göstərilməmişdir:",
    "opts": [
     "1, 3, 5",
     "2, 4, 5",
     "2, 3, 6",
     "1, 4, 6",
     "2, 4, 6"
    ],
    "ans": 2,
    "img": "https://img.cografiya.org/miq1/sual33.png"
   },
   {
    "q": "Xəritə-sxemdə rəqəmlərlə göstərilmiş dənizləri müəyyən edin:",
    "opts": [
     "1-Dürvil, 2-Amundsen",
     "1-Lazarev, 2-Deyvis",
     "1-Ueddell, 2-Ross",
     "1-Ueddell, 2-Birlik",
     "1-Amundsen, 2-Ross"
    ],
    "ans": 2,
    "img": "https://img.cografiya.org/miq1/sual34.png"
   },
   {
    "q": "Mineral xammal yataqları və istifadə istiqaməti doğru göstərilməmişdir: (Şərti: əlaqə düşü ilə)",
    "opts": [
     "Ağdaş – kənd təsərrüfatı",
     "Şahtaxtı – tikinti",
     "Hökməli – şüşələrin hazırlanması",
     "İsmayıllı yanar şist – kimya sənayesi",
     "Çovdar – neft quyularının qazılması"
    ],
    "ans": 0
   },
   {
    "q": "ABŞ (I) və Rusiya Federasiyası (II) və hər ikisi (III) üçün doğru uyğunluğu müəyyən edin:\n1. İki seysmik qurşaqda yerləşir\n2. Ərazisində həm sönmüş, həm də fəaliyyətdə olan vulkanlara rast gəlinir\n3. İri daş kömür ixracatçısıdır\n4. Bir neçə Avropa ölkəsi ilə həmsərhəddir\n5. Havay adaları bir ölkəyə məxsusdur\n6. İƏO-lara daxildir",
    "opts": [
     "I – 5, II – 6, III – 3",
     "I – 2, II – 3, III – 5",
     "I – 1, II – 4, III – 5",
     "I – 5, II – 4, III – 2",
     "I – 6, II – 4, III – 1"
    ],
    "ans": 0
   },
   {
    "q": "Türkdilli xalqları müəyyən edin:",
    "opts": [
     "Noqaylar, avarlar",
     "Çərkəzlər, çeçenlər",
     "Tatarlar, şorlar",
     "İnquşetlər, kabardinlər",
     "Çuvaşlar, taciklər"
    ],
    "ans": 2
   },
   {
    "q": "Eyler-Venn diaqramına əsasən uyğunluğu müəyyən edin:\na. Əhalisi roman dil qrupuna daxil olub, Rusiya ilə quru sərhədinə malik deyil\nb. Sahillərini Baltik dənizi suları yuyur\nc. Ərazisindən Dunay çayı keçir\nd. Qara dənizə çıxışı olan ən azı iki ölkə ilə həmsərhəddir\ne. Yalnız mövqeyinə görə daxili dənizə çıxışı var",
    "opts": [
     "1-c, 2-a, 3-d, 4-e, 5-b",
     "1-b, 2-a, 3-c, 4-d, 5-e",
     "1-b, 2-d, 3-c, 4-a, 5-e",
     "1-b, 2-a, 3-e, 4-d, 5-c",
     "1-e, 2-b, 3-a, 4-c, 5-d"
    ],
    "ans": 2,
    "img": "https://img.cografiya.org/miq1/sual38.png"
   },
   {
    "q": "Doğru olmayan fikirləri müəyyən edin:\n1. Orta Araz vilayətində dağ-kserofit bitkilərinə rast gəlinir\n2. Kalimantan, Tasmaniya və Folkland adalarının sahillərini iki okean suları yuyur\n3. Yamayka, Çili və İndoneziya əlvan metal yataqları ilə zəngindir\n4. Afurca şəlaləsi Böyük Qafqazın şimal-şərqində yerləşir\n5. Atmosferdə olan aerozollar stratosfer təbəqəsində yerləşir\n6. G20 ölkələrinin heç biri \"Qoşulmama hərəkatı\" təşkilatına üzv deyil",
    "opts": [
     "1, 4, 6",
     "1, 3, 6",
     "2, 5, 6",
     "1, 3, 4",
     "1, 2, 4"
    ],
    "ans": 2
   },
   {
    "q": "Mülayim dəniz iqlim tipində yerləşən yarımadanı müəyyən edin:",
    "opts": [
     "Keyp-York",
     "Yukatan",
     "Kola",
     "Malakka",
     "Kamçatka"
    ],
    "ans": 4
   }
  ]
 },
 "lit1": {
  "id": "lit1",
  "code": "LİTOSFER 1",
  "kind": "Mövzu testi",
  "title": "Yerin yaranması və geoloji inkişafı",
  "level": "Orta",
  "icon": "🌍",
  "desc": "Geoloji eralar və dövrlər, Kriptozoy və Fanerozoy, Pangeya, Laurasiya və Qondvana, dağəmələgəlmə mərhələləri.",
  "pass": 6,
  "time": 900,
  "shuffle": true,
  "passMsg": "Geoloji eralar və dövrlər üzrə biliyin yaxşıdır. Növbəti mövzu testinə keç.",
  "failMsg": "Geoloji eraların və dövrlərin ardıcıllığını təkrar edib yenidən cəhd et.",
  "questions": [
   {
    "q": "Fanerozoy eonuna daxil olmayan era hansıdır?",
    "opts": [
     "Paleozoy",
     "Mezozoy",
     "Kaynozoy",
     "Arxey"
    ],
    "ans": 3,
    "exp": "Fanerozoy eonu Paleozoy, Mezozoy və Kaynozoy eralarını əhatə edir. Arxey isə Kriptozoy eonuna aiddir."
   },
   {
    "q": "Aşağıdakı geoloji dövrləri qədimdən cavana doğru düzgün sıralayın:\n1. Trias\n2. Perm\n3. Yura\n4. Təbaşir",
    "opts": [
     "1, 2, 3, 4",
     "2, 1, 3, 4",
     "2, 1, 4, 3",
     "3, 1, 2, 4",
     "4, 3, 2, 1"
    ],
    "ans": 1,
    "exp": "Düzgün ardıcıllıq: Perm (Paleozoy), sonra Trias, Yura və Təbaşir (Mezozoy)."
   },
   {
    "q": "Daş kömür dövrü hansı erada baş vermişdir?",
    "opts": [
     "Arxey",
     "Proterozoy",
     "Paleozoy",
     "Mezozoy",
     "Kaynozoy"
    ],
    "ans": 2,
    "exp": "Daş kömür dövrü Paleozoy erasına aiddir; bu dövrdə geniş bataqlıq meşələrindən daş kömür yataqları yaranmışdır."
   },
   {
    "q": "Kriptozoy eonu üçün səciyyəvi olan əlamət hansıdır?",
    "opts": [
     "Skeletli heyvanların kütləvi yayılması",
     "Üzvi aləmin skelet və qabıq əmələ gətirməyən sadə formaları",
     "Çiçəkli bitkilərin geniş yayılması",
     "İnsanın meydana gəlməsi",
     "Sürünənlərin hökmranlığı"
    ],
    "ans": 1,
    "exp": "Kriptozoy ('gizli həyat') eonunda orqanizmlərin skeleti olmadığından onların qalıqları az qalmışdır."
   },
   {
    "q": "Pangeyanın Laurasiya və Qondvanaya parçalanması hansı erada başlamışdır?",
    "opts": [
     "Arxey",
     "Proterozoy",
     "Paleozoy",
     "Mezozoy",
     "Kaynozoy"
    ],
    "ans": 3,
    "exp": "Pangeyanın parçalanması Mezozoy erasında başlamış, materiklərin müasir görünüşü sonradan formalaşmışdır."
   },
   {
    "q": "Aşağıdakı materiklərdən hansı Qondvananın tərkibinə daxil olmamışdır?",
    "opts": [
     "Afrika",
     "Cənubi Amerika",
     "Avstraliya",
     "Şimali Amerika",
     "Antarktida"
    ],
    "ans": 3,
    "exp": "Şimali Amerika Laurasiyanın tərkibində olmuşdur. Qondvanaya Afrika, Cənubi Amerika, Avstraliya, Antarktida və Hindistan daxil idi."
   },
   {
    "q": "Alp-Himalay qırışıqlığı hansı erada baş vermişdir?",
    "opts": [
     "Arxey",
     "Paleozoy",
     "Mezozoy",
     "Kaynozoy",
     "Proterozoy"
    ],
    "ans": 3,
    "exp": "Himalay, Alp və Qafqaz kimi cavan dağlar Kaynozoy erasında yaranmışdır."
   },
   {
    "q": "Yerin yaşı təxminən neçə milyard ildir?",
    "opts": [
     "2,5",
     "3,8",
     "4,6",
     "6,0",
     "10"
    ],
    "ans": 2,
    "exp": "Yerin yaşı təxminən 4,6 milyard il hesab olunur."
   },
   {
    "q": "İnsanın meydana gəldiyi geoloji dövr hansıdır?",
    "opts": [
     "Neogen",
     "Paleogen",
     "Təbaşir",
     "Antropogen",
     "Trias"
    ],
    "ans": 3,
    "exp": "İnsan Antropogen (dördüncü) dövrdə, Kaynozoy erasında formalaşmışdır."
   },
   {
    "q": "Mezozoy erasına daxil olan dövrlər hansı sırada düzgün verilmişdir?",
    "opts": [
     "Trias, Yura, Təbaşir",
     "Perm, Trias, Yura",
     "Devon, Silur, Kembri",
     "Paleogen, Neogen, Antropogen",
     "Daş kömür, Perm, Trias"
    ],
    "ans": 0,
    "exp": "Mezozoy erası Trias, Yura və Təbaşir dövrlərindən ibarətdir."
   }
  ]
 },
 "lit2": {
  "id": "lit2",
  "code": "LİTOSFER 2",
  "kind": "Mövzu testi",
  "title": "Süxurlar və minerallar",
  "level": "Orta",
  "icon": "🪨",
  "desc": "Maqmatik, çökmə və metamorfik süxurlar, onların mənşəyi, faydalı qazıntılar və süxur laylarının nisbi yaşı.",
  "pass": 6,
  "time": 900,
  "shuffle": true,
  "passMsg": "Süxur və faydalı qazıntı növlərini yaxşı bilirsən.",
  "failMsg": "Süxurların mənşəyinə görə təsnifatını və faydalı qazıntıları təkrar edib yenidən cəhd et.",
  "questions": [
   {
    "q": "Maqmatik süxurlar necə əmələ gəlir?",
    "opts": [
     "Maqmanın yer qabığında və ya səthində soyuyub bərkiməsi ilə",
     "Üzvi qalıqların toplanması ilə",
     "Süxurların yüksək təzyiq altında dəyişməsi ilə",
     "Suyun buxarlanması ilə",
     "Küləyin qum daşıması ilə"
    ],
    "ans": 0,
    "exp": "Maqmatik süxurlar maqmanın soyuyub kristallaşması nəticəsində yaranır."
   },
   {
    "q": "Yalnız maqmatik süxurlardan ibarət sıranı seçin:",
    "opts": [
     "Qranit, bazalt, pemza",
     "Mərmər, qranit, gnays",
     "Əhəngdaşı, gil, qum",
     "Çınqıl, torf, gips",
     "Kvarsit, mərmər, gillicəli şist"
    ],
    "ans": 0,
    "exp": "Qranit (intruziv), bazalt və pemza (effuziv) maqmatik süxurlardır."
   },
   {
    "q": "Üzvi mənşəli çökmə süxurlar hansı sırada verilmişdir?",
    "opts": [
     "Qranit, bazalt, pemza",
     "Torf, daş kömür, üzvi əhəngdaşı",
     "Mərmər, gnays, kvarsit",
     "Gips, xörək duzu, kalium duzu",
     "Qum, çınqıl, gil"
    ],
    "ans": 1,
    "exp": "Torf, daş kömür və üzvi əhəngdaşı bitki və heyvan qalıqlarından yaranır."
   },
   {
    "q": "Aşağıdakılardan hansı kimyəvi mənşəli çökmə süxurdur?",
    "opts": [
     "Xörək duzu",
     "Daş kömür",
     "Qranit",
     "Mərmər",
     "Torf"
    ],
    "ans": 0,
    "exp": "Xörək duzu, gips və kalium duzu suda həll olmuş maddələrin çökməsi ilə yaranır."
   },
   {
    "q": "Metamorfik süxurlar necə yaranır?",
    "opts": [
     "Maqmanın səthdə soyuması ilə",
     "Yüksək temperatur və təzyiq təsirilə mövcud süxurların dəyişməsi ilə",
     "Bitki qalıqlarının yığılması ilə",
     "Çayların gətirdiyi qumun çökməsi ilə",
     "Göl suyunun buxarlanması ilə"
    ],
    "ans": 1,
    "exp": "Metamorfizm — süxurun əriməmiş halda tərkibinin və quruluşunun dəyişməsidir."
   },
   {
    "q": "Metamorfik süxurlar hansı sırada düzgün göstərilmişdir?",
    "opts": [
     "Mərmər, gnays, kvarsit",
     "Qranit, mərmər, gips",
     "Bazalt, gil, qum",
     "Torf, mərmər, pemza",
     "Əhəngdaşı, qum, gnays"
    ],
    "ans": 0,
    "exp": "Mərmər, gnays və kvarsit metamorfik süxurlardır."
   },
   {
    "q": "Mərmər hansı süxurun dəyişməsi nəticəsində əmələ gəlir?",
    "opts": [
     "Qranit",
     "Əhəngdaşı",
     "Gil",
     "Bazalt",
     "Qum"
    ],
    "ans": 1,
    "exp": "Əhəngdaşı yüksək temperatur və təzyiq altında mərmərə çevrilir."
   },
   {
    "q": "Çökmə mənşəli faydalı qazıntılar hansı sırada verilmişdir?",
    "opts": [
     "Daş kömür, neft, xörək duzu",
     "Mis, nikel, xrom",
     "Qızıl, platin, almaz",
     "Qranit, mis, qalay",
     "Xrom, nikel, platin"
    ],
    "ans": 0,
    "exp": "Daş kömür, neft və duz yataqları çökmə süxurlarla bağlıdır; filiz yataqları əsasən maqmatik və metamorfik mənşəlidir."
   },
   {
    "q": "Aşağıdakılardan hansı metamorfik mənşəli faydalı qazıntıdır?",
    "opts": [
     "Qrafit",
     "Neft",
     "Torf",
     "Xörək duzu",
     "Daş kömür"
    ],
    "ans": 0,
    "exp": "Qrafit metamorfizm nəticəsində yaranan faydalı qazıntıdır."
   },
   {
    "q": "Pozulmamış yatımda alt süxur layları üst laylara nisbətən necədir?",
    "opts": [
     "Daha cavandır",
     "Daha qədimdir",
     "Eyni yaşdadır",
     "Yaşı müəyyən edilə bilməz",
     "Yaşı lay qalınlığından asılıdır"
    ],
    "ans": 1,
    "exp": "Normal yatımda altdakı layların yaşı üstdəkilərdən qədimdir."
   }
  ]
 },
 "lit3": {
  "id": "lit3",
  "code": "LİTOSFER 3",
  "kind": "Mövzu testi",
  "title": "Platformalar, vulkanlar və zəlzələlər",
  "level": "Orta",
  "icon": "🌋",
  "desc": "Platforma və geosinklinallar, litosfer tavaları, vulkanlar, zəlzələ ocağı və episentr.",
  "pass": 6,
  "time": 900,
  "shuffle": true,
  "passMsg": "Tektonika, vulkan və zəlzələ mövzularında biliyin möhkəmdir.",
  "failMsg": "Platforma, vulkan və zəlzələ anlayışlarını təkrar edib yenidən cəhd et.",
  "questions": [
   {
    "q": "Zəlzələnin Yer səthində ən güclü hiss edildiyi nöqtə necə adlanır?",
    "opts": [
     "Hiposentr",
     "Episentr",
     "Krater",
     "Nüvə",
     "Vulkan konusu"
    ],
    "ans": 1,
    "exp": "Episentr — hiposentrin (zəlzələ ocağının) üstündə, Yer səthində yerləşən nöqtədir."
   },
   {
    "q": "Zəlzələlər Yer qabığının hansı sahələrində daha çox baş verir?",
    "opts": [
     "Litosfer tavalarının sərhədlərində və fəal çat zonalarında",
     "Qədim platformaların mərkəzi hissələrində",
     "Akkumulyativ düzənliklərdə",
     "Qalxan sahələrdə",
     "Okeanların sakit dərin çökəkliklərində"
    ],
    "ans": 0,
    "exp": "Zəlzələlər əsasən tektonik cəhətdən fəal sahələrdə, tavaların toqquşma və ayrılma zonalarında olur."
   },
   {
    "q": "Vulkan kraterindən Yer səthinə çıxan maqma necə adlanır?",
    "opts": [
     "Lava",
     "Maqmatik süxur",
     "Episentr",
     "Kül",
     "Hiposentr"
    ],
    "ans": 0,
    "exp": "Maqma Yer səthinə çıxdıqda lava adlanır."
   },
   {
    "q": "Vulkan konusunun zirvəsindəki qıfşəkilli çökəklik necə adlanır?",
    "opts": [
     "Krater",
     "Episentr",
     "Hiposentr",
     "Lava",
     "Delta"
    ],
    "ans": 0,
    "exp": "Krater vulkan kanalının yer səthindəki ağzıdır."
   },
   {
    "q": "Şimal yarımkürəsində yerləşən vulkanlar hansı sırada verilmişdir?",
    "opts": [
     "Fudziyama, Hekla, Etna",
     "Kilimancaro, Krakatau, Erebus",
     "Kotopaxi, Kilimancaro, Krakatau",
     "Kotopaxi, Erebus, Krakatau",
     "Vezuvi, Kilimancaro, Kotopaxi"
    ],
    "ans": 0,
    "exp": "Fudziyama (Yaponiya), Hekla (İslandiya) və Etna (İtaliya) Şimal yarımkürəsindədir."
   },
   {
    "q": "Aşağıdakı vulkanlardan hansı Afrikada yerləşir?",
    "opts": [
     "Kilimancaro",
     "Etna",
     "Hekla",
     "Fudziyama",
     "Vezuvi"
    ],
    "ans": 0,
    "exp": "Kilimancaro Şərqi Afrikada (Tanzaniya) yerləşir."
   },
   {
    "q": "Qədim platformaların əsas əlaməti hansıdır?",
    "opts": [
     "Kristallik bünövrənin üzərində çökmə süxur örtüyünün olması",
     "Güclü vulkanizm",
     "Yüksək seysmiklik",
     "Intensiv dağəmələgəlmə",
     "Dərin okean çökəklikləri"
    ],
    "ans": 0,
    "exp": "Platformalar kristallik bünövrə və onu örtən çökmə süxurlardan ibarətdir, tektonik cəhətdən sakitdir."
   },
   {
    "q": "Qədim platformaların qalxan sahələrində hansı faydalı qazıntılar daha çoxdur?",
    "opts": [
     "Maqmatik və metamorfik mənşəli filiz yataqları",
     "Neft və təbii qaz",
     "Daş duz",
     "Torf",
     "Daş kömür"
    ],
    "ans": 0,
    "exp": "Qalxanlarda kristallik bünövrə səthə yaxın olduğundan filiz yataqları çoxdur."
   },
   {
    "q": "Geosinklinal nədir?",
    "opts": [
     "Yer qabığının hərəkətli, güclü çökən və sonra qırışıqlığa uğrayan sahəsi",
     "Qədim sabit platforma sahəsi",
     "Okean dibinin düzənlik hissəsi",
     "Vulkan konusunun zirvəsi",
     "Çayın delta sahəsi"
    ],
    "ans": 0,
    "exp": "Geosinklinallar hərəkətli sahələrdir, sonradan qırışıqlığa uğrayıb dağlıq ərazilərə çevrilir."
   },
   {
    "q": "Materik və okean tipli litosfer tavaları toqquşduqda adətən nə baş verir?",
    "opts": [
     "Okean tavası materik tavasının altına dalır",
     "İki tava bir-birindən uzaqlaşır",
     "Tavalar tamamilə yox olur",
     "Okean tavası materik üzərinə qalxır",
     "Heç bir dəyişiklik olmur"
    ],
    "ans": 0,
    "exp": "Daha ağır okean tavası materik tavasının altına dalır; nəticədə dərin okean çökəkliyi və vulkanlı dağ silsiləsi yaranır."
   }
  ]
 },
 "ksq6-1-asan": {
  "id": "ksq6-1-asan",
  "code": "KSQ 1",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 1 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Məkanı tanıyaq – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 1,
  "questions": [
   {
    "q": "Coğrafiya nəyi öyrənir?",
    "opts": [
     "Yalnız qədim dövlətlərin tarixini",
     "Yalnız canlıların daxili quruluşunu",
     "Yer səthinin təbiətini, əhalini və təsərrüfatı",
     "Yalnız ulduzların quruluşunu"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Coğrafiya ənənəvi olaraq hansı iki sahəyə bölünür?",
    "opts": [
     "Fiziki və insan coğrafiyası",
     "Lokal və qlobal coğrafiya",
     "Kənd və şəhər coğrafiyası",
     "Riyazi və tarixi coğrafiya"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Fiziki coğrafiyanın öyrənmə sahəsinə hansı aiddir?",
    "opts": [
     "Ticarət əlaqələri",
     "Xalqların adət-ənənələri",
     "Vulkan və zəlzələlər",
     "Nəqliyyat vasitələri"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Aşağıdakılardan hansı təbii obyektdir?",
    "opts": [
     "Körpü",
     "Çay",
     "Yol",
     "Zavod"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Aşağıdakılardan hansı sosial-iqtisadi obyektdir?",
    "opts": [
     "Meşə",
     "Fabrik",
     "Göl",
     "Dağ"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Təsəvvürümüzdə yaratdığımız məkan necə adlanır?",
    "opts": [
     "Fiziki məkan",
     "Xəyali məkan",
     "Virtual məkan",
     "Regional məkan"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "İnternetdəki xəritələr və onlayn xidmətlər hansı məkana aiddir?",
    "opts": [
     "Xəyali məkana",
     "Fiziki məkana",
     "Təbii məkana",
     "Virtual məkana"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Bütün dünyanı əhatə edən məkan miqyası hansıdır?",
    "opts": [
     "Lokal",
     "Regional",
     "Qlobal",
     "Yerli"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Yaşadığımız kiçik ərazi hansı miqyaslı məkandır?",
    "opts": [
     "Lokal",
     "Regional",
     "Qlobal",
     "Kosmik"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "GPS nə üçün istifadə olunur?",
    "opts": [
     "Mövqeyi müəyyən etmək üçün",
     "Temperaturu ölçmək üçün",
     "Havanı təmizləmək üçün",
     "Yağıntını ölçmək üçün"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Ağdam adı qədim türk dilində nə deməkdir?",
    "opts": [
     "Böyük çay",
     "Ağ torpaq",
     "Uca dağ",
     "Kiçik qala"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Bakı hansı yarımadada yerləşir?",
    "opts": [
     "Balkan",
     "Kiçik Asiya",
     "Ərəbistan",
     "Abşeron"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "“Sultanbud” meşəsində hansı ağaclar yayılıb?",
    "opts": [
     "Dəmirağac",
     "Küknar",
     "Saqqızağacı",
     "Palma"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Bakı-Tbilisi-Ceyhan nədir?",
    "opts": [
     "Dağ silsiləsi",
     "Boru kəməri layihəsi",
     "Milli park",
     "Qayaüstü təsvirlər toplusu"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Qədim qayaüstü təsvirləri ilə tanınan yer hansıdır?",
    "opts": [
     "Qobustan",
     "Zaqatala",
     "Lənkəran",
     "Xızı"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Şanxay şəhəri hansı ölkədədir?",
    "opts": [
     "Pakistan",
     "Türkiyə",
     "Hindistan",
     "Çin"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "ksq6-1-orta": {
  "id": "ksq6-1-orta",
  "code": "KSQ 1",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 1 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Məkanı tanıyaq – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 1,
  "questions": [
   {
    "q": "Sosial-iqtisadi obyektlər yalnız hansı sırada verilib?",
    "opts": [
     "Çay, zavod, yol",
     "Dağ, düzənlik, park",
     "Göl, meşə, bina",
     "Zavod, bank, körpü"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Kür boyunca torpağın nəmliyi nəticəsində meşələrin yaranması məkanın hansı xüsusiyyətidir?",
    "opts": [
     "Məkanın virtuallığı",
     "Komponentlərin şaquli yayılması",
     "Məkanın xəyali təsviri",
     "Komponentlərin qarşılıqlı əlaqəsi"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Buzlaqların əriməsi məkanda hansı xüsusiyyəti göstərir?",
    "opts": [
     "Təbii proseslərlə dəyişikliyi",
     "Xəyali məkanın yaranmasını",
     "İnsan fəaliyyəti ilə tikintini",
     "Obyektlərin sayca sabitliyini"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Göydələnlərin ucaldılması obyektlərin hansı yayılmasına nümunədir?",
    "opts": [
     "Üfüqi",
     "Şaquli",
     "Xəyali",
     "Virtual"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "İnsanın təbiətə təsirini öyrənən və sürətlə inkişaf edən yeni sahə hansıdır?",
    "opts": [
     "Ətraf mühit coğrafiyası",
     "Qədim dövr coğrafiyası",
     "Kosmik fizika",
     "Siyasi tarix"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Məktəbdən evə gedən yolu zehnimizdə canlandırmaq nəyə nümunədir?",
    "opts": [
     "Sənaye məkanına",
     "Xəyali məkana",
     "Virtual məkana",
     "Qlobal məkana"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Lahorda havanın çirklənməsinin səbəbi hansıdır?",
    "opts": [
     "Meşə sahələrinin genişləndirilməsi",
     "Tullantıların təkrar emal edilməsi",
     "Yanacağın keyfiyyətinin artırılması",
     "Avtomobil və sənaye obyektlərinin çoxluğu"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Havanın çirklənməsinin qarşısını alan tədbir hansıdır?",
    "opts": [
     "Meşələri qırmaq",
     "Tullantıları yandırmaq",
     "Çoxlu ağac əkmək",
     "Avtomobillərin sayını artırmaq"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "COVID-19 pandemiyasının yayılma ardıcıllığı hansıdır?",
    "opts": [
     "Lokal – regional – qlobal",
     "Regional – lokal – qlobal",
     "Qlobal – regional – lokal",
     "Lokal – qlobal – regional"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Coğrafiyada “məkanın miqyası” nəyi bildirir?",
    "opts": [
     "Hadisənin baş verdiyi tarixi",
     "Obyektin dəniz səviyyəsindən hündürlüyünü",
     "Hadisənin baş verdiyi ərazinin ölçüsünü",
     "Xəritənin neçə dəfə kiçildildiyini"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Fiziki məkan üçün hansı fikir doğrudur?",
    "opts": [
     "Yalnız insanın yaratmadığı obyektlərdən ibarətdir",
     "Yalnız internetdə görünən məkandır",
     "Ətrafdakı obyekt və hadisələri əhatə edən maddi məkandır",
     "Yalnız təsəvvürdə mövcud olan məkandır"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Lənkəranda sitrus meyvələrinin becərilməsinə nə imkan verir?",
    "opts": [
     "Uzun sürən şaxtalar",
     "Bol yağıntı və sarı torpaqlar",
     "Quraqlıq və şoran torpaqlar",
     "Qumlu səhra torpaqları"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Trabzona yaxın turistləri cəlb edən təbii yer hansıdır?",
    "opts": [
     "Sarısu gölü",
     "Fandi buxtası",
     "Tuz gölü",
     "Uzungöl"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Şanxayın iqtisadi inkişafına müsbət təsir edən amil hansıdır?",
    "opts": [
     "Səhrada yerləşməsi",
     "Sakit okeana çıxışı",
     "Atlantik okeanına çıxışı",
     "Əhalisinin çox az olması"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Azərbaycanın neft və qazı xaricə hansı yolla nəql edilir?",
    "opts": [
     "Boru kəmərləri ilə",
     "Yalnız təyyarələrlə",
     "Yalnız avtobuslarla",
     "Elektrik xətləri ilə"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Ölkəmizin iqtisadi inkişafında hansı ehtiyatların rolu daha mühümdür?",
    "opts": [
     "Gil və əhəng",
     "Torf və kömür",
     "Neft və qaz",
     "Duz və qum"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq6-1-cetin": {
  "id": "ksq6-1-cetin",
  "code": "KSQ 1",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 1 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Məkanı tanıyaq – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 1,
  "questions": [
   {
    "q": "Hansı sırada məkanlar kiçikdən böyüyə düzülüb?",
    "opts": [
     "Şəhər – otaq – bina – ölkə",
     "Otaq – bina – şəhər – ölkə",
     "Ölkə – şəhər – bina – otaq",
     "Bina – otaq – ölkə – şəhər"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Hansı hadisə qlobal miqyasda nəticə doğurur?",
    "opts": [
     "Bir küçədə işıqforun quraşdırılması",
     "Sinif otağının divarlarının rənglənməsi",
     "Bir həyətdə skamyanın təmir edilməsi",
     "Cənubi Amerikada həmişəyaşıl meşələrin məhv edilməsi"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Tıxacın səbəb olduğu həm ekoloji, həm sosial nəticə hansı sırada verilib?",
    "opts": [
     "Havanın təmizlənməsi və vaxta qənaət",
     "Meşələrin artması və yolların boşalması",
     "Havanın çirklənməsi və gecikmələr",
     "Səs-küyün azalması və rahat hərəkət"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Dağlar arasındakı şəhərdə zavod tikilib və yaxın çay çirklənib. Bu, nəyi göstərir?",
    "opts": [
     "Sosial-iqtisadi obyektin təbii komponentə mənfi təsirini",
     "Komponentlərin bir-birindən asılı olmadığını",
     "Təbii komponentin zavoda müsbət təsirini",
     "Xəyali məkanın fiziki məkana çevrilməsini"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "“Nə üçün burada yerləşir?” sualına cavab axtaran şagird nəyi araşdırır?",
    "opts": [
     "Yalnız obyektin adının yazılışını",
     "Yalnız obyektin rəngini",
     "Obyektin yerləşməsinin səbəbini",
     "Yalnız obyektin qiymətini"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Hansı cütlükdə birinci təbii, ikinci sosial-iqtisadi prosesdir?",
    "opts": [
     "Zavod tikintisi – şəhər salınması",
     "Vulkan püskürməsi – körpü tikintisi",
     "Yol salınması – quraqlıq",
     "Buzlaqların əriməsi – quraqlıq"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "İnternet oyunundakı şəhər hansı məkana aiddir?",
    "opts": [
     "Fiziki məkana",
     "Virtual məkana",
     "Təbii məkana",
     "Lokal təbii məkana"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Aşağıdakılardan hansı regional miqyasa daha uyğundur?",
    "opts": [
     "Bir məhəllədə parkın salınması",
     "Sinif otağında havanın dəyişilməsi",
     "Şərqi və Cənubi Asiyada havanın çirklənməsi",
     "Planetdə qlobal istiləşmə"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Bakının regional və qlobal əhəmiyyətini artıran amil hansıdır?",
    "opts": [
     "Stadionların yaşayış yerlərinə yaxınlığı",
     "Küçələrdə tıxacların tez-tez yaranması",
     "Dənizkənarı havanın küləkli keçməsi",
     "Beynəlxalq nəqliyyat yollarının buradan keçməsi"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Xəzərdən əsən küləklər Bakının havasına necə təsir edir?",
    "opts": [
     "Tamamilə qurudur",
     "Heç bir təsir göstərmir",
     "Mülayimləşdirir",
     "Kəskin qızdırır"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Gəzinti zamanı ətraf mühitə qayğıya aid davranış hansıdır?",
    "opts": [
     "Tullantıları çaya atmaq",
     "Bitkiləri qoparıb aparmaq",
     "Tonqalı yanılı qoyub getmək",
     "Tullantıları toplayıb xüsusi yerə qoymaq"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "“Yer kürəsi” və “kənd” məkanları nə ilə daha çox fərqlənir?",
    "opts": [
     "Miqyasları ilə",
     "Maddi olmaları ilə",
     "Komponentlərinin olması ilə",
     "Coğrafiyanın öyrəndiyi məkan olmaları ilə"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Trabzonun turizm obyektləri mətndə hansı miqyasa nümunədir?",
    "opts": [
     "Lokal",
     "Qlobal",
     "Kosmik",
     "Materik"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Əhalinin Şanxayda cəmlənməsinə ən çox nə səbəb olub?",
    "opts": [
     "İqtisadi imkanların genişliyi",
     "Sənayenin zəifliyi",
     "Səhra ikliminin yayılması",
     "Dənizdən uzaq olması"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Hansı fikir səhvdir?",
    "opts": [
     "Komponentlər bir-birinə təsir edir",
     "Obyektlərin məkanda mövqeyi var",
     "Məkanda komponentlər müxtəlifdir",
     "Məkanın mənzərəsi zaman keçdikcə dəyişmir"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Yeni şəhər planlaşdırarkən ilk növbədə nəyi bilmək vacibdir?",
    "opts": [
     "Kompasın ixtiraçısını",
     "Məkanın xüsusiyyətlərini",
     "Qədim xəritələrin rəngini",
     "Ulduzların adlarını"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq6-2-asan": {
  "id": "ksq6-2-asan",
  "code": "KSQ 2",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 2 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Məkanın bələdçisi – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 2,
  "questions": [
   {
    "q": "Xəritə nədir?",
    "opts": [
     "Ərazinin yerdən çəkilmiş fotoşəkli",
     "Hava şəraitini ölçən cihaz",
     "Yerin həqiqi ölçüdə modeli",
     "Yer səthinin şərti işarələrlə kiçildilmiş təsviri"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Planda ərazi necə təsvir olunur?",
    "opts": [
     "Yalnız sözlərlə",
     "Yandan, kəsik şəklində",
     "Aşağıdan yuxarıya",
     "Yuxarıdan, quşbaxışı"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Miqyas nəyi göstərir?",
    "opts": [
     "Məsafənin neçə dəfə kiçildildiyini",
     "Ərazinin neçə yaşı olduğunu",
     "Obyektin hansı rəngdə olduğunu",
     "Ərazidə neçə nəfər yaşadığını"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Üfüqün neçə əsas cəhəti var?",
    "opts": [
     "6",
     "8",
     "2",
     "4"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "İstiqamətləri müəyyən etmək üçün hansı cihazdan istifadə olunur?",
    "opts": [
     "Barometr",
     "Kompas",
     "Termometr",
     "Ruletka"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Şimal istiqamətini gecə hansı ulduza görə tapmaq olar?",
    "opts": [
     "Mars",
     "Günəş",
     "Qütb ulduzu",
     "Venera"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Yer kürəsini Şimal və Cənub yarımkürələrinə nə ayırır?",
    "opts": [
     "Qrinviç meridianı",
     "Ekvator",
     "180° meridianı",
     "Şimal qütbü"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Şimal və Cənub qütblərini birləşdirən yarımçevrələr necə adlanır?",
    "opts": [
     "Miqyas",
     "Paralel",
     "Meridian",
     "Ekvator"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Başlanğıc meridian hansıdır?",
    "opts": [
     "Bakı meridianı",
     "180° meridianı",
     "90° meridianı",
     "Qrinviç meridianı"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Coğrafi enlik haradan hesablanır?",
    "opts": [
     "Qrinviçdən",
     "Ekvatordan",
     "Okean sahilindən",
     "Şimal qütbündən"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Yerin kiçildilmiş modeli necə adlanır?",
    "opts": [
     "Eskiz",
     "Qlobus",
     "Plan",
     "Diaqram"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Fiziki xəritədə hündürlük əsasən nə ilə göstərilir?",
    "opts": [
     "Rənglərlə",
     "Fotoşəkillərlə",
     "Səs siqnalları ilə",
     "Hərflərlə"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Planda obyektləri göstərən simvollar necə adlanır?",
    "opts": [
     "Şərti işarələr",
     "Azimutlar",
     "Koordinatlar",
     "Meridianlar"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "CİS nəyin qısaldılmış adıdır?",
    "opts": [
     "Coğrafi İnformasiya Sistemi",
     "Coğrafi İnkişaf Strategiyası",
     "Coğrafi İstiqamət Sxemi",
     "Coğrafi İqlim Stansiyası"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Coğrafi uzunluq hansı hədlərdə dəyişir?",
    "opts": [
     "0°–360°",
     "0°–90°",
     "0°–180°",
     "90°–180°"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Aerofotoşəkil necə alınır?",
    "opts": [
     "Əl ilə rəsm etməklə",
     "Ölçü lenti ilə",
     "Havadan çəkilməklə",
     "Torpağı qazmaqla"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq6-2-orta": {
  "id": "ksq6-2-orta",
  "code": "KSQ 2",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 2 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Məkanın bələdçisi – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 2,
  "questions": [
   {
    "q": "1:500 ədədi miqyası hansı izahlı miqyasa uyğundur?",
    "opts": [
     "1 sm-də 50 m",
     "1 sm-də 0,5 m",
     "1 sm-də 5 m",
     "1 sm-də 500 m"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "“1 sm-də 2 km” hansı ədədi miqyasdır?",
    "opts": [
     "1:200 000",
     "1:20 000",
     "1:2 000",
     "1:2 000 000"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Şimal ilə şərq arasındakı aralıq cəhət hansıdır?",
    "opts": [
     "Şimal-şərq",
     "Cənub-qərb",
     "Cənub-şərq",
     "Şimal-qərb"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Planda yol və çay hansı şərti işarə ilə göstərilir?",
    "opts": [
     "Rəqəmli",
     "Konturlu",
     "Miqyassız",
     "Xətti"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Meşə və bağ kimi sahəsi olan obyektlər hansı işarə ilə göstərilir?",
    "opts": [
     "Konturlu",
     "Miqyassız",
     "Ox işarəsi",
     "Xətti"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Körpü kimi kiçik, lakin vacib obyektlər planda necə göstərilir?",
    "opts": [
     "Dərinlik şkalası ilə",
     "Dərəcə toru ilə",
     "Konturlu şərti işarə ilə",
     "Miqyassız şərti işarə ilə"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Üzü şərqə dayanan insanın sağında hansı cəhət olar?",
    "opts": [
     "Şimal",
     "Şərq",
     "Cənub",
     "Qərb"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Qütblərə doğru paralellərin uzunluğu necə dəyişir?",
    "opts": [
     "Kiçilir",
     "Böyüyür",
     "Əvvəl kiçilib sonra böyüyür",
     "Dəyişmir"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Eyni paralel üzərindəki obyektlərin nəyi eynidir?",
    "opts": [
     "Yerli vaxtı",
     "Hündürlüyü",
     "Coğrafi uzunluğu",
     "Coğrafi enliyi"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Qrinviç meridianından qərbdəki obyektlər hansı uzunluğa malikdir?",
    "opts": [
     "Şərq uzunluğuna",
     "Qərb uzunluğuna",
     "Cənub enliyinə",
     "Şimal enliyinə"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Nə üçün xəritədə təhriflər yaranır?",
    "opts": [
     "Xəritələr yalnız bir rəngdə çəkilir",
     "Kürəni müstəviyə olduğu kimi köçürmək olmur",
     "Miqyas heç vaxt yazılmır",
     "Peyklər yalnız gecə şəkil çəkir"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "X–XI əsrlərdə qlobus düzəldən alim kimdir?",
    "opts": [
     "Hekatey",
     "Eratosfen",
     "Bell",
     "Biruni"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Miletli Hekatey nə ilə tanınır?",
    "opts": [
     "Telefonu ixtira etməsi ilə",
     "Kompası təkmilləşdirməsi ilə",
     "Qədim xəritə çəkməsi ilə",
     "Süni peyk hazırlaması ilə"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "GPS peykləri Yer səthindən təxminən hansı hündürlükdədir?",
    "opts": [
     "385 000 km",
     "20 000 km",
     "200 km",
     "2 000 km"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Xətti miqyasla məsafə ölçərkən hansı alətdən istifadə olunur?",
    "opts": [
     "Termometr",
     "Pərgar",
     "Teleskop",
     "Barometr"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Azərbaycanın rayonlar üzrə əhali sıxlığı xəritəsi üçün nə bilinməlidir?",
    "opts": [
     "Rayonların yağıntısı və küləyi",
     "Rayonların adı və yaranma tarixi",
     "Rayonların sahəsi və əhalisinin sayı",
     "Rayonların hündürlüyü və çayları"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq6-2-cetin": {
  "id": "ksq6-2-cetin",
  "code": "KSQ 2",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 2 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Məkanın bələdçisi – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 2,
  "questions": [
   {
    "q": "Miqyası 1:10 000 olan planda 5 sm-lik məsafə həqiqətdə neçə metrdir?",
    "opts": [
     "50 m",
     "500 m",
     "200 m",
     "5 000 m"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Həqiqi məsafə 3 km, miqyas “1 sm-də 500 m”-dir. Planda bu neçə sm olar?",
    "opts": [
     "3 sm",
     "15 sm",
     "6 sm",
     "60 sm"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "8 m uzunluğunda divar 20 sm göstərilib. Miqyas neçədir?",
    "opts": [
     "1:400",
     "1:160",
     "1:40",
     "1:4"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Sürəti 5 km/saat olan piyada 1:25 000 planda 10 sm yolu nə qədərə gedər?",
    "opts": [
     "30 dəqiqəyə",
     "2 saata",
     "15 dəqiqəyə",
     "50 dəqiqəyə"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Hansı miqyaslı təsvirdə obyektlər daha ətraflı görünər?",
    "opts": [
     "1:500 000",
     "1:5 000",
     "1:5 000 000",
     "1:50 000"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "40° şimal enliyi və 50° şərq uzunluğundakı nöqtə hansı yarımkürələrdədir?",
    "opts": [
     "Şimal və Şərq",
     "Cənub və Qərb",
     "Cənub və Şərq",
     "Şimal və Qərb"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Aşağıdakı koordinatlardan hansı Cənub və Qərb yarımkürələrindədir?",
    "opts": [
     "20° ş.e., 60° ş.u.",
     "20° ş.e., 60° q.u.",
     "20° c.e., 60° ş.u.",
     "20° c.e., 60° q.u."
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Hansı nöqtələrin yalnız coğrafi enliyi var?",
    "opts": [
     "Qrinviç nöqtələrinin",
     "Ekvator nöqtələrinin",
     "Okean nöqtələrinin",
     "Qütb nöqtələrinin"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Nöqtə A-dan B-yə şimal-şərqə gedilibsə, qayıdış hansı istiqamətdədir?",
    "opts": [
     "Şimal-şərqə",
     "Şimal-qərbə",
     "Cənub-qərbə",
     "Cənub-şərqə"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Arxası cənuba olan adamın solunda hansı cəhət yerləşər?",
    "opts": [
     "Şərq",
     "Qərb",
     "Cənub",
     "Şimal"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Buludlu gecədə, internet olmayan meşədə istiqaməti nə ilə tapmaq etibarlıdır?",
    "opts": [
     "Günəşin vəziyyəti ilə",
     "Kompasla",
     "Qütb ulduzu ilə",
     "Onlayn xəritə ilə"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "CİS-də məlumatlar necə toplanır?",
    "opts": [
     "Yalnız bir ümumi şəkildə",
     "Yalnız səs yazıları şəklində",
     "Yalnız kağız dəftərlərdə",
     "Növünə görə ayrı-ayrı laylarda"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Müasir xəritələr nə üçün qısa müddətdə hazırlana bilir?",
    "opts": [
     "Təhriflər tamamilə yox olduğu üçün",
     "Miqyasdan istifadə edilmədiyi üçün",
     "Süni peyk məlumatlarından istifadə olunduğu üçün",
     "Yalnız əl ilə çəkildiyi üçün"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Qlobusun xəritədən üstünlüyü hansıdır?",
    "opts": [
     "Dəftərdə daşımaq daha asandır",
     "Bütün səthi eyni anda göstərir",
     "Kiçik kəndi daha ətraflı göstərir",
     "Yerin formasını daha düzgün göstərir"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Təcili yardım zəng edənin yerini tez tapmaq üçün nədən istifadə edir?",
    "opts": [
     "CİS və naviqasiyadan",
     "Pərgar və xətkeşdən",
     "Qədim kağız xəritədən",
     "Yağışölçəndən"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Eratosfen xəritəsini nə vaxt çəkmişdir?",
    "opts": [
     "e.ə. 220-ci ildə",
     "XX əsrdə",
     "XI əsrdə",
     "1876-cı ildə"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq6-3-asan": {
  "id": "ksq6-3-asan",
  "code": "KSQ 3",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 3 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Çöl tədqiqatı – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 3,
  "questions": [
   {
    "q": "Bilavasitə ərazidə aparılan praktik araşdırma necə adlanır?",
    "opts": [
     "Arxiv işi",
     "Çöl tədqiqatı",
     "Virtual oyun",
     "Laboratoriya dərsi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Çöl tədqiqatının ilk mərhələsi hansıdır?",
    "opts": [
     "Nəticələrin təqdimatı",
     "Məlumatın təhlili",
     "Tədqiqat sualının qoyulması",
     "Məlumatın toplanması"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Ədədlərlə ifadə olunan məlumatlar necə adlanır?",
    "opts": [
     "Kəmiyyət tipli",
     "Təsviri",
     "Xəyali",
     "Keyfiyyət tipli"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Keyfiyyət tipli məlumata nümunə hansıdır?",
    "opts": [
     "Ərazinin eskizi",
     "Ağacların sayı",
     "Çayın eni (metrlə)",
     "Əhalinin sayı"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Kəmiyyət tipli məlumata nümunə hansıdır?",
    "opts": [
     "Ərazinin fotoşəkli",
     "Sakinin fikri",
     "Çayın eni (metrlə)",
     "Yerin sözlə təsviri"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Temperaturu ölçmək üçün hansı alət lazımdır?",
    "opts": [
     "Kompas",
     "Ruletka",
     "Fotoaparat",
     "Termometr"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Yağıntının miqdarını ölçən alət hansıdır?",
    "opts": [
     "Pərgar",
     "Termometr",
     "Kompas",
     "Yağışölçən"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Himalay dağları hansı qitədədir?",
    "opts": [
     "Asiyada",
     "Afrikada",
     "Avropada",
     "Avstraliyada"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Dünyanın ən yüksək zirvəsi hansıdır?",
    "opts": [
     "Şahdağ",
     "Bazardüzü",
     "Qapıcıq",
     "Everest"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Nepallılar Everesti necə adlandırırlar?",
    "opts": [
     "Samanyolu",
     "Saqarmata",
     "Comolunqma",
     "Menabe"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Tədqiqat zamanı hansı qaydalara mütləq əməl edilməlidir?",
    "opts": [
     "Ticarət qaydalarına",
     "Yarış qaydalarına",
     "Təhlükəsizlik qaydalarına",
     "Oyun qaydalarına"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Xəstəlik və zədə hallarına qarşı özümüzlə nə götürməliyik?",
    "opts": [
     "Musiqi aləti",
     "İlkin tibbi yardım çantası",
     "Qlobus",
     "Teleskop"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Tədqiqatın son mərhələsi hansıdır?",
    "opts": [
     "Nəticələrin təqdimatı",
     "Sualın qoyulması",
     "Məlumatın toplanması",
     "Planın tərtibi"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Anket-sorğu hansı mərhələdə keçirilir?",
    "opts": [
     "Nəticələrin təqdimatı",
     "Mövzunun arxivləşdirilməsi",
     "Sualın qoyulması",
     "Məlumatın toplanması"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Tədqiqat zamanı hansı alət istiqaməti müəyyən edir?",
    "opts": [
     "Ölçü lenti",
     "Kompas",
     "Yağışölçən",
     "Termometr"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Qruplar tədqiqatı günün hansı vaxtında aparmalıdır?",
    "opts": [
     "Günəş doğmazdan çox əvvəl",
     "Gecə yarısı",
     "İşıqlı saatlarda",
     "Qaranlıq düşəndən sonra"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq6-3-orta": {
  "id": "ksq6-3-orta",
  "code": "KSQ 3",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 3 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Çöl tədqiqatı – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 3,
  "questions": [
   {
    "q": "Çöl tədqiqatı mərhələlərinin düzgün ardıcıllığı hansıdır?",
    "opts": [
     "Toplama – sual – təhlil – plan – nəticə",
     "Sual – plan – toplama – təhlil – nəticə",
     "Sual – təhlil – plan – toplama – nəticə",
     "Plan – nəticə – sual – toplama – təhlil"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Tədqiqat planında hansı məsələ öz əksini tapır?",
    "opts": [
     "Yalnız yekun nəticələr",
     "Yalnız tədqiqatın qiymətləndirilməsi",
     "Yalnız hazır diaqramlar",
     "Yer, zaman, iştirakçılar və alətlər"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Birinci mənbədən toplanan məlumat hansıdır?",
    "opts": [
     "İnternetdəki hazır hesabat",
     "Kitabdan götürülmüş cədvəl",
     "Qəzetdə dərc olunmuş məqalə",
     "Çayın dərinliyinin şəxsən ölçülməsi"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "İkinci mənbəyə aid olan hansıdır?",
    "opts": [
     "Özümüzün çəkdiyimiz eskiz",
     "Qəzetdə dərc olunmuş müsahibə",
     "Çayda apardığımız ölçmə",
     "Özümüzün keçirdiyimiz sorğu"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Toplanmış məlumatlar əsasən hansı üç üsulla təhlil edilir?",
    "opts": [
     "Lokal, regional, qlobal",
     "Mətn, riyazi, qrafik",
     "Ağız, əl, göz",
     "Gündəlik, aylıq, illik"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Temperaturun aylar üzrə diaqramı hansı təhlil üsuludur?",
    "opts": [
     "Qrafik",
     "Müsahibə",
     "Xəyali",
     "Mətn"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Cədvəldə saylarla verilən sorğu nəticəsi hansı üsula aiddir?",
    "opts": [
     "Eskiz",
     "Riyazi",
     "Mətn",
     "Müşahidəsiz"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Ümumi tədqiqat ləvazimatına hansı aiddir?",
    "opts": [
     "Ştangen aləti",
     "Rezin çəkmə",
     "Qeyd dəftərçəsi",
     "Yağışölçən"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Çayda ölçmə aparan tədqiqatçıya hansı xüsusi ləvazimat lazımdır?",
    "opts": [
     "Planşet oyunu",
     "Yol nişanı",
     "Rezin çəkmə",
     "Teleskop"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Everestə qalxan alpinistlər nə üçün düşərgələr qururlar?",
    "opts": [
     "Neft axtarmaq üçün",
     "Ticarət mərkəzi açmaq üçün",
     "Meşə salmaq üçün",
     "Hava şəraitinə uyğunlaşmaq üçün"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Saqarmata Milli Parkı nə məqsədlə yaradılıb?",
    "opts": [
     "Yeni şəhər salmaq",
     "Faydalı qazıntı çıxarmaq",
     "Təbiəti qorumaq",
     "Sənayeni inkişaf etdirmək"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Dağ yamaclarındakı tullantılar düzənlikdəki insanlara necə təsir edir?",
    "opts": [
     "Sularla daşınıb su hövzələrini çirkləndirir",
     "Havanı təmizləyir",
     "Heç bir təsir göstərmir",
     "Torpağın münbitliyini artırır"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Məktəb həyətində zibil hansı mənfi hala səbəb olur?",
    "opts": [
     "Havanın rütubətinin azalmasına",
     "Quşların qorunmasına",
     "Suyun təmizlənməsinə",
     "Gəmiricilərin və həşəratların toplanmasına"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Çay sahilində tədqiqat zamanı əsas təhlükə hansıdır?",
    "opts": [
     "Sel və suya düşmə",
     "Buzlaqda oksigen artımı",
     "Metroda sıxlıq",
     "Kosmik toz"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Tədqiqat nəticəsinə verilən cavablar necə olmalıdır?",
    "opts": [
     "Mövzudan kənar",
     "Uzun və təxminlərə əsaslanan",
     "Qısa və faktlara əsaslanan",
     "Yalnız rəylərə əsaslanan"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Himalay dağları təxminən nə qədər məsafəyə uzanır?",
    "opts": [
     "2400 km",
     "24 000 km",
     "8849 km",
     "240 km"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq6-3-cetin": {
  "id": "ksq6-3-cetin",
  "code": "KSQ 3",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 3 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Çöl tədqiqatı – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 3,
  "questions": [
   {
    "q": "“Turist malları mağazaları çox, yerli tələbat malları azdır”. Uyğun tədqiqat sualı hansıdır?",
    "opts": [
     "Şəhərdə hansı növ ticarət obyektləri var?",
     "Turistlər hansı dildə danışır?",
     "Harada nəqliyyat daha sıxdır?",
     "Şəhərin havasını nə çirkləndirir?"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Hansı sırada yalnız kəmiyyət məlumatları verilib?",
    "opts": [
     "Eskiz, fotoşəkil",
     "Müsahibə, əhali sayı",
     "Peyk şəkli, turist sayı",
     "Piyadaların sayı, mağazaların sayı"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Hansı sırada yalnız keyfiyyət məlumatları verilib?",
    "opts": [
     "Fotoşəkil, müsahibə, eskiz",
     "Fotoşəkil, əhali sayı, eskiz",
     "Müsahibə, çayın eni, rəy",
     "Temperatur, yağıntı, sürət"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Sorğuda 200 nəfərdən 12%-i velosipeddən istifadə edir. Bu neçə nəfərdir?",
    "opts": [
     "12",
     "60",
     "24",
     "48"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Ölçmələr 10, 12, 14 °C-dir. Orta temperatur neçədir?",
    "opts": [
     "11 °C",
     "36 °C",
     "13 °C",
     "12 °C"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Hər turist 8 kq zibil atarsa, 150 turist nə qədər zibil atar?",
    "opts": [
     "158 kq",
     "1200 kq",
     "120 kq",
     "12 000 kq"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Küçədə tıxacı öyrənmək üçün ən uyğun üsul hansıdır?",
    "opts": [
     "Müxtəlif saatlarda avtomobilləri saymaq",
     "Yağıntının miqdarını ölçmək",
     "Bir dəfə gecə foto çəkmək",
     "Qədim xəritəni öyrənmək"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Nəticələrin dəqiqliyini artırmağın yolu hansıdır?",
    "opts": [
     "Ölçmələri təkrar aparmaq",
     "Yalnız bir ölçmə ilə kifayətlənmək",
     "Alətsiz təxmin etmək",
     "Uyğun olmayan nəticələri gizlətmək"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Nəticə tədqiqat sualına cavab vermirsə, nə etməli?",
    "opts": [
     "Sualı gizlədib nəticə uydurmalı",
     "Rəqəmləri istənilən kimi dəyişməli",
     "Planı və məlumatları yenidən yoxlamalı",
     "Təqdimatı cavabsız bitirməli"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "“Bakıda nəqliyyat sıxlığını necə azaltmaq olar?” nə sayılır?",
    "opts": [
     "Kəmiyyət göstəricisi",
     "İkinci mənbə",
     "Tədqiqat sualı",
     "Tədqiqat nəticəsi"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Meşədə tədqiqat aparan qrup üçün hansı davranış təhlükəlidir?",
    "opts": [
     "Təcili əlaqə nömrəsini götürmək",
     "Qrupdan ayrılmamaq",
     "Hava proqnozuna baxmaq",
     "Tanımadığı bitkinin dadına baxmaq"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Alyaskada buzlaqların əriməsini öyrənmək üçün hansı məlumat ən faydalıdır?",
    "opts": [
     "Şəhər avtobuslarının rəngi",
     "Ticarət mərkəzlərinin sayı",
     "Müxtəlif illərin peyk şəkilləri",
     "Bir turistin ad günü"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Milli park yaradıldıqdan sonra da çirklənmə davam edirsə, nə lazımdır?",
    "opts": [
     "Su nümunəsi götürməyi dayandırmaq",
     "Turistlərə zibil atmağa icazə vermək",
     "Parkın xəritəsini ləğv etmək",
     "Tədqiqat aparıb tədbirlər görmək"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Saqarmata parkı UNESCO-nun Ümumdünya irsi siyahısına nə vaxt salınıb?",
    "opts": [
     "1997",
     "1979",
     "1961",
     "2009"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Müsahibə və ölçmə apardıqdan sonra növbəti addım nədir?",
    "opts": [
     "Yeni mövzu seçib işi buraxmaq",
     "Məlumatı qruplaşdırıb təhlil etmək",
     "Təhlil etmədən nəticə yazmaq",
     "Planı ilk dəfə tərtib etmək"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Çirklənmiş ərazinin xəritə-sxemi nəyi göstərməyə kömək edir?",
    "opts": [
     "Dağların yaranma fəslini",
     "Zibilin harada çox toplandığını",
     "Alpinistlərin adlarını",
     "Tədqiqatçıların yaşını"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq6-4-asan": {
  "id": "ksq6-4-asan",
  "code": "KSQ 4",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 4 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Kainatı seyr edirəm – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 4,
  "questions": [
   {
    "q": "Bizim qalaktika necə adlanır?",
    "opts": [
     "Süd yolu",
     "Günəş sistemi",
     "Böyük Ayı",
     "Andromeda"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Günəş nədir?",
    "opts": [
     "Kiçik asteroid",
     "Yerin təbii peyki",
     "İşıq və istilik şüalandıran ulduz",
     "Soyuq planet"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Yerin təbii peyki hansıdır?",
    "opts": [
     "Venera",
     "Ay",
     "Mars",
     "Günəş"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Kainatın yaranışı hesab edilən hadisə hansıdır?",
    "opts": [
     "Böyük partlayış",
     "Günəş tutulması",
     "Qabarma",
     "Meteor yağışı"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Gecə və gündüzün növbələşməsinin səbəbi nədir?",
    "opts": [
     "Günəşin Yer ətrafında dövr etməsi",
     "Yerin öz oxu ətrafında fırlanması",
     "Ayın Yer ətrafında fırlanması",
     "Yerin Günəş ətrafında dövr etməsi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Yer öz oxu ətrafında tam dövrü nə qədər vaxta başa vurur?",
    "opts": [
     "365 günə",
     "12 saata",
     "30 günə",
     "24 saata"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Yer hansı istiqamətdə fırlanır?",
    "opts": [
     "Şərqdən qərbə",
     "Şimaldan cənuba",
     "Qərbdən şərqə",
     "Cənubdan şimala"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Günəş səhərlər hansı tərəfdən “çıxır”?",
    "opts": [
     "Qərbdən",
     "Cənubdan",
     "Şimaldan",
     "Şərqdən"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Yerin formasına verilən ad hansıdır?",
    "opts": [
     "Konus",
     "Kub",
     "Silindr",
     "Geoid"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Atmosferə daxil olub Yer səthinə düşən bərk cisim necə adlanır?",
    "opts": [
     "Meteorit",
     "Planet",
     "Ulduz",
     "Peyk"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Xalq arasında “düşən ulduz” adlandırılan işıq izi nədir?",
    "opts": [
     "Komet nüvəsi",
     "Meteor",
     "Qalaktika",
     "Süni peyk"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Planetlər hansı formaya malik soyuq səma cisimləridir?",
    "opts": [
     "Kub formalı",
     "Lent formalı",
     "Kürə formalı",
     "Piramida formalı"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Ayda nə yoxdur?",
    "opts": [
     "Süxurlar",
     "Kraterlər",
     "Gecə və gündüz",
     "Hava və atmosfer"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Qabarma və çəkilməni əsasən nə yaradır?",
    "opts": [
     "Güclü küləklər",
     "Ayın cazibə qüvvəsi",
     "Çayların axını",
     "Vulkan püskürməsi"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Yerin oxu haradan keçir?",
    "opts": [
     "Yerin mərkəzindən",
     "Yalnız ekvator boyunca",
     "Ayın mərkəzindən",
     "Günəşin səthindən"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "“Marslı” romanının müəllifi kimdir?",
    "opts": [
     "Baden Pauell",
     "Aleksandr Bell",
     "Endryu Ueyr",
     "Əbu Reyhan Biruni"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq6-4-orta": {
  "id": "ksq6-4-orta",
  "code": "KSQ 4",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 4 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Kainatı seyr edirəm – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 4,
  "questions": [
   {
    "q": "Fəsillərin yaranmasının səbəbi hansıdır?",
    "opts": [
     "Yerin öz oxu ətrafında fırlanması",
     "Meyilli oxla Günəş ətrafında hərəkət",
     "Ayın Yer ətrafında fırlanması",
     "Yerin Aya yaxınlaşıb uzaqlaşması"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Yer Günəş ətrafında tam dövrü nə qədər müddətə edir?",
    "opts": [
     "360 gün düz",
     "365 gün 6 saat 9 dəqiqə",
     "12 saat 25 dəqiqə",
     "24 saat 56 dəqiqə"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Yerin oxu orbit müstəvisinə hansı bucaq altında meyillidir?",
    "opts": [
     "180°",
     "90°",
     "66,5°",
     "23°-dən az"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Ekvatorda gündüzün uzunluğu ilboyu neçə saatdır?",
    "opts": [
     "24",
     "6",
     "18",
     "12"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Şimal yarımkürəsində yay olanda Cənub yarımkürəsində hansı fəsil olur?",
    "opts": [
     "Yay",
     "Payız",
     "Qış",
     "Yaz"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Yer hansı hissədə batıq, hansı hissədə qabarıqdır?",
    "opts": [
     "Şimalda batıq, cənubda qabarıq",
     "Qütblərdə batıq, ekvatorda qabarıq",
     "Şərqdə batıq, qərbdə qabarıq",
     "Ekvatorda batıq, qütblərdə qabarıq"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Gün ərzində ən yüksək temperatur nə vaxt müşahidə olunur?",
    "opts": [
     "Günəş doğmazdan əvvəl",
     "Gecə yarısında",
     "Günəş yüksəkdə olan günorta saatlarında",
     "Günəş batdıqdan çox sonra"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Ay Yerdən təqribən nə qədər məsafədədir?",
    "opts": [
     "20 min km",
     "940 min km",
     "38 min km",
     "385 min km"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Ayın səthində kraterlərin çox olmasının səbəbi nədir?",
    "opts": [
     "Sıx meşələr",
     "Atmosferin olmaması",
     "Okeanların çoxluğu",
     "Güclü yağışlar"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Qabarma prosesi təxminən hansı müddətdən bir təkrarlanır?",
    "opts": [
     "6 saat düz",
     "1 il",
     "12 saat 25 dəqiqə",
     "24 gün"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Qabarma hündürlüyü 16 m-ə çatan yer hansıdır?",
    "opts": [
     "Fandi buxtası",
     "Tuz gölü",
     "Sarısu gölü",
     "Xəzər sahili"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Ekvator ərazisində temperaturun yüksək olmasının səbəbi nədir?",
    "opts": [
     "Şüaların düz bucağa yaxın düşməsi",
     "Gecələrin olmaması",
     "Günəşə okeanların yaxın olması",
     "Ayın cazibəsinin olmaması"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Peyklər mənşəyinə görə necə qruplaşdırılır?",
    "opts": [
     "Isti və soyuq",
     "İri və parlaq",
     "Daxili və xarici",
     "Təbii və süni"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "2019-cu ildə Ayın görünməyən tərəfinə gəmi endirən ölkə hansıdır?",
    "opts": [
     "Hindistan",
     "Rusiya",
     "Yaponiya",
     "Çin"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "2013-cü ildə güclü meteor partlaması harada baş verib?",
    "opts": [
     "Çelyabinsk vilayətində",
     "Alyaskada",
     "Arizona ştatında",
     "Ankarada"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Dinozavrların məhvi ilə bağlı ən çox qəbul edilən versiya hansıdır?",
    "opts": [
     "Yerə meteor düşməsi",
     "Ayın parçalanması",
     "Günəşin tutulması",
     "Güclü qabarma"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq6-4-cetin": {
  "id": "ksq6-4-cetin",
  "code": "KSQ 4",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 4 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Kainatı seyr edirəm – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 4,
  "questions": [
   {
    "q": "Yerin oxu orbit müstəvisinə perpendikulyar olsaydı, nə baş verərdi?",
    "opts": [
     "Fəsillər dəyişməzdi",
     "Gecə-gündüz yaranmazdı",
     "Ay tutulması olmazdı",
     "Yer fırlanmazdı"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Yer öz oxu ətrafında fırlanmasaydı, hansı hadisə 24 saatda təkrarlanmazdı?",
    "opts": [
     "Yerin Günəş ətrafında dövrü",
     "Ayın Yerdən uzaqlığı",
     "Süxurların yaranması",
     "Gecə ilə gündüzün növbələşməsi"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "22 iyunda hansı yerdə gündüz daha uzundur?",
    "opts": [
     "60° şimal enliyində",
     "30° cənub enliyində",
     "Ekvatorda",
     "60° cənub enliyində"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Dekabrda Şimal yarımkürəsi üçün hansı fikir doğrudur?",
    "opts": [
     "Yay fəsli hökm sürür",
     "Gündüz hər yerdə 12 saatdır",
     "Gündüzlər qısa, gecələr uzundur",
     "Gündüzlər uzun, gecələr qısadır"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Azərbaycanda havanın Çaddan sərin olmasının səbəbi nədir?",
    "opts": [
     "Gecələrin heç olmaması",
     "Günəşin ondan daha kiçik görünməsi",
     "Ekvatora daha yaxın yerləşməsi",
     "Günəş şüalarının daha kiçik bucaqla düşməsi"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Bakıda və ondan xeyli şərqdəki şəhərdə Günəş necə çıxır?",
    "opts": [
     "Şərqdəki şəhərdə heç vaxt",
     "Bakıda daha tez",
     "Şərqdəki şəhərdə daha tez",
     "Hər ikisində eyni anda"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Yer şərqdən qərbə fırlansaydı, nə müşahidə olunardı?",
    "opts": [
     "Gün 12 saat olardı",
     "Günəş qərbdən çıxardı",
     "Ay görünməzdi",
     "Fəsillər yox olardı"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Meteoroidin Yer səthinə meteorit kimi çatması nə zaman mümkündür?",
    "opts": [
     "Böyük olub tam yanmadıqda",
     "Kiçik olub tez yandıqda",
     "Ayın arxasında qaldıqda",
     "Atmosferə daxil olmadıqda"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Nə üçün Yerdən Ay müxtəlif formalarda görünür?",
    "opts": [
     "Yer ətrafında dövr edərkən işıqlı hissə fərqli görünür",
     "Buludlar onu hər dəfə parçalayır",
     "Ay hər gün formasını həqiqətən dəyişir",
     "Ay özü işıq saçıb sönür"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Ayda gecə və gündüz temperaturunun kəskin fərqlənməsinin səbəbi nədir?",
    "opts": [
     "Sıx bitki örtüyü",
     "Güclü küləklər",
     "Okeanların genişliyi",
     "Atmosferin olmaması"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Gəmi limana qabarma vaxtı girməyə üstünlük verir. Səbəb nədir?",
    "opts": [
     "Gecə gündüzə çevrilir",
     "Suyun səviyyəsi yüksək olur",
     "Külək tamamilə kəsilir",
     "Suyun səviyyəsi aşağı olur"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Hansı fikir doğrudur?",
    "opts": [
     "Günəş sistemi yalnız ulduzlardan ibarətdir",
     "Günəş sistemi Günəş və onun ətrafındakı cisimlərdir",
     "Qalaktika Günəş sisteminin bir hissəsidir",
     "Günəş Yerin ətrafında fırlanır"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Hansı hadisə Yerin Günəş ətrafında hərəkəti ilə bağlıdır?",
    "opts": [
     "Şəhərlər arasında saat fərqi",
     "Günəşin hər səhər çıxması",
     "Yazın yayla əvəz olunması",
     "Axşamın düşməsi"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Cənub qütbünə yaxınlaşdıqca iyun ayında nə artır?",
    "opts": [
     "Şüaların düşmə bucağı",
     "Havanın temperaturu",
     "Gündüzün uzunluğu",
     "Gecənin uzunluğu"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Nə üçün qütblərə yaxın ərazilər az istilik alır?",
    "opts": [
     "Şüalar düz bucaq altında düşür",
     "Şüalar maili düşüb geniş sahəyə yayılır",
     "Qütblərə Günəş işığı heç çatmır",
     "Qütblər Günəşdən milyon dəfə uzaqdır"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Günəşlə Yer haqqında hansı müqayisə doğrudur?",
    "opts": [
     "Günəş planet, Yer ulduzdur",
     "Hər ikisi ulduzdur",
     "Günəş ulduz, Yer planetdir",
     "Hər ikisi peykdir"
    ],
    "ans": 2,
    "pts": 9
   }
  ]
 },
 "ksq6-5-asan": {
  "id": "ksq6-5-asan",
  "code": "KSQ 5",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 5 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Təbiəti kəşf edirəm – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 5,
  "questions": [
   {
    "q": "Yerin üst bərk qatı necə adlanır?",
    "opts": [
     "Atmosfer",
     "Biosfer",
     "Hidrosfer",
     "Litosfer"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Yeri əhatə edən hava təbəqəsi hansıdır?",
    "opts": [
     "Litosfer",
     "Biosfer",
     "Atmosfer",
     "Hidrosfer"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Yerin su təbəqəsi necə adlanır?",
    "opts": [
     "Atmosfer",
     "Litosfer",
     "Hidrosfer",
     "Troposfer"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Canlıların yaşadığı təbəqə hansıdır?",
    "opts": [
     "Biosfer",
     "Stratosfer",
     "Nüvə",
     "Mantiya"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Hidrosferə hansı aiddir?",
    "opts": [
     "Bulud olmayan hava",
     "Dağlar",
     "Süxurlar",
     "Buzlaqlar"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Yer səthindəki bütün nahamarlıqların cəmi necə adlanır?",
    "opts": [
     "Dövran",
     "Torpaq",
     "İqlim",
     "Relyef"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Torpaq Yerin hansı qatıdır?",
    "opts": [
     "Üst münbit qatı",
     "Qaz qatı",
     "Mərkəzi qatı",
     "Su qatı"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Havanın üfüqi istiqamətdə hərəkəti necə adlanır?",
    "opts": [
     "Rütubət",
     "Külək",
     "Yağıntı",
     "Buxarlanma"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Havadakı su buxarı necə adlanır?",
    "opts": [
     "Külək",
     "Rütubət",
     "Dolu",
     "Təzyiq"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Gözlə görünməyən canlılar necə adlanır?",
    "opts": [
     "Süxurlar",
     "Mikroorqanizmlər",
     "Yırtıcılar",
     "Otyeyənlər"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Bitkilər günəş enerjisindən istifadə edib üzvi maddə yaradır. Bu proses hansıdır?",
    "opts": [
     "Fotosintez",
     "Aşınma",
     "Buxarlanma",
     "Qabarma"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Fotosintez zamanı ətraf mühitə hansı qaz yayılır?",
    "opts": [
     "Neon",
     "Karbon qazı",
     "Hidrogen",
     "Oksigen"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Tuz gölü hansı ölkədədir?",
    "opts": [
     "Braziliya",
     "Nepal",
     "Türkiyə",
     "Misir"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Dünyanın ən böyük səhrası kimi göstərilən hansıdır?",
    "opts": [
     "Amazon",
     "Himalay",
     "Sahara",
     "Menabe"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "“Planetin ağciyərləri” adlandırılan meşələr hansılardır?",
    "opts": [
     "Amazon meşələri",
     "Duzdağ meşələri",
     "Sahara kolluqları",
     "Sibir tundrası"
    ],
    "ans": 0,
    "pts": 9
   },
   {
    "q": "Manqr meşələri harada yayılır?",
    "opts": [
     "Qütb buzlaqlarının üstündə",
     "Su ilə qurunun kəsişdiyi sahillərdə",
     "Uca dağ zirvələrində",
     "Quraq səhra mərkəzində"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq6-5-orta": {
  "id": "ksq6-5-orta",
  "code": "KSQ 5",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 5 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Təbiəti kəşf edirəm – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 5,
  "questions": [
   {
    "q": "Külək, bulud və yağıntı atmosferin hansı qatında yaranır?",
    "opts": [
     "Kosmosda",
     "Litosferdə",
     "Troposferdə",
     "Ən üst qatında"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Atmosferin əhəmiyyətinə hansı aiddir?",
    "opts": [
     "Faydalı qazıntı yaratması",
     "Meteoritlərin qarşısını alması",
     "Okeanları duzlandırması",
     "Zəlzələ törətməsi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Zəlzələ və vulkanlar hansı təbəqədə baş verir?",
    "opts": [
     "Atmosferin üst qatında",
     "Buzlaqlarda",
     "Litosferdə",
     "Biosferin canlılarında"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Süxurlar hansı amillərin təsiri ilə aşınır?",
    "opts": [
     "Yalnız mikroskop işığı",
     "Peyk, komet, ulduz",
     "Külək, su və buz",
     "Miqyas, plan, xəritə"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Torpaq necə əmələ gəlir?",
    "opts": [
     "Dəniz suyunun buxarlanıb duz qoyması ilə",
     "Buludların soyuyub qara çevrilməsi ilə",
     "Çürüntülərin aşınmış süxurlara qarışması ilə",
     "Meteoritlərin kosmosdan düşməsi ilə"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Hansı göllərin suyu adətən içməli olur?",
    "opts": [
     "Axarı olan göllərin",
     "Dənizlə birləşən göllərin",
     "Bütün şoran göllərin",
     "Axarı olmayan göllərin"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Hündürlük artdıqca havanın temperaturu necə dəyişir?",
    "opts": [
     "Aşağı düşür",
     "Dəyişmir",
     "Yüksəlir",
     "Kəskin artır"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Ekvatordan qütblərə doğru temperatur necə dəyişir?",
    "opts": [
     "Azalır",
     "Artır",
     "Sabit qalır",
     "İki dəfə artır"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Tuz gölünün qurumasının səbəbi nədir?",
    "opts": [
     "Göldən çoxlu çayın başlaması",
     "Qışda yağıntının həddən artıq olması",
     "Flaminqoların gölə gəlməsi",
     "Ona tökülən çaylardan suvarmada istifadə"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Yayda Tuz gölünün rənginin dəyişməsi nə ilə bağlıdır?",
    "opts": [
     "Suyun şirinləşməsi ilə",
     "Duzun miqdarının artması ilə",
     "Buzların əriməsi ilə",
     "Balıqların çoxalması ilə"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Yer kürəsində oksigenin əsas mənbəyi hansıdır?",
    "opts": [
     "Dağlardakı süxurlar",
     "Okeanlardakı yosunlar",
     "Qütblərdəki buzlar",
     "Səhralardakı qumlar"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Su dövranını hərəkətə gətirən əsas enerji mənbəyi nədir?",
    "opts": [
     "Günəş",
     "Ay",
     "Vulkanlar",
     "Küləkli buludlar"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Su dövranının ilkin mərhələsi hansıdır?",
    "opts": [
     "Çay axını",
     "Yeraltı axın",
     "Yağıntı",
     "Buxarlanma"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Fotosintez hansı ərazidə daha intensivdir?",
    "opts": [
     "Mərkəzi Asiya səhralarında",
     "Amazon meşələrində",
     "Şimali Afrika səhrasında",
     "Qütbətrafı buzlaqlarda"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Manqr meşələrinin sahillər üçün faydası nədir?",
    "opts": [
     "Dalğaları gücləndirir",
     "Balıqları uzaqlaşdırır",
     "Sahildəki suyu qurudur",
     "Sahilləri dalğalardan qoruyur"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Amerikada 1991-ci ildə qurulan qapalı təcrübə laboratoriyası necə adlanır?",
    "opts": [
     "NASA-2",
     "Saqarmata",
     "Change-4",
     "Biosfer-2"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "ksq6-5-cetin": {
  "id": "ksq6-5-cetin",
  "code": "KSQ 5",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 5 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Təbiəti kəşf edirəm – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 5,
  "questions": [
   {
    "q": "“Biosfer-2” təcrübəsi nəyi göstərdi?",
    "opts": [
     "Küləyin bitkilər üçün rolu yoxdur",
     "Canlılar susuz və qidasız yaşaya bilir",
     "Qapalı mühitdə problem yaranmır",
     "Təbii sistemi süni yaratmaq çox çətindir"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "“Biosfer-2”də süni küləyin təbii küləkdən fərqli olması nəyə səbəb oldu?",
    "opts": [
     "Günəşin tutulmasına",
     "Okeanın duzlanmasına",
     "Ağac budaqlarının qırılmasına",
     "Dağların yaranmasına"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Meşə tamamilə qırılsa, ilk növbədə hansı zəncirvari nəticə gözlənilir?",
    "opts": [
     "Torpaq yuyulur, canlılar yaşayış yerini itirir",
     "Relyef yox olur, iqlim dəyişmir",
     "Torpaq münbitləşir, canlılar çoxalır",
     "Oksigen artır, rütubət yüksəlir"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Hansı zəncir süxur dövranına uyğundur?",
    "opts": [
     "Parçalanma – daşınma – toplanma",
     "Sual – plan – təqdimat",
     "Doğulma – böyümə – təhsil",
     "Buxarlanma – donma – uçma"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Qida zəncirinin düzgün ardıcıllığı hansıdır?",
    "opts": [
     "Dovşan – bitki – tülkü",
     "Tülkü – dovşan – bitki",
     "Bitki – tülkü – dovşan",
     "Bitki – dovşan – tülkü"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Qütbətrafı ərazilərdə fotosintez nə üçün zəifdir?",
    "opts": [
     "Günəş şüaları düz bucaqla düşür",
     "Bitki örtüyü həddən artıq sıxdır",
     "Uzun müddət qaranlıq və soyuq olur",
     "Oksigen həddən artıq azalır"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Manqr meşələrinin qırılması qlobal istiləşməni niyə sürətləndirər?",
    "opts": [
     "Dəniz suyu tam şirinləşər",
     "Günəş Yerə yaxınlaşar",
     "Karbon qazının udulması azalar",
     "Ayın cazibəsi artar"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Sahara süxurlarının kiçik hissələrə parçalanmasına nə səbəb olur?",
    "opts": [
     "Gecə-gündüz temperaturunun kəskin fərqi",
     "İlboyu davam edən şaxta",
     "Sıx meşə köklərinin çoxluğu",
     "Daim yağan güclü leysanlar"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Axarsız göl quraq iqlimdə yerləşirsə, suyu necə olar?",
    "opts": [
     "Buz halında",
     "Duzlu",
     "Şirin",
     "Tamamilə duzsuz"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Komponentlərdən birinin dəyişməsi digərlərinə təsir edir. Səbəb nədir?",
    "opts": [
     "Onlar bir-birindən tam asılı deyil",
     "Hamısı litosferin hissəsidir",
     "Hamısı canlı komponentdir",
     "Onlar təbii sistemdə bir-birinə bağlıdır"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Hansı cütlükdə hər iki komponent cansızdır?",
    "opts": [
     "Bitki və torpaqda yaşayan qurd",
     "Heyvan və relyef",
     "Bakteriya və hava",
     "Süxur və su"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Biosfer haqqında hansı fikir doğrudur?",
    "opts": [
     "Yalnız cansız cisimlərdən ibarətdir",
     "Digər üç təbəqənin təmasda olduğu yerləri əhatə edir",
     "Yalnız Yerin mərkəzində yerləşir",
     "Atmosferdən tamamilə ayrıdır"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Dağın ətəyindən zirvəsinə qalxan turist nəyi hiss edər?",
    "opts": [
     "Temperaturun sabit qalmasını",
     "Gündüzün gecəyə çevrilməsini",
     "Havanın getdikcə soyumasını",
     "Havanın getdikcə istiləşməsini"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Yumşaq və bərk süxurlar haqqında hansı fikir doğrudur?",
    "opts": [
     "Bərk süxurlara daha çox dağlıq relyefdə rast gəlinir",
     "Bərk süxurlar yalnız okean səthində olur",
     "Yumşaq süxurlar ən uca dağları yaradır",
     "Süxurun bərkliyinin relyefə təsiri yoxdur"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Çaylar hansı əlaqələndirici rolu oynayır?",
    "opts": [
     "Yalnız Ay ilə Günəşi birləşdirir",
     "Atmosfer, litosfer və hidrosferi əlaqələndirir",
     "Biosferi Yerdən ayırır",
     "Yalnız iki qalaktikanı birləşdirir"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Lokal təbii sistemə nümunə hansıdır?",
    "opts": [
     "Dünya okeanı",
     "Manqr meşəsi",
     "Günəş sistemi",
     "Bütün Yer kürəsi"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq6-6-asan": {
  "id": "ksq6-6-asan",
  "code": "KSQ 6",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 6 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Yurdumuzun təbiətinə səyahət – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 6,
  "questions": [
   {
    "q": "Azərbaycanın ən uzun çayı hansı cütlükdə verilib?",
    "opts": [
     "Pirsaat və Sumqayıt",
     "Samur və Qanıx",
     "Tərtər və Qabırrı",
     "Kür və Araz"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Kür çayı hara tökülür?",
    "opts": [
     "Qara dənizə",
     "Xəzər dənizinə",
     "Aralıq dənizinə",
     "Sarısu gölünə"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Araz çayı hansı çaya tökülür?",
    "opts": [
     "Kürə",
     "Samura",
     "Qanığa",
     "Tərtərə"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Azərbaycanda ən böyük göl hansıdır?",
    "opts": [
     "Maral göl",
     "Sarısu",
     "Böyük Alagöl",
     "Göygöl"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Böyük Qafqazın ən uca zirvəsi hansıdır?",
    "opts": [
     "Qapıcıq",
     "Bazardüzü",
     "Everest",
     "Kömürköy"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Kiçik Qafqazın ən uca zirvəsi hansıdır?",
    "opts": [
     "Qapıcıq",
     "Şahdağ",
     "Kömürköy",
     "Bazardüzü"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Talış dağlarının ən uca zirvəsi hansıdır?",
    "opts": [
     "Gamış",
     "Bazardüzü",
     "Qapıcıq",
     "Kömürköy"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Ölkəmizi şərqdən hansı dəniz əhatə edir?",
    "opts": [
     "Qırmızı",
     "Aralıq",
     "Xəzər",
     "Qara"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Dəmirağac əsasən hansı bölgənin meşələrində bitir?",
    "opts": [
     "Şirvan",
     "Qobustan",
     "Abşeron",
     "Lənkəran"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Kür boyunca yayılan sıx meşələr necə adlanır?",
    "opts": [
     "Amazon cəngəlliyi",
     "İynəyarpaqlı tayqa",
     "Manqr meşələri",
     "Tuqay meşələri"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Duzdağ mağarası harada yerləşir?",
    "opts": [
     "Naxçıvanda",
     "Lənkəranda",
     "Qubada",
     "Zaqatalada"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Rəngli dağları ilə tanınan yer hansıdır?",
    "opts": [
     "Ucar",
     "Neftçala",
     "Xızı",
     "Salyan"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Şirvan qoruğu hansı heyvanı qorumaq üçün yaradılıb?",
    "opts": [
     "Bəbir",
     "Canavar",
     "Ceyran",
     "Flaminqo"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Xəzərin nadir balıqlarından biri hansıdır?",
    "opts": [
     "Sazan",
     "Forel",
     "Nərə",
     "Köpəkbalığı"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Çay plantasiyaları ilə məşhur bölgə hansıdır?",
    "opts": [
     "Abşeron",
     "Lənkəran",
     "Naxçıvan",
     "Qobustan"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Qızılağac Milli Parkı əsasən nə ilə tanınır?",
    "opts": [
     "Köçəri quşlarla",
     "Uca zirvələri ilə",
     "Qayaüstü rəsmlərlə",
     "Duz mağaraları ilə"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq6-6-orta": {
  "id": "ksq6-6-orta",
  "code": "KSQ 6",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 6 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Yurdumuzun təbiətinə səyahət – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 6,
  "questions": [
   {
    "q": "Böyük Qafqaz dağları ölkəni nədən qoruyur?",
    "opts": [
     "Günəş şüalarından",
     "Soyuq küləklərdən",
     "İsti bulaqlardan",
     "Xəzərin rütubətindən"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Xızı dağlarının qırmızımtıl rənginə nə səbəb olur?",
    "opts": [
     "Daimi qar örtüyü",
     "Süxurlardakı dəmirli birləşmələr",
     "Qayaları örtən duz qatı",
     "Sıx palıd meşələri"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Kür və Araz hansı ölkənin ərazisindən başlayır?",
    "opts": [
     "İran",
     "Türkiyə",
     "Rusiya",
     "Ermənistan"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Kür və Araz ən çox hansı fəsildə bol sulu olur?",
    "opts": [
     "Yazda",
     "Yayda",
     "Qışda",
     "Payızda"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Kür-Araz düzənliyinin iqlimi necədir?",
    "opts": [
     "İlboyu şaxtalı və qarlı",
     "İlboyu rütubətli və leysanlı",
     "Yayı isti, qışı mülayim, yağıntısı az",
     "Yayı sərin, qışı sərt, yağıntısı bol"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Kür-Araz düzənliyi hansı istiqamətə meyillidir?",
    "opts": [
     "Şimala, Bazardüzünə tərəf",
     "Kiçik Qafqaza tərəf",
     "Türkiyəyə tərəf",
     "Xəzər dənizinə tərəf"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Naxçıvana ildə təxminən nə qədər yağıntı düşür?",
    "opts": [
     "1600 mm",
     "2710 mm",
     "27 mm",
     "271 mm"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Lənkəranda hansı meyvələr geniş becərilir?",
    "opts": [
     "Sitrus meyvələri",
     "Yalnız alma",
     "Yalnız ərik",
     "Xurma palması"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Talış dağlarında yağıntı ən çox harada və nə vaxt düşür?",
    "opts": [
     "Düzənliyə qovuşan hissədə, əsasən qışda",
     "Yüksək zirvələrdə, əsasən yayda",
     "Hər yerdə eyni, yalnız yazda",
     "Cənub yamacında, yalnız yayda"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Xəzər dənizi Azərbaycanı hansı küləklərdən qoruyur?",
    "opts": [
     "Atlantikdən gələn rütubətli küləklərdən",
     "Qafqazdan əsən dağ küləklərindən",
     "Mərkəzi Asiyadan gələn quru küləklərdən",
     "Kür boyunca əsən sərin küləklərdən"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Kiçik Qafqazda meşələrin yaranmasında hansı havanın rolu var?",
    "opts": [
     "Mərkəzi Asiyanın tozlu havasının",
     "Qütbdən gələn quru havanın",
     "Atlantikdən gələn rütubətli havanın",
     "Saharadan gələn quru havanın"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Duzdağdakı mağara nə ilə əhəmiyyətlidir?",
    "opts": [
     "İsti bulaqlarının olması ilə",
     "Köçəri quşların qışlaması ilə",
     "Sitrus bağlarının salınması ilə",
     "Duzun müalicəvi əhəmiyyəti ilə"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Şirvan qoruğu neçənci ildə yaradılıb?",
    "opts": [
     "1976",
     "1997",
     "1907",
     "1961"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Sarısu gölü hansı çayla əlaqəlidir?",
    "opts": [
     "Tərtər",
     "Kür",
     "Samur",
     "Qanıx"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Qarabağ dağlarından başlayan çaylar hansı istiqamətlərə axır?",
    "opts": [
     "Qərbə və şimala",
     "Yalnız qərbə",
     "Şərqə və cənuba",
     "Yalnız şimala"
    ],
    "ans": 2,
    "pts": 9
   },
   {
    "q": "Lənkəran dağətəklərindəki bulaqların xüsusiyyəti nədir?",
    "opts": [
     "Çoxu istidir",
     "Hamısı duz mədənidir",
     "Neftlə qarışıqdır",
     "İlboyu donmuş olur"
    ],
    "ans": 0,
    "pts": 9
   }
  ]
 },
 "ksq6-6-cetin": {
  "id": "ksq6-6-cetin",
  "code": "KSQ 6",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 6 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Yurdumuzun təbiətinə səyahət – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 6,
  "questions": [
   {
    "q": "Ucarda 36 °C istilik olarkən Şahdağda qar olmasının əsas səbəbi nədir?",
    "opts": [
     "Coğrafi uzunluq fərqi",
     "Hündürlük fərqi",
     "Əhali sayının fərqi",
     "Saat qurşağı fərqi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Keçmişdə Şirvanda ceyranların azalmasına nə səbəb oldu?",
    "opts": [
     "Sürülərin gətirilməsi və canavarların artması",
     "Duz mədənlərinin açılması",
     "Manqr meşələrinin qırılması",
     "Göllərin həddən artıq dolması"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Şirvan düzündə qoruq yaradılmazdan əvvəl neçə baş ceyran qalmışdı?",
    "opts": [
     "7700",
     "77",
     "7",
     "770"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Tuqay meşələri nə üçün “Azərbaycanın Amazon meşələri” adlanır?",
    "opts": [
     "Çox sıx və keçilməz olduğu üçün",
     "Uca dağ zirvələrində yerləşdiyi üçün",
     "Yalnız palmalardan ibarət olduğu üçün",
     "Amazon çayı ilə suvarıldığı üçün"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Tuqay meşələrinin qırılmasının nəticəsi hansı olub?",
    "opts": [
     "Heyvanların növü və sayı çoxalıb",
     "Kür çayı tamamilə duzlaşıb",
     "Torpaqların münbitliyi kəskin artıb",
     "Bəzi heyvanlar yoxa çıxıb, torpaq pisləşib"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Tuqay meşələrinin Kür boyunca yayılmasını nə ilə izah etmək olar?",
    "opts": [
     "Torpaqların rütubətli olması ilə",
     "Ərazinin yüksək dağlıq olması ilə",
     "Süxurlarda duzun çox olması ilə",
     "Havanın daim şaxtalı olması ilə"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Hansı cütlük düzgün deyil?",
    "opts": [
     "Kömürköy – Talış dağları",
     "Duzdağ – Naxçıvan",
     "Bazardüzü – Böyük Qafqaz",
     "Qapıcıq – Talış dağları"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Kür dağlıq hissədən düzənliyə çıxanda axını necə dəyişir?",
    "opts": [
     "Geriyə dönür",
     "Sürətlənir",
     "Yavaşıyır",
     "Tamamilə dayanır"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Kür və Araz hansı istiqamətdə, əsasən, axır və nəyə görə?",
    "opts": [
     "Dağlara doğru, cazibəyə görə",
     "Şimala doğru, Qütb ulduzuna görə",
     "Xəzərə doğru, relyefin alçalmasına görə",
     "Türkiyəyə doğru, küləklərə görə"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Lənkəranın rəngarəng təbiəti hansı yaxınlıqla bağlıdır?",
    "opts": [
     "Yalnız geniş duz çöllərinin olması",
     "Səhra, buzlaq və okeanın yaxınlığı",
     "Yalnız iri sənaye şəhərlərinin olması",
     "Dağ, düzənlik və dənizin bir-birinə yaxınlığı"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Meşədə ağac gövdələrinin mamır bağlaması nəyin əlamətidir?",
    "opts": [
     "Havanın çox quru olmasının",
     "Torpağın duzlu olmasının",
     "Rütubətin çox olmasının",
     "Güclü neft ehtiyatının"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Yağıntının miqdarı dağlarda hündürlüyə görə necə dəyişir?",
    "opts": [
     "Müəyyən hündürlüyə qədər artır, sonra azalır",
     "Ətəkdən zirvəyə qədər heç dəyişmir",
     "Zirvəyə qədər durmadan artır",
     "Yalnız durmadan azalır"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Kür-Araz düzənliyində bitki örtüyünün kasıb olmasının səbəbi nədir?",
    "opts": [
     "Havanın həmişə soyuq olması",
     "Yağıntının az olması",
     "Günəş işığının çatmaması",
     "Hündürlüyün 4000 m olması"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Talış dağları ölkəyə hansı tərəfdən gələn isti küləklərin qarşısını qismən alır?",
    "opts": [
     "Şimaldan",
     "Qərbdən",
     "Cənubdan",
     "Şimal-qərbdən"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Hansı amil Azərbaycan təbiətinin formalaşmasına aid deyil?",
    "opts": [
     "Ərazidən axan çaylar",
     "Əhalinin danışdığı dil",
     "Dəniz sahilində yerləşməsi",
     "Sərhəd boyu uzanan dağlar"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Sarısu gölünə çoxlu köçəri quşun gəlməsinin səbəbi nədir?",
    "opts": [
     "Uca qayalıqlar",
     "Duz mağaraları",
     "Qalın qar örtüyü",
     "Qamışlıq və bataqlıqlar"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 },
 "ksq6-7-asan": {
  "id": "ksq6-7-asan",
  "code": "KSQ 7",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 7 (Asan)",
  "level": "Asan",
  "icon": "📗",
  "desc": "Dünya bizim evimizdir – asan səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 7,
  "questions": [
   {
    "q": "Cəmiyyətin əsasını nə təşkil edir?",
    "opts": [
     "Bank",
     "Bələdiyyə",
     "Ailə",
     "Şirkət"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Dövlətin əsas qanunu necə adlanır?",
    "opts": [
     "Konstitusiya",
     "Nizamnamə",
     "Büdcə",
     "Müqavilə"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Fərdlərin birliyi nəyi təşkil edir?",
    "opts": [
     "Biosferi",
     "Relyefi",
     "Təbii sistemi",
     "Cəmiyyəti"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Ortaq xüsusiyyətləri olan sosial birlik necə adlanır?",
    "opts": [
     "Kollec",
     "Şirkət",
     "Peyk",
     "Millət"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "QHT nədir?",
    "opts": [
     "Qeyri-hökumət təşkilatı",
     "Qanunvericilik hüquq təsisatı",
     "Qlobal hava təbəqəsi",
     "Qədim həmkarlar təşkilatı"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "“Qrinpis” təşkilatının məqsədi nədir?",
    "opts": [
     "Neft hasil etmək",
     "Təbii mühiti qorumaq",
     "Vergi toplamaq",
     "Telefon istehsal etmək"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Azərbaycanda dövlət dili hansıdır?",
    "opts": [
     "Rus dili",
     "İngilis dili",
     "Azərbaycan dili",
     "Ərəb dili"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Dövlət rəmzlərinə hansı aiddir?",
    "opts": [
     "Pul, bank, birja",
     "Bayraq, gerb, himn",
     "Məktəb, park, stadion",
     "Plan, xəritə, qlobus"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Telefonu 1876-cı ildə kim ixtira edib?",
    "opts": [
     "Aleksandr Bell",
     "Eratosfen",
     "Baden Pauell",
     "Endryu Ueyr"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Skaut hərəkatının banisi kimdir?",
    "opts": [
     "Hekatey",
     "Biruni",
     "Aleksandr Bell",
     "Baden Pauell"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Novruzun ilk çərşənbəsi necə adlanır?",
    "opts": [
     "Od çərşənbəsi",
     "Torpaq çərşənbəsi",
     "Su çərşənbəsi",
     "Yel çərşənbəsi"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Bələdiyyə üzvləri necə seçilir?",
    "opts": [
     "Seçki yolu ilə",
     "İmtahansız təyinatla",
     "İrsən",
     "Püşk atmaqla"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "SOCAR hansı sahədə fəaliyyət göstərir?",
    "opts": [
     "Toxuculuq",
     "Turizm düşərgələri",
     "Neft və qaz",
     "Kitab nəşri"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Türkiyədə “Çocuk bayramı” nə vaxt qeyd olunur?",
    "opts": [
     "9 may",
     "23 aprel",
     "20 mart",
     "1 iyun"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Vətəndaşların dövlət büdcəsinə ödədiyi pul necə adlanır?",
    "opts": [
     "Müavinət",
     "Təqaüd",
     "Pensiya",
     "Vergi"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Cəmiyyətdə peşə bacarıqlarını inkişaf etdirən əsas təhsil ocağı hansıdır?",
    "opts": [
     "Düşərgə",
     "Universitet",
     "Muzey",
     "Uşaq bağçası"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq6-7-orta": {
  "id": "ksq6-7-orta",
  "code": "KSQ 7",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 7 (Orta)",
  "level": "Orta",
  "icon": "📗",
  "desc": "Dünya bizim evimizdir – orta səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 7,
  "questions": [
   {
    "q": "Ailə nəyin əsasında birgə yaşayan sosial qrupdur?",
    "opts": [
     "Eyni iş yerində çalışma",
     "Onlayn tanışlıq",
     "Eyni sinifdə oxuma",
     "Nikah və ya qan qohumluğu"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Hindistanda hansı ailə sistemi geniş yayılıb?",
    "opts": [
     "Valideynsiz yaşayan şagirdlər qrupu",
     "Bir neçə ailənin bir evdə yaşadığı birgə ailə",
     "Yalnız bir nəfərdən ibarət ailə",
     "Ancaq uşaqsız gənc ailə"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Fərd haqqında hansı fikir doğrudur?",
    "opts": [
     "Həm bioloji, həm sosial varlıqdır",
     "Cəmiyyətdən tam asılı deyil",
     "Yalnız bioloji varlıqdır",
     "Digər fərdlərlə tam eynidir"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Dövlətin əsas vəzifələrinə hansı aiddir?",
    "opts": [
     "Hər kəsə eyni peşə seçmək",
     "Ailələrin adət-ənənəsini yazmaq",
     "Qəbul etdiyi qanunlara əməl etməmək",
     "Sərhədləri və təhlükəsizliyi qorumaq"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Dövlət vəzifələrini yerinə yetirmək üçün vəsaiti əsasən haradan toplayır?",
    "opts": [
     "Yalnız reklam satışından",
     "Ailə hədiyyələrindən",
     "Vergilərdən",
     "Skaut üzvlük haqlarından"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Bələdiyyənin gördüyü işlərə hansı aiddir?",
    "opts": [
     "Konstitusiyanın qəbulu",
     "Diplomatik səfirlik açılması",
     "Sərhəd qoşunlarının idarəsi",
     "Abadlıq və yolların təmiri"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "İşçilərin sosial hüquqlarını müəssisədə hansı təşkilat qoruyur?",
    "opts": [
     "Həmkarlar təşkilatı",
     "Universitetlər birliyi",
     "Skaut düşərgəsi",
     "Türk Şurası"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Azərbaycan Skautları Assosiasiyası nə vaxt təsis olunub?",
    "opts": [
     "1997",
     "2009",
     "1907",
     "1961"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Skautçuların devizi hansıdır?",
    "opts": [
     "Təbiətdən hər şeyi götürək",
     "Hər gün yeni rekord vuraq",
     "Hər gün bir xeyirxah iş görək",
     "Yalnız özümüzü düşünək"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "“Qrinpis” hərəkatı hansı etirazlarla yaranıb?",
    "opts": [
     "Nepalda dağ turizmi",
     "Londonda telefon sınaqları",
     "Alyaska yaxınlığındakı nüvə sınaqları",
     "Ankarada bayram tədbirləri"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Türkdilli Dövlətlərin Əməkdaşlıq Şurası nə vaxt yaradılıb?",
    "opts": [
     "2009",
     "1920",
     "1997",
     "1971"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "TDT-nin birgə layihəsinə nümunə hansıdır?",
    "opts": [
     "Saqarmata parkı",
     "Ortaq türk əlifbası",
     "Biosfer-2 laboratoriyası",
     "Change-4 aparatı"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Novruzun dördüncü çərşənbəsindən sonra insanlar nəyə başlayır?",
    "opts": [
     "Buz ovuna",
     "Qış tədarükünə",
     "Əkin işlərinə",
     "Məhsul bayramına"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "Alman ailələrində 18 yaşlı övladlar, əsasən, nə edir?",
    "opts": [
     "Uşaq bağçasına gedir",
     "Təhsildən tam uzaqlaşır",
     "Mütləq birgə ailədə qalır",
     "Müstəqil mövqe qurmağa başlayır"
    ],
    "ans": 3,
    "pts": 8
   },
   {
    "q": "Vətəndaşın vəzifəsinə hansı aiddir?",
    "opts": [
     "Vergidən yayınmaq",
     "Qanunlara riayət etmək",
     "Ətraf mühiti çirkləndirmək",
     "Dövlət rəmzlərini dəyişmək"
    ],
    "ans": 1,
    "pts": 9
   },
   {
    "q": "Diplomatik əlaqələr əsasən hansı münasibətləri ifadə edir?",
    "opts": [
     "Ailədaxili",
     "Siyasi",
     "Astronomik",
     "Geoloji"
    ],
    "ans": 1,
    "pts": 9
   }
  ]
 },
 "ksq6-7-cetin": {
  "id": "ksq6-7-cetin",
  "code": "KSQ 7",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "6-cı sinif · KSQ 7 (Çətin)",
  "level": "Çətin",
  "icon": "📗",
  "desc": "Dünya bizim evimizdir – çətin səviyyə.",
  "pass": 50,
  "time": 2700,
  "shuffle": true,
  "grade": 6,
  "num": 7,
  "questions": [
   {
    "q": "Şirkətin ağac əkməsi hansı məsuliyyətə aiddir?",
    "opts": [
     "Hüquqi",
     "Ekoloji",
     "Ailə",
     "İqtisadi"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Şirkətin vergini vaxtında ödəməsi hansı məsuliyyətdir?",
    "opts": [
     "Mədəni",
     "Qohumluq",
     "Ekoloji",
     "İqtisadi"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Şirkətin bayram şənliyinə sponsorluq etməsi hansı məsuliyyətdir?",
    "opts": [
     "Hərbi",
     "Ekoloji",
     "Sosial",
     "Geoloji"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Hansı sıra kiçikdən böyüyə sosial birlikləri göstərir?",
    "opts": [
     "Cəmiyyət – ailə – fərd",
     "Fərd – ailə – cəmiyyət",
     "Fərd – cəmiyyət – ailə",
     "Ailə – fərd – cəmiyyət"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Millət və dövlət haqqında hansı fikir doğrudur?",
    "opts": [
     "Bir dövlətdə bir neçə millət yaşaya bilər",
     "Bir dövlətdə yalnız bir millət yaşayır",
     "Millət dövlətin yazılı qanunudur",
     "Dövlət insanlar olmadan yaranır"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Ailə qaydalarının dövlət qanunlarından fərqi nədir?",
    "opts": [
     "Ailə qaydalarını parlament qəbul edir",
     "Ailə qaydaları Konstitusiyadan üstündür",
     "Ailə qaydaları, adətən, yazılı nizamlanmır",
     "Dövlət qanunları heç vaxt yazılmır"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "QHT-ni bələdiyyədən fərqləndirən əsas cəhət nədir?",
    "opts": [
     "Hökumətdən asılı olmayan könüllü qurum olması",
     "Sosial problemlərlə maraqlanması",
     "İnsanlardan ibarət olması",
     "Üzvlərinin cəmiyyətdə yaşaması"
    ],
    "ans": 0,
    "pts": 5
   },
   {
    "q": "Rəqəmsal vətəndaş üçün düzgün davranış hansıdır?",
    "opts": [
     "Başqasının adından yazışmaq",
     "Yoxlanmamış xəbəri dərhal yaymaq",
     "Resurslardan məsuliyyətlə və təhlükəsiz istifadə",
     "Şifrəsini tanımadığı şəxslərlə bölüşmək"
    ],
    "ans": 2,
    "pts": 5
   },
   {
    "q": "Qlobal vətəndaşlıq düşüncəsinə zidd fikir hansıdır?",
    "opts": [
     "Sərvətlərdən qənaətlə istifadə etmək",
     "Qadın və kişi hüquqlarını bərabər saymaq",
     "Ekoloji problemin həllinə lokaldan başlamaq",
     "İnsanları irqlərə ayırıb üstünlük vermək"
    ],
    "ans": 3,
    "pts": 5
   },
   {
    "q": "Xaricdə yaşayan Azərbaycan vətəndaşı nə etməlidir?",
    "opts": [
     "Yerli qanunlara əməl etməməli",
     "Yerli qanun və adətlərə hörmət etməli",
     "Öz mədəniyyətini tamamilə unutmalı",
     "Vətəni ilə əlaqəni kəsməli"
    ],
    "ans": 1,
    "pts": 5
   },
   {
    "q": "Mobil və internet əlaqələrinin iqtisadiyyata təsiri hansıdır?",
    "opts": [
     "Şirkət məhsulunu başqa ölkələrdə sata bilir",
     "Reklam yayılmasının qarşısını alır",
     "Ölkələrarası ticarəti qeyri-mümkün edir",
     "Problemlərin həllini aylarla ləngidir"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Lokal əlaqəyə nümunə hansıdır?",
    "opts": [
     "Beynəlxalq vebinar keçirilməsi",
     "TDT sammitinin keçirilməsi",
     "Qonşunun qonşuya kömək etməsi",
     "İki qitənin ticarət müqaviləsi"
    ],
    "ans": 2,
    "pts": 8
   },
   {
    "q": "İş yerində gənclərin təcrübəlilərlə çalışması nəyə müsbət təsir edir?",
    "opts": [
     "Günün uzunluğuna",
     "İşin keyfiyyətinə və intizama",
     "Relyefin formasına",
     "Yerin fırlanma sürətinə"
    ],
    "ans": 1,
    "pts": 8
   },
   {
    "q": "Azərbaycan mədəniyyətində Şərq və Qərb çalarlarının birləşməsi nə ilə bağlıdır?",
    "opts": [
     "Şərqlə Qərbin qovşağında yerləşməsi ilə",
     "Okeanın ortasında yerləşməsi ilə",
     "Cənub yarımkürəsində olması ilə",
     "Dünyadan təcrid olunması ilə"
    ],
    "ans": 0,
    "pts": 8
   },
   {
    "q": "Konstitusiya ilə başqa sənəd ziddiyyət təşkil etsə, hansı üstündür?",
    "opts": [
     "Ailə ənənəsi",
     "Şirkət nizamnaməsi",
     "Skaut qaydaları",
     "Konstitusiya"
    ],
    "ans": 3,
    "pts": 9
   },
   {
    "q": "Novruz çərşənbələrinin adları nə ilə bağlıdır?",
    "opts": [
     "Türk dövlətlərinin adları ilə",
     "Planetlərin adları ilə",
     "Peşələrin adları ilə",
     "Təbiətin əsas komponentləri ilə"
    ],
    "ans": 3,
    "pts": 9
   }
  ]
 }
};
