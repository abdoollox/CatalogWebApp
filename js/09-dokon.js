/* DO'KON (egasi, 2026-10-12): galleonga JIHOZ va DAMLAMA - o'yinda haqiqiy ustunlik beradi (server: hpdokon.py, POST /api/dokon).
   Egasi qarorlari: xarid kuch berishi SHART («faqat ko'rinish» rad etilgan), lekin mahorat hal qilsin (ustunlik kichik); shaxmatda jihoz yo'q.
   Jihozlar (3 bosqichdan): supurgi (poyga va uchish bellashuvida tezlik), qolqop (duel kuchi - server; afsunlar shami), qozon (damlamalar shami),
   mantiya (himoyada xavf sekinroq), eslatgich (tarix darsida noto'g'ri variant o'chadi); to'rttasi o'z fani bellashuvida xato jarimasini kamaytiradi (server).
   Damlamalar: feliks (viktorina - server), tezlik (poyga - shu fayl so'raydi), diqqat (bellashuv - server).
   O'yinlar jihoz bosqichini dkDaraja(tur) dan oladi (oxirgi holat qurilmada ham saqlanadi - hp_dokon).
   Ilova kodi bir necha faylga bo'lingan; hammasi BIR umumiy maydonda ishlaydi
   va index.html dagi TARTIBDA yuklanadi. Yuklanish paytida keyingi fayldagi
   narsani chaqirmang - tekshiruv: tools/tartib.js */
