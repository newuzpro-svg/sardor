/* ==========================================================================
   DR. SARDOR BATIROVICH — Interactive Logic & RU/UZ Localization
   ========================================================================== */

(function () {
  'use strict';

  const PHONE_DISPLAY = '+998 91 435 21 35';
  const PHONE_DIGITS = '998914352135';
  const LANG_STORAGE_KEY = 'dr_sardor_lang';

  const translations = {
    ru: {
      pageTitle: 'DR. SARDOR BATIROVICH — Хирург-стоматолог',
      navServices: 'Услуги',
      navAbout: 'О враче',
      navProcess: 'Этапы',
      navReviews: 'Отзывы',
      navFaq: 'FAQ',
      navContact: 'Контакты',
      ctaBookShort: 'Записаться',
      ctaBookFull: 'Записаться на приём',
      ctaBookConsult: 'Записаться на консультацию',
      hoursShort: 'Пн–Сб: 09:00 – 20:00',
      hoursFull: 'Пн–Сб: 09:00 – 20:00 • Вс: по записи',
      heroEyebrow: 'Современная стоматология • Приём по записи',
      heroTitle: 'Здоровая и безупречная улыбка <span class="text-gradient">без боли</span>',
      heroSubtitle: 'Хирург-стоматолог <strong>DR. SARDOR BATIROVICH</strong> — стаж 8 лет, бережное лечение, эстетическая реставрация и индивидуальный подход с применением современных технологий и стерильности.',
      heroTrust1: 'Анестезия нового поколения',
      heroTrust2: 'Европейские материалы',
      heroTrust3: 'Гарантия на работу',
      doctorRole: 'Хирург-стоматолог',
      badgeSterileTitle: 'Стерильность',
      badgeSterileSub: 'Стандарт 100%',
      badgePainlessTitle: 'Без боли',
      badgePainlessSub: 'Комфортное лечение',
      badgeRatingSub: 'Рейтинг пациентов',
      stat1Label: 'Довольных пациентов',
      stat2Label: 'Лет стажа',
      stat3Label: 'Стерильность',
      stat4Label: 'Оценка пациентов',
      servicesTag: 'Наши услуги',
      servicesTitle: 'Комплексная забота о вашей улыбке',
      servicesDesc: 'От профилактики и бережного лечения кариеса до художественной реставрации и имплантации.',
      srvBook: 'Записаться',
      srv1Tag: 'Без боли',
      srv1Title: 'Терапия и лечение кариеса',
      srv1Desc: 'Щадящее удаление поражённых тканей, лечение пульпита и постановка световых пломб, неотличимых от эмали.',
      srv1Meta: '30–60 мин',
      srv2Tag: 'Эстетика',
      srv2Title: 'Эстетическая реставрация и виниры',
      srv2Desc: 'Восстановление формы, цвета и симметрии зубов композитными и керамическими винирами для естественной улыбки.',
      srv2Meta: 'Премиум',
      srv3Tag: 'Гигиена',
      srv3Title: 'Профессиональная чистка и отбеливание',
      srv3Desc: 'Ультразвуковая чистка, Air-Flow и бережное осветление эмали на несколько тонов без повышенной чувствительности.',
      srv3Meta: '40–50 мин',
      srv4Tag: 'Надёжно',
      srv4Title: 'Имплантация и протезирование',
      srv4Desc: 'Цифровое планирование, коронки из диоксида циркония и долговечное восстановление жевательной функции.',
      srv4Meta: 'С гарантией',
      srv5Tag: 'Атравматично',
      srv5Title: 'Безболезненное удаление зубов',
      srv5Desc: 'Аккуратное удаление зубов любой сложности, включая зубы мудрости, с быстрым заживлением и мягким восстановлением.',
      srv5Meta: 'Комфортно',
      srv6Tag: 'Осмотр',
      srv6Title: 'Консультация и диагностика',
      srv6Desc: 'Детальный осмотр полости рта, понятный разбор состояния каждого зуба и прозрачный пошаговый план лечения.',
      srv6Meta: '20–30 мин',
      aboutTag: 'О враче',
      aboutTitle: 'Ваш комфорт и доверие — главный приоритет',
      aboutText1: 'Меня зовут <strong>DR. SARDOR BATIROVICH</strong> — хирург-стоматолог с 8-летним стажем. В своей практике я сочетаю современные клинические протоколы, внимательное отношение и эстетическое чутьё, чтобы каждый визит к стоматологу проходил спокойно и без стресса.',
      aboutText2: 'Перед началом любого лечения мы подробно обсуждаем снимки, варианты материалов и этапы — без скрытых процедур и лишней спешки. Наша цель — сохранить ваши здоровые зубы на долгие годы.',
      resumeTag: 'Резюме',
      resumeExpBadge: 'Стаж: 8 лет',
      resumeEduLabel: 'Образование',
      resumeEduVal: 'Ташкентский государственный стоматологический институт',
      resumeWorkLabel: 'Академическая деятельность',
      resumeAcadVal: 'С 2026 года — PhD, доцент-преподаватель в Азиатском международном институте',
      resumeClinicsLabel: 'Клиники приёма',
      clinic1City: 'Шаватский район',
      clinic1Name: 'Sherxon dental klinikasi',
      clinic2City: 'г. Ургенч',
      clinic2Name: 'Quvondiq medical-2 klinikasi',
      feat1Title: 'Современная анестезия',
      feat1Desc: 'Комфортное лечение без страха и боли',
      feat2Title: 'Премиальные материалы',
      feat2Desc: 'Сертифицированные составы из Европы и Японии',
      feat3Title: 'Точная диагностика',
      feat3Desc: 'Внимание к каждой детали при осмотре',
      feat4Title: 'Индивидуальный план',
      feat4Desc: 'Понятные сроки и прозрачный подход',
      callNowLabel: 'Позвонить сейчас',
      processTag: 'Этапы лечения',
      processTitle: 'Как проходит визит к врачу',
      processDesc: 'Чёткий и спокойный маршрут — от первого звонка до уверенной улыбки.',
      step1Title: 'Запись и осмотр',
      step1Desc: 'Выбираете удобное время по телефону или через форму, приходите без очередей.',
      step2Title: 'Диагностика и план',
      step2Desc: 'Проводим тщательную диагностику и составляем прозрачный план лечения.',
      step3Title: 'Комфортное лечение',
      step3Desc: 'Бережно выполняем процедуры с современной анестезией и заботой о деталях.',
      step4Title: 'Сияющая улыбка',
      step4Desc: 'Даём персональные рекомендации по уходу и поддерживаем результат надолго.',
      stdTag: 'Стандарты качества',
      stdTitle: 'Почему пациенты выбирают DR. SARDOR BATIROVICH',
      stdDesc: 'Мы уделяем одинаковое внимание безопасности, эстетике и вашему спокойствию на каждом этапе приёма.',
      std1Title: 'Строгая стерильность',
      std1Desc: 'Многоступенчатая стерилизация инструментов и одноразовые расходники для каждого пациента.',
      std2Title: 'Бережный подход',
      std2Desc: 'Внимательное отношение даже к самым тревожным пациентам и полная обратная связь во время приёма.',
      std3Title: 'Естественная эстетика',
      std3Desc: 'Подбор оттенка и анатомии зубов так, чтобы реставрации выглядели максимально натурально.',
      mq1: '100% Стерильность',
      mq2: 'Безболезненное лечение',
      mq3: 'Эстетические виниры',
      mq4: 'Премиальные материалы',
      mq5: 'Точная диагностика',
      mq6: 'Индивидуальный подход',
      reviewsTag: 'Отзывы пациентов',
      reviewsTitle: 'Что говорят о приёме',
      rev1Text: '«Раньше очень боялся стоматологов, но у доктора Сардора Батировича всё прошло абсолютно без боли. Всё спокойно объяснил, показал и сделал аккуратно. Теперь лечусь только здесь!»',
      rev1Name: 'Азиз Каримов',
      rev1Srv: 'Лечение кариеса',
      rev2Text: '«Делала эстетическую реставрацию передних зубов и чистку. Результат превзошёл ожидания — улыбка выглядит очень естественно, а оттенок подобран идеально. Огромное спасибо врачу!»',
      rev2Name: 'Малика Рахимова',
      rev2Srv: 'Реставрация и чистка',
      rev3Text: '«Удаляли сложный зуб мудрости — я даже не заметил, как всё завершилось. Никакого отёка, доктор дал чёткие рекомендации и был на связи. Очень рекомендую всем!»',
      rev3Name: 'Дильшод Юсупов',
      rev3Srv: 'Удаление зуба',
      faqTag: 'Частые вопросы',
      faqTitle: 'Ответы на популярные вопросы',
      faqDesc: 'Всё, что важно знать перед первым визитом к стоматологу.',
      faq1Q: 'Больно ли лечить зубы?',
      faq1A: 'Нет. Перед любой манипуляцией используется современная анестезия с мягким обезболиванием места укола. Вы чувствуете себя спокойно и комфортно на протяжении всего приёма.',
      faq2Q: 'Как подготовиться к первому визиту?',
      faq2A: 'Достаточно почистить зубы и прийти за 5–10 минут до назначенного времени. Если у вас есть недавние снимки или вопросы, возьмите их с собой.',
      faq3Q: 'Как часто нужно делать профессиональную чистку?',
      faq3A: 'В профилактических целях рекомендуется проводить чистку 1 раз в 6 месяцев. Это помогает сохранить эмаль светлой, укрепить дёсны и предупредить кариес.',
      faq4Q: 'Как быстро записаться на приём?',
      faq4A: 'Позвоните напрямую по номеру +998 91 435 21 35, напишите в Telegram/WhatsApp или оставьте заявку на сайте — мы подберём ближайшее удобное время.',
      faq5Q: 'Даётся ли гарантия на лечение и реставрации?',
      faq5A: 'Да, на выполненные работы предоставляется гарантия при соблюдении рекомендаций врача и регулярных профилактических осмотров.',
      contactTag: 'Контакты и запись',
      contactTitle: 'Запишитесь на приём прямо сейчас',
      contactDesc: 'Свяжитесь напрямую по телефону или оставьте заявку — DR. SARDOR BATIROVICH ответит и подберёт удобное время визита.',
      phoneLabel: 'Телефон для записи',
      copyBtn: 'Копировать',
      copiedToast: 'Номер +998 91 435 21 35 скопирован',
      hoursLabel: 'График приёма',
      addressLabel: 'Локация',
      addressValue: 'Шаватский р-н: Sherxon dental klinikasi • г. Ургенч: Quvondiq medical-2 klinikasi',
      formTitle: 'Онлайн-запись на приём',
      formSubtitle: 'Оставьте контакты — мы перезвоним в ближайшее время.',
      fieldName: 'Ваше имя',
      fieldNamePh: 'Например, Алишер',
      fieldPhone: 'Номер телефона',
      fieldService: 'Услуга',
      fieldTime: 'Удобное время',
      timeMorning: 'Утро (09:00–13:00)',
      timeAfternoon: 'День (13:00–17:00)',
      timeEvening: 'Вечер (17:00–20:00)',
      fieldMessage: 'Комментарий (необязательно)',
      fieldMessagePh: 'Опишите, что вас беспокоит...',
      formSubmit: 'Отправить заявку',
      errName: 'Пожалуйста, укажите ваше имя.',
      errPhone: 'Пожалуйста, введите корректный номер телефона.',
      successTitle: 'Заявка готова!',
      successCall: 'Позвонить +998 91 435 21 35',
      successWa: 'Отправить в WhatsApp',
      successReset: 'Новая заявка',
      successClose: 'Закрыть',
      modalTag: 'Быстрая запись',
      modalTitle: 'Запись к DR. SARDOR BATIROVICH',
      modalSub: 'Заполните короткую форму или позвоните: +998 91 435 21 35',
      footerNote: 'Современная стоматология и забота о вашей улыбке.',
      footerRights: 'Все права защищены.',
      mbbCall: 'Позвонить',
      mbbBook: 'Записаться',
      successSummaryTpl: (name, service, time) =>
        `${name}, ваша заявка на «${service}» (${time}) сформирована. Позвоните или отправьте её в WhatsApp для мгновенного подтверждения.`,
      waMsgTpl: (name, phone, service, time, msg) =>
        `Здравствуйте, DR. SARDOR BATIROVICH! Хочу записаться на приём.\nИмя: ${name}\nТелефон: ${phone}\nУслуга: ${service}\nВремя: ${time}${msg ? '\nКомментарий: ' + msg : ''}`
    },

    uz: {
      pageTitle: 'DR. SARDOR BATIROVICH — Xirurg-stomatolog',
      navServices: 'Xizmatlar',
      navAbout: 'Shifokor haqida',
      navProcess: 'Bosqichlar',
      navReviews: 'Sharhlar',
      navFaq: 'Savollar',
      navContact: 'Aloqa',
      ctaBookShort: 'Yozilish',
      ctaBookFull: 'Qabulga yozilish',
      ctaBookConsult: 'Maslahatga yozilish',
      hoursShort: 'Du–Sha: 09:00 – 20:00',
      hoursFull: 'Du–Sha: 09:00 – 20:00 • Yak: kelishuv asosida',
      heroEyebrow: 'Zamonaviy stomatologiya • Oldindan yozilish',
      heroTitle: 'Sog‘lom va chiroyli tabassum <span class="text-gradient">og‘riqsiz</span>',
      heroSubtitle: 'Xirurg-stomatolog <strong>DR. SARDOR BATIROVICH</strong> — 8 yillik staj, ehtiyotkor davolash, estetik restavratsiya va zamonaviy texnologiyalar hamda to‘liq sterillik bilan individual yondashuv.',
      heroTrust1: 'Yangi avlod anesteziyasi',
      heroTrust2: 'Yevropa materiallari',
      heroTrust3: 'Ishga kafolat',
      doctorRole: 'Xirurg-stomatolog',
      badgeSterileTitle: 'Sterillik',
      badgeSterileSub: '100% standart',
      badgePainlessTitle: 'Og‘riqsiz',
      badgePainlessSub: 'Qulay davolash',
      badgeRatingSub: 'Bemorlar bahosi',
      stat1Label: 'Mamnun bemorlar',
      stat2Label: 'Yillik staj',
      stat3Label: 'Sterillik',
      stat4Label: 'Bemorlar bahosi',
      servicesTag: 'Xizmatlarimiz',
      servicesTitle: 'Tabassumingiz uchun kompleks parvarish',
      servicesDesc: 'Profilaktika va kariesni ehtiyotkor davolashdan tortib estetik restavratsiya va implantatsiyagacha.',
      srvBook: 'Yozilish',
      srv1Tag: 'Og‘riqsiz',
      srv1Title: 'Terapiya va kariesni davolash',
      srv1Desc: 'Shikastlangan to‘qimalarni avaylab tozalash, pulpitni davolash va tabiiy emaldan ajralmaydigan yorug‘lik plombalari.',
      srv1Meta: '30–60 daq',
      srv2Tag: 'Estetika',
      srv2Title: 'Estetik restavratsiya va vinirlar',
      srv2Desc: 'Tabiiy tabassum uchun kompozit va keramik vinirlar yordamida tishlar shakli, rangi va simmetriyasini tiklash.',
      srv2Meta: 'Premium',
      srv3Tag: 'Gigiyena',
      srv3Title: 'Professional tozalash va oqartirish',
      srv3Desc: 'Ultratovushli tozalash, Air-Flow va sezuvchanlikni oshirmasdan emalni bir necha tonaga oqartirish.',
      srv3Meta: '40–50 daq',
      srv4Tag: 'Ishonchli',
      srv4Title: 'Implantatsiya va protezlash',
      srv4Desc: 'Raqamli rejalashtirish, sirkoniy dioksidli tojlar va chaynash funksiyasini uzoq muddatga tiklash.',
      srv4Meta: 'Kafolat bilan',
      srv5Tag: 'Avaylab',
      srv5Title: 'Tishlarni og‘riqsiz olib tashlash',
      srv5Desc: 'Har qanday murakkablikdagi tishlarni, jumladan aql tishlarini tez bitish bilan ehtiyotkor olib tashlash.',
      srv5Meta: 'Qulay',
      srv6Tag: 'Ko‘rik',
      srv6Title: 'Maslahat va diagnostika',
      srv6Desc: 'Og‘iz bo‘shlig‘ining batafsil ko‘rigi, har bir tish holatini tushunarli tahlil qilish va aniq davolash rejasi.',
      srv6Meta: '20–30 daq',
      aboutTag: 'Shifokor haqida',
      aboutTitle: 'Sizning qulayligingiz va ishonchingiz — asosiy maqsadimiz',
      aboutText1: 'Mening ismim <strong>DR. SARDOR BATIROVICH</strong> — 8 yillik stajga ega xirurg-stomatolog. Amaliyotimda har bir stomatolog tashrifi tinch va stresssiz o‘tishi uchun zamonaviy klinik protokollar, e’tiborli munosabat va estetik didni birlashtiraman.',
      aboutText2: 'Har qanday davolashni boshlashdan oldin tasvirlar, material variantlari va bosqichlarni batafsil muhokama qilamiz — yashirin muolajalarsiz va shoshmasdan. Maqsadimiz — sog‘lom tishlaringizni uzoq yillar saqlash.',
      resumeTag: 'Rezyume',
      resumeExpBadge: 'Staj: 8 yil',
      resumeEduLabel: 'Tugatgan oliygohi',
      resumeEduVal: 'Toshkent davlat stomatologiya instituti',
      resumeWorkLabel: 'Ish joyi (ilmiy faoliyat)',
      resumeAcadVal: '2026-yildan Osiyo xalqaro institutida PhD dotsent o‘qituvchi',
      resumeClinicsLabel: 'Ish joylari (klinikalar)',
      clinic1City: 'Shovot tumani',
      clinic1Name: 'Sherxon dental klinikasi',
      clinic2City: 'Urganch shahri',
      clinic2Name: 'Quvondiq medical-2 klinikasi',
      feat1Title: 'Zamonaviy anesteziya',
      feat1Desc: 'Qo‘rquvsiz va og‘riqsiz qulay davolash',
      feat2Title: 'Premium materiallar',
      feat2Desc: 'Yevropa va Yaponiyadan sertifikatlangan vositalar',
      feat3Title: 'Aniq diagnostika',
      feat3Desc: 'Ko‘rik vaqtida har bir detalga e’tibor',
      feat4Title: 'Individual reja',
      feat4Desc: 'Aniq muddatlar va shaffof yondashuv',
      callNowLabel: 'Hozir qo‘ng‘iroq qilish',
      processTag: 'Davolash bosqichlari',
      processTitle: 'Shifokor qabuli qanday o‘tadi',
      processDesc: 'Birinchi qo‘ng‘iroqdan ishonchli tabassumgacha bo‘lgan aniq va qulay yo‘l.',
      step1Title: 'Yozilish va ko‘rik',
      step1Desc: 'Telefon yoki forma orqali qulay vaqtni tanlaysiz va navbatsiz qabulga kelasiz.',
      step2Title: 'Diagnostika va reja',
      step2Desc: 'Puxta diagnostika o‘tkazib, tushunarli va shaffof davolash rejasini tuzamiz.',
      step3Title: 'Qulay davolash',
      step3Desc: 'Zamonaviy anesteziya bilan barcha muolajalarni avaylab va sifatli bajaramiz.',
      step4Title: 'Porloq tabassum',
      step4Desc: 'Parvarish bo‘yicha shaxsiy tavsiyalar beramiz va natijani uzoq vaqt saqlaymiz.',
      stdTag: 'Sifat standartlari',
      stdTitle: 'Nega bemorlar DR. SARDOR BATIROVICHni tanlashadi',
      stdDesc: 'Biz qabulning har bir bosqichida xavfsizlik, estetika va sizning xotirjamligingizga teng e’tibor beramiz.',
      std1Title: 'Qat’iy sterillik',
      std1Desc: 'Asboblarni ko‘p bosqichli sterilizatsiya qilish va har bir bemor uchun bir martalik sarflanadigan vositalar.',
      std2Title: 'Ehtiyotkor yondashuv',
      std2Desc: 'Hatto eng xavotirli bemorlarga ham e’tiborli munosabat va qabul davomida doimiy muloqot.',
      std3Title: 'Tabiiy estetika',
      std3Desc: 'Restavratsiyalar imkon qadar tabiiy ko‘rinishi uchun tish rangi va shaklini aniq tanlash.',
      mq1: '100% Sterillik',
      mq2: 'Og‘riqsiz davolash',
      mq3: 'Estetik vinirlar',
      mq4: 'Premium materiallar',
      mq5: 'Aniq diagnostika',
      mq6: 'Individual yondashuv',
      reviewsTag: 'Bemorlar sharhlari',
      reviewsTitle: 'Qabul haqida fikrlar',
      rev1Text: '«Ilgari stomatologlardan juda qo‘rqardim, lekin doktor Sardor Batirovichda hammasi mutlaqo og‘riqsiz o‘tdi. Hammasini tinch tushuntirib, chiroyli qilib berdilar. Endi faqat shu yerga kelaman!»',
      rev1Name: 'Aziz Karimov',
      rev1Srv: 'Kariesni davolash',
      rev2Text: '«Oldingi tishlarimga estetik restavratsiya va tozalash qildirdim. Natija kutilganidan ham yaxshi — tabassumim juda tabiiy, rangi mukammal tanlangan. Shifokorga katta rahmat!»',
      rev2Name: 'Malika Rahimova',
      rev2Srv: 'Restavratsiya va tozalash',
      rev3Text: '«Murakkab aql tishini olib tashladik — jarayon qanday tugaganini sezmadim ham. Hech qanday shish bo‘lmadi, shifokor aniq tavsiyalar berdi. Hammaga tavsiya qilaman!»',
      rev3Name: 'Dilshod Yusupov',
      rev3Srv: 'Tish olib tashlash',
      faqTag: 'Ko‘p beriladigan savollar',
      faqTitle: 'Ommabop savollarga javoblar',
      faqDesc: 'Stomatologga birinchi tashrifdan oldin bilishingiz muhim bo‘lgan ma’lumotlar.',
      faq1Q: 'Tish davolash og‘riqlimi?',
      faq1A: 'Yo‘q. Har qanday muolajadan oldin yumshoq og‘riqsizlantiruvchi vositalar bilan zamonaviy anesteziya qo‘llaniladi. Qabul davomida o‘zingizni xotirjam va qulay his qilasiz.',
      faq2Q: 'Birinchi tashrifga qanday tayyorlanish kerak?',
      faq2A: 'Tishlaringizni tozalab, belgilangan vaqtdan 5–10 daqiqa oldin kelishingiz kifoya. Agar so‘nggi tasvirlaringiz bo‘lsa, o‘zingiz bilan oling.',
      faq3Q: 'Professional tozalashni qanchalik tez-tez qilish kerak?',
      faq3A: 'Profilaktika maqsadida har 6 oyda 1 marta tozalash tavsiya etiladi. Bu emalni oq saqlash, milklarni mustahkamlash va kariesning oldini olishga yordam beradi.',
      faq4Q: 'Qabulga qanday tez yozilish mumkin?',
      faq4A: '+998 91 435 21 35 raqamiga qo‘ng‘iroq qiling, Telegram/WhatsApp orqali yozing yoki saytda ariza qoldiring — eng yaqin qulay vaqtni tanlab beramiz.',
      faq5Q: 'Davolash va restavratsiyaga kafolat beriladimi?',
      faq5A: 'Ha, shifokor tavsiyalariga amal qilinsa va muntazam profilaktik ko‘rikdan o‘tilsa, bajarilgan ishlarga kafolat beriladi.',
      contactTag: 'Aloqa va yozilish',
      contactTitle: 'Hoziroq qabulga yoziling',
      contactDesc: 'To‘g‘ridan-to‘g‘ri telefon qiling yoki ariza qoldiring — DR. SARDOR BATIROVICH javob berib, qulay vaqtni belgilaydi.',
      phoneLabel: 'Yozilish uchun telefon',
      copyBtn: 'Nusxalash',
      copiedToast: '+998 91 435 21 35 raqami nusxalandi',
      hoursLabel: 'Qabul vaqti',
      addressLabel: 'Manzil',
      addressValue: 'Shovot tumani: Sherxon dental klinikasi • Urganch shahri: Quvondiq medical-2 klinikasi',
      formTitle: 'Onlayn qabulga yozilish',
      formSubtitle: 'Kontaktlaringizni qoldiring — tez orada qayta qo‘ng‘iroq qilamiz.',
      fieldName: 'Ismingiz',
      fieldNamePh: 'Masalan, Alisher',
      fieldPhone: 'Telefon raqamingiz',
      fieldService: 'Xizmat turi',
      fieldTime: 'Qulay vaqt',
      timeMorning: 'Ertalab (09:00–13:00)',
      timeAfternoon: 'Kunduzi (13:00–17:00)',
      timeEvening: 'Kechqurun (17:00–20:00)',
      fieldMessage: 'Izoh (ixtiyoriy)',
      fieldMessagePh: 'Sizni nima bezovta qilayotganini yozing...',
      formSubmit: 'Ariza yuborish',
      errName: 'Iltimos, ismingizni kiriting.',
      errPhone: 'Iltimos, to‘g‘ri telefon raqamini kiriting.',
      successTitle: 'Ariza tayyor!',
      successCall: '+998 91 435 21 35 ga qo‘ng‘iroq',
      successWa: 'WhatsApp orqali yuborish',
      successReset: 'Yangi ariza',
      successClose: 'Yopish',
      modalTag: 'Tezkor yozilish',
      modalTitle: 'DR. SARDOR BATIROVICH qabuliga yozilish',
      modalSub: 'Qisqa formani to‘ldiring yoki qo‘ng‘iroq qiling: +998 91 435 21 35',
      footerNote: 'Zamonaviy stomatologiya va tabassumingizga g‘amxo‘rlik.',
      footerRights: 'Barcha huquqlar himoyalangan.',
      mbbCall: 'Qo‘ng‘iroq',
      mbbBook: 'Yozilish',
      successSummaryTpl: (name, service, time) =>
        `${name}, «${service}» (${time}) uchun arizangiz tayyorlandi. Tez tasdiqlash uchun qo‘ng‘iroq qiling yoki WhatsApp orqali yuboring.`,
      waMsgTpl: (name, phone, service, time, msg) =>
        `Assalomu alaykum, DR. SARDOR BATIROVICH! Qabulga yozilmoqchiman.\nIsm: ${name}\nTelefon: ${phone}\nXizmat: ${service}\nVaqt: ${time}${msg ? '\nIzoh: ' + msg : ''}`
    }
  };

  let currentLang = 'ru';

  /* ----------------------------------------------------------------------
     Helpers
     ---------------------------------------------------------------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2800);
  }

  /* ----------------------------------------------------------------------
     Language Switcher (RU / UZ)
     ---------------------------------------------------------------------- */
  const htmlKeys = new Set(['heroTitle', 'heroSubtitle', 'aboutText1']);

  function applyLanguage(lang) {
    if (!translations[lang]) lang = 'ru';
    currentLang = lang;
    const dict = translations[lang];

    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] === undefined) return;
      if (htmlKeys.has(key)) {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    $$('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    $$('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (_) {
      // ignore storage errors
    }
  }

  $$('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang'));
    });
  });

  // Restore saved language if available
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'uz' || saved === 'ru') {
      applyLanguage(saved);
    }
  } catch (_) {
    // ignore storage errors
  }

  /* ----------------------------------------------------------------------
     Header Scroll, Progress Bar & Back to Top
     ---------------------------------------------------------------------- */
  const header = $('#header');
  const scrollProgress = $('#scrollProgress');
  const backToTop = $('#backToTop');
  let ticking = false;

  function updateScrollUI() {
    const y = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;

    if (scrollProgress) scrollProgress.style.width = `${progress}%`;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (backToTop) backToTop.classList.toggle('is-visible', y > 480);

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ----------------------------------------------------------------------
     Mobile Drawer Menu
     ---------------------------------------------------------------------- */
  const menuToggle = $('#menuToggle');
  const mobileMenu = $('#mobileMenu');
  const mobileMenuClose = $('#mobileMenuClose');
  const mobileMenuBackdrop = $('#mobileMenuBackdrop');

  function setMenuOpen(open) {
    if (!mobileMenu || !menuToggle || !mobileMenuBackdrop) return;
    mobileMenu.classList.toggle('is-open', open);
    mobileMenuBackdrop.classList.toggle('is-open', open);
    menuToggle.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
    mobileMenuBackdrop.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('no-scroll', open || $('#bookingModal')?.classList.contains('is-open'));
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('is-open');
      setMenuOpen(!isOpen);
    });
  }
  if (mobileMenuClose) mobileMenuClose.addEventListener('click', () => setMenuOpen(false));
  if (mobileMenuBackdrop) mobileMenuBackdrop.addEventListener('click', () => setMenuOpen(false));

  $$('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  /* ----------------------------------------------------------------------
     Scroll Reveal & Animated Counters
     ---------------------------------------------------------------------- */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  function formatNumber(val, decimals) {
    if (decimals > 0) return val.toFixed(decimals);
    return Math.round(val).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-count') || '0');
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const duration = 1500;
    const start = performance.now();

    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = formatNumber(target * eased, decimals);
      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = formatNumber(target, decimals);
      }
    }
    requestAnimationFrame(tick);
  }

  const counters = $$('.counter');
  if (counters.length) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      counters.forEach((el) => {
        const target = parseFloat(el.getAttribute('data-count') || '0');
        const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
        el.textContent = formatNumber(target, decimals);
      });
    } else {
      const statsObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );
      counters.forEach((el) => statsObserver.observe(el));
    }
  }

  /* ----------------------------------------------------------------------
     Desktop Hero Parallax
     ---------------------------------------------------------------------- */
  const heroParallax = $('#heroParallax');
  const heroSection = $('#hero');
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroParallax && heroSection && canHover && !reducedMotion) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroParallax.style.transform = `translate3d(${x * 16}px, ${y * 12}px, 0)`;
    });
    heroSection.addEventListener('mouseleave', () => {
      heroParallax.style.transform = 'translate3d(0, 0, 0)';
    });
  }

  /* ----------------------------------------------------------------------
     Reviews Carousel (Mobile)
     ---------------------------------------------------------------------- */
  const reviewsTrack = $('#reviewsTrack');
  const reviewsPrev = $('#reviewsPrev');
  const reviewsNext = $('#reviewsNext');
  const dotBtns = $$('#reviewsDots .dot-btn');

  function getSlideStep() {
    const card = reviewsTrack?.querySelector('.review-card');
    if (!card) return 320;
    return card.getBoundingClientRect().width + 18;
  }

  function updateReviewDots() {
    if (!reviewsTrack || !dotBtns.length) return;
    const step = getSlideStep();
    const index = Math.round(reviewsTrack.scrollLeft / step);
    dotBtns.forEach((dot, i) => dot.classList.toggle('is-active', i === index));
  }

  if (reviewsTrack) {
    reviewsTrack.addEventListener('scroll', () => {
      window.requestAnimationFrame(updateReviewDots);
    }, { passive: true });
  }
  if (reviewsPrev && reviewsTrack) {
    reviewsPrev.addEventListener('click', () => {
      reviewsTrack.scrollBy({ left: -getSlideStep(), behavior: 'smooth' });
    });
  }
  if (reviewsNext && reviewsTrack) {
    reviewsNext.addEventListener('click', () => {
      reviewsTrack.scrollBy({ left: getSlideStep(), behavior: 'smooth' });
    });
  }
  dotBtns.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.getAttribute('data-slide') || '0', 10);
      reviewsTrack?.scrollTo({ left: idx * getSlideStep(), behavior: 'smooth' });
    });
  });

  /* ----------------------------------------------------------------------
     FAQ Accordion
     ---------------------------------------------------------------------- */
  const faqItems = $$('.faq-item');
  faqItems.forEach((item) => {
    const trigger = $('.faq-trigger', item);
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        $('.faq-trigger', other)?.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ----------------------------------------------------------------------
     Copy Phone Number
     ---------------------------------------------------------------------- */
  const copyPhoneBtn = $('#copyPhoneBtn');
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', async () => {
      const msg = translations[currentLang].copiedToast;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(PHONE_DISPLAY);
        } else {
          const temp = document.createElement('textarea');
          temp.value = PHONE_DISPLAY;
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          temp.remove();
        }
        showToast(msg);
      } catch (_) {
        showToast(PHONE_DISPLAY);
      }
    });
  }

  /* ----------------------------------------------------------------------
     Quick-Booking Modal
     ---------------------------------------------------------------------- */
  const bookingModal = $('#bookingModal');
  const modalServiceSelect = $('#modalService');
  const modalForm = $('#modalBookingForm');
  const modalSuccess = $('#modalSuccess');

  function openModal(serviceKey) {
    if (!bookingModal) return;
    setMenuOpen(false);

    if (modalForm && modalSuccess) {
      modalForm.hidden = false;
      modalSuccess.hidden = true;
      const err = $('#modalError');
      if (err) err.textContent = '';
    }

    if (serviceKey && modalServiceSelect) {
      modalServiceSelect.value = serviceKey;
    }

    bookingModal.classList.add('is-open');
    bookingModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');

    setTimeout(() => {
      $('#modalName')?.focus();
    }, 180);
  }

  function closeModal() {
    if (!bookingModal) return;
    bookingModal.classList.remove('is-open');
    bookingModal.setAttribute('aria-hidden', 'true');
    if (!mobileMenu?.classList.contains('is-open')) {
      document.body.classList.remove('no-scroll');
    }
  }

  $$('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-service') || '');
    });
  });

  $$('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (bookingModal?.classList.contains('is-open')) closeModal();
      if (mobileMenu?.classList.contains('is-open')) setMenuOpen(false);
    }
  });

  /* ----------------------------------------------------------------------
     Booking Form Validation & Animated Confirmation
     ---------------------------------------------------------------------- */
  function attachPhoneFormat(input) {
    if (!input) return;
    input.addEventListener('input', () => {
      let digits = input.value.replace(/\D/g, '');
      if (digits.startsWith('998')) {
        digits = digits.slice(3);
      }
      digits = digits.slice(0, 9);
      let formatted = '+998';
      if (digits.length > 0) formatted += ' ' + digits.slice(0, 2);
      if (digits.length > 2) formatted += ' ' + digits.slice(2, 5);
      if (digits.length > 5) formatted += ' ' + digits.slice(5, 7);
      if (digits.length > 7) formatted += ' ' + digits.slice(7, 9);
      if (digits.length === 0) formatted = '+998 ';
      input.value = formatted;
    });
  }

  attachPhoneFormat($('#contactPhone'));
  attachPhoneFormat($('#modalPhone'));

  function bindBookingForm(formSel, errorSel, successSel, summarySel, waLinkSel, resetSel) {
    const form = $(formSel);
    const errorEl = $(errorSel);
    const successEl = $(successSel);
    const summaryEl = $(summarySel);
    const waLink = $(waLinkSel);
    const resetBtn = $(resetSel);

    if (!form || !successEl) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const dict = translations[currentLang];
      const nameInput = $('input[name="name"]', form);
      const phoneInput = $('input[name="phone"]', form);
      const serviceSelect = $('select[name="service"]', form);
      const timeSelect = $('select[name="time"]', form);
      const messageInput = $('textarea[name="message"]', form);

      const name = (nameInput?.value || '').trim();
      const phoneRaw = (phoneInput?.value || '').trim();
      const phoneDigits = phoneRaw.replace(/\D/g, '');
      const serviceLabel = serviceSelect?.options[serviceSelect.selectedIndex]?.text || '';
      const timeLabel = timeSelect?.options[timeSelect.selectedIndex]?.text || '';
      const message = (messageInput?.value || '').trim();

      if (name.length < 2) {
        if (errorEl) errorEl.textContent = dict.errName;
        nameInput?.focus();
        return;
      }

      if (phoneDigits.length < 9) {
        if (errorEl) errorEl.textContent = dict.errPhone;
        phoneInput?.focus();
        return;
      }

      if (errorEl) errorEl.textContent = '';

      if (summaryEl) {
        summaryEl.textContent = dict.successSummaryTpl(name, serviceLabel, timeLabel);
      }

      if (waLink) {
        const waText = dict.waMsgTpl(name, phoneRaw, serviceLabel, timeLabel, message);
        waLink.setAttribute('href', `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(waText)}`);
      }

      // Replay SVG checkmark animation cleanly
      const svg = $('.success-check', successEl);
      if (svg) {
        const clone = svg.cloneNode(true);
        svg.replaceWith(clone);
      }

      form.hidden = true;
      successEl.hidden = false;
    });

    if (resetBtn && resetBtn.id === 'contactResetBtn') {
      resetBtn.addEventListener('click', () => {
        form.reset();
        const phoneInput = $('input[name="phone"]', form);
        if (phoneInput) phoneInput.value = '+998 ';
        successEl.hidden = true;
        form.hidden = false;
      });
    }
  }

  bindBookingForm(
    '#contactForm',
    '#contactError',
    '#contactSuccess',
    '#contactSuccessText',
    '#contactWaLink',
    '#contactResetBtn'
  );

  bindBookingForm(
    '#modalBookingForm',
    '#modalError',
    '#modalSuccess',
    '#modalSuccessText',
    '#modalWaLink',
    '#modalResetBtn'
  );

  // Set current year dynamically
  const yearEl = $('#currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
