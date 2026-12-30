/* HARAKAT VA SAHNA (yangi ko'rinish): sahifa tepasidagi manzara, eshikdan kirgandek o'tish, barmoqqa javob (titrash),
   pastdan chiqqan oynani surib yopish, bosh sahifada qolgan joyni eslash.
   Boshqa fayllardagi mantiqqa TEGMAYDI: hammasi bosishni kuzatish orqali ishlaydi.
   Ilova kodi bir necha faylga bo'lingan; hammasi BIR umumiy maydonda, index.html dagi TARTIBDA yuklanadi (tools/tartib.js). */
"use strict";
  /* SAHNA: ekran -> [rasm (img/sahna/<nom>.webp), ko'rinishi]. keng - kirish sahifasi (manzara ochiq turadi), xira - o'yin va ro'yxat.
     "uy" - o'quvchi fakultetining umumiy xonasi. Yangi xona qo'shilsa shu jadvalga bitta qator. */
  var SAHNA = {
    "scr-hub": ["hovli", "keng"], "scr-cup": ["zal", "keng"], "scr-cup-hist": ["zal", "xira"], "scr-house": ["uy", "xira"], "scr-hall-full": ["uy", "xira"], "scr-feed-full": ["zina", "xira"],
    "scr-dars": ["dars", "keng"], "scr-blh": ["bell", "keng"], "scr-bell": ["bell", "xira"], "scr-rek": ["rek", "xira"], "scr-fan": ["dars", "xira"], "scr-qob": ["yolak", "xira"],
    "scr-tarix": ["dars", "xira"], "scr-afsun": ["dars", "xira"], "scr-iksir": ["dars", "xira"], "scr-himoya": ["yolak", "xira"], "scr-uchish": ["poyga", "xira"], "scr-maxluq": ["qoriq", "xira"],
    "scr-astro": ["hovli", "xira"], "scr-osimlik": ["issiq", "xira"], "scr-trans": ["dars", "xira"],
    "scr-qoriq": ["qoriq", "keng"], "scr-issiq": ["issiq", "keng"], "scr-dokon": ["dokon", "keng"], "scr-xarid": ["dokon", "xira"],
    "scr-duel": ["duel", "keng"], "scr-vik": ["vik", "keng"], "scr-poyga": ["poyga", "keng"], "scr-tosh": ["tosh", "keng"], "scr-mjang": ["mjang", "keng"], "scr-chess-hub": ["chess", "keng"], "scr-chess-stats": ["chess", "xira"],
    "scr-refs": ["dost", "keng"], "scr-owl": ["zina", "xira"], "scr-sq": ["xona", "xira"], "scr-qb": ["xona", "xira"], "scr-nsh": ["zal", "xira"], "pm": ["uy", "xira"]
  };
  // Eshik (bosh sahifadagi katak) -> qaysi ekranga olib kiradi
  var SAHNA_ESHIK = { dars: "scr-dars", bell: "scr-blh", rek: "scr-blh", dokon: "scr-dokon", qoriq: "scr-qoriq", issiq: "scr-issiq", poyga: "scr-poyga", tosh: "scr-tosh", chess: "scr-chess-hub", vik: "scr-vik", mjang: "scr-mjang", duel: "scr-duel" };

  function sahnaRasm(nom) {
    if (nom === "uy") { nom = "uy-" + ({ gryffindor: "g", slytherin: "s", ravenclaw: "r", hufflepuff: "h" }[house] || ""); if (nom === "uy-") { nom = "zina"; } }
    return IMG_DIR + "sahna/" + nom + ".webp";
  }
  // Manzara ekran birinchi ochilganda qo'yiladi: ishga tushishda ortiqcha rasm yuklanmaydi
  function sahnaQoy(el) {
    var s = SAHNA[el.id];
    if (!s) { return; }
    var im = el.querySelector(":scope > .sahna");
    if (!im) {
      im = document.createElement("div"); im.className = "sahna"; im.setAttribute("aria-hidden", "true");
      el.insertBefore(im, el.firstChild); el.classList.add("sahnali", s[1]);
    }
    var nom = el.id === "scr-blh" && typeof blhMode !== "undefined" && blhMode === "rek" ? "rek" : s[0], u = "url(\"" + sahnaRasm(nom) + "\")";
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
  var vtIch = false, vtHubY = 0;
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
      if (hubVisible()) { vtHubY = window.pageYOffset; }
      if (ph && scr) { ph.style.viewTransitionName = "eshik"; }
      if (eski) { eski.style.viewTransitionName = "eshik"; }
      document.documentElement.classList.toggle("vt-ortga", ortga);
      var tr = document.startViewTransition(function () {
        vtIch = true;
        try { b.click(); } finally { vtIch = false; }
        if (ph) { ph.style.viewTransitionName = ""; }
        if (eski) { eski.style.viewTransitionName = ""; }
        var yangi = scr && $(scr);
        if (yangi && !yangi.classList.contains("hidden")) { sahnaQoy(yangi); nom = yangi.querySelector(":scope > .sahna"); }
        if (ortga && hubVisible()) {
          window.scrollTo(0, vtHubY);
          var kal = eski && Object.keys(SAHNA_ESHIK).filter(function (k) { return SAHNA_ESHIK[k] === eski.parentNode.id; })[0];
          nom = kal && document.querySelector('#hub-grid .hx[data-k="' + kal + '"] .hx-ph');
        }
        if (nom) { nom.style.viewTransitionName = "eshik"; }
      });
      tr.finished.then(function () { if (nom) { nom.style.viewTransitionName = ""; } document.documentElement.classList.remove("vt-ortga"); }, function () {});
      tr.ready.catch(function () {});
    }, true);
  }
  function sahnaOchiq() {
    var top = backTopScreen(), el = top && $(top), s = el && el.querySelector(":scope > .sahna");
    return s && window.pageYOffset < 200 ? s : null;
  }

  /* SURIB YOPISH: pastdan chiqqan oyna barmoq bilan pastga tortilsa yopiladi (fon bosilgandagi yo'l bilan). */
  var SUR_OYNA = ".du-info-p,.gx-p,.pl-sheet-box,.hub-sheet-box";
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
      setTimeout(function () { p.style.transform = ""; p.style.animation = ""; p.classList.remove("sudral"); if (yop) { p.parentNode.click(); } }, yop ? 200 : 320);
    };
    document.addEventListener("touchend", tugadi, { passive: true });
    document.addEventListener("touchcancel", tugadi, { passive: true });
  }
  function harakatInit() { [sahnaKuzat, titrashInit, vtInit, surInit].forEach(function (f) { try { f(); } catch (e) { console.error(e); } }); }
  harakatInit();
