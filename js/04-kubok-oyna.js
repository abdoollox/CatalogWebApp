/* Kubok oynasi: fakultetlar, ballar, zal, tarix, fakultet sahifasi
   Ilova kodi bir necha faylga bo'lingan; hammasi BIR umumiy maydonda ishlaydi
   va index.html dagi TARTIBDA yuklanadi. Yuklanish paytida keyingi fayldagi
   narsani chaqirmang - tekshiruv: tools/tartib.js */
"use strict";
  /* ---------- FAKULTETLAR HAQIDA (kitoblar asosida) ----------
     Ismlar ilovadagi boshqa matnlar bilan bir xil yozilgan: uz - savollardagi
     (Sneyp, Uizli, Slaggorn, Tom Ridl), ru - "Росмэн" tarjimasi (fakultet
     nomlari ham shundan: Когтевран, Пуффендуй). Har rol: [ism, izoh]. */
  var HOUSE_LORE = {
    gryffindor: {
      colors: ["#ae0001", "#d3a625"],
      uz: {
        traits: "Jasorat · matonat · olijanoblik", symbol: "Sher", element: "Olov", colors: "Qizil va oltin",
        founder: ["Godrik Grifindor", "Jasur duelchi. Uning qilichi haqiqiy grifindorlikka kerak bo'lganda Saralovchi qalpoqdan chiqadi."],
        head: ["Minerva Makgonagall", "Transfiguratsiya ustozi, maktab direktorining o'rinbosari."],
        ghost: ["Deyarli Boshsiz Nik", "Ser Nikolas de Mimsi-Porpington — boshi oxirigacha kesilmay qolgan."],
        captain: ["Oliver Vud", "1–3-kitoblarda. Keyin Anjelina Jonson (5) va Garri Potter (6)."],
        prefects: ["Persi Uizli", "Keyin maktabning Bosh o'quvchisi bo'ldi. 5-kitobdan — Ron Uizli va Germiona Greynjer."],
        room: "Grifindor minorasida. Kirish — Semiz xonim portreti ortida: parolni aytsangiz, portret ochiladi.",
        famous: ["Garri Potter", "Germiona Greynjer", "Ron Uizli", "Nevill Longbottom", "Jinni Uizli", "Jeyms va Lili Potter", "Sirius Blek"]
      },
      ru: {
        traits: "Храбрость · отвага · благородство", symbol: "Лев", element: "Огонь", colors: "Алый и золотой",
        founder: ["Годрик Гриффиндор", "Храбрый дуэлянт. Его меч появляется из Распределяющей шляпы, когда он нужен настоящему гриффиндорцу."],
        head: ["Минерва Макгонагалл", "Преподаёт трансфигурацию, заместитель директора школы."],
        ghost: ["Почти Безголовый Ник", "Сэр Николас де Мимси-Дельфингтон — голову ему отрубили не до конца."],
        captain: ["Оливер Вуд", "В 1–3 книгах. Затем Анджелина Джонсон (5) и Гарри Поттер (6)."],
        prefects: ["Перси Уизли", "Позже стал старостой школы. С 5-й книги — Рон Уизли и Гермиона Грейнджер."],
        room: "В башне Гриффиндора. Вход — за портретом Полной Дамы: назовите пароль, и портрет откроется.",
        famous: ["Гарри Поттер", "Гермиона Грейнджер", "Рон Уизли", "Невилл Долгопупс", "Джинни Уизли", "Джеймс и Лили Поттер", "Сириус Блэк"]
      },
      en: {
        traits: "Bravery · daring · chivalry", symbol: "Lion", element: "Fire", colors: "Scarlet and gold",
        founder: ["Godric Gryffindor", "A brave duellist. His sword comes out of the Sorting Hat when a true Gryffindor needs it."],
        head: ["Minerva McGonagall", "Transfiguration teacher and Deputy Headmistress."],
        ghost: ["Nearly Headless Nick", "Sir Nicholas de Mimsy-Porpington — his head was never quite cut off."],
        captain: ["Oliver Wood", "Books 1–3. Then Angelina Johnson (5) and Harry Potter (6)."],
        prefects: ["Percy Weasley", "Later Head Boy. From book 5 — Ron Weasley and Hermione Granger."],
        room: "In Gryffindor Tower. The entrance is behind the portrait of the Fat Lady: say the password and she swings open.",
        famous: ["Harry Potter", "Hermione Granger", "Ron Weasley", "Neville Longbottom", "Ginny Weasley", "James and Lily Potter", "Sirius Black"]
      }
    },
    slytherin: {
      colors: ["#1a472a", "#aaaaaa"],
      uz: {
        traits: "Maqsad · zukkolik · tadbirkorlik", symbol: "Ilon", element: "Suv", colors: "Yashil va kumush",
        founder: ["Salazar Slizerin", "Ilonlar tilini bilgan. Qasr ichida Maxfiy hujrani yashirincha qurib ketgan."],
        head: ["Severus Sneyp", "Damlamalar ustozi. 7-kitobda mudirlik Horas Slaggornga o'tadi."],
        ghost: ["Qonli Baron", "Kiyimi kumushrang qon dog'lari bilan qoplangan. Hatto Pivz ham undan qo'rqadi."],
        captain: ["Markus Flint", "1–3-kitoblarda. 5-kitobda — Grexem Montegyu."],
        prefects: ["Drako Malfoy va Pensi Parkinson", "5-kitobdan boshlab."],
        room: "Zindonlarda, Qora ko'l ostida — derazalardan ko'l suvi ko'rinadi, xona yashil tusda tovlanadi. Kirish — tosh devordagi yashirin eshik, parol bilan.",
        famous: ["Tom Ridl (Voldemort)", "Severus Sneyp", "Horas Slaggorn", "Drako Malfoy", "Krabb va Goyl"]
      },
      ru: {
        traits: "Амбиции · хитрость · находчивость", symbol: "Змея", element: "Вода", colors: "Зелёный и серебряный",
        founder: ["Салазар Слизерин", "Владел змеиным языком. Тайно построил в замке Тайную комнату."],
        head: ["Северус Снегг", "Преподаёт зельеварение. В 7-й книге деканом становится Гораций Слизнорт."],
        ghost: ["Кровавый Барон", "Его одежда в серебристых пятнах крови. Даже Пивз его боится."],
        captain: ["Маркус Флинт", "В 1–3 книгах. В 5-й — Грэхэм Монтегю."],
        prefects: ["Драко Малфой и Пэнси Паркинсон", "С 5-й книги."],
        room: "В подземельях, под Чёрным озером — в окнах видна вода, комната светится зелёным. Вход — потайная дверь в каменной стене, по паролю.",
        famous: ["Том Реддл (Волан-де-Морт)", "Северус Снегг", "Гораций Слизнорт", "Драко Малфой", "Крэбб и Гойл"]
      },
      en: {
        traits: "Ambition · cunning · resourcefulness", symbol: "Serpent", element: "Water", colors: "Green and silver",
        founder: ["Salazar Slytherin", "A Parselmouth. He secretly built the Chamber of Secrets inside the castle."],
        head: ["Severus Snape", "Potions master. In book 7 Horace Slughorn takes over the house."],
        ghost: ["The Bloody Baron", "His robes are stained with silver blood. Even Peeves is afraid of him."],
        captain: ["Marcus Flint", "Books 1–3. In book 5 — Graham Montague."],
        prefects: ["Draco Malfoy and Pansy Parkinson", "From book 5."],
        room: "In the dungeons, under the Black Lake — the windows look into the water and the room glows green. The entrance is a hidden door in a stone wall, opened by password.",
        famous: ["Tom Riddle (Voldemort)", "Severus Snape", "Horace Slughorn", "Draco Malfoy", "Crabbe and Goyle"]
      }
    },
    ravenclaw: {
      colors: ["#222f5b", "#946b2d"],
      uz: {
        traits: "Aql · donolik · ijodkorlik", symbol: "Burgut", element: "Havo", colors: "Ko'k va bronza",
        founder: ["Rovena Reyvenklo", "O'z davrining eng aqlli sehrgar ayoli. Uning yo'qolgan diademasi taqqanga donolik berardi."],
        head: ["Filius Flitvik", "Afsunlar ustozi. Bo'yi kichkina, lekin kuchli duelchi."],
        ghost: ["Kulrang xonim", "Aslida Xelena Reyvenklo — asoschining qizi. Diadema sirini Garriga aynan u aytgan."],
        captain: ["Rojer Devis", "4–5-kitoblarda. Yul balida Fler Delakur bilan raqsga tushgan."],
        prefects: ["Padma Patil va Entoni Goldsteyn", "5-kitobdan. Ulardan oldin — Penelopa Klirvoter."],
        room: "Reyvenklo minorasida. Parol yo'q: burgut shaklidagi bronza taqillatgich topishmoq so'raydi — to'g'ri javob bergan kiradi.",
        famous: ["Luna Lavgud", "Cho Chang", "Padma Patil", "Terri But", "Maykl Korner"]
      },
      ru: {
        traits: "Ум · мудрость · творчество", symbol: "Орёл", element: "Воздух", colors: "Синий и бронзовый",
        founder: ["Кандида Когтевран", "Самая умная волшебница своего времени. Её утерянная диадема дарила мудрость."],
        head: ["Филиус Флитвик", "Преподаёт заклинания. Маленького роста, но сильный дуэлянт."],
        ghost: ["Серая Дама", "На самом деле Елена Когтевран, дочь основательницы. Именно она открыла Гарри тайну диадемы."],
        captain: ["Роджер Дэвис", "В 4–5 книгах. На Святочном балу танцевал с Флёр Делакур."],
        prefects: ["Падма Патил и Энтони Голдстейн", "С 5-й книги. До них — Пенелопа Кристалл."],
        room: "В башне Когтеврана. Пароля нет: бронзовый молоток в виде орла задаёт загадку — войдёт тот, кто ответит.",
        famous: ["Полумна Лавгуд", "Чжоу Чанг", "Падма Патил", "Терри Бут", "Майкл Корнер"]
      },
      en: {
        traits: "Wit · wisdom · creativity", symbol: "Eagle", element: "Air", colors: "Blue and bronze",
        founder: ["Rowena Ravenclaw", "The cleverest witch of her age. Her lost diadem granted wisdom to whoever wore it."],
        head: ["Filius Flitwick", "Charms teacher. Tiny, but a formidable duellist."],
        ghost: ["The Grey Lady", "Really Helena Ravenclaw, the founder's daughter. She told Harry the secret of the diadem."],
        captain: ["Roger Davies", "Books 4–5. He took Fleur Delacour to the Yule Ball."],
        prefects: ["Padma Patil and Anthony Goldstein", "From book 5. Before them — Penelope Clearwater."],
        room: "In Ravenclaw Tower. There is no password: a bronze eagle knocker asks a riddle, and whoever answers may enter.",
        famous: ["Luna Lovegood", "Cho Chang", "Padma Patil", "Terry Boot", "Michael Corner"]
      }
    },
    hufflepuff: {
      colors: ["#ecb939", "#000000"],
      uz: {
        traits: "Mehnatsevarlik · sadoqat · adolat", symbol: "Bo'rsiq", element: "Yer", colors: "Sariq va qora",
        founder: ["Xelga Xaffelpaff", "Hech kimni ajratmay, hammani o'qitgan. Uning oltin kosasi keyin Voldemort qo'liga tushgan."],
        head: ["Pomona Spraut", "O'simlikshunoslik ustozi. 2-kitobda mandragora o'stirib, toshga aylanganlarni qutqargan."],
        ghost: ["Semiz rohib", "Xushchaqchaq arvoh — hammani, hatto Pivzni ham kechirishga tayyor."],
        captain: ["Sedrik Diggori", "3-kitobda sardor va izlovchi — Grifindorni yenggan."],
        prefects: ["Erni Makmillan va Xanna Ebbot", "5-kitobdan. Ulardan oldin — Sedrik Diggori."],
        room: "Oshxona yaqinida, yerto'lada. Kirish — bochkalar uyumi ortida: kerakli bochkani maxsus ritmda taqillatish kerak.",
        famous: ["Sedrik Diggori", "Nyut Skamander («Fantastik maxluqlar»)", "Xanna Ebbot", "Erni Makmillan", "Jastin Finch-Fletchli", "Syuzan Bouns"]
      },
      ru: {
        traits: "Трудолюбие · верность · справедливость", symbol: "Барсук", element: "Земля", colors: "Жёлтый и чёрный",
        founder: ["Пенелопа Пуффендуй", "Принимала всех без разбора. Её золотая чаша позже попала к Волан-де-Морту."],
        head: ["Помона Стебль", "Преподаёт травологию. Во 2-й книге вырастила мандрагоры и спасла окаменевших."],
        ghost: ["Толстый Монах", "Добродушное привидение — готов простить всех, даже Пивза."],
        captain: ["Седрик Диггори", "В 3-й книге — капитан и ловец, обыграл Гриффиндор."],
        prefects: ["Эрни Макмиллан и Ханна Аббот", "С 5-й книги. До них — Седрик Диггори."],
        room: "Рядом с кухней, в подвале. Вход — за штабелем бочек: нужную бочку надо простучать в особом ритме.",
        famous: ["Седрик Диггори", "Ньют Скамандер («Фантастические твари»)", "Ханна Аббот", "Эрни Макмиллан", "Джастин Финч-Флетчли", "Сьюзен Боунс"]
      },
      en: {
        traits: "Hard work · loyalty · fair play", symbol: "Badger", element: "Earth", colors: "Yellow and black",
        founder: ["Helga Hufflepuff", "She took in every student. Her golden cup later fell into Voldemort's hands."],
        head: ["Pomona Sprout", "Herbology teacher. In book 2 she grew the Mandrakes that saved the petrified."],
        ghost: ["The Fat Friar", "A cheerful ghost, ready to forgive everyone — even Peeves."],
        captain: ["Cedric Diggory", "Book 3 — captain and Seeker, beat Gryffindor."],
        prefects: ["Ernie Macmillan and Hannah Abbott", "From book 5. Before them — Cedric Diggory."],
        room: "Near the kitchens, in the basement. The entrance hides behind a stack of barrels: tap the right one in a special rhythm.",
        famous: ["Cedric Diggory", "Newt Scamander (Fantastic Beasts)", "Hannah Abbott", "Ernie Macmillan", "Justin Finch-Fletchley", "Susan Bones"]
      }
    }
  };

  /* ---------- ball manbalari ----------
     Kalitlar serverdagi hpcup.SOURCE_KEYS bilan bir xil. Manbalar rang bilan emas, nomi va belgisi bilan ajraladi:
     bir vaqtda bitta fakultet ko'rsatiladi, chiziqlar shu fakultet rangida. */
  var SRC_ICON = {
    film: "M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V4h-4Z",
    daily: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.2 14.2L11 13V7h1.5v5.2l4.500 2.700-.8 1.300Z",
    lesson: "M5 13.180v4L12 21l7-3.820v-4L12 17l-7-3.820ZM12 3 1 9l11 6 9-4.910V17h2V9L12 3Z",
    bell: "M5 13.180v4L12 21l7-3.820v-4L12 17l-7-3.820ZM12 3 1 9l11 6 9-4.910V17h2V9L12 3Z",
    rek: "M12 17.270 18.180 21l-1.640-7.030L22 9.240l-7.190-.610L12 2 9.190 8.630 2 9.240l5.460 4.730L5.820 21 12 17.270Z",
    tur: "M19 5h-2V3H7v2H5a2 2 0 0 0-2 2v1a5 5 0 0 0 4.400 4.940A5 5 0 0 0 11 15.900V19H7v2h10v-2h-4v-3.100a5 5 0 0 0 3.600-2.960A5 5 0 0 0 21 8V7a2 2 0 0 0-2-2ZM5 8V7h2v3.820A3 3 0 0 1 5 8Zm14 0a3 3 0 0 1-2 2.820V7h2v1Z",
    chest: "M22 12v8a2 2 0 0 1-2 2h-7V12h9ZM11 12v10H4a2 2 0 0 1-2-2v-8h9ZM12 2.760A3 3 0 0 1 17.830 6H21a2 2 0 0 1 2 2v2H1V8a2 2 0 0 1 2-2h3.170A3 3 0 0 1 12 2.760ZM9 4a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm6 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z",
    chess: "M19 22H5v-2h14v2ZM16 18H8l2-7H8V9h1.500a4 4 0 1 1 5 0H16v2h-2l2 7Z",
    friends: "M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 2c-2.330 0-7 1.170-7 3.500V19h14v-2.500C15 14.170 10.330 13 8 13Zm8 0-1 .05A4.200 4.200 0 0 1 17 16.500V19h6v-2.500c0-2.330-4.670-3.500-7-3.500Z"
  };
  var CUP_SRC = [
    { key: "film" },
    // "exam" (kino imtihoni) 2026-10-04 da olib tashlandi - kubok muvozanatini buzardi
    // Kunlik savol 2026-10-07 da olib tashlangan: eski haftalarda ball bor, yangilarida 0 - nol bo'lsa ko'rsatilmaydi (eski: 1)
    { key: "daily", eski: 1 },
    // «Bellashuv» uchga bo'lindi (egasi, 2026-11-01). lesson - faqat eski haftalardagi dars ballari.
    { key: "bell" },      // kunlik bellashuv
    { key: "rek" },      // rekord
    { key: "tur" },      // haftalik turnirlar
    { key: "lesson", eski: 1 },
    { key: "chess" },
    { key: "chest" },      // kunlik sandiq (2026-10-05)
    { key: "friends" }
  ];

  var CUP_T = {
    uz: {
      src: { film: "Kino", exam: "Imtihon", daily: "Kunlik savol", bell: "Kunlik bellashuv", rek: "Rekord", tur: "Turnirlar", lesson: "Darslar", chess: "Shaxmat", chest: "Qurbaqa", friends: "Do'stlar" },
      rule: { film: "Har film uchun +5 · mavsumda bir marta", exam: "Har to'g'ri javob uchun +10",
              daily: "Kuniga bitta savol · +10", chess: "Jonli g'alaba +10 · durang +5 · 5 o'yin",
              bell: "Har kuni, har fanda: 1–10-o'rinlar", rek: "Har kuni, har fanda: 1–3-o'rinlar", tur: "Haftalik turnirlar g'oliblari",
              chest: "Kuniga 6 ta topshiriq · quti +10",
              friends: "Har do'st uchun +20 · cheklanmagan" },
      histKick: "Xogvarts kubogi", histTitle: "Kubok tarixi", histLink: "Kubok tarixi", histAll: "Barcha haftalar tarixi",
      histWins: "Kim nechta kubok olgan", cups: "kubok", week: "%d-hafta", live: "Davom etmoqda",
      winner: "G'olib", leading: "Hozir oldinda", noWinner: "G'olib yo'q", noWinnerZero: "Bu hafta hech bir fakultet ball to'plamadi.", noWinnerSet: "Bu hafta g'olib e'lon qilinmagan.",
      best: "Haftaning sehrgari", bestLive: "Hozircha eng ko'p ball", top3: "Haftaning eng yaxshi uch sehrgari",
      months: ["yan", "fev", "mar", "apr", "may", "iyun", "iyul", "avg", "sen", "okt", "noy", "dek"],
      srcKick: "Ballar qayerdan keldi", srcNote: "Shu hafta ball to'plagan har bir sehrgarning ballari.",
      tapHint: "Fakultetni bosing — asoschisi, mudiri, arvohi va a'zolari",
      prevWin: "O'tgan hafta kubogi: %s", place: "%d-o'rin", total: "Jami", none: "Bu hafta hali ball yo'q",
      tasksT: "Vazifalar", tasksS: "Kunlik savol", tasksNew: "%d ta yangi", tasksDone: "Bajarildi",
      chatT: "Umumiy xona", chatS: "Fakultetdoshlar bilan suhbat",
      chessT: "Sehrgar shaxmati", chessS: "Botlar va do'stlar bilan jang",
      refsS: "Taklif qiling — darajangiz oshadi",
      about: "Fakultet haqida",
      hKick: "Xogvarts fakulteti", hSymbol: "Ramzi", hElement: "Unsuri", hColors: "Ranglari",
      hCup: "Bu haftaki kubokda", hActive: "%d faol a'zo", hPeople: "Fakultet ahli",
      founder: "Asoschisi", head: "Mudiri", ghost: "Arvohi", captain: "Kvidich sardori", prefects: "Prefektlar",
      room: "Umumiy xonasi", famous: "Mashhur a'zolari", members: "Bu haftaning a'zolari",
      showAll: "Hammasini ko'rish (%d)", loading: "Yuklanmoqda…", empty: "Bu hafta hali hech kim ball to'plamagan.",
      lore: "Ma'lumotlar J. K. Rouling kitoblari va uning rasmiy yozuvlari asosida.",
      rulesKick: "Kubok qoidalari",
      galGet: "Hafta yakunida %d galleon olasiz", galNone: "Birinchi galleongacha yana %d ball",
      galNote: "10 ballga 1 galleon · g'olib fakultetga ikki baravar",
      rules: ["Mavsum — bir hafta: dushanba 00:00 dan yakshanba 23:59 gacha (Toshkent vaqti).",
              "Fakultet bali — a'zolari to'plagan barcha ballar yig'indisi: har bir ball hisobga kiradi.",
              "Hafta oxirida eng ko'p ball to'plagan fakultet kubokni oladi.",
              "Hafta yakunida har 10 ball uchun 1 galleon beriladi. G'olib fakultet a'zolariga ikki baravar, eng ko'p ball to'plagan uch o'quvchiga yana +15, +10 va +5.",
              "Ball beradi: har kungi bellashuvlar (o'ringa qarab), rekordlar (kunlik uchlik), haftalik turnirlar, Shokolad qurbaqa qutisi (+10), har bir film qismi (haftada bir marta +5), jonli shaxmat (haftada 5 ta natija), do'st taklifi (+20).",
              "Ball BERMAYDI: chatda yozish, darslar (bu mashq) va bot bilan shaxmat."]
    },
    ru: {
      src: { film: "Кино", exam: "Экзамены", daily: "Вопрос дня", bell: "Состязание дня", rek: "Рекорд", tur: "Турниры", lesson: "Уроки", chess: "Шахматы", chest: "Лягушка", friends: "Друзья" },
      rule: { film: "+5 за каждый фильм · раз в сезон", exam: "+10 за каждый верный ответ",
              daily: "Один вопрос в день · +10", chess: "Победа +10 · ничья +5 · 5 партий",
              bell: "Каждый день, в каждом предмете: 1–10-е места", rek: "Каждый день, в каждом предмете: 1–3-е места", tur: "Победители недельных турниров",
              chest: "6 заданий в день · коробка +10",
              friends: "+20 за каждого друга · без лимита" },
      histKick: "Кубок Хогвартса", histTitle: "История кубка", histLink: "История кубка", histAll: "История всех недель",
      histWins: "Сколько кубков у факультетов", cups: "кубк.", week: "Неделя %d", live: "Идёт сейчас",
      winner: "Победитель", leading: "Сейчас впереди", noWinner: "Без победителя", noWinnerZero: "На этой неделе ни один факультет не набрал очков.", noWinnerSet: "Победитель этой недели не объявлялся.",
      best: "Волшебник недели", bestLive: "Пока больше всех", top3: "Три лучших волшебника недели",
      months: ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"],
      srcKick: "Откуда очки", srcNote: "Очки всех волшебников, набравших баллы на этой неделе.",
      tapHint: "Нажмите на факультет — основатель, декан, привидение и участники",
      prevWin: "Кубок прошлой недели: %s", place: "%d место", total: "Всего", none: "На этой неделе очков пока нет",
      tasksT: "Задания", tasksS: "Вопрос дня", tasksNew: "%d новых", tasksDone: "Готово",
      chatT: "Гостиная", chatS: "Беседа с однокурсниками",
      chessT: "Волшебные шахматы", chessS: "Бои с ботами и друзьями",
      refsS: "Приглашайте — растёт уровень",
      about: "О факультете",
      hKick: "Факультет Хогвартса", hSymbol: "Символ", hElement: "Стихия", hColors: "Цвета",
      hCup: "В кубке этой недели", hActive: "%d активных", hPeople: "Люди факультета",
      founder: "Основатель", head: "Декан", ghost: "Привидение", captain: "Капитан по квиддичу", prefects: "Старосты",
      room: "Гостиная", famous: "Известные ученики", members: "Участники этой недели",
      showAll: "Показать всех (%d)", loading: "Загрузка…", empty: "На этой неделе очков пока ни у кого нет.",
      lore: "По книгам Дж. К. Роулинг и её официальным материалам.",
      rulesKick: "Правила кубка",
      galGet: "В конце недели вы получите %d галлеонов", galNone: "До первого галлеона ещё %d очков",
      galNote: "1 галлеон за 10 очков · победителям вдвое больше",
      rules: ["Сезон длится неделю: с понедельника 00:00 до воскресенья 23:59 (по Ташкенту).",
              "Очки факультета — сумма очков всех его участников: засчитывается каждое очко.",
              "В конце недели кубок получает факультет с наибольшей суммой.",
              "В конце недели за каждые 10 очков выдаётся 1 галлеон. Участникам факультета-победителя — вдвое больше, трём лучшим ученикам ещё +15, +10 и +5.",
              "Очки дают: ежедневные состязания (по месту), рекорды (дневная тройка), еженедельные турниры, коробка Шоколадной лягушки (+10), каждая часть фильма (раз в неделю +5), живые шахматы (5 результатов в неделю), приглашение друга (+20).",
              "Очки НЕ дают: сообщения в чате, уроки (это тренировка) и шахматы с ботом."]
    },
    en: {
      src: { film: "Films", exam: "Exams", daily: "Daily", bell: "Daily contest", rek: "Record", tur: "Tournaments", lesson: "Lessons", chess: "Chess", chest: "Frog", friends: "Friends" },
      rule: { film: "+5 per film · once a season", exam: "+10 per correct answer",
              daily: "One question a day · +10", chess: "Live win +10 · draw +5 · 5 games",
              bell: "Every day, every subject: places 1–10", rek: "Every day, every subject: places 1–3", tur: "Weekly tournament winners",
              chest: "6 tasks a day · box +10",
              friends: "+20 per friend · no limit" },
      histKick: "The Hogwarts Cup", histTitle: "Cup history", histLink: "Cup history", histAll: "Every week's results",
      histWins: "Cups won by each house", cups: "cups", week: "Week %d", live: "In progress",
      winner: "Winner", leading: "Leading now", noWinner: "No winner", noWinnerZero: "No house scored any points this week.", noWinnerSet: "No winner was announced this week.",
      best: "Wizard of the week", bestLive: "Top scorers so far", top3: "Top three wizards of the week",
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      srcKick: "Where the points come from", srcNote: "Points of every wizard who scored this week.",
      tapHint: "Tap a house — its founder, head, ghost and members",
      prevWin: "Last week's cup: %s", place: "#%d", total: "Total", none: "No points yet this week",
      tasksT: "Tasks", tasksS: "Daily question", tasksNew: "%d new", tasksDone: "Done",
      chatT: "Common room", chatS: "Chat with your housemates",
      chessT: "Wizard chess", chessS: "Duel bots and friends",
      refsS: "Invite friends and rank up",
      about: "About the house",
      hKick: "Hogwarts house", hSymbol: "Emblem", hElement: "Element", hColors: "Colours",
      hCup: "In this week's cup", hActive: "%d active", hPeople: "House figures",
      founder: "Founder", head: "Head of House", ghost: "House ghost", captain: "Quidditch captain", prefects: "Prefects",
      room: "Common room", famous: "Famous members", members: "Members this week",
      showAll: "Show all (%d)", loading: "Loading…", empty: "Nobody has scored yet this week.",
      lore: "Based on J.K. Rowling's books and her official writing.",
      rulesKick: "Cup rules",
      galGet: "You get %d Galleons at the end of the week", galNone: "%d more points to your first Galleon",
      galNote: "1 Galleon per 10 points · double for the winning house",
      rules: ["A season is one week: Monday 00:00 to Sunday 23:59 (Tashkent time).",
              "A house's score is the sum of all its members' points — every point counts.",
              "At the end of the week the house with the most points wins the cup.",
              "At the end of the week you get 1 Galleon for every 10 points. Members of the winning house get double, and the top three students get +15, +10 and +5 more.",
              "Points come from: daily contests (by place), records (daily top three), weekly tournaments, the Chocolate Frog box (+10), each film part (once a week, +5), live chess (5 results a week), inviting a friend (+20).",
              "NO points for: chat messages, lessons (they are practice) or chess against a bot."]
    }
  };

  function cupT() { return CUP_T[lang] || CUP_T.uz; }

  // Yangi kubok sahifasi matnlari (qisqa jumlalar: poyga holati, ball yig'ish, tarix, fakultet sahifasi)
  var KBK_TX = {
    uz: { boshi: "Yangi hafta boshlandi", boshiS: "Birinchi ballni kim oladi?", old: "%s oldinda", teng: "Kuchlar teng",
          men1: function (n, h) { return "Ikkinchi o'rindagi " + h + " bilan farq " + n + " ball"; }, men: function (o, n) { return "Fakultetingiz " + o + "-o'rinda, yetakchiga yetish uchun " + n + " ball kerak"; },
          chet: function (n, h) { return "Ortidan " + h + " kelmoqda, farq " + n + " ball"; }, tengS: "Bitta ball hammasini hal qiladi",
          yig: "Ball yig'ish", yigS: "Bosilsa, o'sha joyga olib boradi", hammasi: "Barcha yo'llar", keyG: function (n) { return "Yana " + n + " ball yig'sangiz, galleon ko'payadi"; },
          uyS: "%s sahifasi", golS: "G'alaba marosimini ko'rish", tarS: "Har hafta kim yutgani va eng yaxshi sehrgarlar",
          bu: "Bu hafta", haq: "Fakultet haqida", mar: "Marosimni ko'rish", jami: function (n) { return n + " ta kubok"; }, kecha: "Bu hafta", oy: "Bu oy", avval: "Avvalroq" },
    ru: { boshi: "Началась новая неделя", boshiS: "Кто получит первое очко?", old: "Впереди %s", teng: "Силы равны",
          men1: function (n, h) { return "Отрыв от второго места (" + h + "): " + n + " очк."; }, men: function (o, n) { return "Ваш факультет на " + o + "-м месте, до лидера " + n + " очк."; },
          chet: function (n, h) { return "Следом " + h + ", разница " + n + " очк."; }, tengS: "Всё решит одно очко",
          yig: "Как набрать очки", yigS: "Нажмите, чтобы перейти", hammasi: "Все способы", keyG: function (n) { return "Ещё " + n + " очк., и галлеонов станет больше"; },
          uyS: "Страница: %s", golS: "Посмотреть церемонию", tarS: "Победители каждой недели и лучшие волшебники",
          bu: "Эта неделя", haq: "О факультете", mar: "Посмотреть церемонию", jami: function (n) { return "Кубков: " + n; }, kecha: "На этой неделе", oy: "В этом месяце", avval: "Раньше" },
    en: { boshi: "A new week has begun", boshiS: "Who will score first?", old: "%s in the lead", teng: "All square",
          men1: function (n, h) { return n + " points ahead of " + h + " in second place"; }, men: function (o, n) { return "Your house is in place " + o + ", " + n + " points behind the leader"; },
          chet: function (n, h) { return h + " is chasing, " + n + " points behind"; }, tengS: "A single point will decide it",
          yig: "Earn points", yigS: "Tap to go there", hammasi: "All the ways", keyG: function (n) { return n + " more points and you get more Galleons"; },
          uyS: "%s page", golS: "Watch the ceremony", tarS: "Every week's winner and the best wizards",
          bu: "This week", haq: "About the house", mar: "Watch the ceremony", jami: function (n) { return n + (n === 1 ? " cup" : " cups"); }, kecha: "This week", oy: "This month", avval: "Earlier" }
  };
  function kbkT() { return KBK_TX[lang] || KBK_TX.uz; }


  // HAFTA SARDORI (egasi, 2026-10-25): o'tgan haftada fakultetida eng ko'p ball to'plagan o'quvchi - bir hafta belgi bilan.
  // Server: hpcup.sardorlar (kubok javobida `sardors`, o'zida `me.sardor`, chat xabari/a'zolar/profilda `sardor`).
  var SRD_TX = {
    uz: { q: "Sardor", t: "Hafta sardori", ttl: "Hafta sardorlari", iz: "O'tgan hafta fakultetida eng ko'p ball to'plaganlar", ball: "ball", yoq: "Hali yo'q" },
    ru: { q: "Старшина", t: "Старшина недели", ttl: "Старшины недели", iz: "Набрали больше всех очков на факультете за прошлую неделю", ball: "очков", yoq: "Пока нет" },
    en: { q: "Prefect", t: "Prefect of the week", ttl: "Prefects of the week", iz: "Top scorers of their house last week", ball: "points", yoq: "Not yet" }
  };
  var SRD_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2 4 5v6c0 5.2 3.4 9.9 8 11 4.6-1.1 8-5.8 8-11V5l-8-3Zm0 5.2 1.4 2.9 3.2.4-2.3 2.2.6 3.2L12 14.4l-2.9 1.5.6-3.2-2.3-2.2 3.2-.4L12 7.2Z"/></svg>';
  function srdT() { return SRD_TX[lang] || SRD_TX.uz; }
  // Kichik belgi: qisqa - chat va ro'yxatlarda («Sardor»), aks holda to'liq («Hafta sardori»)
  function srdBelgi(qisqa) {
    var b = cupEl("span", "srd-b");
    b.innerHTML = SRD_SVG;
    b.appendChild(document.createTextNode(qisqa ? srdT().q : srdT().t));
    return b;
  }

  // PROFESSOR SHOGIRDI (egasi, 2026-10-31): har fan bellashuvida o'tgan hafta eng ko'p ball olgan - bir hafta belgi bilan.
  // Server: hpcup.shogirdlar (dars javobida `shogirds`, me/chat/a'zolar/profilda `shogird: [fan]`). Nomlar hppochta.SHOGIRD_NOM bilan bir xil.
  var SHG_TX = {
    uz: { ttl: "Hafta shogirdlari", iz: "Har fan bellashuvida hafta davomida eng ko'p ball olgan o'quvchi keyingi haftaga shu professorning shogirdi bo'ladi", yoq: "Birinchi shogirdlar yakshanba kechasi aniqlanadi", ball: "ball",
          n: { tarix: "Binns shogirdi", afsun: "Flitvik shogirdi", iksir: "Sneyp shogirdi", himoya: "Lyupin shogirdi", uchish: "Xuch shogirdi", maxluq: "Xagrid shogirdi", astro: "Sinistra shogirdi", osimlik: "Sprout shogirdi", trans: "Makgonagall shogirdi" } },
    ru: { ttl: "Ученики недели", iz: "Кто за неделю набрал больше всех очков в состязании по предмету, на следующую неделю становится учеником этого профессора", yoq: "Первые ученики определятся в воскресенье ночью", ball: "очк.",
          n: { tarix: "Ученик Биннса", afsun: "Ученик Флитвика", iksir: "Ученик Снейпа", himoya: "Ученик Люпина", uchish: "Ученик мадам Трюк", maxluq: "Ученик Хагрида", astro: "Ученик Синистры", osimlik: "Ученик Спраут", trans: "Ученик Макгонагалл" } },
    en: { ttl: "Apprentices of the week", iz: "Whoever scores the most in a subject's contest during the week becomes that professor's apprentice for the next week", yoq: "The first apprentices are named on Sunday night", ball: "pts",
          n: { tarix: "Binns's apprentice", afsun: "Flitwick's apprentice", iksir: "Snape's apprentice", himoya: "Lupin's apprentice", uchish: "Madam Hooch's apprentice", maxluq: "Hagrid's apprentice", astro: "Sinistra's apprentice", osimlik: "Sprout's apprentice", trans: "McGonagall's apprentice" } }
  };
  var SHG_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3Zm-7 10.18v4L12 21l7-3.82v-4L12 17l-7-3.82Z"/></svg>';
  function shgT() { return SHG_TX[lang] || SHG_TX.uz; }
  function shgBelgi(fan) {
    var b = cupEl("span", "srd-b");
    b.innerHTML = SHG_SVG;
    b.appendChild(document.createTextNode(shgT().n[fan] || fan));
    return b;
  }
  // Ism yonida bitta belgi: joy tor, sardor bo'lsa - sardor, aks holda birinchi fan (hammasi boshqa odam profilida)
  function unvonBelgi(el, m) {
    if (m.sardor) { el.appendChild(srdBelgi(true)); }
    else if (m.shogird && m.shogird[0]) { el.appendChild(shgBelgi(m.shogird[0])); }
  }

  // Kubok sahifasi: to'rt fakultetning hafta sardori
  function renderSardor() {
    var box = $("cup-srd"), s = (cupData && cupData.sardors) || {}, t = srdT();
    if (!box) { return; }
    box.innerHTML = "";
    if (!Object.keys(s).length) { box.classList.add("hidden"); return; }
    box.classList.remove("hidden");
    var bosh = cupEl("div", "kbk-sek");
    bosh.appendChild(cupEl("b", "", t.ttl));
    bosh.appendChild(cupEl("small", "", t.iz));
    box.appendChild(bosh);
    var tor = cupEl("div", "kbk-srd");
    box.appendChild(tor);
    HOUSE_ORDER.forEach(function (h) {
      var x = s[h], hh = HOUSES[h] || {};
      var row = cupEl(x ? "button" : "div", "kbk-srd-k" + (x ? "" : " bosh"));
      if (x) { row.type = "button"; }
      row.style.setProperty("--hc", hh.accent || "var(--text)");
      var cr = cupCrestImg(h, 34);
      if (cr) { row.appendChild(cr); }
      var nm = cupEl("span", "");
      nm.appendChild(cupEl("b", "", x ? x.name : t.yoq));
      nm.appendChild(cupEl("small", "", x ? x.ball + " " + t.ball : cupHouseName(h)));
      row.appendChild(nm);
      tor.appendChild(x ? odamLink(row, x, h) : row);
    });
  }

  function cupEl(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) { el.className = cls; }
    if (text !== undefined && text !== null) { el.textContent = text; }
    return el;
  }

  function srcSum(by) {
    var s = 0;
    CUP_SRC.forEach(function (x) { s += (by && by[x.key]) || 0; });
    return s;
  }

  function srcBelgi(key) { return xnSvg(SRC_ICON[key] || SRC_ICON.lesson); }

  // A'zo qatoridagi kichik izoh: faqat ball bor manbalar, bir xil sokin rangda
  function srcChips(by) {
    var box = cupEl("span", "src-chips");
    CUP_SRC.forEach(function (x) {
      var v = (by && by[x.key]) || 0;
      if (!v) { return; }
      var chip = cupEl("span", "src-chip");
      chip.title = cupT().src[x.key];
      chip.innerHTML = srcBelgi(x.key);
      chip.appendChild(document.createTextNode(String(v)));
      box.appendChild(chip);
    });
    return box;
  }

  // Bitta fakultet ballari: manba nomi, chiziq (fakultet rangida), ball. Ko'pi tepada, nollari oxirida bitta qatorda.
  function srcJadval(by) {
    var c = cupT(), box = cupEl("div", "kbk-mj"), bor = [], yoq = [], top = 0;
    CUP_SRC.forEach(function (x) {
      var v = (by && by[x.key]) || 0;
      if (v) { bor.push({ k: x.key, v: v }); top = Math.max(top, v); } else if (!x.eski) { yoq.push(c.src[x.key]); }
    });
    bor.sort(function (a, b) { return b.v - a.v; });
    bor.forEach(function (x) {
      var r = cupEl("div", "kbk-mj-r");
      r.innerHTML = srcBelgi(x.k);
      r.appendChild(cupEl("span", "", c.src[x.k]));
      var bar = cupEl("i", "kbk-mj-b"), ich = cupEl("i");
      ich.style.transform = "scaleX(" + Math.max(.02, x.v / top).toFixed(3) + ")";
      bar.appendChild(ich);
      r.appendChild(bar);
      r.appendChild(cupEl("b", "", String(x.v)));
      box.appendChild(r);
    });
    if (bor.length && yoq.length) { box.appendChild(cupEl("p", "kbk-mj-0", yoq.join(", ") + ": 0")); }
    return box;
  }

  /* ---------- qum soatlari ---------- */

  // Qum soati: pastki idishda yig'ilgan ball (yetakchiga nisbatan), tepada qolgan toshlar. Fakultet rangidagi qimmatbaho toshlar - asardagidek.
  function kbkSoat(ulush, id, oqim) {
    var past = (138 - 58 * ulush).toFixed(1), tepa = (72 - 50 * (1 - ulush * .82)).toFixed(1), n = "kbk-s" + id;
    var shisha = "M12 13c0 30 19 44 21 59 .4 3 .4 5 0 8-2 15-21 28-21 58h48c0-30-19-43-21-58-.4-3-.4-5 0-8 2-15 21-29 21-59H12Z";
    return '<svg class="kbk-soat" viewBox="0 0 72 152" aria-hidden="true"><defs><clipPath id="' + n + '"><path d="' + shisha + '"/></clipPath>' +
      '<pattern id="' + n + 'p" width="9" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.500" fill="#fff" fill-opacity=".34"/><circle cx="6.500" cy="6" r="1.700" fill="#000" fill-opacity=".2"/></pattern></defs>' +
      '<path d="' + shisha + '" fill="#0b0e14" fill-opacity=".62"/><g clip-path="url(#' + n + ')">' +
      '<path d="M0 ' + tepa + 'q36 7 72 0V78H0Z" fill="currentColor" fill-opacity=".5"/>' +
      (oqim ? '<g class="kbk-oqim" fill="currentColor"><circle cx="36" cy="80" r="1.800"/><circle cx="35.500" cy="92" r="1.500"/><circle cx="36.500" cy="104" r="1.800"/><circle cx="36" cy="116" r="1.500"/></g>' : "") +
      '<g class="kbk-qum"><path d="M0 ' + (+past + 5) + "Q36 " + (past - 5) + " 72 " + (+past + 5) + 'V142H0Z" fill="currentColor"/><path d="M0 ' + (+past + 5) + "Q36 " + (past - 5) + " 72 " + (+past + 5) + 'V142H0Z" fill="url(#' + n + 'p)"/></g></g>' +
      '<path d="M18 20c1 20 11 32 15 42" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2.500" stroke-linecap="round"/><path d="M18 131c1-14 7-24 12-31" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="2.500" stroke-linecap="round"/>' +
      '<path d="' + shisha + '" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.500"/><rect x="5" y="4" width="62" height="10" rx="3.500" class="kbk-qop"/><rect x="5" y="138" width="62" height="10" rx="3.500" class="kbk-qop"/></svg>';
  }

  var kbkIz = "";       // bir xil ma'lumotda qum soatlar qayta chizilmaydi (harakati takrorlanmasin)
  function renderGlasses(list, me) {
    var box = $("cup-glasses"), t = T[lang], x = kbkT(), top = list.length ? (list[0].total_points || 0) : 0, k2 = list[1] || {}, ikki = k2.total_points || 0, men = -1;
    list.forEach(function (row, i) { if (row.house === me.house) { men = i; } });
    // Bir jumlada: kim oldinda va sizniki qayerda
    var h1 = x.boshi, h2 = x.boshiS;
    if (top > 0 && top === ikki) { h1 = x.teng; h2 = x.tengS; }
    else if (top > 0) {
      h1 = x.old.replace("%s", cupHouseName(list[0].house));
      h2 = men === 0 ? x.men1(top - ikki, cupHouseName(k2.house)) : men > 0 ? x.men(men + 1, top - (list[men].total_points || 0)) : x.chet(top - ikki, cupHouseName(k2.house));
    }
    $("kbk-hol").textContent = h1;
    $("kbk-hol-s").textContent = h2;

    var iz = lang + me.house + list.map(function (r) { return r.house + r.total_points + "." + r.active_members; }).join();
    if (iz === kbkIz && box.firstChild) { return; }
    kbkIz = iz;
    box.innerHTML = "";
    list.forEach(function (row, idx) {
      var h = HOUSES[row.house] || {}, bal = row.total_points || 0;
      var cell = cupEl("button", "glass" + (row.house === me.house ? " mine" : "") + (row.qualified ? "" : " out") + (idx === 0 && top > 0 ? " lead" : ""));
      cell.type = "button";
      cell.style.setProperty("--hc", h.accent || "#97a1ae");
      cell.style.setProperty("--i", idx);
      cell.addEventListener("click", function () { openHouse(row.house); });
      var tube = cupEl("span", "kbk-tube");
      tube.innerHTML = kbkSoat(bal ? Math.max(.08, bal / Math.max(top, SCALE_FLOOR) * .94) : .03, idx, idx === 0 && top > 0);
      if (idx === 0 && top > 0) { tube.appendChild(xnIk("toj", "kbk-toj")); }
      cell.appendChild(tube);
      var img = cupCrestImg(row.house, 34);
      if (img) { img.className = "kbk-gerb"; cell.appendChild(img); }
      cell.appendChild(cupEl("span", "g-val", cupPts(bal)));
      cell.appendChild(cupEl("span", "g-name", cupHouseName(row.house)));
      cell.appendChild(cupEl("span", "g-need", cupT().hActive.replace("%d", row.active_members || 0)));
      cell.setAttribute("aria-label", t.cupPlace.replace("%d", idx + 1) + ": " + cupHouseName(row.house) + ", " + cupPts(bal) + " " + t.cupPts);
      box.appendChild(cell);
    });
  }

  /* ---------- ballar qayerdan keldi: gerb tanlanadi, bitta fakultet ko'rsatiladi ---------- */

  var kbkUy = "";
  function renderSources(list) {
    var box = $("cup-src");
    if (!box) { return; }
    var c = cupT(), x = kbkT();
    if (!list.some(function (r) { return r.house === kbkUy; })) { kbkUy = cupMe().house && HOUSE_ORDER.indexOf(cupMe().house) >= 0 ? cupMe().house : (list[0] || {}).house; }
    box.innerHTML = "";
    var bosh = cupEl("div", "kbk-sek");
    bosh.appendChild(cupEl("b", "", c.srcKick));
    box.appendChild(bosh);
    var tab = cupEl("div", "kbk-tab");
    list.forEach(function (r) {
      var b = cupEl("button", r.house === kbkUy ? "on" : "");
      b.type = "button";
      b.style.setProperty("--hc", (HOUSES[r.house] || {}).accent || "#97a1ae");
      b.setAttribute("aria-label", cupHouseName(r.house));
      b.setAttribute("aria-pressed", r.house === kbkUy ? "true" : "false");
      var im = cupCrestImg(r.house, 30);
      if (im) { b.appendChild(im); }
      b.addEventListener("click", function () { kbkUy = r.house; renderSources(cupSorted()); });
      tab.appendChild(b);
    });
    box.appendChild(tab);
    var row = list.filter(function (r) { return r.house === kbkUy; })[0];
    if (!row) { return; }
    box.style.setProperty("--hc", (HOUSES[kbkUy] || {}).accent || "#97a1ae");
    var jm = cupEl("div", "kbk-jami");
    jm.appendChild(cupEl("span", "", cupHouseName(kbkUy)));
    jm.appendChild(cupEl("b", "", cupPts(row.total_points)));
    jm.appendChild(cupEl("small", "", T[lang].cupPts));
    box.appendChild(jm);
    if (srcSum(row.by) > 0) { box.appendChild(srcJadval(row.by)); } else { box.appendChild(cupEl("p", "cc-note", c.none)); }
    var uy = cupEl("button", "kbk-ot", x.uyS.replace("%s", cupHouseName(kbkUy)));
    uy.type = "button";
    uy.appendChild(xnIk("ong"));
    uy.addEventListener("click", function () { openHouse(kbkUy); });
    box.appendChild(uy);
  }

  /* ---------- fakultet zali va jonli tasma ---------- */

  // Ism va fakultetdan barqaror rang: bir odam har safar bir xil doira oladi.
  function faceColor(name, houseId) {
    var hh = HOUSES[houseId] || {};
    if (hh.accent) { return hh.accent; }
    var s = String(name || "?"), n = 0;
    for (var i = 0; i < s.length; i++) { n = (n * 31 + s.charCodeAt(i)) % 360; }
    return "hsl(" + n + ",42%,66%)";
  }

  // Telegram ismlarida emoji tez uchraydi. charAt(0) emojini ikkiga bo'lib
  // buzuq belgi chiqaradi, shuning uchun avval birinchi HARFNI qidiramiz.
  function initialOf(name) {
    var s = String(name || "").trim();
    if (!s) { return "?"; }
    var letter = s.match(/[\p{L}\p{N}]/u);
    if (letter) { return letter[0].toUpperCase(); }
    return "?";
  }

  function faceEl(cls, name, houseId) {
    var el = document.createElement("span");
    el.className = cls;
    el.textContent = initialOf(name);
    el.style.background = faceColor(name, houseId);
    return el;
  }

  // "45 daqiqa" / "3 soat" / "2 kun"
  function agoText(mins, t) {
    var m = Number(mins);
    if (!isFinite(m) || m < 0) { return ""; }
    if (m < 60) { return t.agoMin.replace("%d", Math.max(1, Math.round(m))); }
    if (m < 1440) { return t.agoHour.replace("%d", Math.round(m / 60)); }
    return t.agoDay.replace("%d", Math.round(m / 1440));
  }

  // A'zo qatori: o'rni, ism, ball va uning qayerdan kelgani
  function memberRow(m, idx, houseId) {
    var t = T[lang];
    var row = cupEl("div", "hall-row" + (m.active === false ? " idle" : "") + (m.me ? " men" : ""));
    row.appendChild(cupEl("div", "hall-pos" + (idx < 3 ? " o" + (idx + 1) : ""), String(idx + 1)));
    row.appendChild(faceEl("hall-face", m.name, houseId));

    var who = cupEl("div", "hall-nm");
    var nm = cupEl("span", "hall-nm-t", m.name || "");
    unvonBelgi(nm, m);
    if (m.me) {
      nm.appendChild(cupEl("i", "", t.hallYou));
    }
    who.appendChild(nm);
    if (srcSum(m.by) > 0) { who.appendChild(srcChips(m.by)); }
    row.appendChild(who);

    row.appendChild(cupEl("div", "hall-pts", String(m.points || 0)));
    return odamLink(row, m, houseId);
  }

  // Ro'yxat: dastlab `shown` ta, qolgani "Hammasini ko'rish" tugmasi ortida
  function memberList(box, members, houseId, shown) {
    box.innerHTML = "";
    members.forEach(function (m, idx) {
      var row = memberRow(m, idx, houseId);
      if (idx >= shown) { row.classList.add("hidden"); }
      box.appendChild(row);
    });
    if (members.length > shown) {
      var more = cupEl("button", "cup-more", cupT().showAll.replace("%d", members.length));
      more.type = "button";
      more.addEventListener("click", function () {
        var rows = box.querySelectorAll(".hall-row.hidden");
        for (var i = 0; i < rows.length; i++) { rows[i].classList.remove("hidden"); }
        more.remove();
      });
      box.appendChild(more);
    }
  }

  function feedRow(ev, t) {
    var hh = HOUSES[ev.house] || {};
    var row = cupEl("div", "feed-row");
    var cr = cupEl("div", "feed-crest");
    cr.style.background = "rgba(" + (hh.rgb || "151,161,174") + ",.14)";
    var im = cupCrestImg(ev.house, 22);
    if (im) { cr.appendChild(im); }
    row.appendChild(cr);

    var txt = cupEl("div", "feed-txt");
    var parts = t.feedSorted.split("%h");
    txt.appendChild(cupEl("b", "", ev.name || ""));
    txt.appendChild(document.createTextNode(parts[0]));
    var hn = cupEl("span", "", cupHouseName(ev.house));
    hn.style.color = hh.accent || "inherit";
    txt.appendChild(hn);
    if (parts.length > 1) { txt.appendChild(document.createTextNode(parts[1])); }
    row.appendChild(txt);

    row.appendChild(cupEl("div", "feed-time", agoText(ev.ago_minutes, t)));
    return odamLink(row, ev);
  }

  function renderFeed() {
    var box = $("cup-feed");
    if (!box) { return; }
    var feed = cupData && cupData.feed;

    if (!feed || !feed.length) { box.classList.add("hidden"); return; }

    var t = T[lang];
    $("feed-kick").textContent = t.feedKick;

    var list = $("feed-list");
    list.innerHTML = "";
    var MAX_FEED = 5;
    feed.forEach(function (ev, idx) {
      var row = feedRow(ev, t);
      if (idx >= MAX_FEED) { row.classList.add("hidden"); }
      list.appendChild(row);
    });

    if (feed.length > MAX_FEED) {
      var more = cupEl("button", "cup-more",
        lang === "uz" ? "Barcha tasmani ko'rish" : lang === "ru" ? "Показать всю ленту" : "Show the whole feed");
      more.type = "button";
      more.addEventListener("click", openFeedFull);
      list.appendChild(more);
    }

    box.classList.remove("hidden");
  }

  /* ---------- TO'LIQ TASMA: alohida sahifa, fakultet bo'yicha saralash (egasi, 2026-10-04) ---------- */

  var API_CUP_FEED = "https://bot.tizimshunos.uz/api/cup/feed";
  var FF_TX = {
    uz: { kick: "Xogvarts", title: "Saralanganlar", all: "Hammasi", wait: "Yuklanmoqda…", none: "Bu fakultetga hali hech kim tushmagan" },
    ru: { kick: "Хогвартс", title: "Распределение", all: "Все", wait: "Загрузка…", none: "На этот факультет пока никто не попал" },
    en: { kick: "Hogwarts", title: "The Sorting", all: "All", wait: "Loading…", none: "No one has been sorted into this house yet" }
  };
  var ffAll = null, ffHouse = "", ffBusy = false;

  // Faqat to'rt fakultet: direktor «saralangan» emas
  function ffList() { return (ffAll || (cupData && cupData.feed) || []).filter(function (ev) { return HOUSE_ORDER.indexOf(ev.house) >= 0; }); }

  function ffRender() {
    var x = FF_TX[lang] || FF_TX.uz, t = T[lang], all = ffList();
    $("feed-full-kick").textContent = x.kick;
    $("feed-full-title").textContent = x.title;
    var soni = {};
    all.forEach(function (ev) { soni[ev.house] = (soni[ev.house] || 0) + 1; });

    var chips = $("ff-chips");
    chips.innerHTML = "";
    [""].concat(HOUSE_ORDER).forEach(function (h) {
      var hh = HOUSES[h] || {};
      var b = cupEl("button", "ff-chip" + (h === ffHouse ? " on" : ""));
      b.type = "button";
      if (h) {
        b.style.setProperty("--hc", hh.accent || "#97a1ae");
        b.style.setProperty("--hc-rgb", hh.rgb || "151,161,174");
        var im = cupCrestImg(h, 18);
        if (im) { b.appendChild(im); }
      }
      b.appendChild(cupEl("span", "", h ? cupHouseName(h) : x.all));
      b.appendChild(cupEl("em", "", String(h ? (soni[h] || 0) : all.length)));
      b.addEventListener("click", function () { ffHouse = h; ffRender(); });
      chips.appendChild(b);
    });

    var list = $("feed-full-list");
    list.innerHTML = "";
    var rows = ffHouse ? all.filter(function (ev) { return ev.house === ffHouse; }) : all;
    if (!rows.length) {
      list.appendChild(cupEl("p", "cc-note hist-wait", ffBusy ? x.wait : x.none));
      return;
    }
    var frag = document.createDocumentFragment(), guruh = "", q = null, k = kbkT();
    rows.forEach(function (ev) {
      var g = ev.ago_minutes < 10080 ? k.kecha : ev.ago_minutes < 43200 ? k.oy : k.avval;
      if (g !== guruh) { guruh = g; frag.appendChild(cupEl("h2", "ff-sana", g)); q = cupEl("div", "ff-guruh"); frag.appendChild(q); }
      q.appendChild(feedRow(ev, t));
    });
    list.appendChild(frag);
  }

  function ffFetch() {
    var initData = "";
    try { initData = (tg && tg.initData) || ""; } catch (e) {}
    if (!initData || !window.fetch || ffBusy) { return; }
    ffBusy = true;
    hpOqi(API_CUP_FEED, { headers: { "X-Telegram-Init-Data": initData } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        ffBusy = false;
        if (d && d.ok && d.feed) { ffAll = d.feed; }
        if (!$("scr-feed-full").classList.contains("hidden")) { ffRender(); }
      })["catch"](function () { ffBusy = false; });
  }

  function openFeedFull() {
    ["scr-hub", "scr-cup"].forEach(function (id) { $(id).classList.add("hidden"); });
    ffHouse = "";
    $("scr-feed-full").classList.remove("hidden");
    ffRender();          // avval bor narsa (so'nggi 50 ta), keyin to'liq ro'yxat keladi
    ffFetch();
    try { window.scrollTo(0, 0); } catch (e) {}
  }

  /* ---------- shaxsiy blok ---------- */

  // Manba qatorini bosganda - o'sha ballni olish joyiga
  function srcGo(key) {
    if (key === "exam" || key === "daily" || key === "lesson" || key === "bell") { blHomeOpen(); }     // «Bellashuv» bo'limi
    else if (key === "rek") { rekHomeOpen(); }
    else if (key === "chess") { openChessHub(); }
    else if (key === "friends") { openRefs(); }
    else if (key === "chest") { sqOpen(); }
    else if (key === "tur") {                      // turnirlar - Xogvarts sahifasidagi Maydon
      openHub();
      setTimeout(function () { var e = document.querySelector('#hub-grid .hx[data-k="poyga"]'); if (e) { e.scrollIntoView({ behavior: "smooth", block: "center" }); } }, 60);
    }
    else { closeCup(); }
  }

  var kbkYoyiq = false;       // «Barcha yo'llar» ochilganmi
  var KBK_CAP = { film: 1, chess: 1, chest: 1 };       // chegarasi haqiqatda yetib boriladigan manbalar («30 / 70»)
  function renderYou(me) {
    var box = $("cup-you"), t = T[lang], c = cupT(), x = kbkT();
    if (!me.house) { box.classList.add("hidden"); return; }
    box.className = "cup-you" + (me.is_active ? "" : " gate");
    box.innerHTML = "";

    var bal = me.points || 0, by = me.by || {}, caps = me.caps || {}, g = Math.floor(bal / 10);
    var bosh = cupEl("div", "kbk-men");
    var chap = cupEl("div", "");
    chap.appendChild(cupEl("span", "", t.cupYourPts));
    var son = cupEl("b", "", String(bal));
    son.appendChild(cupEl("small", "", " " + t.cupPts));
    chap.appendChild(son);
    bosh.appendChild(chap);
    if (me.is_active && me.house_rank) {
      var ong = cupEl("div", "kbk-men-o");
      var gb = cupCrestImg(me.house, 34);
      if (gb) { ong.appendChild(gb); }
      ong.appendChild(cupEl("b", "", t.cupPlace.replace("%d", me.house_rank)));
      ong.appendChild(cupEl("span", "", t.cupInHouse.replace("%s", cupHouseName(me.house))));
      bosh.appendChild(ong);
    }
    box.appendChild(bosh);
    // Hali bitta ham ball yo'q: har bir ball darhol fakultetga qo'shiladi
    if (!me.is_active) { box.appendChild(cupEl("p", "gate-msg", t.cupGateFirst.replace("%s", cupHouseName(me.house)))); }

    // Hafta yakunidagi galleon: 10 ballga 1 ta, g'olib fakultetga ikki baravar (hpcup._galleon_hisob)
    var gal = cupEl("button", "you-gal");
    gal.type = "button";
    gal.appendChild(cupEl("i", "pm-coin"));
    var gt = cupEl("span", "you-gal-tx");
    gt.appendChild(cupEl("b", "", g ? c.galGet.replace("%d", g) : c.galNone.replace("%d", 10 - bal % 10)));
    gt.appendChild(cupEl("small", "", g ? x.keyG(10 - bal % 10) : c.galNote));
    gal.appendChild(gt);
    gal.appendChild(xnIk("ong"));
    gal.addEventListener("click", function () { gxOch(); });      // «Galleon qanday yig'iladi?»
    box.appendChild(gal);

    // Ball yig'ish: hali olish mumkin bo'lganlari tepada; bosilsa o'sha joyga
    var qat = CUP_SRC.filter(function (s) { return !s.eski || by[s.key]; }).map(function (s, i) {
      var v = by[s.key] || 0, cap = KBK_CAP[s.key] ? caps[s.key] : 0;
      return { k: s.key, v: v, cap: cap, toldi: !!(cap && v >= cap), i: { bell: 0, chest: 1, tur: 2, chess: 3, film: 4, rek: 5, friends: 6 }[s.key] || i };
    }).sort(function (a, b) { return (a.toldi - b.toldi) || a.i - b.i; });
    var sek = cupEl("div", "kbk-sek");
    sek.appendChild(cupEl("b", "", x.yig));
    sek.appendChild(cupEl("small", "", x.yigS));
    box.appendChild(sek);
    var rows = cupEl("div", "you-src");
    qat.forEach(function (s, i) {
      var row = cupEl("button", "you-src-row" + (!kbkYoyiq && i > 2 ? " hidden" : "") + (s.toldi ? " toldi" : ""));
      row.type = "button";
      row.addEventListener("click", function () { srcGo(s.k); });
      var ic = cupEl("span", "you-src-ic");
      ic.innerHTML = srcBelgi(s.k);
      row.appendChild(ic);
      var mid = cupEl("span", "you-src-mid");
      mid.appendChild(cupEl("b", "", c.src[s.k]));
      mid.appendChild(cupEl("small", "", c.rule[s.k]));
      row.appendChild(mid);
      var num = cupEl("span", "you-src-num" + (s.v ? "" : " nol"), String(s.v));
      if (s.cap) { num.appendChild(cupEl("small", "", " / " + s.cap)); }
      row.appendChild(num);
      row.appendChild(xnIk(s.toldi ? "bajar" : "ong"));
      rows.appendChild(row);
    });
    box.appendChild(rows);
    if (!kbkYoyiq && qat.length > 3) {
      var y = cupEl("button", "kbk-ot", x.hammasi + " (" + qat.length + ")");
      y.type = "button";
      y.appendChild(xnIk("past"));
      y.addEventListener("click", function () { kbkYoyiq = true; [].forEach.call(rows.children, function (r) { r.classList.remove("hidden"); }); y.remove(); });
      box.appendChild(y);
    }
    box.classList.remove("hidden");
  }

  /* ---------- tugmalar (vazifalar, chat, shaxmat, do'stlar) ---------- */

  function renderCupTiles() {
    var c = cupT();
    $("chat-kicker").textContent = c.chatT;
    $("chat-title").textContent = c.chatS;
    $("chess-kicker").textContent = c.chessT;
    $("chess-title").textContent = c.chessS;
  }

  /* ---------- to'liq ekran ---------- */

  function renderCupScreen() {
    var t = T[lang];
    var c = cupT();
    applyXT();
    // Vazifalar tasmasi til tanlanishidan oldin chizilgan bo'lishi mumkin
    if (!$("tasks-strip").classList.contains("hidden")) { renderTasksStrip(); }
    var list = cupSorted();
    var me = cupMe();

    $("cup-timer-txt").textContent = cupTimer(t);
    $("cup-kick").textContent = t.cupKicker;
    $("cup-title").textContent = t.cupTitle;
    $("cup-back-txt").textContent = t.cupBack;
    $("hall-back-txt").textContent = t.cupBack;
    $("feed-back-txt").textContent = t.cupBack;
    $("cup-tap-hint").textContent = c.tapHint;

    // O'tgan hafta kubogi: bosilsa marosim (g'olib bo'lsa); ostida - tarix
    var prev = cupData && cupData.season && cupData.season.prev_winner, x = kbkT();
    var pw = $("cup-prev");
    pw.innerHTML = "";
    pw.classList.toggle("hidden", !(prev && HOUSES[prev] && hasHouse()));
    if (prev && HOUSES[prev]) {
      var ki = cupEl("img", "kbk-kubok");
      ki.alt = ""; ki.loading = "lazy"; ki.src = IMG_DIR + "kubok/kubok.webp";
      pw.appendChild(ki);
      var pt = cupEl("span", "");
      pt.appendChild(cupEl("b", "", c.prevWin.replace("%s", cupHouseName(prev))));
      pt.appendChild(cupEl("small", "", x.golS));
      pw.appendChild(pt);
      pw.appendChild(xnIk("ong"));
    }
    var hb = $("cup-hist-btn");
    hb.innerHTML = "";
    var ht = cupEl("span", "");
    ht.appendChild(cupEl("b", "", c.histLink));
    ht.appendChild(cupEl("small", "", x.tarS));
    hb.appendChild(ht);
    hb.appendChild(xnIk("ong"));

    renderGlasses(list, me);
    renderSardor();
    renderSources(list);
    renderYou(me);
    renderCupTiles();

    if (me && me.house) {
      $("chat-strip").classList.remove("hidden");
      $("chess-strip").classList.remove("hidden");
    } else {
      $("chat-strip").classList.add("hidden");
      $("chess-strip").classList.add("hidden");
    }

    renderRefsStrip();
    renderFeed();

    // Qoidalar
    $("cup-rules-kick").textContent = c.rulesKick;
    var rl = $("cup-rules-list");
    rl.innerHTML = "";
    c.rules.forEach(function (r) { rl.appendChild(cupEl("p", "refs-rule", r)); });

    // Taklif tugmasi: fakultetsizga saralanish
    var cta = $("cup-cta");
    if (!me.house) {
      cta.textContent = t.cupSortCta;
      cta.setAttribute("data-act", "sort");
      cta.classList.remove("hidden");
    } else {
      cta.classList.add("hidden");
    }
  }

  /* ---------- KUBOK TARIXI ---------- */

  var API_CUP_HISTORY = "https://bot.tizimshunos.uz/api/cup/history";
  var cupHistory = null;
  // Server vaqti UTC; hafta Toshkent vaqti bilan (+5) dushanbadan yakshanbagacha
  function histDay(iso) {
    var d = new Date(Date.parse(iso) + 5 * 3600000);
    var m = cupT().months[d.getUTCMonth()];
    var n = d.getUTCDate();
    if (lang === "en") { return m + " " + n; }
    if (lang === "ru") { return n + " " + m; }
    return n + "-" + m;
  }

  function fetchCupHistory(cb) {
    var initData = "";
    try { initData = (tg && tg.initData) || ""; } catch (e) {}
    // Mahalliy ko'rikda server yo'q - namuna (raqamlar haqiqiy haftalarnikiga yaqin, ismlar to'qima)
    if (!initData && /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname)) {
      var W = function (n, a, b, st, win, pts, best) {
        var hs = ["hufflepuff", "gryffindor", "slytherin", "ravenclaw"].map(function (h, i) {
          return { house: h, total_points: pts[i], active_members: 10 };
        }).sort(function (x, y) { return y.total_points - x.total_points; });
        var top = [best, { name: "Luna", house: "ravenclaw", points: Math.round(best.points * .8) },
                   { name: "Neville", house: "gryffindor", points: Math.round(best.points * .6) }];
        return { id: n, number: n, starts_at: a, ends_at: b, status: st, winner: win, houses: hs, best: best, top: top };
      };
      cupHistory = { me: { "6": { ball: 85, gal: 17 }, "5": { ball: 40, gal: 8 } }, wins: { gryffindor: 2, slytherin: 0, ravenclaw: 0, hufflepuff: 4 }, seasons: [
        W(7, "2026-09-27T19:00:00Z", "2026-10-04T18:59:00Z", "active", null, [895, 675, 500, 270], { name: "Draco", house: "slytherin", points: 250 }),
        W(6, "2026-09-20T19:00:00Z", "2026-09-27T18:59:00Z", "closed", "hufflepuff", [580, 385, 200, 270], { name: "Cedric", house: "hufflepuff", points: 130 }),
        W(5, "2026-09-13T19:00:00Z", "2026-09-20T18:59:00Z", "closed", "hufflepuff", [790, 605, 405, 200], { name: "Cedric", house: "hufflepuff", points: 180 }),
        W(4, "2026-09-06T19:00:00Z", "2026-09-13T18:59:00Z", "closed", "hufflepuff", [1085, 615, 875, 230], { name: "Pansy", house: "slytherin", points: 210 }),
        W(3, "2026-08-30T19:00:00Z", "2026-09-06T18:59:00Z", "closed", "gryffindor", [760, 790, 340, 225], { name: "Hermione", house: "gryffindor", points: 110 }),
        W(2, "2026-08-23T19:00:00Z", "2026-08-30T18:59:00Z", "closed", "gryffindor", [1575, 2715, 1185, 280], { name: "Harry", house: "gryffindor", points: 280 }),
        W(1, "2026-08-16T19:00:00Z", "2026-08-23T18:59:00Z", "closed", "hufflepuff", [135, 5, 10, 55], { name: "Tonks", house: "hufflepuff", points: 40 })
      ] };
      cb(cupHistory);
      return;
    }
    if (!initData || !window.fetch) { cb(null); return; }
    try {
      hpOqi(API_CUP_HISTORY, { headers: { "X-Telegram-Init-Data": initData } })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) { if (d && d.ok) { cupHistory = d; } cb(d && d.ok ? d : null); })
        ["catch"](function () { cb(null); });
    } catch (e) { cb(null); }
  }

  function openCupHistory() {
    var c = cupT();
    $("hist-back-txt").textContent = T[lang].cupBack;
    $("hist-kick").textContent = c.histKick;
    $("hist-title").textContent = c.histTitle;
    $("scr-cup").classList.add("hidden");
    $("scr-cup-hist").classList.remove("hidden");
    try { window.scrollTo(0, 0); } catch (e) {}
    if (cupHistory) { renderCupHistory(); }
    else {
      $("hist-wins").innerHTML = "";
      $("hist-list").innerHTML = "";
      $("hist-list").appendChild(cupEl("div", "xn-soya"));
    }
    fetchCupHistory(function () { renderCupHistory(); });
  }

  function closeCupHistory() {
    $("scr-cup-hist").classList.add("hidden");
    $("scr-cup").classList.remove("hidden");
  }

  var histFocus = false;        // true bo'lsa tarix ochilganda oxirgi yakunlangan haftaga suriladi
  function renderCupHistory() {
    var histClosed = null;
    var c = cupT();
    var t = T[lang];
    var d = cupHistory;
    var winsBox = $("hist-wins");
    var list = $("hist-list");
    winsBox.innerHTML = "";
    list.innerHTML = "";
    if (!d) { kbkAloqa(list, openCupHistory); return; }       // aloqa yo'q: «hech kim ball to'plamagan» deyilmasin

    // Kim nechta kubok olgan
    var wins = d.wins || {};
    var order = HOUSE_ORDER.slice().sort(function (a, b) {
      return (wins[b] || 0) - (wins[a] || 0) || HOUSE_ORDER.indexOf(a) - HOUSE_ORDER.indexOf(b);
    });
    var most = wins[order[0]] || 0;
    var ws = cupEl("div", "kbk-sek");
    ws.appendChild(cupEl("b", "", c.histWins));
    winsBox.appendChild(ws);
    order.forEach(function (h) {
      var hh = HOUSES[h] || {}, n = wins[h] || 0;
      var cell = cupEl("button", "kbk-tok" + (n && n === most ? " top" : "") + (n ? "" : " none"));
      cell.type = "button";
      cell.addEventListener("click", function () { $("scr-cup-hist").classList.add("hidden"); openHouse(h); houseFromHist = true; });
      var im = cupCrestImg(h, 32);
      if (im) { cell.appendChild(im); }
      cell.appendChild(cupEl("span", "kbk-tok-n", cupHouseName(h)));
      var jv = cupEl("span", "kbk-tok-j");             // har kubok - bitta belgi (10 tagacha)
      for (var i = 0; i < Math.min(n, 10); i++) { jv.appendChild(xnIk("kubok")); }
      cell.appendChild(jv);
      cell.appendChild(cupEl("b", "", String(n)));
      winsBox.appendChild(cell);
    });

    // Haftalar - yangisi tepada. Joriy va oxirgi yopilgan hafta ochiq, qolgani bitta qator: bosilsa ochiladi
    (d.seasons || []).forEach(function (s) {
      var live = s.status !== "closed", birinchi = !live && !histClosed;
      var houses = s.houses || [];
      var top = houses.length ? (houses[0].total_points || 0) : 0;
      var win = live ? (top > 0 ? houses[0].house : null) : s.winner;
      var wh = HOUSES[win] || {};
      var card = cupEl("div", "hist-card" + (live ? " live" : "") + (win ? "" : " nowin") + (live || birinchi ? " ochiq" : ""));
      card.style.setProperty("--hc", wh.accent || "#97a1ae");
      var head = cupEl("button", "hist-hero");
      head.type = "button";
      head.setAttribute("aria-expanded", live || birinchi ? "true" : "false");
      var im = win ? cupCrestImg(win, 44) : null;
      head.appendChild(im || xnIk("kubok", "kbk-golibsiz"));
      var txt = cupEl("span", "hist-hero-txt");
      txt.appendChild(cupEl("small", "", c.week.replace("%d", s.number) + ", " + histDay(s.starts_at) + " – " + histDay(s.ends_at)));
      txt.appendChild(cupEl("b", "", win ? (live ? kbkT().old.replace("%s", cupHouseName(win)) : cupHouseName(win)) : c.noWinner));
      if (live) { txt.appendChild(cupEl("em", "", c.live)); }
      else if (!win) { txt.appendChild(cupEl("em", "", top > 0 ? c.noWinnerSet : c.noWinnerZero)); }
      head.appendChild(txt);
      if (win) {
        var wr = houses.filter(function (q) { return q.house === win; })[0] || {}, bp = cupEl("span", "hist-hero-b");
        bp.appendChild(cupEl("b", "", cupPts(wr.total_points)));
        bp.appendChild(cupEl("small", "", t.cupPts));
        head.appendChild(bp);
      }
      head.appendChild(xnIk("past"));
      head.addEventListener("click", function () { head.setAttribute("aria-expanded", card.classList.toggle("ochiq") ? "true" : "false"); });
      card.appendChild(head);
      var tan = cupEl("div", "hist-tan");
      card.appendChild(tan);

      // Yakuniy jadval
      if (top > 0) {
        var rows = cupEl("div", "hist-rows");
        houses.forEach(function (x, i) {
          var hh = HOUSES[x.house] || {};
          var r = cupEl("div", "hist-row");
          r.appendChild(cupEl("span", "hist-pos", String(i + 1)));
          r.appendChild(cupEl("span", "hist-rn", cupHouseName(x.house)));
          var bar = cupEl("span", "hist-bar");
          var fill = cupEl("i");
          fill.style.transform = "scaleX(" + Math.max(x.total_points ? .03 : 0, (x.total_points || 0) / top).toFixed(3) + ")";
          fill.style.background = hh.accent || "#97a1ae";
          bar.appendChild(fill);
          r.appendChild(bar);
          r.appendChild(cupEl("b", "hist-rp", cupPts(x.total_points)));
          rows.appendChild(r);
        });
        tan.appendChild(rows);
      }

      // Haftaning eng yaxshi uch sehrgari (server "top" bermasa - eski "best" bittasi)
      var uch = (s.top && s.top.length ? s.top : (s.best ? [s.best] : [])).filter(function (p) { return p && p.points > 0; });
      if (uch.length) {
        var best = cupEl("div", "hist-top");
        best.appendChild(cupEl("span", "hist-top-l", live ? c.bestLive : (uch.length > 1 ? c.top3 : c.best)));
        uch.forEach(function (p, k) {
          var r = cupEl("div", "hist-top-r");
          r.appendChild(cupEl("i", "o" + (k + 1), String(k + 1)));
          var im3 = cupCrestImg(p.house, 22);
          if (im3) { r.appendChild(im3); }
          r.appendChild(cupEl("b", "", p.name));
          r.appendChild(cupEl("em", "", p.points + " " + t.cupPts));
          best.appendChild(odamLink(r, p));
        });
        tan.appendChild(best);
      }
      if (win && !live && hasHouse()) {                // yopilgan hafta - kubok marosimi (o'quvchi taklifi, 2026-10-19)
        var mb = cupEl("button", "kbk-mar");
        mb.type = "button";
        mb.appendChild(xnIk("kubok"));
        mb.appendChild(cupEl("span", "", kbkT().mar));
        mb.addEventListener("click", (function (sid) { return function () { kbmHafta(sid); }; })(s.id));
        tan.appendChild(mb);
      }
      if (!live && !histClosed) { histClosed = card; }
      list.appendChild(card);
    });
    // Boyo'g'li xatidan kelganda: oxirgi YAKUNLANGAN hafta kartasiga suriladi va ajratib ko'rsatiladi
    if (histFocus && histClosed) {
      histFocus = false;
      histClosed.classList.add("focus");
      setTimeout(function () { try { histClosed.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {} }, 150);
    }
  }

  /* ---------- FAKULTET SAHIFASI ---------- */

  var API_CUP_HOUSE = "https://bot.tizimshunos.uz/api/cup/house";
  var houseBoards = {};       // fakultet -> /api/cup/house javobi
  var houseOpen = null;
  var CUP_ALOQA = { uz: ["Aloqa yo'q, ma'lumot kelmadi", "Qayta urinish"], ru: ["Нет связи, данные не пришли", "Повторить"], en: ["No connection, nothing loaded", "Try again"] };
  function kbkAloqa(box, qayta) {
    var a = CUP_ALOQA[lang] || CUP_ALOQA.uz, b = cupEl("button", "kbk-ot", a[1]);
    b.type = "button";
    b.addEventListener("click", qayta);
    box.appendChild(cupEl("p", "xn-bosh", a[0]));
    box.appendChild(b);
  }
  // Orqaga yo'lini (tarixdan yoki profildan) buzmasdan qayta so'raydi
  function openHouseQayta(id) { var t = houseFromHist; openHouse(id); houseFromHist = t; }

  function fetchHouseBoard(id, cb) {
    var initData = "";
    try { initData = (tg && tg.initData) || ""; } catch (e) {}
    if (!initData || !window.fetch) { cb(null); return; }
    try {
      hpOqi(API_CUP_HOUSE + "?house=" + encodeURIComponent(id), {
        headers: { "X-Telegram-Init-Data": initData }
      }).then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) { if (d && d.ok) { houseBoards[id] = d; } cb(d && d.ok ? d : null); })
        ["catch"](function () { cb(null); });
    } catch (e) { cb(null); }
  }

  function openHouse(id) {
    if (!HOUSE_LORE[id]) { return; }
    houseOpen = id;
    houseFromHist = false;
    try { sqDone("house"); } catch (e) {}
    renderHousePage(id);
    $("scr-cup").classList.add("hidden");
    $("scr-house").classList.remove("hidden");
    try { window.scrollTo(0, 0); } catch (e) {}
    // O'z fakulteti uchun zal ma'lumoti allaqachon bor, boshqalar - so'raladi
    var me = cupMe();
    if (id === me.house && cupData && cupData.hall) {
      houseBoards[id] = cupData.hall;
      renderHouseMembers(id);
    }
    fetchHouseBoard(id, function (d) {
      if (houseOpen !== id) { return; }
      renderHouseMembers(id);
      // Aloqa uzilsa «hech kim ball to'plamagan» deyilmasin
      if (!d && !houseBoards[id]) { $("house-members-list").innerHTML = ""; kbkAloqa($("house-members-list"), function () { openHouseQayta(id); }); }
    });
  }

  var houseFromHist = false;

  function closeHouse() {
    houseOpen = null;
    $("scr-house").classList.add("hidden");
    try { if (sqBack()) { houseFromHist = false; return; } } catch (e) {}
    // Profildagi "i" tugmasidan ochilgan bo'lsa - profilga qaytadi
    try { if (pmUy) { pmUy = false; houseFromHist = false; pmShow(); return; } } catch (e) {}
    $(houseFromHist ? "scr-cup-hist" : "scr-cup").classList.remove("hidden");
    houseFromHist = false;
  }

  function loreRow(label, pair) {
    var row = cupEl("div", "lore-row");
    row.appendChild(cupEl("span", "lore-lbl", label));
    if (pair[0]) { row.appendChild(cupEl("b", "lore-name", pair[0])); }
    if (pair[1]) { row.appendChild(cupEl("p", "lore-note", pair[1])); }
    return row;
  }
  // Ikki bo'lim: «Bu hafta» (kubok va a'zolar) va «Fakultet haqida» (asardagi odamlari). Profildan kelganda ikkinchisi ochiladi.
  var KBK_MUDIR = { gryffindor: "makgonagall", slytherin: "sneyp", ravenclaw: "flitvik", hufflepuff: "sprout" };
  function kbkUyTab(k) {
    var box = $("kbk-uy-tab"), x = kbkT();
    box.innerHTML = "";
    [["hafta", x.bu], ["haqida", x.haq]].forEach(function (p) {
      var b = cupEl("button", "goy-tab" + (p[0] === k ? " on" : ""));
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", p[0] === k ? "true" : "false");
      b.appendChild(cupEl("span", "", p[1]));
      b.addEventListener("click", function () { kbkUyTab(p[0]); });
      box.appendChild(b);
    });
    $("house-cup").classList.toggle("hidden", k !== "hafta");
    $("house-members").classList.toggle("hidden", k !== "hafta");
    $("house-people").classList.toggle("hidden", k === "hafta");
  }

  function renderHousePage(id) {
    var c = cupT();
    var t = T[lang];
    var hh = HOUSES[id] || {};
    var lore = HOUSE_LORE[id];
    var L2 = lore[lang] || lore.uz;
    var scr = $("scr-house");
    scr.setAttribute("data-uy", id);           // manzara - shu fakultetning umumiy xonasi (y-xonalar.css)
    scr.style.setProperty("--hc", hh.accent || "#97a1ae");
    scr.style.setProperty("--hc-rgb", hh.rgb || "151,161,174");
    $("house-back-txt").textContent = t.cupBack;

    // Bosh qism
    var hero = $("house-hero");
    hero.innerHTML = "";
    var img = cupCrestImg(id, 112);
    if (img) { img.className = "hh-crest"; hero.appendChild(img); }
    hero.appendChild(cupEl("h1", "hh-name", cupHouseName(id)));
    hero.appendChild(cupEl("p", "hh-traits", L2.traits.replace(/ · /g, ", ")));
    var profil = false;
    try { profil = pmUy; } catch (e) {}
    kbkUyTab(profil ? "haqida" : "hafta");

    // Kubokdagi o'rni va ballar manbasi
    var cupBox = $("house-cup");
    cupBox.innerHTML = "";
    var list = cupSorted();
    var idx = -1;
    list.forEach(function (r, i) { if (r.house === id) { idx = i; } });
    var row = idx >= 0 ? list[idx] : null;
    if (row) {
      var big = cupEl("div", "hc-big");
      big.appendChild(cupEl("b", "", t.cupPlace.replace("%d", idx + 1)));
      var bg = cupEl("span", "");
      bg.appendChild(cupEl("b", "", cupPts(row.total_points) + " " + t.cupPts));
      bg.appendChild(cupEl("small", "", c.hCup + ", " + c.hActive.replace("%d", row.active_members || 0)));
      big.appendChild(bg);
      cupBox.appendChild(big);
      if (srcSum(row.by) > 0) { cupBox.appendChild(srcJadval(row.by)); } else { cupBox.appendChild(cupEl("p", "cc-note", c.none)); }
    }

    // Fakultet ahli
    var people = $("house-people");
    people.innerHTML = "";
    var note = hh["note_" + lang] || hh.note_uz;
    if (note) { people.appendChild(cupEl("p", "hh-note", note)); }
    var facts = cupEl("div", "hh-facts");
    [[c.hSymbol, L2.symbol], [c.hElement, L2.element], [c.hColors, L2.colors, lore.colors]].forEach(function (f) {
      var d = cupEl("div", "hh-fact");
      d.appendChild(cupEl("span", "", f[0]));
      if (f[2]) { var sw = cupEl("i", "hh-sw"); f[2].forEach(function (col) { var u = cupEl("u"); u.style.background = col; sw.appendChild(u); }); d.appendChild(sw); }
      d.appendChild(cupEl("b", "", f[1]));
      facts.appendChild(d);
    });
    people.appendChild(facts);
    // Mudiri - portreti bilan
    var md = cupEl("div", "kbk-mudir"), mi = cupEl("img");
    mi.alt = ""; mi.loading = "lazy"; mi.src = IMG_DIR + KBK_MUDIR[id] + "/yaxshi.webp";
    md.appendChild(mi);
    md.appendChild(loreRow(c.head, L2.head));
    people.appendChild(md);
    people.appendChild(loreRow(c.founder, L2.founder));
    people.appendChild(loreRow(c.room, ["", L2.room]));
    people.appendChild(loreRow(c.ghost, L2.ghost));
    people.appendChild(loreRow(c.captain, L2.captain));
    people.appendChild(loreRow(c.prefects, L2.prefects));
    people.appendChild(loreRow(c.famous, ["", L2.famous.join(", ")]));
    people.appendChild(cupEl("p", "lore-src", c.lore));

    // A'zolar - serverdan keladi
    var mem = $("house-members");
    mem.innerHTML = "";
    var ms = cupEl("div", "kbk-sek");
    ms.appendChild(cupEl("b", "", c.members));
    mem.appendChild(ms);
    var ml = cupEl("div", "", null);
    ml.id = "house-members-list";
    ml.appendChild(cupEl("p", "cc-note", c.loading));
    mem.appendChild(ml);
    if (houseBoards[id]) { renderHouseMembers(id); }
  }

  function renderHouseMembers(id) {
    var box = $("house-members-list");
    if (!box) { return; }
    var d = houseBoards[id];
    var c = cupT();
    if (!d) { box.innerHTML = ""; box.appendChild(cupEl("p", "cc-note", c.empty)); return; }
    var members = (d.members || []).filter(function (m) { return (m.points || 0) > 0; });
    if (!members.length) { box.innerHTML = ""; box.appendChild(cupEl("p", "cc-note", c.empty)); return; }
    memberList(box, members, id, 10);
  }
