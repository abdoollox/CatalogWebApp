/* TOVUSHLAR (egasi, 2026-12-31: yumshoq va sirli). Fayllar snd/x/<nom>.mp3, yasalishi - dizayn-tizimi/tovush/.
   Qoida: oddiy tugma va kutubxonada tovush YO'Q; tovush faqat biror narsa ro'y berganda (eshik, afsun, natija, yutuq).
   Ishlatish: tovush("nom"). Film yoki musiqa chalinayotganda, ilova orqada bo'lganda va odam o'chirgan bo'lsa - jim.
   iPhone ovozni faqat bosishdan keyin yoqadi: birinchi bosishda ochiladi, fayllar Xogvarts sahifasi ochilganda yuklanadi.
   Ilova kodi bir necha faylga bo'lingan; hammasi BIR umumiy maydonda, index.html dagi TARTIBDA yuklanadi (tools/tartib.js). */
"use strict";
  // nom -> balandligi (0..1). Tez-tez eshitiladigani pastroq. KATTA - uzun lahzalar: yangisi boshlansa oldingisi so'nadi
  var TOV = { eshik: .5, qum: .4, boyogli: .5, galleon: .55, togri: .5, xato: .45, afsun: .5, tomchi: .55, qozon: .6, yutuq: .65, past: .5, nishon: .65, kurs: .7, kubok: .7,
    patronus: .75, tayoqcha: .7, fakultet: .75, quti: .55, boqish: .5, suv: .5, qalam: .5, karta: .5, tosh: .5, halqa: .4, xat: .5, zarba: .5, duel: .65 };
  var TOV_KATTA = { yutuq: 1, past: 1, nishon: 1, kurs: 1, kubok: 1, patronus: 1, tayoqcha: 1, fakultet: 1, qozon: 1 };
  var tovH = { ctx: null, xom: {}, buf: {}, soz: {}, oxir: {}, katta: null, yoqiq: true, yukBor: false };
  try { tovH.yoqiq = window.localStorage.getItem("hp_tovush") !== "0"; } catch (e) {}

  function tovOch(ovozga) {      // ovozga - qahramonlar ovozi uchun: tovush effektlari o'chirilgan bo'lsa ham ochiladi
    if (!tovH.yoqiq && !ovozga) { return null; }
    try {
      if (!tovH.ctx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) { return null; }
        // «ambient»: odam tinglayotgan musiqa to'xtamaydi va telefon jim rejimda bo'lsa tovush chiqmaydi (iOS 17+)
        if (navigator.audioSession && !msAudio) { navigator.audioSession.type = "ambient"; }
        tovH.ctx = new AC();
      }
      if (tovH.ctx.state !== "running") { tovH.ctx.resume(); }
    } catch (e) { return null; }
    return tovH.ctx;
  }
  function tovOl(n) {      // faylni bir marta yuklaydi
    if (!tovH.xom[n]) {
      tovH.xom[n] = fetch("snd/x/" + n + ".mp3?v=1").then(function (r) { if (!r.ok) { throw new Error(r.status); } return r.arrayBuffer(); });
      tovH.xom[n]["catch"](function () { tovH.xom[n] = null; });
    }
    return tovH.xom[n];
  }
  function tovBufer(n) {      // yuklangan faylni chalishga tayyorlaydi
    if (!tovH.soz[n]) {
      tovH.soz[n] = tovOl(n).then(function (d) {
        return new Promise(function (ha, yoq) { tovH.ctx.decodeAudioData(d.slice(0), function (b) { tovH.buf[n] = b; ha(b); }, yoq); });
      });
      tovH.soz[n]["catch"](function () { tovH.soz[n] = null; });
    }
    return tovH.soz[n];
  }
  // Xogvarts sahifasi ochilganda: hammasi (~0,5 MB) ketma-ket, sahifaning o'ziga xalaqit bermay yuklanadi
  function tovYukla() {
    if (tovH.yukBor || !tovH.yoqiq || !window.fetch || !window.Promise || (navigator.connection && navigator.connection.saveData)) { return; }
    tovH.yukBor = true;
    var q = Object.keys(TOV);
    setTimeout(function navbat() {
      var n = q.shift();
      if (!n) { return; }
      var keyin = function () { setTimeout(navbat, 30); };
      tovOl(n).then(function () { if (tovH.ctx) { tovBufer(n)["catch"](function () {}); } keyin(); }, keyin);
    }, 1200);
  }
  function tovBand() {      // film yoki musiqa chalinyapti
    var v = $("pl-video");
    return document.hidden || (typeof msPlaying === "function" && msPlaying()) || !!(v && !v.paused && !v.ended);
  }
  function tovush(n) {
    if (!tovH.yoqiq || !TOV[n] || !window.fetch || !window.Promise || tovBand()) { return; }
    var t0 = Date.now(), ctx = tovH.ctx;
    if (t0 - (tovH.oxir[n] || 0) < 90) { return; }      // bir lahzada ikki marta
    tovH.oxir[n] = t0;
    if (!ctx || ctx.state === "closed") { return; }      // hali bosilmagan - brauzer baribir chaldirmaydi
    if (ctx.state !== "running") { try { ctx.resume(); } catch (e) {} }
    if (tovH.buf[n]) { tovChal(n, tovH.buf[n]); return; }
    tovBufer(n).then(function (b) { if (Date.now() - t0 < 450) { tovChal(n, b); } }, function () {});      // kech yuklansa - lahza o'tib ketgan
  }
  function tovChal(n, b) {
    try {
      var ctx = tovH.ctx, s = ctx.createBufferSource(), g = ctx.createGain(), hoz = ctx.currentTime;
      s.buffer = b; g.gain.value = TOV[n] * (ovH.s ? .35 : 1);      // qahramon gapirayotganda past
      s.connect(g); g.connect(ctx.destination);
      if (TOV_KATTA[n]) {
        if (tovH.katta) { tovH.katta.gain.setValueAtTime(tovH.katta.gain.value, hoz); tovH.katta.gain.linearRampToValueAtTime(0.0001, hoz + .25); }
        tovH.katta = g;
        s.onended = function () { if (tovH.katta === g) { tovH.katta = null; } };
      }
      s.start(0);
    } catch (e) {}
  }
  // Profildagi «Tovushlar» tugmasi. Shaxmat donalari va 9¾ eshigi ham shunga bo'ysunadi
  function tovSoz(on) {
    tovH.yoqiq = on;
    try { window.localStorage.setItem("hp_tovush", on ? "1" : "0"); window.localStorage.setItem("chess_sound", on ? "1" : "0"); } catch (e) {}
    try { chessAudio.on = on; renderSoundBtn(); } catch (e) {}
    if (on) { tovOch(); tovYukla(); tovush("togri"); } else if (tovH.katta) { tovH.katta.gain.value = 0; }
  }
  function tovInit() {
    var och = function (ev) {
      // Kutubxonadan Xogvartsga olib kiradigan tugmalar: maktub va boyo'g'li tovushi shu bosishning o'zidayoq kerak bo'ladi
      if (tovH.yoqiq && !tovH.yukBor && ev.target.closest && ev.target.closest("#hogc,#world-btn,#owl-cat")) { tovOl("xat"); tovOl("boyogli"); tovYukla(); }
      if (!tovH.yoqiq && ovH.yoqiq && lang === "uz" && (tovH.ctx || !hasHouse())) { tovOch(true); }
      if (tovH.yoqiq && (tovH.yukBor || tovH.ctx)) { var yangi = !tovH.ctx; if (tovOch() && yangi) { Object.keys(tovH.xom).forEach(function (n) { if (tovH.xom[n]) { tovBufer(n)["catch"](function () {}); } }); } } };
    ["pointerdown", "touchend", "click"].forEach(function (k) { document.addEventListener(k, och, { capture: true, passive: true }); });
    document.addEventListener("click", function (ev) {      // bosh sahifadagi eshiklar
      if (ev.isTrusted && ev.target.closest && ev.target.closest("#scr-hub .hx:not(.qulf)")) { tovush("eshik"); }
    }, true);
    document.addEventListener("visibilitychange", function () { try { if (document.hidden && tovH.ctx) { tovH.ctx.suspend(); } } catch (e) {} });
  }
  tovInit();
