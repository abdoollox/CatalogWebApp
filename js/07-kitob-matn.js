/* Kitob o'qish: MATN rejimi (harf kattaligi, fon, shrift), mundarija, xatcho'p, qidiruv
   Ilova kodi bir necha faylga bo'lingan; hammasi BIR umumiy maydonda ishlaydi
   va index.html dagi TARTIBDA yuklanadi. Yuklanish paytida keyingi fayldagi
   narsani chaqirmang - tekshiruv: tools/tartib.js */
"use strict";
  /* PDF va EPUB uchun yagona matn dvigateli:
     - EPUB bo'lsa (07-kitob-epub.js) boblar va bloklar to'g'ridan-to'g'ri XHTML'dan olinadi;
     - PDF bo'lsa ichidagi matn pdf.js bilan olinib qaytadan teriladi (zaxira shriftdagi ў қ ғ ҳ joyiga qo'yiladi);
     - mundarijasi yo'q PDF'larda bob sarlavhalari («I БОБ…», «1-bob…», «CHAPTER ONE…») avtomatik topiladi;
     - qidiruv ham lotinda, ham kirillda (apostrof farqlaridan qat'i nazar) ishlaydi;
     - to'xtagan joy bet va bob ichidagi aniq xatboshi ulushi (u) bilan bazada saqlanadi. */
  var KM_TX = {
    uz: { yz: "Yozuv", yzLot: "Lotin", yzKir: "Кирилл", set: "O'qish sozlamalari", mode: "Ko'rinish", mText: "Matn", mFlip: "Asl sahifa", mScroll: "Surib o'qish",
          size: "Harf kattaligi", theme: "Fon", font: "Shrift", fSerif: "Kitobiy", fSans: "Sodda", gap: "Qator oralig'i",
          thTun: "Tun", thSepia: "Sepiya", thKun: "Kun", close: "Yopish",
          toc: "Mundarija", marks: "Xatcho'plar", find: "Qidiruv", front: "Muqova va kirish", pages: function (a, b) { return a + "–" + b + "-betlar"; },
          noMarks: "Hali xatcho'p yo'q. O'qiyotgan joyingizni saqlash uchun tepada xatcho'p belgisini bosing.",
          markOn: "Xatcho'p qo'yildi", markOff: "Xatcho'p olib tashlandi", pg: function (n) { return n + "-bet"; },
          findPh: "So'z yoki ibora", findGo: "Qidirish", finding: function (a, b) { return "Qidirilmoqda… " + a + " / " + b; },
          found: function (n) { return n ? n + " ta joy topildi" : "Hech narsa topilmadi"; }, more: "Faqat birinchi 60 tasi ko'rsatildi",
          wait: "Bob ochilmoqda…", del: "O'chirish", prevCh: "‹ Oldingi bob", nextCh: "Keyingi bob ›" },
    ru: { yz: "Письменность", yzLot: "Латиница", yzKir: "Кириллица", set: "Настройки чтения", mode: "Вид", mText: "Текст", mFlip: "Оригинал", mScroll: "Прокрутка",
          size: "Размер букв", theme: "Фон", font: "Шрифт", fSerif: "Книжный", fSans: "Простой", gap: "Интервал",
          thTun: "Ночь", thSepia: "Сепия", thKun: "День", close: "Закрыть",
          toc: "Оглавление", marks: "Закладки", find: "Поиск", front: "Обложка и вступление", pages: function (a, b) { return "Стр. " + a + "–" + b; },
          noMarks: "Закладок пока нет. Чтобы сохранить место, нажмите значок закладки вверху.",
          markOn: "Закладка добавлена", markOff: "Закладка удалена", pg: function (n) { return "стр. " + n; },
          findPh: "Слово или фраза", findGo: "Найти", finding: function (a, b) { return "Ищем… " + a + " / " + b; },
          found: function (n) { return n ? "Найдено мест: " + n : "Ничего не найдено"; }, more: "Показаны только первые 60",
          wait: "Глава открывается…", del: "Удалить", prevCh: "‹ Предыдущая глава", nextCh: "Следующая глава ›" },
    en: { yz: "Script", yzLot: "Latin", yzKir: "Cyrillic", set: "Reading settings", mode: "View", mText: "Text", mFlip: "Original", mScroll: "Scroll",
          size: "Text size", theme: "Background", font: "Font", fSerif: "Bookish", fSans: "Plain", gap: "Line spacing",
          thTun: "Night", thSepia: "Sepia", thKun: "Day", close: "Close",
          toc: "Contents", marks: "Bookmarks", find: "Search", front: "Cover and front matter", pages: function (a, b) { return "Pages " + a + "–" + b; },
          noMarks: "No bookmarks yet. Tap the bookmark icon at the top to save your place.",
          markOn: "Bookmark added", markOff: "Bookmark removed", pg: function (n) { return "page " + n; },
          findPh: "Word or phrase", findGo: "Search", finding: function (a, b) { return "Searching… " + a + " / " + b; },
          found: function (n) { return n ? n + " places found" : "Nothing found"; }, more: "Only the first 60 are shown",
          wait: "Opening the chapter…", del: "Delete", prevCh: "‹ Previous chapter", nextCh: "Next chapter ›" }
  };
  var KM_ICON = {
    aa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.2 5.5h1.9l4.3 13h-2l-1-3.2H5.9l-1 3.2h-2zm.95 2.6L6.5 13.5h3.3zM17.3 9.3c2 0 3.2 1.1 3.2 3.1v6.1h-1.7v-1c-.6.8-1.5 1.2-2.6 1.2-1.7 0-2.8-1-2.8-2.5 0-1.7 1.3-2.5 3.7-2.7l1.7-.1v-.6c0-1.1-.6-1.7-1.7-1.7-.9 0-1.5.4-1.8 1.1l-1.5-.5c.5-1.5 1.8-2.4 3.5-2.4zm1.5 5.4-1.5.1c-1.4.1-2.1.6-2.1 1.4 0 .7.6 1.2 1.5 1.2 1.2 0 2.1-.8 2.1-2z"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 6.2a1.3 1.3 0 1 1 2.6 0 1.3 1.3 0 0 1-2.6 0zm4.6-1h11.4v2H8.6zM4 12a1.3 1.3 0 1 1 2.6 0A1.3 1.3 0 0 1 4 12zm4.6-1h11.4v2H8.6zM4 17.8a1.3 1.3 0 1 1 2.6 0 1.3 1.3 0 0 1-2.6 0zm4.6-1h11.4v2H8.6z"/></svg>',
    mark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1z"/></svg>',
    markOn: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1z"/></svg>'
  };
  var KM_SIZES = [15, 16.5, 18, 20, 22, 25, 28];
  var KM_GAPS = [1.35, 1.55, 1.8];
  var kmPref = { fs: 2, th: "tun", ff: "serif", lh: 1 };
  try {
    var kmSaved = JSON.parse(window.localStorage.getItem("hp_kt_pref") || "null");
    if (kmSaved) {
      if (KM_SIZES[kmSaved.fs] != null) { kmPref.fs = kmSaved.fs; }
      if (/^(tun|sepia|kun)$/.test(kmSaved.th)) { kmPref.th = kmSaved.th; }
      if (/^(serif|sans)$/.test(kmSaved.ff)) { kmPref.ff = kmSaved.ff; }
      if (KM_GAPS[kmSaved.lh] != null) { kmPref.lh = kmSaved.lh; }
      if (/^(lot|kir)$/.test(kmSaved.yz)) { kmPref.yz = kmSaved.yz; }
    }
  } catch (e) {}

  var kmToc = [];            // bo'limlar: [{t, p (birinchi bet), e (oxirgi bet), real}]
  var kmHasText = false, kmBody = 1, kmL = 28, kmR = 337, kmSz = 11;
  var kmCache = {}, kmRawCache = {}, kmPlainCache = {};
  var kmSec = -1, kmScreens = 1, kmScr = 0, kmMarks = [];
  var kmBusy = false, kmDrag = null, kmGenLocal = 0, kmTocGen = 0;
  var kmNavTab = "toc", kmFindGen = 0;

  /* LOTINGA O'GIRIB KO'RSATISH (egasi, 2026-10-09) */
  var kmKirill = false;
  var KM_LOT = { "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "ж": "j", "з": "z", "и": "i", "й": "y", "к": "k", "л": "l", "м": "m",
                 "н": "n", "о": "o", "п": "p", "р": "r", "с": "s", "т": "t", "у": "u", "ф": "f", "х": "x", "ч": "ch", "ш": "sh", "щ": "sh",
                 "ъ": "\u2019", "ь": "", "э": "e", "ю": "yu", "я": "ya", "ё": "yo", "ы": "i", "ў": "o\u2018", "қ": "q", "ғ": "g\u2018", "ҳ": "h" };
  var KM_UNLI = /[аеёиоуэюяўыАЕЁИОУЭЮЯЎЫ]/;
  function kmLotin(s) {
    if (!s || !/[\u0400-\u04ff]/.test(s)) { return s; }
    var out = "", n = s.length;
    for (var i = 0; i < n; i++) {
      var ch = s.charAt(i), kich = ch.toLowerCase(), l = KM_LOT[kich];
      var oldin = i > 0 ? s.charAt(i - 1) : "", keyin = i + 1 < n ? s.charAt(i + 1) : "";
      if (kich === "е") { l = (!oldin || !/[\u0400-\u04ff]/.test(oldin) || KM_UNLI.test(oldin) || /[ъьЪЬ]/.test(oldin)) ? "ye" : "e"; }
      else if (kich === "ц") { l = (oldin && KM_UNLI.test(oldin)) ? "ts" : "s"; }
      if (l === undefined) { out += ch; continue; }
      if (ch !== kich && l) {
        var hammasi = keyin && keyin !== keyin.toLowerCase() && /[\u0400-\u04ff]/.test(keyin) || (!keyin || !/[\u0400-\u04ff]/.test(keyin)) && oldin && oldin !== oldin.toLowerCase() && /[\u0400-\u04ff]/.test(oldin);
        l = hammasi ? l.toUpperCase() : l.charAt(0).toUpperCase() + l.slice(1);
      }
      out += l;
    }
    return out;
  }

  function kmTire(t) {
    return t.replace(/(^|\s)[-\u2013](?=\s)/g, "$1\u2014");
  }

  var KM_KICHIK = /^(va|ва|bob|боб|bir|бир|uchun|учун|bilan|билан|and|of|the|a|in|on|to|from|и|в|на|с|у|о|из|за)$/;
  // To'liq BOSH HARFLARDAGI bob sarlavhasini o'qishga yoqimli shaklga keltiradi (rim raqamlari saqlanadi)
  function kmPrettyTitle(s) {
    if (!s) { return ""; }
    var letters = s.replace(/[^A-Za-zА-Яа-яЁёЎўҚқҒғҲҳ]/g, "");
    if (letters.length < 4 || letters !== letters.toUpperCase()) { return s; }
    return s.split(/(\s+|[·.—–:-])/).map(function (tok, idx) {
      if (!tok || /^(\s+|[·.—–:-])$/.test(tok)) { return tok; }
      if (/^[IVXLCDM]+$/.test(tok)) { return tok; }
      var low = tok.toLowerCase();
      if (idx && KM_KICHIK.test(low)) { return low; }
      return low.replace(/^([^a-zа-яёўқғҳ]*)([a-zа-яёўқғҳ])/, function (m, a, b) { return a + b.toUpperCase(); });
    }).join("").replace(/^\s*([a-zа-яёўқғҳ])/, function (m) { return m.toUpperCase(); });
  }

  function kmTocTitle(sec) {
    if (!sec) { return ""; }
    if (!sec.real) { return sec.t; }
    var raw = (kmKirill && kmPref.yz !== "kir") ? kmLotin(sec.t) : sec.t;
    return kmPrettyTitle(raw);
  }

  function kmYozuv(yz) {
    if (kmPref.yz === yz) { return; }
    kmPref.yz = yz;
    kmSave();
    kmCache = {};
    kmPlainCache = {};
    var epubScroll = !!(krDoc && krDoc.isEpub && krMode === "scroll");
    if ((krMode === "text" || epubScroll) && kmSec >= 0) {
      var joy = kmHere(), sec = kmSec, u = krCurU;
      kmSec = -1;
      kmOpenSec(sec, joy ? { p: joy.p, u: u } : undefined);
    }
    kmSetRender();
  }

  function kmX() { return KM_TX[lang] || KM_TX.uz; }
  function kmSave() { try { window.localStorage.setItem("hp_kt_pref", JSON.stringify(kmPref)); } catch (e) {} }

  function kmReset() {
    kmToc = [];
    kmCache = {};
    kmRawCache = {};
    kmPlainCache = {};
    kmSec = -1;
    kmMarks = [];
    kmBusy = false;
    kmDrag = null;
    kmHasText = false;
    kmKirill = false;
    kmGenLocal++;
    kmTocGen++;
    kmFindGen++;
    var fl = $("km-flow");
    if (fl) { fl.innerHTML = ""; }
  }

  // topilgan: mundarija matndan topilgan (kitobda muqova va kirish betlari yo'q) - bet raqamlari hamma betda tozalanadi
  function kmBuildToc(list, topilgan) {
    var x = kmX(), out = [];
    list = (list || []).filter(function (a) { return a && a.t && a.p >= krFirst && a.p <= krN; })
                       .sort(function (a, b) { return a.p - b.p; });
    list = list.filter(function (a, i) { return !i || a.p !== list[i - 1].p; });
    if (!list.length) {
      for (var s = krFirst; s <= krN; s += 12) {
        out.push({ t: x.pages(s, Math.min(krN, s + 11)), p: s, e: Math.min(krN, s + 11), real: false });
      }
      kmBody = krFirst;
    } else {
      if (list[0].p > krFirst) { out.push({ t: x.front, p: krFirst, e: list[0].p - 1, real: false }); }
      list.forEach(function (a, i) {
        out.push({ t: a.t, p: a.p, e: (i + 1 < list.length ? list[i + 1].p - 1 : krN), real: true });
      });
      kmBody = list.length > 1 && !topilgan ? list[1].p : list[0].p;
    }
    kmToc = out;
  }

  // Topilgan mundarija shu qurilmada saqlanadi; bo'sh ro'yxat ham - bob topilmagan kitob har ochilganda qaytadan qidirilmasin
  function kmTocCacheGet(id, lg) {
    try {
      var all = JSON.parse(window.localStorage.getItem("hp_kt_toc_v2") || "{}") || {};
      return all[id + "_" + lg + "_" + krN] || null;
    } catch (e) { return null; }
  }

  function kmTocCacheSet(id, lg, list) {
    try {
      var all = JSON.parse(window.localStorage.getItem("hp_kt_toc_v2") || "{}") || {};
      all[id + "_" + lg + "_" + krN] = list;
      window.localStorage.setItem("hp_kt_toc_v2", JSON.stringify(all));
    } catch (e) {}
  }

  /* --- PDF satrlarini ajratish va zaxira shriftdagi ў қ ғ ҳ ni o'z joyiga qo'yish --- */
  function kmExtractRows(tc, H, italMap, filterBody) {
    var rows = [];
    (tc.items || []).forEach(function (it) {
      if (!it.str) { return; }
      var x = it.transform[4], y = H - it.transform[5], sz = Math.abs(it.transform[3]) || it.height || 10;
      var isIt = !!(italMap && italMap[it.fontName]);
      var r = null;
      for (var i = rows.length - 1; i >= 0 && i >= rows.length - 5; i--) {
        if (Math.abs(rows[i].y - y) <= 3.2) { r = rows[i]; break; }
      }
      if (!r) { r = { y: y, x: 1e9, r: 0, sz: 0, len: 0, segs: [] }; rows.push(r); }
      if (it.str.trim()) {
        r.x = Math.min(r.x, x);
        r.r = Math.max(r.r, x + (it.width || 0));
        r.sz = Math.max(r.sz, sz);
        r.len += it.str.trim().length;
      }
      r.segs.push({ x: x, w: it.width || 0, s: it.str, i: isIt, f: it.fontName });
    });
    rows = rows.filter(function (r) { return r.len > 0; });
    rows.sort(function (a, b) { return a.y - b.y; });
    if (filterBody) {
      rows = rows.filter(function (r) { return r.y > H * 0.078 && r.y < H * 0.95; });
      var past = rows[rows.length - 1];                           // bet raqami ba'zi fayllarda biroz yuqoriroqda turadi
      if (past && past.y > H * 0.88 && past.len < 4 && past.segs.every(function (g) { return /^[\s\d]*$/.test(g.s); })) { rows.pop(); }
    }
    rows.forEach(function (r) {
      r.segs.sort(function (a, b) { return a.x - b.x; });
      var sanoq = {}, asosiy = null;
      r.segs.forEach(function (sg) { var k = sg.s.replace(/\s+/g, "").length; if (k) { sanoq[sg.f] = (sanoq[sg.f] || 0) + k; } });
      Object.keys(sanoq).forEach(function (f) { if (asosiy === null || sanoq[f] > sanoq[asosiy]) { asosiy = f; } });
      var zaxira = {};
      r.segs.forEach(function (sg) {
        if (sg.f === asosiy) { return; }
        var k = sg.s.replace(/\s+/g, "");
        if (!k) { if (zaxira[sg.f] === undefined) { zaxira[sg.f] = true; } return; }
        zaxira[sg.f] = zaxira[sg.f] !== false && /^[\u045e\u049b\u0493\u04b3\u040e\u049a\u0492\u04b2]+$/.test(k);
      });
      if (!Object.keys(zaxira).some(function (f) { return zaxira[f] && sanoq[f]; })) { zaxira = {}; }
      r.segs = r.segs.filter(function (sg) { return sg.s.trim() || !zaxira[sg.f]; });
      var yoyilgan = [];
      r.segs.forEach(function (sg) {
        if (!zaxira[sg.f] || sg.s.length < 2 || !sg.w) { yoyilgan.push(sg); return; }
        for (var ci = 0; ci < sg.s.length; ci++) {
          if (/\s/.test(sg.s.charAt(ci))) { continue; }
          yoyilgan.push({ x: sg.x + sg.w * ci / sg.s.length, w: sg.w / sg.s.length, s: sg.s.charAt(ci), i: sg.i, f: sg.f });
        }
      });
      r.segs = yoyilgan;
      r.segs.sort(function (a, b) { return a.x - b.x; });
      var ustida = function (harf, joy) {
        return joy.w >= r.sz * 0.4 && harf.x >= joy.x - 0.6 && harf.x + harf.w * 0.5 <= joy.x + joy.w + 0.6;
      };
      var qoshil = function (harf, joy, q) {
        var old = harf.x - joy.x > r.sz * 0.2, key = (joy.x + joy.w) - (harf.x + harf.w) > r.sz * 0.2;
        return { x: joy.x, w: joy.w, s: (old ? " " : "") + q + (key ? " " : ""), i: harf.i, f: harf.f, bir: true };
      };
      var en = function (ch) {
        if (/\s/.test(ch)) { return 0.25; }
        if (/[.,;:!'\u2019\-\u2013()"\u00ab\u00bb]/.test(ch)) { return 0.3; }
        if (/[\u0448\u0449\u0436\u043c\u044e\u044b\u0444]/.test(ch)) { return 0.74; }
        if (/[\u0433\u0442\u0441\u0435\u044d\u0437\u043a\u043b\u0451]/.test(ch)) { return 0.45; }
        if (ch !== ch.toLowerCase()) { return 0.7; }
        return 0.52;
      };
      var joyTop = function (uyB, mx) {
        var jami = 0, k2, eng = -1, engD = 1e9, yig = 0, m2;
        for (k2 = 0; k2 < uyB.s.length; k2++) { jami += en(uyB.s.charAt(k2)); }
        if (!jami) { return -1; }
        m2 = uyB.w / jami;
        for (k2 = 0; k2 < uyB.s.length; k2++) {
          var e2 = en(uyB.s.charAt(k2));
          if (/\s/.test(uyB.s.charAt(k2))) {
            var d2 = Math.abs(uyB.x + m2 * (yig + e2 / 2) - mx);
            if (d2 < engD) { engD = d2; eng = k2; }
          }
          yig += e2;
        }
        return engD <= r.sz * 0.9 ? eng : -1;
      };
      var toza = [], uy = null, kut = null;
      r.segs.forEach(function (sg) {
        var q = sg.s.replace(/\s+/g, "");
        var oxt = toza.length ? toza[toza.length - 1] : null;
        if (oxt && q && zaxira[sg.f] && !oxt.s.trim() && !zaxira[oxt.f] && ustida(sg, oxt)) {
          toza.pop();
          toza.push(qoshil(sg, oxt, q)); kut = null;
          return;
        }
        if (oxt && !q && zaxira[oxt.f] && oxt.s.trim() && !oxt.bir && !zaxira[sg.f] && ustida(oxt, sg)) {
          toza.pop();
          toza.push(qoshil(oxt, sg, oxt.s.replace(/\s+/g, ""))); kut = null;
          return;
        }
        if (uy && q && zaxira[sg.f] && !zaxira[uy.f] && uy.w > 0 && sg.x >= uy.x - 0.5 && sg.x < uy.x + uy.w - r.sz * 0.12) {
          var joy = joyTop(uy, sg.x + sg.w / 2);
          if (joy >= 0) { uy.s = uy.s.slice(0, joy) + q + uy.s.slice(joy + 1); return; }
        }
        if (kut && !zaxira[sg.f] && /^\s/.test(sg.s) && sg.s.trim() && Math.abs(sg.x - kut.x) <= r.sz * 0.35) {
          toza.splice(toza.indexOf(kut), 1);
          sg.s = kut.s.replace(/\s+/g, "") + sg.s.replace(/^\s/, "");
          sg.x = Math.min(sg.x, kut.x);
        }
        kut = (q && zaxira[sg.f]) ? sg : null;
        toza.push(sg);
        if (sg.s.trim() && sg.w > 0 && !zaxira[sg.f]) { uy = sg; }
      });
      r.segs = toza;
      var parts = [], oxir = null;
      r.segs.forEach(function (sg) {
        var s = sg.s;
        if (oxir && sg.x - (oxir.x + oxir.w) > r.sz * 0.22 && !/\s$/.test(oxir.s) && !/^\s/.test(s)) { s = " " + s; }
        if (parts.length && parts[parts.length - 1].i === sg.i) { parts[parts.length - 1].s += s; }
        else { parts.push({ s: s, i: sg.i }); }
        oxir = sg;
      });
      r.parts = parts;
      r.text = parts.map(function (p) { return p.s; }).join("").replace(/\s+/g, " ").trim();
      delete r.segs;
    });
    return rows;
  }

  // Qidiruv va avtomatik mundarija uchun yengil satrlar (operatorList yuklanmaydi, lekin ў қ ғ ҳ to'g'rilanadi)
  function kmRawRows(n) {
    if (kmRawCache[n]) { return Promise.resolve(kmRawCache[n]); }
    return krDoc.getPage(n).then(function (pg) {
      var H = pg.getViewport({ scale: 1 }).height;
      return pg.getTextContent().then(function (tc) {
        var rows = kmExtractRows(tc, H, null, n > 2);
        rows.forEach(function (r) { delete r.parts; });          // butun kitob xotirada turadi - faqat keraklisi
        var obj = { H: H, rows: rows };
        kmRawCache[n] = obj;
        try { pg.cleanup(); } catch (e) {}
        return obj;
      });
    });
  }

  /* --- Mundarijasi yo'q PDF'larda matn ichidan bob sarlavhalarini avtomatik topish --- */
  var KM_BOB_RX = new RegExp(
    "^(?:" +
      "(?:[IVXLCDM]{1,7}|\\d{1,2})\\s*[-–—.]?\\s*(?:боб|bob|глава)(?=$|[\\s.:—–-])" +
      "|(?:боб|bob|глава|chapter)\\s+(?:[IVXLCDM]{1,7}|\\d{1,2}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty(?:[-\\s][a-z]+)?|thirty(?:[-\\s][a-z]+)?)(?=$|[\\s.:—–-])" +
      "|(?:биринчи|иккинчи|учинчи|тўртинчи|бешинчи|олтинчи|еттинчи|саккизинчи|тўққизинчи|ўнинчи|ўн\\s+[а-яўқғҳ]+|йигирма(?:нчи|\\s+[а-яўқғҳ]+)?|ўттиз(?:инчи|\\s+[а-яўқғҳ]+)?|birinchi|ikkinchi|uchinchi|to['‘’ʻ]rtinchi|beshinchi|oltinchi|yettinchi|sakkizinchi|to['‘’ʻ]qqizinchi|o['‘’ʻ]ninchi|o['‘’ʻ]n\\s+[a-z'‘’ʻ]+|yigirma(?:nchi|\\s+[a-z'‘’ʻ]+)?|o['‘’ʻ]ttiz(?:inchi|\\s+[a-z'‘’ʻ]+)?)\\s+(?:боб|bob)(?=$|[\\s.:—–-])" +
      "|(?:хотима|эпилог|epilogue|ўн\\s+тўққиз\\s+йилдан\\s+сўнг|nineteen\\s+years\\s+later)\\s*$" +
    ")", "i"
  );

  function kmBoshHarfda(s) {
    var h = (s || "").replace(/[^A-Za-zА-Яа-яЁёЎўҚқҒғҲҳ]/g, "");
    return h.length > 2 && h === h.toUpperCase();
  }

  /* Betdagi bob sarlavhalari. O'zbekcha kitoblarda bob bet O'RTASIDA ham boshlanadi («XII БОБ. …», shrifti matnniki bilan
     bir xil) - shuning uchun hamma satr qaraladi. Gap ichidagi «боб» so'zi sarlavha emas: satr shu so'z bilan boshlanishi va
     to'liq bosh harfda, kattaroq shriftda yoki bet tepasida faqat «1-боб» bo'lib turishi kerak.
     Sarlavha satrlari belgilanadi (r.bob: 1 - o'zi, 2 - davomi) - matn rejimida ham sarlavha bo'lib ko'rinadi. */
  function kmBoblar(rows, H) {
    var out = [], i;
    for (i = 0; i < rows.length; i++) {
      var r = rows[i], tx = r.text.replace(/^[\s—–*-]+|[\s—–*-]+$/g, "").trim(), m = tx.length <= 120 && KM_BOB_RX.exec(tx);
      if (!m) { continue; }
      var qol = tx.slice(m[0].length).replace(/^[\s.:—–-]+/, ""), katta = r.sz >= kmSz * 1.15;
      if (!(kmBoshHarfda(tx) || katta || (!qol && i < 6 && r.y < H * 0.56))) { continue; }
      r.bob = 1;
      var bir = r, soni = 0;
      while (i + 1 < rows.length && soni < 2) {                   // sarlavhaning davomi: shu ko'rinishdagi yaqin satr
        var k = rows[i + 1], kt = k.text.trim();
        if (kt.length > 80 || k.y - bir.y > Math.max(bir.sz, k.sz) * (qol ? 2.4 : 4.5) || KM_BOB_RX.test(kt)) { break; }
        if (!(kmBoshHarfda(kt) || (katta && k.sz >= kmSz * 1.15) || (!qol && k.x - kmL > 14 && kt.length < 60 && !/[.,!?]/.test(kt)))) { break; }
        k.bob = 2; qol += (qol ? " " : "") + kt; bir = k; soni++; i++;
      }
      out.push(m[0].replace(/[\s.:—–-]+$/, "") + (qol ? " · " + qol.replace(/[.]+$/, "") : ""));
    }
    return out;
  }

  function kmScanToc() {
    if (!krDoc || krDoc.isEpub || !kmHasText) { return; }
    var gen = krGen, my = ++kmTocGen, id = krId, lg = krLang, found = [], p = krFirst;
    var eski = function () { return gen !== krGen || my !== kmTocGen; };
    // Bo'limlar chegarasi almashadi - ekrandagi matn ham YANGI bo'limdan qayta teriladi (aks holda varaqlaganda betlar tushib qolardi)
    var qoy = function () {
      if (eski()) { return; }
      if (kmBusy || kmDrag) { setTimeout(qoy, 250); return; }
      kmBuildToc(found, true);
      kmCache = {};
      if (kmSec >= 0 && krMode === "text") { kmSec = -1; kmOpenSec(kmSecOf(krCur), { p: krCur, u: krCurU }); } else { kmSec = -1; }
      if (!$("km-nav").classList.contains("hidden") && kmNavTab === "toc") { kmNavRender(); }
    };
    var batch = function () {
      if (eski()) { return; }
      if (p > krN) {
        if (found.length < 3) { found = []; }
        kmTocCacheSet(id, lg, found);
        if (found.length) { qoy(); }
        return;
      }
      var ps = [], k;
      for (k = 0; k < 10 && p <= krN; k++, p++) { ps.push(p); }
      Promise.all(ps.map(function (pn) {
        return kmRawRows(pn).then(function (obj) {
          return kmBoblar(obj.rows, obj.H).map(function (h) { return { t: h, p: pn }; });
        });
      })).then(function (res) {
        if (eski()) { return; }
        res.forEach(function (l) {
          l.forEach(function (it) {                               // har betda takrorlanadigan sarlavha (kolontitul) bob emas
            if (!found.length || found[found.length - 1].t !== it.t) { found.push(it); }
          });
        });
        setTimeout(batch, 12);
      })["catch"](function () {});                                // internet uzildi - keyingi ochilishda qaytadan
    };
    setTimeout(batch, 1200);                                      // avval kitobning o'zi ochilsin
  }

  function kmPrep() {
    var doc = krDoc, gen = krGen;
    if (doc && doc.isEpub) {
      kmHasText = !!doc.hasText;
      kmKirill = !!doc.kirill;
      kmBuildToc(doc.outline || []);
      return Promise.resolve();
    }
    var gotOutline = false, topilgan = false;
    var olish = doc.getOutline().then(function (ol) {
      ol = (ol || []).slice(0, 400);
      return Promise.all(ol.map(function (it) {
        var d = typeof it.dest === "string" ? doc.getDestination(it.dest) : Promise.resolve(it.dest);
        return d.then(function (dest) {
          if (!dest || !dest[0]) { return null; }
          return doc.getPageIndex(dest[0]).then(function (i) {
            return { t: String(it.title || "").replace(/[\r\n]+/g, " ").replace(/\s*[•·]\s*\d+\s*$/, "").trim(), p: i + 1 };
          });
        })["catch"](function () { return null; });
      }));
    })["catch"](function () { return []; }).then(function (l) {
      if (gen !== krGen) { return; }
      // Buzuq mundarija (4-kitobda bitta band, sarlavhasi - butun bir bob matni) hisobga olinmaydi
      var valid = (l || []).filter(function (a) { return a && a.t && a.t.length <= 160; });
      gotOutline = valid.length > 2 || (valid.length > 0 && krN < 60);
      if (!gotOutline) {
        valid = kmTocCacheGet(krId, krLang);
        gotOutline = !!valid; topilgan = true;
      }
      kmBuildToc(valid, topilgan);
    });

    return olish.then(function () {
      if (gen !== krGen) { return; }
      var nam = [], o = Math.min(krN, Math.max(kmBody + 2, krFirst));
      for (var i = 0; i < 5 && o + i <= krN; i++) { nam.push(o + i); }
      return Promise.all(nam.map(function (n) { return kmLines(n, true); })).then(function (res) {
        if (gen !== krGen) { return; }
        var harf = 0, xs = {}, rs = {}, szs = {};
        res.forEach(function (pg) {
          (pg.rows || []).forEach(function (r) {
            harf += r.len;
            var a = Math.round(r.x), b = Math.round(r.r), c = Math.round(r.sz * 2) / 2;
            xs[a] = (xs[a] || 0) + 1; rs[b] = (rs[b] || 0) + 1; szs[c] = (szs[c] || 0) + r.len;
          });
        });
        kmHasText = harf > 400;
        var eng = function (m) { var k = null; Object.keys(m).forEach(function (q) { if (k === null || m[q] > m[k]) { k = q; } }); return k === null ? null : parseFloat(k); };
        if (kmHasText) { kmL = eng(xs); kmR = eng(rs); kmSz = eng(szs) || 11; }
        kmCache = {};
        if (kmHasText && !gotOutline) { kmScanToc(); }
      });
    });
  }

  /* --- bitta PDF betining satrlari --- */
  function kmLines(n, xom) {
    if (!xom && kmCache[n]) { return Promise.resolve(kmCache[n]); }
    var doc = krDoc;
    return doc.getPage(n).then(function (pg) {
      var vp = pg.getViewport({ scale: 1 }), H = vp.height;
      var rasmBor = false;
      var shrift = function (ol) {
        try {
          var OPS = (window.pdfjsLib || window["pdfjs-dist/build/pdf"] || {}).OPS || {};
          var rasm = [OPS.paintImageXObject || 85, OPS.paintJpegXObject || 82, OPS.paintInlineImageXObject || 86,
                      OPS.paintImageXObjectRepeat || 88, OPS.paintImageMaskXObject || 83];
          rasmBor = !!(ol && ol.fnArray) && Array.prototype.some.call(ol.fnArray, function (f) { return rasm.indexOf(f) >= 0; });
        } catch (e) { rasmBor = false; }
        return pg.getTextContent();
      };
      return pg.getOperatorList().then(shrift, function () { return shrift(null); }).then(function (tc) {
        var ital = {};
        (tc.items || []).forEach(function (it) {
          if (!it.str || ital[it.fontName] !== undefined) { return; }
          var nom = "";
          try { nom = (pg.commonObjs.get(it.fontName) || {}).name || ""; } catch (e) { nom = ""; }
          ital[it.fontName] = /ital|oblique/i.test(nom);
        });
        var rows = kmExtractRows(tc, H, ital, !xom && n >= kmBody);
        if (!xom) { kmBoblar(rows, H); }
        var kirSon = 0;
        rows.forEach(function (r) { kirSon += (r.text.match(/[\u0400-\u04ff]/g) || []).length; });
        if (kirSon > 40 && !kmKirill) { kmKirill = true; }
        if (kmKirill) {
          rows.forEach(function (r) {
            r.parts.forEach(function (pt, i) {
              pt.s = kmTire(pt.s);
              if (i === 0) { pt.s = pt.s.replace(/^(\s*)[-\u2013](?=\s|$)/, "$1\u2014"); }
            });
            r.text = kmTire(r.text);
          });
        }
        if (kmKirill && kmPref.yz !== "kir") {
          rows.forEach(function (r) {
            r.parts.forEach(function (pt) { pt.s = kmLotin(pt.s); });
            r.text = kmLotin(r.text);
          });
        }
        var res = { rows: rows, img: rows.length === 0 && rasmBor, ratio: vp.width / vp.height };
        if (!xom) { kmCache[n] = res; }
        return res;
      });
    });
  }

  /* --- bob: satrlardan xatboshilar (EPUB va PDF) --- */
  function kmBlocks(sec) {
    if (krDoc && krDoc.isEpub) {
      var epOut = [], pn;
      for (pn = sec.p; pn <= sec.e; pn++) {
        (krDoc.pageBlocks[pn] || []).forEach(function (b) {
          if (b.k === "img") {
            epOut.push({ k: "img", p: b.p, ratio: b.ratio || 0.67, url: b.url });
            return;
          }
          var pts = (b.parts || []).map(function (pt, idx) {
            var s = pt.s;
            if (kmKirill) {
              s = kmTire(s);
              if (idx === 0) { s = s.replace(/^(\s*)[-\u2013](?=\s|$)/, "$1\u2014"); }
              if (kmPref.yz !== "kir") { s = kmLotin(s); }
            }
            return { s: s, i: pt.i };
          });
          epOut.push({ k: b.k, p: b.p, parts: pts });
        });
      }
      return Promise.resolve(epOut);
    }
    var ps = [], n;
    for (n = sec.p; n <= sec.e; n++) { ps.push(n); }
    var blocks = [], cur = null, oldR = null;
    var chain = Promise.resolve();
    ps.forEach(function (pn2) {
      chain = chain.then(function () { return kmLines(pn2); }).then(function (pg) {
        if (pg.img) { blocks.push({ k: "img", p: pn2, ratio: pg.ratio }); cur = null; return; }
        if (!pg.rows.length) { return; }
        var birinchi = true, betOng = 0;
        pg.rows.forEach(function (r) { if (r.r > betOng) { betOng = r.r; } });
        pg.rows.forEach(function (r) {
          var chap = r.x - kmL, ong = kmR - r.r;
          var katta = r.sz >= kmSz * 1.3;
          var markaz = chap > 18 && Math.abs(chap - ong) < 16;
          var parts = r.parts.map(function (p) { return { s: p.s, i: p.i }; });
          if (r.bob === 2 && blocks.length && blocks[blocks.length - 1].bob) {
            blocks[blocks.length - 1].parts.push({ s: " ", i: false });
            blocks[blocks.length - 1].parts = blocks[blocks.length - 1].parts.concat(parts);
            return;
          }
          if (katta || r.bob) { blocks.push({ k: "h", p: pn2, parts: parts, bob: !!r.bob }); cur = null; birinchi = false; return; }
          if (markaz) { blocks.push({ k: "c", p: pn2, parts: parts }); cur = null; birinchi = false; return; }
          var yangi = !cur || chap > 6;
          if (!yangi && oldR) {
            var qisqa = (oldR.ong - oldR.r) > Math.max(40, (oldR.ong - kmL) * 0.12);
            if (!birinchi && (r.y - oldR.y) > oldR.sz * 1.75) { yangi = true; }
            else if (qisqa && (/[.!?\u2026:;\u00bb\u201d"]$/.test(oldR.text) || /^[-\u2013\u2014]\s/.test(r.text))) { yangi = true; }
          }
          oldR = { y: r.y, r: r.r, sz: r.sz, text: r.text, ong: betOng };
          if (yangi) {
            cur = { k: chap > 30 ? "q" : "p", p: pn2, parts: parts, tekis: chap <= 6 };
            blocks.push(cur);
          } else {
            var oxir = cur.parts[cur.parts.length - 1];
            var bosh = parts[0].s.replace(/^\s+/, "");
            oxir.s = oxir.s.replace(/\s+$/, "");
            if (/[A-Za-zА-Яа-яЁёÀ-ɏ'’ʻ\u2018\u045e\u049b\u0493\u04b3\u040e\u049a\u0492\u04b2]-$/.test(oxir.s) && /^[a-zа-яёà-ÿ\u045e\u049b\u0493\u04b3]/.test(bosh)) { oxir.s = oxir.s.slice(0, -1); }
            else { oxir.s += " "; }
            parts[0].s = bosh;
            if (birinchi) { cur.parts.push({ pm: pn2 }); }
            parts.forEach(function (p) {
              var o2 = cur.parts[cur.parts.length - 1];
              if (o2.pm === undefined && o2.i === p.i) { o2.s += p.s; } else { cur.parts.push(p); }
            });
          }
          birinchi = false;
        });
      });
    });
    return chain.then(function () { return blocks; });
  }

  function kmIsEpubScroll() {
    return !!(krDoc && krDoc.isEpub && krMode === "scroll");
  }

  function kmStage() {
    var st = $("kr-text");
    if (kmIsEpubScroll()) {
      st.style.height = "auto";
    } else {
      st.style.height = krBoy() + "px";
    }
    return st;
  }

  function kmStyle() {
    var st = $("kr-text"), fl = $("km-flow"), scr = $("scr-oqish");
    st.className = "kr-text km-" + kmPref.th + " km-" + kmPref.ff;
    fl.style.fontSize = KM_SIZES[kmPref.fs] + "px";
    fl.style.lineHeight = String(KM_GAPS[kmPref.lh]);
    if (scr && (krMode === "text" || kmIsEpubScroll())) {
      scr.classList.remove("km-bg-tun", "km-bg-sepia", "km-bg-kun");
      scr.classList.add("km-bg-" + kmPref.th);
      document.body.classList.toggle("kr-sepia", kmPref.th === "sepia");
      document.body.classList.toggle("kr-kun", kmPref.th === "kun");
    }
  }

  function kmLayout() {
    var st = kmStage(), fl = $("km-flow");
    var W = st.clientWidth || 320, H = (st.clientHeight - (parseFloat(window.getComputedStyle(st).paddingTop) || 0)) || 480;
    kmStyle();
    if (kmIsEpubScroll()) {
      fl.style.width = "100%";
      fl.style.height = "auto";
      fl.style.columnWidth = "auto";
      fl.style.webkitColumnWidth = "auto";
      fl.style.transform = "none";
      Array.prototype.forEach.call(fl.querySelectorAll(".km-img"), function (el) {
        var r = parseFloat(el.getAttribute("data-r")) || 0.65;
        var w = Math.min(W - 44, 340);
        el.style.width = w + "px";
        el.style.height = (w / r) + "px";
      });
      kmScreens = 1;
      kmMarks = Array.prototype.map.call(fl.querySelectorAll("[data-p]"), function (el) {
        return { p: parseInt(el.getAttribute("data-p"), 10), s: 0, k: el.getAttribute("data-k"), el: el };
      });
      return;
    }
    fl.style.width = W + "px";
    fl.style.height = H + "px";
    fl.style.columnWidth = W + "px";
    fl.style.webkitColumnWidth = W + "px";
    Array.prototype.forEach.call(fl.querySelectorAll(".km-img"), function (el) {
      var r = parseFloat(el.getAttribute("data-r")) || 0.65;
      var w = Math.min(W - 44, (H - 24) * r);
      el.style.width = w + "px";
      el.style.height = (w / r) + "px";
    });
    kmScreens = Math.max(1, Math.round(fl.scrollWidth / W));
    kmMarks = Array.prototype.map.call(fl.querySelectorAll("[data-p]"), function (el) {
      return { p: parseInt(el.getAttribute("data-p"), 10), s: Math.max(0, Math.floor((el.offsetLeft + 1) / W)), k: el.getAttribute("data-k"), el: el };
    });
  }

  function kmMove(anim) {
    if (kmIsEpubScroll()) { return; }
    var fl = $("km-flow"), W = $("kr-text").clientWidth || 320;
    fl.style.transition = anim ? "transform .26s cubic-bezier(.3,.7,.3,1)" : "none";
    fl.style.transform = "translate3d(" + (-kmScr * W) + "px,0,0)";
  }

  function kmHere(oxirgi) {
    var joy = null;
    for (var i = 0; i < kmMarks.length; i++) {
      if (kmMarks[i].s > kmScr) { break; }
      joy = kmMarks[i];
      if (!oxirgi && kmMarks[i].s === kmScr) { break; }
    }
    return joy || kmMarks[0] || null;
  }

  /* Joy = bet + shu bet ichidagi ulush (0..1). Bob emas, BET ichida: mundarija keyin topilsa yoki harf kattaligi o'zgarsa ham
     xuddi shu xatboshini ko'rsatadi. */
  function kmUlush(m) {
    var bor = m ? kmMarks.filter(function (q) { return q.p === m.p; }) : [];
    return bor.length > 1 ? bor.indexOf(m) / bor.length : 0;
  }
  function kmTop(p, u, bob) {
    var bor = kmMarks.filter(function (m) { return m.p === p; }), i;
    if (!bor.length) {
      for (i = 0; i < kmMarks.length; i++) { if (kmMarks[i].p > p) { return kmMarks[i]; } }
      return kmMarks[kmMarks.length - 1] || null;
    }
    if (bob) {                                                    // mundarijadan: bob bet o'rtasida boshlansa ham sarlavhaning o'ziga
      for (i = 0; i < bor.length; i++) { if (bor[i].el.tagName === "H3") { return bor[i]; } }
    }
    return bor[Math.min(bor.length - 1, Math.round((u || 0) * bor.length))];
  }
  function kmSur(m) {
    var y = m ? m.el.getBoundingClientRect().top + (window.scrollY || 0) - 70 : 0;
    try { window.scrollTo(0, Math.max(0, y)); } catch (e) {}
  }

  function kmSync() {
    var joy = kmHere(true), sec = kmToc[kmSec];
    if (!joy || !sec) { return; }
    krCurU = kmUlush(joy);
    krSet(joy.p, krCurU);
    ktBet(krId, krLang, joy.p, krN, krCurU);
    $("kr-t").textContent = sec.real ? kmTocTitle(sec) : ktName(krId);
    kmMarkIcon();
  }

  function kmScrollPos() {
    if (!kmIsEpubScroll() || kmSec < 0 || kmBusy) { return; }
    var chiziq = (window.innerHeight || 600) * 0.35, best = null, i;
    for (i = 0; i < kmMarks.length; i++) {
      if (kmMarks[i].el.getBoundingClientRect().top <= chiziq) { best = kmMarks[i]; } else { break; }
    }
    best = best || kmMarks[0];
    if (!best) { return; }
    var u = kmUlush(best);
    if (best.p !== krCur || Math.abs(u - krCurU) > 0.05) {
      krCurU = u;
      krSet(best.p, u);
      ktBet(krId, krLang, best.p, krN, u);
    }
  }

  function kmRender(blocks) {
    var fl = $("km-flow");
    fl.innerHTML = "";
    var gen = krGen, oldingi = null;
    blocks.forEach(function (b, i) {
      var el;
      if (b.k === "img") {
        el = document.createElement("div");
        el.className = "km-img";
        el.setAttribute("data-r", String(b.ratio || 0.67));
        if (b.url) {
          var im = document.createElement("img");
          im.alt = "";
          im.src = b.url;
          el.appendChild(im);
        } else {
          (function (box, pn) {
            krDoc.getPage(pn).then(function (pg) {
              if (gen !== krGen) { return; }
              var base = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: Math.min(2.2, 900 / base.width) });
              var c = document.createElement("canvas");
              c.width = Math.floor(vp.width);
              c.height = Math.floor(vp.height);
              return pg.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise.then(function () {
                if (gen === krGen && box.parentNode) { box.appendChild(c); } else { c.width = 0; c.height = 0; }
              });
            })["catch"](function () {});
          })(el, b.p);
        }
      } else {
        el = document.createElement(b.k === "h" ? "h3" : "p");
        if (b.k === "h" && oldingi === "h") { el.className = "km-h2"; }
        if (b.k === "c") { el.className = "km-c"; }
        if (b.k === "q") { el.className = "km-q"; }
        if (b.k === "p" && (b.tekis || oldingi === "h" || oldingi === "c" || oldingi === null)) { el.className = "km-t"; }
        b.parts.forEach(function (p) {
          if (p.pm !== undefined) {
            var a = document.createElement("a");
            a.className = "km-pm";
            a.setAttribute("data-p", String(p.pm));
            a.setAttribute("data-k", String(i));
            el.appendChild(a);
          } else if (p.i) {
            var it = document.createElement("i");
            it.textContent = p.s;
            el.appendChild(it);
          } else {
            el.appendChild(document.createTextNode(p.s));
          }
        });
      }
      el.setAttribute("data-p", String(b.p));
      el.setAttribute("data-k", String(i));
      fl.appendChild(el);
      oldingi = b.k;
    });
    if (kmIsEpubScroll() && kmToc.length > 1) {
      var nav = document.createElement("div"), x = kmX();
      nav.className = "km-sec-nav";
      var bPrev = document.createElement("button"), bNext = document.createElement("button");
      bPrev.type = "button"; bPrev.textContent = x.prevCh; bPrev.disabled = kmSec <= 0;
      bNext.type = "button"; bNext.textContent = x.nextCh; bNext.disabled = kmSec >= kmToc.length - 1;
      bPrev.addEventListener("click", function () { if (kmSec > 0) { kmOpenSec(kmSec - 1, null); } });
      bNext.addEventListener("click", function () { if (kmSec < kmToc.length - 1) { kmOpenSec(kmSec + 1, null); } });
      nav.appendChild(bPrev);
      nav.appendChild(bNext);
      fl.appendChild(nav);
    }
  }

  // Bo'limni ochish. qayer: {p: bet, u: ulush} | {k: blok} | {oxir: true} | bo'sh
  function kmOpenSec(i, qayer) {
    var sec = kmToc[i];
    if (!sec || kmBusy) { return; }
    kmBusy = true;
    var gen = krGen, my = ++kmGenLocal;
    var kut = setTimeout(function () { if (kmBusy && gen === krGen) { krMsg(kmX().wait, false); } }, 350);
    kmBlocks(sec).then(function (blocks) {
      clearTimeout(kut);
      kmBusy = false;
      if (gen !== krGen || my !== kmGenLocal || (krMode !== "text" && !kmIsEpubScroll())) { return; }
      if (!blocks.length) {
        var qoshni = (qayer && qayer.oxir) ? i - 1 : i + 1;
        if (kmToc[qoshni]) { kmOpenSec(qoshni, (qayer && qayer.oxir) ? { oxir: true } : null); return; }
      }
      krMsg("", false);
      kmSec = i;
      kmRender(blocks);
      kmLayout();
      if (kmIsEpubScroll()) {
        $("kr-t").textContent = sec.real ? kmTocTitle(sec) : ktName(krId);
        kmSur(qayer && qayer.p ? kmTop(qayer.p, qayer.u, qayer.bob) : null);
        kmScrollPos();
        return;
      }
      kmScr = 0;
      if (qayer && qayer.oxir) {
        kmScr = kmScreens - 1;
      } else if (qayer && qayer.k != null) {
        kmMarks.forEach(function (m) { if (m.k === String(qayer.k)) { kmScr = m.s; } });
      } else if (qayer && qayer.p) {
        var tm = kmTop(qayer.p, qayer.u, qayer.bob);
        if (tm) { kmScr = tm.s; }
      }
      kmMove(false);
      kmSync();
    })["catch"](function () {
      clearTimeout(kut);
      kmBusy = false;
      if (gen === krGen) { krMsg(ktX().rfail, true); }
    });
  }

  function kmSecOf(p) {
    for (var i = kmToc.length - 1; i >= 0; i--) { if (p >= kmToc[i].p) { return i; } }
    return 0;
  }

  function kmShow() {
    kmStage();
    kmOpenSec(kmSecOf(krCur), { p: krCur, u: krCurU });
  }

  function kmGoPage(p, u, bob) {
    var i = kmSecOf(p);
    if (i === kmSec && !kmBusy) {
      var m = kmTop(p, u, bob);
      if (kmIsEpubScroll()) { kmSur(m); kmScrollPos(); return; }
      kmScr = m ? m.s : 0;
      kmMove(false);
      kmSync();
    } else {
      kmOpenSec(i, { p: p, u: u || 0, bob: bob });
    }
  }

  function kmTurn(dir) {
    if (kmBusy || krMode !== "text" || kmIsEpubScroll()) { return; }
    var n = kmScr + dir;
    if (n < 0) {
      if (kmSec > 0) { kmOpenSec(kmSec - 1, { oxir: true }); } else { kmMove(true); }
      return;
    }
    if (n >= kmScreens) {
      if (kmSec < kmToc.length - 1) { kmOpenSec(kmSec + 1, null); } else { kmMove(true); }
      return;
    }
    kmScr = n;
    kmMove(true);
    kmSync();
    try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.selectionChanged(); } } catch (e) {}
  }

  function kmRelayout() {
    if (kmIsEpubScroll()) { kmLayout(); kmSur(kmTop(krCur, krCurU)); return; }
    if (krMode !== "text" || kmSec < 0) { kmStyle(); return; }
    var joy = kmHere();
    kmLayout();
    kmScr = 0;
    if (joy) { kmMarks.forEach(function (m) { if (m.k === joy.k && m.p === joy.p) { kmScr = m.s; } }); }
    kmScr = Math.min(kmScr, kmScreens - 1);
    kmMove(false);
    kmSync();
  }

  function kmDown(ev) {
    if (kmBusy) { return; }
    if (kmIsEpubScroll()) {
      if (ev.target && ev.target.closest && ev.target.closest("button")) { return; }
      kmDrag = { x: ev.clientX, y: ev.clientY, dx: 0, yon: false, scrollTap: true };
      return;
    }
    if (krMode !== "text") { return; }
    kmDrag = { x: ev.clientX, y: ev.clientY, dx: 0, yon: false };
  }
  function kmDragMove(ev) {
    var d = kmDrag;
    if (!d || d.scrollTap) { return; }
    d.dx = ev.clientX - d.x;
    if (!d.yon && Math.abs(d.dx) < 10) { return; }
    d.yon = true;
    var fl = $("km-flow"), W = $("kr-text").clientWidth || 320;
    fl.style.transition = "none";
    fl.style.transform = "translate3d(" + (-kmScr * W + d.dx) + "px,0,0)";
  }
  function kmUp(ev) {
    var d = kmDrag;
    kmDrag = null;
    if (!d) { return; }
    if (d.scrollTap) {
      if (Math.abs(ev.clientX - d.x) < 10 && Math.abs(ev.clientY - d.y) < 10) { krImmToggle(); }
      return;
    }
    var st = $("kr-text").getBoundingClientRect(), W = st.width || 320;
    if (!d.yon) {
      if (Math.abs(ev.clientY - d.y) > 12) { return; }
      var fx = (ev.clientX - st.left) / W;
      if (fx > 0.66) { kmTurn(1); } else if (fx < 0.34) { kmTurn(-1); } else { krImmToggle(); }
      return;
    }
    if (Math.abs(d.dx) > W * 0.16) { kmTurn(d.dx < 0 ? 1 : -1); } else { kmMove(true); }
  }

  /* --- xatcho'plar (server bazasi bilan sinxron) --- */
  function kmMarkList() {
    // Xatcho'p boshqa bet sonli nusxada qo'yilgan bo'lsa (PDF o'rniga EPUB) - beti mutanosib ko'chiriladi
    return (krId && krLang) ? ktMarksGet(krId, krLang).map(function (m) {
      return m.n && krN && m.n !== krN ? { p: krKochir(m.p, m.n), n: krN, u: 0, t: m.t, c: m.c, at: m.at } : m;
    }) : [];
  }
  function kmMarkSave(list) {
    if (krId && krLang) { ktMarksSet(krId, krLang, list); }
  }
  function kmMarkIcon() {
    var bor = kmMarkList().some(function (m) { return m.p === krCur; });
    $("kr-mark").innerHTML = bor ? KM_ICON.markOn : KM_ICON.mark;
    $("kr-mark").classList.toggle("on", bor);
  }
  function kmPageSnippet(p) {
    if (krDoc && krDoc.isEpub) {
      var blks = krDoc.pageBlocks[p] || [];
      var raw = blks.map(function (b) { return b.text || ""; }).join(" ").replace(/\s+/g, " ").trim();
      if (kmKirill && kmPref.yz !== "kir") { raw = kmLotin(raw); }
      return Promise.resolve(raw.slice(0, 90));
    }
    return kmLines(p).then(function (pg) {
      return (pg.rows || []).slice(0, 3).map(function (r) { return r.text; }).join(" ").slice(0, 90);
    });
  }
  function kmMarkToggle() {
    if (!krDoc) { return; }
    var list = kmMarkList(), x = kmX();
    var bor = list.filter(function (m) { return m.p === krCur; }).length > 0;
    if (bor) {
      kmMarkSave(list.filter(function (m) { return m.p !== krCur; }));
      showToast(x.markOff);
      kmMarkIcon();
      return;
    }
    var p = krCur, u = krCurU || 0;
    kmPageSnippet(p).then(function (matn) {
      var sec = kmToc[kmSecOf(p)];
      list.push({ p: p, n: krN, u: u, t: matn, c: sec && sec.real ? kmTocTitle(sec) : "", at: Math.floor(Date.now() / 1000) });
      list.sort(function (a, b) { return a.p - b.p || (a.u || 0) - (b.u || 0); });
      kmMarkSave(list);
      showToast(x.markOn);
      kmMarkIcon();
      try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("success"); } } catch (e) {}
    })["catch"](function () {});
  }

  /* --- mundarija / xatcho'plar / qidiruv oynasi --- */
  function kmNavOpen(tab) {
    if (!krDoc) { return; }
    kmNavTab = tab || kmNavTab;
    $("km-nav").classList.remove("hidden");
    kmNavRender();
  }
  function kmNavClose() { kmFindGen++; $("km-nav").classList.add("hidden"); }
  function kmNavGo(p, u, bob) { kmNavClose(); krGo(p, u || 0, bob); }

  function kmNavRow(title, sub, onGo, onDel, hlSpan) {
    var row = document.createElement("div");
    row.className = "km-row";
    var b = document.createElement("button");
    b.type = "button";
    b.className = "km-row-b";
    var t = document.createElement("b");
    if (hlSpan) {
      t.appendChild(document.createTextNode(hlSpan.pre));
      var mk = document.createElement("mark");
      mk.className = "km-hl";
      mk.textContent = hlSpan.hit;
      t.appendChild(mk);
      t.appendChild(document.createTextNode(hlSpan.post));
    } else {
      t.textContent = title;
    }
    b.appendChild(t);
    if (sub) { var s = document.createElement("small"); s.textContent = sub; b.appendChild(s); }
    if (hlSpan) { row.className += " izoh"; }
    b.addEventListener("click", onGo);
    row.appendChild(b);
    if (onDel) {
      var d = document.createElement("button");
      d.type = "button";
      d.className = "km-row-x";
      d.setAttribute("aria-label", kmX().del);
      d.innerHTML = MS_ICON.x;
      d.addEventListener("click", onDel);
      row.appendChild(d);
    }
    return row;
  }

  function kmNavRender() {
    var x = kmX(), box = $("km-nav-list");
    ["toc", "marks", "find"].forEach(function (k) {
      var b = $("km-tab-" + k);
      b.textContent = x[k];
      b.classList.toggle("on", k === kmNavTab);
    });
    $("km-nav-close").textContent = x.close;
    $("km-find").classList.toggle("hidden", kmNavTab !== "find" || !kmHasText);
    $("km-find-in").placeholder = x.findPh;
    $("km-find-go").textContent = x.findGo;
    $("km-tab-find").classList.toggle("hidden", !kmHasText);
    box.innerHTML = "";
    if (kmNavTab === "toc") {
      var hozir = kmSecOf(krCur);
      kmToc.forEach(function (sec, i) {
        var row = kmNavRow(kmTocTitle(sec), String(sec.p), function () { kmNavGo(sec.p, 0, sec.real); });
        row.className += " bob";
        if (i === hozir) { row.classList.add("on"); }
        box.appendChild(row);
      });
      var on = box.querySelector(".on");
      if (on) { setTimeout(function () { try { box.scrollTop = Math.max(0, on.offsetTop - box.offsetTop - 80); } catch (e) {} }, 0); }
    } else if (kmNavTab === "marks") {
      var list = kmMarkList();
      if (!list.length) {
        var p = document.createElement("p");
        p.className = "km-empty";
        p.innerHTML = KM_ICON.mark;
        p.appendChild(document.createTextNode(x.noMarks));
        box.appendChild(p);
      }
      list.forEach(function (m) {
        var mTitle = (m.c ? (kmKirill && kmPref.yz !== "kir" ? kmLotin(m.c) : m.c) + " · " : "") + x.pg(m.p);
        var mSub = m.t ? (kmKirill && kmPref.yz !== "kir" ? kmLotin(m.t) : m.t) + "…" : "";
        box.appendChild(kmNavRow(mTitle, mSub, function () { kmNavGo(m.p, m.u || 0); }, function () {
          kmMarkSave(kmMarkList().filter(function (q) { return q.p !== m.p; }));
          kmMarkIcon();
          kmNavRender();
        }));
      });
    } else {
      var st = document.createElement("p");
      st.className = "km-empty";
      st.id = "km-find-st";
      box.appendChild(st);
    }
  }

  /* --- Lotin va kirillda to'g'ri qidiruv (zaxira shrift harflari va apostroflar bilan) --- */
  function kmNormSearch(s) {
    return (s || "").replace(/[\u2018\u2019\u02bb\u02bc`\u00b4]/g, "'").toLowerCase();
  }

  function kmJoinHyphen(rows) {
    var out = "";
    (rows || []).forEach(function (r) {
      var t = r.text || "";
      if (!t) { return; }
      if (!out) { out = t; return; }
      if (/[A-Za-zА-Яа-яЁёЎўҚқҒғҲҳ'’ʻ\u2018]-$/.test(out) && /^[a-zа-яёўқғҳ]/.test(t)) {
        out = out.slice(0, -1) + t;
      } else {
        out += " " + t;
      }
    });
    return out.replace(/\s+/g, " ").trim();
  }

  function kmPlainPair(n) {
    if (kmPlainCache[n]) { return Promise.resolve(kmPlainCache[n]); }
    if (krDoc && krDoc.isEpub) {
      var raw = ((krDoc.pageBlocks[n] || []).map(function (b) { return b.text || ""; }).join(" ")).replace(/\s+/g, " ").trim();
      var objE = { raw: raw, lot: /[\u0400-\u04ff]/.test(raw) ? kmLotin(raw) : raw };
      kmPlainCache[n] = objE;
      return Promise.resolve(objE);
    }
    return kmRawRows(n).then(function (pg) {
      var raw2 = kmJoinHyphen(pg.rows);
      var objP = { raw: raw2, lot: /[\u0400-\u04ff]/.test(raw2) ? kmLotin(raw2) : raw2 };
      kmPlainCache[n] = objP;
      return objP;
    });
  }

  function kmFind() {
    var rawQuery = ($("km-find-in").value || "").replace(/\s+/g, " ").trim();
    var soz = kmNormSearch(rawQuery);
    if (soz.length < 2 || !krDoc) { return; }
    try { $("km-find-in").blur(); } catch (e) {}
    var isKirQuery = /[\u0400-\u04ff]/.test(soz);
    var x = kmX(), box = $("km-nav-list"), my = ++kmFindGen, gen = krGen, topildi = 0;
    box.innerHTML = "";
    var st = document.createElement("p");
    st.className = "km-empty";
    box.appendChild(st);
    var p = krFirst;
    var qadam = function () {
      if (my !== kmFindGen || gen !== krGen) { return; }
      if (p > krN || topildi >= 60) {
        st.textContent = x.found(topildi) + (topildi >= 60 ? " · " + x.more : "");
        return;
      }
      st.textContent = x.finding(p, krN);
      var bet = p++;
      kmPlainPair(bet).then(function (pair) {
        if (my !== kmFindGen || gen !== krGen) { return; }
        var matn = isKirQuery ? pair.raw : pair.lot;
        var norm = kmNormSearch(matn), i = norm.indexOf(soz), marta = 0;
        while (i >= 0 && marta < 3 && topildi < 60) {
          var a = Math.max(0, i - 36), b = Math.min(matn.length, i + soz.length + 46);
          var pre = (a > 0 ? "…" : "") + matn.slice(a, i);
          var hit = matn.slice(i, i + soz.length);
          var post = matn.slice(i + soz.length, b) + (b < matn.length ? "…" : "");
          if (isKirQuery && kmKirill && kmPref.yz !== "kir") {
            pre = kmLotin(pre); hit = kmLotin(hit); post = kmLotin(post);
          }
          var sec = kmToc[kmSecOf(bet)];
          box.appendChild(kmNavRow("", (sec && sec.real ? kmTocTitle(sec) + " · " : "") + x.pg(bet),
            (function (q, qu) { return function () { kmNavGo(q, qu); }; })(bet, i / matn.length), null,
            { pre: pre, hit: hit, post: post }));
          topildi++;
          marta++;
          i = norm.indexOf(soz, i + soz.length);
        }
        if (bet % 12 === 0) { setTimeout(qadam, 0); } else { qadam(); }
      })["catch"](function () { qadam(); });
    };
    qadam();
  }

  /* --- sozlamalar oynasi --- */
  function kmSetOpen() {
    if (!krDoc) { return; }
    $("km-set").classList.remove("hidden");
    kmSetRender();
  }
  function kmSetClose() { $("km-set").classList.add("hidden"); }

  function kmSetRender() {
    var x = kmX(), isEpub = !!(krDoc && krDoc.isEpub);
    $("km-set-ttl").textContent = x.set;
    $("km-l-mode").textContent = x.mode;
    $("km-l-size").textContent = x.size;
    $("km-l-theme").textContent = x.theme;
    $("km-l-font").textContent = x.font;
    $("km-l-gap").textContent = x.gap;
    $("km-set-close").textContent = x.close;
    [["text", x.mText], ["flip", x.mFlip], ["scroll", x.mScroll]].forEach(function (m) {
      var b = $("km-m-" + m[0]);
      b.textContent = m[1];
      b.classList.toggle("on", krMode === m[0]);
    });
    $("km-m-text").classList.toggle("hidden", !kmHasText);
    $("km-m-flip").classList.toggle("hidden", isEpub);
    $("km-only-text").classList.toggle("hidden", krMode !== "text" && !isEpub);
    $("km-size-n").textContent = String(kmPref.fs + 1) + " / " + KM_SIZES.length;
    $("km-size-m").disabled = kmPref.fs <= 0;
    $("km-size-p").disabled = kmPref.fs >= KM_SIZES.length - 1;
    [["tun", x.thTun], ["sepia", x.thSepia], ["kun", x.thKun]].forEach(function (t) {
      var b = $("km-th-" + t[0]);
      b.querySelector("span").textContent = t[1];
      b.classList.toggle("on", kmPref.th === t[0]);
    });
    [["serif", x.fSerif], ["sans", x.fSans]].forEach(function (f) {
      var b = $("km-ff-" + f[0]);
      b.textContent = f[1];
      b.classList.toggle("on", kmPref.ff === f[0]);
    });
    [0, 1, 2].forEach(function (i) { var b = $("km-lh-" + i); b.classList.toggle("on", kmPref.lh === i); b.setAttribute("aria-label", x.gap + " " + (i + 1)); });
    Array.prototype.forEach.call($("km-set").querySelectorAll(".km-seg button,.km-ths button"), function (b) { b.setAttribute("aria-pressed", b.classList.contains("on") ? "true" : "false"); });
    $("km-only-kir").classList.toggle("hidden", !kmKirill);
    $("km-l-yz").textContent = x.yz;
    $("km-yz-lot").textContent = x.yzLot;
    $("km-yz-kir").textContent = x.yzKir;
    $("km-yz-lot").classList.toggle("on", kmPref.yz !== "kir");
    $("km-yz-kir").classList.toggle("on", kmPref.yz === "kir");
  }

  function kmSetup() {
    $("kr-aa").innerHTML = KM_ICON.aa;
    $("kr-nav").innerHTML = KM_ICON.list;
    $("kr-mark").innerHTML = KM_ICON.mark;
    $("kr-aa").addEventListener("click", kmSetOpen);
    $("kr-nav").addEventListener("click", function () { kmNavOpen("toc"); });
    $("kr-mark").addEventListener("click", kmMarkToggle);
    $("km-set-close").addEventListener("click", kmSetClose);
    $("km-set").addEventListener("click", function (ev) { if (ev.target === $("km-set")) { kmSetClose(); } });
    $("km-nav-close").addEventListener("click", kmNavClose);
    $("km-nav").addEventListener("click", function (ev) { if (ev.target === $("km-nav")) { kmNavClose(); } });
    ["toc", "marks", "find"].forEach(function (k) {
      $("km-tab-" + k).addEventListener("click", function () { kmFindGen++; kmNavTab = k; kmNavRender(); });
    });
    $("km-find-go").addEventListener("click", kmFind);
    $("km-find-in").addEventListener("keydown", function (ev) { if (ev.key === "Enter") { kmFind(); } });
    ["text", "flip", "scroll"].forEach(function (m) {
      $("km-m-" + m).addEventListener("click", function () { krModeSet(m); kmSetRender(); });
    });
    $("km-yz-lot").addEventListener("click", function () { kmYozuv("lot"); });
    $("km-yz-kir").addEventListener("click", function () { kmYozuv("kir"); });
    $("km-size-m").addEventListener("click", function () { if (kmPref.fs > 0) { kmPref.fs--; kmSave(); kmRelayout(); kmSetRender(); } });
    $("km-size-p").addEventListener("click", function () { if (kmPref.fs < KM_SIZES.length - 1) { kmPref.fs++; kmSave(); kmRelayout(); kmSetRender(); } });
    ["tun", "sepia", "kun"].forEach(function (t) {
      $("km-th-" + t).addEventListener("click", function () { kmPref.th = t; kmSave(); kmStyle(); kmSetRender(); });
    });
    ["serif", "sans"].forEach(function (f) {
      $("km-ff-" + f).addEventListener("click", function () { kmPref.ff = f; kmSave(); kmRelayout(); kmSetRender(); });
    });
    [0, 1, 2].forEach(function (i) {
      $("km-lh-" + i).addEventListener("click", function () { kmPref.lh = i; kmSave(); kmRelayout(); kmSetRender(); });
    });
    var st = $("kr-text");
    if (window.PointerEvent) {
      st.addEventListener("pointerdown", kmDown);
      st.addEventListener("pointermove", kmDragMove);
      st.addEventListener("pointerup", kmUp);
      st.addEventListener("pointercancel", function () { kmDrag = null; kmMove(true); });
    } else {
      st.addEventListener("click", function (ev) {
        if (kmIsEpubScroll()) {
          if (ev.target && ev.target.closest && ev.target.closest("button")) { return; }
          krImmToggle();
          return;
        }
        var r = st.getBoundingClientRect(), fx = (ev.clientX - r.left) / (r.width || 1);
        if (fx > 0.66) { kmTurn(1); } else if (fx < 0.34) { kmTurn(-1); } else { krImmToggle(); }
      });
    }
    window.addEventListener("resize", function () { if (krDoc && (krMode === "text" || kmIsEpubScroll()) && !kmBusy) { kmRelayout(); } });
  }

  kmSetup();
