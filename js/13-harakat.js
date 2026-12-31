/* HARAKAT VA SAHNA (yangi ko'rinish): sahifa tepasidagi manzara, eshikdan kirgandek o'tish, barmoqqa javob (titrash),
   pastdan chiqqan oynani surib yopish, bosh sahifada qolgan joyni eslash.
   Boshqa fayllardagi mantiqqa TEGMAYDI: hammasi bosishni kuzatish orqali ishlaydi.
   Ilova kodi bir necha faylga bo'lingan; hammasi BIR umumiy maydonda, index.html dagi TARTIBDA yuklanadi (tools/tartib.js). */
"use strict";
  /* SAHNA: ekran -> [rasm (img/sahna/<nom>.webp), ko'rinishi]. keng - kirish sahifasi (manzara ochiq turadi), xira - o'yin va ro'yxat.
     "uy" - o'quvchi fakultetining umumiy xonasi. Yangi xona qo'shilsa shu jadvalga bitta qator. */
  var SAHNA = {
    "scr-hub": ["hovli", "keng"], "scr-cup": ["kubok", "keng"], "scr-cup-hist": ["kubok", "xira"], "scr-house": ["uy", "xira"], "scr-hall-full": ["uy", "xira"], "scr-feed-full": ["zina", "xira"],
    "scr-dars": ["dars", "keng"], "scr-blh": ["bell", "keng"], "scr-bell": ["bell", "xira"], "scr-rek": ["rek", "xira"], "scr-fan": ["dars", "xira"], "scr-qob": ["yolak", "xira"],
    "scr-tarix": ["dars", "xira"], "scr-afsun": ["dars", "xira"], "scr-iksir": ["iksir", "xira"], "scr-himoya": ["himoya", "xira"], "scr-uchish": ["poyga", "xira"], "scr-maxluq": ["qoriq", "xira"],
    "scr-astro": ["astro", "xira"], "scr-osimlik": ["issiq", "xira"], "scr-trans": ["dars", "xira"],
    "scr-qoriq": ["qoriq", "keng"], "scr-issiq": ["issiq", "keng"], "scr-dokon": ["dokon", "keng"], "scr-xarid": ["dokon", "xira"],
    "scr-duel": ["duel", "keng"], "scr-vik": ["vik", "keng"], "scr-poyga": ["poyga", "keng"], "scr-tosh": ["tosh", "keng"], "scr-mjang": ["mjang", "keng"], "scr-chess-hub": ["chess", "keng"], "scr-chess-stats": ["chess", "xira"],
    "scr-refs": ["dost", "keng"], "scr-owl": ["pochta", "xira"], "scr-sq": ["xona", "xira"], "scr-qb": ["xona", "xira"], "scr-nsh": ["zal", "xira"], "pm": ["uy", "xira"]
  };
  // Eshik (bosh sahifadagi katak) -> qaysi ekranga olib kiradi
  var SAHNA_ESHIK = { dars: "scr-dars", bell: "scr-blh", rek: "scr-blh", dokon: "scr-dokon", qoriq: "scr-qoriq", issiq: "scr-issiq", poyga: "scr-poyga", tosh: "scr-tosh", chess: "scr-chess-hub", vik: "scr-vik", mjang: "scr-mjang", duel: "scr-duel" };

  // Fan sahifasi: tanlangan fanning o'z joyi (qolganlari - sinf)
  var SAHNA_FAN = { iksir: "iksir", himoya: "himoya", astro: "astro", osimlik: "issiq", uchish: "poyga", maxluq: "qoriq" };
  function sahnaRasm(nom) {
    if (nom === "uy") { nom = "uy-" + ({ gryffindor: "g", slytherin: "s", ravenclaw: "r", hufflepuff: "h" }[house] || ""); if (nom === "uy-") { nom = "zina"; } }
    return IMG_DIR + "sahna/" + nom + ".webp";
  }
  // Manzara ekran birinchi ochilganda qo'yiladi: ishga tushishda ortiqcha rasm yuklanmaydi
  function sahnaQoy(el) {
    var s = SAHNA[el.id];
    if (!s) { return; }
    if (el.id !== "pm") { tovYukla(); }      // profilga kutubxonadan ham kiriladi - u yerda tovush kerak emas
    var im = el.querySelector(":scope > .sahna");
    if (!im) {
      im = document.createElement("div"); im.className = "sahna"; im.setAttribute("aria-hidden", "true");
      el.insertBefore(im, el.firstChild); el.classList.add("sahnali", s[1]);
    }
    var nom = el.id === "scr-blh" && typeof blhMode !== "undefined" && blhMode === "rek" ? "rek" : el.id === "scr-fan" && typeof fanId !== "undefined" && SAHNA_FAN[fanId] || s[0], u = "url(\"" + sahnaRasm(nom) + "\")";
    if (im.style.backgroundImage !== u) { im.style.backgroundImage = u; }
  }
  function sahnaKuzat() {
    var els = document.querySelectorAll(".screen"), mo = new MutationObserver(function (r) {
      r.forEach(function (x) { if (!x.target.classList.contains("hidden")) { sahnaQoy(x.target); } });
    });
    Array.prototype.forEach.call(els, function (el) { if (!SAHNA[el.id]) { return; } mo.observe(el, { attributes: true, attributeFilter: ["class"] }); if (!el.classList.contains("hidden")) { sahnaQoy(el); } });
  }

  /* TITRASH: har tugma bosilganda yengil javob. Kodning o'zi titratgan bo'lsa (natija, yutuq) - ustiga qo'shilmaydi. */
  function titrashInit() {
    var h = tg && tg.HapticFeedback, oxir = 0;
    if (!h) { return; }
    ["impactOccurred", "notificationOccurred", "selectionChanged"].forEach(function (k) {
      var asl = h[k];
      if (typeof asl !== "function") { return; }
      try { h[k] = function () { oxir = Date.now(); return asl.apply(h, arguments); }; } catch (e) {}
    });
    document.addEventListener("click", function (ev) {
      var b = ev.target.closest && ev.target.closest("button,[role=button]");
      if (!b || b.disabled || !ev.isTrusted) { return; }
      var t = Date.now();
      setTimeout(function () { if (oxir < t) { try { h.selectionChanged(); } catch (e) {} } }, 0);
    }, true);
  }

  /* O'TISH: sahifa almashtiradigan tugma bosilganda eski va yangi ko'rinish silliq ulanadi. Bosish bir lahza ushlab turilib,
     o'tish ichida QAYTA yuboriladi - shuning uchun hech bir bo'limning kodi o'zgarmaydi. */
  var vtIch = false, vtTr = null;
  var VT_ICHKARI = ".hx:not(.qulf),.bg-r,.jd-och,.hub-kurs-fb,.hub-pat,.dr-card,.hub-cup,.hub-sq,.hub-dost,.hub-jd-r,.pm-btn,#owl-cat,#hub-owl,#world-btn,#hub-back,.kv-f,.kt-ochish,.nsh-go,.pm-wal";
  var VT_ORTGA = ".back-btn,.hub-ic[id$=-back]";
  function vtInit() {
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion:reduce)").matches || (navigator.deviceMemory && navigator.deviceMemory < 3)) { return; }
    document.documentElement.classList.add("vt-bor");
    document.addEventListener("click", function (ev) {
      if (vtIch || !ev.isTrusted || ev.defaultPrevented) { return; }
      var t = ev.target, b = t.closest && t.closest(VT_ICHKARI), ortga = false;
      if (!b) { b = t.closest && t.closest(VT_ORTGA); ortga = !!b; }
      // Yo'riqnoma bosishni o'zi kuzatadi; o'yin va chat ichida o'tish ishlatilmaydi
      if (!b || b.disabled || (typeof yq !== "undefined" && yq) || b.closest("#scr-chat,#scr-oqish,#scr-chess-game,#scr-pleyer,#scr-tosh .gb-wrap")) { return; }
      ev.preventDefault(); ev.stopImmediatePropagation();
      var ph = b.classList.contains("hx") ? b.querySelector(".hx-ph") : null, kalit = b.getAttribute("data-k"), scr = kalit && SAHNA_ESHIK[kalit], eski = ortga ? sahnaOchiq() : null, nom;
      if (ph && scr) { ph.style.viewTransitionName = "eshik"; }
      if (eski) { eski.style.viewTransitionName = "eshik"; }
      document.documentElement.classList.toggle("vt-ortga", ortga);
      var tr = document.startViewTransition(function () {
        // Rasm olinguncha (~30 ms) «orqaga» bosilib sahifa almashgan bo'lishi mumkin: ko'rinmayotgan eshik ochilmaydi
        if (b.getClientRects().length) { vtIch = true; try { b.click(); } finally { vtIch = false; } }
        joyTikla();
        if (ph) { ph.style.viewTransitionName = ""; }
        if (eski) { eski.style.viewTransitionName = ""; }
        var yangi = scr && $(scr);
        if (yangi && !yangi.classList.contains("hidden")) { sahnaQoy(yangi); nom = yangi.querySelector(":scope > .sahna"); }
        if (ortga && hubVisible()) {
          var kal = eski && Object.keys(SAHNA_ESHIK).filter(function (k) { return SAHNA_ESHIK[k] === eski.parentNode.id; })[0];
          nom = kal && document.querySelector('#hub-grid .hx[data-k="' + kal + '"] .hx-ph');
        }
        if (nom) { nom.style.viewTransitionName = "eshik"; }
      });
      vtTr = tr;
      tr.finished.then(function () { if (vtTr === tr) { vtTr = null; } if (nom) { nom.style.viewTransitionName = ""; } document.documentElement.classList.remove("vt-ortga"); }, function () {});
      tr.ready.catch(function () {});
    }, true);
    /* O'tish paytida ekranda uning rasmi turadi va bosishni yutadi: barmoq tekkan zahoti o'tish tugatiladi. Bosish baribir rasmga
       (html ga) tushib qolsa - o'sha nuqtadagi tugmaga qayta yuboriladi. */
    var tez = 0, tugat = function (ev) { if (vtTr) { tez = ev.timeStamp; try { vtTr.skipTransition(); } catch (e) {} } };
    document.addEventListener("touchstart", tugat, { capture: true, passive: true });
    document.addEventListener("pointerdown", tugat, true);
    document.addEventListener("click", function (ev) {
      if (!ev.isTrusted || !tez || ev.timeStamp - tez > 700) { return; }
      tez = 0;
      if (ev.target !== document.documentElement) { return; }
      setTimeout(function () { var e = document.elementFromPoint(ev.clientX, ev.clientY), b = e && e.closest("button,[role=button],a,label"); if (b && !b.disabled) { b.click(); } }, 60);
    }, true);
  }

  /* QOLGAN JOY: ro'yxatdan biror narsa ochib «ortga» qaytilganda ro'yxat o'sha yerdan davom etadi (bosh sahifa va kutubxona o'zi eslaydi).
     Har bosishda qaysi sahifadan qaysisiga o'tilgani yoziladi; tiklash FAQAT «ortga» bilan qaytilganda va sahifa yetarlicha uzun bo'lsa. */
  var JOY_EKRAN = ["scr-dars", "scr-blh", "scr-fan", "scr-cup", "scr-cup-hist", "scr-house", "scr-xarid", "pm", "scr-nsh", "scr-sq", "scr-qb", "scr-qob"];
  var joyYol = [], joyHoz = null;
  function joyNom() { var t = backTopScreen() || "scr-cat"; return t === "scr-blh" ? t + ":" + blhMode : t; }
  function joyTikla() {
    var h = joyHoz, yangi, i;
    if (!h || (yangi = joyNom()) === h.nom) { return; }
    joyHoz = null;
    if (!h.ortga) { joyYol.push(h); if (joyYol.length > 20) { joyYol.shift(); } return; }
    for (i = joyYol.length - 1; i >= 0 && joyYol[i].nom !== yangi; i--) {}
    var j = i >= 0 ? joyYol[i] : null;
    joyYol.length = Math.max(0, i);
    if (j && j.y > 0 && JOY_EKRAN.indexOf(yangi.split(":")[0]) >= 0 && document.documentElement.scrollHeight - window.innerHeight >= j.y - 2) { window.scrollTo(0, j.y); }
  }
  function joyInit() {
    window.addEventListener("click", function (ev) {
      var nom = joyNom(), t = ev.target, b = t.closest && t.closest("button,[role=button]");
      joyHoz = { nom: nom, y: window.pageYOffset, ortga: !!b && (b.matches(VT_ORTGA) || b.id === BACK_OF[nom.split(":")[0]]) };
      setTimeout(joyTikla, 0);
    }, true);
  }
  function sahnaOchiq() {
    var top = backTopScreen(), el = top && $(top), s = el && el.querySelector(":scope > .sahna");
    return s && window.pageYOffset < 200 ? s : null;
  }

  /* SURIB YOPISH: pastdan chiqqan oyna barmoq bilan pastga tortilsa yopiladi (fon bosilgandagi yo'l bilan). */
  var SUR_OYNA = ".du-info-p,.gx-p,.pl-sheet-box,.hub-sheet-box";
  // Yopilmagan oynada kirish harakati o'chiq qoladi (tozalansa qaytadan boshlanib, oyna sakrab ketardi) - oyna yopilganda qaytariladi
  function surQaytar(p) {
    if (p.surMo || !p.parentNode) { return; }
    p.surMo = new MutationObserver(function () { if (p.getClientRects().length) { return; } p.style.animation = ""; p.surMo.disconnect(); p.surMo = null; });
    p.surMo.observe(p.parentNode, { attributes: true, attributeFilter: ["class"] });
  }
  function surInit() {
    var s = null;
    document.addEventListener("touchstart", function (ev) {
      var p = ev.target.closest && ev.target.closest(SUR_OYNA), el = ev.target;
      if (!p || ev.touches.length > 1 || (typeof yq !== "undefined" && yq)) { s = null; return; }
      while (el && el !== p.parentNode) { if (el.scrollTop > 0 || el.type === "range") { s = null; return; } el = el.parentNode; }
      s = { p: p, y: ev.touches[0].clientY, t: Date.now(), d: 0 };
      p.classList.remove("sudral");
    }, { passive: true });
    document.addEventListener("touchmove", function (ev) {
      if (!s) { return; }
      s.d = ev.touches[0].clientY - s.y;
      if (s.d <= 0) { if (!s.b) { s = null; } else { s.p.style.transform = ""; } return; }
      if (!s.b && s.d < 8) { return; }
      s.b = true; s.p.style.animation = "none"; s.p.style.transform = "translateY(" + s.d + "px)";
    }, { passive: true });
    var tugadi = function () {
      if (!s || !s.b) { s = null; return; }
      var p = s.p, tez = s.d / Math.max(1, Date.now() - s.t), yop = s.d > 110 || (tez > .5 && s.d > 40); s = null;
      p.classList.add("sudral");
      p.style.transform = yop ? "translateY(100%)" : "";
      setTimeout(function () {
        p.style.transform = ""; p.classList.remove("sudral");
        if (yop) { p.style.animation = ""; p.parentNode.click(); } else { surQaytar(p); }
      }, yop ? 200 : 320);
    };
    document.addEventListener("touchend", tugadi, { passive: true });
    document.addEventListener("touchcancel", tugadi, { passive: true });
  }
  /* TO'LIQ EKRAN: tepadagi Telegram tugmalari zonasi. Sahifa eng tepada turganda manzara shu yerdan ham ko'rinadi (faqat yengil soya),
     surilganda yoki ustida butun ekranli oyna ochiq bo'lsa - fon rangida yopiq (aks holda ostidagi sahifa ko'rinib qolardi). css: body.tg-fs.tepada */
  function fsTepa() {
    var b = document.body, top, ek;
    if (!b.classList.contains("tg-fs")) { return; }
    var och = window.pageYOffset <= 8 && !["odam", "goy", "ank", "lt", "chat-people", "chat-info"].some(backOpen);
    if (och && $("kbm")) { och = $("kbm").scrollTop <= 8; }
    else if (och) { top = backTopScreen(); ek = top && $(top); och = !ek || window.getComputedStyle(ek).position !== "fixed"; }
    b.classList.toggle("tepada", och);
  }
  function fsInit() {
    window.addEventListener("scroll", fsTepa, { capture: true, passive: true });
    new MutationObserver(fsTepa).observe(document.body, { attributes: true, attributeFilter: ["class"] });      // to'liq ekran yoqilganda
    fsTepa();
  }
  function harakatInit() { [sahnaKuzat, titrashInit, joyInit, vtInit, surInit, fsInit].forEach(function (f) { try { f(); } catch (e) { console.error(e); } }); }
  harakatInit();
