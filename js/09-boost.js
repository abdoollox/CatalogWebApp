/* Kanalga boost (egasi, 2026-12-23): kutubxonada karta, FAQAT Telegram Premium egalariga (boshqalar boost bera olmaydi).
   Qoidalar serverda (hpboost.py, POST /api/boost): {} -> {on, done, yangi, soni, kerak}; done - 4 ta boostning hammasi berilgan,
   yangi - bu hozirgina ko'rindi (rahmat oynasi va nishon). 1-3 ta bergan odamga karta nechta qolganini aytadi.
   Yopilsa shu qurilmada qaytib chiqmaydi (hp_boost_off). Kutubxona uslubi: zamonaviy, qahramonsiz, kumush. */
  var API_BOOST = "https://bot.tizimshunos.uz/api/boost", BST_HAVOLA = "https://t.me/boost/garripotter_kolleksiya";
  var bstData = null, bstKut = false, bstVaqt = 0, bstBordi = false;
  var BST_T = {
    uz: { t: "Kanalimizga boost bering", b: "Bepul, bir necha soniya", q: function (n) { return "Yana " + n + " ta boostingiz qoldi"; }, qb: "Hammasiga «Chaqmoq» nishoni", x: "Yopish", rk: "Rahmat!", rt: "Boostlaringiz qabul qilindi", rp: "Kanalimiz siz bilan yangi darajaga yaqinlashdi. «Chaqmoq» nishoni profilingizda.", ok: "Davom etish" },
    ru: { t: "Дайте нашему каналу буст", b: "Бесплатно, пара секунд", q: function (n) { return "Осталось бустов: " + n; }, qb: "За все — значок «Молния»", x: "Закрыть", rk: "Спасибо!", rt: "Ваши бусты приняты", rp: "С вами канал стал ближе к новому уровню. Значок «Молния» уже в вашем профиле.", ok: "Продолжить" },
    en: { t: "Boost our channel", b: "Free, takes a few seconds", q: function (n) { return n + (n > 1 ? " boosts left" : " boost left"); }, qb: "All four earn the Lightning badge", x: "Close", rk: "Thank you!", rt: "Your boosts are in", rp: "The channel is closer to a new level thanks to you. The Lightning badge is in your profile.", ok: "Continue" }
  };
  function bstT() { return BST_T[lang] || BST_T.uz; }
  function bstYopiq() { try { return window.localStorage.getItem("hp_boost_off") === "1"; } catch (e) { return false; } }

  function bstPremium() { try { return !!(tgUser() || {}).is_premium; } catch (e) { return false; } }

  function bstLoad(majbur) {
    bstKarta();
    if (!(bstPremium() || (ankData && ankData.admin)) || bstKut || (!majbur && (bstYopiq() || Date.now() - bstVaqt < 600000)) || !window.fetch) { return; }
    if (!majbur && hpErta(bstLoad)) { return; }
    bstKut = true;
    window.fetch(API_BOOST, { method: "POST", headers: { "Content-Type": "application/json", "X-Telegram-Init-Data": drInit() }, body: "{}" })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        bstKut = false; bstVaqt = Date.now();
        if (!d || !d.ok) { return; }
        bstData = d; bstKarta();
        if (d.yangi) { bstRahmat(); }
      })["catch"](function () { bstKut = false; });
  }

  function bstKarta() {
    var hog = $("hogc"), c = $("bstc"), d = bstData, t = bstT(), ank = $("ankc");
    if (!hog) { return; }
    // Bir vaqtda bitta iltimos: so'rovnoma kartasi turgan bo'lsa, u birinchi
    var kor = !!(d && d.on && !d.done) && !bstYopiq() && !(ank && !ank.classList.contains("hidden"));
    if (!c) {
      if (!kor) { return; }
      c = document.createElement("div");
      c.id = "bstc"; c.className = "ankc bstc"; c.setAttribute("role", "button"); c.tabIndex = 0;
      hog.parentNode.insertBefore(c, hog.nextSibling);
      c.onclick = bstOch;
      c.onkeydown = function (ev) { if (ev.target === c && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); bstOch(); } };
    }
    c.classList.toggle("hidden", !kor);
    if (!kor) { return; }
    c.innerHTML = '<span class="bstc-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 2v11h3v9l7-12h-4l4-8z"/></svg></span><span class="ankc-tx"><b class="ankc-t"></b><span class="bstc-b"></span></span>' +
      '<button class="hogc-x bstc-x" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button>';
    var qoldi = d.soni > 0 ? (d.kerak || 4) - d.soni : 0;
    c.querySelector(".ankc-t").textContent = qoldi ? t.q(qoldi) : t.t;
    c.querySelector(".bstc-b").textContent = qoldi ? t.qb : t.b;
    var x = c.querySelector(".bstc-x");
    x.setAttribute("aria-label", t.x);
    x.onclick = function (ev) {
      ev.stopPropagation();
      try { window.localStorage.setItem("hp_boost_off", "1"); } catch (e) {}
      c.classList.add("hidden");
    };
  }

  function bstOch() {
    bstBordi = true;
    try { if (tg && tg.openTelegramLink) { tg.openTelegramLink(BST_HAVOLA); return; } } catch (e) {}
    window.open(BST_HAVOLA, "_blank");
  }

  function bstRahmat() {
    var t = bstT();
    nshBox({ codes: ["boost"], kick: t.rk, title: t.rt, text: t.rp, ok: t.ok });
  }

  // Boost oynasidan ilovaga qaytganda natija tekshiriladi
  function bstQaytdi() { if (bstBordi && !document.hidden) { bstBordi = false; setTimeout(function () { bstLoad(true); }, 1200); } }
  document.addEventListener("visibilitychange", bstQaytdi);
  window.addEventListener("focus", bstQaytdi);
