/* Soundtrack: javon, albom, pleyer, like'lar
   Ilova kodi bir necha faylga bo'lingan; hammasi BIR umumiy maydonda ishlaydi
   va index.html dagi TARTIBDA yuklanadi. Yuklanish paytida keyingi fayldagi
   narsani chaqirmang - tekshiruv: tools/tartib.js */
"use strict";
  /* ---------- SOUNDTRACK ----------
     Albomlar ro'yxati serverdan (/api/music) keladi. Fayllar filmlar kabi yopiq
     Telegram kanalida turadi, server ularni oqim bilan uzatadi (ilovada ham,
     GitHub'da ham musiqa fayli YO'Q). Ikki yo'l: ilova ichida tinglash va butun
     albomni / bitta trekni Telegram chatga yuborish (u yerda ekran o'chsa ham chaladi).
     HOZIRCHA BEPUL. Keyin butun albom galleonga bir marta ochiladi (server: album_open). */
  var API_MUSIC = "https://bot.tizimshunos.uz/api/music";
  var MS_LOCAL = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
  if (MS_LOCAL) { API_MUSIC = "http://" + window.location.hostname + ":8799/api/music"; }
  var MS_CHANNEL = "https://t.me/garripotter_kolleksiya";

  function msPlural(n, one, few, many) {
    var a = n % 10, b = n % 100;
    if (a === 1 && b !== 11) { return one; }
    if (a >= 2 && a <= 4 && (b < 12 || b > 14)) { return few; }
    return many;
  }

  // «3 галлеона», «5 галлеонов»
  function msGalRu(n) { return n + " " + msPlural(n, "галлеон", "галлеона", "галлеонов"); }

  var MS_TX = {
    uz: { rail: "Boshqa albomlar", next: "Keyingi trek", close: "Pleyerni yopish", shelf: "Soundtrack", kick: "Filmning asl musiqasi", play: "Tinglash", pause: "Pauza",
          dl: "Yuklab olish", sentAll: "Albom bot chatiga yuborildi",
          sentOne: function (t) { return "«" + t + "» bot chatiga yuborildi"; },
          slow: "Biroz kuting…", fail: "Yuborib bo'lmadi, birozdan keyin urinib ko'ring",
          loadFail: "Musiqani yuklab bo'lmadi", big: "Bu trek faqat Telegramda chalinadi",
          hint: "Ilova yopilsa musiqa to'xtaydi. Yo'lda tinglash uchun albomni Telegramga yuboring — u yerda ekran o'chsa ham chalinaveradi.",
          albums: function (n) { return n + " albom"; }, tracks: function (n) { return n + " trek"; },
          min: function (n) { return n + " daq"; }, dlAria: "Yuklab olish (bot chatiga)", likeAria: "Yoqdi",
          likeFail: "Like saqlanmadi, qayta urinib ko'ring" },
    ru: { rail: "Другие альбомы", next: "Следующий трек", close: "Закрыть плеер", shelf: "Саундтреки", kick: "Оригинальный саундтрек", play: "Слушать", pause: "Пауза",
          dl: "Скачать", sentAll: "Альбом отправлен в чат с ботом",
          sentOne: function (t) { return "«" + t + "» отправлен в чат с ботом"; },
          slow: "Подождите немного…", fail: "Не удалось отправить, попробуйте чуть позже",
          loadFail: "Не удалось загрузить музыку", big: "Этот трек играет только в Telegram",
          hint: "Если закрыть приложение, музыка остановится. Чтобы слушать в дороге, отправьте альбом в Telegram — там он играет даже с выключенным экраном.",
          albums: function (n) { return n + " " + msPlural(n, "альбом", "альбома", "альбомов"); },
          tracks: function (n) { return n + " " + msPlural(n, "трек", "трека", "треков"); },
          min: function (n) { return n + " мин"; }, dlAria: "Скачать (в чат с ботом)", likeAria: "Нравится",
          likeFail: "Лайк не сохранился, попробуйте ещё раз" },
    en: { rail: "More albums", next: "Next track", close: "Close player", shelf: "Soundtracks", kick: "Original motion picture soundtrack", play: "Play", pause: "Pause",
          dl: "Download", sentAll: "Album sent to your bot chat",
          sentOne: function (t) { return "“" + t + "” sent to your bot chat"; },
          slow: "One moment…", fail: "Couldn't send it, please try again shortly",
          loadFail: "Couldn't load the music", big: "This track plays only in Telegram",
          hint: "Music stops when the app is closed. To listen on the go, send the album to Telegram — it keeps playing there even with the screen off.",
          albums: function (n) { return n + (n === 1 ? " album" : " albums"); },
          tracks: function (n) { return n + (n === 1 ? " track" : " tracks"); },
          min: function (n) { return n + " min"; }, dlAria: "Download (to your bot chat)", likeAria: "Like",
          likeFail: "Couldn't save the like, please try again" }
  };

  var MS_COMPOSER = {
    "John Williams": { uz: "Jon Uilyams", ru: "Джон Уильямс" },
    "Patrick Doyle": { uz: "Patrik Doyl", ru: "Патрик Дойл" },
    "Nicholas Hooper": { uz: "Nikolas Xuper", ru: "Николас Хупер" },
    "Alexandre Desplat": { uz: "Aleksandr Despla", ru: "Александр Деспла" },
    "James Newton Howard": { uz: "Jeyms Nyuton Xovard", ru: "Джеймс Ньютон Ховард" }
  };

  var MS_ICON = {
    lock: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17 9V7A5 5 0 0 0 7 7v2a3 3 0 0 0-3 3v7a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-7a3 3 0 0 0-3-3M9 7a3 3 0 0 1 6 0v2H9zm4 9.7V18a1 1 0 0 1-2 0v-1.3a2 2 0 1 1 2 0"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6c0 .8.9 1.3 1.6.8l10.3-6.8a1 1 0 0 0 0-1.6L9.6 4.4C8.9 3.9 8 4.4 8 5.2z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4.5" width="4.2" height="15" rx="1.3"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.3"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 6.2v11.6c0 .8.9 1.2 1.5.8l8.6-5.8a1 1 0 0 0 0-1.6L6.5 5.4C5.9 5 5 5.4 5 6.2z"/><rect x="16.6" y="5" width="2.6" height="14" rx="1.1"/></svg>',
    dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11 M7 10.5l5 5 5-5 M5 20h14"/></svg>',
    heart: '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.35-9.2-8.7C1.3 8.3 3.1 5 6.4 5c2.1 0 3.5 1.2 5.6 3.3C14.1 6.2 15.5 5 17.6 5c3.3 0 5.1 3.3 3.6 6.3C19 15.65 12 20 12 20z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>',
    eq: '<i></i><i></i><i></i>'
  };

  var msData = null;        // { hp1: {year, composer, tracks:[{t, d, big}]} }
  var msKey = "";           // tinglash kaliti (server imzolaydi, 12 soat)
  var msCur = null;         // hozir chalinayotgan: {album, i}
  var msOpen = null;        // ochiq albom sahifasi
  var msAudio = null;
  var msSending = false;
  var msRetried = false;
  var msLogged = {};
  var msScroll = 0;

  function msInitData() {
    var init = "";
    try { init = (tg && tg.initData) || ""; } catch (e) {}
    return init;
  }

  // Albom muqovasi guruhdagi albom sarlavhasi rasmidan (server saqlaydi); bo'lmasa film plakati
  function msCover(id) {
    var cv = msData && msData[id] && msData[id].cv;
    return cv ? API_MUSIC + "/cover/" + id + ".jpg?v=" + cv : "img/sq/" + id + "_" + lang + ".jpg";
  }
  // CSS o'zgaruvchisi ichidagi url() css/ papkasiga nisbatan o'qiladi - shuning uchun to'liq manzil beriladi
  function msFon(u) { try { u = new URL(u, document.baseURI).href; } catch (e) {} return "url('" + u + "')"; }
  function msTracks(id) { return (msData && msData[id] && msData[id].tracks) || []; }
  function msName(id) {
    var f = MOVIES.concat(MOVIES_FB);
    for (var i = 0; i < f.length; i++) { if (f[i].id === id) { return f[i][lang]; } }
    return id;
  }
  function msNumeral(id) {
    for (var i = 0; i < MOVIES.length; i++) { if (MOVIES[i].id === id) { return NUMERALS[i]; } }
    for (i = 0; i < MOVIES_FB.length; i++) { if (MOVIES_FB[i].id === id) { return MOVIES_FB[i].num; } }
    return "";
  }
  function msComposer(id) {
    var c = (msData && msData[id] && msData[id].composer) || "";
    return (MS_COMPOSER[c] && MS_COMPOSER[c][lang]) || c;
  }
  function msAlbums() {
    var out = [];
    MOVIES.concat(MOVIES_FB).forEach(function (m) { if (msTracks(m.id).length) { out.push(m.id); } });
    return out;
  }
  function msDur(sec) {
    sec = Math.max(0, Math.round(sec || 0));
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }
  function msPlaying() { return !!(msAudio && msCur && !msAudio.paused && !msAudio.ended); }

  /* --- ro'yxatni olish --- */
  function msFetch(cb) {
    if (!window.fetch) { return; }
    window.fetch(API_MUSIC, { headers: { "X-Telegram-Init-Data": msInitData() } })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.ok) { if (cb) { cb(); } return; }
        var before = JSON.stringify(msData || {});
        msData = res.albums || {};
        msKey = res.key || "";
        if (typeof res.price === "number" && res.price > 0) { msPrice = res.price; }
        if (typeof res.gal === "number") { msGal = res.gal; }
        try { window.localStorage.setItem("hp_music", JSON.stringify(msData)); } catch (e) {}
        if (JSON.stringify(msData) !== before) {
          var cat = $("scr-cat");
          if (cat && !cat.classList.contains("hidden")) { renderCatalog(); }
          if (msOpen) { msRenderAlbum(); }
        }
        msMaybeOst();
        if (cb) { cb(); }
      })["catch"](function () { if (cb) { cb(); } });
  }

  /* --- kutubxona javoni --- */
  function msShelf() {
    var list = msAlbums();
    if (!list.length) { return null; }
    var x = MS_TX[lang];
    var sec = document.createElement("div");
    sec.className = "rowsec";
    var head = document.createElement("div");
    head.className = "rowsec-h";
    var b = document.createElement("b");
    b.textContent = x.shelf;
    var c = document.createElement("span");
    c.textContent = x.albums(list.length);
    head.appendChild(b);
    head.appendChild(c);
    sec.appendChild(head);

    var row = document.createElement("div");
    row.className = "ms-row";
    list.forEach(function (id) {
      var card = document.createElement("button");
      card.type = "button";
      card.className = "ms-card" + (msCur && msCur.album === id && msPlaying() ? " on" : "") +
                       (msData[id].cv ? " art" : "");
      card.setAttribute("data-album", id);
      card.innerHTML =
        '<span class="ms-art"><span class="ms-disc"></span><span class="ms-shine"></span>' +
        '<span class="ms-cover"><img alt="" loading="lazy" decoding="async"><b class="ms-num"></b>' +
        '<span class="ms-eq">' + MS_ICON.eq + '</span><span class="ms-lk"></span></span></span>' +
        '<span class="ms-name"></span><span class="ms-sub"></span>';
      card.querySelector("img").src = msCover(id);
      card.querySelector(".ms-disc").style.setProperty("--lbl", msFon(msCover(id)));
      card.querySelector(".ms-num").textContent = msNumeral(id);
      card.querySelector(".ms-name").textContent = msName(id);
      card.querySelector(".ms-sub").textContent = msComposer(id) + " · " + msData[id].year;
      var sum = msSum(id), pill = card.querySelector(".ms-lk");
      pill.innerHTML = sum ? MS_ICON.heart + "<span>" + msLikeNum(sum) + "</span>" : "";
      pill.classList.toggle("hidden", !sum);
      if (msLocked(id)) {
        // Yopiq albom: muqova ustida qulf va narx
        card.classList.add("lock");
        var qulf = document.createElement("span");
        qulf.className = "ms-lock";
        qulf.innerHTML = MS_ICON.lock + "<span></span>";
        qulf.querySelector("span").textContent = (MS_BUY[lang] || MS_BUY.uz).chip(msPrice);
        card.querySelector(".ms-cover").appendChild(qulf);
      }
      card.addEventListener("click", function () { msOpenAlbum(id); });
      row.appendChild(card);
    });
    sec.appendChild(row);
    return sec;
  }

  /* --- albom sahifasi --- */
  function msOpenAlbum(id) {
    if (!msOpen) { msScroll = window.scrollY || 0; }      // albomdan albomga o'tilganda kutubxonadagi joy yo'qolmasin
    msOpen = id;
    msRenderAlbum();
    $("scr-cat").classList.add("hidden");
    $("scr-album").classList.remove("hidden");
    try { window.scrollTo(0, 0); } catch (e) {}
  }

  function msCloseAlbum() {
    msOpen = null;
    $("scr-album").classList.add("hidden");
    $("scr-cat").classList.remove("hidden");
    renderCatalog();
    try { window.scrollTo(0, msScroll); } catch (e) {}
  }

  function msRenderAlbum() {
    var id = msOpen;
    if (!id) { return; }
    var x = MS_TX[lang];
    var list = msTracks(id);
    var total = 0;
    list.forEach(function (tr) { total += tr.d || 0; });

    $("ms-sleeve").src = msCover(id);
    $("ms-vinyl").style.setProperty("--lbl", msFon(msCover(id)));
    $("ms-fon").style.setProperty("--m", msFon(msCover(id)));
    $("ms-kick").textContent = x.kick;
    $("ms-title").textContent = msName(id);
    $("ms-meta").textContent = [msComposer(id), (msData && msData[id] ? msData[id].year : ""),
                                x.tracks(list.length), x.min(Math.round(total / 60))].join(" · ");
    $("ms-dl").innerHTML = MS_ICON.dl + "<span></span>";
    $("ms-dl").querySelector("span").textContent = x.dl;
    $("ms-dl").setAttribute("aria-label", x.dlAria);
    $("ms-hint").textContent = x.hint;
    var yopiq = msLocked(id), bx = MS_BUY[lang] || MS_BUY.uz;
    $("scr-album").classList.toggle("ms-yopiq", yopiq);
    $("ms-buy").classList.toggle("hidden", !yopiq);
    if (yopiq) {
      $("ms-buy-b").innerHTML = MS_ICON.lock + "<span></span>";
      $("ms-buy-b").querySelector("span").textContent = bx.bar(msPrice);
      $("ms-buy-s").textContent = bx.have(msGal);
      $("ms-buy-b").onclick = function () { msBuyAsk(id); };
    }

    var hamma = msAlbums();
    $("ms-l-rail").textContent = x.rail;
    $("ms-n-rail").textContent = x.albums(hamma.length);
    kvQator($("ms-rail"), hamma.map(function (a) {
      return { img: msCover(a), nom: msName(a), izoh: a === id ? plTx().now : msLocked(a) ? bx.chip(msPrice) : String(msData[a].year), on: a === id, qulf: msLocked(a),
               fn: function () { msOpenAlbum(a); } };
    }));

    var box = $("ms-list");
    box.innerHTML = "";
    list.forEach(function (tr, i) {
      var row = document.createElement("div");
      row.className = "ms-tr" + (tr.big ? " big" : "");
      row.innerHTML =
        '<button class="ms-tr-main" type="button"><span class="ms-tr-n"></span>' +
        '<span class="ms-tr-eq">' + MS_ICON.eq + '</span><span class="ms-tr-x"><span class="ms-tr-t"></span>' +
        '<span class="ms-tr-d"></span></span></button>' +
        '<button class="ms-tr-lk" type="button">' + MS_ICON.heart + '<b></b></button>' +
        '<button class="ms-tr-dl" type="button">' + MS_ICON.dl + '</button>';
      row.querySelector(".ms-tr-n").textContent = i + 1;
      row.querySelector(".ms-tr-t").textContent = tr.t;
      // Ba'zi fayllarda davomiylik yozilmagan (0) — bo'sh qoldiramiz, "0:00" chalg'itadi
      row.querySelector(".ms-tr-d").textContent = tr.d ? msDur(tr.d) : "";
      row.querySelector(".ms-tr-dl").setAttribute("aria-label", x.dlAria);
      row.querySelector(".ms-tr-lk").setAttribute("aria-label", x.likeAria);
      row.querySelector(".ms-tr-main").addEventListener("click", function () {
        if (tr.big) { showToast(x.big); msSend(id, i + 1); return; }
        if (msCur && msCur.album === id && msCur.i === i) { msToggle(); } else { msPlay(id, i); }
      });
      row.querySelector(".ms-tr-dl").addEventListener("click", function () { msSend(id, i + 1); });
      row.querySelector(".ms-tr-lk").addEventListener("click", function () { msLike(id, i); });
      box.appendChild(row);
    });
    msSync();
  }

  /* --- pleyer --- */
  function msEnsureAudio() {
    if (msAudio) { return msAudio; }
    msAudio = new Audio();
    try { if (navigator.audioSession) { navigator.audioSession.type = "playback"; } } catch (e) {}      // musiqa jim rejimda ham chalinsin (tovushlar «ambient» qilib qo'ygan bo'lishi mumkin)
    msAudio.preload = "auto";
    ["play", "pause", "playing", "waiting"].forEach(function (ev) { msAudio.addEventListener(ev, msSync); });
    msAudio.addEventListener("timeupdate", msProgress);
    msAudio.addEventListener("ended", function () { msNext(true); });
    msAudio.addEventListener("error", msError);
    try {
      if (navigator.mediaSession) {
        var ms = navigator.mediaSession;
        ms.setActionHandler("play", function () { msToggle(); });
        ms.setActionHandler("pause", function () { msToggle(); });
        ms.setActionHandler("nexttrack", function () { msNext(false); });
        ms.setActionHandler("previoustrack", msPrev);
      }
    } catch (e) {}
    return msAudio;
  }

  /* --- albomni galleonga ochish (egasi, 2026-10-04) ---
     Birinchi albom bepul, qolganlari bir marta galleonga ochiladi (server: /api/music/buy).
     Yopiq albomning treklar ro'yxati ko'rinadi, lekin tinglash va yuklab olish - ochilgach. */
  var MS_BUY = {
    uz: { chip: function (n) { return n + " galleon"; }, bar: function (n) { return "Albomni ochish · " + n + " galleon"; },
          have: function (n) { return "Hamyoningizda " + n + " galleon"; },
          ask: function (nom, n, bor) { return "Albom ochilsinmi?\n\n«" + nom + "» — " + n + " galleon. Sizda " + bor + " galleon bor. Albom doim ochiq qoladi."; },
          yes: "Ochish", no: "Hozir emas", done: "Albom ochildi" },
    ru: { chip: function (n) { return msGalRu(n) + ""; }, bar: function (n) { return "Открыть альбом · " + msGalRu(n) + ""; },
          have: function (n) { return "В кошельке " + msGalRu(n) + ""; },
          ask: function (nom, n, bor) { return "Открыть альбом?\n\n«" + nom + "» — " + msGalRu(n) + ". У вас " + bor + ". Альбом останется открытым навсегда."; },
          yes: "Открыть", no: "Не сейчас", done: "Альбом открыт" },
    en: { chip: function (n) { return n + " Galleons"; }, bar: function (n) { return "Unlock album · " + n + " Galleons"; },
          have: function (n) { return n + " Galleons in your wallet"; },
          ask: function (nom, n, bor) { return "Unlock this album?\n\n\u201c" + nom + "\u201d \u2014 " + n + " Galleons. You have " + bor + ". It stays unlocked forever."; },
          yes: "Unlock", no: "Not now", done: "Album unlocked" }
  };
  var msPrice = 3, msGal = 0, msBuying = false;      // narx serverdan keladi (hpmusic.ALBUM_PRICE)

  function msLocked(id) { return !!(msData && msData[id] && msData[id].open === false); }

  function msBuyAsk(id) {
    if (msBuying) { return; }
    var x = MS_BUY[lang] || MS_BUY.uz;
    if (!msInitData()) { showToast(MS_TX[lang].fail, "err"); return; }
    if (msGal < msPrice) {
      gxOch({ narx: msPrice, bor: msGal });       // «Galleon qanday yig'iladi?» (js/09-galleon.js)
      return;
    }
    testAsk(x.ask(msName(id), msPrice, msGal), function () { msBuy(id); }, { ok: x.yes, no: x.no });
  }

  function msBuy(id) {
    var x = MS_BUY[lang] || MS_BUY.uz;
    msBuying = true;
    window.fetch(API_MUSIC + "/buy", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Telegram-Init-Data": msInitData() },
      body: JSON.stringify({ album: id })
    }).then(function (r) { return r.json(); }).then(function (res) {
      msBuying = false;
      if (res && typeof res.gal === "number") { msGal = res.gal; }
      if (res && res.ok) {
        msData[id].open = true;
        try { window.localStorage.setItem("hp_music", JSON.stringify(msData)); } catch (e) {}
        try { if (wal) { wal.galleons = msGal; } } catch (e) {}
        try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("success"); } } catch (e) {}
        showToast(x.done);
        if (msOpen) { msRenderAlbum(); }
        return;
      }
      if (res && res.error === "pul") { msBuyAsk(id); return; }
      showToast(MS_TX[lang].fail, "err");
    })["catch"](function () { msBuying = false; showToast(MS_TX[lang].fail, "err"); });
  }

  function msUrl(id, i) {
    return API_MUSIC + "/a/" + id + "/" + (i + 1) + "?k=" + encodeURIComponent(msKey);
  }

  function msPlay(id, i) {
    if (msLocked(id)) { msBuyAsk(id); return; }
    var list = msTracks(id);
    while (i < list.length && list[i].big) { i++; }
    if (i >= list.length) { return; }
    try { sqDone("music"); } catch (e) {}
    if (!msKey) {
      // Kalit hali kelmagan (yoki eskirgan) — olib, keyin chalamiz
      msFetch(function () {
        if (msKey) { msPlay(id, i); } else { showToast(MS_TX[lang].loadFail, "err"); }
      });
      return;
    }
    var a = msEnsureAudio();
    msCur = { album: id, i: i };
    msRetried = false;
    a.src = msUrl(id, i);
    var p = a.play();
    if (p && p["catch"]) { p["catch"](function () { msSync(); }); }
    msMeta();
    msSync();
    if (!msLogged[id]) { msLogged[id] = true; msLogPlay(id); }
  }

  function msToggle() {
    if (!msAudio || !msCur) { return; }
    if (msAudio.ended) { msPlay(msCur.album, 0); return; }
    if (msAudio.paused) {
      var p = msAudio.play();
      if (p && p["catch"]) { p["catch"](function () {}); }
    } else {
      msAudio.pause();
    }
  }

  // Kichik pleyerni yopish
  function msYop() {
    if (msAudio) { msAudio.pause(); msAudio.removeAttribute("src"); try { msAudio.load(); } catch (e) {} }
    msCur = null;
    try { if (navigator.mediaSession) { navigator.mediaSession.metadata = null; } } catch (e) {}
    msSync();
  }

  function msNext(auto) {
    if (!msCur) { return; }
    var list = msTracks(msCur.album);
    var j = msCur.i + 1;
    while (j < list.length && list[j].big) { j++; }
    if (j < list.length) { msPlay(msCur.album, j); return; }
    // Albom tugadi: to'xtaymiz, "Tinglash" boshidan boshlaydi
    if (!auto && msAudio) { msAudio.pause(); }
    msSync();
  }

  function msPrev() {
    if (!msCur || !msAudio) { return; }
    if (msAudio.currentTime > 3 || msCur.i === 0) { msAudio.currentTime = 0; return; }
    var j = msCur.i - 1;
    var list = msTracks(msCur.album);
    while (j > 0 && list[j].big) { j--; }
    msPlay(msCur.album, j);
  }

  function msError() {
    if (!msCur || !msAudio || !msAudio.getAttribute("src")) { return; }
    // Kalit eskirgan bo'lishi mumkin (12 soat) — bir marta yangisini olib qayta urinamiz
    if (!msRetried) {
      msRetried = true;
      var cur = msCur;
      msFetch(function () {
        if (!msCur || msCur !== cur || !msKey) { return; }
        msAudio.src = msUrl(cur.album, cur.i);
        var p = msAudio.play();
        if (p && p["catch"]) { p["catch"](function () { msSync(); }); }
      });
      return;
    }
    showToast(MS_TX[lang].loadFail, "err");
    msSync();
  }

  function msMeta() {
    try {
      if (!navigator.mediaSession || !window.MediaMetadata || !msCur) { return; }
      var tr = msTracks(msCur.album)[msCur.i];
      var art = new URL(msCover(msCur.album), window.location.href).href;
      navigator.mediaSession.metadata = new MediaMetadata({
        title: tr ? tr.t : "", artist: msComposer(msCur.album), album: msName(msCur.album),
        artwork: [{ src: art, type: "image/jpeg" }]
      });
    } catch (e) {}
  }

  function msProgress() {
    var bar = $("mp-prog");
    if (!bar || !msAudio) { return; }
    var d = msAudio.duration;
    if (!d || !isFinite(d)) {
      var tr = msCur && msTracks(msCur.album)[msCur.i];
      d = tr ? tr.d : 0;
    }
    bar.style.width = d ? Math.min(100, msAudio.currentTime / d * 100) + "%" : "0";
  }

  // Hamma joydagi holatni bir yerdan yangilaydi: mini pleyer, albom sahifasi, javon
  function msSync() {
    var playing = msPlaying();
    var x = MS_TX[lang];

    var mp = $("mp");
    if (mp && msCur) {
      var tr = msTracks(msCur.album)[msCur.i];
      $("mp-img").src = msCover(msCur.album);
      $("mp-t").textContent = tr ? tr.t : "";
      $("mp-a").textContent = msName(msCur.album) + " · " + msComposer(msCur.album);
      $("mp-pp").innerHTML = playing ? MS_ICON.pause : MS_ICON.play;
      $("mp-pp").setAttribute("aria-label", playing ? x.pause : x.play);
      $("mp-next").innerHTML = MS_ICON.next;
      $("mp-next").setAttribute("aria-label", x.next);
      // To'xtatilgan bo'lsa pleyerni yopish ham chiqadi (chapda, css order): qolgan tugmalar joyidan siljimaydi
      $("mp-x").innerHTML = MS_ICON.x;
      $("mp-x").setAttribute("aria-label", x.close);
      $("mp-x").classList.toggle("hidden", playing);
    }
    msBarVisible();

    if (msOpen) {
      var mine = !!(msCur && msCur.album === msOpen);
      var on = mine && playing;
      $("ms-play").innerHTML = (on ? MS_ICON.pause : MS_ICON.play) + "<span></span>";
      $("ms-play").querySelector("span").textContent = on ? x.pause : x.play;
      $("ms-stage").classList.toggle("out", mine);
      $("ms-stage").classList.toggle("spin", on);
      var rows = $("ms-list").children;
      for (var i = 0; i < rows.length; i++) {
        var cur = mine && msCur.i === i;
        rows[i].classList.toggle("on", cur);
        rows[i].classList.toggle("paused", cur && !playing);
      }
    }

    var cards = document.querySelectorAll(".ms-card");
    for (var k = 0; k < cards.length; k++) {
      var own = !!(msCur && cards[k].getAttribute("data-album") === msCur.album);
      cards[k].classList.toggle("on", own && playing);
    }
    msLikeUI();
  }

  /* --- like'lar --- */
  function msSum(id) {
    var n = 0;
    msTracks(id).forEach(function (tr) { n += tr.l || 0; });
    return n;
  }

  function msLikeNum(n) { return n > 999 ? (Math.floor(n / 100) / 10) + "k" : String(n); }

  // Yurakchalar va sonlarni hamma joyda yangilaydi: treklar, albom, javon, mini pleyer
  function msLikeUI() {
    if (msOpen) {
      var list = msTracks(msOpen);
      var rows = $("ms-list").children;
      for (var i = 0; i < rows.length && i < list.length; i++) {
        var b = rows[i].querySelector(".ms-tr-lk");
        if (!b) { continue; }
        b.classList.toggle("on", !!list[i].me);
        b.setAttribute("aria-pressed", list[i].me ? "true" : "false");
        b.querySelector("b").textContent = list[i].l ? msLikeNum(list[i].l) : "";
      }
      var sum = msSum(msOpen);
      var chip = $("ms-lk");
      chip.innerHTML = MS_ICON.heart + "<span></span>";
      chip.querySelector("span").textContent = msLikeNum(sum);
      chip.classList.toggle("hidden", !sum);
    }
    var cards = document.querySelectorAll(".ms-card");
    for (var k = 0; k < cards.length; k++) {
      var s = msSum(cards[k].getAttribute("data-album"));
      var pill = cards[k].querySelector(".ms-lk");
      if (!pill) { continue; }
      pill.innerHTML = s ? MS_ICON.heart + "<span>" + msLikeNum(s) + "</span>" : "";
      pill.classList.toggle("hidden", !s);
    }
    var mb = $("mp-lk");
    if (mb && msCur) {
      var tr = msTracks(msCur.album)[msCur.i];
      mb.innerHTML = MS_ICON.heart;
      mb.classList.toggle("on", !!(tr && tr.me));
      mb.setAttribute("aria-label", MS_TX[lang].likeAria);
    }
  }

  var msLiking = {};
  function msLike(id, i) {
    var tr = msTracks(id)[i];
    if (!tr) { return; }
    var key = id + ":" + i;
    if (msLiking[key]) { return; }
    var init = msInitData();
    if (!init && !MS_LOCAL) { showToast(MS_TX[lang].likeFail, "err"); return; }
    // Darhol ko'rsatamiz, server javobi kelgach aniq son bilan almashtiramiz
    var was = { me: !!tr.me, l: tr.l || 0 };
    tr.me = !was.me;
    tr.l = Math.max(0, was.l + (tr.me ? 1 : -1));
    msLiking[key] = true;
    msLikeUI();
    msPop(id, i);
    try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.impactOccurred(tr.me ? "medium" : "light"); } } catch (e) {}
    window.fetch(API_MUSIC + "/like", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Telegram-Init-Data": init },
      body: JSON.stringify({ album: id, track: i + 1, on: tr.me })
    }).then(function (r) { return r.json(); }).then(function (res) {
      msLiking[key] = false;
      if (res && res.ok) { tr.me = !!res.me; tr.l = res.l || 0; }
      else { tr.me = was.me; tr.l = was.l; showToast(MS_TX[lang].likeFail, "err"); }
      msLikeUI();
      try { window.localStorage.setItem("hp_music", JSON.stringify(msData)); } catch (e) {}
    })["catch"](function () {
      msLiking[key] = false;
      tr.me = was.me; tr.l = was.l;
      msLikeUI();
      showToast(MS_TX[lang].likeFail, "err");
    });
  }

  // Like bosilganda yurakcha "sakraydi"
  function msPop(id, i) {
    var els = [];
    if (msOpen === id) {
      var row = $("ms-list").children[i];
      if (row) { els.push(row.querySelector(".ms-tr-lk")); }
    }
    if (msCur && msCur.album === id && msCur.i === i) { els.push($("mp-lk")); }
    els.forEach(function (el) {
      if (!el) { return; }
      el.classList.remove("pop");
      void el.offsetWidth;
      el.classList.add("pop");
    });
  }

  // Mini pleyer faqat kutubxona va albom sahifasida. Boshqa ekranlarda (chat,
  // shaxmat...) pastki joy band — musiqa baribir chalinaveradi.
  function msBarVisible() {
    var mp = $("mp");
    if (!mp) { return; }
    var cat = $("scr-cat"), alb = $("scr-album");
    var here = (cat && !cat.classList.contains("hidden")) || (alb && !alb.classList.contains("hidden"));
    var show = !!(msCur && here);
    mp.classList.toggle("hidden", !show);
    document.body.classList.toggle("mp-on", show);
  }

  /* --- Telegramga yuborish --- */
  function msSend(id, n) {
    if (msLocked(id)) { msBuyAsk(id); return; }
    if (msSending) { return; }
    var x = MS_TX[lang], t = T[lang];
    var init = msInitData();
    if (!init && !MS_LOCAL) { showToast(x.fail, "err"); return; }
    msSending = true;
    var pending = showToast(t.sending);
    var body = { album: id, lang: lang };
    if (n) { body.track = n; }
    window.fetch(API_MUSIC + "/send", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Telegram-Init-Data": init },
      body: JSON.stringify(body)
    }).then(function (r) { return r.json(); }).then(function (res) {
      msSending = false;
      dismissNote(pending);
      if (res && res.ok) {
        var tr = n ? msTracks(id)[n - 1] : null;
        showToast(tr ? x.sentOne(tr.t) : x.sentAll, "ok");
        try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("success"); } } catch (e) {}
        return;
      }
      var err = res && res.error;
      if (err === "not_subscribed") {
        showToast(t.notSubscribed, "err");
        try { if (tg && tg.openTelegramLink) { tg.openTelegramLink(MS_CHANNEL); } } catch (e) {}
        return;
      }
      showToast(err === "slow" ? x.slow : x.fail, err === "slow" ? "" : "err");
    })["catch"](function () {
      msSending = false;
      dismissNote(pending);
      showToast(x.fail, "err");
    });
  }

  // Statistikaga: albom shu sessiyada birinchi marta ilovada chalindi
  function msLogPlay(id) {
    var init = msInitData();
    if (!init || !window.fetch) { return; }
    window.fetch(API_MUSIC + "/send", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Telegram-Init-Data": init },
      body: JSON.stringify({ album: id, action: "play" })
    })["catch"](function () {});
  }

  // Trek ostidagi "GARRI POTTER KOLLEKSIYA" havolasi: t.me/<bot>/catalog?startapp=ost_hp1
  // — ilova ochilishi bilan o'sha albom sahifasi ochiladi.
  var msPendingOst = null;
  try {
    var msSp = (tg && tg.initDataUnsafe && tg.initDataUnsafe.start_param) || "";
    if (!msSp) {
      var msSpm = /[?&#]tgWebAppStartParam=([^&#]+)/.exec((window.location.search || "") + (window.location.hash || ""));
      if (msSpm) { msSp = decodeURIComponent(msSpm[1]); }
    }
    var msOm = /^ost_(hp[1-8]|fb[1-3])$/i.exec(msSp);
    if (msOm) { msPendingOst = msOm[1].toLowerCase(); }
  } catch (e) { msPendingOst = null; }

  function msMaybeOst() {
    if (!msPendingOst || !msTracks(msPendingOst).length) { return; }
    var cat = $("scr-cat");
    if (!cat || cat.classList.contains("hidden")) { return; }
    var id = msPendingOst;
    msPendingOst = null;
    msOpenAlbum(id);
  }

  function msInit() {
    try { msData = JSON.parse(window.localStorage.getItem("hp_music") || "null"); } catch (e) { msData = null; }
    $("ms-back").addEventListener("click", msCloseAlbum);
    $("ms-play").addEventListener("click", function () {
      if (!msOpen) { return; }
      if (msCur && msCur.album === msOpen) { msToggle(); } else { msPlay(msOpen, 0); }
    });
    $("ms-dl").addEventListener("click", function () { if (msOpen) { msSend(msOpen, null); } });
    $("mp-lk").addEventListener("click", function () { if (msCur) { msLike(msCur.album, msCur.i); } });
    $("mp-pp").addEventListener("click", msToggle);
    $("mp-next").addEventListener("click", function () { msNext(false); });
    $("mp-x").addEventListener("click", msYop);
    $("mp-main").addEventListener("click", function () {
      if (msCur && msOpen !== msCur.album) {
        if (msOpen) { msOpen = msCur.album; msRenderAlbum(); try { window.scrollTo(0, 0); } catch (e) {} }
        else { msOpenAlbum(msCur.album); }
      }
    });
    // Ekranlar ko'p joyda to'g'ridan-to'g'ri yashiriladi — mini pleyer o'zi kuzatadi
    try {
      if (window.MutationObserver) {
        var mo = new MutationObserver(msBarVisible);
        mo.observe($("scr-cat"), { attributes: true, attributeFilter: ["class"] });
        mo.observe($("scr-album"), { attributes: true, attributeFilter: ["class"] });
      }
    } catch (e) {}
    msFetch();
  }
  msInit();
  // ==/MS==
  function rowSection(title, count) {
    var sec = document.createElement("div");
    sec.className = "rowsec";
    var head = document.createElement("div");
    head.className = "rowsec-h";
    var b = document.createElement("b");
    b.textContent = title;
    var c = document.createElement("span");
    c.textContent = count;
    head.appendChild(b);
    head.appendChild(c);
    sec.appendChild(head);
    var scroll = document.createElement("div");
    scroll.className = "rowscroll";
    sec.appendChild(scroll);
    sec.scroller = scroll;
    return sec;
  }

  function paintHatSmall(el) {
    if (!el || el.getAttribute("data-done") === "1") { return; }
    el.innerHTML = "";
    var img = document.createElement("img");
    img.src = IMG_DIR + HAT_IMG;
    img.alt = "";
    img.onerror = function () {
      this.onerror = null;
      this.remove();
      el.textContent = "?";
    };
    el.appendChild(img);
    el.setAttribute("data-done", "1");
  }