"use strict";

  var API_DOKON = "https://bot.tizimshunos.uz/api/dokon";
  var DK_T = {
    uz: { kick: "Xogvarts", ttl: "Do'kon", hamyon: "Hamyoningizda",
          jihoz: "Jihozlar", jihozS: "Doimiy. Har bosqich oldingisidan kuchliroq", damlama: "Damlamalar",
          ol: "Sotib olish", kuchaytir: "Kuchaytirish", toliq: "Eng yuqori bosqich", sizda: function (n) { return "Sizda: " + n + " ta"; },
          bosqich: function (a, b) { return a + " / " + b + "\u2011bosqich"; },
          so: function (nom, narx) { return nom + "\n\n" + narx + " galleonga sotib olasizmi?"; }, ha: "Sotib olish", yoqJ: "Yo'q",
          pul: function (n) { return "Galleon yetmaydi — yana " + n + " ta kerak"; }, olindi: function (nom) { return nom + " — sizniki!"; }, aloqa: "Aloqa yo'q — qayta urinib ko'ring",
          yoqilgan: "Yoqilgan", ochirilgan: "O'chirilgan", qanday: "Qanday yig'iladi?", kam: function (n) { return "Yana " + n + " galleon kerak"; }, yoqdi: "Bir martalik. Bor va yoqilgan bo'lsa, o'zi ishlaydi", qayta: "Qayta urinish",
          q: { speed: "Poyga va uchish tezligi", duel: "Duelda afsun kuchi", danger: "Xavf sekinroq yaqinlashadi", n: "Bitta xato javobi o'chadigan savollar" }, sham: { qolqop: "Afsunlar darsida sham uzoqroq", qozon: "Damlamalar darsida sham uzoqroq" }, pen: "Bellashuvda xato jarimasi", s: " s", tur: { supurgi: "Supurgi", qolqop: "Duel qo'lqopi", qozon: "Qozon", mantiya: "Mantiya", eslatgich: "Eslatgich" },
          nom: { supurgi: ["Nimbus 2000", "Nimbus 2001", "Firebolt"], qolqop: ["Charm qo'lqop", "Ajdar terisidan qo'lqop", "Shoxdum terisidan qo'lqop"],
                 qozon: ["Mis qozon", "Kumush qozon", "Oltin qozon"], mantiya: ["Himoya mantiyasi", "Afsunlangan mantiya", "Ajdar terisidan mantiya"],
                 eslatgich: ["Kichik eslatgich", "Eslatgich shar", "Usta eslatgichi"] },
          dam: { feliks: ["Feliks Felitsis", "Viktorinada bitta xatoingiz kechiriladi (har viktorinada bir marta)"],
                 tezlik: ["Tezlik damlamasi", "Poygada startdan katta tezlik bilan chiqasiz"],
                 diqqat: ["Diqqat damlamasi", "Bellashuvda birinchi xatoingiz jarimasiz o'tadi"] },
          ishladi: { supurgi: function (nom, v) { return nom + ": tezlik +" + v + "%"; }, sham: function (nom, v) { return nom + ": sham " + v + "% uzoqroq"; },
                     xavf: function (nom, v) { return nom + ": xavf " + v + "% sekinroq"; }, esl: function (nom) { return nom + ": bitta noto'g'ri javob o'chirildi"; },
                     tezlik: "Tezlik damlamasi ishladi!", diqqat: "Diqqat damlamasi: birinchi xato kechirildi", feliks: "Feliks Felitsis sizni qutqardi — o'yinda qolasiz!" } },
    ru: { kick: "Хогвартс", ttl: "Лавка", hamyon: "В кошельке",
          jihoz: "Снаряжение", jihozS: "Навсегда. Каждый уровень сильнее предыдущего", damlama: "Зелья",
          ol: "Купить", kuchaytir: "Улучшить", toliq: "Максимальный уровень", sizda: function (n) { return "У вас: " + n; },
          bosqich: function (a, b) { return "Уровень " + a + " из " + b; },
          so: function (nom, narx) { return nom + "\n\nКупить за " + narx + " галлеонов?"; }, ha: "Купить", yoqJ: "Нет",
          pul: function (n) { return "Не хватает галлеонов — нужно ещё " + n; }, olindi: function (nom) { return nom + " — ваше!"; }, aloqa: "Нет связи — попробуйте ещё раз",
          yoqilgan: "Включено", ochirilgan: "Выключено", qanday: "Как их получить?", kam: function (n) { return "Нужно ещё галлеонов: " + n; }, yoqdi: "Одноразовые. Срабатывают сами, если есть и включены", qayta: "Повторить",
          q: { speed: "Скорость в гонке и полётах", duel: "Сила заклинаний в дуэли", danger: "Опасность приближается медленнее", n: "Вопросов без одного неверного ответа" }, sham: { qolqop: "Свеча на заклинаниях горит дольше", qozon: "Свеча на зельях горит дольше" }, pen: "Штраф за ошибку в состязании", s: " с", tur: { supurgi: "Метла", qolqop: "Дуэльные перчатки", qozon: "Котёл", mantiya: "Мантия", eslatgich: "Напоминалка" },
          nom: { supurgi: ["Нимбус-2000", "Нимбус-2001", "Молния"], qolqop: ["Кожаные перчатки", "Перчатки из драконьей кожи", "Перчатки из кожи хвостороги"],
                 qozon: ["Медный котёл", "Серебряный котёл", "Золотой котёл"], mantiya: ["Защитная мантия", "Зачарованная мантия", "Мантия из драконьей кожи"],
                 eslatgich: ["Малая напоминалка", "Напоминалка", "Напоминалка мастера"] },
          dam: { feliks: ["Феликс Фелицис", "В викторине одна ваша ошибка прощается (раз за викторину)"],
                 tezlik: ["Зелье скорости", "В гонке стартуете с большой скоростью"],
                 diqqat: ["Зелье внимания", "В состязании первая ошибка без штрафа"] },
          ishladi: { supurgi: function (nom, v) { return nom + ": скорость +" + v + "%"; }, sham: function (nom, v) { return nom + ": свеча на " + v + "% дольше"; },
                     xavf: function (nom, v) { return nom + ": опасность на " + v + "% медленнее"; }, esl: function (nom) { return nom + ": один неверный ответ убран"; },
                     tezlik: "Зелье скорости сработало!", diqqat: "Зелье внимания: первая ошибка прощена", feliks: "Феликс Фелицис спас вас — вы остаётесь в игре!" } },
    en: { kick: "Hogwarts", ttl: "Shop", hamyon: "In your purse",
          jihoz: "Gear", jihozS: "Permanent. Each level is stronger than the last", damlama: "Potions",
          ol: "Buy", kuchaytir: "Upgrade", toliq: "Top level", sizda: function (n) { return "You have: " + n; },
          bosqich: function (a, b) { return "Level " + a + " of " + b; },
          so: function (nom, narx) { return nom + "\n\nBuy for " + narx + " Galleons?"; }, ha: "Buy", yoqJ: "No",
          pul: function (n) { return "Not enough Galleons — you need " + n + " more"; }, olindi: function (nom) { return nom + " is yours!"; }, aloqa: "No connection — please try again",
          yoqilgan: "On", ochirilgan: "Off", qanday: "How do I earn them?", kam: function (n) { return n + " more Galleon" + (n === 1 ? "" : "s") + " needed"; }, yoqdi: "Single use. They work by themselves when you have one switched on", qayta: "Try again",
          q: { speed: "Speed in races and flying", duel: "Spell power in duels", danger: "Danger approaches slower", n: "Questions with one wrong answer removed" }, sham: { qolqop: "Candle lasts longer in Charms", qozon: "Candle lasts longer in Potions" }, pen: "Mistake penalty in the contest", s: " s", tur: { supurgi: "Broom", qolqop: "Duelling gloves", qozon: "Cauldron", mantiya: "Cloak", eslatgich: "Remembrall" },
          nom: { supurgi: ["Nimbus 2000", "Nimbus 2001", "Firebolt"], qolqop: ["Leather gloves", "Dragon-hide gloves", "Horntail-hide gloves"],
                 qozon: ["Copper cauldron", "Silver cauldron", "Gold cauldron"], mantiya: ["Protective cloak", "Enchanted cloak", "Dragon-hide cloak"],
                 eslatgich: ["Small Remembrall", "Remembrall", "Master's Remembrall"] },
          dam: { feliks: ["Felix Felicis", "One mistake is forgiven in the quiz (once per quiz)"],
                 tezlik: ["Speed potion", "You start the race at high speed"],
                 diqqat: ["Focus potion", "Your first mistake in a contest carries no penalty"] },
          ishladi: { supurgi: function (nom, v) { return nom + ": speed +" + v + "%"; }, sham: function (nom, v) { return nom + ": candle " + v + "% longer"; },
                     xavf: function (nom, v) { return nom + ": danger " + v + "% slower"; }, esl: function (nom) { return nom + ": one wrong answer removed"; },
                     tezlik: "The speed potion kicked in!", diqqat: "Focus potion: first mistake forgiven", feliks: "Felix Felicis saved you — you stay in!" } }
  };
  function dkT() { return DK_T[lang] || DK_T.uz; }

  var DK_QOIDA = { prices: [15, 35, 80], speed: [4, 8, 12], candle: [10, 20, 30], danger: [8, 16, 24], duel: 2, penalty: [2.6, 2.2, 1.8] };
  var dkData = null, dkVaqt = 0, dkKutmoqda = false, dkNavbat = [], dkLocal = null;
  try { dkData = JSON.parse(localStorage.getItem("hp_dokon") || "null"); } catch (e) { dkData = null; }

  function dkQoida() { return (dkData && dkData.rules) || DK_QOIDA; }
  // O'yinlar uchun: jihoz bosqichi (0 - yo'q) va shu bosqichdagi foiz
  function dkDaraja(tur) {
    var g = (dkData && dkData.gear) || [];
    for (var i = 0; i < g.length; i++) { if (g[i].k === tur) { return g[i].level || 0; } }
    return 0;
  }
  function dkFoiz(tur, qator) { var d = dkDaraja(tur), q = dkQoida()[qator] || []; return d > 0 ? (q[d - 1] || 0) : 0; }
  function dkNom(tur) { var d = dkDaraja(tur); return d > 0 ? dkT().nom[tur][d - 1] : ""; }
  function dkDamlama(kod) {
    var p = (dkData && dkData.potions) || [];
    for (var i = 0; i < p.length; i++) { if (p[i].k === kod) { return p[i].on ? (p[i].n || 0) : 0; } }
    return 0;
  }
  // O'yin boshida: jihoz ishlayotgani haqida qisqa xabar (tur: supurgi | sham | xavf | esl)
  function dkXabar(jihoz, tur, foiz) {
    if (!dkDaraja(jihoz)) { return; }
    try { showToast(dkT().ishladi[tur](dkNom(jihoz), foiz)); } catch (e) {}
  }
  function dkDamXabar(kod) { try { showToast(dkT().ishladi[kod]); } catch (e) {} }

  function dkSample(body) {
    if (!dkLocal) { dkLocal = { gal: 58, gear: { supurgi: 1, qolqop: 0, qozon: 2, mantiya: 0, eslatgich: 3 }, pot: { feliks: [1, true], tezlik: [0, true], diqqat: [3, false] } }; }
    var L2 = dkLocal, qosh = {};
    if (body && body.buy) {
      var k = body.buy;
      if (L2.gear[k] != null) {
        if (L2.gear[k] >= 3) { qosh.buy = "toliq"; } else if (L2.gal < DK_QOIDA.prices[L2.gear[k]]) { qosh.buy = "pul"; } else { L2.gal -= DK_QOIDA.prices[L2.gear[k]]; L2.gear[k]++; qosh.buy = "ok"; }
      } else {
        var narx = { feliks: 4, tezlik: 3, diqqat: 2 }[k];
        if (L2.gal < narx) { qosh.buy = "pul"; } else { L2.gal -= narx; L2.pot[k][0]++; qosh.buy = "ok"; }
      }
    }
    if (body && body.toggle) { L2.pot[body.toggle][1] = !!body.on; }
    var res = { ok: true, galleons: L2.gal, rules: DK_QOIDA,
      gear: ["supurgi", "qolqop", "qozon", "mantiya", "eslatgich"].map(function (g) { return { k: g, level: L2.gear[g], max: 3, price: L2.gear[g] < 3 ? DK_QOIDA.prices[L2.gear[g]] : null }; }),
      potions: [["feliks", 4], ["tezlik", 3], ["diqqat", 2]].map(function (p) { return { k: p[0], n: L2.pot[p[0]][0], on: L2.pot[p[0]][1], price: p[1] }; }) };
    for (var q in qosh) { if (Object.prototype.hasOwnProperty.call(qosh, q)) { res[q] = qosh[q]; } }
    return res;
  }
  function dkPost(body, cb) {
    if (!window.fetch) { return; }
    window.fetch(API_DOKON, { method: "POST", headers: { "Content-Type": "application/json", "X-Telegram-Init-Data": drInit() }, body: JSON.stringify(body || {}) })
      .then(function (r) { return r.json(); })
      .then(function (res) { cb(res && res.gear ? res : (MS_LOCAL ? dkSample(body) : res)); })
      ["catch"](function () { cb(MS_LOCAL ? dkSample(body) : null); });
  }
  function dkQabul(res) {
    dkData = res;
    dkVaqt = Date.now();
    try { localStorage.setItem("hp_dokon", JSON.stringify({ gear: res.gear, potions: res.potions, rules: res.rules, galleons: res.galleons })); } catch (e) {}
  }
  // Bosh sahifa ochilganda: daqiqada bir martadan ko'p so'ralmaydi, bosh sahifani qayta chizmaydi
  function dkLoad(cb) {
    if (!dkKutmoqda && Date.now() - dkVaqt < 60000) { if (cb) { cb(); } return; }
    if (cb) { dkNavbat.push(cb); }
    if (dkKutmoqda) { return; }                    // ketayotgan so'rov tugaganda hamma kutayotganga aytiladi
    dkKutmoqda = true;
    dkPost({}, function (res) {
      dkKutmoqda = false;
      dkVaqt = Date.now();
      if (res && res.gear) { dkQabul(res); }
      dkNavbat.splice(0).forEach(function (f) { f(); });
    });
  }
  function dkGalleon() { return dkData && dkData.galleons != null ? dkData.galleons : null; }

  function dkOpen() {
    try { $("scr-hub").classList.add("hidden"); } catch (e) {}
    drShowGame("scr-dokon");
    $("dk-kick").textContent = dkT().kick;
    $("dk-ttl").textContent = dkT().ttl;
    dkRender();
    dkVaqt = 0;
    dkLoad(function () {
      if ($("scr-dokon").classList.contains("hidden")) { return; }
      if (dkData && dkData.gear) { dkRender(); return; }
      dkRender();
      var box = $("dk-body"), b = drEl("button", "dr-btn ikkinchi", dkT().qayta);
      b.type = "button";
      b.addEventListener("click", dkOpen);
      box.removeChild(box.lastChild);
      box.appendChild(drEl("p", "xn-bosh", dkT().aloqa));
      box.appendChild(b);
    });
  }
  function dkYop() {
    $("scr-dokon").classList.add("hidden");
    openHub();
  }
  function dkRasm(nom) {
    var im = document.createElement("img");
    im.alt = "";
    im.loading = "lazy";
    im.onerror = function () { im.style.visibility = "hidden"; };
    im.src = IMG_DIR + "dokon/" + nom + ".webp";
    return im;
  }
  var dkBand = false;      // xarid ketmoqda (ikki marta bosilsa ikkinchisi o'tmaydi)
  function dkSotibOl(kod, nom, narx) {
    var t = dkT(), bor = dkGalleon() || 0;
    if (bor < narx) { gxOch({ narx: narx, bor: bor }); return; }
    testAsk(t.so(nom, narx), function () {
      if (dkBand) { return; }
      dkBand = true;
      dkPost({ buy: kod }, function (res) {
        dkBand = false;
        if (!res || !res.gear) { showToast(t.aloqa, "err"); return; }
        dkQabul(res);
        if (res.buy === "ok") {
          showToast(t.olindi(nom), "ok");
          try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("success"); } } catch (e) {} tovush("galleon");
          try { walLoad(); } catch (e2) {}                 // profildagi hamyon ham yangilansin
        } else if (res.buy === "pul") { showToast(t.pul(Math.max(1, narx - (res.galleons || 0))), "err"); }
        dkRender(res.buy === "ok" ? "olindi" : "");
      });
    }, { ok: t.ha, no: t.yoqJ });
  }
  // Jihoz beradigan foydalar: [nomi, bosqichdagi qiymati (0 - jihozsiz)]. Tarix bellashuvida xato 10 s (server: hpdars.TARIX_XATO_MS), qolganlarida 3 s.
  function dkQatorlar(tur) {
    var t = dkT(), q = dkQoida(), son = function (v) { return String(Math.round(v * 10) / 10).replace(".", lang === "en" ? "." : ","); };
    var foiz = function (k) { return function (d) { return d ? "+" + q[k][d - 1] + "%" : "0%"; }; };
    var jarima = function (asos) { return [t.pen, function (d) { return son(d ? q.penalty[d - 1] * asos / 3 : asos) + t.s; }]; };
    return {
      supurgi: [[t.q.speed, foiz("speed")]],
      qolqop: [[t.q.duel, function (d) { return d ? "+" + q.duel * d : "0"; }], [t.sham.qolqop, foiz("candle")], jarima(3)],
      qozon: [[t.sham.qozon, foiz("candle")], jarima(3)],
      mantiya: [[t.q.danger, foiz("danger")], jarima(3)],
      eslatgich: [[t.q.n, function (d) { return String(d); }], jarima(10)]
    }[tur];
  }

  var dkTan = "";        // peshtaxtada turgan jihoz
  function dkRender(harakat) {
    var d = dkData, t = dkT(), box = $("dk-body");
    if (!box) { return; }
    box.innerHTML = "";
    var ham = drEl("div", "xn-p dk-ham"), hs = drEl("span", "dk-ham-s");
    ham.appendChild(drEl("i", "pm-coin"));
    hs.appendChild(drEl("small", "", t.hamyon));
    hs.appendChild(drEl("b", "", d && d.galleons != null ? String(d.galleons) : "…"));
    ham.appendChild(hs);
    var gq = drEl("button", "xn-kichik", t.qanday);
    gq.type = "button";
    gq.addEventListener("click", function () { gxOch(); });
    ham.appendChild(gq);
    box.appendChild(ham);
    if (!d || !d.gear) { box.appendChild(drEl("div", "xn-soya")); return; }
    var bor = d.galleons || 0;
    // Sotib olish tugmasi: yetsa - narxi bilan, yetmasa - nechta galleon kamligi (bosilsa «qanday yig'iladi»)
    var olTugma = function (kod, nom, narx, matn) {
      var b = drEl("button", "dr-btn dk-btn");
      b.type = "button";
      if (bor < narx) { b.classList.add("ikkinchi"); xnNarx(b, t.kam(narx - bor), narx); } else { xnNarx(b, matn, narx); }
      b.addEventListener("click", function () { dkSotibOl(kod, nom, narx); });
      return b;
    };
    xonaSek(box, t.jihoz);
    box.appendChild(drEl("p", "dk-iz", t.jihozS));
    // Tokcha: beshta jihoz, ostida keyingi bosqich narxi
    if (!d.gear.some(function (g) { return g.k === dkTan; })) {
      dkTan = (d.gear.filter(function (g) { return g.level < g.max && g.price <= bor; })[0] || d.gear[0]).k;
    }
    var tok = drEl("div", "dk-tok"), g = null;
    d.gear.forEach(function (q) {
      if (q.k === dkTan) { g = q; }
      var b = drEl("button", (q.k === dkTan ? "on" : "") + (q.level ? "" : " yoq"));
      b.type = "button";
      b.setAttribute("aria-label", t.tur[q.k]);
      b.setAttribute("aria-pressed", q.k === dkTan ? "true" : "false");
      b.appendChild(dkRasm(q.k + "-" + Math.max(1, q.level)));
      var pp = drEl("span", "dk-pips");
      for (var i = 1; i <= q.max; i++) { pp.appendChild(drEl("i", i <= q.level ? "on" : "")); }
      b.appendChild(pp);
      b.addEventListener("click", function () { dkTan = q.k; dkRender("kirdi"); });
      tok.appendChild(b);
    });
    box.appendChild(tok);
    // Peshtaxta: uch bosqichning rasmi, «hozir -> keyingi» solishtiruvi, bitta tugma
    var pesh = drEl("div", "dk-pesh" + (harakat ? " " + harakat : "")), toliq = g.level >= g.max, bosh = drEl("div", "dk-pesh-h");
    bosh.appendChild(drEl("h2", "", toliq ? t.nom[g.k][g.max - 1] : t.nom[g.k][g.level]));
    bosh.appendChild(drEl("small", "", t.tur[g.k] + ", " + t.bosqich(toliq ? g.max : g.level + 1, g.max).toLowerCase()));
    var nar = drEl("div", "dk-narvon n" + (toliq ? g.max : g.level + 1));
    for (var n = 1; n <= g.max; n++) {
      var pog = drEl("span", n <= g.level ? "bor" : n === g.level + 1 ? "key" : "");
      pog.appendChild(dkRasm(g.k + "-" + n));
      if (n <= g.level) { pog.appendChild(xnIk("bajar")); }
      nar.appendChild(pog);
    }
    pesh.appendChild(nar);
    pesh.appendChild(bosh);
    var jad = drEl("div", "dk-sol");
    dkQatorlar(g.k).forEach(function (q) {
      var r = drEl("div", "");
      r.appendChild(drEl("span", "", q[0]));
      if (toliq) { r.appendChild(drEl("b", "", q[1](g.max))); }
      else {
        r.appendChild(drEl("s", "", q[1](g.level)));
        r.appendChild(xnIk("ong"));
        r.appendChild(drEl("b", "", q[1](g.level + 1)));
      }
      jad.appendChild(r);
    });
    pesh.appendChild(jad);
    if (toliq) { var tq = drEl("p", "dk-toliq", t.toliq); tq.insertBefore(xnIk("bajar"), tq.firstChild); pesh.appendChild(tq); }
    else { pesh.appendChild(olTugma(g.k, t.nom[g.k][g.level], g.price, g.level > 0 ? t.kuchaytir : t.ol)); }
    box.appendChild(pesh);

    xonaSek(box, t.damlama);
    box.appendChild(drEl("p", "dk-iz", t.yoqdi));
    (d.potions || []).forEach(function (p) {
      var k = drEl("div", "dk-dam" + (p.n > 0 ? " bor" : "")), rasm = dkRasm(p.k), m = drEl("div", "dk-dam-m");
      k.appendChild(rasm);
      m.appendChild(drEl("h3", "", t.dam[p.k][0]));
      m.appendChild(drEl("p", "", t.dam[p.k][1]));
      var hol = drEl("div", "dk-dam-h");
      hol.appendChild(drEl("span", "", t.sizda(p.n)));
      if (p.n > 0) {
        var sw = drEl("button", "dk-tg" + (p.on ? " on" : ""));
        sw.type = "button";
        sw.setAttribute("role", "switch");
        sw.setAttribute("aria-checked", p.on ? "true" : "false");
        sw.appendChild(drEl("span", "", p.on ? t.yoqilgan : t.ochirilgan));
        sw.appendChild(drEl("i"));
        sw.addEventListener("click", function () {
          if (sw.disabled) { return; }
          sw.disabled = true; sw.classList.toggle("on");              // darhol javob; xato bo'lsa qayta chizilganda eski holatiga qaytadi
          dkPost({ toggle: p.k, on: p.on ? 0 : 1 }, function (res) { if (res && res.gear) { dkQabul(res); } else { showToast(t.aloqa, "err"); } dkRender(); });
        });
        hol.appendChild(sw);
      }
      m.appendChild(hol);
      k.appendChild(m);
      k.appendChild(olTugma(p.k, t.dam[p.k][0], p.price, t.ol));
      box.appendChild(k);
    });
  }

  function dkSetup() {
    $("dk-back").addEventListener("click", dkYop);
  }

  dkSetup();
