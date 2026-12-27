/* Ilova ichidagi pleyer (egasi, 2026-10-17). Kutubxonadagi film kartasi shu sahifani ochadi (filmOch);
   kartadagi kichik belgi va sahifadagi yuklab olish tugmasi - avvalgidek botga yuborish (js/05 play).
   Bitta film - ichida til, dublyaj va sifat tanlanadi (16 ta faylni yuklab olish shart emas).
   Fayllar Telegram'da qoladi; server (bot, hppleyer.py) ularni bo'lakma-bo'lak olib shu zahoti uzatadi.
   Kim ko'rishini SERVER hal qiladi (/pleyer ochiq|sinov): "yopiq" yoki xato bo'lsa - karta avvalgidek sifat oynasini
   ochadi; kanalga a'zo bo'lmaganga - bot yuboradigan qoidaning o'zi (obuna taklifi).
   Ko'rinish «Kino zali» (2026-12-22 dan kutubxona bilan bir xil): butun enli rasm (#pl-art) ustida nom va ikki tugma ->
   «Ovoz va sifat» (uch katak, pastdan tanlov - plSheet) -> kolleksiya qatori. Film boshlangach kadr yig'iladi. Boshqaruv tugmalari o'zimizniki - har qurilmada bir xil.
   Almashtirganda film o'sha daqiqadan davom etadi; qayerda to'xtagani shu qurilmada eslanadi (hp_pl_pos).
   Sifat ochilmasa (brauzer o'ynata olmasa) - belgilanadi va boshqa sifatga o'zi o'tadi (plXato).
   Kutubxona qismi - zamonaviy uslub (qahramon, sehrli bezak yo'q). */
