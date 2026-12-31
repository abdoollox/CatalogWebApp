/* Boyo'g'li pochtasi - ilovadagi bildirishnomalar
   Ilova kodi bir necha faylga bo'lingan; hammasi BIR umumiy maydonda ishlaydi
   va index.html dagi TARTIBDA yuklanadi. Yuklanish paytida keyingi fayldagi
   narsani chaqirmang - tekshiruv: tools/tartib.js

   Xatlar serverda (CatalogBot/hppochta.py). Kutubxona va 9¾ sarlavhasidagi
   🦉 tugmasi o'qilmaganlar sonini ko'rsatadi. Bot ham eslatishi mumkin -
   buni odam shu ekrandagi tugma bilan o'zi yoqadi yoki o'chiradi.
   Bot xabaridagi "Xatni o'qish" ilovani `?owl=1` bilan ochadi. */
"use strict";
  var API_POCHTA = "https://bot.tizimshunos.uz/api/pochta";
  var owlData = null;          // {items, unread, bot}
  var owlFrom = "cat";         // pochta qaysi ekrandan ochilgani
  var owlBusy = false;
  var owlFresh = {};           // shu ochilishda yangi bo'lgan xatlar - yopilguncha muhrli turadi

  // Boyo'g'li - pochtaning belgisi. Tayyor belgi: Lucide Lab "owl" (ISC litsenziyasi, (c) Lucide Contributors).
  var OWL_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" ' +
    'stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="9" rx="8" ry="7"/>' +
    '<path d="M12 9a4 4 0 1 1 8 0v12h-4C9.4 21 4 15.6 4 9a4 4 0 1 1 8 0v1M8 9h.01M16 9h.01"/>' +
    '<path d="M20 21a3.9 3.9 0 1 1 0-7.8m-10 6.2V22m4-1.15V22"/></svg>';

  var OWL_TX = {
    uz: {
      kick: "Xogvarts", yangi: "Yangi xatlar", oqildi: "O'qilgan", dmL: "Shaxsiy xabar", dmLN: "Shaxsiy xabar, %d ta", kubL: "Fakultetlar kubogi", yolL: "Xogvarts yo'li", xabL: "Xogvartsdan xabar", oqiB: "O'qish", hogL: "Xogvarts sehrgarlik maktabi",
      yopish: "Yopish", kUy: "%s balli", kOrin: "O'rni", kMen: "Sizning ballingiz", kNish: "Yangi nishon", kGal: "Mukofot", kGalN: "%s galleon", xatoT: "Xatlarni olib bo'lmadi", xatoS: "Internetni tekshirib, qayta urinib ko'ring.", qayta: "Qayta urinish", yukl: "Boyo'g'li yo'lda...",
      emptyT: "Hozircha xat yo'q",
      title: "Boyo'g'li pochtasi", back: "Ortga",
      empty: "Boyo'g'lilar yangi xat bilan qaytadi.",
      hogT: "Xogvartsdan maktub", hogS: "Siz Xogvarts sehrgarlik maktabiga qabul qilindingiz. Yo'l Diagon xiyobonidan boshlanadi.",
      hogNew: "Xatni ochish",
      hogOldS: "Sizni Xogvartsga chaqirgan o'sha maktub. Uni saqlab qo'ydik — do'stlaringizga ham ko'rsating.",
      hogOld: "Maktubni ochish",
      del: "Xatni o'chirish", delAsk: "Bu xat o'chirilsinmi?",
      cta: "Yo'lni davom ettirish", done: "Bajarildi", again: "Xogvarts sizni unutgani yo'q.",
      setT: "Telegram'da ham eslatilsin", setS: "Ilovaga kirmasangiz, boyo'g'li bot orqali xabar beradi",
      today: "bugun", yest: "kecha", ago: "%s kun oldin",
      dmT: "%s sizga xat yozdi", dmTN: "%s sizga %d ta xabar yozdi", dmChess: "shaxmatga chaqirdi",
      reply: "Javob yozish", seen: "O'qildi",
      cupWin: "%s kubokni oldi!", cupWinYou: "Tabriklaymiz! Fakultetingiz hafta g'olibi: %s ball.",
      cupLost: "Hafta g'olibi — %s", cupPlace: "%s %d-o'rinda: %s ball.",
      cupNone: "Hafta yakunlandi", cupNoneB: "Bu hafta g'olib aniqlanmadi.",
      cupMe: "Siz %s ball qo'shdingiz.", cupZero: "Siz bu hafta ball to'plamadingiz — yangi haftada fakultetingizga yordam bering.",
      cupBadge: "Yangi nishon: %s", cupGo: "Kubokni ko'rish", cupGal: "Mukofot: +%s galleon hamyoningizga tushdi.",
      galB: "%s ball → %s galleon", galW: "fakultet yutdi, ikki baravar → %s", galT: "eng yaxshi uchlik +%s", galJ: "Jami +%s galleon hamyoningizga tushdi.",
      houses: { gryffindor: "Grifindor", slytherin: "Slizerin", ravenclaw: "Reyvenklo", hufflepuff: "Xaffelpaff" },
      badges: { all_films: "Sakkiz qism", flawless_exam: "Benuqson imtihon", perfect_week: "Mukammal hafta", streak_7: "Yetti kun ketma-ket" },
      steps: {
        alley: ["Gringotts sizni kutmoqda", "Xogvartsga yo'l sehrgarlar bankidan boshlanadi: goblin kalitingizni ko'zdan kechirmoqchi."],
        gringotts: ["Gringotts eshiklari ochiq", "Xogvarts sizga ajratgan galleonlar bankda kutib turibdi."],
        wand: ["Olivander tayoqchangizni kutyapti", "Tayoqchani sehrgar emas, tayoqcha sehrgarni tanlaydi."],
        ticket: ["Xagrid 9¾ platformada kutmoqda", "Biletingiz Xagridning qo'lida - Kings Kross vokzalida, g'isht ustun yonida."],
        train: ["Xogvarts ekspressi jo'nashga tayyor", "9¾ platformada poyezd sizsiz ketmaydi."],
        sortst: ["Katta zalda Saralovchi qalpoq kutmoqda", "Bir qadam qoldi - qaysi fakultetga tushasiz?"],
        house: ["Saralovchi qalpoq hali qaror qilmadi", "Savollarni oxirigacha javob bering - fakultetingiz e'lon qilinadi."]
      }
    },
    ru: {
      kick: "Хогвартс", yangi: "Новые письма", oqildi: "Прочитанные", dmL: "Личное сообщение", dmLN: "Личные, %d", kubL: "Кубок факультетов", yolL: "Путь в Хогвартс", xabL: "Сообщение из Хогвартса", oqiB: "Прочитать", hogL: "Школа чародейства Хогвартс",
      yopish: "Закрыть", kUy: "Очки: %s", kOrin: "Место", kMen: "Ваши очки", kNish: "Новый значок", kGal: "Награда", kGalN: "%s галлеонов", xatoT: "Не удалось получить письма", xatoS: "Проверьте интернет и попробуйте ещё раз.", qayta: "Повторить", yukl: "Сова уже в пути...",
      emptyT: "Писем пока нет",
      title: "Совиная почта", back: "Назад",
      empty: "Совы вернутся с новыми.",
      hogT: "Письмо из Хогвартса", hogS: "Вы приняты в Школу чародейства и волшебства Хогвартс. Путь начинается в Косом переулке.",
      hogNew: "Открыть письмо",
      hogOldS: "То самое письмо, которое позвало вас в Хогвартс. Мы его сохранили — покажите друзьям.",
      hogOld: "Открыть письмо",
      del: "Удалить письмо", delAsk: "Удалить это письмо?",
      cta: "Продолжить путь", done: "Выполнено", again: "Хогвартс вас не забыл.",
      setT: "Напоминать и в Telegram", setS: "Если вы не заходите в приложение, сова напишет через бота",
      today: "сегодня", yest: "вчера", ago: "%s дн. назад",
      dmT: "%s написал(а) вам", dmTN: "%s написал(а) вам %d сообщ.", dmChess: "вызывает на дуэль",
      reply: "Ответить", seen: "Прочитано",
      cupWin: "%s забирает кубок!", cupWinYou: "Поздравляем! Ваш факультет - победитель недели: %s очков.",
      cupLost: "Победитель недели — %s", cupPlace: "%s на %d-м месте: %s очков.",
      cupNone: "Неделя завершена", cupNoneB: "На этой неделе победитель не определён.",
      cupMe: "Вы принесли %s очков.", cupZero: "На этой неделе у вас нет очков — помогите факультету в новой неделе.",
      cupBadge: "Новый значок: %s", cupGo: "Открыть кубок", cupGal: "Награда: +%s галлеонов в ваш кошелёк.",
      galB: "%s очков → %s галл.", galW: "факультет победил, вдвое → %s", galT: "тройка лучших +%s", galJ: "Всего +%s галлеонов в ваш кошелёк.",
      houses: { gryffindor: "Гриффиндор", slytherin: "Слизерин", ravenclaw: "Когтевран", hufflepuff: "Пуффендуй" },
      badges: { all_films: "Восемь частей", flawless_exam: "Безупречный экзамен", perfect_week: "Идеальная неделя", streak_7: "Семь дней подряд" },
      steps: {
        alley: ["Гринготтс ждёт вас", "Путь в Хогвартс начинается с банка волшебников: гоблин хочет осмотреть ваш ключ."],
        gringotts: ["Двери Гринготтса открыты", "Галлеоны, которые выделил вам Хогвартс, ждут вас в банке."],
        wand: ["Олливандер ждёт вас", "Не волшебник выбирает палочку, а палочка - волшебника."],
        ticket: ["Хагрид ждёт на платформе 9¾", "Ваш билет у Хагрида - на вокзале Кингс-Кросс, у кирпичной колонны."],
        train: ["Хогвартс-экспресс готов к отправлению", "На платформе 9¾ поезд без вас не уйдёт."],
        sortst: ["Распределяющая шляпа ждёт в Большом зале", "Остался один шаг - на какой факультет вы попадёте?"],
        house: ["Шляпа ещё не приняла решение", "Ответьте на вопросы до конца - и факультет будет объявлен."]
      }
    },
    en: {
      kick: "Hogwarts", yangi: "New letters", oqildi: "Read", dmL: "Private message", dmLN: "%d private messages", kubL: "House Cup", yolL: "Road to Hogwarts", xabL: "News from Hogwarts", oqiB: "Read", hogL: "Hogwarts School of Witchcraft",
      yopish: "Close", kUy: "%s points", kOrin: "Place", kMen: "Your points", kNish: "New badge", kGal: "Reward", kGalN: "%s Galleons", xatoT: "Couldn't fetch your letters", xatoS: "Check your internet and try again.", qayta: "Try again", yukl: "The owl is on its way...",
      emptyT: "No letters yet",
      title: "Owl Post", back: "Back",
      empty: "The owls will be back with new ones.",
      hogT: "A letter from Hogwarts", hogS: "You have been accepted to Hogwarts School of Witchcraft and Wizardry. The journey starts in Diagon Alley.",
      hogNew: "Open the letter",
      hogOldS: "The very letter that called you to Hogwarts. We kept it for you — show it to your friends.",
      hogOld: "Open the letter",
      del: "Delete the letter", delAsk: "Delete this letter?",
      cta: "Continue the journey", done: "Done", again: "Hogwarts hasn't forgotten you.",
      setT: "Also remind me in Telegram", setS: "If you don't open the app, an owl will write through the bot",
      today: "today", yest: "yesterday", ago: "%s days ago",
      dmT: "%s wrote to you", dmTN: "%s sent you %d messages", dmChess: "challenges you to chess",
      reply: "Reply", seen: "Read",
      cupWin: "%s takes the Cup!", cupWinYou: "Congratulations! Your house won the week: %s points.",
      cupLost: "House of the week — %s", cupPlace: "%s is in place %d: %s points.",
      cupNone: "The week is over", cupNoneB: "No winner this week.",
      cupMe: "You earned %s points.", cupZero: "You earned no points this week — help your house in the new one.",
      cupBadge: "New badge: %s", cupGo: "Open the Cup", cupGal: "Reward: +%s Galleons added to your wallet.",
      galB: "%s points → %s Galleons", galW: "your house won, doubled → %s", galT: "top three +%s", galJ: "In total +%s Galleons added to your wallet.",
      houses: { gryffindor: "Gryffindor", slytherin: "Slytherin", ravenclaw: "Ravenclaw", hufflepuff: "Hufflepuff" },
      badges: { all_films: "All eight parts", flawless_exam: "Flawless exam", perfect_week: "Perfect week", streak_7: "Seven days in a row" },
      steps: {
        alley: ["Gringotts is waiting", "The road to Hogwarts starts at the wizarding bank: a goblin wants to examine your key."],
        gringotts: ["Gringotts doors are open", "The galleons Hogwarts set aside for you are waiting at the bank."],
        wand: ["Ollivander is waiting for you", "The wand chooses the wizard, not the other way round."],
        ticket: ["Hagrid is waiting at Platform 9¾", "Hagrid has your ticket - at King's Cross, by the brick pillar."],
        train: ["The Hogwarts Express is ready to leave", "On Platform 9¾ the train won't leave without you."],
        sortst: ["The Sorting Hat is waiting in the Great Hall", "One step left - which house will you join?"],
        house: ["The Sorting Hat hasn't decided yet", "Answer the questions to the end and your house will be announced."]
      }
    }
  };

  function owlTx() { return OWL_TX[lang] || OWL_TX.uz; }

  function owlSon(n) { return String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0"); }

  // Kubok xati: bot ham xuddi shu qoida bilan yozadi (hppochta.kubok_matni)
  // Galleon qanday hisoblangani (hppochta._gal_qator bilan bir xil; eski xatlarda hisob yo'q - qisqa qator)
  function owlGalQator(t, d) {
    if (d.gb == null) { return t.cupGal.replace("%s", owlSon(d.gal)); }
    var q = [t.galB.replace("%s", owlSon(d.gbl != null ? d.gbl : d.ball)).replace("%s", owlSon(d.gb))];
    if (d.gw) { q.push(t.galW.replace("%s", owlSon(d.gb * 2))); }
    if (d.gt) { q.push(t.galT.replace("%s", owlSon(d.gt))); }
    return q.join(", ");
  }
  function owlCupText(d) {
    var t = owlTx(), uy = t.houses[d.uy] || d.uy || "", sar, q;
    if (!d.g) { sar = t.cupNone; q = [t.cupNoneB]; }
    else if (d.g === d.uy) { sar = t.cupWin.replace("%s", uy); q = [t.cupWinYou.replace("%s", owlSon(d.uy_ball))]; }
    else {
      sar = t.cupLost.replace("%s", t.houses[d.g] || d.g);
      q = [t.cupPlace.replace("%s", uy).replace("%d", d.orin || 0).replace("%s", owlSon(d.uy_ball))];
    }
    q.push(d.ball ? t.cupMe.replace("%s", owlSon(d.ball)) : t.cupZero);
    return [sar, q.join(" ")];
  }

  function owlLocal() {
    return !chatInitData() && (window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1" || window.location.protocol === "file:");
  }

  // Mahalliy sinov uchun namuna xatlar (jonli Telegram'da ishlatilmaydi)
  function owlDemo(action, body) {
    var key = "hp_owl_demo", d = null;
    try { d = JSON.parse(window.localStorage.getItem(key) || "null"); } catch (e) {}
    if (!d) {
      var t = Date.now();
      d = { bot: true, items: [
        { id: 5, tur: "kubok", n: 1, t: new Date(t - 60e3).toISOString(), read: false, done: false,
          cup: { s: 7, g: "slytherin", uy: "gryffindor", orin: 2, uy_ball: 1240, ball: 45, nish: ["streak_7"] } },
        { id: 4, tur: "dm", n: 2, from: 7100000037, name: "Hermiona", text: "Ertaga shaxmatda revansh?",
          t: new Date(t - 120e3).toISOString(), read: false, done: false },
        { id: 3, tur: "xabar", n: 1, t: new Date(t - 600e3).toISOString(), read: false, done: false,
          title: "Grifindor, bu hafta kubokda oldindasiz!", text: "Yakshanbagacha 120 ball farq.\nSlizerin yaqinlashyapti - bo'sh kelmang." },
        { id: 2, tur: "onb", qadam: "wand", n: 2, t: new Date(t - 3600e3).toISOString(), read: false, done: false },
        { id: 1, tur: "onb", qadam: "alley", n: 1, t: new Date(t - 3 * 864e5).toISOString(), read: true, done: true }
      ] };
    }
    if (action === "read") { d.items.forEach(function (x) { x.read = true; }); }
    if (action === "delete") { d.items = d.items.filter(function (x) { return (body.ids || []).indexOf(x.id) < 0; }); }
    if (action === "bot") { d.bot = !!body.on; }
    try { window.localStorage.setItem(key, JSON.stringify(d)); } catch (e) {}
    d.unread = d.items.filter(function (x) { return !x.read; }).length;
    return d;
  }

  var owlVaqt = 0;      // ro'yxat oxirgi marta qachon olingan
  function owlApi(action, extra, done) {
    var body = { action: action };
    if (extra) { for (var k in extra) { body[k] = extra[k]; } }
    if (owlLocal()) {
      var res = owlDemo(action, body);
      setTimeout(function () { owlSet(res); done && done(res); }, 40);
      return;
    }
    var d = chatInitData();
    if (!d || !window.fetch) { done && done(null); return; }
    hpPost(API_POCHTA, body).then(function (r) { return r.json(); })
      .then(function (res) {
        if (res && res.ok) { owlSet(res); }
        if (res && res.ok && (action === "list" || action === "came")) { owlVaqt = Date.now(); }
        done && done(res);
      })["catch"](function () { done && done(null); });
  }

  function owlSet(res) {
    try { gztLoad(); } catch (e) {}
    owlData = { items: res.items || [], unread: res.unread || 0, bot: res.bot !== false };
    owlBadge();
    if (owlVisible()) { owlRender(); }
  }

  function owlVisible() { var el = $("scr-owl"); return !!el && !el.classList.contains("hidden"); }

  // Saralangan odamning esdalik maktubi (owlHogOld) hali ko'rilmagan bo'lsa - u ham o'qilmagan xat.
  // Faqat shu qurilmada eslab qolinadi.
  var owlEsdFresh = false;
  function owlEsdYangi() {
    try {
      return false;      // esdalik maktub pochtada turadi, lekin o'qilmagan xat hisoblanmaydi (egasi, 2026-10-11)
    } catch (e) { return false; }
  }

  var OWL_DEL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" ' +
    'stroke-linejoin="round" aria-hidden="true"><path d="M4.5 7h15M9.5 7V4.8h5V7M6.5 7l.8 12.2h9.4L17.5 7M10 10.5v5.5M14 10.5v5.5"/></svg>';

  // Xatni o'chirish (serverdagi xatlar). Xogvarts maktubida va gazetada bu tugma yo'q - ular o'chirilmaydi.
  function owlDelBtn(x, qator, keyin) {
    var t = owlTx(), b = owlEl("button", "ox-del");
    b.type = "button";
    b.innerHTML = OWL_DEL;
    b.setAttribute("aria-label", t.del);
    b.title = t.del;
    b.addEventListener("click", function () {
      testAsk(t.delAsk, function () {
        if (qator) { qator.classList.add("ketdi"); }
        keyin && keyin();
        delete owlFresh[x.id];
        owlApi("delete", { ids: [x.id] }, function (res) { if (!res || !res.ok) { if (qator) { qator.classList.remove("ketdi"); } if (!owlLocal()) { showToast(t.xatoT, "err"); } } });
      });
    });
    return b;
  }

  // Ikkala tugmadagi qizil son
  function owlBadge() {
    var n0 = owlData ? owlData.unread : 0, hog = owlHog();
    ["owl-cat", "hub-owl"].forEach(function (id) {
      var b = $(id);
      if (!b) { return; }
      // Xogvarts maktubi ochilmagan bo'lsa - u ham o'qilmagan xat (faqat kutubxonadagi belgida)
      // Hali film olmagan odamda maktub belgisi ham chiqmaydi (maktub pochta ichida turadi)
      var n = n0 + (id === "owl-cat" && hog === "new" && filmOlgan() ? 1 : 0) + (owlEsdYangi() ? 1 : 0) + (gztYangi() ? 1 : 0);
      b.classList.toggle("owl-yol", id === "owl-cat" && hog === "letter");
      var dot = b.querySelector(".owl-n");
      // Ilova ishga tushayotganda (owlInit hali belgini chizmagan) - o'tkazib yuboramiz.
      // Ilgari shu yerda xato chiqib, ishga tushirish to'xtardi va kubok umuman yuklanmasdi.
      if (!dot) { return; }
      dot.textContent = n > 9 ? "9+" : String(n);
      dot.classList.toggle("hidden", !n);
      b.classList.toggle("owl-yangi", n > 0);
      b.setAttribute("aria-label", owlTx().title + (n ? " (" + n + ")" : ""));
    });
  }

  function owlWhen(iso) {
    var t = owlTx(), d = new Date(iso);
    if (isNaN(d)) { return ""; }
    var hm = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    var bugun = new Date(); bugun.setHours(0, 0, 0, 0);
    var kun = Math.floor((bugun - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5);
    if (kun <= 0) { return t.today + ", " + hm; }
    if (kun === 1) { return t.yest + ", " + hm; }
    return t.ago.replace("%s", kun);
  }

  function owlEl(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) { el.className = cls; }
    if (text != null) { el.textContent = text; }
    return el;
  }

  // Saralanmagan, bilet olmagan odam: Xogvarts maktubi 9¾ tugmasida emas, shu pochtada turadi.
  // "new" - hali ochilmagan, "letter" - ochgan, yo'lda; null - maktub kerak emas.
  function owlHog() {
    var st = letterStage();
    return st === "world" ? null : st;
  }

  // --- XAT QATORI: belgisi (kimdan), sarlavha, qisqa matn. Butun qator bosiladi.
  function owlRasm(src, cls) {
    var e = owlEl("span", "ox-b " + (cls || "")), im = document.createElement("img");
    im.src = IMG_DIR + src; im.alt = ""; im.loading = "lazy";
    e.appendChild(im);
    return e;
  }
  function owlSvgBelgi(svg, cls) { var e = owlEl("span", "ox-b " + cls); e.innerHTML = svg; return e; }
  // o: {belgi, kim, vaqt, sar, matn, yangi, amal (yangi xatdagi so'z), bajarildi, cls, och, x (o'chirish uchun)}
  function owlQator(o) {
    var q = owlEl("div", "ox-q" + (o.yangi ? " yangi" : "") + (o.cls ? " " + o.cls : "")), b = owlEl("button", "ox-m");
    b.type = "button";
    b.appendChild(o.belgi);
    var tx = owlEl("span", "ox-t"), ust = owlEl("span", "ox-u");
    ust.appendChild(owlEl("span", "ox-k", o.kim));
    if (o.vaqt) { ust.appendChild(owlEl("span", "ox-v", o.vaqt)); }
    tx.appendChild(ust);
    tx.appendChild(owlEl("b", "ox-s", o.sar));
    if (o.matn) { tx.appendChild(owlEl("span", "ox-p", o.matn)); }
    if (o.bajarildi) {
      var ok = owlEl("span", "ox-ok"); ok.innerHTML = CHAT_SVG.check;
      ok.appendChild(document.createTextNode(o.bajarildi));
      tx.appendChild(ok);
    } else if (o.amal) { tx.appendChild(owlEl("span", "ox-a", o.amal)); }
    b.appendChild(tx);
    b.addEventListener("click", o.och);
    q.appendChild(b);
    if (o.x) { q.appendChild(owlDelBtn(o.x, q)); }
    return q;
  }

  // Muhr bosilgan Xogvarts maktubi: ochilmagan bo'lsa ekranning asosiy ishi shu
  var OWL_MUHR = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="11" width="38" height="27" rx="3" fill="#e9e2cf"/><path d="M5 14l19 14L43 14" fill="none" stroke="#a99c7c" stroke-width="1.6"/><path d="M6 37l13-12M42 37 29 25" stroke="#c9bfa4" stroke-width="1.4"/><circle cx="24" cy="27" r="7" fill="#9e2a24"/><path d="M21.500 23.500v7M26.500 23.500v7M21.500 27h5" stroke="#f0b8a8" stroke-width="1.5" stroke-linecap="round"/></svg>';
  function owlHogCard(t) {
    var hog = owlHog();
    if (!hog || owlFrom === "hub") { return null; }
    var c = owlEl("div", "ox-hog"), r = owlEl("div", "ox-hog-r");
    r.style.backgroundImage = "url(\"" + IMG_DIR + "sahna/hovli.webp\")";
    c.appendChild(r);
    c.appendChild(owlQator({ belgi: owlSvgBelgi(OWL_MUHR, "muhr"), kim: t.hogL, sar: t.hogT, matn: t.hogS, yangi: hog === "new", och: owlGoJourney }));
    var b = owlEl("button", "owl-cta", hog === "new" ? t.hogNew : t.cta);
    b.type = "button";
    b.addEventListener("click", owlGoJourney);
    c.appendChild(b);
    return c;
  }

  // Fakultetga tushgan odamda ham maktub pochtada turadi - esdalik, ochib ulashsa bo'ladi
  // (egasi so'radi, 2026-10-03). Eng birinchi xat bo'lgani uchun ro'yxat oxirida.
  // 2026-10-11 (egasi): karta pochtada TURADI, lekin O'QILMAGAN xat bo'lib ko'rinmaydi.
  function owlHogOld(t) {
    if (owlHog() || !hasHouse()) { return null; }
    return owlQator({ belgi: owlSvgBelgi(OWL_MUHR, "muhr"), kim: t.hogL, sar: t.hogT, matn: t.hogOldS, och: function () { openLetter(true); } });
  }

  // Yo'l eslatmasi: o'sha joyning rasmi
  var OWL_YOL = { alley: "yol/tik/gr1.webp", gringotts: "yol/tik/gr2.webp", wand: "yol/tik/ol1.webp", ticket: "yol/tik/pl1.webp", train: "yol/tik/pl2.webp", sortst: "yol/tik/gz1.webp", house: "yol/tik/gz2.webp" };

  // Serverdagi bitta xat -> qator (ilova bilmaydigan tur - null)
  function owlXat(x, t) {
    var yangi = !x.read || !!owlFresh[x.id], o = { x: x, yangi: yangi, vaqt: owlWhen(x.t) }, st;
    if (x.tur === "foks") {                         // Direktor xonasi - xatni Foks olib keldi
      if (!x.foks) { return null; }
      var ft = null; try { ft = goyT(); } catch (e) {}
      o.belgi = owlSvgBelgi(FOKS_SVG, "foks"); o.cls = "foks-q"; o.kim = ft ? ft.foksNom : "Foks";
      o.sar = "\u00ab" + (x.foks.nom || "") + "\u00bb";
      o.matn = x.foks.javob || (ft && ft.h[x.foks.holat] ? goyH(ft, x.foks, x.foks.holat) : "");
      o.amal = yangi ? t.oqiB : ""; o.och = function () { owlFoks(x); };
    } else if (x.tur === "kubok" && x.cup) {
      st = owlCupText(x.cup);
      o.belgi = owlRasm("kubok/kubok-shaffof.webp", "kub"); o.kim = t.kubL; o.sar = st[0]; o.matn = st[1];
      o.amal = yangi ? t.oqiB : ""; o.och = function () { owlKubok(x); };
    } else if (x.tur === "dm" && x.from) {
      var kim = { name: x.name || "Sehrgar", house: (chatPeers[x.from] || {}).house };
      o.belgi = chatAv(kim, true, "orta ox-b"); o.kim = x.n > 1 ? t.dmLN.replace("%d", x.n) : t.dmL; o.sar = kim.name;
      o.matn = /^\u265f/.test(x.text || "") ? t.dmChess : (x.text || "");
      o.amal = yangi && !x.done ? t.reply : ""; o.bajarildi = yangi && x.done ? t.seen : "";
      o.och = function () { owlGoDm(x.from, x.name); };
    } else if (x.tur === "onb" && t.steps[x.qadam]) {
      st = t.steps[x.qadam];
      o.belgi = owlRasm(OWL_YOL[x.qadam] || "yol/tik/gr1.webp", "yol y-" + x.qadam); o.kim = t.yolL; o.sar = st[0]; o.matn = (x.n > 1 && !x.done ? t.again + " " : "") + st[1];
      if (x.done) { o.bajarildi = t.done; o.cls = "tugagan"; } else { o.amal = t.cta; }
      o.och = function () { if (x.done) { owlMatn(x, st, o.kim); } else { owlGoJourney(); } };
    } else if (x.tur === "xabar" && x.title) {
      o.belgi = owlSvgBelgi(OWL_SVG, "boyogli"); o.kim = t.xabL; o.sar = x.title; o.matn = x.text || "";
      o.amal = yangi && (x.text || "").length > 90 ? t.oqiB : ""; o.och = function () { owlMatn(x, [x.title, x.text || ""], t.xabL); };
    } else { return null; }
    return owlQator(o);
  }

  function owlBolim(nom, qatorlar, cls) {
    var s = owlEl("section", "ox-sek " + (cls || ""));
    if (nom) { s.appendChild(owlEl("h2", "ox-h", nom)); }
    var ro = owlEl("div", "ox-ro");
    qatorlar.forEach(function (q) { ro.appendChild(q); });
    s.appendChild(ro);
    return s;
  }

  var owlXatolik = false;
  function owlRender() {
    var t = owlTx();
    $("owl-kick").textContent = t.kick;
    $("owl-title").textContent = t.title;
    $("owl-back").setAttribute("aria-label", t.back);
    $("owl-set-t").textContent = t.setT;
    $("owl-set-s").textContent = t.setS;
    $("owl-bot").checked = !owlData || owlData.bot;
    $("owl-bot").setAttribute("aria-label", t.setT);

    var box = $("owl-list"), y = [], e = [];
    box.innerHTML = "";
    var hogC = owlHogCard(t), hogO = owlHogOld(t), gzt = gztXat();
    if (hogC) { box.appendChild(hogC); }
    if (gzt) { (gzt.classList.contains("yangi") ? y : e).push(gzt); }
    ((owlData && owlData.items) || []).forEach(function (x) {
      var q = owlXat(x, t);
      if (q) { (!x.read || owlFresh[x.id] ? y : e).push(q); }
    });
    if (hogO) { e.push(hogO); }
    if (y.length) { box.appendChild(owlBolim(t.yangi, y, "yangi")); }
    if (e.length) { box.appendChild(owlBolim(y.length ? t.oqildi : "", e)); }
    if (!owlData && !y.length && !hogC && e.length < 2) {
      // Hali kelmagan yoki kelolmadi
      var k = owlEl("div", "ox-kut" + (owlXatolik ? "" : " yo-lda"));
      k.innerHTML = OWL_SVG;
      k.appendChild(owlEl("b", "", owlXatolik ? t.xatoT : t.yukl));
      if (owlXatolik) {
        k.appendChild(owlEl("p", "", t.xatoS));
        var qb = owlEl("button", "cf-tugma", t.qayta);
        qb.type = "button";
        qb.addEventListener("click", function () { owlXatolik = false; owlRender(); owlOl(); });
        k.appendChild(qb);
      }
      box.insertBefore(k, box.firstChild);
    } else if (owlData && !y.length && !e.length && !hogC) {
      var em = owlEl("div", "ox-kut");
      em.innerHTML = OWL_SVG;
      em.appendChild(owlEl("b", "", t.emptyT));
      em.appendChild(owlEl("p", "", t.empty));
      box.appendChild(em);
    }
  }

  /* --- OCHILGAN XAT: pastdan chiqadigan oyna (to'liq matn, bitta amal, o'chirish) */
  function owlVaraq(o) {
    var t = owlTx(), v = $("owl-xat");
    if (!v) {
      v = owlEl("div", "du-info ox-oyna hidden"); v.id = "owl-xat";
      v.setAttribute("role", "dialog"); v.setAttribute("aria-modal", "true");
      v.addEventListener("click", function (ev) { if (ev.target === v) { owlVaraqYop(); } });
      document.body.appendChild(v);
      BACK_PANELS.push(["owl-xat", owlVaraqYop]);
      if (window.MutationObserver) { new MutationObserver(backQueue).observe(v, { attributes: true, attributeFilter: ["class"] }); }
    }
    v.innerHTML = "";
    var p = owlEl("div", "du-info-p ox-p-oyna " + (o.cls || "")), h = owlEl("div", "du-info-h ox-oh"), yop = owlEl("button", "");
    yop.type = "button"; yop.setAttribute("aria-label", t.yopish);
    yop.innerHTML = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 3l10 10M13 3 3 13"/></svg>';
    yop.addEventListener("click", owlVaraqYop);
    h.appendChild(o.belgi);
    var tx = owlEl("span", "ox-oh-t");
    tx.appendChild(owlEl("b", "", o.kim));
    tx.appendChild(owlEl("small", "", owlWhen(o.x.t)));
    h.appendChild(tx); h.appendChild(yop);
    p.appendChild(h);
    var ich = owlEl("div", "ox-ich");
    o.ich(ich);
    p.appendChild(ich);
    var ost = owlEl("div", "ox-ost");
    if (o.amal) {
      var b = owlEl("button", "owl-cta", o.amal[0]);
      b.type = "button";
      b.addEventListener("click", function () { owlVaraqYop(); o.amal[1](); });
      ost.appendChild(b);
    }
    ost.appendChild(owlDelBtn(o.x, null, owlVaraqYop));
    p.appendChild(ost);
    v.appendChild(p);
    v.classList.remove("hidden");
  }
  function owlVaraqYop() { var v = $("owl-xat"); if (v) { v.classList.add("hidden"); v.innerHTML = ""; } }
  function owlMatn(x, st, kim) {
    owlVaraq({ x: x, kim: kim, belgi: owlSvgBelgi(OWL_SVG, "boyogli"), ich: function (b) { b.appendChild(owlEl("h3", "ox-ot", st[0])); if (st[1]) { b.appendChild(owlEl("p", "ox-op", st[1])); } } });
  }
  // Nishon kodi -> nomi (nishonlar sahifasidagi bilan bir xil); noma'lum kod ko'rsatilmaydi
  function owlNish(k) {
    var n = (NSH_TX[lang] || NSH_TX.uz).n, x = n[k] || n[k === "top3" ? "top_3" : k];
    return x ? x[0] : owlTx().badges[k] || "";
  }
  // Hafta yakuni: kim yutdi, fakultet va o'zining ballari, nishon, galleon hisobi
  function owlKubok(x) {
    var t = owlTx(), d = x.cup, st = owlCupText(d);
    owlVaraq({ x: x, kim: t.kubL, cls: "kub-o", belgi: owlRasm("kubok/kubok-shaffof.webp", "kub"), amal: [t.cupGo, function () { owlGoCup(d.s); }], ich: function (b) {
      b.appendChild(owlEl("h3", "ox-ot", st[0]));
      b.appendChild(owlEl("p", "ox-op", st[1]));
      var r = owlEl("dl", "ox-son");
      function qator(nom, qiymat, izoh, belgi) {
        var q = owlEl("div", ""), v = owlEl("dd", "", qiymat);
        if (belgi) { v.insertBefore(belgi, v.firstChild); }
        q.appendChild(owlEl("dt", "", nom)); q.appendChild(v);
        if (izoh) { q.appendChild(owlEl("small", "", izoh)); }
        r.appendChild(q);
      }
      if (d.g) { qator(t.kUy.replace("%s", t.houses[d.uy] || ""), owlSon(d.uy_ball)); }
      if (d.ball) { qator(t.kMen, owlSon(d.ball)); }
      (d.nish || []).forEach(function (n) { var nom = owlNish(n); if (nom) { qator(t.kNish, nom); } });
      if (d.gal) { qator(t.kGal, t.kGalN.replace("%s", "+" + owlSon(d.gal)), d.gb == null ? "" : owlGalQator(t, d), owlEl("i", "pm-coin")); }
      if (r.firstChild) { b.appendChild(r); }
    } });
  }

  // Foks xati (egasi, 2026-11-05): g'oya holati o'zgardi yoki Dambldor javob yozdi. Pochtada, lekin feniks
  // ranglarida (gazeta kartasi kabi alohida ko'rinish). Matn ilova tilida - js/09-goya.js GOY_T.
  var FOKS_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.7 3.3c-4.8.2-9.4 2.4-12 6.2-1.2 1.8-1.9 3.8-2.1 5.9L4 17.9l1.2 1.2 2.4-2.5c2.1-.2 4.1-.9 5.9-2.1 3.8-2.6 6-7.2 6.2-12zM9.4 14.6l-1.5.2.2-1.5 7.5-7.5-6.2 8.8z"/></svg>';
  function owlFoks(x) {
    var g = x.foks || {}, ft = null;
    try { ft = goyT(); } catch (e) {}
    owlVaraq({ x: x, kim: ft ? ft.foksNom : "Foks", cls: "foks-o", belgi: owlSvgBelgi(FOKS_SVG, "foks"), amal: [ft ? ft.foksGo : "Foks", function () { try { goyOch(); } catch (e) {} }], ich: function (c) {
      // Bitta xatda bir nechta g'oyaga javob bo'lishi mumkin (egasi, 2026-12-29: bir odamga bitta xat) - birinchisi g ning o'zi, qolgani g.yana
      [g].concat(g.yana || []).forEach(function (b) {
        var q = owlEl("div", "foks-b");
        q.appendChild(owlEl("h3", "ox-ot", "\u00ab" + (b.nom || "") + "\u00bb"));
        if (ft && ft.h[b.holat]) { q.appendChild(owlEl("span", "goy-hl " + b.holat, goyH(ft, b, b.holat))); }
        if (b.javob) {
          var j = owlEl("div", "foks-j"), im = document.createElement("img");
          im.src = "img/dambldor/salom.webp"; im.alt = "";
          j.appendChild(im);
          var jt = owlEl("div", "");
          jt.appendChild(owlEl("b", "", ft ? ft.javob : ""));
          jt.appendChild(owlEl("p", "", b.javob));
          j.appendChild(jt);
          q.appendChild(j);
        }
        c.appendChild(q);
      });
    } });
  }

  function openOwl() {
    tovush("boyogli");
    try { sqDone("owl"); } catch (e) {}
    owlFrom = hubVisible() ? "hub" : "cat";
    $("scr-hub").classList.add("hidden");
    $("scr-cat").classList.add("hidden");
    $("scr-owl").classList.remove("hidden");
    try { window.scrollTo(0, 0); } catch (e) {}
    // Esdalik maktub shu ochilishda "yangi" bo'lib ko'rinadi, keyin o'qilgan hisoblanadi
    owlEsdFresh = owlEsdYangi();
    if (owlEsdFresh) { try { window.localStorage.setItem(TK("hp_owl_esd"), "1"); } catch (e) {} owlBadge(); }
    owlXatolik = false;
    owlRender();
    owlOl();
  }
  // Shaxsiy xat yozgan odamning fakulteti xatda yo'q - belgisi to'g'ri chiqishi uchun suhbatlar ro'yxatidan olinadi (bir marta)
  var owlUySorov = false;
  function owlUylar() {
    var kerak = !owlUySorov && !owlLocal() && hasHouse() && ((owlData && owlData.items) || []).some(function (x) { return x.tur === "dm" && x.from && !chatPeers[x.from]; });
    if (!kerak || !owlVisible()) { return; }
    owlUySorov = true;
    chatGet({ dms: 1 }).then(function (res) {
      if (!(res && res.ok && res.dms)) { return; }
      res.dms.forEach(function (d) { chatPeers[d.peer.uid] = chatPeers[d.peer.uid] || d.peer; });
      if (owlVisible()) { owlRender(); }
    })["catch"](function () {});
  }
  function owlOl() {
    if (owlBusy) { return; }
    owlBusy = true;
    owlApi("list", null, function (res) {
      owlBusy = false;
      if (!res && !owlData) { owlXatolik = true; if (owlVisible()) { owlRender(); } return; }
      owlUylar();
      // Ko'rsatilganidan keyin o'qilgan deb belgilanadi (yangi bo'limida hozircha turadi)
      if (owlVisible() && owlData && owlData.unread) {
        owlData.items.forEach(function (x) { if (!x.read) { owlFresh[x.id] = 1; } });
        owlApi("read");
      }
    });
  }

  function closeOwl() {
    owlFresh = {};
    owlEsdFresh = false;
    owlVaraqYop();
    $("scr-owl").classList.add("hidden");
    if (owlFrom === "hub") { openHub(); } else { $("scr-cat").classList.remove("hidden"); }
    owlRender();
  }

  // Xatdagi tugma: yo'l to'xtagan joyidan davom etadi (9¾ tugmasi bilan bir xil yo'l)
  function owlGoJourney() {
    owlFresh = {};
    $("scr-owl").classList.add("hidden");
    $("scr-cat").classList.remove("hidden");
    goWorld();
  }

  // "Javob yozish": o'sha odam bilan shaxsiy suhbat ochiladi. Ortga - 9¾ ga.
  function owlGoDm(uid, ism) {
    owlFresh = {};
    ["scr-owl", "scr-cat", "scr-hub"].forEach(function (id) { $(id).classList.add("hidden"); });
    worldFrom = "hub";
    openChat();
    chatOpenDm({ uid: Number(uid), name: ism || "Sehrgar" });
    // Suhbat o'qilgach server xatni yopadi - belgidagi son yangilansin
    setTimeout(function () { owlApi("list"); }, 5000);
  }

  // "Kubokni ko'rish": kubok sahifasi. Ortga - 9¾ ga.
  function owlGoCup(raqam) {
    owlFresh = {};
    function och() {
      ["scr-owl", "scr-hub"].forEach(function (id) { $(id).classList.add("hidden"); });
      worldFrom = "hub";
      openCup();
      // Xat YAKUNLANGAN hafta haqida - joriy hafta emas, tarixdagi o'sha hafta ochiladi (egasi, 2026-10-05)
      try { histFocus = true; openCupHistory(); } catch (e) {}
      // ustidan - o'sha haftaning kubok marosimi (o'quvchi taklifi, 2026-10-19)
      try { kbmHafta(null, typeof raqam === "number" ? raqam : null); } catch (e) {}
    }
    if (cupData) { och(); } else { fetchCup(och); }
  }

  function owlBotToggle() {
    owlApi("bot", { on: $("owl-bot").checked });
  }

  function owlInit() {
    $("owl-cat").innerHTML = OWL_SVG + '<span class="owl-n hidden"></span>';
    $("hub-owl").innerHTML = OWL_SVG + '<span class="owl-n hidden"></span>';
    $("owl-back").innerHTML = hubSvg("M15 18l-6-6 6-6");
    $("owl-cat").addEventListener("click", function () {
      // Birinchi marta: boyo'g'li Xogvarts maktubini to'g'ridan-to'g'ri olib keladi
      // Yo'ldagi odam (maktubni ochgan yoki ochmagan): boshqa o'qilmagan xati bo'lmasa -
      // to'g'ri maktubning o'zi ochiladi, u yerda qayerga kelgani ko'rinadi.
      var hg = owlHog();
      if (hg && (hg === "letter" || filmOlgan()) && !(owlData && owlData.unread)) { goWorld(); return; }
      openOwl();
    });
    $("hub-owl").addEventListener("click", openOwl);
    $("owl-back").addEventListener("click", closeOwl);
    $("owl-bot").addEventListener("change", owlBotToggle);
    owlBadge();

    var fromBot = /(^|[?&])owl=1(&|$)/.test(window.location.search || "");
    var dmM = /(^|[?&])dm=(\d+)(&|$)/.exec(window.location.search || "");
    owlApi(fromBot ? "came" : "list", null, function () {
      if (!fromBot || !$("scr-lang").classList.contains("hidden")) { return; }
      // Bot xabaridagi "Javob yozish" - to'g'ridan-to'g'ri suhbatga, qolganlari - pochtaga
      if (/(^|[?&])cup=1(&|$)/.test(window.location.search || "")) { owlGoCup(); }
      else if (dmM && hasHouse()) {
        var x = ((owlData && owlData.items) || []).filter(function (i) { return i.tur === "dm" && String(i.from) === dmM[2]; })[0];
        owlGoDm(dmM[2], x ? x.name : "");
      } else { openOwl(); }
    });
    // Ilova ochiq turganda ham yangi xat kelishi mumkin
    setInterval(function () { if (!document.hidden && !owlVisible()) { owlApi("list"); } }, 180000);
    document.addEventListener("visibilitychange", function () { if (!document.hidden && Date.now() - owlVaqt > 60000) { owlApi("list"); } });      // bir lahza chiqib qaytganda qayta so'ralmaydi
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", owlInit);
  } else {
    owlInit();
  }
