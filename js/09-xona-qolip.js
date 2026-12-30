/* ===================== XONA QOLIPI (egasi, 2026-11-05) =====================
   Xogvarts xonalari (Qo'riqxona, Issiqxona, Do'kon, Direktor xonasi va keyingilari) BITTA tuzilishda bo'ladi.
   Yangi xona ochilsa - shu qolip bilan quring (tavsif: dizayn-tizimi/xona-qolipi.md). Tartib yuqoridan pastga:
     1. Sarlavha - markazda: ustida kichik yozuv (xona egasi: «Xagrid», «Professor Sprout», «Albus Dambldor»),
        ostida xona nomi; chapda «‹» ortga, o'ngda bo'sh joy (yoki «i»).
     2. Xona rasmi - IXTIYORIY (keng, burchaklari yumaloq).
     3. Holat qatori - IXTIYORIY (ko'rsatadigan son bo'lsa): chapda asosiy son (Cormorant, kumush), o'ngda kichik yorliq.
     4. Egasining maslahati - doira portret + pufakdagi qisqa gap (1-2 jumla); rasm bo'lsa portret rasm ustiga chiqishi mumkin (egasi.ustida).
     5. Asosiy harakat tugmasi - IXTIYORIY.
     6. Tarkib - xonaning o'z narsalari (to'r, ro'yxat, kartalar); bo'lim sarlavhasi - xonaSek().
   Uslublar - css «XONA QOLIPI» (.xona). Mavjud .screen xonalariga faqat «xona» klassi qo'shilgan (index.html).
   Ilova kodi bir necha faylga bo'lingan; hammasi BIR umumiy maydonda ishlaydi
   va index.html dagi TARTIBDA yuklanadi. Yuklanish paytida keyingi fayldagi
   narsani chaqirmang - tekshiruv: tools/tartib.js */
