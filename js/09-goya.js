/* DIREKTOR XONASI - g'oyalar qutisi (egasi, 2026-11-05): Notion'dagi g'oya so'rovnomasi o'rniga, Xogvarts sahifasida xona.
   Xonada (ro'yxatlar uch tabda - Ishlanmoqda/Bajarildi/Mening, ixcham qatorlar): Dambldor salomi, G'oyalar kosasi (g'oya yozish; «Xotiralar kosasi» EMAS - egasi: unutish ma'nosi), Direktor stoli (qabul qilingan - ustida ishlanmoqda),
   Amalga oshgan g'oyalar devori (muallif ismi bilan - egasi rozi), Mening g'oyalarim (holat va javob).
   Ovoz berish YO'Q (egasi rad etgan). Maxfiy so'z o'yini YO'Q (egasi: kerak emas).
   Xogvarts katagi - barcha xonalar ochiladigan kursdan (GOY_KURS). Kanal videosi tugmasi (startapp=goya) va so'rovnoma
   oxiri xonani to'g'ridan-to'g'ri ochadi - Xogvartsga kirmagan odam ham g'oya yoza oladi.
   Server: hpgoya.py, POST /api/goya ({} - o'z g'oyalari + stol + devor, {yangi: {nom, batafsil, bolim}}). YOQIQ = False - faqat adminga.
   «Batafsil» maydoni g'oya ortidagi ehtiyojni so'raydi (The Mom Test: g'oyani tushunib ol, ko'r-ko'rona bajarma).
   Ilova kodi bir necha faylga bo'lingan; hammasi BIR umumiy maydonda ishlaydi
   va index.html dagi TARTIBDA yuklanadi. Yuklanish paytida keyingi fayldagi
   narsani chaqirmang - tekshiruv: tools/tartib.js */
