/* Kutubxona «Kino zali» ko'rinishi (egasi so'radi, 2026-12-22; ui-ux-pro-max qoidalari bo'yicha).
   Tepada butun enli kadr: to'xtagan film («Davom etish») yoki navbatdagisi, ostida ikkita aniq tugma. Keyin bo'limlarga
   o'tish qatori (kv-nav), ikkitadan qator film rasmlari (egasi, 2026-12-22), soundtrack va kitoblar. Pleyer sahifasi bilan bir uslub.
   renderHero, renderCards - renderCatalog (07-kutubxona.js) chaqiradi; rowSection - 06-soundtrack.js da. */
"use strict";
  var KV_TX = {
    uz: { davom: "To'xtagan joyingizdan", keyingi: "Keyingi film", bosh: "Shu yerdan boshlang", qayta: "Yana bir bor", kor: "Ko'rish", davB: "Davom etish",
          yuk: "Yuklab olish", qoldi: "%s qoldi", soat: "soat", daq: "daqiqa", qism: "-qism",
          nav: ["Filmlar", "Soundtrack", "Kitoblar"] },
    ru: { davom: "Вы остановились здесь", keyingi: "Следующий фильм", bosh: "Начните отсюда", qayta: "Ещё раз", kor: "Смотреть", davB: "Продолжить",
          yuk: "Скачать", qoldi: "Осталось %s", soat: "ч", daq: "мин", qism: "-я часть",
          nav: ["Фильмы", "Саундтрек", "Книги"] },
    en: { davom: "Pick up where you left off", keyingi: "Next film", bosh: "Start here", qayta: "Once more", kor: "Watch", davB: "Continue",
          yuk: "Download", qoldi: "%s left", soat: "h", daq: "min", qism: "", part: "Part ",
          nav: ["Films", "Soundtrack", "Books"] }
  };
  var KV_DAQ = { hp1: 152, hp2: 161, hp3: 142, hp4: 157, hp5: 138, hp6: 153, hp7: 146, hp8: 130, fb1: 133, fb2: 134, fb3: 142 };
  var KV_OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

  // «11 film», «11 фильмов», «3 фильма»
  function kvFilmSoni(n) { return n + " " + (lang === "ru" ? msPlural(n, "фильм", "фильма", "фильмов") : FILM_WORD[lang]); }
  function kvT() { return KV_TX[lang] || KV_TX.uz; }
  function kvEl(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) { e.className = cls; }
    if (text != null) { e.textContent = text; }
    return e;
  }
  function kvFilm(id) { return MOVIES.concat(MOVIES_FB).filter(function (m) { return m.id === id; })[0] || null; }
  function kvVaqt(daq) {
    var x = kvT(), h = Math.floor(daq / 60), m = Math.round(daq % 60);
    return (h ? h + " " + x.soat + (m ? " " : "") : "") + (m || !h ? m + " " + x.daq : "");
  }
  // To'xtagan joy: 1 daqiqadan ko'p ko'rilgan va oxirigacha yetmagan (soniya), aks holda 0
  function kvJoy(id) {
    var s = 0, d = (KV_DAQ[id] || 0) * 60;
    try { s = plPosGet(id); } catch (e) {}
    return s > 60 && s < d - 240 ? s : 0;
  }
  // Qaysi film katta kadrda: oxirgi ko'rilib to'xtagani -> navbatdagi ko'rilmagani -> hammasi ko'rilgan bo'lsa birinchisi
  function kvTanla() {
    var ox = "", i;
    try { ox = window.localStorage.getItem("hp_pl_ox") || ""; } catch (e) {}
    if (ox && kvFilm(ox) && isReady(ox) && kvJoy(ox)) { return { m: kvFilm(ox), tur: "davom" }; }
    i = nextIndex();
    if (i >= 0) { return { m: MOVIES[i], tur: kvJoy(MOVIES[i].id) ? "davom" : i === 0 ? "bosh" : "keyingi" }; }
    var fb = MOVIES_FB.filter(function (m) { return isReady(m.id) && !watched[key(m.id)]; })[0];
    return fb ? { m: fb, tur: "keyingi" } : { m: MOVIES[0], tur: "qayta" };
  }

  function renderHero() {
    var x = kvT(), h = kvTanla(), m = h.m, joy = kvJoy(m.id), box = $("hero"), art = $("kv-art");
    box.classList.remove("hidden");
    if (art.getAttribute("data-f") !== m.id + lang) {
      art.setAttribute("data-f", m.id + lang);
      art.innerHTML = "";
      var img = kvEl("img");
      img.alt = "";
      img.decoding = "async";
      imgTry(img, [poster(m.id), "img/" + m.id + "_uz.jpg?v=3"]);
      art.appendChild(img);
    }
    $("kv-kick").textContent = x[h.tur];
    $("kv-title").textContent = m[lang];
    var meta = $("kv-meta"), qn = m.id.replace(/\D/g, "");
    meta.innerHTML = "";
    [SERIES_TITLE[m.id.slice(0, 2)][lang] + (x.part ? ", " + x.part.toLowerCase() + qn : ", " + qn + x.qism), kvYil(m), kvVaqt(KV_DAQ[m.id])]
      .forEach(function (t, k) { if (k) { meta.appendChild(kvEl("i")); } meta.appendChild(kvEl("span", "", t)); });
    $("kv-joy").classList.toggle("hidden", !joy);
    if (joy) {
      var d = KV_DAQ[m.id] * 60;
      $("kv-chiz").style.width = Math.max(2, joy / d * 100) + "%";
      $("kv-qoldi").textContent = x.qoldi.replace("%s", kvVaqt((d - joy) / 60));
    }
    $("kv-kor").querySelector("span").textContent = joy ? x.davB : x.kor;
    $("kv-yuk").querySelector("span").textContent = x.yuk;
    $("kv-kor").onclick = function () { filmOch(m.id); };
    $("kv-yuk").onclick = function () { play(m.id); };
    art.onclick = function () { filmOch(m.id); };
  }
  function kvYil(m) { return String(m.year || PL_YIL[m.id] || ""); }

  /* Film: rasm to'silmaydi - nomi va yili ostida. Ko'rilgan bo'lsa burchakda ✓, to'xtagan bo'lsa pastida chiziq. */
  function kvKarta(m, n, keng) {
    var tayyor = isReady(m.id), joy = tayyor ? kvJoy(m.id) : 0;
    var kor = tayyor && !joy && !!watched[key(m.id)];      // yarmida to'xtagan film - ✓ emas, chiziq
    var b = kvEl("button", "kv-film" + (tayyor ? "" : " soon") + (kor ? " kor" : "") + (keng ? " keng" : "")), rs = kvEl("span", "kv-rasm"), img = kvEl("img");
    b.type = "button";
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    imgTry(img, (keng ? (m.id === "fb1" ? ["img/wide/fb1_" + lang + "-k.webp"] : []).concat(["img/wide/" + m.id + "_" + lang + ".jpg"]) : []).concat([poster(m.id), "img/" + m.id + "_uz.jpg?v=3"]));
    rs.appendChild(img);
    if (kor) { var ok = kvEl("span", "kv-ok"); ok.innerHTML = KV_OK; rs.appendChild(ok); }
    if (joy) { var ch = kvEl("span", "kv-foiz"), f = kvEl("i"); f.style.width = Math.max(4, joy / (KV_DAQ[m.id] * 60) * 100) + "%"; ch.appendChild(f); rs.appendChild(ch); }
    b.appendChild(rs);
    b.appendChild(kvEl("b", "", m[lang]));
    b.appendChild(kvEl("small", "", tayyor ? n + " · " + kvYil(m) : T[lang].soon));
    b.setAttribute("aria-label", m[lang] + ", " + kvYil(m) + (kor ? ", " + T[lang].seen : ""));
    if (tayyor) { b.onclick = function () { filmOch(m.id); }; } else { b.disabled = true; }
    return b;
  }

  // Albom va kitob sahifasi oxiridagi qator (pleyerdagi «Kolleksiya» kabi). list: [{img, nom, izoh, on, qulf, fn}]
  function kvQator(box, list) {
    box.innerHTML = "";
    list.forEach(function (it) {
      var b = kvEl("button", "pl-pos" + (it.on ? " on" : "") + (it.qulf ? " qulf" : "")), r = kvEl("span", "kx-r"), img = kvEl("img");
      b.type = "button";
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      img.src = it.img;
      r.appendChild(img);
      if (it.qulf) { r.insertAdjacentHTML("beforeend", '<i class="kx-q">' + MS_ICON.lock + "</i>"); }
      b.appendChild(r);
      b.appendChild(kvEl("b", "", it.nom));
      b.appendChild(kvEl("small", "", it.izoh));
      if (it.on) { b.setAttribute("aria-current", "true"); }
      b.onclick = function () { if (!it.on) { it.fn(); } };
      box.appendChild(b);
    });
    setTimeout(function () { plRailJoy(box); }, 0);       // sahifa ko'ringandan keyin o'lchanadi
  }

  function kvBolim(sec, kod) { if (sec) { sec.setAttribute("data-kv", kod); } return sec; }

  function renderCards() {
    var rows = $("rows"), hp, fb, ms = msShelf(), kt = ktShelf();
    rows.innerHTML = "";
    hp = kvBolim(rowSection(SERIES_TITLE.hp[lang], kvFilmSoni(MOVIES.length)), "0");
    hp.scroller.className = "kv-grid";
    MOVIES.forEach(function (m, i) { hp.scroller.appendChild(kvKarta(m, i + 1)); });
    rows.appendChild(hp);
    if (MOVIES_FB.length) {
      fb = rowSection(SERIES_TITLE.fb[lang], kvFilmSoni(MOVIES_FB.length));
      fb.scroller.className = "kv-grid";
      MOVIES_FB.forEach(function (m, i) { fb.scroller.appendChild(kvKarta(m, i + 1, i === 0 && MOVIES_FB.length % 2 === 1)); });
      rows.appendChild(fb);
    }
    if (ms) { rows.appendChild(kvBolim(ms, "1")); }
    if (kt) { rows.appendChild(kvBolim(kt, "2")); }
    kvNav();
  }

  /* Bo'limlarga o'tish: tepada turib qoladi, qaysi bo'limda ekani belgilanadi. */
  function kvNav() {
    var nav = $("kv-nav"), x = kvT(), secs = [].slice.call(document.querySelectorAll("#rows [data-kv]"));
    nav.classList.toggle("hidden", secs.length < 2);
    nav.innerHTML = "";
    secs.forEach(function (sec) {
      var k = sec.getAttribute("data-kv"), b = kvEl("button", "", x.nav[+k]);
      b.type = "button";
      b.setAttribute("data-k", k);
      b.onclick = function () {
        kvBosildi = k;
        kvNavBel();
        var y = sec.getBoundingClientRect().top + window.scrollY - nav.offsetHeight - parseFloat(getComputedStyle(nav).top || 0) - 8;
        var sokin = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: Math.max(0, y), behavior: sokin ? "auto" : "smooth" });
      };
      nav.appendChild(b);
    });
    kvNavBel();
  }
  // Bosib o'tilgan bo'lim belgisi barmoq bilan surilguncha turadi (oxirgi bo'limlar bitta ekranga sig'ib qolganda adashmasin)
  var kvBosildi = null;
  function kvNavBel() {
    var nav = $("kv-nav");
    if (!nav || nav.classList.contains("hidden") || $("scr-cat").classList.contains("hidden")) { return; }
    var on = "0", chegara = nav.getBoundingClientRect().bottom + 90;
    [].forEach.call(document.querySelectorAll("#rows [data-kv]"), function (s) { if (s.getBoundingClientRect().top < chegara) { on = s.getAttribute("data-kv"); } });
    if (window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 40 && window.scrollY > 0) { on = nav.lastChild.getAttribute("data-k"); }
    if (kvBosildi) { on = kvBosildi; }
    [].forEach.call(nav.children, function (b) {
      var bu = b.getAttribute("data-k") === on;
      b.classList.toggle("on", bu);
      if (bu) { b.setAttribute("aria-current", "true"); } else { b.removeAttribute("aria-current"); }
    });
  }
  ["touchmove", "wheel", "pointerdown", "keydown"].forEach(function (ev) { window.addEventListener(ev, function () { kvBosildi = null; }, { passive: true }); });
  var kvKut = 0;
  window.addEventListener("scroll", function () {
    if (kvKut) { return; }
    kvKut = requestAnimationFrame(function () { kvKut = 0; kvNavBel(); });
  }, { passive: true });
