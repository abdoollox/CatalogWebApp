/* TURNIR SAHIFALARI - YAGONA QOLIP (egasi, 2026-10-15: «har birining vizual tizimi turlicha bo'lib qolgan - yagona tizimga olib kelish kerak»;
   namuna dizayn-tizimi/turnir-tizimi/). Olti turnir (poyga, toshchalar, shaxmat, viktorina, maxluqlar jangi, duel) bir xil tartibda:
   sarlavha («KUN TURNIRI») -> turnir kartasi -> (turnir paytida - to'r) -> so'nggi g'oliblar -> MASHQ (kataklar) -> QOIDA VA SOVRINLAR
   -> O'YIN HAQIDA (har o'yinning o'ziga xos qismi) -> YOZILGANLAR -> (adminga sinov). Yangi turnir qo'shilsa - shu funksiyalar bilan quring.
   Ilova kodi bir necha faylga bo'lingan; hammasi BIR umumiy maydonda ishlaydi
   va index.html dagi TARTIBDA yuklanadi. Yuklanish paytida keyingi fayldagi
   narsani chaqirmang - tekshiruv: tools/tartib.js */
"use strict";

  var TP_T = {
    uz: { keyingi: "Keyingi turnir", ketmoqda: "Turnir ketmoqda", mashq: "Mashq", ballsiz: "Ball berilmaydi", qoida: "Qoida va sovrinlar",
          yoz: "Yozilganlar", kishi: function (n) { return n + " kishi"; }, hammasi: function (n) { return "Hammasini ko'rish (" + n + ")"; }, yigish: "Yig'ish",
          torIz: "Har bosqichdagi g'alaba uchun", orin: function (n) { return n + "-o'rin"; },
          bosq: { 2: "Final", 4: "Yarim final", 8: "Chorak", 16: "1/8 final", 32: "1/16 final" }, dost: "Do'st bilan", dostS: "Chat yoki Telegram",
          kunT: function (k) { return k + " turniri"; }, tarix: "O'yinlar tarixi", tarixBosh: "Hali tugagan o'yin yo'q — mashqdan boshlang",
          tur: { mashq: "Mashq", dost: "Do'stona", turnir: "Turnir" }, gal: "G'alaba", mag: "Mag'lubiyat", dur: "Durang", kelmadi: ["raqib kelmadi", "siz kelmadingiz", "ikkalangiz ham kelmadingiz"],
          vaqt: ["kun", "soat", "daqiqa", "soniya"], yozildi: function (n) { return n + " kishi yozildi"; }, aloqa: "Turnir ma'lumoti kelmadi. Internetni tekshiring.", qayta: "Qayta urinish", yop: "Yopish", mashqB: "Mashqni boshlash", daraja: ["Oson", "O'rta", "Qiyin"],
          siz: "Siz", torT: "Turnir to'ri", surish: "Yonga suring", kutadi: "kutadi", jonli: "JONLI", ball: function (n) { return "+" + n + " ball"; }, tgT: "Telegram" },
    ru: { keyingi: "Следующий турнир", ketmoqda: "Турнир идёт", mashq: "Тренировка", ballsiz: "Без очков", qoida: "Правила и призы",
          yoz: "Записались", kishi: function (n) { return n + " чел."; }, hammasi: function (n) { return "Показать всех (" + n + ")"; }, yigish: "Свернуть",
          torIz: "За победу на каждом этапе", orin: function (n) { return n + "-е место"; },
          bosq: { 2: "Финал", 4: "1/2 финала", 8: "1/4 финала", 16: "1/8 финала", 32: "1/16 финала" }, dost: "С другом", dostS: "Чат или Telegram",
          kunT: function (k) { return "Турнир: " + k; }, tarix: "История игр", tarixBosh: "Пока нет сыгранных игр — начните с тренировки",
          tur: { mashq: "Тренировка", dost: "Дружеская", turnir: "Турнир" }, gal: "Победа", mag: "Поражение", dur: "Ничья", kelmadi: ["соперник не пришёл", "вы не пришли", "вы оба не пришли"],
          vaqt: ["дн.", "ч", "мин", "сек"], yozildi: function (n) { return "Записалось: " + n; }, aloqa: "Не удалось загрузить турнир. Проверьте интернет.", qayta: "Повторить", yop: "Закрыть", mashqB: "Начать тренировку", daraja: ["Легко", "Средне", "Сложно"],
          siz: "Вы", torT: "Сетка турнира", surish: "Листайте вбок", kutadi: "ждёт", jonli: "ИДЁТ", ball: function (n) { return "+" + n + " очк."; }, tgT: "Telegram" },
    en: { keyingi: "Next tournament", ketmoqda: "Tournament in progress", mashq: "Practice", ballsiz: "No points", qoida: "Rules and prizes",
          yoz: "Signed up", kishi: function (n) { return n + " players"; }, hammasi: function (n) { return "Show all (" + n + ")"; }, yigish: "Collapse",
          torIz: "For a win at each stage", orin: function (n) { return ["1st", "2nd", "3rd"][n - 1] + " place"; },
          bosq: { 2: "Final", 4: "Semi-final", 8: "Quarter-final", 16: "Round of 16", 32: "Round of 32" }, dost: "With a friend", dostS: "Chat or Telegram",
          kunT: function (k) { return k + " tournament"; }, tarix: "Game history", tarixBosh: "No finished games yet — start with practice",
          tur: { mashq: "Practice", dost: "Friendly", turnir: "Tournament" }, gal: "Win", mag: "Loss", dur: "Draw", kelmadi: ["the opponent did not come", "you did not show up", "neither of you showed up"],
          vaqt: ["days", "hours", "min", "sec"], yozildi: function (n) { return n + " signed up"; }, aloqa: "Could not load the tournament. Check your connection.", qayta: "Try again", yop: "Close", mashqB: "Start practising", daraja: ["Easy", "Medium", "Hard"],
          siz: "You", torT: "Tournament bracket", surish: "Swipe sideways", kutadi: "bye", jonli: "LIVE", ball: function (n) { return "+" + n + " pts"; }, tgT: "Telegram" }
  };
  function tpT() { return TP_T[lang] || TP_T.uz; }
  // Kelmagan o'yin izohi: kim kelmagani natijadan bilinadi (yutqazgan - kelmagan); bosh = true - gap boshida
  function tpKelmadi(why, res, bosh) {
    var m = tpT().kelmadi[why === "ikkalasi" ? 2 : res === "m" ? 1 : 0];
    return bosh ? m.charAt(0).toUpperCase() + m.slice(1) : m;
  }
  // O'yin uchun bo'sh balandlik: ekran minus Telegram tugmalari (tepada) va telefon chizig'i (pastda)
  function tpBoy(past) {                               // past = true - foydalansa bo'ladigan pastki chet (yuqoridan)
    var e = drEl("i", ""), b;
    e.style.cssText = "position:fixed;visibility:hidden;width:0;padding-top:" + (past ? "0" : "var(--fs,0px)") + ";padding-bottom:var(--sab,0px)";
    document.body.appendChild(e);
    b = window.innerHeight - e.offsetHeight;
    document.body.removeChild(e);
    return b;
  }

  // Bo'lim sarlavhasi: chapda nom, o'ngda qisqa izoh
  function tpSek(nom, ong) {
    var s = drEl("div", "tp-sek");
    s.appendChild(drEl("b", "", nom));
    if (ong) { s.appendChild(drEl("span", "", ong)); }
    return s;
  }

  // Belgilar: bitta oila, to'la bo'yalgan (matn rangini oladi)
  var TP_IC = {
    ok: '<path d="M9.6 17.600 4.300 12.300l1.900-1.900 3.400 3.400 8.200-8.200 1.900 1.900z"/>',
    yop: '<path d="M18.300 7.100 13.400 12l4.900 4.900-1.400 1.400L12 13.400l-4.900 4.900-1.400-1.400L10.600 12 5.700 7.100l1.400-1.400 4.900 4.900 4.900-4.900z"/>',
    ong: '<path d="m9.300 5.300 6.700 6.700-6.700 6.700-1.600-1.600 5.100-5.100-5.100-5.100z"/>',
    past: '<path d="m5.300 9.300 1.600-1.600 5.100 5.100 5.100-5.100 1.600 1.600-6.700 6.700z"/>',
    soat: '<path d="M12 2.500a9.500 9.500 0 1 0 0 19 9.500 9.500 0 0 0 0-19zm1.200 9 3.300 2-1.100 1.800-4.500-2.700V6.500h2.300z"/>',
    tg: '<path d="M21.600 4.200 18.500 19c-.2 1-.9 1.300-1.700.8l-4.700-3.500-2.300 2.200c-.3.300-.5.500-1 .5l.4-4.800 8.700-7.900c.4-.3-.1-.5-.6-.2L6.500 12.900 1.900 11.500c-1-.3-1-1 .2-1.500l18.100-7c.8-.3 1.600.200 1.400 1.200z"/>',
    hujum: '<path d="M20.500 2.500 21.500 3.500 20 8.500l-8.900 8.900 1.500 1.500-1.600 1.600-2.600-2.600-3.300 3.300a1.500 1.500 0 0 1-2.200-2.200l3.300-3.300-2.600-2.600 1.600-1.600 1.500 1.500L15.500 4z"/>',
    himoya: '<path d="M12 2 4 5v6.300c0 4.900 3.300 8.700 8 10.700 4.700-2 8-5.800 8-10.700V5z"/>',
    tez: '<path d="M13.800 1.800 4.500 13.600h6l-1.300 8.600 9.300-12.400h-6.200z"/>',
    olov: '<path d="M12.800 1.800c.6 3.600-1 5.300-2.800 7.200-.5-1-.7-1.900-.6-2.900C6.700 8 4.900 10.900 4.900 14.200a7.100 7.100 0 0 0 14.200 0c0-4.700-3.500-8.500-6.300-12.400zM12 19.300a2.900 2.900 0 0 1-2.900-2.900c0-1.700 1.300-2.700 2.200-4.200 1.900 1.300 3.600 2.500 3.600 4.200 0 1.600-1.300 2.900-2.900 2.900z"/>',
    suv: '<path d="M12 2C9 6.200 5 10.400 5 14.800a7 7 0 0 0 14 0C19 10.400 15 6.200 12 2zm-.4 17.400a4.300 4.300 0 0 1-4.200-4.300h1.700c0 1.500 1.100 2.600 2.500 2.600z"/>',
    havo: '<path d="M14.600 3.500a3.700 3.700 0 0 0-3.700 3h2.300a1.500 1.500 0 1 1 1.400 2.100H2.500v2.200h12.100a3.650 3.650 0 1 0 0-7.300zM18.700 9.600a2.900 2.900 0 0 0-2.800 2.200H2.500V14h16.200a2.200 2.200 0 0 0 0-4.400zM11 16.200H5.500v2.200H11a1.200 1.200 0 1 1-1.200 1.600H7.500a3.400 3.400 0 1 0 3.500-3.800z"/>',
    joy: '<path d="M7 6.500 1.500 12 7 17.500v-4h10v4l5.500-5.500L17 6.500v4H7z"/>',
    otish: '<path d="M12 2 6 8h4v7a2 2 0 1 0 4 0V8h4zM12 22.500a4.500 4.500 0 0 0 4.500-4.500h-2.200a2.300 2.300 0 0 1-4.600 0H7.500a4.500 4.500 0 0 0 4.500 4.500z"/>',
    toj: '<path d="M3 7.500 7.500 11 12 4l4.500 7L21 7.500 19.300 18H4.700zM4.700 19.500h14.600V21H4.700z"/>',
    kalit: '<path d="M7.500 7a5 5 0 1 0 4.700 6.700h2.300V16h2.500v-2.300h1.300V16h2.500v-4.600h-8.600A5 5 0 0 0 7.500 7zm0 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/>'
  };
  function tpIc(k, cls) {
    var e = drEl("span", "tp-i" + (cls ? " " + cls : ""));
    e.setAttribute("aria-hidden", "true");
    e.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor">' + (TP_IC[k] || "") + "</svg>";
    return e;
  }

  /* JONLI SANOQ: kun / soat / daqiqa / soniya. Bitta umumiy taymer hamma ko'rinib turgan sanoqni yuritadi; ekranda sanoq qolmasa o'zi to'xtaydi. */
  var tpSoatTm = null;
  function tpSoat(sek) {
    var t = tpT(), e = drEl("div", "tp-soat"), i, u;
    e.setAttribute("role", "timer");
    e.setAttribute("data-t", String(Date.now() + Math.max(0, sek) * 1000));
    for (i = 0; i < 4; i++) { u = drEl("span", ""); u.appendChild(drEl("b", "", "")); u.appendChild(drEl("small", "", t.vaqt[i])); e.appendChild(u); }
    tpSoatChiz(e);
    if (!tpSoatTm) { tpSoatTm = setInterval(tpSoatYur, 1000); }
    return e;
  }
  function tpSoatChiz(e) {
    var s = Math.max(0, Math.round((+e.getAttribute("data-t") - Date.now()) / 1000)), v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60], bor = false, i, k, m;
    for (i = 0; i < 4; i++) {
      k = e.children[i];
      bor = bor || v[i] > 0 || i > 1;                                   // nol bo'lgan kun va soat ko'rsatilmaydi
      k.classList.toggle("hidden", !bor);
      m = i && v[i] < 10 ? "0" + v[i] : String(v[i]);
      if (k.firstChild.textContent !== m) { k.firstChild.textContent = m; }
    }
  }
  function tpSoatYur() {
    var q = document.querySelectorAll(".tp-soat"), i;
    if (!q.length) { clearInterval(tpSoatTm); tpSoatTm = null; return; }
    if (document.hidden) { return; }
    for (i = 0; i < q.length; i++) { tpSoatChiz(q[i]); }
  }

  /* TURNIR AFISHASI (2026-12-31): manzara ustida kun va soat, jonli sanoq, kim kelayotgani va bitta asosiy tugma.
     o = {jonli (turnir ketmoqda), lab, sar, vaqt (qolgan soniya), iz (matn), players, n, holat: {matn, ok, tugma: [matn, fn]} | {asosiy: [matn, fn]}, tarix: [matn, fn]} */
  // «Chiqish» o'rniga darhol «Qatnashaman» (va aksincha) chiqadi: ikki marta bosilganda ikkinchisi teskarisini bajarmasin
  var tpYozBosdi = null, tpYozT = 0;
  function tpErta() { return Date.now() - tpYozT < 600; }
  var tpYozdi = 0;                 // hozirgina yozildi - chipta «muhri» bir marta jonlanadi
  function tpHero(o) {
    var t = tpT(), box = drEl("div", "tp-hero" + (o.jonli ? " jonli" : "")), h = o.holat;
    if (o.jonli || o.lab) { box.appendChild(drEl("small", "tp-h-lab", o.lab || t.ketmoqda)); }
    box.appendChild(drEl("b", "tp-h-sar", o.sar || ""));
    if (o.vaqt != null) { box.appendChild(tpSoat(o.vaqt)); }
    if (o.iz) { box.appendChild(drEl("p", "tp-h-iz", o.iz)); }
    if (o.n) {
      var kim = drEl("button", "tp-h-kim"), dasta = drEl("span", "tp-h-g"), uy = {}, cr;
      kim.type = "button";
      (o.players || []).forEach(function (p) { if (p.house && !uy[p.house]) { uy[p.house] = 1; cr = cupCrestImg(p.house, 24); if (cr) { dasta.appendChild(cr); } } });
      if (dasta.children.length) { kim.appendChild(dasta); }
      kim.appendChild(drEl("span", "", t.yozildi(o.n)));
      if (o.players && o.players.length) {
        kim.appendChild(tpIc("past"));
        kim.addEventListener("click", function () { var s = box.closest(".screen"), y = s && s.querySelector(".tp-yoz"); if (y) { y.previousSibling.scrollIntoView({ behavior: "smooth", block: "start" }); } });
      } else { kim.disabled = true; }
      box.appendChild(kim);
    }
    if (h && h.asosiy) {
      var gb = drEl("button", "dr-btn tp-h-t", h.asosiy[0]);
      gb.type = "button";
      gb.addEventListener("click", function () { if (tpErta()) { return; } if (h.kutadi) { gb.disabled = true; setTimeout(function () { gb.disabled = false; }, 5000); } h.asosiy[1](); });
      box.appendChild(gb);
    } else if (h && h.matn) {
      var yb = drEl("div", "tp-chipta" + (h.ok ? " ok" : "") + (h.ok && Date.now() - tpYozdi < 2500 ? " yangi" : "")), m = h.matn.split(" — "), tx = drEl("span", "tp-ch-t");
      yb.appendChild(tpIc(h.ok ? "ok" : "soat", "tp-ch-i"));
      tx.appendChild(drEl("b", "", m[0]));
      if (m[1]) { tx.appendChild(drEl("small", "", m[1].charAt(0).toUpperCase() + m[1].slice(1))); }
      yb.appendChild(tx);
      if (h.tugma) {
        var ch = drEl("button", "", h.tugma[0]);
        ch.type = "button";
        ch.addEventListener("click", function () { if (tpErta()) { return; } ch.disabled = true; setTimeout(function () { ch.disabled = false; }, 5000); h.tugma[1](); });
        yb.appendChild(ch);
      }
      box.appendChild(yb);
    }
    if (o.tarix) {
      var hb = drEl("button", "tp-h-tarix");
      hb.type = "button";
      hb.appendChild(tpIc("soat"));
      hb.appendChild(drEl("span", "", o.tarix[0]));
      hb.appendChild(tpIc("ong"));
      hb.addEventListener("click", o.tarix[1]);
      box.appendChild(hb);
    }
    return box;
  }
  // Turnir ma'lumoti hali kelmagan: afisha shaklidagi xira joy; xato bo'lsa - sababi va «Qayta urinish»
  function tpKelmagan(box, xato, fn) {
    var t = tpT(), e;
    box.innerHTML = "";
    if (xato) { box.appendChild(tpBosh(t.aloqa, t.qayta, fn)); return; }
    e = drEl("div", "tp-hero yukl");
    ["a", "b", "c", "d"].forEach(function (k) { e.appendChild(drEl("i", k)); });
    box.appendChild(e);
  }
  // Yozilish holati - hamma turnirda bir xil: yozilgan / yozilmagan / yopiq
  function tpYozHolat(tr, bor, chiq, qat, yopiq, fn) {
    if (!tr) { return null; }
    if (tpYozBosdi !== null && tpYozBosdi !== !!tr.joined) { tpYozBosdi = null; tpYozT = Date.now(); }       // holat hozir o'zgardi
    if (!tr.open) { return { matn: tr.joined ? bor : yopiq, ok: !!tr.joined }; }
    if (tr.joined) { return { matn: bor, ok: true, tugma: [chiq, function () { tpYozBosdi = true; fn(false); }] }; }
    return { asosiy: [qat, function () { tpYozBosdi = false; tpYozdi = Date.now(); tovush("qalam"); fn(true); }], kutadi: true };
  }

  /* Mashq raqiblari - portretlar. k = {rasm (manzil) | av (element), nom, sub, daraja (1..3), fn, cls, dost, keng}; keng - butun enli (poyga), dost - do'st bilan. */
  function tpMashq(ong, kataklar) {
    var f = document.createDocumentFragment(), q = drEl("div", "tp-tiles");
    f.appendChild(tpSek(tpT().mashq, ong));
    kataklar.forEach(function (k) {
      var b = drEl("button", "tp-tile" + (k.dost ? " dost" : "") + (k.keng ? " keng" : "") + (k.cls ? " " + k.cls : ""));
      b.type = "button";
      var av = drEl("span", "tp-av");
      if (k.rasm) { av.appendChild(tpRasm(k.rasm)); } else if (k.av) { av.appendChild(k.av); }
      b.appendChild(av);
      var tx = drEl("span", "tp-tx");
      tx.appendChild(drEl("b", k.nom.split(" ").some(function (w) { return w.length > 11; }) ? "uzun" : "", k.nom));
      if (k.daraja) {
        var d = drEl("small", "tp-dj"), i;
        for (i = 1; i <= 3; i++) { d.appendChild(drEl("i", i <= k.daraja ? "on" : "")); }
        d.appendChild(document.createTextNode(k.sub || tpT().daraja[k.daraja - 1]));
        tx.appendChild(d);
      } else if (k.sub) { tx.appendChild(drEl("small", "", k.sub)); }
      b.appendChild(tx);
      if (k.keng || k.dost) { b.appendChild(tpIc("ong")); }
      b.addEventListener("click", k.fn);
      q.appendChild(b);
    });
    f.appendChild(q);
    return f;
  }
  // Kompyuter raqibning ismi o'quvchi tilida (server faqat o'zbekcha beradi). n = "tosh" | "mjang"
  var TP_BOT = { tosh: { uz: ["Nevill", "Ron", "Jorj Uizli"], ru: ["Невилл", "Рон", "Джордж Уизли"], en: ["Neville", "Ron", "George Weasley"] },
    mjang: { uz: ["Luna Lavgud", "Charli Uizli", "Nyut Skamander"], ru: ["Полумна Лавгуд", "Чарли Уизли", "Ньют Скамандер"], en: ["Luna Lovegood", "Charlie Weasley", "Newt Scamander"] } };
  function tpBotNom(n, p) { return p && p.bot ? (TP_BOT[n][lang] || TP_BOT[n].uz)[p.bot - 1] || p.name : p ? p.name : "—"; }
  function tpRasm(src) { var im = document.createElement("img"); im.src = src; im.alt = ""; return im; }
  function tpKes(src) { return /\/(qoriq|toshchalar)\//.test(src) ? " kes" : ""; }      // fonsiz (shaffof) rasm: doira va quti kerak emas
  function tpDost(fn) { var t = tpT(); return { rasm: IMG_DIR + "sahna/dost.webp", nom: t.dost, sub: t.dostS, dost: true, fn: fn }; }

  /* Qoida va sovrinlar. sov - [[ball, yozuv], ...]: 4 ta - to'r bosqichlari (finalga ko'tariladigan zina), 3 ta - 1-2-3-o'rin (shohsupa). */
  function tpQoida(bandlar, sov, izoh) {
    var f = document.createDocumentFragment(), k = drEl("div", "tp-qoida");
    f.appendChild(tpSek(tpT().qoida));
    bandlar.forEach(function (m, i) {
      var r = drEl("div", "tp-q");
      r.appendChild(drEl("u", "", String(i + 1)));
      r.appendChild(drEl("span", "", m));
      k.appendChild(r);
    });
    if (sov && sov.length) {
      var uch = sov.length === 3, q = drEl("div", "tp-zina n" + sov.length);
      (uch ? [1, 0, 2] : sov.map(function (_, i) { return i; })).forEach(function (i) {
        var p = sov[i], c = drEl("span", "z" + (uch ? 4 - i : 5 - sov.length + i) + (uch ? (i === 0 ? " eng" : "") : i === sov.length - 1 ? " eng" : ""));
        c.appendChild(drEl("b", "", "+" + p[0]));
        c.appendChild(drEl("small", "", p[1]));
        q.appendChild(c);
      });
      k.appendChild(q);
    }
    if (izoh) { k.appendChild(drEl("p", "tp-iz", izoh)); }
    f.appendChild(k);
    return f;
  }
  // To'r bosqichlari bo'yicha sovrin: rules.points = {"16": 5, "8": 10, "4": 20, "2": 30}
  function tpTorSov(pt) {
    var t = tpT(), r = [];
    [16, 8, 4, 2].forEach(function (s) { if (pt && pt[String(s)]) { r.push([pt[String(s)], t.bosq[s]]); } });
    return r;
  }
  function tpOrinSov(pt) {
    var t = tpT();
    return [1, 2, 3].map(function (o) { return [(pt && pt[String(o)]) || 0, t.orin(o)]; });
  }

  // SHOHSUPA: birinchi uchlik (g'oliblar kartasi va turnir yakuni). rows = [{uid, name, house, place, me}], son(p) - ostidagi yozuv
  function tpShohsupa(rows, son) {
    var q = drEl("div", "tp-shoh"), uch = [];
    rows.forEach(function (p) { if (p.place <= 3 && uch.length < 3) { uch.push(p); } });
    (uch.length === 3 ? [1, 0, 2] : uch.length === 2 ? [1, 0] : [0]).forEach(function (i) {
      var p = uch[i], c = drEl(p.uid > 0 ? "button" : "div", "o" + (i + 1) + (p.me ? " men" : "")), cr = cupCrestImg(p.house, 0), m = son(p);
      if (c.type) { c.type = "button"; }
      if (cr) { c.appendChild(cr); }
      c.appendChild(drEl("b", "", p.name));
      if (m) { c.appendChild(drEl("small", "", m)); }
      c.appendChild(drEl("i", "", String(p.place)));
      q.appendChild(odamLink(c, p));
    });
    q.qoldi = rows.filter(function (p) { return uch.indexOf(p) < 0; });
    return q;
  }
  // Turnir yakuni (viktorina, poyga): o'z o'rni katta, shohsupa, qolganlar ro'yxatda. o = {sar, men: {place, sub}, orin (matn fn), rows, son, qator (fn), tugma: [matn, fn]}
  function tpYakun(box, o) {
    var i;
    box.innerHTML = "";
    if (o.men) {
      var mk = drEl("div", "tp-y-men" + (o.men.place === 1 ? " bir" : ""));
      mk.appendChild(drEl("small", "", o.sar));
      mk.appendChild(drEl("b", "", o.men.place === 1 && o.yut ? o.yut : o.men.matn));
      if (o.men.sub) { mk.appendChild(drEl("span", "", o.men.sub)); }
      box.appendChild(mk);
    } else { box.appendChild(drEl("div", "tp-y-men")).appendChild(drEl("b", "", o.sar)); }
    var sh = tpShohsupa(o.rows, o.son);
    if (sh.children.length) { box.appendChild(sh); }
    if (sh.qoldi.length) { box.appendChild(o.qator(sh.qoldi)); }
    var b = drEl("button", "dr-btn", o.tugma[0]);
    b.type = "button";
    b.addEventListener("click", o.tugma[1]);
    box.appendChild(b);
    for (i = 0; i < box.children.length; i++) { box.children[i].style.setProperty("--i", i); }
  }

  // O'yin haqida: har o'yinning o'ziga xos qismi (afsun turlari, kartalar, taxta ko'rinishi)
  function tpHaqida(nom, ong, el) {
    var f = document.createDocumentFragment(), k = drEl("div", "tp-haq");
    f.appendChild(tpSek(nom, ong));
    k.appendChild(el);
    f.appendChild(k);
    return f;
  }
  // «Kim kimni yengadi» zanjiri (afsun turlari, unsurlar): rows = [[belgi (html yoki TP_IC nomi), rgb, nom], ...] - aylana, oxirgisi birinchisini yengadi
  function tpZanjir(rows, izoh) {
    var w = drEl("div", "tp-zan"), q = drEl("div", "tp-zan-q");
    rows.concat([rows[0]]).forEach(function (r, n) {         // oxirida birinchisi yana (xira) - aylana yopiladi
      if (n) { q.appendChild(tpIc("ong", "tp-zan-o")); }
      var c = drEl("span", n === rows.length ? "qayta" : "");
      c.style.setProperty("--tr", r[1]);
      if (r[0].charAt(0) === "<") { var i2 = drEl("span", "tp-i"); i2.innerHTML = r[0]; c.appendChild(i2); } else { c.appendChild(tpIc(r[0])); }
      c.appendChild(drEl("b", "", r[2]));
      q.appendChild(c);
    });
    w.appendChild(q);
    if (izoh) { w.appendChild(drEl("p", "tp-iz", izoh)); }
    return w;
  }

  /* Yozilganlar: fakultetlar bo'yicha sanoq (kim ko'p kelyapti), ostida ismlar ikki ustunda; 8 tadan ko'p bo'lsa - «Hammasini ko'rish». */
  var TP_KOR = 8;
  function tpYoz(players, n, izoh) {
    var t = tpT(), f = document.createDocumentFragment();
    if (!players || !players.length) { return f; }
    f.appendChild(tpSek(t.yoz, t.kishi(n || players.length)));
    var k = drEl("div", "tp-yoz"), ql = drEl("div", "tp-yoz-q"), son = {}, uy = drEl("div", "tp-yoz-u"), meniki = cupMe().house;
    players.forEach(function (p) { son[p.house] = (son[p.house] || 0) + 1; });
    ["gryffindor", "slytherin", "ravenclaw", "hufflepuff"].forEach(function (h) {
      var c = drEl("span", (h === meniki ? "men" : "") + (son[h] ? "" : " nol")), cr = cupCrestImg(h, 30);
      if (cr) { cr.alt = cupHouseName(h); c.appendChild(cr); }
      c.appendChild(drEl("b", "", String(son[h] || 0)));
      uy.appendChild(c);
    });
    k.appendChild(uy);
    players.forEach(function (p, i) {
      var r = drEl("button", "tp-yoz-p" + (p.me ? " men" : "") + (i >= TP_KOR ? " tp-ort" : ""));
      r.type = "button";
      var cr = cupCrestImg(p.house, 20);
      if (cr) { r.appendChild(cr); }
      r.appendChild(drEl("b", "", p.name));
      ql.appendChild(odamLink(r, p));
    });
    k.appendChild(ql);
    if (players.length > TP_KOR) {
      var mb = drEl("button", "tp-more", t.hammasi(players.length));
      mb.type = "button";
      mb.addEventListener("click", function () {
        var och = k.classList.toggle("ochiq");
        mb.textContent = och ? t.yigish : t.hammasi(players.length);
      });
      k.appendChild(mb);
    }
    if (izoh) { k.appendChild(drEl("p", "tp-iz", izoh)); }
    f.appendChild(k);
    return f;
  }

  /* TURNIR TO'RI - daraxt, to'rtala turnirda bitta (egasi, 2026-10-10: «turnirda muhimi - kim qaysi to'rda va qayerida ekani»).
     Har bosqich - ustun; uchrashuvlar chiziqlar bilan keyingi bosqichga ulanadi; yonga suriladi. O'quvchining o'z uchrashuvi ajralib turadi,
     sahifa ochilganda uning bosqichi ko'rinadigan qilib suriladi. Birinchi bosqichni o'tkazib yuboradiganlar - bitta qatorli xira katakda.
     o = {men (uid), vaqt: fn(stage, i) -> matn, och: fn(m) -> fn | null, belgi: fn(m, p, i) -> element | null} */
  function tpTor(stages, o) {
    var t = tpT(), QATOR = 70, birinchi = stages[0].matches.length, w = drEl("div", "tp-tor"), br = drEl("div", "tp-br"), ich = drEl("div", "tp-br-i"), menUstun = null;
    w.appendChild(tpSek(t.torT, stages.length > 2 ? t.surish : ""));
    stages.forEach(function (s, si) {
      var col = drEl("div", "tp-br-c"), bosh = drEl("div", "tp-br-h"), v = o.vaqt ? o.vaqt(s, si) : "";
      bosh.appendChild(drEl("b", "", duBosq(s.stage)));
      bosh.appendChild(drEl("small", "", (v ? v + " · " : "") + (s.points ? t.ball(s.points) : "")));
      col.appendChild(bosh);
      var tana = drEl("div", "tp-br-b");
      tana.style.height = (birinchi * QATOR) + "px";
      s.matches.forEach(function (m) {
        var bye = m.why === "bye", meniki = m.mine || (m.a && m.a.uid === o.men) || (m.b && m.b.uid === o.men), fn = o.och(m);
        if (meniki && (m.state !== "tugadi" || !menUstun)) { menUstun = col; }
        var joy = drEl("div", "tp-br-m" + (si === stages.length - 1 ? " oxir" : "")), card = drEl(fn ? "button" : "div", "tp-bc" + (meniki ? " men" : "") + (m.state === "ketmoqda" ? " jonli" : "") + (bye ? " bye" : ""));
        if (fn) { card.type = "button"; card.addEventListener("click", fn); }
        (bye ? [m.a] : [m.a, m.b]).forEach(function (p, i) {
          var e = drEl("span", "tp-bc-p" + (p && m.winner === p.uid && !bye ? " g" : "") + (p && m.winner && m.winner !== p.uid ? " y" : "") + (p && p.uid === o.men ? " siz" : ""));
          if (!p) { e.appendChild(drEl("b", "tbd", "—")); card.appendChild(e); return; }
          var cr = cupCrestImg(p.house, 16), bl = bye ? drEl("em", "yoq", t.kutadi) : o.belgi(m, p, i);
          if (cr) { e.appendChild(cr); }
          e.appendChild(drEl("b", "", p.name));
          if (bl) { e.appendChild(bl); }
          card.appendChild(e);
        });
        if (m.state === "ketmoqda") { card.appendChild(drEl("i", "tp-bc-j", t.jonli)); }
        joy.appendChild(card);
        tana.appendChild(joy);
      });
      col.appendChild(tana);
      ich.appendChild(col);
    });
    br.appendChild(ich);
    w.appendChild(br);
    // o'quvchining hozirgi bosqichi ko'rinib tursin; qayta chizilganda (turnir oqshomi) surilgan joy saqlanadi
    setTimeout(function () { try { br.scrollLeft = tpTorX != null ? tpTorX : menUstun ? Math.max(0, menUstun.offsetLeft - 18) : 0; } catch (e) {} br.addEventListener("scroll", function () { tpTorX = br.scrollLeft; }, { passive: true }); }, 60);
    return w;
  }
  var tpTorX = null;

  // Faqat adminga: sinov o'yini (kompyuter bilan, turnir oqimi)
  function tpSinov(nom, izoh, fn) {
    var sb = drEl("button", "pg-mashq pg-sinov");
    sb.type = "button";
    var sm = drEl("span", "");
    sm.appendChild(drEl("b", "", nom));
    sm.appendChild(drEl("small", "", izoh));
    sb.appendChild(sm);
    sb.appendChild(drEl("i", "", "›"));
    sb.addEventListener("click", fn);
    return sb;
  }
  // «Seshanba, 22:00» - turnir vaqtidan (Toshkent)
  function tpKun(ts, kunlar) {
    var d = new Date((ts + 5 * 3600) * 1000), k = kunlar[d.getUTCDay()];
    return k.charAt(0).toUpperCase() + k.slice(1) + ", " + ("0" + d.getUTCHours()).slice(-2) + ":" + ("0" + d.getUTCMinutes()).slice(-2);
  }

  /* O'YINLAR TARIXI (egasi, 2026-10-15) - toshchalar va maxluqlar jangi; duel tarixi ko'rinishida (du-hr qatorlari).
     rows - server {history: 1} javobi: [{id, kind, stage, opp: {name, house, bot}, score: [men, raqib], res: g|m|d, why, ts}]
     o = {bot: function (daraja) -> element (kompyuter raqib rasmi), och: function (id) - o'yinni ochish} */
  function tpSana(ts) {
    if (!ts) { return ""; }
    var d = new Date((ts + 5 * 3600) * 1000), z = function (n) { return (n < 10 ? "0" : "") + n; };
    return z(d.getUTCDate()) + "." + z(d.getUTCMonth() + 1) + " · " + z(d.getUTCHours()) + ":" + z(d.getUTCMinutes());
  }
  // Bitta o'yin qatori (hamma turnir va shaxmat tarixida): rasm, raqib, izoh; o'ngda hisob va natija. o = {rasm (element), gerb, nom, sub, hisob, res: g|m|d, resT, fn}
  function tpQator(o) {
    var t = tpT(), row = drEl("button", "tp-qt"), im = drEl("span", "tp-qt-im" + (o.gerb ? " gerb" : "") + (o.rasm ? tpKes(o.rasm.src) : "")), tx = drEl("span", "tp-qt-tx"), nt = drEl("span", "tp-qt-n " + o.res);
    row.type = "button";
    if (o.rasm) { im.appendChild(o.rasm); }
    row.appendChild(im);
    tx.appendChild(drEl("b", "", o.nom || "Sehrgar"));
    tx.appendChild(drEl("small", "", o.sub));
    row.appendChild(tx);
    if (o.hisob) { nt.appendChild(drEl("b", "", o.hisob)); }
    nt.appendChild(drEl("small", "", o.res === "g" ? t.gal : o.res === "m" ? t.mag : t.dur));
    row.appendChild(nt);
    row.addEventListener("click", o.fn);
    return row;
  }
  // Tarix hali bo'sh: nima qilish kerakligi va tugma
  function tpBosh(matn, tugma, fn) {
    var b = drEl("div", "tp-bosh"), t;
    b.appendChild(drEl("p", "", matn));
    if (tugma) { t = drEl("button", "dr-btn", tugma); t.type = "button"; t.addEventListener("click", fn); b.appendChild(t); }
    return b;
  }
  function tpKutadi(n) { var q = drEl("div", "tp-qts yukl"), i; for (i = 0; i < (n || 5); i++) { q.appendChild(drEl("span", "tp-qt")); } return q; }
  // o = {bot: fn(daraja) -> rasm elementi, och: fn(id), bosh: fn() - bo'sh tarixdagi «Mashqni boshlash»}
  function tpTarix(box, rows, o) {
    var t = tpT();
    box.innerHTML = "";
    if (!rows) { box.appendChild(tpKutadi()); return; }
    if (!rows.length) { box.appendChild(tpBosh(t.tarixBosh, t.mashqB, o.bosh)); return; }
    var list = drEl("div", "tp-qts");
    rows.forEach(function (g) {
      var op = g.opp || {}, yoq = g.why === "kelmadi" || g.why === "ikkalasi", sana = tpSana(g.ts);
      var tur = g.kind === "turnir" ? (t.bosq[g.stage] || t.tur.turnir) : (t.tur[g.kind] || "");
      list.appendChild(tpQator({ rasm: op.bot ? o.bot(op.bot) : cupCrestImg(op.house, 0), gerb: !op.bot, nom: tpBotNom(o.n, op), sub: tur + (yoq ? " · " + tpKelmadi(g.why, g.res) : "") + (sana ? " · " + sana : ""),
        hisob: yoq ? "" : g.score[0] + " : " + g.score[1], res: g.res, fn: function () { o.och(g.id); } }));
    });
    box.appendChild(list);
  }

  /* PASTDAN CHIQADIGAN OYNA - turnirlarning hamma oynasi (qoida, do'stni chaqirish) shu bilan quriladi. Qaytaradi: tana elementi (tana.yop() - yopish). */
  function tpVaraq(sar) {
    tpVaraqYop(true);
    var t = tpT(), orqa = drEl("div", "du-info tp-varaq"), oyna = drEl("div", "du-info-p"), bosh = drEl("div", "du-info-h"), xb = drEl("button", "tp-x"), tana = drEl("div", "du-info-b");
    orqa.id = "du-info";
    oyna.setAttribute("role", "dialog");
    oyna.setAttribute("aria-label", sar);
    bosh.appendChild(drEl("b", "", sar));
    xb.type = "button";
    xb.setAttribute("aria-label", t.yop);
    xb.appendChild(tpIc("yop"));
    xb.addEventListener("click", function () { tpVaraqYop(); });
    bosh.appendChild(xb);
    oyna.appendChild(bosh);
    oyna.appendChild(tana);
    orqa.appendChild(oyna);
    orqa.addEventListener("click", function (e) { if (e.target === orqa) { tpVaraqYop(); } });
    document.body.appendChild(orqa);
    tana.yop = function () { tpVaraqYop(); };
    return tana;
  }
  // Ochiq oyna bo'lsa yopadi va true qaytaradi: «ortga» avval oynani yopadi, sahifadan chiqarib yubormaydi
  function tpVaraqYop(darrov) {
    var e = $("du-info");
    if (!e || !e.parentNode) { return false; }
    if (darrov === true) { e.parentNode.removeChild(e); return true; }
    e.id = "";
    e.classList.add("ket");
    setTimeout(function () { if (e.parentNode) { e.parentNode.removeChild(e); } }, 220);
    return true;
  }
  // «i» oynasi: savollar ro'yxati, bosilgani ochiladi (birinchisi ochiq). bandlar = [[sarlavha, matn], ...]
  function tpInfo(sar, bandlar) {
    var tana = tpVaraq(sar), hamma = [];
    bandlar.forEach(function (b, i) {
      var q = drEl("div", "tp-sv" + (i ? "" : " on")), h = drEl("button", ""), p = drEl("p", "", b[1]);
      h.type = "button";
      h.setAttribute("aria-expanded", i ? "false" : "true");
      h.appendChild(drEl("b", "", b[0]));
      h.appendChild(tpIc("past"));
      h.addEventListener("click", function () {
        var och = !q.classList.contains("on");
        hamma.forEach(function (x) { x.classList.toggle("on", x === q && och); x.firstChild.setAttribute("aria-expanded", x === q && och ? "true" : "false"); });
      });
      q.appendChild(h);
      q.appendChild(p);
      hamma.push(q);
      tana.appendChild(q);
    });
  }
  // «Kimni chaqirasiz?» oynasi. qatorlar = [["tg" | "global" | "house", nom, izoh], ...], izoh - pastdagi maslahat, fn(kalit)
  function tpKim(sar, qatorlar, izoh, fn) {
    var tana = tpVaraq(sar);
    qatorlar.forEach(function (q) {
      var b = drEl("button", "tp-km " + q[0]), im = drEl("span", "tp-km-i"), tx = drEl("span", "tp-km-t");
      b.type = "button";
      im.appendChild(q[0] === "tg" ? tpIc("tg") : q[0] === "global" ? tpRasm(IMG_DIR + "yol/tik/pl5.webp") : (cupCrestImg(cupMe().house, 0) || tpRasm(IMG_DIR + "sahna/xona.webp")));
      tx.appendChild(drEl("b", "", q[1]));
      tx.appendChild(drEl("small", "", q[2]));
      b.appendChild(im);
      b.appendChild(tx);
      b.appendChild(tpIc("ong"));
      b.addEventListener("click", function () { tpVaraqYop(true); fn(q[0]); });
      tana.appendChild(b);
    });
    tana.appendChild(drEl("p", "tp-iz", izoh));
  }

  /* O'YIN NATIJASI - duel, toshchalar va maxluqlar jangida bir xil: ekran pastidan ko'tariladi, tugmalar bosh barmoq ostida.
     o = {res: g|m|d, sar, ost, a, b: {nom, uy, rasm, son, belgi (element)}, qosh (element), izoh: [matn...], tugma: [[matn, fn], ...] (birinchisi asosiy)} */
  function tpNatija(box, o) {
    var k = drEl("div", "tp-nat " + o.res), vs = drEl("div", "tp-nat-vs"), i;
    box.innerHTML = "";
    box.classList.add("tp-nat-o");
    box.classList.remove("hidden");
    k.appendChild(drEl("b", "tp-nat-t", o.sar));
    if (o.ost) { k.appendChild(drEl("p", "tp-nat-s", o.ost)); }
    [o.a, o.b].forEach(function (p, j) {
      var yut = o.res === "d" ? "" : (o.golib == null ? (o.res === "g") === (j === 0) : o.golib === j) ? " yut" : " yiq", d = drEl("div", "tp-nat-p" + yut), im = drEl("span", "tp-nat-i"), cr = p.rasm ? tpRasm(p.rasm) : cupCrestImg(p.uy, 0);
      if (p.rasm) { im.className += " rasm" + tpKes(p.rasm); }
      if (cr) { im.appendChild(cr); }
      if (p.belgi) { im.appendChild(p.belgi); }
      if (yut === " yut") { im.appendChild(tpIc("toj", "tp-nat-toj")); }
      d.appendChild(im);
      d.appendChild(drEl("small", "", p.nom));
      vs.appendChild(d);
      if (!j) { var h = drEl("strong", "tp-nat-h" + (String(p.son).length > 2 ? " uzun" : "")); h.appendChild(drEl("span", yut, String(p.son))); h.appendChild(drEl("i", "", ":")); h.appendChild(drEl("span", yut === " yut" ? " yiq" : yut === " yiq" ? " yut" : "", String(o.b.son))); vs.appendChild(h); }
    });
    k.appendChild(vs);
    if (o.qosh) { k.appendChild(o.qosh); }
    (o.izoh || []).forEach(function (m) { if (m) { k.appendChild(drEl("p", "tp-nat-z", m)); } });
    var tg2 = drEl("div", "tp-nat-b");
    o.tugma.forEach(function (q, n) { var b = drEl("button", "dr-btn" + (n ? " ikkinchi" : ""), q[0]); b.type = "button"; b.addEventListener("click", q[1]); tg2.appendChild(b); });
    k.appendChild(tg2);
    if (o.res === "g") { var uc = drEl("span", "tp-nat-u"); for (i = 0; i < 12; i++) { uc.appendChild(drEl("i", "")); } k.appendChild(uc); }
    box.appendChild(k);
  }
  // Do'st kutilmoqda: karta yuborish va bekor qilish. o = {sar, iz, rasm (img/hub nomi), tugma: [[matn, fn], ...]}; .tp-kut-m - qolgan vaqt (sahifa yangilaydi)
  function tpKutish(box, o) {
    var k = drEl("div", "tp-nat kut"), im = tpRasm(IMG_DIR + "sahna/" + o.rasm + ".webp"), tx = drEl("div", "tp-kut-r r-" + o.rasm), tg2 = drEl("div", "tp-nat-b");
    box.innerHTML = "";
    box.classList.add("tp-nat-o");
    box.classList.remove("hidden");
    tx.appendChild(im);
    k.appendChild(tx);
    k.appendChild(drEl("b", "tp-nat-t", o.sar));
    k.appendChild(drEl("p", "tp-nat-s", o.iz));
    k.appendChild(drEl("p", "tp-kut-m", ""));
    o.tugma.forEach(function (q, n) { var b = drEl("button", "dr-btn" + (n ? " ikkinchi" : ""), q[0]); b.type = "button"; b.addEventListener("click", q[1]); tg2.appendChild(b); });
    k.appendChild(tg2);
    box.appendChild(k);
  }
  // O'yin ketayotganda manzara xiralashadi: maydon va sonlar aniq o'qilsin
  function tpOyinda(scr, on) { $(scr).classList.toggle("oyinda", !!on); }
  function tpNatijaYop(box) { box.classList.remove("tp-nat-o"); box.classList.add("hidden"); box.innerHTML = ""; }
  // O'yin tepasidagi hisob taxtasi (toshchalar, maxluqlar jangi). p = {nom, uy, rasm, son, faol, pips: [bor, jami]}
  function tpTaxtaYon(el, p, ong) {
    el.innerHTML = "";
    el.className = "tp-ty" + (ong ? " ong" : "") + (p.faol ? " faol" : "");
    var im = drEl("span", "tp-ty-i" + (p.rasm ? " rasm" + tpKes(p.rasm) : "")), cr = p.rasm ? tpRasm(p.rasm) : cupCrestImg(p.uy, 0), tx = drEl("span", "tp-ty-t"), q = drEl("span", "tp-ty-p"), i;
    if (cr) { im.appendChild(cr); }
    el.appendChild(im);
    tx.appendChild(drEl("b", "", p.nom));
    for (i = 0; i < p.pips[1]; i++) { q.appendChild(drEl("i", i < p.pips[0] ? "on" : "")); }
    if (p.pips[0] > p.pips[1]) { q.appendChild(drEl("em", "", "+" + (p.pips[0] - p.pips[1]))); }
    tx.appendChild(q);
    el.appendChild(tx);
    el.appendChild(drEl("strong", "", String(p.son)));
  }
