/* Darslar: Xogvarts fanlari - har biri kichik interaktiv mashg'ulot (Afsunlar, Damlamalar...), kuniga bir marta ball
   Ilova kodi bir necha faylga bo'lingan; hammasi BIR umumiy maydonda ishlaydi
   va index.html dagi TARTIBDA yuklanadi. Yuklanish paytida keyingi fayldagi
   narsani chaqirmang - tekshiruv: tools/tartib.js */
"use strict";
  /* Egasi (2026-10-07): Xogvarts bosh sahifasida "Kunlik savol" o'rnida "Darslar". Asardagi fanlar;
     kunlik savol "Sehrgarlik tarixi" ichida. Holat va ball botda (hpdars.py, POST /api/dars).
     Bugungi mavzu (qaysi afsun, qaysi damlama) serverdan keladi - hammaga bir xil.
     Qoida (egasi, 2026-10-07 kechqurun): har fanda 24 ta DARS - mashq, ballsiz va cheklovsiz (fan sahifasidagi to'r);
     ball faqat kunlik BELLASHUVDAN. Yangi fan: DR_FANLAR da `on: true`, o'yin ekrani, fanLevel va blStart da tarmoq, botda hpdars.DARSLAR. */
  var API_DARS = "https://bot.tizimshunos.uz/api/dars";
  var DR_FANLAR = [
    { id: "tarix", on: true, rgb: "232,132,60",
      nom: { uz: "Sehrgarlik tarixi", ru: "История магии", en: "History of Magic" },
      ust: { uz: "Professor Binns", ru: "Профессор Бинс", en: "Professor Binns" },
      izoh: { uz: "Sehrgarlar olami haqida savollarga javob bering.", ru: "Отвечайте на вопросы о мире волшебников.", en: "Answer questions about the wizarding world." } },
    { id: "afsun", on: true, rgb: "120,170,240",
      nom: { uz: "Afsunlar", ru: "Заклинания", en: "Charms" },
      ust: { uz: "Professor Flitvik", ru: "Профессор Флитвик", en: "Professor Flitwick" },
      izoh: { uz: "Tayoqcha harakatini barmog'ingiz bilan chizing.", ru: "Нарисуйте пальцем движение палочки.", en: "Trace the wand movement with your finger." } },
    { id: "iksir", on: true, rgb: "110,190,130",
      nom: { uz: "Damlamalar", ru: "Зельеварение", en: "Potions" },
      ust: { uz: "Professor Sneyp", ru: "Профессор Снегг", en: "Professor Snape" },
      izoh: { uz: "Retseptni eslab qoling va damlamani tartib bilan tayyorlang.", ru: "Запомните рецепт и сварите зелье по порядку.", en: "Memorise the recipe and brew the potion in order." } },
    { id: "trans", on: true, rgb: "200,150,90",
      nom: { uz: "Transfiguratsiya", ru: "Трансфигурация", en: "Transfiguration" },
      ust: { uz: "Professor Makgonagall", ru: "Профессор Макгонагалл", en: "Professor McGonagall" },
      izoh: { uz: "Afsun qoidasini toping va u keyingi buyumni nimaga aylantirishini ayting.", ru: "Найдите правило заклинания и скажите, во что оно превратит следующий предмет.", en: "Work out the spell's rule and say what it will do to the next object." } },
    { id: "himoya", on: true, rgb: "190,110,110",
      nom: { uz: "Qora kuchlardan himoya", ru: "Защита от Тёмных искусств", en: "Defence Against the Dark Arts" },
      ust: { uz: "Professor Lyupin", ru: "Профессор Люпин", en: "Professor Lupin" },
      izoh: { uz: "Xavf yetib kelguncha to'g'ri himoya afsunini tanlang.", ru: "Выберите верное защитное заклинание, пока опасность не настигла.", en: "Pick the right defensive spell before the danger reaches you." } },
    { id: "osimlik", on: true, rgb: "140,180,90",
      nom: { uz: "O'simlikshunoslik", ru: "Травология", en: "Herbology" },
      ust: { uz: "Professor Sprout", ru: "Профессор Стебль", en: "Professor Sprout" },
      izoh: { uz: "Issiqxonadagi o'simliklarga o'z vaqtida kerakli parvarishni bering.", ru: "Вовремя давайте растениям в теплице нужный уход.", en: "Give every greenhouse plant the care it needs, in time." } },
    { id: "astro", on: true, rgb: "130,130,220",
      nom: { uz: "Astronomiya", ru: "Астрономия", en: "Astronomy" },
      ust: { uz: "Professor Sinistra", ru: "Профессор Синистра", en: "Professor Sinistra" },
      izoh: { uz: "Burilgan turkumni boshqa shakllar orasidan tanib oling.", ru: "Узнайте повёрнутое созвездие среди других фигур.", en: "Spot the turned constellation among other shapes." } },
    { id: "uchish", on: true, rgb: "224,178,91",
      nom: { uz: "Uchish darsi", ru: "Полёты на мётлах", en: "Flying" },
      ust: { uz: "Xuch xonim", ru: "Мадам Трюк", en: "Madam Hooch" },
      izoh: { uz: "Supurgini barmog'ingiz bilan boshqarib, halqalardan o'ting.", ru: "Управляйте метлой пальцем и пролетайте сквозь кольца.", en: "Steer the broom with your finger and fly through the hoops." } },
    { id: "maxluq", on: true, rgb: "170,140,110",
      nom: { uz: "Sehrli maxluqlar parvarishi", ru: "Уход за магическими существами", en: "Care of Magical Creatures" },
      ust: { uz: "Xagrid", ru: "Хагрид", en: "Hagrid" },
      izoh: { uz: "Har bir maxluqni o'z yemishi bilan juftlang.", ru: "Найдите каждому существу его корм.", en: "Match every creature with its food." } }
  ];
  var DR_TX = {
    uz: { kick: "Xogvarts", ttl: "Darslar", tile: "Darslar", tileNew: function (n) { return "Bugun " + n + " ta topshiriq kutmoqda"; }, tileDone: "Darslar va bellashuv",
          sum: function (a, b) { return a + " / " + b + " dars o'tilgan"; }, sumL: "dars o'tilgan", note: "Darslar — mashq, xohlagancha o'ting. Ball «Bellashuv»da beriladi.",
          pts: function (n) { return "+" + n + " ball"; }, done: "Bajarildi", soon: "Tez orada", go: "Darsga kirish", again: "Mashq qilish",
          of: function (a, b) { return a + " / " + b + " dars"; }, lessons: "Darslar", lessonsS: "Mashq: ball berilmaydi, xohlagancha o'ting. Ball — «Bellashuv» bo'limida.",
          blTile: "Bellashuv", blTileNew: function (n) { return "Bugun " + n + " ta bellashuv kutmoqda"; }, blTileDone: "Bugun hammasida qatnashdingiz",
          blHomeS: "Ball shu yerda yig'iladi. Har kuni yangi topshiriq — hammaga bir xil; kim tezroq va xatosiz bajarsa, ertaga ball oladi.",
          chessT: "Sehrgarlar shaxmati", chessS: "Jonli raqib bilan o'ynang · g'alaba +10 ball", tileProg: function (a, b) { return a + " / " + b + " dars o'tilgan"; },
          locked: "Avval oldingi darsni o'ting", passed: function (n) { return n + "-dars o'tildi"; }, again2: "Bu dars oldin o'tilgan — mashq qildingiz.",
          next: "Keyingi dars", toList: "Darslar ro'yxati", allDone: "Hamma dars o'tilgan",
          dailyT: "Kunlik savol", dailyNew: "Bugungi savol kutmoqda", dailyDone: "Bugungi savolga javob berilgan",
          bellCard: "Bugungi bellashuv", bellIn: "Bellashuvga kirish", tarixItem: function (n) { return n + " ta savol"; },
          trQ: function (a, b) { return "Savol " + a + " / " + b; }, trRes: function (a, b) { return b + " tadan " + a + " tasi to'g'ri"; },
          trFail: function (n, j) { return n >= j ? "Keyingi darsga o'tish uchun hamma savolga to'g'ri javob berish kerak." : "Dars o'tishi uchun kamida " + n + " ta to'g'ri javob kerak."; }, retry: "Qayta urinish", loadQ: "Savollar ochilmoqda…",
          lvl: function (n) { return n + "-dars"; }, lvlDone: function (n) { return n + " ta dars o'tilgan"; },
          bell: "Bellashuv", bellS: "Ball shu yerda: kuniga bitta topshiriq — hammaga bir xil. Kim tezroq va xatosiz bajarsa, ertaga ball oladi.",
          bellOf: function (f) { return f + " bellashuvi"; }, bellNone: "Hali qatnashmadingiz", bellGo: "Boshlash", bellNo: "Bugungi urinishlar tugadi",
          tries: function (n) { return n + " ta urinish qoldi"; }, place: function (n, j) { return n + "-o'rin · " + j + " kishidan"; },
          prizes: function (a, b, c, d) { return "1-o'rin +" + a + " · 2-o'rin +" + b + " · 3-o'rin +" + c + " · 4–10-o'rin +" + d + " ball"; },
          rule: function (s) { return "Vaqt «Boshlash» bosilgandan hisoblanadi. Har xato +" + s + " soniya. Eng yaxshi urinishingiz hisobga olinadi."; },
          topT: "Bugungi jadval", topNone: "Hali hech kim qatnashmadi — birinchi bo'ling!", yest: "Kechagi g'oliblar",
          yestMe: function (n, p) { return "Siz kecha " + n + "-o'rin" + (p ? " · +" + p + " ball" : ""); }, sec: function (ms) { return dqSon((ms / 1000).toFixed(1)) + " s"; },
          leftT: function (h, m) { return "Tugashiga " + (h ? h + " soat " : "") + m + " daqiqa qoldi"; }, ptsW: "ball", meK: "Sizning natijangiz", meBest: "Eng yaxshi natijangiz",
          you: "siz", resT: function (t) { return "Natijangiz: " + t; }, resBest: function (t) { return "Eng yaxshi natijangiz: " + t; }, saqlandi: "Natijangiz saqlandi",
          bellBack: "Jadvalga qaytish", timer: "Vaqt ketyapti",
          today: "Bugungi mavzu", back: "Darslarga qaytish", got: function (n) { return "Fakultetingizga +" + n + " ball"; },
          practice: "Bu dars bugun bajarilgan — mashq uchun ball berilmaydi.", fail: "Hozir bo'lmadi, birozdan keyin urinib ko'ring",
          // afsunlar
          afStep: function (a, b) { return a + " / " + b + "-urinish"; },
          afR: ["Chiziq bo'ylab chizing", "Chiziq xira — diqqat bilan", "Endi yoddan chizing"],
          afStart: "Yonib turgan nuqtadan boshlang", afNoaniq: function (n) { return "Afsun noaniq chiqdi — aniqlik " + n + "%. Rekord uchun kamida 60% kerak."; }, afJarima: function (n, s) { return "Aniqlik " + n + "% — jarima +" + s + " s"; }, afOff: "Tayoqcha chetga chiqdi — qaytadan", afShort: "Harakatni oxirigacha chizing",
          afOk: ["Yaxshi! Yana bir marta.", "Ajoyib! Endi yoddan.", "Barakalla! Afsun o'zlashtirildi."], afShow: "Chiziqni ko'rsatish",
          afBaho: ["Troll", "Yomon", "Qoniqarli", "Kutilganidan yuqori", "A'lo"], afBahoT: "Baho", natT: "Natija", trTog: "to'g'ri javob", afAcc: function (p) { return "Aniqlik " + p + "%"; }, afVaqt: function (a, b) { return "Vaqtida " + a + " / " + b; },
          afLow: "Keyingi darsga o'tish uchun kamida «Qoniqarli» baho kerak.",
          afNth: function (a, b) { return a + " / " + b + "-afsun"; }, afVazT: "Qaysi afsun kerak?", afVazK: "Vaziyat", afZanK: "Ketma-ket afsunlar", afVazNo: "Bu afsun yordam bermaydi",
          afFlN: "Professor Flitvik",
          afFl: { a: ["Ajoyib, juda aniq!", "Barakalla! Bilak harakati a'lo.", "Zo'r! Xuddi darslikdagidek."],
                  b: ["Yomon emas. Bilakni yumshoqroq tuting.", "Durust, lekin chiziqdan uzoqlashmang.", "Bo'ladi. Yana bir oz diqqat!"],
                  c: ["Tezroq — sham kutib turmaydi!", "To'g'ri, lekin juda sekin."] },
          afFlB: ["Bunaqada tayoqcha ham xafa bo'ladi. Qaytadan!", "Hali mashq kerak. Yana bir urinib ko'ring.", "Qoniqarli. Mashq qilsangiz, bundan ham yaxshi chiqadi.", "Juda yaxshi! Yana ozgina — va a'lo bo'ladi.", "A'lo! Fakultetingiz siz bilan faxrlansa arziydi."], afPuf: "Afsun chiqmadi…", afKech: "sham o'chdi",
          // iksirlar
          ikRec: "Retsept", ikRecS: "Masalliqlar tartibini eslab qoling — keyin retsept yopiladi.", ikGo: "Tayyorman",
          ikCook: "Masalliqlarni tartib bilan qozonga soling", ikErr: function (a, b) { return "Xato: " + a + " / " + b; },
          ikBad: ["Noto'g'ri. Diqqat qiling!", "Yana xato. Qozon qaynab ketyapti…"], ikBoom: "Damlama buzildi. Retseptni qaytadan o'qing.",
          ikOk: "Damlama tayyor. Professor Sneyp… hech narsa demadi. Bu maqtov.",
          hmStep: function (a, b) { return a + " / " + b + "-xavf"; }, hmGo: "Boshlash", hmNew: "Yangi xavf. Qaysi afsun yordam berishini eslab qoling.",
          hmOld: "Yangi xavf yo'q. Endi ular ko'proq va tezroq keladi.", hmHint: "To'g'ri himoyani tanlang", hmOk: ["Ajoyib!", "Juda yaxshi!", "Xuddi shunday!"],
          hmBad: "Bu yordam bermaydi!", hmLate: "Kech qoldingiz!", hmLpN: "Professor Lyupin", hmStat: function (w, l) { return "Xato: " + w + " · Kechikish: " + l; },
          hmLpB: ["Hechqisi yo'q. Shokolad yeng va qaytadan urinib ko'ring.", "Hali tayyor emassiz, lekin buni o'rgansa bo'ladi. Yana bir marta.", "Qoniqarli. Xavf oldida o'zingizni yo'qotmadingiz.", "Juda yaxshi! Tezligingiz oshyapti.", "A'lo! Bunday himoyani kam ko'rganman."],
          ucStep: function (a, b) { return "Halqa " + a + " / " + b; }, ucGo: "Uchish!", ucHint: "Barmog'ingizni o'ngga-chapga suring",
          ucMz: { tun: "Tungi parvoz: halqalar oy nurida yaltiraydi", boron: "Bo'ron: shamol supurgini yonga suradi — qarshi turing", qish: "Qishki parvoz: supurgi sirpanadi — oldinroq buriling" },
          ucMzI: { tun: "Bugundan qasr ustida tungi parvoz! Oy va yulduzlar yo'lni yoritadi, halqalar oy nurida yaltiraydi.", boron: "Bo'ron boshlandi — lekin haqiqiy uchuvchi ob-havoni tanlamaydi. Shamol supurgini yonga suradi: barmog'ingiz bilan qarshi turing. Tepadagi o'q shamol qayoqqa esayotganini ko'rsatadi.", qish: "Qish keldi! Muzdek havoda supurgi sirpanadi — siz burilsangiz, u biroz kechikib buriladi. Halqaga oldinroq buriling." },
          ucIntro: ["Supurgini barmog'ingiz bilan o'ngga-chapga boshqaring va oltin halqalardan o'ting. Halqaning qanchalik O'RTASIDAN o'tsangiz, supurgi shunchalik tezlashadi.", "Bugun maydonda bladjerlar bor. Ularga urilmang — uchta zarbadan keyin dars tugaydi.", "Oltin Snitch ham uchib o'tadi. Tutib olsangiz, bahongiz oshadi.", "Supurgiga! Halqalar torayib, tezlik oshib boradi."],
          ucOk: ["Yaxshi!", "Shunday!", "Ajoyib!"], ucAniq: ["Chetidan o'tdingiz — tezlik kam qo'shildi", "Yaxshi! O'rtaga yaqinroq uching", "Aniq o'rtasidan — tezlashdingiz!"], ucSnT: "Snitch tutildi — katta tezlik!", pgSanoq: function (n) { return "Tayyorlaning…"; }, pgUch: "Uchdik!", pgNaz: function (q) { return "nazoratgacha " + q; }, pgOtdi: "nazoratdan o'tdingiz",
          pgOxir: function (q) { return q > 0 ? "SIZ OXIRGISIZ · " + q : "SIZ OXIRGISIZ"; }, pgNazT: "NAZORAT", pgHalqa: function (n) { return n + " halqa"; }, ucMiss: "Halqa o'tib ketdi!", ucHit: "Bladjer! Ehtiyot bo'ling!", ucSn: "Snitch tutildi!", ucXcN: "Xuch xonim",
          ucStat: function (a, b, z, sn) { return "Halqalar: " + a + " / " + b + " · Zarba: " + z + (sn ? " · Snitch" : ""); },
          ucXcB: ["Supurgidan tushing. Avval yerda mashq qilamiz.", "Hali erta. Halqalarga qarang, osmonga emas!", "Qoniqarli. Supurgi sizni tinglay boshladi.", "Yaxshi uchdingiz! Qo'lingiz mustahkam.", "A'lo! Sizdan zo'r izlovchi chiqadi."],
          mxStep: function (a, b) { return "Juftlik " + a + " / " + b; }, mxGo: "Boshlash", mxHint: "Maxluqni o'z yemishi bilan juftlang", mxPeek: "Kartalarni eslab qoling…",
          mxNew: "Yangi maxluq. Nima yeyishini eslab qoling.", mxOld: "Yangi maxluq yo'q — endi kartalar ko'proq.", mxOk: function (c, f) { return c + " — " + f + ". Barakalla!"; },
          mxBad: "Yo'q, bu uning yemishi emas.", mxBir: "Bular bir xil turdagi kartalar — maxluqqa yemish toping.", mxXgN: "Xagrid",
          mxStat: function (m, k) { return "Xato juftlik: " + m + " · " + (k ? "Sham o'chdi" : "Vaqtida"); },
          mxXgB: ["Maxluqlar och qoldi. Hechqisi yo'q, yana urinib ko'ring.", "Hali chalkashtiryapsiz. Shoshilmang, qaytadan.", "Yomon emas! Hech kim tishlamadi — yaxshi boshlanish.", "Zo'r! Maxluqlar sizni yoqtirib qoldi.", "Qoyil! Sizdan haqiqiy maxluqshunos chiqadi."],
          qrT: "Qo'riqxona", qrSum: function (a, b) { return a + " / " + b + " maxluq"; }, qrGal: function (n) { return n + " galleon"; },
          qrTip: "Maxluqlar darslardan keladi: har uch darsda bittasi. Har birini kuniga bir marta boqing — o'sadi. Katta bo'lgach har biri o'z foydasini beradi.",
          qrSt: ["Bola", "O'smir", "Katta"], qrNext: function (n, st) { return "Yana " + n + " marta boqilsa — " + st.toLowerCase(); }, qrGift: function (n) { return "Sovg'agacha " + n + " marta boqish"; },
          qrFood: function (nom, n) { return nom + ": " + n + " porsiya"; }, qrFeed: "Boqish", qrFed: "Bugun to'ydi", qrBuy: function (g, n) { return "Yemish · " + g + " galleon (" + n + " ta)"; },
          qrAsk: function (yem, g, n, bor) { return "Yemish olinsinmi?\n\n«" + yem + "» — " + n + " porsiya, " + g + " galleon. Sizda " + bor + " galleon bor."; },
          qrPoor: "Galleon yetmaydi. Galleon hafta yakunida kubokdagi ballaringiz uchun beriladi.", qrLock: function (n) { return n + "-darsdan keyin"; }, qrRare: "Sehrli maxluqlar parvarishi bellashuvida kun yakunida 1–3-o'rinni oling",
          qrGrew: function (nom, st) { return nom + " o'sdi — endi " + st.toLowerCase() + "!"; }, qrGot: function (nom, n) { return nom + " sizga " + n + " galleon keltirdi!"; },
          qrGotF: function (nom, n) { return nom + " boshqa maxluqlaringizga " + n + " porsiya yemish keltirdi!"; }, qrFy: "Foydasi", qrFyK: "Katta bo'lganda", qrYum: function (nom) { return nom + " to'ydi."; },
          qrOpenS: function (n) { return n ? n + " ta maxluq sizni kutmoqda" : "Birinchi maxluq 3-darsdan keyin keladi"; }, qrNew: function (nom) { return "Yangi maxluq: " + nom + "! U qo'riqxonangizda kutmoqda."; }, qrGo: "Qo'riqxonaga",
          ylStep: function (a, b) { return "Savol " + a + " / " + b; }, ylGo: "Boshlash", ylHint: "Aynan shu turkumni toping — u burilgan bo'ladi", ylNam: "Namuna",
          ylI: ["Tepada turkum namunasi turadi. Pastdagi shakllardan aynan o'shasini toping — u boshqa tomonga burilgan.", "Endi ehtiyot bo'ling: ba'zi shakllar turkumning ko'zgudagi aksi — ular to'g'ri javob emas.", "Variantlar oltita, ba'zisida bitta yulduz joyidan siljigan. Diqqat bilan qarang."],
          ylOk: ["To'g'ri!", "Aynan shu!", "Ko'zingiz o'tkir!"], ylBad: "Yo'q, bu boshqa shakl.", ylLate: "Vaqt tugadi.", ylSnN: "Professor Sinistra", ylStat: function (a, b) { return "To'g'ri: " + a + " / " + b; },
          ylB: ["Osmon sizga hali notanish. Qaytadan qarab chiqing.", "Yulduzlarni chalkashtiryapsiz. Yana bir urinib ko'ring.", "Qoniqarli. Osmon xaritasi esingizda qola boshladi.", "Juda yaxshi! Ko'zingiz o'tkir.", "A'lo! Yulduzlar sizga bo'ysunadi."],
          osStep: function (a, b) { return "Parvarish " + a + " / " + b; }, osGo: "Issiqxonaga", osHint: "Asbobni tanlang, keyin shu narsa kerak bo'lgan o'simlikni bosing",
          osI: ["O'simlik ustida nima kerakligi ko'rinadi. Pastdan o'sha asbobni tanlab, o'simlikni bosing. Chiziq tugaguncha ulgurmasangiz, o'simlik so'liydi.", "Yangi asbob qo'shildi. Bir vaqtning o'zida bir nechta o'simlikni kuzating.", "O'simliklar ko'paydi va talabchan bo'ldi. Ko'zingiz hammasida bo'lsin."],
          osAs: ["Suv", "Nur", "Qaychi", "O'g'it"], osOk: ["Yaxshi!", "Barakalla!", "Shunday!"], osBad: "Unga bu kerak emas!", osWilt: "O'simlik so'lidi!", osSpN: "Professor Sprout",
          osStat: function (a, b, x2) { return "Parvarish: " + a + " / " + b + " · Xato asbob: " + x2; },
          osB: ["Issiqxona xarob bo'ldi. Qo'lqopni kiying va qaytadan.", "O'simliklar sizdan xafa. Yana bir urinib ko'ring.", "Qoniqarli. O'simliklar tirik — bu yaxshi boshlanish.", "Juda yaxshi! Qo'lingiz yengil ekan.", "A'lo! Mandragoralar ham sizni tinglaydi."],
          tfStep: function (a, b) { return "Savol " + a + " / " + b; }, tfGo: "Boshlash", tfHint: "Afsun birinchi buyumni qanday o'zgartirdi? Ikkinchisiga ham shuni qo'llang",
          tfI: ["Tepada afsun bitta buyumni qanday o'zgartirgani ko'rinadi. Qoidani toping va xuddi shu afsun ikkinchi buyumni nimaga aylantirishini tanlang.", "Endi afsun bir vaqtda IKKI narsani o'zgartiradi — masalan, hajmini ham, sonini ham.", "Uchta o'zgarish birdan va oltita variant. Har belgini alohida tekshiring: turi, soni, hajmi, burilishi, nuri."],
          tfOk: ["To'g'ri!", "Aynan shunday!", "Qoidani topdingiz!"], tfBad: "Yo'q.", tfLate: "Vaqt tugadi.", tfMgN: "Professor Makgonagall",
          tfStat: function (a, b) { return "To'g'ri: " + a + " / " + b; },
          tfB: ["Bu transfiguratsiya emas, tasodif. Qaytadan.", "Qoidani ko'rmayapsiz. Diqqatni jamlang va yana urining.", "Qoniqarli. Qoidani topishni boshladingiz.", "Yaxshi ish. Fikrlashingiz tartibli.", "A'lo. Bunday aniq fikrlashni kam uchrataman."],
          qobT: "Qobiliyatlar", qobK: "Mening darajam", qobS: "Har fan boshqa qobiliyatni mashq qildiradi. Daraja o'tilgan darslar va baholaringizdan hisoblanadi.",
          qobBtn: "Qobiliyatlarim", qobBtnS: "Sakkiz soha bo'yicha darajangiz", qobUn: ["Yangi boshlovchi", "Shogird", "Mohir", "Usta", "Buyuk sehrgar"],
          qobZaif: function (nom) { return "Eng ko'p o'sish imkoni: " + nom; }, qobGo: function (fan) { return "«" + fan + "» darsiga o'tish"; }, qobEsl: "Qobiliyatlaringiz profilingizda boshqa sehrgarlarga ham ko'rinadi.",
          rekTileS: "Xatosiz kim uzoqqa boradi", rekHomeS: "Fanni tanlang. Bu yerda tezlik emas, chidam muhim: birinchi xatoda o'yin tugaydi. Kun oxirida har fanning birinchi uch rekordchisi ball oladi.", rekPrize: function (p) { return "Har kuni yarim tunda rekordchilarga ball: 1-o'rin +" + p[0] + ", 2-o'rin +" + p[1] + ", 3-o'rin +" + p[2] + "."; }, fnBell: "Bugungi bellashuv", fnRek: "Rekord", navHome: "Bosh sahifa", navMen: "Men", navChat: "Chat", pmQrS: function (n) { return n ? n + " ta maxluq" : "Maxluqlar darsidan olinadi"; },
          rekTag: "Xatosiz kim uzoqqa boradi?", rekQ1: "Birinchi xatoda o'yin tugaydi", rekQ2: "Eng yaxshi natijangiz jadvalda qoladi. Natija teng bo'lsa, oxirgi yetgan yuqorida turadi",
          rekPzT: "Kunlik sovrin · har kuni yarim tunda",
          bhKut: "bugun kutilayotgan ball", bhQat: "qatnashdingiz", bhVaqt: function (s, d) { return "Tugashiga " + s + " soat " + d + " daqiqa"; },
          bhYana: function (n, m) { return "Yana " + n + " ta bellashuv kutmoqda — har biri +" + m + " gacha"; }, bhHamma: "Bugun hamma bellashuvda qatnashdingiz",
          bhYaqin: function (fan, n) { return fan + ": ballga " + n + " pog'ona qoldi"; }, bhGacha: "gacha", bhHozir: "hozircha",
          bhKecha: function (n) { return "Kecha bellashuvlardan +" + n + " ball oldingiz"; },
          rhTush: function (fan, a, b) { return fan + ": " + a + "-o'rindan " + b + "-o'ringa tushdingiz"; }, rhTushYana: function (n) { return " (yana " + n + " fanda)"; },
          rhKun: "har kungi ballingiz", rhFan: "fanda rekordingiz bor", rhYoq: "Hali birinchi uchlikda emassiz — bitta fanda uchlikka kiring, har kuni ball olasiz",
          rhYaqin: function (fan, orin, n, bir) { return fan + ": " + orin + "-o'ringa " + n + " " + bir + " qoldi"; }, rhOrin: "-o'rin", rhZor: "Hamma fanda birinchisiz!",
          rekT: "Rekord", rekSec: "Rekordlar", rekRule: "Bu yerda tezlik emas, chidam muhim: xatosiz kim uzoqqa boradi. Birinchi xatoda o'yin tugaydi. Jadval doimiy: eng yaxshi natijangiz unda qoladi.",
          rekWeek: "O'rningiz", rekAll: "Rekordingiz", rekGo: "Boshlash", rekTop: "Rekordchilar", rekEmpty: "Hali hech kim urinmadi. Birinchi bo'ling!",
          rekRes: "Natija", rekNew: "Yangi rekord!", rekOld: function (n) { return "Rekordingiz: " + n; }, rekAgain: "Yana urinish", rekBack: "Rekordlar jadvali",
          rekCard: function (a) { return a ? "Rekordingiz: " + a : "Hali urinmagansiz"; }, rekPlace: function (p, n) { return n + " kishi ichida"; },
          ikImt: "Imtihon", ikYop: function (n) { return "Retsept " + n + " soniyadan keyin yopiladi"; }, ikXato: function (n) { return "Xato: " + n; },
          ikVaqt: ["Vaqtida", "Sham o'chdi"], ikSnN: "Professor Sneyp", ikTogri: ["Hm. To'g'ri.", "Davom eting.", "Shunday."],
          ikSnB: ["Bu damlama emas, bu falokat. Qaytadan.", "Achinarli. Retseptni o'qishni ham bilmaysizmi?", "Qoniqarli. Hech kim zaharlanmaydi — shunisi ham katta gap.", "Yomon emas. Sizdan buni kutmagan edim.", "A'lo. Bu so'zni tez-tez aytmayman."], ikStep: function (a, b) { return a + " / " + b; } },
    ru: { kick: "Хогвартс", ttl: "Уроки", tile: "Уроки", tileNew: function (n) { return "Заданий на сегодня: " + n; }, tileDone: "Уроки и состязания",
          sum: function (a, b) { return "Пройдено уроков: " + a + " / " + b; }, sumL: "уроков пройдено", note: "Уроки — тренировка без ограничений. Очки даются в «Состязаниях».",
          pts: function (n) { return "+" + n + " очков"; }, done: "Сделано", soon: "Скоро", go: "На урок", again: "Потренироваться",
          of: function (a, b) { return a + " / " + b + " уроков"; }, lessons: "Уроки", lessonsS: "Тренировка: очки не даются, проходите сколько хотите. Очки — в разделе «Состязания».",
          blTile: "Состязания", blTileNew: function (n) { return "Сегодня ждут состязания: " + n; }, blTileDone: "Сегодня вы участвовали во всех",
          blHomeS: "Очки набирают здесь. Каждый день новое задание — одинаковое для всех; кто быстрее и без ошибок, завтра получит очки.",
          chessT: "Волшебные шахматы", chessS: "Играйте с живым соперником · победа +10 очков", tileProg: function (a, b) { return "Пройдено уроков: " + a + " / " + b; },
          locked: "Сначала пройдите предыдущий урок", passed: function (n) { return "Урок " + n + " пройден"; }, again2: "Этот урок уже был пройден — вы потренировались.",
          next: "Следующий урок", toList: "К списку уроков", allDone: "Все уроки пройдены",
          dailyT: "Вопрос дня", dailyNew: "Ждёт сегодняшний вопрос", dailyDone: "На сегодняшний вопрос вы ответили",
          bellCard: "Состязание дня", bellIn: "К состязанию", tarixItem: function (n) { return n + " вопросов"; },
          trQ: function (a, b) { return "Вопрос " + a + " / " + b; }, trRes: function (a, b) { return "Верно " + a + " из " + b; },
          trFail: function (n, j) { return n >= j ? "Чтобы перейти к следующему уроку, нужно ответить верно на все вопросы." : "Чтобы пройти урок, нужно минимум верных ответов: " + n + "."; }, retry: "Ещё раз", loadQ: "Вопросы открываются…",
          lvl: function (n) { return "Урок " + n; }, lvlDone: function (n) { return "Пройдено уроков: " + n; },
          bell: "Состязание", bellS: "Очки дают здесь: одно задание в день — одинаковое для всех. Кто быстрее и без ошибок, завтра получит очки.",
          bellOf: function (f) { return f + ": состязание"; }, bellNone: "Вы ещё не участвовали", bellGo: "Начать", bellNo: "Попытки на сегодня закончились",
          tries: function (n) { return "Осталось попыток: " + n; }, place: function (n, j) { return n + "-е место из " + j; },
          prizes: function (a, b, c, d) { return "1-е место +" + a + " · 2-е +" + b + " · 3-е +" + c + " · 4–10-е +" + d + " очков"; },
          rule: function (s) { return "Время идёт с нажатия «Начать». Каждая ошибка +" + s + " с. Засчитывается лучшая попытка."; },
          topT: "Таблица дня", topNone: "Пока никто не участвовал — будьте первым!", yest: "Вчерашние победители",
          yestMe: function (n, p) { return "Вчера вы на " + n + "-м месте" + (p ? " · +" + p + " очков" : ""); }, sec: function (ms) { return dqSon((ms / 1000).toFixed(1)) + " с"; },
          leftT: function (h, m) { return "До конца " + (h ? h + " ч " : "") + m + " мин"; }, ptsW: "очков", meK: "Ваш результат", meBest: "Ваш лучший результат",
          you: "вы", resT: function (t) { return "Ваш результат: " + t; }, resBest: function (t) { return "Лучший результат: " + t; }, saqlandi: "Результат сохранён",
          bellBack: "К таблице", timer: "Время идёт",
          today: "Тема дня", back: "К урокам", got: function (n) { return "+" + n + " очков вашему факультету"; },
          practice: "Этот урок сегодня уже сделан — за тренировку очки не даются.", fail: "Не получилось, попробуйте чуть позже",
          afStep: function (a, b) { return "Попытка " + a + " / " + b; },
          afR: ["Ведите по линии", "Линия бледная — внимательнее", "Теперь по памяти"],
          afStart: "Начните со светящейся точки", afNoaniq: function (n) { return "Заклинание вышло неточным — " + n + "%. Для рекорда нужно не меньше 60%."; }, afJarima: function (n, s) { return "Точность " + n + "% — штраф +" + s + " с"; }, afOff: "Палочка ушла в сторону — ещё раз", afShort: "Доведите движение до конца",
          afOk: ["Хорошо! Ещё раз.", "Отлично! Теперь по памяти.", "Браво! Заклинание освоено."], afShow: "Показать линию",
          afBaho: ["Тролль", "Слабо", "Удовлетворительно", "Выше ожидаемого", "Превосходно"], afBahoT: "Оценка", natT: "Итог", trTog: "верных ответов", afAcc: function (p) { return "Точность " + p + "%"; }, afVaqt: function (a, b) { return "Вовремя " + a + " / " + b; },
          afLow: "Чтобы перейти к следующему уроку, нужна оценка не ниже «Удовлетворительно».",
          afNth: function (a, b) { return "Заклинание " + a + " / " + b; }, afVazT: "Какое заклинание нужно?", afVazK: "Ситуация", afZanK: "Серия заклинаний", afVazNo: "Это заклинание не поможет",
          afFlN: "Профессор Флитвик",
          afFl: { a: ["Превосходно, очень точно!", "Браво! Отличное движение кисти.", "Блестяще! Как в учебнике."],
                  b: ["Неплохо. Держите кисть мягче.", "Сносно, но не уходите от линии.", "Годится. Чуть больше внимания!"],
                  c: ["Быстрее — свеча ждать не будет!", "Верно, но слишком медленно."] },
          afFlB: ["Так и палочка обидится. Ещё раз!", "Нужно ещё потренироваться. Попробуйте снова.", "Удовлетворительно. С практикой выйдет лучше.", "Очень хорошо! Ещё чуть-чуть — и будет «Превосходно».", "Превосходно! Ваш факультет может вами гордиться."], afPuf: "Заклинание не получилось…", afKech: "свеча погасла",
          ikRec: "Рецепт", ikRecS: "Запомните порядок ингредиентов — потом рецепт закроется.", ikGo: "Готов",
          ikCook: "Кладите ингредиенты в котёл по порядку", ikErr: function (a, b) { return "Ошибки: " + a + " / " + b; },
          ikBad: ["Неверно. Внимательнее!", "Опять ошибка. Котёл закипает…"], ikBoom: "Зелье испорчено. Прочитайте рецепт ещё раз.",
          hmStep: function (a, b) { return "Опасность " + a + " / " + b; }, hmGo: "Начать", hmNew: "Новая опасность. Запомните, какое заклинание поможет.",
          hmOld: "Новых опасностей нет. Теперь их больше и они быстрее.", hmHint: "Выберите верную защиту", hmOk: ["Превосходно!", "Очень хорошо!", "Именно так!"],
          hmBad: "Это не поможет!", hmLate: "Слишком поздно!", hmLpN: "Профессор Люпин", hmStat: function (w, l) { return "Ошибок: " + w + " · Опозданий: " + l; },
          hmLpB: ["Ничего страшного. Съешьте шоколад и попробуйте снова.", "Вы пока не готовы, но этому можно научиться. Ещё раз.", "Удовлетворительно. Вы не растерялись перед опасностью.", "Очень хорошо! Вы становитесь быстрее.", "Превосходно! Такую защиту я вижу редко."],
          ucStep: function (a, b) { return "Кольцо " + a + " / " + b; }, ucGo: "В полёт!", ucHint: "Ведите пальцем влево и вправо",
          ucMz: { tun: "Ночной полёт: кольца блестят в лунном свете", boron: "Буря: ветер сносит метлу — сопротивляйтесь", qish: "Зимний полёт: метла скользит — поворачивайте заранее" },
          ucMzI: { tun: "С сегодняшнего дня — ночной полёт над замком! Луна и звёзды освещают путь, кольца блестят в лунном свете.", boron: "Началась буря — но настоящий ловец не выбирает погоду. Ветер сносит метлу в сторону: сопротивляйтесь пальцем. Стрелка вверху показывает, куда дует ветер.", qish: "Пришла зима! В морозном воздухе метла скользит — она поворачивает с опозданием. Поворачивайте к кольцу заранее." },
          ucIntro: ["Управляйте метлой пальцем влево-вправо и пролетайте через золотые кольца. Чем ближе к ЦЕНТРУ кольца — тем сильнее ускоряется метла.", "Сегодня на поле бладжеры. Не сталкивайтесь с ними — после трёх ударов урок окончен.", "Мимо пролетит золотой снитч. Поймаете — оценка будет выше.", "На метлу! Кольца сужаются, скорость растёт."],
          ucOk: ["Хорошо!", "Вот так!", "Отлично!"], ucAniq: ["По краю — скорости прибавилось мало", "Хорошо! Держитесь ближе к центру", "Точно в центр — ускорение!"], ucSnT: "Снитч пойман — большое ускорение!", pgSanoq: function (n) { return "Приготовьтесь…"; }, pgUch: "Полетели!", pgNaz: function (q) { return "до рубежа " + q; }, pgOtdi: "рубеж пройден",
          pgOxir: function (q) { return q > 0 ? "ВЫ ПОСЛЕДНИЙ · " + q : "ВЫ ПОСЛЕДНИЙ"; }, pgNazT: "РУБЕЖ", pgHalqa: function (n) { return "Колец: " + n; }, ucMiss: "Кольцо пропущено!", ucHit: "Бладжер! Осторожнее!", ucSn: "Снитч пойман!", ucXcN: "Мадам Трюк",
          ucStat: function (a, b, z, sn) { return "Кольца: " + a + " / " + b + " · Ударов: " + z + (sn ? " · Снитч" : ""); },
          ucXcB: ["Слезайте с метлы. Сначала потренируемся на земле.", "Рано. Смотрите на кольца, а не в небо!", "Удовлетворительно. Метла начинает вас слушаться.", "Хороший полёт! Твёрдая рука.", "Превосходно! Из вас выйдет отличный ловец."],
          mxStep: function (a, b) { return "Пара " + a + " / " + b; }, mxGo: "Начать", mxHint: "Подберите существу его корм", mxPeek: "Запоминайте карты…",
          mxNew: "Новое существо. Запомните, чем оно питается.", mxOld: "Новых существ нет — теперь карт больше.", mxOk: function (c, f) { return c + " — " + f + ". Молодец!"; },
          mxBad: "Нет, это не его корм.", mxBir: "Это карты одного вида — найдите существу корм.", mxXgN: "Хагрид",
          mxStat: function (m, k) { return "Неверных пар: " + m + " · " + (k ? "Свеча погасла" : "Вовремя"); },
          mxXgB: ["Существа остались голодными. Ничего, попробуйте ещё раз.", "Пока путаете. Не спешите, давайте заново.", "Неплохо! Никто не укусил — хорошее начало.", "Здорово! Вы понравились существам.", "Вот это да! Из вас выйдет настоящий знаток существ."],
          qrT: "Питомник", qrSum: function (a, b) { return "Существ: " + a + " / " + b; }, qrGal: function (n) { return n + " галлеонов"; },
          qrTip: "Существа приходят с уроков: одно за каждые три урока. Кормите каждого раз в день — оно растёт. Когда вырастет, каждое приносит свою пользу.",
          qrSt: ["Малыш", "Подросток", "Взрослый"], qrNext: function (n, st) { return "Ещё кормлений: " + n + " — и " + st.toLowerCase(); }, qrGift: function (n) { return "До подарка кормлений: " + n; },
          qrFood: function (nom, n) { return nom + ": порций — " + n; }, qrFeed: "Покормить", qrFed: "Сегодня сыт", qrBuy: function (g, n) { return "Корм · " + g + " галлеон (" + n + " шт.)"; },
          qrAsk: function (yem, g, n, bor) { return "Купить корм?\n\n«" + yem + "» — порций: " + n + ", цена: " + g + " галлеон. У вас галлеонов: " + bor + "."; },
          qrPoor: "Не хватает галлеонов. Галлеоны выдают в конце недели за очки в кубке.", qrLock: function (n) { return "После урока " + n; }, qrRare: "Займите 1–3 место по итогам дня в состязании по уходу за магическими существами",
          qrGrew: function (nom, st) { return nom + " вырос — теперь " + st.toLowerCase() + "!"; }, qrGot: function (nom, n) { return nom + " принёс вам галлеонов: " + n + "!"; },
          qrGotF: function (nom, n) { return nom + " принёс другим существам порций корма: " + n + "!"; }, qrFy: "Польза", qrFyK: "Когда вырастет", qrYum: function (nom) { return nom + " сыт."; },
          qrOpenS: function (n) { return n ? "Вас ждут существа: " + n : "Первое существо появится после 3-го урока"; }, qrNew: function (nom) { return "Новое существо: " + nom + "! Оно ждёт вас в питомнике."; }, qrGo: "В питомник",
          ylStep: function (a, b) { return "Вопрос " + a + " / " + b; }, ylGo: "Начать", ylHint: "Найдите это же созвездие — оно повёрнуто", ylNam: "Образец",
          ylI: ["Наверху образец созвездия. Найдите среди фигур внизу именно его — оно повёрнуто в другую сторону.", "Теперь осторожнее: некоторые фигуры — зеркальное отражение созвездия, это неверный ответ.", "Вариантов шесть, в некоторых одна звезда сдвинута. Смотрите внимательно."],
          ylOk: ["Верно!", "Именно оно!", "У вас острый глаз!"], ylBad: "Нет, это другая фигура.", ylLate: "Время вышло.", ylSnN: "Профессор Синистра", ylStat: function (a, b) { return "Верно: " + a + " / " + b; },
          ylB: ["Небо вам пока незнакомо. Посмотрите ещё раз.", "Вы путаете звёзды. Попробуйте снова.", "Удовлетворительно. Карта неба начинает запоминаться.", "Очень хорошо! У вас острый глаз.", "Превосходно! Звёзды вам послушны."],
          osStep: function (a, b) { return "Уход " + a + " / " + b; }, osGo: "В теплицу", osHint: "Выберите инструмент, затем нажмите на растение, которому он нужен",
          osI: ["Над растением видно, что ему нужно. Выберите внизу этот инструмент и нажмите на растение. Не успеете до конца полоски — растение завянет.", "Добавился новый инструмент. Следите сразу за несколькими растениями.", "Растений стало больше, и они требовательнее. Держите в поле зрения все."],
          osAs: ["Вода", "Свет", "Ножницы", "Удобрение"], osOk: ["Хорошо!", "Молодец!", "Вот так!"], osBad: "Ему нужно другое!", osWilt: "Растение завяло!", osSpN: "Профессор Стебль",
          osStat: function (a, b, x2) { return "Уход: " + a + " / " + b + " · Не тот инструмент: " + x2; },
          osB: ["Теплица в плачевном виде. Наденьте перчатки — и заново.", "Растения на вас обижены. Попробуйте ещё раз.", "Удовлетворительно. Растения живы — хорошее начало.", "Очень хорошо! У вас лёгкая рука.", "Превосходно! Вас слушаются даже мандрагоры."],
          tfStep: function (a, b) { return "Вопрос " + a + " / " + b; }, tfGo: "Начать", tfHint: "Как заклинание изменило первый предмет? Примените то же ко второму",
          tfI: ["Наверху видно, как заклинание изменило один предмет. Найдите правило и выберите, во что то же заклинание превратит второй предмет.", "Теперь заклинание меняет сразу ДВА признака — например, и размер, и количество.", "Три изменения сразу и шесть вариантов. Проверяйте каждый признак отдельно: вид, количество, размер, поворот, сияние."],
          tfOk: ["Верно!", "Именно так!", "Вы нашли правило!"], tfBad: "Нет.", tfLate: "Время вышло.", tfMgN: "Профессор Макгонагалл",
          tfStat: function (a, b) { return "Верно: " + a + " / " + b; },
          tfB: ["Это не трансфигурация, а случайность. Заново.", "Вы не видите правила. Соберитесь и попробуйте ещё раз.", "Удовлетворительно. Вы начали находить правило.", "Хорошая работа. Вы мыслите последовательно.", "Превосходно. Такую ясность мысли я встречаю редко."],
          qobT: "Способности", qobK: "Мой уровень", qobS: "Каждый предмет тренирует свою способность. Уровень считается по пройденным урокам и вашим оценкам.",
          qobBtn: "Мои способности", qobBtnS: "Ваш уровень в восьми областях", qobUn: ["Новичок", "Ученик", "Умелец", "Мастер", "Великий волшебник"],
          qobZaif: function (nom) { return "Больше всего можно вырасти: " + nom; }, qobGo: function (fan) { return "К уроку «" + fan + "»"; }, qobEsl: "Ваши способности видны другим волшебникам в вашем профиле.",
          rekTileS: "Кто пройдёт дальше без ошибок", rekHomeS: "Выберите предмет. Здесь важна не скорость, а выдержка: игра заканчивается на первой ошибке. В конце дня трое лучших по каждому предмету получают очки.", rekPrize: function (p) { return "Каждую полночь рекордсмены получают очки: 1-е место +" + p[0] + ", 2-е +" + p[1] + ", 3-е +" + p[2] + "."; }, fnBell: "Состязание дня", fnRek: "Рекорд", navHome: "Главная", navMen: "Я", navChat: "Чат", pmQrS: function (n) { return n ? "Существ: " + n : "Появляются на уроках ухода"; },
          rekTag: "Кто пройдёт дальше без ошибок?", rekQ1: "Игра заканчивается на первой ошибке", rekQ2: "Ваш лучший результат остаётся в таблице. При равном результате выше тот, кто достиг его последним",
          rekPzT: "Ежедневный приз · каждый день в полночь",
          bhKut: "ожидаемые очки за сегодня", bhQat: "участий", bhVaqt: function (s, d) { return "До конца " + s + " ч " + d + " мин"; },
          bhYana: function (n, m) { return "Ещё состязаний: " + n + " — в каждом до +" + m; }, bhHamma: "Сегодня вы участвовали во всех состязаниях",
          bhYaqin: function (fan, n) { return fan + ": до очков " + n + " мест"; }, bhGacha: "до", bhHozir: "пока",
          bhKecha: function (n) { return "Вчера за состязания вы получили +" + n; },
          rhTush: function (fan, a, b) { return fan + ": вы опустились с " + a + "-го на " + b + "-е место"; }, rhTushYana: function (n) { return " (и ещё в " + n + ")"; },
          rhKun: "очков каждый день", rhFan: "предметов с вашим рекордом", rhYoq: "Вы пока не в тройке — войдите в тройку по одному предмету и получайте очки каждый день",
          rhYaqin: function (fan, orin, n, bir) { return fan + ": до " + orin + "-го места — " + n + " " + bir; }, rhOrin: " место", rhZor: "Вы первый по всем предметам!",
          rekT: "Рекорд", rekSec: "Рекорды", rekRule: "Здесь важна не скорость, а выдержка: кто пройдёт дальше без ошибок. Игра заканчивается на первой ошибке. Таблица постоянная: ваш лучший результат остаётся в ней.",
          rekWeek: "Ваше место", rekAll: "Ваш рекорд", rekGo: "Начать", rekTop: "Рекордсмены", rekEmpty: "Ещё никто не пробовал. Будьте первым!",
          rekRes: "Результат", rekNew: "Новый рекорд!", rekOld: function (n) { return "Ваш рекорд: " + n; }, rekAgain: "Ещё раз", rekBack: "Таблица рекордов",
          rekCard: function (a) { return a ? "Ваш рекорд: " + a : "Вы ещё не пробовали"; }, rekPlace: function (p, n) { return "участников: " + n; },
          ikImt: "Экзамен", ikYop: function (n) { return "Рецепт закроется через " + n + " с"; }, ikXato: function (n) { return "Ошибок: " + n; },
          ikVaqt: ["Вовремя", "Свеча погасла"], ikSnN: "Профессор Снегг", ikTogri: ["Хм. Верно.", "Продолжайте.", "Так."],
          ikSnB: ["Это не зелье, это катастрофа. Заново.", "Прискорбно. Вы и рецепт прочесть не способны?", "Удовлетворительно. Никто не отравится — уже достижение.", "Неплохо. От вас я этого не ожидал.", "Превосходно. Я нечасто произношу это слово."],
          ikOk: "Зелье готово. Профессор Снегг… ничего не сказал. Это похвала.", ikStep: function (a, b) { return a + " / " + b; } },
    en: { kick: "Hogwarts", ttl: "Classes", tile: "Classes", tileNew: function (n) { return n + " tasks waiting today"; }, tileDone: "Lessons and contests",
          sum: function (a, b) { return a + " / " + b + " lessons completed"; }, sumL: "lessons completed", note: "Lessons are practice — as many as you like. Points are won in Contests.",
          pts: function (n) { return "+" + n + " points"; }, done: "Done", soon: "Coming soon", go: "Enter class", again: "Practise",
          of: function (a, b) { return a + " / " + b + " lessons"; }, lessons: "Lessons", lessonsS: "Practice: no points, do as many as you like. Points are won in Contests.",
          blTile: "Contests", blTileNew: function (n) { return n + " contests waiting today"; }, blTileDone: "You took part in all of today's",
          blHomeS: "This is where points are won. A new task every day — the same for everyone; the fastest with no mistakes get points tomorrow.",
          chessT: "Wizard's Chess", chessS: "Play a live opponent · +10 points for a win", tileProg: function (a, b) { return a + " / " + b + " lessons completed"; },
          locked: "Finish the previous lesson first", passed: function (n) { return "Lesson " + n + " completed"; }, again2: "You had completed this lesson before — good practice.",
          next: "Next lesson", toList: "Lesson list", allDone: "All lessons completed",
          dailyT: "Daily question", dailyNew: "Today's question is waiting", dailyDone: "You answered today's question",
          bellCard: "Today's contest", bellIn: "Enter the contest", tarixItem: function (n) { return n + " questions"; },
          trQ: function (a, b) { return "Question " + a + " / " + b; }, trRes: function (a, b) { return a + " of " + b + " correct"; },
          trFail: function (n, j) { return n >= j ? "To move on, you need to answer every question correctly." : "You need at least " + n + " correct answers to pass."; }, retry: "Try again", loadQ: "Opening the questions…",
          lvl: function (n) { return "Lesson " + n; }, lvlDone: function (n) { return n + " lessons completed"; },
          bell: "Contest", bellS: "Points are won here: one task a day — the same for everyone. The fastest with no mistakes get points tomorrow.",
          bellOf: function (f) { return f + " contest"; }, bellNone: "You have not taken part yet", bellGo: "Start", bellNo: "No attempts left today",
          tries: function (n) { return n + " attempts left"; }, place: function (n, j) { return "Place " + n + " of " + j; },
          prizes: function (a, b, c, d) { return "1st +" + a + " · 2nd +" + b + " · 3rd +" + c + " · 4th–10th +" + d + " points"; },
          rule: function (s) { return "The clock starts when you press Start. Each mistake adds " + s + " seconds. Your best attempt counts."; },
          topT: "Today's table", topNone: "Nobody has taken part yet — be the first!", yest: "Yesterday's winners",
          yestMe: function (n, p) { return "Yesterday you were " + n + (p ? " · +" + p + " points" : ""); }, sec: function (ms) { return dqSon((ms / 1000).toFixed(1)) + " s"; },
          leftT: function (h, m) { return "Ends in " + (h ? h + " h " : "") + m + " min"; }, ptsW: "points", meK: "Your result", meBest: "Your best result",
          you: "you", resT: function (t) { return "Your result: " + t; }, resBest: function (t) { return "Your best: " + t; }, saqlandi: "Your result was saved",
          bellBack: "Back to the table", timer: "The clock is running",
          today: "Today's topic", back: "Back to classes", got: function (n) { return "+" + n + " points for your house"; },
          practice: "This class is already done today — practice gives no points.", fail: "That didn't work, please try again shortly",
          afStep: function (a, b) { return "Attempt " + a + " / " + b; },
          afR: ["Trace along the line", "The line is faint — careful", "Now from memory"],
          afStart: "Start from the glowing dot", afNoaniq: function (n) { return "The spell came out sloppy — " + n + "% accuracy. A record needs at least 60%."; }, afJarima: function (n, s) { return "Accuracy " + n + "% — penalty +" + s + " s"; }, afOff: "The wand went astray — again", afShort: "Finish the whole movement",
          afOk: ["Good! Once more.", "Excellent! Now from memory.", "Bravo! The charm is learnt."], afShow: "Show the line",
          afBaho: ["Troll", "Poor", "Acceptable", "Exceeds Expectations", "Outstanding"], afBahoT: "Grade", natT: "Result", trTog: "correct answers", afAcc: function (p) { return "Accuracy " + p + "%"; }, afVaqt: function (a, b) { return "In time " + a + " / " + b; },
          afLow: "You need at least “Acceptable” to move on.",
          afNth: function (a, b) { return "Spell " + a + " / " + b; }, afVazT: "Which spell do you need?", afVazK: "Situation", afZanK: "Spell chain", afVazNo: "That spell won't help",
          afFlN: "Professor Flitwick",
          afFl: { a: ["Splendid, very precise!", "Bravo! Lovely wrist movement.", "Excellent! Just like the textbook."],
                  b: ["Not bad. Keep your wrist looser.", "Passable, but stay close to the line.", "That will do. A little more care!"],
                  c: ["Quicker — the candle won't wait!", "Correct, but far too slow."] },
          afFlB: ["Even the wand is offended. Again!", "More practice needed. Try once more.", "Acceptable. Practice will make it better.", "Very good! A little more and it's Outstanding.", "Outstanding! Your house can be proud of you."], afPuf: "The spell fizzled…", afKech: "the candle went out",
          ikRec: "Recipe", ikRecS: "Memorise the order of the ingredients — then the recipe closes.", ikGo: "Ready",
          ikCook: "Add the ingredients to the cauldron in order", ikErr: function (a, b) { return "Mistakes: " + a + " / " + b; },
          ikBad: ["Wrong. Pay attention!", "Wrong again. The cauldron is boiling over…"], ikBoom: "The potion is ruined. Read the recipe again.",
          hmStep: function (a, b) { return "Danger " + a + " / " + b; }, hmGo: "Begin", hmNew: "A new danger. Remember which spell helps.",
          hmOld: "No new dangers. Now there are more of them, and they are faster.", hmHint: "Pick the right defence", hmOk: ["Excellent!", "Very good!", "Exactly!"],
          hmBad: "That won't help!", hmLate: "Too late!", hmLpN: "Professor Lupin", hmStat: function (w, l) { return "Mistakes: " + w + " · Too late: " + l; },
          hmLpB: ["Never mind. Eat some chocolate and try again.", "You are not ready yet, but this can be learnt. Once more.", "Acceptable. You kept your head in the face of danger.", "Very good! You are getting quicker.", "Outstanding! I rarely see a defence like that."],
          ucStep: function (a, b) { return "Hoop " + a + " / " + b; }, ucGo: "Take off!", ucHint: "Slide your finger left and right",
          ucMz: { tun: "Night flight: the hoops shine in the moonlight", boron: "Storm: the wind pushes your broom — fight it", qish: "Winter flight: the broom slides — turn early" },
          ucMzI: { tun: "From today we fly at night over the castle! The moon and stars light the way and the hoops shine in the moonlight.", boron: "A storm has started — but a real flyer doesn't choose the weather. The wind pushes your broom sideways: fight it with your finger. The arrow at the top shows where the wind blows.", qish: "Winter is here! In the frosty air the broom slides — it turns a little late. Turn towards the hoop early." },
          ucIntro: ["Steer the broom left and right with your finger and fly through the golden hoops. The closer to the CENTRE of a hoop you pass, the faster your broom goes.", "There are Bludgers on the pitch today. Don't hit them — three knocks and the lesson is over.", "The Golden Snitch will fly past too. Catch it and your grade goes up.", "Mount your broom! The hoops get narrower and the pace quicker."],
          ucOk: ["Good!", "That's it!", "Splendid!"], ucAniq: ["Through the edge — little speed gained", "Good! Aim closer to the centre", "Dead centre — speeding up!"], ucSnT: "Snitch caught — big boost!", pgSanoq: function (n) { return "Get ready…"; }, pgUch: "Go!", pgNaz: function (q) { return q + " to checkpoint"; }, pgOtdi: "checkpoint passed",
          pgOxir: function (q) { return q > 0 ? "YOU ARE LAST · " + q : "YOU ARE LAST"; }, pgNazT: "CHECKPOINT", pgHalqa: function (n) { return n + " hoops"; }, ucMiss: "Missed the hoop!", ucHit: "Bludger! Watch out!", ucSn: "Snitch caught!", ucXcN: "Madam Hooch",
          ucStat: function (a, b, z, sn) { return "Hoops: " + a + " / " + b + " · Knocks: " + z + (sn ? " · Snitch" : ""); },
          ucXcB: ["Off the broom. We'll practise on the ground first.", "Too soon. Eyes on the hoops, not the sky!", "Acceptable. The broom is starting to listen to you.", "Good flying! A steady hand.", "Outstanding! You'd make a fine Seeker."],
          mxStep: function (a, b) { return "Pair " + a + " / " + b; }, mxGo: "Begin", mxHint: "Match each creature with its food", mxPeek: "Memorise the cards…",
          mxNew: "A new creature. Remember what it eats.", mxOld: "No new creatures — more cards now.", mxOk: function (c, f) { return c + " — " + f + ". Well done!"; },
          mxBad: "No, that's not its food.", mxBir: "Those are the same kind of card — find the creature its food.", mxXgN: "Hagrid",
          mxStat: function (m, k) { return "Wrong pairs: " + m + " · " + (k ? "The candle went out" : "In time"); },
          mxXgB: ["The creatures went hungry. Never mind, have another go.", "Still mixing them up. Take your time, try again.", "Not bad! Nobody got bitten — a good start.", "Brilliant! The creatures have taken to you.", "Blimey! You'll make a proper creature expert."],
          qrT: "Menagerie", qrSum: function (a, b) { return a + " / " + b + " creatures"; }, qrGal: function (n) { return n + " Galleons"; },
          qrTip: "Creatures come from lessons: one for every three lessons. Feed each once a day and it grows. Once grown, each one brings its own benefit.",
          qrSt: ["Baby", "Youngster", "Adult"], qrNext: function (n, st) { return n + " more feedings to " + st.toLowerCase(); }, qrGift: function (n) { return n + " feedings until a gift"; },
          qrFood: function (nom, n) { return nom + ": " + n + " portions"; }, qrFeed: "Feed", qrFed: "Fed today", qrBuy: function (g, n) { return "Food · " + g + " Galleon (" + n + ")"; },
          qrAsk: function (yem, g, n, bor) { return "Buy food?\n\n“" + yem + "” — " + n + " portions for " + g + " Galleon. You have " + bor + " Galleons."; },
          qrPoor: "Not enough Galleons. Galleons are paid at the end of each week for your House Cup points.", qrLock: function (n) { return "After lesson " + n; }, qrRare: "Finish 1st–3rd at the end of a day in the Care of Magical Creatures contest",
          qrGrew: function (nom, st) { return nom + " has grown — now " + st.toLowerCase() + "!"; }, qrGot: function (nom, n) { return nom + " brought you " + n + " Galleon" + (n > 1 ? "s" : "") + "!"; },
          qrGotF: function (nom, n) { return nom + " brought " + n + " portions of food for your other creatures!"; }, qrFy: "Benefit", qrFyK: "When grown", qrYum: function (nom) { return nom + " is full."; },
          qrOpenS: function (n) { return n ? n + " creatures are waiting for you" : "Your first creature arrives after lesson 3"; }, qrNew: function (nom) { return "A new creature: " + nom + "! It is waiting in your menagerie."; }, qrGo: "To the menagerie",
          ylStep: function (a, b) { return "Question " + a + " / " + b; }, ylGo: "Begin", ylHint: "Find this same constellation — it has been turned", ylNam: "Sample",
          ylI: ["The sample constellation is at the top. Find exactly that one among the shapes below — it has been turned round.", "Careful now: some shapes are the mirror image of the constellation — those are wrong.", "Six options, and in some a single star has been moved. Look closely."],
          ylOk: ["Correct!", "That's the one!", "A sharp eye!"], ylBad: "No, that's a different shape.", ylLate: "Time's up.", ylSnN: "Professor Sinistra", ylStat: function (a, b) { return "Correct: " + a + " / " + b; },
          ylB: ["The sky is still a stranger to you. Look again.", "You are mixing up the stars. Try once more.", "Acceptable. The sky map is starting to stick.", "Very good! You have a sharp eye.", "Outstanding! The stars obey you."],
          osStep: function (a, b) { return "Care " + a + " / " + b; }, osGo: "To the greenhouse", osHint: "Pick a tool, then tap the plant that needs it",
          osI: ["Each plant shows what it needs. Pick that tool below and tap the plant. If the bar runs out first, the plant wilts.", "A new tool has been added. Keep an eye on several plants at once.", "More plants now, and fussier ones. Watch them all."],
          osAs: ["Water", "Light", "Shears", "Fertiliser"], osOk: ["Good!", "Well done!", "That's it!"], osBad: "That's not what it needs!", osWilt: "The plant has wilted!", osSpN: "Professor Sprout",
          osStat: function (a, b, x2) { return "Care: " + a + " / " + b + " · Wrong tool: " + x2; },
          osB: ["The greenhouse is a wreck. Gloves on, and start again.", "The plants are cross with you. Try once more.", "Acceptable. The plants are alive — a good start.", "Very good! You have green fingers.", "Outstanding! Even the Mandrakes listen to you."],
          tfStep: function (a, b) { return "Question " + a + " / " + b; }, tfGo: "Begin", tfHint: "How did the spell change the first object? Do the same to the second",
          tfI: ["The top row shows how the spell changed one object. Work out the rule and pick what the same spell turns the second object into.", "Now the spell changes TWO things at once — size and number, for example.", "Three changes at once and six options. Check each feature separately: kind, number, size, turn, glow."],
          tfOk: ["Correct!", "Exactly!", "You found the rule!"], tfBad: "No.", tfLate: "Time's up.", tfMgN: "Professor McGonagall",
          tfStat: function (a, b) { return "Correct: " + a + " / " + b; },
          tfB: ["That is not Transfiguration, that is chance. Again.", "You are not seeing the rule. Concentrate and try once more.", "Acceptable. You are beginning to find the rule.", "Good work. Your thinking is orderly.", "Outstanding. I rarely meet such clear reasoning."],
          qobT: "Abilities", qobK: "My level", qobS: "Each subject trains a different ability. Your level comes from the lessons you have passed and your grades.",
          qobBtn: "My abilities", qobBtnS: "Your level in eight areas", qobUn: ["Beginner", "Apprentice", "Skilled", "Master", "Great wizard"],
          qobZaif: function (nom) { return "Most room to grow: " + nom; }, qobGo: function (fan) { return "Go to " + fan; }, qobEsl: "Other wizards can see your abilities in your profile.",
          rekTileS: "Who gets furthest without a mistake", rekHomeS: "Pick a subject. This is about endurance, not speed: the game ends on your first mistake. At the end of each day the top three in every subject earn points.", rekPrize: function (p) { return "Every midnight the record holders earn points: 1st +" + p[0] + ", 2nd +" + p[1] + ", 3rd +" + p[2] + "."; }, fnBell: "Today's contest", fnRek: "Record", navHome: "Home", navMen: "Me", navChat: "Chat", pmQrS: function (n) { return n ? n + " creatures" : "Earned in Care of Magical Creatures"; },
          rekTag: "Who gets furthest without a mistake?", rekQ1: "The game ends on your first mistake", rekQ2: "Your best result stays on the table. On a tie, whoever reached it last ranks higher",
          rekPzT: "Daily prize · every day at midnight",
          bhKut: "points expected today", bhQat: "entered", bhVaqt: function (s, d) { return s + " h " + d + " min left"; },
          bhYana: function (n, m) { return n + " more contests waiting — up to +" + m + " each"; }, bhHamma: "You entered every contest today",
          bhYaqin: function (fan, n) { return fan + ": " + n + " places from points"; }, bhGacha: "up to", bhHozir: "so far",
          bhKecha: function (n) { return "Yesterday you won +" + n + " points in contests"; },
          rhTush: function (fan, a, b) { return fan + ": you dropped from place " + a + " to " + b; }, rhTushYana: function (n) { return " (and " + n + " more)"; },
          rhKun: "points every day", rhFan: "subjects with your record", rhYoq: "You are not in a top three yet — get into one and earn points every day",
          rhYaqin: function (fan, orin, n, bir) { return fan + ": " + n + " " + bir + " to place " + orin; }, rhOrin: " place", rhZor: "You are first in every subject!",
          rekT: "Record", rekSec: "Records", rekRule: "This is about endurance, not speed: who gets furthest without a mistake. The game ends on your first mistake. The table is permanent: your best result stays on it.",
          rekWeek: "Your place", rekAll: "Your record", rekGo: "Begin", rekTop: "Record holders", rekEmpty: "Nobody has tried yet. Be the first!",
          rekRes: "Result", rekNew: "New record!", rekOld: function (n) { return "Your record: " + n; }, rekAgain: "Try again", rekBack: "Records table",
          rekCard: function (a) { return a ? "Your record: " + a : "Not tried yet"; }, rekPlace: function (p, n) { return "of " + n; },
          ikImt: "Exam", ikYop: function (n) { return "The recipe closes in " + n + " s"; }, ikXato: function (n) { return "Mistakes: " + n; },
          ikVaqt: ["In time", "The candle went out"], ikSnN: "Professor Snape", ikTogri: ["Hm. Correct.", "Continue.", "Indeed."],
          ikSnB: ["That is not a potion, it is a disaster. Again.", "Pitiful. Can you not even read a recipe?", "Acceptable. Nobody will be poisoned — an achievement in itself.", "Not bad. I did not expect that from you.", "Outstanding. I do not say that word often."],
          ikOk: "The potion is ready. Professor Snape… said nothing. That is praise.", ikStep: function (a, b) { return a + " / " + b; } }
  };

  var drData = null, drQayt = false, drBusy = false;

  /* YANGI KO'RINISH (dq*): «davom etish», fan yo'li (boblar), yuklanish/xato holatlari. Matnlar shu yerda, uch tilda. */
  var DQ_TX = {
    uz: { bosh: function (n) { return n + "-darsni boshlash"; }, tez: function (n) { return n + "-dars"; }, fanlar: "To'qqiz fan", topsh: "Bugungi topshiriq",
          qat: "Qatnashgansiz", bob: function (a, b) { return a + "–" + b + "-darslar"; }, xato: "Ma'lumot kelmadi. Internetni tekshirib, qayta urinib ko'ring.",
          hisob: "Natijangiz hisoblanmoqda…", saqXato: "Natija saqlanmadi. Internetni tekshirib, qayta yuboring.", saqVaqt: "Shoshiling: kutilgan vaqt natijangizga qo'shilishi mumkin.", saqla: "Natijani saqlash", yana: function (n) { return "Yana urinish · " + n + " ta qoldi"; },
          kutB: function (n) { return "Hozircha +" + n + " ball"; }, kutY: "Birinchi o'ntalik ball oladi", rek: "Endi rekord o'rnating", yangi: "Yangi:", bugun: "Mavzu:",
          tanla: "Vaziyatni o'qing va mos afsunni tanlang" },
    ru: { bosh: function (n) { return "Начать урок " + n; }, tez: function (n) { return "Урок " + n; }, fanlar: "Девять предметов", topsh: "Задание дня",
          qat: "Вы участвовали", bob: function (a, b) { return "Уроки " + a + "–" + b; }, xato: "Данные не пришли. Проверьте интернет и попробуйте ещё раз.",
          hisob: "Считаем ваш результат…", saqXato: "Результат не сохранён. Проверьте интернет и отправьте снова.", saqVaqt: "Поторопитесь: время ожидания может добавиться к результату.", saqla: "Сохранить результат", yana: function (n) { return "Ещё попытка · осталось " + n; },
          kutB: function (n) { return "Пока +" + n + " " + dqBall(n); }, kutY: "Очки получает первая десятка", rek: "Теперь поставьте рекорд", yangi: "Новое:", bugun: "Тема:",
          tanla: "Прочитайте ситуацию и выберите заклинание" },
    en: { bosh: function (n) { return "Start lesson " + n; }, tez: function (n) { return "Lesson " + n; }, fanlar: "Nine subjects", topsh: "Today's task",
          qat: "Already entered", bob: function (a, b) { return "Lessons " + a + "–" + b; }, xato: "Nothing came back. Check your connection and try again.",
          hisob: "Working out your result…", saqXato: "Your result was not saved. Check your connection and send it again.", saqVaqt: "Be quick: the waiting time may be added to your result.", saqla: "Save the result", yana: function (n) { return "Try again · " + n + " left"; },
          kutB: function (n) { return "+" + n + " " + dqBall(n) + " so far"; }, kutY: "The top ten earn points", rek: "Now set a record", yangi: "New:", bugun: "Topic:",
          tanla: "Read the situation and pick the right spell" }
  };
  // «ball» so'zi songa mos: 1 очко, 2 очка, 5 очков
  function dqBall(n) { return lang === "ru" ? (n % 10 === 1 && n % 100 !== 11 ? "очко" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 > 20) ? "очка" : "очков") : lang === "en" ? (n === 1 ? "point" : "points") : "ball"; }
  function dqX() { return DQ_TX[lang] || DQ_TX.uz; }
  // Kasr son: o'zbek va rus tilida vergul (60,4), ingliz tilida nuqta (60.4)
  function dqSon(n) { return lang === "en" ? String(n) : String(n).replace(".", ","); }
  // Fan yo'lining boblari: har bobda nechta dars va unda nima o'zgaradi (qoidalar - har o'yinning Plan funksiyasida)
  var DQ_BOB = {
    tarix: { n: 12, t: [] },
    afsun: { n: 12, t: [["Birinchi o'n ikki afsun", "Первые двенадцать заклинаний", "The first twelve spells"], ["Yana o'n ikki afsun", "Ещё двенадцать заклинаний", "Twelve more spells"], ["Vaziyatga mos afsunni o'zingiz tanlaysiz", "Нужное заклинание выбираете сами", "You choose the right spell"], ["Uch afsun ketma-ket, bitta sham", "Три заклинания подряд, одна свеча", "Three spells in a row, one candle"]] },
    iksir: { n: 12, t: [["Retsept xohlagancha ochiq turadi", "Рецепт открыт сколько нужно", "The recipe stays open"], ["Masalliq ko'proq, xatoga joy kam", "Больше ингредиентов, меньше права на ошибку", "More ingredients, fewer mistakes allowed"], ["Imtihon: retsept o'zi yopiladi", "Экзамен: рецепт закрывается сам", "Exam: the recipe closes by itself"]] },
    himoya: { n: 12, t: [["Xavflar bilan tanishuv", "Знакомство с опасностями", "Meeting the dangers"], ["Xavflar tezroq yaqinlashadi", "Опасности приближаются быстрее", "Dangers close in faster"], ["Oltita afsundan birini tanlash", "Выбор из шести заклинаний", "Choose from six spells"]] },
    uchish: { n: 9, t: [["Kviddich maydoni", "Поле для квиддича", "Quidditch pitch"], ["Tungi parvoz", "Ночной полёт", "Night flight"], ["Bo'ron va shamol", "Буря и ветер", "Storm and wind"], ["Qishki parvoz", "Зимний полёт", "Winter flight"]] },
    maxluq: { n: 12, t: [["Maxluqlar bilan tanishuv", "Знакомство с существами", "Meeting the creatures"], ["Oltita juftlik", "Шесть пар", "Six pairs"], ["Sakkiz juftlik, kartalar ko'rsatilmaydi", "Восемь пар, карты не показывают", "Eight pairs, no peeking"]] },
    astro: { n: 12, t: [["Burilgan turkumlar", "Повёрнутые созвездия", "Turned constellations"], ["Ko'zgudagi akslar aralashadi", "Добавляются зеркальные отражения", "Mirror images join in"], ["Oltita variant, siljigan yulduzlar", "Шесть вариантов, сдвинутые звёзды", "Six options, shifted stars"]] },
    osimlik: { n: 12, t: [["Asboblar bilan tanishuv", "Знакомство с инструментами", "Meeting the tools"], ["To'rt asbob, olti tuvak", "Четыре инструмента, шесть горшков", "Four tools, six pots"], ["Eng talabchan o'simliklar", "Самые требовательные растения", "The most demanding plants"]] },
    trans: { n: 12, t: [["Bitta o'zgarish", "Одно изменение", "One change"], ["Ikki o'zgarish birdan", "Два изменения сразу", "Two changes at once"], ["Uch o'zgarish birdan", "Три изменения сразу", "Three changes at once"]] }
  };
  function dqBobT(fan, k) { var t = DQ_BOB[fan] && DQ_BOB[fan].t[k]; return t ? t[lang === "ru" ? 1 : lang === "en" ? 2 : 0] : ""; }
  // Navbatdagi darsda nima bo'lishi (tugma ustidagi bir qator)
  function dqMavzu(fan, n) {
    var y = dqX();
    if (fan === "afsun" && n <= AF_TARTIB.length) { return y.bugun + " " + drItemName("afsun", AF_TARTIB[n - 1]); }
    if (fan === "iksir") { return y.bugun + " " + drItemName("iksir", IK_TARTIB[(n - 1) % IK_TARTIB.length]); }
    if (fan === "himoya") { var h = hmPlan(n).yangi; if (h.length) { return y.yangi + " " + h.map(function (k) { return hmTx(k)[0]; }).join(", "); } }
    return dqBobT(fan, Math.floor((n - 1) / ((DQ_BOB[fan] || {}).n || 12)));
  }
  // Oxirgi ochilgan fan shu qurilmada eslanadi - ro'yxat tepasidagi «Davom ettirish» uchun
  function dqOxirgi() {
    var id = "", eng = null;
    try { id = window.localStorage.getItem(TK("hp_dq_fan")) || ""; } catch (e) {}
    var ochiq = function (f) { var st = f.on && drData && drData[f.id]; return st && st.level < st.total ? st : null; };
    var f = drFan(id);
    if (f && ochiq(f)) { return f; }
    DR_FANLAR.forEach(function (q) { var st = ochiq(q); if (st && (!eng || st.level > drData[eng.id].level)) { eng = q; } });
    return eng && drData[eng.id].level ? eng : (drFan("afsun") && ochiq(drFan("afsun")) ? drFan("afsun") : eng);
  }
  // Yuklanmoqda (joyini egallagan xira shakllar) yoki xato (qayta urinish tugmasi bilan)
  function dqHolat(box, xato, qayta, soni) {
    box.innerHTML = "";
    if (xato) {
      var e = drEl("div", "dq-xato"), b = drEl("button", "dr-btn ikkinchi", drX().retry);
      e.appendChild(drEl("p", "", dqX().xato)); b.type = "button"; b.addEventListener("click", qayta); e.appendChild(b); box.appendChild(e);
      return;
    }
    for (var i = 0; i < (soni || 6); i++) { var q = drEl("div", "dq-skel"); q.setAttribute("aria-hidden", "true"); q.appendChild(drEl("i")); q.appendChild(drEl("span")); box.appendChild(q); }
  }
  function dqSvg(yol, cls) { return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="' + yol + '"/></svg>'; }
  var DQ_PLAY = "M8 5.2v13.600c0 .8.900 1.300 1.600.800l10.300-6.800c.6-.4.6-1.200 0-1.600L9.600 4.400C8.900 3.900 8 4.400 8 5.200z", DQ_OQ = "M9.300 5.300a1 1 0 0 1 1.400 0l6 6a1 1 0 0 1 0 1.400l-6 6a1 1 0 0 1-1.400-1.400L14.600 12 9.300 6.700a1 1 0 0 1 0-1.400z",
      DQ_BELGI = "M9.600 18.300 3.700 12.400l1.800-1.800 4.100 4.100L18.500 5.800l1.800 1.800z", DQ_QULF = "M7 10V7.500a5 5 0 0 1 10 0V10h.5A1.500 1.500 0 0 1 19 11.500v7a1.500 1.500 0 0 1-1.500 1.500h-11A1.500 1.500 0 0 1 5 18.500v-7A1.500 1.500 0 0 1 6.500 10zm2 0h6V7.500a3 3 0 0 0-6 0z",
      DQ_YULDUZ = "M12 2.600l2.800 6 6.600.800-4.900 4.500 1.300 6.500L12 17.200l-5.800 3.200 1.300-6.500L2.600 9.400l6.600-.800z";
  // Fan medalyoni: rasm va uning atrofida to'lib boradigan halqa (ulush 0..1; null - halqasiz)
  function dqMedal(f, ulush, cls) {
    var im = drEl("span", "dq-md " + (cls || "")), img = document.createElement("img"), a = 2 * Math.PI * 47;
    img.alt = ""; img.src = drImg(f.id);
    img.onerror = function () { img.remove(); im.appendChild(drEl("b", "", f.nom[lang].charAt(0))); };
    if (ulush !== null && ulush !== undefined) {
      im.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47" class="a"/>' + (ulush > 0 ? '<circle cx="50" cy="50" r="47" class="b" style="stroke-dasharray:' + (a * Math.min(1, ulush)).toFixed(1) + " " + a.toFixed(1) + '"/>' : "") + "</svg>";
    }
    im.appendChild(img);
    return im;
  }

  function drX() { return DR_TX[lang] || DR_TX.uz; }
  function drInit() { try { return (tg && tg.initData) || ""; } catch (e) { return ""; } }
  /* TURNIR G'OLIBLARI KARTASI (egasi, 2026-10-12: o'quvchilar so'radi - g'oliblar hafta davomida turnir sahifasida tursin, o'rni va bali bilan).
     To'rt turnir sahifasida bir xil: poyga, shaxmat, viktorina, duel. ch = server javobidagi `champs`: {n, ts, top: [{uid, name, house, place, points, me}]} */
  var GL_T = {
    uz: { t: "So'nggi g'oliblar", n: function (n) { return n + " ishtirokchi"; }, ball: function (p) { return "+" + p + " ball"; }, siz: "siz" },
    ru: { t: "Прошлые победители", n: function (n) { return "участников: " + n; }, ball: function (p) { return "+" + p + " очк."; }, siz: "вы" },
    en: { t: "Last winners", n: function (n) { return n + " players"; }, ball: function (p) { return "+" + p + " pts"; }, siz: "you" }
  };
  function golibKarta(ch) {
    if (!ch || !ch.top || !ch.top.length) { return null; }
    var t = GL_T[lang] || GL_T.uz, box = drEl("div", "gl-k"), sana = new Date(((ch.ts || 0) + 5 * 3600) * 1000), son = function (p) { return p.points > 0 ? t.ball(p.points) : ""; };
    var kun = sana.getUTCDate(), oy = sana.getUTCMonth() + 1;
    box.appendChild(tpSek(t.t, (ch.ts ? (kun < 10 ? "0" : "") + kun + "." + (oy < 10 ? "0" : "") + oy + " · " : "") + t.n(ch.n || 0)));
    // shohsupa: birinchi uchlik; uchinchi o'rin ikki kishi bo'lsa (yarim finalda yutqazganlar) - ikkinchisi ostida qator bo'lib
    var sh = tpShohsupa(ch.top, son);
    box.appendChild(sh);
    sh.qoldi.forEach(function (p) {
      var row = drEl("div", "bl-row" + (p.me ? " me" : "")), c2 = drEl("span", "bl-cr"), im = cupCrestImg(p.house, 22);
      row.appendChild(drEl("i", "o" + p.place, String(p.place)));
      if (im) { c2.appendChild(im); }
      row.appendChild(c2);
      row.appendChild(drEl("b", "", p.name + (p.me ? " (" + t.siz + ")" : "")));
      row.appendChild(drEl("em", "", son(p)));
      box.appendChild(odamLink(row, p));
    });
    return box;
  }
  /* DO'STNI TELEGRAM CHATIDAN CHAQIRISH (egasi, 2026-10-14; shaxmatdagi qolip): kind - "duel" | "tosh", id - ochiq taklif.
     Server tayyor karta beradi (/api/taklif) - WebApp.shareMessage chat tanlatadi; eski Telegramda inline so'rov yoki havola ulashish. */
  var API_TAKLIF = "https://bot.tizimshunos.uz/api/taklif";
  function tgTaklif(kind, id) {
    var inline = function () {
      try {
        if (tg && tg.switchInlineQuery && tg.isVersionAtLeast && tg.isVersionAtLeast("6.7")) { tg.switchInlineQuery(kind + "_" + id, ["users", "groups"]); return; }
      } catch (e) {}
      var url = "https://t.me/" + BOT + "/catalog?startapp=" + kind + "_" + id;
      if (tg && tg.openTelegramLink) { tg.openTelegramLink("https://t.me/share/url?url=" + encodeURIComponent(url)); } else { window.prompt("", url); }
    };
    if (MS_LOCAL) { showToast("Telegram: " + kind + "_" + id); return; }
    var can = false;
    try { can = !!(tg && tg.shareMessage && tg.isVersionAtLeast && tg.isVersionAtLeast("8.0")); } catch (e) {}
    if (!can || !window.fetch) { inline(); return; }
    window.fetch(API_TAKLIF, { method: "POST", headers: { "Content-Type": "application/json", "X-Telegram-Init-Data": drInit() },
      body: JSON.stringify({ kind: kind, id: id, lang: lang }) })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (res && res.ok && res.id) { try { tg.shareMessage(res.id, function () {}); return; } catch (e) {} }
        inline();
      })["catch"](inline);
  }
  function golibQoy(id, ch) {
    var el = $(id);
    if (!el) { return; }
    el.innerHTML = "";
    var k = golibKarta(ch);
    if (k) { el.appendChild(k); }
  }
  function drFan(id) { for (var i = 0; i < DR_FANLAR.length; i++) { if (DR_FANLAR[i].id === id) { return DR_FANLAR[i]; } } return null; }
  function drEl(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) { el.className = cls; }
    if (text != null) { el.textContent = text; }
    return el;
  }
  function drImg(id) { return IMG_DIR + "dars/" + id + ".webp"; }

  // Mahalliy ko'rikda server yo'q - namuna
  var drLocalLvl = { tarix: 2, afsun: 40, iksir: 30, himoya: 26, uchish: 8, maxluq: 14, astro: 26, osimlik: 14, trans: 20 }, drLocalBest = {}, drLocalRek = { afsun: 14, himoya: 6 };
  function drSample(body) {
    body = body || {};
    var res = { ok: true };
    if (body.quiz) {
      res.level = body.quiz; res.need = 8;
      res.questions = [1, 2, 3, 4, 5, 6, 7, 8].map(function (i) {
        return { q: "Namuna savol " + i + ": Xogvartsda nechta fakultet bor?", a: ["Oltita", "Uchta", "To'rtta", "Beshta"], c: 2 };
      });
      return res;
    }
    if (body.quiz_rek) {
      res.questions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (i) { return { q: "Rekord savoli " + i + ": Xogvartsda nechta fakultet bor?", a: ["Oltita", "Uchta", "To'rtta", "Beshta"], c: 2 }; });
      return res;
    }
    if (body.record || body.records) {
      if (body.record) { drLocalRek[body.record] = Math.max(drLocalRek[body.record] || 0, body.score || 0); }
      res.records = {};
      DR_FANLAR.forEach(function (f) {
        var m = drLocalRek[f.id] || 0, top = [{ uid: 11, name: "Germiona", house: "gryffindor", score: 31 }, { uid: 12, name: "Luna", house: "ravenclaw", score: 22 }, { uid: 13, name: "Sedrik", house: "hufflepuff", score: 9 }];
        if (m) { top.push({ uid: 1, name: "Siz", house: "gryffindor", score: m, me: true }); }
        top.sort(function (p, q) { return q.score - p.score; });
        res.records[f.id] = { week: m, all: m, n: top.length, place: m ? top.findIndex(function (t) { return t.me; }) + 1 : null, top: f.id === "trans" ? [] : top };
      });
      return res;
    }
    if (body.done) {
      res["new"] = body.level === drLocalLvl[body.done] + 1;
      if (res["new"]) { drLocalLvl[body.done] = body.level; }
      res.pts = 0;
    }
    if (body.start === "tarix") {
      res.questions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (i) { return { q: "Bellashuv savoli " + i + ": Garrining boyo'g'lisi nomi?", a: ["Errol", "Xedvig", "Skabbers", "Bakbik"] }; });
    }
    if (body.finish) {
      res.ms = 5200 + Math.round(Math.random() * 3000) + (body.xato || 0) * 3000;
      if (body.finish === "tarix") { res.wrong = 1; res.ms += 3000; }
      drLocalBest[body.finish] = Math.min(drLocalBest[body.finish] || 1e9, res.ms);
      res.best = drLocalBest[body.finish];
    }
    var bell = function (id, item) {
      var top = [{ uid: 11, name: "Germiona", house: "gryffindor", ms: 4300 }, { uid: 12, name: "Luna", house: "ravenclaw", ms: 5100 },
                 { uid: 13, name: "Sedrik", house: "hufflepuff", ms: 6900 }, { uid: 14, name: "Drako", house: "slytherin", ms: 8400 }];
      if (drLocalBest[id]) { top.push({ uid: 1, name: "Siz", house: "gryffindor", ms: drLocalBest[id], me: true }); }
      top.sort(function (p, q) { return p.ms - q.ms; });
      var orin = null;
      top.forEach(function (t, i) { if (t.me) { orin = i + 1; } });
      return { item: item, top: top, n: top.length, place: orin, ms: drLocalBest[id] || null, tries: drLocalBest[id] ? 1 : 0, max: 3,
               prizes: { top: [5, 3, 2], ten: 1 },
               yesterday: { top: top.slice(0, 3), n: 9, place: 4, pts: 3 } };
    };
    res.lessons = {
      tarix: { level: drLocalLvl.tarix, total: 46, contest: bell("tarix", "10") },
      afsun: { level: drLocalLvl.afsun, total: 48, contest: bell("afsun", "lumos") },
      iksir: { level: drLocalLvl.iksir, total: 36, contest: bell("iksir", "boils") },
      himoya: { level: drLocalLvl.himoya, total: 36, contest: bell("himoya", "dementor") },
      uchish: { level: drLocalLvl.uchish, total: 36, contest: bell("uchish", "y3") },
      maxluq: { level: drLocalLvl.maxluq, total: 36, contest: bell("maxluq", "m2") },
      astro: { level: drLocalLvl.astro, total: 36, contest: bell("astro", "a4") },
      osimlik: { level: drLocalLvl.osimlik, total: 36, contest: bell("osimlik", "o5") },
      trans: { level: drLocalLvl.trans, total: 36, contest: bell("trans", "t7") } };
    res.shogirds = { himoya: { uid: 11, name: "Sedrik", house: "hufflepuff", ball: 52 }, iksir: { uid: 12, name: "Germiona", house: "gryffindor", ball: 45 } };
    return res;
  }

  function drPost(body, cb) {
    if (!window.fetch) { return; }
    hpPost(API_DARS, body)
      .then(function (r) { return r.json(); })
      .then(function (res) { kursOl(res); cb(res && (res.ok || res.error === "no_tries" || res.error === "not_started" || res.error === "locked") ? res : (MS_LOCAL ? drSample(body) : res)); })
      ["catch"](function () { cb(MS_LOCAL ? drSample(body) : null); });
  }

  /* KURSLAR (egasi, 2026-10-11): bo'limlar bosqichma-bosqich ochiladi (server: hpdars.kurs). Bu yerda faqat holat:
     drKurs - serverdan kelgan {n, lessons, bell, need2, need4}; oxirgi ko'rilgan kurs shu qurilmada (hp_kurs) eslanadi -
     kurs oshsa bosh sahifada tabrik chiqadi (kursKutmoqda). Holat hali kelmagan bo'lsa: eslangan kurs, u ham yo'q bo'lsa 4
     (eski o'quvchilarga qulf bir zum ham ko'rinmasin); yangi saralangan odamga saralash paytida 1 yozib qo'yiladi (kursBosh). */
  var drKurs = null, kursKutmoqda = 0, kursChizilgan = 0;
  function kursEsda() { try { return parseInt(localStorage.getItem(TK("hp_kurs")) || "0", 10) || 0; } catch (e) { return 0; } }
  function kursYoz(n) { try { localStorage.setItem(TK("hp_kurs"), String(n)); } catch (e) {} }
  function kursN() { return (drKurs && drKurs.n) || kursEsda() || 4; }
  // Profilda ism yonida kurs (egasi, 2026-10-31): hamma saralanganga, eski o'quvchilarga ham; direktorga yo'q
  function pmKursQoy() {
    var k = $("pm-kick"), el = $("pm-kurs"), n = (drKurs && drKurs.n) || kursEsda();
    if (!hasHouse() || cupMe().house === "direktor") { if (el) { el.remove(); } return; }
    if (!n) { drLoad(); return; }       // hali ma'lum emas: javob kelgach drApply qayta chaqiradi
    if (!el) { el = drEl("span", "", ""); el.id = "pm-kurs"; k.insertBefore(el, k.firstElementChild); }
    el.textContent = " · " + (KURS_TX[lang] || KURS_TX.uz).kurs(n);
  }
  function kursBosh() { drKurs = null; kursKutmoqda = 0; kursYoz(1); drAt = 0; }
  var drShogird = null;       // {fan: {uid, name, house, ball}} - dars javobidan
  function kursOl(res) {
    if (res && res.shogirds) { drShogird = res.shogirds; }
    if (!res || !res.kurs || !res.kurs.n) { return; }
    var esda = kursEsda();
    drKurs = res.kurs;
    if (esda && drKurs.n > esda) { kursKutmoqda = drKurs.n; }
    if (drKurs.n !== esda) { kursYoz(drKurs.n); }
  }

  function drApply(res) {
    if (!res || !res.ok) { return; }
    var oldin = drPending(), jami = String(drJami());
    drData = res.lessons || {};
    if (!$("scr-dars").classList.contains("hidden")) { drRender(); }
    if (!$("pm").classList.contains("hidden")) { try { pmKursQoy(); } catch (e) {} }
    // kurs o'zgargan bo'lsa bosh sahifa qayta chiziladi (bir marta: kursChizilgan renderHub da yangilanadi - halqa bo'lmaydi)
    if (kursN() !== kursChizilgan) { try { if (hubVisible()) { renderHub(); return; } } catch (e) {} }
    // Bosh sahifa FAQAT kartadagi son o'zgargan bo'lsa qayta chiziladi. DIQQAT (2026-10-07 xatosi): renderHub
    // drLoad ni chaqiradi - bu yerda shartsiz renderHub chaqirilsa cheksiz so'rov halqasi bo'ladi va ilova qotadi.
    if (drPending() !== oldin) { try { if (hubVisible()) { renderHub(); } } catch (e) {} }
    else if (String(drJami()) !== jami) { try { hubSoya(); } catch (e) {} }      // «N / M dars» yozuvi (son o'zgarsagina - halqa yo'q)
  }

  // Bosh sahifa har chizilganda chaqiriladi: so'rov eng ko'pi bilan 20 soniyada bir marta ketadi
  var drAt = 0, drWait = false;
  function drLoad() {
    if (drWait || Date.now() - drAt < 20000) { return; }
    var ichkarida = false;
    try { ichkarida = hasHouse(); } catch (e) {}
    if (!ichkarida) { return; }
    drAt = Date.now();
    drWait = true;
    drPost({}, function (res) {
      drWait = false; drApply(res);
      var x = !drData;      // javob kelmadi: bosh sahifa cheksiz kutmasin, «Qayta urinish» chiqsin
      if (x !== drAloqa) { drAloqa = x; try { hubSoya(); } catch (e) {} }
    });
  }
  var drAloqa = false;
  function drQayta() { drAt = 0; drLoad(); }      // javob kelgach drLoad bosh sahifani o'zi qayta chizadi

  // Bosh sahifadagi «Bellashuv» kartasi uchun: bugun hali qatnashilmagan bellashuvlar. Ma'lumot kelmagan bo'lsa -1.
  function drPending() {
    if (!drData) { return -1; }
    var n = 0;
    DR_FANLAR.forEach(function (f) {
      var st = f.on && drData[f.id];
      if (st && st.contest && blKutar(st.contest)) { n++; }
    });
    return n;
  }
  // «Darslar» kartasi uchun: [o'tilgan, jami] yoki null
  function drJami() {
    if (!drData) { return null; }
    var a = 0, b = 0;
    DR_FANLAR.forEach(function (f) { var st = f.on && drData[f.id]; if (st) { a += st.level; b += st.total; } });
    return [a, b];
  }

  // Shu qurilmada saqlangan eski baholarni serverga bir marta ko'chirish (2026-10-08 gacha baholar faqat qurilmada edi)
  function drBahoSync() {
    try {
      if (MS_LOCAL || localStorage.getItem("hp_baho_srv")) { return; }
      var hammasi = {}, bor = false;
      Object.keys(DR_BAHO_K).forEach(function (f) {
        var m = JSON.parse(localStorage.getItem(DR_BAHO_K[f]) || "{}") || {};
        if (Object.keys(m).length) { hammasi[f] = m; bor = true; }
      });
      if (!bor) { localStorage.setItem("hp_baho_srv", "1"); return; }
      drPost({ grades: hammasi }, function (res) {
        if (res && res.ok && res.synced != null) { try { localStorage.setItem("hp_baho_srv", "1"); } catch (e) {} if (res.lessons) { drData = res.lessons; } }
      });
    } catch (e) {}
  }
  function drOpen() {
    drQayt = false;
    qrLoad();
    drBahoSync();
    ["scr-hub", "scr-cat", "scr-cup", "scr-tasks", "scr-quiz", "scr-afsun", "scr-iksir", "scr-bell", "scr-blh", "scr-fan", "scr-tarix", "scr-himoya", "scr-uchish", "scr-maxluq", "scr-qoriq", "scr-issiq", "scr-duel", "scr-vik", "scr-poyga", "scr-dokon", "scr-gazeta", "scr-tosh", "scr-mjang", "scr-xarid", "scr-astro", "scr-osimlik", "scr-trans", "scr-qob", "scr-rek", "scr-sq", "pm"].forEach(function (id) {
      var el = $(id);
      if (el) { el.classList.add("hidden"); }
    });
    $("scr-dars").classList.remove("hidden");
    drRender();
    drYukla();
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  function drYukla() {
    drPost({}, function (res) {
      if (!drData && !(res && res.ok)) { $("dq-davom").classList.add("hidden"); dqHolat($("dr-list"), true, function () { drRender(); drYukla(); }); return; }
      drApply(res);
    });
  }

  // Darsdan (kunlik savol, o'yin) "ortga" bosilganda darslar ro'yxatiga qaytish
  function drBack() {
    if (!drQayt) { return false; }
    drQayt = false;
    drOpen();
    return true;
  }

  function drRender() {
    var x = drX(), box = $("dr-list");
    if ($("dr-qob")) { $("dr-qob-t").textContent = x.qobBtn; $("dr-qob-s").textContent = x.qobBtnS; }
    $("dr-kick").textContent = x.kick;
    $("dr-ttl").textContent = x.ttl;
    var ochiq = DR_FANLAR.filter(function (f) { return f.on; });
    var bajar = 0, jami = 0;
    ochiq.forEach(function (f) { var q = drData && drData[f.id]; bajar += q ? q.level : 0; jami += q ? q.total : 24; });
    var foiz = Math.round(100 * bajar / (jami || 1)), aylana = 2 * Math.PI * 27;
    $("dr-sum").textContent = drData ? bajar + " / " + jami : "";
    $("dr-suml").textContent = x.sumL;
    $("dr-pct").textContent = drData ? foiz + "%" : "";
    $("dr-ring").style.strokeDasharray = aylana.toFixed(1);
    $("dr-ring").style.strokeDashoffset = (aylana * (1 - Math.min(1, bajar / (jami || 1)))).toFixed(1);
    $("scr-dars").classList.toggle("yuk", !drData);
    dqDavom();
    if (!drData) { dqHolat(box, false, null, 7); return; }
    box.innerHTML = "";
    var y = dqX();
    box.appendChild(drEl("h2", "dq-sek", y.fanlar));
    DR_FANLAR.forEach(function (f) {
      var st = drData[f.id];
      if (!st || !f.on) { return; }
      var tugadi = st.level >= st.total, q = drEl("div", "dq-qator");
      q.style.setProperty("--dr-rgb", f.rgb);
      var card = drEl("button", "dr-card" + (tugadi ? " done" : ""));
      card.type = "button";
      card.setAttribute("data-fan", f.id);
      card.style.setProperty("--dr-rgb", f.rgb);
      card.appendChild(dqMedal(f, st.level / st.total));
      var tx = drEl("span", "dr-tx");
      tx.appendChild(drEl("b", "", f.nom[lang]));
      tx.appendChild(drEl("small", "dr-izoh", f.izoh[lang]));
      tx.appendChild(drEl("small", "dr-ust", f.ust[lang] + " · " + st.level + "\u00a0/\u00a0" + st.total));
      card.appendChild(tx);
      card.addEventListener("click", function () { fanOpen(f.id); });
      q.appendChild(card);
      if (tugadi) { var ok = drEl("span", "dq-tamom"); ok.innerHTML = dqSvg(DQ_BELGI); q.appendChild(ok); }
      else {
        // Navbatdagi darsni bir bosishda ochish
        var t = drEl("button", "dq-tez");
        t.type = "button";
        t.setAttribute("aria-label", f.nom[lang] + ": " + y.bosh(st.level + 1));
        t.innerHTML = dqSvg(DQ_PLAY);
        t.appendChild(drEl("span", "", y.tez(st.level + 1)));
        t.addEventListener("click", function () { fanId = f.id; fanLevel(f.id, st.level + 1); });
        q.appendChild(t);
      }
      box.appendChild(q);
    });
  }
  // Ro'yxat tepasidagi asosiy tugma: oxirgi fanning navbatdagi darsi
  function dqDavom() {
    var box = $("dq-davom"), f = dqOxirgi(), y = dqX();
    box.innerHTML = "";
    box.classList.toggle("hidden", !!drData && !f);
    if (!f) { box.appendChild(drEl("div", "dq-skel kat")); return; }
    var st = drData[f.id], n = st.level + 1, m = dqMavzu(f.id, n);
    box.style.setProperty("--dr-rgb", f.rgb);
    var tep = drEl("div", "dq-dv"), tx = drEl("span", "dq-dv-t"), b = drEl("button", "dr-btn", y.bosh(n));
    tep.appendChild(dqMedal(f, st.level / st.total));
    tx.appendChild(drEl("b", "", f.nom[lang]));
    tx.appendChild(drEl("small", "", m || f.ust[lang]));
    tep.appendChild(tx);
    box.appendChild(tep);
    b.type = "button"; b.id = "dq-bosh";
    b.addEventListener("click", function () { fanId = f.id; fanLevel(f.id, n); });
    box.appendChild(b);
  }

  /* --- «Bellashuv» bo'limi (egasi, 2026-10-07): Xogvarts bosh sahifasida shaxmat o'rnida. Ball shu yerda:
         fanlar bellashuvlari + sehrgarlar shaxmati. Darslar sahifasida bellashuv ko'rsatilmaydi. --- */
  var blQayt = false;
  var blhMode = "bell";      // "bell" - fanlar bellashuvi + shaxmat; "rek" - rekordlar (bosh sahifadagi alohida katak)
  var blKel = "list", rekKel = "list", qrKel = "fan", qobKel = "dars";   // qayerdan ochilgan: "ortga" o'sha yerga

  function rekHomeOpen() { blHomeOpen("rek"); }
  function blHomeOpen(mode) {
    blhMode = mode === "rek" ? "rek" : "bell";
    blQayt = false;
    ["scr-hub", "scr-cat", "scr-cup", "scr-dars", "scr-fan", "scr-afsun", "scr-iksir", "scr-tarix", "scr-himoya", "scr-uchish", "scr-maxluq", "scr-qoriq", "scr-issiq", "scr-duel", "scr-vik", "scr-poyga", "scr-dokon", "scr-gazeta", "scr-tosh", "scr-mjang", "scr-xarid", "scr-astro", "scr-osimlik", "scr-trans", "scr-qob", "scr-rek", "scr-bell", "scr-sq",
     "scr-chess-hub", "scr-chess-stats", "pm"].forEach(function (id) { var el = $(id); if (el) { el.classList.add("hidden"); } });
    $("scr-blh").classList.remove("hidden");
    rekFan = null;
    blHomeRender();
    blhYukla();
    try { window.scrollTo(0, 0); } catch (e) {}
  }

  function blhYukla() {
    var ochiq = function () { return !$("scr-blh").classList.contains("hidden"); }, bosh = function () { dqHolat($("blh-list")); blhYukla(); };
    drPost({}, function (res) {
      if (res && res.ok) { drData = res.lessons || drData; if (ochiq()) { blHomeRender(); } }
      else if (!drData && ochiq() && blhMode !== "rek") { dqHolat($("blh-list"), true, bosh); }
    });
    rekLoad(function () { if (ochiq()) { if (!rekData && blhMode === "rek") { rekAt = 0; dqHolat($("blh-list"), true, bosh); } else if (drData || blhMode === "rek") { blHomeRender(); } } });
  }

  // Shaxmatdan "ortga" - bellashuv bo'limiga
  function blHomeBack() {
    if (!blQayt) { return false; }
    blQayt = false;
    blHomeOpen();
    return true;
  }

  // Natijasi yo'q va urinishi qolgan bellashuv hali kutmoqda: boshlab, tugatilmagan urinish «qatnashgan» hisoblanmaydi
  function blKutar(c) { return !c.ms && (c.tries || 0) < (c.max || 3); }
  function blHomeRender() {
    var x = drX(), bb = $("blh-list");
    $("blh-kick").textContent = x.kick;
    $("blh-ttl").textContent = blhMode === "rek" ? x.rekSec : x.blTile;
    $("blh-note").textContent = blhMode === "rek" ? x.rekHomeS : x.blHomeS;
    bb.innerHTML = "";
    blhHero(x);
    $("scr-blh").classList.toggle("rek", blhMode === "rek");
    var bor = blhMode === "rek" ? rekData : drData;
    $("blh-hero").classList.toggle("yuk", !bor);
    if (!bor) { dqHolat(bb); return; }
    if (blhMode === "rek") { blhRekList(bb, x); return; }
    // Avval qatnashilmaganlar (bugungi ish), keyin bajarilganlar. DIQQAT: yo'riqnoma #blh-list ning birinchi bolasini va .dr-card:not(.done) ni tutadi
    var y = dqX(), hammasi = DR_FANLAR.filter(function (f) { return f.on && drData[f.id] && drData[f.id].contest; });
    var kutar = hammasi.filter(function (f) { return blKutar(drData[f.id].contest); }), boldi = hammasi.filter(function (f) { return !blKutar(drData[f.id].contest); });
    var qoy = function (f) {
      var c = drData[f.id].contest, card = drEl("button", "dr-card" + (blKutar(c) ? "" : " done"));
      card.type = "button";
      card.style.setProperty("--dr-rgb", f.rgb);
      card.appendChild(dqMedal(f, null));
      var tx = drEl("span", "dr-tx");
      tx.appendChild(drEl("b", "", f.nom[lang]));
      tx.appendChild(drEl("small", "dr-izoh", c.ms ? x.sec(c.ms) + " · " + x.place(c.place, c.n) : drItemName(f.id, c.item)));
      card.appendChild(tx);
      // O'ngda: qatnashgan bo'lsa - hozirgi o'rni bo'yicha kutilayotgan ball; qatnashmagan bo'lsa - eng ko'pi
      var kut = c.ms ? blBall(c) : blKutar(c) ? null : 0, chip = drEl("span", "dr-chip" + (kut === 0 ? " nol" : ""));
      chip.appendChild(drEl("b", "", "+" + (kut === null ? c.prizes.top[0] : kut)));
      chip.appendChild(drEl("small", "", kut === null ? x.bhGacha : dqBall(kut)));
      card.appendChild(chip);
      card.addEventListener("click", function () { blOpen(f.id, "list"); });
      bb.appendChild(card);
    };
    kutar.forEach(qoy);
    if (boldi.length && kutar.length) { bb.appendChild(drEl("h2", "dq-sek", y.qat)); }
    boldi.forEach(qoy);
    blhShogird(bb);
  }
  // «Hafta shogirdlari» kartasi (hpcup.shogirdlar); hali bo'lmasa - qoida va qachon aniqlanishi
  function blhShogird(bb) {
    var t = shgT(), s = drShogird || {}, box = drEl("div", "cup-card srd shg");
    var bosh = drEl("div", "srd-h"), tx = drEl("div", ""), qat = drEl("div", "dq-shg");
    tx.appendChild(drEl("b", "", t.ttl));
    tx.appendChild(drEl("small", "", t.iz));
    bosh.appendChild(tx);
    box.appendChild(bosh);
    var bor = DR_FANLAR.filter(function (f) { return s[f.id]; });
    if (!bor.length) { box.appendChild(drEl("p", "shg-yoq", t.yoq)); }
    bor.forEach(function (f) {
      var q = s[f.id], row = drEl("div", "srd-row"), im = document.createElement("img"), nm = drEl("div", "srd-nm"), b = drEl("b", "", q.name);
      im.alt = ""; im.loading = "lazy"; im.src = IMG_DIR + DR_PROF[f.id] + "/zor.webp";
      row.appendChild(im);
      var gerb = cupCrestImg(q.house, 14);
      if (gerb) { b.insertBefore(gerb, b.firstChild); }
      nm.appendChild(b);
      nm.appendChild(drEl("small", "", t.n[f.id] || f.id));
      row.appendChild(nm);
      row.appendChild(drEl("span", "srd-ball", q.ball + " " + t.ball));
      row.setAttribute("role", "button"); row.tabIndex = 0;
      qat.appendChild(odamLink(row, q, q.house));
    });
    if (bor.length) { box.appendChild(qat); }
    bb.appendChild(box);
  }
  // Rekord o'rinlari shu qurilmada eslab qolinadi (hp_rek_orin) - uchlikdan tushib qolgani shundan bilinadi
  var rhTushgan = {};
  function rhOrinOl() { try { return JSON.parse(window.localStorage.getItem("hp_rek_orin") || "{}") || {}; } catch (e) { return {}; } }
  function rhOrinYoz(o) { try { window.localStorage.setItem("hp_rek_orin", JSON.stringify(o)); } catch (e) {} }
  // Bellashuvda hozirgi o'rin bo'yicha kutilayotgan ball (kun yakunida beriladi; o'rin o'zgarsa - ball ham)
  // Bugungi bellashuvda 1-o'rin bali (serverdan; 2026-11-02 dan +5)
  function drBellEng() {
    for (var k in drData) { var c = drData[k] && drData[k].contest; if (c && c.prizes) { return c.prizes.top[0]; } }
    return 5;
  }
  function blBall(c) {
    if (!c || !c.ms || !c.place) { return 0; }
    return c.place <= 3 ? c.prizes.top[c.place - 1] : c.place <= 10 ? c.prizes.ten : 0;
  }
  /* Ro'yxat sahifasi tepasi (egasi, 2026-10-10: Bellashuv va Rekordlar bir-biriga o'xshab qolgan edi).
     BELLASHUV - bugungi kun: halqa (nechta bellashuvda qatnashgan), kutilayotgan ball, tugashiga vaqt, eng yaqin imkoniyat.
     REKORDLAR - doimiy: har kuni oladigan ball, medallar (nechta fanda 1/2/3-o'rin), eng yaqin maqsad. */
  function blhHero(x) {
    var box = $("blh-hero");
    if (!box) { return; }
    box.innerHTML = "";
    box.className = "dr-hero blh-hero " + (blhMode === "rek" ? "rek" : "bell");
    var tep = drEl("div", "dr-hero-t"), ost = drEl("div", "blh-ost");
    var halqa = function (ulush, ichi) {
      var a = 2 * Math.PI * 27, w = drEl("span", "dr-ring");
      w.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" class="dr-ring-b"/><circle cx="32" cy="32" r="27" class="dr-ring-f" style="stroke-dasharray:' +
        a.toFixed(1) + ";stroke-dashoffset:" + (a * (1 - Math.max(0, Math.min(1, ulush)))).toFixed(1) + '"/></svg>';
      w.appendChild(drEl("b", "", ichi));
      return w;
    };
    var orta = drEl("span", "dr-hero-m");
    if (blhMode !== "rek") {
      var jami = 0, qat = 0, ball = 0, yaqin = null, kecha = 0, kutm = 0;
      DR_FANLAR.forEach(function (f) {
        var c = f.on && drData && drData[f.id] && drData[f.id].contest;
        if (!c) { return; }
        jami++;
        if (blKutar(c)) { kutm++; }
        kecha += (c.yesterday && c.yesterday.pts) || 0;
        if (c.ms) {
          qat++; ball += blBall(c);
          if (c.place > 10 && (!yaqin || c.place - 10 < yaqin.n)) { yaqin = { fan: f.nom[lang], n: c.place - 10 }; }
        }
      });
      tep.appendChild(halqa(jami ? qat / jami : 0, qat + "/" + jami));
      orta.appendChild(drEl("b", "", "+" + ball));
      orta.appendChild(drEl("small", "", x.bhKut));
      tep.appendChild(orta);
      var v = blLeft();
      ost.appendChild(drEl("span", "blh-v", x.bhVaqt(v[0], v[1])));
      ost.appendChild(drEl("span", "blh-m", kutm > 0 ? x.bhYana(kutm, drBellEng()) : yaqin ? x.bhYaqin(yaqin.fan, yaqin.n) : x.bhHamma));
      if (kecha > 0) { ost.appendChild(drEl("span", "blh-k", x.bhKecha(kecha))); }
    } else {
      var med = [0, 0, 0], kun = 0, bor = 0, maq = null, fanlar = 0, eski = rhOrinOl(), yangi = {};
      DR_FANLAR.forEach(function (f) {
        if (!f.on) { return; }
        fanlar++;
        var r = rekData && rekData[f.id];
        if (!r || !r.all) { return; }
        bor++;
        // O'RIN YO'QOTILDI: shu qurilmada oxirgi ko'rilgan o'rin uchlikda edi, hozir pastroq - ogohlantirish (fan sahifasi ochilguncha turadi)
        if (r.place) {
          yangi[f.id] = r.place;
          if (eski[f.id] && eski[f.id] <= 3 && r.place > eski[f.id]) { rhTushgan[f.id] = { fan: f.nom[lang], a: eski[f.id], b: r.place }; }
          else if (rhTushgan[f.id] && r.place <= rhTushgan[f.id].a) { delete rhTushgan[f.id]; }
        }
        var sov = r.prizes || [5, 3, 2];
        if (r.place && r.place <= 3) { med[r.place - 1]++; kun += sov[r.place - 1] || 0; }
        // eng yaqin maqsad: bir pog'ona yuqoridagi odamdan o'tish uchun nechta kerak (faqat uchlikka olib chiqadigan qadam)
        if (r.place && r.place > 1 && r.place <= 4 && r.top && r.top[r.place - 2]) {
          var kerak = r.top[r.place - 2].score - r.all + 1;
          if (kerak > 0 && (!maq || kerak < maq.n)) { maq = { fan: f.nom[lang], orin: r.place - 1, n: kerak, bir: rekBir(f.id) }; }
        }
      });
      var m = drEl("span", "rh-med");
      med.forEach(function (n, i) { var d = drEl("i", "o" + (i + 1) + (n ? "" : " yoq"), String(n)); m.appendChild(d); });
      tep.appendChild(m);
      orta.appendChild(drEl("b", "", "+" + kun));
      orta.appendChild(drEl("small", "", x.rhKun));
      tep.appendChild(orta);
      ost.appendChild(drEl("span", "blh-v", bor + " / " + fanlar + " " + x.rhFan));
      ost.appendChild(drEl("span", "blh-m", maq ? x.rhYaqin(maq.fan, maq.orin, maq.n, maq.bir) : (med[0] === fanlar && fanlar ? x.rhZor : kun ? "" : x.rhYoq)));
      if (rekData) { rhOrinYoz(yangi); }
      var tk = Object.keys(rhTushgan);
      if (tk.length) {
        var t0 = rhTushgan[tk[0]];
        ost.appendChild(drEl("span", "blh-w", x.rhTush(t0.fan, t0.a, t0.b) + (tk.length > 1 ? x.rhTushYana(tk.length - 1) : "")));
      }
    }
    box.appendChild(tep);
    box.appendChild(ost);
  }
  // Rekordlar ro'yxati: xatosiz kim uzoqqa boradi (egasi g'oyasi, 2026-10-08; alohida bo'lim - 2026-10-09)
  function blhRekList(bb, x) {
    DR_FANLAR.forEach(function (f) {
      if (!f.on) { return; }
      var r = rekData && rekData[f.id], card = drEl("button", "dr-card"), chip;
      card.type = "button";
      card.style.setProperty("--dr-rgb", f.rgb);
      card.appendChild(dqMedal(f, null));
      var tx = drEl("span", "dr-tx");
      tx.appendChild(drEl("b", "", f.nom[lang]));
      tx.appendChild(drEl("small", "dr-izoh", x.rekCard(r ? r.all : 0) + (r && r.all ? " " + rekBir(f.id) : "")));
      card.appendChild(tx);
      // O'ngda: o'z o'rni (uchlikda - medal rangida); urinmagan bo'lsa - yetakchining natijasi
      if (r && r.place) {
        chip = drEl("span", "dr-chip rh-o" + (r.place <= 3 ? " o" + r.place : ""));
        chip.appendChild(drEl("b", "", String(r.place))); chip.appendChild(drEl("small", "", x.rhOrin.replace(/^-/, "").trim()));
        card.appendChild(chip);
      } else if (r && r.top && r.top[0]) {
        chip = drEl("span", "dr-chip nol");
        chip.appendChild(drEl("b", "", String(r.top[0].score))); chip.appendChild(drEl("small", "", rekBir(f.id)));
        card.appendChild(chip);
      }
      card.addEventListener("click", function () { rekOpen(f.id, "list"); });
      bb.appendChild(card);
    });
  }

  /* ================= REKORD: xatosiz kim uzoqqa boradi (egasi g'oyasi, 2026-10-08) =================
     Kunlik bellashuv - kim TEZ; rekord - kim UZOQ: har fanda cheksiz rejim, birinchi xatoda tugaydi, natija - nechta
     qadam o'tilgani. Darslarni tugatganlar ham zerikmasin. Server: {record: fan, score}, {records: 1} (hpdars.dars_rekord,
     jadval DOIMIY - egasi qarori). Hozircha BALL BERILMAYDI. Har o'yinda `rek` bayrog'i:
     tezlik/qiyinlik qadam sayin oshadi (har o'yinning Open funksiyasiga "rek" beriladi). */
  var rekData = null, rekFan = null, rekAt = 0, rekSahifa = null;
  var REK_BIR = { tarix: ["savol", "вопросов", "questions"], afsun: ["afsun", "заклинаний", "spells"], iksir: ["masalliq", "ингредиентов", "ingredients"],
                  himoya: ["xavf", "опасностей", "dangers"], uchish: ["halqa", "колец", "hoops"], maxluq: ["juftlik", "пар", "pairs"],
                  astro: ["turkum", "созвездий", "constellations"], osimlik: ["parvarish", "растений", "plants"], trans: ["savol", "вопросов", "questions"] };
  function rekBir(f) { return (REK_BIR[f] || ["", "", ""])[lang === "ru" ? 1 : lang === "en" ? 2 : 0]; }
  function rekLoad(cb) {
    if (Date.now() - rekAt < 30000 && rekData) { if (cb) { cb(); } return; }
    rekAt = Date.now();
    drPost({ records: 1 }, function (res) { if (res && res.records) { rekData = res.records; } if (cb) { cb(); } });
  }
  function rekOpen(fan, kel) {
    if (kel) { rekKel = kel; }
    rekFan = null;
    rekSahifa = fan;
    drShowGame("scr-rek");
    rekRender();
    rekAt = 0;
    $("scr-rek").classList.remove("xato");
    rekLoad(function () { $("scr-rek").classList.toggle("xato", !rekData); if (rekSahifa === fan && !$("scr-rek").classList.contains("hidden")) { rekRender(); } });
  }
  function rekRender() {
    try { delete rhTushgan[rekSahifa]; } catch (e) {}
    var x = drX(), f = drFan(rekSahifa), r = (rekData && rekData[rekSahifa]) || { week: 0, all: 0, top: [], n: 0, place: null };
    $("scr-rek").style.setProperty("--dr-rgb", f.rgb);
    $("rk-kick").textContent = x.rekT;
    $("rk-ttl").textContent = f.nom[lang];
    $("rk-ttl").classList.toggle("uzun", f.nom[lang].length > 18);
    $("rk-im").src = drImg(f.id);
    $("rk-tag").textContent = x.rekTag;
    $("rk-q1").textContent = x.rekQ1;
    $("rk-q2").textContent = x.rekQ2;
    $("rk-pz-t").textContent = x.rekPzT;
    var pz = $("rk-pz-r"), sov = r.prizes || [5, 3, 2];
    pz.innerHTML = "";
    sov.slice(0, 3).forEach(function (ball, i) {
      var d = drEl("span", "bl-pz o" + (i + 1));
      d.appendChild(drEl("i", "", String(i + 1)));
      d.appendChild(drEl("b", "", "+" + ball));
      d.appendChild(drEl("small", "", dqBall(ball)));
      pz.appendChild(d);
    });
    $("rk-me").classList.toggle("yoq", !r.all);
    $("rk-week").textContent = r.place ? String(r.place) : "—";
    $("rk-week-t").textContent = x.rekWeek + (r.place ? " · " + x.rekPlace(r.place, r.n) : "");
    $("rk-all").textContent = rekData ? String(r.all) : "—";
    $("rk-all-t").textContent = x.rekAll + " · " + rekBir(f.id);
    $("rk-go").textContent = x.rekGo;
    $("rk-top-t").textContent = x.rekTop;
    var box = $("rk-top");
    box.innerHTML = "";
    if (!rekData) { dqHolat(box, $("scr-rek").classList.contains("xato"), function () { rekOpen(rekSahifa); }, 5); return; }
    if (!r.top.length) { box.appendChild(drEl("p", "rk-bosh", x.rekEmpty)); return; }
    r.top.forEach(function (p, i) {
      var row = drEl("div", "bl-row" + (p.me ? " me" : ""));
      row.appendChild(drEl("i", "o" + (i + 1), String(i + 1)));
      var cr = drEl("span", "bl-cr"), im = cupCrestImg(p.house, 18);
      if (im) { cr.appendChild(im); }
      row.appendChild(cr);
      row.appendChild(drEl("b", "", p.name + (p.me ? " (" + x.you + ")" : "")));
      row.appendChild(drEl("em", "", String(p.score)));
      box.appendChild(odamLink(row, p));
    });
  }
  function rekBosh(fan) {
    rekFan = fan;
    drPost({ rek_start: fan }, function () {});       // urinish serverda boshlanadi - natija shu vaqtga sig'ishi kerak
    if (fan === "tarix") { trRek(); } else if (fan === "afsun") { afOpen("rek"); } else if (fan === "iksir") { ikOpen("rek"); }
    else if (fan === "himoya") { hmOpen("rek"); } else if (fan === "uchish") { uchOpen("rek"); } else if (fan === "maxluq") { mxOpen("rek"); }
    else if (fan === "astro") { ylOpen("rek"); } else if (fan === "osimlik") { osOpen("rek"); } else if (fan === "trans") { tfOpen("rek"); }
  }
  function rekQayt() { var f = rekFan; rekFan = null; rekOpen(f); }
  // O'yin tugadi: natija paneli (o'yinning o'z natija qutisiga) va serverga yozish
  function rekEnd(fan, score, box) {
    var x = drX(), oldin = rekData && rekData[fan] ? rekData[fan].all : 0, yangi = score > oldin;
    dqNatija(box, fan, yangi && score > 0 ? "zor" : score > 0 ? "yaxshi" : "maslahat");
    box.appendChild(drEl("small", "af-baho-k", x.rekRes + " · " + drFan(fan).nom[lang]));
    var sn = drEl("b", "dq-son", String(score));
    sn.appendChild(drEl("small", "", rekBir(fan)));
    box.appendChild(sn);
    box.appendChild(drEl(yangi && score > 0 ? "b" : "small", yangi && score > 0 ? "dr-res-p" : "dr-res-s", yangi && score > 0 ? x.rekNew : x.rekOld(oldin)));
    var r = drEl("button", "dr-btn", x.rekAgain);
    r.type = "button";
    r.addEventListener("click", function () { rekBosh(fan); });
    box.appendChild(r);
    var b = drEl("button", "dr-btn ikkinchi", x.rekBack);
    b.type = "button";
    b.addEventListener("click", function () { rekOpen(fan); });
    box.appendChild(b);
    box.classList.remove("hidden");
    try { sqDone("rek"); if (yangi && score > 0) { sqDone("rek_yangi"); } } catch (e) {}      // Shokolad qurbaqa vazifalari
    if (yangi && score > 0) { try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("success"); } } catch (e) {} } tovush(yangi && score > 0 ? "yutuq" : "past");
    if (score > 0) { drPost({ record: fan, score: score }, function (res) { if (res && res.records) { rekData = rekData || {}; rekData[fan] = res.records[fan]; } }); }
  }

  function drItemName(fan, item) {
    if (fan === "afsun") { return ((AF[item] || {})[lang] || (AF[item] || {}).uz || [item])[0]; }
    if (fan === "iksir") { return (IK[item] || {})[lang] || (IK[item] || {}).uz || item; }
    if (fan === "tarix") { return drX().tarixItem(parseInt(item, 10) || 10); }
    if (fan === "himoya" && HM[item]) { return hmTx(item)[0]; }
    return dqX().topsh;      // qolgan fanlarda mavzu - ichki kod (t2, a2...), odamga ko'rsatilmaydi
  }

  /* --- bellashuv sahifasi --- */
  var blFan = null, bl = null;       // bl: ketayotgan urinish {fan, t0, xato}

  function blOpen(fan, kel) {
    if (kel) { blKel = kel; }
    blFan = fan;
    bl = null;
    ["scr-dars", "scr-afsun", "scr-iksir", "scr-fan", "scr-tarix", "scr-himoya", "scr-uchish", "scr-maxluq", "scr-qoriq", "scr-issiq", "scr-duel", "scr-vik", "scr-poyga", "scr-dokon", "scr-gazeta", "scr-tosh", "scr-mjang", "scr-xarid", "scr-astro", "scr-osimlik", "scr-trans", "scr-qob", "scr-rek", "scr-blh", "scr-hub", "scr-sq"].forEach(function (id) { $(id).classList.add("hidden"); });
    $("scr-bell").classList.remove("hidden");
    blRender();
    $("scr-bell").classList.remove("xato");
    drPost({}, function (res) { if (res && res.ok) { drData = res.lessons || drData; } else if (!drData) { $("scr-bell").classList.add("xato"); } if (!$("scr-bell").classList.contains("hidden")) { blRender(); } });
    try { window.scrollTo(0, 0); } catch (e) {}
  }

  function blRow(p, i, x) {
    var r = drEl("div", "bl-row" + (p.me ? " me" : ""));
    r.appendChild(drEl("i", "o" + (i + 1), String(i + 1)));
    var cr = drEl("span", "bl-cr");
    var im = cupCrestImg(p.house, 18);
    if (im) { cr.appendChild(im); }
    r.appendChild(cr);
    r.appendChild(drEl("b", "", p.name + (p.me && !p.nom ? " (" + x.you + ")" : "")));
    r.appendChild(drEl("em", "", x.sec(p.ms)));
    return odamLink(r, p);
  }

  // Kun tugashiga qancha qoldi (Toshkent vaqti, UTC+5) - bellashuv yarim tunda yakunlanadi
  function blLeft() {
    var tk = Date.now() + 5 * 3600000, ms = 86400000 - (tk % 86400000);
    return [Math.floor(ms / 3600000), Math.floor((ms % 3600000) / 60000)];
  }

  // Shohsupa ustuni (birinchi uchlik)
  function blPod(p, orin, x) {
    var c = drEl("div", "bl-pd p" + orin + (p && p.me ? " me" : "") + (p ? "" : " bosh"));
    c.appendChild(drEl("i", "bl-pd-n", String(orin)));
    var cr = drEl("span", "bl-pd-cr");
    var im = p ? cupCrestImg(p.house, 0) : null;
    if (im) { cr.appendChild(im); }
    c.appendChild(cr);
    c.appendChild(drEl("b", "", p ? p.name : "—"));
    c.appendChild(drEl("em", "", p ? x.sec(p.ms) : ""));
    c.appendChild(drEl("span", "bl-pd-st"));
    if (p) { c.setAttribute("role", "button"); }
    return p ? odamLink(c, p) : c;
  }

  function blRender() {
    var x = drX(), f = drFan(blFan), st = drData && drData[blFan], c = st && st.contest;
    if (!f) { return; }
    $("scr-bell").classList.toggle("yuk", !c);
    $("scr-bell").style.setProperty("--dr-rgb", f.rgb);
    $("bl-kick").textContent = x.bell;
    $("bl-ttl").textContent = f.nom[lang];
    $("bl-ttl").classList.toggle("uzun", f.nom[lang].length > 18);
    $("bl-im").src = drImg(f.id);
    if (!c) { dqHolat($("bl-top"), $("scr-bell").classList.contains("xato"), function () { blOpen(blFan); }, 5); return; }
    var mavzu = drItemName(blFan, c.item);
    $("bl-today").textContent = mavzu === dqX().topsh ? f.ust[lang] : x.today;
    $("bl-name").textContent = mavzu;
    $("bl-desc").textContent = f.izoh[lang];
    var lf = blLeft();
    $("bl-left").textContent = x.leftT(lf[0], lf[1]);

    // Sovrinlar: to'rtta medal
    var pz = $("bl-prizes");
    pz.innerHTML = "";
    [["1", c.prizes.top[0], "o1"], ["2", c.prizes.top[1], "o2"], ["3", c.prizes.top[2], "o3"], ["4–10", c.prizes.ten, "o4"]].forEach(function (q) {
      var d = drEl("span", "bl-pz " + q[2]);
      d.appendChild(drEl("i", "", q[0]));
      d.appendChild(drEl("b", "", "+" + q[1]));
      d.appendChild(drEl("small", "", dqBall(q[1])));
      pz.appendChild(d);
    });

    // O'z natijasi va urinishlar
    var qoldi = Math.max(0, (c.max || 3) - (c.tries || 0));
    $("bl-me").classList.toggle("bor", !!c.ms);
    $("bl-me-k").textContent = c.ms ? x.meBest : x.meK;
    $("bl-me-t").textContent = c.ms ? x.sec(c.ms) : x.bellNone;
    $("bl-me-p").textContent = c.ms ? x.place(c.place, c.n) : dqX().kutY;
    var hb = blBall(c);
    $("bl-me-b").textContent = c.ms ? (hb ? dqX().kutB(hb) : dqX().kutY) : "";
    var dots = $("bl-dots");
    dots.innerHTML = "";
    for (var k = 0; k < (c.max || 3); k++) { dots.appendChild(drEl("i", k < (c.tries || 0) ? "on" : "")); }
    $("bl-dots-l").textContent = qoldi > 0 ? x.tries(qoldi) : "";      // tugaganini pastdagi tugma aytadi
    var go = $("bl-go");
    go.textContent = qoldi > 0 ? x.bellGo : x.bellNo;
    go.disabled = qoldi < 1;
    $("bl-rule").textContent = x.rule(dqSon(Math.round(((c && c.penalty) || 3000) / 100) / 10));      // jarima serverdan (tarixda 10 s)

    // Jadval: birinchi uchlik shohsupada, qolganlari ro'yxatda
    $("bl-top-t").textContent = x.topT + (c.n ? " · " + c.n : "");
    var pod = $("bl-pod"), top = $("bl-top");
    pod.innerHTML = "";
    top.innerHTML = "";
    pod.classList.toggle("hidden", !c.top.length);
    if (!c.top.length) { top.appendChild(drEl("p", "bl-none", x.topNone)); }
    else {
      [2, 1, 3].forEach(function (o) { pod.appendChild(blPod(c.top[o - 1] || null, o, x)); });
      c.top.slice(3).forEach(function (p, i) { top.appendChild(blRow(p, i + 3, x)); });
      // O'zi o'ntalikdan pastda bo'lsa - alohida qator
      if (c.ms && c.place > c.top.length) {
        top.appendChild(blRow({ name: x.you, house: (cupMe() || {}).house, ms: c.ms, me: true, nom: true }, c.place - 1, x));
      }
    }
    var y = c.yesterday || { top: [] };
    $("bl-yest-h").classList.toggle("hidden", !y.top.length);
    $("bl-yest-t").textContent = x.yest;
    var yb = $("bl-yest");
    yb.innerHTML = "";
    y.top.forEach(function (p, i) { yb.appendChild(blRow(p, i, x)); });
    if (y.place) { yb.appendChild(drEl("p", "bl-none", x.yestMe(y.place, y.pts))); }
  }

  // Urinishni boshlash: avval server (vaqtni u o'lchaydi), keyin o'yin
  function blStart() {
    if (drBusy || !blFan) { return; }
    drBusy = true;
    var fan = blFan, ekran = [].filter.call(document.querySelectorAll(".screen"), function (e) { return !e.classList.contains("hidden"); })[0];
    $("bl-go").classList.add("kutadi");
    drPost({ start: fan, lang: lang }, function (res) {
      drBusy = false;
      $("bl-go").classList.remove("kutadi");
      if (res && res.lessons) { drData = res.lessons; }
      if (ekran && ekran.classList.contains("hidden")) { return; }
      if (!res || !res.ok) { showToast(res && res.error === "no_tries" ? drX().bellNo : drX().fail, res && res.error === "no_tries" ? "" : "err"); blRender(); return; }
      bl = { fan: fan, t0: Date.now(), xato: 0, answers: [] };
      if (fan === "afsun") { afOpen(true); } else if (fan === "iksir") { ikOpen(true); } else if (fan === "himoya") { hmOpen(true); } else if (fan === "uchish") { uchOpen(true); } else if (fan === "maxluq") { mxOpen(true); } else if (fan === "astro") { ylOpen(true); } else if (fan === "osimlik") { osOpen(true); } else if (fan === "trans") { tfOpen(true); } else { trStart(res.questions || [], true, 0); }
      blTick();
    });
  }

  function blTick() {
    if (!bl) { return; }
    if (bl.fan === "iksir") { $("ik-timer").textContent = drX().timer + " · " + drX().sec(Date.now() - bl.t0 + bl.xato * blJarima("iksir")); }
    else if (bl.fan === "tarix") { $("tr-timer").textContent = drX().timer + " · " + drX().sec(Date.now() - bl.t0); }
    else if (af && !af.done) { afPaint(); }
    bl.tm = setTimeout(blTick, 100);
  }

  // Bellashuvda bitta xato necha ms (server aytadi: fan jihozi, tarix jarimasi)
  function blJarima(fan) { var c = drData && drData[fan] && drData[fan].contest; return (c && c.penalty) || 3000; }

  // Natija sahifasi asosi (dars, bellashuv, rekord): professor katta, ostida gap va tugmalar. Qolgan narsa .natija bilan yashiriladi
  function dqNatija(box, fan, kayf) {
    var e = box.closest(".screen"), im = document.createElement("img");
    if (e) { e.classList.add("natija"); e.style.setProperty("--dr-rgb", drFan(fan).rgb); }
    box.innerHTML = "";
    im.className = "af-fl-big"; im.alt = ""; im.src = IMG_DIR + DR_PROF[fan] + "/" + kayf + ".webp";
    box.appendChild(im);
    try { window.scrollTo(0, 0); } catch (e2) {}
  }
  function dqKutish(box, fan) {
    dqNatija(box, fan, "maslahat");
    box.appendChild(drEl("p", "dr-res-t dq-hisob", dqX().hisob));
    box.classList.remove("hidden");
  }
  // Urinish tugadi: natija serverda hisoblanadi. Ilova o'z vaqtini ham yuboradi (cms) - server internet kechikishini
  // shu bilan ayiradi (hpdars.KECHIKISH_MS). Aloqa uzilsa natija 3 martagacha qayta yuboriladi (chat tahlili 2026-10-23:
  // «eng yaxshi urinishim tasdiqlanmadi»).
  function blFinish(box) {
    var x = drX(), b = bl;
    if (!b) { return; }
    bl = null;
    clearTimeout(b.tm);
    dqKutish(box, b.fan);
    var body = { finish: b.fan, xato: b.xato, answers: b.answers, cms: Date.now() - b.t0 }, urindi = 0, qayta = false;
    function yubor() {
      urindi++;
      drPost(body, function (res) {
        if (!res && urindi < 3) { setTimeout(yubor, 1500 * urindi); return; }
        // Qayta yuborishda «boshlanmagan» - demak birinchi so'rov serverga yetgan, natija saqlangan
        if (res && !res.ok && res.error === "not_started" && (urindi > 1 || qayta)) { res = { ok: true, saved: true, lessons: res.lessons }; }
        tayyor(res);
      });
    }
    function tayyor(res) {
      if (res && res.lessons) { drData = res.lessons; }
      var yaxshi = !!(res && res.ok), y = dqX(), c = drData && drData[b.fan] && drData[b.fan].contest, qoldi = c ? Math.max(0, (c.max || 3) - (c.tries || 0)) : 0, ball = blBall(c);
      dqNatija(box, b.fan, !yaxshi ? "xafa" : ball ? "zor" : "yaxshi");
      box.appendChild(drEl("small", "af-baho-k", x.bellOf(drFan(b.fan).nom[lang])));
      if (!yaxshi) { box.appendChild(drEl("p", "dr-res-t", res ? x.fail : y.saqXato)); if (!res) { box.appendChild(drEl("small", "dr-res-s", y.saqVaqt)); } }
      else {
        box.appendChild(drEl("b", "dq-son", res.saved ? (c.ms ? x.sec(c.ms) : x.saqlandi) : x.sec(res.ms)));
        if (res.saved) { box.appendChild(drEl("small", "dr-res-s", x.saqlandi)); }
        if (res.shop && res.shop.forgiven) { dkDamXabar("diqqat"); dkVaqt = 0; }
        if (b.fan === "tarix" && typeof res.wrong === "number") { box.appendChild(drEl("small", "dr-res-s", x.trRes(b.answers.length - res.wrong, b.answers.length))); }
        if (res.best < res.ms) { box.appendChild(drEl("small", "dr-res-s", x.resBest(x.sec(res.best)))); }
        var jm = drEl("div", "dq-orin" + (c.place <= 3 ? " o" + c.place : ""));
        jm.appendChild(drEl("b", "", x.place(c.place, c.n)));
        jm.appendChild(drEl("small", "", ball ? y.kutB(ball) : y.kutY));
        box.appendChild(jm);
        if (!res.saved) { tovush("yutuq"); try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("success"); } } catch (e) {} }
      }
      if (!res) {      // aloqa yo'q: natija yo'qolmasin - o'sha so'rov yana yuboriladi
        var sq = drEl("button", "dr-btn", y.saqla);
        sq.type = "button";
        sq.addEventListener("click", function () { sq.disabled = true; dqKutish(box, b.fan); urindi = 0; qayta = true; yubor(); });
        box.appendChild(sq);
      }
      var bt = drEl("button", "dr-btn" + (res ? "" : " ikkinchi"), x.bellBack);
      bt.type = "button";
      bt.addEventListener("click", function () { blOpen(b.fan); });
      box.appendChild(bt);
      if (yaxshi && qoldi) {
        var yn = drEl("button", "dr-btn ikkinchi", y.yana(qoldi));
        yn.type = "button";
        yn.addEventListener("click", function () { blFan = b.fan; blStart(); });
        box.appendChild(yn);
      }
      box.classList.remove("hidden");
      if (res && res.ok) { try { kyBellTugadi(box); } catch (e) {} }      // birinchi bellashuvdan keyin sardor (js/09-yoriqnoma.js)
      if (res && res.ok && b.fan === "tarix") { try { kyVazTugadi("daily"); } catch (e) {} }      // birinchi kun qurbaqa topshirig'i
    }
    yubor();
  }

  // Bellashuv paytida o'yindan chiqib ketilsa urinish yonadi (server vaqti o'tib ketadi)
  function blAbort() { if (bl) { clearTimeout(bl.tm); bl = null; } }

  /* --- fan sahifasi: darslar to'ri (bosqichlar) va shu fanning bellashuvi --- */
  var fanId = null;

  function fanOpen(id) {
    fanId = id;
    qrLoad();
    drQayt = false;
    ["scr-dars", "scr-afsun", "scr-iksir", "scr-bell", "scr-tarix", "scr-himoya", "scr-uchish", "scr-maxluq", "scr-qoriq", "scr-issiq", "scr-duel", "scr-vik", "scr-poyga", "scr-dokon", "scr-gazeta", "scr-tosh", "scr-mjang", "scr-xarid", "scr-astro", "scr-osimlik", "scr-trans", "scr-qob", "scr-rek", "scr-blh", "scr-hub", "scr-quiz", "scr-tasks"].forEach(function (q) { $(q).classList.add("hidden"); });
    $("scr-fan").classList.remove("hidden");
    fanRender();
    if (!drData) { drPost({}, function (res) { if (res && res.ok) { drData = res.lessons || {}; if (fanId === id && !$("scr-fan").classList.contains("hidden")) { fanRender(); } } else { dqHolat($("fn-grid"), true, function () { fanOpen(id); }); } }); }
    rekLoad(function () { if (fanId === id && !$("scr-fan").classList.contains("hidden")) { fanMore(); } });
    try { window.scrollTo(0, 0); } catch (e) {}
  }

  function fanRender() {
    var x = drX(), f = drFan(fanId), st = drData && drData[fanId];
    if (!f) { return; }
    $("scr-fan").setAttribute("data-fan", fanId);      // manzara: css/y-darslar.css
    $("fn-kick").textContent = f.ust[lang];
    $("fn-ttl").textContent = f.nom[lang];
    $("fn-ttl").classList.toggle("uzun", f.nom[lang].length > 18);
    var qb = $("fn-qr");
    if (qb) {
      qb.classList.toggle("hidden", (fanId !== "maxluq" && fanId !== "osimlik") || kursN() < 3);      // Qo'riqxona va Issiqxona 3-kursdan
      qb.classList.toggle("is", fanId === "osimlik");
      if (fanId === "osimlik") {      // O'simlikshunoslik: Issiqxonaga yo'l (js/09-issiqxona.js)
        $("fn-qr-im").src = isImg("mandragora", 2);
        $("fn-qr-t").textContent = isX().ttl;
        $("fn-qr-s").textContent = isX().fanS(Math.min(12, Math.floor((st ? st.level : 0) / 3)));
      } else { $("fn-qr-im").src = qrImg("gippo", 2); }
      if (fanId === "maxluq") { $("fn-qr-t").textContent = x.qrT; $("fn-qr-s").textContent = x.qrOpenS(Math.min(11, Math.floor((st ? st.level : 0) / 3))); }
    }
    fanMore();
    var im = $("fn-im");
    im.src = drImg(f.id);
    $("scr-fan").style.setProperty("--dr-rgb", f.rgb);
    var y = dqX(), lv = st ? st.level : 0, jami = st ? st.total : 24, go = $("fn-go"), rekOch = kursN() >= 3;
    $("scr-fan").classList.toggle("yuk", !st);
    $("fn-sum").textContent = !st ? "" : lv >= jami ? x.allDone : x.of(lv, jami);
    $("fn-bar").style.width = Math.round(100 * lv / jami) + "%";
    $("fn-nav").textContent = !st ? "" : lv >= jami ? f.izoh[lang] : dqMavzu(fanId, lv + 1) || f.izoh[lang];
    // Asosiy tugma: navbatdagi dars (yo'riqnoma ham shuni tutadi: .fn-l.now); hammasi o'tilgan bo'lsa - rekord
    go.textContent = lv < jami ? y.bosh(lv + 1) : y.rek;
    go.className = "dr-btn" + (lv < jami ? " fn-l now" : "") + (!st || (lv >= jami && !rekOch) ? " hidden" : "");
    go.onclick = function () { if (lv < jami) { fanLevel(fanId, lv + 1); } else { rekOpen(fanId, "fan"); } };
    $("fn-les-t").textContent = x.lessons;
    $("fn-les-s").textContent = x.lessonsS;
    $("fn-les-s").classList.toggle("hidden", kursN() < 2);          // 1-kursda bellashuv hali yopiq - u haqdagi izoh ham ko'rinmaydi
    if (!st) { dqHolat($("fn-grid"), false, null, 4); return; }
    dqYol($("fn-grid"), f, lv, jami);
  }

  /* Fan yo'li: darslar boblarga bo'lingan, har bob - egri yo'l bo'ylab doirachalar. Navbatdagi bob ochiq, qolgani bir qatorda
     (bosilsa ochiladi). O'tilgan dars qayta o'ynaladi, yopig'i sababini aytadi. */
  var dqOchiq = {};      // {fan: {bob: true/false}} - odam o'zi ochib-yopgani
  function dqYol(box, f, lv, jami) {
    var bir = (DQ_BOB[f.id] || {}).n || 12, soni = Math.ceil(jami / bir), hozir = Math.min(soni - 1, Math.floor(lv / bir)), y = dqX(), x = drX(), qatorda = bir === 9 ? 3 : 4, BAL = 78;
    dqOchiq[f.id] = dqOchiq[f.id] || {};
    box.innerHTML = "";
    var nuqta = function (i) { var q = Math.floor(i / qatorda), u = i % qatorda, ust = q % 2 ? qatorda - 1 - u : u; return [(ust + 0.5) / qatorda * 100, q * BAL + BAL / 2 + (u % 2 ? 7 : -7), q]; };
    var yol = function (n) {
      var d = "";
      for (var i = 0; i < n; i++) {
        var p = nuqta(i), o = i ? nuqta(i - 1) : null;
        if (!o) { d = "M" + p[0].toFixed(2) + " " + p[1]; }
        else if (o[2] === p[2]) { var m = (o[0] + p[0]) / 2; d += " C" + m.toFixed(2) + " " + o[1] + " " + m.toFixed(2) + " " + p[1] + " " + p[0].toFixed(2) + " " + p[1]; }
        else { var ch = o[0] > 50 ? 100 : 0; d += " C" + ch + " " + o[1] + " " + ch + " " + p[1] + " " + p[0].toFixed(2) + " " + p[1]; }
      }
      return d;
    };
    for (var k = 0; k < soni; k++) {
      (function (k) {
        var a = k * bir + 1, b = Math.min(jami, a + bir - 1), n = b - a + 1, otgan = Math.max(0, Math.min(n, lv - a + 1));
        var ochiq = dqOchiq[f.id][k] === undefined ? k === hozir && lv < jami : dqOchiq[f.id][k];
        var bob = drEl("section", "dq-bob" + (otgan >= n ? " tamom" : k === hozir ? " hozir" : lv + 1 < a ? " qulf" : "") + (ochiq ? " ochiq" : ""));
        var h = drEl("button", "dq-bob-h"), t = drEl("span", "dq-bob-t"), bel = drEl("span", "dq-bob-b");
        h.type = "button";
        h.setAttribute("aria-expanded", ochiq ? "true" : "false");
        t.appendChild(drEl("b", "", y.bob(a, b)));
        if (dqBobT(f.id, k)) { t.appendChild(drEl("small", "", dqBobT(f.id, k))); }
        h.appendChild(t);
        if (otgan >= n) { bel.innerHTML = dqSvg(DQ_BELGI); } else if (lv + 1 < a) { bel.innerHTML = dqSvg(DQ_QULF); } else { bel.textContent = otgan + " / " + n; }
        h.appendChild(bel);
        h.insertAdjacentHTML("beforeend", dqSvg(DQ_OQ, "dq-oq"));
        bob.appendChild(h);
        var ich = drEl("div", "dq-yol"), chizildi = false;
        var chiz = function () {
          if (chizildi) { return; }
          chizildi = true;
          var qator = Math.ceil(n / qatorda), bl = qator * BAL;
          ich.style.height = bl + "px";
          ich.innerHTML = '<svg viewBox="0 0 100 ' + bl + '" preserveAspectRatio="none" aria-hidden="true"><path class="a" d="' + yol(n) + '"/>' + (otgan ? '<path class="b" d="' + yol(Math.min(n, otgan + (lv < jami ? 1 : 0))) + '"/>' : "") + "</svg>";
          for (var i = 0; i < n; i++) {
            (function (i) {
              var d = a + i, p = nuqta(i), q = drEl("button", "dq-n" + (d <= lv ? " done" : d === lv + 1 ? " hoz" : " lock"), String(d)), bh = DR_BAHO_K[f.id] && d <= lv ? drBahoGet(f.id, d) : 0;
              q.type = "button";
              q.style.left = p[0] + "%"; q.style.top = p[1] + "px";
              q.setAttribute("aria-label", x.lvl(d) + (d > lv + 1 ? ". " + x.locked : bh ? ". " + x.afBaho[bh - 1] : ""));
              if (bh >= 4) { q.classList.add("bh" + bh); q.insertAdjacentHTML("beforeend", dqSvg(DQ_YULDUZ)); }
              q.addEventListener("click", function () { if (d > lv + 1) { showToast(x.locked); return; } fanLevel(f.id, d); });
              ich.appendChild(q);
            })(i);
          }
        };
        if (ochiq) { chiz(); }
        bob.appendChild(ich);
        h.addEventListener("click", function () {
          ochiq = !ochiq; dqOchiq[f.id][k] = ochiq; chiz();
          bob.classList.toggle("ochiq", ochiq); h.setAttribute("aria-expanded", ochiq ? "true" : "false");
        });
        box.appendChild(bob);
      })(k);
    }
  }

  // Fan sahifasidagi ikki katak: shu fanning bugungi bellashuvi va rekordi (egasi, 2026-10-09: «matritsa» navigatsiya)
  function fanMore() {
    var x = drX(), box = $("fn-more"), st = drData && drData[fanId], c = st && st.contest, r = rekData && rekData[fanId];
    if (!box) { return; }
    box.innerHTML = "";
    var mk = function (kick, ttl, sub, chip, go, belgi) {
      var b = drEl("button", "fn-mc " + belgi);
      b.type = "button";
      b.appendChild(drEl("small", "", kick));
      b.appendChild(drEl("b", "", ttl));
      b.appendChild(drEl("span", "", sub));
      if (chip) { b.appendChild(drEl("em", "", chip)); }
      b.addEventListener("click", go);
      box.appendChild(b);
    };
    // Kursga qarab (egasi, 2026-10-11): Bellashuv katagi 2-kursdan, Rekord katagi 3-kursdan ko'rinadi (bosh sahifadagi qulf bilan bir xil)
    var id = fanId, kn = kursN();
    box.classList.toggle("bitta", kn === 2);
    box.classList.toggle("hidden", kn < 2);
    if (c && kn >= 2) {
      mk(x.blTile, drItemName(id, c.item), c.ms ? x.sec(c.ms) + " · " + x.place(c.place, c.n) : x.bellNone, c.ms ? "" : "+" + c.prizes.top[0], function () { blOpen(id, "fan"); }, "bell");
    }
    if (kn >= 3) mk(x.rekSec, r && r.all ? r.all + " " + rekBir(id) : x.rekGo, r && r.place ? r.place + x.rhOrin + " · " + x.rekPlace(r.place, r.n) : x.rekTileS, "", function () { rekOpen(id, "fan"); }, "rek");
  }

  // Qo'riqxona - Xogvarts bosh sahifasidagi katak (egasi, 2026-10-09: profilda emas)
  function qrHubOpen() { qrKel = "hub"; qrOpen(); }
  function qrSoni() {
    var n = 0;
    try { ((qrData && qrData.list) || []).forEach(function (m) { if (m.got) { n++; } }); } catch (e) {}
    return n;
  }

  /* Profildagi UCHLIK (egasi, 2026-10-09): Fakultet / Tayoqcha / Patronus bitta qatorda - joy tejash uchun. Hech biri
     «tanlangan» emas; katak bosilsa ma'lumot oynasi (nshBox): ta'rif, «Batafsil», «Ulashish». Rasm - doira (A variant).
     Saralanmagan odamda uchlik yo'q - eski Fakultet paneli (saralanish tugmasi bilan) ko'rinadi. */
  /* Uchala oyna BIR XIL tuzilgan (egasi, 2026-10-09 - namuna: fakultet oynasi): qisqa ta'rif + «… haqida batafsil»
     (alohida sahifa) + «…ni ulashish». Tayoqcha: yog'och ta'rifi (WOOD_LORE) → tafsilot sahifasi; Patronus: xarakter →
     xuddi shu sahifa Patronus ko'rinishida (openPatDetail). */
  var PU_TX = {
    uz: { tan: "Tanlang", chaq: "Chaqiring", kut: "Yuklanmoqda", aloqa: "Qayta urinish", wand: "Tayoqcha haqida batafsil", pat: "Patronus haqida batafsil", h1: "Sizning xarakteringiz", h2: "Patronus nima?", h3: "Asarda" },
    ru: { tan: "Выберите", chaq: "Вызовите", kut: "Загрузка", aloqa: "Повторить", wand: "Подробнее о палочке", pat: "Подробнее о Патронусе", h1: "Ваш характер", h2: "Что такое Патронус?", h3: "В книгах" },
    en: { tan: "Choose", chaq: "Cast it", kut: "Loading", aloqa: "Try again", wand: "More about the wand", pat: "More about the Patronus", h1: "Your character", h2: "What is a Patronus?", h3: "In the story" }
  };
  // Har Patronus asarda qanday uchraydi (uz, ru, en) - tafsilot sahifasidagi «Asarda» bo'limi. Yangi Patronus qo'shilsa shu yerga ham yozing.
  var PAT_LORE = {
    stag: ["Garri uchinchi kursda ko'l bo'yida yuzga yaqin dementorni aynan shu bug'u bilan quvib yuborgan. Bug'u — otasi Jeymsning hayvonga aylangandagi qiyofasi: Garri otasini hech qachon ko'rmagan bo'lsa-da, eng og'ir damda uni o'sha himoya qiladi.",
      "На третьем курсе Гарри именно этим оленем прогнал у озера около сотни дементоров. Олень — анимагический облик его отца Джеймса: Гарри никогда не знал отца, но в самую тяжёлую минуту его защищает именно он.",
      "In his third year Harry drove away around a hundred Dementors by the lake with this very stag. The stag is the Animagus form of his father James: Harry never knew him, yet in his darkest hour it is his father who protects him."],
    doe: ["Lilining Patronusi ohu edi. Sneyp uni umr bo'yi sevgani uchun uning Patronusi ham ohu bo'lib qolgan. Aynan shu kumush ohu qish kechasi Garrini o'rmondagi muzlagan ko'lga, Griffindor qilichiga boshlab borgan.",
      "Патронусом Лили была лань. Снегг любил её всю жизнь, и поэтому его Патронус тоже принял облик лани. Именно эта серебряная лань зимней ночью привела Гарри к замёрзшему лесному озеру и мечу Гриффиндора.",
      "Lily's Patronus was a doe. Snape loved her all his life, and so his Patronus took the same shape. It was this silver doe that led Harry through a winter night to a frozen forest pool and the Sword of Gryffindor."],
    otter: ["Germiona bu afsunni Dambldor armiyasi mashg'ulotlarida o'rgangan. Deyarli har afsunni birinchi urinishda uddalaydigan Germiona uchun Patronus eng qiyin afsunlardan biri bo'lgan — bu yerda bilim emas, baxtli xotira kerak.",
      "Гермиона освоила это заклинание на занятиях Отряда Дамблдора. Ей, у которой почти любое заклинание получается с первого раза, Патронус давался труднее всего: здесь нужны не знания, а счастливое воспоминание.",
      "Hermione learned this charm in Dumbledore's Army. For someone who masters almost any spell at the first attempt, the Patronus was one of the hardest: it takes not knowledge but a happy memory."],
    dog: ["Ron Patronusni Dambldor armiyasida, Garrining darslarida o'rgangan. Uning Patronusi — kichik, tinib-tinchimas teryer it: bo'yi kichik, lekin egasidan bir qadam ham ortda qolmaydi.",
      "Рон научился вызывать Патронуса в Отряде Дамблдора, на уроках Гарри. Его Патронус — маленький неугомонный терьер: ростом невелик, но от хозяина не отстаёт ни на шаг.",
      "Ron learned the Patronus in Dumbledore's Army, in Harry's lessons. His is a small, restless terrier: not big, but never a step behind its master."],
    horse: ["Jinni Patronusni Dambldor armiyasida o'rgangan — o'shanda u to'rtinchi kursda edi. Bunday yoshda to'liq shakldagi Patronus chiqarish kam sehrgarning qo'lidan keladi.",
      "Джинни научилась вызывать Патронуса в Отряде Дамблдора — тогда она была на четвёртом курсе. В таком возрасте телесный Патронус удаётся немногим волшебникам.",
      "Ginny learned the Patronus in Dumbledore's Army, when she was only a fourth-year. Few witches or wizards manage a corporeal Patronus at that age."],
    hare: ["Xogvarts jangida dementorlar Garri, Ron va Germionani o'rab olganda, Lunaning kumush quyoni Ernining to'ng'izi va Sheymusning tulkisi bilan birga ularni quvib yuborgan. Luna o'shanda Garriga shunchaki: «Baxtli narsani o'yla», — degan.",
      "В битве за Хогвартс, когда дементоры окружили Гарри, Рона и Гермиону, серебряный заяц Полумны вместе с кабаном Эрни и лисом Симуса отогнал их. Полумна тогда просто сказала Гарри: «Подумай о чём-нибудь счастливом».",
      "At the Battle of Hogwarts, when Dementors closed in on Harry, Ron and Hermione, Luna's silver hare drove them back together with Ernie's boar and Seamus's fox. Luna simply told Harry: “Think of something happy.”"],
    swan: ["Cho Patronusini Dambldor armiyasining Zarur xonadagi mashg'ulotlarida chiqargan. Uning kumush oqqushi xona bo'ylab suzib yurgan.",
      "Чжоу вызвала своего Патронуса на занятиях Отряда Дамблдора в Выручай-комнате. Её серебряный лебедь плавно кружил по комнате.",
      "Cho produced her Patronus in Dumbledore's Army lessons in the Room of Requirement. Her silver swan glided around the room."],
    phoenix: ["Dambldorning Patronusi — feniks, sodiq qushi Foksga o'xshab. Patronus orqali xabar yuborishni aynan Dambldor o'ylab topgan, Feniks jamiyati a'zolari bir-biriga shu yo'l bilan xabar berishgan.",
      "Патронус Дамблдора — феникс, как и его верная птица Фоукс. Именно Дамблдор придумал передавать сообщения с помощью Патронусов: так связывались между собой члены Ордена Феникса.",
      "Dumbledore's Patronus is a phoenix, like his faithful bird Fawkes. It was Dumbledore who devised sending messages by Patronus — the way members of the Order of the Phoenix kept in touch."],
    cat: ["Professor Makgonagall o'zi ham mushukka aylana oladi. Xogvarts jangi oldidan u bir yo'la uchta kumush mushuk chiqarib, fakultet mudirlarini chaqirgani yuborgan — bir vaqtda bir nechta Patronusni boshqarish juda kam sehrgarning qo'lidan keladi.",
      "Профессор Макгонагалл и сама умеет превращаться в кошку. Перед битвой за Хогвартс она вызвала сразу трёх серебряных кошек и отправила их за деканами факультетов — управлять несколькими Патронусами одновременно умеют очень немногие.",
      "Professor McGonagall can turn into a cat herself. Before the Battle of Hogwarts she conjured three silver cats at once and sent them to fetch the Heads of House — very few can direct several Patronuses at the same time."],
    lynx: ["Bill va Flyorning to'yi avjida Kingslining kumush silovsini davraning o'rtasiga tushib, uning ovozi bilan: «Vazirlik quladi. Skrimjer o'ldi. Ular kelishyapti», — degan. Shu ogohlantirish ko'pchilikning hayotini saqlab qolgan.",
      "В разгар свадьбы Билла и Флёр серебряная рысь Кингсли приземлилась посреди гостей и его голосом произнесла: «Министерство пало. Скримджер мёртв. Они идут». Это предупреждение спасло многим жизнь.",
      "In the middle of Bill and Fleur's wedding, Kingsley's silver lynx landed among the guests and spoke in his voice: “The Ministry has fallen. Scrimgeour is dead. They are coming.” That warning saved many lives."],
    weasel: ["To'ydan qochgandan keyin Garri, Ron va Germionaga Artur Uizlining kumush latchasi yetib kelgan: «Oila omon. Javob bermang, bizni kuzatishyapti». Qisqa xabar — lekin ular uchun eng muhimi.",
      "После бегства со свадьбы к Гарри, Рону и Гермионе примчался серебряный горностай Артура Уизли: «Семья в безопасности. Не отвечайте, за нами следят». Короткое послание — но самое важное для них.",
      "After they fled the wedding, Arthur Weasley's silver weasel reached Harry, Ron and Hermione: “Family safe, do not reply, we are being watched.” A short message — and the one that mattered most to them."],
    wolf: ["Tonksning Patronusi ilgari boshqacha edi. Remus Lyupinni sevib qolgach, u katta to'rt oyoqli maxluqqa — bo'riga aylangan. Kuchli his-tuyg'u Patronusning qiyofasini o'zgartira olishiga bu eng yorqin misol.",
      "Раньше Патронус Тонкс был другим. Когда она полюбила Римуса Люпина, он превратился в большое четвероногое существо — волка. Это самый яркий пример того, что сильное чувство может изменить облик Патронуса.",
      "Tonks's Patronus used to be different. After she fell in love with Remus Lupin it became a large four-legged creature — a wolf. It is the clearest example that strong feeling can change a Patronus's shape."],
    goat: ["Xogsmidda o'lim yeguvchilar Garrining bug'usini ko'rib qolishganda, Aberfort o'z Patronusini chiqarib: «Bu bug'u emas, ahmoq, echki!» — degan va ularni chalg'itgan. Qaysarligi shu kecha uch do'stning hayotini saqlab qolgan.",
      "Когда Пожиратели смерти заметили в Хогсмиде оленя Гарри, Аберфорт выпустил своего Патронуса: «Это не олень, болван, а козёл!» — и сбил их с толку. Его упрямство в ту ночь спасло жизнь троим друзьям.",
      "When Death Eaters spotted Harry's stag in Hogsmeade, Aberforth sent out his own Patronus — “That's not a stag, you idiot, it's a goat!” — and threw them off. His stubbornness saved three lives that night."],
    fox: ["Sheymus Dambldor armiyasida birinchi marta Patronus chiqarganda quvonib: «Nimadir junli narsa chiqdi!» — degan. Xogvarts jangida esa uning tulkisi Lunaning quyoni va Ernining to'ng'izi bilan birga dementorlarni Garridan quvib yuborgan.",
      "Когда Симус впервые вызвал Патронуса в Отряде Дамблдора, он обрадовался: «Получилось что-то мохнатое!» А в битве за Хогвартс его лис вместе с зайцем Полумны и кабаном Эрни отогнал дементоров от Гарри.",
      "When Seamus first produced a Patronus in Dumbledore's Army he was thrilled that it was “definitely something hairy”. At the Battle of Hogwarts his fox, with Luna's hare and Ernie's boar, drove the Dementors away from Harry."],
    boar: ["Xogvarts jangida dementorlar Garri, Ron va Germionaga yopirilganda, Ernining kumush to'ng'izi Lunaning quyoni va Sheymusning tulkisi bilan birga ularni ortga uloqtirgan. To'ng'iz Xogvarts gerbi va darvozasida ham bor.",
      "В битве за Хогвартс, когда дементоры набросились на Гарри, Рона и Гермиону, серебряный кабан Эрни вместе с зайцем Полумны и лисом Симуса отбросил их. Кабан есть и на гербе, и на воротах Хогвартса.",
      "At the Battle of Hogwarts, when Dementors swooped on Harry, Ron and Hermione, Ernie's silver boar threw them back together with Luna's hare and Seamus's fox. The boar also appears on Hogwarts's crest and gates."]
  };
  // Patronus tafsiloti: tayoqcha tafsiloti sahifasi (scr-detail) qayta ishlatiladi; «ortga» - profilga
  function openPatDetail() {
    var p = patronus && PATRONUS[patronus], px = patX(), pt = PU_TX[lang] || PU_TX.uz;
    if (!p) { return; }
    $("scr-detail").classList.add("pat");
    $("det-kicker").textContent = px.lbl;
    $("det-back-txt").textContent = T[lang].back;
    $("det-share").textContent = px.share;
    $("det-share").onclick = patShare;
    $("det-art").innerHTML = '<img class="det-rasm" alt="" src="' + patImg(patronus) + '">';
    $("det-title").textContent = p[lang];
    $("det-spec").textContent = p["w_" + lang];
    $("det-famous").classList.add("hidden");
    $("det-h-wood").textContent = pt.h1;
    $("det-wood").textContent = p["n_" + lang];
    var lore = PAT_LORE[patronus];
    $("det-h-core").textContent = lore ? pt.h3 : pt.h2;
    $("det-core").textContent = lore ? lore[lang === "ru" ? 1 : lang === "en" ? 2 : 0] : px.what;
    $("det-b3").classList.toggle("hidden", !lore);
    $("det-h3").textContent = pt.h2;
    $("det-p3").textContent = px.what;
    pmHide();
    $("scr-detail").classList.remove("hidden");
    try { window.scrollTo(0, 0); } catch (e) {}
  }

  function puRender() {
    var box = $("pu"), pm = $("pm");
    if (!box || !pm) { return; }
    var t = T[lang], bor = house !== "none" && !!HOUSES[house], pt = PU_TX[lang] || PU_TX.uz;
    pm.classList.toggle("uchlik", bor);
    box.classList.toggle("hidden", !bor);
    var rs = $("pu-resort");
    rs.classList.toggle("hidden", !(bor && cupMe().can_resort));
    var qt = bor && cupMe().qayta;
    rs.textContent = qt ? qtT("btn") : t.resort;
    rs.onclick = startSorting;
    // Testni qayta topshirish izohi (08-saralash.js QT_TX)
    var iz = $("pu-qt-iz");
    if (!iz) { iz = drEl("p", "pu-qt-iz"); iz.id = "pu-qt-iz"; rs.parentNode.insertBefore(iz, rs.nextSibling); }
    iz.textContent = qt ? qtT("iz") : "";
    iz.classList.toggle("hidden", !qt);
    if (!bor) { return; }
    box.innerHTML = "";
    var katak = function (lbl, src, nom, cls, fn) {
      var b = drEl("button", "pu-c" + (cls ? " " + cls : ""));
      b.type = "button";
      b.appendChild(drEl("small", "", lbl));
      var im = drEl("span", "pu-im"), img = document.createElement("img");
      img.alt = ""; img.src = src;
      im.appendChild(img);
      b.appendChild(im);
      b.appendChild(drEl("b", "", nom));
      b.addEventListener("click", fn);
      box.appendChild(b);
    };
    // Fakultet
    var hh = HOUSES[house], hx = UY_XAR[lang] || UY_XAR.uz;
    katak(t.houseLbl, IMG_DIR + hh.img, hh[lang], "gerb", function () {
      // Direktor (egasi, 2026-10-24): fakultet emas - sahifasi va ulashish yo'q
      if (hh.direktor) { nshBox({ x: true, codes: ["x"], srcs: [IMG_DIR + hh.img], crest: true, kick: hh[lang], title: DIREKTOR_ISM, text: hh["note_" + lang] || hh.note_uz }); return; }
      nshBox({ x: true, codes: ["x"], srcs: [IMG_DIR + hh.img], crest: true, kick: t.houseLbl, title: hh[lang] || "", text: hx[house] || "",
               more: { label: hx.more, fn: function () { pmUy = true; pmHide(); try { openHouse(house); } catch (e) { pmUy = false; pmShow(); } } },
               more2: { label: al("uyShare"), fn: function () { uyShare(); } } });
    });
    // Tayoqcha
    if (wand) {
      var ws = IMG_DIR + "tayoqcha/" + wand.wood + ".webp", wn = WOODS[wand.wood][lang];
      katak(t.wandLbl, ws, wn, "", function () {
        nshBox({ x: true, codes: ["x"], srcs: [ws], kick: t.wandLbl, title: wn, text: WOOD_LORE[wand.wood][lang],
                 more: { label: pt.wand, fn: openWandDetail }, more2: { label: TQ_TX[lang] || TQ_TX.uz, fn: tqShare } });
      });
    } else {
      katak(t.wandLbl, IMG_DIR + "tayoqcha/quti.webp", pt.tan, "yoq", function () {
        nshBox({ x: true, codes: ["x"], srcs: [IMG_DIR + "tayoqcha/quti.webp"], kick: t.wandLbl, title: t.wandNone, text: t.wandNote, more: { label: t.wandCta, fn: startWand } });
      });
    }
    // Patronus
    var px = patX(), p = patronus && PATRONUS[patronus];
    if (p) {
      katak(px.lbl, patImg(patronus), p[lang], "pat", function () {
        nshBox({ x: true, codes: ["x"], srcs: [patImg(patronus)], kick: px.lbl, title: p[lang], text: p["n_" + lang],
                 more: { label: pt.pat, fn: openPatDetail }, more2: { label: px.share, fn: patShare } });
      });
    } else if (patHol !== "bor") {                  // server hali javob bermagan: «Chaqiring» deyilmaydi (Patronusi bo'lishi mumkin)
      katak(px.lbl, patImg("mist"), patHol === "xato" ? pt.aloqa : pt.kut, "yoq", function () { patLoad(function () {}); puRender(); });
    } else {
      katak(px.lbl, patImg("mist"), pt.chaq, "yoq", function () {
        nshBox({ x: true, codes: ["x"], srcs: [patImg("mist")], kick: px.lbl, title: px.none, text: px.noneS, more: { label: px.cta, fn: startPatronus } });
      });
    }
  }

  // Profil sahifasidagi qator: Qobiliyatlar
  function pmDarsRows() {
    var x = drX(), ichkarida = false;
    try { ichkarida = hasHouse(); } catch (e) {}
    var b = $("pm-qob");
    if (!b) { return; }
    b.classList.toggle("hidden", !ichkarida);
    if (!ichkarida) { return; }
    $("pm-qob-t").textContent = x.qobBtn;
    $("pm-qob-s").textContent = x.qobBtnS;
    b.onclick = function () { qobKel = "pm"; $("pm").classList.add("hidden"); qobOpen(); };
  }

  // N-darsni ochish
  function fanLevel(id, n) {
    try { window.localStorage.setItem(TK("hp_dq_fan"), id); } catch (e) {}
    if (id === "afsun") { afOpen(false, n); }
    else if (id === "iksir") { ikOpen(false, n); }
    else if (id === "tarix") { trOpen(n); }
    else if (id === "himoya") { hmOpen(false, n); }
    else if (id === "uchish") { uchOpen(false, n); }
    else if (id === "maxluq") { mxOpen(false, n); }
    else if (id === "astro") { ylOpen(false, n); }
    else if (id === "osimlik") { osOpen(false, n); }
    else if (id === "trans") { tfOpen(false, n); }
  }

  // Dars o'tildi: bosqich serverda oshadi (faqat navbatdagi dars). Ball berilmaydi. cb(yangi: true/false/null)
  function drDone(id, level, cb) {
    if (drBusy) { setTimeout(function () { drDone(id, level, cb); }, 300); return; }      // boshqa so'rov ketyapti: natija yo'qolmasin
    drBusy = true;
    var so = { done: id, level: level };
    if (drBahoOx && drBahoOx.fan === id && drBahoOx.n === level) { so.grade = drBahoOx.b; }
    drPost(so, function (res) {
      drBusy = false;
      if (!res || !res.ok) { showToast(drX().fail, "err"); cb(null); return; }
      drData = res.lessons || drData;
      try { sqDone("dars"); } catch (e) {}                     // Shokolad qurbaqa: «bitta dars o'ting» (qayta o'ynalgani ham)
      if (res["new"]) { try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("success"); } } catch (e) {} }
      if (res["new"] && id === "osimlik" && level % 3 === 0) { try { isSeed(level); } catch (e) {} }      // yangi urug' - Issiqxonaga
      cb(!!res["new"]);
    });
  }

  function drShowGame(scr) {
    ["scr-dars", "scr-afsun", "scr-iksir", "scr-bell", "scr-blh", "scr-fan", "scr-tarix", "scr-himoya", "scr-uchish", "scr-maxluq", "scr-qoriq", "scr-issiq", "scr-duel", "scr-vik", "scr-poyga", "scr-dokon", "scr-gazeta", "scr-tosh", "scr-mjang", "scr-xarid", "scr-astro", "scr-osimlik", "scr-trans", "scr-qob", "scr-rek"].forEach(function (id) { $(id).classList.toggle("hidden", id !== scr); });
    try { $(scr).classList.remove("natija"); } catch (e) {}
    try { window.scrollTo(0, 0); } catch (e) {}
    try { [].forEach.call(document.querySelectorAll(".fy-qanday"), function (b) { b.textContent = fyX().qanday; }); } catch (e) {}
  }

  // Dars oxiridagi natija paneli (hamma o'yinda bir xil): keyingi dars yoki ro'yxatga qaytish
  /* DARS NATIJASI - TO'QQIZ FANDA BIR XIL (egasi, 2026-10-11: «yakunlanish sahifalarini bitta tizimga keltirish»):
     tepada baho (Tarixda - to'g'ri javoblar), professorning katta rasmi, nomi va xulosasi, holat qatori, tugmalar.
     Natija paytida sahifadagi boshqa narsalar (afsun nomi, qozon, fan nomi) yashiriladi - .screen.natija (css).
     o = {fan, box, daraja, sc: {baho, izoh} | tarix: {ok, jami, hol}, izoh, kayf, gap, otdi, yangi, past (o'tmaganda matn),
          qayta: funksiya, tozala: funksiya (ro'yxatga qaytishda), qoshimcha: funksiya(box, birinchiTugma)} */
  var DR_PROF = { tarix: "binns", afsun: "flitvik", iksir: "sneyp", himoya: "lyupin", uchish: "xuch", maxluq: "xagrid", astro: "sinistra", osimlik: "sprout", trans: "makgonagall" };
  function drNatija(o) {
    var x = drX(), box = o.box, fan = o.fan, st = drData && drData[fan], ekran = box.closest(".screen"), i; tovush(o.otdi ? "yutuq" : "past");
    var baho = o.sc ? o.sc.baho : o.otdi ? 5 : 2;
    var kayf = o.kayf || (baho >= 5 ? "zor" : baho === 4 ? "yaxshi" : baho === 3 ? "maslahat" : "xafa");
    if (ekran) { ekran.classList.add("natija"); ekran.style.setProperty("--dr-rgb", drFan(fan).rgb); }
    box.innerHTML = "";
    var bh = drEl("div", "af-baho b" + baho), pp = drEl("span", "af-baho-p");
    if (o.tarix) { pp.className += " chiziq"; for (i = 0; i < o.tarix.jami; i++) { pp.appendChild(drEl("i", o.tarix.hol && o.tarix.hol[i] === 1 ? "on" : "")); } }
    else { for (i = 1; i <= 5; i++) { var yl2 = drEl("i", i <= baho ? "on" : ""); yl2.innerHTML = dqSvg(DQ_YULDUZ); pp.appendChild(yl2); } }
    bh.appendChild(drEl("small", "af-baho-k", o.tarix ? x.natT : x.afBahoT));
    bh.appendChild(drEl("b", "af-baho-n", o.tarix ? o.tarix.ok + " / " + o.tarix.jami : x.afBaho[baho - 1]));
    bh.appendChild(pp);
    bh.appendChild(drEl("span", "af-baho-s", o.izoh || (o.sc && (o.sc.izoh || (x.afAcc(o.sc.acc) + " · " + x.afVaqt(o.sc.vaqt, o.sc.n)))) || ""));
    box.appendChild(bh);
    var fi = document.createElement("img");
    fi.className = "af-fl-big"; fi.alt = ""; fi.src = IMG_DIR + DR_PROF[fan] + "/" + kayf + ".webp";
    box.appendChild(fi);
    box.appendChild(drEl("small", "af-baho-k", drFan(fan).ust[lang]));
    box.appendChild(drEl("p", "dr-res-t", "«" + o.gap + "»"));
    if (!o.aytildi) { o.aytildi = true; setTimeout(function () { profOvoz(fan, o.gap, 800, box); }, 0); }      // natija qayta saqlansa takrorlanmaydi; box hozir ochiladi
    var saqlanmadi = o.otdi && (o.yangi === null || o.yangi === undefined);
    if (!o.otdi) { box.appendChild(drEl("p", "dr-res-s", o.past || x.afLow)); }
    else if (o.yangi === true) { var ot = drEl("b", "dr-res-p", x.passed(o.daraja)); ot.insertAdjacentHTML("afterbegin", dqSvg(DQ_BELGI)); box.appendChild(ot); }
    else if (o.yangi === false) { box.appendChild(drEl("small", "dr-res-s", x.again2)); }
    else { box.appendChild(drEl("p", "dr-res-s bad", dqX().saqXato)); }
    var tugma = function (cls, matn, fn) { var b = drEl("button", cls, matn); b.type = "button"; b.addEventListener("click", fn); box.appendChild(b); return b; };
    if (!o.otdi) { tugma("dr-btn", x.retry, function () { o.qayta(); }); }
    else if (saqlanmadi) { var sb = tugma("dr-btn", dqX().saqla, function () { sb.disabled = true; drDone(fan, o.daraja, function (q) { if (!box.closest(".screen").classList.contains("hidden")) { o.yangi = q; drNatija(o); } }); }); }
    else if (st && o.daraja < st.total && o.daraja <= st.level) { tugma("dr-btn", x.next + " · " + x.lvl(o.daraja + 1), function () { fanLevel(fan, o.daraja + 1); }); }
    tugma("dr-btn ikkinchi", x.toList, function () { if (o.tozala) { o.tozala(); } fanOpen(fan); });
    if (o.qoshimcha) { o.qoshimcha(box, box.querySelector(".dr-btn")); }
    box.classList.remove("hidden");
    try { window.scrollTo(0, 0); } catch (e) {}
  }

  /* ================= SEHRGARLIK TARIXI: savol-javob =================
     Dars: 6 yangi + 2 takror savol (soni serverdan), javob darhol tekshiriladi (to'g'risi yashil); dars faqat
     HAMMA savolga to'g'ri javob berilsa o'tadi (egasi, 2026-10-08).
     Bellashuv: 10 savol, to'g'ri javob ko'rsatilmaydi - javoblar serverga ketadi, u tekshiradi. */
  var tr = null;      // {qs, i, ok, bell, level, need, lock}

  function trOpen(n) {
    drShowGame("scr-tarix");
    var x = drX(), f = drFan("tarix");
    $("tr-kick").textContent = f.nom[lang];
    $("tr-ttl").textContent = f.ust[lang];
    $("tr-today").textContent = x.lvl(n);
    dqBosh4("tr");
    $("tr-timer").classList.add("hidden");
    $("tr-res").classList.add("hidden");
    $("tr-q").textContent = x.loadQ;
    $("tr-step").textContent = "";
    $("tr-opts").innerHTML = "";
    tr = null;
    drPost({ quiz: n, lang: lang }, function (res) {
      if ($("scr-tarix").classList.contains("hidden")) { return; }
      if (!res || !res.ok || !res.questions || !res.questions.length) { showToast(res && res.error === "locked" ? x.locked : x.fail, "err"); fanOpen("tarix"); return; }
      trStart(res.questions, false, n, res.need);
    });
  }

  // Rekord: tasodifiy savollar, birinchi xatoda tugaydi
  function trRek() {
    var x = drX();
    drShowGame("scr-tarix");
    $("tr-kick").textContent = drFan("tarix").nom[lang];
    $("tr-ttl").textContent = drFan("tarix").ust[lang];
    $("tr-today").textContent = x.rekT;
    dqBosh4("tr");
    $("tr-timer").classList.add("hidden");
    $("tr-res").classList.add("hidden");
    $("tr-q").textContent = x.loadQ;
    $("tr-step").textContent = "";
    $("tr-opts").innerHTML = "";
    tr = null;
    drPost({ quiz_rek: 1, lang: lang }, function (res) {
      if ($("scr-tarix").classList.contains("hidden")) { return; }
      if (!res || !res.ok || !res.questions || !res.questions.length) { showToast(x.fail, "err"); rekQayt(); return; }
      trStart(res.questions, false, 0, 0, true);
    });
  }
  function trStart(qs, bell, level, need, rek) {
    var x = drX();
    tr = { qs: qs, i: 0, ok: 0, bell: !!bell, rek: !!rek, level: level, need: need || qs.length, lock: false, esl: bell ? 0 : dkDaraja("eslatgich") };
    if (qrYordam(["kalamush"], bell || rek).kalamush) { tr.need = Math.max(1, tr.need - 1); }
    if (bell) {
      drShowGame("scr-tarix");
      $("tr-kick").textContent = drFan("tarix").nom[lang];
      $("tr-ttl").textContent = drFan("tarix").ust[lang];
      $("tr-today").textContent = x.bell;
      dqBosh4("tr");
      $("tr-res").classList.add("hidden");
    }
    $("tr-timer").classList.toggle("hidden", !bell);
    $("tr-stage").classList.remove("hidden");
    $("scr-tarix").style.setProperty("--dr-rgb", drFan("tarix").rgb);
    $("tr-qanday").classList.toggle("hidden", !!(bell || rek));
    trPaint();
    if (!bell && !rek) { fyTarix(); }        // birinchi darsda yo'riqnoma (js/09-yoriqnoma-fanlar.js)
  }

  /* Professor Binns (arvoh o'qituvchi) izoh beradi - boshqa fanlardagi professor qolipida (egasi, 2026-10-11: sahifa bezaldi).
     Rasmlar img/binns/zor|yaxshi|maslahat|xafa.webp (asl: dizayn-tizimi/binns/). */
  var TR_BN = {
    uz: { bosh: "Savolni o'qing va javobni tanlang.", ok: ["To'g'ri!", "Aynan shunday.", "Barakalla, daftarga yozib qo'ydim."], zor: "Ketma-ket to'g'ri — a'lo!", yoq: "Afsus… To'g'ri javob yashil rangda.", bell: "Javob qabul qilindi.",
          nZor: "Birorta ham xato yo'q. Bunday o'quvchini anchadan beri ko'rmagan edim.", nYax: "Yaxshi. Dars o'tildi.", nOz: "Oz qoldi. Konspektni yana bir o'qib, qayta keling.", nYom: "Hm… Siz darsda uxlab qolgan ko'rinasiz. Qaytadan." },
    ru: { bosh: "Прочитайте вопрос и выберите ответ.", ok: ["Верно!", "Именно так.", "Молодец, записал в журнал."], zor: "Подряд верно — превосходно!", yoq: "Увы… Верный ответ выделен зелёным.", bell: "Ответ принят.",
          nZor: "Ни одной ошибки. Давно я не встречал такого ученика.", nYax: "Хорошо. Урок пройден.", nOz: "Почти. Перечитайте конспект и возвращайтесь.", nYom: "Хм… Похоже, вы проспали урок. Ещё раз." },
    en: { bosh: "Read the question and choose an answer.", ok: ["Correct!", "Exactly so.", "Well done, noted in my register."], zor: "Right again — outstanding!", yoq: "Alas… The right answer is in green.", bell: "Answer recorded.",
          nZor: "Not a single mistake. I have not seen such a pupil in a long while.", nYax: "Good. Lesson passed.", nOz: "Nearly there. Reread your notes and come back.", nYom: "Hm… You seem to have slept through the lesson. Once more." }
  };
  function trBinns(kayf, matn) {
    var im = $("tr-bn-im");
    if (im && im.getAttribute("data-k") !== kayf) { im.setAttribute("data-k", kayf); im.src = IMG_DIR + "binns/" + kayf + ".webp"; }
    $("tr-bn-t").textContent = matn;
    $("tr-bn-t").classList.toggle("bad", kayf === "xafa");
  }
  // Tepadagi chiziqchalar: har savolga bittadan (to'g'ri - yashil, xato - qizil, hozirgisi - yorug')
  function trProg() {
    var box = $("tr-prog"), n = tr.qs.length;
    box.innerHTML = "";
    box.classList.toggle("hidden", n > 14);              // rekord (60 savol) - chiziqcha sig'maydi
    if (n > 14) { return; }
    for (var k = 0; k < n; k++) {
      var h = tr.hol && tr.hol[k];
      box.appendChild(drEl("i", h === 1 ? "ok" : h === -1 ? "no" : h === 2 ? "bor" : k === tr.i ? "hoz" : ""));
    }
  }

  function trPaint() {
    if (!tr) { return; }
    var x = drX(), q = tr.qs[tr.i], box = $("tr-opts"), bn = TR_BN[lang] || TR_BN.uz;
    $("tr-step").textContent = x.trQ(tr.i + 1, tr.qs.length);
    $("tr-q").textContent = q.q;
    trProg();
    if (!tr.i) { ["zor", "yaxshi", "maslahat", "xafa"].forEach(function (k) { var im = new Image(); im.src = IMG_DIR + "binns/" + k + ".webp"; }); }
    trBinns("maslahat", bn.bosh);
    if (!tr.i && !tr.bell && !tr.rek && !fyKerak("tarix", "asos")) { profOvoz("tarix", bn.bosh, 600, $("scr-tarix"), true); }
    box.innerHTML = "";
    // do'kon: eslatgich - birinchi tr.esl ta savolda bitta noto'g'ri javob o'chiriladi (to'g'ri javob ilovaga faqat darsda keladi)
    var ochadi = -1;
    if (tr.esl > 0 && tr.i < tr.esl && typeof q.c === "number" && q.a.length > 2) {
      ochadi = (q.c + 1 + (tr.i * 7 + (tr.level || 0)) % (q.a.length - 1)) % q.a.length;
      if (!tr.i) { dkXabar("eslatgich", "esl"); }
    }
    q.a.forEach(function (matn, k) {
      var b = drEl("button", "tr-o" + (k === ochadi ? " dk-och" : ""));
      if (k === ochadi) { b.disabled = true; }
      b.appendChild(drEl("i", "", "ABCDEF".charAt(k)));
      b.appendChild(drEl("span", "", matn));
      b.type = "button";
      b.addEventListener("click", function () { trPick(k, b); });
      box.appendChild(b);
    });
  }

  function trPick(k, btn) {
    if (!tr || tr.lock) { return; }
    var q = tr.qs[tr.i], kut = 220;
    tr.lock = true;
    var bn = TR_BN[lang] || TR_BN.uz;
    tr.hol = tr.hol || [];
    if (tr.bell) {
      if (bl) { bl.answers.push(k); }
      btn.classList.add("tanlandi");
      tr.hol[tr.i] = 2;
      trBinns("yaxshi", bn.bell);
    } else {
      var togri = k === q.c;
      if (togri) { tr.ok++; } else { tr.xato = true; }
      tr.ket = togri ? (tr.ket || 0) + 1 : 0;
      tr.hol[tr.i] = togri ? 1 : -1;
      trBinns(togri ? (tr.ket >= 3 ? "zor" : "yaxshi") : "xafa", togri ? (tr.ket >= 3 ? bn.zor : bn.ok[tr.i % bn.ok.length]) : bn.yoq);
      // ovozda: ketma-ket maqtov bir marta (3-to'g'rida), xatoda faqat «Afsus…»; oxirgi savolda jim - natija gapi keladi
      if (!tr.rek && !tr.yoriq && tr.i < tr.qs.length - 1 && tr.ket <= 3) { profOvoz("tarix", togri ? (tr.ket === 3 ? bn.zor : bn.ok[tr.i % bn.ok.length]) : "Afsus…", 250, $("scr-tarix")); }
      btn.classList.add(togri ? "togri" : "xato");
      if (!togri) { var t = $("tr-opts").children[q.c]; if (t) { t.classList.add("togri"); } }
      try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred(togri ? "success" : "error"); } } catch (e) {} tovush(togri ? "togri" : "xato");
      kut = togri ? 750 : 1500;
    }
    trProg();
    var me0 = tr;
    setTimeout(function davom() {
      if (!tr || tr !== me0) { return; }
      if (tr.yoriq) { setTimeout(davom, 200); return; }          // yo'riqnoma o'qilguncha javoblar ekranda turadi
      if (tr.rek && (tr.xato || tr.i + 1 >= tr.qs.length)) {
        var tsc = tr.ok;
        tr = null;
        $("tr-stage").classList.add("hidden");
        rekEnd("tarix", tsc, $("tr-res"));
        return;
      }
      tr.lock = false;
      tr.i++;
      if (tr.i < tr.qs.length) { trPaint(); return; }
      trEnd();
    }, kut);
  }

  function trEnd() {
    var x = drX(), t = tr, box = $("tr-res");
    $("tr-stage").classList.add("hidden");
    if (t.bell) { tr = null; blFinish(box); return; }
    var bn = TR_BN[lang] || TR_BN.uz, otdi = t.ok >= t.need, toliq = t.ok >= t.qs.length, yarim = t.ok * 2 >= t.qs.length;
    var o = { fan: "tarix", box: box, daraja: t.level, tarix: { ok: t.ok, jami: t.qs.length, hol: t.hol || [] }, izoh: x.trTog, otdi: otdi,
              kayf: otdi ? (toliq ? "zor" : "yaxshi") : yarim ? "maslahat" : "xafa", gap: otdi ? (toliq ? bn.nZor : bn.nYax) : yarim ? bn.nOz : bn.nYom,
              past: x.trFail(t.need, t.qs.length), qayta: function () { trOpen(t.level); }, tozala: function () { tr = null; } };
    if (otdi) { drDone("tarix", t.level, function (yangi) { o.yangi = yangi; drNatija(o); }); return; }
    drNatija(o);
  }

  /* ================= AFSUNLAR: tayoqcha harakatini chizish =================
     Shakl 0..1 kvadrat ichidagi nuqtalar. Uch urinish: chiziq ko'rinadi -> xira -> yoddan. */
  function afArc(cx, cy, r, a0, a1, n) {
    var p = [];
    for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
    return p;
  }
  function afWave() { var p = []; for (var i = 0; i <= 24; i++) { var t = i / 24; p.push([0.12 + 0.76 * t, 0.5 - 0.2 * Math.sin(t * Math.PI * 3)]); } return p; }
  function afSpiral() {
    var p = [];
    for (var i = 0; i <= 40; i++) { var t = i / 40, a = -Math.PI / 2 + t * Math.PI * 3.5, r = 0.08 + 0.3 * t; p.push([0.5 + r * Math.cos(a), 0.5 + r * Math.sin(a)]); }
    return p;
  }
  function afSakkiz() {
    var p = [];
    for (var i = 0; i <= 40; i++) { var t = i / 40 * Math.PI * 2; p.push([0.5 + 0.32 * Math.sin(t), 0.5 + 0.2 * Math.sin(2 * t)]); }
    return p;
  }
  var AF = {
    lumos:        { s: [[0.2, 0.8], [0.5, 0.18], [0.8, 0.8]],
                    uz: ["Lumos", "Tayoqcha uchida yorug'lik yoqadi."], ru: ["Люмос", "Зажигает свет на кончике палочки."], en: ["Lumos", "Lights the tip of the wand."] },
    leviosa:      { s: [[0.14, 0.34], [0.22, 0.52], [0.36, 0.62], [0.52, 0.6], [0.66, 0.5], [0.76, 0.34], [0.84, 0.14]],
                    uz: ["Vingardium Leviosa", "Buyumni havoga ko'taradi. «Silkitib, keyin siltang!»"], ru: ["Вингардиум Левиоса", "Поднимает предмет в воздух. «Взмахнуть и рассечь!»"], en: ["Wingardium Leviosa", "Makes an object fly. “Swish and flick!”"] },
    alohomora:    { s: [[0.72, 0.2], [0.5, 0.16], [0.32, 0.26], [0.34, 0.42], [0.5, 0.5], [0.66, 0.58], [0.68, 0.74], [0.5, 0.84], [0.28, 0.8]],
                    uz: ["Aloxomora", "Qulflangan eshikni ochadi."], ru: ["Алохомора", "Открывает запертую дверь."], en: ["Alohomora", "Opens a locked door."] },
    expelliarmus: { s: [[0.2, 0.25], [0.78, 0.25], [0.26, 0.62], [0.82, 0.62]],
                    uz: ["Ekspelliarmus", "Raqibning qo'lidan tayoqchasini uchirib yuboradi."], ru: ["Экспеллиармус", "Выбивает палочку из рук противника."], en: ["Expelliarmus", "Knocks the wand out of an opponent's hand."] },
    accio:        { s: afArc(0.5, 0.3, 0.36, 0, Math.PI, 20),
                    uz: ["Aksio", "Uzoqdagi buyumni o'ziga chaqiradi."], ru: ["Акцио", "Призывает предмет издалека."], en: ["Accio", "Summons an object from afar."] },
    protego:      { s: [[0.25, 0.22], [0.75, 0.22], [0.75, 0.52], [0.5, 0.86], [0.25, 0.52], [0.25, 0.22]],
                    uz: ["Protego", "Sehrli qalqon hosil qiladi."], ru: ["Протего", "Создаёт магический щит."], en: ["Protego", "Casts a magical shield."] },
    incendio:     { s: [[0.18, 0.3], [0.34, 0.76], [0.5, 0.38], [0.66, 0.76], [0.82, 0.3]],
                    uz: ["Insendio", "Olov yoqadi."], ru: ["Инсендио", "Зажигает огонь."], en: ["Incendio", "Starts a fire."] },
    reparo:       { s: [[0.5, 0.18], [0.82, 0.76], [0.18, 0.76], [0.5, 0.18]],
                    uz: ["Reparo", "Singan buyumni tiklaydi."], ru: ["Репаро", "Чинит сломанную вещь."], en: ["Reparo", "Mends a broken object."] },
    stupefy:      { s: [[0.62, 0.14], [0.34, 0.5], [0.62, 0.5], [0.36, 0.88]],
                    uz: ["Stupefay", "Raqibni karaxt qiladi."], ru: ["Остолбеней", "Оглушает противника."], en: ["Stupefy", "Stuns an opponent."] },
    aguamenti:    { s: afWave(),
                    uz: ["Aguamenti", "Tayoqchadan suv oqizadi."], ru: ["Агуаменти", "Вызывает струю воды из палочки."], en: ["Aguamenti", "Shoots water from the wand."] },
    nox:          { s: [[0.2, 0.2], [0.5, 0.82], [0.8, 0.2]],
                    uz: ["Noks", "Tayoqchadagi yorug'likni o'chiradi."], ru: ["Нокс", "Гасит свет на палочке."], en: ["Nox", "Puts out the wand's light."] },
    patronum:     { s: afSpiral(),
                    uz: ["Ekspekto Patronum", "Dementorlardan himoya qiluvchi Patronusni chaqiradi."], ru: ["Экспекто Патронум", "Вызывает Патронуса — защитника от дементоров."], en: ["Expecto Patronum", "Conjures a Patronus against Dementors."] },
    petrificus:   { s: [[0.25, 0.82], [0.25, 0.22], [0.75, 0.22], [0.75, 0.82]],
                    uz: ["Petrifikus Totalus", "Raqibning butun tanasini qotirib qo'yadi."], ru: ["Петрификус Тоталус", "Полностью обездвиживает противника."], en: ["Petrificus Totalus", "Binds the whole body of an opponent."] },
    impedimenta:  { s: [[0.15, 0.3], [0.85, 0.3], [0.85, 0.7], [0.15, 0.7]],
                    uz: ["Impedimenta", "Yaqinlashayotgan raqibni sekinlashtiradi yoki to'xtatadi."], ru: ["Импедимента", "Замедляет или останавливает приближающегося противника."], en: ["Impedimenta", "Slows or stops an approaching attacker."] },
    riddikulus:   { s: afArc(0.5, 0.5, 0.3, -Math.PI / 2, Math.PI * 1.5, 32),
                    uz: ["Ridikulus", "Boggartni kulgili narsaga aylantiradi."], ru: ["Ридикулус", "Превращает боггарта во что-то смешное."], en: ["Riddikulus", "Turns a Boggart into something funny."] },
    finite:       { s: [[0.2, 0.2], [0.8, 0.8]],
                    uz: ["Finite Inkantatem", "Amal qilayotgan afsunlarni to'xtatadi."], ru: ["Фините Инкантатем", "Прекращает действие заклинаний."], en: ["Finite Incantatem", "Ends the effects of spells."] },
    reducto:      { s: [[0.25, 0.2], [0.78, 0.5], [0.25, 0.8]],
                    uz: ["Redukto", "Qattiq to'siqni parcha-parcha qiladi."], ru: ["Редукто", "Разбивает твёрдую преграду на куски."], en: ["Reducto", "Blasts a solid obstacle to pieces."] },
    diffindo:     { s: [[0.18, 0.5], [0.4, 0.78], [0.84, 0.2]],
                    uz: ["Diffindo", "Buyumni kesadi yoki yirtadi."], ru: ["Диффиндо", "Разрезает или разрывает предмет."], en: ["Diffindo", "Cuts or rips an object."] },
    episkey:      { s: afArc(0.5, 0.72, 0.34, Math.PI, Math.PI * 2, 20),
                    uz: ["Episkey", "Yengil jarohatlarni davolaydi."], ru: ["Эпискеи", "Залечивает лёгкие травмы."], en: ["Episkey", "Heals minor injuries."] },
    silencio:     { s: [[0.82, 0.32], [0.2, 0.32], [0.2, 0.74]],
                    uz: ["Silensio", "Ovozni o'chirib qo'yadi."], ru: ["Силенцио", "Лишает голоса."], en: ["Silencio", "Silences its target."] },
    engorgio:     { s: [[0.25, 0.25], [0.75, 0.25], [0.75, 0.75], [0.25, 0.75], [0.25, 0.25]],
                    uz: ["Engorgio", "Buyumni kattalashtiradi."], ru: ["Энгоргио", "Увеличивает предмет."], en: ["Engorgio", "Makes an object grow."] },
    reducio:      { s: [[0.5, 0.15], [0.8, 0.5], [0.5, 0.85], [0.2, 0.5], [0.5, 0.15]],
                    uz: ["Redusio", "Buyumni kichraytiradi."], ru: ["Редуцио", "Уменьшает предмет."], en: ["Reducio", "Makes an object shrink."] },
    colloportus:  { s: afArc(0.5, 0.32, 0.17, Math.PI / 2, Math.PI * 2.5, 24).concat([[0.5, 0.88]]),
                    uz: ["Kolloportus", "Eshikni sehr bilan qulflaydi."], ru: ["Коллопортус", "Запирает дверь волшебством."], en: ["Colloportus", "Magically locks a door."] },
    obliviate:    { s: afSakkiz(), sakkiz: true,
                    uz: ["Obliviate", "Xotiradan voqeani o'chirib tashlaydi."], ru: ["Обливиэйт", "Стирает событие из памяти."], en: ["Obliviate", "Erases a memory."] }
  };
  // Vaziyatlar (25-36-darslar): afsun nomi aytilmaydi - o'quvchi o'zi topadi
  var AF_VAZ = {
    lumos: ["Yo'lak zim-ziyo, hech narsa ko'rinmayapti.", "В коридоре кромешная тьма, ничего не видно.", "The corridor is pitch-dark; you can't see a thing."],
    leviosa: ["Partadagi patni havoga ko'tarish kerak.", "Нужно поднять перо с парты в воздух.", "You need to make the feather on your desk fly."],
    alohomora: ["Eshik qulflangan, kalit esa yo'q.", "Дверь заперта, а ключа нет.", "The door is locked and there is no key."],
    expelliarmus: ["Raqib tayoqchasini sizga o'qtaldi — uni qurolsizlantiring.", "Противник навёл на вас палочку — обезоружьте его.", "An opponent points a wand at you — disarm them."],
    accio: ["Supurgingiz uzoqda qolib ketdi — uni chaqirish kerak.", "Ваша метла осталась далеко — её нужно призвать.", "Your broom is far away — you need to summon it."],
    protego: ["Sizga qarab afsun uchib kelyapti!", "В вас летит заклинание!", "A spell is flying straight at you!"],
    incendio: ["Kamin o'chib qolgan, xona sovuq.", "Камин погас, в комнате холодно.", "The fire has gone out and the room is cold."],
    reparo: ["Ko'zoynagingiz sinib qoldi.", "Ваши очки разбились.", "Your glasses are broken."],
    stupefy: ["Hujum qilayotgan raqibni karaxt qilish kerak.", "Нужно оглушить нападающего противника.", "You need to stun an attacker."],
    aguamenti: ["Parda yonib ketdi — tezda suv kerak!", "Загорелась штора — срочно нужна вода!", "The curtain is on fire — you need water, fast!"],
    nox: ["Tayoqchangiz yonib turibdi — sizni payqab qolishlari mumkin.", "Ваша палочка светится — вас могут заметить.", "Your wand is lit — you might be spotted."],
    patronum: ["Dementorlar yaqinlashmoqda, havo muzlab ketdi.", "Приближаются дементоры, воздух леденеет.", "Dementors are closing in and the air turns icy."],
    petrificus: ["Kimdir yo'lingizni to'smoqda — uni qimirlamaydigan qilib qo'ying.", "Кто-то преграждает вам путь — обездвижьте его.", "Someone is blocking your way — make them unable to move."],
    impedimenta: ["Sizni quvib kelayotganlarni sekinlashtirish kerak.", "Нужно замедлить тех, кто за вами гонится.", "You need to slow down those chasing you."],
    riddikulus: ["Shkafdan boggart chiqdi va eng katta qo'rquvingizga aylandi.", "Из шкафа вышел боггарт и принял облик вашего главного страха.", "A Boggart leaves the wardrobe and becomes your worst fear."],
    finite: ["Do'stingizning oyoqlari afsundan o'zi raqsga tushyapti — buni to'xtating.", "Ноги вашего друга сами пляшут от заклинания — прекратите это.", "A spell makes your friend's legs dance on their own — stop it."],
    reducto: ["Yo'lni qalin to'siq to'sib qo'ygan — uni parchalash kerak.", "Путь преграждает толстая преграда — её нужно разбить.", "A thick barrier blocks the way — it must be blasted apart."],
    diffindo: ["Sumkangiz bog'ichi tugilib qolgan — uni kesish kerak.", "Ремень сумки затянулся узлом — его нужно разрезать.", "Your bag strap is knotted tight — it needs cutting."],
    episkey: ["Do'stingizning burni qonayapti.", "У вашего друга идёт кровь из носа.", "Your friend's nose is bleeding."],
    silencio: ["Qarg'a tinmay qag'illayapti — ovozini o'chirish kerak.", "Ворон не перестаёт каркать — нужно лишить его голоса.", "A raven won't stop cawing — it must be silenced."],
    engorgio: ["Qovoq juda kichik — uni kattalashtirish kerak.", "Тыква слишком мала — её нужно увеличить.", "The pumpkin is far too small — make it bigger."],
    reducio: ["Sandiq eshikdan sig'mayapti — uni kichraytirish kerak.", "Сундук не проходит в дверь — его нужно уменьшить.", "The trunk won't fit through the door — make it smaller."],
    colloportus: ["Quvg'inchilar eshikdan kirmasligi kerak — uni qulflang.", "Преследователи не должны войти в дверь — заприте её.", "Your pursuers mustn't get through the door — lock it."],
    obliviate: ["Maggl sehrni ko'rib qoldi — u buni unutishi kerak.", "Магл увидел волшебство — он должен это забыть.", "A Muggle has seen magic — they must forget it."]
  };
  var AF_N = 30;
  var AF_REK_ANIQ = 60;       // rekordda afsun hisoblanishi uchun eng kam aniqlik (duAcc)
  var af = null;      // {id, round, pts:[...], idx, drawing, trail, done, msg, ok, bajar}

  // Siniq chiziqni teng oraliqli AF_N nuqtaga bo'lish
  function afResample(s, n) {
    var cum = [0], i;
    for (i = 1; i < s.length; i++) { cum.push(cum[i - 1] + Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1])); }
    var len = cum[cum.length - 1] || 1, out = [], seg = 1;
    for (var k = 0; k < n; k++) {
      var d = len * k / (n - 1);
      while (seg < s.length - 1 && cum[seg] < d) { seg++; }
      var t = (d - cum[seg - 1]) / ((cum[seg] - cum[seg - 1]) || 1);
      out.push([s[seg - 1][0] + (s[seg][0] - s[seg - 1][0]) * t, s[seg - 1][1] + (s[seg][1] - s[seg - 1][1]) * t]);
    }
    return out;
  }

  /* Shaklni chizishning to'g'ri yo'llari (birinchisi - ekranda ko'rsatiladigani). Odatda bitta. SAKKIZLIK o'zini o'rtada
     kesib o'tadi va o'sha yerdan boshlanadi: to'rt tomonning istalganiga yurib ham aynan shu shakl chiqadi - to'rttalasi
     ham to'g'ri (2026-12-29: faqat bittasi qabul qilinib, o'quvchilar 24-darsda tiqilib qolgan edi). */
  function afYollar(a, n) {
    var P = afResample(a.s, n);
    if (!a.sakkiz) { return [P]; }
    var k = (a.s.length - 1) / 2, T = afResample(a.s.slice(k).concat(a.s.slice(1, k + 1)), n);     // avval ikkinchi halqa
    return [P, P.slice().reverse(), T, T.slice().reverse()];
  }
  /* Darslar rejasi (bot: hpdars.AFSUN_DARS = 48):
       1-24  o'rganish: bitta afsun, uch urinish - chiziq ko'rinadi -> xira -> yoddan
       25-36 vaziyat:   ikki vaziyat - afsunni o'zi topadi (4 variant), keyin yoddan chizadi
       37-48 ketma-ket: uch afsun birin-ketin, yoddan, bitta sham
     Bellashuv - o'rganish darsidek. */
  var AF_TARTIB = ["lumos", "leviosa", "alohomora", "expelliarmus", "accio", "protego",
                   "incendio", "reparo", "stupefy", "aguamenti", "nox", "patronum",
                   "petrificus", "impedimenta", "riddikulus", "finite", "reducto", "diffindo",
                   "episkey", "silencio", "engorgio", "reducio", "colloportus", "obliviate"];     // bot: hpdars.DARSLAR bilan bir xil
  function afPlan(n) {
    var T = AF_TARTIB, L = T.length, k;
    if (n <= L) { return { mode: "oquv", steps: [1, 0.3, 0].map(function (r) { return { id: T[n - 1], r: r }; }) }; }
    if (n <= L + 12) {
      k = n - L - 1;
      return { mode: "vaz", steps: [{ id: T[(k * 7 + 3) % L], r: 0, ask: true }, { id: T[(k * 7 + 15) % L], r: 0, ask: true }] };
    }
    k = (n - L - 13) % 12;
    return { mode: "zan", steps: [0, 1, 2].map(function (j) { return { id: T[(k * 5 + 1 + j * 8) % L], r: 0 }; }) };
  }
  function afFlImg(k) { return IMG_DIR + "flitvik/" + k + ".webp"; }
  function afR() { return af.steps[Math.min(af.round, af.steps.length - 1)].r; }
  // Vaqt (sham): shakl uzunligiga qarab, dars oshgani sari qisqaradi. Kechiksa urinish kuymaydi - baho pasayadi.
  function afLim(id, n) {
    var uz = 0, sh = AF[id].s;
    for (var q = 1; q < sh.length; q++) { uz += Math.hypot(sh[q][0] - sh[q - 1][0], sh[q][1] - sh[q - 1][1]); }
    return Math.round((1.6 + uz * (4.2 - 2.2 * Math.min(n - 1, 23) / 23)) * 1000);
  }

  function afOpen(bell, n) {
    var st = drData && drData.afsun, plan;
    if (bell === true) {
      var item = st && st.contest && st.contest.item, bid = AF[item] ? item : "lumos";
      plan = { mode: "bell", steps: [1, 0.3, 0].map(function (r) { return { id: bid, r: r }; }) };
    } else if (bell === "rek") {
      var rs = [];
      for (var ri = 0; ri < 3000; ri++) {       // amalda chegara yo'q (egasi, 2026-11-01): 80 dan keyin chiziqsiz va sham qisqaradi
        var rid = AF_TARTIB[Math.floor(Math.random() * AF_TARTIB.length)];
        if (ri && rs[ri - 1].id === rid) { rid = AF_TARTIB[(AF_TARTIB.indexOf(rid) + 5) % AF_TARTIB.length]; }
        rs.push({ id: rid, r: ri < 80 ? 0.3 : 0 });
      }
      plan = { mode: "rek", steps: rs };
    } else { plan = afPlan(n || 1); }
    af = { id: plan.steps[0].id, steps: plan.steps, mode: plan.mode, round: 0, idx: 0, drawing: false, trail: [], done: false, msg: "", ok: false, show: false,
           bell: bell === true, rek: bell === "rek", n: n || 1, ask: false,
           sp: [], fx: null, t0: 0, pct: 1, fails: 0, dsum: 0, dn: 0, used: false, off: false, rounds: [], raf: 0, hz: 0 };
    drShowGame("scr-afsun");
    ["zor", "yaxshi", "maslahat", "xafa"].forEach(function (k) { var i = new Image(); i.src = afFlImg(k); });
    var x = drX(), f = drFan("afsun");
    $("af-kick").textContent = f.nom[lang];
    $("af-ttl").textContent = f.ust[lang];
    $("af-today").textContent = af.rek ? x.rekT : af.bell ? x.bell : x.lvl(af.n) + (af.mode === "vaz" ? " · " + x.afVazK : af.mode === "zan" ? " · " + x.afZanK : "");
    dqBosh4("af");
    $("af-res").classList.add("hidden");
    $("af-stage").classList.remove("hidden");
    $("af-show").textContent = x.afShow;
    var afY = qrYordam(["kalmar", "boutrakl"], af.bell || af.rek);
    af.kx = (afY.kalmar ? 1.25 : 1) * (af.bell ? 1 : 1 + dkFoiz("qolqop", "candle") / 100);     // do'kon: duel qo'lqopi
    if (!af.bell) { dkXabar("qolqop", "sham", dkFoiz("qolqop", "candle")); }
    af.bt = !!afY.boutrakl;
    if (af.mode === "zan") {     // bitta sham uchala afsunga (orasidagi tanaffuslar bilan)
      af.lim = Math.round((1800 + af.steps.reduce(function (a, q) { return a + afLim(q.id, af.n); }, 0)) * af.kx);
    }
    $("af-qanday").classList.toggle("hidden", af.bell || af.rek);
    afStepSet();
    if (!af.bell && !af.rek) { fyAfsun(); }
  }

  // Navbatdagi qadam: afsun, sarlavha, (vaziyatda) variantlar
  function afStepSet() {
    var x = drX(), q = af.steps[af.round], a = AF[q.id][lang] || AF[q.id].uz;
    af.id = q.id;
    af.ask = !!q.ask;
    if (af.mode !== "zan") { af.lim = Math.round(afLim(q.id, af.rek ? Math.min(24, 4 + af.round * 2) : af.n) * af.kx * (af.rek ? Math.max(0.35, 1 - Math.max(0, af.round - 80) * 0.01) : 1)); }
    $("af-stage").classList.toggle("sorov", af.ask);
    $("scr-afsun").classList.toggle("sorov", af.ask);
    $("af-name").textContent = af.ask ? x.afVazT : a[0];
    $("af-desc").textContent = af.ask ? (AF_VAZ[q.id] || [a[1], a[1], a[1]])[lang === "ru" ? 1 : lang === "en" ? 2 : 0] : a[1];
    if (af.ask) { afAsk(); }
    afSize();
    afPaint();
  }
  function afAsk() {
    var x = drX(), box = $("af-opts"), togri = af.id, ids = [togri], k = 0;
    while (ids.length < 4 && k < 200) {
      var c = AF_TARTIB[Math.floor(afRnd(af.n * 31 + af.round * 7 + k++) * AF_TARTIB.length)];
      if (ids.indexOf(c) < 0) { ids.push(c); }
    }
    ids.sort(function () { return Math.random() - 0.5; });
    box.innerHTML = "";
    ids.forEach(function (id) {
      var b = drEl("button", "tr-o", (AF[id][lang] || AF[id].uz)[0]);
      b.type = "button";
      b.addEventListener("click", function () {
        if (!af || !af.ask || b.classList.contains("xato")) { return; }
        if (id !== togri) {
          b.classList.add("xato");
          af.fails++;
          showToast(x.afVazNo, "err");
          try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("error"); } } catch (e) {}
          return;
        }
        af.ask = false;
        $("af-stage").classList.remove("sorov");
        $("scr-afsun").classList.remove("sorov");
        $("af-name").textContent = (AF[id][lang] || AF[id].uz)[0];
        afSize();
        afPaint();
      });
      box.appendChild(b);
    });
  }

  function afSize() {
    var c = $("af-canvas"), w = Math.min(c.parentNode.clientWidth || 320, 360);
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.style.width = w + "px";
    c.style.height = w + "px";
    c.width = Math.round(w * dpr);
    c.height = Math.round(w * dpr);
    af.w = w;
    af.dpr = dpr;
    af.yol = afYollar(AF[af.id], AF_N).map(function (y) { return y.map(function (p) { return [p[0] * w, p[1] * w]; }); });
    af.pts = af.yol[0];
  }

  function afPaint() {
    if (!af) { return; }
    var x = drX(), c = $("af-canvas"), g = c.getContext("2d"), w = af.w, i;
    g.setTransform(af.dpr, 0, 0, af.dpr, 0, 0);
    g.clearRect(0, 0, w, w);
    var ochiq = af.show ? 0.85 : afR() * 0.85;
    var s = af.pts[0], e = af.pts[af.pts.length - 1], k2;
    // sehrli doira: maydon o'rtasida xira halqalar va belgilar (bezak)
    g.save();
    g.translate(w / 2, w / 2);
    g.strokeStyle = "rgba(150,185,240,.10)"; g.lineWidth = 1;
    [0.44, 0.40, 0.25].forEach(function (rr) { g.beginPath(); g.arc(0, 0, w * rr, 0, Math.PI * 2); g.stroke(); });
    for (k2 = 0; k2 < 24; k2++) {
      var bu = k2 / 24 * Math.PI * 2, uz = k2 % 6 === 0 ? 0.045 : 0.02;
      g.beginPath(); g.moveTo(Math.cos(bu) * w * 0.40, Math.sin(bu) * w * 0.40); g.lineTo(Math.cos(bu) * w * (0.40 + uz), Math.sin(bu) * w * (0.40 + uz)); g.stroke();
    }
    g.restore();
    if (ochiq > 0) {
      g.lineCap = "round"; g.lineJoin = "round";
      // yo'l ostidagi yumshoq nur
      g.strokeStyle = "rgba(120,170,240," + (ochiq * 0.16).toFixed(3) + ")";
      g.lineWidth = 22;
      g.beginPath();
      af.pts.forEach(function (p, k) { if (k) { g.lineTo(p[0], p[1]); } else { g.moveTo(p[0], p[1]); } });
      g.stroke();
      g.strokeStyle = "rgba(190,214,250," + ochiq + ")";
      g.lineWidth = 3;
      g.setLineDash([2, 10]);
      g.beginPath();
      af.pts.forEach(function (p, k) { if (k) { g.lineTo(p[0], p[1]); } else { g.moveTo(p[0], p[1]); } });
      g.stroke();
      g.setLineDash([]);
      // yo'nalish o'qchalari (yo'l bo'ylab uchta)
      [0.3, 0.55, 0.8].forEach(function (ul) {
        var n = Math.min(af.pts.length - 2, Math.max(1, Math.round(ul * (af.pts.length - 1)))), a = af.pts[n - 1], b2 = af.pts[n + 1];
        var bur = Math.atan2(b2[1] - a[1], b2[0] - a[0]);
        g.save(); g.translate(af.pts[n][0], af.pts[n][1]); g.rotate(bur);
        g.fillStyle = "rgba(210,228,255," + ochiq + ")";
        g.beginPath(); g.moveTo(8, 0); g.lineTo(-5, -6); g.lineTo(-2, 0); g.lineTo(-5, 6); g.closePath(); g.fill();
        g.restore();
      });
      // oxiri - yulduzcha (nishon)
      g.save(); g.translate(e[0], e[1]);
      g.strokeStyle = "rgba(190,214,250," + ochiq + ")"; g.lineWidth = 2;
      g.beginPath(); g.arc(0, 0, 13, 0, Math.PI * 2); g.stroke();
      g.fillStyle = "rgba(226,236,255," + ochiq + ")";
      g.beginPath();
      for (k2 = 0; k2 < 8; k2++) { var rr2 = k2 % 2 ? 2.4 : 7.5, b3 = k2 / 8 * Math.PI * 2 - Math.PI / 2; g.lineTo(Math.cos(b3) * rr2, Math.sin(b3) * rr2); }
      g.closePath(); g.fill();
      g.restore();
    }
    // boshlanish nuqtasi doim ko'rinadi: nurli halqa
    var gr = g.createRadialGradient(s[0], s[1], 2, s[0], s[1], 26);
    gr.addColorStop(0, "rgba(226,232,240,.55)"); gr.addColorStop(1, "rgba(226,232,240,0)");
    g.fillStyle = gr;
    g.beginPath(); g.arc(s[0], s[1], 26, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "rgba(226,232,240,.55)"; g.lineWidth = 1.5;
    g.beginPath(); g.arc(s[0], s[1], 15, 0, Math.PI * 2); g.stroke();
    g.fillStyle = "#eef2f7";
    g.beginPath(); g.arc(s[0], s[1], 6, 0, Math.PI * 2); g.fill();
    // chizilgan iz
    if (af.trail.length > 1) {
      g.lineCap = "round"; g.lineJoin = "round";
      g.shadowColor = af.ok ? "rgba(226,232,240,.95)" : af.off ? "rgba(255,130,110,.9)" : "rgba(150,200,255,.9)";
      g.shadowBlur = 14;
      g.strokeStyle = af.ok ? "#eef2f7" : af.off ? "#ffc1b6" : "#cfe4ff";
      g.lineWidth = 5;
      g.beginPath();
      for (i = 0; i < af.trail.length; i++) { if (i) { g.lineTo(af.trail[i][0], af.trail[i][1]); } else { g.moveTo(af.trail[i][0], af.trail[i][1]); } }
      g.stroke();
      g.shadowBlur = 0;
    }
    // tayoqcha izi: oltin uchqunlar
    var now = Date.now();
    af.sp = af.sp.filter(function (u) { return now - u.t < 520; });
    af.sp.forEach(function (u) {
      var k = (now - u.t) / 520;
      g.fillStyle = "rgba(226,232,240," + (1 - k) + ")";
      g.beginPath(); g.arc(u.x + u.vx * k, u.y + u.vy * k + 18 * k * k, 3.4 * (1 - k) + 0.8, 0, Math.PI * 2); g.fill();
    });
    if (af.fx) { afFx(g, af.fx.id, Math.min(1, (now - af.fx.t0) / af.fx.ms), w); }
    // sham
    var sham = $("af-sham");
    if (sham) {
      sham.classList.toggle("hidden", af.bell);
      if (!af.bell) {
        if (af.t0) { af.pct = Math.max(0, 1 - (now - af.t0) / af.lim); }
        $("af-sham-w").style.width = (af.pct * 100).toFixed(1) + "%";
        sham.classList.toggle("ochdi", af.pct <= 0);
        sham.classList.toggle("oz", af.pct > 0 && af.pct < 0.3);
      }
    }
    var ko = afR(), jami = af.steps.length;
    $("af-step").textContent = (af.rek ? x.rekT + " · " + af.round : (af.mode === "vaz" || af.mode === "zan" ? x.afNth : x.afStep)(Math.min(af.round + 1, jami), jami)) + (bl && af.bell ? " · " + x.sec(Date.now() - bl.t0 + bl.xato * blJarima(bl.fan)) : "") +
      (!af.bell && af.pct <= 0 && !af.done ? " · " + x.afKech : "");
    $("af-hint").textContent = af.msg || (af.ask ? dqX().tanla : x.afR[ko >= 1 ? 0 : ko > 0 ? 1 : 2]);
    $("af-hint").classList.toggle("bad", !!af.bad);
    // Professor Flitvik: holatiga qarab rasmi almashadi
    var kayf = af.bad ? "xafa" : (af.ok && af.kayf) || "maslahat", fim = $("af-fl-im");
    if (fim && af.kayfEl !== kayf) { af.kayfEl = kayf; fim.src = afFlImg(kayf); }
    $("af-show").classList.toggle("hidden", af.bell || af.ask || afR() > 0 || af.show || af.done);
  }

  function afXY(ev) {
    var r = $("af-canvas").getBoundingClientRect();
    return [ev.clientX - r.left, ev.clientY - r.top];
  }
  // Nuqtadan chiziqqacha eng qisqa masofa
  function afDist(p) {
    var best = 1e9, a, b, t, dx, dy, i;
    for (i = 1; i < af.pts.length; i++) {
      a = af.pts[i - 1]; b = af.pts[i];
      dx = b[0] - a[0]; dy = b[1] - a[1];
      t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / ((dx * dx + dy * dy) || 1)));
      best = Math.min(best, Math.hypot(p[0] - (a[0] + dx * t), p[1] - (a[1] + dy * t)));
    }
    return best;
  }

  // Rekord tugadi (chetga chiqdi, sham o'chdi yoki hamma afsun bajarildi)
  function afRekTugat(hammasi) {
    if (!af || af.rekTug) { return; }
    af.rekTug = true;
    var asc = af.round + (hammasi ? 1 : 0);
    af.done = true; af.drawing = false;
    try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("error"); } } catch (e) {}
    $("af-stage").classList.add("hidden");
    rekEnd("afsun", asc, $("af-res"));
  }
  function afFail(matn) {
    if (af.rek) { afRekTugat(false); return; }
    if (bl && af.bell) { bl.xato++; }
    af.fails++;
    af.off = false;
    af.drawing = false;
    af.msg = matn;
    af.bad = true;
    afPaint();
    try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("error"); } } catch (e) {} tovush("xato");
    var me2 = af;
    setTimeout(function () { if (af && af === me2 && !af.drawing && !af.done) { af.trail = []; af.idx = 0; afPaint(); } }, 650);
  }

  function afDown(ev) {
    if (!af || af.done || af.lock || af.ask) { return; }
    if (af.yoriq && yqBlok("afsun")) { return; }              // yo'riqnoma tushuntirayotganda chizilmaydi
    ovToxta();                                                // chizish boshlandi (sham yonadi) - professor jim
    var p = afXY(ev), x = drX(), tol = af.w * 0.13;
    af.bad = false;
    af.ok = false;
    if (Math.hypot(p[0] - af.pts[0][0], p[1] - af.pts[0][1]) > tol * 1.5) { af.msg = x.afStart; af.bad = true; af.trail = []; afPaint(); return; }
    af.drawing = true;
    af.idx = 0;
    af.ix = af.yol.map(function () { return 0; });       // har yo'l bo'yicha nechanchi nuqtaga yetgani
    af.msg = "";
    af.trail = [p];
    af.dsum = 0; af.dn = 0; af.off = false;
    if (!af.t0 && !af.bell) { af.t0 = Date.now(); }
    afLoop();
    try { ev.preventDefault(); } catch (e) {}
    afPaint();
  }

  function afMove(ev) {
    if (!af || !af.drawing) { return; }
    var p = afXY(ev), tol = af.w * (0.13 + (afR() === 0 ? 0.02 : 0));
    af.trail.push(p);
    var d = afDist(p), now = Date.now();
    af.dsum += d; af.dn++;
    if (af.sp.length < 120) {
      af.sp.push({ x: p[0], y: p[1], vx: (Math.random() - 0.5) * 26, vy: (Math.random() - 0.5) * 26, t: now });
      af.sp.push({ x: p[0], y: p[1], vx: (Math.random() - 0.5) * 40, vy: (Math.random() - 0.7) * 30, t: now });
    }
    if (d > tol * 1.9) { afFail(drX().afOff); return; }
    af.off = d > tol * 1.15;
    if (af.off && now - af.hz > 160) { af.hz = now; try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.impactOccurred("soft"); } } catch (e) {} }
    afLoop();
    af.yol.forEach(function (y, k) {
      while (af.ix[k] < y.length - 1 && Math.hypot(p[0] - y[af.ix[k] + 1][0], p[1] - y[af.ix[k] + 1][1]) < tol) { af.ix[k]++; }
    });
    af.idx = Math.max.apply(null, af.ix);
    afPaint();
  }

  function afUp() {
    if (!af || !af.drawing) { return; }
    af.drawing = false;
    var x = drX();
    if (af.idx < af.pts.length - 2) { afFail(x.afShort); return; }
    // urinish o'tdi
    var otgan = af.t0 ? Date.now() - af.t0 : 0;
    // Aniqlik: duel bilan bir xil QATTIQ o'lchov (duAcc, js/09-duel.js - egasi, 2026-10-09); yoddan chizilganda chegaralar kengroq
    var aniq = null, wn = af.w || 1, nm = function (v) { return v.map(function (p) { return [p[0] / wn, p[1] / wn]; }); };
    try { aniq = duAcc(nm(af.pts), nm(af.trail), afR() === 0 && !af.show, af.yol.map(nm)); } catch (e) {}
    // Rekord va bellashuvda ham aniqlik hisobga olinadi (egasi, 2026-10-09): rekordda 60% dan past afsun urinishni
    // tugatadi; bellashuvda 70% dan past +3 s, 50% dan past +6 s (server har «xato»ga 3 s qo'shadi).
    var jarima = 0;
    if (aniq != null && af.rek && aniq < AF_REK_ANIQ) { showToast(x.afNoaniq(aniq), "err"); afRekTugat(false); return; }
    if (aniq != null && af.bell && bl) { jarima = aniq < 50 ? 2 : aniq < 70 ? 1 : 0; bl.xato += jarima; }
    af.rounds.push({ a: aniq, r: (af.dsum / (af.dn || 1)) / (af.w * 0.13), fails: af.fails, used: af.used && !af.bt,
                     late: !af.bell && otgan > af.lim ? (otgan > af.lim * 2 ? 2 : 1) : 0 });
    if (af.yoriq) { yqHodisa("afsun"); }
    var tugadi = af.round >= af.steps.length - 1, oxir = af.rounds[af.rounds.length - 1];
    if (af.mode !== "zan" || tugadi) { af.t0 = 0; }
    af.off = false;
    af.ok = true;
    // Professor Flitvik izohi (bellashuvda - eski qisqa matn)
    var fl = oxir.late ? x.afFl.c : ((oxir.a != null ? oxir.a >= 85 : oxir.r < 0.4) && !oxir.fails && !oxir.used ? x.afFl.a : x.afFl.b);
    af.msg = af.bell ? (jarima ? x.afJarima(aniq, jarima * 3) : x.afOk[Math.min(af.round, 2)]) : fl[(af.n + af.round) % fl.length];
    af.kayf = fl === x.afFl.a ? "zor" : fl === x.afFl.b ? "yaxshi" : "maslahat";
    if (!af.bell && !af.rek && !af.yoriq && !tugadi && af.mode !== "zan") { profOvoz("afsun", af.msg, 450, $("scr-afsun")); }      // sham keyingi teginishgacha yonmaydi
    af.bad = false;
    af.lock = true;
    var me1 = af;
    afPaint();
    try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.impactOccurred("light"); } } catch (e) {} tovush("afsun");
    setTimeout(function () {
      if (af !== me1) { return; }
      af.lock = false;
      if (!tugadi) {
        af.round++;
        af.trail = [];
        af.idx = 0;
        af.ok = false;
        af.msg = "";
        af.show = false;
        af.fails = 0; af.used = false;
        if (af.mode !== "zan") { af.pct = 1; }
        afStepSet();
        return;
      }
      if (af.rek) { afRekTugat(true); return; }
      af.done = true;
      if (af.bell) {
        $("af-stage").classList.add("hidden");
        blFinish($("af-res"));
        return;
      }
      afEnd();
    }, 900);
  }

  // Baho (asardagi imtihon baholari): aniqlik + xatolar + vaqt. 5 A'lo, 4 Kutilganidan yuqori, 3 Qoniqarli (o'tadi), 2 Yomon, 1 Troll
  function afScore() {
    var sum = 0, acc = 0, vaqt = 0;
    af.rounds.forEach(function (q) {
      var a = q.a != null ? q.a : 100 * Math.max(0, Math.min(1, 1 - (q.r - 0.25) / 1.1));
      acc += a;
      if (!q.late) { vaqt++; }
      sum += Math.max(0, a - Math.min(q.fails, 3) * 12 - (q.used ? 20 : 0) - q.late * 20);
    });
    var n = af.rounds.length || 1, s = sum / n;
    return { acc: Math.round(acc / n), vaqt: vaqt, n: n, baho: s >= 85 ? 5 : s >= 70 ? 4 : s >= 50 ? 3 : s >= 30 ? 2 : 1 };
  }
  // Eng yaxshi baho shu qurilmada (fan bo'yicha): darslar to'rida halqa bilan ko'rinadi
  var DR_BAHO_K = { afsun: "hp_af_baho", iksir: "hp_ik_baho", himoya: "hp_hm_baho", uchish: "hp_uc_baho", maxluq: "hp_mx_baho", astro: "hp_yl_baho", osimlik: "hp_os_baho", trans: "hp_tf_baho" };
  function drBahoGet(fan, n) { try { return (JSON.parse(localStorage.getItem(DR_BAHO_K[fan]) || "{}") || {})[n] || 0; } catch (e) { return 0; } }
  var drBahoOx = null;      // oxirgi qo'yilgan baho - drDone uni serverga ham yuboradi (qobiliyatlar boshqalarga ko'rinishi uchun)
  function drBahoSave(fan, n, b) {
    drBahoOx = { fan: fan, n: n, b: b };
    if (b >= 5) { try { sqDone("alo"); } catch (e) {} }        // Shokolad qurbaqa: «darsni A'lo bahoga o'ting»
    try {
      var m = JSON.parse(localStorage.getItem(DR_BAHO_K[fan]) || "{}") || {};
      if (!(m[n] >= b)) { m[n] = b; localStorage.setItem(DR_BAHO_K[fan], JSON.stringify(m)); }
    } catch (e) {}
  }
  function afBahoSave(n, b) { drBahoSave("afsun", n, b); }

  // Dars oxiri: afsun natijasi (animatsiya) -> baho. «Qoniqarli»dan past bo'lsa dars o'tmaydi.
  function afEnd() {
    var x = drX(), me = af, sc = afScore(), daraja = af.n, otdi = sc.baho >= 3;
    af.fx = { id: otdi ? af.id : "puf", t0: Date.now(), ms: otdi ? 1700 : 800 };
    af.msg = otdi ? (AF[af.id][lang] || AF[af.id].uz)[0] + "!" : x.afPuf;
    af.bad = !otdi;
    af.ok = otdi;
    af.kayf = "zor";
    if (!otdi) { af.trail = []; }
    afLoop();
    setTimeout(function () {
      if (af !== me) { return; }
      af.fx = null;
      var show = function (yangi) {
        if (af !== me) { return; }
        $("af-stage").classList.add("hidden");
        drNatija({ fan: "afsun", box: $("af-res"), daraja: daraja, sc: sc, gap: x.afFlB[sc.baho - 1], otdi: otdi, yangi: yangi,
                   qayta: function () { afOpen(false, daraja); }, tozala: function () { af = null; } });
      };
      if (otdi) { afBahoSave(daraja, sc.baho); drDone("afsun", daraja, show); } else { show(null); }
    }, af.fx.ms);
  }

  // Chizish paytida kadrlar: sham, uchqunlar va afsun natijasi uchun
  function afLoop() {
    if (!af || af.raf) { return; }
    var step = function () {
      if (!af) { return; }
      af.raf = 0;
      if ($("scr-afsun").classList.contains("hidden")) { return; }
      afPaint();
      if (af.rek && !af.done && af.t0 && af.pct <= 0) { afRekTugat(false); return; }
      if (af.sp.length || af.fx || (af.t0 && !af.done)) { af.raf = requestAnimationFrame(step); }
    };
    af.raf = requestAnimationFrame(step);
  }

  function afRnd(i) { var v = Math.sin(i * 12.9898) * 43758.5453; return v - Math.floor(v); }
  function afGlow(g, x, y, rad, rgb, al) {
    if (!(rad > 0) || !(al > 0)) { return; }
    var gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, "rgba(" + rgb + "," + Math.min(1, al) + ")");
    gr.addColorStop(1, "rgba(" + rgb + ",0)");
    g.fillStyle = gr;
    g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
  }
  // Afsun natijasi: t 0..1. Har afsunning o'z ko'rinishi; "puf" - afsun chiqmadi.
  function afFx(g, id, t, w) {
    var e = 1 - Math.pow(1 - t, 3), fade = t < 0.7 ? 1 : Math.max(0, (1 - t) / 0.3), P2 = Math.PI * 2, i, a, ph, px, py;
    var path = function (k) {
      g.beginPath();
      af.pts.forEach(function (p, j) {
        var qx = 0.5 * w + (p[0] - 0.5 * w) * k, qy = 0.5 * w + (p[1] - 0.5 * w) * k;
        if (j) { g.lineTo(qx, qy); } else { g.moveTo(qx, qy); }
      });
    };
    g.save();
    g.lineCap = "round"; g.lineJoin = "round";
    if (id === "lumos") {
      afGlow(g, 0.5 * w, 0.18 * w, (0.15 + 0.6 * e) * w, "255,244,200", 0.9 * fade);
      afGlow(g, 0.5 * w, 0.18 * w, 0.09 * w, "255,255,255", fade);
    } else if (id === "nox") {
      g.fillStyle = "rgba(0,0,0," + 0.85 * e * fade + ")"; g.fillRect(0, 0, w, w);
      afGlow(g, 0.5 * w, 0.82 * w, 0.32 * (1 - e) * w, "255,244,200", 0.9);
    } else if (id === "leviosa") {
      px = (0.5 + 0.06 * Math.sin(t * 9)) * w; py = (0.82 - 0.5 * e) * w;
      afGlow(g, px, py, 0.22 * w, "200,225,255", 0.35 * fade);
      g.translate(px, py); g.rotate(-0.6 + 0.25 * Math.sin(t * 7)); g.globalAlpha = fade;
      g.fillStyle = "#f4f7ff"; g.beginPath(); g.ellipse(0, 0, 0.035 * w, 0.13 * w, 0, 0, P2); g.fill();
      g.strokeStyle = "#9fb3d6"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -0.13 * w); g.lineTo(0, 0.19 * w); g.stroke();
    } else if (id === "alohomora" || id === "colloportus") {
      px = 0.5 * w; py = 0.52 * w;
      afGlow(g, px, py, 0.36 * w, id === "alohomora" ? "243,213,143" : "150,200,255", 0.4 * e * fade);
      g.globalAlpha = fade;
      g.strokeStyle = "#e9eef8"; g.lineWidth = 0.035 * w;
      g.save(); g.translate(px + 0.09 * w, py - 0.06 * w); g.rotate(0.9 * (id === "alohomora" ? e : 1 - Math.min(1, t * 2.2)));
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -0.07 * w); g.arc(-0.09 * w, -0.07 * w, 0.09 * w, 0, Math.PI, true); g.lineTo(-0.18 * w, -0.01 * w); g.stroke();
      g.restore();
      g.fillStyle = "#f3d58f"; g.fillRect(px - 0.15 * w, py - 0.06 * w, 0.3 * w, 0.24 * w);
      g.fillStyle = "#3a2c12"; g.beginPath(); g.arc(px, py + 0.04 * w, 0.028 * w, 0, P2); g.fill();
      g.fillRect(px - 0.011 * w, py + 0.04 * w, 0.022 * w, 0.07 * w);
    } else if (id === "expelliarmus") {
      g.fillStyle = "rgba(255,70,60," + 0.35 * (1 - t) + ")"; g.fillRect(0, 0, w, w);
      afGlow(g, 0.3 * w, 0.6 * w, 0.5 * e * w, "255,90,70", 0.6 * (1 - t));
      g.translate((0.5 + 0.36 * e) * w, (0.55 - 0.42 * e + 0.25 * t * t) * w); g.rotate(t * 14); g.globalAlpha = fade;
      g.strokeStyle = "#c79a5b"; g.lineWidth = 0.022 * w; g.beginPath(); g.moveTo(-0.12 * w, 0); g.lineTo(0.12 * w, 0); g.stroke();
    } else if (id === "accio") {
      var sc = 0.15 + 0.85 * e;
      g.strokeStyle = "rgba(200,225,255," + 0.55 * (1 - e) + ")"; g.lineWidth = 2;
      for (i = 0; i < 10; i++) {
        a = i * P2 / 10;
        g.beginPath(); g.moveTo(0.5 * w + Math.cos(a) * 0.46 * w, 0.5 * w + Math.sin(a) * 0.46 * w);
        g.lineTo(0.5 * w + Math.cos(a) * (0.46 - 0.2 * e) * w, 0.5 * w + Math.sin(a) * (0.46 - 0.2 * e) * w); g.stroke();
      }
      afGlow(g, 0.5 * w, (0.2 + 0.3 * e) * w, 0.34 * w * sc, "200,225,255", 0.45 * fade);
      g.translate(0.5 * w, (0.2 + 0.3 * e) * w); g.scale(sc, sc); g.rotate((1 - e) * 1.2); g.globalAlpha = fade;
      g.fillStyle = "#7a3b2e"; g.fillRect(-0.13 * w, -0.17 * w, 0.26 * w, 0.34 * w);
      g.fillStyle = "#f3d58f"; g.fillRect(-0.13 * w, -0.17 * w, 0.035 * w, 0.34 * w);
      g.strokeStyle = "#f3d58f"; g.lineWidth = 0.008 * w; g.strokeRect(-0.06 * w, -0.11 * w, 0.15 * w, 0.1 * w);
    } else if (id === "protego") {
      path(1); g.closePath(); g.fillStyle = "rgba(120,180,255," + 0.32 * e * fade + ")"; g.fill();
      g.shadowColor = "rgba(150,200,255,.9)"; g.shadowBlur = 22;
      g.strokeStyle = "rgba(210,232,255," + fade + ")"; g.lineWidth = 4; g.stroke(); g.shadowBlur = 0;
      for (i = 0; i < 3; i++) {
        ph = (t * 1.6 + i / 3) % 1;
        path(1 + ph * 0.5); g.closePath(); g.strokeStyle = "rgba(170,210,255," + 0.5 * (1 - ph) * fade + ")"; g.lineWidth = 2; g.stroke();
      }
    } else if (id === "incendio") {
      afGlow(g, 0.5 * w, 0.72 * w, 0.48 * w, "255,140,40", 0.45 * fade * e);
      for (i = 0; i < 30; i++) {
        ph = (t * 2.2 + afRnd(i)) % 1;
        afGlow(g, (0.5 + (afRnd(i + 40) - 0.5) * 0.42 * (1 - ph * 0.7)) * w, (0.82 - ph * 0.55) * w,
               (0.02 + 0.07 * (1 - ph)) * w, ph < 0.4 ? "255,225,130" : "255,120,40", 0.85 * (1 - ph) * fade);
      }
    } else if (id === "reparo") {
      for (i = 0; i < 6; i++) {
        a = i * Math.PI / 3;
        var uzoq = (1 - e) * 0.3 * w * (0.6 + afRnd(i));
        g.save(); g.translate(0.5 * w + Math.cos(a + 0.52) * uzoq, 0.52 * w + Math.sin(a + 0.52) * uzoq);
        g.rotate((1 - e) * (afRnd(i + 9) - 0.5) * 3); g.globalAlpha = fade;
        g.fillStyle = i % 2 ? "#e9eef8" : "#cfd8ea";
        g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 0.22 * w, a, a + Math.PI / 3); g.closePath(); g.fill();
        g.restore();
      }
      if (t > 0.6) {
        g.shadowColor = "rgba(243,213,143,.9)"; g.shadowBlur = 18;
        g.strokeStyle = "rgba(243,213,143," + fade * Math.min(1, (t - 0.6) / 0.15) + ")"; g.lineWidth = 3;
        g.beginPath(); g.arc(0.5 * w, 0.52 * w, 0.22 * w, 0, P2); g.stroke();
      }
    } else if (id === "stupefy") {
      g.fillStyle = "rgba(255,40,40," + 0.4 * (1 - t) + ")"; g.fillRect(0, 0, w, w);
      var en = af.pts[af.pts.length - 1];
      afGlow(g, en[0], en[1], 0.45 * e * w, "255,70,60", 0.7 * fade);
      g.shadowColor = "rgba(255,60,60,.95)"; g.shadowBlur = 26;
      g.strokeStyle = "rgba(255,180,170," + fade + ")"; g.lineWidth = 7;
      path(1); g.stroke();
    } else if (id === "aguamenti") {
      afGlow(g, 0.84 * w, 0.72 * w, 0.34 * e * w, "90,160,255", 0.4 * fade);
      for (i = 0; i < 36; i++) {
        ph = (t * 1.8 + afRnd(i)) % 1;
        afGlow(g, (0.12 + 0.8 * ph) * w, (0.5 - 0.2 * Math.sin(ph * Math.PI * 3) + ph * ph * 0.34 * afRnd(i + 5)) * w,
               (0.025 + 0.03 * afRnd(i + 3)) * w, "130,195,255", 0.85 * fade);
      }
    } else if (id === "patronum") {
      afGlow(g, 0.5 * w, 0.5 * w, (0.2 + 0.6 * e) * w, "215,235,255", 0.85 * fade);
      for (i = 0; i < 3; i++) {
        ph = (t * 1.5 + i / 3) % 1;
        g.strokeStyle = "rgba(230,242,255," + 0.6 * (1 - ph) * fade + ")"; g.lineWidth = 3;
        g.beginPath(); g.arc(0.5 * w, 0.5 * w, ph * 0.55 * w + 1, 0, P2); g.stroke();
      }
      afGlow(g, 0.5 * w, 0.5 * w, 0.11 * w, "255,255,255", fade);
    } else if (id === "petrificus") {
      afGlow(g, 0.5 * w, 0.5 * w, 0.5 * w, "200,225,255", 0.45 * (1 - t));
      g.translate(0.5 * w, 0.8 * w); g.rotate(Math.max(0, (t - 0.35) / 0.65) * Math.max(0, (t - 0.35) / 0.65) * Math.PI / 2); g.globalAlpha = fade;
      g.fillStyle = "#cfe0f5";
      g.beginPath(); g.arc(0, -0.5 * w, 0.06 * w, 0, P2); g.fill();
      g.fillRect(-0.05 * w, -0.43 * w, 0.1 * w, 0.43 * w);
    } else if (id === "impedimenta") {
      for (i = 0; i < 4; i++) {
        ph = 1 - ((t * 1.1 + i / 4) % 1);
        g.strokeStyle = "rgba(120,225,215," + 0.7 * (1 - ph) * fade + ")"; g.lineWidth = 3;
        g.beginPath(); g.arc(0.5 * w, 0.5 * w, ph * 0.46 * w + 2, 0, P2); g.stroke();
      }
      afGlow(g, 0.5 * w, 0.5 * w, 0.16 * w, "120,225,215", 0.7 * e * fade);
    } else if (id === "riddikulus") {
      var rang = ["255,120,150", "255,210,90", "120,220,160", "130,190,255", "210,150,255"];
      for (i = 0; i < 40; i++) {
        a = afRnd(i) * P2; ph = 0.12 + 0.36 * afRnd(i + 20);
        afGlow(g, (0.5 + Math.cos(a) * ph * e) * w, (0.5 + Math.sin(a) * ph * e + 0.18 * t * t) * w, (0.018 + 0.02 * afRnd(i + 60)) * w, rang[i % 5], fade);
      }
    } else if (id === "finite") {
      afGlow(g, 0.5 * w, 0.5 * w, 0.42 * (1 - e) * w + 1, "255,170,160", 0.8);
      g.strokeStyle = "rgba(240,244,255," + fade + ")"; g.lineWidth = 3; g.shadowColor = "rgba(240,244,255,.9)"; g.shadowBlur = 16;
      g.beginPath(); g.moveTo(0.2 * w, 0.2 * w); g.lineTo((0.2 + 0.6 * Math.min(1, t * 2.5)) * w, (0.2 + 0.6 * Math.min(1, t * 2.5)) * w); g.stroke();
    } else if (id === "reducto") {
      afGlow(g, 0.5 * w, 0.5 * w, 0.5 * e * w, "130,180,255", 0.6 * (1 - t));
      for (i = 0; i < 9; i++) {
        px = (i % 3 - 1) * 0.11; py = (Math.floor(i / 3) - 1) * 0.11;
        g.save(); g.translate((0.5 + px * (1 + e * 3.2)) * w, (0.5 + py * (1 + e * 3.2) + 0.2 * t * t) * w);
        g.rotate(e * (afRnd(i) - 0.5) * 5); g.globalAlpha = fade;
        g.fillStyle = i % 2 ? "#8b93a6" : "#6f778a"; g.fillRect(-0.05 * w, -0.05 * w, 0.1 * w, 0.1 * w);
        g.restore();
      }
    } else if (id === "diffindo") {
      g.globalAlpha = fade; g.strokeStyle = "#c9a36a"; g.lineWidth = 0.03 * w;
      g.save(); g.translate(0.5 * w, 0.5 * w); g.rotate(-0.5 * e); g.beginPath(); g.moveTo(-0.01 * w, 0); g.lineTo(-0.36 * w, 0); g.stroke(); g.restore();
      g.save(); g.translate(0.5 * w, 0.5 * w); g.rotate(0.5 * e); g.beginPath(); g.moveTo(0.01 * w, 0); g.lineTo(0.36 * w, 0); g.stroke(); g.restore();
      g.globalAlpha = 1; afGlow(g, 0.5 * w, 0.5 * w, 0.2 * w, "255,255,255", 0.9 * (1 - t));
    } else if (id === "episkey") {
      afGlow(g, 0.5 * w, 0.5 * w, (0.25 + 0.2 * Math.sin(t * 9) * (1 - t) + 0.15 * e) * w, "150,230,170", 0.6 * fade);
      g.globalAlpha = fade; g.fillStyle = "#eafff0";
      g.fillRect(0.46 * w, 0.36 * w, 0.08 * w, 0.28 * w); g.fillRect(0.36 * w, 0.46 * w, 0.28 * w, 0.08 * w);
    } else if (id === "silencio") {
      for (i = 0; i < 4; i++) {
        ph = (0.12 + i * 0.09) * (1 - e);
        g.strokeStyle = "rgba(200,215,240," + (1 - e) + ")"; g.lineWidth = 4;
        g.beginPath(); g.arc(0.3 * w, 0.5 * w, ph * w + 1, -0.7, 0.7); g.stroke();
      }
      afGlow(g, 0.3 * w, 0.5 * w, 0.07 * w, "200,215,240", fade);
    } else if (id === "engorgio" || id === "reducio") {
      var ol = id === "engorgio" ? 0.3 + 0.7 * e : 1 - 0.72 * e;
      afGlow(g, 0.5 * w, 0.54 * w, 0.42 * w * ol, id === "engorgio" ? "255,160,70" : "200,160,110", 0.4 * fade);
      g.translate(0.5 * w, 0.54 * w); g.scale(ol, ol); g.globalAlpha = fade;
      if (id === "engorgio") {
        g.fillStyle = "#e8843c"; g.beginPath(); g.ellipse(0, 0, 0.26 * w, 0.21 * w, 0, 0, P2); g.fill();
        g.strokeStyle = "#b85f22"; g.lineWidth = 0.012 * w;
        g.beginPath(); g.ellipse(0, 0, 0.11 * w, 0.21 * w, 0, 0, P2); g.stroke();
        g.fillStyle = "#5f8a4a"; g.fillRect(-0.02 * w, -0.27 * w, 0.04 * w, 0.08 * w);
      } else {
        g.fillStyle = "#7a5230"; g.fillRect(-0.26 * w, -0.14 * w, 0.52 * w, 0.32 * w);
        g.fillStyle = "#5e3d22"; g.fillRect(-0.26 * w, -0.2 * w, 0.52 * w, 0.1 * w);
        g.fillStyle = "#f3d58f"; g.fillRect(-0.035 * w, -0.13 * w, 0.07 * w, 0.08 * w);
      }
    } else if (id === "obliviate") {
      for (i = 0; i < 34; i++) {
        a = afRnd(i) * P2 + t * 3; ph = (0.05 + 0.4 * afRnd(i + 11)) * (0.4 + 0.9 * e);
        afGlow(g, (0.5 + Math.cos(a) * ph) * w, (0.5 + Math.sin(a) * ph * 0.7) * w, (0.03 + 0.04 * afRnd(i + 5)) * w, "225,235,250", 0.55 * (1 - t));
      }
      afGlow(g, 0.5 * w, 0.5 * w, 0.5 * e * w, "225,235,250", 0.4 * fade);
    } else if (id === "puf") {
      for (i = 0; i < 14; i++) {
        a = afRnd(i) * P2;
        afGlow(g, (0.5 + Math.cos(a) * 0.25 * e) * w, (0.5 + Math.sin(a) * 0.2 * e + 0.3 * t * t) * w, 0.028 * w, "170,175,190", 0.7 * (1 - t));
      }
    } else {
      afGlow(g, 0.5 * w, 0.5 * w, (0.2 + 0.5 * e) * w, "243,213,143", 0.7 * fade);
    }
    g.restore();
  }

  /* ================= IKSIRLAR: retsept bo'yicha tartib bilan solish ================= */
  var IK_M = {
    nettle: ["Quritilgan qichitqi o't", "Сушёная крапива", "Dried nettles"], fangs: ["Ilon tishlari", "Змеиные зубы", "Snake fangs"],
    slugs: ["Shoxli shilliqqurtlar", "Рогатые слизни", "Horned slugs"], quills: ["Jayra ignalari", "Иглы дикобраза", "Porcupine quills"],
    lethe: ["Leta daryosi suvi", "Вода из реки Леты", "Lethe River water"], valerian: ["Valeriana novdalari", "Веточки валерианы", "Valerian sprigs"],
    mistletoe: ["Omela mevalari", "Ягоды омелы", "Mistletoe berries"], daisy: ["Moychechak ildizi", "Корни маргаритки", "Daisy roots"],
    fig: ["Tozalangan quruq anjir", "Очищенная сушёная смоква", "Peeled shrivelfig"], caterpillar: ["Kapalak qurtlari", "Гусеницы", "Caterpillars"],
    ratspleen: ["Kalamush talog'i", "Крысиная селезёнка", "Rat spleen"], leech: ["Zuluk sharbati", "Сок пиявки", "Leech juice"],
    bezoar: ["Bezoar toshi", "Безоар", "Bezoar"], unicorn: ["Yakkashox shoxi kukuni", "Толчёный рог единорога", "Powdered unicorn horn"],
    honeywater: ["Asal suvi", "Медовая вода", "Honeywater"], salamander: ["Salamandra qoni", "Кровь саламандры", "Salamander blood"],
    lionfish: ["Sherbaliq tikanlari", "Шипы крылатки", "Lionfish spines"], flobber: ["Flobber-qurt shillig'i", "Слизь флоббер-червя", "Flobberworm mucus"],
    lavender: ["Lavanda", "Лаванда", "Lavender"], cabbage: ["Xitoy chaynar karami", "Китайская жующая капуста", "Chinese chomping cabbage"],
    puffer: ["Sharbaliq ko'zlari", "Глаза рыбы-собаки", "Puffer-fish eyes"], scarab: ["Skarabey qo'ng'izlari", "Жуки-скарабеи", "Scarab beetles"],
    wormwood: ["Shuvoq damlamasi", "Настойка полыни", "Infusion of wormwood"], asphodel: ["Asfodel ildizi kukuni", "Толчёный корень асфоделя", "Powdered root of asphodel"],
    sopophorous: ["Uyqu no'xati sharbati", "Сок дремоносных бобов", "Sopophorous bean juice"], lacewing: ["To'rqanot pashshalar", "Златоглазки", "Lacewing flies"],
    bicorn: ["Ikkishox shoxi kukuni", "Толчёный рог двурога", "Powdered bicorn horn"], boomslang: ["Bumslang terisi", "Шкура бумсланга", "Boomslang skin"],
    hair: ["Bir tola soch", "Один волос", "A single hair"], ashwinder: ["Olovilon tuxumi", "Яйцо огневицы", "Ashwinder egg"],
    horseradish: ["Xren ildizi", "Корень хрена", "Horseradish"], squill: ["Dengiz piyozi", "Морской лук", "Squill bulb"],
    murtlap: ["Murtlap o'simtasi", "Отросток растопырника", "Murtlap tentacle"], thyme: ["Tog'jambil damlamasi", "Настойка тимьяна", "Tincture of thyme"],
    ginger: ["Zanjabil ildizi", "Корень имбиря", "Ginger root"], armadillo: ["Zirhli hayvon safrosi", "Желчь броненосца", "Armadillo bile"],
    moonstone: ["Oy toshi kukuni", "Толчёный лунный камень", "Powdered moonstone"], hellebore: ["Chemeritsa sharbati", "Сироп чемерицы", "Syrup of hellebore"]
  };
  var IK = {
    boils:      { c: "#7fb86a", r: ["nettle", "fangs", "slugs", "quills"], uz: "Chipqonga qarshi damlama", ru: "Зелье от фурункулов", en: "Cure for Boils" },
    forget:     { c: "#8fb7d9", r: ["lethe", "valerian", "mistletoe"], uz: "Unutish damlamasi", ru: "Зелье забвения", en: "Forgetfulness Potion" },
    shrink:     { c: "#9ad04a", r: ["daisy", "fig", "caterpillar", "ratspleen", "leech"], uz: "Kichraytiruvchi eritma", ru: "Уменьшающее зелье", en: "Shrinking Solution" },
    antidote:   { c: "#5fb3a8", r: ["bezoar", "unicorn", "mistletoe", "honeywater"], uz: "Oddiy zaharlarga qarshi dori", ru: "Противоядие от обычных ядов", en: "Antidote to Common Poisons" },
    wiggenweld: { c: "#59c06b", r: ["salamander", "lionfish", "flobber", "honeywater"], uz: "Vigenveld damlamasi", ru: "Рябиновый отвар", en: "Wiggenweld Potion" },
    uyqu:       { c: "#9a86d6", r: ["lavender", "flobber", "valerian"], uz: "Uyqu damlamasi", ru: "Усыпляющее зелье", en: "Sleeping Draught" },
    skelegro:   { c: "#d9d2bb", r: ["cabbage", "puffer", "scarab"], uz: "«Suyako's»", ru: "«Костерост»", en: "Skele-Gro" },
    living:     { c: "#c9b8e6", r: ["wormwood", "asphodel", "valerian", "sopophorous"], uz: "Tirik o'lim damlamasi", ru: "Напиток живой смерти", en: "Draught of Living Death" },
    wit:        { c: "#e0b25b", r: ["scarab", "ginger", "armadillo"], uz: "Aqlni charxlovchi damlama", ru: "Зелье остроты ума", en: "Wit-Sharpening Potion" },
    peace:      { c: "#b7c7d9", r: ["moonstone", "hellebore", "quills", "unicorn"], uz: "Tinchlik damlamasi", ru: "Умиротворяющий бальзам", en: "Draught of Peace" },
    polyjuice:  { c: "#8a8f4a", r: ["lacewing", "leech", "bicorn", "boomslang", "hair"], uz: "Ko'p qiyofali damlama", ru: "Оборотное зелье", en: "Polyjuice Potion" },
    felix:      { c: "#f3d58f", r: ["ashwinder", "horseradish", "squill", "murtlap", "thyme"], uz: "Feliks Felitsis", ru: "Феликс Фелицис", en: "Felix Felicis" }
  };
  var ik = null;      // {id, phase: "rec"|"cook"|"done", step, err, chips, bajar}

  // Masalliq rasmi (img/masalliq/<kod>.webp) + nomi
  function ikMas(el, m) {
    var im = document.createElement("img");
    im.className = "ik-mi";
    im.alt = "";
    im.src = IMG_DIR + "masalliq/" + m + ".webp";
    im.onerror = function () { im.style.display = "none"; };
    el.appendChild(im);
    el.appendChild(drEl("span", "", ikNom(m)));
    return el;
  }
  function ikNom(m) { var i = lang === "ru" ? 1 : lang === "en" ? 2 : 0; return (IK_M[m] || [m, m, m])[i]; }

  /* Darslar rejasi (bot: hpdars.IKSIR_DARS = 36), har bosqichda o'sha 12 damlama:
       1-12  retsept xohlagancha ochiq turadi; 8 masalliq; 3 xatoda damlama buziladi
       13-24 12 masalliq; 2 xato
       25-36 IMTIHON: retsept bir necha soniya ko'rinib yopiladi; 14 masalliq; 2 xato
     Hamma bosqichda SHAM (vaqt) va BAHO: xato, buzilish va kechikish bahoni pasaytiradi; «Qoniqarli»dan past - dars o'tmaydi. */
  var IK_TARTIB = ["boils", "forget", "shrink", "antidote", "wiggenweld", "uyqu",
                   "skelegro", "living", "wit", "peace", "polyjuice", "felix"];          // bot: hpdars.DARSLAR bilan bir xil
  var IK_BOSQ = [{ chips: 8, xato: 3, sek: 5 }, { chips: 12, xato: 2, sek: 4 }, { chips: 14, xato: 2, sek: 3, yop: true }];
  function ikSnImg(k) { return IMG_DIR + "sneyp/" + k + ".webp"; }
  function ikOpen(bell, n) {
    var st = drData && drData.iksir;
    var item = bell === true ? (st && st.contest && st.contest.item) : IK_TARTIB[((n || 1) - 1) % IK_TARTIB.length];
    var id = IK[item] ? item : "boils";
    var bq = bell === true ? { chips: 10, xato: 99 } : IK_BOSQ[Math.min(Math.floor(((n || 1) - 1) / IK_TARTIB.length), IK_BOSQ.length - 1)];
    if (bell === "rek") { id = IK_TARTIB[Math.floor(Math.random() * IK_TARTIB.length)]; bq = { chips: 10, xato: 1, sek: 0, yop: true }; }
    ikStop();
    ik = { id: id, phase: "rec", step: 0, err: 0, chips: [], bq: bq, bell: bell === true, rek: bell === "rek", rekN: 0, n: n || 1,
           errJami: 0, boom: 0, t0: 0, pct: 1, lim: 0, kayf: "maslahat", yopT: 0, tm: 0 };
    var ikY = qrYordam(["flobber", "salamandra"], ik.bell || ik.rek);
    if (ikY.flobber) { ik.bq = { chips: bq.chips, xato: bq.xato + 1, sek: bq.sek, yop: bq.yop }; bq = ik.bq; }
    ik.lim = bq.sek ? Math.round((3 + IK[id].r.length * bq.sek) * 1000 * (ikY.salamandra ? 1.25 : 1) * (1 + dkFoiz("qozon", "candle") / 100)) : 0;      // do'kon: qozon
    if (ik.lim && !ik.bell) { dkXabar("qozon", "sham", dkFoiz("qozon", "candle")); }
    drShowGame("scr-iksir");
    ["zor", "yaxshi", "maslahat", "xafa"].forEach(function (k) { var i = new Image(); i.src = ikSnImg(k); });
    Object.keys(IK_M).forEach(function (m) { var i = new Image(); i.src = IMG_DIR + "masalliq/" + m + ".webp"; });      // tugmalar bo'sh chiqmasin
    var x = drX(), f = drFan("iksir");
    $("ik-kick").textContent = f.nom[lang];
    $("ik-ttl").textContent = f.ust[lang];
    $("ik-today").textContent = ik.rek ? x.rekT : ik.bell ? x.bell : x.lvl(ik.n) + (bq.yop ? " · " + x.ikImt : "");
    dqBosh4("ik");
    $("ik-timer").classList.toggle("hidden", !ik.bell);
    $("ik-name").textContent = IK[id][lang] || IK[id].uz;
    $("ik-qanday").classList.toggle("hidden", ik.bell || ik.rek);
    ikRender();
    ikYopBosh();
    if (!ik.bell && !ik.rek && !bq.yop && !fyKerak("iksir", "asos")) { profOvoz("iksir", x.ikRecS, 500, $("ik-rec"), true); }
    fyIksir();
  }
  function ikStop() { if (ik) { clearInterval(ik.tm); clearInterval(ik.yopTm); ik.tm = 0; ik.yopTm = 0; } }
  // Imtihon: retsept sanoq bilan o'zi yopiladi
  function ikYopBosh() {
    if (!ik || !ik.bq.yop || ik.phase !== "rec") { return; }
    var me = ik, qoldi = 4 + IK[ik.id].r.length;
    clearInterval(ik.yopTm);
    var chiz = function () { if (ik === me && ik.phase === "rec") { $("ik-go").textContent = drX().ikGo + " · " + qoldi; $("ik-rec-s").textContent = ik.msg || drX().ikYop(qoldi); } };
    chiz();
    ik.yopTm = setInterval(function () {
      if (ik !== me || ik.phase !== "rec") { clearInterval(me.yopTm); return; }
      if (ik.yoriq) { return; }                                   // yo'riqnoma paytida sanoq to'xtaydi
      qoldi--;
      if (qoldi <= 0) { clearInterval(me.yopTm); ik.msg = ""; ikStart(); return; }
      chiz();
    }, 1000);
  }
  // Sham: pishirish boshlangandan yonadi
  function ikSham() {
    var sh = $("ik-sham");
    if (!sh || !ik) { return; }
    sh.classList.toggle("hidden", ik.bell || ik.phase !== "cook" || !ik.lim);
    if (ik.t0) { ik.pct = Math.max(0, 1 - (Date.now() - ik.t0) / ik.lim); }
    $("ik-sham-w").style.width = (ik.pct * 100).toFixed(1) + "%";
    sh.classList.toggle("ochdi", ik.pct <= 0);
    sh.classList.toggle("oz", ik.pct > 0 && ik.pct < 0.3);
  }
  function ikKayf(k) {
    if (!ik) { return; }
    ik.kayf = k;
    ["ik-sn-im", "ik-sn-im2"].forEach(function (id) { var el = $(id); if (el && el.getAttribute("data-k") !== k) { el.setAttribute("data-k", k); el.src = ikSnImg(k); } });
  }

  function ikShuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function ikStart() {
    var rec = IK[ik.id].r, boshqa = ikShuffle(Object.keys(IK_M).filter(function (m) { return rec.indexOf(m) < 0; }));
    ik.chips = ikShuffle(rec.concat(boshqa.slice(0, ik.bq.chips - rec.length)));
    ik.phase = "cook";
    ik.ochildi = Date.now();
    ik.step = 0;
    ik.err = 0;
    ik.msg = "";
    clearInterval(ik.yopTm);
    if (ik.lim) {
      var me = ik;
      ik.t0 = Date.now(); ik.pct = 1;
      clearInterval(ik.tm);
      ik.tm = setInterval(function () { if (ik !== me || ik.phase !== "cook") { clearInterval(me.tm); return; } if (ik.yoriq) { ik.t0 = Date.now(); } ikSham(); }, 100);
    }
    ikKayf("maslahat");
    ikRender();
  }

  function ikRender() {
    if (!ik) { return; }
    var x = drX(), p = IK[ik.id], rec = p.r;
    var recBox = $("ik-rec"), cook = $("ik-cook"), res = $("ik-res");
    recBox.classList.toggle("hidden", ik.phase !== "rec");
    cook.classList.toggle("hidden", ik.phase !== "cook");
    $("scr-iksir").classList.toggle("kop", ik.phase === "cook" && ik.chips.length > 10);
    res.classList.toggle("hidden", ik.phase !== "done");
    $("ik-pot").style.setProperty("--ik", p.c);
    $("ik-pot").style.setProperty("--ik-p", (0.12 + 0.88 * ik.step / rec.length).toFixed(2));
    $("ik-pot").classList.toggle("pish", ik.phase === "cook");
    var sl = $("ik-slots");
    if (sl) {
      sl.style.setProperty("--ik-c", p.c);
      sl.innerHTML = "";
      rec.forEach(function (m, i) { sl.appendChild(drEl("i", ik.phase !== "rec" && i < ik.step ? "on" : "")); });
    }
    $("ik-pot").classList.toggle("tayyor", ik.phase === "done");
    ikSham();
    ikKayf(ik.kayf);
    if (ik.phase === "rec") {
      $("ik-rec-t").textContent = x.ikRec;
      $("ik-rec-s").textContent = ik.msg || x.ikRecS;
      $("ik-rec-s").classList.toggle("bad", !!ik.msg);
      var ol = $("ik-rec-l");
      ol.innerHTML = "";
      rec.forEach(function (m) { ol.appendChild(ikMas(drEl("li", ""), m)); });
      $("ik-go").textContent = x.ikGo;
      return;
    }
    if (ik.phase === "cook") {
      $("ik-cook-t").textContent = ik.msg || ik.okMsg || x.ikCook;
      $("ik-cook-t").classList.toggle("bad", !!ik.msg);
      $("ik-prog").textContent = x.ikStep(ik.step, rec.length) + " · " + (ik.bell ? x.ikErr(ik.err, "∞").replace(" / ∞", "") : x.ikErr(ik.err, ik.bq.xato));
      var box = $("ik-chips");
      box.innerHTML = "";
      ik.chips.forEach(function (m) {
        var solingan = rec.indexOf(m) >= 0 && rec.indexOf(m) < ik.step;
        var b = ikMas(drEl("button", "ik-chip" + (solingan ? " in" : "")), m);
        b.type = "button";
        b.disabled = solingan;
        b.addEventListener("click", function () { ikPick(m, b); });
        box.appendChild(b);
      });
    }
  }

  function ikPick(m, btn) {
    if (!ik || ik.phase !== "cook" || ik.lock || Date.now() - (ik.ochildi || 0) < 350) { return; }      // «Tayyorman» ikki marta bosilsa, ikkinchisi masalliqqa tushmasin
    var x = drX(), rec = IK[ik.id].r, me = ik;
    if (rec[ik.step] === m) {
      ik.step++;
      ik.msg = "";
      ik.kayf = "yaxshi";
      if (!ik.bell && ik.step < rec.length) { ik.okMsg = x.ikTogri[ik.step % x.ikTogri.length]; }
      try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.impactOccurred("light"); } } catch (e) {} tovush(ik.step >= rec.length ? "qozon" : "tomchi");
      $("ik-pot").classList.remove("qayna");
      void $("ik-pot").offsetWidth;
      $("ik-pot").classList.add("qayna");
      if (ik.step >= rec.length) {
        ik.lock = true;
        ikRender();
        setTimeout(function () {
          if (ik !== me) { return; }
          ik.lock = false;
          if (ik.rek) {       // rekord: keyingi damlama
            ik.rekN += rec.length;
            var yid = IK_TARTIB[Math.floor(Math.random() * IK_TARTIB.length)];
            if (yid === ik.id) { yid = IK_TARTIB[(IK_TARTIB.indexOf(yid) + 1) % IK_TARTIB.length]; }
            ik.id = yid; ik.phase = "rec"; ik.step = 0; ik.err = 0; ik.msg = ""; ik.okMsg = "";
            $("ik-name").textContent = IK[yid][lang] || IK[yid].uz;
            ikRender();
            ikYopBosh();
            return;
          }
          ik.phase = "done";
          ikRender();
          if (ik.bell) { blFinish($("ik-res")); return; }
          ikEnd();
        }, 700);
        return;
      }
      ikRender();
      return;
    }
    // xato masalliq
    ik.err++;
    ik.errJami++;
    ik.okMsg = "";
    ikKayf("xafa");
    if (bl && ik.bell) { bl.xato++; }
    try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("error"); } } catch (e) {} tovush("xato");
    btn.classList.add("xato");
    $("ik-pot").classList.remove("tutun");
    void $("ik-pot").offsetWidth;
    $("ik-pot").classList.add("tutun");
    if (ik.err >= ik.bq.xato) {
      ik.lock = true;
      setTimeout(function () {
        if (ik !== me) { return; }
        ik.lock = false;
        if (ik.rek) {
          var isc = ik.rekN + ik.step;
          ikStop();
          $("ik-rec").classList.add("hidden"); $("ik-cook").classList.add("hidden");
          rekEnd("iksir", isc, $("ik-res"));
          return;
        }
        ik.phase = "rec";
        ik.step = 0;
        ik.boom++;
        ik.msg = x.ikBoom;
        if (!ik.bq.yop && !ik.bell) { profOvoz("iksir", x.ikBoom, 500, $("scr-iksir")); }
        ik.kayf = "xafa";
        ikRender();
        ikYopBosh();
      }, 700);
      return;
    }
    ik.msg = x.ikBad[Math.min(ik.err - 1, 1)];
    $("ik-cook-t").textContent = ik.msg;
    $("ik-cook-t").classList.add("bad");
    $("ik-prog").textContent = x.ikStep(ik.step, rec.length) + " · " + (ik.bell ? x.ikErr(ik.err, "∞").replace(" / ∞", "") : x.ikErr(ik.err, ik.bq.xato));
  }

  // Dars oxiri: baho (xato -12, buzilish -15, sham o'chsa -20, ikki baravar kechiksa -40) va Professor Sneyp xulosasi
  function ikEnd() {
    var x = drX(), me = ik, daraja = ik.n, otgan = ik.t0 ? Date.now() - ik.t0 : 0;
    var kech = ik.lim && otgan > ik.lim ? (otgan > ik.lim * 2 ? 2 : 1) : 0;
    var s = Math.max(0, 100 - ik.errJami * 12 - ik.boom * 15 - kech * 20);
    var sc = { baho: s >= 85 ? 5 : s >= 70 ? 4 : s >= 50 ? 3 : s >= 30 ? 2 : 1, izoh: x.ikXato(ik.errJami) + " · " + x.ikVaqt[kech ? 1 : 0] };
    var otdi = sc.baho >= 3, box = $("ik-res");
    clearInterval(ik.tm);
    $("ik-pot").classList.toggle("tayyor", otdi);
    var show = function (yangi) {
      if (ik !== me) { return; }
      drNatija({ fan: "iksir", box: box, daraja: daraja, sc: sc, gap: x.ikSnB[sc.baho - 1], otdi: otdi, yangi: yangi,
                 qayta: function () { ikOpen(false, daraja); }, tozala: function () { ik = null; } });
    };
    if (otdi) { drBahoSave("iksir", daraja, sc.baho); drDone("iksir", daraja, show); } else { show(null); }
  }

  /* ================= QORA KUCHLARDAN HIMOYA: xavf yetib kelguncha to'g'ri afsunni tanlash =================
     Darslar rejasi (bot: hpdars.HIMOYA_DARS = 36): 1-darsda uch xavf, 2-10-darslarda bittadan yangi xavf qo'shiladi (jami 12);
     dars oshgani sari xavflar ko'payadi (5 -> 10) va tezlashadi (7 s -> 2,4 s); 25-darsdan 6 variant. Uch «jon» (qalqon):
     xato tanlov yoki kechikish bittasini oladi, tugasa dars o'tmaydi. Bellashuv: 8 xavf, jon yo'q, xato va kechikish +3 s. */
  var HM = {
    dementor: { s: "patronum", x: [], uz: ["Dementor", "Dementor yaqinlashmoqda — havo muzlab ketdi!"], ru: ["Дементор", "Приближается дементор — воздух леденеет!"], en: ["Dementor", "A Dementor is closing in — the air turns icy!"] },
    boggart:  { s: "riddikulus", x: [], uz: ["Boggart", "Shkafdan boggart otilib chiqdi!"], ru: ["Боггарт", "Из шкафа вырвался боггарт!"], en: ["Boggart", "A Boggart bursts out of the wardrobe!"] },
    curse:    { s: "protego", x: [], uz: ["La'nat", "Sizga qarab la'nat uchib kelyapti!"], ru: ["Проклятие", "В вас летит проклятие!"], en: ["Curse", "A curse is flying straight at you!"] },
    duelist:  { s: "expelliarmus", x: ["stupefy"], uz: ["Qora sehrgar", "Qora sehrgar tayoqchasini sizga o'qtaldi!"], ru: ["Тёмный волшебник", "Тёмный волшебник навёл на вас палочку!"], en: ["Dark wizard", "A Dark wizard aims a wand at you!"] },
    dark:     { s: "lumos", x: [], uz: ["Zulmat", "Atrof zim-ziyo — qorong'ida kimdir bor!"], ru: ["Тьма", "Кромешная тьма — в ней кто-то есть!"], en: ["Darkness", "Pitch darkness — something is in there!"] },
    troll:    { s: "leviosa", x: ["stupefy", "reducto"], uz: ["Tog' troli", "Trol to'qmog'ini boshingiz uzra ko'tardi!"], ru: ["Горный тролль", "Тролль занёс дубину над вашей головой!"], en: ["Mountain troll", "The troll raises its club above your head!"] },
    fire:     { s: "aguamenti", x: [], uz: ["Yong'in", "Olov pardalarga o'tib ketdi!"], ru: ["Пожар", "Огонь перекинулся на шторы!"], en: ["Fire", "The fire has caught the curtains!"] },
    pixies:   { s: "immobulus", x: ["stupefy"], uz: ["Piksilar", "Bir gala piksi sizga tashlandi!"], ru: ["Пикси", "На вас летит стая пикси!"], en: ["Pixies", "A swarm of pixies dives at you!"] },
    inferi:   { s: "incendio", x: [], uz: ["Inferiylar", "Ko'ldan inferiylar chiqib kelyapti!"], ru: ["Инферналы", "Из озера поднимаются инферналы!"], en: ["Inferi", "Inferi are rising from the lake!"] },
    spider:   { s: "arania", x: ["stupefy", "incendio"], uz: ["Akromantula", "Ulkan o'rgimchak sizga yaqinlashmoqda!"], ru: ["Акромантул", "К вам ползёт гигантский паук!"], en: ["Acromantula", "A giant spider is creeping toward you!"] },
    rock:     { s: "reducto", x: ["protego", "leviosa"], uz: ["Ko'chki", "Shiftdan toshlar qulab tushyapti!"], ru: ["Обвал", "С потолка падают камни!"], en: ["Rockfall", "Rocks are falling from the ceiling!"] },
    attacker: { s: "stupefy", x: ["expelliarmus"], uz: ["Hujumchi", "Raqib sizga qarab yugurib kelyapti!"], ru: ["Нападающий", "Противник бежит прямо на вас!"], en: ["Attacker", "An enemy is running straight at you!"] }
  };
  var HM_TARTIB = ["dementor", "boggart", "curse", "duelist", "dark", "troll", "fire", "pixies", "inferi", "spider", "rock", "attacker"];     // bot: hpdars.DARSLAR bilan bir xil
  var HM_AF = { immobulus: ["Immobilus", "Иммобулюс", "Immobulus"], arania: ["Araniya Ekzumay", "Арания Экзумай", "Arania Exumai"] };      // Afsunlar darsida yo'q afsunlar
  var hm = null;      // {n, bell, waves, i, lives, wrong, late, tSum, lim, opts, t0, tm, lock}

  function hmAf(id) { return AF[id] ? (AF[id][lang] || AF[id].uz)[0] : (HM_AF[id] || [id, id, id])[lang === "ru" ? 1 : lang === "en" ? 2 : 0]; }
  function hmTx(id) { return HM[id][lang] || HM[id].uz; }
  function hmImg(id) { return IMG_DIR + "himoya/" + id + ".webp"; }
  function hmLpImg(k) { return IMG_DIR + "lyupin/" + k + ".webp"; }
  function hmPlan(n) {
    var T = HM_TARTIB, pool = T.slice(0, Math.min(T.length, n + 2)), soni = 5 + Math.min(5, Math.floor((n - 1) / 6)), w = [], g = 0;
    var yangi = n === 1 ? T.slice(0, 3) : n + 1 < T.length ? [T[n + 1]] : [];
    if (yangi.length) { w.push(yangi[yangi.length - 1]); }
    while (w.length < soni && g < 500) { var c = pool[Math.floor(afRnd(n * 53 + g++) * pool.length)]; if (c !== w[w.length - 1]) { w.push(c); } }
    return { waves: w, lim: Math.round(Math.max(2400, 7000 - (n - 1) * 131)), opts: n > 24 ? 6 : 4, yangi: yangi };
  }
  function hmBellPlan(item) {
    var T = HM_TARTIB, urug = 0, w = [], g = 0, i;
    for (i = 0; i < String(item).length; i++) { urug += String(item).charCodeAt(i) * (i + 3); }
    if (HM[item]) { w.push(item); }
    while (w.length < 8 && g < 500) { var c = T[Math.floor(afRnd(urug + g++) * T.length)]; if (c !== w[w.length - 1]) { w.push(c); } }
    return { waves: w, lim: 6000, opts: 4, yangi: [] };
  }
  function hmRekPlan() {
    var w = [];
    while (w.length < 300) { var c = HM_TARTIB[Math.floor(Math.random() * HM_TARTIB.length)]; if (c !== w[w.length - 1]) { w.push(c); } }
    return { waves: w, lim: 5000, opts: 4, yangi: [] };
  }
  function hmStop() { if (hm) { clearInterval(hm.tm); hm.tm = 0; } }
  function hmKayf(k) { ["hm-lp-im", "hm-lp-im2"].forEach(function (id) { var el = $(id); if (el && el.getAttribute("data-k") !== k) { el.setAttribute("data-k", k); el.src = hmLpImg(k); } }); }

  function hmOpen(bell, n) {
    var st = drData && drData.himoya, x = drX(), f = drFan("himoya");
    var plan = bell === "rek" ? hmRekPlan() : bell === true ? hmBellPlan(st && st.contest && st.contest.item) : hmPlan(n || 1);
    hmStop();
    hm = { n: n || 1, bell: bell === true, rek: bell === "rek", waves: plan.waves, lim: bell === true ? plan.lim : Math.round(plan.lim * (1 + dkFoiz("mantiya", "danger") / 100)), opts: plan.opts, yangi: plan.yangi,
           i: 0, lives: 3, jon: 3, wrong: 0, late: 0, tSum: 0, t0: 0, tm: 0, lock: false };
    var hmY = qrYordam(["testral", "mushuk"], hm.bell || hm.rek);
    if (hm.rek) { hm.lives = hm.jon = 1; }
    if (hmY.testral) { hm.lives = hm.jon = 4; }
    if (hmY.mushuk) { hm.opts = Math.max(2, hm.opts - 1); }
    drShowGame("scr-himoya");
    ["zor", "yaxshi", "maslahat", "xafa"].forEach(function (k) { var im = new Image(); im.src = hmLpImg(k); });
    plan.waves.forEach(function (id) { var im = new Image(); im.src = hmImg(id); });
    $("hm-kick").textContent = { uz: "Himoya darsi", ru: "Урок защиты", en: "Defence class" }[lang] || f.nom[lang];
    $("hm-ttl").textContent = f.ust[lang];
    $("hm-today").textContent = hm.rek ? x.rekT : hm.bell ? x.bell : x.lvl(hm.n);
    dqBosh4("hm");
    $("hm-name").textContent = "";                 // sarlavhada fan nomi bor; bu yerda faqat xavf nomi turadi
    $("hm-desc").textContent = "";
    $("hm-res").classList.add("hidden");
    $("hm-stage").classList.add("hidden");
    $("hm-intro").classList.toggle("hidden", hm.bell || hm.rek);
    $("scr-himoya").classList.toggle("oy-kir", !(hm.bell || hm.rek));
    if (hm.bell || hm.rek) { hmGo(); return; }
    // kirish: yangi xavf(lar) va unga qarshi afsun
    var box = $("hm-new");
    box.innerHTML = "";
    hm.yangi.forEach(function (id) {
      var r = drEl("div", "hm-nw"), im = document.createElement("img");
      im.alt = ""; im.src = hmImg(id);
      r.appendChild(im);
      var t = drEl("span", "hm-nw-t");
      t.appendChild(drEl("b", "", hmTx(id)[0]));
      t.appendChild(drEl("small", "", hmAf(HM[id].s)));
      r.appendChild(t);
      box.appendChild(r);
    });
    $("hm-intro-t").textContent = hm.yangi.length ? x.hmNew : x.hmOld;
    profOvoz("himoya", hm.yangi.length ? x.hmNew : x.hmOld, 500, $("hm-intro"), true);
    $("hm-go").textContent = x.hmGo;
    hmKayf("maslahat");
  }

  function hmGo() {
    $("hm-intro").classList.add("hidden");
    $("scr-himoya").classList.remove("oy-kir");
    $("hm-stage").classList.remove("hidden");
    $("hm-lives").classList.toggle("hidden", hm.bell || hm.rek);
    hm.i = 0;
    hm.ochildi = Date.now();
    hmWave();
    fyHimoya();
  }

  function hmLives() {
    var el = $("hm-lives");
    el.innerHTML = "";
    for (var i = 0; i < (hm.jon || 3); i++) { el.appendChild(drEl("i", i < hm.lives ? "on" : "")); }
  }
  function hmHead() {
    var x = drX();
    $("hm-step").textContent = (hm.rek ? x.rekT + " · " + hm.i : x.hmStep(Math.min(hm.i + 1, hm.waves.length), hm.waves.length)) + (bl && hm.bell ? " · " + x.sec(Date.now() - bl.t0 + bl.xato * blJarima(bl.fan)) : "");
  }

  // Navbatdagi xavf: rasm uzoqdan yaqinlashadi, sham yonadi, variantlar chiqadi
  function hmWave() {
    if (hm.rek) { hm.lim = Math.round(Math.max(1500, 5000 - hm.i * 110) * (1 + dkFoiz("mantiya", "danger") / 100)); hm.opts = hm.i >= 15 ? 6 : 4; }
    var x = drX(), me = hm, id = hm.waves[hm.i], t = HM[id], box = $("hm-opts"), ids = [t.s], g = 0;
    var hammasi = HM_TARTIB.map(function (k) { return HM[k].s; });
    while (ids.length < hm.opts && g < 300) {
      var c = hammasi[Math.floor(afRnd(hm.n * 29 + hm.i * 13 + g++ + (hm.bell ? 700 : 0)) * hammasi.length)];
      if (ids.indexOf(c) < 0 && t.x.indexOf(c) < 0) { ids.push(c); }
    }
    ids.sort(function () { return Math.random() - 0.5; });
    hm.lock = false;
    $("hm-name").textContent = hmTx(id)[0];
    $("hm-desc").textContent = hmTx(id)[1];
    $("hm-box").className = "hm-box";
    $("hm-im").src = hmImg(id);
    $("hm-im").style.transform = "scale(.42)";
    $("hm-hint").textContent = x.hmHint;
    $("hm-hint").classList.remove("bad");
    hmKayf("maslahat");
    hmLives();
    hmHead();
    box.innerHTML = "";
    ids.forEach(function (af) {
      var b = drEl("button", "tr-o", hmAf(af));
      b.type = "button";
      b.addEventListener("click", function () { hmPick(af, b); });
      box.appendChild(b);
    });
    hm.t0 = Date.now();
    clearInterval(hm.tm);
    hm.tm = setInterval(function () {
      if (hm !== me || $("scr-himoya").classList.contains("hidden")) { clearInterval(me.tm); return; }
      if (hm.yoriq) { hm.t0 = Date.now(); $("hm-sham-w").style.width = "100%"; $("hm-sham").classList.remove("oz", "ochdi"); return; }              // yo'riqnoma paytida xavf joyida turadi
      if (hm.lock) { return; }
      var p = Math.min(1, (Date.now() - hm.t0) / hm.lim);
      $("hm-im").style.transform = "scale(" + (0.42 + 0.58 * p).toFixed(3) + ")";
      $("hm-sham-w").style.width = ((1 - p) * 100).toFixed(1) + "%";
      $("hm-sham").classList.toggle("oz", p > 0.7 && p < 1);
      $("hm-sham").classList.toggle("ochdi", p >= 1);
      if (hm.bell) { hmHead(); }
      if (p >= 1) { hmMiss(true); }
    }, 50);
  }

  // Jon ketdi (kechikish - keyingi xavfga o'tadi; xato tanlov - shu xavf davom etadi)
  function hmMiss(kech) {
    var x = drX(), me = hm;
    if (kech) { hm.late++; } else { hm.wrong++; }
    if (bl && hm.bell) { bl.xato++; } else { hm.lives--; }
    hmLives();
    hmKayf("xafa");
    $("hm-hint").textContent = kech ? x.hmLate : x.hmBad;
    $("hm-hint").classList.add("bad");
    $("hm-box").classList.remove("zarba");
    void $("hm-box").offsetWidth;
    $("hm-box").classList.add("zarba");
    try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("error"); } } catch (e) {} tovush("xato");
    if (!hm.bell && hm.lives <= 0) { hm.lock = true; clearInterval(hm.tm); setTimeout(function () { if (hm === me) { hmEnd(); } }, 800); return; }
    if (kech) {
      hm.lock = true;
      hm.tSum += 1;
      setTimeout(function () { if (hm === me) { hmNext(); } }, 800);
    }
  }
  function hmNext() {
    hm.i++;
    if (hm.i >= hm.waves.length) { hmEnd(); return; }
    hmWave();
  }
  function hmPick(af, btn) {
    if (!hm || hm.lock || btn.classList.contains("xato") || Date.now() - (hm.ochildi || 0) < 350) { return; }      // «Boshlash»ning ikkinchi bosilishi javob bo'lib ketmasin
    var x = drX(), me = hm, id = hm.waves[hm.i];
    if (af !== HM[id].s) { btn.classList.add("xato"); hmMiss(false); return; }
    hm.lock = true;
    hm.tSum += Math.min(1, (Date.now() - hm.t0) / hm.lim);
    btn.classList.add("togri");
    $("hm-box").classList.add("urildi");
    $("hm-hint").textContent = x.hmOk[hm.i % x.hmOk.length];
    $("hm-hint").classList.remove("bad");
    hmKayf((Date.now() - hm.t0) / hm.lim < 0.5 ? "zor" : "yaxshi");
    try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.impactOccurred("light"); } } catch (e) {} tovush("togri");
    setTimeout(function () { if (hm === me) { hmNext(); } }, 650);
  }

  // Dars oxiri: baho (xato -12, kechikish -15, sekin javob -10) va Professor Lyupin xulosasi
  function hmEnd() {
    var x = drX(), me = hm, daraja = hm.n, box = $("hm-res");
    clearInterval(hm.tm);
    $("hm-stage").classList.add("hidden");
    $("hm-name").textContent = "";
    $("hm-desc").textContent = "";
    if (hm.rek) { rekEnd("himoya", hm.i, box); return; }
    if (hm.bell) { blFinish(box); return; }
    var s = Math.max(0, 100 - hm.wrong * 12 - hm.late * 15 - (hm.tSum / hm.waves.length > 0.75 ? 10 : 0));
    var baho = s >= 85 ? 5 : s >= 70 ? 4 : s >= 50 ? 3 : s >= 30 ? 2 : 1;
    if (hm.lives <= 0) { baho = Math.min(baho, 2); }
    var sc = { baho: baho, izoh: x.hmStat(hm.wrong, hm.late) }, otdi = baho >= 3;
    var show = function (yangi) {
      if (hm !== me) { return; }
      drNatija({ fan: "himoya", box: box, daraja: daraja, sc: sc, gap: x.hmLpB[sc.baho - 1], otdi: otdi, yangi: yangi,
                 qayta: function () { hmOpen(false, daraja); }, tozala: function () { hm = null; } });
    };
    if (otdi) { drBahoSave("himoya", daraja, baho); drDone("himoya", daraja, show); } else { show(null); }
  }

  /* ================= UCHISH DARSI: supurgida halqalardan o'tish =================
     Supurgi oldinga o'zi uchadi, barmoq uni o'ngga-chapga suradi. Halqalar uzoqdan kattalashib keladi: o'rtasidan o'tilsa
     hisoblanadi va ketma-ket o'tish tezlikni oshiradi (x1,48 gacha). 4-darsdan BLADJERLAR (urilsa jon ketadi, uchta jon),
     7-darsdan oltin SNITCH (tutilsa bahoga +8). Dars oshgani sari halqalar ko'payadi (10 -> 21), torayadi va tezlik oshadi.
     Bot: hpdars.UCHISH_DARS = 36. Bellashuv: shu kungi yo'nalish (urug' - mavzu nomidan), o'tkazilgan halqa va zarba +3 s;
     tez uchgan (ketma-ket halqalar) vaqtdan yutadi. */
  /* Besh o'yinli dars (uchish, maxluq, astro, osimlik, trans) ekranining holati: "kir" - kirish sahnasi, "oyin" - maydon butun ekranda,
     "" - natija. Dars raqami sarlavha ustidagi yozuvda (alohida qator joy olmasin). Uslublar: css/y-oyinlar.css. */
  function oyHol(scr, p, hol) {
    var el = $(scr), k = $(p + "-kick"), bugun = $(p + "-today").textContent;
    el.classList.toggle("oy-kir", hol === "kir");
    el.classList.toggle("oy-oyin", hol === "oyin");
    dqBosh(k, bugun);
    try { if (hol) { window.scrollTo(0, 0); } } catch (e) {}
  }
  // Dars o'yini ochiq turganda xabar (toast) sarlavha ostida chiqadi: pastdagi javoblar va asosiy tugmani to'smasin.
  // Afsun chizilayotganda va (baland telefonda) kirish ekranida esa pastda qoladi - tepada nom, manzara va qozon turadi (css: body.dq-tepa).
  function dqXabarJoy() {
    var idlar = ["scr-tarix", "scr-afsun", "scr-iksir", "scr-himoya", "scr-uchish", "scr-maxluq", "scr-astro", "scr-osimlik", "scr-trans"];
    var kirish = { "scr-iksir": "ik-rec", "scr-himoya": "hm-intro", "scr-uchish": "uc-intro", "scr-maxluq": "mx-intro", "scr-astro": "yl-intro", "scr-osimlik": "os-intro", "scr-trans": "tf-intro" };
    var yangila = function () {
      var bor = idlar.some(function (id) { var c = $(id).classList; return !c.contains("hidden") && (id !== "scr-afsun" || c.contains("sorov") || c.contains("natija")) && (!kirish[id] || window.innerHeight < 760 || c.contains("natija") || $(kirish[id]).classList.contains("hidden")); });
      if (document.body.classList.contains("dq-tepa") !== bor) { document.body.classList.toggle("dq-tepa", bor); }
      document.body.classList.toggle("dq-kir", !bor && idlar.some(function (id) { return kirish[id] && !$(id).classList.contains("hidden"); }));
    };
    var mo = new MutationObserver(yangila);
    idlar.forEach(function (id) { [id, kirish[id]].forEach(function (k) { if (k) { mo.observe($(k), { attributes: true, attributeFilter: ["class"] }); } }); });
  }
  try { dqXabarJoy(); } catch (e) {}
  // To'qqiz fanda bitta sarlavha: «Fan, 3-dars» va ostida professor (dars raqamiga alohida qator yo'q)
  function dqBosh(k, bugun) {
    if (!k.getAttribute("data-a")) { k.setAttribute("data-a", k.textContent); }
    k.textContent = k.getAttribute("data-a") + (bugun ? ", " + bugun.toLowerCase() : "");
  }
  function dqBosh4(p) { var k = $(p + "-kick"); k.removeAttribute("data-a"); dqBosh(k, $(p + "-today").textContent); }
  var uch = null, UCH_IM = {};
  function uchImg(k) {
    if (!UCH_IM[k]) { var i = new Image(); i.src = IMG_DIR + "uchish/" + k + (k.indexOf("fon") === 0 ? ".jpg" : ".webp"); UCH_IM[k] = i; }
    return UCH_IM[k];
  }
  function uchBor(im) { return im && im.complete && im.naturalWidth > 0; }
  /* MANZARALAR (egasi, 2026-10-26; chat tahlili: «Uchish darsi qiziq emas»): darslar bosqichma-bosqich boshqa manzarada o'tadi.
     1-9 - Kviddich maydoni (quyosh botishi), 10-18 - tungi parvoz (yulduzlar), 19-27 - bo'ron (yomg'ir, chaqmoq, SHAMOL supurgini
     yonga suradi), 28-36 - qish (qor, supurgi SIRPANADI - burilish kechikadi). Bellashuv, rekord va poyga - doim Kviddich maydoni.
     Rasmlar img/uchish/fon-<manzara>.jpg (Gemini, asl fon.jpg namunasida; asl - dizayn-tizimi/uchish/manzara/). */
  function uchManzara(n) { return n >= 28 ? "qish" : n >= 19 ? "boron" : n >= 10 ? "tun" : ""; }
  function uchXcImg(k) { return IMG_DIR + "xuch/" + k + ".webp"; }
  function uchKayf(k) { ["uc-xc-im", "uc-xc-im2"].forEach(function (id) { var el = $(id); if (el && el.getAttribute("data-k") !== k) { el.setAttribute("data-k", k); el.src = uchXcImg(k); } }); }
  /* UCHISH MEXANIZMI (egasi, 2026-10-12: bellashuvda hamma 20,05-20,15 soniyada tugatardi - farq faqat internetdan edi).
     ANIQLIK = TEZLIK: har halqadan qanchalik O'RTASIDAN o'tilsa, supurgi shunchalik tezlashadi (uch.gaz); tezlik o'zi asta
     so'nadi, shuning uchun doimiy aniq uchish kerak. Halqani o'tkazib yuborish va bladjer tezlikni keskin tushiradi.
     Musobaqada (bellashuv va dushanba poygasi) yo'l uzunroq, halqalar torroq, bir qismi O'NGGA-CHAPGA SURILIB turadi,
     tezlik chegarasi baland (×2,3 gacha) - tez uchgan sari halqaga tushish qiyinlashadi. Snitch musobaqada katta tezlik beradi.
     Darslarda chegara eski darajada (×1,48) - qiyinlik o'zgarmadi.
     poyga - dushanba poygasi bosqichi (1..3): urug' serverdan, bosqich oshgani sari yo'l uzun va qiyin. */
  var UCH_GAZ = { dars: 0.48, bell: 1.3, sonish: 0.16, asos: 0.03, aniq: 0.19, miss: 0.35, zarba: 0.5, snitch: 0.45 };
  // 12-oktabr bellashuvi eski qoidada boshlangan (9 kishi qatnashgan) - o'sha kun oxirigacha eski yo'l va eski tezlik (adolat uchun).
  // Bu funksiya va `eski` tarmoqlari 13-oktabrdan keyin kerak emas - o'chirsa bo'ladi.
  function uchEskiKun() { try { return new Date(Date.now() + 5 * 3600000).toISOString().slice(0, 10) < "2026-10-13"; } catch (e) { return false; } }
  function uchPlan(n, urug, rek, poyga, uzun) {
    var bell = urug != null, pg = poyga || 0, eski = bell && !pg && !rek && uchEskiKun(), mus = (bell || !!poyga) && !eski;
    var s0 = rek ? Math.floor(Math.random() * 90000) : bell ? urug : n * 71;
    var R = uzun ? uzun : rek ? 3000 : eski ? 14 : pg ? 22 + pg * 4 : bell ? 24 : 10 + Math.floor((n - 1) / 3);
    var bld = uzun ? Math.round(uzun / 3.6) : rek ? 700 : eski ? 5 : pg ? 6 + pg * 2 : bell ? 7 : n < 4 ? 0 : Math.min(8, 1 + Math.floor((n - 4) / 4));
    var qadam = rek ? 0.4 : eski ? 0.42 : mus ? 0.5 : Math.min(0.5, 0.26 + n * 0.008);
    var objs = [], x = 0.5, i, k;
    for (i = 0; i < R; i++) {
      x = Math.max(0.12, Math.min(0.88, x + (afRnd(s0 + i * 3) - 0.5) * 2 * qadam));
      var o = { t: "ring", d: 1.6 + i, x: x };
      // suriluvchi halqalar: faqat musobaqada, boshidagi bir nechtasi tinch
      if (mus && !rek && i >= 6 && afRnd(s0 + 700 + i * 5) < 0.3 + pg * 0.08 + (uzun ? Math.min(0.3, i * 0.004) : 0)) {
        o.mv = 0.09 + 0.07 * afRnd(s0 + 701 + i * 5); o.ph = afRnd(s0 + 702 + i * 5) * 6;
        o.x = Math.max(0.12 + o.mv, Math.min(0.88 - o.mv, o.x));
      }
      objs.push(o);
    }
    for (i = 0; i < bld; i++) {
      k = 1 + Math.floor(afRnd(s0 + 500 + i * 7) * (R - 2));
      objs.push({ t: "bld", d: objs[k].d + 0.5, x: Math.max(0.1, Math.min(0.9, (objs[k].x + objs[k + 1].x) / 2 + (afRnd(s0 + 600 + i) - 0.5) * 0.24)) });
    }
    if (bell || n >= 7) { objs.push({ t: "sn", d: 1.6 + Math.floor((0.4 + 0.35 * afRnd(s0 + 900)) * R) + 0.5, x: 0.3 + 0.4 * afRnd(s0 + 901), ph: afRnd(s0 + 902) * 6 }); }
    var supurgi = mus ? 1 + dkFoiz("supurgi", "speed") / 100 : 1;      // do'kon: supurgi musobaqada tezlik beradi (darsda emas - u yerda tezlik qiyinlik)
    return { objs: objs, R: R, len: 1.6 + R + 0.5, v0: mus || eski ? 0.62 * supurgi : 0.5 + n * 0.008, rr: eski ? 0.13 : mus ? 0.115 : Math.max(0.1, 0.15 - n * 0.0014),
             gmax: mus && !rek ? UCH_GAZ.bell : UCH_GAZ.dars, eski: eski };
  }
  function uchStop() { if (uch) { uch.over = true; try { cancelAnimationFrame(uch.raf); } catch (e) {} } }

  function uchOpen(bell, n) {
    var st = drData && drData.uchish, x = drX(), f = drFan("uchish"), urug = null, i;
    if (bell === true) { var it = String((st && st.contest && st.contest.item) || "y1"); urug = 0; for (i = 0; i < it.length; i++) { urug += it.charCodeAt(i) * (i + 7); } }
    var plan = uchPlan(n || 1, urug, bell === "rek");
    uchStop();
    uch = { n: n || 1, bell: bell === true, rek: bell === "rek", objs: plan.objs, R: plan.R, len: plan.len, v0: plan.v0, rr: plan.rr,
            gaz: 0, gmax: plan.gmax, aniq: 0, eski: !!plan.eski,
            dist: 0, rx: 0.5, tx: 0.5, combo: 0, slow: 0, pass: 0, miss: 0, hits: 0, lives: 3, snitch: false, seen: 0,
            ts: 0, raf: 0, over: false, hitAt: 0, snAt: 0, w: 320, h: 400, dpr: 1 };
    uch.mz = bell ? "" : uchManzara(uch.n);
    uch.fon = uch.mz ? "fon-" + uch.mz : "fon";
    uch.wo = 0;
    if (qrYordam(["gippo"], uch.bell || uch.rek).gippo) { uch.lives = uch.jon = 4; }
    drShowGame("scr-uchish");
    // uchuvchining kiyimi o'z fakulteti rangida (egasi, 2026-10-08)
    var uy = "gryffindor";
    try { uy = validHouse(cupMe().house || house) || uy; } catch (e) {}
    uch.rider = "rider-" + uy;
    [uch.rider, "snitch", "bludger", uch.fon].forEach(uchImg);
    ["zor", "yaxshi", "maslahat", "xafa"].forEach(function (k) { var im = new Image(); im.src = uchXcImg(k); });
    $("uc-kick").textContent = f.nom[lang];
    $("uc-ttl").textContent = f.ust[lang];
    $("uc-today").textContent = uch.rek ? x.rekT : uch.bell ? x.bell : x.lvl(uch.n);
    $("uc-res").classList.add("hidden");
    $("uc-stage").classList.add("hidden");
    $("uc-intro").classList.toggle("hidden", uch.bell || uch.rek);
    $("uc-kick").removeAttribute("data-a");
    oyHol("scr-uchish", "uc", "kir");
    if (uch.bell && !uch.eski) { dkXabar("supurgi", "supurgi", dkFoiz("supurgi", "speed")); }
    if (uch.bell || uch.rek) { uchGo(); return; }
    $("uc-intro-t").textContent = (uch.n === 10 || uch.n === 19 || uch.n === 28) ? x.ucMzI[uch.mz] : x.ucIntro[uch.n === 1 ? 0 : uch.n === 4 ? 1 : uch.n === 7 ? 2 : 3];
    profOvoz("uchish", $("uc-intro-t").textContent, 500, $("uc-intro"), true);
    $("uc-go").textContent = x.ucGo;
    uchKayf("maslahat");
  }

  /* POYGA REJIMI (dushanba turniri va uning mashqi - js/09-poyga.js): uzun yo'l (o.halqa ta halqa), jon yo'q, xato - tezlik yo'qotish.
     o = {urug, halqa, har (nazorat oralig'i), joy (qaysi halqadan davom etadi), kut (ms - sanoq), otdi (ms - start allaqachon o'tgan bo'lsa),
     sarlavha, ost, mashq, nazorat: function (k, ms) - har `har` halqada, tugadi: function ({ms, ...}) - yo'l oxirida, ortga: function ()}.
     Jonli o'rinlar paneli: uchPoygaTaxta(info); tashqaridan to'xtatish: uchPoygaToxta(). */
  function uchPoyga(o) {
    var x = drX(), plan = uchPlan(1, o.urug, false, 2, Math.max(10, o.halqa || 30));
    uchStop();
    uch = { n: 1, bell: false, rek: false, poyga: o, px: 0, objs: plan.objs, R: plan.R, len: plan.len, v0: plan.v0, rr: plan.rr,
            gaz: 0, gmax: plan.gmax, aniq: 0, eski: false,
            dist: 0, rx: 0.5, tx: 0.5, combo: 0, slow: 0, pass: 0, miss: 0, hits: 0, lives: 3, snitch: false, seen: 0,
            ts: 0, raf: 0, over: false, hitAt: 0, snAt: 0, w: 320, h: 400, dpr: 1, t0: 0 };
    // poygaga qayta kirgan (sahifadan chiqib qaytgan): to'xtagan halqasidan davom etadi
    var joy = Math.max(0, Math.min(plan.R - 1, o.joy || 0));
    if (joy > 0) {
      uch.dist = 0.4 + joy; uch.seen = joy; uch.pass = joy;
      uch.objs.forEach(function (ob) { if (ob.d <= uch.dist) { ob.done = true; ob.ok = ob.t === "ring"; } });
    }
    drShowGame("scr-uchish");
    var uy = "gryffindor";
    try { uy = validHouse(cupMe().house || house) || uy; } catch (e) {}
    uch.rider = "rider-" + uy;
    [uch.rider, "snitch", "bludger", "fon"].forEach(uchImg);
    $("uc-kick").removeAttribute("data-a");
    $("uc-kick").textContent = o.sarlavha || "";
    $("uc-ttl").textContent = o.ost || "";
    $("uc-today").textContent = "";
    $("uc-res").classList.add("hidden");
    uchGo();
    if (o.gaz0) { uch.gaz = Math.min(uch.gmax, o.gaz0); }
    // Sanoq: hamma bir vaqtda boshlaydi. Sanoq paytida supurgi joyida turadi (boshqarsa bo'ladi).
    var me = uch, kut = Math.max(0, o.kut || 0), bosh = Date.now() + kut;
    if (kut > 150) {
      uch.yoriq = true;
      var sanoq = function () {
        if (uch !== me || uch.over) { return; }
        var qol = bosh - Date.now();
        if (qol <= 0) { uch.yoriq = false; uch.sanoq = 0; uch.t0 = Date.now(); uchPoygaXabar(x.pgUch); return; }
        uch.sanoq = Math.ceil(qol / 1000);
        setTimeout(sanoq, Math.min(200, qol));
      };
      sanoq();
    } else { uch.t0 = Date.now() - Math.max(0, o.otdi || 0); }
  }
  // Poyga paytida nechta halqadan o'tilgan (kasr bilan; js/09-poyga.js serverga aytib turadi)
  function uchPoygaPos() { return uch && uch.poyga ? Math.max(uch.seen, Math.round(Math.max(0, uch.dist - 0.6) * 10) / 10) : 0; }
  function uchPoygaToxta() { if (uch && uch.poyga) { uchStop(); uch = null; } }
  /* Poyga holati (js/09-poyga.js har soniyada beradi). Hammasi MAYDONNING O'ZIDA chiziladi (egasi, 2026-10-12: uchayotgan odam
     pastdagi jadvalga qaray olmaydi; «arvoh» raqiblar ham rad etildi - o'z uchuvchisini to'sardi): burchakda o'rin, o'ng chetda poyga chizig'i,
     oxirgi bo'lsa - qizil nur. info = {orin, tirik, qoldi (nazoratgacha halqa), oxirgi, cpPos, raqib: [{k, ism, uy, pos, oxir}]} */
  function uchPoygaTaxta(info) {
    if (!uch || !uch.poyga) { return; }
    var hozir = performance.now(), eski = uch.pgg || {}, yangi = {};
    uch.pgi = info;
    ((info && info.raqib) || []).forEach(function (r) {
      var gh = eski[r.k];
      if (!gh) { gh = { p: r.pos, tp: r.pos, v: 0.9, t: hozir }; }
      else {
        var dt = (hozir - gh.t) / 1000;
        if (dt > 0.25) { gh.v = Math.max(0, Math.min(2.6, gh.v * 0.5 + 0.5 * (r.pos - gh.tp) / dt)); gh.tp = r.pos; gh.t = hozir; }
      }
      yangi[r.k] = gh;
    });
    uch.pgg = yangi;
  }
  // Maydon tepasida qisqa xabar («Nevill poygani tark etdi»)
  function uchPoygaXabar(m) { if (uch && uch.poyga) { uch.pgx = { m: m, t: performance.now() }; } }
  function uchYozuv(g, m, x0, y0, shrift, rang, tekis) {
    g.font = shrift; g.textAlign = tekis || "center"; g.textBaseline = "middle";
    g.lineWidth = 4; g.lineJoin = "round"; g.strokeStyle = "rgba(8,10,16,.82)"; g.strokeText(m, x0, y0);
    g.fillStyle = rang; g.fillText(m, x0, y0);
  }
  function uchPoygaHud(g, w, h, ts) {
    var x = drX(), info = uch.pgi, i;
    if (uch.yoriq && uch.sanoq) {                               // start sanog'i
      g.fillStyle = "rgba(8,10,16,.35)"; g.fillRect(0, 0, w, h);
      uchYozuv(g, String(uch.sanoq), w / 2, h * 0.42, "700 96px 'Cormorant Garamond', serif", "#eef2f7");
      uchYozuv(g, x.pgSanoq(""), w / 2, h * 0.42 + 64, "700 15px Manrope, sans-serif", "#cfd6e0");
    }
    if (uch.pgx && ts - uch.pgx.t < 2600 && ts >= uch.pgx.t) {
      g.globalAlpha = Math.min(1, (2600 - (ts - uch.pgx.t)) / 600);
      uchYozuv(g, uch.pgx.m, w / 2, h * 0.31, "800 16px Manrope, sans-serif", "#eef2f7");
      g.globalAlpha = 1;
    }
    if (!info) { return; }
    // oxirgi o'rinda - maydon chetlarida qizil nur (o'qimasdan ham seziladi)
    if (info.oxirgi) {
      var kuch = 0.42 + 0.16 * Math.sin(ts / 190), gr = g.createRadialGradient(w / 2, h / 2, h * 0.34, w / 2, h / 2, h * 0.74);
      gr.addColorStop(0, "rgba(226,60,50,0)"); gr.addColorStop(1, "rgba(226,60,50," + kuch.toFixed(3) + ")");
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }
    // chap tepada: o'rin
    var rang = info.oxirgi ? "#ff8f84" : "#eef2f7";
    g.fillStyle = "rgba(8,10,16,.55)";
    g.beginPath(); g.moveTo(22, 10); g.arcTo(96, 10, 96, 62, 12); g.arcTo(96, 62, 10, 62, 12); g.arcTo(10, 62, 10, 10, 12); g.arcTo(10, 10, 96, 10, 12); g.closePath(); g.fill();
    uchYozuv(g, String(info.orin), 46, 37, "700 40px 'Cormorant Garamond', serif", rang, "right");
    uchYozuv(g, "/ " + info.tirik, 52, 41, "800 14px Manrope, sans-serif", "#aeb6c2", "left");
    uchYozuv(g, info.yoz || (info.oxirgi ? x.pgOxir(info.qoldi) : info.qoldi <= 0 ? x.pgOtdi : x.pgNaz(info.qoldi)), 12, 78,
             "800 12px Manrope, sans-serif", info.oxirgi ? "#ff8f84" : info.qoldi <= 0 ? "#8ff0b6" : "#eef2f7", "left");
    // o'ng chetda: poyga chizig'i - yetakchi tepada, oxirgi pastda, o'zi katta nuqta
    var men = uchPoygaPos(), pos = [men], eng = men, kam = men;
    for (var k in uch.pgg) { if (Object.prototype.hasOwnProperty.call(uch.pgg, k)) { pos.push(uch.pgg[k].p); eng = Math.max(eng, uch.pgg[k].p); kam = Math.min(kam, uch.pgg[k].p); } }
    if (pos.length < 2) { return; }
    var oraliq = Math.max(6, eng - kam), cx0 = w - 14, y0 = 58, y1 = h - 26, joy = function (v) { return y1 - (v - kam) / oraliq * (y1 - y0); };
    g.lineCap = "round"; g.strokeStyle = "rgba(8,10,16,.5)"; g.lineWidth = 9; g.beginPath(); g.moveTo(cx0, y0); g.lineTo(cx0, y1); g.stroke();
    g.strokeStyle = "rgba(238,242,247,.28)"; g.lineWidth = 3; g.beginPath(); g.moveTo(cx0, y0); g.lineTo(cx0, y1); g.stroke();
    if (info.cpPos >= kam && info.cpPos <= kam + oraliq) {      // nazorat chizig'i
      g.strokeStyle = "#cfe9ff"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(cx0 - 9, joy(info.cpPos)); g.lineTo(cx0 + 9, joy(info.cpPos)); g.stroke();
    }
    for (i = 1; i < pos.length; i++) {
      var oxir = pos[i] <= kam + 0.001 && !info.oxirgi;
      g.fillStyle = oxir ? "#f0655a" : "rgba(238,242,247,.82)"; g.strokeStyle = "rgba(8,10,16,.85)"; g.lineWidth = 1.5;
      g.beginPath(); g.arc(cx0, joy(pos[i]), oxir ? 4.2 : 3.4, 0, Math.PI * 2); g.fill(); g.stroke();
    }
    g.fillStyle = info.oxirgi ? "#f0655a" : "#ffffff"; g.strokeStyle = "rgba(8,10,16,.9)"; g.lineWidth = 2;
    g.beginPath(); g.arc(cx0, joy(men), 6.4, 0, Math.PI * 2); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(cx0 - 17, joy(men)); g.lineTo(cx0 - 10, joy(men) - 5); g.lineTo(cx0 - 10, joy(men) + 5); g.closePath(); g.fill();
  }

  function uchGo() {
    var x = drX(), c = $("uc-canvas");
    $("uc-intro").classList.add("hidden");
    $("uc-stage").classList.remove("hidden");
    $("uc-stage").classList.toggle("pg", !!uch.poyga);
    $("scr-uchish").classList.toggle("oy-poyga", !!uch.poyga);
    oyHol("scr-uchish", "uc", "oyin");
    $("uc-lives").classList.toggle("hidden", uch.bell || uch.rek || !!uch.poyga);
    // Maydon butun ekran: pastda professor gapi uchun joy qoladi (poygada - yo'q). O'yin o'lchovlari nisbiy - tezlik va qiyinlik o'zgarmaydi
    var qut = c.parentNode, w = qut.clientWidth || 320, past = 29, dpr = Math.min(window.devicePixelRatio || 1, 2);
    try { past = 29 + (parseFloat(getComputedStyle(document.body).paddingBottom) || 0); } catch (e) {}
    var joy = window.innerHeight - (qut.getBoundingClientRect().top + window.pageYOffset) - past - (uch.poyga ? 0 : 86);
    var h = Math.round(Math.max(w * 1.05, Math.min(w * 1.95, joy)));
    c.style.width = w + "px"; c.style.height = h + "px";
    c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    uch.w = w; uch.h = h; uch.dpr = dpr;
    uch.over = false;
    uch.ts = 0;
    $("uc-hint").textContent = uch.mz ? x.ucMz[uch.mz] : x.ucHint;
    $("uc-hint").classList.remove("bad");
    uchKayf("maslahat");
    uchHud();
    uch.fyd = false;
    uch.raf = requestAnimationFrame(uchTick);
  }
  function uchHud() {
    var x = drX(), el = $("uc-lives"), mult = uch.slow > 0 ? 0.6 : 1 + uch.gaz;
    el.innerHTML = "";
    for (var i = 0; i < (uch.jon || 3); i++) { el.appendChild(drEl("i", i < uch.lives ? "on" : "")); }
    $("uc-step").textContent = (uch.rek ? x.rekT + " · " + uch.pass : (uch.poyga && !uch.poyga.mashq ? x.pgHalqa(uch.seen) : x.ucStep(Math.min(uch.seen + 1, uch.R), uch.R)) + (mult > 1.02 || mult < 1 ? " · ×" + dqSon(mult.toFixed(2)) : "")) +
      (bl && uch.bell ? " · " + x.sec(Date.now() - bl.t0 + bl.xato * blJarima(bl.fan)) : "") +
      (uch.poyga ? " · " + x.sec(uch.t0 ? Date.now() - uch.t0 : 0) : "");
  }
  function uchDe(matn, kayf, bad) {
    $("uc-hint").textContent = matn;
    $("uc-hint").classList.toggle("bad", !!bad);
    uchKayf(kayf);
  }

  function uchTick(ts) {
    if (!uch || uch.over) { return; }
    if ($("scr-uchish").classList.contains("hidden")) { uch.over = true; return; }
    var x = drX(), me = uch, dt = uch.ts ? Math.min(0.05, (ts - uch.ts) / 1000) : 0;
    uch.ts = ts;
    var nishon = uch.tx;
    if (uch.mz === "boron" && !uch.yoriq) {            // shamol to'lqin-to'lqin esadi; supurgini yonga suradi, o'quvchi barmog'i bilan qarshi turadi
      uch.shamol = 0.12 * Math.sin(uch.dist * 0.8 + 1.3) * (0.55 + 0.45 * Math.sin(uch.dist * 0.31));
      uch.wo = (uch.wo || 0) + uch.shamol * dt * 1.6;
      uch.wo -= uch.wo * Math.min(1, dt * 0.9);
      nishon = Math.max(0.05, Math.min(0.95, uch.tx + uch.wo));
    }
    uch.rx += (nishon - uch.rx) * Math.min(1, dt * (uch.mz === "qish" ? 4.5 : 11));      // qishda supurgi sirpanadi
    uch.slow -= dt;
    if (!uch.yoriq) {
      if (uch.eski) { uch.gaz = Math.min(uch.combo, 6) * 0.08; }                      // 12-oktabr bellashuvi: eski tezlik qoidasi
      else { uch.gaz = Math.max(0, uch.gaz - uch.gaz * UCH_GAZ.sonish * dt); }        // tezlik asta so'nadi - aniq uchib turish kerak
      uch.dist += (uch.rek ? 0.5 + Math.min(0.55, uch.pass * 0.012) + Math.min(0.85, Math.max(0, uch.pass - 300) * 0.003) : uch.v0 * (uch.slow > 0 ? 0.6 : 1 + uch.gaz)) * dt;
    }       // yo'riqnoma paytida supurgi joyida turadi (boshqarsa bo'ladi)
    if (!uch.fyd && uch.dist >= 0.5) { uch.fyd = true; fyUchish(); }     // birinchi halqa ko'ringach - yo'riqnoma (birinchi darsda)
    var ozgardi = false;
    uch.objs.forEach(function (o) {
      o.cx = o.t === "sn" ? o.x + Math.sin(uch.dist * 5 + o.ph) * 0.22 : o.mv ? o.x + Math.sin(uch.dist * 2.1 + o.ph) * o.mv : o.x;
      if (o.done || o.d > uch.dist) { return; }
      o.done = true; o.at = ts; ozgardi = true;
      var dx = Math.abs(o.cx - uch.rx);
      if (o.t === "ring") {
        uch.seen++;
        if (uch.poyga && uch.poyga.nazorat && uch.seen % (uch.poyga.har || 10) === 0) {
          try { uch.poyga.nazorat(uch.seen / (uch.poyga.har || 10) - 1, Date.now() - (uch.t0 || Date.now())); } catch (e) {}
        }
        if (dx < uch.rr) {
          // aniqlik: 1 - aynan o'rtasidan, 0 - chetidan; shunga qarab tezlik qo'shiladi
          var aq = Math.max(0, 1 - dx / uch.rr), daraja = aq >= 0.7 ? 2 : aq >= 0.35 ? 1 : 0;
          o.ok = true; o.aq = daraja; uch.pass++; uch.combo++; uch.aniq += aq;
          uch.gaz = Math.min(uch.gmax, uch.gaz + UCH_GAZ.asos + UCH_GAZ.aniq * aq * aq);      // o'rtaga yaqinlik kvadrati: markaz ancha ko'p beradi
          uchDe(x.ucAniq[daraja], daraja === 2 ? "zor" : "yaxshi");
          try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.impactOccurred("light"); } } catch (e) {} tovush("halqa");
        } else {
          o.ok = false; uch.miss++; uch.combo = 0; uch.gaz *= UCH_GAZ.miss;
          if (bl && uch.bell) { bl.xato++; }
          if (uch.poyga) { uch.px++; uch.slow = Math.max(uch.slow, 0.45); }
          uchDe(x.ucMiss, "maslahat", true);
        }
      } else if (o.t === "bld") {
        if (dx < 0.09) {
          o.hit = true; uch.hits++; uch.combo = 0; uch.slow = 0.8; uch.hitAt = ts; uch.gaz *= UCH_GAZ.zarba;
          if (uch.poyga) { uch.px++; } else if (bl && uch.bell) { bl.xato++; } else { uch.lives--; }
          uchDe(x.ucHit, "xafa", true);
          try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("error"); } } catch (e) {} tovush("zarba");
        }
      } else if (dx < 0.12) {
        o.hit = true; uch.snitch = true; uch.snAt = ts;
        if (uch.gmax > UCH_GAZ.dars) { uch.gaz = Math.min(uch.gmax, uch.gaz + UCH_GAZ.snitch); }      // musobaqada Snitch - katta tezlik
        uchDe(uch.gmax > UCH_GAZ.dars ? x.ucSnT : x.ucSn, "zor");
        try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("success"); } } catch (e) {} tovush("togri");
      }
    });
    if (ozgardi || uch.bell || uch.poyga || uch.gaz > 0.02) { uchHud(); }
    uchPaint(ts);
    if (uch.dist > uch.len || (!uch.bell && !uch.poyga && uch.lives <= 0) || (uch.rek && (uch.miss > 0 || uch.hits > 0))) {
      uch.over = true;
      if (uch.poyga) { uch.tms = Date.now() - (uch.t0 || Date.now()); }        // marraga yetgan payt (natija kechikishsiz o'lchanadi)
      setTimeout(function () { if (uch === me) { uchEnd(); } }, 500);
      return;
    }
    uch.raf = requestAnimationFrame(uchTick);
  }

  function uchPaint(ts) {
    var c = $("uc-canvas"), g = c.getContext("2d"), w = uch.w, h = uch.h, ry = h * 0.8, W = w * 0.84, ppu = h * 0.62, i, im;
    var sc = function (y) { return 0.38 + 0.62 * Math.max(0, Math.min(1.12, y / ry)); };
    var px = function (o) { return w / 2 + (o.cx - 0.5) * W * sc(o.y); };
    g.setTransform(uch.dpr, 0, 0, uch.dpr, 0, 0);
    // fon (ozgina siljiydi) va tezlik chiziqlari
    im = uchImg(uch.fon || "fon");
    if (uchBor(im)) {
      var k = Math.max((w + 40) / im.naturalWidth, h / im.naturalHeight), fw = im.naturalWidth * k, fh = im.naturalHeight * k;
      g.drawImage(im, (w - fw) / 2 + (0.5 - uch.rx) * 28, (h - fh) / 2, fw, fh);
    } else {
      var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#1b1f3a"); gr.addColorStop(0.7, "#5a3a5e"); gr.addColorStop(1, "#1a2a22");
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }
    g.fillStyle = uch.mz === "qish" ? "rgba(8,10,16,.42)" : "rgba(8,10,16,.3)"; g.fillRect(0, 0, w, h);
    if (uch.mz) { uchHavo(g, w, h, ts); }
    var tez = uch.slow > 0 ? 0.6 : 1 + Math.min(uch.gaz, 1) * 0.6;
    g.lineCap = "round";
    for (i = 0; i < 14; i++) {
      var lx = afRnd(i) * w, ly = ((afRnd(i + 30) * h + uch.dist * ppu * (0.7 + afRnd(i + 60))) % (h + 80)) - 40;
      g.strokeStyle = "rgba(255,255,255," + (0.07 + 0.06 * (tez - 1) * 4).toFixed(3) + ")"; g.lineWidth = 2;
      g.beginPath(); g.moveTo(lx, ly); g.lineTo(lx, ly + 22 * tez); g.stroke();
    }
    var chiz = function (o) {
      var s = sc(o.y), ox = px(o), a;
      if (o.t === "ring") {
        var rxp = uch.rr * W * 1.45 * s, ryp = rxp * 0.42;
        var nz = uch.poyga && !uch.poyga.mashq && Math.round(o.d - 0.6) % (uch.poyga.har || 10) === 0;      // nazorat halqasi
        a = o.done ? Math.max(0, 1 - (ts - o.at) / 450) : Math.min(1, (o.y + 60) / 120);
        if (a <= 0) { return; }
        g.globalAlpha = a;
        g.lineWidth = 9 * s + 2; g.strokeStyle = "#0a0c10";
        g.beginPath(); g.ellipse(ox, o.y, rxp, ryp, 0, 0, Math.PI * 2); g.stroke();
        g.lineWidth = 5 * s + 1;
        // o'tilgan halqa rangi aniqlikka qarab: o'rtasidan - oq-tilla chaqnash, yaxshi - yashil, chetidan - xira yashil
        g.strokeStyle = o.done ? (o.ok ? (o.aq === 2 ? "#fff6cf" : o.aq === 1 ? "#8be28f" : "#86a98a") : "#f0786c") : nz ? "#cfe9ff" : "#f3d58f";
        g.shadowColor = o.done ? (o.ok ? (o.aq === 2 ? "rgba(255,240,180,1)" : "rgba(139,226,143,.9)") : "rgba(240,120,108,.8)") : "rgba(243,213,143,.7)";
        g.shadowBlur = (o.done && o.aq === 2 ? 22 : 12) * s;
        g.beginPath(); g.ellipse(ox, o.y, rxp, ryp, 0, 0, Math.PI * 2); g.stroke();
        g.shadowBlur = 0;
        if (nz && !o.done) {
          g.lineWidth = 2 * s + 1; g.strokeStyle = "rgba(207,233,255,.75)";
          g.beginPath(); g.ellipse(ox, o.y, rxp * 1.28, ryp * 1.28, 0, 0, Math.PI * 2); g.stroke();
          uchYozuv(g, drX().pgNazT, ox, o.y - ryp * 1.28 - 9 * s - 4, "800 " + Math.round(8 + 5 * s) + "px Manrope, sans-serif", "#cfe9ff");
        }
        if (!o.done) {                                   // nishon: halqaning o'rtasi (shu yerdan o'tilsa eng ko'p tezlik)
          g.fillStyle = "rgba(255,246,207,.85)";
          g.beginPath(); g.arc(ox, o.y, 2 + 2.2 * s, 0, Math.PI * 2); g.fill();
        }
        g.globalAlpha = 1;
      } else {
        if (o.done && (o.hit || ts - o.at > 500)) { return; }
        var sp = uchImg(o.t === "sn" ? "snitch" : "bludger"), o2 = (o.t === "sn" ? 62 : 50) * s;
        if (o.t === "sn") { afGlow(g, ox, o.y, o2 * 0.9, "243,213,143", 0.55); }
        if (uchBor(sp)) {
          g.save(); g.translate(ox, o.y); if (o.t === "bld") { g.rotate(uch.dist * 4); }
          var dw = o2 * (o.t === "sn" ? 1.7 : 1), dh = dw * sp.naturalHeight / sp.naturalWidth;
          g.drawImage(sp, -dw / 2, -dh / 2, dw, dh); g.restore();
        } else {
          g.fillStyle = o.t === "sn" ? "#f3d58f" : "#1a1c22"; g.strokeStyle = "#07090d"; g.lineWidth = 3;
          g.beginPath(); g.arc(ox, o.y, o2 * 0.3, 0, Math.PI * 2); g.fill(); g.stroke();
        }
      }
    };
    var kor = uch.objs.filter(function (o) { o.y = ry - (o.d - uch.dist) * ppu; return o.y > -70 && o.y < h + 90; }).sort(function (p, q) { return p.y - q.y; });
    kor.forEach(function (o) { if (o.y < ry) { chiz(o); } });
    // Raqiblar maydonda CHIZILMAYDI (egasi, 2026-10-12: «arvoh» uchuvchilar o'z uchuvchisini to'sib qo'yardi) - faqat o'ng chetdagi poyga chizig'ida.
    // Server soniyada bir marta o'rin beradi - oraliqda nuqtalar tezligi bo'yicha silliq suriladi.
    if (uch.poyga && uch.pgg) {
      for (var ak in uch.pgg) {
        if (!Object.prototype.hasOwnProperty.call(uch.pgg, ak)) { continue; }
        var gh = uch.pgg[ak], nishon = gh.tp + gh.v * Math.max(0, Math.min(2, (ts - gh.t) / 1000)), dtp = gh.pt ? Math.min(0.1, (ts - gh.pt) / 1000) : 0;
        gh.pt = ts; gh.p += (nishon - gh.p) * Math.min(1, dtp * 5);
      }
    }
    // supurgidagi o'quvchi
    var rxp2 = w / 2 + (uch.rx - 0.5) * W, burilish = Math.max(-0.45, Math.min(0.45, (uch.tx - uch.rx) * 2.4));
    im = uchImg(uch.rider);
    g.save(); g.translate(rxp2, ry); g.rotate(burilish);
    if (uchBor(im)) { var rh = Math.min(128, 104 * w / 354), rw = rh * im.naturalWidth / im.naturalHeight; g.drawImage(im, -rw / 2, -rh * 0.55, rw, rh); }
    else { g.fillStyle = "#b5382e"; g.strokeStyle = "#07090d"; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -30); g.lineTo(20, 26); g.lineTo(-20, 26); g.closePath(); g.fill(); g.stroke(); }
    g.restore();
    kor.forEach(function (o) { if (o.y >= ry) { chiz(o); } });
    if (ts - uch.hitAt < 320) { g.fillStyle = "rgba(240,80,70," + (0.45 * (1 - (ts - uch.hitAt) / 320)).toFixed(3) + ")"; g.fillRect(0, 0, w, h); }
    if (uch.snAt && ts - uch.snAt < 500) { g.fillStyle = "rgba(243,213,143," + (0.5 * (1 - (ts - uch.snAt) / 500)).toFixed(3) + ")"; g.fillRect(0, 0, w, h); }
    if (uch.poyga) { uchPoygaHud(g, w, h, ts); }
  }

  // Manzara effektlari: tunda miltillagan yulduzlar, bo'ronda qiya yomg'ir va chaqmoq, qishda qor
  function uchHavo(g, w, h, ts) {
    var i, t = ts / 1000;
    if (uch.mz === "tun") {
      for (i = 0; i < 22; i++) {
        var a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * (1.3 + afRnd(i + 5)) + i * 2.1));
        g.fillStyle = "rgba(235,240,255," + a.toFixed(3) + ")";
        g.beginPath(); g.arc(afRnd(i) * w, afRnd(i + 40) * h * 0.42, 0.8 + afRnd(i + 80) * 1.4, 0, Math.PI * 2); g.fill();
      }
    } else if (uch.mz === "boron") {
      var qiya = (uch.shamol || 0) * 140;
      g.strokeStyle = "rgba(190,210,235,.32)"; g.lineWidth = 1.3; g.lineCap = "round";
      for (i = 0; i < 70; i++) {
        var ry0 = ((afRnd(i + 7) * h + t * (520 + afRnd(i + 9) * 220)) % (h + 40)) - 20, rx0 = ((afRnd(i) * (w + 80) + t * qiya) % (w + 80) + w + 80) % (w + 80) - 40;
        g.beginPath(); g.moveTo(rx0, ry0); g.lineTo(rx0 + qiya * 0.08, ry0 + 16); g.stroke();
      }
      var ch = (t % 7.3);                                 // chaqmoq: har ~7 soniyada qisqa chaqnash
      if (ch < 0.18) { g.fillStyle = "rgba(225,235,255," + (0.35 * (1 - ch / 0.18)).toFixed(3) + ")"; g.fillRect(0, 0, w, h); }
      if (Math.abs(uch.shamol || 0) > 0.06) {             // shamol yo'nalishi - yuqorida o'qcha
        var o = uch.shamol > 0 ? 1 : -1, cx = w / 2;
        g.strokeStyle = "rgba(207,233,255,.75)"; g.lineWidth = 3;
        g.beginPath(); g.moveTo(cx - 22 * o, 18); g.lineTo(cx + 18 * o, 18); g.moveTo(cx + 8 * o, 11); g.lineTo(cx + 18 * o, 18); g.lineTo(cx + 8 * o, 25); g.stroke();
      }
    } else if (uch.mz === "qish") {
      for (i = 0; i < 55; i++) {
        var sy = ((afRnd(i + 3) * h + t * (35 + afRnd(i + 6) * 45)) % (h + 20)) - 10, sx = afRnd(i) * w + Math.sin(t * 0.9 + i) * 14;
        g.fillStyle = "rgba(255,255,255," + (0.55 + afRnd(i + 11) * 0.4).toFixed(2) + ")";
        g.beginPath(); g.arc(sx, sy, 1.2 + afRnd(i + 13) * 2.2, 0, Math.PI * 2); g.fill();
      }
    }
  }

  // Dars oxiri: baho = o'tilgan halqalar ulushi - zarbalar (har biri 8) + Snitch (8); o'tish - kamida «Qoniqarli» (60)
  function uchEnd() {
    var x = drX(), me = uch, daraja = uch.n, box = $("uc-res");
    oyHol("scr-uchish", "uc", ""); $("uc-stage").classList.add("hidden");
    if (uch.poyga) {
      var pg = uch.poyga, nat = { ms: uch.tms || 0, xato: uch.px, pass: uch.pass, R: uch.R, snitch: uch.snitch };
      uch = null;
      try { pg.tugadi(nat); } catch (e) {}
      return;
    }
    if (uch.rek) { rekEnd("uchish", uch.pass, box); return; }
    if (uch.bell) { blFinish(box); return; }
    var s = Math.round(100 * uch.pass / uch.R) - uch.hits * 8 + (uch.snitch ? 8 : 0);
    var baho = s >= 90 ? 5 : s >= 78 ? 4 : s >= 60 ? 3 : s >= 40 ? 2 : 1;
    if (uch.lives <= 0) { baho = Math.min(baho, 2); }
    var sc = { baho: baho, izoh: x.ucStat(uch.pass, uch.R, uch.hits, uch.snitch) }, otdi = baho >= 3;
    var show = function (yangi) {
      if (uch !== me) { return; }
      drNatija({ fan: "uchish", box: box, daraja: daraja, sc: sc, gap: x.ucXcB[sc.baho - 1], otdi: otdi, yangi: yangi,
                 qayta: function () { uchOpen(false, daraja); }, tozala: function () { uch = null; } });
    };
    if (otdi) { drBahoSave("uchish", daraja, baho); drDone("uchish", daraja, show); } else { show(null); }
  }

  /* ================= SEHRLI MAXLUQLAR PARVARISHI: maxluqni o'z yemishi bilan juftlash (xotira o'yini) =================
     Kartalar yuzi pastga qaragan: ikkitasini ochasiz - maxluq va UNING yemishi bo'lsa juftlik topildi. 12 maxluq (asardagi
     yemishi bilan); 1-darsda uchta, 2-10-darslarda bittadan yangisi (dars boshida Xagrid ko'rsatadi).
     Darslar (bot: hpdars.MAXLUQ_DARS = 36): 1-4 - 3 juftlik, 5-12 - 4 juftlik (boshida kartalar 4 s ochiq turadi);
     13-24 - 6 juftlik (2,5 s); 25-36 - 8 juftlik, oldindan ko'rsatilmaydi. Sham = vaqt. Baho: ortiqcha xato juftlik -10,
     kechikish -20/-40. Bellashuv: 6 juftlik, joylashuvi hammaga bir xil (urug' - mavzudan), xato juftlik +3 s. */
  var MX = {
    gippo:      { uz: ["Gippogrif", "O'lik suvsar"], ru: ["Гиппогриф", "Дохлый хорёк"], en: ["Hippogriff", "Dead ferret"] },
    boyogli:    { uz: ["Boyo'g'li", "Sichqon"], ru: ["Сова", "Мышь"], en: ["Owl", "Mouse"] },
    niffler:    { uz: ["Niffler", "Yaltiroq tangalar"], ru: ["Нюхлер", "Блестящие монеты"], en: ["Niffler", "Shiny coins"] },
    flobber:    { uz: ["Flobber-qurt", "Salat bargi"], ru: ["Флоббер-червь", "Лист салата"], en: ["Flobberworm", "Lettuce"] },
    testral:    { uz: ["Testral", "Xom go'sht"], ru: ["Фестрал", "Сырое мясо"], en: ["Thestral", "Raw meat"] },
    qurbaqa:    { uz: ["Qurbaqa", "Pashshalar"], ru: ["Жаба", "Мухи"], en: ["Toad", "Flies"] },
    ajdar:      { uz: ["Ajdar bolasi", "Tovuq qoni va brendi"], ru: ["Детёныш дракона", "Куриная кровь с бренди"], en: ["Baby dragon", "Chicken blood and brandy"] },
    kalmar:     { uz: ["Ulkan kalmar", "Tost"], ru: ["Гигантский кальмар", "Тост"], en: ["Giant squid", "Toast"] },
    boutrakl:   { uz: ["Boutrakl", "Yog'och bitlari"], ru: ["Лукотрус", "Мокрицы"], en: ["Bowtruckle", "Woodlice"] },
    salamandra: { uz: ["Salamandra", "Achchiq qalampir"], ru: ["Саламандра", "Острый перец"], en: ["Salamander", "Chilli pepper"] },
    mushuk:     { uz: ["Kniazl", "Baliq"], ru: ["Жмыр", "Рыба"], en: ["Kneazle", "Fish"] },
    kalamush:   { uz: ["Kalamush", "Pishloq"], ru: ["Крыса", "Сыр"], en: ["Rat", "Cheese"] }
  };
  var MX_TARTIB = ["gippo", "boyogli", "niffler", "flobber", "testral", "qurbaqa", "ajdar", "kalmar", "boutrakl", "salamandra", "mushuk", "kalamush"];
  var mx = null;      // {n, bell, cards:[{k, f, open, done}], sel, lock, mism, found, pairs, peek, lim, t0, tm}
  function mxTx(k) { return MX[k][lang] || MX[k].uz; }
  function mxImg(k, f) { return IMG_DIR + (f ? "maxluq/f-" + k : "qoriq/" + k + "-2") + ".webp"; }      // yemishi yoki maxluqning o'zi (Qo'riqxonadagi kattasi)
  function mxXgImg(k) { return IMG_DIR + "xagrid/" + k + ".webp"; }
  function mxKayf(k) { ["mx-xg-im", "mx-xg-im2"].forEach(function (id) { var el = $(id); if (el && el.getAttribute("data-k") !== k) { el.setAttribute("data-k", k); el.src = mxXgImg(k); } }); }
  function mxStop() { if (mx) { clearInterval(mx.tm); clearTimeout(mx.pk); mx.tm = 0; } }
  // Urug'li aralashtirish (bellashuvda joylashuv hammaga bir xil bo'lishi uchun)
  function mxArala(a, urug) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor((urug == null ? Math.random() : afRnd(urug + i * 5)) * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function mxPlan(n, urug, sh) {
    var bell = urug != null, T = MX_TARTIB, juft = bell ? 6 : n <= 4 ? 3 : n <= 12 ? 4 : n <= 24 ? 6 : 8;
    var pool = bell ? T.slice() : T.slice(0, Math.min(T.length, n + 2)), yangi = bell ? [] : n === 1 ? T.slice(0, 3) : n + 1 < T.length ? [T[n + 1]] : [];
    var tan = yangi.slice(0, juft), g = 0, s0 = bell ? urug : n * 37;
    while (tan.length < juft && g < 500) { var c = pool[Math.floor(afRnd(s0 + g++) * pool.length)]; if (tan.indexOf(c) < 0) { tan.push(c); } }
    var cards = [];
    tan.forEach(function (k) { cards.push({ k: k, f: false }); cards.push({ k: k, f: true }); });
    mxArala(cards, bell ? (sh != null ? sh : urug + 99) : null);
    return { cards: cards, juft: juft, yangi: yangi, peek: bell || n > 24 ? 0 : n > 12 ? 2500 : 4000,
             lim: bell ? 0 : Math.round(juft * (n <= 12 ? 7 : n <= 24 ? 5.5 : 4.5) * 1000) };
  }

  // Rekord: taxtalar ketma-ket (3 juftlikdan 8 gacha), kartalar bir zum ko'rsatiladi; birinchi xato juftlikda tugaydi
  function mxRekTaxta() {
    var juft = Math.min(8, 3 + Math.floor(mx.rekR / 2)), tan = mxArala(MX_TARTIB.slice(), null).slice(0, juft), cards = [];
    tan.forEach(function (k) { cards.push({ k: k, f: false }); cards.push({ k: k, f: true }); });
    mx.cards = mxArala(cards, null); mx.pairs = juft; mx.peek = Math.max(1500, 3500 - mx.rekR * 200); mx.lim = 0; mx.found = 0; mx.sel = null; mx.yangi = [];
  }
  function mxOpen(bell, n) {
    var st = drData && drData.maxluq, x = drX(), f = drFan("maxluq"), urug = null, i;
    if (bell === true) { var it = String((st && st.contest && st.contest.item) || "m1"); urug = 0; for (i = 0; i < it.length; i++) { urug += it.charCodeAt(i) * (i + 11); } }
    var plan = mxPlan(n || 1, urug, bell === true ? blShaxs("maxluq") : null);
    mxStop();
    mx = { n: n || 1, bell: bell === true, rek: bell === "rek", rekJami: 0, rekR: 0, cards: plan.cards, pairs: plan.juft, yangi: plan.yangi, peek: plan.peek, lim: plan.lim,
           sel: null, lock: false, mism: 0, found: 0, t0: 0, pct: 1, tm: 0, pk: 0 };
    if (mx.rek) { mxRekTaxta(); }
    if (qrYordam(["qurbaqa"], mx.bell || mx.rek).qurbaqa) { mx.peek = mx.peek > 0 ? mx.peek + 2000 : 1500; }
    drShowGame("scr-maxluq");
    ["zor", "yaxshi", "maslahat", "xafa"].forEach(function (k) { var im = new Image(); im.src = mxXgImg(k); });
    plan.cards.forEach(function (c) { var im = new Image(); im.src = mxImg(c.k, c.f); });
    $("mx-kick").textContent = { uz: "Maxluqlar parvarishi", ru: "Уход за существами", en: "Magical Creatures" }[lang] || f.nom[lang];
    $("mx-ttl").textContent = f.ust[lang];
    $("mx-today").textContent = mx.rek ? x.rekT : mx.bell ? x.bell : x.lvl(mx.n);
    $("mx-res").classList.add("hidden");
    $("mx-stage").classList.add("hidden");
    $("mx-intro").classList.toggle("hidden", mx.bell || mx.rek);
    $("mx-kick").removeAttribute("data-a");
    oyHol("scr-maxluq", "mx", "kir");
    if (mx.bell || mx.rek) { mxGo(); return; }
    var box = $("mx-new");
    box.innerHTML = "";
    mx.yangi.forEach(function (k) {
      var r = drEl("div", "hm-nw"), im = document.createElement("img"), im2 = document.createElement("img");
      im.alt = ""; im.src = mxImg(k, false);
      im2.alt = ""; im2.src = mxImg(k, true); im2.className = "mx-nw-f";
      r.appendChild(im);
      var t = drEl("span", "hm-nw-t");
      t.appendChild(drEl("b", "", mxTx(k)[0]));
      t.appendChild(drEl("small", "", mxTx(k)[1]));
      r.appendChild(t);
      r.appendChild(im2);
      box.appendChild(r);
    });
    $("mx-intro").classList.toggle("yangi", mx.yangi.length > 0);
    $("mx-intro-t").textContent = mx.yangi.length ? x.mxNew : x.mxOld;
    profOvoz("maxluq", $("mx-intro-t").textContent, 500, $("mx-intro"), true);
    $("mx-go").textContent = x.mxGo;
    mxKayf("maslahat");
  }

  function mxGo() {
    var x = drX(), me = mx;
    $("mx-intro").classList.add("hidden");
    $("mx-stage").classList.remove("hidden");
    oyHol("scr-maxluq", "mx", "oyin");
    $("mx-sham").classList.toggle("hidden", mx.bell || !mx.lim);
    $("mx-sham-w").style.width = "100%";
    $("mx-sham").classList.remove("ochdi", "oz");
    mxKayf("maslahat");
    mx.lock = mx.peek > 0;
    mx.cards.forEach(function (c) { c.open = mx.peek > 0; c.done = false; });
    $("mx-hint").textContent = mx.peek > 0 ? x.mxPeek : x.mxHint;
    $("mx-hint").classList.remove("bad");
    mxRender();
    var bosh = function () {
      if (mx !== me || mx.boshlandi) { return; }
      mx.boshlandi = true;
      clearTimeout(mx.pk);
      mx.cards.forEach(function (c) { c.open = false; });
      mx.lock = false;
      $("mx-hint").textContent = x.mxHint;
      mxRender();
      mx.t0 = Date.now();
      clearInterval(mx.tm);
      mx.tm = setInterval(function () {
        if (mx !== me || $("scr-maxluq").classList.contains("hidden")) { clearInterval(me.tm); return; }
        if (mx.yoriq) { mx.t0 = Date.now(); }                    // yo'riqnoma paytida sham yonmaydi
        if (mx.lim) {
          mx.pct = Math.max(0, 1 - (Date.now() - mx.t0) / mx.lim);
          $("mx-sham-w").style.width = (mx.pct * 100).toFixed(1) + "%";
          $("mx-sham").classList.toggle("ochdi", mx.pct <= 0);
          $("mx-sham").classList.toggle("oz", mx.pct > 0 && mx.pct < 0.3);
        }
        if (mx.bell) { mxHead(); }
      }, 100);
    };
    mx.boshlandi = false;
    if (fyMaxluq(bosh)) { return; }                               // yo'riqnoma kartalarni o'zi yopadi
    if (mx.peek > 0) { mx.pk = setTimeout(bosh, mx.peek); } else { bosh(); }
  }
  function mxHead() {
    var x = drX();
    $("mx-prog").textContent = (mx.rek ? x.rekT + " · " + mx.rekJami : x.mxStep(mx.found, mx.pairs)) + (bl && mx.bell ? " · " + x.sec(Date.now() - bl.t0 + bl.xato * blJarima(bl.fan)) : "");
  }
  function mxRender() {
    var grid = $("mx-grid");
    grid.className = "mx-grid" + (mx.pairs <= 3 ? " uch" : "") + " j" + mx.pairs;
    grid.innerHTML = "";
    mx.cards.forEach(function (c, i) {
      var b = drEl("button", "mx-c" + (c.open || c.done ? " ochiq" : "") + (c.done ? " topildi" : "")), ich = drEl("span", "mx-in");
      b.type = "button";
      b.setAttribute("aria-label", c.open || c.done ? mxTx(c.k)[c.f ? 1 : 0] : String(i + 1));
      var fr = drEl("span", "mx-fr" + (c.f ? " yem" : "")), im = document.createElement("img");
      im.alt = ""; im.src = mxImg(c.k, c.f);
      fr.appendChild(im);
      fr.appendChild(drEl("small", "", mxTx(c.k)[c.f ? 1 : 0]));
      ich.appendChild(drEl("span", "mx-bk"));
      ich.appendChild(fr);
      b.appendChild(ich);
      b.addEventListener("click", function () { mxPick(i); });
      c.el = b;
      grid.appendChild(b);
    });
    mxHead();
  }
  function mxPick(i) {
    if (!mx || mx.lock) { return; }
    var x = drX(), me = mx, c = mx.cards[i];
    if (c.open || c.done) { return; }
    c.open = true;
    c.el.classList.add("ochiq");
    try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.selectionChanged(); } } catch (e) {}
    if (mx.sel == null) { mx.sel = i; return; }
    var a = mx.cards[mx.sel];
    mx.sel = null;
    if (a.k === c.k && a.f !== c.f) {
      a.done = c.done = true; mx.found++;
      if (mx.rek) { mx.rekJami++; }
      a.el.classList.add("topildi"); c.el.classList.add("topildi");
      $("mx-hint").textContent = x.mxOk(mxTx(c.k)[0], mxTx(c.k)[1]);
      $("mx-hint").classList.remove("bad");
      mxKayf(mx.found % 2 ? "yaxshi" : "zor");
      mxHead();
      try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.impactOccurred("light"); } } catch (e) {} tovush("togri");
      if (mx.found >= mx.pairs) {
        mx.lock = true; clearInterval(mx.tm);
        setTimeout(function () { if (mx === me) { if (mx.rek) { mx.rekR++; mxRekTaxta(); mxGo(); } else { mxEnd(); } } }, 900);
      }
      return;
    }
    mx.mism++;
    if (mx.rek) {
      mx.lock = true; clearInterval(mx.tm);
      a.el.classList.add("xato"); c.el.classList.add("xato");
      try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("error"); } } catch (e) {}
      setTimeout(function () { if (mx === me) { oyHol("scr-maxluq", "mx", ""); $("mx-stage").classList.add("hidden"); rekEnd("maxluq", mx.rekJami, $("mx-res")); } }, 900);
      return;
    }
    if (bl && mx.bell) { bl.xato++; }
    mx.lock = true;
    a.el.classList.add("xato"); c.el.classList.add("xato");
    $("mx-hint").textContent = a.f === c.f ? x.mxBir : x.mxBad;
    $("mx-hint").classList.add("bad");
    mxKayf("xafa");
    try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("error"); } } catch (e) {} tovush("xato");
    setTimeout(function () {
      if (mx !== me) { return; }
      a.open = c.open = false;
      a.el.classList.remove("ochiq", "xato"); c.el.classList.remove("ochiq", "xato");
      mx.lock = false;
    }, 850);
  }

  function mxEnd() {
    var x = drX(), me = mx, daraja = mx.n, box = $("mx-res");
    clearInterval(mx.tm);
    oyHol("scr-maxluq", "mx", ""); $("mx-stage").classList.add("hidden");
    if (mx.bell) { blFinish(box); return; }
    var otgan = Date.now() - mx.t0, kech = mx.lim && otgan > mx.lim ? (otgan > mx.lim * 2 ? 2 : 1) : 0;
    var erkin = mx.peek > 0 ? mx.pairs : mx.pairs * 2;       // shuncha xato juftlik bahoga ta'sir qilmaydi (izlash tabiiy)
    var s = Math.max(0, 100 - Math.max(0, mx.mism - erkin) * 10 - kech * 20);
    var baho = s >= 85 ? 5 : s >= 70 ? 4 : s >= 50 ? 3 : s >= 30 ? 2 : 1;
    var sc = { baho: baho, izoh: x.mxStat(mx.mism, kech) }, otdi = baho >= 3;
    var show = function (yangi) {
      if (mx !== me) { return; }
      drNatija({ fan: "maxluq", box: box, daraja: daraja, sc: sc, gap: x.mxXgB[sc.baho - 1], otdi: otdi, yangi: yangi,
                 qayta: function () { mxOpen(false, daraja); }, tozala: function () { mx = null; },
                 qoshimcha: function (bx, birinchi) {
                   if (!otdi || yangi !== true || daraja % 3 !== 0 || daraja / 3 > 11) { return; }      // har uch darsda yangi maxluq (hpqoriq)
                   var yk = QR_TARTIB[daraja / 3 - 1], qg = drEl("button", "dr-btn", x.qrGo), yim = document.createElement("img");
                   qg.type = "button";
                   qg.addEventListener("click", function () { mx = null; qrOpen(); });
                   yim.className = "qr-yangi"; yim.alt = ""; yim.src = qrImg(yk, 0);
                   bx.insertBefore(yim, birinchi);
                   bx.insertBefore(drEl("b", "dr-res-p", x.qrNew(mxTx(yk)[0])), birinchi);
                   bx.insertBefore(qg, birinchi);
                 } });
    };
    if (otdi) { drBahoSave("maxluq", daraja, baho); drDone("maxluq", daraja, show); } else { show(null); }
  }

  /* ================= QO'RIQXONA: o'quvchining maxluqlari (server: hpqoriq.py, /api/qoriq) =================
     Maxluq darslardan keladi (har uch darsda bitta; ajdar bolasi - bellashuv uchligidan), yemish galleonga olinadi
     (1 galleon = 5 porsiya), kuniga bir marta boqiladi: 3 marta - o'smir, 10 marta - katta; katta maxluq har 7-boqishda
     1 galleon keltiradi. Boqilmasa jazo yo'q. Rasmlar: img/qoriq/<kod>-<0|1|2>.webp (bola / o'smir / katta). */
  var API_QORIQ = "https://bot.tizimshunos.uz/api/qoriq";
  var QR_TARTIB = ["gippo", "boyogli", "niffler", "flobber", "testral", "qurbaqa", "kalmar", "boutrakl", "salamandra", "mushuk", "kalamush", "ajdar"];   // bot: hpqoriq.MAXLUQLAR
  var qrData = null, qrBusy = false, qrLocal = null, qrAt = 0;
  /* Har maxluqning O'Z foydasi (egasi, 2026-10-08). Uchtasi sovg'a keltiradi (server: hpqoriq.SOVGALAR), qolgan to'qqiztasi
     KATTA bo'lgach mashq darslarida yordam beradi (bellashuvda EMAS - u yerda hamma teng): */
  var QR_FOYDA = {
    gippo:      ["Uchish darsida qo'shimcha jon", "Дополнительная жизнь на уроке полётов", "An extra life in Flying lessons"],
    boyogli:    ["Har 7-boqishda boshqa maxluqlarga 3 porsiya yemish keltiradi", "Каждое 7-е кормление приносит другим существам 3 порции корма", "Every 7th feeding it brings 3 portions of food for your other creatures"],
    niffler:    ["Har 7-boqishda 1 galleon topib keladi", "Каждое 7-е кормление находит 1 галлеон", "Every 7th feeding it finds 1 Galleon"],
    flobber:    ["Damlamalar darsida yana bitta xatoga ruxsat", "Ещё одна допустимая ошибка на уроке зельеварения", "One more mistake allowed in Potions lessons"],
    testral:    ["Qora kuchlardan himoya darsida qo'shimcha jon", "Дополнительная жизнь на уроке защиты", "An extra life in Defence lessons"],
    qurbaqa:    ["Maxluqlar darsida kartalar uzoqroq ochiq turadi", "Карты на уроке о существах дольше остаются открытыми", "Cards stay face-up longer in Creatures lessons"],
    kalmar:     ["Afsunlar darsida sham sekinroq yonadi", "Свеча на уроке заклинаний горит медленнее", "The candle burns slower in Charms lessons"],
    boutrakl:   ["Afsunlar darsida «Chiziqni ko'rsatish» bahoni pasaytirmaydi", "«Показать линию» на уроке заклинаний не снижает оценку", "“Show the line” no longer lowers your Charms grade"],
    salamandra: ["Damlamalar darsida sham sekinroq yonadi", "Свеча на уроке зельеварения горит медленнее", "The candle burns slower in Potions lessons"],
    mushuk:     ["Himoya darsida bitta noto'g'ri variant olib tashlanadi", "На уроке защиты убирается один неверный вариант", "One wrong option is removed in Defence lessons"],
    kalamush:   ["Sehrgarlik tarixi darsida bitta xato kechiriladi", "На уроке истории магии прощается одна ошибка", "One mistake is forgiven in History of Magic lessons"],
    ajdar:      ["Har 7-boqishda 2 galleon keltiradi", "Каждое 7-е кормление приносит 2 галлеона", "Every 7th feeding it brings 2 Galleons"]
  };
  function qrFoyda(k) { return (QR_FOYDA[k] || ["", "", ""])[lang === "ru" ? 1 : lang === "en" ? 2 : 0]; }
  function qrKatta(k) {
    var q = qrData && qrData.list && qrData.list.filter(function (m) { return m.kod === k; })[0];
    return !!(q && q.got && q.stage === 2);
  }
  // Darsda yordam berayotgan maxluqlar: bellashuvda yo'q. Ro'yxatdagi kattalari qaytadi va bitta xabar chiqadi.
  function qrYordam(kodlar, bell) {
    if (bell) { return {}; }
    var bor = {}, nomlar = [];
    kodlar.forEach(function (k) { if (qrKatta(k)) { bor[k] = true; nomlar.push(mxTx(k)[0] + ": " + qrFoyda(k).toLowerCase()); } });
    if (nomlar.length) { showToast(nomlar.join(" · ")); }
    return bor;
  }
  // Qo'riqxona holati darslar uchun (5 daqiqada bir marta, Darslar ochilganda)
  function qrLoad(cb) {
    if (Date.now() - qrAt < 300000) { return; }
    qrAt = Date.now();
    var eski = qrSoni();
    qrPost({}, function (res) { if (res && res.list) { qrData = res; if (cb && qrSoni() !== eski) { cb(); } } });
  }
  function qrImg(k, st) { return IMG_DIR + "qoriq/" + k + "-" + (st || 0) + ".webp"; }
  function qrSample(body) {
    if (!qrLocal) {
      qrLocal = { gal: 4, m: {} };
      QR_TARTIB.forEach(function (k, i) { if (i < 5) { qrLocal.m[k] = { fed: [0, 4, 11, 2, 9][i], food: [0, 3, 6, 0, 2][i], today: i === 1 }; } });
    }
    var L = qrLocal, res = { ok: true }, k = body && (body.buy || body.feed), o = k && L.m[k];
    if (body && body.buy) { if (L.gal < 1) { res.ok = false; res.error = "pul"; } else { L.gal--; o.food += 5; } }
    if (body && body.feed) {
      if (o.today) { res.ok = false; res.error = "bugun"; } else if (o.food < 1) { res.ok = false; res.error = "yemish"; }
      else {
        var oldin = o.fed >= 10 ? 2 : o.fed >= 3 ? 1 : 0;
        o.fed++; o.food--; o.today = true;
        var endi = o.fed >= 10 ? 2 : o.fed >= 3 ? 1 : 0;
        res.fed = k; res.grew = endi !== oldin ? endi : null; res.gift = (k === "niffler" || k === "ajdar") && o.fed > 10 && (o.fed - 10) % 7 === 0 ? { type: "gal", n: k === "ajdar" ? 2 : 1 } : 0;
        L.gal += res.gift ? res.gift.n : 0;
      }
    }
    res.gal = L.gal;
    res.hosil = 2;
    res.prices = { gal: 1, n: 5, teen: 3, adult: 10, gift_every: 7, gift: 1 };
    res.list = QR_TARTIB.map(function (kod, i) {
      var q = L.m[kod], b = q ? q.fed : 0, st = b >= 10 ? 2 : b >= 3 ? 1 : 0;
      return { kod: kod, got: !!q, need: kod === "ajdar" ? 0 : (i + 1) * 3, fed: b, stage: st, next: st === 0 ? 3 - b : st === 1 ? 10 - b : 0,
               food: q ? q.food : 0, today: !!(q && q.today), gift: st === 2 && (kod === "niffler" || kod === "ajdar" || kod === "boyogli") ? 7 - (b - 10) % 7 : 0 };
    });
    return res;
  }
  function qrPost(body, cb) {
    if (!window.fetch) { return; }
    window.fetch(API_QORIQ, { method: "POST", headers: { "Content-Type": "application/json", "X-Telegram-Init-Data": drInit() }, body: JSON.stringify(body || {}) })
      .then(function (r) { return r.json(); })
      .then(function (res) { cb(res && res.list ? res : (MS_LOCAL ? qrSample(body) : res)); })
      ["catch"](function () { cb(MS_LOCAL ? qrSample(body) : null); });
  }
  function qrOpen() {
    var x = drX();
    drShowGame("scr-qoriq");
    $("qr-kick").textContent = drFan("maxluq").ust[lang];
    $("qr-ttl").textContent = x.qrT;
    qrTan = "";
    qrDe(qrSalom(), "maslahat");
    qrRender();
    qrPost({}, function (res) {
      if (res && res.list) { qrData = res; qrTan = ""; qrDe(qrSalom(), "maslahat"); qrRender(); }
      else if (!qrData) { qrXatoKor(); }
    });
  }
  function qrDe(matn, kayf) { $("qr-tip").textContent = matn; $("qr-xg").src = mxXgImg(kayf || "zor"); }
  // Qo'riqxona ko'rinishi matnlari: bitta maxluq katta «qo'rada», pastda hammasi
  var QR_X = {
    uz: { ochlar: function (n) { return n + " ta maxluq och. Har birini kuniga bir marta boqing, o'sib boradi."; }, toq: "Bugun hammasi to'ydi. Ertaga yana keling!", yoq: "Hali maxluq yo'q. Birinchisi 3-darsdan keyin keladi.",
          men: "Maxluqlaringiz", och: "Och", keyT: "Keyingi maxluqlar", keyS: "Har uch darsda bittasi keladi", dars: "Maxluqlar darsiga", hamma: function (n) { return "Hammasini boqish (" + n + ")"; }, hammaOk: function (n) { return n + " ta maxluq to'ydi!"; },
          keyin: function (nom) { return "Keyingisi: " + nom; }, por: function (n) { return n + " porsiya bor"; }, porY: "Yemishi tugagan", hosil: "Hosil bilan boqish", bor: function (n) { return "Hosil: " + n; }, ol: function (n) { return n + " porsiya olish"; }, jang: "Jangda", qayta: "Qayta urinish" },
    ru: { ochlar: function (n) { return "Голодных существ: " + n + ". Кормите каждое раз в день, и они вырастут."; }, toq: "Сегодня все сыты. Приходите завтра!", yoq: "Существ пока нет. Первое придёт после 3-го урока.",
          men: "Ваши существа", och: "Голодно", keyT: "Следующие существа", keyS: "Новое каждые три урока", dars: "На урок о существах", hamma: function (n) { return "Накормить всех (" + n + ")"; }, hammaOk: function (n) { return "Накормлено существ: " + n; },
          keyin: function (nom) { return "Дальше: " + nom; }, por: function (n) { return "Порций: " + n; }, porY: "Корм закончился", hosil: "Покормить урожаем", bor: function (n) { return "Урожай: " + n; }, ol: function (n) { return "Купить порций: " + n; }, jang: "В битве", qayta: "Повторить" },
    en: { ochlar: function (n) { return n + (n === 1 ? " creature is" : " creatures are") + " hungry. Feed each one once a day and it will grow."; }, toq: "Everyone is fed today. Come back tomorrow!", yoq: "No creatures yet. The first one arrives after lesson 3.",
          men: "Your creatures", och: "Hungry", keyT: "Coming next", keyS: "A new one every three lessons", dars: "To the Creatures lesson", hamma: function (n) { return "Feed them all (" + n + ")"; }, hammaOk: function (n) { return n + " creatures fed!"; },
          keyin: function (nom) { return "Next: " + nom; }, por: function (n) { return n + (n === 1 ? " portion left" : " portions left"); }, porY: "Out of food", hosil: "Feed with harvest", bor: function (n) { return "Harvest: " + n; }, ol: function (n) { return "Buy " + n + " portions"; }, jang: "In battle", qayta: "Try again" }
  };
  var qrTan = "";                // qo'rada turgan maxluq
  function qrX() { return QR_X[lang] || QR_X.uz; }
  function qrBorlar() { return ((qrData && qrData.list) || []).filter(function (q) { return q.got; }); }
  function qrOchlar() { return qrBorlar().filter(function (q) { return !q.today; }); }
  function qrSalom() {
    var x = qrX();
    if (!qrData) { return drX().qrTip; }
    var n = qrOchlar().length;
    return !qrBorlar().length ? x.yoq : n ? x.ochlar(n) : x.toq;
  }
  // Navbatdagi och maxluq: avval yemishi bori
  function qrKeyingi(bundan) {
    var o = qrOchlar().filter(function (q) { return q.kod !== bundan; });
    return o.filter(function (q) { return q.food > 0; })[0] || o[0] || null;
  }
  function qrXatoKor() {
    var box = $("qr-list"), b = drEl("button", "dr-btn ikkinchi", qrX().qayta);
    box.innerHTML = "";
    b.type = "button";
    b.addEventListener("click", qrOpen);
    box.appendChild(drEl("p", "xn-bosh", drX().fail));
    box.appendChild(b);
  }
  function qrNatija(res, kod) {
    var x = drX(), nom = mxTx(kod)[0];
    var sv = res.gift && res.gift.n ? (res.gift.type === "food" ? x.qrGotF(nom, res.gift.n) : x.qrGot(nom, res.gift.n)) : "";
    qrDe(sv || (res.grew != null ? x.qrGrew(nom, x.qrSt[res.grew]) : x.qrYum(nom)), sv || res.grew != null ? "zor" : "yaxshi");
    if (sv || res.grew != null) { showToast(sv || x.qrGrew(nom, x.qrSt[res.grew]), "ok"); }
  }
  function qrAct(body, kod) {
    if (qrBusy) { return; }
    var x = drX(), kb = $("qr-list").querySelector(".qr-ish button");
    qrBusy = true;
    if (kb) { kb.classList.add("xn-kut"); }
    qrPost(body, function (res) {
      qrBusy = false;
      if (!res || !res.list) { if (kb) { kb.classList.remove("xn-kut"); } showToast(x.fail, "err"); return; }
      qrData = res;
      qrTan = kod;
      qrRender(body.feed && !res.error ? (res.grew != null ? "osdi" : "yedi") : "");
      if (res.error === "pul") { showToast(x.qrPoor, "err"); qrDe(x.qrPoor, "xafa"); return; }
      if (res.error) { return; }
      if (body.feed) {
        try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("success"); } } catch (e) {} tovush("boqish");
        qrNatija(res, kod);
      }
    });
  }
  // Yemishi bor hamma och maxluq ketma-ket boqiladi (har biri - oddiy bitta so'rov)
  function qrHammasi() {
    if (qrBusy) { return; }
    var q = qrOchlar().filter(function (m) { return m.food > 0; }).map(function (m) { return m.kod; }), n = 0;
    if (!q.length) { return; }
    qrBusy = true;
    (function navbat() {
      var kod = q.shift();
      if (!kod) {
        qrBusy = false;
        qrRender();
        if (n) { showToast(qrX().hammaOk(n), "ok"); }
        return;
      }
      qrPost({ feed: kod }, function (res) {
        if (!res || !res.list) { qrBusy = false; qrRender(); showToast(drX().fail, "err"); return; }
        qrData = res;
        if (!res.error) {
          n++;
          qrTan = kod;
          qrRender(res.grew != null ? "osdi" : "yedi");
          qrNatija(res, kod);
          try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.impactOccurred("light"); } } catch (e) {} tovush("boqish");
        }
        setTimeout(navbat, 420);
      });
    })();
  }
  // Qo'radagi maxluqning ishi: bitta asosiy tugma (boqish / hosil / yemish olish / keyingisi)
  function qrIsh(q) {
    var x = drX(), y = qrX(), d = qrData, P = d.prices || { gal: 1, n: 5 }, t = mxTx(q.kod), ish = drEl("div", "qr-ish");
    var tugma = function (matn, fn, ikki) {
      var b = drEl("button", "dr-btn" + (ikki ? " ikkinchi" : ""), matn);
      b.type = "button";
      b.addEventListener("click", fn);
      ish.appendChild(b);
      return b;
    };
    var olish = function (ikki) {
      var b = tugma("", function () {
        if (qrData.gal < P.gal) { qrDe(x.qrPoor, "xafa"); gxOch({ narx: P.gal, bor: qrData.gal }); return; }
        testAsk(x.qrAsk(t[1], P.gal, P.n, qrData.gal), function () { qrAct({ buy: q.kod }, q.kod); });
      }, ikki);
      xnNarx(b, y.ol(P.n), P.gal);
    };
    if (q.today) {
      var k = qrKeyingi(q.kod);
      if (k) { tugma(y.keyin(mxTx(k.kod)[0]), function () { if (!qrBusy) { qrTan = k.kod; qrRender("kirdi"); } }); }
      if (q.food < 1) { olish(true); }
    } else if (q.food > 0) { tugma(x.qrFeed, function () { qrAct({ feed: q.kod }, q.kod); }); }
    else {
      if (d.hosil > 0) { tugma(y.hosil, function () { qrAct({ feed: q.kod, hosil: 1 }, q.kod); }); }      // Issiqxona hosili: 1 hosil = 1 boqish
      olish(d.hosil > 0);
    }
    return ish;
  }
  function qrSahna(q, harakat) {
    var x = drX(), y = qrX(), t = mxTx(q.kod), c = drEl("div", "qr-uy" + (harakat ? " " + harakat : ""));
    c.setAttribute("data-k", q.kod);
    var joy = drEl("div", "qr-joy"), im = document.createElement("img");
    im.alt = ""; im.src = qrImg(q.kod, q.stage);
    joy.appendChild(im);
    c.appendChild(joy);
    var bosh = drEl("div", "qr-nom");
    bosh.appendChild(drEl("h2", "", t[0]));
    bosh.appendChild(drEl("span", "", x.qrSt[q.stage]));
    c.appendChild(bosh);
    // O'sish: bola 3, o'smir 7, sovg'a keltiradigan katta 7 bo'lak
    var jami = q.stage === 0 ? 3 : 7, qil = q.stage === 0 ? q.fed : q.stage === 1 ? q.fed - 3 : q.gift ? 7 - q.gift : 0;
    if (q.stage < 2 || q.gift) {
      c.appendChild(xnBolak(jami, Math.max(0, qil), harakat === "yedi"));
      c.appendChild(drEl("p", "qr-osish", q.stage === 2 ? x.qrGift(q.gift) : x.qrNext(q.next, x.qrSt[q.stage + 1])));
    }
    // Yemishi va bugungi holati
    var fd = drEl("div", "qr-yem" + (q.today ? " toq" : q.food < 1 ? " kam" : "")), fi = document.createElement("img");
    fi.alt = ""; fi.src = mxImg(q.kod, true);
    fd.appendChild(fi);
    var ft = drEl("span", "");
    ft.appendChild(drEl("b", "", t[1]));
    ft.appendChild(drEl("small", "", q.food > 0 ? y.por(q.food) : y.porY + (qrData.hosil > 0 ? ". " + y.bor(qrData.hosil) : "")));
    fd.appendChild(ft);
    if (q.today) { var tq = drEl("em", "", x.qrFed); tq.insertBefore(xnIk("bajar"), tq.firstChild); fd.appendChild(tq); }
    c.appendChild(fd);
    c.appendChild(qrIsh(q));
    // Foydasi va jangdagi kuchlari
    var sh = drEl("div", "qr-foyda" + (q.stage === 2 ? " on" : ""));
    sh.appendChild(drEl("small", "", q.stage === 2 ? x.qrFy : x.qrFyK));
    sh.appendChild(drEl("p", "", qrFoyda(q.kod)));
    c.appendChild(sh);
    c.appendChild(qrJang(q));
    return c;
  }
  // Maxluqlar jangidagi kuchlari (js/09-mjang.js MJ_KARTA): unsur va uch son, eng kuchlisiga yoshiga qarab qo'shimcha
  function qrJang(q) {
    var m = MJ_KARTA[q.kod], y = mjT(), top = mjTop(q.kod), box = drEl("div", "qr-jangi");
    var u = drEl("span", "qr-un " + m[0]);
    u.appendChild(xnIk({ olov: "olov", suv: "tomchi", havo: "havo" }[m[0]]));
    u.appendChild(drEl("small", "", y.unsur[m[0]]));
    box.appendChild(u);
    [["k", "kuch"], ["h", "himoya"], ["c", "chaqqon"]].forEach(function (p) {
      var qosh = p[0] === top ? (q.stage === 2 ? "+1" : q.stage === 1 ? "+½" : "") : "";
      var e = drEl("span", p[0] === top ? "top" : "");
      e.appendChild(xnIk(p[1]));
      var b = drEl("b", "", String(mjBaza(q.kod, p[0])));
      if (qosh) { b.appendChild(drEl("i", "", qosh)); }
      e.appendChild(b);
      e.appendChild(drEl("small", "", y.kuchlar[p[0]]));
      box.appendChild(e);
    });
    var w = drEl("div", "qr-jang2");
    w.appendChild(drEl("small", "", qrX().jang));
    w.appendChild(box);
    return w;
  }
  function qrRender(harakat) {
    var x = drX(), y = qrX(), box = $("qr-list"), d = qrData, bor = qrBorlar(), gl = $("qr-gal");
    if (!d) { box.innerHTML = ""; $("qr-sum").textContent = ""; gl.textContent = ""; box.appendChild(drEl("div", "xn-soya")); return; }
    box.innerHTML = "";
    $("qr-sum").textContent = x.qrSum(bor.length, d.list.length);
    gl.textContent = "";
    var g1 = drEl("span", "xn-son");
    g1.appendChild(drEl("i", "pm-coin")); g1.appendChild(drEl("b", "", String(d.gal)));
    g1.setAttribute("aria-label", x.qrGal(d.gal));
    gl.appendChild(g1);
    if (d.hosil) {
      var g2 = drEl("span", "xn-son hosil");
      g2.appendChild(xnIk("barg")); g2.appendChild(drEl("b", "", String(d.hosil)));
      g2.setAttribute("aria-label", isX().hosil(d.hosil));
      gl.appendChild(g2);
    }
    if (bor.length) {
      var tan = bor.filter(function (q) { return q.kod === qrTan; })[0] || qrKeyingi("") || bor[bor.length - 1];
      qrTan = tan.kod;
      box.appendChild(qrSahna(tan, harakat));
      var ovqat = qrOchlar().filter(function (q) { return q.food > 0; }).length, h = xonaSek(box, y.men);
      if (ovqat > 1) {
        var hb = drEl("button", "xn-kichik", y.hamma(ovqat));
        hb.type = "button";
        hb.addEventListener("click", qrHammasi);
        h.appendChild(hb);
      }
      var tor = drEl("div", "qr-tor");
      bor.forEach(function (q) {
        var b = drEl("button", "qr-m" + (q.kod === qrTan ? " on" : "") + (q.today ? " toq" : " och")), im = document.createElement("img");
        b.type = "button";
        b.setAttribute("data-k", q.kod);
        b.setAttribute("aria-label", mxTx(q.kod)[0] + ", " + (q.today ? x.qrFed : y.och));
        im.alt = ""; im.src = qrImg(q.kod, q.stage);
        b.appendChild(im);
        b.appendChild(q.today ? xnIk("bajar", "qr-m-b") : drEl("i", "qr-m-b"));
        b.addEventListener("click", function () {
          if (qrBusy) { return; }
          qrTan = q.kod;
          qrRender("kirdi");
          var u = box.querySelector(".qr-uy");
          if (u && u.getBoundingClientRect().top < 0) { u.scrollIntoView({ behavior: "smooth", block: "start" }); }
        });
        tor.appendChild(b);
      });
      box.appendChild(tor);
    }
    qrQulflar(box, d.list.filter(function (q) { return !q.got; }), qrImg, function (q) { return q.need ? x.qrLock(q.need) : x.qrRare; }, y, "maxluq", !bor.length);
  }
  // Hali kelmaganlari: qora soya va qaysi darsdan keyin; pastida shu fan darsiga yo'l (Issiqxona ham ishlatadi)
  function qrQulflar(box, qulf, rasm, izoh, y, fan, bosh) {
    if (!qulf.length) { return; }
    var yol = function (cls) {
      var b = drEl("button", cls, y.dars);
      b.type = "button";
      b.addEventListener("click", function () { fanOpen(fan); });
      return b;
    };
    if (bosh) {                                      // hali birortasi yo'q: birinchisi sirli soya bo'lib turadi, asosiy tugma - dars
      var u = drEl("div", "qr-uy sirli"), jy = drEl("div", "qr-joy"), bi = document.createElement("img"), nm = drEl("div", "qr-nom");
      bi.alt = ""; bi.src = rasm(qulf[0].kod, 2);
      jy.appendChild(bi); u.appendChild(jy);
      nm.appendChild(drEl("h2", "", "???"));
      nm.appendChild(drEl("span", "", izoh(qulf[0])));
      u.appendChild(nm);
      u.appendChild(yol("dr-btn"));
      box.appendChild(u);
      qulf = qulf.slice(1);
    }
    xonaSek(box, y.keyT, y.keyS);
    var tor = drEl("div", "xn-qulf");
    qulf.forEach(function (q) {
      var c = drEl("div", "xn-qulf-k" + (q.need ? "" : " keng")), im = document.createElement("img");
      im.alt = ""; im.loading = "lazy"; im.src = rasm(q.kod, 2);
      c.appendChild(im);
      c.appendChild(drEl("small", "", izoh(q)));
      tor.appendChild(c);
    });
    box.appendChild(tor);
    if (!bosh) { box.appendChild(yol("dr-btn ikkinchi")); }
  }

  /* ================= ASTRONOMIYA: burilgan turkumni tanish (FAZOVIY TASAVVUR) =================
     Egasi (2026-10-08): avvalgi «yulduzlar tartibini eslab ulash» xotira mashqi edi va Damlamalar/Maxluqlarga o'xshab
     qolgan - mexanizm ALMASHTIRILDI. Endi: tepada turkum NAMUNASI, pastda bir nechta shakl - bittasi aynan o'sha
     turkum, lekin BURILGAN; qolganlari chalg'ituvchi (boshqa turkum, ko'zgudagi aksi, bitta yulduzi siljigan nusxa).
     Eslab qolish kerak emas - shaklni xayolan aylantirish kerak. 12 turkum (shakllari soddalashtirilgan).
     Darslar (bot: ASTRO_DARS = 36): 1-12 - 4 variant, chalg'ituvchilar boshqa turkumlar, burilish 90 gradusga karrali;
     13-24 - ixtiyoriy burilish, chalg'ituvchilar orasida ko'zgudagi aksi; 25-36 - 6 variant, aksi va bitta yulduzi
     siljigan nusxa. Har savolga bitta urinish, sham = vaqt. Baho: to'g'ri javoblar ulushi (90 / 78 / 60).
     Bellashuv: 8 savol, hammaga bir xil (mavzu a1..a12 dan urug'), xato +3 s. */
  var YL = {
    ayiq:       { p: [[0.1, 0.3], [0.26, 0.26], [0.4, 0.32], [0.52, 0.42], [0.56, 0.62], [0.8, 0.66], [0.8, 0.44]],
                  uz: ["Katta Ayiq", "Yetti yulduzli «cho'mich» — osmondagi eng taniqli shakl."], ru: ["Большая Медведица", "«Ковш» из семи звёзд — самая узнаваемая фигура неба."], en: ["Great Bear", "The seven-star Plough — the best-known shape in the sky."] },
    kassiopeya: { p: [[0.12, 0.35], [0.3, 0.65], [0.5, 0.42], [0.7, 0.68], [0.88, 0.38]],
                  uz: ["Kassiopeya", "Osmondagi «W» harfi."], ru: ["Кассиопея", "Буква «W» на небе."], en: ["Cassiopeia", "The letter W in the sky."] },
    orion:      { p: [[0.3, 0.15], [0.68, 0.2], [0.58, 0.5], [0.5, 0.5], [0.42, 0.5], [0.3, 0.82], [0.72, 0.85]],
                  uz: ["Orion", "Ovchi turkumi. Bellatrisa — uning yelkasidagi yulduz."], ru: ["Орион", "Созвездие охотника. Беллатриса — звезда на его плече."], en: ["Orion", "The Hunter. Bellatrix is the star on his shoulder."] },
    it:         { p: [[0.5, 0.12], [0.42, 0.36], [0.3, 0.5], [0.48, 0.62], [0.62, 0.84], [0.36, 0.86]],
                  uz: ["Katta It", "Sirius — osmondagi eng yorqin yulduz — shu turkumda."], ru: ["Большой Пёс", "Сириус, самая яркая звезда неба, находится здесь."], en: ["Great Dog", "Sirius, the brightest star in the sky, lives here."] },
    arslon:     { p: [[0.72, 0.3], [0.62, 0.16], [0.48, 0.2], [0.44, 0.38], [0.5, 0.56], [0.2, 0.6], [0.12, 0.42]],
                  uz: ["Arslon", "Regulus — Arslonning yuragi."], ru: ["Лев", "Регул — сердце Льва."], en: ["Leo", "Regulus is the heart of the Lion."] },
    chayon:     { p: [[0.8, 0.15], [0.72, 0.3], [0.62, 0.42], [0.52, 0.58], [0.42, 0.74], [0.28, 0.82], [0.16, 0.74], [0.2, 0.6]],
                  uz: ["Chayon", "Lotincha nomi — Skorpius."], ru: ["Скорпион", "По-латыни — Скорпиус."], en: ["Scorpius", "The Scorpion — Scorpius in Latin."] },
    ajdar:      { p: [[0.82, 0.2], [0.7, 0.3], [0.76, 0.46], [0.6, 0.56], [0.44, 0.46], [0.3, 0.56], [0.34, 0.74], [0.16, 0.84]],
                  uz: ["Ajdar", "Lotincha nomi — Drako."], ru: ["Дракон", "По-латыни — Драко."], en: ["Draco", "The Dragon — Draco in Latin."] },
    andromeda:  { p: [[0.12, 0.72], [0.3, 0.6], [0.5, 0.52], [0.66, 0.34], [0.88, 0.3]],
                  uz: ["Andromeda", "Bleklar oilasida shu nomli sehrgar ayol bor."], ru: ["Андромеда", "В семье Блэков есть волшебница с этим именем."], en: ["Andromeda", "A witch of the Black family bears this name."] },
    toj:        { p: [[0.14, 0.4], [0.24, 0.6], [0.42, 0.72], [0.6, 0.7], [0.76, 0.58], [0.86, 0.38]],
                  uz: ["Shimoliy toj", "Yulduzlardan yasalgan yarim doira toj."], ru: ["Северная Корона", "Полукруглая корона из звёзд."], en: ["Northern Crown", "A half-circle crown of stars."] },
    lira:       { p: [[0.5, 0.12], [0.4, 0.36], [0.3, 0.74], [0.56, 0.8], [0.64, 0.42]],
                  uz: ["Lira", "Eng yorqin yulduzi — Vega."], ru: ["Лира", "Её самая яркая звезда — Вега."], en: ["Lyra", "Its brightest star is Vega."] },
    bori:       { p: [[0.2, 0.2], [0.4, 0.3], [0.36, 0.52], [0.56, 0.6], [0.66, 0.42], [0.82, 0.74]],
                  uz: ["Bo'ri", "Lotincha nomi — Lupus."], ru: ["Волк", "По-латыни — Люпус."], en: ["Lupus", "The Wolf — Lupus in Latin."] },
    feniks:     { p: [[0.14, 0.5], [0.36, 0.34], [0.56, 0.44], [0.5, 0.68], [0.74, 0.62], [0.88, 0.3]],
                  uz: ["Feniks", "Kuldan qayta tug'iladigan qush turkumi."], ru: ["Феникс", "Созвездие птицы, возрождающейся из пепла."], en: ["Phoenix", "The bird that rises from its ashes."] }
  };
  var YL_TARTIB = ["ayiq", "kassiopeya", "orion", "it", "arslon", "chayon", "ajdar", "andromeda", "toj", "lira", "bori", "feniks"];
  var YL_SIM = { kassiopeya: 1, toj: 1, andromeda: 1 };      // o'zi simmetrik - ko'zgudagi aksi chalg'ituvchi bo'la olmaydi
  var yl = null;      // {n, bell, savol:[{id, opts:[{p, rot, ok}]}], i, ok, t0, lim, tm, lock}
  function ylTx(id) { return YL[id][lang] || YL[id].uz; }
  function ylSnImg(k) { return IMG_DIR + "sinistra/" + k + ".webp"; }
  function ylKayf(k) { ["yl-sn-im", "yl-sn-im2"].forEach(function (id) { var el = $(id); if (el && el.getAttribute("data-k") !== k) { el.setAttribute("data-k", k); el.src = ylSnImg(k); } }); }
  function ylStop() { if (yl) { clearInterval(yl.tm); yl.tm = 0; } }
  // Shakl (nuqtalar) -> SVG: markazlab, o'lchamga sig'dirib, kerak bo'lsa aks ettirib va burib chizadi
  function ylFig(P, rot, aks) {
    var cx = 0, cy = 0, R = 0, i, a = rot * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), q = [], d = "", h = "";
    for (i = 0; i < P.length; i++) { cx += P[i][0]; cy += P[i][1]; }
    cx /= P.length; cy /= P.length;
    for (i = 0; i < P.length; i++) { R = Math.max(R, Math.hypot(P[i][0] - cx, P[i][1] - cy)); }
    for (i = 0; i < P.length; i++) {
      var x = (P[i][0] - cx) / R * (aks ? -1 : 1), y = (P[i][1] - cy) / R;
      q.push([50 + (x * ca - y * sa) * 38, 50 + (x * sa + y * ca) * 38]);
    }
    for (i = 0; i < q.length; i++) { d += (i ? "L" : "M") + q[i][0].toFixed(1) + " " + q[i][1].toFixed(1); h += '<circle cx="' + q[i][0].toFixed(1) + '" cy="' + q[i][1].toFixed(1) + '" r="3.4"/>'; }
    return '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="' + d + '"/>' + h + "</svg>";
  }
  // Bitta yulduzi siljigan nusxa
  function ylSiljit(P, r1, r2) {
    var k = 1 + Math.floor(r1 * (P.length - 2)), a = r2 * Math.PI * 2;
    return P.map(function (p, j) { return j === k ? [p[0] + Math.cos(a) * 0.2, p[1] + Math.sin(a) * 0.2] : p; });
  }
  /* Bellashuvda variantlar / kartalar tartibi har o'quvchiga va har urinishga ALOHIDA (chat tahlili, 2026-10-23: Astronomiya,
     Transfiguratsiya va Maxluqlar bellashuvi hammaga bir xil tartibda edi - fakultet xonalarida har kuni «javoblar: B A A C…»
     tarqatilardi). Savollarning o'zi (turkum, afsun, juftliklar) hammaga bir xil qoladi - faqat joylashuvi boshqa. */
  function blShaxs(fan) {
    var u = 0, c = drData && drData[fan] && drData[fan].contest;
    try { u = Number(chatUser().id) || 0; } catch (e) {}
    return (Math.abs(u) % 99991) * 7 + (((c && c.tries) || 0) + 1) * 131 + 17;
  }
  function ylPlan(n, urug, rek, sh) {
    var bell = urug != null, T = YL_TARTIB, L = T.length, s0 = rek ? Math.floor(Math.random() * 90000) : bell ? urug : n * 61, soni = rek ? 150 : bell ? 8 : 5 + Math.min(3, Math.floor((n - 1) / 9));
    var bosq = bell ? 1 : n <= 12 ? 0 : n <= 24 ? 1 : 2, var_ = bosq === 2 ? 6 : 4, savol = [], i, g;
    var rnd = function (k) { return afRnd(s0 + k * 7.31); };
    for (i = 0; i < soni; i++) {
      if (rek) { bosq = i < 5 ? 0 : i < 15 ? 1 : 2; var_ = bosq === 2 ? 6 : 4; }
      var id = (!bell && !rek && n <= L && i === 0) ? T[n - 1] : T[Math.floor(rnd(i * 13 + 1) * L)], P = YL[id].p;
      if (i && savol[i - 1].id === id) { id = T[(T.indexOf(id) + 3) % L]; P = YL[id].p; }
      var bur = bosq === 0 ? [90, 180, 270][Math.floor(rnd(i * 13 + 2) * 3)] : 40 + Math.floor(rnd(i * 13 + 2) * 280);
      var opts = [{ p: P, rot: bur, aks: false, ok: true }];
      if (bosq >= 1 && !YL_SIM[id]) { opts.push({ p: P, rot: Math.floor(rnd(i * 13 + 3) * 360), aks: true, tz: "aks" }); }       // tz - tuzoq turi (yo'riqnoma ko'rsatadi)
      if (bosq === 2) { opts.push({ p: ylSiljit(P, rnd(i * 13 + 4), rnd(i * 13 + 5)), rot: Math.floor(rnd(i * 13 + 6) * 360), aks: false, tz: "sil" }); }
      g = 0;
      var band = [id];
      while (opts.length < var_ && g < 60) {
        var boshqa = T[Math.floor(rnd(i * 13 + 20 + g) * L)];
        g++;
        if (band.indexOf(boshqa) < 0) { band.push(boshqa); opts.push({ p: YL[boshqa].p, rot: Math.floor(rnd(i * 13 + 40 + g) * 360), aks: rnd(i * 13 + 50 + g) < 0.5 }); }
      }
      for (g = opts.length - 1; g > 0; g--) { var j = Math.floor((sh != null ? afRnd(sh + i * 13.7 + g * 1.91) : rnd(i * 13 + 70 + g)) * (g + 1)), t = opts[g]; opts[g] = opts[j]; opts[j] = t; }
      savol.push({ id: id, opts: opts });
    }
    return { savol: savol, lim: bell ? 0 : Math.round(Math.max(5000, 10000 - n * 130)) };
  }

  function ylOpen(bell, n) {
    var st = drData && drData.astro, x = drX(), f = drFan("astro"), urug = null, i;
    if (bell === true) { var it = String((st && st.contest && st.contest.item) || "a1"); urug = 0; for (i = 0; i < it.length; i++) { urug += it.charCodeAt(i) * (i + 3); } }
    var plan = ylPlan(n || 1, urug, bell === "rek", bell === true ? blShaxs("astro") : null);
    ylStop();
    yl = { n: n || 1, bell: bell === true, rek: bell === "rek", savol: plan.savol, lim: plan.lim, i: 0, ok: 0, t0: 0, tm: 0, lock: false };
    drShowGame("scr-astro");
    ["zor", "yaxshi", "maslahat", "xafa"].forEach(function (k) { var im = new Image(); im.src = ylSnImg(k); });
    $("yl-kick").textContent = f.nom[lang];
    $("yl-ttl").textContent = f.ust[lang];
    $("yl-today").textContent = yl.rek ? x.rekT : yl.bell ? x.bell : x.lvl(yl.n);
    $("yl-name").textContent = f.nom[lang];
    $("yl-desc").textContent = "";
    $("yl-res").classList.add("hidden");
    $("yl-stage").classList.add("hidden");
    $("yl-intro").classList.toggle("hidden", yl.bell || yl.rek);
    $("yl-kick").removeAttribute("data-a");
    oyHol("scr-astro", "yl", "kir");
    if (yl.bell || yl.rek) { ylGo(); return; }
    $("yl-intro-t").textContent = x.ylI[yl.n <= 12 ? 0 : yl.n <= 24 ? 1 : 2];
    profOvoz("astro", $("yl-intro-t").textContent, 500, $("yl-intro"), true);
    $("yl-go").textContent = x.ylGo;
    ylKayf("maslahat");
  }
  function ylGo() {
    $("yl-intro").classList.add("hidden");
    $("yl-stage").classList.remove("hidden");
    oyHol("scr-astro", "yl", "oyin");
    $("yl-sham").classList.toggle("hidden", yl.bell);
    yl.i = 0;
    ylStep();
    fyAstro();
  }
  function ylHead() {
    var x = drX();
    $("yl-step").textContent = (yl.rek ? x.rekT + " · " + yl.ok : x.ylStep(Math.min(yl.i + 1, yl.savol.length), yl.savol.length)) + (bl && yl.bell ? " · " + x.sec(Date.now() - bl.t0 + bl.xato * blJarima(bl.fan)) : "");
  }
  // Navbatdagi savol: namuna va variantlar
  function ylStep() {
    var x = drX(), me = yl, q = yl.savol[yl.i], box = $("yl-opts");
    yl.lock = false;
    if (yl.rek) { yl.lim = Math.max(3500, 9000 - yl.i * 250); }
    $("yl-name").textContent = ylTx(q.id)[0];
    $("yl-desc").textContent = "";
    $("yl-ref").innerHTML = ylFig(YL[q.id].p, 0, false) + "<span><b>" + ylTx(q.id)[0] + "</b><small>" + x.ylNam + "</small></span>";
    $("yl-hint").textContent = x.ylHint;
    $("yl-hint").classList.remove("bad");
    ylKayf("maslahat");
    box.className = "yl-opts" + (q.opts.length > 4 ? " olti" : "");
    box.innerHTML = "";
    q.opts.forEach(function (o, k) {
      var b = drEl("button", "yl-o");
      b.type = "button";
      b.innerHTML = ylFig(o.p, o.rot, o.aks);
      b.setAttribute("aria-label", String(k + 1));
      b.addEventListener("click", function () { ylPick(k, b); });
      box.appendChild(b);
    });
    $("yl-sham-w").style.width = "100%";
    $("yl-sham").classList.remove("ochdi", "oz");
    ylHead();
    yl.t0 = Date.now();
    clearInterval(yl.tm);
    yl.tm = setInterval(function () {
      if (yl !== me || $("scr-astro").classList.contains("hidden")) { clearInterval(me.tm); return; }
      if (yl.bell) { ylHead(); return; }
      if (yl.yoriq) { yl.t0 = Date.now(); return; }
      if (yl.lock) { return; }
      var p = Math.max(0, 1 - (Date.now() - yl.t0) / yl.lim);
      $("yl-sham-w").style.width = (p * 100).toFixed(1) + "%";
      $("yl-sham").classList.toggle("oz", p > 0 && p < 0.3);
      $("yl-sham").classList.toggle("ochdi", p <= 0);
      if (p <= 0) { ylPick(-1, null); }
    }, 100);
  }
  function ylPick(k, btn) {
    if (!yl || yl.lock) { return; }
    var x = drX(), me = yl, q = yl.savol[yl.i], togri = k >= 0 && !!q.opts[k].ok;
    yl.lock = true;
    [].slice.call($("yl-opts").children).forEach(function (b, j) { if (q.opts[j].ok) { b.classList.add("togri"); } });
    if (togri) {
      yl.ok++;
      $("yl-hint").textContent = x.ylOk[yl.i % x.ylOk.length] + " " + ylTx(q.id)[1];
      $("yl-hint").classList.remove("bad");
      ylKayf((Date.now() - yl.t0) < (yl.lim || 6000) * 0.5 ? "zor" : "yaxshi");
      try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.impactOccurred("light"); } } catch (e) {} tovush("togri");
    } else {
      if (btn) { btn.classList.add("xato"); }
      if (bl && yl.bell) { bl.xato++; }
      $("yl-hint").textContent = k < 0 ? x.ylLate : x.ylBad;
      $("yl-hint").classList.add("bad");
      ylKayf("xafa");
      try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("error"); } } catch (e) {} tovush("xato");
    }
    setTimeout(function () {
      if (yl !== me) { return; }
      if (yl.rek && !togri) { ylStop(); oyHol("scr-astro", "yl", ""); $("yl-stage").classList.add("hidden"); rekEnd("astro", yl.ok, $("yl-res")); return; }
      yl.i++;
      if (yl.i >= yl.savol.length) { ylEnd(); return; }
      ylStep();
    }, yl.bell ? 500 : togri ? 1500 : 1300);
  }
  function ylEnd() {
    var x = drX(), me = yl, daraja = yl.n, box = $("yl-res"), jami = yl.savol.length;
    ylStop();
    oyHol("scr-astro", "yl", ""); $("yl-stage").classList.add("hidden");
    $("yl-name").textContent = drFan("astro").nom[lang];
    $("yl-desc").textContent = "";
    if (yl.rek) { rekEnd("astro", yl.ok, box); return; }
    if (yl.bell) { blFinish(box); return; }
    var s = Math.round(100 * yl.ok / jami), baho = s >= 90 ? 5 : s >= 78 ? 4 : s >= 60 ? 3 : s >= 40 ? 2 : 1;
    var sc = { baho: baho, izoh: x.ylStat(yl.ok, jami) }, otdi = baho >= 3;
    var show = function (yangi) {
      if (yl !== me) { return; }
      drNatija({ fan: "astro", box: box, daraja: daraja, sc: sc, gap: x.ylB[sc.baho - 1], otdi: otdi, yangi: yangi,
                 qayta: function () { ylOpen(false, daraja); }, tozala: function () { yl = null; } });
    };
    if (otdi) { drBahoSave("astro", daraja, baho); drDone("astro", daraja, show); } else { show(null); }
  }

  /* ================= O'SIMLIKSHUNOSLIK: issiqxonada bir nechta o'simlikka o'z vaqtida parvarish =================
     Bu DIQQATNI TAQSIMLASH mashqi (egasi, 2026-10-08: fanlar bir-biriga o'xshamasin, har biri boshqa qobiliyatni mashq
     qildirsin - bu yerda xotira EMAS). Tuvaklardagi o'simliklar ustida ehtiyoj belgisi chiqadi (suv, nur, qaychi, o'g'it)
     va chizig'i kamayib boradi; pastdan shu asbob tanlanib, o'simlik bosiladi. Ulgurilmasa o'simlik so'liydi - jon ketadi.
     Darslar (bot: OSIMLIK_DARS = 36): 1-4 - 4 tuvak, 2 asbob; 5-12 - 3 asbob (9-darsdan 6 tuvak); 13-36 - 4 asbob;
     ehtiyojlar soni 10 -> 24, ular tezroq chiqadi va qisqaroq kutadi. Bellashuv: 18 ehtiyoj, kutish cheksiz (jon yo'q),
     tartibi hammaga bir xil; xato asbob +3 s. */
  var OS_AS = ["suv", "nur", "qaychi", "ogit"];
  var OS_GUL = ["mandragora", "tentakula", "geran", "bubotuber", "mimbulus", "puffapod"];
  var os = null;      // {n, bell, pots:[{need, t0, life, el}], navbat:[{p, a}], ni, tool, served, wilt, wrong, lives, jami, tm}
  function osImg(k) { return IMG_DIR + "osimlik/" + k + ".webp"; }
  function osSpImg(k) { return IMG_DIR + "sprout/" + k + ".webp"; }
  function osKayf(k) { ["os-sp-im", "os-sp-im2"].forEach(function (id) { var el = $(id); if (el && el.getAttribute("data-k") !== k) { el.setAttribute("data-k", k); el.src = osSpImg(k); } }); }
  function osStop() { if (os) { clearInterval(os.tm); os.tm = 0; } }
  function osPlan(n, urug, rek) {
    var bell = urug != null, s0 = rek ? Math.floor(Math.random() * 90000) : bell ? urug : n * 43, tuvak = rek || bell || n >= 9 ? 6 : 4, asbob = rek || bell || n >= 13 ? 4 : n >= 5 ? 3 : 2;
    var jami = rek ? 500 : bell ? 18 : 10 + Math.floor((n - 1) * 0.4), navbat = [], oldingi = -1, g = 0;
    while (navbat.length < jami && g < 4000) {
      var p = Math.floor(afRnd(s0 + g * 2) * tuvak), a = Math.floor(afRnd(s0 + g * 2 + 1) * asbob);
      g++;
      if (p !== oldingi) { navbat.push({ p: p, a: a }); oldingi = p; }
    }
    return { tuvak: tuvak, asbob: asbob, jami: jami, navbat: navbat,
             oraliq: bell ? 650 : Math.round(Math.max(900, 2300 - n * 40)), kut: bell ? 0 : Math.round(Math.max(2800, 5600 - n * 80)) };
  }

  function osOpen(bell, n) {
    var st = drData && drData.osimlik, x = drX(), f = drFan("osimlik"), urug = null, i;
    if (bell === true) { var it = String((st && st.contest && st.contest.item) || "o1"); urug = 0; for (i = 0; i < it.length; i++) { urug += it.charCodeAt(i) * (i + 13); } }
    var plan = osPlan(n || 1, urug, bell === "rek");
    osStop();
    if (bell === "rek") { plan.oraliq = 2000; plan.kut = 5000; }
    os = { n: n || 1, bell: bell === true, rek: bell === "rek", plan: plan, pots: [], ni: 0, tool: 0, served: 0, wilt: 0, wrong: 0, lives: 3, jami: plan.jami, keyingi: 0, tm: 0, tugadi: false };
    if (os.rek) { os.lives = 1; }
    drShowGame("scr-osimlik");
    ["zor", "yaxshi", "maslahat", "xafa"].forEach(function (k) { var im = new Image(); im.src = osSpImg(k); });
    OS_AS.concat(OS_GUL).forEach(function (k) { var im = new Image(); im.src = osImg(k); });
    $("os-kick").textContent = f.nom[lang];
    $("os-ttl").textContent = f.ust[lang];
    $("os-today").textContent = os.rek ? x.rekT : os.bell ? x.bell : x.lvl(os.n);
    $("os-res").classList.add("hidden");
    $("os-stage").classList.add("hidden");
    $("os-intro").classList.toggle("hidden", os.bell || os.rek);
    $("os-kick").removeAttribute("data-a");
    oyHol("scr-osimlik", "os", "kir");
    if (os.bell || os.rek) { osGo(); return; }
    $("os-intro-t").textContent = x.osI[os.n === 1 ? 0 : (os.n === 5 || os.n === 13) ? 1 : os.n === 9 ? 2 : 0];
    profOvoz("osimlik", $("os-intro-t").textContent, 500, $("os-intro"), true);
    $("os-go").textContent = x.osGo;
    osKayf("maslahat");
  }

  function osGo() {
    var x = drX(), me = os, P = os.plan, grid = $("os-grid"), bar = $("os-tools"), i;
    $("os-intro").classList.add("hidden");
    $("os-stage").classList.remove("hidden");
    oyHol("scr-osimlik", "os", "oyin");
    $("os-lives").classList.toggle("hidden", os.bell || os.rek);
    grid.innerHTML = ""; bar.innerHTML = "";
    grid.className = "os-grid" + (P.tuvak > 4 ? " olti" : "");
    os.pots = [];
    for (i = 0; i < P.tuvak; i++) {
      (function (k) {
        var b = drEl("button", "os-p"), im = document.createElement("img"), eh = drEl("span", "os-eh hidden"), ei = document.createElement("img"), ch = drEl("i", "os-ch");
        b.type = "button";
        im.className = "os-gul"; im.alt = ""; im.src = osImg(OS_GUL[k % OS_GUL.length]);
        ei.alt = "";
        eh.appendChild(ei); eh.appendChild(ch);
        b.appendChild(im); b.appendChild(eh);
        b.setAttribute("aria-label", String(k + 1));
        b.addEventListener("click", function () { osPot(k); });
        grid.appendChild(b);
        os.pots.push({ need: -1, t0: 0, el: b, eh: eh, ei: ei, ch: ch });
      })(i);
    }
    for (i = 0; i < P.asbob; i++) {
      (function (k) {
        var t = drEl("button", "os-t" + (k === 0 ? " on" : "")), im = document.createElement("img");
        t.type = "button";
        im.alt = ""; im.src = osImg(OS_AS[k]);
        t.appendChild(im);
        t.appendChild(drEl("small", "", x.osAs[k]));
        t.addEventListener("click", function () { if (!os) { return; } os.tool = k; [].slice.call(bar.children).forEach(function (q, j) { q.classList.toggle("on", j === k); }); try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.selectionChanged(); } } catch (e) {} });
        bar.appendChild(t);
      })(i);
    }
    os.tool = 0;
    os.keyingi = Date.now() + 700;
    $("os-hint").textContent = x.osHint;
    $("os-hint").classList.remove("bad");
    osKayf("maslahat");
    osHud();
    clearInterval(os.tm);
    os.tm = setInterval(function () {
      if (os !== me || $("scr-osimlik").classList.contains("hidden")) { clearInterval(me.tm); return; }
      osTick();
    }, 100);
  }
  function osHud() {
    var x = drX(), el = $("os-lives");
    el.innerHTML = "";
    for (var i = 0; i < 3; i++) { el.appendChild(drEl("i", i < os.lives ? "on" : "")); }
    $("os-step").textContent = (os.rek ? x.rekT + " · " + os.served : x.osStep(os.served + os.wilt, os.jami)) + (bl && os.bell ? " · " + x.sec(Date.now() - bl.t0 + bl.xato * blJarima(bl.fan)) : "");
  }
  function osTick() {
    var x = drX(), me = os, P = os.plan, now = Date.now(), ochiq = 0;
    if (os.yoriq) {          // yo'riqnoma paytida issiqxona to'xtaydi: kutish chiziqlari va navbat surilib turadi
      var d0 = now - (os.tl || now);
      os.pots.forEach(function (p0) { if (p0.need >= 0) { p0.t0 += d0; } });
      os.keyingi += d0; os.tl = now;
      return;
    }
    os.tl = now;
    // yangi ehtiyoj: navbatdagi tuvak bo'sh bo'lsa
    if (os.ni < P.navbat.length && now >= os.keyingi) {
      var q = P.navbat[os.ni], pot = os.pots[q.p];
      if (pot.need < 0 && !pot.sol) {
        pot.need = q.a; pot.t0 = now;
        pot.ei.src = osImg(OS_AS[q.a]);
        pot.eh.classList.remove("hidden");
        pot.el.classList.add("kerak");
        os.ni++;
        os.keyingi = now + P.oraliq;
        if (os.ni === 1) { fyOsimlik(q.p); }
      }
    }
    os.pots.forEach(function (p) {
      if (p.need < 0) { return; }
      ochiq++;
      if (!P.kut) { return; }
      var qoldi = 1 - (now - p.t0) / P.kut;
      p.ch.style.width = Math.max(0, qoldi * 100).toFixed(1) + "%";
      p.ch.classList.toggle("oz", qoldi < 0.35);
      if (qoldi <= 0) {       // ulgurilmadi - so'lidi
        p.need = -1; p.sol = true;
        p.eh.classList.add("hidden");
        p.el.classList.remove("kerak"); p.el.classList.add("soldi");
        os.wilt++; os.lives--;
        $("os-hint").textContent = x.osWilt; $("os-hint").classList.add("bad");
        if (!os.bell && !os.rek && !os.yoriq) { profOvoz("osimlik", x.osWilt, 150, $("scr-osimlik")); }
        osKayf("xafa");
        try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("error"); } } catch (e) {} tovush("xato");
        setTimeout(function () { if (os === me) { p.sol = false; p.el.classList.remove("soldi"); } }, 1400);
        osHud();
      }
    });
    if (os.bell) { osHud(); }
    if (!os.tugadi && ((os.served + os.wilt >= os.jami) || (!os.bell && os.lives <= 0))) {
      os.tugadi = true;
      clearInterval(os.tm);
      setTimeout(function () { if (os === me) { osEnd(); } }, 700);
    }
  }
  function osPot(k) {
    if (!os || os.tugadi) { return; }
    var x = drX(), p = os.pots[k];
    if (p.need < 0) { return; }
    if (p.need !== os.tool) {
      os.wrong++;
      if (os.rek) { os.lives = 0; }
      if (bl && os.bell) { bl.xato++; }
      p.el.classList.remove("xato"); void p.el.offsetWidth; p.el.classList.add("xato");
      $("os-hint").textContent = x.osBad; $("os-hint").classList.add("bad");
      osKayf("xafa");
      try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("error"); } } catch (e) {} tovush("xato");
      return;
    }
    p.need = -1;
    p.eh.classList.add("hidden");
    p.el.classList.remove("kerak", "xato");
    p.el.classList.remove("yaxshi"); void p.el.offsetWidth; p.el.classList.add("yaxshi");
    os.served++;
    if (os.rek) { os.plan.oraliq = Math.max(600, 2000 - os.served * 45); os.plan.kut = Math.max(2200, 5000 - os.served * 70); }
    $("os-hint").textContent = x.osOk[os.served % x.osOk.length]; $("os-hint").classList.remove("bad");
    osKayf(os.served % 3 === 0 ? "zor" : "yaxshi");
    try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.impactOccurred("light"); } } catch (e) {} tovush("togri");
    osHud();
  }
  function osEnd() {
    var x = drX(), me = os, daraja = os.n, box = $("os-res");
    osStop();
    oyHol("scr-osimlik", "os", ""); $("os-stage").classList.add("hidden");
    if (os.rek) { rekEnd("osimlik", os.served, box); return; }
    if (os.bell) { blFinish(box); return; }
    var s = Math.round(100 * os.served / os.jami) - os.wrong * 5, baho = s >= 90 ? 5 : s >= 78 ? 4 : s >= 60 ? 3 : s >= 40 ? 2 : 1;
    if (os.lives <= 0) { baho = Math.min(baho, 2); }
    var sc = { baho: baho, izoh: x.osStat(os.served, os.jami, os.wrong) }, otdi = baho >= 3;
    var show = function (yangi) {
      if (os !== me) { return; }
      drNatija({ fan: "osimlik", box: box, daraja: daraja, sc: sc, gap: x.osB[sc.baho - 1], otdi: otdi, yangi: yangi,
                 qayta: function () { osOpen(false, daraja); }, tozala: function () { os = null; } });
    };
    if (otdi) { drBahoSave("osimlik", daraja, baho); drDone("osimlik", daraja, show); } else { show(null); }
  }

  /* ================= TRANSFIGURATSIYA: afsun qoidasini topish (MANTIQ) =================
     Tepada afsun bitta buyumni qanday o'zgartirgani ko'rinadi (A -> A'); xuddi shu afsun ikkinchi buyumni (B) nimaga
     aylantirishini variantlardan tanlash kerak. Buyumning besh belgisi: turi (olti buyum, doira bo'ylab), soni (1-3),
     hajmi (uch xil), burilishi (90 gradusdan), nuri (uch rang). Qoida = bir nechta belgining o'zgarishi.
     Darslar (bot: TRANS_DARS = 36): 1-12 - bitta o'zgarish, 4 variant; 13-24 - ikkita o'zgarish birdan; 25-36 - uchta
     o'zgarish, 6 variant. Chalg'ituvchilar - qoidaning yarmi, teskarisi yoki o'zgarmagan buyum. Har savolga bitta
     urinish, sham = vaqt. Baho: to'g'ri javoblar ulushi (90 / 78 / 60). Bellashuv: 8 savol (ikki o'zgarishli), hammaga
     bir xil (mavzu t1..t12 dan urug'), xato +3 s. Eslab qolish yo'q - bu mantiq mashqi. */
  var TF_OBJ = ["choynak", "qadah", "qongiz", "sichqon", "tipratikan", "pat"];
  var TF_NUR = ["243,213,143", "120,175,255", "240,110,100"];
  var TF_OP = [{ k: "r", d: 1 }, { k: "r", d: 2 }, { k: "s", d: 1 }, { k: "s", d: -1 }, { k: "n", d: 1 }, { k: "n", d: -1 }, { k: "c", d: 1 }, { k: "o", d: 1 }, { k: "o", d: 2 }];
  var tf = null;      // {n, bell, savol:[{a, a2, b, opts:[item], ok}], i, ok, t0, lim, tm, lock}
  function tfMgImg(k) { return IMG_DIR + "makgonagall/" + k + ".webp"; }
  function tfKayf(k) { ["tf-mg-im", "tf-mg-im2"].forEach(function (id) { var el = $(id); if (el && el.getAttribute("data-k") !== k) { el.setAttribute("data-k", k); el.src = tfMgImg(k); } }); }
  function tfStop() { if (tf) { clearInterval(tf.tm); tf.tm = 0; } }
  function tfQolla(it, qoida) {
    var q = { o: it.o, c: it.c, s: it.s, n: it.n, r: it.r };
    qoida.forEach(function (op) {
      if (op.k === "o") { q.o = (q.o + op.d + 6) % 6; } else if (op.k === "c") { q.c = (q.c + op.d + 3) % 3; }
      else if (op.k === "r") { q.r = (q.r + op.d + 4) % 4; } else if (op.k === "s") { q.s += op.d; } else { q.n += op.d; }
    });
    return q;
  }
  function tfYaroqli(q) { return q.s >= 0 && q.s <= 2 && q.n >= 1 && q.n <= 3; }
  function tfKalit(q) { return [q.o, q.c, q.s, q.n, q.r].join("-"); }
  function tfEl(q, cls) {
    var d = drEl("div", "tf-it" + (cls ? " " + cls : ""));
    d.style.setProperty("--tf", TF_NUR[q.c]);
    for (var i = 0; i < q.n; i++) {
      var im = document.createElement("img");
      im.alt = ""; im.src = IMG_DIR + "trans/" + TF_OBJ[q.o] + ".webp";
      im.style.height = [25, 34, 43][q.s] + "%";        // uchta katta buyum ham katak chetiga tegmasin; hajmlar farqi hamma sonda bir xil
      im.style.transform = "rotate(" + q.r * 90 + "deg)";
      d.appendChild(im);
    }
    return d;
  }
  /* 1-12-DARSLAR BOSQICHMA-BOSQICH (egasi, 2026-10-11): har bosqichda afsunning BITTA turi o'rgatiladi -
     1-3: SONI (ko'payadi / kamayadi), 4-6: HAJMI (kattalashadi / kichrayadi), 7-8: NURINING RANGI, 9-10: BURILISHI, 11-12: boshqa BUYUMGA aylanishi.
     13-darsdan ikki, 25-darsdan uch o'zgarish birdan (hamma tur aralash). Har yangi turning birinchi darsida yo'riqnoma chiqadi (tfYoriq). */
  function tfTur(n) { return n <= 3 ? "n" : n <= 6 ? "s" : n <= 8 ? "c" : n <= 10 ? "r" : n <= 12 ? "o" : ""; }
  function tfPlan(n, urug, rek, sh) {
    var bell = urug != null, s0 = rek ? Math.floor(Math.random() * 90000) : bell ? urug : n * 83, soni = rek ? 150 : bell ? 8 : 5 + Math.min(3, Math.floor((n - 1) / 9));
    var m = bell ? 2 : n <= 12 ? 1 : n <= 24 ? 2 : 3, var_ = !bell && n > 24 ? 6 : 4, savol = [], i, g, k;
    var tur = !bell && !rek ? tfTur(n) : "", havza = tur ? TF_OP.filter(function (op0) { return op0.k === tur; }) : TF_OP;
    var rnd = function (z) { return afRnd(s0 + z * 3.17); };
    var tasodif = function (z) { return { o: Math.floor(rnd(z) * 6), c: Math.floor(rnd(z + 1) * 3), s: Math.floor(rnd(z + 2) * 3), n: 1 + Math.floor(rnd(z + 3) * 3), r: Math.floor(rnd(z + 4) * 4) }; };
    for (i = 0; i < soni; i++) {
      if (rek) { m = i < 5 ? 1 : i < 15 ? 2 : 3; var_ = i < 15 ? 4 : 6; }
      var z = i * 97, qoida = [], band = {}, a, b;
      g = 0;
      while (qoida.length < m && g < 80) { var op = havza[Math.floor(rnd(z + 10 + g) * havza.length)]; g++; if (!band[op.k]) { band[op.k] = 1; qoida.push(op); } }
      g = 0;
      do { a = tasodif(z + 200 + g * 5); g++; } while (!tfYaroqli(tfQolla(a, qoida)) && g < 60);
      g = 0;
      do { b = tasodif(z + 600 + g * 5); g++; } while ((!tfYaroqli(tfQolla(b, qoida)) || b.o === a.o) && g < 80);
      var togri = tfQolla(b, qoida), opts = [togri], bor = {};
      bor[tfKalit(togri)] = 1;
      var nomzod = [b];                                              // o'zgarmagan buyum
      qoida.forEach(function (op2) { if (m > 1) { nomzod.push(tfQolla(b, [op2])); } nomzod.push(tfQolla(b, qoida.filter(function (x) { return x !== op2; }).concat([{ k: op2.k, d: -op2.d }]))); });
      for (k = 0; k < 14; k++) {                                     // to'g'ri javobning bitta belgisi boshqacha
        var bel = ["o", "c", "s", "n", "r"][Math.floor(rnd(z + 900 + k * 2) * 5)];
        nomzod.push(tfQolla(togri, [{ k: bel, d: rnd(z + 901 + k * 2) < 0.5 ? 1 : -1 }]));
      }
      nomzod.forEach(function (q) { if (opts.length < var_ && tfYaroqli(q) && !bor[tfKalit(q)]) { bor[tfKalit(q)] = 1; opts.push(q); } });
      for (g = opts.length - 1; g > 0; g--) { var j = Math.floor((sh != null ? afRnd(sh + i * 11.3 + g * 2.07) : rnd(z + 1200 + g)) * (g + 1)), t = opts[g]; opts[g] = opts[j]; opts[j] = t; }
      savol.push({ a: a, a2: tfQolla(a, qoida), b: b, opts: opts, ok: opts.indexOf(togri) });
    }
    // Vaqt (2026-10-26, «transfiguratsiya juda qiyin»): ilgari 15 s dan har darsda 0,2 s kamayib 7 s gacha tushardi - 36-darsda
    // uchta o'zgarishli, 6 variantli savolga 7,8 s qolardi. Endi sekinroq kamayadi va har qo'shimcha o'zgarishga +4 s
    // (2026-10-31: hamma darslarda vaqt yana ≈ uchdan birga uzaydi; 1-dars ≈ 20 s, 25-dars ≈ 24 s).
    // Rekord rejimi avvalgi vaqtda qoladi (doimiy jadval - natijalar solishtiriladigan bo'lsin).
    return { savol: savol, lim: bell ? 0 : rek ? Math.round(Math.max(7000, 15000 - n * 200)) : Math.round(Math.max(12000, 20000 - n * 150) + (m - 1) * 4000) };
  }
  function tfOpen(bell, n) {
    var st = drData && drData.trans, x = drX(), f = drFan("trans"), urug = null, i;
    if (bell === true) { var it = String((st && st.contest && st.contest.item) || "t1"); urug = 0; for (i = 0; i < it.length; i++) { urug += it.charCodeAt(i) * (i + 17); } }
    var plan = tfPlan(n || 1, urug, bell === "rek", bell === true ? blShaxs("trans") : null);
    tfStop();
    tf = { n: n || 1, bell: bell === true, rek: bell === "rek", savol: plan.savol, lim: plan.lim, i: 0, ok: 0, t0: 0, tm: 0, lock: false };
    drShowGame("scr-trans");
    ["zor", "yaxshi", "maslahat", "xafa"].forEach(function (k) { var im = new Image(); im.src = tfMgImg(k); });
    TF_OBJ.forEach(function (k) { var im = new Image(); im.src = IMG_DIR + "trans/" + k + ".webp"; });
    $("tf-kick").textContent = f.nom[lang];
    $("tf-ttl").textContent = f.ust[lang];
    $("tf-today").textContent = tf.rek ? x.rekT : tf.bell ? x.bell : x.lvl(tf.n);
    $("tf-res").classList.add("hidden");
    $("tf-stage").classList.add("hidden");
    $("tf-intro").classList.toggle("hidden", tf.bell || tf.rek);
    $("tf-kick").removeAttribute("data-a");
    oyHol("scr-trans", "tf", "kir");
    if (tf.bell || tf.rek) { tfGo(); return; }
    var tur0 = tfTur(tf.n), tx0 = TF_YQ[lang] || TF_YQ.uz;
    $("tf-intro-t").textContent = tur0 ? tx0.tur[tur0] + " " + tx0.qoida : x.tfI[tf.n <= 24 ? 1 : 2];
    profOvoz("trans", tur0 ? [tx0.tur[tur0], tx0.qoida] : $("tf-intro-t").textContent, 500, $("tf-intro"), true);
    $("tf-go").textContent = x.tfGo;
    $("tf-qanday").textContent = (TF_YQ[lang] || TF_YQ.uz).qanday;
    tfKayf("maslahat");
  }
  function tfGo() {
    $("tf-intro").classList.add("hidden");
    $("tf-stage").classList.remove("hidden");
    oyHol("scr-trans", "tf", "oyin");
    $("tf-sham").classList.toggle("hidden", tf.bell);
    tf.i = 0;
    tfStep();
    if (!tf.bell && !tf.rek && tfYqKerak(tf.n)) { tfYoriq(); }
  }

  /* TRANSFIGURATSIYA YO'RIQNOMASI (egasi, 2026-10-11: o'quvchilar eng qiynalayotgan fan - birinchi darsdayoq qanday bajarilishi ko'rsatilsin).
     Birinchi savol ustida qadam-baqadam: yuqori qator (nima o'zgardi - ANIQ aytiladi), pastki qator, variantlar, sham, to'g'ri javobni o'zi bosadi.
     Bir marta ko'rsatiladi (hp_tf_yoriq); kirish ekranidagi «Qanday bajariladi?» tugmasi uni qayta ochadi. Dvigatel: yqOch (09-yoriqnoma.js). */
  var TF_YQ_KEY = TK("hp_tf_yoriq");
  var TF_YQ = {
    uz: { kim: "Professor Makgonagall", qanday: "Qanday bajariladi?", yangi: "Yangi afsun turi.",
          qoida: "Yuqorida afsun bitta buyumni qanday o'zgartirgani ko'rsatiladi — pastdagi buyumga ham xuddi shuni qo'llaysiz.",
          tur: { n: "Bu darslarda afsun buyumlar SONINI o'zgartiradi: ko'paytiradi yoki kamaytiradi.", s: "Bu darslarda afsun buyumning HAJMINI o'zgartiradi: kattalashtiradi yoki kichraytiradi.",
                 c: "Bu darslarda afsun buyum NURINING RANGINI o'zgartiradi (oltin, ko'k, qizil).", r: "Bu darslarda afsun buyumni BURADI.",
                 o: "Bu darslarda afsun buyumni BOSHQA BUYUMGA aylantiradi.", ar: "Endi afsun bir vaqtda bir nechta narsani o'zgartiradi: soni, hajmi, rangi, burilishi yoki buyumning o'zi." },
          o: "buyum boshqa buyumga aylandi", c: "nurining rangi o'zgardi", s1: "buyum kattalashdi", s0: "buyum kichraydi", n1: "buyumlar soni ko'paydi", n0: "buyumlar soni kamaydi", r: "buyum burildi", va: " va ",
          q1: function (z) { return "Yuqori qatorga qarang. Afsun chapdagi buyumni o'ngdagisiga aylantirdi. Nima o'zgardi? " + tfBosh(z) + "."; },
          q2: function (z) { return "Endi pastki qator. Xuddi shu afsun bu buyumga ham qo'llanadi — demak bu yerda ham " + z + ", aynan yuqoridagichalik. Boshqa hech narsasi o'zgarmaydi."; },
          q3: "«?» o'rniga mos variantni pastdan tanlaysiz. Ehtiyot bo'ling: ba'zilari deyarli to'g'ri, lekin bitta belgisi boshqacha.",
          q4: "Sham — bu vaqt. U o'chguncha javob berish kerak. Hozir shoshilmang, u to'xtab turibdi.",
          q5: function (z) { return "Mana to'g'ri javob: pastki qatordagi buyumning o'zi, faqat " + z + ". Uni bosing."; } },
    ru: { kim: "Профессор Макгонагалл", qanday: "Как это делается?", yangi: "Новый вид заклинания.",
          qoida: "Сверху показано, как заклинание изменило один предмет — то же самое вы применяете к предмету ниже.",
          tur: { n: "На этих уроках заклинание меняет КОЛИЧЕСТВО предметов: их становится больше или меньше.", s: "На этих уроках заклинание меняет РАЗМЕР предмета: увеличивает или уменьшает.",
                 c: "На этих уроках заклинание меняет ЦВЕТ СВЕЧЕНИЯ предмета (золотой, синий, красный).", r: "На этих уроках заклинание ПОВОРАЧИВАЕТ предмет.",
                 o: "На этих уроках заклинание превращает предмет в ДРУГОЙ ПРЕДМЕТ.", ar: "Теперь заклинание меняет сразу несколько признаков: количество, размер, цвет, поворот или сам предмет." },
          o: "предмет стал другим предметом", c: "изменился цвет свечения", s1: "предмет стал больше", s0: "предмет стал меньше", n1: "предметов стало больше", n0: "предметов стало меньше", r: "предмет повернулся", va: " и ",
          q1: function (z) { return "Посмотрите на верхний ряд. Заклинание превратило левый предмет в правый. Что изменилось? " + tfBosh(z) + "."; },
          q2: function (z) { return "Теперь нижний ряд. То же заклинание применяется к этому предмету — значит, и здесь " + z + ", ровно настолько же. Больше ничего не меняется."; },
          q3: "Вместо «?» выберите подходящий вариант внизу. Осторожно: некоторые почти верны, но отличаются одним признаком.",
          q4: "Свеча — это время. Ответить нужно, пока она горит. Сейчас не спешите: она остановлена.",
          q5: function (z) { return "Вот верный ответ: тот же предмет из нижнего ряда, только " + z + ". Нажмите на него."; } },
    en: { kim: "Professor McGonagall", qanday: "How does it work?", yangi: "A new kind of spell.",
          qoida: "The top row shows how the spell changed one object — you apply the very same change to the object below.",
          tur: { n: "In these lessons the spell changes HOW MANY objects there are: more or fewer.", s: "In these lessons the spell changes the object's SIZE: bigger or smaller.",
                 c: "In these lessons the spell changes the object's GLOW COLOUR (gold, blue, red).", r: "In these lessons the spell ROTATES the object.",
                 o: "In these lessons the spell turns the object into ANOTHER OBJECT.", ar: "Now the spell changes several things at once: number, size, colour, rotation or the object itself." },
          o: "the object became a different object", c: "the glow colour changed", s1: "the object grew", s0: "the object shrank", n1: "there are more of them", n0: "there are fewer of them", r: "the object was rotated", va: " and ",
          q1: function (z) { return "Look at the top row. The spell turned the left object into the right one. What changed? " + tfBosh(z) + "."; },
          q2: function (z) { return "Now the bottom row. The same spell is cast on this object — so here too " + z + ", by exactly as much. Nothing else changes."; },
          q3: "Pick the option below that belongs in place of “?”. Careful: some are almost right but differ in one feature.",
          q4: "The candle is your time. Answer before it burns out. No rush now — it is paused.",
          q5: function (z) { return "Here is the right answer: the same bottom-row object, only " + z + ". Tap it."; } }
  };
  function tfBosh(z) { return z.charAt(0).toUpperCase() + z.slice(1); }
  function tfYqKalit(n) { return TF_YQ_KEY + "_" + (tfTur(n) || "ar"); }       // har tur uchun alohida belgi; 13+ darslar - "ar" (aralash)
  function tfYqKerak(n) { try { return window.localStorage.getItem(tfYqKalit(n)) !== "1"; } catch (e) { return false; } }
  // Savoldagi o'zgarishni so'z bilan: a -> a2 farqidan
  function tfFarq(q) {
    var x = TF_YQ[lang] || TF_YQ.uz, a = q.a, b = q.a2, out = [];
    if (a.o !== b.o) { out.push(x.o); }
    if (a.s !== b.s) { out.push(b.s > a.s ? x.s1 : x.s0); }
    if (a.n !== b.n) { out.push(b.n > a.n ? x.n1 : x.n0); }
    if (a.r !== b.r) { out.push(x.r); }
    if (a.c !== b.c) { out.push(x.c); }
    return out.join(x.va);
  }
  function tfYoriq() {
    var x = TF_YQ[lang] || TF_YQ.uz, me = tf, q = tf.savol[tf.i], z = tfFarq(q);
    var tur = tfTur(tf.n);
    tf.yoriq = true;
    try { window.localStorage.setItem(tfYqKalit(tf.n), "1"); } catch (e) {}
    var el = function (sel) { return function () { return document.querySelector(sel); }; };
    yqOch([
      // turi va qoida kirish kartasida hozirgina aytildi - bu yerda takrorlanmaydi
      { el: el("#tf-qoida"), m: (tur ? x.yangi + " " + x.tur[tur] : x.tur.ar) + " " + x.qoida, ov: tur ? x.yangi : [x.tur.ar, x.qoida] },
      { el: el("#tf-qoida .tf-qator:first-child"), m: x.q1(z), ov: [x.q1("@").replace(/ @\.$/, ""), tfBosh(z) + "."] },
      { el: el("#tf-qoida .tf-qator:last-child"), m: x.q2(z) },
      { el: el("#tf-opts"), m: x.q3 },
      { el: el("#tf-sham"), m: x.q4 },
      { el: function () { return $("tf-opts").children[q.ok] || null; }, m: x.q5(z), tap: true }
    ], { kim: x.kim, rasm: tfMgImg("maslahat"), ekran: "scr-trans", tugash: function () { if (tf === me) { tf.yoriq = false; tf.t0 = Date.now(); } } });
  }
  function tfHead() {
    var x = drX();
    $("tf-step").textContent = (tf.rek ? x.rekT + " · " + tf.ok : x.tfStep(Math.min(tf.i + 1, tf.savol.length), tf.savol.length)) + (bl && tf.bell ? " · " + x.sec(Date.now() - bl.t0 + bl.xato * blJarima(bl.fan)) : "");
  }
  function tfStep() {
    var x = drX(), me = tf, q = tf.savol[tf.i], qoida = $("tf-qoida"), box = $("tf-opts");
    tf.lock = false;
    if (tf.rek) { tf.lim = Math.max(4500, 12000 - tf.i * 300); }
    qoida.innerHTML = "";
    var q1 = drEl("div", "tf-qator"), q2 = drEl("div", "tf-qator");
    q1.appendChild(tfEl(q.a)); q1.appendChild(drEl("span", "tf-ok")); q1.appendChild(tfEl(q.a2));
    q2.appendChild(tfEl(q.b)); q2.appendChild(drEl("span", "tf-ok")); q2.appendChild(drEl("div", "tf-it savol", "?"));
    qoida.appendChild(q1); qoida.appendChild(q2);
    box.className = "tf-opts" + (q.opts.length > 4 ? " olti" : "");
    box.innerHTML = "";
    q.opts.forEach(function (o, k) {
      var b = drEl("button", "tf-o");
      b.type = "button";
      b.appendChild(tfEl(o));
      b.setAttribute("aria-label", String(k + 1));
      b.addEventListener("click", function () { tfPick(k, b); });
      box.appendChild(b);
    });
    $("tf-hint").textContent = x.tfHint;
    $("tf-hint").classList.remove("bad");
    tfKayf("maslahat");
    $("tf-sham-w").style.width = "100%";
    $("tf-sham").classList.remove("ochdi", "oz");
    tfHead();
    tf.t0 = Date.now();
    clearInterval(tf.tm);
    tf.tm = setInterval(function () {
      if (tf !== me || $("scr-trans").classList.contains("hidden")) { clearInterval(me.tm); return; }
      if (tf.bell) { tfHead(); return; }
      if (tf.yoriq) { tf.t0 = Date.now(); return; }          // yo'riqnoma paytida sham yonmaydi
      if (tf.lock) { return; }
      var p = Math.max(0, 1 - (Date.now() - tf.t0) / tf.lim);
      $("tf-sham-w").style.width = (p * 100).toFixed(1) + "%";
      $("tf-sham").classList.toggle("oz", p > 0 && p < 0.3);
      $("tf-sham").classList.toggle("ochdi", p <= 0);
      if (p <= 0) { tfPick(-1, null); }
    }, 100);
  }
  function tfPick(k, btn) {
    if (!tf || tf.lock) { return; }
    var x = drX(), me = tf, q = tf.savol[tf.i], togri = k === q.ok;
    tf.lock = true;
    var bs = $("tf-opts").children;
    if (bs[q.ok]) { bs[q.ok].classList.add("togri"); }
    if (togri) {
      tf.ok++;
      $("tf-hint").textContent = x.tfOk[tf.i % x.tfOk.length];
      $("tf-hint").classList.remove("bad");
      tfKayf((Date.now() - tf.t0) < (tf.lim || 8000) * 0.5 ? "zor" : "yaxshi");
      try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.impactOccurred("light"); } } catch (e) {} tovush("togri");
    } else {
      if (btn) { btn.classList.add("xato"); }
      if (bl && tf.bell) { bl.xato++; }
      $("tf-hint").textContent = (k < 0 ? x.tfLate : x.tfBad) + (tf.bell || tf.rek ? "" : " " + tfFarqMatn(q));
      $("tf-hint").classList.add("bad");
      if (k >= 0 && !tf.bell && !tf.rek && !tf.yoriq) { profOvoz("trans", $("tf-hint").textContent, 150, $("scr-trans")); }      // faqat bitta o'zgarishlilari yozilgan: keyingi savolgacha sig'adi
      tfKayf("xafa");
      try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("error"); } } catch (e) {} tovush("xato");
    }
    setTimeout(function () {
      if (tf !== me) { return; }
      if (tf.rek && !togri) { tfStop(); oyHol("scr-trans", "tf", ""); $("tf-stage").classList.add("hidden"); rekEnd("trans", tf.ok, $("tf-res")); return; }
      tf.i++;
      if (tf.i >= tf.savol.length) { tfEnd(); return; }
      tfStep();
    }, tf.bell ? 500 : togri ? 1000 : tf.rek ? 1700 : 3200);
  }
  // Xatodan keyin: afsun yuqoridagi buyumni aslida qanday o'zgartirgani («Afsun: buyum kattalashdi va burildi»)
  function tfFarqMatn(q) {
    var z = tfFarq(q), b = { uz: "Afsun: ", ru: "Заклинание: ", en: "The spell: " }[lang] || "Afsun: ";
    return z ? b + z + "." : "";
  }
  function tfEnd() {
    var x = drX(), me = tf, daraja = tf.n, box = $("tf-res"), jami = tf.savol.length;
    tfStop();
    oyHol("scr-trans", "tf", ""); $("tf-stage").classList.add("hidden");
    if (tf.rek) { rekEnd("trans", tf.ok, box); return; }
    if (tf.bell) { blFinish(box); return; }
    var s = Math.round(100 * tf.ok / jami), baho = s >= 90 ? 5 : s >= 78 ? 4 : s >= 60 ? 3 : s >= 40 ? 2 : 1;
    var sc = { baho: baho, izoh: x.tfStat(tf.ok, jami) }, otdi = baho >= 3;
    var show = function (yangi) {
      if (tf !== me) { return; }
      drNatija({ fan: "trans", box: box, daraja: daraja, sc: sc, gap: x.tfB[sc.baho - 1], otdi: otdi, yangi: yangi,
                 qayta: function () { tfOpen(false, daraja); }, tozala: function () { tf = null; } });
    };
    if (otdi) { drBahoSave("trans", daraja, baho); drDone("trans", daraja, show); } else { show(null); }
  }

  /* ================= QOBILIYATLAR: har fan boshqa qobiliyatni mashq qildiradi (egasi, 2026-10-08) =================
     «Brain games»dagi kabi: odam qaysi sohasi kuchli, qaysisi ustida ishlash kerakligini ko'radi. Daraja (0-100) =
     70% o'tilgan darslar ulushi + 30% shu darslardagi o'rtacha baho (baho shu qurilmada - DR_BAHO_K; bahosi yo'q fanda
     faqat darslar). Xotira ikki fandan (Damlamalar, Maxluqlar) o'rtacha. Yangi fan qo'shilsa QOB ga yozing. */
  var QOB = [
    { id: "bilim", fan: ["tarix"], nom: ["Bilim", "Знания", "Knowledge"] },
    { id: "aniqlik", fan: ["afsun"], nom: ["Qo'l aniqligi", "Точность руки", "Precision"] },
    { id: "xotira", fan: ["iksir", "maxluq"], nom: ["Xotira", "Память", "Memory"] },
    { id: "tezlik", fan: ["himoya"], nom: ["Tezlik", "Скорость", "Speed"] },
    { id: "koord", fan: ["uchish"], nom: ["Koordinatsiya", "Координация", "Coordination"] },
    { id: "fazo", fan: ["astro"], nom: ["Fazoviy tasavvur", "Пространство", "Spatial sense"] },
    { id: "diqqat", fan: ["osimlik"], nom: ["Diqqat", "Внимание", "Attention"] },
    { id: "mantiq", fan: ["trans"], nom: ["Mantiq", "Логика", "Logic"] }
  ];
  function qobFanBall(fan) {
    var st = drData && drData[fan];
    if (!st || !st.total) { return 0; }
    var ul = Math.min(1, st.level / st.total), jam = 0, son = 0, b;
    if (st.gn) { jam = st.gs; son = st.gn; }                        // server (boshqalar ham shuni ko'radi)
    else if (DR_BAHO_K[fan]) { for (var k = 1; k <= st.level; k++) { b = drBahoGet(fan, k); if (b) { jam += b; son++; } } }
    return Math.round(100 * (0.7 * ul + 0.3 * (son ? ul * (jam / son - 1) / 4 : ul)));
  }
  function qobBall(q) { var j = 0; q.fan.forEach(function (f) { j += qobFanBall(f); }); return Math.round(j / q.fan.length); }
  /* Darslar hali kelmagan bo'lsa sonlar o'rnida kutish ko'rinishi (soxta 0 emas), kelgach o'zi chiziladi; 12 s da kelmasa - qayta urinish */
  var qobTm = 0, qobXato = false;
  function qobKut() {
    clearInterval(qobTm);
    if (drData) { return; }
    var t0 = Date.now();
    drLoad();
    qobTm = setInterval(function () {
      var ochiq = !$("scr-qob").classList.contains("hidden");
      if (ochiq && !drData && Date.now() - t0 < 12000) { return; }
      clearInterval(qobTm);
      qobXato = ochiq && !drData;
      if (ochiq) { qobRender(); }
    }, 250);
  }
  function qobOpen() {
    try { pmHide(); } catch (e) {}
    qobXato = false;
    drShowGame("scr-qob");
    qobRender();
    qobKut();
  }
  function qobRender() {
    var x = drX(), li = lang === "ru" ? 1 : lang === "en" ? 2 : 0, N = QOB.length, i, a, nuq = "", tur = "", yoz = "", eng = null, bor = !!drData;
    var ball = QOB.map(qobBall), nqt = "";
    $("qo-kick").textContent = x.qobK;
    $("qo-ttl").textContent = x.qobT;
    $("qo-note").textContent = x.qobS;
    for (var h = 1; h <= 4; h++) {       // to'r halqalari
      var hal = "";
      for (i = 0; i < N; i++) { a = -Math.PI / 2 + i * 2 * Math.PI / N; hal += (i ? "L" : "M") + (110 + Math.cos(a) * 70 * h / 4).toFixed(1) + " " + (110 + Math.sin(a) * 70 * h / 4).toFixed(1); }
      tur += '<path class="qo-tur" d="' + hal + 'Z"/>';
    }
    for (i = 0; i < N; i++) {
      a = -Math.PI / 2 + i * 2 * Math.PI / N;
      var r = 70 * Math.max(4, ball[i]) / 100;
      nuq += (i ? "L" : "M") + (110 + Math.cos(a) * r).toFixed(1) + " " + (110 + Math.sin(a) * r).toFixed(1);
      if (bor) { nqt += '<circle class="qo-nq" cx="' + (110 + Math.cos(a) * r).toFixed(1) + '" cy="' + (110 + Math.sin(a) * r).toFixed(1) + '" r="2.6"/>'; }
      tur += '<path class="qo-oq" d="M110 110L' + (110 + Math.cos(a) * 70).toFixed(1) + " " + (110 + Math.sin(a) * 70).toFixed(1) + '"/>';
      var tx = 110 + Math.cos(a) * 90, ty = 110 + Math.sin(a) * 84;
      yoz += '<text x="' + tx.toFixed(1) + '" y="' + (ty + 3).toFixed(1) + '" text-anchor="' + (Math.abs(Math.cos(a)) < 0.3 ? "middle" : Math.cos(a) > 0 ? "start" : "end") + '">' + QOB[i].nom[li] + "</text>";
      if (eng == null || ball[i] < ball[eng]) { eng = i; }
    }
    if (!bor) { nuq = ""; }
    $("qo-radar").innerHTML = '<svg viewBox="-62 4 344 212" aria-hidden="true">' + tur + (nuq ? '<path class="qo-shakl" d="' + nuq + 'Z"/>' : "") + nqt + yoz + "</svg>";
    var box = $("qo-list");
    box.innerHTML = "";
    $("scr-qob").classList.toggle("kut", !bor);
    if (!bor) {
      $("qo-osish").classList.toggle("hidden", !qobXato);
      if (qobXato) {
        var iz = NSH_IZ[lang] || NSH_IZ.uz;
        $("qo-zaif").textContent = { uz: "Darslar holati yuklanmadi. Internetni tekshiring.", ru: "Данные об уроках не загрузились. Проверьте интернет.", en: "Lesson data didn't load. Check your connection." }[lang];
        $("qo-go").textContent = iz.qayta;
        $("qo-go").onclick = function () { qobXato = false; drAt = 0; qobRender(); qobKut(); };
      }
    }
    // Har qator - fanning rasmi, sohaning nomi, darajasi; bosilsa shu fan sahifasi
    QOB.forEach(function (q, j) {
      var row = drEl("button", "qo-row"), fanlar = q.fan.map(function (f) { return drFan(f).nom[lang]; }).join(" · ");
      row.type = "button";
      var rs = document.createElement("img");
      rs.alt = ""; rs.src = IMG_DIR + "dars/" + q.fan[0] + ".webp";
      row.appendChild(rs);
      var t = drEl("span", "qo-tx");
      t.appendChild(drEl("b", "", q.nom[li]));
      t.appendChild(drEl("small", "", fanlar));
      var bar = drEl("span", "qo-bar"), bi = drEl("i");
      bi.style.width = (bor ? ball[j] : 0) + "%";
      bar.appendChild(bi);
      t.appendChild(bar);
      row.appendChild(t);
      var sn = drEl("span", "qo-n", bor ? String(ball[j]) : "—");
      if (bor) { sn.appendChild(drEl("small", "", x.qobUn[ball[j] >= 90 ? 4 : ball[j] >= 65 ? 3 : ball[j] >= 35 ? 2 : ball[j] >= 10 ? 1 : 0])); }
      row.appendChild(sn);
      row.addEventListener("click", function () { xrKel = "qob"; fanOpen(q.fan[0]); });
      box.appendChild(row);
    });
    if (bor) {
      var zf = QOB[eng], zfan = zf.fan.slice().sort(function (p, q2) { return qobFanBall(p) - qobFanBall(q2); })[0];
      $("qo-osish").classList.remove("hidden");
      $("qo-zaif").textContent = x.qobZaif(zf.nom[li]);
      $("qo-go").textContent = x.qobGo(drFan(zfan).nom[lang]);
      $("qo-go").onclick = function () { xrKel = "qob"; fanOpen(zfan); };
    }
    $("qo-esl").textContent = x.qobEsl;
  }

  function drSetup() {
    $("dr-back").addEventListener("click", function () { $("scr-dars").classList.add("hidden"); drQayt = false; try { openHub(); } catch (e) {} });
    $("af-back").addEventListener("click", function () { var b = af && af.bell; af = null; blAbort(); if (b) { blOpen("afsun"); } else if (rekFan) { rekQayt(); } else { fanOpen("afsun"); } });
    $("ik-back").addEventListener("click", function () { var b = ik && ik.bell; ikStop(); ik = null; blAbort(); if (b) { blOpen("iksir"); } else if (rekFan) { rekQayt(); } else { fanOpen("iksir"); } });
    $("hm-back").addEventListener("click", function () { var b = hm && hm.bell; hmStop(); hm = null; blAbort(); if (b) { blOpen("himoya"); } else if (rekFan) { rekQayt(); } else { fanOpen("himoya"); } });
    $("hm-go").addEventListener("click", function () { if (hm) { hmGo(); } });
    $("uc-back").addEventListener("click", function () { var b = uch && uch.bell, pg0 = uch && uch.poyga; uchStop(); uch = null;
      if (pg0) { try { pg0.ortga(); } catch (e) {} return; }
      blAbort(); if (b) { blOpen("uchish"); } else if (rekFan) { rekQayt(); } else { fanOpen("uchish"); } });
    $("uc-go").addEventListener("click", function () { if (uch) { uchGo(); } });
    $("mx-back").addEventListener("click", function () { var b = mx && mx.bell; mxStop(); mx = null; blAbort(); if (b) { blOpen("maxluq"); } else if (rekFan) { rekQayt(); } else { fanOpen("maxluq"); } });
    $("mx-go").addEventListener("click", function () { if (mx) { mxGo(); } });
    $("qr-back").addEventListener("click", function () { if (qrKel === "hub") { qrKel = "fan"; $("scr-qoriq").classList.add("hidden"); openHub(); } else { fanOpen("maxluq"); } });
    $("yl-back").addEventListener("click", function () { var b = yl && yl.bell; ylStop(); yl = null; blAbort(); if (b) { blOpen("astro"); } else if (rekFan) { rekQayt(); } else { fanOpen("astro"); } });
    $("yl-go").addEventListener("click", function () { if (yl) { ylGo(); } });
    $("os-back").addEventListener("click", function () { var b = os && os.bell; osStop(); os = null; blAbort(); if (b) { blOpen("osimlik"); } else if (rekFan) { rekQayt(); } else { fanOpen("osimlik"); } });
    $("os-go").addEventListener("click", function () { if (os) { osGo(); } });
    $("tf-back").addEventListener("click", function () { var b = tf && tf.bell; tfStop(); tf = null; blAbort(); if (b) { blOpen("trans"); } else if (rekFan) { rekQayt(); } else { fanOpen("trans"); } });
    $("tf-go").addEventListener("click", function () { if (tf) { tfGo(); } });
    $("tf-qanday").addEventListener("click", function () { if (tf) { try { window.localStorage.removeItem(tfYqKalit(tf.n)); } catch (e) {} tfGo(); } });
    $("qo-back").addEventListener("click", function () { if (qobKel === "pm") { qobKel = "dars"; $("scr-qob").classList.add("hidden"); pmOpen(); } else { drOpen(); } });
    $("dr-qob").addEventListener("click", function () { qobKel = "dars"; qobOpen(); });
    $("rk-back").addEventListener("click", function () { if (rekKel === "fan" && rekSahifa) { fanOpen(rekSahifa); } else { blHomeOpen("rek"); } });
    $("rk-go").addEventListener("click", function () { if (rekSahifa) { rekBosh(rekSahifa); } });
    $("fn-qr").addEventListener("click", function () { if (fanId === "osimlik") { isKel = "fan"; isOpen(); } else { qrKel = "fan"; qrOpen(); } });
    var uc = $("uc-canvas"), ucYur = function (ev) {
      if (!uch || uch.over) { return; }
      var r = uc.getBoundingClientRect(), W = uch.w * 0.84;
      uch.tx = Math.max(0.05, Math.min(0.95, (ev.clientX - r.left - (uch.w - W) / 2) / W));
      if (uch.yoriq) { yqHodisa("uchish"); }
      try { ev.preventDefault(); } catch (e) {}
    };
    // Barmoq maydonning ostida (professor gapi ustida) tursa ham supurgi boshqariladi - bosh barmoq uchuvchini to'smaydi
    var ucS = $("uc-stage");
    if (window.PointerEvent) { ucS.addEventListener("pointerdown", ucYur); ucS.addEventListener("pointermove", ucYur); }
    else {
      var ucT = function (ev) { var t = ev.touches && ev.touches[0]; if (t) { ucYur({ clientX: t.clientX, preventDefault: function () { ev.preventDefault(); } }); } };
      ucS.addEventListener("touchstart", ucT, { passive: false }); ucS.addEventListener("touchmove", ucT, { passive: false });
    }
    $("tr-back").addEventListener("click", function () { var b = tr && tr.bell; tr = null; blAbort(); if (b) { blOpen("tarix"); } else if (rekFan) { rekQayt(); } else { fanOpen("tarix"); } });
    $("bl-back").addEventListener("click", function () {
      blAbort();
      try { if (sqBack()) { $("scr-bell").classList.add("hidden"); return; } } catch (e) {}     // Shokolad qurbaqa topshirig'idan kelingan
      if (blKel === "fan" && blFan) { fanOpen(blFan); } else { blHomeOpen("bell"); }
    });
    $("blh-back").addEventListener("click", function () { $("scr-blh").classList.add("hidden"); blQayt = false; try { openHub(); } catch (e) {} });
    $("fn-back").addEventListener("click", function () { drOpen(); });
    $("bl-go").addEventListener("click", blStart);
    $("ik-go").addEventListener("click", function () { if (ik) { ik.msg = ""; ikStart(); } });
    $("af-show").addEventListener("click", function () { if (af && !af.done) { af.show = true; af.used = true; af.trail = []; afPaint(); } });
    var c = $("af-canvas");
    if (window.PointerEvent) {
      c.addEventListener("pointerdown", afDown);
      c.addEventListener("pointermove", afMove);
      c.addEventListener("pointerup", afUp);
      c.addEventListener("pointercancel", afUp);
      c.addEventListener("pointerleave", afUp);
    } else {
      var tch = function (fn) { return function (ev) { var t = ev.changedTouches && ev.changedTouches[0]; if (t) { fn({ clientX: t.clientX, clientY: t.clientY, preventDefault: function () { ev.preventDefault(); } }); } }; };
      c.addEventListener("touchstart", tch(afDown), { passive: false });
      c.addEventListener("touchmove", tch(afMove), { passive: false });
      c.addEventListener("touchend", function () { afUp(); });
    }
    window.addEventListener("resize", function () { if (af && !$("scr-afsun").classList.contains("hidden")) { af.trail = []; afSize(); afPaint(); } });
  }

  drSetup();
