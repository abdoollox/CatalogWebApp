/* Onlayn, SVG chizmalar, xabar oynalari, film yuborish, chizish
   Ilova kodi bir necha faylga bo'lingan; hammasi BIR umumiy maydonda ishlaydi
   va index.html dagi TARTIBDA yuklanadi. Yuklanish paytida keyingi fayldagi
   narsani chaqirmang - tekshiruv: tools/tartib.js */
"use strict";
  /* ---------- ONLAYN ----------
     Ilova ochiq turganda serverga har 30 soniyada "shu yerdaman" yuboriladi.
     Chatdagi onlayn belgisi shunga qaraydi - odam chatga kirmagan bo'lsa ham
     ilovada bo'lsa, onlayn ko'rinadi. Ilova yashirilsa/yopilsa - darhol oflayn.
     text/plain - brauzer oldindan "ruxsat so'rovi" yubormasin (keepalive bilan
     yopilish paytida ham yetib boradi). */
  var API_PRESENCE = "https://bot.tizimshunos.uz/api/presence";
  var presenceTimer = null;
  var presenceLast = { off: null, t: 0 };

  function presencePing(off) {
    var initData = "";
    try { initData = (tg && tg.initData) || ""; } catch (e) {}
    if (!initData || !window.fetch) { return; }
    // Bir xil holat qisqa vaqtda qayta yuborilmaydi (oyna tez-tez yashirinib-ochilsa)
    var now = Date.now();
    if (presenceLast.off === !!off && now - presenceLast.t < 5000) { return; }
    presenceLast = { off: !!off, t: now };
    try {
      window.fetch(API_PRESENCE, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({ initData: initData, off: off ? 1 : 0 }),
        keepalive: true
      }).then(function (r) { if (r.status === 403 && !off) { sesEski(false); } })["catch"](function () {});
    } catch (e) {}
  }

  /* Telegram ruxsatnomasi 24 soat yashaydi. Ilova bir kundan ortiq ochiq tursa server hamma so'rovni rad etadi (bad_auth):
     film sahifasi ochilmay, yuklab olish taklif qilinardi (egasi, 2026-12-25). Yangilashning yagona yo'li - yopib qayta ochish.
     majbur - odam biror narsa bosgan; aks holda bir marta eslatiladi. */
  var SES_TX = {
    uz: ["Ilovani qayta oching", "Ilova bir kundan beri ochiq turgani uchun aloqa uzilgan. Yopib, qayta ochsangiz, hammasi ishlaydi.", "Yopish", "Keyinroq"],
    ru: ["Откройте приложение заново", "Приложение открыто больше суток, и связь прервалась. Закройте его и откройте снова, всё заработает.", "Закрыть", "Позже"],
    en: ["Reopen the app", "The app has been open for more than a day, so the connection expired. Close it and open it again, and everything will work.", "Close", "Later"]
  };
  var sesAytildi = false;
  function sesEski(majbur) {
    if (sesAytildi && !majbur) { return; }
    sesAytildi = true;
    var x = SES_TX[lang] || SES_TX.uz;
    testAsk(x[1], function () { try { tg.close(); } catch (e) {} }, { title: x[0], ok: x[2], no: x[3] });
  }

  function presenceStart() {
    if (presenceTimer) { return; }
    presencePing(false);
    presenceTimer = setInterval(function () {
      if (!document.hidden) { presencePing(false); }
    }, 30000);
    document.addEventListener("visibilitychange", function () { presencePing(document.hidden); });
    window.addEventListener("pagehide", function () { presencePing(true); });
  }

  function openCup() {
    if (!cupData) { return; }
    tovush("qum");
    try { sqDone("cup"); } catch (e) {}
    renderCupScreen();
    stopSortTimer();
    $("scr-cat").classList.add("hidden");
    $("scr-prof").classList.add("hidden");
    $("scr-detail").classList.add("hidden");
    $("scr-cup").classList.remove("hidden");
    try { window.scrollTo(0, 0); } catch (e) {}
    cupRefresh(function () { if (!$("scr-cup").classList.contains("hidden")) { renderCupScreen(); } });
  }

  function closeCup() {
    $("scr-cup").classList.add("hidden");
    try { if (sqBack()) { return; } } catch (e) {}
    openCatalog(lang, false);
  }

  function reportHouse(id) { report("house", id); }

  function reportWand(w) { report("wand", w.wood + "_" + w.core + "_" + w.flex); }

  /* ---------- SVG CHIZMALAR ----------
     currentColor ishlatadi — fakultet rangiga o'zi moslashadi.        */

  // Tayoqcha. Kvadrat nisbatda (100x100) chizilgan, chunki barcha uyalar kvadrat:
  // ochilish 104px, profil kartasi 62px, mashhur sehrgar yonida 44px.
  // Avval 240x40 (6:1) edi va kvadrat uyada ingichka chiziqchaga aylanardi.
  var SVG_WAND =
    '<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<path d="M33.02 84.83 L57.16 29.67 L58.84 30.33 L38.98 87.17 Z" ' +
        'fill="currentColor" fill-opacity=".18" stroke="currentColor" stroke-width="1.6" ' +
        'stroke-linejoin="round"/>' +
      '<path d="M40.9 81.46 L35.5 79.34 M42.25 77.47 L37.23 75.49 M43.61 73.47 L38.95 71.65" ' +
        'stroke="currentColor" stroke-width="1.3" stroke-opacity=".6" stroke-linecap="round"/>' +
      '<path d="M63 14 L64.84 20.16 L71 22 L64.84 23.84 L63 30 L61.16 23.84 L55 22 L61.16 20.16 Z" ' +
        'fill="currentColor" fill-opacity=".9"/>' +
      '<path d="M77 28.5 L78.06 31.94 L81.5 33 L78.06 34.06 L77 37.5 L75.94 34.06 L72.5 33 ' +
        'L75.94 31.94 Z" fill="currentColor" fill-opacity=".55"/>' +
      '<path d="M50 12.8 L50.74 15.26 L53.2 16 L50.74 16.74 L50 19.2 L49.26 16.74 L46.8 16 ' +
        'L49.26 15.26 Z" fill="currentColor" fill-opacity=".4"/>' +
    '</svg>';

  // Ollivander javoni: tayoqcha qutilari, bittasi tortib olingan
  var SVG_SHELF =
    '<svg viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<g stroke="currentColor" stroke-width="1.3" stroke-opacity=".38">' +
        '<rect x="14" y="12" width="52" height="17" rx="2"/>' +
        '<rect x="74" y="12" width="52" height="17" rx="2"/>' +
        '<rect x="134" y="12" width="52" height="17" rx="2"/>' +
        '<rect x="14" y="37" width="52" height="17" rx="2"/>' +
        '<rect x="134" y="37" width="52" height="17" rx="2"/>' +
        '<rect x="14" y="96" width="52" height="17" rx="2"/>' +
        '<rect x="74" y="96" width="52" height="17" rx="2"/>' +
        '<rect x="134" y="96" width="52" height="17" rx="2"/>' +
        '<rect x="14" y="121" width="52" height="17" rx="2"/>' +
        '<rect x="74" y="121" width="52" height="17" rx="2"/>' +
        '<rect x="134" y="121" width="52" height="17" rx="2"/>' +
      '</g>' +
      '<g stroke="currentColor" stroke-width="1.1" stroke-opacity=".2">' +
        '<path d="M8 33 H192 M8 92 H192 M8 117 H192"/>' +
      '</g>' +
      '<rect x="58" y="63" width="84" height="24" rx="3" ' +
        'fill="currentColor" fill-opacity=".10" stroke="currentColor" stroke-width="1.5"/>' +
      '<path d="M70 75 L126 75 L131 75" stroke="currentColor" stroke-width="2" ' +
        'stroke-linecap="round" stroke-opacity=".9"/>' +
      '<circle cx="133" cy="75" r="2.6" fill="currentColor"/>' +
      '<circle cx="133" cy="75" r="6.5" fill="currentColor" fill-opacity=".16"/>' +
    '</svg>';

  function drawSvg(el, svg, cls) {
    if (!el) { return; }
    el.className = cls;
    el.innerHTML = svg;
  }

  var IMG_DIR = "img/";
  var HAT_IMG = "sorting_hat.png";

  // Gerbni chizadi. Rasm topilmasa — belgiga qaytadi.
  function paintCrest(el, houseId, fallback) {
    if (!el) { return; }
    el.innerHTML = "";
    var h = HOUSES[houseId];
    var file = h && h.img;
    if (!file) { el.textContent = fallback; return; }

    var img = document.createElement("img");
    img.src = IMG_DIR + file;
    img.alt = "";
    img.onerror = function () {
      this.onerror = null;
      this.remove();
      el.textContent = fallback;
    };
    el.appendChild(img);
  }

  function paintHat(el) {
    if (!el) { return; }
    el.innerHTML = "";
    var img = document.createElement("img");
    img.src = IMG_DIR + HAT_IMG;
    img.alt = "";
    img.className = "hat-img";
    img.onerror = function () {
      this.onerror = null;
      this.remove();
      el.textContent = "?";
      el.className = "hat-mark";
    };
    el.className = "hat-mark bare";
    el.appendChild(img);
  }

  // Natija chiqqanda bo'sh joy ko'rinmasligi uchun. Ochilishda faqat o'z gerbi (birinchi ekrandagi film rasmlariga xalal bermasin),
  // qolganlari va qalpoq - sahifa yuklanib bo'lgach yoki saralash boshlanganda (crestsHammasi).
  function crestYukla(f) { if (f) { try { new Image().src = IMG_DIR + f; } catch (e) {} } }
  function crestsHammasi() {
    ["gryffindor", "slytherin", "ravenclaw", "hufflepuff"].forEach(function (h) { crestYukla(HOUSES[h].img); });
    crestYukla(HAT_IMG);
  }
  function preloadCrests() {
    var uy = readLocalHouse(), keyin = function () { setTimeout(crestsHammasi, 4000); };
    if (uy) { crestYukla(HOUSES[uy].img); }
    if (document.readyState === "complete") { keyin(); } else { window.addEventListener("load", keyin); }
  }

  function validHouse(v) { return v && HOUSES[v] && v !== "none" ? v : null; }

  function readLocalHouse() {
    try { return validHouse(window.localStorage.getItem(HOUSE_KEY)); }
    catch (e) { return null; }
  }

  function validWand(v) {
    if (!v) { return null; }
    var o = v;
    if (typeof v === "string") {
      try { o = JSON.parse(v); } catch (e) { return null; }
    }
    if (!o || !WOODS[o.wood] || !CORES[o.core] || !FLEX[o.flex]) { return null; }
    return { wood: o.wood, core: o.core, flex: o.flex };
  }

  function readLocalWand() {
    try { return validWand(window.localStorage.getItem(WAND_KEY)); }
    catch (e) { return null; }
  }

  function setWand(w) {
    var v = validWand(w);
    if (!v) { return; }
    wand = v;
    var raw = JSON.stringify(v);
    try { window.localStorage.setItem(WAND_KEY, raw); } catch (e) {}
    if (cloudOk) {
      try { tg.CloudStorage.setItem(WAND_KEY, raw, function () {}); } catch (e) {}
    }
  }

  function setHouse(id) {
    var v = validHouse(id) || "none";
    house = v;
    applyHouse(v);
    try { window.localStorage.setItem(HOUSE_KEY, v); } catch (e) {}
    if (cloudOk) {
      try { tg.CloudStorage.setItem(HOUSE_KEY, v, function () {}); } catch (e) {}
    }
  }

  function load(done) {
    var localLang = readLocalLang();
    var houseChanged = false;

    if (!hasCloud()) { done(localLang, false); return; }
    cloudOk = true;

    var fired = false;
    function once(l) {
      if (!fired) { fired = true; done(l, houseChanged); return; }
      // Bulut kechikib kelgan bo'lsa ham fakultet yangilansin
      if (houseChanged) { houseChanged = false; refreshHouseView(); }
    }
    setTimeout(function () { once(localLang); }, 1200);

    try {
      tg.CloudStorage.getItems([KEY, LANG_KEY, HOUSE_KEY, WAND_KEY], function (err, vals) {
        var l = localLang;
        if (!err && vals) {
          if (vals[KEY]) { absorb(vals[KEY].split(",")); writeLocal(); }
          var cl = validLang(vals[LANG_KEY]);
          if (!l && cl) { l = cl; try { window.localStorage.setItem(LANG_KEY, cl); } catch (e) {} }
          // Fakultet uchun bulut asosiy manba: qurilmalar orasida
          // yagona bo'lishi kerak, shuning uchun lokal qiymatni almashtiradi.
          var ch = validHouse(vals[HOUSE_KEY]);
          if (ch && ch !== house) {
            house = ch;
            applyHouse(ch);
            try { window.localStorage.setItem(HOUSE_KEY, ch); } catch (e) {}
            houseChanged = true;
          }
          var cw = validWand(vals[WAND_KEY]);
          if (cw) {
            var same = wand && wand.wood === cw.wood && wand.core === cw.core && wand.flex === cw.flex;
            if (!same) {
              wand = cw;
              try { window.localStorage.setItem(WAND_KEY, JSON.stringify(cw)); } catch (e) {}
              houseChanged = true;
            }
          }
        }
        once(l);
      });
    } catch (e) { once(localLang); }
  }

  // Fakultet o'zgargach ochiq ekranni qayta chizadi
  function refreshHouseView() {
    if (!$("scr-prof").classList.contains("hidden")) { renderProfile(); }
    else if (!$("scr-cat").classList.contains("hidden")) { renderCatalog(); }
  }

  function persist(cb) {
    writeLocal();
    if (!cloudOk) { if (cb) { cb(); } return; }

    var fired = false;
    function once() { if (!fired) { fired = true; if (cb) { cb(); } } }
    setTimeout(once, 1200);

    try { tg.CloudStorage.setItem(KEY, list().join(","), once); }
    catch (e) { once(); }
  }

  /* ---------- HARAKATLAR ---------- */

  // Kartaga bosilganda tasdiq so'raladi — tasodifiy teginishdan himoya
  /* ---------- XABAR OYNALARI ---------- */

  // Xabarlar bir-birini o'chirmaydi - bir vaqtda bir nechtasi ko'rinishi mumkin.
  function addNote(el, life) {
    var box = $("notes");
    if (!box) { return null; }
    box.appendChild(el);
    // Brauzer o'lchamni hisoblab ulgursin, keyin ochamiz
    setTimeout(function () { el.classList.add("on"); }, 20);
    setTimeout(function () { dismissNote(el); }, life);
    return el;
  }

  // Xabarni vaqtidan oldin yopadi ("Yuborilmoqda..." natija kelgach qolib
  // ketmasligi uchun kerak).
  function dismissNote(el) {
    if (!el || !el.parentNode) { return; }
    el.classList.remove("on");
    setTimeout(function () {
      if (el.parentNode) { el.parentNode.removeChild(el); }
    }, 260);
  }

  function showToast(text, kind) {
    var el = document.createElement("div");
    el.className = "note" + (kind ? " " + kind : "");
    el.textContent = text;
    return addNote(el, 3400);
  }

  /* «Bekor qilish» tugmasi (filmni chatdan qaytarish) 2026-10-17 da olib tashlandi (egasi): film kartasi endi
     pleyerni ochadi, botga yuborish - alohida, ongli tugma (yuklab olish); behosdan bosilib ketmaydi. */

  /* ---------- FILM YUBORISH ---------- */

  // Eski usul: botga o'tish. Ilova YOPILADI. Telegram tashqarisida yoki
  // API ishlamay qolganda zaxira yo'l sifatida qoladi.
  //
  // belgilash === false: film yetib BORMASLIGI aniq (masalan obuna yo'q).
  // Qolgan hollarda natijani bilmaymiz - ilova yopiladi va javob kelmaydi -
  // shuning uchun eski xatti-harakat saqlanadi.
  function openInBot(id, belgilash) {
    // `web_` - bot jadvalga film WebApp'dan olinganini yozadi
    var link = "https://t.me/" + BOT + "?start=web_" + id + "_" + lang;
    if (belgilash !== false) {
      watched[key(id)] = true;
      renderCatalog();
    }
    persist(function () {
      if (tg && tg.openTelegramLink) { tg.openTelegramLink(link); tg.close(); }
      else { window.open(link, "_blank"); }
    });
  }

  var sending = false;

  /* ---------- SIFAT TANLASH (egasi, 2026-10-04) ----------
     Har film bosilganda "Full HD / HD" so'raladi - har safar, eslab qolinmaydi. Bizda yo'q
     sifat qulflangan ko'rinadi. Qaysi sifat borligi botdan olinadi (/api/films, hajmi bilan);
     javob kelmagan bo'lsa Full HD bor deb hisoblanadi (avvalgi holat). */
  var API_FILMS = "https://bot.tizimshunos.uz/api/films";
  var QS_LIST = [["fhd", "Full HD", "1080p"], ["hd", "HD", "720p"], ["sd", "SD", "480p"]];     // SD - 2026-10-07 (egasi)
  var QS_TX = {
    uz: { ask: "Sifatni tanlang", soon: "Tez orada", close: "Yopish", note: "Film bot chatiga yuboriladi." },
    ru: { ask: "Выберите качество", soon: "Скоро", close: "Закрыть", note: "Фильм придёт в чат с ботом." },
    en: { ask: "Choose the quality", soon: "Coming soon", close: "Close", note: "The film is sent to your bot chat." }
  };
  var qsData = null, qsAsked = false;
  /* Dublyaj (egasi, 2026-10-07): o'zbekcha filmlar ikki xil dublyajda - MY5 TV va ZO'R TV. Sifat oynasining
     tepasida tanlanadi; faqat filmda ikkalasi ham bo'lsa ko'rinadi. Serverda asosiy dublyaj kaliti "hp1_uz",
     boshqasi "hp1_uz~zor" (hpfilms.py). Har safar asosiysidan boshlanadi. */
  var qsDubs = { my5: "MY5 TV", zor: "ZO'R TV" }, qsMain = "my5", qsDub = null;
  var QS_DUB_TX = { uz: "Dublyaj", ru: "Дубляж", en: "Dubbing" };

  function qsKey(id, dub) { return id + "_" + lang + (dub && dub !== qsMain ? "~" + dub : ""); }

  // Dublyajlar ro'yxati - asosiysi birinchi. O'zbekcha filmda tanlov DOIM ko'rinadi (egasi, 2026-10-07):
  // fayli hali yo'q dublyaj ham turadi ("Tez orada"), tanlansa sifatlari qulflangan chiqadi.
  function qsDubList(id) {
    if (!qsData || lang !== "uz") { return []; }
    var hammasi = [qsMain].concat(Object.keys(qsDubs).filter(function (d) { return d !== qsMain; }));
    return hammasi.some(function (d) { return !!qsData[qsKey(id, d)]; }) ? hammasi : [];
  }

  function qsLoad() {
    if (qsAsked || !window.fetch) { return; }
    qsAsked = true;
    try { qsData = JSON.parse(window.localStorage.getItem("hp_films") || "null"); } catch (e) { qsData = null; }
    window.fetch(API_FILMS).then(function (r) { return r.json(); }).then(function (res) {
      if (!res || !res.ok || !res.films) { return; }
      qsData = res.films;
      if (res.dubs) { qsDubs = res.dubs; qsMain = res.dub_main || qsMain; }
      try { window.localStorage.setItem("hp_films", JSON.stringify(qsData)); } catch (e) {}
    })["catch"](function () {});
  }

  function qsFilmName(id) {
    var all = MOVIES.concat(MOVIES_FB);
    for (var i = 0; i < all.length; i++) {
      if (all[i].id === id) { return all[i][lang] || all[i].uz || ""; }
    }
    return "";
  }

  function qsClose() { $("qs").classList.add("hidden"); }

  function play(id) {
    if (sending) { return; }
    var el = $("qs"), x = QS_TX[lang] || QS_TX.uz;
    // .screen ichida position:fixed siljiydi - oyna body ning o'zida turishi kerak
    if (el.parentNode !== document.body) { document.body.appendChild(el); }
    if (!el.getAttribute("data-on")) {
      el.setAttribute("data-on", "1");
      $("qs-close").onclick = qsClose;
      el.addEventListener("click", function (e) { if (e.target === el) { qsClose(); } });
    }
    $("qs-kick").textContent = x.ask;
    $("qs-title").textContent = qsFilmName(id);
    el.setAttribute("data-film", id);
    $("qs-note").textContent = x.note;
    $("qs-close").textContent = x.close;
    // Dublyaj tanlovi: filmda ikkalasi bo'lsa tepada ikki tugma
    var dl = qsDubList(id), dbox = $("qs-dubs");
    // Boshida fayli bor birinchi dublyaj tanlangan bo'ladi
    qsDub = dl.length > 1 ? (dl.filter(function (d) { return !!qsData[qsKey(id, d)]; })[0] || dl[0]) : null;
    dbox.classList.toggle("hidden", dl.length < 2);
    $("qs-dub-l").classList.toggle("hidden", dl.length < 2);
    $("qs-dub-l").textContent = QS_DUB_TX[lang] || QS_DUB_TX.uz;
    function dubChiz() {
      dbox.innerHTML = "";
      dl.forEach(function (d) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = d === qsDub ? "on" : "";
        b.textContent = qsDubs[d] || d;
        if (!qsData[qsKey(id, d)]) {
          var tez = document.createElement("small");
          tez.textContent = x.soon;
          b.appendChild(tez);
        }
        b.onclick = function () {
          if (d === qsDub) { return; }
          qsDub = d;
          dubChiz();
          qatorChiz();
          try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.selectionChanged(); } } catch (e) {}
        };
        dbox.appendChild(b);
      });
    }
    function qatorChiz() {
    var bor = qsData ? (qsData[qsKey(id, qsDub)] || {}) : { fhd: 0 };
    var box = $("qs-list");
    box.innerHTML = "";
    QS_LIST.forEach(function (q) {
      var ok = Object.prototype.hasOwnProperty.call(bor, q[0]);
      var b = document.createElement("button");
      b.type = "button";
      b.className = "qs-row" + (ok ? "" : " lock");
      b.disabled = !ok;
      // Hajm o'rtada, katta raqam bilan (egasi, 2026-10-07: o'rtada bo'sh joy qolardi)
      b.innerHTML = '<span class="qs-tx"><b></b><small></small></span><span class="qs-hajm"><b></b><i></i></span><span class="qs-ic"></span>';
      b.querySelector(".qs-tx b").textContent = q[1];
      var mb = ok && bor[q[0]] ? Math.round(bor[q[0]] / 1048576) : 0;
      b.querySelector("small").textContent = ok ? q[2] : x.soon;
      b.querySelector(".qs-hajm b").textContent = mb ? String(mb) : "";
      b.querySelector(".qs-hajm i").textContent = mb ? "MB" : "";
      b.querySelector(".qs-ic").innerHTML = ok
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12M6.5 11l5.5 5.5 5.5-5.5M5 20h14"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17 9V7A5 5 0 0 0 7 7v2a3 3 0 0 0-3 3v7a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-7a3 3 0 0 0-3-3M9 7a3 3 0 0 1 6 0v2H9z"/></svg>';
      if (ok) { b.onclick = function () { qsClose(); playSend(id, q[0], qsDub); }; }
      box.appendChild(b);
    });
    }
    if (dl.length > 1) { dubChiz(); }
    qatorChiz();
    el.classList.remove("hidden");
    try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.selectionChanged(); } } catch (e) {}
  }

  // til - pleyerdan (u yerda til ilova tilidan boshqa tanlangan bo'lishi mumkin); tugadi(ok, javob) - natija nima bo'lsa
  // ham chaqiriladi; muvaffaqiyatda true qaytarsa - oddiy «yuborildi» xabari chiqmaydi (pleyer o'zinikini ko'rsatadi)
  function playSend(id, q, dub, til, tugadi) {
    var fin = function (ok, res) { if (tugadi) { try { return tugadi(ok, res); } catch (e) {} } };
    if (sending) { return; }
    var t = T[lang];
    var init = "";
    try { init = (tg && tg.initData) || ""; } catch (e) {}
    if (!init || !window.fetch) { kqFilmXato(); openInBot(id); return; }

    sending = true;
    var pending = showToast(t.sending);

    window.fetch(API_SEND, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Telegram-Init-Data": init },
      body: JSON.stringify({ movie_id: id, lang: til || lang, q: q, dub: dub || undefined, ui: lang })
    }).then(function (r) { return r.json(); }).then(function (res) {
      sending = false;
      dismissNote(pending);

      if (res && res.ok) {
        // Belgi endi HAQIQIY: film chindan yuborilgandan keyin qo'yiladi.
        // Ilgari u bosilgan zahoti qo'yilardi - obuna yo'q bo'lsa ham.
        watched[key(id)] = true;
        renderCatalog();
        persist();
        if (fin(true, res) !== true) { showToast(t.sentTo(res.title || ""), "ok"); }
        yqHodisa("film");      // kutubxona yo'riqnomasi (09-yoriqnoma-kutubxona.js) film kelishini kutadi
        return;
      }

      fin(false, res);
      kqFilmXato();
      var err = res && res.error;
      if (err === "bad_auth") { sesEski(true); return; }
      if (err === "not_ready") { showToast(t.notReadyMsg, "err"); return; }
      // Film manbada topilmadi: botga o'tish ham yordam bermaydi, adminlar xabardor
      if (err === "film_missing") { showToast(t.filmMissing, "err"); return; }
      // Obuna yo'q: bot filmni emas, obuna taklifini ko'rsatadi -
      // shuning uchun "ko'rilgan" deb belgilamaymiz.
      if (err === "not_subscribed") {
        showToast(t.notSubscribed, "err");
        openInBot(id, false);
        return;
      }
      openInBot(id);   // qolgan xatolarda jim eski usulga o'tamiz
    })["catch"](function () {
      sending = false;
      fin(false);
      dismissNote(pending);
      kqFilmXato();
      openInBot(id);
    });
  }

  /* ---------- CHIZISH ---------- */

  /* Rasm yuklanmasa darhol taslim bo'lmaymiz. Ilgari karta rasmni birinchi xatodayoq
     olib tashlardi — internet bir lahza uzilsa yoki GitHub sekin javob bersa, plakatlar
     ilova qayta ochilguncha yo'qolib qolardi (2026-09-27, Mac Telegram). Endi: zaxira
     manzillar ketma-ket (masalan ruscha -> o'zbekcha), OXIRGISI esa 1.5 / 4 / 8 soniyadan
     keyin qayta so'raladi; shundan keyingina rasm olib tashlanadi.
     onStep(i, url) — har yangi manzilga o'tilganda (masalan uslubni moslash uchun). */
  var IMG_RETRY = [1500, 4000, 8000];
  function imgTry(img, urls, onStep) {
    var list = [];
    urls.forEach(function (u) { if (list.indexOf(u) === -1) { list.push(u); } });
    var at = 0, tries = 0;
    function go(url) {
      if (onStep) { try { onStep(at, url); } catch (e) {} }
      img.src = url;
    }
    img.onerror = function () {
      if (at < list.length - 1) { at++; go(list[at]); return; }
      if (tries < IMG_RETRY.length) {
        var wait = IMG_RETRY[tries++];
        setTimeout(function () {
          if (!img.parentNode) { return; }           // karta allaqachon qayta chizilgan
          img.src = list[at] + (list[at].indexOf("?") === -1 ? "?" : "&") + "r=" + tries;
        }, wait);
        return;
      }
      img.onerror = null;
      if (img.parentNode) { img.parentNode.removeChild(img); }
    };
    go(list[0]);
  }

  // Yengil nusxa (webp, ~55% kichik) birinchi, ochilmasa - asl jpg. Faqat webp nusxasi bor papkalar uchun: img/yol, img/sort, img/wide/fb1
  function rasmTez(jpg) { return [jpg.replace(/\.jpg$/, ".webp"), jpg]; }

  function poster(id) {
    return "img/" + id + "_" + lang + ".jpg?v=3";
  }

  // Film shu tilda yuklanganmi? NOT_READY ro'yxati catalog.py dan
  // generatsiya qilinadi: u yerda message_id = 0 bo'lgan filmlar.
  function isReady(id) {
    var yoq = (typeof NOT_READY !== "undefined" && NOT_READY && NOT_READY[lang]) || [];
    for (var i = 0; i < yoq.length; i++) { if (yoq[i] === id) { return false; } }
    return true;
  }

  function nextIndex() {
    for (var i = 0; i < MOVIES.length; i++) {
      if (isReady(MOVIES[i].id) && !watched[key(MOVIES[i].id)]) { return i; }
    }
    return -1;
  }

  /* Til tanlash - ilovaning birinchi ko'rinishi: orqada film afishalari, pastda (barmoq yetadigan joyda) uch til.
     Telegram tili ma'lum bo'lsa o'sha til oq tugmada birinchi turadi. */
  var LANG_TX = { uz: "Filmlar o'zbek tilida", ru: "Фильмы на русском", en: "Films in English" };
  function langTaxmin() {
    var c = "";
    try { c = String((tgUser() || {}).language_code || "").slice(0, 2).toLowerCase(); } catch (e) {}
    return LANG_TX[c] ? c : "uz";
  }
  function renderLangs() {
    var box = $("lang-list"), dv = $("lang-devor"), bir = langTaxmin();
    var bosh = { uz: "Qaysi tilda ko'rasiz?", ru: "На каком языке смотрите?", en: "Which language do you watch in?" };
    $("lang-t").textContent = bosh[bir];
    $("lang-s").textContent = ["uz", "ru", "en"].filter(function (l) { return l !== bir; }).map(function (l) { return bosh[l]; }).join("\n");
    dv.innerHTML = "";
    // loading=lazy: ekran yashirin bo'lsa (til tanlangan odam) rasmlar umuman so'ralmaydi
    [["hp6", "hp1", "hp8"], ["hp3", "hp5", "hp2"], ["hp4", "fb1", "hp7"]].forEach(function (ust) {
      var u = document.createElement("span");
      ust.forEach(function (id) {
        var im = document.createElement("img");
        im.loading = "lazy"; im.alt = ""; im.decoding = "async";
        im.src = "img/" + id + "_uz.jpg?v=3";
        u.appendChild(im);
      });
      dv.appendChild(u);
    });
    box.innerHTML = "";
    LANGS.slice().sort(function (a, b) { return (b.code === bir) - (a.code === bir); }).forEach(function (l) {
      var b = document.createElement("button"), nm = document.createElement("span"), strong = document.createElement("b"), small = document.createElement("small");
      b.type = "button";
      b.className = "lang-btn" + (l.code === bir ? " bir" : "");
      b.lang = l.code;
      nm.className = "lang-name";
      strong.textContent = l.name;
      small.textContent = LANG_TX[l.code];
      nm.appendChild(strong);
      nm.appendChild(small);
      b.appendChild(nm);
      b.insertAdjacentHTML("beforeend", '<svg class="lang-oq" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.59 16.58L13.17 12L8.59 7.41L10 6l6 6l-6 6z"/></svg>');
      b.addEventListener("click", function () { openCatalog(l.code, true); });
      box.appendChild(b);
    });
  }

  var LIB_TITLE = { uz: "Kutubxona", ru: "Библиотека", en: "Library" };
  var SERIES_TITLE = {
    hp: { uz: "Garri Potter", ru: "Гарри Поттер", en: "Harry Potter" },
    fb: { uz: "Fantastik maxluqlar", ru: "Фантастические твари", en: "Fantastic Beasts" }
  };
  var FILM_WORD = { uz: "film", ru: "фильма", en: "films" };
  var SEEN_WORD = { uz: "Ko'rilgan", ru: "Просмотрено", en: "Watched" };
  var SOON_TILES = [
    { key: "series", icon: "M3.5 7.5h17v11h-17z M8.5 3.5l3.5 4 3.5-4",
      name: { uz: "Seriallar", ru: "Сериалы", en: "Series" },
      sub: { uz: "Dekabr, 2026", ru: "Декабрь 2026", en: "December 2026" } },
    { key: "music", icon: "M9 18V6l10-2v12 M9 18a2.5 2.5 0 1 1-5 0a2.5 2.5 0 1 1 5 0 M19 16a2.5 2.5 0 1 1-5 0a2.5 2.5 0 1 1 5 0",
      name: { uz: "Soundtrack", ru: "Саундтреки", en: "Soundtracks" }, sub: null },
    { key: "books", icon: "M12 6.5c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5c2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5z M12 6.5v13",
      name: { uz: "Kitoblar", ru: "Книги", en: "Books" }, sub: null }
  ];

  // ==MS==