"use strict";

  var API_GOYA = "https://bot.tizimshunos.uz/api/goya";
  var GOY_KURS = 3;                       // Xonalar guruhining hammasi (Qo'riqxona, Issiqxona) 3-kursda ochiladi
  var GOY_BOLIM = ["filmlar", "kutubxona", "xogvarts", "boshqa"];
  var GOY_RASM = { xona: "img/sahna/goya.webp", kosa: "img/goya/kosa.webp" };
  var GOY_T = {
    uz: {
      kick: "Xogvarts", egasi: "Albus Dambldor", ttl: "Direktor xonasi", korik: "Faqat sizga ko'rinadi", meningN: function (n) { return "Sizniki: " + n; }, foksNom: "Foks xati", foksGo: "Direktor xonasiga", bajN: function (n) { return n + " g'oya bajarildi"; },
      salom: "Xush kelibsiz! G'oyangizni kosaga yozing — javobimni Foks olib boradi.",
      kosa: "G'oyalar kosasi", kosaS: "Ilovaga nima qo'shilsin yoki o'zgarsin?", yoz: "G'oya yozish",
      nom: "Qisqacha", nomP: "Masalan: kitoblarni ovozli qilish",
      bat: "Bu sizga qachon kerak bo'ldi?", batP: "Oxirgi marta nima qilmoqchi edingiz va nima xalaqit berdi? (ixtiyoriy)",
      bolim: "Qaysi bo'lim", b: { filmlar: "Filmlar", kutubxona: "Kutubxona", xogvarts: "Xogvarts", boshqa: "Boshqa" },
      yubor: "Kosaga yozish", ochiq: "Qabul qilingan g'oyalar ismingiz bilan boshqalarga ham ko'rinadi.", bekor: "Bekor qilish", yuborildi: "G'oyangiz kosaga yozildi — Dambldor ko'rib chiqadi",
      stol: "Direktor stoli", stolS: "Ustida ishlanmoqda", stolB: "Hozircha ustida ishlanayotgan g'oya yo'q",
      tabStol: "Jarayonda", tabDevor: "Bajarildi", tabMening: "Mening", yana: function (n) { return "Yana ko'rsatish (" + n + ")"; },
      devor: "Amalga oshgan g'oyalar", devorB: "Hali bajarilgan g'oya yo'q. Birinchisi sizniki bo'lishi mumkin!",
      mening: "Mening g'oyalarim", bosh: "Hali g'oya yubormagansiz",
      h: { yangi: "Yangi", korildi: "Ko'rib chiqilmoqda", qabul: "Qabul qilindi", rad: "Hozircha qabul qilinmadi", bajarildi: "Bajarildi", keyin: "Keyinroq", bor: "Ilovada bor", javob: "Javob berildi", arxiv: "O'qildi", n_qabul: "Tuzatilmoqda", n_bajarildi: "Tuzatildi" },
      javob: "Dambldor javobi", xNom: "Kamida 3 harf yozing", xKop: function (n) { return "Bugun " + n + " ta g'oya yubordingiz — ertaga yana yozing"; },
      xato: "Aloqa yo'q — qayta urinib ko'ring",
      hissa: "G'oyalarni amalga oshirishga hissa", hissaS: "Ixtiyoriy. Hissa qo'shganlarga «Xogvarts homiysi» nishoni va Dambldordan rahmat xati.", hissaIz: "To'lov sahifasidagi «Xabar» qatoriga Telegram nomingizni yozing — nishonni shunga beramiz:", hissaB: "Hissa qo'shish", sumT: "Summani tanlang", sumB: "Boshqa", sumP: "Summa, so'm", sumMin: "Kamida 5 000 so'm", som: "so'm", nusxa: "Nusxa olish", nusxaOk: "Nusxa olindi", hissaNom: "Telegram ID",
      tileS: function (n) { return n ? n + " g'oya bajarildi" : "G'oya yozish"; }
    },
    ru: {
      kick: "Хогвартс", egasi: "Альбус Дамблдор", ttl: "Кабинет директора", korik: "Видно только вам", meningN: function (n) { return "Ваших: " + n; }, foksNom: "Письмо от Фоукса", foksGo: "В кабинет директора", bajN: function (n) { return "Воплощено: " + n; },
      salom: "Добро пожаловать! Запишите идею в чашу — мой ответ принесёт Фоукс.",
      kosa: "Чаша идей", kosaS: "Что добавить или изменить в приложении?", yoz: "Написать идею",
      nom: "Кратко", nomP: "Например: озвучить книги",
      bat: "Когда вам это понадобилось?", batP: "Что вы хотели сделать в последний раз и что помешало? (необязательно)",
      bolim: "Раздел", b: { filmlar: "Фильмы", kutubxona: "Библиотека", xogvarts: "Хогвартс", boshqa: "Другое" },
      yubor: "Записать в чашу", ochiq: "Принятые идеи видны другим вместе с вашим именем.", bekor: "Отмена", yuborildi: "Идея записана в чашу — Дамблдор её рассмотрит",
      stol: "Стол директора", stolS: "В работе", stolB: "Пока нет идей в работе",
      tabStol: "В работе", tabDevor: "Готово", tabMening: "Мои", yana: function (n) { return "Показать ещё (" + n + ")"; },
      devor: "Воплощённые идеи", devorB: "Пока нет воплощённых идей. Первой может стать ваша!",
      mening: "Мои идеи", bosh: "Вы ещё не отправляли идей",
      h: { yangi: "Новая", korildi: "На рассмотрении", qabul: "Принята", rad: "Пока не принята", bajarildi: "Реализована", keyin: "Позже", bor: "Уже есть", javob: "Есть ответ", arxiv: "Прочитано", n_qabul: "Исправляем", n_bajarildi: "Исправлено" },
      javob: "Ответ Дамблдора", xNom: "Напишите хотя бы 3 буквы", xKop: function (n) { return "Сегодня вы отправили " + n + " идей — напишите завтра"; },
      xato: "Нет связи — попробуйте ещё раз",
      hissa: "Помочь воплотить идеи", hissaS: "Добровольно. Помогающим — значок «Покровитель Хогвартса» и письмо с благодарностью от Дамблдора.", hissaIz: "На странице оплаты в поле «Сообщение» укажите свой ник в Telegram — по нему мы выдадим значок:", hissaB: "Поддержать", sumT: "Выберите сумму", sumB: "Другая", sumP: "Сумма, сум", sumMin: "Минимум 5 000 сум", som: "сум", nusxa: "Копировать", nusxaOk: "Скопировано", hissaNom: "Telegram ID",
      tileS: function (n) { return n ? "Воплощено: " + n : "Написать идею"; }
    },
    en: {
      kick: "Hogwarts", egasi: "Albus Dumbledore", ttl: "Headmaster's office", korik: "Only you can see this", meningN: function (n) { return "Yours: " + n; }, foksNom: "Letter from Fawkes", foksGo: "To the Headmaster's office", bajN: function (n) { return n + " ideas done"; },
      salom: "Welcome! Write your idea in the bowl — Fawkes will bring my reply.",
      kosa: "The Idea Bowl", kosaS: "What should the app add or change?", yoz: "Write an idea",
      nom: "In short", nomP: "E.g. audio versions of the books",
      bat: "When did you need it?", batP: "What were you trying to do last time, and what got in the way? (optional)",
      bolim: "Section", b: { filmlar: "Films", kutubxona: "Library", xogvarts: "Hogwarts", boshqa: "Other" },
      yubor: "Write into the bowl", ochiq: "Accepted ideas are visible to others with your name.", bekor: "Cancel", yuborildi: "Your idea is in the bowl — Dumbledore will review it",
      stol: "Headmaster's desk", stolS: "In progress", stolB: "No ideas in progress yet",
      tabStol: "In progress", tabDevor: "Done", tabMening: "Mine", yana: function (n) { return "Show more (" + n + ")"; },
      devor: "Ideas come true", devorB: "No ideas done yet. Yours could be the first!",
      mening: "My ideas", bosh: "You haven't sent any ideas yet",
      h: { yangi: "New", korildi: "Under review", qabul: "Accepted", rad: "Not accepted for now", bajarildi: "Done", keyin: "Later", bor: "Already in the app", javob: "Answered", arxiv: "Read", n_qabul: "Being fixed", n_bajarildi: "Fixed" },
      javob: "Dumbledore's reply", xNom: "Please write at least 3 letters", xKop: function (n) { return "You sent " + n + " ideas today — write again tomorrow"; },
      xato: "No connection — please try again",
      hissa: "Help bring the ideas to life", hissaS: "Optional. Supporters get the «Patron of Hogwarts» badge and a thank-you letter from Dumbledore.", hissaIz: "On the payment page, put your Telegram username in the «Message» field so we can give you the badge:", hissaB: "Support", sumT: "Choose an amount", sumB: "Other", sumP: "Amount, UZS", sumMin: "At least 5,000 UZS", som: "UZS", nusxa: "Copy", nusxaOk: "Copied", hissaNom: "Telegram ID",
      tileS: function (n) { return n ? n + " ideas done" : "Write an idea"; }
    }
  };
  function goyT() { return GOY_T[lang] || GOY_T.uz; }

  var goyData = null, goyVaqt = 0, goyKut = false, goyNavbat = [], goyXato = false, goyLocal = null, goyHubOn = false, goyHubN = 0;
  var goySp = false;
  try {
    var goyS = (tg && tg.initDataUnsafe && tg.initDataUnsafe.start_param) || "";
    if (!goyS) { var goyM = /[?&#]tgWebAppStartParam=([^&#]+)/.exec((window.location.search || "") + (window.location.hash || "")); if (goyM) { goyS = decodeURIComponent(goyM[1]); } }
    goySp = goyS === "goya";
  } catch (e) { goySp = false; }

  // Mahalliy ko'rik (localhost): server o'rnida namuna
  function goySample(body) {
    if (!goyLocal) {
      goyLocal = {
        list: [{ id: 1, nom: "Kitoblarni ovozli qilish", batafsil: "Yo'lda ketayotganda tinglasam bo'lardi", bolim: "kutubxona", holat: "qabul", javob: "Rejaga kiritdik, rahmat!", vaqt: "2026-11-01T10:00:00Z" }],
        stol: [{ id: 1, nom: "Kitoblarni ovozli qilish", bolim: "kutubxona", ism: "Malika", house: "ravenclaw" },
               { id: 4, nom: "Turnirlar jadvalini taqvimga qo'shish", bolim: "xogvarts", ism: "Jasur", house: "gryffindor" }],
        devor: [{ id: 2, nom: "Pleyerda to'xtagan joydan davom etish", bolim: "filmlar", ism: "Farangiz", house: "slytherin" },
                { id: 3, nom: "Shokolad qurbaqa kolleksiyasi", bolim: "xogvarts", ism: "Dilnoza", house: "hufflepuff" },
                { id: 5, nom: "Toshchalar o'yinini ikki raund qilish", bolim: "xogvarts", ism: "Sardor", house: "gryffindor" }]
      };
    }
    if (body && body.yangi) {
      if (String(body.yangi.nom || "").trim().length < 3) { return { ok: false, error: "nom" }; }
      goyLocal.list.unshift({ id: goyLocal.list.length + 10, nom: body.yangi.nom, batafsil: body.yangi.batafsil || "", bolim: body.yangi.bolim, holat: "yangi", javob: "", vaqt: new Date().toISOString() });
    }
    return { ok: true, on: true, preview: true, list: goyLocal.list, stol: goyLocal.stol, devor: goyLocal.devor, kuniga: 5, donat: "https://taps.uz/garripotter_kolleksiya/d" };
  }
  function goyPost(body, cb) {
    if (!window.fetch) { cb(null); return; }
    window.fetch(API_GOYA, { method: "POST", headers: { "Content-Type": "application/json", "X-Telegram-Init-Data": drInit() }, body: JSON.stringify(body || {}) })
      .then(function (r) { return r.json(); })
      .then(function (res) { cb(res && (res.ok || res.error) ? res : (MS_LOCAL ? goySample(body) : res)); })
      ["catch"](function () { cb(MS_LOCAL ? goySample(body) : null); });
  }
  function goyOn() { return !!(goyData && goyData.on); }
  // 2 daqiqada bir martadan ko'p so'ralmaydi; kutilmoqda bo'lsa cb keyin chaqiriladi
  function goyLoad(cb) {
    if (goyData && Date.now() - goyVaqt < 120000) { cb && cb(); return; }
    if (cb) { goyNavbat.push(cb); }
    if (goyKut) { return; }
    goyKut = true;
    goyPost({}, function (res) {
      goyKut = false; goyVaqt = Date.now();
      if (res && res.ok) { goyData = res; }
      goyNavbat.splice(0).forEach(function (f) { f(); });
    });
  }
  // Xogvarts bosh sahifasi (openHub): katak ko'rinishi o'zgarsagina bosh sahifa bir marta qayta chiziladi
  function goyHub() {
    goyLoad(function () {
      var n = ((goyData && goyData.devor) || []).length;
      if (goyOn() !== goyHubOn || n !== goyHubN) { goyHubOn = goyOn(); goyHubN = n; try { hubSoya(); } catch (e) {} }
    });
  }
  function goyTile() {
    if (!goyOn()) { return []; }
    var t = goyT();
    return [{ key: "goya", kurs: GOY_KURS, title: t.ttl, sub: t.tileS(((goyData && goyData.devor) || []).length), self: true, go: goyOch }];
  }
  // Kanal videosi tugmasi (startapp=goya): kutubxona ochilganda (renderWorldBtn) xonani o'zi ochadi
  function goyStart() {
    if (!goySp) { return; }
    goySp = false;
    goyLoad(function () { if (goyOn()) { setTimeout(goyOch, 500); } });
  }

  // ---------- Xona (xona qolipi - js/09-xona-qolip.js) ----------
  var goyX = null;
  function goyHolatYoz() {
    if (!goyX) { return; }
    var t = goyT(), d = goyData || {};
    goyX.kick(d.preview ? t.korik : t.egasi);
    goyX.holat("", "");      // egasi, 2026-11-05: bu xonada holat qatori kerak emas
  }
  function goyOch() {
    try { ankYop(); } catch (e) {}
    var t = goyT();
    goyX = xonaQur({ id: "goy", kick: t.egasi, ttl: t.ttl, ortga: goyYop, rasm: GOY_RASM.xona,
                     egasi: { matn: t.salom, rasm: ANK_RASM.salom, ustida: true } });
    goyHolatYoz();
    goyXato = false;
    xonaOch(goyX);
    goyChiz();
    goySora();
  }
  function goySora() {
    goyXato = false;
    goyPost({}, function (res) {
      if (res && res.ok) { goyData = res; goyVaqt = Date.now(); goyHolatYoz(); } else { goyXato = !goyData; }
      goyBolimlar();
    });
  }
  function goyYop() { xonaYop(goyX); }
  function goyChiz() {
    var ich = goyX.ich, t = goyT();
    ich.innerHTML = "";
    // Xotiralar kosasi - asosiy harakat
    var k = drEl("div", "goy-kosa");
    k.id = "goy-kosa";
    var kb = drEl("div", "goy-kosa-b");
    var ki = drEl("span", "goy-kosa-im");
    var kim = document.createElement("img"); kim.alt = ""; kim.src = GOY_RASM.kosa;
    kim.onerror = function () { kim.remove(); };
    ki.appendChild(kim);
    kb.appendChild(ki);
    var kt = drEl("span", "goy-kosa-tx");
    kt.appendChild(drEl("b", "", t.kosa));
    kt.appendChild(drEl("span", "", t.kosaS));
    kb.appendChild(kt);
    k.appendChild(kb);
    var och = drEl("button", "dr-btn", t.yoz);
    och.type = "button"; och.id = "goy-och";
    och.onclick = function () { k.classList.add("ochiq"); setTimeout(function () { try { $("goy-nom").focus({ preventScroll: true }); k.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (e) {} }, 200); };
    k.appendChild(och);
    k.appendChild(goyForma());
    ich.appendChild(k);
    // Donat (hpdonat): havola bo'lsa ko'rinadi; to'lov tashqi sahifada (Click / Payme / Uzum)
    var dn = drEl("div", "goy-donat hidden");
    dn.id = "goy-donat";
    ich.appendChild(dn);
    // Stol, devor, mening g'oyalarim
    var bl = drEl("div", "");
    bl.id = "goy-bl";
    ich.appendChild(bl);
    goyBolimlar();
  }
  function goyForma() {
    var t = goyT(), f = drEl("div", "goy-f");
    var l1 = drEl("label", "goy-l", t.nom), l2 = drEl("label", "goy-l", t.bat);
    l1.htmlFor = "goy-nom"; l2.htmlFor = "goy-bat";
    f.appendChild(l1);
    var nom = document.createElement("input");
    nom.id = "goy-nom"; nom.maxLength = 120; nom.placeholder = t.nomP; nom.className = "goy-in";
    f.appendChild(nom);
    f.appendChild(l2);
    var bat = document.createElement("textarea");
    bat.id = "goy-bat"; bat.maxLength = 1500; bat.rows = 3; bat.placeholder = t.batP; bat.className = "goy-in";
    f.appendChild(bat);
    // Bo'lim tanlovi yo'q (egasi, 2026-11-05) - g'oya «boshqa» bo'lib boradi, kerak bo'lsa panelda ajratiladi
    f.appendChild(drEl("p", "goy-izoh", t.ochiq));
    var iz = drEl("p", "ank-iz hidden");
    iz.id = "goy-iz";
    f.appendChild(iz);
    var ok = drEl("button", "ank-ok", t.yubor);
    ok.type = "button"; ok.id = "goy-ok";
    ok.onclick = goyYubor;
    f.appendChild(ok);
    var bk = drEl("button", "ank-skip", t.bekor);
    bk.type = "button";
    bk.onclick = function () { $("goy-kosa").classList.remove("ochiq"); iz.classList.add("hidden"); };
    f.appendChild(bk);
    return f;
  }
  function goyYubor() {
    var t = goyT(), nom = $("goy-nom").value.trim(), iz = $("goy-iz"), ok = $("goy-ok");
    if (nom.replace(/[^\p{L}]/gu, "").length < 3) { iz.textContent = t.xNom; iz.classList.remove("hidden"); $("goy-nom").focus(); return; }
    if (ok.disabled) { return; }
    ok.disabled = true;
    goyPost({ yangi: { nom: nom, batafsil: $("goy-bat").value.trim(), bolim: "boshqa" }, lang: lang }, function (res) {
      ok.disabled = false;
      if (res && res.ok) {
        goyData = res; goyVaqt = Date.now();
        $("goy-nom").value = ""; $("goy-bat").value = ""; iz.classList.add("hidden");
        goyIp();
        goyHolatYoz();
        showToast(t.yuborildi, "ok");
        try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("success"); } } catch (e) {}
        goyBolimlar();
        return;
      }
      iz.textContent = res && res.error === "kop" ? t.xKop((goyData && goyData.kuniga) || 5) : res && res.error === "nom" ? t.xNom : t.xato;
      iz.classList.remove("hidden");
    });
  }
  // Kumush ip kosaga tushadi (g'oya yuborilganda). Holat o'zgarsa javobni Foks olib boradi (hppochta.foks_xat, js/15-pochta.js owlFoks)
  function goyIp() {
    var k = $("goy-kosa");
    k.classList.remove("ochiq");
    k.classList.remove("ip"); void k.offsetWidth; k.classList.add("ip");
    setTimeout(function () { k.classList.remove("ip"); }, 1900);
    try { k.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {}
  }
  function goySana(iso) {
    try { var d = new Date(iso); return d.getDate() + "." + String(d.getMonth() + 1).padStart(2, "0") + "." + d.getFullYear(); } catch (e) { return ""; }
  }
  function goyGerb(h) {
    var i = document.createElement("img");
    i.className = "goy-gerb"; i.alt = "";
    try { if (h && HOUSES[h] && HOUSES[h].img) { i.src = IMG_DIR + HOUSES[h].img; return i; } } catch (e) {}
    return null;
  }
  // G'oyalar ro'yxati (egasi, 2026-11-05: g'oyalar ko'payganda ham ixcham bo'lsin): uch tab - Ishlanmoqda, Bajarildi, Mening;
  // hammasi bir xil ixcham qatorda (oltin ramkalar yo'q), avval GOY_KORSAT tasi, keyin «Yana ko'rsatish».
  var GOY_KORSAT = 5;
  var goyTab = null, goyKop = 0;
  // Donat (2026-11-08/09): to'lov tashqi sahifada (hozir taps.uz, keyin Rahmat). Summani shu yerda, o'z dizaynimizda
  // tanlaydi; havolaga ?amount= qo'shiladi (taps formasi summani oldindan qo'yadi). Nishonni egasi paneldan beradi.
  var GOY_SUMMA = [10000, 20000, 50000], GOY_MIN = 5000, goySum = 20000;
  function goySon(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
  function goyDonatUrl(url, n) { return url + (url.indexOf("?") < 0 ? "?" : "&") + "amount=" + n; }
  function goyDonat() {
    var dn = $("goy-donat"), t = goyT(), url = goyData && goyData.donat;
    if (!dn) { return; }
    if (!url) { dn.classList.add("hidden"); return; }
    dn.innerHTML = "";
    var tx = drEl("div", "goy-donat-tx");
    tx.appendChild(drEl("b", "", t.hissa));
    tx.appendChild(drEl("span", "", t.hissaS));
    dn.appendChild(tx);
    var sw = drEl("div", "goy-sum");
    var inp = document.createElement("input");
    inp.type = "number"; inp.inputMode = "numeric"; inp.min = String(GOY_MIN); inp.step = "1000";
    inp.placeholder = t.sumP; inp.className = "goy-sum-in hidden";
    var ogoh = drEl("small", "goy-sum-x hidden", t.sumMin);
    var b = drEl("button", "goy-donat-b", "");
    b.type = "button";
    function yoz() {
      var n = goySum;
      b.textContent = n >= GOY_MIN ? t.hissaB + " · " + goySon(n) + " " + t.som : t.hissaB;
      ogoh.classList.toggle("hidden", !(n && n < GOY_MIN));
    }
    function tanla(el, n) {
      [].forEach.call(sw.children, function (c) { c.classList.remove("on"); });
      el.classList.add("on");
      if (n) { goySum = n; inp.classList.add("hidden"); }
      else { inp.classList.remove("hidden"); goySum = parseInt(inp.value, 10) || 0; setTimeout(function () { try { inp.focus(); } catch (e) {} }, 50); }
      yoz();
    }
    GOY_SUMMA.forEach(function (n) {
      var c = drEl("button", "goy-sum-c" + (n === goySum ? " on" : ""), goySon(n));
      c.type = "button";
      c.onclick = function () { tanla(c, n); };
      sw.appendChild(c);
    });
    var bo = drEl("button", "goy-sum-c" + (GOY_SUMMA.indexOf(goySum) < 0 ? " on" : ""), t.sumB);
    bo.type = "button";
    bo.onclick = function () { tanla(bo, 0); };
    sw.appendChild(bo);
    inp.oninput = function () { goySum = parseInt(inp.value, 10) || 0; yoz(); };
    dn.appendChild(drEl("span", "goy-sum-l", t.sumT));
    dn.appendChild(sw);
    dn.appendChild(inp);
    dn.appendChild(ogoh);
    b.onclick = function () {
      if (!(goySum >= GOY_MIN)) { ogoh.classList.remove("hidden"); return; }
      var u = goyDonatUrl(url, goySum);
      try { tg.openLink ? tg.openLink(u) : window.open(u, "_blank"); } catch (e) { window.open(u, "_blank"); }
    };
    dn.appendChild(b);
    // Xabar qatoriga nima yozish - o'z Telegram nomi (bo'lmasa ID), nusxa olish tugmasi bilan
    var tu = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || {};
    var kim = tu.username ? "@" + tu.username : (tu.id ? String(tu.id) : "");
    dn.appendChild(drEl("small", "", t.hissaIz));
    if (kim) {
      var kq = drEl("div", "goy-kim");
      kq.appendChild(drEl("code", "", kim));
      var nb = drEl("button", "goy-kim-b", t.nusxa);
      nb.type = "button";
      nb.onclick = function () {
        var ok = function () { nb.textContent = t.nusxaOk; setTimeout(function () { nb.textContent = t.nusxa; }, 1600); };
        try { navigator.clipboard.writeText(kim).then(ok, ok); } catch (e) { ok(); }
      };
      kq.appendChild(nb);
      dn.appendChild(kq);
    }
    if (GOY_SUMMA.indexOf(goySum) < 0 && goySum) { inp.classList.remove("hidden"); inp.value = goySum; }
    yoz();
    dn.classList.remove("hidden");
  }
  function goyBolimlar() {
    var bl = $("goy-bl"), t = goyT(), d = goyData || {};
    goyDonat();
    if (!bl) { return; }
    if (!goyData) {               // hali kelmagan yoki aloqa yo'q: «0 ta g'oya» deyilmasin
      bl.innerHTML = "";
      if (goyXato) { kbkAloqa(bl, function () { goySora(); goyBolimlar(); }); } else { bl.appendChild(drEl("div", "xn-soya")); }
      return;
    }
    var r = { stol: d.stol || [], devor: d.devor || [], mening: d.list || [] };
    if (!goyTab) { goyTab = r.mening.length ? "mening" : "devor"; }
    bl.innerHTML = "";
    var tb = drEl("div", "goy-tabs");
    [["stol", t.tabStol], ["devor", t.tabDevor], ["mening", t.tabMening]].forEach(function (x) {
      var b = drEl("button", "goy-tab" + (goyTab === x[0] ? " on" : ""));
      b.type = "button";
      b.appendChild(drEl("span", "", x[1]));
      b.appendChild(drEl("i", "", String(r[x[0]].length)));
      b.onclick = function () { goyTab = x[0]; goyKop = 0; goyBolimlar(); };
      tb.appendChild(b);
    });
    bl.appendChild(tb);
    var royxat = r[goyTab], l = drEl("div", "goy-list");
    if (!royxat.length) {
      l.appendChild(drEl("p", "goy-bosh", goyTab === "stol" ? t.stolB : goyTab === "devor" ? t.devorB : t.bosh));
    }
    var n = GOY_KORSAT + goyKop;
    royxat.slice(0, n).forEach(function (g) { l.appendChild(goyQator(g, goyTab)); });
    bl.appendChild(l);
    if (royxat.length > n) {
      var y = drEl("button", "ank-skip goy-yana", t.yana(royxat.length - n));
      y.type = "button";
      y.onclick = function () { goyKop += 10; goyBolimlar(); };
      bl.appendChild(y);
    }
  }
  // Holat nomi: nosozlik xabarida «Qabul qilindi / Bajarildi» emas, «Tuzatilmoqda / Tuzatildi» (egasi, 2026-12-29)
  function goyH(t, g, holat) { return (g.tur === "nosozlik" && t.h["n_" + holat]) || t.h[holat] || holat; }

  // Bitta ixcham qator: nomi, ostida muallif (gerb + ism) yoki sana, o'ngda holat. O'z g'oyasi bosilsa ochiladi.
  function goyQator(g, tab) {
    var t = goyT(), holat = tab === "stol" ? "qabul" : tab === "devor" ? "bajarildi" : g.holat;
    var c = drEl("div", "goy-r");
    var h = drEl("div", "goy-r-h");
    var tx = drEl("div", "goy-r-tx");
    tx.appendChild(drEl("b", "", g.nom));
    var m = drEl("span", "goy-mu");
    if (tab === "mening") { m.textContent = goySana(g.vaqt); }
    else { var gr = goyGerb(g.house); if (gr) { m.appendChild(gr); } m.appendChild(document.createTextNode(g.ism)); }
    tx.appendChild(m);
    h.appendChild(tx);
    if (tab === "mening") { h.appendChild(drEl("span", "goy-hl " + holat, goyH(t, g, holat))); }      // umumiy tablarda holat tab nomida
    c.appendChild(h);
    if (g.batafsil || g.javob) {      // bosilsa batafsil (egasi, 2026-11-05: boshqalarning g'oyasi ham)
      c.classList.add("ochiladi");
      h.appendChild(xnIk("past", "goy-r-och"));
      var ich = drEl("div", "goy-r-ich");
      if (tab !== "mening" && g.vaqt) { ich.appendChild(drEl("span", "goy-c-m", goySana(g.vaqt))); }
      if (g.batafsil) { ich.appendChild(drEl("p", "goy-c-b", g.batafsil)); }
      if (g.javob) {
        var j = drEl("div", "goy-c-j");
        j.appendChild(drEl("span", "", t.javob));
        j.appendChild(drEl("p", "", g.javob));
        ich.appendChild(j);
      }
      c.appendChild(ich);
      h.setAttribute("role", "button"); h.tabIndex = 0; h.setAttribute("aria-expanded", "false");
      h.onclick = function () { h.setAttribute("aria-expanded", c.classList.toggle("ochiq") ? "true" : "false"); };
    }
    return c;
  }
