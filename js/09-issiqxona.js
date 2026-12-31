/* Issiqxona: har o'quvchining o'z o'simliklari (egasi, 2026-10-09) - Qo'riqxonaning «egizagi»
   Ilova kodi bir necha faylga bo'lingan; hammasi BIR umumiy maydonda ishlaydi
   va index.html dagi TARTIBDA yuklanadi. Yuklanish paytida keyingi fayldagi
   narsani chaqirmang - tekshiruv: tools/tartib.js */
"use strict";
  /* Urug' O'simlikshunoslik darslaridan (har uch darsda bitta, 12 ta). Sug'orish BEPUL, kuniga bir marta; 3 marta - o'smir,
     10 marta - yetilgan. Yetilgan o'simlik har 3-sug'orishda HOSIL beradi; hosil Qo'riqxonada yemishi tugagan maxluqni
     boqishga ishlatiladi (qrRender dagi «Hosil bilan boqish»). Sug'orilmasa qurimaydi, faqat o'smaydi.
     Server: hpissiq.py, POST /api/issiq ({} | {water: kod | "all"}). Rasmlar img/issiq/<kod>-<0|1|2>.webp. */
  var API_ISSIQ = "https://bot.tizimshunos.uz/api/issiq";
  var IS_TARTIB = ["mandragora", "bubotuber", "puffapod", "geran", "mimbulus", "ditani", "jabra", "tentakula", "shayton", "akonit", "snargaluff", "tol"];
  var IS_NOM = {
    mandragora: ["Mandragora", "Мандрагора", "Mandrake"], bubotuber: ["Bubotuber", "Бубонтюбер", "Bubotuber"],
    puffapod: ["Puffapod", "Пуффапод", "Puffapod"], geran: ["Tishli yorongul", "Клыкастая герань", "Fanged Geranium"],
    mimbulus: ["Mimbulus", "Мимбулус", "Mimbulus"], ditani: ["Ditani", "Бадьян", "Dittany"],
    jabra: ["Jabra o'ti", "Жабросли", "Gillyweed"], tentakula: ["Zaharli tentakula", "Ядовитая тентакула", "Venomous Tentacula"],
    shayton: ["Shayton tuzog'i", "Дьявольские силки", "Devil's Snare"], akonit: ["Bo'ri o'ti", "Аконит", "Wolfsbane"],
    snargaluff: ["Snargaluff", "Цапень", "Snargaluff"], tol: ["Urilqoq tol", "Гремучая ива", "Whomping Willow"]
  };
  var IS_X = {
    uz: { ttl: "Issiqxona", sum: function (a, b) { return a + " / " + b + " o'simlik"; }, hosil: function (n) { return "Hosil: " + n; },
          all: "Hammasini sug'orish", st: ["Nihol", "O'smir", "Yetilgan"],
          tip: "Har o'simlikni kuniga bir marta sug'oring. Yetilgani hosil beradi: u maxluqlarga yemish bo'ladi, 5 tasini esa 1 galleonga almashtirsa bo'ladi.",
          sot: function (h, g) { return h + " hosil → " + g + " galleon"; }, sotQ: "Hosilni galleonga almashtirasizmi?",
          sotM: function (h, g) { return h + " hosil o'rniga " + g + " galleon olasiz. Hosil Qo'riqxonada maxluqlarni boqishga ham ketadi."; },
          sotOk: function (g) { return "+" + g + " galleon hamyoningizga tushdi"; },
          tip0: "Hali urug' yo'q. Birinchi urug' O'simlikshunoslikning 3\u2011darsidan keyin beriladi.",
          lock: function (n) { return n + "\u2011darsdan keyin"; },
          done: "Sug'orildi", water: "Sug'orish", grew: function (nom, st) { return nom + " o'sdi: endi " + st.toLowerCase() + "!"; },
          got: function (n) { return "Hosil yig'ildi: +" + n; }, ok: "Rahmat! O'simliklar suvga to'ydi.", seed: function (nom) { return "Yangi urug': " + nom + ". U Issiqxonada kutmoqda!"; },
          keyT: "Keyingi urug'lar", keyS: "Har uch darsda bittasi beriladi", dars: "O'simlikshunoslik darsiga", chanqoq: function (n) { return n + " ta o'simlik chanqagan. Ustiga bosib sug'oring."; }, toq: "Bugun hammasi suvga to'ydi. Ertaga yana keling!",
          hol: function (nom, q, st) { return nom + ": " + st.toLowerCase() + (q.stage === 2 ? ". Hosilgacha yana " + q.crop + " marta sug'oring." : ". O'sishiga yana " + q.next + " marta sug'orish qoldi."); }, sotS: "Maxluqlarga yemish bo'ladi yoki galleonga almashadi", qayta: "Qayta urinish", fanS: function (n) { return n ? n + " ta o'simlik sizni kutmoqda" : "Har uch darsda bitta urug'"; } },
    ru: { ttl: "Теплица", sum: function (a, b) { return "Растений: " + a + " / " + b; }, hosil: function (n) { return "Урожай: " + n; },
          all: "Полить все", st: ["Росток", "Подросток", "Зрелое"],
          tip: "Поливайте каждое растение раз в день. Зрелое даёт урожай: им можно кормить существ, а 5 единиц обменять на 1 галлеон.",
          sot: function (h, g) { return "Урожай " + h + " → галлеонов: " + g; }, sotQ: "Обменять урожай на галлеоны?",
          sotM: function (h, g) { return "Вы получите галлеонов: " + g + " за " + h + " ед. урожая. Урожаем также можно кормить существ в Питомнике."; },
          sotOk: function (g) { return "+" + g + " галл. в вашем кошельке"; },
          tip0: "Семян пока нет. Первое семя вы получите после 3-го урока травологии.",
          lock: function (n) { return "После урока " + n; },
          done: "Полито", water: "Полить", grew: function (nom, st) { return nom + " подросло: теперь " + st.toLowerCase() + "!"; },
          got: function (n) { return "Урожай собран: +" + n; }, ok: "Спасибо! Растения напились.", seed: function (nom) { return "Новое семя: " + nom + ". Оно ждёт в Теплице!"; },
          keyT: "Следующие семена", keyS: "Новое каждые три урока", dars: "На урок травологии", chanqoq: function (n) { return "Растений хотят пить: " + n + ". Нажмите на них, чтобы полить."; }, toq: "Сегодня все растения политы. Приходите завтра!",
          hol: function (nom, q, st) { return nom + ": " + st.toLowerCase() + (q.stage === 2 ? ". До урожая поливов: " : ". До роста поливов: ") + (q.stage === 2 ? q.crop : q.next) + "."; }, sotS: "Корм для существ или обмен на галлеоны", qayta: "Повторить", fanS: function (n) { return n ? "Вас ждут растения: " + n : "Новое семя каждые три урока"; } },
    en: { ttl: "Greenhouse", sum: function (a, b) { return a + " / " + b + " plants"; }, hosil: function (n) { return "Harvest: " + n; },
          all: "Water them all", st: ["Seedling", "Young", "Mature"],
          tip: "Water each plant once a day. A mature plant gives a harvest: feed your creatures with it, or trade 5 for 1 Galleon.",
          sot: function (h, g) { return h + " harvest → " + g + " Galleon" + (g > 1 ? "s" : ""); }, sotQ: "Trade your harvest for Galleons?",
          sotM: function (h, g) { return "You get " + g + " Galleon" + (g > 1 ? "s" : "") + " for " + h + " harvest. Harvest can also feed your creatures in the Menagerie."; },
          sotOk: function (g) { return "+" + g + " Galleon" + (g > 1 ? "s" : "") + " added to your purse"; },
          tip0: "No seeds yet. You get your first seed after Herbology lesson 3.",
          lock: function (n) { return "After lesson " + n; },
          done: "Watered", water: "Water", grew: function (nom, st) { return nom + " has grown: now " + st.toLowerCase() + "!"; },
          got: function (n) { return "Harvest gathered: +" + n; }, ok: "Thank you! The plants have had their fill.", seed: function (nom) { return "A new seed: " + nom + ". It is waiting in the Greenhouse!"; },
          keyT: "Coming next", keyS: "A new seed every three lessons", dars: "To the Herbology lesson", chanqoq: function (n) { return n + (n === 1 ? " plant is" : " plants are") + " thirsty. Tap to water."; }, toq: "Every plant is watered today. Come back tomorrow!",
          hol: function (nom, q, st) { return nom + ": " + st.toLowerCase() + ". " + (q.stage === 2 ? q.crop + " more waterings to a harvest." : q.next + " more waterings to grow."); }, sotS: "Feeds your creatures or trades for Galleons", qayta: "Try again", fanS: function (n) { return n ? n + " plants are waiting for you" : "A new seed every three lessons"; } }
  };
  var isData = null, isBusy = false, isLocal = null, isKel = "hub", isAt = 0;

  function isX() { return IS_X[lang] || IS_X.uz; }
  function isNom(k) { return (IS_NOM[k] || [k, k, k])[lang === "ru" ? 1 : lang === "en" ? 2 : 0]; }
  function isImg(k, st) { return IMG_DIR + "issiq/" + k + "-" + (st || 0) + ".webp"; }
  function isSoni() {
    var n = 0;
    try { ((isData && isData.list) || []).forEach(function (m) { if (m.got) { n++; } }); } catch (e) {}
    return n;
  }
  // Bugun sug'orilmaganlari (bosh sahifadagi katak soni)
  function isKutmoqda() {
    var n = 0;
    try { ((isData && isData.list) || []).forEach(function (m) { if (m.got && !m.today) { n++; } }); } catch (e) {}
    return n;
  }

  // Mahalliy ko'rik uchun namuna (server yo'q)
  function isSample(body) {
    if (!isLocal) {
      isLocal = { hosil: 2, m: {} };
      IS_TARTIB.forEach(function (k, i) { if (i < 5) { isLocal.m[k] = { w: [1, 5, 12, 2, 9][i], today: i === 1 }; } });
    }
    var L = isLocal, res = { ok: true, watered: [], grew: {}, crop: 0 }, st = function (b) { return b >= 10 ? 2 : b >= 3 ? 1 : 0; };
    if (body && body.water) {
      Object.keys(L.m).forEach(function (k) {
        var o = L.m[k];
        if ((body.water !== "all" && body.water !== k) || o.today) { return; }
        o.w++; o.today = true; res.watered.push(k);
        if (st(o.w) !== st(o.w - 1)) { res.grew[k] = st(o.w); }
        if (o.w > 10 && (o.w - 10) % 3 === 0) { res.crop++; }
      });
      L.hosil += res.crop;
    }
    if (body && body.sell) { res.sold = Math.floor(L.hosil / 5); L.hosil -= res.sold * 5; L.gal = (L.gal || 0) + res.sold; }
    res.gal = L.gal || 0; res.rate = 5;
    res.hosil = L.hosil;
    res.list = IS_TARTIB.map(function (kod, i) {
      var q = L.m[kod], b = q ? q.w : 0, s = st(b);
      return { kod: kod, got: !!q, need: (i + 1) * 3, watered: b, stage: s, next: s === 0 ? 3 - b : s === 1 ? 10 - b : 0, today: !!(q && q.today), crop: s === 2 ? 3 - (b - 10) % 3 : 0 };
    });
    return res;
  }

  function isPost(body, cb) {
    if (!window.fetch) { return; }
    window.fetch(API_ISSIQ, { method: "POST", headers: { "Content-Type": "application/json", "X-Telegram-Init-Data": drInit() }, body: JSON.stringify(body || {}) })
      .then(function (r) { return r.json(); })
      .then(function (res) { cb(res && res.list ? res : (MS_LOCAL ? isSample(body) : res)); })
      ["catch"](function () { cb(MS_LOCAL ? isSample(body) : null); });
  }

  // Bosh sahifa katagi uchun holat (5 daqiqada bir marta)
  function isLoad(cb) {
    if (Date.now() - isAt < 300000) { return; }
    isAt = Date.now();
    isPost({}, function (res) { if (res && res.list) { isData = res; if (cb) { cb(); } } });
  }

  function isHubOpen() { isKel = "hub"; isOpen(); }
  function isOpen() {
    var x = isX();
    drShowGame("scr-issiq");
    $("is-kick").textContent = drFan("osimlik").ust[lang];
    $("is-ttl").textContent = x.ttl;
    isRender();
    isDe(isSalom(), "maslahat");
    isPost({}, function (res) {
      if (res && res.list) { isData = res; isRender(); isDe(isSalom(), "maslahat"); return; }
      if (isData) { return; }
      var box = $("is-grid"), b = drEl("button", "dr-btn ikkinchi", x.qayta);
      box.innerHTML = "";
      b.type = "button";
      b.addEventListener("click", isOpen);
      box.appendChild(drEl("p", "xn-bosh", drX().fail));
      box.appendChild(b);
    });
  }

  function isDe(matn, kayf) { $("is-tip").textContent = matn; $("is-sp").src = osSpImg(kayf || "zor"); }

  function isSalom() {
    var x = isX(), n = isKutmoqda();
    return !isData ? x.tip : !isSoni() ? x.tip0 : n ? x.chanqoq(n) : x.toq;
  }

  function isAct(kod) {
    if (isBusy) { return; }
    var x = isX(), kut = kod === "all" ? $("is-all") : document.querySelector('.is-c[data-k="' + kod + '"]');
    isBusy = true;
    if (kut) { kut.classList.add("xn-kut"); }
    isPost({ water: kod }, function (res) {
      isBusy = false;
      if (kut) { kut.classList.remove("xn-kut"); }
      if (!res || !res.list) { showToast(drX().fail, "err"); return; }
      isData = res;
      isAt = Date.now();
      isRender();
      var w = res.watered || [];
      if (!w.length) { return; }
      try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("success"); } } catch (e) {} tovush("suv");
      var osgan = Object.keys(res.grew || {}), matn = x.ok, kayf = "yaxshi";
      if (osgan.length) { matn = x.grew(isNom(osgan[0]), x.st[res.grew[osgan[0]]]); kayf = "zor"; }
      if (res.crop) { matn = (osgan.length ? matn + " " : "") + x.got(res.crop); kayf = "zor"; }
      isDe(matn, kayf);
      if (osgan.length || res.crop) { showToast(matn, "ok"); }
      // Suv tomchilari: hammasi sug'orilganda qator bo'ylab ketma-ket
      w.forEach(function (k, i) {
        var el = document.querySelector('.is-c[data-k="' + k + '"]');
        if (!el) { return; }
        var suv = drEl("span", "is-suv");
        for (var n = 0; n < 5; n++) { suv.appendChild(drEl("i")); }
        el.querySelector(".is-ph").appendChild(suv);
        el.style.setProperty("--kech", i * 90 + "ms");
        el.classList.add(res.grew && res.grew[k] != null ? "osdi" : "ichdi");
        setTimeout(function () { suv.remove(); }, 1200 + i * 90);
      });
    });
  }

  // Hosilni galleonga: faqat butun beshliklar, qoldiq zaxirada qoladi (egasi, 2026-10-31)
  function isSot() {
    var x = isX(), r = isData.rate || 5, g = Math.floor((isData.hosil || 0) / r);
    if (isBusy || g < 1) { return; }
    testAsk(x.sotQ + "\n\n" + x.sotM(g * r, g), function () {
      isBusy = true;
      isPost({ sell: 1 }, function (res) {
        isBusy = false;
        if (!res || !res.list) { showToast(drX().fail, "err"); return; }
        isData = res;
        isAt = Date.now();
        try { if (wal && typeof res.gal === "number") { wal.galleons = res.gal; } } catch (e) {}
        try { if (qrData && typeof res.gal === "number") { qrData.gal = res.gal; qrData.hosil = res.hosil; } } catch (e) {}
        try { msGal = res.gal; } catch (e) {}
        isRender();
        if (res.sold) {
          try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("success"); } } catch (e) {} tovush("galleon");
          isDe(x.sotOk(res.sold), "zor");
          showToast(x.sotOk(res.sold));
        }
      });
    });
  }

  // Javon: har qatorda uchta tuvak yonma-yon, ostida taxta va yozuvlari. Chanqagani bosilsa sug'oriladi, sug'orilgani bosilsa holatini aytadi.
  function isRender() {
    var x = isX(), box = $("is-grid"), d = isData, all = $("is-all");
    box.innerHTML = "";
    var sot = $("is-sot"), rt = (d && d.rate) || 5, sg = d ? Math.floor((d.hosil || 0) / rt) : 0;
    sot.classList.toggle("hidden", sg < 1);
    if (sg > 0) {
      sot.innerHTML = "";
      sot.appendChild(xnIk("barg"));
      var st = drEl("span", "");
      st.appendChild(drEl("b", "", x.sot(sg * rt, sg)));
      st.appendChild(drEl("small", "", x.sotS));
      sot.appendChild(st);
      sot.appendChild(xnIk("ong"));
    }
    if (!d) { $("is-sum").textContent = ""; $("is-hosil").textContent = ""; all.classList.add("hidden"); box.appendChild(drEl("div", "xn-soya")); return; }
    var bor = d.list.filter(function (q) { return q.got; }), kut = isKutmoqda(), hs = $("is-hosil");
    $("is-sum").textContent = x.sum(bor.length, d.list.length);
    hs.textContent = "";
    var hq = drEl("span", "xn-son hosil");
    hq.appendChild(xnIk("barg")); hq.appendChild(drEl("b", "", String(d.hosil || 0)));
    hq.setAttribute("aria-label", x.hosil(d.hosil || 0));
    hs.appendChild(hq);
    all.classList.toggle("hidden", !kut);              // hammasi sug'orilgan bo'lsa tugma emas, professor aytadi
    all.textContent = x.all + " (" + kut + ")";
    var qator = null;
    bor.forEach(function (q, i) {
      if (i % 3 === 0) { qator = drEl("div", "is-javon"); box.appendChild(qator); }
      var c = drEl("button", "is-c" + (q.today ? "" : " chanqoq"));
      c.type = "button";
      c.setAttribute("data-k", q.kod);
      var ph = drEl("span", "is-ph"), im = document.createElement("img");
      im.alt = ""; im.loading = "lazy"; im.src = isImg(q.kod, q.stage);
      ph.appendChild(im);
      ph.appendChild(xnIk(q.today ? "bajar" : "tomchi", "is-hol"));
      c.appendChild(ph);
      c.appendChild(drEl("b", "", isNom(q.kod)));
      var jami = q.stage === 1 ? 7 : 3, qilingan = q.stage === 0 ? q.watered : q.stage === 1 ? q.watered - 3 : 3 - q.crop;
      c.appendChild(xnBolak(jami, Math.max(0, qilingan)));
      c.appendChild(drEl("small", "", x.st[q.stage]));
      c.setAttribute("aria-label", isNom(q.kod) + ", " + x.st[q.stage] + ", " + (q.today ? x.done : x.water));
      c.addEventListener("click", function () { if (q.today) { isDe(x.hol(isNom(q.kod), q, x.st[q.stage]), "yaxshi"); } else { isAct(q.kod); } });
      qator.appendChild(c);
    });
    $("is-qulf").innerHTML = "";
    qrQulflar($("is-qulf"), d.list.filter(function (q) { return !q.got; }), isImg, function (q) { return x.lock(q.need); }, x, "osimlik", !bor.length);
  }

  // Dars oxirida yangi urug' chiqdi (har uchinchi dars)
  function isSeed(level) {
    var k = IS_TARTIB[Math.floor(level / 3) - 1];
    isAt = 0;
    if (k) { setTimeout(function () { showToast(isX().seed(isNom(k))); }, 900); }
  }

  function isSetup() {
    $("is-back").addEventListener("click", function () {
      $("scr-issiq").classList.add("hidden");
      if (isKel === "fan") { isKel = "hub"; fanOpen("osimlik"); } else { openHub(); }
    });
    $("is-all").addEventListener("click", function () { isAct("all"); });
    $("is-sot").addEventListener("click", isSot);
  }

  isSetup();
