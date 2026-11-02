/* Coğrafiya.org - dil seçimi (az / en / ru)
   Səhifə mətnləri DOM-dan oxunur və lüğətə görə tərcümə olunur; orijinal mətn Azərbaycan dilindədir.
   Yeni mətn əlavə etmək üçün aşağıdakı DICT-ə "az mətn": ["English", "Русский"] sətri yazın.
   Məqalə, xəbər, imtahan sualları və region faktları kimi kontent Azərbaycan dilində qalır. */
(function () {
    'use strict';
    var LANGS = ['az', 'en', 'ru'];
    var LABEL = { az: 'Azərbaycan dili', en: 'English', ru: 'Русский' };
    var DICT = {
"Sayta giriş": [
"Site visits",
"Посещения сайта"
],
"Məqalə oxunması": [
"Article reads",
"Прочтения статей"
],
"Video baxışı": [
"Video views",
"Просмотры видео"
],
"oxunma": [
"reads",
"прочтений"
],
"baxış": [
"views",
"просмотров"
],
"YouTube kanalımız": [
"Our YouTube channel",
"Наш YouTube-канал"
],
"Abunəçi": [
"Subscribers",
"Подписчики"
],
"Baxış": [
"Views",
"Просмотры"
],
"Video": [
"Videos",
"Видео"
],
"İnteraktiv Alətlər": [
"Interactive Tools",
"Интерактивные инструменты"
],
"© 2026 Coğrafiya.org — Bütün hüquqlar qorunur.": [
"© 2026 Coğrafiya.org — All rights reserved.",
"© 2026 Coğrafiya.org — Все права защищены."
],
"Xəritə və Simulyasiya": [
"Maps & Simulations",
"Карты и симуляции"
],
"Giriş": [
"Log in",
"Вход"
],
"Qeydiyyat": [
"Sign up",
"Регистрация"
],
"Menyunu aç": [
"Open menu",
"Открыть меню"
],
"Əsas Səhifə": [
"Home",
"Главная"
],
"Təhsil Portalı": [
"Education Portal",
"Образовательный портал"
],
"Alətlər": [
"Tools",
"Инструменты"
],
"İmtahanlar": [
"Exams",
"Экзамены"
],
"Əlaqə": [
"Contact",
"Контакты"
],
"Əsas məzmuna keç": [
"Skip to main content",
"Перейти к основному содержимому"
],
"Məqalə və dərslər": [
"Articles & Lessons",
"Статьи и уроки"
],
"Məqalələr": [
"Articles",
"Статьи"
],
"Məqalə Başlığı": [
"Article title",
"Заголовок статьи"
],
"Bağla": [
"Close",
"Закрыть"
],
"Coğrafiya.org - Təhsil Portalı": [
"Coğrafiya.org - Education Portal",
"Coğrafiya.org - Образовательный портал"
],
"← Xəritə və Simulyasiya": [
"← Maps & Simulations",
"← Карты и симуляции"
],
"← İnteraktiv Alətlər / Oyunlar": [
"← Interactive Tools / Games",
"← Интерактивные инструменты / Игры"
],
"İqlim": [
"Climate",
"Климат"
],
"xəritədə kəşf et.": [
"explore on the map.",
"исследуйте на карте."
],
"Coğrafiya biliklərini interaktiv testlərlə yoxla.": [
"Test your geography knowledge with interactive quizzes.",
"Проверьте знания по географии с помощью интерактивных тестов."
],
"İnteraktiv Xəritələr bölməsindəki bütün ölkələr — axtar və keç.": [
"All countries in the Interactive Maps section — search and go.",
"Все страны из раздела «Интерактивные карты» — найдите и перейдите."
],
"Çaylar": [
"Rivers",
"Реки"
],
"Seçilmiş ərazi": [
"Selected area",
"Выбранная территория"
],
"Digər ölkələr": [
"Other countries",
"Другие страны"
],
"Sahə": [
"Area",
"Площадь"
],
"ƏSAS COĞRAFİ XÜSUSİYYƏTLƏR": [
"MAIN GEOGRAPHIC FEATURES",
"ОСНОВНЫЕ ГЕОГРАФИЧЕСКИЕ ОСОБЕННОСТИ"
],
"İnzibati mərkəz": [
"Administrative centre",
"Административный центр"
],
"Testlər": [
"Tests",
"Тесты"
],
"Əhali": [
"Population",
"Население"
],
"Dağlar": [
"Mountains",
"Горы"
],
"Ərazi seçmək üçün xəritəyə kliklə": [
"Click the map to select an area",
"Нажмите на карту, чтобы выбрать территорию"
],
"İnteraktiv xəritə": [
"Interactive map",
"Интерактивная карта"
],
"⛶ Tam ekran": [
"⛶ Full screen",
"⛶ Полный экран"
],
"Tam ekran": [
"Full screen",
"Полный экран"
],
"Bölmələr": [
"Sections",
"Разделы"
],
"Məqalələr yüklənir...": [
"Loading articles...",
"Загрузка статей..."
],
"Mövzu": [
"Topic",
"Тема"
],
"Parol": [
"Password",
"Пароль"
],
"E-poçt": [
"E-mail",
"Эл. почта"
],
"Seriya": [
"Streak",
"Серия"
],
"Ana səhifə": [
"Home page",
"Главная страница"
],
"← Oyunlara qayıt": [
"← Back to games",
"← Назад к играм"
],
"İnteraktiv oyunlar": [
"Interactive games",
"Интерактивные игры"
],
"Yenidən başla": [
"Start over",
"Начать заново"
],
"bölməsindədir.": [
"section.",
"в разделе."
],
"Parolu təkrarlayın": [
"Repeat the password",
"Повторите пароль"
],
"İqtisadi rayon": [
"Economic region",
"Экономический район"
],
"Bölgə": [
"Region",
"Регион"
],
"Əsas Səhifəyə Qayıt": [
"Back to Home",
"Вернуться на главную"
],
"Səhifə tapılmadı.": [
"Page not found.",
"Страница не найдена."
],
"Axtardığınız səhifə mövcud deyil və ya köçürülüb.": [
"The page you are looking for does not exist or has been moved.",
"Страница, которую вы ищете, не существует или была перемещена."
],
"Səhifə tapılmadı": [
"Page not found",
"Страница не найдена"
],
"Litosfer, hidrologiya, əhali coğrafiyası və digər mövzularda elmi məqalələr.": [
"Scientific articles on the lithosphere, hydrology, population geography and other topics.",
"Научные статьи по литосфере, гидрологии, географии населения и другим темам."
],
"Dərslər": [
"Lessons",
"Уроки"
],
"Məqalə və ya açar söz axtar...": [
"Search an article or keyword...",
"Найти статью или ключевое слово..."
],
"YouTube-da aç": [
"Open on YouTube",
"Открыть на YouTube"
],
"Dərslər yüklənir...": [
"Loading lessons...",
"Загрузка уроков..."
],
"Coğrafi Məqalələr və Dərslər": [
"Geography Articles and Lessons",
"Географические статьи и уроки"
],
"Elmi Resurslar": [
"Scientific Resources",
"Научные ресурсы"
],
"Məqalə axtar": [
"Search articles",
"Поиск статей"
],
"Xəta Bildirişi": [
"Error Report",
"Сообщение об ошибке"
],
"Mesajınız": [
"Your message",
"Ваше сообщение"
],
"Məqalə Göndərilməsi": [
"Submit an Article",
"Отправка статьи"
],
"məs: ali@example.com": [
"e.g.: ali@example.com",
"напр.: ali@example.com"
],
"✓ Mesajınız uğurla göndərildi! Ən qısa zamanda cavablandırılacaq.": [
"✓ Your message was sent successfully! It will be answered as soon as possible.",
"✓ Ваше сообщение успешно отправлено! Мы ответим в ближайшее время."
],
"Mesajınızı daxil edin...": [
"Enter your message...",
"Введите ваше сообщение..."
],
"Abituriyent / Dərslik Sualı": [
"Applicant / Textbook Question",
"Вопрос абитуриента / по учебнику"
],
"E-poçt Ünvanınız": [
"Your E-mail Address",
"Ваш адрес эл. почты"
],
"Coğrafiya.org ilə əlaqə: təklif, məqalə göndərilməsi və xəta bildirişi.": [
"Contact Coğrafiya.org: suggestions, article submissions and error reports.",
"Свяжитесь с Coğrafiya.org: предложения, отправка статей и сообщения об ошибках."
],
"Coğrafiya.org Layihəsi": [
"Coğrafiya.org Project",
"Проект Coğrafiya.org"
],
"məs: Əli Əliyev": [
"e.g.: Ali Aliyev",
"напр.: Али Алиев"
],
"Mesajı Göndər": [
"Send Message",
"Отправить сообщение"
],
"Bizimlə Əlaqə Saxlayın": [
"Get in Touch",
"Свяжитесь с нами"
],
"Portal Azərbaycan Respublikasında coğrafiya təhsilinin keyfiyyətinin artırılması və elektron tədris resurslarının hər kəs üçün əlçatan olması məqsədilə yaradılmışdır.": [
"The portal was created to improve the quality of geography education in the Republic of Azerbaijan and to make electronic learning resources accessible to everyone.",
"Портал создан для повышения качества географического образования в Азербайджанской Республике и доступности электронных учебных ресурсов для всех."
],
"Ad və Soyadınız": [
"Your Full Name",
"Ваши имя и фамилия"
],
"İmtahanlar Təklifi": [
"Exams Suggestion",
"Предложение по экзаменам"
],
"Sualınız, təklifiniz və ya əməkdaşlıq istəyiniz var? Bizə yazın.": [
"Do you have a question, suggestion or want to collaborate? Write to us.",
"Есть вопрос, предложение или желание сотрудничать? Напишите нам."
],
"Qeydiyyatdan keçin": [
"Create an account",
"Зарегистрируйтесь"
],
"Hesabınıza daxil olun.": [
"Sign in to your account.",
"Войдите в свой аккаунт."
],
"Hesabınız yoxdur?": [
"Don't have an account?",
"Нет аккаунта?"
],
"Parolu unutmusunuz?": [
"Forgot your password?",
"Забыли пароль?"
],
"Daxil ol": [
"Sign in",
"Войти"
],
"Bütün Məqalələr": [
"All Articles",
"Все статьи"
],
"Bütün Testlər": [
"All Tests",
"Все тесты"
],
"Təhsil xəbərləri": [
"Education news",
"Новости образования"
],
"Xəbər lentini dayandır": [
"Pause the news ticker",
"Остановить ленту новостей"
],
"Xəbər lentini davam etdir": [
"Resume the news ticker",
"Возобновить ленту новостей"
],
"Elmi Kitabxana": [
"Scientific Library",
"Научная библиотека"
],
"Testlər yüklənir...": [
"Loading tests...",
"Загрузка тестов..."
],
"Abituriyentlər, müəllimlər və coğrafiya həvəskarları üçün sınaq imtahanları, interaktiv kalkulyatorlar, məqalələr və təhsil xəbərləri.": [
"Mock exams, interactive calculators, articles and education news for applicants, teachers and geography enthusiasts.",
"Пробные экзамены, интерактивные калькуляторы, статьи и новости образования для абитуриентов, учителей и любителей географии."
],
"Canlı": [
"Live",
"Прямой эфир"
],
"Son Əlavə Edilmiş Testlər": [
"Recently Added Tests",
"Недавно добавленные тесты"
],
"Təhsil xəbərləri lenti": [
"Education news ticker",
"Лента новостей образования"
],
"Dayandır": [
"Pause",
"Пауза"
],
"Davam et": [
"Resume",
"Продолжить"
],
"Son Məqalələr": [
"Latest Articles",
"Последние статьи"
],
"Son təhsil xəbərləri": [
"Latest education news",
"Последние новости образования"
],
"Təhsil Saytlarından Son Xəbərlər": [
"Latest News from Education Websites",
"Последние новости образовательных сайтов"
],
"Mənbəyə Keçid →": [
"Go to source →",
"Перейти к источнику →"
],
"Rəsmi Xəbər Lenti": [
"Official News Feed",
"Официальная лента новостей"
],
"DİM Rəsmi Məlumat": [
"SEC Official Information",
"Официальная информация ГЭЦ"
],
"MİQ / Sertifikasiya": [
"Teacher Admission / Certification",
"Приём учителей / Сертификация"
],
"DİM, Elm və Təhsil Nazirliyi, MİQ və Sertifikasiya yenilikləri.": [
"News from the State Examination Centre, the Ministry of Science and Education, teacher admission and certification.",
"Новости Государственного экзаменационного центра, Министерства науки и образования, приёма учителей и сертификации."
],
"DİM, Elm və Təhsil Nazirliyi və MİQ üzrə son təhsil xəbərləri.": [
"Latest education news from the State Examination Centre, the Ministry of Science and Education and teacher admission.",
"Последние новости образования от Государственного экзаменационного центра, Министерства науки и образования и по приёму учителей."
],
"Elm və Təhsil Nazirliyi": [
"Ministry of Science and Education",
"Министерство науки и образования"
],
"Təhsil Xəbərləri": [
"Education News",
"Новости образования"
],
"Yenidən cəhd et": [
"Try again",
"Повторить попытку"
],
"Əvvəl açdığınız məqalələr offline də oxuna bilər. Bağlantı bərpa olunduqda yenidən cəhd edin.": [
"Articles you opened earlier can also be read offline. Try again when the connection is restored.",
"Ранее открытые статьи можно читать и без интернета. Повторите попытку, когда соединение восстановится."
],
"İnternet bağlantısı yoxdur": [
"No internet connection",
"Нет подключения к интернету"
],
"Xal": [
"Score",
"Баллы"
],
"Ən yaxşı": [
"Best",
"Лучший"
],
"Yenidən fırlat": [
"Spin again",
"Крутить снова"
],
"Çarx": [
"Wheel",
"Колесо"
],
"Çarxı fırlat — göstərici hansı mövzunun üzərində dayanarsa, sənə həmin mövzudan bir sual veriləcək. 8 fırlanma ərzində neçə düzgün cavab verə biləcəksən?": [
"Spin the wheel — you will get a question on the topic the pointer stops on. How many correct answers can you give in 8 spins?",
"Крутите колесо — вы получите вопрос по теме, на которой остановится указатель. Сколько правильных ответов вы дадите за 8 вращений?"
],
"Fırlanma": [
"Spin",
"Вращение"
],
"/ 8 · Xal:": [
"/ 8 · Score:",
"/ 8 · Баллы:"
],
"Çarxı fırlat 🎡": [
"Spin the wheel 🎡",
"Крутить колесо 🎡"
],
"ÇARX · Fırlanan Bəxt Çarxı": [
"WHEEL · Wheel of Fortune",
"КОЛЕСО · Колесо фортуны"
],
"Fırlanan Çarx": [
"Spinning Wheel",
"Колесо фортуны"
],
"Tapmacanı sına →": [
"Try the puzzle →",
"Попробовать головоломку →"
],
"Tamaşaçıların rəyini görürsən.": [
"You see the audience's opinion.",
"Вы видите мнение зрителей."
],
"İki səhv cavab ekrandan silinir.": [
"Two wrong answers are removed from the screen.",
"Два неверных ответа убираются с экрана."
],
"Coğrafiya Milyonçusu": [
"Geography Millionaire",
"Географический миллионер"
],
"Dosta zəng": [
"Phone a friend",
"Звонок другу"
],
"yoxla:": [
"test:",
"проверь:"
],
"biliyini": [
"your knowledge",
"свои знания"
],
"15 SUAL · 1.000.000 ₼": [
"15 QUESTIONS · 1,000,000 ₼",
"15 ВОПРОСОВ · 1 000 000 ₼"
],
"Dostun deyir:": [
"Your friend says:",
"Друг говорит:"
],
"Oyuna başla": [
"Start the game",
"Начать игру"
],
"Yüklənir…": [
"Loading…",
"Загрузка…"
],
"Coğrafiyaya dair 15 sualı ardıcıl doğru cavablandırıb möhtəşəm mükafat pilləsində zirvəyə çat. Yolun çətinləşdikcə köməkçilərindən istifadə etməyi unutma.": [
"Answer 15 geography questions correctly in a row and reach the top prize level. Don't forget to use your lifelines as the road gets harder.",
"Ответьте правильно на 15 вопросов по географии подряд и достигните вершины призовой лестницы. Не забывайте пользоваться подсказками, когда путь усложняется."
],
"Öz": [
"Test",
"Проверь"
],
"SUAL 1 / 15": [
"QUESTION 1 / 15",
"ВОПРОС 1 / 15"
],
"Yenidən oyna": [
"Play again",
"Играть снова"
],
"COĞRAFİYA ÜZRƏ BİLİK YARIŞI": [
"GEOGRAPHY KNOWLEDGE CONTEST",
"КОНКУРС ЗНАНИЙ ПО ГЕОГРАФИИ"
],
"Milyonçu": [
"Millionaire",
"Миллионер"
],
"Yarı-yarıya": [
"50:50",
"50:50"
],
"TƏBRİKLƏR": [
"CONGRATULATIONS",
"ПОЗДРАВЛЯЕМ"
],
"Səsi aç/bağla": [
"Sound on/off",
"Звук вкл./выкл."
],
"30 saniyə ərzində məsləhət al.": [
"Get advice within 30 seconds.",
"Получите совет в течение 30 секунд."
],
"Pulu götür və çıx": [
"Take the money and leave",
"Забрать деньги и выйти"
],
"Zalın rəyi": [
"Audience poll",
"Помощь зала"
],
"Zala müraciət": [
"Ask the audience",
"Помощь зала"
],
"10 sual": [
"10 questions",
"10 вопросов"
],
"10 san.": [
"10 sec.",
"10 сек."
],
"Quiz": [
"Quiz",
"Викторина"
],
"QUIZ · Sürətli Bilik Oyunu": [
"QUIZ · Fast Knowledge Game",
"ВИКТОРИНА · Игра на скорость знаний"
],
"Quiz Oyunu": [
"Quiz Game",
"Игра-викторина"
],
"Növbəti sual →": [
"Next question →",
"Следующий вопрос →"
],
"Coğrafiya Quiz-i": [
"Geography Quiz",
"Географическая викторина"
],
"🔥 Seriya": [
"🔥 Streak",
"🔥 Серия"
],
"Çarxı sına →": [
"Try the wheel →",
"Попробовать колесо →"
],
"Bonus": [
"Bonus",
"Бонус"
],
"Sual sayı": [
"Number of questions",
"Количество вопросов"
],
"Vaxt / sual": [
"Time / question",
"Время / вопрос"
],
"Quiz-ə başla →": [
"Start the quiz →",
"Начать викторину →"
],
"10 sual, hər biri üçün 10 saniyə. Sənə Azərbaycanın inzibati əraziləri haqqında sual veriləcək — mərkəzini, ya da daxil olduğu iqtisadi rayonu tap. Ardıcıl düzgün cavablar seriya bonusu qazandırır.": [
"10 questions, 10 seconds each. You will be asked about the administrative areas of Azerbaijan — find the centre or the economic region it belongs to. Consecutive correct answers earn a streak bonus.",
"10 вопросов, по 10 секунд на каждый. Вам зададут вопрос об административных территориях Азербайджана — найдите центр или экономический район, в который он входит. Подряд идущие правильные ответы дают бонус за серию."
],
"Hazırlaş...": [
"Get ready...",
"Приготовьтесь..."
],
"Sual 1 / 10": [
"Question 1 / 10",
"Вопрос 1 / 10"
],
"· Afrika Quiz": [
"· Africa Quiz",
"· Викторина по Африке"
],
"Afrika Quiz": [
"Africa Quiz",
"Викторина по Африке"
],
"Amerika Quiz": [
"America Quiz",
"Викторина по Америке"
],
"· Amerika Quiz": [
"· America Quiz",
"· Викторина по Америке"
],
"Asiya Quiz": [
"Asia Quiz",
"Викторина по Азии"
],
"· Asiya Quiz": [
"· Asia Quiz",
"· Викторина по Азии"
],
"Avropa Quiz": [
"Europe Quiz",
"Викторина по Европе"
],
"· Avropa Quiz": [
"· Europe Quiz",
"· Викторина по Европе"
],
"Yaxınlaş": [
"Zoom in",
"Приблизить"
],
"Sıfırla": [
"Reset",
"Сбросить"
],
"Rayon Tapmacası": [
"District Puzzle",
"Головоломка «Районы»"
],
"İpucu: xəritəni barmaqla/siçanla sürüşdürüb, tıxaclarla (+/−) və ya iki barmaqla yaxınlaşdıra bilərsən — kiçik rayonları tapmaq asanlaşar.": [
"Tip: you can drag the map with a finger/mouse and zoom with the (+/−) buttons or two fingers — it makes small districts easier to find.",
"Подсказка: карту можно перетаскивать пальцем/мышью и масштабировать кнопками (+/−) или двумя пальцами — так проще найти маленькие районы."
],
"Uzaqlaş": [
"Zoom out",
"Отдалить"
],
"Ərazi": [
"Area",
"Территория"
],
"Sürətli Tapmaca": [
"Quick Puzzle",
"Быстрая головоломка"
],
"Bunu ötür": [
"Skip this",
"Пропустить"
],
"0 / 77 tapıldı": [
"0 / 77 found",
"0 / 77 найдено"
],
"Səhv cəza": [
"Wrong-click penalty",
"Штраф за ошибку"
],
"Saniyə": [
"Seconds",
"Секунды"
],
"Başla": [
"Start",
"Начать"
],
"Bunu tap:": [
"Find this:",
"Найдите:"
],
"Bal": [
"Points",
"Баллы"
],
"Ekranda Azərbaycanın inzibati xəritəsi görünəcək. Yuxarıda bir rayonun (və ya şəhərin) adı yazılacaq — sənin işin onun konturunun İÇİNƏ klikləməkdir, pin və ya nöqtəyə deyil. Səhv klik 3 saniyə vaxt itkisinə səbəb olur. 60 saniyə ərzində kim daha çox tapsa, qalib odur.": [
"The administrative map of Azerbaijan will appear on screen. The name of a district (or city) will be shown at the top — your task is to click INSIDE its outline, not on a pin or dot. A wrong click costs 3 seconds. Whoever finds the most within 60 seconds wins.",
"На экране появится административная карта Азербайджана. Вверху будет написано название района (или города) — нужно кликнуть ВНУТРИ его контура, а не на булавку или точку. Ошибочный клик стоит 3 секунды. Кто найдёт больше за 60 секунд, тот и победил."
],
"Oyunlar artıq": [
"Games are now in",
"Игры теперь в разделе"
],
"Oyunlar köçürüldü": [
"Games have moved",
"Игры перенесены"
],
"Girişə qayıt": [
"Back to login",
"Вернуться ко входу"
],
"Hesabınız üçün yeni parol təyin edin.": [
"Set a new password for your account.",
"Задайте новый пароль для вашего аккаунта."
],
"Yeni parol": [
"New password",
"Новый пароль"
],
"Parolu yenilə": [
"Update password",
"Обновить пароль"
],
"11-ci sinif": [
"11th grade",
"11 класс"
],
"Ən azı 8 simvol.": [
"At least 8 characters.",
"Не менее 8 символов."
],
"9-cu sinif": [
"9th grade",
"9 класс"
],
"Daxil olun": [
"Log in",
"Войдите"
],
"Artıq hesabınız var?": [
"Already have an account?",
"Уже есть аккаунт?"
],
"Ad və soyad": [
"Full name",
"Имя и фамилия"
],
"Seçin": [
"Select",
"Выберите"
],
"8-ci sinif": [
"8th grade",
"8 класс"
],
"6-cı sinif": [
"6th grade",
"6 класс"
],
"Sinif": [
"Grade",
"Класс"
],
"MİQ-ə hazırlaşıram": [
"Preparing for teacher admission",
"Готовлюсь к приёму учителей"
],
"10-cu sinif": [
"10th grade",
"10 класс"
],
"Yeni hesab yaradın.": [
"Create a new account.",
"Создайте новый аккаунт."
],
"Qeydiyyatdan keç": [
"Sign up",
"Зарегистрироваться"
],
"Abituriyent": [
"Applicant",
"Абитуриент"
],
"7-ci sinif": [
"7th grade",
"7 класс"
],
"⚡ Mövzu üzrə sürətli test": [
"⚡ Quick topic test",
"⚡ Быстрый тест по теме"
],
"Azərbaycan Coğrafiyası": [
"Geography of Azerbaijan",
"География Азербайджана"
],
"İqtisadi Coğrafiya": [
"Economic Geography",
"Экономическая география"
],
"Fiziki Coğrafiya": [
"Physical Geography",
"Физическая география"
],
"Sual 1 / 5": [
"Question 1 / 5",
"Вопрос 1 / 5"
],
"Test növləri": [
"Test types",
"Виды тестов"
],
"🎓 Rəsmi formatlı imtahanlar": [
"🎓 Official-format exams",
"🎓 Экзамены в официальном формате"
],
"Yenidən Başla": [
"Start Over",
"Начать заново"
],
"İmtahanlar üçün JavaScript lazımdır.": [
"JavaScript is required for exams.",
"Для экзаменов требуется JavaScript."
],
"Yığdığınız nəticə:": [
"Your result:",
"Ваш результат:"
],
"Bütün Mövzular": [
"All Topics",
"Все темы"
],
"Əvvəlki": [
"Previous",
"Предыдущий"
],
"Test Tamamlandı!": [
"Test Completed!",
"Тест завершён!"
],
"Nəticələr yalnız bu cihazın brauzerində saxlanır. İstənilən imtahanı istənilən qədər təkrar həll edə bilərsiniz.": [
"Results are stored only in this device's browser. You can retake any exam as many times as you like.",
"Результаты сохраняются только в браузере этого устройства. Любой экзамен можно пройти сколько угодно раз."
],
"Xal: 0": [
"Score: 0",
"Баллы: 0"
],
"Sertifikat dərəcəsi: Coğrafiya Həvəskarı": [
"Certificate level: Geography Enthusiast",
"Уровень сертификата: Любитель географии"
],
"Rəsmi formatlı imtahanları vaxtla həll edin və ya mövzu üzrə sürətli test seçin.": [
"Take official-format exams against the clock or choose a quick topic test.",
"Решайте экзамены в официальном формате на время или выберите быстрый тест по теме."
],
"İmtahanlar Portalı": [
"Exams Portal",
"Портал экзаменов"
],
"KSQ, BSQ və MİQ formatında coğrafiya sınaq imtahanları, həmçinin fiziki, Azərbaycan və iqtisadi coğrafiya üzrə mövzu testləri.": [
"Geography mock exams in KSQ, BSQ and teacher-admission formats, plus topic tests in physical, Azerbaijan and economic geography.",
"Пробные экзамены по географии в форматах KSQ, BSQ и приёма учителей, а также тесты по физической, азербайджанской и экономической географии."
],
"Növbəti Sual": [
"Next Question",
"Следующий вопрос"
],
"Fəsillər Simulyasiyası": [
"Seasons Simulation",
"Симуляция времён года"
],
"Günəş Sistemi": [
"Solar System",
"Солнечная система"
],
"Günəş və Ay Tutulması": [
"Solar and Lunar Eclipses",
"Солнечное и лунное затмения"
],
"Azimut - Şimal istiqaməti ilə verilmiş obyektə olan istiqamət arasında qalan saat əqrəbi istiqamətində ölçülən bucaqdır.": [
"Azimuth is the angle measured clockwise between the north direction and the direction to a given object.",
"Азимут — угол между направлением на север и направлением на заданный объект, измеряемый по часовой стрелке."
],
"Əsas Şəhərlər:": [
"Main cities:",
"Основные города:"
],
"Məs: 1000000 (1 sm = 10 km)": [
"E.g.: 1000000 (1 cm = 10 km)",
"Напр.: 1000000 (1 см = 10 км)"
],
"İxtisaslaşma:": [
"Specialisation:",
"Специализация:"
],
"Cəhəti Müəyyən Et": [
"Determine the Direction",
"Определить направление"
],
"Oyun kateqoriyaları": [
"Game categories",
"Категории игр"
],
"Düymələrə klikləyərək region göstəricilərini araşdırın": [
"Click the buttons to explore regional indicators",
"Нажимайте на кнопки, чтобы изучить показатели регионов"
],
"İki uzunluq dərəcəsi arasındakı yerli vaxt": [
"Local time between two longitudes",
"Местное время между двумя долготами"
],
"Azərbaycan İqtisadi Rayonları haqqında Faktlar": [
"Facts about the Economic Regions of Azerbaijan",
"Факты об экономических районах Азербайджана"
],
"Üfüqün Cəhəti:": [
"Direction of the horizon:",
"Сторона горизонта:"
],
"Qərb / Qrinviç (W)": [
"West / Greenwich (W)",
"Запад / Гринвич (W)"
],
"Xəritədən həqiqi ərazi məsafəsinə keçid": [
"Convert map distance to real ground distance",
"Перевод расстояния с карты в реальное расстояние"
],
"Əylənərək Öyrən": [
"Learn by Playing",
"Учитесь играя"
],
"Həqiqi Ərazi Məsafəsi:": [
"Real ground distance:",
"Реальное расстояние на местности:"
],
"2. Meridian & Vaxt Kalkulyatoru": [
"2. Meridian & Time Calculator",
"2. Калькулятор меридианов и времени"
],
"1-ci Meridian (°)": [
"1st Meridian (°)",
"1-й меридиан (°)"
],
"Şərq (E)": [
"East (E)",
"Восток (E)"
],
"Cənub-Şərq (SE)": [
"South-East (SE)",
"Юго-Восток (SE)"
],
"Xəritədə Məsafə (Santimetr)": [
"Distance on the Map (Centimetres)",
"Расстояние на карте (сантиметры)"
],
"Praktik Coğrafiya": [
"Practical Geography",
"Практическая география"
],
"3. Azimut Kalkulyatoru": [
"3. Azimuth Calculator",
"3. Калькулятор азимута"
],
"İnteraktiv Coğrafiya Oyunları": [
"Interactive Geography Games",
"Интерактивные игры по географии"
],
"Oyunlar yüklənir...": [
"Loading games...",
"Загрузка игр..."
],
"bölməsinə baxın.": [
"section.",
"раздел."
],
"🎮 Oyunlar": [
"🎮 Games",
"🎮 Игры"
],
"🧮 Kalkulyatorlar": [
"🧮 Calculators",
"🧮 Калькуляторы"
],
"Vaxt Fərqini Hesabla": [
"Calculate the Time Difference",
"Рассчитать разницу во времени"
],
"Dərəcəyə uyğun üfüqün cəhətini müəyyən edin": [
"Determine the horizon direction for the degree",
"Определите сторону горизонта по градусам"
],
"Vaxt Fərqi:": [
"Time difference:",
"Разница во времени:"
],
"Xəritə Miqyası (1: X)": [
"Map Scale (1: X)",
"Масштаб карты (1: X)"
],
"2-ci Meridian (°)": [
"2nd Meridian (°)",
"2-й меридиан (°)"
],
"Xəritə tapmacaları, quiz və milyonçu oyunları: sürət, təsadüfilik və xal sistemi ilə öyrənin. Rəsmi formatlı testlər üçün": [
"Map puzzles, quiz and millionaire games: learn with speed, randomness and a scoring system. For official-format tests see",
"Карты-головоломки, викторины и «Миллионер»: учитесь со скоростью, случайностью и системой баллов. Для тестов в официальном формате см."
],
"Xəritə miqyası, saat qurşaqları və azimut hesablamaları üçün kalkulyatorlar, həmçinin coğrafiya oyunları.": [
"Calculators for map scale, time zones and azimuth, plus geography games.",
"Калькуляторы для масштаба карты, часовых поясов и азимута, а также игры по географии."
],
"Yarımkürə": [
"Hemisphere",
"Полушарие"
],
"Qərb (W)": [
"West (W)",
"Запад (W)"
],
"İnteraktiv Coğrafiya Alətləri": [
"Interactive Geography Tools",
"Интерактивные инструменты по географии"
],
"Azimut Dərəcəsi (0° - 360°)": [
"Azimuth Degree (0° - 360°)",
"Азимут в градусах (0° - 360°)"
],
"İnteraktiv Rejim": [
"Interactive Mode",
"Интерактивный режим"
],
"Miqyas, meridian-vaxt və azimut kalkulyatorları, Azərbaycan iqtisadi rayonları faktları, xəritə tapmacaları, quiz və milyonçu oyunları.": [
"Scale, meridian-time and azimuth calculators, facts about Azerbaijan's economic regions, map puzzles, quiz and millionaire games.",
"Калькуляторы масштаба, меридианов-времени и азимута, факты об экономических районах Азербайджана, карты-головоломки, викторины и «Миллионер»."
],
"Həqiqi Məsafəni Hesabla": [
"Calculate the Real Distance",
"Рассчитать реальное расстояние"
],
"1. Miqyas Kalkulyatoru": [
"1. Scale Calculator",
"1. Калькулятор масштаба"
],
"Rayonlar üzrə faydalı qazıntı xəritəsi": [
"Mineral resources map by district",
"Карта полезных ископаемых по районам"
],
"Mənbə: Dərslik": [
"Source: Textbook",
"Источник: учебник"
],
"Azərbaycanın faydalı qazıntı yataqları": [
"Mineral deposits of Azerbaijan",
"Месторождения полезных ископаемых Азербайджана"
],
"Növü seç, rayona toxun. Nöqtələr rayonun mərkəzində yerləşir, dəqiq koordinat deyil. Xəzər dənizindəki yataqlar Abşeron yarımadasının şərqində təxmini yerdə göstərilib.": [
"Choose a type and tap a district. Points are placed at the district centre, not at exact coordinates. Deposits in the Caspian Sea are shown at an approximate location east of the Absheron peninsula.",
"Выберите тип и коснитесь района. Точки расположены в центре района, а не в точных координатах. Месторождения в Каспийском море показаны примерно к востоку от Абшеронского полуострова."
],
"Göstəricini seç: rayonun sahəsi onun payına görə dəyişir.": [
"Choose an indicator: the area of each region changes according to its share.",
"Выберите показатель: площадь района меняется в зависимости от его доли."
],
"Rəqəmlər iqtisadi rayonlar üzrə rəsmi əhali məlumatına əsaslanır (cəmi 10 262 400 nəfər).": [
"The figures are based on official population data by economic region (10,262,400 people in total).",
"Цифры основаны на официальных данных о населении по экономическим районам (всего 10 262 400 человек)."
],
"Anamorfoz xəritə": [
"Cartogram",
"Анаморфированная карта"
],
"Göstərici": [
"Indicator",
"Показатель"
],
"Azərbaycanın iqtisadi rayonları": [
"Economic regions of Azerbaijan",
"Экономические районы Азербайджана"
],
"Azərbaycanın iqtisadi rayonları: anamorfoz xəritə": [
"Economic regions of Azerbaijan: cartogram",
"Экономические районы Азербайджана: анаморфированная карта"
],
"Kür, Araz və digər əsas çaylar haqqında məlumat əldə et.": [
"Get information about the Kura, Aras and other major rivers.",
"Узнайте о Куре, Араксе и других крупных реках."
],
"Xəritədən istənilən inzibati əraziyə kliklə. Seçilmiş rayon və ya şəhər haqqında məlumat burada göstəriləcək.": [
"Click any administrative area on the map. Information about the selected district or city will be shown here.",
"Нажмите на любую административную территорию на карте. Информация о выбранном районе или городе появится здесь."
],
"Azərbaycan": [
"Azerbaijan",
"Азербайджан"
],
"🔎 Rayon/şəhər axtar...": [
"🔎 Search district/city...",
"🔎 Поиск района/города..."
],
"Azərbaycanın müxtəlif iqlim xüsusiyyətlərini öyrən.": [
"Learn about Azerbaijan's various climate features.",
"Изучите разные климатические особенности Азербайджана."
],
"İnteraktiv Xəritələr · Azərbaycan Respublikası": [
"Interactive Maps · Republic of Azerbaijan",
"Интерактивные карты · Азербайджанская Республика"
],
"Azərbaycanın əsas dağ sistemlərini və yüksək zirvələrini araşdır.": [
"Explore Azerbaijan's main mountain systems and high peaks.",
"Исследуйте основные горные системы и высокие вершины Азербайджана."
],
"Azərbaycanı": [
"Azerbaijan",
"Азербайджан"
],
"Azərbaycanın 77 inzibati ərazisini (rayon və şəhərlərini) interaktiv xəritə üzərindən araşdır. İstənilən ərazini seçərək onun coğrafi xüsusiyyətləri haqqında məlumat əldə et.": [
"Explore Azerbaijan's 77 administrative areas (districts and cities) on the interactive map. Select any area to learn about its geographic features.",
"Исследуйте 77 административных территорий Азербайджана (районы и города) на интерактивной карте. Выберите любую территорию, чтобы узнать о её географических особенностях."
],
"Gürcüstan": [
"Georgia",
"Грузия"
],
"Xəritədən istənilən inzibati əraziyə kliklə. Seçilmiş mxare, muxtar respublika və ya şəhər haqqında məlumat burada göstəriləcək.": [
"Click any administrative area on the map. Information about the selected region, autonomous republic or city will be shown here.",
"Нажмите на любую административную территорию на карте. Информация о выбранном крае, автономной республике или городе появится здесь."
],
"Qafqaz sıra dağlarını və Gürcüstanın yüksək zirvələrini araşdır.": [
"Explore the Caucasus mountain range and Georgia's high peaks.",
"Исследуйте Кавказский хребет и высокие вершины Грузии."
],
"Gürcüstanı": [
"Georgia",
"Грузия"
],
"🔎 Mxare/şəhər axtar...": [
"🔎 Search region/city...",
"🔎 Поиск края/города..."
],
"Mtkvari (Kür), Rioni və digər əsas çaylar haqqında məlumat əldə et.": [
"Get information about the Mtkvari (Kura), Rioni and other major rivers.",
"Узнайте о Мтквари (Кура), Риони и других крупных реках."
],
"Gürcüstanın müxtəlif iqlim xüsusiyyətlərini öyrən.": [
"Learn about Georgia's various climate features.",
"Изучите разные климатические особенности Грузии."
],
"İnteraktiv Xəritələr · Gürcüstan": [
"Interactive Maps · Georgia",
"Интерактивные карты · Грузия"
],
"Gürcüstanın 12 inzibati ərazisini (mxare, muxtar respublika və paytaxt şəhərini) interaktiv xəritə üzərindən araşdır. İstənilən əraziyə klikləyərək onun coğrafi xüsusiyyətləri haqqında məlumat əldə et.": [
"Explore Georgia's 12 administrative areas (regions, autonomous republics and the capital city) on the interactive map. Click any area to learn about its geographic features.",
"Исследуйте 12 административных территорий Грузии (края, автономные республики и столицу) на интерактивной карте. Нажмите на любую территорию, чтобы узнать о её географических особенностях."
],
"Xəzəryanı rütubətli iqlimdən mərkəzi səhra iqliminə qədər fərqləri öyrən.": [
"Learn the differences from the humid Caspian climate to the central desert climate.",
"Изучите различия от влажного прикаспийского климата до климата центральных пустынь."
],
"İran": [
"Iran",
"Иран"
],
"İranın 31 ostanını (əyalətini) interaktiv xəritə üzərindən araşdır. İstənilən ostana klikləyərək onun coğrafi xüsusiyyətləri, əhalisi və sahəsi haqqında məlumat əldə et.": [
"Explore Iran's 31 ostans (provinces) on the interactive map. Click any ostan to learn about its geographic features, population and area.",
"Исследуйте 31 остан (провинцию) Ирана на интерактивной карте. Нажмите на любой остан, чтобы узнать о его географических особенностях, населении и площади."
],
"İnteraktiv Xəritələr · İran": [
"Interactive Maps · Iran",
"Интерактивные карты · Иран"
],
"Xəritədən istənilən ostana kliklə. Seçilmiş ostan haqqında məlumat burada göstəriləcək.": [
"Click any ostan on the map. Information about the selected ostan will be shown here.",
"Нажмите на любой остан на карте. Информация о выбранном остане появится здесь."
],
"Karun çayı və Xəzər dənizinə tökülən çaylar haqqında məlumat əldə et.": [
"Get information about the Karun River and rivers flowing into the Caspian Sea.",
"Узнайте о реке Карун и реках, впадающих в Каспийское море."
],
"Zaqros və Əlborz dağ silsilələrini araşdır.": [
"Explore the Zagros and Alborz mountain ranges.",
"Исследуйте горные хребты Загрос и Эльбурс."
],
"🔎 Ostan axtar...": [
"🔎 Search ostan...",
"🔎 Поиск остана..."
],
"İranı": [
"Iran",
"Иран"
],
"Rusiya": [
"Russia",
"Россия"
],
"Volqa, Ob, Yenisey və Lena kimi dünyanın ən uzun çayları haqqında məlumat əldə et.": [
"Get information about the world's longest rivers such as the Volga, Ob, Yenisey and Lena.",
"Узнайте о самых длинных реках мира, таких как Волга, Обь, Енисей и Лена."
],
"Rusiyanın 83 federal subyektini (respublika, vilayət və diyarları) interaktiv xəritə üzərindən araşdır. İstənilən subyektə klikləyərək onun coğrafi xüsusiyyətləri, əhalisi və sahəsi haqqında məlumat əldə et.": [
"Explore Russia's 83 federal subjects (republics, oblasts and krais) on the interactive map. Click any subject to learn about its geographic features, population and area.",
"Исследуйте 83 субъекта РФ (республики, области и края) на интерактивной карте. Нажмите на любой субъект, чтобы узнать о его географических особенностях, населении и площади."
],
"Ural, Qafqaz və Altay dağ silsilələrini araşdır.": [
"Explore the Ural, Caucasus and Altai mountain ranges.",
"Исследуйте горные хребты Урал, Кавказ и Алтай."
],
"İnteraktiv Xəritələr · Rusiya": [
"Interactive Maps · Russia",
"Интерактивные карты · Россия"
],
"🔎 Subyekt axtar...": [
"🔎 Search subject...",
"🔎 Поиск субъекта..."
],
"Arktikadan subtropik Qara dəniz sahilinə qədər geniş iqlim müxtəlifliyini öyrən.": [
"Learn about the wide climate diversity from the Arctic to the subtropical Black Sea coast.",
"Изучите широкое климатическое разнообразие от Арктики до субтропического побережья Чёрного моря."
],
"Rusiyanı": [
"Russia",
"Россия"
],
"Federal dairə": [
"Federal district",
"Федеральный округ"
],
"Xəritədən istənilən federal subyektə kliklə. Seçilmiş subyekt haqqında məlumat burada göstəriləcək.": [
"Click any federal subject on the map. Information about the selected subject will be shown here.",
"Нажмите на любой субъект федерации на карте. Информация о выбранном субъекте появится здесь."
],
"Türkiyəni": [
"Türkiye",
"Турция"
],
"Türkiyə": [
"Türkiye",
"Турция"
],
"İnteraktiv Xəritələr · Türkiyə": [
"Interactive Maps · Türkiye",
"Интерактивные карты · Турция"
],
"Aralıq dənizindən dağlıq şərqə qədər müxtəlif iqlim qurşaqlarını öyrən.": [
"Learn about the different climate zones from the Mediterranean to the mountainous east.",
"Изучите разные климатические пояса от Средиземноморья до гористого востока."
],
"Xəritədən istənilən vilayətə kliklə. Seçilmiş vilayət haqqında məlumat burada göstəriləcək.": [
"Click any province on the map. Information about the selected province will be shown here.",
"Нажмите на любую провинцию на карте. Информация о выбранной провинции появится здесь."
],
"🔎 Vilayət axtar...": [
"🔎 Search province...",
"🔎 Поиск провинции..."
],
"Toros və Şərqi Anadolu dağ silsilələrini araşdır.": [
"Explore the Taurus and Eastern Anatolian mountain ranges.",
"Исследуйте горные хребты Тавр и Восточной Анатолии."
],
"Türkiyənin 81 vilayətini interaktiv xəritə üzərindən araşdır. İstənilən vilayətə klikləyərək onun coğrafi xüsusiyyətləri, əhalisi və sahəsi haqqında məlumat əldə et.": [
"Explore Türkiye's 81 provinces on the interactive map. Click any province to learn about its geographic features, population and area.",
"Исследуйте 81 провинцию Турции на интерактивной карте. Нажмите на любую провинцию, чтобы узнать о её географических особенностях, населении и площади."
],
"Fərat, Dəclə və Qızılırmaq kimi əsas çaylar haqqında məlumat əldə et.": [
"Get information about major rivers such as the Euphrates, Tigris and Kızılırmak.",
"Узнайте о крупных реках, таких как Евфрат, Тигр и Кызылырмак."
],
"Coğrafiya.org-un interaktiv xəritələri, tapmacalar və tədris xəritələri.": [
"Interactive maps, puzzles and educational maps of Coğrafiya.org.",
"Интерактивные карты, головоломки и учебные карты Coğrafiya.org."
],
"İnteraktiv Kolleksiya": [
"Interactive Collection",
"Интерактивная коллекция"
],
"Xəritələr yüklənir...": [
"Loading maps...",
"Загрузка карт..."
],
"Xəritəni aç →": [
"Open the map →",
"Открыть карту →"
],
"Hələlik xəritə əlavə edilməyib.": [
"No maps have been added yet.",
"Карты пока не добавлены."
],
"Xəritələr yüklənmədi. Səhifəni yeniləyin.": [
"Maps failed to load. Please refresh the page.",
"Не удалось загрузить карты. Обновите страницу."
],
"Oyunlar yüklənmədi. Səhifəni yeniləyin.": [
"Games failed to load. Please refresh the page.",
"Не удалось загрузить игры. Обновите страницу."
],
"Dərslər yüklənmədi. Səhifəni yeniləyin.": [
"Lessons failed to load. Please refresh the page.",
"Не удалось загрузить уроки. Обновите страницу."
],
"Xəritə tapmacaları": [
"Map puzzles",
"Карты-головоломки"
],
"Quiz oyunları": [
"Quiz games",
"Игры-викторины"
],
"Təsadüfi": [
"Random",
"Случайные"
],
"Sürət": [
"Speed",
"Скорость"
],
"Çətin": [
"Hard",
"Сложно"
],
"Oyuna başla →": [
"Play →",
"Играть →"
],
"Hamısı": [
"All",
"Все"
],
"Rəsmi imtahan": [
"Official exam",
"Официальный экзамен"
],
"Testə başla →": [
"Start the test →",
"Начать тест →"
],
"Sınaq səhifəsinə keçin": [
"Go to the exams page",
"Перейти на страницу экзаменов"
],
"Testlər yüklənmədi.": [
"Tests failed to load.",
"Не удалось загрузить тесты."
],
"Yeni": [
"New",
"Новое"
],
"YENİ": [
"NEW",
"НОВОЕ"
],
"Xəbər": [
"News",
"Новость"
],
"Dərsi izlə": [
"Watch the lesson",
"Смотреть урок"
],
"Dərs axtar": [
"Search lessons",
"Поиск уроков"
],
"Dərs və ya açar söz axtar...": [
"Search a lesson or keyword...",
"Найти урок или ключевое слово..."
],
"Heç bir dərs tapılmadı. Başqa açar söz və ya mövzu yoxlayın.": [
"No lessons found. Try another keyword or topic.",
"Уроки не найдены. Попробуйте другое ключевое слово или тему."
],
"Mövzu üzrə süzgəc": [
"Filter by topic",
"Фильтр по теме"
],
"YouTube kanalı": [
"YouTube channel",
"Канал на YouTube"
],
"Videodərslər tezliklə əlavə olunacaq": [
"Video lessons will be added soon",
"Видеоуроки скоро будут добавлены"
],
"Hələlik məqalələr bölməsinə baxa bilərsiniz.": [
"For now, you can browse the articles section.",
"Пока вы можете посмотреть раздел статей."
],
"Xəbər lenti yenilənmədi:": [
"News ticker failed to update:",
"Не удалось обновить ленту новостей:"
],
"Məlumatı düzgün daxil edin": [
"Enter the data correctly",
"Введите данные правильно"
],
"0° - 180° daxil edin": [
"Enter 0° - 180°",
"Введите 0° - 180°"
],
"0° - 360° daxil edin": [
"Enter 0° - 360°",
"Введите 0° - 360°"
],
"Şimal (N)": [
"North (N)",
"Север (N)"
],
"Şimal-Şərq (NE)": [
"North-East (NE)",
"Северо-восток (NE)"
],
"Cənub (S)": [
"South (S)",
"Юг (S)"
],
"Cənub-Qərb (SW)": [
"South-West (SW)",
"Юго-запад (SW)"
],
"Şimal-Qərb (NW)": [
"North-West (NW)",
"Северо-запад (NW)"
],
"✓ E-poçt proqramınız açıldı. Mesajı orada göndərməyi unutmayın.": [
"✓ Your e-mail app has opened. Don't forget to send the message there.",
"✓ Открылась ваша почтовая программа. Не забудьте отправить сообщение там."
],
"Peşəkar": [
"Professional",
"Профессиональный"
],
"Asan": [
"Easy",
"Лёгкий"
],
"Orta": [
"Medium",
"Средний"
],
"Limitsiz": [
"Unlimited",
"Без ограничения"
],
"Keçid balı": [
"Passing score",
"Проходной балл"
],
"İmtahana bax →": [
"View the exam →",
"Смотреть экзамен →"
],
"Nəticələrinin hesabında saxlanması üçün": [
"To keep your results in your account,",
"Чтобы результаты сохранялись в вашем аккаунте,"
],
"və ya": [
"or",
"или"
],
"qeydiyyatdan keç": [
"sign up",
"зарегистрируйтесь"
],
"Hesabına bağlı nəticə hələ yoxdur. İlk imtahanı bitirdikdən sonra burada görünəcək.": [
"You have no results linked to your account yet. They will appear here after you finish your first exam.",
"У вашего аккаунта пока нет результатов. Они появятся здесь после завершения первого экзамена."
],
"Son cəhdlərim": [
"My recent attempts",
"Мои последние попытки"
],
"← Bütün imtahanlar": [
"← All exams",
"← Все экзамены"
],
"Cavabı imtahan bitənə qədər dəyişə bilərsən; düzgün cavablar yalnız sonda göstərilir.": [
"You can change your answers until the exam ends; correct answers are shown only at the end.",
"Ответы можно менять до конца экзамена; правильные ответы показываются только в конце."
],
"Sualları keçib sonra qayıtmaq üçün nömrə lövhəsindən istifadə et.": [
"Use the number panel to skip questions and come back to them later.",
"Используйте панель с номерами, чтобы пропускать вопросы и возвращаться к ним позже."
],
"Vaxt bitəndə imtahan avtomatik tamamlanır.": [
"The exam finishes automatically when time runs out.",
"Когда время истекает, экзамен завершается автоматически."
],
"Klaviatura: 1–5 cavab seçir, ← → suallar arasında keçir.": [
"Keyboard: 1–5 select an answer, ← → move between questions.",
"Клавиатура: 1–5 выбирают ответ, ← → переключают вопросы."
],
"Qeyd: bəzi suallar xəritə, diaqram və ya şəkil əsasındadır.": [
"Note: some questions are based on a map, diagram or picture.",
"Примечание: некоторые вопросы основаны на карте, диаграмме или изображении."
],
"Cavab variantları": [
"Answer options",
"Варианты ответов"
],
"← Əvvəlki": [
"← Previous",
"← Назад"
],
"Növbəti →": [
"Next →",
"Далее →"
],
"İmtahanı bitirmək istəyirsən?": [
"Do you want to finish the exam?",
"Хотите завершить экзамен?"
],
"Bəli, bitir": [
"Yes, finish",
"Да, завершить"
],
"İmtahandan çıx (nəticə hesablanmayacaq)": [
"Leave the exam (the result will not be counted)",
"Выйти из экзамена (результат не засчитывается)"
],
"İmtahandan çıxsan, cavabların itəcək. Çıxmaq istəyirsən?": [
"If you leave the exam, your answers will be lost. Do you want to leave?",
"Если вы выйдете из экзамена, ваши ответы пропадут. Выйти?"
],
"İmtahan davam edir. Başqa bölməyə keçsən, cavabların itəcək. Keçmək istəyirsən?": [
"The exam is in progress. If you go to another section, your answers will be lost. Do you want to proceed?",
"Экзамен продолжается. Если вы перейдёте в другой раздел, ваши ответы пропадут. Перейти?"
],
"✓ Nəticə hesabına yazıldı.": [
"✓ The result was saved to your account.",
"✓ Результат сохранён в вашем аккаунте."
],
"✓ Nəticə hesabına yazıldı": [
"✓ The result was saved to your account",
"✓ Результат сохранён в вашем аккаунте"
],
"Nəticənin hesabında qalması üçün giriş et.": [
"Log in so the result stays in your account.",
"Войдите, чтобы результат сохранился в вашем аккаунте."
],
"Nəticəni hesaba yazmaq alınmadı. Nəticə yalnız bu cihazda saxlanıb.": [
"Saving the result to your account failed. The result is stored only on this device.",
"Не удалось сохранить результат в аккаунте. Результат сохранён только на этом устройстве."
],
"Keçid balını topladın!": [
"You reached the passing score!",
"Вы набрали проходной балл!"
],
"Bu dəfə keçid balına çatmadı": [
"You did not reach the passing score this time",
"В этот раз проходной балл не достигнут"
],
"Vaxt bitdi, imtahan avtomatik tamamlandı.": [
"Time is up, the exam was completed automatically.",
"Время вышло, экзамен завершён автоматически."
],
"Nəticə yoxlanılır...": [
"Checking the result...",
"Проверка результата..."
],
"Bütün imtahanlar": [
"All exams",
"Все экзамены"
],
"Cavabların təhlili": [
"Answer review",
"Разбор ответов"
],
"Səhv cavab yoxdur. Əla nəticə!": [
"No wrong answers. Excellent result!",
"Ошибок нет. Отличный результат!"
],
"✓ Düzgün": [
"✓ Correct",
"✓ Верно"
],
"✕ Cavabsız": [
"✕ Unanswered",
"✕ Нет ответа"
],
"✕ Yanlış": [
"✕ Wrong",
"✕ Неверно"
],
"Nəticəni Gör": [
"See the Result",
"Посмотреть результат"
],
"Coğrafiya Həvəskarı": [
"Geography Enthusiast",
"Любитель географии"
],
"Coğrafiya Eksperti 🏆": [
"Geography Expert 🏆",
"Эксперт по географии 🏆"
],
"Təcrübəli Mütəxəssis 📜": [
"Experienced Specialist 📜",
"Опытный специалист 📜"
],
"İyun": [
"June",
"Июнь"
],
"İyul": [
"July",
"Июль"
],
"Çıxış": [
"Log out",
"Выход"
],
"E-poçt və ya parol yanlışdır.": [
"E-mail or password is incorrect.",
"Неверный адрес эл. почты или пароль."
],
"E-poçt hələ təsdiqlənməyib. Gələn qutudakı təsdiq linkinə keçin.": [
"E-mail not confirmed yet. Follow the confirmation link in your inbox.",
"Адрес эл. почты ещё не подтверждён. Перейдите по ссылке подтверждения во входящих."
],
"Bu e-poçt ilə artıq qeydiyyatdan keçilib.": [
"This e-mail is already registered.",
"Этот адрес эл. почты уже зарегистрирован."
],
"Parol ən azı 8 simvol olmalıdır.": [
"The password must be at least 8 characters.",
"Пароль должен содержать не менее 8 символов."
],
"Çox cəhd edildi. Bir az gözləyib yenidən yoxlayın.": [
"Too many attempts. Wait a little and try again.",
"Слишком много попыток. Подождите немного и повторите."
],
"Yeni parol köhnə paroldan fərqli olmalıdır.": [
"The new password must differ from the old one.",
"Новый пароль должен отличаться от старого."
],
"İnternet bağlantısını yoxlayın.": [
"Check your internet connection.",
"Проверьте подключение к интернету."
],
"Xəta baş verdi. Yenidən cəhd edin.": [
"An error occurred. Please try again.",
"Произошла ошибка. Повторите попытку."
],
"Sertifikat dərəcəsi": [
"Certificate level",
"Уровень сертификата"
]
};
    var MONTHS = {
        'Yanvar': ['January', 'января'], 'Fevral': ['February', 'февраля'], 'Mart': ['March', 'марта'], 'Aprel': ['April', 'апреля'],
        'May': ['May', 'мая'], 'İyun': ['June', 'июня'], 'İyul': ['July', 'июля'], 'Avqust': ['August', 'августа'],
        'Sentyabr': ['September', 'сентября'], 'Oktyabr': ['October', 'октября'], 'Noyabr': ['November', 'ноября'], 'Dekabr': ['December', 'декабря']
    };
    var PREFIX = [
        ['Ən yaxşı nəticə: ', 'Best result: ', 'Лучший результат: '],
        ['✓ Keçid balı əldə edilib · ', '✓ Passing score reached · ', '✓ Проходной балл набран · '],
        ['Əvvəlki ən yaxşı nəticən: ', 'Your previous best: ', 'Ваш прежний лучший результат: '],
        ['Cavablanıb: ', 'Answered: ', 'Отвечено: '],
        ['Sənin cavabın: ', 'Your answer: ', 'Ваш ответ: '],
        ['Düzgün cavab: ', 'Correct answer: ', 'Правильный ответ: '],
        ['✓ Doğru cavab! ', '✓ Correct! ', '✓ Верно! '],
        ['✕ Yanlış cavab. Doğru cavab: ', '✕ Wrong. Correct answer: ', '✕ Неверно. Правильный ответ: '],
        ['Yalnız səhvlər (', 'Mistakes only (', 'Только ошибки ('],
        ['Videonu izlə: ', 'Watch video: ', 'Смотреть видео: '],
        ['Səviyyə: ', 'Level: ', 'Уровень: '],
        ['Xal: ', 'Score: ', 'Баллы: '],
        ['Mənbə: ', 'Source: ', 'Источник: '],
        ['Səbəb: ', 'Reason: ', 'Причина: ']
    ];
    function ruPlural(n, f) {
        n = Math.abs(n) % 100; var d = n % 10;
        if (n > 10 && n < 20) return f[2];
        if (d > 1 && d < 5) return f[1];
        return d === 1 ? f[0] : f[2];
    }
    var lang = 'az';
    try { lang = localStorage.getItem('lang') || 'az'; } catch (e) {}
    try { var q = new URLSearchParams(location.search).get('lang'); if (q && LANGS.indexOf(q) > -1) lang = q; } catch (e) {}
    if (LANGS.indexOf(lang) < 0) lang = 'az';

    function idx(l) { return l === 'en' ? 0 : 1; }

    function tr(text, l) {
        if (l === 'az' || !text) return text;
        var core = text.replace(/\s+/g, ' ').trim();
        if (!core) return text;
        var hit = DICT[core];
        if (hit) return hit[idx(l)];
        var m;
        // tarix: 15 Oktyabr 2026
        if ((m = core.match(/^(\d{1,2}) (Yanvar|Fevral|Mart|Aprel|May|İyun|İyul|Avqust|Sentyabr|Oktyabr|Noyabr|Dekabr) (\d{4})$/))) {
            return l === 'en' ? MONTHS[m[2]][0] + ' ' + m[1] + ', ' + m[3] : m[1] + ' ' + MONTHS[m[2]][1] + ' ' + m[3];
        }
        if ((m = core.match(/^(\d+) dəq$/))) return l === 'en' ? m[1] + ' min' : m[1] + ' мин';
        if ((m = core.match(/^(\d+) saniyə$/))) return l === 'en' ? m[1] + ' sec' : m[1] + ' сек';
        if ((m = core.match(/^(\d+) cəhd$/))) return l === 'en' ? m[1] + (m[1] === '1' ? ' attempt' : ' attempts') : m[1] + ' ' + ruPlural(+m[1], ['попытка', 'попытки', 'попыток']);
        if ((m = core.match(/^(\d+) sual$/))) return l === 'en' ? m[1] + (m[1] === '1' ? ' question' : ' questions') : m[1] + ' ' + ruPlural(+m[1], ['вопрос', 'вопроса', 'вопросов']);
        if ((m = core.match(/^(?:SUAL|Sual) (\d+) \/ (\d+)$/))) return (l === 'en' ? 'Question ' : 'Вопрос ') + m[1] + ' / ' + m[2];
        if ((m = core.match(/^(\d+) \/ (\d+) tapıldı$/))) return m[1] + ' / ' + m[2] + (l === 'en' ? ' found' : ' найдено');
        if ((m = core.match(/^(\d+) sual cavabsız qalıb\. Yenə də imtahanı bitirmək istəyirsən\?$/))) {
            return l === 'en' ? m[1] + ' question(s) unanswered. Do you still want to finish the exam?' : 'Без ответа осталось вопросов: ' + m[1] + '. Всё равно завершить экзамен?';
        }
        if ((m = core.match(/^(.+) — Coğrafiya\.org interaktiv xəritə və oyunları\.$/))) {
            return tr(m[1], l) + (l === 'en' ? ' — interactive maps and games of Coğrafiya.org.' : ' — интерактивные карты и игры Coğrafiya.org.');
        }
        if ((m = core.match(/^(.+) — interaktiv simulyasiya\.$/))) return tr(m[1], l) + (l === 'en' ? ' — interactive simulation.' : ' — интерактивная симуляция.');
        if ((m = core.match(/^(.+) İqtisadi Rayonu$/))) return m[1] + (l === 'en' ? ' Economic Region' : ' экономический район');
        for (var i = 0; i < PREFIX.length; i++) {
            var p = PREFIX[i];
            if (core.indexOf(p[0].replace(/\s+$/, '')) === 0 && core.length >= p[0].replace(/\s+$/, '').length) {
                var base = p[0].replace(/\s+$/, '');
                var rest = core.slice(base.length);
                return (l === 'en' ? p[1] : p[2]).replace(/\s+$/, '') + (rest && !/^\s/.test(rest) && /\s$/.test(p[0]) ? ' ' : '') + rest;
            }
        }
        return text;
    }
    function trTitle(t, l) {
        if (l === 'az') return t;
        return t.split(/( \| | - | – )/).map(function (part, i) { return i % 2 ? part : tr(part, l); }).join('');
    }
    function wrap(orig, translated) {
        if (translated === orig) return orig;
        var lead = (orig.match(/^\s*/) || [''])[0], trail = (orig.match(/\s*$/) || [''])[0];
        return lead + translated.trim() + trail;
    }

    var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1, PRE: 1 };
    var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
    var textOrig = new WeakMap(), textOut = new WeakMap();
    var attrOrig = new WeakMap();   // element -> { attr: {orig, out} }
    var busy = false;

    function skipped(node) {
        for (var n = node.nodeType === 3 ? node.parentNode : node; n && n.nodeType === 1; n = n.parentNode) {
            if (SKIP[n.nodeName] || n.hasAttribute('data-no-i18n')) return true;
        }
        return false;
    }
    function doText(node) {
        if (skipped(node)) return;
        var cur = node.nodeValue, o = textOrig.get(node);
        if (o !== undefined && textOut.get(node) === cur) { /* bizim yazdığımız mətn */ } else { o = cur; textOrig.set(node, o); }
        var out = wrap(o, tr(o, lang));
        if (out !== cur) { textOut.set(node, out); node.nodeValue = out; }
        else if (lang === 'az') textOut.delete(node);
    }
    function doAttrs(el) {
        if (el.nodeType !== 1 || skipped(el)) return;
        var rec = attrOrig.get(el); if (!rec) { rec = {}; attrOrig.set(el, rec); }
        ATTRS.forEach(function (a) {
            if (!el.hasAttribute(a)) return;
            var cur = el.getAttribute(a), r = rec[a];
            if (!(r && r.out === cur)) { r = rec[a] = { orig: cur, out: cur }; }
            var out = wrap(r.orig, tr(r.orig, lang));
            if (out !== cur) { r.out = out; el.setAttribute(a, out); }
        });
    }
    function walk(root) {
        if (!root) return;
        if (root.nodeType === 3) { doText(root); return; }
        if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
        if (root.nodeType === 1) { if (skipped(root)) return; doAttrs(root); }
        var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, null, false), n;
        while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
    }
    var titleOrig = null, titleOut = null;
    var metaOrig = new WeakMap();
    function doHead() {
        var cur = document.title;
        if (titleOrig === null || titleOut !== cur) titleOrig = cur;
        titleOut = trTitle(titleOrig, lang);
        if (titleOut !== cur) document.title = titleOut;
        var metas = document.querySelectorAll('meta[name="description"],meta[property="og:description"],meta[property="og:title"]');
        Array.prototype.forEach.call(metas, function (m) {
            var c = m.getAttribute('content') || '', r = metaOrig.get(m);
            if (!(r && r.out === c)) r = { orig: c, out: c };
            var out = /og:title/.test(m.getAttribute('property') || '') ? trTitle(r.orig, lang) : tr(r.orig, lang);
            r.out = out; metaOrig.set(m, r);
            if (out !== c) m.setAttribute('content', out);
        });
        document.documentElement.setAttribute('lang', lang);
    }
    function run(root) {
        busy = true;
        try { walk(root || document.body); doHead(); } finally { busy = false; }
    }

    // ---- dil paneli ----
    var bar = null;
    function paintBar() {
        if (!bar) return;
        Array.prototype.forEach.call(bar.querySelectorAll('button'), function (b) {
            var on = b.getAttribute('data-lang') === lang;
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
            b.className = 'px-2.5 py-0.5 rounded-md text-[11px] font-black tracking-wide transition ' +
                (on ? 'bg-geo-600 text-white' : 'text-slate-500 hover:bg-slate-200 hover:text-slate-900');
        });
    }
    function buildBar() {
        if (document.getElementById('lang-bar')) return;
        bar = document.createElement('div');
        bar.id = 'lang-bar';
        bar.setAttribute('data-no-i18n', '');
        bar.className = 'bg-slate-100 border-b border-slate-200';
        var inner = document.createElement('div');
        inner.className = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1 flex items-center justify-end gap-1';
        var g = document.createElement('span'); g.textContent = '🌐'; g.className = 'text-xs mr-1'; g.setAttribute('aria-hidden', 'true');
        inner.appendChild(g);
        LANGS.forEach(function (l) {
            var b = document.createElement('button');
            b.type = 'button'; b.textContent = l.toUpperCase(); b.setAttribute('data-lang', l);
            b.setAttribute('lang', l); b.title = LABEL[l]; b.setAttribute('aria-label', LABEL[l]);
            b.addEventListener('click', function () { setLang(l); });
            inner.appendChild(b);
        });
        bar.appendChild(inner);
        var host = document.querySelector('header') || document.body.firstChild;
        if (host && host.parentNode) host.parentNode.insertBefore(bar, host); else document.body.appendChild(bar);
        paintBar();
    }
    function setLang(l) {
        if (LANGS.indexOf(l) < 0 || l === lang) return;
        lang = l;
        try { localStorage.setItem('lang', l); } catch (e) {}
        paintBar();
        run(document.body);
        try { document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: l } })); } catch (e) {}
    }
    window.setSiteLang = setLang;
    window.siteLang = function () { return lang; };
    window.i18nTr = function (s) { return tr(s, lang); };

    function start() {
        buildBar();
        run(document.body);
        var mo = new MutationObserver(function (list) {
            if (busy) return;
            busy = true;
            try {
                list.forEach(function (r) {
                    if (r.type === 'childList') Array.prototype.forEach.call(r.addedNodes, function (n) { walk(n); });
                    else if (r.type === 'characterData') doText(r.target);
                    else if (r.type === 'attributes') doAttrs(r.target);
                });
                var t = document.title; if (t !== titleOut) doHead();
            } finally { busy = false; }
        });
        mo.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