"use strict";
  var API_PL = "https://bot.tizimshunos.uz/api/pleyer";
  var PL_TX = {
    uz: { hp: "Garri Potter", fb: "Fantastik maxluqlar", qism: "-qism", watch: "Ko'rish", resume: "Davom etish",
          pause: "Pauza", left: "%s qoldi", av: "Ovoz va sifat", rail: "Kolleksiya", now: "Hozir",
          lang: "Til", dub: "Dublyaj", q: "Sifat", chLang: "Qaysi tilda ko'rasiz?", chDub: "Qaysi dublyaj?", chQ: "Qaysi sifatda?", tayyor: "Tayyor", cantQ: "Ochilmasligi mumkin", badQ: "Ochilmadi",
          soon: "Tez orada", bad: "Bu yerda ochilmadi, yuklab olsa bo'ladi", band: "Hozir ko'ruvchilar juda ko'p — birozdan keyin urinib ko'ring yoki filmni yuklab oling.",
          note: "Internet sekin bo'lsa, HD yoki SD sifatni tanlang. Filmni yuklab olsangiz, internetsiz ham ko'rasiz.",
          kor: "%s kishi ko'ryapti", qayta: "Qayta urinish", bot: "Yuklab olish", sent: "Film bot chatiga yuborildi", openChat: "Chatni ochish", soat: "soat", daq: "daqiqa", til: "til", dubl: "dublyaj",
          err: "Film ochilmadi. Boshqa sifatni tanlang yoki bot orqali yuklab oling.", wait: "Ulanmoqda…",
          alt: "Bu sifat qurilmangizda ochilmadi — %s ga o'tdik.", cant: "Bu qurilmada ochilmasligi mumkin",
          noLang: "Bu qurilma %s nusxani o'ynata olmaydi (fayl formati). Boshqa tilni tanlang yoki bot orqali yuklab oling.",
          notReady: "Pleyer hali Telegram'ga ulanmagan: botga ilova kaliti berilishi kerak (/pleyer)." },
    ru: { hp: "Гарри Поттер", fb: "Фантастические твари", qism: "-я часть", watch: "Смотреть", resume: "Продолжить",
          pause: "Пауза", left: "Осталось %s", av: "Звук и качество", rail: "Коллекция", now: "Сейчас",
          lang: "Язык", dub: "Дубляж", q: "Качество", chLang: "На каком языке смотреть?", chDub: "Какой дубляж?", chQ: "Какое качество?", tayyor: "Готово", cantQ: "Может не открыться", badQ: "Не открылось",
          soon: "Скоро", bad: "Здесь не открылось, но можно скачать", band: "Сейчас слишком много зрителей — попробуйте чуть позже или скачайте фильм.",
          note: "Если интернет медленный, выберите HD или SD. Скачанный фильм можно смотреть без интернета.",
          kor: "Смотрят сейчас: %s", qayta: "Попробовать снова", bot: "Скачать", sent: "Фильм отправлен в чат с ботом", openChat: "Открыть чат", soat: "ч", daq: "мин", til: "языка", dubl: "дубляжа",
          err: "Фильм не открылся. Выберите другое качество или скачайте через бота.", wait: "Подключение…",
          alt: "Это качество не открылось на вашем устройстве — переключили на %s.", cant: "Может не открыться на этом устройстве",
          noLang: "Это устройство не может воспроизвести версию «%s» (формат файла). Выберите другой язык или скачайте через бота.",
          notReady: "Плеер ещё не подключён к Telegram: боту нужен ключ приложения (/pleyer)." },
    en: { hp: "Harry Potter", fb: "Fantastic Beasts", qism: "", part: "Part ", watch: "Watch", resume: "Continue",
          pause: "Pause", left: "%s left", av: "Audio & quality", rail: "Collection", now: "Now",
          lang: "Language", dub: "Dubbing", q: "Quality", chLang: "Which language?", chDub: "Which dubbing?", chQ: "Which quality?", tayyor: "Done", cantQ: "May not open", badQ: "Didn't open",
          soon: "Coming soon", bad: "Didn't open here, but you can download it", band: "Too many viewers right now — try again a bit later or download the film.",
          note: "If your internet is slow, pick HD or SD. Download the film to watch it offline.",
          kor: "%s watching now", qayta: "Try again", bot: "Download", sent: "The film is in your bot chat", openChat: "Open chat", soat: "h", daq: "min", til: "languages", dubl: "dubs",
          err: "The film didn't open. Pick another quality or download it via the bot.", wait: "Connecting…",
          alt: "This quality didn't open on your device — switched to %s.", cant: "May not open on this device",
          noLang: "This device can't play the %s version (file format). Pick another language or download it via the bot.",
          notReady: "The player isn't connected to Telegram yet: the bot needs an app key (/pleyer)." }
  };
  var PL_LANG = { uz: "O'zbekcha", ru: "Русский", en: "English" };
  var PL_Q = [["fhd", "Full HD", "1080p"], ["hd", "HD", "720p"], ["sd", "SD", "480p"]];
  var PL_DUBS = [["my5", "MY5 TV"], ["zor", "ZO'R TV"], ["yoshlar", "Yoshlar TV"], ["ntt", "NTT TV"]];
  var PL_YIL = { hp1: 2001, hp2: 2002, hp3: 2004, hp4: 2005, hp5: 2007, hp6: 2009, hp7: 2010, hp8: 2011,
                 fb1: 2016, fb2: 2018, fb3: 2022 };
  var PL_BOSH_Q = ["hd", "fhd", "sd"];            // sinovda HD dan boshlanadi - trafik kamroq
  var PL_IC = { ok: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10s10-4.5 10-10S17.5 2 12 2m-2 15l-5-5l1.41-1.41L10 14.17l7.59-7.59L19 8z", lock: "M12 17a2 2 0 0 0 2-2a2 2 0 0 0-2-2a2 2 0 0 0-2 2a2 2 0 0 0 2 2m6-9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2h1V6a5 5 0 0 1 5-5a5 5 0 0 1 5 5v2zm-6-5a3 3 0 0 0-3 3v2h6V6a3 3 0 0 0-3-3" };
  var plInfo = {};                                // film -> {res, t}
  // Serialda dublyaj bitta - nomi serverdan (hpserial.DUBLYAJ; egasi, 2026-12-26: AlfaPlay). Nomi kelmasa qator ko'rinmaydi
  function plDubs() { return srEp(pl.id) ? [["my5", srDub("uz")]] : PL_DUBS; }

  var pl = { id: null, res: null, lang: null, dub: null, q: null, v: null, scroll: 0, saqT: 0, t: 0, bad: {}, drag: null };

  function plTx() { return PL_TX[lang] || PL_TX.uz; }
  function plSvg(d) { return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + d + '"/></svg>'; }

  function plLoad(id, cb) {
    var hit = plInfo[id];
    // Keshdan ham keyingi lahzada - chaqirgan joy (sifat oynasi) o'zini ochib ulgursin
    if (hit && Date.now() - hit.t < 5 * 60 * 1000) { setTimeout(function () { cb(hit.res); }, 0); return; }
    var init = "";
    try { init = (tg && tg.initData) || ""; } catch (e) {}
    if (!init || !window.fetch) { cb(null); return; }
    window.fetch(API_PL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Telegram-Init-Data": init },
      body: JSON.stringify({ film: id })
    }).then(function (r) { return r.json(); }).then(function (res) {
      // Serialda dublyaj bitta: o'zbekcha nusxalar bitta kalit ostida (kalit yangilanganda ham shu yo'ldan o'tadi)
      if (res && res.versions && srEp(id)) { res.versions.forEach(function (v) { if (v.lang === "uz") { v.dub = "my5"; } }); }
      // «Band» eslab qolinmaydi: aks holda joy bo'shasa ham 5 daqiqa «band» deb turardi
      if (res && res.error !== "band") { plInfo[id] = { res: res, t: Date.now() }; }
      cb(res);
    })["catch"](function () { cb(null); });
  }

  /* Kutubxonadagi film kartasi: pleyer. Server yopiq desa (rejim sinov) - 10 daqiqa so'ramasdan sifat oynasi. */
  var PL_YOPIQ_KEY = "hp_pl_yopiq";
  function plYopiq() {
    try { return Date.now() - (parseInt(window.localStorage.getItem(PL_YOPIQ_KEY) || "0", 10) || 0) < 10 * 60 * 1000; } catch (e) { return false; }
  }
  function filmOch(id) {
    var init = "";
    try { init = (tg && tg.initData) || ""; } catch (e) {}
    if (!init || plYopiq()) { play(id); return; }       // Telegram tashqarisi yoki pleyer yopiq - avvalgidek
    plOpen(id, null);
  }

  /* ---------- NUSXALAR ---------- */

  function plVer(l, d, q) {
    var vs = (pl.res && pl.res.versions) || [];
    for (var i = 0; i < vs.length; i++) {
      var v = vs[i];
      if (v.lang === l && v.q === q && (l !== "uz" || v.dub === d)) { return v; }
    }
    return null;
  }

  function plDubBor() { return pl.lang === "uz" && !!plDubs()[0][1]; }

  function plHas(l, d) { return PL_Q.some(function (q) { return !!plVer(l, d, q[0]); }); }
  function plHasLang(l) { return l === "uz" ? plDubs().some(function (d) { return plHas("uz", d[0]); }) : plHas(l, ""); }

  // Shu qurilmada ochilmagan nusxa (brauzer o'ynata olmagan) - tanlovda tashlab o'tiladi
  function plOk(l, d, q) { var v = plVer(l, d, q); return !!v && !pl.bad[v.v]; }

  /* Qurilma bu nusxani o'ynata oladimi (2026-10-17: Windows Telegram'da o'zbekcha HD/SD - HEVC - ovoz bilan, lekin
     rasmsiz o'ynardi). Server nusxaning video turini aytadi (codec, p10); brauzerdan oldindan so'raymiz. */
  var plCanK = {};
  function plCan(v) {
    if (!v || !v.codec) { return true; }
    var t = v.codec === "hev1" || v.codec === "hvc1" ? 'video/mp4; codecs="hvc1.1.6.L93.B0"'
          : v.p10 ? 'video/mp4; codecs="avc1.6E0028"' : "";
    if (!t) { return true; }
    if (!Object.prototype.hasOwnProperty.call(plCanK, t)) {
      try { plCanK[t] = !!document.createElement("video").canPlayType(t); } catch (e) { plCanK[t] = true; }
    }
    return plCanK[t];
  }

  // Tanlangan til/dublyajda eng mos sifat: avvalgisi, bo'lmasa navbat bo'yicha; qurilma o'ynata oladiganlari birinchi
  function plPickQ(l, d, avval) {
    // Serverda to'liq tayyor nusxa (v.disk) birinchi: yangi qismning Full HD si hali Telegram'dan sekin kelayotganda qotmasin
    var tartib = (avval ? [avval] : []).concat(PL_BOSH_Q.filter(function (q) { return (plVer(l, d, q) || {}).disk; }), PL_BOSH_Q), i;
    for (i = 0; i < tartib.length; i++) { if (plOk(l, d, tartib[i]) && plCan(plVer(l, d, tartib[i]))) { return tartib[i]; } }
    for (i = 0; i < tartib.length; i++) { if (plOk(l, d, tartib[i])) { return tartib[i]; } }
    return null;
  }

  // Ko'rib bo'lmayotganda (band, ochilmadi) yuklab olish uchun taklif: eng past sifat emas, odatdagisi (egasi, 2026-12-26)
  function plEngQ() { return PL_BOSH_Q.filter(function (q) { return plVer(pl.lang, pl.dub, q); })[0] || null; }

  function plNoLang() {
    var nom = PL_LANG[pl.lang] || "";
    if (lang === "uz") { nom = nom.charAt(0).toLowerCase() + nom.slice(1); }       // gap o'rtasida: «o'zbekcha nusxani»
    plMsg(plTx().noLang.replace("%s", nom));
  }

  /* Ovoz bor, rasm yo'q: ba'zi brauzerlar video turini o'qiy olmasa xato bermaydi - faqat ovozni o'ynatadi.
     O'ynay boshlagach 2,5 s da birorta kadr chizilmagan bo'lsa - shu nusxa ochilmadi deb, boshqasiga o'tamiz. */
  function plRasmTekshir() {
    var vid = $("pl-video"), v0 = pl.v, t0 = vid.currentTime;
    clearTimeout(pl.rtT);
    pl.rtT = setTimeout(function () {
      if (pl.v !== v0 || vid.paused || vid.currentTime - t0 < 1) { return; }
      var fr = -1;
      try {
        if (vid.getVideoPlaybackQuality) { fr = vid.getVideoPlaybackQuality().totalVideoFrames; }
        else if ("webkitDecodedFrameCount" in vid) { fr = vid.webkitDecodedFrameCount; }
      } catch (e) {}
      if (fr === 0 || (fr < 0 && !vid.videoWidth)) { plXato(); }
    }, 2500);
  }

  function plQNom(q) { var r = PL_Q.filter(function (x) { return x[0] === q; })[0]; return r ? r[1] : ""; }

  function plHajm(b) {
    if (!b) { return ""; }
    var mb = b / 1048576;
    if (mb < 1000) { return Math.round(mb) + " MB"; }
    var gb = (Math.round(mb / 1024 * 10) / 10).toFixed(1);
    return (lang === "en" ? gb : gb.replace(".", ",")) + " GB";
  }

  function plVaqt(s) {
    s = Math.floor(s || 0);
    var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), c = s % 60;
    return (h ? h + ":" + (m < 10 ? "0" : "") : "") + m + ":" + (c < 10 ? "0" : "") + c;
  }

  function plUzun(s) {
    var x = plTx(), h = Math.floor(s / 3600), m = Math.round(s % 3600 / 60);
    return (h ? h + " " + x.soat + " " : "") + m + " " + x.daq;
  }

  function plPosGet(id) {
    try { return (JSON.parse(window.localStorage.getItem("hp_pl_pos") || "{}")[id]) || 0; } catch (e) { return 0; }
  }

  function plPosSet(id, t) {
    try {
      var d = JSON.parse(window.localStorage.getItem("hp_pl_pos") || "{}");
      d[id] = Math.floor(t);
      window.localStorage.setItem(srEp(id) ? "hp_sr_ox" : "hp_pl_ox", id);      // oxirgi ko'rilgani - kutubxona yoki serial sahifasidagi «Davom etish»
      window.localStorage.setItem("hp_pl_pos", JSON.stringify(d));
    } catch (e) {}
  }

  function plMsg(text) {
    var m = $("pl-msg");
    m.textContent = text || "";
    m.classList.toggle("hidden", !text);
  }

  // Film davomiyligi: Telegram ma'lumotidan (video yuklanmasdan oldin ham ma'lum), bo'lmasa videoning o'zidan
  function plDur() {
    var v = plVer(pl.lang, pl.dub, pl.q), dur = v && v.dur ? v.dur : 0;
    if (!dur) { ((pl.res && pl.res.versions) || []).forEach(function (x) { if (x.dur > dur) { dur = x.dur; } }); }
    return dur || $("pl-video").duration || 0;
  }

  /* ---------- FILM HAQIDA: yorliq, ma'lumot, asosiy tugma ---------- */

  // Film yoki serial qismining nomi va rasmi (qism id si "s1e2" - js/07-serial.js)
  function plNom(id) { var p = srEp(id); return p ? srT().ep(p.e) : qsFilmName(id); }
  function plRasmlar(id) { return srEp(id) ? [srArt(id), IMG_DIR + "serial/bg.jpg"] : [poster(id), "img/" + id + "_uz.jpg?v=3"]; }

  function plYorliq(id) {
    var p = srEp(id);
    if (p) { return srT().nom + ", " + (lang === "uz" ? srT().season(p.s) : srT().season(p.s).toLowerCase()); }
    var x = plTx(), fb = id.indexOf("fb") === 0, n = parseInt(id.replace(/\D/g, ""), 10) || 1;
    var q = x.part ? x.part + n : n + x.qism;
    return fb ? q.charAt(0).toUpperCase() + q.slice(1) : x.hp + ", " + (x.part ? q.toLowerCase() : q);      // «Fantastik maxluqlar» filmning o'z nomida bor
  }

  // Yil · davomiyligi · [sifat] · nechta til va dublyaj
  function plMeta() {
    var x = plTx(), box = $("pl-meta"), vs = (pl.res && pl.res.versions) || [], qism = [];
    box.innerHTML = "";
    if (PL_YIL[pl.id] || srEp(pl.id)) { qism.push(document.createTextNode(String(PL_YIL[pl.id] || 2026))); }
    var dur = plDur();
    if (dur) { qism.push(document.createTextNode(plUzun(dur))); }
    if (pl.q) { var u = document.createElement("u"); u.textContent = plQNom(pl.q); qism.push(u); }
    var tillar = {}, dublar = {};
    vs.forEach(function (v) { tillar[v.lang] = 1; if (v.lang === "uz" && v.dub) { dublar[v.dub] = 1; } });
    var nt = Object.keys(tillar).length, nd = Object.keys(dublar).length;
    if (nt > 1) { qism.push(document.createTextNode(nt + " " + x.til + (nd > 1 ? ", " + nd + " " + x.dubl : ""))); }
    qism.forEach(function (el, i) {
      if (i) { box.appendChild(document.createElement("i")); }
      box.appendChild(el);
    });
  }

  function plCta() {
    var x = plTx(), vid = $("pl-video"), t = vid.currentTime > 5 ? vid.currentTime : 0;
    var oyn = !!vid.getAttribute("src") && !vid.paused;
    $("scr-pleyer").classList.toggle("oyn", oyn);
    var saq = $("pl-box").classList.contains("bosh") ? plPosGet(pl.id) : 0;      // film boshlanmaguncha
    $("pl-cta-t").textContent = pl.res && (!pl.res.key || pl.uzil) ? x.qayta : oyn ? x.pause : (t || saq > 30) ? x.resume : x.watch;
    // To'xtagan joy chizig'i - film boshlanmaguncha (saqlangan joy bo'lsa)
    var dur = plDur(), r = $("pl-resume");
    r.classList.toggle("hidden", !(saq > 30 && dur));
    if (saq > 30 && dur) {
      $("pl-resume-f").style.width = Math.min(100, saq / dur * 100) + "%";
      $("pl-resume-t").textContent = x.left.replace("%s", plUzun(Math.max(0, dur - saq)));
    }
  }

  /* ---------- OVOZ VA SIFAT ---------- */

  function plRender() {
    var x = plTx(), v = plVer(pl.lang, pl.dub, pl.q);
    $("pl-l-av").textContent = x.av;
    $("pl-l-lang").textContent = x.lang;
    $("pl-l-dub").textContent = x.dub;
    $("pl-l-q").textContent = x.q;
    $("pl-v-lang").textContent = PL_LANG[pl.lang] || "—";
    $("pl-r-dub").classList.toggle("hidden", !plDubBor());
    var d = plDubs().filter(function (r) { return r[0] === pl.dub; })[0];
    $("pl-v-dub").textContent = d ? d[1] : "—";
    var vq = $("pl-v-q");
    vq.textContent = pl.q ? plQNom(pl.q) : "—";
    $("pl-hajm").textContent = v ? plHajm(v.size) : "";      // aynan shu tanlovning hajmi (yuklab olishda ham shu ketadi)
    $("pl-bot-t").textContent = x.bot;
    $("pl-bot").disabled = !v;
    plMeta();
    if (pl.sh === "hamma" && !$("pl-sheet").classList.contains("hidden")) { plHamma(); }
  }

  // Bitta tanlov ro'yxati: kind = lang | dub | q; q1 - katakdagi qisqa izoh (uchalasi birga chiqadigan oynada)
  function plVariant(kind) {
    var x = plTx();
    if (kind === "lang") {
      return ["uz", "ru", "en"].map(function (l) {
        var bor = plHasLang(l), qs = PL_Q.filter(function (q) {
          return l === "uz" ? plDubs().some(function (d) { return plVer("uz", d[0], q[0]); }) : plVer(l, "", q[0]);
        }).map(function (q) { return q[1]; });
        return { key: l, label: PL_LANG[l], sub: bor ? qs.join(" · ") : x.soon, q1: bor ? "" : x.soon, ok: bor, on: l === pl.lang };
      });
    }
    if (kind === "dub") {
      return plDubs().map(function (d) {
        var bor = plHas("uz", d[0]), qs = PL_Q.filter(function (q) { return plVer("uz", d[0], q[0]); }).map(function (q) { return q[1]; });
        return { key: d[0], label: d[1], sub: bor ? qs.join(" · ") : x.soon, q1: bor ? "" : x.soon, ok: bor, on: d[0] === pl.dub };
      });
    }
    // Serialda faqat bor sifatlar ko'rsatiladi («Tez orada» - filmlarda)
    return PL_Q.filter(function (q) { return !srEp(pl.id) || plVer(pl.lang, pl.dub, q[0]); }).map(function (q) {
      var v = plVer(pl.lang, pl.dub, q[0]), bad = v && pl.bad[v.v];
      // Bu yerda ochilmagan nusxa ham tanlanadi: uni yuklab olsa bo'ladi (egasi, 2026-12-26: faqat eng past sifat qolib ketardi)
      return { key: q[0], label: q[1], ok: !!v, on: q[0] === pl.q,
               sub: bad ? x.bad : v ? (plCan(v) ? q[2] + (v.size ? " · " + plHajm(v.size) : "") : x.cant) : x.soon,
               q1: bad ? x.badQ : v ? (plCan(v) ? plHajm(v.size) || q[2] : x.cantQ) : x.soon };
    });
  }

  function plTanla(kind, it) {
    try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.selectionChanged(); } } catch (e) {}
    if (it.on) { return; }
    pl.qol = null;
    if (kind === "lang") {
      pl.lang = it.key;
      if (it.key === "uz" && !plHas("uz", pl.dub)) {
        pl.dub = plDubs().filter(function (d) { return plHas("uz", d[0]); })[0][0];
      }
      pl.q = plPickQ(pl.lang, pl.dub, pl.q);
    } else if (kind === "dub") {
      pl.dub = it.key;
      pl.q = plPickQ("uz", it.key, pl.q);
    } else {
      pl.q = it.key;
      pl.qol = (plVer(pl.lang, pl.dub, pl.q) || {}).v || null;      // o'zi tanladi: ochilmasa ham boshqasiga o'tkazib yubormaymiz
      delete pl.bad[pl.qol];
    }
    plGo(true);
  }

  /* kind: lang | dub | q - bitta ro'yxat, tanlangach yopiladi. "hamma" - videodagi sozlama tugmasi (egasi, 2026-12-23):
     til, dublyaj va sifat bitta oynada, «Tayyor» bosilguncha ochiq turadi. */
  function plSheet(kind) {
    var x = plTx(), el = $("pl-sheet"), box = $("pl-sh-opts");
    if (!pl.res) { return; }
    if (el.parentNode !== document.body) { document.body.appendChild(el); }
    if (!el.getAttribute("data-on")) {
      el.setAttribute("data-on", "1");
      el.addEventListener("click", function (e) { if (e.target === el) { plSheetClose(); } });
    }
    pl.sh = kind;
    el.classList.toggle("hamma", kind === "hamma");
    $("pl-sh-kick").textContent = kind === "hamma" ? "" : x[kind];
    $("pl-sh-title").textContent = kind === "hamma" ? x.av : kind === "lang" ? x.chLang : kind === "dub" ? x.chDub : x.chQ;
    if (kind === "hamma") { plHamma(); } else {
      box.innerHTML = "";
      plVariant(kind).forEach(function (it) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "pl-opt" + (it.on ? " on" : "");
        b.disabled = !it.ok;
        b.innerHTML = "<span><b></b><small></small></span>" + plSvg(it.ok ? PL_IC.ok : PL_IC.lock);
        b.querySelector("b").textContent = it.label;
        b.querySelector("small").textContent = it.sub;
        if (!it.on && it.ok) { b.querySelector("svg").style.visibility = "hidden"; }
        if (it.ok) { b.onclick = function () { plSheetClose(); plTanla(kind, it); }; }
        box.appendChild(b);
      });
    }
    el.classList.remove("hidden");
    try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.selectionChanged(); } } catch (e) {}
  }

  // Uchala tanlov kataklarda; tanlov o'zgarganda plRender qayta chizadi (sifat o'zi almashsa ham)
  function plHamma() {
    var x = plTx(), box = $("pl-sh-opts");
    box.innerHTML = "";
    (plDubBor() ? ["lang", "dub", "q"] : ["lang", "q"]).forEach(function (kind) {
      var g = document.createElement("div"), h = document.createElement("span"), r = document.createElement("div");
      g.className = "pl-gr";
      g.setAttribute("role", "group");
      g.setAttribute("aria-label", x[kind]);
      h.className = "pl-gr-t";
      h.textContent = x[kind];
      r.className = "pl-gr-r";
      plVariant(kind).forEach(function (it) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "pl-opt" + (it.on ? " on" : "");
        b.disabled = !it.ok;
        b.setAttribute("aria-pressed", it.on ? "true" : "false");
        b.innerHTML = "<b></b>" + (it.q1 ? "<small></small>" : "");
        b.querySelector("b").textContent = it.label;
        if (it.q1) { b.querySelector("small").textContent = it.q1; }
        if (it.ok) { b.onclick = function () { plTanla(kind, it); }; }
        r.appendChild(b);
      });
      g.appendChild(h);
      g.appendChild(r);
      box.appendChild(g);
    });
    var t = document.createElement("button");
    t.type = "button";
    t.className = "pl-sh-ok";
    t.textContent = x.tayyor;
    t.onclick = plSheetClose;
    box.appendChild(t);
  }

  function plSheetClose() { $("pl-sheet").classList.add("hidden"); }

  /* ---------- KOLLEKSIYA ---------- */

  function plRail() {
    var box = $("pl-rail"), x = plTx();
    box.classList.toggle("keng", !!srEp(pl.id));
    if (srEp(pl.id)) { plRailQism(box, x); return; }
    $("pl-l-rail").textContent = x.rail;
    $("pl-n-rail").textContent = MOVIES.concat(MOVIES_FB).length + " " + FILM_WORD[lang];
    box.innerHTML = "";
    MOVIES.concat(MOVIES_FB).forEach(function (m) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "pl-pos" + (m.id === pl.id ? " on" : "");
      var img = document.createElement("img");
      img.alt = "";
      img.loading = "lazy";
      b.appendChild(img);
      imgTry(img, [poster(m.id), "img/" + m.id + "_uz.jpg?v=3"]);
      var nb = document.createElement("b"), s = document.createElement("small");
      nb.textContent = m[lang] || m.uz;
      s.textContent = m.id === pl.id ? x.now : m.id.replace(/\D/g, "") + " · " + PL_YIL[m.id];
      b.appendChild(nb);
      b.appendChild(s);
      b.onclick = function () {
        if (m.id === pl.id) { return; }
        var vid = $("pl-video");
        if (vid.currentTime > 5) { plPosSet(pl.id, vid.currentTime); }
        plOpen(m.id, "my5");
      };
      box.appendChild(b);
    });
    plRailJoy(box);
  }
  // Hozirgi film ko'rinib tursin (qatorni o'zining ichida suramiz - sahifa qimirlamaydi)
  function plRailJoy(box) {
    var on = box.querySelector(".on");
    box.scrollLeft = 0;
    if (on) { box.scrollLeft = Math.max(0, on.getBoundingClientRect().left - box.getBoundingClientRect().left - 18); }
  }

  // Serial: kolleksiya o'rnida chiqqan qismlar
  function plRailQism(box, x) {
    var h = srHammasi(), sx = srT();
    $("pl-l-rail").textContent = sx.eps;
    $("pl-n-rail").textContent = "";
    box.innerHTML = "";
    h.forEach(function (it) {
      var id = srId(it), b = srEl("button", "pl-pos" + (id === pl.id ? " on" : "")), rs = srRasm(id), th = srEl("span", "sr-th" + (rs ? "" : " raqam"));
      b.type = "button";
      if (rs) { var img = srEl("img"); img.alt = ""; img.src = rs; th.appendChild(img); } else { th.appendChild(srEl("em", "", it.e)); }
      b.appendChild(th);
      b.appendChild(srEl("b", "", sx.ep(it.e)));
      b.appendChild(srEl("small", "", id === pl.id ? x.now : it.dur ? Math.round(it.dur / 60) + " " + sx.min : ""));
      b.onclick = function () {
        if (id === pl.id) { return; }
        var vid = $("pl-video");
        if (vid.currentTime > 5) { plPosSet(pl.id, vid.currentTime); }
        plOpen(id, null);
      };
      box.appendChild(b);
    });
    plRailJoy(box);
  }

  /* ---------- BOSHQARUV TUGMALARI ---------- */
  /* Ekranga tegilsa ko'rinadi, o'ynayotganda 3 soniyadan keyin yashirinadi; ikki marta tegish - 10 soniya. */
  var plUiT = 0, plTapT = 0, plTapX = 0, plMoveT = 0;
  var plSichqon = !!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  function plUiKor() {
    var box = $("pl-box"), vid = $("pl-video");
    box.classList.remove("ui-yoq");
    clearTimeout(plUiT);
    if (!vid.paused) {
      plUiT = setTimeout(function () {
        if (vid.paused || pl.drag != null) { return; }
        // Kompyuterda sichqoncha tugmalar ustida tursa - yashirmaymiz
        if (plSichqon && box.querySelector(".pl-bar:hover, .pl-topbar:hover, .pl-mid:hover")) { plUiKor(); return; }
        box.classList.add("ui-yoq");
      }, 3000);
    }
  }

  /* To'liq ekran (egasi, 2026-10-17: kompyuterda video faqat ilova oynasi kengligida kattalashardi).
     Kompyuterdagi Telegram'da avval ilovaning o'zi butun ekranga chiqadi (tg.requestFullscreen, Bot API 8.0),
     keyin kadr uni to'liq egallaydi. Chiqishda ikkalasi birga qaytadi. Elementni to'liq ekran qila olmaydigan
     joyda - CSS bilan (.tolik). Telefonlarda ilova allaqachon butun ekranda - avvalgidek. */
  function plKompyuter() { return !!tg && /^(tdesktop|macos|weba|webk|web|unigram)$/.test(tg.platform || ""); }
  function plFsBor() { return !!(document.fullscreenElement || document.webkitFullscreenElement) || $("pl-box").classList.contains("tolik"); }

  // Zaxira to'liq ekran: sahifaning ochilish animatsiyasi «ramka» yaratadi - u paytda o'chiriladi
  function plTolik(on) {
    $("pl-box").classList.toggle("tolik", on);
    $("scr-pleyer").classList.toggle("fs-ota", on);
  }

  function plFsKir() {
    var box = $("pl-box"), vid = $("pl-video");
    try {
      if (plKompyuter() && tg.requestFullscreen && tg.isVersionAtLeast && tg.isVersionAtLeast("8.0") && !tg.isFullscreen) {
        tg.requestFullscreen();
        pl.tgFs = true;
      }
    } catch (e) {}
    try {
      if (box.requestFullscreen) {
        var va = box.requestFullscreen();
        if (va && va["catch"]) { va["catch"](function () { plTolik(true); }); }
      }
      else if (box.webkitRequestFullscreen) { box.webkitRequestFullscreen(); }
      else if (vid.webkitEnterFullscreen && !pl.tgFs) { vid.webkitEnterFullscreen(); }       // iPhone: tizimning o'z pleyeri
      else { plTolik(true); }
    } catch (e) { plTolik(true); }
    plUiKor();
  }

  function plFsChiq() {
    plTolik(false);
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      }
    } catch (e) {}
    if (pl.tgFs) {
      pl.tgFs = false;
      try { if (tg.exitFullscreen) { tg.exitFullscreen(); } } catch (e) {}
    }
  }

  function plPP() {
    var vid = $("pl-video");
    if (pl.res && !pl.res.key) { plYukla2(); return; }           // band edi - qaytadan so'raymiz
    if (pl.uzil) { pl.v = null; pl.edi = true; plGo(true); return; }      // uzilgan edi - o'sha joydan qayta
    if (!vid.getAttribute("src")) { return; }
    if (vid.paused && plKalitEski()) { plKalitYangi(true); return; }
    if (vid.paused) { var p = vid.play(); if (p && p["catch"]) { p["catch"](function () {}); } } else { vid.pause(); }
    try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.impactOccurred("light"); } } catch (e) {}
  }

  function plSur(dt, tomon) {
    var vid = $("pl-video");
    if (!vid.duration) { return; }
    vid.currentTime = Math.max(0, Math.min(vid.duration - 1, vid.currentTime + dt));
    if (tomon) {
      var t = $("pl-tap-" + tomon);
      t.classList.remove("on");
      void t.offsetWidth;
      t.classList.add("on");
    }
    plUiKor();
  }

  function plChiz() {
    var vid = $("pl-video"), d = vid.duration || 0, t = pl.drag != null ? pl.drag : vid.currentTime, f = d ? t / d : 0;
    $("pl-fill").style.width = (f * 100) + "%";
    $("pl-knob").style.left = (f * 100) + "%";
    $("pl-cur").textContent = plVaqt(t);
    $("pl-dur").textContent = d ? plVaqt(d) : "0:00";
    var bufer = 0;
    try {
      for (var i = 0; i < vid.buffered.length; i++) {
        if (vid.buffered.start(i) <= vid.currentTime + 1) { bufer = Math.max(bufer, vid.buffered.end(i)); }
      }
    } catch (e) {}
    $("pl-buf").style.width = (d ? Math.min(1, bufer / d) * 100 : 0) + "%";
  }

  function plUiInit() {
    var box = $("pl-box"), vid = $("pl-video"), prog = $("pl-prog");
    $("pl-big").onclick = function (e) { e.stopPropagation(); plPP(); plUiKor(); };
    $("pl-cta").onclick = function () { plPP(); };
    $("pl-rw").onclick = function (e) { e.stopPropagation(); plSur(-10, "l"); };
    $("pl-ff").onclick = function (e) { e.stopPropagation(); plSur(10, "r"); };
    $("pl-gear").onclick = function (e) {
      e.stopPropagation();
      if (plFsBor() || pl.tgFs) { plFsChiq(); }
      plSheet("hamma");
    };
    $("pl-fs").onclick = function (e) {
      e.stopPropagation();
      if (plFsBor() || pl.tgFs) { plFsChiq(); } else { plFsKir(); }
    };
    // Esc yoki tizim bilan chiqilsa - Telegram'ning to'liq ekrani ham qaytsin
    ["fullscreenchange", "webkitfullscreenchange"].forEach(function (ev) {
      document.addEventListener(ev, function () {
        if (!(document.fullscreenElement || document.webkitFullscreenElement) && pl.tgFs) { plFsChiq(); }
      });
    });
    try {
      if (tg && tg.onEvent) {
        tg.onEvent("fullscreenChanged", function () {
          if (pl.tgFs && !tg.isFullscreen) { pl.tgFs = false; plFsChiq(); }
        });
      }
    } catch (er) {}
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && box.classList.contains("tolik")) { plFsChiq(); }
    });
    // Kompyuter: sichqoncha qimirlasa ko'rsatkich va tugmalar qaytadi, 3 s tinch tursa yana yashirinadi
    box.addEventListener("mousemove", function () {
      if (!plSichqon || Date.now() - plMoveT < 150) { return; }
      plMoveT = Date.now();
      plUiKor();
    });
    // Bo'sh joyga tegish: tugmalarni ko'rsatadi/yashiradi; tez ikki marta - chap/o'ng chetda 10 soniya
    box.addEventListener("click", function (e) {
      if (e.target.closest(".pl-bar, .pl-topbar, .pl-mid button")) { return; }
      if (box.classList.contains("bosh")) { plPP(); return; }          // rasmning o'zi ham «Ko'rish»
      var r = box.getBoundingClientRect(), xx = (e.clientX - r.left) / r.width, now = Date.now();
      var chet = xx < 0.38 ? "l" : xx > 0.62 ? "r" : "";
      if (chet && !box.classList.contains("bosh") && now - plTapT < 320 && Math.abs(xx - plTapX) < 0.25) {
        plTapT = 0;
        plSur(chet === "l" ? -10 : 10, chet);
        return;
      }
      plTapT = now;
      plTapX = xx;
      if (box.classList.contains("ui-yoq")) { plUiKor(); return; }
      if (!vid.paused) { clearTimeout(plUiT); box.classList.add("ui-yoq"); }
    });
    ["play", "pause"].forEach(function (ev) {
      vid.addEventListener(ev, function () {
        if (ev === "play") { box.classList.remove("bosh"); }
        box.classList.toggle("oyn", !vid.paused);
        plUiKor();
        plCta();
      });
    });
    ["timeupdate", "progress", "loadedmetadata", "durationchange"].forEach(function (ev) { vid.addEventListener(ev, plChiz); });
    vid.addEventListener("loadedmetadata", function () { plShakl(); plMeta(); plCta(); });
    function nuqta(e) {
      var r = prog.getBoundingClientRect();
      return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * (vid.duration || 0);
    }
    prog.addEventListener("pointerdown", function (e) {
      if (!vid.duration) { return; }
      e.stopPropagation();
      pl.drag = nuqta(e);
      prog.classList.add("drag");
      try { prog.setPointerCapture(e.pointerId); } catch (er) {}
      plChiz();
      clearTimeout(plUiT);
    });
    prog.addEventListener("pointermove", function (e) { if (pl.drag != null) { pl.drag = nuqta(e); plChiz(); } });
    function qoyib() {
      if (pl.drag == null) { return; }
      vid.currentTime = pl.drag;
      pl.drag = null;
      prog.classList.remove("drag");
      plChiz();
      plUiKor();
    }
    prog.addEventListener("pointerup", qoyib);
    prog.addEventListener("pointercancel", qoyib);
    prog.addEventListener("click", function (e) { e.stopPropagation(); });
    $("pl-rows").addEventListener("click", function (e) {
      var b = e.target.closest(".pl-rowb");
      if (b) { plSheet(b.getAttribute("data-k")); }
    });
  }

  /* Kadr shakli: filmlar kinoteatr formatida (≈2,4:1, masalan 1280x534) - 16:9 oynada tepa-pastda qora chiziq
     qolardi (egasi, 2026-10-17). Film boshlangach oyna videoning o'z shakliga moslashadi; muqova paytida 16:9.
     Juda keng/tor bo'lsa chegaralanadi; keng oynada tugmalar ixchamlashadi (.tor). */
  function plShakl() {
    var vid = $("pl-video"), box = $("pl-box"), w = vid.videoWidth, h = vid.videoHeight;
    if (!w || !h) { return; }
    var r = Math.max(4 / 3, Math.min(2.4, w / h));
    box.style.setProperty("--pl-ar", String(r));
    box.classList.toggle("tor", r > 2);
  }

  /* ---------- NUSXANI QO'YISH ---------- */

  // davom - hozirgi daqiqadan (almashtirish), aks holda saqlangan joydan.
  function plGo(davom) {
    var vid = $("pl-video"), v = plVer(pl.lang, pl.dub, pl.q);
    plRender();
    if (!v) { plMsg(plTx().err); return; }
    if (!pl.res.key) { plCta(); return; }                        // band: faqat Telegram'ga olish mumkin
    if (pl.v === v.v) { return; }
    var t = davom ? (vid.currentTime || pl.t) : plPosGet(pl.id), edi = davom && (!vid.paused || pl.edi);
    pl.edi = false;
    pl.t = t || 0;                   // nusxa yuklanmasdan yana almashtirilsa ham joy yo'qolmasin
    pl.v = v.v;
    pl.n = v.size;
    pl.uzil = false;
    plMsg("");
    vid.src = pl.res.base + encodeURIComponent(v.v) + "?k=" + encodeURIComponent(pl.res.key) + "&n=" + v.size;      // n - fayl almashsa server bilsin
    vid.load();
    vid.onloadedmetadata = function () {
      vid.onloadedmetadata = null;
      if (t > 5 && (!vid.duration || t < vid.duration - 5)) {
        try { vid.currentTime = t; } catch (e) {}
      }
    };
    // play() shu bosish ichida chaqiriladi - iPhone boshqacha ruxsat bermaydi
    if (edi) { var p = vid.play(); if (p && p["catch"]) { p["catch"](function () {}); } }
    plCta();
  }

  function plOpen(id, dub) {
    var x = plTx(), vid = $("pl-video"), box = $("pl-box");
    var birinchi = $("scr-pleyer").classList.contains("hidden");
    pl.id = id;
    pl.v = null;
    pl.t = 0;
    pl.bad = {};
    pl.qol = null;
    pl.uzil = false;
    pl.lang = lang;
    pl.dub = dub || (typeof qsMain === "string" ? qsMain : "my5");
    if (srEp(id)) { pl.lang = (srTop(id) || {}).lang || lang; pl.dub = "my5"; }
    pl.q = null;
    pl.drag = null;
    if (birinchi) { pl.scroll = window.scrollY || 0; }
    if (!vid.getAttribute("data-on")) {
      vid.setAttribute("data-on", "1");
      vid.addEventListener("error", plXato);
      vid.addEventListener("waiting", function () { box.classList.add("kut"); });
      // Yuklanish aylanasi: kadr tayyor bo'lsa yoki pauza qilinsa yo'qoladi (pauzada qolib ketardi)
      ["canplay", "seeked", "pause"].forEach(function (ev) { vid.addEventListener(ev, function () { box.classList.remove("kut"); }); });
      vid.addEventListener("playing", function () {
        box.classList.remove("kut");
        box.classList.add("kadr");                             // birinchi kadr tayyor - rasm yo'qoladi
        plRasmTekshir();
        // Kutubxonada ✓ («ko'rilgan») va «keyingi film» - botdan olingandagidek
        try { if (pl.id && !watched[key(pl.id)]) { watched[key(pl.id)] = true; persist(); } } catch (e) {}
        var xx = plTx(), m = $("pl-msg").textContent;
        if (m === xx.wait || m === xx.err) { plMsg(""); }       // "boshqa sifatga o'tdik" xabari o'z vaqtida yo'qoladi
      });
      vid.addEventListener("timeupdate", function () {
        if (vid.currentTime > 0) { pl.t = vid.currentTime; }
        if (!pl.id || vid.currentTime < 5 || Date.now() - pl.saqT < 5000) { return; }
        pl.saqT = Date.now();
        // Oxirigacha ko'rilgan bo'lsa keyingi safar boshidan
        plPosSet(pl.id, vid.duration && vid.currentTime > vid.duration - 120 ? 0 : vid.currentTime);
      });
      $("pl-back").onclick = function (e) { e.stopPropagation(); plClose(); };
      $("pl-bot").onclick = plYukla;
      plUiInit();
    }
    // Avvalgi film (kolleksiyadan o'tilganda) to'xtatiladi
    try { vid.pause(); } catch (e) {}
    vid.removeAttribute("src");
    try { vid.load(); } catch (e) {}
    box.classList.add("bosh");
    box.classList.remove("oyn", "ui-yoq", "kut", "tor", "kadr");
    box.style.removeProperty("--pl-ar");
    $("pl-kick").textContent = plYorliq(id);
    $("pl-title").textContent = plNom(id);
    $("pl-toptt").textContent = plNom(id);
    $("pl-note").textContent = x.note;
    var art = document.createElement("img");
    art.alt = "";
    $("pl-art").innerHTML = "";
    $("pl-art").appendChild(art);
    imgTry(art, plRasmlar(id));
    $("scr-cat").classList.add("hidden");
    $("scr-serial").classList.add("hidden");
    $("scr-pleyer").classList.remove("hidden");
    $("scr-pleyer").classList.add("pl-yuk");
    try { window.scrollTo(0, 0); } catch (e) {}
    // Video surilayotganda ilova pastga tortilib yopilmasin
    try { if (tg && tg.disableVerticalSwipes) { tg.disableVerticalSwipes(); } } catch (e) {}
    pl.res = null;
    plChiz();
    plRender();
    plCta();
    plRail();
    plMsg("");
    plKorQoy(0);
    plYukla2();
  }

  /* Serverdan nusxalar va kalitni olib, filmni qo'yadi (ochilganda va «Qayta urinish»da). */
  function plYukla2() {
    var id = pl.id;
    $("scr-pleyer").classList.add("pl-yuk");
    plLoad(id, function (res) {
      if (pl.id !== id || $("scr-pleyer").classList.contains("hidden")) { return; }
      $("scr-pleyer").classList.remove("pl-yuk");
      var band = !!(res && res.error === "band");
      if (band && !(res.versions && res.versions.length)) { plMsg(plTx().band); return; }
      if (res && res.error === "not_subscribed") {
        plClose();
        if (srEp(id)) { srObuna(); return; }
        showToast(T[lang].notSubscribed, "err");
        openInBot(id, false);
        return;
      }
      if (res && res.error === "bad_auth") { plClose(); sesEski(true); return; }      // ilova bir kundan ortiq ochiq (js/05)
      if (!res || (!res.ok && !band)) {
        // Pleyer yopiq (sinov rejimi) yoki server javob bermadi - film avvalgidek bot orqali
        if (res && res.error === "yopiq") { try { window.localStorage.setItem(PL_YOPIQ_KEY, String(Date.now())); } catch (e) {} }
        plClose();
        if (srEp(id)) { srSend(srTop(id)); } else { play(id); }
        return;
      }
      if (!res.ready && !band) { plMsg(plTx().notReady); return; }
      if (srEp(id)) {
        // Qism qo'lda bog'langan (hajmi noma'lum) - pleyerda ko'rib bo'lmaydi, chatga yuboriladi
        if (!res.versions.length) { plClose(); srSend(srTop(id)); return; }
      }
      pl.res = res;
      plKorQoy(res.kor);
      plPingBosh();
      if (!plHas(pl.lang, pl.dub)) {
        var bor = res.versions[0];
        if (!bor) { plMsg(plTx().soon); plRender(); return; }
        if (pl.lang !== "uz" || !plHas("uz", bor.dub)) { pl.lang = bor.lang; }
        pl.dub = bor.dub || pl.dub;
      }
      pl.q = band ? plEngQ() : plPickQ(pl.lang, pl.dub, null);
      plGo(false);
      if (band) { plMsg(plTx().band); return; }
      if (!plCan(plVer(pl.lang, pl.dub, pl.q))) { plNoLang(); }
    });
  }

  /* «Yuklab olish» (egasi, 2026-12-22; ilgari «Telegram'da ko'rish»): sifat so'ralmaydi - «Ovoz va sifat»da tanlangan nusxa bot chatiga
     yuboriladi. Pleyer yopilmaydi. Yuborilgach xabarda «Chatni ochish» - bot chatiga o'tadi. Xatolar - js/05 playSend. */
  function plYukla() {
    var b = $("pl-bot"), v = plVer(pl.lang, pl.dub, pl.q);
    if (!v || b.classList.contains("yuk")) { return; }
    b.classList.add("yuk");
    try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.impactOccurred("light"); } } catch (e) {}
    try { $("pl-video").pause(); } catch (e) {}          // Telegram'da ko'rmoqchi - bu yerdagisi to'xtab tursin
    var p = srEp(pl.id);
    if (p) { srSend({ s: p.s, e: p.e, lang: pl.lang }, pl.q, function () { b.classList.remove("yuk"); }); return; }
    playSend(pl.id, pl.q, pl.lang === "uz" ? pl.dub : null, pl.lang, function (ok) {
      b.classList.remove("yuk");
      if (!ok) { return; }
      plChatXabar();
      return true;
    });
  }

  function plChatXabar(matn) {
    var x = plTx(), el = document.createElement("div"), sp = document.createElement("span"), bt = document.createElement("button");
    el.className = "note ok note-act";
    sp.textContent = "✅ " + (matn || x.sent);
    bt.type = "button";
    bt.textContent = x.openChat;
    bt.onclick = function () {
      var link = "https://t.me/" + BOT;
      try {
        if (tg && tg.openTelegramLink) { tg.openTelegramLink(link); tg.close(); } else { window.open(link, "_blank"); }
      } catch (e) {}
    };
    el.appendChild(sp);
    el.appendChild(bt);
    addNote(el, 7000);
  }

  // Brauzer nusxani o'ynata olmadi (masalan 10 bitli video Android'da): belgilab, shu til/dublyajdagi
  // boshqa sifatga o'zi o'tadi - o'sha daqiqadan. Boshqasi ham bo'lmasa - xabar.
  function plXato() {
    var vid = $("pl-video");
    if (!vid.getAttribute("src") || !pl.v) { return; }
    // Kalit muddati tugagan bo'lsa ayb faylda emas - yangi kalit bilan o'sha joydan davom etamiz
    if (plKalitEski()) { plKalitYangi(true); return; }
    // Fayl shu orada yangisiga almashgan bo'lishi mumkin - avval shuni bilamiz
    var v0 = pl.v, xato = vid.error ? vid.error.code : 0;
    plTekshir(function () { if (pl.v === v0) { plXato2(xato); } });
  }

  /* Ko'rilayotgan nusxaning fayli serverda almashganmi (egasi qismni qayta yuklasa). Almashgan bo'lsa - o'sha joydan yangisi. */
  function plTekshir(yoq) {
    var id = pl.id, v0 = pl.v, n = pl.n;
    delete plInfo[id];
    plLoad(id, function (res) {
      if (pl.id !== id || pl.v !== v0) { return; }
      var vs = (res && res.versions) || [];
      if (!vs.length || vs.some(function (v) { return v.v === v0 && v.size === n; })) { yoq(); return; }
      if (!res.key) { res.key = pl.res.key; res.base = pl.res.base; }
      pl.res = res;
      if (!plVer(pl.lang, pl.dub, pl.q)) { pl.q = plPickQ(pl.lang, pl.dub, null); }
      pl.v = null;
      pl.edi = !$("pl-box").classList.contains("bosh");
      plGo(true);
    });
  }

  // Ko'rib bo'lmadi: xabar va «Qayta urinish»; tanlangan sifat o'z joyida qoladi - uni yuklab olsa bo'ladi
  function plUzildi(matn) {
    pl.uzil = true;
    try { $("pl-video").pause(); } catch (e) {}
    $("pl-box").classList.remove("kut");
    plRender();
    plMsg(matn);
    plCta();
  }

  function plXato2(xato) {
    var v = plVer(pl.lang, pl.dub, pl.q);
    // Server yoki internet sekin (bu qurilma o'qiy oladigan video): sifatni aybdor qilmaymiz, pastiga tushirmaymiz
    if (xato === 2 || (xato === 4 && v && v.codec === "avc1" && plCan(v))) { plUzildi(plTx().band); return; }
    pl.bad[pl.v] = 1;
    if (pl.qol === pl.v) { plUzildi(plTx().err); return; }
    var eski = pl.q, q = plPickQ(pl.lang, pl.dub, null);
    if (!q) { pl.q = plEngQ(); plUzildi(""); plNoLang(); return; }
    pl.q = q;
    pl.edi = !$("pl-box").classList.contains("bosh");       // hali «Ko'rish» bosilmagan bo'lsa o'zi boshlanmaydi
    plGo(true);
    var nom = plQNom(q);
    if (eski !== q && nom) {
      plMsg(plTx().alt.replace("%s", nom));
      setTimeout(function () { if ($("pl-msg").textContent.indexOf(nom) > -1) { plMsg(""); } }, 6000);
    }
  }

  /* Kalit (server beradi, 24 soat): "odam.muddat.imzo". Pleyer ochiq qoldirilib keyin qaytilsa eskiradi. */
  function plKalitEski() {
    var m = pl.res && pl.res.key ? parseInt(String(pl.res.key).split(".")[1], 10) : 0;
    return !!m && Date.now() / 1000 > m - 60;
  }
  function plKalitYangi(oynat) {
    var id = pl.id;
    if (pl.kalitKut || !id) { return; }
    pl.kalitKut = true;
    delete plInfo[id];
    plLoad(id, function (res) {
      pl.kalitKut = false;
      if (pl.id !== id || !res || !res.ok || !res.key) { return; }
      pl.res = res;
      pl.v = null;
      pl.edi = !!oynat;
      plGo(true);
    });
  }

  /* «N kishi ko'ryapti» (egasi, 2026-12-22): sahifa ochiq turganda har 40 soniyada serverga belgi; o'ynayotgan bo'lsa
     odam sanoqqa kiradi. Bitta (faqat o'zi) bo'lsa ko'rsatilmaydi. */
  var plPingT = 0;
  function plKorQoy(n) {
    n = parseInt(n, 10) || 0;
    $("pl-kor").classList.toggle("hidden", n < 2);
    $("pl-kor-t").textContent = n < 2 ? "" : plTx().kor.replace("%s", n);
  }
  function plPing() {
    var id = pl.id, init = "", vid = $("pl-video");
    try { init = (tg && tg.initData) || ""; } catch (e) {}
    if (!id || !init || !window.fetch || document.hidden) { return; }
    var oyn = !!vid.getAttribute("src") && !vid.paused && vid.readyState > 2;
    window.fetch(API_PL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Telegram-Init-Data": init },
      body: JSON.stringify({ ping: 1, oyn: oyn ? 1 : 0, v: vid.getAttribute("src") ? pl.v : "", n: pl.n || 0 })
    }).then(function (r) { return r.json(); }).then(function (res) {
      if (pl.id === id && res && res.ok) { plKorQoy(res.kor); }
      if (pl.id === id && res && res.almashdi) { plTekshir(function () {}); }      // iPhone xato bermay, eski faylni so'rab turaverardi
    })["catch"](function () {});
  }
  function plPingBosh() { clearInterval(plPingT); plPingT = setInterval(plPing, 40000); }

  function plClose() {
    var vid = $("pl-video");
    clearInterval(plPingT);
    if (pl.id && vid.currentTime > 5) { plPosSet(pl.id, vid.currentTime); }
    // Manbani olib tashlaymiz - aks holda brauzer yuklashda davom etadi (server trafigi)
    try { vid.pause(); } catch (e) {}
    vid.removeAttribute("src");
    try { vid.load(); } catch (e) {}
    plFsChiq();
    plSheetClose();
    var qism = srEp(pl.id);
    pl.id = null;
    pl.v = null;
    try { if (tg && tg.enableVerticalSwipes) { tg.enableVerticalSwipes(); } } catch (e) {}
    $("scr-pleyer").classList.add("hidden");
    $("scr-pleyer").classList.remove("oyn");
    if (qism) { $("scr-serial").classList.remove("hidden"); srRender(); } else {
      $("scr-cat").classList.remove("hidden");
      try { renderCatalog(); } catch (e) {}
    }
    try { window.scrollTo(0, pl.scroll); } catch (e) {}
  }
