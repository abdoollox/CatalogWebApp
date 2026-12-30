/* Serial (HBO, 2026-12-25): kutubxonadagi karta, serial sahifasi, qismni ko'rish va yuklab olish.
   Qismlar ro'yxati kodda EMAS: bot uni baza guruhidan o'zi yig'adi (hpserial.py) va /api/serial orqali beradi. Qism
   chiqsa - guruhga fayl tashlash yetarli. Qism filmlar kabi pleyerda ochiladi (07-pleyer.js, id "s1e2"; egasi, 2026-12-23).
   Ko'rinishi «Kino zali» - kutubxona va film sahifasi bilan bir uslub. Sinov rejimida ro'yxat faqat adminlarga keladi. */
"use strict";
  var API_SERIAL = "https://bot.tizimshunos.uz/api/serial";
  var SR_NEW_MS = 7 * 864e5;        // shuncha vaqt "Yangi" belgisi turadi
  // Har faslda qismlar chiqadigan kun, Toshkent vaqti (HBO yakshanba kechqurun = bizda dushanba 6:00). Asl tildagisi shu kuni chiqadi.
  var SR_KUN = { 1: ["2026-12-25", "2026-12-25", "2027-01-04", "2027-01-11", "2027-01-18", "2027-01-25", "2027-02-01", "2027-02-08"] };
  // Rasmiy e'lon qilingan nomlar; yangisi chiqsa shu yerga va tools/serialgen.py ga
  var SR_NOM = { s1e1: { uz: "Tirik qolgan bola", ru: "Мальчик, который выжил", en: "The Boy Who Lived" },
                 s1e2: { uz: "Saralovchi qalpoq", ru: "Распределяющая шляпа", en: "The Sorting Hat" } };
  var SR_TX = {
    uz: { nom: "Garri Potter", yangi: "Yangi", sinov: "Sinov", kor: "Ko'rish", davB: "Davom etish", yuk: "Yuklab olish",
          chiqdi: function (e, a) { return a ? a + " va " + e + "-qismlar chiqdi" : e + "-qism chiqdi"; },
          season: function (s) { return s + "-fasl"; }, ep: function (e) { return e + "-qism"; }, eps: "Qismlar", kel: "Keyingi qismlar",
          cnt: function (n, all) { return n + " / " + all; }, qoldi: "%s qoldi",
          soon: "Tez orada", min: "daqiqa", hoz: { uz: "hozircha o'zbekcha", ru: "hozircha ruscha", en: "hozircha inglizcha" },
          dub: "%s dublyaji", gacha: "Premyeragacha", jad: "Qachon chiqadi", qism: "8 qism", br: ["kun", "soat", "daqiqa", "soniya"],
          izoh: "Qismlar avval ingliz tilida chiqadi. Ruschasi va o'zbekchasi tayyor bo'lishi bilan shu sahifaga qo'shamiz.",
          bordi: "Premyera bo'lib o'tdi", bordiI: "Ilk qismlar tez orada shu yerda chiqadi", tilI: "O'zbekchasi tayyor bo'lishi bilan shu sahifaga qo'shamiz.",
          sent: "Qism bot chatiga yuborildi", slow: "Biroz kuting…",
          kun: ["yakshanba", "dushanba", "seshanba", "chorshanba", "payshanba", "juma", "shanba"],
          mon: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"],
          date: function (d, m) { return d + "-" + m; } },
    ru: { nom: "Гарри Поттер", yangi: "Новое", sinov: "Тест", kor: "Смотреть", davB: "Продолжить", yuk: "Скачать",
          chiqdi: function (e, a) { return a ? "Вышли серии " + a + " и " + e : "Вышла " + e + " серия"; },
          season: function (s) { return "Сезон " + s; }, ep: function (e) { return "Серия " + e; }, eps: "Серии", kel: "Следующие серии",
          cnt: function (n, all) { return n + " / " + all; }, qoldi: "Осталось %s",
          soon: "Скоро", min: "мин", hoz: { uz: "пока на узбекском", ru: "пока на русском", en: "пока на английском" },
          dub: "Озвучка %s", gacha: "До премьеры", jad: "Когда выйдут серии", qism: "8 серий", br: ["дн.", "ч.", "мин.", "сек."],
          izoh: "Сначала серии выходят на английском. Русскую и узбекскую озвучку добавим сюда, как только она будет готова.",
          bordi: "Премьера состоялась", bordiI: "Первые серии скоро появятся здесь", tilI: "Русскую озвучку добавим сюда, как только она будет готова.",
          sent: "Серия отправлена в чат с ботом", slow: "Подождите немного…",
          kun: ["воскресенье", "понедельник", "вторник", "среда", "четверг", "пятница", "суббота"],
          mon: ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"],
          date: function (d, m) { return d + " " + m; } },
    en: { nom: "Harry Potter", yangi: "New", sinov: "Test", kor: "Watch", davB: "Continue", yuk: "Download",
          chiqdi: function (e, a) { return a ? "Episodes " + a + " and " + e + " are out" : "Episode " + e + " is out"; },
          season: function (s) { return "Season " + s; }, ep: function (e) { return "Episode " + e; }, eps: "Episodes", kel: "Coming up",
          cnt: function (n, all) { return n + " / " + all; }, qoldi: "%s left",
          soon: "Coming soon", min: "min", hoz: { uz: "in Uzbek for now", ru: "in Russian for now", en: "in English for now" },
          dub: "%s dub", gacha: "Premieres in", jad: "Release dates", qism: "8 episodes", br: ["days", "hours", "min", "sec"],
          izoh: "Episodes come out in English first. Russian and Uzbek dubs will be added here as soon as they are ready.",
          bordi: "It has premiered", bordiI: "The first episodes will be here soon", tilI: "",
          sent: "The episode is in your bot chat", slow: "One moment…",
          kun: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          mon: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
          date: function (d, m) { return m + " " + d; } }
  };
  var SR_DL = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 20h14v-2H5m14-9h-4V3H9v6H5l7 7z"/></svg>';
  var SR_PL = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v14l11-7z"/></svg>';
  var srData = null;       // {eps:[{s,e,lang,dur,at}], test, covers:{s1e3: versiya}}
  var srAsked = 0, srSeason = null, srBusy = false, srScroll = 0, srPending = false, srSoat = null;
  // Bot xabari ostidagi "Barcha qismlar" tugmasi ilovani ?serial=1 bilan ochadi
  try { srPending = /(^|[?&#])(tgWebAppStartParam=serial|serial=1)\b/.test(window.location.href) ||
        ((window.Telegram && Telegram.WebApp && Telegram.WebApp.initDataUnsafe || {}).start_param === "serial"); } catch (e) {}

  function srT() { return SR_TX[lang] || SR_TX.uz; }
  function srInit() { try { return (tg && tg.initData) || ""; } catch (e) { return ""; } }

  function srLoad() {
    // 5 daqiqada bir martadan ko'p so'ralmaydi; ilovaga qaytilganda ham yangilanadi (premyera kuni ochiq turgan bo'lsa)
    if (Date.now() - srAsked < 5 * 60 * 1000 || !window.fetch) { return; }
    srAsked = Date.now();
    try { srData = JSON.parse(window.localStorage.getItem("hp_serial") || "null"); } catch (e) { srData = null; }
    window.fetch(API_SERIAL, { headers: { "X-Telegram-Init-Data": srInit() } })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.ok) { return; }
        srData = { eps: res.eps || [], test: !!res.test, covers: res.covers || {} };
        try { window.localStorage.setItem("hp_serial", JSON.stringify(srData)); } catch (e) {}
        srBlock();
        if (!$("scr-serial").classList.contains("hidden")) { srRender(); }
        srMaybeOpen();
      })["catch"](function () {});
  }

  document.addEventListener("visibilitychange", function () { if (!document.hidden && srAsked) { srLoad(); } });

  /* ---------- QISMLAR ---------- */

  // Qismlar: {fasl: {qism: {til: yozuv}}}
  function srTree() {
    var t = {};
    ((srData && srData.eps) || []).forEach(function (x) {
      t[x.s] = t[x.s] || {};
      t[x.s][x.e] = t[x.s][x.e] || {};
      t[x.s][x.e][x.lang] = x;
    });
    return t;
  }
  function srSonlar(o) { return Object.keys(o).map(Number).sort(function (a, c) { return a - c; }); }

  // Qismning shu odamga beriladigan nusxasi: o'z tilida bo'lsa o'sha, bo'lmasa bori
  function srPick(langs) {
    if (!langs) { return null; }
    return langs[lang] || langs.uz || langs.ru || langs.en || null;
  }
  // "s1e2" -> {s, e} (pleyer uchun ham); film bo'lsa null
  function srEp(id) {
    var m = /^s(\d+)e(\d+)$/.exec(id || "");
    return m ? { s: +m[1], e: +m[2] } : null;
  }
  function srId(it) { return "s" + it.s + "e" + it.e; }
  // Shu tildagi ovoz kimniki («AlfaPlay») - serverdan; bo'lmasa bo'sh
  function srDub(til) {
    var v = ((srData && srData.eps) || []).filter(function (e) { return e.lang === til && e.dub; })[0];
    return v ? v.dub : "";
  }
  function srTop(id) { var p = srEp(id), t = srTree(); return p && t[p.s] ? srPick(t[p.s][p.e]) : null; }
  // Hamma chiqqan qismlar, tartib bilan
  function srHammasi() {
    var t = srTree(), out = [];
    srSonlar(t).forEach(function (s) { srSonlar(t[s]).forEach(function (e) { out.push(srPick(t[s][e])); }); });
    return out;
  }
  function srYangi(it) { return !!it.at && Date.now() - it.at * 1000 < SR_NEW_MS; }
  // To'xtagan joy (soniya); boshida yoki oxirida bo'lsa 0
  function srJoy(it) {
    var t = 0;
    try { t = plPosGet(srId(it)); } catch (e) {}
    return t > 60 && (!it.dur || t < it.dur - 120) ? t : 0;
  }
  function srKorgan(it) { return !!watched[key(srId(it))] && !srJoy(it); }
  // «Ko'rish» qaysi qismni ochadi: oxirgi to'xtagani -> birinchi ko'rilmagani -> oxirgisi
  function srNavbat() {
    var h = srHammasi(), ox = "", i;
    try { ox = window.localStorage.getItem("hp_sr_ox") || ""; } catch (e) {}
    var o = ox && srTop(ox);
    if (o && srJoy(o)) { return o; }
    for (i = 0; i < h.length; i++) { if (!srKorgan(h[i])) { return h[i]; } }
    return h[h.length - 1] || null;
  }
  function srSana(iso) { var p = iso.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function srRasm(id) {
    var v = srData && srData.covers && srData.covers[id];
    if (v) { return API_SERIAL + "/cover/" + id + ".jpg?v=" + v; }                     // egasi guruhga tashlagan rasm - ustun
    return /^s1e[1-8]$/.test(id) ? IMG_DIR + "serial/" + id + ".webp?v=2" : "";        // 1-2: sahna (Gemini), 3-8: qahramon posterlari (tools/serialgen.py); rasm almashsa .webp nusxasi ham qayta yasaladi: cwebp -q 80
  }
  function srArt(id) { return srRasm(id) || IMG_DIR + "serial/bg.jpg"; }
  function srEl(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) { el.className = cls; }
    if (text != null) { el.textContent = text; }
    return el;
  }
  // Qismni ochish: pleyer
  function srKor(it) { if (it) { plOpen(srId(it), null); } }

  /* ---------- KUTUBXONADAGI KARTA: qism bo'lsa sanoq o'rnida ---------- */

  function srBlock() {
    var b = $("srb"), h = srHammasi();
    if (!b) { return; }
    if (!h.length) {
      b.classList.add("hidden");
      if ($("srl").classList.contains("hidden")) { renderSerial(); }     // qism olib tashlansa sanoq joyiga qaytadi
      return;
    }
    var x = srT(), it = h[h.length - 1], old = h[h.length - 2], nav = srNavbat();
    var chip = srData.test ? x.sinov : srYangi(it) ? x.yangi : "";
    $("srb-chip").textContent = chip;
    $("srb-chip").classList.toggle("hidden", !chip);
    // Bir kunda ikki qism chiqqan bo'lsa (premyera) - ikkalasi aytiladi
    $("srb-t").textContent = x.chiqdi(it.e, old && old.s === it.s && Math.abs(it.at - old.at) < 86400 ? old.e : 0);
    $("srb-s").textContent = x.season(it.s) + (it.lang === lang ? "" : " · " + x.hoz[it.lang]);
    $("srb-go").innerHTML = SR_PL + "<span></span>";
    $("srb-go").querySelector("span").textContent = nav && srJoy(nav) ? x.davB : x.kor;
    $("srb-art").style.backgroundImage = "url('" + srArt(srId(it)) + "')";
    $("srb-logo").src = IMG_DIR + "serial/logo.png";
    b.classList.remove("hidden");
    $("srl").classList.add("hidden");        // sanoq bloki endi kerak emas
    if (!b.onclick) {
      b.onclick = function (e) { if (e.target.closest && e.target.closest(".srb-go")) { srOpen(); srKor(srNavbat()); } else { srOpen(); } };
    }
  }

  /* ---------- SERIAL SAHIFASI ---------- */

  function srOpen() {
    srScroll = window.scrollY || 0;
    srSeason = null;
    srRender();
    $("scr-cat").classList.add("hidden");
    $("scr-serial").classList.remove("hidden");
    try { window.scrollTo(0, 0); } catch (e) {}
  }

  function srClose() {
    $("scr-serial").classList.add("hidden");
    clearInterval(srSoat); srSoat = null;
    $("scr-cat").classList.remove("hidden");
    renderCatalog();
    try { window.scrollTo(0, srScroll); } catch (e) {}
  }

  // Havoladan (startapp=serial) kelgan bo'lsa serial sahifasi o'zi ochiladi. Qism hali yo'q bo'lsa ham: chiqish jadvali
  // ko'rinadi (egasi, 2026-12-23: videoni ko'rib kirgan odam nima bo'layotganini tushunsin)
  function srMaybeOpen() {
    if (!srPending || !srData || !srData.eps) { return; }
    var cat = $("scr-cat");
    if (!cat || cat.classList.contains("hidden")) { return; }
    srPending = false;
    srOpen();
  }

  function srKadr() {
    var x = srT(), it = srNavbat(), art = $("sr-art");
    var src = srArt(it ? srId(it) : "s1e1");
    if (art.getAttribute("data-f") !== src) {
      art.setAttribute("data-f", src);
      art.innerHTML = "";
      var img = srEl("img");
      img.alt = "";
      art.appendChild(img);
      imgTry(img, [src, IMG_DIR + "serial/bg.jpg"]);
    }
    $("sr-logo").src = IMG_DIR + "serial/logo.png";
    $("sr-logo").alt = x.nom;
    srKutish(!it);
    if (!it) { return; }
    var meta = $("sr-meta"), joy = srJoy(it), q = [x.season(it.s), x.ep(it.e)];
    if (srData.test) { q.unshift(x.sinov); }
    if (it.dur) { q.push(plUzun(it.dur)); }
    if (it.lang !== lang) { q.push(x.hoz[it.lang]); } else if (it.dub) { q.push(x.dub.replace("%s", it.dub)); }
    meta.innerHTML = "";
    q.forEach(function (t, k) { if (k) { meta.appendChild(srEl("i")); } meta.appendChild(srEl("span", "", t)); });
    $("sr-joy").classList.toggle("hidden", !(joy && it.dur));
    if (joy && it.dur) {
      $("sr-chiz").style.width = Math.max(2, joy / it.dur * 100) + "%";
      $("sr-qoldi").textContent = x.qoldi.replace("%s", plUzun(it.dur - joy));
    }
    $("sr-kor").querySelector("span").textContent = joy ? x.davB : x.kor;
    $("sr-yuk").querySelector("span").textContent = x.yuk;
    $("sr-kor").onclick = art.onclick = function () { srKor(it); };
    $("sr-yuk").onclick = function () { srSend(it); };
  }

  function srRender() {
    var x = srT(), tree = srTree(), ss = srSonlar(tree), nav = srNavbat();
    if (srSeason === null || !tree[srSeason]) { srSeason = nav ? nav.s : ss.length ? ss[ss.length - 1] : 1; }
    if (!$("sr-back").onclick) { $("sr-back").onclick = srClose; }
    srKadr();

    var tabs = $("sr-tabs");
    tabs.innerHTML = "";
    tabs.classList.toggle("hidden", ss.length < 2);
    ss.forEach(function (s) {
      var b = srEl("button", "sr-tab" + (s === srSeason ? " on" : ""), x.season(s));
      b.type = "button";
      b.onclick = function () { srSeason = s; srRender(); };
      tabs.appendChild(b);
    });

    var eps = tree[srSeason] || {}, bor = srSonlar(eps), kun = SR_KUN[srSeason] || [];
    var jami = Math.max(kun.length, bor.length ? bor[bor.length - 1] : 0), list = $("sr-list"), kel = $("sr-kel"), n = 0;
    $("sr-l-eps").textContent = x.eps;
    $("sr-n-eps").textContent = x.cnt(bor.length, jami);
    $("sr-l-kel").textContent = x.kel;
    list.innerHTML = "";
    kel.innerHTML = "";
    for (var e = 1; e <= jami; e++) {
      var it = srPick(eps[e]);
      if (it) { list.appendChild(srRow(x, it)); } else { n++; kel.appendChild(srKelRow(x, e, kun[e - 1])); }
    }
    $("sr-kel-b").classList.toggle("hidden", !n);
    // Hali birorta qism yo'q: ro'yxat o'rnida chiqish jadvali. Qism bor, lekin o'z tilida yo'q bo'lsa - o'sha haqda bir gap
    var bosh = !bor.length, tilsiz = bor.some(function (k) { return !eps[k][lang]; });
    $("sr-l-eps").parentNode.classList.toggle("hidden", bosh);
    if (bosh) { $("sr-l-kel").textContent = x.jad; }
    var iz = $("sr-izoh");
    if (!iz) { iz = srEl("p", "sr-izoh"); iz.id = "sr-izoh"; }
    (bosh ? $("sr-kel-b") : list).appendChild(iz);
    iz.textContent = bosh ? x.izoh : tilsiz ? x.tilI : "";
    iz.classList.toggle("hidden", !iz.textContent);
  }

  // Qism chiqmaguncha «Ko'rish» o'rnida premyeragacha sanoq (SRL_AT - 07-kutubxona.js)
  function srKutish(kut) {
    var b = $("sr-kut"), tug = $("sr-kor").parentNode, x = srT();
    tug.classList.toggle("hidden", kut);
    if (!b) {
      if (!kut) { return; }
      b = srEl("div", "sr-kut"); b.id = "sr-kut";
      tug.parentNode.insertBefore(b, tug);
    }
    b.classList.toggle("hidden", !kut);
    clearInterval(srSoat); srSoat = null;
    if (!kut) { return; }
    $("sr-joy").classList.add("hidden");
    $("sr-art").onclick = null;
    var d = new Date(SRL_AT), meta = $("sr-meta"), otdi = SRL_AT <= Date.now();
    meta.innerHTML = "";
    [x.season(1), x.qism, x.date(d.getDate(), x.mon[d.getMonth()]) + ", " + d.getHours() + ":" + ("0" + d.getMinutes()).slice(-2)].forEach(function (t, k) {
      if (k) { meta.appendChild(srEl("i")); }
      meta.appendChild(srEl("span", "", t));
    });
    b.innerHTML = "";
    b.appendChild(srEl("small", "sr-kut-k", otdi ? x.bordi : x.gacha));
    if (otdi) { b.appendChild(srEl("b", "sr-kut-b", x.bordiI)); return; }
    var c = srEl("div", "sr-cd"), n = [];
    x.br.forEach(function (t) { var s = srEl("span"), q = srEl("b"); s.appendChild(q); s.appendChild(srEl("small", "", t)); c.appendChild(s); n.push(q); });
    b.appendChild(c);
    function yur() {
      var q = Math.ceil((SRL_AT - Date.now()) / 1000);      // ceil: «otdi» sharti bilan bir xil (aks holda o'zini qayta chaqiradi)
      if (q <= 0) { srAsked = 0; srLoad(); srRender(); return; }
      [q / 86400, q % 86400 / 3600, q % 3600 / 60, q % 60].forEach(function (v, k) { n[k].textContent = Math.floor(v); });
    }
    srSoat = setInterval(yur, 1000);
    yur();
  }

  // Chiqqan qism: rasm (yo'q bo'lsa raqam), nomi, yuklab olish. Bosilsa pleyerda ochiladi.
  function srRow(x, it) {
    var id = srId(it), row = srEl("div", "sr-li"), b = srEl("button", "sr-och"), th = srEl("span", "sr-th"), joy = srJoy(it), rs = srRasm(id);
    b.type = "button";
    if (rs) {
      var img = srEl("img");
      img.alt = "";
      img.loading = "lazy";
      img.src = rs;
      th.appendChild(img);
    } else { th.className += " raqam"; th.appendChild(srEl("em", "", it.e)); }
    var pl = srEl("span", "sr-pl");
    pl.innerHTML = SR_PL;
    th.appendChild(pl);
    if (joy && it.dur) { var ch = srEl("span", "kv-foiz"), f = srEl("i"); f.style.width = Math.max(4, joy / it.dur * 100) + "%"; ch.appendChild(f); th.appendChild(ch); }
    if (srKorgan(it)) { var ok = srEl("span", "kv-ok"); ok.innerHTML = KV_OK; th.appendChild(ok); }
    b.appendChild(th);
    var tx = srEl("span", "sr-tx"), nom = (SR_NOM[id] || {})[lang], t = srEl("b", "", nom || x.ep(it.e)), d = it.at ? new Date(it.at * 1000) : null, sub = [];
    if (nom) { sub.push(x.ep(it.e)); }       // raqam nomda emas: «2.» satrda yolg'iz qolmasin
    if (it.dur) { sub.push(Math.round(it.dur / 60) + " " + x.min); }
    if (d) { sub.push(x.date(d.getDate(), x.mon[d.getMonth()])); }
    tx.appendChild(t);
    if (srYangi(it) && !srKorgan(it) && !joy) { th.appendChild(srEl("i", "sr-new", x.yangi)); }
    tx.appendChild(srEl("small", "", sub.map(function (q) { return q.replace(/ /g, "\u00a0").replace(/-/g, "\u2011"); }).join(" · ")));   // «26 декабря», «26-dekabr» bo'linmaydi
    if (it.lang !== lang) { tx.appendChild(srEl("small", "sr-hoz", x.hoz[it.lang].charAt(0).toUpperCase() + x.hoz[it.lang].slice(1))); }
    b.appendChild(tx);
    b.setAttribute("aria-label", x.ep(it.e) + (nom ? ", " + nom : "") + ", " + x.kor);
    b.onclick = function () { srKor(it); };
    row.appendChild(b);
    var dl = srEl("button", "sr-dl");
    dl.type = "button";
    dl.setAttribute("aria-label", x.yuk + ", " + x.ep(it.e));
    dl.innerHTML = SR_DL;
    dl.onclick = function () { srSend(it); };
    row.appendChild(dl);
    return row;
  }

  // Hali chiqmagan qism: chiqadigan kuni (o'tib ketgan yoki noma'lum bo'lsa «Tez orada»)
  function srKelRow(x, e, iso) {
    var row = srEl("div", "sr-kl"), d = iso ? srSana(iso) : null, t = x.soon;
    var nom = (SR_NOM["s" + srSeason + "e" + e] || {})[lang], b = srEl("b", "", x.ep(e));
    if (nom) { b.appendChild(srEl("small", "", nom)); }
    row.appendChild(b);
    if (d && d.getTime() + 864e5 > Date.now()) { t = x.date(d.getDate(), x.mon[d.getMonth()]) + ", " + x.kun[d.getDay()]; }
    row.appendChild(srEl("span", "", t));
    return row;
  }

  /* Qismni bot chatiga yuboradi (filmlar kabi). q - sifat (pleyerda tanlangani), tugadi(ok) - pleyer tugmasi uchun. */
  function srSend(it, q, tugadi) {
    if (srBusy) { return; }
    var t = T[lang], x = srT(), init = srInit(), tamom = tugadi || function () {};
    if (!init || !window.fetch) { showToast(t.notReadyMsg, "err"); tamom(false); return; }
    srBusy = true;
    var pending = showToast(t.sending);
    window.fetch(API_SERIAL + "/send", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Telegram-Init-Data": init },
      body: JSON.stringify({ s: it.s, e: it.e, lang: it.lang, q: q || "", ui: lang })
    }).then(function (r) { return r.json(); }).then(function (res) {
      srBusy = false;
      dismissNote(pending);
      if (res && res.ok) {
        try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("success"); } } catch (e) {}
        plChatXabar(x.sent);
        tamom(true);
        return;
      }
      tamom(false);
      var err = res && res.error;
      if (err === "bad_auth") { sesEski(true); return; }
      if (err === "slow") { showToast(x.slow); return; }
      if (err === "film_missing") { showToast(t.filmMissing, "err"); return; }
      if (err === "not_subscribed") { srObuna(); return; }
      showToast(t.notReadyMsg, "err");
    })["catch"](function () {
      srBusy = false;
      dismissNote(pending);
      tamom(false);
      showToast(t.notReadyMsg, "err");
    });
  }

  // Kanalga a'zo emas: botga o'tadi (obuna taklifi u yerda)
  function srObuna() {
    showToast(T[lang].notSubscribed, "err");
    try { if (tg && tg.openTelegramLink) { tg.openTelegramLink("https://t.me/" + BOT); } } catch (e) {}
  }
