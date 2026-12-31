/* Profilning ikkinchi qatori (Nishonlar / Kolleksiya / Qobiliyatlar) va «Xaridlar» sahifasi (egasi, 2026-10-09)
   Ilova kodi bir necha faylga bo'lingan; hammasi BIR umumiy maydonda ishlaydi
   va index.html dagi TARTIBDA yuklanadi. Yuklanish paytida keyingi fayldagi
   narsani chaqirmang - tekshiruv: tools/tartib.js */
"use strict";
  var XR_TX = {
    uz: { nsh: "Nishonlar", qb: "Kolleksiya", qob: "Qobiliyatlar", ttl: "Xaridlar", kick: "Hamyon", gal: function (n) { return n + " galleon"; },
          how: "Galleon qanday olinadi?", sum: function (a, b) { return "Sizda: " + a + " ta albom, " + b + " ta kitob"; },
          s1: "Soundtrack albomlari", s2: "Kitoblar", s3: "Qo'riqxona",
          own: "Sizniki", ochiq: function (a, b) { return a + " / " + b + " sizniki"; }, dok: "Do'kon", dokS: "Supurgi, qozon va damlamalar", free: "Bepul", soon: "Tez orada", price: function (n) { return n + " galleon"; },
          food: "Maxluqlarga yemish", foodS: function (g, n) { return g + " galleon = " + n + " porsiya · Qo'riqxonada olinadi"; },
          none1: "Albomlar hali yuklanmadi.", none0: "Kitoblar hali yuklanmadi.", none2: "Kitoblar hali qo'shilmagan." },
    ru: { nsh: "Значки", qb: "Коллекция", qob: "Способности", ttl: "Покупки", kick: "Кошелёк", gal: function (n) { return galRu(n); },
          how: "Как получить галлеоны?", sum: function (a, b) { return "У вас: альбомов — " + a + ", книг — " + b; },
          s1: "Альбомы саундтреков", s2: "Книги", s3: "Питомник",
          own: "Ваше", ochiq: function (a, b) { return "у вас " + a + " из " + b; }, dok: "Лавка", dokS: "Мётлы, котлы и зелья", free: "Бесплатно", soon: "Скоро", price: function (n) { return galRu(n); },
          food: "Корм для существ", foodS: function (g, n) { return galRu(g) + " = " + n + " порций · покупается в Питомнике"; },
          none1: "Альбомы ещё не загрузились.", none0: "Книги ещё не загрузились.", none2: "Книги пока не добавлены." },
    en: { nsh: "Badges", qb: "Collection", qob: "Abilities", ttl: "Purchases", kick: "Purse", gal: function (n) { return n + (n === 1 ? " Galleon" : " Galleons"); },
          how: "How do I earn Galleons?", sum: function (a, b) { return "You own " + a + " albums and " + b + " books"; },
          s1: "Soundtrack albums", s2: "Books", s3: "Menagerie",
          own: "Yours", ochiq: function (a, b) { return a + " of " + b + " yours"; }, dok: "Shop", dokS: "Brooms, cauldrons and potions", free: "Free", soon: "Coming soon", price: function (n) { return n + (n === 1 ? " Galleon" : " Galleons"); },
          food: "Food for creatures", foodS: function (g, n) { return g + " Galleon = " + n + " portions · bought in the Menagerie"; },
          none1: "Albums have not loaded yet.", none0: "The books have not loaded yet.", none2: "No books yet." }
  };
  function xrX() { return XR_TX[lang] || XR_TX.uz; }

  /* ---------- Profil: ikkinchi qator. Eski uchta uzun qator (#nsh-sec, #qb-row, #pm-qob) DOMda qoladi va yashirin -
     ular son va rasmlarni to'ldiradi, katak bosilganda ularning o'z ishlovchisi chaqiriladi. ---------- */
  // v0 - berilgan ballar (boshqa odam profili); bo'lmasa - o'ziniki
  function pu2Radar(v0) {
    var v = (v0 || QOB.map(function (q) { return qobBall(q); })).map(function (b) { return Math.max(0, Math.min(100, b)); }), n = v.length, c = 39, R = 36;
    var nuqta = function (i, r) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; return (c + r * Math.cos(a)).toFixed(1) + "," + (c + r * Math.sin(a)).toFixed(1); };
    var tash = [], ich = [], i;
    for (i = 0; i < n; i++) { tash.push(nuqta(i, R)); ich.push(nuqta(i, 5 + (R - 5) * v[i] / 100)); }
    return '<svg viewBox="0 0 78 78" aria-hidden="true"><polygon class="pu2-tur" points="' + tash.join(" ") + '"/>' +
           '<polygon class="pu2-tur" points="' + tash.map(function (z) { var q = z.split(","); return ((+q[0] + c) / 2).toFixed(1) + "," + ((+q[1] + c) / 2).toFixed(1); }).join(" ") + '"/>' +
           '<polygon class="pu2-shakl" points="' + ich.join(" ") + '"/></svg>';
  }
  function pu2Render() {
    var box = $("pu2"), pm = $("pm");
    if (!box || !pm) { return; }
    var bor = pm.classList.contains("uchlik");
    box.classList.toggle("hidden", !bor);
    if (!bor) { return; }
    var x = xrX(), orta = 0, darsBor = false;
    try { darsBor = !!drData; QOB.forEach(function (q) { orta += qobBall(q); }); orta = Math.round(orta / QOB.length); } catch (e) {}
    box.innerHTML = "";
    var lst = ((nshData && nshData.list) || []), olin = lst.filter(function (b) { return b.got; }).sort(function (a, c) { return String(c.at).localeCompare(String(a.at)); });
    var kar = (sqData && sqData.cards) || {}, kb = QB_ORDER.filter(function (c) { return kar[c]; });
    pu2Katak(box, "nishon", x.nsh, nshData ? olin.length + " / " + lst.length : "", olin.slice(0, 3).map(function (b) { return nshImg(b.code); }), nshOpen);
    pu2Katak(box, "karta", x.qb, sqData ? kb.length + " / " + (sqData.cards_total || QB_ORDER.length) : "", kb.slice(-3).map(qbImg), function () { qbOpen("pm"); });
    pu2Katak(box, "qob", x.qob, darsBor ? orta + " / 100" : "", null, function () { qobKel = "pm"; pmHide(); qobOpen(); }, darsBor ? pu2Radar() : "");
    // Hamyon kartasi endi «Xaridlar» sahifasini ochadi (ilgari - kubok)
    $("pm-wal").onclick = function () { pmHide(); xrOpen(); };
  }
  /* Kolleksiya katagi: tepada haqiqiy rasmlar uyumi (yoki diagramma), ostida nomi va soni. Soni "" bo'lsa - hali kelmagan (xira chiziq).
     Boshqa odam profili ham shu bilan chiziladi (js/07-odam.js) */
  function pu2Katak(box, tur, nom, son, rasmlar, fn, svg) {
    var b = document.createElement("button"), im = document.createElement("span"), t = document.createElement("b"), s = document.createElement("small");
    b.type = "button";
    b.className = "pu2-k " + tur + (rasmlar && !rasmlar.length ? " bosh" : "") + (son ? "" : " kut");
    im.className = "pu2-im";
    if (svg != null && rasmlar == null) { im.innerHTML = svg; }
    else if (!rasmlar.length) { im.innerHTML = tur === "karta" ? "<u>?</u>" : '<img class="r1" alt="" src="' + IMG_DIR + 'nishon/film_1.webp">'; }
    else { rasmlar.forEach(function (r, i) { var g = document.createElement("img"); g.alt = ""; g.className = "r" + (i + 1); g.src = r; im.appendChild(g); }); im.className += " n" + rasmlar.length; }
    t.textContent = nom;
    s.textContent = son;
    b.appendChild(im); b.appendChild(t); b.appendChild(s);
    b.addEventListener("click", fn);
    box.appendChild(b);
    return b;
  }
  var pu2Kuz = null;
  function pu2Kuzat() {
    if (pu2Kuz || !window.MutationObserver) { return; }
    pu2Kuz = new MutationObserver(function () { clearTimeout(pu2Kuzat.t); pu2Kuzat.t = setTimeout(function () { try { pu2Render(); } catch (e) {} }, 60); });
    ["nsh-sec", "qb-row", "pm-kick", "pm"].forEach(function (id) {
      var e = $(id);
      if (e) { pu2Kuz.observe(e, id === "pm" ? { attributes: true, attributeFilter: ["class"] } : { childList: true, subtree: true, characterData: true }); }
    });
  }

  /* ---------- «Xaridlar» sahifasi: sotib olingan va olinishi mumkin bo'lgan narsalar bir joyda ----------
     Albomlar (js/06-soundtrack.js: msData, msBuyAsk), kitoblar (js/07-kitoblar.js: ktData, ktBuyAsk), maxluq yemishi
     (Qo'riqxonaga yo'l). Sotib olishning o'zi o'sha modullarda - bu yerda faqat ro'yxat. Yangi sotiladigan narsa
     qo'shilsa shu sahifaga bo'lim qo'shing. */
  var xrTm = null;
  function xrOpen() {
    try { pmHide(); } catch (e) {}
    drShowGame("scr-xarid");
    xrRender();
    try { walOl(function () { if (!$("scr-xarid").classList.contains("hidden")) { xrRender(); } }); } catch (e) {}
    clearInterval(xrTm);
    xrTm = setInterval(function () {
      var s = $("scr-xarid");
      if (s.classList.contains("hidden")) { clearInterval(xrTm); return; }
      // boshqa sahifa ochilgan bo'lsa (kubok, albom, kitob, qo'riqxona...) - bu sahifa yopiladi
      var boshqa = ["scr-cup", "scr-album", "scr-kitob", "scr-qoriq", "scr-hub", "scr-cat", "pm"].some(function (id) { var e = $(id); return e && !e.classList.contains("hidden"); });
      if (boshqa) { s.classList.add("hidden"); clearInterval(xrTm); return; }
      xrRender();
    }, 1200);
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  function xrYop() { clearInterval(xrTm); $("scr-xarid").classList.add("hidden"); }
  function xrRender() {
    var x = xrX(), box = $("xr-list"), gal = pmGal(), xato = gal === null && walXato, a = CUP_ALOQA[lang] || CUP_ALOQA.uz;
    $("xr-kick").textContent = x.kick;
    $("xr-ttl").textContent = x.ttl;
    galYoz($("xr-gal"), x.gal);
    $("xr-how").textContent = xato ? a[1] : x.how;
    var alb = [], kit = [], na = 0, nk = 0;
    try { alb = msAlbums(); } catch (e) {}
    try { kit = KT_ORDER.filter(function (id) { return ktState(id) !== "soon"; }); } catch (e) {}
    alb.forEach(function (id) { if (!msLocked(id)) { na++; } });
    kit.forEach(function (id) { if (ktState(id) === "") { nk++; } });
    var imzo = [lang, gal, xato, !!msData, !!ktData, alb.map(function (id) { return id + (msLocked(id) ? 0 : 1); }).join(""), kit.map(function (id) { return id + ktState(id); }).join("")].join("|");
    if (box.getAttribute("data-i") === imzo) { return; }          // o'zgarmagan bo'lsa qayta chizilmaydi
    box.setAttribute("data-i", imzo);
    $("xr-sum").textContent = xato ? a[0] : msData && ktData ? x.sum(na, nk) : "";
    box.innerHTML = "";
    var bolim = function (nom, izoh) { var h = document.createElement("div"), k = document.createElement("small"); h.className = "hg-t"; h.textContent = nom; k.textContent = izoh || ""; h.appendChild(k); box.appendChild(h); var g = document.createElement("div"); g.className = "xr-grid"; box.appendChild(g); return g; };
    var narsa = function (g, rasm, nom, holat, matn, fn, kitob) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "xr-i " + holat + (kitob ? " kitob" : "");
      var ph = document.createElement("span");
      ph.className = "xr-ph";
      ph.style.backgroundImage = "url(" + rasm + ")";
      // Narx rasmning ustida: tanga va son; o'ziniki bo'lsa - belgisi
      var nx = document.createElement("i");
      nx.innerHTML = holat === "sot" ? '<span class="pm-coin"></span>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9.6 17.6L4 12l2-2l3.6 3.6L18 5.2l2 2z"/></svg>';
      if (holat === "sot") { nx.appendChild(document.createTextNode(String(kitob ? ktPrice : msPrice))); }
      ph.appendChild(nx);
      b.appendChild(ph);
      var t = document.createElement("b");
      t.textContent = nom;
      b.appendChild(t);
      var s = document.createElement("small");
      s.textContent = matn;
      b.appendChild(s);
      b.addEventListener("click", fn);
      g.appendChild(b);
    };
    var g1 = bolim(x.s1, alb.length ? x.ochiq(na, alb.length) : "");
    if (!alb.length) { g1.outerHTML = '<p class="rk-bosh">' + x.none1 + "</p>"; }
    alb.forEach(function (id) {
      var qulf = msLocked(id);
      narsa(g1, msCover(id), msName(id), qulf ? "sot" : "bor", qulf ? x.price(msPrice) : x.own, function () {
        if (msLocked(id)) { msBuyAsk(id); } else { xrYop(); xrKel = "xarid"; msOpenAlbum(id); }
      });
    });
    var g2 = bolim(x.s2, kit.length ? x.ochiq(nk, kit.length) : "");
    if (!kit.length) { g2.outerHTML = '<p class="rk-bosh">' + (ktData ? x.none2 : x.none0) + "</p>"; }
    kit.forEach(function (id) {
      var st = ktState(id);
      narsa(g2, ktArt(id), ktName(id), st === "lock" ? "sot" : "bor", st === "lock" ? x.price(ktPrice) : x.own, function () {
        if (ktState(id) === "lock") { ktBuyAsk(id); } else { xrYop(); xrKel = "xarid"; ktOpen(id); }
      }, true);
    });
    // Galleon ketadigan boshqa ikki joy: maxluq yemishi (Qo'riqxona, 3-kurs) va do'kon jihozlari (2-kurs)
    var P = (qrData && qrData.prices) || { gal: 1, n: 5 }, kurs = 4, yana = document.createElement("div");
    try { kurs = kursN(); } catch (e) {}
    yana.className = "xr-yana";
    var qator = function (rasm, nom, izoh, fn) {
      var f = document.createElement("button");
      f.type = "button";
      f.className = "xr-qator";
      f.innerHTML = '<img alt=""><span><b></b><small></small></span><i class="pm-chev">›</i>';
      f.querySelector("img").src = rasm;
      f.querySelector("b").textContent = nom;
      f.querySelector("small").textContent = izoh;
      f.addEventListener("click", fn);
      yana.appendChild(f);
    };
    if (kurs >= 2) { qator(IMG_DIR + "dokon/supurgi-3.webp", x.dok, x.dokS, function () { kelQoy(["scr-dokon"], xrOpen); xrYop(); dkOpen(); }); }
    if (kurs >= 3) { qator(IMG_DIR + "maxluq/f-mushuk.webp", x.food, x.foodS(P.gal, P.n), function () { kelQoy(["scr-qoriq"], xrOpen); xrYop(); qrHubOpen(); }); }
    if (yana.children.length) { box.appendChild(yana); }
  }

  /* "Ortga" kelgan joyiga: Xaridlardan ochilgan albom yoki kitob - Xaridlarga, Qobiliyatlardan ochilgan fan - Qobiliyatlarga.
     Bo'limlarning o'z "ortga" ishi avval bajariladi, keyin shu yerdan kerakli sahifa ochiladi. Bosh sahifaga chiqilsa belgi o'chadi. */
  var xrKel = "";
  function xrQayt(tugma, belgi, fn) {
    $(tugma).addEventListener("click", function () {
      if (xrKel !== belgi) { return; }
      xrKel = "";
      ["scr-cat", "scr-dars", "scr-hub"].forEach(function (id) { $(id).classList.add("hidden"); });
      fn();
    });
  }
  function xrSetup() {
    xrQayt("ms-back", "xarid", xrOpen);
    xrQayt("kt-back", "xarid", xrOpen);
    xrQayt("fn-back", "qob", function () { qobOpen(); });
    document.addEventListener("click", function () {
      if (xrKel && ["scr-cat", "scr-dars", "scr-hub", "pm"].some(function (id) { return !$(id).classList.contains("hidden"); })) { xrKel = ""; }
    }, true);
    $("xr-back").addEventListener("click", function () { xrYop(); pmOpen(); });
    $("xr-how").addEventListener("click", function () { if (pmGal() === null && walXato) { walOl(xrRender); xrRender(); } else { gxOch(); } });
    /* Ikki marta tez bosish: birinchisi sahifani almashtirgan bo'lsa, ikkinchisi yangi sahifadagi tasodifiy narsaga tushmasin.
       Faqat shu bo'lim sahifalaridagi bosishdan keyin (o'yinlardagi tez bosishga tegmaydi) */
    var oxB = null, oxT = 0;
    document.addEventListener("click", function (ev) {
      if (!ev.isTrusted) { return; }
      var t = Date.now(), b = ev.target.closest && ev.target.closest("button");
      if (oxB && t - oxT < 400 && b !== oxB && !oxB.getClientRects().length) { ev.preventDefault(); ev.stopImmediatePropagation(); return; }
      oxB = b && b.closest("#pm,#odam,#gx,#nsh,#scr-refs,#scr-nsh,#scr-qb,#scr-qob,#scr-xarid,#scr-detail") ? b : null;
      oxT = t;
    }, true);
    pu2Kuzat();
  }

  xrSetup();
