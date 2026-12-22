// Sınaq imtahanlarının sualları (KSQ, BSQ, MİQ). Yeni imtahan əlavə etmək üçün bu obyektə yeni açar yazın (ən yeni imtahanı obyektin ƏN ƏVVƏLİNƏ yazın: portalda kartlar bu ardıcıllıqla göstərilir).
// Sahələr: pass (keçid balı), time (saniyə, 0 = vaxt limiti yoxdur), questions[{q, opts, ans, img?, exp?}]
// Word (.docx) başlığı üçün istəyə bağlı sahələr: grade (sinif, məs. 6), num (imtahan nömrəsi, məs. 2) və sualda pts (bal; verilməsə 1 yazılır); pass (keçid üçün tələb olunan bal).
// grade və num verilməsə, başlıqdakı "6-cı sinif" və koddakı sonuncu rəqəmdən (məs. "KSQ 2") götürülür.
// img: şəkil yolu (məs. "https://img.cografiya.org/miq1/sual1.png"); fayl yoxdursa şəkil gizlədilir.
window.EXAMS = {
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
 "ksq9-6": {
 "id": "ksq9-6",
 "code": "KSQ 6",
 "kind": "Kiçik Summativ Qiymətləndirmə",
 "title": "9-cu sinif: KSQ 6",
 "level": "Orta",
 "icon": "📗",
 "desc": "Əhali, demoqrafik siyasət, miqrasiya və əmək ehtiyatları.",
 "pass": 50,
 "time": 2700,
 "shuffle": true,
 "questions": [
  {
   "q": "Avropada vətəndaş statusunda olmayan əcnəbi işçilər necə adlanır?",
   "opts": [
    "passionar",
    "repatriant",
    "volontyor",
    "qastarbayter",
    "retroroman"
   ],
   "ans": 3,
   "pts": 5
  },
  {
   "q": "Latın Amerikasında ən yüksək təbii artımın müşahidə olunduğu ölkələr:",
   "opts": [
    "Argentina, Braziliya, Meksika",
    "Qayana, Surinam, Qviana",
    "Çili, Peru, Uruqvay",
    "Boliviya, Kolumbiya, Venesuela",
    "Beliz, Honduras, Qvatemala"
   ],
   "ans": 4,
   "pts": 5
  },
  {
   "q": "İEÖ-lərdə (I) və İEOÖ-lərdə (II) demoqrafik siyasət çərçivəsində görülən tədbirlər:\n1. Nikah yaşının artırılması\n2. Ali məktəblərdə təhsil alanların ailə qurmasının qarşısının alınması\n3. Körpələrin uşaq müəssisələrinə cəlb edilməsi\n4. Azuşaqlı ailələrdə uşaqların təhsil və tibb xidmətlərinə üstünlük verilməsi\n5. Tibbi xidmət və təhsil ödənişlərinin dövlət hesabına olması\n6. Uşağı az olan valideynlərə güzəştlərin verilməsi\n7. Müavinətlərin verilməsi\n8. Çoxuşaqlı ailələrə və yeni evlənənlərə güzəştlər\n9. Təbliğat tədbirləri\n10. Uzunmüddətli ödənişli analıq məzuniyyəti",
   "opts": [
    "I – 2, 3, 4, 7, 9; II – 1, 5, 6, 8, 10",
    "I – 1, 4, 6, 7, 10; II – 2, 3, 5, 8, 9",
    "I – 3, 5, 7, 8, 10; II – 1, 2, 4, 6, 9",
    "I – 1, 3, 5, 7, 9; II – 2, 4, 6, 8, 10",
    "I – 2, 4, 5, 6, 8; II – 1, 3, 7, 9, 10"
   ],
   "ans": 2,
   "pts": 6
  },
  {
   "q": "İmmiqrasiyanın (I) və emiqrasiyanın (II) üstün olduğu Avropa ölkələri:\n1. Ukrayna, 2. Yunanıstan, 3. Avstriya, 4. Portuqaliya, 5. Fransa, 6. Lüksemburq",
   "opts": [
    "I – 3, 5, 6; II – 1, 2, 4",
    "I – 1, 2, 5; II – 3, 4, 6",
    "I – 4, 5, 6; II – 1, 2, 3",
    "I – 1, 3, 6; II – 2, 4, 5",
    "I – 2, 4, 5; II – 1, 3, 6"
   ],
   "ans": 0,
   "pts": 6
  },
  {
   "q": "Ölkədə əmək ehtiyatları 5,6 mln nəfər, işləməkdən yayınanlar 0,4 mln nəfərdir. İşsizlər işləməkdən yayınan əhalidən 1,5 dəfə çox, ümumi əhali 10 mln nəfər olarsa, hər 100 nəfər iqtisadi cəhətdən fəal işçi neçə nəfər uşaq və təqaüd yaşlı əhalini təmin edir?",
   "opts": [
    "44",
    "79",
    "96",
    "110"
   ],
   "ans": 2,
   "pts": 6
  },
  {
   "q": "Ölkədə işsizlərin sayı 4 milyon nəfər olub iqtisadi cəhətdən fəal əhalinin 2/13 hissəsinə bərabərdirsə, işsizlik səviyyəsini hesablayın:",
   "opts": [
    "30,7%",
    "13,3%",
    "15,4%",
    "23,5%",
    "50%"
   ],
   "ans": 2,
   "pts": 6
  },
  {
   "q": "2011-ci ildə ölkə əhalisi 20 mln, orta illik artım isə 1000 nəfərə 8 nəfər olmuşdur. Artım sürəti saxlanarsa, 2016-cı ildə ölkə əhalisinin sayını min nəfərlə müəyyən edin:",
   "opts": [
    "15500000",
    "20800",
    "21500000",
    "21500",
    "20800000"
   ],
   "ans": 1,
   "pts": 6
  },
  {
   "q": "Ölkənin əhalisi 2000-ci ildə 4 mln nəfər, 2010-cu ildə isə 4168 min nəfər olmuşdur. Orta illik artım faizini hesablayın:",
   "opts": [
    "0,74%",
    "0,36%",
    "0,42%",
    "0,58%",
    "0,88%"
   ],
   "ans": 2,
   "pts": 6
  },
  {
   "q": "Ölkə əhalisi 5 milyon nəfərdir. İl ərzində doğulanlar 84 620, ölənlər 66 840 nəfər olarsa, orta illik təbii artımı müəyyən edin:",
   "opts": [
    "0,4%",
    "1,3%",
    "0,57%",
    "0,78%",
    "1,62%"
   ],
   "ans": 0,
   "pts": 5
  },
  {
   "q": "Qərbi Avropada immiqrasiyanın yaratdığı problemləri seçin:\n1. Miqrasiyada kişilərin üstünlüyü əhalinin cins tərkibinin pozulmasına gətirib çıxarır\n2. Əhalinin sayının artımında olan geriləmələr aradan qalxır\n3. Yerli əhalinin xüsusi çəkisi azalır, şəhər əhalisinin payı yüksəlməkdə davam edir\n4. Təbii artımın azalması demoqrafik siyasət xərclərinin artmasını tələb edir\n5. Əmək qabiliyyətli əhalinin gəlməsi gələcəkdə təqaüd yaşlıların faizini yüksəldə bilər\n6. Əhalinin kəndlərə miqrasiyası əkin sahələrinin azalmasına gətirib çıxarır\n7. Keçmiş müstəmləkələrdən qayıdanların üstünlüyü nəticəsində milli tərkib dəyişmir",
   "opts": [
    "1, 3, 5",
    "2, 4, 6",
    "1, 2, 7",
    "3, 4, 6"
   ],
   "ans": 0,
   "pts": 6
  },
  {
   "q": "Məntiqi ardıcıllığı qurun:\n1. Demoqrafik siyasət yürüdülür\n2. Təbii artım azalır\n3. Yaşlıların sayı artır\n4. Dövlət büdcəsinə vergi ödəmələri azalır",
   "opts": [
    "2, 3, 4, 1",
    "3, 4, 1, 2",
    "3, 2, 1, 4",
    "4, 2, 3, 1",
    "2, 4, 1, 3"
   ],
   "ans": 0,
   "pts": 5
  },
  {
   "q": "Ölkə əhalisi 9 milyon nəfərdir. Onların 3 milyonu 16 yaşa qədər olanlar, 2 milyonu yaşlı təqaüdçülər, 0,6 milyonu isə işsizlərdir. İşsizliyin səviyyəsini müəyyən edin:",
   "opts": [
    "10%",
    "15%",
    "18%",
    "20%",
    "25%"
   ],
   "ans": 1,
   "pts": 6
  },
  {
   "q": "2010-cu il üçün tərtib edilmiş cins-yaş piramidasına əsasən ölkəmizdə orduya çağırışçı çatışmazlığı təqribən neçənci illərdə müşahidə ediləcək?",
   "opts": [
    "2018–2022",
    "2016–2020",
    "2024–2028",
    "2019–2025",
    "2019–2023"
   ],
   "ans": 4,
   "pts": 6,
   "img": "https://img.cografiya.org/ksq/g9k6_q13.png"
  },
  {
   "q": "Təbii artıma görə dünyada ilk yerləri tutan ölkələr:",
   "opts": [
    "Yəmən, Oman",
    "BƏƏ, Qətər",
    "Özbəkistan, Suriya",
    "Uqanda, Burundi",
    "Qana, Tunis"
   ],
   "ans": 3,
   "pts": 5
  },
  {
   "q": "Xəritə-sxemə əsasən Azərbaycanda hər 1000 nəfərə təbii artımın yüksək (I) və aşağı (II) olduğu inzibati rayonları müəyyən edin:",
   "opts": [
    "I – 1, 3, 4; II – 2, 5, 6",
    "I – 1, 2, 5; II – 3, 4, 6",
    "I – 2, 5, 6; II – 1, 3, 4",
    "I – 2, 3, 5; II – 1, 4, 6",
    "I – 1, 3, 5; II – 2, 4, 6"
   ],
   "ans": 3,
   "pts": 6,
   "img": "https://img.cografiya.org/ksq/g9k6_q15.png"
  },
  {
   "q": "Təbii artımın I tipinə aid ölkələrdə iqtisadi fəal əhalinin xüsusi çəkisinin yüksək olmasının səbəbi:",
   "opts": [
    "Yaşlıların və qadınların istehsala geniş cəlb edilməsi",
    "Uşaqların üstünlük təşkil etməsi",
    "Kənd təsərrüfatı və sənayenin zəif inkişafı",
    "Yaşlıların istehsala cəlb edilməməsi",
    "Əhalinin təbii artımının yüksək olması"
   ],
   "ans": 0,
   "pts": 5
  },
  {
   "q": "Ölkələrin demoqrafik inkişafını müqayisə etmək üçün istifadə edilən göstərici:",
   "opts": [
    "Şəhər əhalisinin sayı",
    "Əhalinin sayının ölkənin sahəsinə nisbəti",
    "Emiqrasiyanın immiqrasiyaya nisbəti",
    "Əhalinin mütləq aylıq artımı",
    "Əhalinin təbii artımı"
   ],
   "ans": 4,
   "pts": 5
  },
  {
   "q": "İnkişaf etməkdə olan ölkələrin əhalisinin sürətlə artmasının nəticəsi:",
   "opts": [
    "Ərzaq probleminin azalması",
    "Sənayenin güclü inkişafı",
    "Ərzaq probleminin kəskinləşməsi",
    "Elm və mədəniyyətin sürətli inkişafı",
    "Təbii artımın azalması"
   ],
   "ans": 2,
   "pts": 5
  }
 ],
 "grade": 9
},
 "ksq9-4a": {
 "id": "ksq9-4a",
 "code": "KSQ 4",
 "kind": "Kiçik Summativ Qiymətləndirmə",
 "title": "9-cu sinif: KSQ 4 (I variant)",
 "level": "Orta",
 "icon": "📗",
 "desc": "Ekoloji monitorinq, ekoloji siyasət və təbii zonalar.",
 "pass": 50,
 "time": 2700,
 "shuffle": true,
 "questions": [
  {
   "q": "Əl əməyindən geniş istifadə olunan bitkiçilik sahəsi:",
   "opts": [
    "Taxılçılıq",
    "Üzümçülük",
    "Çəltikçilik",
    "Pambıqçılıq"
   ],
   "ans": 2,
   "pts": 10
  },
  {
   "q": "Stasionar laboratoriya necə ərazilərdə yerləşdirilir?",
   "opts": [
    "Kimya və ya digər istehsal sahələrinin yerləşdiyi məkanda",
    "Su və torpaq örtüyünün təhlil olunduğu məkanda",
    "Su və süxurdan nümunə götürüləcək məkanda",
    "Yalnız su hövzəsi yerləşən məkanda"
   ],
   "ans": 0,
   "pts": 10
  },
  {
   "q": "Hansı təbii zona bütün materiklərdə mövcuddur?",
   "opts": [
    "Səhra və yarımsəhralar",
    "Ekvatorial meşələr",
    "Meşə-çöl və çöllər",
    "Tayqa"
   ],
   "ans": 0,
   "pts": 10
  },
  {
   "q": "GMO-nun qadağan olunduğu ölkə:",
   "opts": [
    "ABŞ",
    "Rusiya",
    "Braziliya",
    "Avstraliya"
   ],
   "ans": 1,
   "pts": 10
  },
  {
   "q": "Aysberqin sudan üstdəki hissəsi 34 m-dir, 2/3 hissəsi isə suyun altındadır. Ümumi qalınlığını tapın.",
   "opts": [
    "102 m",
    "34 m",
    "85 m",
    "17 m"
   ],
   "ans": 0,
   "pts": 10
  },
  {
   "q": "Mini laboratoriya nə məqsədlə istifadə olunur? (Harada tətbiq edilir?)",
   "opts": [
    "Kimya və ya digər istehsal sahələrinin yerləşdiyi məkanda",
    "Su və torpaq örtüyünün təhlil olunduğu məkanda",
    "Su və süxurdan nümunə götürüləcək məkanda",
    "Yalnız su hövzəsi yerləşən məkanda"
   ],
   "ans": 1,
   "pts": 10
  },
  {
   "q": "Hansı landşaft qurşağı Naxçıvanda yoxdur?",
   "opts": [
    "Dağ-çöl",
    "Dağ-meşə",
    "Subnival",
    "Yarımsəhra"
   ],
   "ans": 1,
   "pts": 10
  },
  {
   "q": "«Təbii resurslardan istifadə və zərərli maddələrin tullantıları üçün ödənişlərin yığılması» ekoloji siyasətin hansı istiqamətinə uyğundur?",
   "opts": [
    "Siyasi",
    "İqtisadi",
    "İnzibati",
    "Maarifləndirici və təbliğat"
   ],
   "ans": 1,
   "pts": 10
  },
  {
   "q": "Ekoloji siyasətlə məşğul olan təşkilatlar:",
   "opts": [
    "Qrinpis, ƏÖC",
    "Qrinpis, BMT",
    "Təmiz Şəhər, Qrinpis",
    "Yaşıllar hərəkatı, İKT"
   ],
   "ans": 1,
   "pts": 10
  },
  {
   "q": "Ətraf mühit ekoloji vəziyyətinə görə hansı 5 qrupa ayrılır?",
   "opts": [
    "Qənaətbəxş, gərgin, kritik, böhran, fəlakət",
    "İsti, mülayim, soyuq, quraq, rütubətli",
    "Lokal, milli, regional, materik, qlobal",
    "Təbii, antropogen, texnogen, aqrar, urban"
   ],
   "ans": 0,
   "pts": 10
  }
 ],
 "grade": 9
},
 "ksq9-4b": {
 "id": "ksq9-4b",
 "code": "KSQ 4",
 "kind": "Kiçik Summativ Qiymətləndirmə",
 "title": "9-cu sinif: KSQ 4 (II variant)",
 "level": "Orta",
 "icon": "📗",
 "desc": "Ekoloji monitorinq, ekoloji siyasət və təbii zonalar.",
 "pass": 50,
 "time": 2700,
 "shuffle": true,
 "questions": [
  {
   "q": "Ekoloji monitorinq hansı səviyyələrdə aparılır?",
   "opts": [
    "Lokal, regional, qlobal",
    "Siyasi, iqtisadi, inzibati",
    "Fiziki, kimyəvi, bioloji",
    "Gündəlik, aylıq, illik"
   ],
   "ans": 0,
   "pts": 10
  },
  {
   "q": "Hansı təbii zona Şimali Amerikada yoxdur?",
   "opts": [
    "Çöllər",
    "Savannalar",
    "Ekvatorial meşələr",
    "Arktik səhralar"
   ],
   "ans": 2,
   "pts": 10
  },
  {
   "q": "Mobil laboratoriya nə məqsədlə istifadə olunur? (Harada tətbiq edilir?)",
   "opts": [
    "Kimya və ya digər istehsal sahələrinin yerləşdiyi məkanda",
    "Su və torpaq örtüyünün təhlil olunduğu məkanda",
    "Su və süxurdan nümunə götürüləcək məkanda",
    "Yalnız su hövzəsi yerləşən məkanda"
   ],
   "ans": 2,
   "pts": 10
  },
  {
   "q": "Avrasiya və Şimali Amerikada meşə tədarükçüsü olan ölkələr:",
   "opts": [
    "Rusiya, Kanada",
    "Rusiya, Meksika",
    "Kanada, Fransa",
    "Finlandiya, Kuba"
   ],
   "ans": 0,
   "pts": 10
  },
  {
   "q": "Ən məşhur turizm regionları:",
   "opts": [
    "Havay və Maldiv adaları",
    "Komor və Yeni Torpaq adaları",
    "Antil və Qrenlandiya adaları",
    "Azor və Vrangel adaları"
   ],
   "ans": 0,
   "pts": 10
  },
  {
   "q": "«Orta təhsil sistemində ekoloji biliklərin icbari tədrisi» ekoloji siyasətin hansı istiqamətinə uyğundur?",
   "opts": [
    "Siyasi",
    "İqtisadi",
    "İnzibati",
    "Maarifləndirici və təbliğat"
   ],
   "ans": 3,
   "pts": 10
  },
  {
   "q": "İntrazonal landşaftın yayıldığı ərazilər:",
   "opts": [
    "Böyük Qafqaz, Şirvan düzü",
    "Qanıx-Əyriçay, Sollar düzü",
    "Abşeron yarımadası, Talış dağları",
    "Gəncə-Qazax düzənliyi, Yan silsilə"
   ],
   "ans": 1,
   "pts": 10
  },
  {
   "q": "Əhatə etdiyi əraziyə görə ekoloji böhranın hansı növləri var?",
   "opts": [
    "Təbii, antropogen, qarışıq",
    "Lokal, regional, qlobal",
    "Atmosfer, hidrosfer, litosfer",
    "Qısamüddətli, orta, uzunmüddətli"
   ],
   "ans": 1,
   "pts": 10
  },
  {
   "q": "Antarktidada turizm və elmi tədqiqat işləri hansı aylarda həyata keçirilir?",
   "opts": [
    "Fevral, mart, aprel",
    "Dekabr, yanvar, fevral",
    "May, iyun, iyul",
    "Sentyabr, oktyabr, noyabr"
   ],
   "ans": 1,
   "pts": 10
  },
  {
   "q": "Pampanın yerləşdiyi ölkələr qrupu:",
   "opts": [
    "Argentina, Çili",
    "Argentina, Uruqvay",
    "Braziliya, Uruqvay",
    "Peru, Venesuela"
   ],
   "ans": 1,
   "pts": 10
  }
 ],
 "grade": 9
},
 "bsq8_1": {
  "id": "bsq8_1",
  "code": "BSQ 1",
  "kind": "Böyük Summativ Qiymətləndirmə",
  "title": "8-ci sinif · BSQ 1",
  "level": "Orta",
  "icon": "📕",
  "desc": "İqtisadi coğrafiya, xəritələr və miqyas, coğrafi koordinatlar, saat qurşaqları, litosfer tavaları, passat və musson küləkləri.",
  "pass": 10,
  "time": 1200,
  "shuffle": true,
  "passMsg": "Xəritə, koordinat, saat qurşağı və atmosfer mövzularında biliyin yaxşıdır. Növbəti addım olaraq digər BSQ və MİQ testlərinə keç.",
  "failMsg": "Coğrafi koordinatlarla məsafə hesablama, saat qurşaqları, tematik xəritələr və küləklər mövzularını təkrar edib yenidən cəhd et.",
  "questions": [
   {
    "q": "\"İqtisadi coğrafiya\" terminini ilk dəfə elmə hansı alim gətirmişdir?",
    "opts": ["Q.K. Gül", "M.V. Lomonosov", "B. Budaqov", "M. Lazarev"],
    "ans": 1,
    "exp": "\"İqtisadi coğrafiya\" terminini elmə ilk dəfə rus alimi M.V. Lomonosov gətirmişdir."
   },
   {
    "q": "Yeni ərazilərin kəşf edilib xəritəyə köçürülməsi hansı elmin inkişafına səbəb olmuşdur?",
    "opts": ["Botanika", "Kartoqrafiya", "Fizika", "Okeanologiya"],
    "ans": 1,
    "exp": "Xəritələrin hazırlanması elmi kartoqrafiyadır; yeni kəşflər onun inkişafına güclü təkan vermişdir."
   },
   {
    "q": "Bakıdan başlanğıc meridiana qədər olan məsafəni tapın (Bakı 50° şərq uzunluğunda yerləşir, 40° şm. enliyinin 1° qövsünün uzunluğu 85,4 km-dir).",
    "opts": ["3416 km", "4270 km", "2135 km", "5124 km"],
    "ans": 1,
    "exp": "Məsafə = 50° × 85,4 km = 4270 km."
   },
   {
    "q": "Tematik xəritələrə aid olanları seçin:\n1) fiziki  2) siyasi  3) torpaq  4) iqtisadi  5) əhali  6) kompleks",
    "opts": ["1, 2, 6", "3, 4, 5", "1, 3, 4", "2, 5, 6", "3, 4, 6"],
    "ans": 1,
    "exp": "Torpaq, iqtisadi və əhali xəritələri konkret bir mövzunu əks etdirən tematik xəritələrdir. Fiziki və siyasi xəritələr ümumcoğrafi xəritələrdir."
   },
   {
    "q": "Bu üsul vasitəsilə əhalinin yerləşməsini, heyvanların sayını göstərmək olar. Bu üsul hansıdır?",
    "opts": ["Nöqtələr", "İzoxətlər", "Keyfiyyət fonu", "Areal", "Hərəkət xətləri"],
    "ans": 0,
    "exp": "Nöqtələr üsulu ilə əhalinin yerləşməsi, heyvanların sayı kimi kəmiyyət göstəriciləri xəritədə nöqtələrlə verilir."
   },
   {
    "q": "Bakıda (III saat qurşağı) saat 12:30-dur. Tokioda (IX saat qurşağı) saat neçədir?",
    "opts": ["18:30", "06:30", "21:30", "15:30"],
    "ans": 0,
    "exp": "Saat qurşaqları arasındakı fərq 9 − 3 = 6 saatdır. Tokio şərqdə olduğundan 12:30 + 6 saat = 18:30."
   },
   {
    "q": "İqtisadi və sosial coğrafiyanın sahələrini seçin:\n1) Sənaye coğrafiyası  2) Əhali coğrafiyası  3) İqlimşünaslıq  4) Kənd təsərrüfatı coğrafiyası  5) Hidrologiya  6) Torpaq coğrafiyası",
    "opts": ["1, 2, 4", "1, 3, 5", "2, 4, 6", "3, 5, 6", "1, 4, 6"],
    "ans": 0,
    "exp": "Sənaye, əhali və kənd təsərrüfatı coğrafiyası iqtisadi və sosial coğrafiyaya aiddir. İqlimşünaslıq, hidrologiya və torpaq coğrafiyası fiziki coğrafiyanın sahələridir."
   },
   {
    "q": "1:200 000-dən 1:1 000 000-a qədər olan xəritələr miqyasına görə necə xəritələrdir?",
    "opts": ["Böyük miqyaslı", "Kiçik miqyaslı", "Orta miqyaslı", "Plan miqyaslı"],
    "ans": 2,
    "exp": "Miqyası 1:200 000 ilə 1:1 000 000 arasında olan xəritələr orta miqyaslı xəritələrdir."
   },
   {
    "q": "Bakı şəhəri 40° şm. en. və 50° şq. u.-da yerləşir. Bakı şəhərindən ekvatora qədər məsafəni tapın.",
    "opts": ["5550 km", "5613,4 km", "4440 km", "4611,6 km"],
    "ans": 2,
    "exp": "Meridianın 1° qövsü təxminən 111 km-dir. Məsafə = 40° × 111 km = 4440 km."
   },
   {
    "q": "Tetis okeanının qalıqlarını seçin:\n1) Aralıq dənizi  2) Xəzər dənizi  3) Şimal dənizi  4) Yapon dənizi  5) Qara dəniz  6) Qvineya körfəzi",
    "opts": ["1, 2, 5", "2, 3, 4", "1, 3, 6", "3, 4, 6", "2, 4, 5"],
    "ans": 0,
    "exp": "Aralıq, Xəzər və Qara dənizlər qədim Tetis okeanının qalıqlarıdır."
   },
   {
    "q": "Cümləni tamamlayın: Materik tipli litosfer tavalarının toqquşmasından ______ dağlar yaranır.",
    "opts": ["qırışıqlı", "vulkanik", "bloklu", "günbəzvari"],
    "ans": 0,
    "exp": "Materik tavaları toqquşduqda süxur layları qırışıq əmələ gətirir və qırışıqlı dağlar yaranır (məs. Himalay, Alp)."
   },
   {
    "q": "Passat küləklərinin istiqamətini müəyyənləşdirin.",
    "opts": ["Ekvatordan tropiklərə", "Tropiklərdən ekvatora", "Tropiklərdən mülayim enliklərə", "Qütblərdən mülayim enliklərə"],
    "ans": 1,
    "exp": "Passatlar tropik yüksək təzyiq qurşaqlarından ekvatorial aşağı təzyiq qurşağına doğru əsir."
   },
   {
    "q": "Mussonların təsirinə məruz qalan əraziləri seçin:\n1) Malakka y.a.  2) Madaqaskar a.  3) Alyaska y.a.  4) Kuril a.-rı  5) Şimal d.  6) Yapon d.",
    "opts": ["1, 2, 3", "4, 5, 6", "1, 4, 6", "2, 3, 5"],
    "ans": 2,
    "exp": "Malakka yarımadası, Kuril adaları və Yapon dənizi sahəsi Şərqi və Cənub-Şərqi Asiyanın musson təsirinə məruz qalan ərazilərdir."
   },
   {
    "q": "Yay mussonları haradan haraya əsir?",
    "opts": ["Okeandan quruya", "Qurudan okeana", "Qütblərdən ekvatora", "Mülayim enliklərdən qütblərə"],
    "ans": 0,
    "exp": "Yayda quru qızdığından təzyiq azalır və nəmli hava kütlələri okeandan quruya doğru əsir; bu, yağıntılı yay mussonudur."
   },
   {
    "q": "Xəzər dənizini tədqiq etmiş alim kimdir?",
    "opts": ["B. Budaqov", "M. Müseyibov", "Q.R. Mirzəzadə", "Q. Gül"],
    "ans": 2
   },
   {
    "q": "Tokio (140° ş.u.) hansı saat qurşağındadır?",
    "opts": ["VIII", "VII", "IX", "X"],
    "ans": 2,
    "exp": "Saat qurşağı nömrəsi coğrafi uzunluğun 15°-yə bölünməsi ilə tapılır: 140° : 15° ≈ 9,3, yəni IX saat qurşağı."
   }
  ]
 },
 "ksq": {
  "id": "ksq",
  "code": "KSQ",
  "kind": "Kiçik Summativ Qiymətləndirmə",
  "title": "Coğrafi mövqe və sərhədlər",
  "level": "Asan",
  "icon": "📘",
  "desc": "Azərbaycanın coğrafi mövqeyi, qonşu ölkələri, əsas şəhərləri və inzibati bölgüsü üzrə əsas anlayışlar.",
  "pass": 6,
  "time": 0,
  "shuffle": true,
  "passMsg": "Azərbaycanın coğrafi mövqeyi və sərhədləri üzrə əsas anlayışları yaxşı mənimsəmisən. Növbəti addım olaraq BSQ testinə keç.",
  "failMsg": "Bəzi əsas anlayışlar üzərində yenidən işləmək faydalı olar. Xəritə və Simulyasiya bölməsinə qayıdıb sərhədləri və şəhərləri bir daha nəzərdən keçir.",
  "questions": [
   {
    "q": "Azərbaycanın paytaxtı hansı şəhərdir?",
    "opts": ["Gəncə", "Bakı", "Sumqayıt", "Naxçıvan şəhəri"],
    "ans": 1
   },
   {
    "q": "Azərbaycan hansı dənizin sahilində yerləşir?",
    "opts": ["Qara dəniz", "Aralıq dənizi", "Xəzər dənizi", "Egey dənizi"],
    "ans": 2
   },
   {
    "q": "Aşağıdakılardan hansı Azərbaycanla quru sərhədi olan ölkə DEYİL?",
    "opts": ["Gürcüstan", "İran", "Almaniya", "Rusiya"],
    "ans": 2
   },
   {
    "q": "Azərbaycanın tərkibindəki muxtar respublikanın adı nədir?",
    "opts": ["Qarabağ MR", "Naxçıvan MR", "Lənkəran MR", "Şəki MR"],
    "ans": 1
   },
   {
    "q": "cografiya.org-un xəritəsində Azərbaycanın neçə inzibati ərazisi (rayon və şəhər) qeyd olunub?",
    "opts": ["51", "66", "77", "82"],
    "ans": 2
   },
   {
    "q": "Azərbaycanın əhaliyə görə ikinci böyük şəhəri hansıdır?",
    "opts": ["Sumqayıt", "Gəncə", "Mingəçevir", "Naxçıvan şəhəri"],
    "ans": 1
   },
   {
    "q": "Şəki şəhəri hansı iqtisadi rayona daxildir?",
    "opts": ["Quba-Xaçmaz", "Şəki-Zaqatala", "Gəncə-Qazax", "Aran"],
    "ans": 1
   },
   {
    "q": "Naxçıvan Muxtar Respublikasının paytaxtı hansı şəhərdir?",
    "opts": ["Şərur", "Ordubad", "Naxçıvan şəhəri", "Culfa"],
    "ans": 2
   }
  ]
 },
 "bsq": {
  "id": "bsq",
  "code": "BSQ",
  "kind": "Böyük Summativ Qiymətləndirmə",
  "title": "7-ci sinif I yarımil",
  "level": "Orta",
  "icon": "📗",
  "desc": "Böyük coğrafi kəşflər, Yerin kainatda mövqeyi, ekzogen proseslər, relyef formaları və xəritə miqyası.",
  "pass": 11,
  "time": 900,
  "shuffle": true,
  "passMsg": "Relyef, planetar quruluş və xəritə mövzularında biliyin möhkəmdir. MİQ testi ilə özünü daha peşəkar səviyyədə sına.",
  "failMsg": "Yaxşı nəticə üçün Yerin hərəkətləri, ekzogen proseslər və miqyas mövzularını təkrar et, sonra yenidən cəhd et.",
  "questions": [
   {
    "q": "Vasko Da Qamanın səyahətinin əhəmiyyəti nədir?",
    "opts": ["Hindistana dəniz yolu açıldı", "Yeni dünya kəşf olundu", "Yerin kürə formasında olması sübut olundu", "Vahid dünya okeanının varlığı məlum oldu"],
    "ans": 0
   },
   {
    "q": "Bir nöqtənin digər nöqtəyə nisbətən şaquli xətt üzrə hündürlük fərqi necə adlanır?",
    "opts": ["mütləq hündürlük", "nisbi hündürlük", "azimutal hündürlük", "dəqiq hündürlük"],
    "ans": 1
   },
   {
    "q": "Yer kürəsinin öz xəyali oxu ətrafında tam dövretmə müddəti nə qədərdir?",
    "opts": ["20 saat", "12 saat", "24 saat", "72 saat"],
    "ans": 2
   },
   {
    "q": "Dağları seçin:",
    "opts": ["Himalay, Alp, Qafqaz", "Kotopaxi, Lənkəran, Kolxida", "Amazon, Qafqaz, Kotopaxi", "Alp, Kolxida, Lənkəran"],
    "ans": 0
   },
   {
    "q": "Günəş sisteminin daxili planetlər qrupunu müəyyən edin:",
    "opts": ["Merkuri, Venera, Yer", "Saturn, Uran, Neptun", "Merkuri, Saturn, Uran", "Venera, Yupiter, Neptun"],
    "ans": 0
   },
   {
    "q": "Üzvi aşınma nəyə deyilir?",
    "opts": ["Süxurların suda həll olaraq tərkibini dəyişməsinə", "Küləyin təsirindən süxurların parçalanmasına", "Canlı orqanizmlərin təsirilə süxurların parçalanmasına", "Temperatur dəyişməsindən süxurların parçalanmasına"],
    "ans": 2
   },
   {
    "q": "Ekzogen proseslərə hansılar aiddir?",
    "opts": ["Aşınma, eroziya", "Eroziya, zəlzələ", "Vulkanizm, denudasiya", "Aşınma, tavaların hərəkəti"],
    "ans": 0
   },
   {
    "q": "Materik dayazlığı (şelf) nəyə deyilir?",
    "opts": ["Materikin sualtı davamında 200 metrə qədər dərinlikdəki əraziyə", "Yer səthinin çökmüş hissələrinə", "Okeanda 3000 metrə qədər dərinlikdə olan ərazilərə", "Çökmə süxurların nazik olduğu ərazilərə"],
    "ans": 0
   },
   {
    "q": "Yer hansı planetlərin orbitləri arasında hərəkət edir?",
    "opts": ["Merkuri və Venera", "Venera və Mars", "Yupiter və Saturn", "Mars və Saturn"],
    "ans": 1
   },
   {
    "q": "Yeni dünya dedikdə hansı qitə nəzərdə tutulur?",
    "opts": ["Avropa", "Amerika", "Asiya", "Afrika"],
    "ans": 1
   },
   {
    "q": "1:400000 ədədi miqyasını izahlı miqyasa çevirin:",
    "opts": ["1 sm-də 400 m", "1 sm-də 40 km", "1 sm-də 4 km", "1 sm-də 400 km"],
    "ans": 2
   },
   {
    "q": "Azərbaycandan qərbdə yerləşən ölkələr hansılardır?",
    "opts": ["Portuqaliya, Qazaxıstan, Çin", "Türkiyə, İtaliya, Türkmənistan", "İran, İspaniya, Yunanıstan", "Türkiyə, İtaliya, İspaniya"],
    "ans": 3
   },
   {
    "q": "Yerin öz oxu ətrafında hərəkəti zamanı yaranan hadisələrdən DEYİL:",
    "opts": ["Gecə-gündüz növbələşir", "Fəsillər yaranır", "Brizlər əmələ gəlir", "Coğrafi uzunluqlar arasında yerli vaxt fərqi yaranır"],
    "ans": 1
   },
   {
    "q": "Akkumulyativ düzənlikləri seçin:",
    "opts": ["Qərbi Sibir, Turan, Amazon", "Böyük Səhra, Qərbi Avstraliya, Braziliya", "Qərbi Avstraliya, Amazon, Braziliya", "Böyük Səhra, Qərbi Sibir, Turan"],
    "ans": 0
   },
   {
    "q": "Fəsillərin əmələ gəlməsinin ikinci səbəbini göstərin:",
    "opts": ["Ayın cazibə qüvvəsi", "Yer oxunun orbit müstəvisinə meyilli olması", "Yerin Günəşdən məsafəsinin dəyişməsi", "Günəş şüalarının düşmə bucağının sabit qalması"],
    "ans": 1
   }
  ]
 },
 "bsq2": {
  "id": "bsq2",
  "code": "BSQ 2",
  "kind": "Böyük Summativ Qiymətləndirmə",
  "title": "7-ci sinif · BSQ 2",
  "level": "Orta",
  "icon": "📙",
  "desc": "Atmosfer təzyiqi və küləklər, dəniz və göl növləri, dünyanın ən hündür şəlaləsi, Bakı-Ceyhan neft kəməri, dövlət quruluşu forması, Azərbaycan bölgələri və çaylar.",
  "pass": 7,
  "time": 1200,
  "shuffle": true,
  "passMsg": "Atmosfer, hidrosfer və Azərbaycan bölgələri üzrə biliyin yaxşıdır. Növbəti addım olaraq MİQ testi ilə özünü sına.",
  "failMsg": "Külək növləri, dəniz və göl təsnifatı, çay deltası və Azərbaycan bölgələrinin məhsullarını təkrar edib yenidən cəhd et.",
  "questions": [
   {
    "q": "Normal atmosfer təzyiqi hansı bənddə düzgün verilmişdir?",
    "opts": ["760 mm c.s.", "670 mm c.s.", "706 mm c.s.", "607 mm c.s."],
    "ans": 0,
    "exp": "Dəniz səviyyəsində, 0°C temperaturda normal atmosfer təzyiqi 760 mm civə sütunudur."
   },
   {
    "q": "Xəmsin, Bora, Səmum, Villivilli, Sirokko, Sarma, Mistal nədir?",
    "opts": ["Mobil telefonlar", "Yerli küləklər", "Şəhər adları", "Bitki növləri"],
    "ans": 1,
    "exp": "Bunlar müəyyən ərazilərdə əsən yerli küləklərin adlarıdır (məs. Xəmsin Misirdə, Bora Adriatik sahilində, Mistal Fransada, Sarma Baykalda)."
   },
   {
    "q": "Dənizləri cədvəldəki sətirlərə uyğun qruplaşdırın:\nQara d., Bering d., Filippin d., Azov d., Oxot d., Sulavesi d., Aralıq d., Karib d., Yava d., Qırmızı d., Norveç d., Fici d.\n\nHansı bənddə dənizlər daxili, kənar və adalararası dənizlər üzrə düzgün bölünüb?",
    "opts": [
     "Daxili: Qara, Azov, Aralıq, Norveç; Kənar: Bering, Oxot, Karib, Qırmızı; Adalararası: Filippin, Sulavesi, Yava, Fici",
     "Daxili: Qara, Azov, Aralıq, Qırmızı; Kənar: Bering, Oxot, Karib, Norveç; Adalararası: Filippin, Sulavesi, Yava, Fici",
     "Daxili: Qara, Azov, Qırmızı, Bering; Kənar: Oxot, Karib, Norveç, Aralıq; Adalararası: Filippin, Sulavesi, Yava, Fici",
     "Daxili: Qara, Aralıq, Qırmızı, Yava; Kənar: Bering, Oxot, Karib, Norveç; Adalararası: Filippin, Sulavesi, Azov, Fici"
    ],
    "ans": 1,
    "exp": "Daxili dənizlər materikin içərisinə soxulur (Qara, Azov, Aralıq, Qırmızı). Kənar dənizlər okeanın materik kənarındakı hissəsidir (Bering, Oxot, Karib, Norveç). Adalararası dənizlər adalar arasında yerləşir (Filippin, Sulavesi, Yava, Fici)."
   },
   {
    "q": "Dünyanın ən hündür şəlaləsi hansı şəlalədir və hansı materikdədir?",
    "opts": ["Niaqara – Şimali Amerika", "Viktoriya – Afrika", "Anhel – Cənubi Amerika", "Murrey – Avstraliya"],
    "ans": 2,
    "exp": "Anhel şəlaləsi (təxminən 979 m) Cənubi Amerikada, Venesuelada yerləşir və dünyanın ən hündür şəlaləsidir."
   },
   {
    "q": "Hansı bənddə ancaq göllər verilmişdir?",
    "opts": [
     "Aral, Baykal, Himalay, İssık-Kul, Ladoqa, Masazır",
     "Viktoriya, Çad, Titikaka, Ölü dəniz, Maral göl, Atlantik",
     "Ladoqa, Tanqanika, Xəzər, Göy göl, Baykal, Yuxarı göl",
     "Eyr, Ağzıbirçala, Ontario, Böyük Şor, Qazaxstan"
    ],
    "ans": 2,
    "exp": "A bəndində Himalay (dağ sistemi), B bəndində Atlantik (okean), D bəndində Qazaxstan (ölkə) göl deyil. C bəndindəkilərin hamısı göldür."
   },
   {
    "q": "Bakı-Ceyhan neft kəmərinin keçdiyi ölkələri müəyyən edin:\n1) Rusiya  2) Gürcüstan  3) Ukrayna  4) Azərbaycan  5) Yunanıstan  6) Türkiyə  7) İran",
    "opts": ["1, 4, 6", "2, 4, 5", "3, 4, 7", "2, 4, 6"],
    "ans": 3,
    "exp": "Bakı-Ceyhan boru kəməri Azərbaycan, Gürcüstan və Türkiyə ərazisindən keçərək Aralıq dənizi sahilindəki Ceyhan limanına çatır."
   },
   {
    "q": "Bəzi ölkələr vahid mərkəzdən idarə olunur, bəzi ölkələrdə isə mərkəzi hakimiyyət orqanları ilə yanaşı özünüidarə vahidləri də mövcuddur. Söhbət nədən gedir?",
    "opts": ["Respublika və monarxiyalardan", "İcra nümayəndəliyi və bələdiyyələrdən", "Unitar və federativ ölkələrdən", "Neft məhsulları istehsal edən ölkələrdən"],
    "ans": 2,
    "exp": "Unitar dövlətlər vahid mərkəzdən idarə olunur. Federativ dövlətlərdə isə mərkəzi hakimiyyətlə yanaşı özünüidarə edən subyektlər (ştat, vilayət, kanton və s.) var."
   },
   {
    "q": "Azərbaycanın bölgələrinə uyğun gələn məhsulları müəyyən edin. Hansı bənddə bölgə və məhsul düzgün uyğunlaşdırılıb?",
    "opts": [
     "Lənkəran – çay, limon; Kür-Araz – pambıq; Naxçıvan – ərik, şaftalı; Abşeron – neft",
     "Lənkəran – ərik, şaftalı; Kür-Araz – pambıq; Naxçıvan – çay, limon; Abşeron – neft",
     "Lənkəran – çay, limon; Kür-Araz – neft; Naxçıvan – ərik, şaftalı; Abşeron – pambıq",
     "Lənkəran – pambıq; Kür-Araz – çay, limon; Naxçıvan – neft; Abşeron – ərik, şaftalı"
    ],
    "ans": 0,
    "exp": "Lənkəranın subtropik iqlimi çay və sitrus meyvələrinə, Kür-Araz ovalığı pambıqçılığa, Naxçıvanın quru subtropik iqlimi ərik və şaftalıya əlverişlidir. Abşeron isə neft hasilatı ilə tanınır."
   },
   {
    "q": "Coğrafi anlayışların izahını nəzərə alın: göl nədir, axarlı və axarsız göllər necə fərqlənir? Düzgün izahı seçin.",
    "opts": [
     "Göl – yer səthinin çökəkliyində toplanan su hövzəsidir; axarlı göllərdən çay çıxmır, axarsız göllərdən çay çıxır (məs. Baykal)",
     "Göl – yer səthinin çökəkliyində toplanan və okeanla əlaqəsi olmayan su hövzəsidir; axarlı göllərdən çay çıxır (məs. Baykal), axarsız göllərdən isə çay çıxmır (məs. Xəzər)",
     "Göl – yer səthinin çökəkliyində toplanan və okeanla birbaşa birləşən su hövzəsidir; axarlı göllərdən çay çıxır (məs. Baykal), axarsız göllərdən çay çıxmır (məs. Xəzər)",
     "Göl – yer səthinin çökəkliyində toplanan su hövzəsidir; axarlı göllərin suyu həmişə şirin, axarsız göllərin suyu həmişə duzlu olur"
    ],
    "ans": 1,
    "exp": "Göl okeanla əlaqəsi olmayan, çökəklikdə toplanmış sudur. Axarlı göldən çay çıxır (Baykaldan Anqara), axarsız göldən çay çıxmır (Xəzər, Aral). Suyun şirin və ya duzlu olması axarlılığı müəyyən etmir."
   },
   {
    "q": "Çayların gətirdiyi materiallar onun mənsəbində toplanaraq ______ əmələ gətirir.",
    "opts": ["Alfa", "Beta", "Omeqa", "Delta"],
    "ans": 3,
    "exp": "Çay mənsəbində gətirdiyi çöküntüləri yığaraq delta əmələ gətirir (məs. Nil, Volqa, Missisipi deltası)."
   }
  ]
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
    "opts": ["İnzibati rayon mərkəzi olmayan şəhərə malikdirlər", "Yay və qış otlaqlarına malikdirlər", "İki fiziki-coğrafi vilayətdə yerləşirlər", "Çayları daxili axarsız (qapalı) hövzəyə aiddir", "Qışı quraq keçən mülayim-isti iqlim yarımtipinə rast gəlir"],
    "ans": 2,
    "img": "https://img.cografiya.org/miq1/sual1.png"
   },
   {
    "q": "Xəritə-sxemə əsasən türkdilli dövlət qurumlarını müəyyən edin:",
    "opts": ["2, 3", "3, 5", "2, 4", "1, 5", "2, 6"],
    "ans": 0,
    "img": "https://img.cografiya.org/miq1/sual2.png"
   },
   {
    "q": "A məntəqəsində Günəş 06:20-də çıxırsa, gündüzlə gecənin uzunluqları arasındakı fərqi hesablayın:",
    "opts": ["40 dəqiqə", "20 dəqiqə", "100 dəqiqə", "160 dəqiqə", "80 dəqiqə"],
    "ans": 4
   },
   {
    "q": "Doğru olmayan fikirləri müəyyən edin:\n1. Rütubətlənmə əmsalının vahiddən kiçik olduğu ərazidə səhra və yarımsəhralar yaranır\n2. Podzol torpaqlar qütb işıqlanma qurşağında daha geniş yayılmışdır\n3. Qırmızı-qonur torpaqların yayıldığı ərazilərdə orta illik temperatur qəhvəyi torpaqların yayıldığı ərazilərdəkindən yüksəkdir\n4. Afrikada ekvatorial iqlim qurşağı qərbdən şərqə doğru tam zolaq əmələ gətirir\n5. Böyük Suayrıcı dağlarının qərb ətəkləri boyu səhra təbii zonası rast gəlir\n6. Cənubi Amerika subtropik iqlim qurşağı daxilində yalnız iki iqlim vilayəti (tipi) yayılmışdır",
    "opts": ["2, 3, 5", "2, 5, 6", "1, 3, 5", "2, 4, 6", "1, 3, 6"],
    "ans": 3
   },
   {
    "q": "Verilmiş iqlim diaqramına aid olduğu iqlim qurşağı üçün doğru fikirləri müəyyən edin:\n1. Florida yarımadası bütövlükdə bu iqlim qurşağında yerləşir\n2. Avrasiyada yayılmış bütün tiplərində qış daha rütubətli keçir\n3. Cənubi Azərbaycana rast gəlir\n4. Kanar adalarında rast gəlməsə də, bu adaların aid olduğu ölkədə yayılmışdır\n5. Yayıldığı bütün materiklərin yalnız cənub hissəsində rast gəlir",
    "opts": ["3, 4", "1, 3", "2, 4", "1, 5", "2, 5"],
    "ans": 0,
    "img": "https://img.cografiya.org/miq1/sual5.png"
   },
   {
    "q": "Eyler-Venn diaqramına və xəritə-sxemə əsasən uyğunluğu müəyyən edin:\na. Federativ inzibati-ərazi quruluşuna malikdir\nb. Əhalinin əksəriyyəti Ural dil ailəsinə məxsusdur\nc. Neytral ölkə olub, NATO təşkilatına üzv deyil\nd. Ərazisindən Dunay çayı keçir\ne. Slovakiya və Sloveniya ilə quru sərhədinə malikdir",
    "opts": ["I – 4, II – 3", "I – 4, II – 5", "I – 1, II – 2", "I – 1, II – 3", "I – 2, II – 5"],
    "ans": 0,
    "img": "https://img.cografiya.org/miq1/sual6.png"
   },
   {
    "q": "Ərazisi üç yarımkürədə yerləşən hansı ölkələrin xəritələrinin silindirik proyeksiyada tərtib edilməsi daha məqsədəuyğundur?\n1. Qabon\n2. Keniya\n3. Nigeriya\n4. Kolumbiya\n6. P.Y.Qvineya",
    "opts": ["1, 4", "1, 2, 6", "2, 3, 6", "2, 3, 4", "2, 5, 6"],
    "ans": 1
   },
   {
    "q": "Kiçik Qafqaz tektonik zonasında yerləşən mineral bulaqları müəyyən edin:\n1. Donuzütən\n2. Şirlan\n3. Şıx\n4. Xaşı\n5. Aşağı Ağköprü\n6. Cimi",
    "opts": ["1, 3, 4", "2, 3, 5", "2, 4, 6", "1, 5, 6", "1, 2, 3"],
    "ans": 1
   },
   {
    "q": "Cənubi və Şimali Amerika üçün ümumi əlamətləri müəyyən edin:\n1. NAFTA təşkilatına üzv ölkələr yerləşir\n2. Səhralar digər materiklərə nisbətən daha az sahə tutur\n3. Çaylarının tökülüşü dörd okeana aiddir\n4. Daxili (axarsız) hövzə Afrikaya nisbətən daha kiçik sahə tutur\n5. Suburbanizasiya prosesi səciyyəvidir\n6. Təbii qaz hasil edən ölkələr mövcuddur",
    "opts": ["1, 3, 5", "1, 4, 6", "2, 4, 6", "1, 2, 4", "2, 3, 5"],
    "ans": 2
   },
   {
    "q": "Doğru olmayan fikirləri müəyyən edin:\n1. Monqollar və Ahıska türkləri eyni dil ailəsinə məxsubdur\n2. İvanpa Solar stansiyası yerləşdiyi ölkə Şimal qütb dairəsi ilə kəsişir\n3. Salvador respublikasının sahillərini iki okean suları yuyur\n4. Yer səthinin hər kvadrat santimetr sahəsinə ildə 800 mm yağıntı düşür\n5. Fransanın ərazisi üç yarımkürədə yerləşir və bu ölkənin ərazisində mülayim-kontinental iqlim tipi yayılmışdır\n6. Araz çayının qidalanmasında ən az payı yağış suları, Kür çayında isə yeraltı sular təşkil edir",
    "opts": ["3, 4, 6", "2, 3, 5", "1, 3, 5", "2, 4, 6", "3, 4, 5"],
    "ans": 2
   },
   {
    "q": "Eyni materikdə yerləşən, lakin eroziya bazisi müxtəlif okeanlar olan çayları müəyyən edin:",
    "opts": ["Saluin və Fərat", "Don və Taxo", "Tuqela və İravadi", "Şm.Dvina və Luara", "Maqdalena və San-Fransisko"],
    "ans": 3
   },
   {
    "q": "Əgər Yer kürəsi sxemdəki vəziyyəti alsaydı, aşağıdakı fikirlərdən hansını demək olmazdı?",
    "opts": ["Günəşin zenitdə olduğu ərazinin sahəsi azalardı", "Qütb işıqlanma qurşağının sahəsi artardı", "Mülayim işıqlanma qurşağının sahəsi azalardı", "Qış gündönümündə Bakı şəhərinə günəş şüalarının düşmə bucağı daha kiçik olardı", "Yay gündönümündə Bakıda günorta vaxtı şaquli dirəyin kölgəsi daha qısa olardı"],
    "ans": 0,
    "img": "https://img.cografiya.org/miq1/sual12.png"
   },
   {
    "q": "Doğru fikirləri müəyyən edin:\n1. Filippin arxipelaqı subekvatorial və ekvatorial iqlim qurşağında yerləşir\n2. Siciliya adasında yağıntılar əsasən iyun, iyul, avqust aylarında düşür\n3. Şimal yarımkürəsində səth örtüyünün istilik tutumu Cənub yarımkürəsinə nisbətən daha çoxdur\n4. Orta Sibirdə sutkalıq temperatur amplitudu illik temperatur amplitudundan çoxdur\n5. Braziliya ərazisində ekvatorial, subekvatorial və tropik iqlim qurşaqları yayılmışdır\n6. Karpat dağları əhalinin təbii artımının II tipinə aid olan ölkələrin və İƏO-ların ərazisində yerləşir",
    "opts": ["1, 5, 6", "4, 5, 6", "2, 3, 4", "1, 3, 5", "1, 2, 3"],
    "ans": 0
   },
   {
    "q": "Xəritə-sxemdə Qarabağ iqtisadi rayonuna aid olan və olmayan inzibati rayonlar göstərilmişdir. Bu iqtisadi rayona aid olmayan inzibati rayonların ümumi xüsusiyyətlərini müəyyən edin:\n1. Kürün sağ sahilində yerləşirlər, pambıqçılıq inkişaf etmişdir\n2. Arazın sol sahilində yerləşirlər, payızlıq buğda əkin sahələri var\n3. Eyni iqtisadi rayona aiddirlər\n4. Həm suvarma, həm də dəmyə əkinçiliyi inkişaf etmişdir\n5. 2020-ci il Vətən müharibəsi zamanı işğaldan azad edilibdir",
    "opts": ["2, 3, 5", "1, 5, 6", "1, 2, 3", "1, 4, 6", "2, 3, 4"],
    "ans": 0,
    "img": "https://img.cografiya.org/miq1/sual14.png"
   },
   {
    "q": "Xocavənd inzibati rayonuna aid olan əlamətləri müəyyən edin:\n1. Gəlinqaya zirvəsi yerləşir\n2. Ərazisindən Zəfər yolu keçir\n3. Hadrut qəsəbəsi bu inzibati rayonundadır\n4. Ərazisindən Həkəri çayı keçir\n5. Köndələnçayın mənbəyi yerləşir\n6. Laçın, Qubadlı və Şuşa inzibati rayonları ilə həmsərhəddir",
    "opts": ["2, 3, 5", "1, 5, 6", "1, 2, 3", "1, 4, 6", "2, 3, 4"],
    "ans": 0
   },
   {
    "q": "Doğru fikirləri müəyyən edin:\n1. Quru səthindən buxarlanan suyun miqdarı yağıntıların miqdarından çox olmaz\n2. Vettern gölünün yerləşdiyi ölkə Rusiya ilə həmsərhəddir\n3. Buxarlanma qabiliyyətinin kəmiyyəti Afrika materikinin şimalında cənubuna nisbətən çoxdur\n4. Buxarlanmanın ən böyük qiyməti tropik səhralarda, ən kiçik qiyməti isə okeanların tropik enliklərində müşahidə olunur\n5. Bakı iqtisadi rayonunda ölkə əhalisinin 53 %-i cəmləşmişdir\n6. Ağcabədi və Neftçalada orta illik temperatur Culfa və Xaçmazdan daha yüksəkdir",
    "opts": ["1, 3, 6", "1, 3, 5", "2, 4, 6", "2, 4, 5", "1, 2, 3"],
    "ans": 0
   },
   {
    "q": "Eyler-Venn diaqramına əsasən göllərlə bağlı uyğunluğu müəyyən edin:\n1. Aid olduğu materikin sahəsinə görə ən böyük göldür\n2. Atlantik okeanı hövzəsinə aiddir\n3. Sahillərində üç və daha çox ölkə yerləşir\n4. İki yarımkürədə yerləşir",
    "opts": ["I – 4, II – 3, III – 1, IV – 2", "I – 4, II – 3, III – 2, IV – 1", "I – 1, II – 3, III – 4, IV – 2", "I – 3, II – 4, III – 2, IV – 1", "I – 1, II – 2, III – 3, IV – 4"],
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
    "opts": ["12 nəfər", "8 nəfər", "5 nəfər", "6 nəfər", "3 nəfər"],
    "ans": 3
   },
   {
    "q": "Xəritə-sxemdə rəqəmlərlə verilmiş ölkələrə uyğun gələn əlamətləri müəyyən edin:\na. G-20 ölkələri qrupuna daxildir\nb. Sokotra adası bu ölkəyə məxsusdur\nc. İnzibati-ərazi quruluşuna görə digər üç ölkədən fərqlənir\nd. Ərazisində dünyanın ən dərin çökəkliyi yerləşir\ne. İƏO-lar qrupuna daxildir",
    "opts": ["1-d, 2-a, 3-c, 4-b", "1-c, 2-a, 3-b, 4-d", "1-b, 2-d, 3-a, 4-c", "1-e, 2-c, 3-a, 4-b", "1-b, 2-a, 3-c, 4-d"],
    "ans": 0,
    "img": "https://img.cografiya.org/miq1/sual20.png"
   },
   {
    "q": "Torpaqlara aid doğru fikirləri müəyyən edin:\n1. Torpaqlarda humusun miqdarı səthdən aşağıya doğru artır\n2. Çürüntüsü çox, hissəciklərin ölçüsü iri və məsaməli olan torpaqlar strukturlu torpaqlar adlanır\n3. Torpaqlar zonal təbii komponentlərə daxildir\n4. Dünyanın torpaq fondunun yarıdan çoxunu boz torpaqlar formalaşdırır\n5. Rütubətli və isti iqlim şəraitində, dəmir birləşmələrinin üstün olduğu ərazilərdə torpaqlar qırmızı rəngdədir\n6. Arid zonalarda torpaqların suvarılması prosesi rekultivasiya adlanır",
    "opts": ["1, 4, 6", "1, 3, 5", "1, 2, 4", "2, 3, 6", "2, 3, 5"],
    "ans": 4
   },
   {
    "q": "Kür dağarası çökəkliyi vilayətinə aid olan xüsusiyyətləri müəyyən edin:\n1. Qışı quraq keçən mülayim-isti iqlim yarımtipi yayılmışdır\n2. Şabalıdı və qəhvəyi torpaqlar üstünlük təşkil edir\n3. Gölləri əsasən çay dərə mənşəlidir\n4. Ərazisində yarımsəhra və quru çöl, həmçinin intrazonal landşafta rast gəlinir\n5. Mümbit torpaqlarda sitrus bitkiləri becərilir\n6. İki xarici ölkə ilə həmsərhəddir",
    "opts": ["1, 3, 4", "2, 4, 6", "1, 3, 5", "1, 2, 6", "3, 4, 6"],
    "ans": 0
   },
   {
    "q": "Xəritə-sxemə əsasən uyğunluğu müəyyən edin:\na. Viktoriya, Tanqanika və Nyasa göllərinin hər üçünün sahilində yerləşir\nb. Koysan dil ailəsinə malik olan xalqlar üstünlük təşkil edir\nc. Konstitusiyalı monarxiyadır\nd. Unitar respublikadır\ne. Niger-Kordofan dil ailəsinə mənsub olan xalqlar üstünlük təşkil edir\nf. Zəngin fosfat yataqlarına malikdir",
    "opts": ["1-cf, 2-ae, 3-bd", "1-ac, 2-ef, 3-bd", "1-bd, 2-ae, 3-cf", "1-cf, 2-ab, 3-de", "1-ab, 2-de, 3-cf"],
    "ans": 0,
    "img": "https://img.cografiya.org/miq1/sual23.png"
   },
   {
    "q": "ETİ üçün doğru fikirləri müəyyən edin:\n1. Yeni materialların istehsalı ETİ dövründə istehsalın inkişafının istiqamətlərindən biridir\n2. Maşınqayırmada yeni sahələrin yaranması və köhnə sahələrin sıradan çıxması ETİ-nin təsərrüfatın sahəvi strukturuna təsirinin təzahürüdür\n3. Postsənaye ölkələrdə əhalinin çox hissəsi II və III sektorda çalışır\n4. ETİ-nin təsərrüfatın ərazi strukturuna təsiri İƏO-lərdə təkmərkəzli formanın üstün olmasına səbəb olmuşdur\n5. Texnopolis və texnoparkların yaranması ETİ dövrünün təsərrüfatın inkişafına təsirinin nəticəsidir\n6. ETİ dövründə ekstremal şəraitə malik olan ərazilərin mənimsənilməsi zəifləmişdir",
    "opts": ["1, 2, 5", "3, 4, 5", "1, 3, 5", "2, 3, 6", "2, 4, 6"],
    "ans": 0
   },
   {
    "q": "Sxemdə 5 fərqli məntəqədə iki həftə üçün nisbi rütubətliliyin orta göstəriciləri verilmişdir. İkinci həftədə orta nisbi rütubətliliyi nəzərə alaraq, hansı məntəqədə havanın temperaturunun artdığını müəyyən edin:",
    "opts": ["III və V", "I və III", "I və II", "II və IV", "IV və V"],
    "ans": 1,
    "img": "https://img.cografiya.org/miq1/sual25.png"
   },
   {
    "q": "8° c.e-də yerləşən düzənliyin şimala meylliyi 5°-dir. Hər dəfə bu düzənliyə Günəş şüaları günorta vaxtı 71,5° bucaqla düşür. Həmin tarixlərdə Günəşin zenitdə olduğu enliklər arasındakı məsafə 1:22 200 000 miqyaslı xəritədə neçə sm olar?",
    "opts": ["17,1", "5,8", "18,5", "11,1", "15,8"],
    "ans": 2
   },
   {
    "q": "Valdiz, Ninbo və Kure limanlarının yerləşdiyi ölkələr üçün ümumi əlamətləri müəyyən edin:\n1. Sahillərini yalnız bir okean suları yuyur\n2. İri xammal ixracatçısıdır\n3. Ərazisində musson iqlim tipinə rast gəlir\n4. Çaltık əkin sahələri mövcuddur\n5. Ərazisindən 40° şimal en xətti keçir\n6. Türkdilli ölkələrlə quru sərhədinə malikdir",
    "opts": ["1, 2, 3", "1, 2, 6", "2, 3, 6", "1, 4, 5", "3, 4, 5"],
    "ans": 4
   },
   {
    "q": "Doğru fikirləri müəyyən edin:\n1. Qayalı dağlar və Sixote-Alin dağları Meksika yaylası ilə eyni dağəmələgəlmə mərhələsində yaranmışdır\n2. Xəzər dənizinin sahillərinin mütləq hündürlüyü Eyr gölünün sahillərinin mütləq hündürlüyündən daha çoxdur\n3. Kamçatkada və Yeni Zelandiyanın cənubunda mülayim-dəniz iqlim tipi yayılmışdır\n4. Ölkəmizdə yalnız Kiçik Qafqaz tektonik zonasında landşaft inversiyası müşahidə edilir\n5. Yeraltı sular və bataqlıqlardan qidalanan çayların su sərfi il ərzində kəskin şəkildə dəyişir\n6. Gədəbəy və Yardımlı rayonlarında yura dövrünün çöküntülərinə rast gəlinir",
    "opts": ["1, 2, 6", "2, 4, 5", "1, 3, 4", "1, 5, 6", "2, 3, 4"],
    "ans": 0
   },
   {
    "q": "Cədvələ əsasən uyğunluğu müəyyən edin:",
    "opts": ["1, 4, 6", "1, 2, 3", "2, 3, 6", "2, 4, 6", "1, 4, 5"],
    "ans": 0,
    "img": "https://img.cografiya.org/miq1/sual29.png"
   },
   {
    "q": "Doğru variantı müəyyən edin:\n1. Ekvatorial – humid – laterit\n2. Mülayim – arid – çimli-podzol\n3. Subtropik – humid – sarı\n4. Mülayim – humid – tundra-qleyli\n5. Tropik – arid – boz\n6. Arktik – arid – ibtidai",
    "opts": ["1, 2, 4", "2, 4, 5", "1, 3, 6", "1, 4, 5", "1, 3, 5"],
    "ans": 2
   },
   {
    "q": "Verilən məntəqələri illik yağıntının miqdarının azalması ardıcıllığı ilə düzün:\n1. Şpitsbergen\n2. Havay\n3. Mindanao\n4. Korsika",
    "opts": ["1, 3, 4, 2", "2, 1, 3, 4", "2, 3, 4, 1", "3, 2, 1, 4", "2, 3, 1, 4"],
    "ans": 2
   },
   {
    "q": "Qarayazı və Beşitçay qoruqlarının yerləşdiyi iqtisadi rayonlara oxşar xüsusiyyətləri müəyyən edin:\n1. Yay otlaqlarına malikdirlər\n2. Civə yataqları mövcuddur\n3. Bütün inzibati rayonlar xarici ölkə ilə həmsərhəddir\n4. Əlvan metallurgiya xammalına malikdirlər\n5. Qışı quraq keçən mülayim-isti iqlim və mülayim yarımsəhra və quru çöl iqlim yarımtipinə rast gəlinir\n6. Rayon mərkəzi olmayan şəhərə malikdir",
    "opts": ["1, 4, 5", "1, 2, 3", "2, 3, 6", "4, 5, 6", "1, 4, 6"],
    "ans": 0
   },
   {
    "q": "Doğru göstərilməmişdir:",
    "opts": ["1, 3, 5", "2, 4, 5", "2, 3, 6", "1, 4, 6", "2, 4, 6"],
    "ans": 2,
    "img": "https://img.cografiya.org/miq1/sual33.png"
   },
   {
    "q": "Xəritə-sxemdə rəqəmlərlə göstərilmiş dənizləri müəyyən edin:",
    "opts": ["1-Dürvil, 2-Amundsen", "1-Lazarev, 2-Deyvis", "1-Ueddell, 2-Ross", "1-Ueddell, 2-Birlik", "1-Amundsen, 2-Ross"],
    "ans": 2,
    "img": "https://img.cografiya.org/miq1/sual34.png"
   },
   {
    "q": "Mineral xammal yataqları və istifadə istiqaməti doğru göstərilməmişdir: (Şərti: əlaqə düşü ilə)",
    "opts": ["Ağdaş – kənd təsərrüfatı", "Şahtaxtı – tikinti", "Hökməli – şüşələrin hazırlanması", "İsmayıllı yanar şist – kimya sənayesi", "Çovdar – neft quyularının qazılması"],
    "ans": 0
   },
   {
    "q": "ABŞ (I) və Rusiya Federasiyası (II) və hər ikisi (III) üçün doğru uyğunluğu müəyyən edin:\n1. İki seysmik qurşaqda yerləşir\n2. Ərazisində həm sönmüş, həm də fəaliyyətdə olan vulkanlara rast gəlinir\n3. İri daş kömür ixracatçısıdır\n4. Bir neçə Avropa ölkəsi ilə həmsərhəddir\n5. Havay adaları bir ölkəyə məxsusdur\n6. İƏO-lara daxildir",
    "opts": ["I – 5, II – 6, III – 3", "I – 2, II – 3, III – 5", "I – 1, II – 4, III – 5", "I – 5, II – 4, III – 2", "I – 6, II – 4, III – 1"],
    "ans": 0
   },
   {
    "q": "Türkdilli xalqları müəyyən edin:",
    "opts": ["Noqaylar, avarlar", "Çərkəzlər, çeçenlər", "Tatarlar, şorlar", "İnquşetlər, kabardinlər", "Çuvaşlar, taciklər"],
    "ans": 2
   },
   {
    "q": "Eyler-Venn diaqramına əsasən uyğunluğu müəyyən edin:\na. Əhalisi roman dil qrupuna daxil olub, Rusiya ilə quru sərhədinə malik deyil\nb. Sahillərini Baltik dənizi suları yuyur\nc. Ərazisindən Dunay çayı keçir\nd. Qara dənizə çıxışı olan ən azı iki ölkə ilə həmsərhəddir\ne. Yalnız mövqeyinə görə daxili dənizə çıxışı var",
    "opts": ["1-c, 2-a, 3-d, 4-e, 5-b", "1-b, 2-a, 3-c, 4-d, 5-e", "1-b, 2-d, 3-c, 4-a, 5-e", "1-b, 2-a, 3-e, 4-d, 5-c", "1-e, 2-b, 3-a, 4-c, 5-d"],
    "ans": 2,
    "img": "https://img.cografiya.org/miq1/sual38.png"
   },
   {
    "q": "Doğru olmayan fikirləri müəyyən edin:\n1. Orta Araz vilayətində dağ-kserofit bitkilərinə rast gəlinir\n2. Kalimantan, Tasmaniya və Folkland adalarının sahillərini iki okean suları yuyur\n3. Yamayka, Çili və İndoneziya əlvan metal yataqları ilə zəngindir\n4. Afurca şəlaləsi Böyük Qafqazın şimal-şərqində yerləşir\n5. Atmosferdə olan aerozollar stratosfer təbəqəsində yerləşir\n6. G20 ölkələrinin heç biri \"Qoşulmama hərəkatı\" təşkilatına üzv deyil",
    "opts": ["1, 4, 6", "1, 3, 6", "2, 5, 6", "1, 3, 4", "1, 2, 4"],
    "ans": 2
   },
   {
    "q": "Mülayim dəniz iqlim tipində yerləşən yarımadanı müəyyən edin:",
    "opts": ["Keyp-York", "Yukatan", "Kola", "Malakka", "Kamçatka"],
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
    "opts": ["Paleozoy", "Mezozoy", "Kaynozoy", "Arxey"],
    "ans": 3,
    "exp": "Fanerozoy eonu Paleozoy, Mezozoy və Kaynozoy eralarını əhatə edir. Arxey isə Kriptozoy eonuna aiddir."
   },
   {
    "q": "Aşağıdakı geoloji dövrləri qədimdən cavana doğru düzgün sıralayın:\n1. Trias\n2. Perm\n3. Yura\n4. Təbaşir",
    "opts": ["1, 2, 3, 4", "2, 1, 3, 4", "2, 1, 4, 3", "3, 1, 2, 4", "4, 3, 2, 1"],
    "ans": 1,
    "exp": "Düzgün ardıcıllıq: Perm (Paleozoy), sonra Trias, Yura və Təbaşir (Mezozoy)."
   },
   {
    "q": "Daş kömür dövrü hansı erada baş vermişdir?",
    "opts": ["Arxey", "Proterozoy", "Paleozoy", "Mezozoy", "Kaynozoy"],
    "ans": 2,
    "exp": "Daş kömür dövrü Paleozoy erasına aiddir; bu dövrdə geniş bataqlıq meşələrindən daş kömür yataqları yaranmışdır."
   },
   {
    "q": "Kriptozoy eonu üçün səciyyəvi olan əlamət hansıdır?",
    "opts": ["Skeletli heyvanların kütləvi yayılması", "Üzvi aləmin skelet və qabıq əmələ gətirməyən sadə formaları", "Çiçəkli bitkilərin geniş yayılması", "İnsanın meydana gəlməsi", "Sürünənlərin hökmranlığı"],
    "ans": 1,
    "exp": "Kriptozoy ('gizli həyat') eonunda orqanizmlərin skeleti olmadığından onların qalıqları az qalmışdır."
   },
   {
    "q": "Pangeyanın Laurasiya və Qondvanaya parçalanması hansı erada başlamışdır?",
    "opts": ["Arxey", "Proterozoy", "Paleozoy", "Mezozoy", "Kaynozoy"],
    "ans": 3,
    "exp": "Pangeyanın parçalanması Mezozoy erasında başlamış, materiklərin müasir görünüşü sonradan formalaşmışdır."
   },
   {
    "q": "Aşağıdakı materiklərdən hansı Qondvananın tərkibinə daxil olmamışdır?",
    "opts": ["Afrika", "Cənubi Amerika", "Avstraliya", "Şimali Amerika", "Antarktida"],
    "ans": 3,
    "exp": "Şimali Amerika Laurasiyanın tərkibində olmuşdur. Qondvanaya Afrika, Cənubi Amerika, Avstraliya, Antarktida və Hindistan daxil idi."
   },
   {
    "q": "Alp-Himalay qırışıqlığı hansı erada baş vermişdir?",
    "opts": ["Arxey", "Paleozoy", "Mezozoy", "Kaynozoy", "Proterozoy"],
    "ans": 3,
    "exp": "Himalay, Alp və Qafqaz kimi cavan dağlar Kaynozoy erasında yaranmışdır."
   },
   {
    "q": "Yerin yaşı təxminən neçə milyard ildir?",
    "opts": ["2,5", "3,8", "4,6", "6,0", "10"],
    "ans": 2,
    "exp": "Yerin yaşı təxminən 4,6 milyard il hesab olunur."
   },
   {
    "q": "İnsanın meydana gəldiyi geoloji dövr hansıdır?",
    "opts": ["Neogen", "Paleogen", "Təbaşir", "Antropogen", "Trias"],
    "ans": 3,
    "exp": "İnsan Antropogen (dördüncü) dövrdə, Kaynozoy erasında formalaşmışdır."
   },
   {
    "q": "Mezozoy erasına daxil olan dövrlər hansı sırada düzgün verilmişdir?",
    "opts": ["Trias, Yura, Təbaşir", "Perm, Trias, Yura", "Devon, Silur, Kembri", "Paleogen, Neogen, Antropogen", "Daş kömür, Perm, Trias"],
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
    "opts": ["Maqmanın yer qabığında və ya səthində soyuyub bərkiməsi ilə", "Üzvi qalıqların toplanması ilə", "Süxurların yüksək təzyiq altında dəyişməsi ilə", "Suyun buxarlanması ilə", "Küləyin qum daşıması ilə"],
    "ans": 0,
    "exp": "Maqmatik süxurlar maqmanın soyuyub kristallaşması nəticəsində yaranır."
   },
   {
    "q": "Yalnız maqmatik süxurlardan ibarət sıranı seçin:",
    "opts": ["Qranit, bazalt, pemza", "Mərmər, qranit, gnays", "Əhəngdaşı, gil, qum", "Çınqıl, torf, gips", "Kvarsit, mərmər, gillicəli şist"],
    "ans": 0,
    "exp": "Qranit (intruziv), bazalt və pemza (effuziv) maqmatik süxurlardır."
   },
   {
    "q": "Üzvi mənşəli çökmə süxurlar hansı sırada verilmişdir?",
    "opts": ["Qranit, bazalt, pemza", "Torf, daş kömür, üzvi əhəngdaşı", "Mərmər, gnays, kvarsit", "Gips, xörək duzu, kalium duzu", "Qum, çınqıl, gil"],
    "ans": 1,
    "exp": "Torf, daş kömür və üzvi əhəngdaşı bitki və heyvan qalıqlarından yaranır."
   },
   {
    "q": "Aşağıdakılardan hansı kimyəvi mənşəli çökmə süxurdur?",
    "opts": ["Xörək duzu", "Daş kömür", "Qranit", "Mərmər", "Torf"],
    "ans": 0,
    "exp": "Xörək duzu, gips və kalium duzu suda həll olmuş maddələrin çökməsi ilə yaranır."
   },
   {
    "q": "Metamorfik süxurlar necə yaranır?",
    "opts": ["Maqmanın səthdə soyuması ilə", "Yüksək temperatur və təzyiq təsirilə mövcud süxurların dəyişməsi ilə", "Bitki qalıqlarının yığılması ilə", "Çayların gətirdiyi qumun çökməsi ilə", "Göl suyunun buxarlanması ilə"],
    "ans": 1,
    "exp": "Metamorfizm — süxurun əriməmiş halda tərkibinin və quruluşunun dəyişməsidir."
   },
   {
    "q": "Metamorfik süxurlar hansı sırada düzgün göstərilmişdir?",
    "opts": ["Mərmər, gnays, kvarsit", "Qranit, mərmər, gips", "Bazalt, gil, qum", "Torf, mərmər, pemza", "Əhəngdaşı, qum, gnays"],
    "ans": 0,
    "exp": "Mərmər, gnays və kvarsit metamorfik süxurlardır."
   },
   {
    "q": "Mərmər hansı süxurun dəyişməsi nəticəsində əmələ gəlir?",
    "opts": ["Qranit", "Əhəngdaşı", "Gil", "Bazalt", "Qum"],
    "ans": 1,
    "exp": "Əhəngdaşı yüksək temperatur və təzyiq altında mərmərə çevrilir."
   },
   {
    "q": "Çökmə mənşəli faydalı qazıntılar hansı sırada verilmişdir?",
    "opts": ["Daş kömür, neft, xörək duzu", "Mis, nikel, xrom", "Qızıl, platin, almaz", "Qranit, mis, qalay", "Xrom, nikel, platin"],
    "ans": 0,
    "exp": "Daş kömür, neft və duz yataqları çökmə süxurlarla bağlıdır; filiz yataqları əsasən maqmatik və metamorfik mənşəlidir."
   },
   {
    "q": "Aşağıdakılardan hansı metamorfik mənşəli faydalı qazıntıdır?",
    "opts": ["Qrafit", "Neft", "Torf", "Xörək duzu", "Daş kömür"],
    "ans": 0,
    "exp": "Qrafit metamorfizm nəticəsində yaranan faydalı qazıntıdır."
   },
   {
    "q": "Pozulmamış yatımda alt süxur layları üst laylara nisbətən necədir?",
    "opts": ["Daha cavandır", "Daha qədimdir", "Eyni yaşdadır", "Yaşı müəyyən edilə bilməz", "Yaşı lay qalınlığından asılıdır"],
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
    "opts": ["Hiposentr", "Episentr", "Krater", "Nüvə", "Vulkan konusu"],
    "ans": 1,
    "exp": "Episentr — hiposentrin (zəlzələ ocağının) üstündə, Yer səthində yerləşən nöqtədir."
   },
   {
    "q": "Zəlzələlər Yer qabığının hansı sahələrində daha çox baş verir?",
    "opts": ["Litosfer tavalarının sərhədlərində və fəal çat zonalarında", "Qədim platformaların mərkəzi hissələrində", "Akkumulyativ düzənliklərdə", "Qalxan sahələrdə", "Okeanların sakit dərin çökəkliklərində"],
    "ans": 0,
    "exp": "Zəlzələlər əsasən tektonik cəhətdən fəal sahələrdə, tavaların toqquşma və ayrılma zonalarında olur."
   },
   {
    "q": "Vulkan kraterindən Yer səthinə çıxan maqma necə adlanır?",
    "opts": ["Lava", "Maqmatik süxur", "Episentr", "Kül", "Hiposentr"],
    "ans": 0,
    "exp": "Maqma Yer səthinə çıxdıqda lava adlanır."
   },
   {
    "q": "Vulkan konusunun zirvəsindəki qıfşəkilli çökəklik necə adlanır?",
    "opts": ["Krater", "Episentr", "Hiposentr", "Lava", "Delta"],
    "ans": 0,
    "exp": "Krater vulkan kanalının yer səthindəki ağzıdır."
   },
   {
    "q": "Şimal yarımkürəsində yerləşən vulkanlar hansı sırada verilmişdir?",
    "opts": ["Fudziyama, Hekla, Etna", "Kilimancaro, Krakatau, Erebus", "Kotopaxi, Kilimancaro, Krakatau", "Kotopaxi, Erebus, Krakatau", "Vezuvi, Kilimancaro, Kotopaxi"],
    "ans": 0,
    "exp": "Fudziyama (Yaponiya), Hekla (İslandiya) və Etna (İtaliya) Şimal yarımkürəsindədir."
   },
   {
    "q": "Aşağıdakı vulkanlardan hansı Afrikada yerləşir?",
    "opts": ["Kilimancaro", "Etna", "Hekla", "Fudziyama", "Vezuvi"],
    "ans": 0,
    "exp": "Kilimancaro Şərqi Afrikada (Tanzaniya) yerləşir."
   },
   {
    "q": "Qədim platformaların əsas əlaməti hansıdır?",
    "opts": ["Kristallik bünövrənin üzərində çökmə süxur örtüyünün olması", "Güclü vulkanizm", "Yüksək seysmiklik", "Intensiv dağəmələgəlmə", "Dərin okean çökəklikləri"],
    "ans": 0,
    "exp": "Platformalar kristallik bünövrə və onu örtən çökmə süxurlardan ibarətdir, tektonik cəhətdən sakitdir."
   },
   {
    "q": "Qədim platformaların qalxan sahələrində hansı faydalı qazıntılar daha çoxdur?",
    "opts": ["Maqmatik və metamorfik mənşəli filiz yataqları", "Neft və təbii qaz", "Daş duz", "Torf", "Daş kömür"],
    "ans": 0,
    "exp": "Qalxanlarda kristallik bünövrə səthə yaxın olduğundan filiz yataqları çoxdur."
   },
   {
    "q": "Geosinklinal nədir?",
    "opts": ["Yer qabığının hərəkətli, güclü çökən və sonra qırışıqlığa uğrayan sahəsi", "Qədim sabit platforma sahəsi", "Okean dibinin düzənlik hissəsi", "Vulkan konusunun zirvəsi", "Çayın delta sahəsi"],
    "ans": 0,
    "exp": "Geosinklinallar hərəkətli sahələrdir, sonradan qırışıqlığa uğrayıb dağlıq ərazilərə çevrilir."
   },
   {
    "q": "Materik və okean tipli litosfer tavaları toqquşduqda adətən nə baş verir?",
    "opts": ["Okean tavası materik tavasının altına dalır", "İki tava bir-birindən uzaqlaşır", "Tavalar tamamilə yox olur", "Okean tavası materik üzərinə qalxır", "Heç bir dəyişiklik olmur"],
    "ans": 0,
    "exp": "Daha ağır okean tavası materik tavasının altına dalır; nəticədə dərin okean çökəkliyi və vulkanlı dağ silsiləsi yaranır."
   }
  ]
 }
};
