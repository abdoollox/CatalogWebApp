/* QAHRAMONLAR OVOZI (egasi, 2026-12-31): yangi o'quvchi yo'lidagi gaplar ovozda ham eshitiladi. Hozircha faqat o'zbekcha.
   Fayllar snd/ovoz/<kalit>.mp3, kalit - ekrandagi matnning xeshi: matn o'zgarsa ovozi jim qoladi (qayta yasash - dizayn-tizimi/ovoz/ovozla.py).
   Ro'yxat js/05-ovoz-royxat.js da, hikoya tartibida: keyingi ikkitasi oldindan yuklanadi.
   Yangi sahna, istalgan tugma yoki sahifadan chiqish gapni to'xtatadi. Gap paytida boshqa tovushlar pasayadi (js/05-tovush.js). */
"use strict";
  var ovH = { s: null, g: null, nav: [], n: 0, el: null, tm: null, buf: {}, yoqiq: true };
  try { ovH.yoqiq = window.localStorage.getItem("hp_ovoz") !== "0"; } catch (e) {}

  function ovKalit(t) { var h = 5381; for (var i = 0; i < t.length; i++) { h = (Math.imul(h, 33) ^ t.charCodeAt(i)) >>> 0; } return ("0000000" + h.toString(16)).slice(-8); }
  function ovBor(t) { var k = t ? ovKalit(hkImlo(t)) : ""; return OVOZ_R.indexOf(k) >= 0 ? k : ""; }
  function ovOl(k) {      // yuklab, chalishga tayyorlaydi
    if (!ovH.buf[k]) {
      ovH.buf[k] = fetch("snd/ovoz/" + k + ".mp3?v=5").then(function (r) { if (!r.ok) { throw new Error(r.status); } return r.arrayBuffer(); })
        .then(function (d) { return new Promise(function (ha, yoq) { var c = tovOch(true); if (!c) { yoq(new Error("ovoz yo'q")); return; } c.decodeAudioData(d, ha, yoq); }); });
      ovH.buf[k]["catch"](function () { ovH.buf[k] = null; });
    }
    return ovH.buf[k];
  }
  /* matnlar - ketma-ket o'qiladi (ovozi yo'qlari tashlanadi). kech - necha ms dan keyin boshlanadi (avval tovush effekti eshitilsin).
     el - shu element ko'rinmay qolsa gap to'xtaydi */
  function ovoz(matnlar, kech, el) {
    ovToxta();
    if (!ovH.yoqiq || lang !== "uz" || !window.fetch || !window.Promise || tovBand()) { return; }
    var q = [].concat(matnlar).map(ovBor).filter(Boolean), n = ovH.n, i;
    if (!q.length) { return; }
    ovH.el = el || null;
    ovH.nav = q;
    ovH.kutdi = 0;
    q.forEach(function (k) { ovOl(k); });
    i = OVOZ_R.indexOf(q[q.length - 1]);
    if (i < OVOZ_N) { OVOZ_R.slice(i + 1, Math.min(i + 3, OVOZ_N)).forEach(function (k) { ovOl(k); }); }      // hikoyada keyingi sahna kutmasin
    ovH.tm = setInterval(function () { if (document.hidden || (ovH.el && !ovH.el.getClientRects().length)) { ovToxta(); } }, 250);
    setTimeout(function () { ovKeyin(n); }, kech || 350);
  }
  /* DARSLARDAGI PROFESSOR GAPI. Kaliti «fan:matn» - bir xil gapni ikki professor o'z ovozida aytadi.
     marta: shu gap bir kirishda faqat bir marta aytiladi (har darsda takrorlanadigan kirish gaplari). Bellashuv, rekord va sham
     yonib turgan joyda chaqirilmaydi - o'yinga xalaqit bermasin. */
  var ovAyt = {};
  function profOvoz(fan, matnlar, kech, el, marta) {
    var m = [].concat(matnlar).filter(Boolean).map(function (t) { return fan + ":" + t; }), k = m.join("|");
    if (marta) { if (ovAyt[k] || !ovH.yoqiq || lang !== "uz") { return; } ovAyt[k] = 1; }
    ovoz(m, kech, el);
  }
  // Oldindan yuklab qo'yish (yo'riqnomaning keyingi qadami)
  function profOl(fan, matnlar) {
    if (!ovH.yoqiq || lang !== "uz" || !tovH.ctx) { return; }
    [].concat(matnlar).forEach(function (t) { var k = t && ovBor(fan + ":" + t); if (k) { ovOl(k); } });
  }
  function ovKeyin(n) {
    if (n !== ovH.n) { return; }
    var k = ovH.nav.shift();
    if (!k) { ovToxta(); return; }
    ovOl(k).then(function (b) {
      if (n !== ovH.n) { return; }
      try {
        var c = tovH.ctx, s = c.createBufferSource(), g = c.createGain();
        if (c.state !== "running") {      // iPhone ovozni bosilgandan keyin biroz kechikib ochadi: 2 soniyagacha kutamiz; ochilmasa (hali bosilmagan) - jim
          if (++ovH.kutdi > 10) { ovToxta(); return; }
          if (ovH.kutdi === 1 && c.resume) { try { var rs = c.resume(); if (rs && rs["catch"]) { rs["catch"](function () {}); } } catch (e2) {} }
          ovH.nav.unshift(k); setTimeout(function () { ovKeyin(n); }, 200); return;
        }
        s.buffer = b; g.gain.value = .95; s.connect(g); g.connect(c.destination);
        s.onended = function () { if (n === ovH.n) { ovH.s = null; setTimeout(function () { ovKeyin(n); }, 260); } };
        ovH.s = s; ovH.g = g; s.start(0);
      } catch (e) { ovToxta(); }
    }, function () { ovKeyin(n); });
  }
  function ovToxta() {
    var s = ovH.s, g = ovH.g;
    ovH.n++; ovH.s = null; ovH.g = null; ovH.nav = [];
    clearInterval(ovH.tm);
    if (!s) { return; }
    try { var t = tovH.ctx.currentTime; g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0.0001, t + .15); s.stop(t + .17); } catch (e) {}
  }
  // Profildagi va yo'l tepasidagi tugma
  function ovSoz(on) {
    ovH.yoqiq = on;
    try { window.localStorage.setItem("hp_ovoz", on ? "1" : "0"); } catch (e) {}
    if (!on) { ovToxta(); }
    ovChiz();
  }
  var OV_TX = { uz: ["Ovozni o'chirish", "Ovozni yoqish"] };
  function ovChiz() {
    [].forEach.call(document.querySelectorAll(".ov-t"), function (b) {
      b.classList.toggle("hidden", lang !== "uz");
      b.setAttribute("aria-label", OV_TX.uz[ovH.yoqiq ? 0 : 1]);
      b.setAttribute("aria-pressed", ovH.yoqiq ? "true" : "false");
      b.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + (ovH.yoqiq
        ? "M14 3.230v2.060a7 7 0 0 1 0 13.420v2.060a9 9 0 0 0 0-17.540M16.500 12A4.500 4.500 0 0 0 14 7.970v8.050A4.480 4.480 0 0 0 16.500 12M3 9v6h4l5 5V4L7 9z"
        : "M12 4L9.910 6.090L12 8.180M4.270 3L3 4.270L7.730 9H3v6h4l5 5v-6.730l4.250 4.260a6.900 6.900 0 0 1-2.250 1.170v2.070a9 9 0 0 0 3.690-1.810L19.730 21L21 19.730l-9-9M19 12c0 .940-.200 1.820-.540 2.640l1.510 1.510A8.900 8.900 0 0 0 21 12c0-4.280-3-7.860-7-8.770v2.060A7 7 0 0 1 19 12m-2.500 0A4.500 4.500 0 0 0 14 7.970v2.210l2.450 2.450q.050-.310.050-.630") + '"/></svg>';
    });
  }
  function ovInit() {
    ["scr-vault", "scr-train", "scr-hat"].forEach(function (id) {
      var h = $(id) && $(id).querySelector(".hub-head"), b = document.createElement("button");
      if (!h) { return; }
      b.type = "button"; b.className = "hub-ic ov-t";
      b.onclick = function () { ovSoz(!ovH.yoqiq); };
      h.appendChild(b);
    });
    // Darslar: sarlavhaning o'ng tomonidagi bo'sh joyda
    ["tarix", "afsun", "iksir", "himoya", "uchish", "maxluq", "astro", "osimlik", "trans"].forEach(function (id) {
      var j = $("scr-" + id) && $("scr-" + id).querySelector(".kb-sp"), b = document.createElement("button");
      if (!j) { return; }
      b.type = "button"; b.className = "ov-t ov-d";
      b.onclick = function () { ovSoz(!ovH.yoqiq); };
      j.removeAttribute("aria-hidden"); j.appendChild(b);
    });
    ovChiz();
    document.addEventListener("click", function (ev) { if (ovH.nav.length || ovH.s) { var b = ev.target.closest && ev.target.closest("button"); if (b) { ovToxta(); } } }, true);
    document.addEventListener("visibilitychange", function () { if (document.hidden) { ovToxta(); } });
  }
  ovInit();