"use strict";

  // Xona yasaydi (to'liq ekranli oyna, body ga qo'shiladi). o: {id, kick, ttl, ortga, rasm, holat: [chap, ong], egasi: {rasm, matn, ustida}, tugma: {matn, fn}}
  // egasi.ustida - portret xona rasmining pastki chetiga chiqib turadi (Direktor xonasi; egasi, 2026-11-05)
  // Qaytaradi: {el, ich, kick(t), ttl(t), holat(chap, ong), egasi(matn, rasm), tugma(matn, fn)}. Orqaga tugmasi uchun 13-orqaga.js BACK_PANELS ga [id, yopish] yozing.
  function xonaQur(o) {
    var el = $(o.id);
    if (!el) {
      el = drEl("div", "xona-o hidden");
      el.id = o.id;
      el.innerHTML = '<div class="xona">' +
        '<div class="cup-hdr kb-hdr"><button class="back-btn" type="button"><span style="font-size:13px">‹</span> <span>Ortga</span></button>' +
        '<div class="kb-ttl"><span class="cup-kick"></span><span class="cup-title"></span></div><span class="kb-sp" aria-hidden="true"></span></div>' +
        '<div class="xona-rasm hidden"><img alt=""></div>' +
        '<div class="xona-holat hidden"><b></b><span></span></div>' +
        '<div class="af-fl xona-egasi hidden"><img alt=""><p class="dr-hint"></p></div>' +
        '<button class="dr-btn xona-tugma hidden" type="button"></button>' +
        '<div class="xona-ich"></div></div>';
      document.body.appendChild(el);
    }
    var q = function (s) { return el.querySelector(s); };
    var x = {
      el: el, ich: q(".xona-ich"),
      kick: function (t) { q(".cup-kick").textContent = t || ""; },
      ttl: function (t) { q(".cup-title").textContent = t || ""; },
      holat: function (chap, ong) {
        q(".xona-holat").classList.toggle("hidden", !chap && !ong);
        q(".xona-holat b").textContent = chap || "";
        q(".xona-holat span").textContent = ong || "";
        q(".xona-holat span").classList.toggle("hidden", !ong);
      },
      egasi: function (matn, rasm) {
        q(".xona-egasi").classList.toggle("hidden", !matn);
        q(".xona-egasi .dr-hint").textContent = matn || "";
        if (rasm) { q(".xona-egasi img").src = rasm; }
      },
      tugma: function (matn, fn) {
        var b = q(".xona-tugma");
        b.classList.toggle("hidden", !matn);
        b.textContent = matn || "";
        b.onclick = fn || null;
      }
    };
    q(".back-btn").onclick = o.ortga || function () { xonaYop(x); };
    var r = q(".xona-rasm");
    r.classList.toggle("hidden", !o.rasm);
    if (o.rasm) { var ri = r.querySelector("img"); ri.onerror = function () { r.classList.add("hidden"); }; ri.src = o.rasm; }
    x.kick(o.kick); x.ttl(o.ttl);
    x.holat(o.holat && o.holat[0], o.holat && o.holat[1]);
    x.egasi(o.egasi && o.egasi.matn, o.egasi && o.egasi.rasm);
    q(".xona").classList.toggle("ustma", !!(o.rasm && o.egasi && o.egasi.ustida));
    x.tugma(o.tugma && o.tugma.matn, o.tugma && o.tugma.fn);
    return x;
  }
  function xonaOch(x) {
    x.el.classList.remove("hidden");
    x.el.scrollTop = 0;
    document.body.classList.add("ank-ochiq");
  }
  function xonaYop(x) {
    if (x && x.el) { x.el.classList.add("hidden"); }
    document.body.classList.remove("ank-ochiq");
  }
  // Bo'lim sarlavhasi: chapda nomi (kichik bosh harflar), o'ngda izoh
  function xonaSek(ich, sarlavha, ost) {
    var h = drEl("div", "xona-sek");
    h.appendChild(drEl("span", "", sarlavha));
    if (ost) { h.appendChild(drEl("small", "", ost)); }
    ich.appendChild(h);
    return h;
  }

  // Xonalar belgilari: to'la bo'yalgan SVG (emoji o'rniga). xnIk("tomchi") -> <span class="xn-ik">
  var XN_YOL = {
    tomchi: "M12 20a6 6 0 0 1-6-6c0-4 6-10.75 6-10.75S18 10 18 14a6 6 0 0 1-6 6Z",
    bajar: "M21 7 9 19l-5.5-5.5 1.4-1.4L9 16.2 19.6 5.6 21 7Z",
    kuch: "M20 2.5 21.5 4 21 8.5 11.2 17.6 6.4 12.8 15.5 3 20 2.5ZM5 13l6 6-1.6 1.6-1.9-1.9-3.3 3.3L2 19.8l3.3-3.3-1.9-1.9L5 13Z",
    himoya: "M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4Z",
    chaqqon: "M13 2 4 14h6l-1 8 10-13h-6.5L13 2Z",
    olov: "M17.66 11.2c-.23-.3-.51-.56-.77-.82-.67-.6-1.43-1.03-2.07-1.66C13.33 7.26 13 4.85 13.95 3c-.95.23-1.78.75-2.49 1.32-2.59 2.08-3.61 5.75-2.39 8.9.04.1.08.2.08.33 0 .22-.15.42-.35.5-.23.1-.47.04-.66-.12a.58.58 0 0 1-.14-.17c-1.13-1.43-1.31-3.48-.55-5.12C5.78 10 4.87 12.3 5 14.47c.06.5.12 1 .29 1.5.14.6.41 1.2.71 1.73 1.08 1.73 2.95 2.97 4.96 3.22 2.14.27 4.43-.12 6.07-1.6 1.83-1.66 2.47-4.32 1.53-6.6l-.13-.26c-.21-.46-.77-1.26-.77-1.26Z",
    havo: "M14.5 17c0 1.65-1.35 3-3 3s-3-1.35-3-3h2c0 .55.45 1 1 1s1-.45 1-1-.45-1-1-1H2v-2h9.5c1.65 0 3 1.35 3 3ZM19 6.5C19 4.57 17.43 3 15.5 3S12 4.57 12 6.5h2c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5S16.33 8 15.5 8H2v2h13.5c1.93 0 3.5-1.57 3.5-3.5Zm-.5 4.5H2v2h16.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5v2c1.93 0 3.5-1.57 3.5-3.5S20.43 11 18.5 11Z",
    barg: "M6 8a7 7 0 0 0 0 9.9C7.4 16.5 9.5 13 14 11c-3.5 2.5-5.5 6.5-6.2 8.8A7 7 0 0 0 16 18C18.500 15.400 20 4 20 4S8.600 5.500 6 8Z",
    qulf: "M18 8h-1V6A5 5 0 0 0 7 6v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2ZM9 6a3 3 0 0 1 6 0v2H9V6Z",
    kubok: "M19 5h-2V3H7v2H5a2 2 0 0 0-2 2v1a5 5 0 0 0 4.400 4.940A5 5 0 0 0 11 15.900V19H7v2h10v-2h-4v-3.100a5 5 0 0 0 3.600-2.960A5 5 0 0 0 21 8V7a2 2 0 0 0-2-2ZM5 8V7h2v3.820A3 3 0 0 1 5 8Zm14 0a3 3 0 0 1-2 2.820V7h2v1Z",
    toj: "M4 18h16l1-10-5 4-4-7-4 7-5-4 1 10Z",
    ong: "M9.300 5.300 8 6.700l5.300 5.300L8 17.300l1.300 1.400L16 12 9.300 5.300Z",
    past: "M5.300 9.300 6.700 8l5.300 5.300L17.300 8l1.400 1.300L12 16 5.300 9.300Z",
    soat: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.200 14.200L11 13V7h1.500v5.200l4.500 2.700-.8 1.300Z",
    yulduz: "M12 17.270 18.180 21l-1.640-7.030L22 9.240l-7.190-.610L12 2 9.190 8.630 2 9.240l5.460 4.730L5.820 21 12 17.270Z"
  };
  function xnSvg(yol, cls) { return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="' + yol + '"/></svg>'; }
  function xnIk(nom, cls) {
    var s = drEl("span", "xn-ik" + (cls ? " " + cls : ""));
    s.innerHTML = xnSvg(XN_YOL[nom]);
    return s;
  }
  // Tugma yozuvi oxirida narx: «Kuchaytirish  (tanga) 35»
  function xnNarx(b, matn, narx) {
    b.textContent = "";
    b.classList.add("xn-narxli");
    b.appendChild(drEl("span", "", matn));
    var n = drEl("span", "xn-narx");
    n.appendChild(drEl("i", "pm-coin"));
    n.appendChild(drEl("b", "", String(narx)));
    b.appendChild(n);
    return b;
  }
  // O'sish chizig'i: jami bo'lak, shundan nechtasi to'lgan (oxirgisi yangi to'lgan bo'lsa jonlanadi)
  function xnBolak(jami, tolgan, yangi) {
    var q = drEl("span", "xn-bolak");
    for (var i = 1; i <= jami; i++) { q.appendChild(drEl("i", (i <= tolgan ? "on" : "") + (yangi && i === tolgan ? " yangi" : ""))); }
    return q;
  }
