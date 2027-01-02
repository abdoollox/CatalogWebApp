/* Chat
   Ilova kodi bir necha faylga bo'lingan; hammasi BIR umumiy maydonda ishlaydi
   va index.html dagi TARTIBDA yuklanadi. Yuklanish paytida keyingi fayldagi
   narsani chaqirmang - tekshiruv: tools/tartib.js */
"use strict";
  /* ---------- CHAT ----------
     Telegramdek ishlaydi: ilova serverdan "oxirgi ko'rgan o'zgarishimdan
     keyin nima bo'ldi?" deb so'raydi, server esa biror narsa o'zgarguncha
     javobni ushlab turadi - yangi xabar, tahrir, o'chirish va reaksiya
     shu zahoti yetib keladi. Ro'yxat qayta chizilganda o'qilayotgan joy
     saqlanadi: pastda turgan odam yangi xabarga suriladi, yuqorida
     o'qiyotgan odam esa joyidan qo'zg'almaydi.
     Xabarni bosib ushlab turish (kompyuterda o'ng tugma) - menyu; chapga
     surish - javob; ikki marta bosish - ❤️. */
  var chatRooms = { house: chatNewRoom(), global: chatNewRoom() };
  var chatRoom = "house";     // "house" yoki "global"
  var chatOpen = false;
  var chatSeq = 0;            // so'rovlar zanjiri raqami: eskisi o'zini to'xtatadi
  var chatCtl = null;         // hozirgi so'rovni uzish uchun
  var chatFails = 0;
  var chatStick = true;       // ro'yxat pastida turibmizmi
  var chatCounts = {};        // { house: n, global: n } - o'qilmaganlar
  var chatJami = 0;           // bosh sahifada ko'rsatilgan jami son
  var chatLive = { typing: [], online: 0, until: 0 };   // sarlavha ostidagi yozuv
  var chatLiveTimer = null;
  var chatTypingSent = 0;
  var chatAdmin = false;
  var chatBans = {};          // uid -> until (null - butunlay); faqat admin ko'radi
  var chatBannedUntil = false; // o'zim bloklanganmanmi
  var chatPeers = {};         // uid -> { uid, name, house, online } - shaxsiy suhbatdoshlar
  var chatDmState = "ok";     // ochiq shaxsiy suhbatda yoza olamanmi: ok / blocked_by_me / closed
  var chatDmSet = null;       // { privacy: all|house|none, blocked: [...] } - o'z sozlamalarim
  var chatPeople = null;      // a'zolar oynasi: { room, list, filter }
  var chatDmTimer = null;
  var chatCountTimer = null;
  var CHAT_HOUSES = ["gryffindor", "slytherin", "ravenclaw", "hufflepuff"];
  var chatReadTimer = null;
  var chatReadYol = null;     // yo'ldagi "o'qidim" so'rovi
  var chatNewIds = {};
  var chatCompose = null;     // { mode: "reply" | "edit", id }
  var chatPress = null;       // barmoq xabar ustida: uzoq bosish yoki surish
  var chatPendingPaint = false;
  var chatSuppressClick = 0;
  var chatLastTap = {};
  var chatMenuEl = null;
  var chatTouch = !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
  // Server ro'yxati bilan bir xil bo'lishi shart (hpcup.CHAT_REACTIONS).
  var CHAT_REACTS = ["\ud83d\udc4d", "\u2764\ufe0f", "\ud83d\ude02", "\ud83d\udd25", "\ud83d\ude2e", "\u26a1"];
  var CHAT_EDIT_MS = 48 * 3600 * 1000;
  // Menyu va tugmalardagi belgilar: bir xil chiziqli uslub (emoji har telefonda har xil chiqadi).
  function chatSvg(d) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
      'stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
  }
  var CHAT_SVG = {
    zal: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 21V9.500L4.500 7V4H6v2h1V4h1.500v3L10 9.500V12h1V8.500L12 6l1 2.500V12h1V9.500L15.500 7V4H17v2h1V4h1.500v3L21 9.500V21h-6v-4a3 3 0 0 0-6 0v4H3Z"/></svg>',
    xat: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 5h16a2 2 0 0 1 2 1.700l-10 6.100L2 6.700A2 2 0 0 1 4 5Zm-2 4 9.500 5.800a1 1 0 0 0 1 0L22 9v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9Z"/></svg>',
    azolar: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 11.500a3.750 3.750 0 1 0 0-7.500 3.750 3.750 0 0 0 0 7.500Zm0 1.800c-3.600 0-7 1.800-7 4.700 0 .9.700 1.500 1.600 1.500h10.800c.9 0 1.600-.6 1.600-1.500 0-2.900-3.400-4.700-7-4.700Zm7.300-1.900a3.200 3.200 0 1 0-1.700-6 5.600 5.600 0 0 1-.4 5.400c.6.400 1.300.6 2.100.6Zm.6 1.700c-.5 0-1 0-1.400.1 1.500 1.100 2.400 2.700 2.400 4.800 0 .5-.1 1-.3 1.400h2.900c.8 0 1.500-.6 1.500-1.400 0-2.900-2.500-4.900-5.100-4.900Z"/></svg>',
    nuqtalar: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
    tayoq: chatSvg('<path d="m3 21 11-11"/><path d="m13 8 3 3"/><path d="M17 3v3M15.5 4.500h3M21 9v2M20 10h2M19.500 14.500v1"/>'),
    odam: chatSvg('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    oqildi: chatSvg('<path d="m2 12.5 4.5 4.5L16 7"/><path d="m11.5 16 1 1L22 7"/>'),
    kayfiyat: chatSvg('<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4 4 0 0 0 7 0"/><path d="M9 9.5h.01M15 9.5h.01"/>'),
    nishon: chatSvg('<circle cx="12" cy="8" r="6"/><path d="M15.5 12.9 17 22l-5-3-5 3 1.5-9.1"/>'),
    reply: chatSvg('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'),
    copy: chatSvg('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'),
    edit: chatSvg('<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),
    check: chatSvg('<path d="m5 12.5 4.5 4.5L19 7"/>'),
    lock: chatSvg('<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
    dm: chatSvg('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/>'),
    ban: chatSvg('<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>'),
    ban24: chatSvg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    unban: chatSvg('<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 5-5.5"/>'),
    trash: chatSvg('<path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/>')
  };
  var CHAT_ICON = {
    sending: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="8" cy="8" r="6"/><path d="M8 4.8V8l2 1.3"/></svg>',
    sent: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 8.4l3 3 6.6-6.8"/></svg>',
    failed: '<b>!</b>'
  };

  // read    - qaysi xabargacha o'qilgan (serverda ham saqlanadi);
  // divider - "Yangi xabarlar" chizig'i shu id dan keyin (chat ochilgandagi holat);
  // moreNew - pastda hali yuklanmagan xabarlar bor (o'qilmaganlar ko'p bo'lsa);
  // hidden  - o'shalardan nechtasi o'qilmagan.
  // Xonalar: "house", "global", "dm:<odam id>" (shaxsiy suhbat); "dms" - suhbatlar ro'yxati.
  function chatIsDm(room) { return String(room).indexOf("dm:") === 0; }
  // Fakultet xonasi: "house" - o'zimniki, "h:<fakultet>" - boshqasi (faqat admin ochadi).
  function chatIsHouseRoom(room) { return room === "house" || String(room).indexOf("h:") === 0; }
  function chatRoomHouse(room) {
    if (room === "house") return cupMe().house;
    return String(room).indexOf("h:") === 0 ? String(room).slice(2) : null;
  }
  function chatPeerOf(room) {
    var id = parseInt(String(room).slice(3), 10);
    return chatPeers[id] || { uid: id, name: "Sehrgar", house: null };
  }

  function chatNewRoom() {
    return { msgs: [], loaded: false, more: false, loadingOld: false, oldFail: 0, rev: 0,
             read: 0, sentRead: 0, divider: 0, moreNew: false, loadingNew: false, newFail: 0,
             hidden: 0, hiddenIds: {}, latest: false };
  }

  // Xonani qayta yuklashga tayyorlaydi (yuborilayotgan xabarlar saqlanib qoladi).
  function chatResetRoom(room, latest) {
    var fresh = chatNewRoom(), old = chatRooms[room];
    fresh.msgs = old ? old.msgs.filter(function(m) { return m.tmp; }) : [];
    fresh.latest = !!latest;
    chatRooms[room] = fresh;
  }
  /* Chatdan o'qish: POST {action: "get", ...} - "ruxsat so'rovi"siz (GET da since har xabarda o'zgarib, u har safar qaytadan ketardi).
     Server hali eski bo'lsa bu amalni bilmaydi va "invalid message" deydi - shu seansda oddiy GET ga qaytamiz. */
  var chatGetEski = false;
  function chatGet(q, signal) {
    function eski() {
      var u = Object.keys(q).map(function(k) { return k + "=" + encodeURIComponent(q[k]); }).join("&");
      return fetch(API_CHAT + "?" + u, { headers: { "X-Telegram-Init-Data": chatInitData() }, signal: signal })
        .then(function(r) { return r.json(); });
    }
    if (chatGetEski) return eski();
    var b = { action: "get", room: "global" }, k;      // xona doim yoziladi: eski server xonasiz so'rovga boshqa xato beradi
    for (k in q) b[k] = q[k];
    return hpPost(API_CHAT, b, signal).then(function(r) { return r.json(); }).then(function(res) {
      if (!(res && !res.ok && res.error === "invalid message")) return res;
      chatGetEski = true;
      return eski();
    });
  }
  function chatInitData() { try { return (tg && tg.initData) || ""; } catch (e) { return ""; } }
  function chatUser() { return (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || {}; }
  // Ism o'z fakultetining rangida (fakulteti yo'q bo'lsa - umumiy kulrang).
  function chatColor(house) { return (HOUSES[house] || HOUSES.none).accent; }
  function chatHaptic(kind) {
    try {
      var h = tg && tg.HapticFeedback;
      if (!h) return;
      if (kind === "sel") h.selectionChanged(); else h.impactOccurred(kind);
    } catch (e) {}
  }

  // Kutilayotgan (hali serverga yetmagan) xabarlar doim ro'yxat oxirida turadi.
  function chatLastId(R) {
    for (var i = R.msgs.length - 1; i >= 0; i--) { if (!R.msgs[i].tmp) return R.msgs[i].id; }
    return 0;
  }
  function chatFirstId(R) {
    for (var i = 0; i < R.msgs.length; i++) { if (!R.msgs[i].tmp) return R.msgs[i].id; }
    return 0;
  }
  function chatFind(R, id) {
    for (var i = 0; i < R.msgs.length; i++) { if (String(R.msgs[i].id) === String(id)) return R.msgs[i]; }
    return null;
  }

  // Serverdan kelgan xabarlarni ro'yxatga qo'shadi yoki yangilaydi:
  // o'chirilganini olib tashlaydi, tahrir/reaksiya olganini almashtiradi,
  // o'zimiz yuborib javobini kutayotgan nusxani (cid) haqiqiysi bilan almashtiradi.
  // live - jonli yangilanish: yuklanmagan eski xabarning o'zgarishi e'tiborsiz qoladi.
  function chatMerge(R, list, live) {
    var map = {}, tmps = [], added = [], changed = false, first = chatFirstId(R), last = chatLastId(R);
    var me = chatUser().id || 0;
    R.msgs.forEach(function(m) { if (m.tmp) tmps.push(m); else map[m.id] = m; });
    (list || []).forEach(function(m) {
      var old = map[m.id], k;
      if (m.deleted) {
        if (old) { delete map[m.id]; changed = true; }
        for (k in map) {
          if (map[k].reply && map[k].reply.id === m.id && !map[k].reply.deleted) {
            map[k].reply = { id: m.id, deleted: true };
            changed = true;
          }
        }
        return;
      }
      if (old) {
        if ((old.rev || 0) < (m.rev || 0)) { map[m.id] = m; changed = true; }
        return;
      }
      if (live && first && m.id < first) return;
      if (live && R.moreNew && m.id > last) {
        if (m.uid != me && !R.hiddenIds[m.id]) { R.hiddenIds[m.id] = 1; R.hidden++; }
        return;
      }
      if (m.cid) tmps = tmps.filter(function(x) { return x.cid !== m.cid; });
      map[m.id] = m;
      added.push(m);
    });
    if (added.length || changed) {
      var real = Object.keys(map).map(function(k) { return map[k]; });
      real.sort(function(a, b) { return a.id - b.id; });
      R.msgs = real.concat(tmps);
    }
    return { added: added, changed: changed };
  }

  function chatDate(m) { var d = new Date(m.time); return isNaN(d.getTime()) ? new Date() : d; }
  function chatHM(d) { return ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); }
  function chatDayKey(d) { return d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate(); }
  function chatDayLabel(d) {
    var now = new Date();
    var yest = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    if (chatDayKey(d) === chatDayKey(now)) return L("chatToday");
    if (chatDayKey(d) === chatDayKey(yest)) return L("chatYesterday");
    var mon = L("chatMonths")[d.getMonth()], day = d.getDate(), s;
    if (lang === "en") s = mon + " " + day;
    else if (lang === "ru") s = day + " " + mon;
    else s = day + "-" + mon;
    if (d.getFullYear() !== now.getFullYear()) s += (lang === "en" ? ", " : " ") + d.getFullYear();
    return s;
  }

  // "Oxirgi marta onlayn" matni (iso - serverdagi UTC vaqt). Bo'sh: hech qachon ko'rilmagan.
  function chatSeenText(iso) {
    if (!iso) return "";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    var mins = Math.floor((Date.now() - d.getTime()) / 60000);
    if (mins < 1) return L("chatSeenNow");
    if (mins < 60) return L("chatSeenAgo").replace("%s", mins);
    if (mins > 60 * 24 * 60) return L("chatSeenAt").replace("%s", L("chatSeenLong"));
    return L("chatSeenAt").replace("%s", chatDayLabel(d).toLowerCase() + " " + chatHM(d));
  }

  function chatHint(text) {
    var el = document.createElement("div");
    el.className = "chat-hint";
    el.textContent = text;
    return el;
  }
  function chatEl(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    if (tag === "button") el.type = "button";
    return el;
  }

  // Odam belgisi: ismining bosh harfi fakulteti rangida, burchagida gerbi (gerbKerak); direktorda - portret.
  function chatAv(p, gerbKerak, cls) {
    var hh = HOUSES[p.house] || HOUSES.none, av = chatEl("span", "cf-av" + (cls ? " " + cls : "")), im;
    av.style.setProperty("--pp-rgb", hh.rgb || "151,161,174");
    av.style.setProperty("--pp-hi", hh.hi || hh.accent || "var(--text)");
    if (hh.direktor) {
      im = cupCrestImg(p.house, 0);
      if (im) { av.className += " rasm"; av.appendChild(im); return av; }
    }
    var harf = "";
    try { harf = Array.from(String(p.name || "").normalize("NFKC").replace(/[^A-Za-z\u00c0-\u024f\u0400-\u04ff0-9]+/g, ""))[0] || ""; } catch (e) { harf = String(p.name || "").charAt(0); }
    av.appendChild(document.createTextNode(harf ? harf.toUpperCase() : "?"));
    if (gerbKerak && hh.img) { im = cupCrestImg(p.house, 0); im.className = "cf-av-g"; av.appendChild(im); }
    return av;
  }

  // Yuklanmoqda / bo'sh / xato - uchalasi xabarlar joyida
  function chatSkelet(n, qator) {
    var b = chatEl("div", "cf-skel" + (qator ? " qator" : ""));
    b.setAttribute("aria-label", L("loading"));
    for (var i = 0; i < n; i++) b.appendChild(chatEl("i"));
    return b;
  }
  function chatXato(fn) {
    var b = chatEl("div", "cf-bosh-h");
    b.appendChild(chatEl("b", "", L("chatUlanmadi")));
    b.appendChild(chatEl("p", "", L("chatUlanmadiS")));
    var t = chatEl("button", "cf-tugma", L("chatQayta"));
    t.addEventListener("click", fn);
    b.appendChild(t);
    return b;
  }
  function chatBoshHolat() {
    var b = chatEl("div", "cf-bosh-h");
    if (chatIsDm(chatRoom)) {
      var q = chatEl("div", "cf-salom");
      L("chatSalom").forEach(function(m) {
        var t = chatEl("button", "", m);
        t.addEventListener("click", function() {
          var inp = $("chat-input");
          inp.value = m;
          chatGrow(); chatSendState(); inp.focus();
        });
        q.appendChild(t);
      });
      if (chatBannedUntil === false && chatDmState === "ok") b.appendChild(q);
      return b;
    }
    b.appendChild(chatEl("b", "", L("chatBoshT")));
    b.appendChild(chatEl("p", "", L("chatBoshS")));
    return b;
  }
  // Shaxsiy suhbatning boshi: kim bilan yozishyapmiz
  function chatDmBosh() {
    var p = chatPeerOf(chatRoom), b = chatEl("button", "cf-dmbosh");
    b.appendChild(chatAv(p, true, "katta"));
    b.appendChild(chatEl("b", "", p.name || "Sehrgar"));
    if (HOUSES[p.house] && p.house !== "none") b.appendChild(chatEl("span", "", cupHouseName(p.house)));
    b.appendChild(chatEl("small", "", L("chatDmBoshS")));
    b.addEventListener("click", function() { odamOpen(p.uid, p); });
    return b;
  }

  // Faqat belgidan iborat xabar (1-3 ta) pufaksiz, katta ko'rinadi
  var chatEmoRe = null;
  try { chatEmoRe = new RegExp("^(?:\\p{Extended_Pictographic}[\\ufe0f\\u200d\\u{1f3fb}-\\u{1f3ff}]*){1,3}$", "u"); } catch (e) {}
  function chatEmo(m) { return !m.reply && !m.kind && !!chatEmoRe && String(m.text).length < 24 && chatEmoRe.test(String(m.text).replace(/\s+/g, "")); }

  // Matn + "@ism" lar ajratib ko'rsatiladi.
  function chatFillText(el, text) {
    String(text).split(/(@[^\s@.,!?:;()]+)/).forEach(function(part, i) {
      if (i % 2) {
        var at = document.createElement("span");
        at.className = "cm-at";
        at.textContent = part;
        el.appendChild(at);
      } else if (part) {
        el.appendChild(document.createTextNode(part));
      }
    });
  }

  function chatMyTag() {
    var n = String(chatUser().first_name || "").split(/\s+/)[0];
    return n ? "@" + n.toLowerCase() : "";
  }

  /* Bolalarni kerakli tartibga keltiradi: bor bo'lsa joyida qoladi, yo'g'i olib tashlanadi. Butun ro'yxat qayta yasalmaydi -
     rasmlar lipillamaydi, uzun suhbatda ham yangi xabar tez chiqadi. */
  function chatJoyla(ota, nodes) {
    var c = ota.firstChild, k;
    nodes.forEach(function(n) { n.cfBor = true; });
    while (c) { k = c.nextSibling; if (!c.cfBor) ota.removeChild(c); c = k; }
    c = ota.firstChild;
    nodes.forEach(function(n) {
      n.cfBor = false;
      if (c === n) c = c.nextSibling; else ota.insertBefore(n, c);
    });
  }

  function renderChat() {
    var box = $("chat-messages");
    if (!box) return;
    var R = chatRooms[chatRoom], dm = chatIsDm(chatRoom);
    if (!R) return;
    box.classList.toggle("cf-dm", dm);
    box.classList.toggle("cf-xona", !dm);
    if (!R.loaded && !R.msgs.length) {
      chatJoyla(box, [chatFails >= 2 ? chatXato(function() { chatFails = 0; renderChat(); chatPoll(); }) : chatSkelet(6)]);
      return;
    }
    var eski = R.kesh || {}, kesh = R.kesh = {}, til = lang + (cupMe().house || "") + chatBannedUntil;
    // Oldingi chizishdagi tugun: mazmuni o'zgarmagan bo'lsa o'zi qaytadi
    function tugun(kalit, izi, yasa) {
      var e = eski[kalit];
      if (!e || e.izi !== izi) e = { izi: izi, el: yasa() };
      kesh[kalit] = e;
      return e.el;
    }
    var tepa = [];
    if (dm && !R.more) tepa.push(tugun("dmbosh", til + JSON.stringify(chatPeerOf(chatRoom)), chatDmBosh));
    if (!R.msgs.length) {
      chatJoyla(box, tepa.concat([tugun("bosh", til + chatDmState, chatBoshHolat)]));
      return;
    }
    if (R.loadingOld) tepa.push(tugun("eski", til, function() { return chatHint(L("loading")); }));

    var meUid = chatUser().id || 0, myTag = chatMyTag(), GAP = 5 * 60000;
    var prev = null, lastDay = "", divided = false, kunlar = [], kun = null;
    R.msgs.forEach(function(m, i) {
      var d = chatDate(m), day = chatDayKey(d), next = R.msgs[i + 1];
      if (day !== lastDay) {
        kun = { el: tugun("kun" + day, "", function() { return chatEl("div", "cf-kun"); }), ich: [] };
        kun.ich.push(tugun("sana" + day, til + chatDayLabel(d), function() { return chatEl("div", "cm-day", chatDayLabel(d)); }));
        kunlar.push(kun);
        lastDay = day;
        prev = null;
      }
      var mine = m.uid == meUid;
      if (R.divider && !divided && !m.tmp && !mine && m.id > R.divider) {
        kun.ich.push(tugun("yangi", til, function() {
          var bar = chatEl("div", "cm-unread", L("chatUnreadBar"));
          bar.id = "chat-unread-bar";
          return bar;
        }));
        divided = true;
        prev = null;
      }
      var izi = til + JSON.stringify(m, function(k, v) { return k === "anim" || k === "tries" ? undefined : v; }), yangi = !!(chatNewIds[m.id] || m.anim);
      if (m.kind === "join") {
        kun.ich.push(tugun(m.id, izi, function() { return chatJoinCard(m, mine, yangi); }));
        m.anim = false; prev = null;
        return;
      }
      // Bir odamning 5 daqiqa ichidagi ketma-ket xabarlari bitta to'da bo'ladi.
      var first = !prev || prev.uid != m.uid || (d - chatDate(prev)) > GAP;
      var nd = next ? chatDate(next) : null;
      var last = !next || next.kind || next.uid != m.uid || chatDayKey(nd) !== day || (nd - d) > GAP ||
        !!(R.divider && !divided && !next.tmp && !mine && next.id > R.divider);
      // Menga javob yoki meni @ism bilan chaqirishgan bo'lsa - ajratib ko'rsatiladi.
      var hl = !mine && ((m.reply && m.reply.uid == meUid) ||
        (myTag && String(m.text).toLowerCase().indexOf(myTag) >= 0));
      kun.ich.push(tugun(m.id, izi + first + last + hl, function() { return chatQator(m, d, { mine: mine, first: first, last: last, hl: hl, dm: dm, yangi: yangi }); }));
      m.anim = false;
      prev = m;
    });
    chatNewIds = {};
    kunlar.forEach(function(k) { chatJoyla(k.el, k.ich); });
    chatJoyla(box, tepa.concat(kunlar.map(function(k) { return k.el; })));
  }

  function chatRxQator(m) {
    var rx = chatEl("div", "cm-rx");
    m.reactions.forEach(function(r) {
      var pill = chatEl("button", "rx" + (r.me ? " me" : ""), r.e + " " + r.n);
      pill.setAttribute("data-rx", r.e);
      pill.setAttribute("aria-pressed", r.me ? "true" : "false");
      rx.appendChild(pill);
    });
    return rx;
  }

  // Bitta xabar
  function chatQator(m, d, o) {
    var mine = o.mine, karta = !!(m.chess || m.duel || m.tosh || m.mjang || m.poyga), emo = !karta && chatEmo(m);
    var row = chatEl("div", "cm" + (mine ? " me" : "") + (o.first ? " first" : "") + (o.last ? " last" : "") +
      (o.hl ? " hl" : "") + (m.st === "failed" ? " failed" : "") + (emo ? " emo" : "") + (karta ? " karta" : "") + (o.yangi ? " new" : ""));
    row.setAttribute("data-id", m.id);
    if (o.first && !mine && !o.dm) {
      var gerb = chatRoom === "global" || m.house !== chatRoomHouse(chatRoom);
      var av = chatEl("button", "cm-av");
      av.setAttribute("aria-label", L("chatProfil").replace("%s", m.name || "Sehrgar"));
      av.appendChild(chatAv(m, gerb));
      row.appendChild(av);
      var name = chatEl("div", "cm-name"), nm = chatEl("span", "", m.name || "Sehrgar");
      nm.style.color = (HOUSES[m.house] || HOUSES.none).hi || chatColor(m.house);
      name.appendChild(nm);
      unvonBelgi(name, m);
      row.appendChild(name);
    }
    var line = chatEl("div", "cm-row"), b = chatEl("div", "cm-b");
    if (m.reply) {
      var q = chatEl("div", "cm-q");
      q.setAttribute("data-jump", m.reply.id);
      q.style.setProperty("--q", m.reply.deleted ? "var(--dim)" : (HOUSES[m.reply.house] || HOUSES.none).hi || chatColor(m.reply.house));
      q.appendChild(chatEl("b", "", m.reply.deleted ? L("chatDeletedMsg") : (m.reply.name || "Sehrgar")));
      if (!m.reply.deleted) q.appendChild(chatEl("span", "", m.reply.kind === "join" ? L("chatJoinQuote") : m.reply.text));
      b.appendChild(q);
    }
    if (karta) { b.className += " cm-chess"; b.appendChild(chatOyinKarta(m)); }
    else { chatFillText(b, m.text); }
    // Vaqt to'daning oxirgi xabarida; holati bor (yuborilmoqda, tahrirlangan) xabarda doim. Aniq vaqt menyuda ham bor.
    var vaqt = o.last || m.edited || m.st, rx = m.reactions && m.reactions.length;
    if (vaqt && !karta) b.appendChild(chatEl("span", "cm-sp" + (m.edited ? " ed" : "")));
    if (vaqt) {
      var meta = chatEl("span", "cm-meta", (m.edited ? L("chatEdited") + " " : "") + chatHM(d));
      if (mine) {
        var st = document.createElement("span");
        st.innerHTML = CHAT_ICON[m.st || "sent"];
        meta.appendChild(st);
      }
      b.appendChild(meta);
    }
    line.appendChild(b);
    if (rx) line.appendChild(chatRxQator(m));
    if (!m.tmp) {
      var sw = chatEl("span", "cm-swipe");
      sw.innerHTML = CHAT_SVG.reply;
      line.appendChild(sw);
    }
    row.appendChild(line);
    if (m.st === "failed" && m.err) row.appendChild(chatEl("div", "cm-err", m.err));
    return row;
  }

  /* O'yin taklifi kartasi. Holat matni va tugmani o'yinning o'z fayli beradi (chessChatCard, duChatCard, tkChatCard),
     bu yerda faqat ko'rinishi yig'iladi: o'yin rasmi, ikki o'yinchi va hisob. */
  function chatOyinKarta(m) {
    var tur = m.chess ? "chess" : m.duel ? "duel" : m.tosh ? "tosh" : m.mjang ? "mjang" : "poyga", c = m[tur];
    var asl = m.chess ? chessChatCard(m) : m.duel ? duChatCard(m) : tkChatCard(m);
    var a = c.a || c.white || {}, b = c.b || c.black, nom = asl.querySelector(".cmc-h b"), izoh = asl.querySelector(".cmc-h span:not(.cmc-ic)");
    var matn = (asl.querySelector(".cmc-s") || {}).textContent || "", tugma = asl.querySelector(".cmc-b");
    var tugadi = c.status === "finished" && b, ketmoqda = c.status === "active" && b;
    var k = chatEl("div", "cmc cf-karta" + (c.status === "waiting" || tugadi || ketmoqda ? "" : " eski"));
    var r = chatEl("div", "cf-karta-r");
    r.style.backgroundImage = "url(\"" + IMG_DIR + "sahna/" + tur + ".webp\")";
    r.appendChild(chatEl("b", "", nom ? nom.textContent : ""));
    if (izoh) r.appendChild(chatEl("span", "", izoh.textContent));
    k.appendChild(r);
    if (tugadi || ketmoqda) {
      var hq = /\(([^()]*)\)\s*$/.exec(matn), his = hq ? hq[1].split(" : ") : ["", ""], xulosa = matn.slice(matn.lastIndexOf(" \u2014 ") + 3).replace(/\s*\([^()]*\)\s*$/, "");
      if (tur === "chess" && tugadi) his = !c.winner ? ["\u00bd", "\u00bd"] : c.winner == a.uid ? ["1", "0"] : ["0", "1"];
      var vs = chatEl("div", "cf-vs");
      [a, b].forEach(function(p, i) {
        var t = chatEl("span", "cf-vs-o" + (tugadi && c.winner && c.winner != p.uid ? " xira" : ""));
        t.appendChild(chatAv(p, false, "kichik"));
        t.appendChild(chatEl("i", "", p.name || "Sehrgar"));
        t.appendChild(chatEl("b", "", his[i] || ""));
        vs.appendChild(t);
      });
      k.appendChild(vs);
      if (xulosa) k.appendChild(chatEl("div", "cmc-s", xulosa));
    } else if (matn) k.appendChild(chatEl("div", "cmc-s", matn));
    if (tugma) k.appendChild(tugma);
    return k;
  }

  // Yangi saralangan o'quvchi: fakultet gerbi, xush kelibsiz va "Salom berish" (👋 javob).
  function chatJoinCard(m, mine, yangi) {
    var hh = HOUSES[m.house] || HOUSES.none || {};
    var row = chatEl("div", "cm cm-join" + (yangi ? " new" : ""));
    row.setAttribute("data-id", m.id);
    var card = chatEl("div", "cf-kel");
    card.style.setProperty("--jc-rgb", hh.rgb || "151,161,174");
    card.style.setProperty("--jc-hi", hh.hi || "var(--text)");
    var img = cupCrestImg(m.house, 0);
    if (img) card.appendChild(img);
    var tx = chatEl("div", "cf-kel-t"), parts = L("chatJoinTitle").split("%s"), t = chatEl("div", "cf-kel-n");
    t.appendChild(document.createTextNode(parts[0]));
    t.appendChild(chatEl("b", "", m.name || "Sehrgar"));
    t.appendChild(document.createTextNode(parts[1] || ""));
    tx.appendChild(t);
    tx.appendChild(chatEl("p", "", L(mine ? "chatJoinMine" : "chatJoinSub").replace("%s", cupHouseName(m.house))));
    var ost = chatEl("div", "cf-kel-o");
    if (!mine && chatBannedUntil === false) {
      var w = chatEl("button", "cf-kel-b", L("chatJoinWave"));
      w.addEventListener("click", function(e) {
        e.stopPropagation();
        if (w.disabled) return;
        w.disabled = true;                       // ikki marta bosilsa ikkita salom ketmasin
        chatWave(m);
      });
      ost.appendChild(w);
    }
    ost.appendChild(chatEl("small", "", chatHM(chatDate(m))));
    tx.appendChild(ost);
    if (m.reactions && m.reactions.length) tx.appendChild(chatRxQator(m));
    card.appendChild(tx);
    row.appendChild(card);
    return row;
  }

  // "Salom berish": 👋 xabari shu kartaga javob bo'lib ketadi (yozilayotgan matn saqlanadi).
  function chatWave(m) {
    if (chatCompose) chatCancelCompose();
    var inp = $("chat-input"), draft = inp.value;
    chatCompose = { mode: "reply", id: m.id };
    inp.value = "\ud83d\udc4b";
    chatSend();
    inp.value = draft;
    chatGrow();
    chatSendState();
  }

  // Qayta chizadi va ko'rinib turgan joyni saqlaydi.
  // "bottom" - pastga tushadi; "keep" - joyida qoladi; "prepend" - tepaga eski xabarlar qo'shildi.
  // Barmoq xabarni surayotgan paytda chizish keyinga qoldiriladi.
  function chatPaint(mode) {
    var box = $("chat-messages");
    if (!box) return;
    if (chatPress && mode !== "prepend") { chatPendingPaint = true; return; }
    var oldH = box.scrollHeight, oldTop = box.scrollTop;
    renderChat();
    var bar = mode === "divider" ? $("chat-unread-bar") : null;
    if (bar) box.scrollTop = Math.max(0, bar.offsetTop - 56);
    else if (mode === "bottom" || mode === "divider") box.scrollTop = box.scrollHeight;
    else if (mode === "prepend") box.scrollTop = oldTop + (box.scrollHeight - oldH);
    else if (box.scrollTop !== oldTop) box.scrollTop = oldTop;
    chatScrolled();
  }

  function chatScrolled() {
    var box = $("chat-messages");
    if (!box) return;
    var R = chatRooms[chatRoom];
    if (!R) return;
    var gap = box.scrollHeight - box.scrollTop - box.clientHeight;
    chatStick = gap < 80 && !R.moreNew;
    chatSeen();
    var below = chatBelow(R);
    $("chat-down").classList.toggle("hidden", chatStick || !(gap > 300 || below > 0 || R.moreNew));
    var n = $("chat-down-n");
    n.textContent = chatBadge(below);
    n.classList.toggle("hidden", !below);
    if (box.scrollTop < 200 && R.loaded && R.more && !R.loadingOld && Date.now() - R.oldFail > 3000) {
      chatLoadOlder();
    }
    if (gap < 300 && R.loaded && R.moreNew && !R.loadingNew && Date.now() - R.newFail > 3000) {
      chatLoadNewer();
    }
  }

  // Pastda qolgan o'qilmaganlar: yuklanganlar + hali yuklanmaganlar.
  function chatBelow(R) {
    var me = chatUser().id || 0, n = 0;
    R.msgs.forEach(function(m) { if (!m.tmp && m.uid != me && m.id > R.read) n++; });
    return n + (R.moreNew ? R.hidden : 0);
  }

  // Ekranning pastki chetigacha ko'ringan eng oxirgi xabar - o'qilgan.
  function chatSeen() {
    var box = $("chat-messages"), R = chatRooms[chatRoom];
    if (!R || !R.loaded || !chatOpen || document.hidden) return;
    var edge = box.scrollTop + box.clientHeight + 4, rows = box.querySelectorAll(".cm");
    for (var i = rows.length - 1; i >= 0; i--) {
      var id = parseInt(rows[i].getAttribute("data-id"), 10);
      if (!id) continue;
      if (rows[i].offsetTop + rows[i].offsetHeight <= edge) {
        if (id > R.read) { R.read = id; chatSendRead(chatRoom); }
        return;
      }
    }
  }

  // Serverga "shu yergacha o'qidim" - tez-tez emas, bir oz to'plab.
  function chatSendRead(room) {
    clearTimeout(chatReadTimer);
    chatReadTimer = setTimeout(function() {
      var R = chatRooms[room];
      if (R.read <= R.sentRead) return;
      R.sentRead = R.read;
      var yol = chatReadYol = chatAct(room, { action: "read", id: R.read }).catch(function() { R.sentRead = 0; })
        .then(function() { if (chatReadYol === yol) chatReadYol = null; });
    }, 800);
  }

  function chatPoll() {
    if (!chatOpen || chatRoom === "dms") return;
    if ($("scr-chat").classList.contains("hidden")) { chatStop(); return; }
    var d = chatInitData();
    if (!d) return;
    var room = chatRoom, R = chatRooms[room], seq = ++chatSeq;
    if (chatCtl) { try { chatCtl.abort(); } catch (e) {} }
    var ctl = window.AbortController ? new AbortController() : null;
    chatCtl = ctl;
    var q = { room: room };
    if (R.loaded) { q.since = R.rev; q.wait = 1; } else if (!R.latest) { q.unread = 1; }
    var started = Date.now();
    chatGet(q, ctl ? ctl.signal : undefined)
      .then(function(res) {
        if (seq !== chatSeq) return;
        if (!res || !res.ok) throw new Error("chat");
        chatFails = 0;
        chatApplyLive(res);
        if (!R.loaded) {
          R.loaded = true;
          R.more = !!res.more;
          R.moreNew = !!res.more_new;
          R.rev = res.rev || 0;
          R.read = R.sentRead = res.read || 0;
          R.divider = res.unread ? R.read : 0;
          chatMerge(R, res.messages, false);
          if (R.moreNew) {
            var me = chatUser().id || 0, loadedNew = 0;
            R.msgs.forEach(function(m) { if (!m.tmp && m.uid != me && m.id > R.read) loadedNew++; });
            R.hidden = Math.max(0, (res.unread || 0) - loadedNew);
          }
          chatPaint(R.divider ? "divider" : "bottom");
        } else {
          if (res.rev) R.rev = Math.max(R.rev, res.rev);
          var r = chatMerge(R, res.messages, true);
          if (r.added.length) chatArrived(r.added);
          else if (r.changed) chatPaint(chatStick ? "bottom" : "keep");
        }
        // Eski server (yangilanish paytida) javobni ushlab turmaydi va
        // o'zgarish raqamini bermaydi - tinmay so'rab qolmaslik uchun kutamiz.
        var delay = (res.rev === undefined && Date.now() - started < 1500) ? 3000 : 0;
        setTimeout(function() { if (seq === chatSeq) chatPoll(); }, delay);
      })
      .catch(function() {
        if (seq !== chatSeq) return;
        chatFails++;
        chatSubUI();
        if (!R.loaded && chatFails === 2) chatPaint("bottom");
        setTimeout(function() { if (seq === chatSeq) chatPoll(); },
          Math.min(15000, 1000 * Math.pow(2, chatFails)));
      });
  }

  // Server har javobda: onlaynlar soni, kim yozmoqda, men bloklanganmanmi, (admin uchun) bloklar.
  function chatApplyLive(res) {
    if (res.online !== undefined) chatLive.online = res.online;
    if (res.typing) { chatLive.typing = res.typing; chatLive.until = Date.now() + 6500; }
    if (res.admin !== undefined && chatAdmin !== !!res.admin) { chatAdmin = !!res.admin; chatAdmUI(); }
    if (res.bans) {
      chatBans = {};
      res.bans.forEach(function(b) { chatBans[b.uid] = b.until; });
    }
    if (res.banned !== undefined) chatSetBanned(res.banned);
    if (res.peer) {
      chatPeers[res.peer.uid] = res.peer;
      chatLive.peerOnline = res.peer.online;
      chatLive.peerSeen = res.peer.seen || null;
      updateChatRoomUI();
    }
    if (res.peer_online !== undefined) chatLive.peerOnline = res.peer_online;
    if (res.peer_seen) chatLive.peerSeen = res.peer_seen;
    if (res.dm_state !== undefined) { chatDmState = res.dm_state; chatFootUI(); }
    chatSubUI();
    clearTimeout(chatLiveTimer);
    if (chatLive.typing.length) chatLiveTimer = setTimeout(chatSubUI, 6600);
  }

  function chatSubUI() {
    var el = $("chat-sub");
    if (!el) return;
    var t = Date.now() < chatLive.until ? chatLive.typing : [];
    el.classList.toggle("typing", t.length > 0 || (chatIsDm(chatRoom) && !!chatLive.peerOnline));
    el.innerHTML = "";
    if (chatRoom === "dms") return;
    if (chatFails > 1) { el.classList.remove("typing"); el.textContent = L("chatUlanmoqda"); return; }
    if (chatIsDm(chatRoom)) {
      // Shaxsiy suhbat: "yozmoqda" / "onlayn" / suhbatdoshning fakulteti.
      var p = chatPeerOf(chatRoom), ph = HOUSES[p.house];
      if (t.length) {
        el.appendChild(document.createTextNode(L("chatTypingDm")));
        var d2 = document.createElement("span");
        d2.className = "chat-dots";
        d2.innerHTML = "<i></i><i></i><i></i>";
        el.appendChild(d2);
      } else if (chatLive.peerOnline) {
        el.textContent = L("chatPeerOnline");
      } else if (chatSeenText(chatLive.peerSeen || p.seen)) {
        el.textContent = chatSeenText(chatLive.peerSeen || p.seen);
      } else if (ph) {
        el.textContent = cupHouseName(p.house);
      }
      return;
    }
    if (t.length) {
      var txt = t.length === 1 ? L("chatTyping1").replace("%s", t[0].name) :
                t.length === 2 ? L("chatTyping2").replace("%s", t[0].name).replace("%s", t[1].name) :
                L("chatTypingN").replace("%s", t.length);
      el.appendChild(document.createTextNode(txt));
      var dots = document.createElement("span");
      dots.className = "chat-dots";
      dots.innerHTML = "<i></i><i></i><i></i>";
      el.appendChild(dots);
    } else {
      var kimga = chatRoom === "global" ? L("chatHammaga") : chatLive.online > 1 ? cupHouseName(chatRoomHouse(chatRoom)) : cupHouseName(chatRoomHouse(chatRoom)) + " \u00b7 " + L("chatUyga");
      el.textContent = chatLive.online > 1 ? L("chatOnline").replace("%s", chatLive.online) + " \u00b7 " + kimga : kimga;
    }
  }

  function chatWhen(until) {
    var d = new Date(until);
    return chatDayLabel(d) + " " + chatHM(d);
  }

  // Bloklangan odam yozish maydoni o'rnida sababini ko'radi.
  function chatSetBanned(until) {
    chatBannedUntil = until === undefined ? false : until;
    var on = chatBannedUntil !== false;
    $("chat-banned").textContent = !on ? "" : chatBannedUntil ?
      L("chatBanned").replace("%s", chatWhen(chatBannedUntil)) : L("chatBannedForever");
    chatFootUI();
  }

  // Pastki qism: yozish maydoni, yoki chatdan blok izohi, yoki shaxsiy suhbat yopiqligi izohi.
  function chatFootUI() {
    var banned = chatBannedUntil !== false;
    var dmNo = !banned && chatIsDm(chatRoom) && chatDmState !== "ok";
    $("chat-banned").classList.toggle("hidden", !banned);
    var note = $("chat-dmnote");
    note.classList.toggle("hidden", !dmNo);
    note.innerHTML = "";
    if (dmNo) {
      var mine = chatDmState === "blocked_by_me";
      note.appendChild(document.createTextNode(L(mine ? "chatDmYouBlocked" : "chatDmClosed")));
      if (mine) {
        var p = chatPeerOf(chatRoom), btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = L("chatDmUnblock");
        btn.addEventListener("click", function() { chatBlock(p, false); });
        btn.className = "cf-tugma";
        note.appendChild(btn);
      }
    }
    $("chat-form").classList.toggle("hidden", banned || dmNo);
    $("chat-oyin").classList.toggle("hidden", !chatIsDm(chatRoom));
    if (banned || dmNo) { chatCancelCompose(); $("chat-at").classList.add("hidden"); }
  }

  // Pastdan chiqadigan tanlov oynasi (sozlamalar, bloklash).
  function chatSheet(title, note, items) {
    chatCloseMenu();
    var ov = document.createElement("div");
    ov.className = "chat-menu cf-past";
    var panel = document.createElement("div");
    panel.className = "chat-sheet du-info-p";      // du-info-p: umumiy oyna ko'rinishi va surib yopish
    var list = document.createElement("div");
    list.className = "chat-menu-list";
    if (title) {
      var t = document.createElement("div");
      t.className = "chat-sheet-t";
      t.textContent = title;
      list.appendChild(t);
    }
    if (note) {
      var n = document.createElement("div");
      n.className = "chat-sheet-n";
      n.textContent = note;
      list.appendChild(n);
    }
    items.forEach(function(it) {
      if (it.head) {
        var h = document.createElement("div");
        h.className = "chat-sheet-h";
        h.textContent = it.head;
        list.appendChild(h);
        return;
      }
      if (it.rasmlar) {                     // rasmli kataklar (o'yinga chaqirish)
        var g = chatEl("div", "cf-oyinlar");
        it.rasmlar.forEach(function(o) {
          var k = chatEl("button", ""), im = document.createElement("img");
          im.src = IMG_DIR + "hub/" + o.rasm + ".webp"; im.alt = "";
          k.appendChild(im);
          k.appendChild(chatEl("span", "", o.label));
          k.addEventListener("click", function() { chatCloseMenu(); o.fn(); });
          g.appendChild(k);
        });
        list.appendChild(g);
        return;
      }
      var btn = document.createElement("button");
      btn.type = "button";
      if (it.danger) btn.className = "danger";
      var ic = document.createElement("i");
      if (it.icon) { ic.innerHTML = it.icon; btn.appendChild(ic); }
      btn.appendChild(document.createTextNode(it.label));
      if (it.on) {
        var ck = document.createElement("span");
        ck.className = "chat-sheet-ck";
        ck.innerHTML = CHAT_SVG.check;
        btn.appendChild(ck);
      }
      btn.addEventListener("click", function() { chatCloseMenu(); it.fn(); });
      list.appendChild(btn);
    });
    panel.appendChild(list);
    ov.appendChild(panel);
    // Uzoq bosib qo'yib yuborilganda ayrim telefonlar shu joyga "bosildi" deb yuboradi - oyna darhol yopilib ketmasin
    ov.addEventListener("click", function(e) { if (e.target === ov && Date.now() - chatSuppressClick > 400) chatCloseMenu(); });
    $("scr-chat").appendChild(ov);
    chatMenuEl = ov;
  }

  function chatPrivacyLabel(v) {
    return L(v === "house" ? "chatDmHouse" : v === "none" ? "chatDmNone" : "chatDmAll");
  }

  // "Kim menga yoza oladi" + bloklanganlar ro'yxati.
  function chatPrivacySheet() {
    var set = chatDmSet || { privacy: "all", blocked: [] };
    var items = ["all", "house", "none"].map(function(v) {
      return { label: chatPrivacyLabel(v), on: set.privacy === v, fn: function() { chatSetPrivacy(v); } };
    });
    if (set.blocked.length) {
      items.push({ head: L("chatDmBlockedList") });
      set.blocked.forEach(function(p) {
        items.push({ icon: CHAT_SVG.unban, label: L("chatDmUnblock") + ": " + (p.name || "Sehrgar"),
                     fn: function() { chatBlock(p, false); } });
      });
    }
    chatSheet(L("chatDmWho"), L("chatDmWhoNote"), items);
  }

  function chatSetPrivacy(v) {
    chatAct("global", { action: "dm_privacy", value: v }).then(function(res) {
      if (!(res && res.ok)) { chatActFail(res); return; }
      chatDmSet = res.settings;
      if (chatRoom === "dms") chatLoadDms();
    }).catch(function() { chatActFail(); });
  }

  // Shaxsiy suhbat sarlavhasi bosilganda: bloklash / blokdan chiqarish.
  function chatOyinlar() {
    return [["chess", function() { chessAnnounce(chatRoom); }], ["duel", function() { duInvite(chatRoom); }], ["tosh", function() { tkInvite("tosh", chatRoom); }],
      ["mjang", function() { tkInvite("mjang", chatRoom); }], ["poyga", function() { tkInvite("poyga", chatRoom); }]].map(function(o) {
      return { rasm: o[0], label: gztTurNom(o[0]), fn: o[1] };
    });
  }
  function chatOyinSheet() { chatSheet(L("chatOyinga"), chatPeerOf(chatRoom).name || "Sehrgar", [{ rasmlar: chatOyinlar() }]); }
  function chatPeerSheet() {
    var p = chatPeerOf(chatRoom), blocked = chatDmState === "blocked_by_me";
    var q = [{ icon: CHAT_SVG.odam, label: odamX().peer, fn: function() { odamOpen(p.uid, p); } }];
    if (chatDmState === "ok" && chatBannedUntil === false) q.push({ head: L("chatOyinga") }, { rasmlar: chatOyinlar() });
    q.push(blocked ?
      { icon: CHAT_SVG.unban, label: L("chatDmUnblock"), fn: function() { chatBlock(p, false); } } :
      { icon: CHAT_SVG.ban, label: L("chatDmBlock"), danger: true, fn: function() { chatBlock(p, true); } });
    chatSheet(p.name || "Sehrgar", null, q);
  }

  function chatBlock(p, on) {
    function go() {
      chatAct("global", { action: on ? "block" : "unblock", uid: p.uid }).then(function(res) {
        if (!(res && res.ok)) { chatActFail(res); return; }
        chatDmSet = res.settings;
        showToast(L(on ? "chatBanDone" : "chatUnbanDone").replace("%s", p.name || "Sehrgar"), "ok");
        if (chatIsDm(chatRoom) && chatPeerOf(chatRoom).uid == p.uid) {
          // Holatni serverdan qayta olamiz (blokdan chiqqach ham sozlama yopiq bo'lishi mumkin).
          chatResetRoom(chatRoom);
          chatPaint("bottom");
          chatPoll();
        } else if (chatRoom === "dms") {
          chatLoadDms();
        }
      }).catch(function() { chatActFail(); });
    }
    if (!on) { go(); return; }
    var ask = L("chatDmBlockAsk").replace("%s", p.name || "Sehrgar");
    testAsk(ask, go);
  }

  // "Yozmoqda" - 4 soniyada bir martadan ko'p yuborilmaydi.
  function chatTyping() {
    if (chatBannedUntil !== false || (chatCompose && chatCompose.mode === "edit")) return;
    if (chatIsDm(chatRoom) && chatDmState !== "ok") return;
    if (!$("chat-input").value.trim() || Date.now() - chatTypingSent < 4000) return;
    chatTypingSent = Date.now();
    chatAct(chatRoom, { action: "typing" }).catch(function() {});
  }

  // Admin: bloklash / blokdan chiqarish.
  function chatBanAct(m, hours, unban) {
    function go() {
      var body = { action: unban ? "unban" : "ban", uid: m.uid };
      if (hours) body.hours = hours;
      chatAct(chatRoom, body).then(function(res) {
        if (!(res && res.ok)) { chatActFail(res); return; }
        chatApplyLive({ bans: res.bans });
        showToast(L(unban ? "chatUnbanDone" : "chatBanDone").replace("%s", m.name || "Sehrgar"), "ok");
      }).catch(function() { chatActFail(); });
    }
    if (unban) { go(); return; }
    var ask = L("chatBanAsk").replace("%s", m.name || "Sehrgar");
    testAsk(ask, go);
  }

  // Uzoq ochiq turgan xonada ro'yxat o'sib, har xabarda qayta chizish sekinlashadi. Odam pastda turganda eng eskilari tashlanadi -
  // tepaga surilsa chatLoadOlder ularni qayta oladi. O'qilmagan, yuborilayotgan yoki javob yozilayotgan xabar kesilmaydi.
  function chatKes(R) {
    if (!chatStick || R.moreNew || R.loadingOld || chatPress || chatMenuEl || R.msgs.length <= 200) return;
    var kes = R.msgs.slice(0, -100), me = chatUser().id || 0, jb = chatCompose ? String(chatCompose.id) : "";
    if (kes.some(function(m) { return m.tmp || (m.uid != me && m.id > R.read) || String(m.id) === jb; })) return;
    if (R.divider && kes.some(function(m) { return m.uid != me && m.id > R.divider; })) R.divider = 0;
    R.msgs = R.msgs.slice(-100);
    R.more = true;
  }

  function chatArrived(added) {
    var me = chatUser().id || 0;
    added.forEach(function(m) { if (m.uid != me) chatNewIds[m.id] = true; });
    chatKes(chatRooms[chatRoom]);
    chatPaint(chatStick ? "bottom" : "keep");
  }

  // O'qilmaganlar ko'p bo'lsa pastga surgan sari keyingi sahifa yuklanadi.
  function chatLoadNewer() {
    var room = chatRoom, R = chatRooms[room], d = chatInitData(), after = chatLastId(R);
    if (!d || !after) return;
    R.loadingNew = true;
    chatGet({ room: room, after: after })
      .then(function(res) {
        R.loadingNew = false;
        if (!(res && res.ok)) { R.newFail = Date.now(); return; }
        var me = chatUser().id || 0;
        chatMerge(R, res.messages, false).added.forEach(function(m) {
          if (m.uid != me && R.hidden > 0) R.hidden--;
        });
        R.moreNew = !!res.more_new;
        if (!R.moreNew) { R.hidden = 0; R.hiddenIds = {}; }
        if (chatRoom === room) chatPaint("keep");
      })
      .catch(function() { R.loadingNew = false; R.newFail = Date.now(); });
  }

  // Eng so'nggi xabarlarga o'tish (o'rtadan pastdagi tugma yoki xabar yozganda).
  function chatJumpLatest() {
    chatResetRoom(chatRoom, true);
    chatPaint("bottom");
    chatPoll();
  }

  function chatLoadOlder() {
    var room = chatRoom, R = chatRooms[room], d = chatInitData(), before = chatFirstId(R);
    if (!d || !before) return;
    R.loadingOld = true;
    chatPaint("prepend");
    chatGet({ room: room, before: before })
      .then(function(res) {
        R.loadingOld = false;
        if (res && res.ok) {
          R.more = !!res.more;
          chatMerge(R, res.messages, false);
        } else {
          R.oldFail = Date.now();
        }
        if (chatRoom === room) chatPaint("prepend");
      })
      .catch(function() {
        R.loadingOld = false;
        R.oldFail = Date.now();
        if (chatRoom === room) chatPaint("prepend");
      });
  }

  function chatSend() {
    var inp = $("chat-input");
    var text = (inp.value || "").trim();
    if (!text) return;
    if (text.length > 1000) { showToast(L("chatLong")); return; }
    var R = chatRooms[chatRoom];
    $("chat-at").classList.add("hidden");
    if (chatCompose && chatCompose.mode === "edit") {
      var em = chatFind(R, chatCompose.id);
      chatCancelCompose();
      if (em && em.text !== text) chatEdit(em, text);
      return;
    }
    var reply = null;
    if (chatCompose && chatCompose.mode === "reply") {
      var rm = chatFind(R, chatCompose.id);
      if (rm) reply = { id: rm.id, uid: rm.uid, name: rm.name, house: rm.house, text: String(rm.text).slice(0, 120), kind: rm.kind };
      chatCancelCompose();
    }
    if (R.moreNew) { chatJumpLatest(); R = chatRooms[chatRoom]; }
    var u = chatUser();
    var m = {
      tmp: true, anim: true, st: "sending",
      id: "t" + Date.now(),
      cid: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      uid: u.id || 0, name: u.first_name || "Sehrgar", house: cupMe().house,
      text: text, time: new Date().toISOString(), reply: reply
    };
    R.msgs.push(m);
    inp.value = "";
    chatGrow();
    chatSendState();
    chatPaint("bottom");
    chatPost(chatRoom, m);
  }

  // Internet uzilsa o'zi 2 marta qayta urinadi; server cid bo'yicha
  // takrorni taniydi, shuning uchun xabar ikki marta chiqmaydi.
  function chatPost(room, m) {
    var R = chatRooms[room];
    if (m.st !== "sending") {
      m.st = "sending";
      m.err = "";
      if (chatRoom === room) chatPaint("keep");
    }
    hpPost(API_CHAT, { text: m.text, room: room, cid: m.cid, v: 2, reply_to: m.reply ? m.reply.id : undefined }).then(function(r) { return r.json(); })
      .then(function(res) {
        m.tries = 0;
        if (res && res.ok && (res.message || res.messages)) {
          try { sqDone("chat"); } catch (e) {}
          try { yqHodisa("chat"); } catch (e) {}
          R.msgs = R.msgs.filter(function(x) { return x !== m; });
          if (res.message) {
            res.message.cid = m.cid;
            R.read = R.sentRead = Math.max(R.read, res.message.id);
            R.divider = 0;
          }
          chatMerge(R, res.message ? [res.message] : res.messages, false);
        } else if (res && res.error === "slow") {
          m.st = "failed";
          m.err = L("chatSlow").replace("%s", res.retry || 5);
        } else if (res && res.error === "banned") {
          m.st = "failed";
          m.err = "";
          chatSetBanned(res.until);
        } else if (res && (res.error === "dm_closed" || res.error === "dm_blocked_by_me")) {
          m.st = "failed";
          m.err = "";
          chatDmState = res.error.slice(3);
          chatFootUI();
        } else {
          m.st = "failed";
          m.err = L("chatFailed");
        }
        if (chatRoom === room) chatPaint(chatStick ? "bottom" : "keep");
      })
      .catch(function() {
        m.tries = (m.tries || 0) + 1;
        if (m.tries < 3) { setTimeout(function() { chatPost(room, m); }, 1500 * m.tries); return; }
        m.tries = 0;
        m.st = "failed";
        m.err = L("chatFailed");
        if (chatRoom === room) chatPaint("keep");
      });
  }

  // Tahrir, o'chirish, reaksiya - bitta manzil, "action" bilan.
  function chatAct(room, body) {
    body.room = room;
    return hpPost(API_CHAT, body).then(function(r) { return r.json(); });
  }

  function chatActFail(res) {
    var e = res && res.error;
    if (e === "banned") { chatSetBanned(res.until); return; }
    if (e === "dm_closed" || e === "dm_blocked_by_me") { chatDmState = e.slice(3); chatFootUI(); return; }
    showToast(e === "slow" ? L("chatSlowAct").replace("%s", res.retry || 5) :
              e === "too_old" ? L("chatTooOld") : L("chatActFail"));
  }

  // Bir odam - bir xabarga bitta reaksiya; o'sha belgini qayta bosish uni olib tashlaydi.
  // Ekranda darhol ko'rinadi, server rad etsa - qaytariladi.
  function chatReact(m, emoji) {
    if (m.tmp) return;
    try { sqDone("chat"); } catch (e) {}
    var room = chatRoom, R = chatRooms[room], saved = JSON.stringify(m.reactions || []);
    var list = JSON.parse(saved), had = null;
    list.forEach(function(r) { if (r.me) { had = r.e; r.n--; r.me = false; } });
    if (had !== emoji) {
      var ex = list.filter(function(r) { return r.e === emoji; })[0];
      if (ex) { ex.n++; ex.me = true; } else list.push({ e: emoji, n: 1, me: true });
    }
    m.reactions = list.filter(function(r) { return r.n > 0; });
    chatHaptic("light");
    chatPaint(chatStick ? "bottom" : "keep");
    function undo(res) {
      m.reactions = JSON.parse(saved);
      chatActFail(res);
      if (chatRoom === room) chatPaint("keep");
    }
    chatAct(room, { action: "react", id: m.id, emoji: emoji }).then(function(res) {
      if (!(res && res.ok && res.message)) { undo(res); return; }
      chatMerge(R, [res.message], false);
      if (chatRoom === room) chatPaint(chatStick ? "bottom" : "keep");
    }).catch(function() { undo(); });
  }

  function chatEdit(m, text) {
    var room = chatRoom, R = chatRooms[room], oldText = m.text, oldEd = m.edited;
    m.text = text;
    m.edited = true;
    chatPaint("keep");
    function undo(res) {
      m.text = oldText;
      m.edited = oldEd;
      chatActFail(res);
      if (chatRoom === room) chatPaint("keep");
    }
    chatAct(room, { action: "edit", id: m.id, text: text }).then(function(res) {
      if (!(res && res.ok && res.message)) { undo(res); return; }
      chatMerge(R, [res.message], false);
      if (chatRoom === room) chatPaint("keep");
    }).catch(function() { undo(); });
  }

  function chatDelete(m) {
    var room = chatRoom, R = chatRooms[room];
    function go() {
      R.msgs = R.msgs.filter(function(x) { return x !== m; });
      chatPaint("keep");
      if (m.tmp) return;
      function undo(res) {
        chatMerge(R, [m], false);
        chatActFail(res);
        if (chatRoom === room) chatPaint("keep");
      }
      chatAct(room, { action: "delete", id: m.id }).then(function(res) {
        if (!(res && res.ok)) undo(res);
      }).catch(function() { undo(); });
    }
    if (m.tmp) { go(); return; }
    testAsk(L("chatDeleteAsk"), go);
  }

  function chatCopy(text) {
    function done() { showToast(L("chatCopied"), "ok"); }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (e) {}
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  }

  function chatJump(id) {
    var el = $("chat-messages").querySelector('.cm[data-id="' + id + '"]');
    if (!el) { showToast(L("chatNotLoaded")); return; }
    el.scrollIntoView({ block: "center", behavior: "smooth" });
    el.classList.remove("flash");
    void el.offsetWidth;
    el.classList.add("flash");
  }

  // Yozish maydoni ustidagi "Javob: ..." yoki "Tahrirlash" tasmasi.
  function chatShowBar(icon, title, text) {
    $("chat-bar-ic").innerHTML = icon;
    $("chat-bar-t").textContent = title;
    $("chat-bar-s").textContent = text;
    $("chat-bar").classList.remove("hidden");
    var box = $("chat-messages");
    if (chatStick) box.scrollTop = box.scrollHeight;
  }

  function chatStartReply(m) {
    if (m.tmp) return;
    if (chatCompose && chatCompose.mode === "edit") $("chat-input").value = "";
    chatCompose = { mode: "reply", id: m.id };
    chatShowBar(CHAT_SVG.reply, L("chatReplyTo").replace("%s", m.name || "Sehrgar"), m.kind === "join" ? L("chatJoinQuote") : m.text);
    chatSendState();
    $("chat-input").focus();
  }

  function chatStartEdit(m) {
    var inp = $("chat-input");
    chatCompose = { mode: "edit", id: m.id };
    chatShowBar(CHAT_SVG.edit, L("chatEditing"), m.text);
    inp.value = m.text;
    chatGrow();
    chatSendState();
    inp.focus();
    try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) {}
  }

  function chatCancelCompose() {
    if (!chatCompose) return;
    if (chatCompose.mode === "edit") $("chat-input").value = "";
    chatCompose = null;
    $("chat-bar").classList.add("hidden");
    chatGrow();
    chatSendState();
  }

  function chatCanEdit(m) { return !m.tmp && Date.now() - chatDate(m).getTime() < CHAT_EDIT_MS; }

  function chatCloseMenu() {
    if (chatMenuEl) { chatMenuEl.remove(); chatMenuEl = null; }
  }

  // Bosib ushlab turilganda: tepada reaksiyalar, pastda amallar.
  function chatMenu(m, bub) {
    chatCloseMenu();
    chatHaptic("medium");
    var own = m.uid == (chatUser().id || 0);
    var ov = document.createElement("div");
    ov.className = "chat-menu";
    var panel = document.createElement("div");
    panel.className = "chat-menu-box";
    if (!m.tmp && chatBannedUntil === false) {
      var mineR = (m.reactions || []).filter(function(r) { return r.me; })[0];
      var rx = document.createElement("div");
      rx.className = "chat-menu-rx";
      CHAT_REACTS.forEach(function(e) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = e;
        if (mineR && mineR.e === e) btn.className = "on";
        btn.addEventListener("click", function() { chatCloseMenu(); chatReact(m, e); });
        rx.appendChild(btn);
      });
      panel.appendChild(rx);
    }
    // Uch guruh (egasi, 2026-10-10): xabar amallari / odam (ismi bilan) / o'chirish va bloklash. Bo'sh guruh chizilmaydi.
    function guruh() {
      var g = document.createElement("div");
      g.className = "chat-menu-list";
      return g;
    }
    function item(g, icon, label, fn, danger, ong) {
      var btn = document.createElement("button");
      btn.type = "button";
      if (danger) btn.className = "danger";
      var ic = document.createElement("i");
      ic.innerHTML = icon;
      btn.appendChild(ic);
      btn.appendChild(document.createTextNode(label));
      var r = null;
      if (ong != null) {
        r = document.createElement("small");
        r.className = "chat-menu-r";
        r.textContent = ong;
        btn.appendChild(r);
      }
      btn.addEventListener("click", function() { chatCloseMenu(); fn(); });
      g.appendChild(btn);
      return r;
    }
    var gx = guruh(), go = guruh(), ga = guruh();
    // 1) Xabar
    if (!m.tmp && chatBannedUntil === false) item(gx, CHAT_SVG.reply, L("chatReply"), function() { chatStartReply(m); });
    if (!m.kind) item(gx, CHAT_SVG.copy, L("chatCopy"), function() { chatCopy(m.text); });
    if (own && chatCanEdit(m) && !m.chess && !m.duel && !m.tosh && !m.mjang && !m.poyga && !m.kind) item(gx, CHAT_SVG.edit, L("chatEdit"), function() { chatStartEdit(m); });
    // «Kim o'qidi» faqat xabar egasiga va adminga (yonida soni); reaksiyalar hammaga
    if (!m.tmp && (own || chatAdmin)) {
      var soni = item(gx, CHAT_SVG.oqildi, L("chatWhoRead"), function() { chatInfo(m, "read"); }, false, "");
      chatAct(chatRoom, { action: "info", id: m.id }).then(function(res) {
        if (res && res.ok && res.can_read && soni.isConnected) soni.textContent = L("chatReadCnt").replace("%s", res.readers_n);
      }).catch(function() {});
    }
    if (!m.tmp && m.reactions && m.reactions.length) {
      var rn = 0;
      m.reactions.forEach(function(r) { rn += r.n || 0; });
      item(gx, CHAT_SVG.kayfiyat, L("chatReacts"), function() { chatInfo(m, "react"); }, false, rn ? String(rn) : null);
    }
    var vd = chatDate(m), vaqt = chatEl("div", "cf-vaqt", chatDayLabel(vd) + ", " + chatHM(vd));
    // 2) Odam (o'z xabarida yo'q)
    if (!own && !m.tmp) {
      var hh = HOUSES[m.house] || {}, bosh = document.createElement("div");
      bosh.className = "chat-menu-h";
      var ism = document.createElement("b");
      ism.textContent = m.name || "Sehrgar";
      if (hh.accent) ism.style.color = hh.accent;
      bosh.appendChild(ism);
      if (HOUSES[m.house]) bosh.appendChild(document.createTextNode(" · " + cupHouseName(m.house)));
      go.appendChild(bosh);
      item(go, CHAT_SVG.odam, odamX().peer, function() { odamOpen(m.uid, { name: m.name, house: m.house }); });
      if (!chatIsDm(chatRoom)) item(go, CHAT_SVG.dm, L("chatWrite"), function() { chatOpenDm({ uid: m.uid, name: m.name, house: m.house }); });
    }
    // 3) O'chirish va bloklash
    if (own || (chatAdmin && !m.tmp)) item(ga, CHAT_SVG.trash, L("chatDelMsg"), function() { chatDelete(m); }, true);
    if (chatAdmin && !own && !m.tmp) {
      if (m.uid in chatBans) {
        item(ga, CHAT_SVG.unban, L("chatUnban"), function() { chatBanAct(m, 0, true); });
      } else {
        // Bitta band: bosilganda muddat so'raladi (24 soat / butunlay)
        item(ga, CHAT_SVG.ban, L("chatBlockOne"), function() {
          chatSheet(m.name || "Sehrgar", null, [
            { icon: CHAT_SVG.ban24, label: L("chatBan24"), fn: function() { chatBanAct(m, 24); } },
            { icon: CHAT_SVG.ban, label: L("chatBanForever"), danger: true, fn: function() { chatBanAct(m, 0); } }]);
        }, true, L("chatBlockS") + " ›");
      }
    }
    if (gx.querySelector("button")) gx.appendChild(vaqt);
    [gx, go, ga].forEach(function(g) { if (g.querySelector("button")) panel.appendChild(g); });
    ov.appendChild(panel);
    // Uzoq bosib qo'yib yuborilganda ayrim telefonlar shu joyga "bosildi" deb yuboradi - oyna darhol yopilib ketmasin
    ov.addEventListener("click", function(e) { if (e.target === ov && Date.now() - chatSuppressClick > 400) chatCloseMenu(); });
    ov.addEventListener("contextmenu", function(e) { e.preventDefault(); chatCloseMenu(); });

    // Bosilgan xabarning nusxasi xiralashgan fon ustida aniq turadi (Telegramdagidek).
    var host = $("scr-chat"), hr = host.getBoundingClientRect(), r = bub.getBoundingClientRect();
    var ghost = document.createElement("div");
    ghost.className = bub.closest(".cm").className.replace(/\b(new|flash)\b/g, "") + " cm-ghost";
    ghost.style.left = (r.left - hr.left) + "px";
    ghost.style.top = (r.top - hr.top) + "px";
    ghost.style.width = Math.ceil(r.width + 1) + "px";
    ghost.appendChild(bub.cloneNode(true));
    ov.insertBefore(ghost, panel);
    host.appendChild(ov);
    chatMenuEl = ov;

    var W = hr.width, H = hr.height, x = r.left - hr.left, y = r.top - hr.top;
    var bw = panel.offsetWidth, bh = panel.offsetHeight;
    var left = Math.max(8, Math.min(W - bw - 8, own ? x + r.width - bw : x));
    var top = y + r.height + 8;
    if (top + bh > H - 8) top = y - bh - 8;
    if (top < 8) {                               // yuqoriga ham, pastga ham sig'masa: xabar nusxasi menyu tepasiga ko'chadi
      top = Math.max(8, H - bh - 12);
      ghost.style.top = Math.max(8, Math.min(y, top - r.height - 8)) + "px";
    }
    panel.style.left = left + "px";
    panel.style.top = top + "px";
  }

  // "@" yozilganda shu xonada yozgan odamlarning ismlari taklif qilinadi.
  function chatAtUpdate() {
    var inp = $("chat-input"), bar = $("chat-at");
    var head = inp.value.slice(0, inp.selectionStart == null ? inp.value.length : inp.selectionStart);
    var mt = head.match(/(^|\s)@([^\s@]*)$/);
    bar.innerHTML = "";
    if (!mt) { bar.classList.add("hidden"); return; }
    var q = mt[2].toLowerCase(), me = chatUser().id || 0, seen = {}, names = [], R = chatRooms[chatRoom] || chatNewRoom();
    for (var i = R.msgs.length - 1; i >= 0 && names.length < 6; i--) {
      var m = R.msgs[i], nm = String(m.name || "").split(/\s+/)[0], key = nm.toLowerCase();
      if (m.uid == me || !nm || seen[key]) continue;
      seen[key] = true;
      if (key.indexOf(q) === 0) names.push(nm);
    }
    if (!names.length) { bar.classList.add("hidden"); return; }
    names.forEach(function(nm) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "@" + nm;
      function pick(e) {
        e.preventDefault();
        var pos = inp.selectionStart == null ? inp.value.length : inp.selectionStart;
        var left = inp.value.slice(0, pos).replace(/@([^\s@]*)$/, "@" + nm + " ");
        inp.value = left + inp.value.slice(pos);
        try { inp.setSelectionRange(left.length, left.length); } catch (err) {}
        inp.focus();
        chatGrow();
        chatSendState();
        bar.classList.add("hidden");
      }
      btn.addEventListener("mousedown", function(e) { e.preventDefault(); });
      btn.addEventListener("touchend", pick);
      btn.addEventListener("click", pick);
      bar.appendChild(btn);
    });
    bar.classList.remove("hidden");
  }

  function setChatRoom(room) {
    if (chatRoom === room) return;
    chatRoom = room;
    if (room !== "dms") chatResetRoom(room);
    chatLive = { typing: [], online: 0, until: 0 };
    chatDmState = "ok";
    chatCancelCompose();
    $("chat-at").classList.add("hidden");
    updateChatRoomUI();
    chatSubUI();
    chatShowView();
    chatFootUI();
    if (room === "dms") {
      if (!chatDmIzi) chatDmKut();
      chatSeq++;
      if (chatCtl) { try { chatCtl.abort(); } catch (e) {} chatCtl = null; }
      chatLoadDms();
    } else {
      chatPaint("bottom");
      chatPoll();
    }
    chatRefreshCounts();
  }

  // Suhbatlar ro'yxati yoki xabarlar oynasi.
  function chatShowView() {
    var list = chatRoom === "dms";
    $("chat-messages").classList.toggle("hidden", list);
    $("chat-dms").classList.toggle("hidden", !list);
    $("scr-chat").querySelector(".chat-foot").classList.toggle("hidden", list);
    if (list) $("chat-down").classList.add("hidden");
    clearInterval(chatDmTimer);
    if (list) chatDmTimer = setInterval(chatTaymer(function() { return chatDmTimer; }, chatLoadDms), 8000);
  }

  function chatOpenDm(peer) {
    if (!peer || peer.uid == (chatUser().id || 0)) return;
    chatPeers[peer.uid] = chatPeers[peer.uid] || peer;
    chatClosePeople();
    setChatRoom("dm:" + peer.uid);
  }

  var chatDmIzi = "";         // ekrandagi suhbatlar ro'yxatining izi: o'zgarmasa qayta chizilmaydi
  function chatDmKut() { chatDmIzi = ""; chatJoyla($("chat-dms"), [chatSkelet(6, true)]); }
  function chatLoadDms() {
    var d = chatInitData();
    if (!d) return;
    chatGet({ dms: 1 })
      .then(function(res) {
        if (!(res && res.ok) || chatRoom !== "dms") return;
        res.dms.forEach(function(x) { chatPeers[x.peer.uid] = x.peer; });
        if (res.settings) chatDmSet = res.settings;
        chatRenderDms(res.dms);
      }).catch(function() {
        if (chatRoom !== "dms" || chatDmIzi) return;
        chatJoyla($("chat-dms"), [chatXato(function() { chatDmKut(); chatLoadDms(); })]);
      });
  }

  // Bitta odam qatori: belgisi (onlayn bo'lsa yashil nuqta), ismi, unvoni, izoh, o'ng tomon. o: {vaqt, badge, gerb}
  function chatPersonRow(p, sub, subOn, right, badge, o) {
    o = o || {};
    var row = chatEl("button", "pp" + (badge ? " yangi" : ""));
    var av = chatAv(p, !o.gerbsiz, "orta");
    if (p.online) av.className += " on";
    var tx = chatEl("span", "pp-tx"), bosh = chatEl("span", "pp-1");
    bosh.appendChild(chatEl("b", "", p.name || "Sehrgar"));
    unvonBelgi(bosh, p);
    tx.appendChild(bosh);
    if (sub) tx.appendChild(chatEl("span", "pp-2" + (subOn ? " on" : ""), sub));
    var r = chatEl("span", "pp-r");
    if (right) r.appendChild(typeof right === "string" ? chatEl("span", "", right) : right);
    if (badge) r.appendChild(chatEl("span", "pp-n", chatBadge(badge)));
    row.appendChild(av);
    row.appendChild(tx);
    row.appendChild(r);
    return row;
  }

  function chatRenderDms(list) {
    var box = $("chat-dms"), me = chatUser().id || 0, izi = lang + JSON.stringify([list, chatDmSet]) + new Date().getHours();
    if (izi === chatDmIzi) return;
    chatDmIzi = izi;
    var q = [];
    if (!list.length) {
      var empty = chatEl("div", "cf-bosh-h");
      var ic = chatEl("span", "cf-bosh-ic"); ic.innerHTML = CHAT_SVG.xat;
      empty.appendChild(ic);
      empty.appendChild(chatEl("p", "", L("chatDmEmpty")));
      var go = chatEl("button", "cf-tugma asosiy", L("chatDmFind"));
      go.addEventListener("click", function() { chatOpenPeople("global", true); });
      empty.appendChild(go);
      q.push(empty);
    } else {
      var today = chatDayKey(new Date()), ro = chatEl("div", "cf-ro");
      list.forEach(function(x) {
        var d = chatDate(x.last), when = chatDayKey(d) === today ? chatHM(d) : chatDayLabel(d);
        var row = chatPersonRow(x.peer, (x.last.uid == me ? L("chatDmYou") : "") + x.last.text, false, when, x.unread);
        row.addEventListener("click", function() { chatOpenDm(x.peer); });
        ro.appendChild(row);
      });
      q.push(ro);
      var ya = chatEl("button", "cf-yangi"), yi = chatEl("i"); yi.innerHTML = CHAT_SVG.edit;
      ya.appendChild(yi);
      ya.appendChild(document.createTextNode(L("chatYangiDm")));
      ya.addEventListener("click", function() { chatOpenPeople("global", true); });
      q.push(ya);
    }
    var set = chatEl("button", "cf-sozlama"), si = chatEl("i"); si.innerHTML = CHAT_SVG.lock;
    set.appendChild(si);
    set.appendChild(chatEl("span", "", L("chatDmWhoShort")));
    set.appendChild(chatEl("em", "", chatPrivacyLabel(chatDmSet && chatDmSet.privacy)));
    set.addEventListener("click", chatPrivacySheet);
    q.push(set);
    chatJoyla(box, q);
  }

  // A'zolar qatorida qisqa vaqt: "3 daqiqa oldin", "5 soat oldin", "kecha 21:10"
  function chatSeenQisqa(iso) {
    var d = new Date(iso || 0), daq = Math.floor((Date.now() - d.getTime()) / 60000);
    if (!iso || isNaN(d.getTime())) return "";
    if (daq < 1) return L("chatHozirO");
    if (daq < 60) return L("chatDaqO").replace("%s", daq);
    if (daq < 720) return L("chatSoatO").replace("%s", Math.floor(daq / 60));
    if (daq > 60 * 24 * 60) return L("chatSeenLong");
    return chatDayLabel(d).toLowerCase() + (daq < 2880 ? " " + chatHM(d) : "");
  }

  // A'zolar oynasi: xonadagi hamma (Katta zalda - fakultet bo'yicha saralash).
  // yangi - yangi shaxsiy suhbat uchun odam tanlash: sarlavha shuni aytadi, o'zining qatori yo'q.
  function chatOpenPeople(room, yangi) {
    var me = cupMe();
    chatPeople = { room: room, list: null, filter: "all", yangi: !!yangi };
    $("chat-people-q").value = "";
    $("chat-people-title").textContent = yangi ? L("chatYangiDm") : room === "global" ? L("chatGlobalTitle") : cupHouseName(chatRoomHouse(room));
    $("chat-people-sub").textContent = yangi ? L("chatKimga") : "";
    $("chat-people-f").innerHTML = "";
    chatJoyla($("chat-people-list"), [chatSkelet(8, true)]);
    $("chat-people-list").scrollTop = 0;
    $("chat-people").classList.remove("hidden");
    chatGet({ members: room })
      .then(function(res) {
        if (!chatPeople || chatPeople.room !== room || !(res && res.ok)) return;
        chatPeople.list = res.members;
        chatRenderPeople();
      }).catch(function() {
        if (chatPeople && chatPeople.room === room && !chatPeople.list) chatJoyla($("chat-people-list"), [chatXato(function() { chatOpenPeople(room, yangi); })]);
      });
  }

  function chatClosePeople() {
    chatPeople = null;
    $("chat-people").classList.add("hidden");
    chatCloseInfo();
  }

  /* Xabar haqida: kim reaksiya bosgan va kim o'qigan. Server: POST {action: "info", id}. Qator bosilsa - profili. */
  var chatInfoId = 0;
  function chatCloseInfo() { chatInfoId = 0; $("chat-info").classList.add("hidden"); }
  function chatInfo(m, avval) {
    chatInfoId = m.id;
    $("chat-info-title").textContent = L("chatInfoT");
    $("chat-info-sub").textContent = "";
    var box = $("chat-info-list");
    chatJoyla(box, [chatSkelet(5, true)]);
    $("chat-info").classList.remove("hidden");
    chatAct(chatRoom, { action: "info", id: m.id }).then(function(res) {
      if (chatInfoId !== m.id) return;
      if (!(res && res.ok)) { box.innerHTML = ""; box.appendChild(chatHint(L("chatNobody"))); return; }
      chatInfoRender(res, avval);
    }).catch(function() { if (chatInfoId === m.id) { box.innerHTML = ""; box.appendChild(chatHint(L("chatNobody"))); } });
  }
  function chatInfoRender(res, avval) {
    var box = $("chat-info-list"), me = chatUser().id || 0;
    box.innerHTML = "";
    $("chat-info-sub").textContent = res.can_read ? L("chatInfoSub").replace("%s", res.readers_n) : "";
    function bolim(sarlavha, royxat, ong) {
      var t = document.createElement("div");
      t.className = "ci-t";
      t.textContent = sarlavha;
      box.appendChild(t);
      royxat.forEach(function(p) {
        var row = chatPersonRow(p, p.uid == me ? L("chatYou") : (HOUSES[p.house] ? cupHouseName(p.house) : ""), false, ong ? ong(p) : "");
        row.addEventListener("click", function() { odamOpen(p.uid, { name: p.name, house: p.house }); });
        box.appendChild(row);
      });
    }
    var reak = function() { if (res.reactions.length) bolim(L("chatReactN").replace("%s", res.reactions.length), res.reactions, function(p) { return p.e; }); };
    var oqi = function() {
      if (!res.can_read) return;
      bolim(L("chatReadN").replace("%s", res.readers_n), res.readers);
      if (!res.readers.length) box.appendChild(chatHint(L("chatNoRead")));
    };
    if (avval === "react") { reak(); oqi(); } else { oqi(); reak(); }
  }

  function chatRenderPeople() {
    if (!chatPeople || !chatPeople.list) return;
    var me = chatUser().id || 0, f = chatPeople.filter;
    var all = chatPeople.yangi ? chatPeople.list.filter(function(m) { return m.uid != me; }) : chatPeople.list;
    var q = $("chat-people-q").value.trim().toLowerCase();
    var fb = $("chat-people-f");
    fb.innerHTML = "";
    fb.classList.toggle("hidden", chatPeople.room !== "global");
    if (chatPeople.room === "global") {
      ["all"].concat(CHAT_HOUSES).forEach(function(h) {
        var n = h === "all" ? all.length : all.filter(function(m) { return m.house === h; }).length;
        var btn = chatEl("button", f === h ? "on" : ""), im = h === "all" ? null : cupCrestImg(h, 0);
        btn.setAttribute("aria-pressed", f === h ? "true" : "false");
        if (im) { btn.appendChild(im); btn.setAttribute("aria-label", cupHouseName(h) + ", " + n); btn.style.setProperty("--pp-rgb", HOUSES[h].rgb); }
        else btn.appendChild(chatEl("span", "", L("chatAll")));
        btn.appendChild(chatEl("b", "", String(n)));
        btn.addEventListener("click", function() { chatPeople.filter = h; chatRenderPeople(); $("chat-people-list").scrollTop = 0; });
        fb.appendChild(btn);
      });
    }
    var list = all.filter(function(m) {
      return (f === "all" || m.house === f) && (!q || String(m.name).toLowerCase().indexOf(q) >= 0);
    });
    // Onlaynlar tepada, keyin oxirgi marta onlayn bo'lgani bo'yicha (yangisi tepada);
    // hech qachon ko'rinmaganlar oxirida, kubok ballari bo'yicha (server tartibi).
    function seenMs(m) { var t = m.seen ? new Date(m.seen).getTime() : 0; return isNaN(t) ? 0 : t; }
    list = list.map(function(m, i) { return { m: m, i: i }; }).sort(function(a, b) {
      if (!!a.m.online !== !!b.m.online) return a.m.online ? -1 : 1;
      var d = seenMs(b.m) - seenMs(a.m);
      return d || a.i - b.i;
    }).map(function(x) { return x.m; });
    var online = list.filter(function(m) { return m.online; }).length;
    if (!chatPeople.yangi) $("chat-people-sub").textContent = L("chatMembersSub").replace("%s", list.length).replace("%s", online);
    var box = $("chat-people-list");
    if (!list.length) { chatJoyla(box, [chatHint(L("chatNobody"))]); return; }
    // Ro'yxat bo'lib-bo'lib chiziladi (jonlida 600 dan ortiq a'zo): oxiriga yaqinlashganda davomi qo'shiladi
    var nodes = [], bor = 0, royxat = chatPeople;
    function qator(m) {
      var mine = m.uid == me, uy = chatPeople.room !== "global", ball = chatEl("span", "cf-ball");
      ball.appendChild(chatEl("b", "", String(m.points || 0)));
      ball.appendChild(document.createTextNode(" " + L("chatBall")));
      var sub = (mine ? L("chatYou") + " \u00b7 " : "") + (m.online ? L("chatPeerOnline") : chatSeenQisqa(m.seen));
      sub = sub.replace(/ \u00b7 $/, "") || (uy ? "" : cupHouseName(m.house));
      // A'zo bosilsa - PROFILI ochiladi (egasi, 2026-10-10); xabar yozish profil ichidagi tugmada
      var row = chatPersonRow(m, sub, m.online, ball, 0, { gerbsiz: uy });
      if (mine) row.className += " men";
      row.addEventListener("click", function() { odamOpen(m.uid, { name: m.name, house: m.house }); });
      return row;
    }
    function davom() {
      if (chatPeople !== royxat) return;
      list.slice(bor, bor + 60).forEach(function(m, i) {
        var n = bor + i;
        if (online && list.length > online && (n === 0 || n === online)) {
          var h = chatEl("div", "ci-t", L(n === 0 ? "chatHozirda" : "chatBoshqalar"));
          if (bor) box.appendChild(h); else nodes.push(h);
        }
        if (bor) box.appendChild(qator(m)); else nodes.push(qator(m));
      });
      if (!bor) chatJoyla(box, nodes);
      bor += 60;
    }
    davom();
    box.onscroll = function() { if (bor < list.length && box.scrollHeight - box.scrollTop - box.clientHeight < 600) davom(); };
  }

  // O'qilmaganlar soni: kubok oynasidagi chat tugmasida (ikkala xona jami)
  // va chat ichida - hozir ochiq bo'lmagan xona yorlig'ida.
  function chatRefreshCounts() {
    var d = chatInitData();
    if (!d) return;
    chatGet({ counts: 1 })
      .then(function(res) {
        if (!(res && res.ok && res.counts)) return;
        chatCounts = res.counts;
        if (res.admin !== undefined) chatAdmin = !!res.admin;
        else if (hubVisible()) jrAdminCheck();             // eski server bu yerda admin belgisini aytmaydi
        chatCountsUI();
      }).catch(function() {});
  }

  // 1000 gacha aniq son, undan keyin 1.2K, 12K (egasi, 2027-01-02: «99+» emas). Pastga yaxlitlanadi: 1999 -> 1.9K
  function chatBadge(n) { return n < 1000 ? String(n) : (n < 10000 ? Math.floor(n / 100) / 10 : Math.floor(n / 1000)) + "K"; }

  function chatCountsUI() {
    var total = (chatCounts.house || 0) + (chatCounts.global || 0) + (chatCounts.dm || 0);
    if (total !== chatJami) { chatJami = total; setTimeout(worldRefresh, 0); }      // bosh sahifa faqat son o'zgarsa qayta chiziladi
    var sb = $("chat-strip-n");
    if (sb) { sb.textContent = chatBadge(total); sb.classList.toggle("hidden", !total); }
    ["house", "global", "dm"].forEach(function(room) {
      var tab = $("tab-" + room), n = chatCounts[room] || 0, b = tab.querySelector("b");
      if (!b) { b = document.createElement("b"); b.className = "chat-tab-n"; tab.appendChild(b); }
      b.textContent = chatBadge(n);
      b.classList.toggle("hidden", !n || (chatOpen && chatRoom === (room === "dm" ? "dms" : room)));
    });
    chatAdmUI();
  }

  // Admin uchun: tablar ostida to'rttala fakultet xonasi (o'ziniki - "house").
  // Ko'rinish (egasi, 2026-10-08: xunuk edi): emoji va kesilgan yozuv o'rniga gerb + nom, tanlangani fakultet rangida;
  // yuqoridagi "o'z fakulteti" tabi adminda yashiriladi - u shu qatorda bor (takror bo'lmasin).
  function chatAdmUI() {
    var bar = $("chat-adm");
    if (!bar) return;
    bar.classList.toggle("hidden", !chatAdmin);
    var tabs = $("tab-house") && $("tab-house").parentNode;
    if (tabs) tabs.classList.toggle("adm", !!chatAdmin);
    if (!chatAdmin) return;
    var mine = cupMe().house;
    bar.innerHTML = "";
    CHAT_HOUSES.forEach(function(h) {
      var room = h === mine ? "house" : "h:" + h, hh = HOUSES[h] || {};
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = chatRoom === room ? "on" : "";
      btn.style.setProperty("--adm-rgb", hh.rgb || "151,161,174");
      var cr = document.createElement("span");
      cr.className = "chat-adm-cr";
      var im = cupCrestImg(h, 0);
      if (im) cr.appendChild(im);
      btn.appendChild(cr);
      var nm = document.createElement("span");
      nm.className = "chat-adm-nm";
      nm.textContent = cupHouseName(h);
      btn.appendChild(nm);
      var n = chatCounts[room === "house" ? "house" : room] || 0;
      if (n && chatRoom !== room) {
        var b = document.createElement("b");
        b.textContent = chatBadge(n);
        btn.appendChild(b);
      }
      btn.addEventListener("click", function() { setChatRoom(room); });
      bar.appendChild(btn);
    });
  }

  function chatTabYoz(k, nom, belgi) {
    var t = $("tab-" + k), izi = nom + belgi;
    if (t.cfIzi === izi) return;
    t.cfIzi = izi;
    t.innerHTML = belgi ? "<i>" + belgi + "</i>" : "";
    t.appendChild(chatEl("span", "", nom));
  }

  function updateChatRoomUI() {
    var me = cupMe(), hh = HOUSES[me.house] || {};
    var scr = $("scr-chat"), title = $("chat-title-txt"), inp = $("chat-input");
    scr.style.setProperty("--me-bg", hh.accent || "var(--accent)");
    scr.style.setProperty("--me-ink", hh.ink || "#fff");
    scr.style.setProperty("--me-rgb", hh.rgb || "151,161,174");
    chatTabYoz("house", cupHouseName(me.house), hh.img ? '<img src="' + IMG_DIR + hh.img + '" alt="">' : "");
    chatTabYoz("global", L("chatGlobalTab"), CHAT_SVG.zal);
    chatTabYoz("dm", L("chatDmTab"), CHAT_SVG.xat);
    $("tab-house").classList.toggle("on", chatRoom === "house");
    $("tab-global").classList.toggle("on", chatRoom === "global");
    $("tab-dm").classList.toggle("on", chatRoom === "dms" || chatIsDm(chatRoom));
    ["house", "global", "dm"].forEach(function(k) { $("tab-" + k).setAttribute("aria-pressed", $("tab-" + k).classList.contains("on") ? "true" : "false"); });
    chatCountsUI();
    // Xona manzarasi: Katta zal, fakultet xonasi (o'sha fakultetniki); shaxsiy suhbatda manzara yo'q
    var dm = chatIsDm(chatRoom), uy = chatIsHouseRoom(chatRoom) ? chatRoomHouse(chatRoom) : null, av = $("chat-head-av"), azo = $("chat-azo");
    var rasm = chatRoom === "global" ? "yol/tik/pl5" : uy ? "sahna/uy-" + ({ gryffindor: "g", slytherin: "s", ravenclaw: "r", hufflepuff: "h" }[uy] || "g") : chatRoom === "dms" ? "sahna/pochta" : "";
    var fon = rasm ? "url(\"" + IMG_DIR + rasm + ".webp\")" : "";
    if ($("chat-fon").cfRasm !== fon) { $("chat-fon").cfRasm = fon; $("chat-fon").style.backgroundImage = fon; }
    $("chat-fon").classList.toggle("zal", chatRoom === "global");
    $("chat-fon").classList.toggle("pochta", chatRoom === "dms");
    scr.classList.toggle("cf-shaxsiy", dm);
    av.classList.toggle("hidden", !dm);
    azo.classList.toggle("hidden", chatRoom === "dms");
    azo.innerHTML = dm ? CHAT_SVG.nuqtalar : CHAT_SVG.azolar;
    azo.setAttribute("aria-label", L(dm ? "chatAmallar" : "chatAzolar"));
    $("chat-send").setAttribute("aria-label", L("chatYubor"));
    $("chat-down").setAttribute("aria-label", L("chatPastga"));
    $("chat-bar-x").setAttribute("aria-label", L("chatBekor"));
    $("chat-oyin").setAttribute("aria-label", L("chatOyinga"));
    title.style.color = "";
    if (dm) { var pp = chatPeerOf(chatRoom); av.innerHTML = ""; av.appendChild(chatAv(pp, true, "orta")); scr.style.setProperty("--peer-rgb", (HOUSES[pp.house] || HOUSES.none).rgb); }
    if (chatRoom === "dms") {
      title.textContent = L("chatDmTitle");
    } else if (chatIsDm(chatRoom)) {
      var p = chatPeerOf(chatRoom);
      title.textContent = p.name || "Sehrgar";
      inp.placeholder = L("chatPhDm").replace("%s", String(p.name || "Sehrgar").split(/\s+/)[0].slice(0, 14));
    } else if (chatIsHouseRoom(chatRoom)) {
      title.textContent = L("chatKicker");
      inp.placeholder = L("chatPhHouse");
    } else {
      title.textContent = L("chatGlobalTitle");
      inp.placeholder = L("chatPhGlobal");
    }
  }

  function openChat() {
    applyXT();
    $("scr-cup").classList.add("hidden");
    $("scr-chat").classList.remove("hidden");
    chatRoom = "global";
    chatOpen = true;
    // Har ochilishda yangidan: o'qilmaganlar joyidan boshlanadi.
    chatResetRoom("house");
    chatResetRoom("global");
    chatLive = { typing: [], online: 0, until: 0 };
    chatClosePeople();
    updateChatRoomUI();
    chatSubUI();
    chatShowView();
    clearInterval(chatCountTimer);
    chatCountTimer = setInterval(chatTaymer(function() { return chatCountTimer; }, chatRefreshCounts), 20000);
    chatSendState();
    chatPaint("bottom");
    chatPoll();
    chatRefreshCounts();
  }

  function chatStop() {
    chatOpen = false;
    chatSeq++;
    if (chatCtl) { try { chatCtl.abort(); } catch (e) {} chatCtl = null; }
  }

  // Chatdan chiqishning HAMMA yo'llari uchun: kutib turgan so'rov va taymerlar to'xtaydi (aks holda ilova yopilguncha so'rab turardi).
  // Yozilayotgan javob/tahrir bu yerda bekor qilinmaydi - bosh sahifaga chiqib qaytgan odamda u saqlanib turadi.
  function chatTozala() {
    chatStop();
    chatCloseMenu();
    chatClosePeople();
    clearInterval(chatDmTimer);
    clearInterval(chatCountTimer);
    // O'qilgan joylar serverga yetib borgach sonlarni yangilaymiz.
    clearTimeout(chatReadTimer);
    var send = chatReadYol ? [chatReadYol] : [];
    Object.keys(chatRooms).forEach(function(room) {
      var R = chatRooms[room];
      if (R.read <= R.sentRead) return;
      R.sentRead = R.read;
      send.push(chatAct(room, { action: "read", id: R.read }).catch(function() {}));
    });
    if (!send.length && worldFrom) return;      // bosh sahifa sonlarni o'zi so'raydi (openHub)
    Promise.all(send).then(chatRefreshCounts, chatRefreshCounts);
  }

  function closeChat() {
    chatCancelCompose();
    chatTozala();
    $("scr-chat").classList.add("hidden");
    // Bosh sahifadan ochilgan bo'lsa kubok sahifasi chiqarilmaydi: o'yin kartasidan o'yinga kirilganda u o'yin ostida ko'rinib qolardi
    if (!worldFrom) $("scr-cup").classList.remove("hidden");
  }

  // Taymerlar: ilova yig'ilgan bo'lsa so'ramaydi; chat boshqa yo'l bilan yopilgan bo'lsa o'zini to'xtatadi
  function chatTaymer(id, fn) {
    return function() {
      if ($("scr-chat").classList.contains("hidden")) { clearInterval(id()); return; }
      if (!document.hidden) fn();
    };
  }

  function chatGrow() {
    var inp = $("chat-input");
    inp.style.height = "auto";
    inp.style.height = Math.min(inp.scrollHeight + 2, 120) + "px";
  }

  function chatSendState() {
    var v = $("chat-input").value, qol = 1000 - v.length, son = $("chat-son");
    $("chat-send").disabled = !v.trim();
    son.classList.toggle("hidden", qol > 100);
    if (qol <= 100) son.textContent = L("chatQirqildi").replace("%s", qol);
  }

  function chatMsgOf(el) {
    var row = el && el.closest ? el.closest(".cm") : null;
    return row ? chatFind(chatRooms[chatRoom], row.getAttribute("data-id")) : null;
  }

  function chatPressEnd() {
    var p = chatPress;
    chatPress = null;
    if (p) {
      clearTimeout(p.timer);
      p.row.classList.remove("drag");
      p.row.style.transform = "";
      var ic = p.row.querySelector(".cm-swipe");
      if (ic) ic.style.opacity = "";
      if (p.fired) chatSuppressClick = Date.now();
    }
    if (chatPendingPaint) { chatPendingPaint = false; chatPaint(chatStick ? "bottom" : "keep"); }
  }

  function initChatUI() {
    var inp = $("chat-input"), btn = $("chat-send"), box = $("chat-messages");
    $("chat-strip").addEventListener("click", openChat);
    // Shaxsiy suhbatdan "Ortga" - suhbatlar ro'yxatiga, qolgan joyda - chatdan chiqish.
    $("chat-back").addEventListener("click", function() {
      if (chatIsDm(chatRoom)) { setChatRoom("dms"); return; }
      if (worldFrom) { chatTozala(); worldReturnTo(); return; }
      closeChat();
    });
    $("tab-house").addEventListener("click", function() { setChatRoom("house"); });
    $("tab-global").addEventListener("click", function() { setChatRoom("global"); });
    $("tab-dm").addEventListener("click", function() { setChatRoom("dms"); });
    $("chat-head").addEventListener("click", function() {
      if (chatIsHouseRoom(chatRoom) || chatRoom === "global") chatOpenPeople(chatRoom);
      else if (chatIsDm(chatRoom)) { var p = chatPeerOf(chatRoom); odamOpen(p.uid, p); }
    });
    $("chat-head").addEventListener("keydown", function(e) { if (e.key === "Enter") this.click(); });
    $("chat-azo").addEventListener("click", function() {
      if (chatIsDm(chatRoom)) chatPeerSheet(); else if (chatRoom !== "dms") chatOpenPeople(chatRoom);
    });
    $("chat-oyin").innerHTML = CHESS_IC.swords;
    $("chat-oyin").addEventListener("click", function() { inp.blur(); chatOyinSheet(); });
    // "Xabar haqida" oynasi Telegram "orqaga" tugmasiga ulanmagan edi: orqaga bosilsa chatning o'zidan chiqarib yuborardi
    BACK_PANELS.unshift(["chat-info", "chat-info-back"]);
    BACK_PANELS.sort(function(a, b) { return (a[0] === "chat-info" ? 1 : 0) - (b[0] === "chat-info" ? 1 : 0); });
    $("chat-people-back").addEventListener("click", chatClosePeople);
    $("chat-info-back").addEventListener("click", chatCloseInfo);
    $("chat-people-q").addEventListener("input", chatRenderPeople);
    $("chat-bar-x").addEventListener("mousedown", function(e) { e.preventDefault(); });
    $("chat-bar-x").addEventListener("click", chatCancelCompose);
    inp.addEventListener("input", function() {
      var stick = chatStick;
      chatGrow();
      chatSendState();
      chatAtUpdate();
      chatTyping();
      if (stick) box.scrollTop = box.scrollHeight;
    });
    // Kompyuterda Enter - yuborish, Shift+Enter - yangi qator. Telefonda Enter yangi qator.
    inp.addEventListener("keydown", function(e) {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing && !chatTouch) {
        e.preventDefault();
        chatSend();
      } else if (e.key === "Escape" && chatCompose) {
        chatCancelCompose();
      }
    });
    document.addEventListener("keydown", function(e) { if (e.key === "Escape") chatCloseMenu(); });
    $("chat-form").addEventListener("submit", function(e) { e.preventDefault(); chatSend(); });
    // Eski Telegram'da (Xiaomi, Android 10) yozish joyi bosilsa ham klaviatura chiqmagan, dastur o'zi tanlagan oynada (g'oya) esa
    // chiqqan (2026-12-29). Shuning uchun bosilganda dastur ham tanlaydi; Android'da baribir chiqmasa - bir marta qayta tanlaydi.
    // Chatga bir marta bo'lsa ham yoza olgan odamda qayta tanlash ishlamaydi (hp_kl_ok).
    var klEng = 0, klSinaldi = false;
    function klBoyi() { return Math.min(window.innerHeight, window.visualViewport ? window.visualViewport.height : 1e5); }
    function klYozgan() { try { return !!window.localStorage.getItem("hp_kl_ok"); } catch (e) { return true; } }
    inp.addEventListener("input", function() { klSinaldi = true; try { window.localStorage.setItem("hp_kl_ok", "1"); } catch (e) {} });
    $("chat-form").addEventListener("pointerdown", function() { if (document.activeElement !== inp) klEng = klBoyi(); }, true);
    $("chat-form").addEventListener("click", function(e) {
      if (btn.contains(e.target) || $("chat-oyin").contains(e.target)) return;
      if (document.activeElement !== inp) inp.focus();
      if (klSinaldi || !klEng || !tg || tg.platform !== "android" || klYozgan()) return;
      klSinaldi = true;
      setTimeout(function() {
        if (!chatOpen || inp.value || document.activeElement !== inp || klEng - klBoyi() > 100) return;      // klaviatura chiqqan
        inp.blur();
        setTimeout(function() { if (chatOpen) inp.focus(); }, 60);
      }, 700);
    });
    // Tugma bosilganda yozish maydoni fokusni yo'qotmaydi - klaviatura yopilib-ochilmaydi.
    btn.addEventListener("mousedown", function(e) { e.preventDefault(); });
    btn.addEventListener("touchend", function(e) { e.preventDefault(); chatSend(); });
    btn.addEventListener("click", function(e) { e.preventDefault(); chatSend(); });
    var surT = null, surV = 0;
    ["touchmove", "wheel"].forEach(function(h) { box.addEventListener(h, function() { surV = Date.now(); }, { passive: true }); });
    box.addEventListener("scroll", function() {
      chatScrolled();
      if (Date.now() - surV > 1500) return;
      box.classList.add("cf-sur");                 // odam surayotganda sana tepada turadi
      clearTimeout(surT);
      surT = setTimeout(function() { box.classList.remove("cf-sur"); }, 900);
    }, { passive: true });
    $("chat-down").addEventListener("click", function() {
      if (chatRooms[chatRoom].moreNew) { chatJumpLatest(); return; }
      if (box.scrollTo) box.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
      else box.scrollTop = box.scrollHeight;
    });

    // Barmoq: uzoq bosish - menyu, chapga surish - javob.
    box.addEventListener("touchstart", function(e) {
      var bub = e.target.closest && e.target.closest(".cm-b");
      if (!bub || e.touches.length > 1) return;
      var m = chatMsgOf(bub);
      if (!m) return;
      var t = e.touches[0];
      var p = { m: m, bub: bub, row: bub.parentNode, x: t.clientX, y: t.clientY, dx: 0 };
      p.timer = setTimeout(function() {
        if (chatPress !== p || p.swiping) return;
        p.fired = true;
        chatMenu(p.m, p.bub);
      }, 420);
      chatPress = p;
    }, { passive: true });
    box.addEventListener("touchmove", function(e) {
      var p = chatPress;
      if (!p || p.fired) return;
      var t = e.touches[0], dx = t.clientX - p.x, dy = t.clientY - p.y;
      if (!p.swiping) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        clearTimeout(p.timer);
        if (dx < 0 && Math.abs(dx) > Math.abs(dy) * 1.5 && !p.m.tmp) p.swiping = true;
        else { chatPressEnd(); return; }
      }
      p.dx = Math.max(-72, Math.min(0, dx));
      p.row.classList.add("drag");
      p.row.style.transform = "translateX(" + p.dx + "px)";
      var ic = p.row.querySelector(".cm-swipe");
      if (ic) ic.style.opacity = String(Math.min(1, -p.dx / 56));
      if (p.dx <= -56 && !p.buzz) { p.buzz = true; chatHaptic("sel"); }
    }, { passive: true });
    box.addEventListener("touchend", function() {
      var p = chatPress;
      if (!p) return;
      var reply = p.swiping && p.dx <= -56 ? p.m : null;
      chatPressEnd();
      if (reply) chatStartReply(reply);
    });
    box.addEventListener("touchcancel", chatPressEnd);
    // Kompyuterda o'ng tugma; Android'da uzoq bosish ham shu hodisani beradi.
    box.addEventListener("contextmenu", function(e) {
      var bub = e.target.closest && e.target.closest(".cm-b");
      if (!bub) return;
      e.preventDefault();
      if (chatMenuEl) return;
      var m = chatMsgOf(bub);
      if (!m) return;
      if (chatPress) { clearTimeout(chatPress.timer); chatPress.fired = true; }
      chatMenu(m, bub);
    });
    box.addEventListener("click", function(e) {
      if (Date.now() - chatSuppressClick < 500) return;
      var t = e.target;
      if (!t.closest) return;
      var av = t.closest(".cm-av");
      if (av) {
        var am = chatMsgOf(av);
        if (am) odamOpen(am.uid, { name: am.name, house: am.house });
        return;
      }
      var pill = t.closest(".rx");
      if (pill) {
        var pm = chatMsgOf(pill);
        if (pm) chatReact(pm, pill.getAttribute("data-rx"));
        return;
      }
      var cv = t.closest("[data-chess-view]");
      if (cv) { chessReview(cv.getAttribute("data-g"), "chat"); return; }
      var tka = t.closest("[data-tk]");
      if (tka) { tkFromChat(tka.getAttribute("data-tk"), parseInt(tka.getAttribute("data-g"), 10), tka.getAttribute("data-tk-q") === "1"); return; }
      var da = t.closest("[data-duel-act]");
      if (da) { duFromChat(parseInt(da.getAttribute("data-g"), 10)); return; }
      var dv = t.closest("[data-duel-view]");
      if (dv) { duFromChatKor(parseInt(dv.getAttribute("data-g"), 10)); return; }
      var ca = t.closest("[data-chess-act]");
      if (ca) { chessFromChat(ca.getAttribute("data-g")); return; }
      var q = t.closest(".cm-q");
      if (q) { chatJump(q.getAttribute("data-jump")); return; }
      var bub = t.closest(".cm-b");
      if (!bub) return;
      var m = chatMsgOf(bub);
      if (!m) return;
      if (m.st === "failed") { chatPost(chatRoom, m); return; }
      if (m.tmp) return;
      // Ikki marta bosish - ❤️
      var now = Date.now();
      if (chatLastTap.id === m.id && now - chatLastTap.t < 320) {
        chatLastTap = {};
        chatReact(m, CHAT_REACTS[1]);
      } else {
        chatLastTap = { id: m.id, t: now };
      }
    });

    // Klaviatura ochilib oyna kichraysa - pastda turgan odam pastda qoladi.
    function keepBottom() {
      setTimeout(function() { if (chatOpen && chatStick) box.scrollTop = box.scrollHeight; }, 60);
    }
    window.addEventListener("resize", keepBottom);
    if (tg && tg.onEvent) tg.onEvent("viewportChanged", keepBottom);
    // Ilova yig'ilsa kutib turgan so'rov uziladi (aks holda server odamni "onlayn" deb bilardi);
    // qaytib ochilganda o'sha joydan darhol yangilanadi - oradagi xabarlar yo'qolmaydi (since).
    document.addEventListener("visibilitychange", function() {
      if (!chatOpen) return;
      if (document.hidden) {
        chatSeq++;
        if (chatCtl) { try { chatCtl.abort(); } catch (e) {} chatCtl = null; }
        return;
      }
      if ($("scr-chat").classList.contains("hidden")) return;
      if (chatRoom === "dms") chatLoadDms(); else chatPoll();
      chatRefreshCounts();
    });
  }
