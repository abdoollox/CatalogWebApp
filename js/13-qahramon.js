/* AI QAHRAMONLAR - NAMUNA (egasi, 2027-01-02). Garri (kutubxona) va Germiona (Xogvarts) yordamchi bo'ladi:
   1) qahramon o'zi gap boshlaydi - to'xtagan joydan davom ettiradi (qhGap, AI kerak emas);
   2) savolga javob beradi (qhOch, suhbat oynasi) - istalgan savolni istalgan qahramonga bersa bo'ladi;
   3) «Ko'rsating» - ilovaning o'zida joyni yoritib ko'rsatadi (QH_YOL -> yqOch, 09-yoriqnoma.js).
   Javobni AI beradi (/api/qahramon, lokal server; bilim va qoidalar webapp-lokal/qh/); AI javob bermasa QH_BILIM dagi tayyor javob chiqadi.
   Server bo'lmasa yoki odamga hali ochilmagan bo'lsa (qhOn) qahramonlar umuman ko'rinmaydi. Matnlar o'zbekcha yoziladi, ruscha-inglizchasi js/13-qahramon-til.js da (qhT).
   Kim qayerda chiqishini ilova tanlaydi (QH_JOY); ro'yxatda yo'q ekranda (o'yin, dars, chat, o'qish) tugma ko'rinmaydi. */
"use strict";
  var QH_KIM = {
    garri: { nom: "Garri", sal: "Salom! Men Garriman. Bugun mashg'ulot yo'q, bemalol gaplashsak bo'ladi. Xohlasangiz, birga sarguzasht boshlaymiz, savolingiz bo'lsa ham yozavering." },
    germiona: { nom: "Germiona", sal: "Salom! Men Germionaman. Kitobimni yopib turaman, gaplashaylik. Kuningiz qanday o'tdi? Dars yoki ball bo'yicha savolingiz bo'lsa, uni ham birga hal qilamiz." },
    ron: { nom: "Ron", sal: "Salom! Men Ronman. Zerikkan bo'lsangiz, to'g'ri joyga keldingiz: hazil ham, o'yin sirlari ham bor. Dars haqida so'rasangiz ham mayli, Germionaga aytmasangiz bo'ldi." },
    xagrid: { nom: "Xagrid", sal: "E, xush kelibsiz! Men Xagridman. O'tiring, choy damlab qo'ydim. Maxluqlarimdan gapirib beraymi yoki o'zingizda nima gaplar?" }
  };
  var QH_JOY = { "scr-cat": "garri", "scr-serial": "garri", "scr-pleyer": "garri", "scr-album": "garri", "scr-kitob": "germiona",
    "scr-hub": "germiona", "scr-dars": "germiona", "scr-fan": "germiona", "scr-blh": "germiona", "scr-bell": "germiona", "scr-qob": "germiona", "scr-sq": "germiona",
    "scr-cup": "germiona", "scr-house": "germiona", "scr-nsh": "germiona", "scr-qoriq": "xagrid", "scr-issiq": "xagrid", "scr-dokon": "ron", "scr-chess-hub": "ron", "scr-duel": "ron", "scr-tosh": "ron", "scr-mjang": "ron", "scr-poyga": "ron", "scr-vik": "ron", "pm": "germiona" };
  QH_JOY["scr-album"] = "ron";
  // Fan sahifasida - shu fanga yaqin qahramon
  var QH_FAN = { uchish: "garri", himoya: "garri", maxluq: "xagrid", osimlik: "xagrid" };
  // Tarjima: kalit - o'zbekcha matnning o'zi, {0} {1} - o'rniga qo'yiladigan qism. Tarjimasi yo'q bo'lsa o'zbekchasi chiqadi
  function qhT(m) { var d = lang !== "uz" && typeof QH_TARJ !== "undefined" && QH_TARJ[m], a = arguments; return String(d && d[lang === "ru" ? 0 : 1] || m).replace(/\{(\d)\}/g, function (x, i) { return a[+i + 1]; }); }
  var API_QAHRAMON = "https://bot.tizimshunos.uz/api/qahramon";
  function qhKalit() { try { return (tg && tg.initData) || ""; } catch (e) { return ""; } }
  var qhOn = false;      // server ruxsat bersa true (POST /api/qahramon {})
  function qhKim(joy) { return joy === "scr-fan" && QH_FAN[fanId] || QH_JOY[joy] || ""; }
  // Gurung uchun tayyor gaplar: birinchisi sahifa savollaridan oldin, qolgani keyin turadi
  var QH_GURUNG = {
    garri: ["Birga sarguzasht o'ynaymiz!", "Eng qo'rqinchli kuningiz qaysi bo'lgan?", "Menga topishmoq ayting"],
    germiona: ["Menga topishmoq ayting", "Zerikdim, nima qilamiz?", "Garri bilan Ron yana nima qilib qo'yishdi?"],
    ron: ["Menga hazil ayting", "Fred bilan Jorj nima qilib qo'yishdi?", "Zerikdim, nima qilamiz?"],
    xagrid: ["Maxluqlaringizdan voqea aytib bering", "Menga topishmoq ayting", "Taqiqlangan o'rmonda nimalar bor?"] };
  // Qahramon o'zi boshlaydigan gurung (kuniga bittadan). Matn serverga tarjima.py orqali o'tadi (qahramon/ochqich.json): AI suhbatni shu gapdan davom ettiradi
  var QH_OCH = {
    garri: { garri1: "Tunda yo'lakda g'alati pichirlash eshitdim. Birga borib ko'ramizmi?", garri2: "Sizga bir savolim bor: supurgida uchish yaxshimi yoki ko'rinmas bo'lish?", garri3: "Ron bilan bahslashib qoldik: eng zo'r afsun qaysi? Siz nima deysiz?" },
    germiona: { germiona1: "Kutubxonada g'alati topishmoq topib oldim. Birga yechib ko'ramizmi?", germiona2: "Bir kunga istalgan darsga kirish mumkin bo'lsa, qaysi birini tanlardingiz?", germiona3: "Bugun rosa ko'p o'qidim, endi bir oz gaplashgim bor. Kuningiz qanday o'tdi?" },
    ron: { ron1: "Fred bilan Jorj menga bitta konfet berishdi. Yesammikan? Siz nima deysiz?", ron2: "Tez javob bering: qovoqli pirogmi yoki shokolad qurbaqa?", ron3: "Yangi hazil topdim, lekin Germiona kulmadi. Siz bahosini bering-chi." },
    xagrid: { xagrid1: "Bugun o'rmonda g'alati iz ko'rdim. Kimniki ekanini topishga yordam berasizmi?", xagrid2: "Ayting-chi, istalgan maxluqni boqish mumkin bo'lsa, qaysi birini olardingiz?", xagrid3: "Tishli yana nimanidir yashirib qo'yibdi. Nima ekanini topa olasizmi?" } };
  // Har sahifada oldindan tayyor savollar: odam nima so'rashni bilmasa ham boshlay oladi
  var QH_SAVOL = { "scr-cat": ["Filmni qanday yuklab olaman?", "Xogvartsga qanday kiraman?", "Tilni qanday almashtiraman?"],
    "scr-pleyer": ["Filmni qanday yuklab olaman?", "Boshqa tilda ko'rsam bo'ladimi?", "Xogvartsga qanday kiraman?"],
    "scr-kitob": ["Kitobni qanday o'qiyman?", "Soundtrack qayerda?", "Galleon qanday yig'iladi?"],
    "scr-hub": ["Keyingi kurs qanday ochiladi?", "Ball qanday yig'iladi?", "Turnirga qanday kiraman?"],
    "scr-dars": ["Darsdan o'tolmayapman", "Keyingi kurs qanday ochiladi?", "Darslar ball beradimi?"] };
  QH_SAVOL["scr-qoriq"] = ["Maxluqni qanday boqaman?", "Yangi maxluq qayerdan olinadi?", "Maxluqlarning foydasi nima?"];
  QH_SAVOL["scr-issiq"] = ["Hosilni nima qilaman?", "Yangi urug' qayerdan olinadi?", "Sug'orishni unutsam nima bo'ladi?"];
  QH_SAVOL["scr-chess-hub"] = ["Do'stim bilan qanday o'ynayman?", "Turnirga qanday yozilaman?", "Shaxmat ball beradimi?"];
  QH_SAVOL["scr-duel"] = ["Duelda qanday yutaman?", "Do'stim bilan qanday o'ynayman?", "Turnirga qanday yozilaman?"];
  QH_SAVOL["scr-tosh"] = QH_SAVOL["scr-mjang"] = QH_SAVOL["scr-poyga"] = QH_SAVOL["scr-vik"] = ["Bu o'yin qanday o'ynaladi?", "Turnirga qanday yozilaman?", "Yutsam nima beriladi?"];
  QH_SAVOL["scr-dokon"] = ["Qaysi jihoz foydaliroq?", "Damlamalar qanday ishlaydi?", "Galleon qanday yig'iladi?"];
  QH_SAVOL["scr-album"] = ["Albomni qanday ochaman?", "Musiqa yopilganda ham chalinadimi?", "Galleon qanday yig'iladi?"];
  QH_SAVOL.pm = ["Tilni qanday almashtiraman?", "Tovushni qanday o'chiraman?", "Menga kim yozishini cheklasam bo'ladimi?"];
  var QH_SAVOL_U = ["Keyingi kurs qanday ochiladi?", "Ball qanday yig'iladi?", "Galleon qanday yig'iladi?"];

  function qhEl(t, c, m) { var e = document.createElement(t); if (c) { e.className = c; } if (m != null) { e.textContent = m; } return e; }
  function qhRasm(k, h) { return "img/qahramon/" + k + "-" + h + ".webp"; }
  function qhNafas(fn, ms) { setTimeout(function () { try { fn(); } catch (e) { console.error(e); } }, ms); }

  /* ---------- HOLAT: o'quvchi qaysi qadamda (ilovadagi bor ma'lumotdan, taxmin yo'q) ---------- */
  function qhKeyin() {
    if (!hasHouse() || !drData || !drKurs) { return null; }
    var kn = kursN(), k = drKurs, har = kn >= 6 ? 0 : k["need" + (kn + 1)] || 0, eng = null, tayyor = 0;
    if (kn === 5) { har = 0; }
    DR_FANLAR.forEach(function (f) {
      var d = drData[f.id] || {}, l = d.level || 0, h = har || d.total || 36;
      if (!f.on) { return; }
      if (l >= h) { tayyor++; return; }
      var og = l / h + (f.id === "afsun" ? .001 : 0);
      if (!eng || og > eng.og) { eng = { og: og, id: f.id, nom: f.nom[lang] || f.nom.uz, n: l + 1, qoldi: h - l }; }
    });
    return { kurs: kn, har: har, tayyor: tayyor, fan: eng, jami: (drJami() || [0])[0], qurb: k.qurb || 0, bellf: k.bellf || 0 };
  }

  /* ---------- YO'LLAR: «Ko'rsating» ----------
     Egasi (2027-01-02): ilova O'ZI sahifa almashtirmaydi. Yo'l o'quvchi TURGAN sahifadan boshlanadi: qadamlardan biri shu sahifada bo'lsa - o'shandan,
     aks holda «ortga», qasr, kitob yoki profil tugmasi yoritilib, kerakli sahifagacha o'quvchining o'zi bosib boradi (qhYur, qhOtish).
     qhQ(tanlovchi, gap, tap, mos): tap - odam o'zi bosadi; sahifasi tanlovchidan bilinadi; mos() - shu sahifa bo'lsa ham ichi boshqa (masalan, boshqa fan) bo'lsa false. */
  function qhQ(sel, m, tap, mos) {
    var j = /^#(scr-[a-z]+(?:-[a-z]+)*|pm)(?![\w-])/.exec(sel), p = /^#([a-z]+)/.exec(sel);
    return { joy: j ? j[1] : /^#hub/.test(sel) ? "scr-hub" : /^#pm/.test(sel) ? "pm" : /^#(rows|hero|hogc|kv-)/.test(sel) || !p ? "scr-cat" : "oyna", oyna: !j && !/^#(hub|pm|rows|hero|hogc|kv-)/.test(sel), el: function () { return yhEl(sel); }, m: qhT(m), tap: !!tap, mos: mos || null, nx: qhT("Tushunarli") };
  }
  var QH_YOL = {
    kurs: { q: function () { return [qhQ("#hub-kurs", "Mana kursingiz. Keyingi kursga nima qolgani shu kartada turadi, har fan alohida.")]; } },
    dars: { q: function () { var s = qhKeyin(), f = s && s.fan; return [
      qhQ('#scr-hub .hx[data-k="dars"]', "Avval «Darslar» eshigini bosing.", true),
      qhQ('#scr-dars .dr-card[data-fan="' + (f ? f.id : "afsun") + '"]', qhT("{0} — shu fanni bosing.", f ? f.nom : drFan("afsun").nom[lang] || "Afsunlar"), true),
      qhQ("#scr-fan .fn-l.now", "Yoritilgan dars — navbatdagisi. Uni bosing va boshlang!", true, function () { return fanId === (f ? f.id : "afsun"); })]; } },
    qiyin: { q: function () { return [
      qhQ('#scr-hub .hx[data-k="dars"]', "«Darslar» eshigini bosing.", true),
      qhQ("#scr-dars .dr-card", "Qiynalayotgan faningizni oching. Darsning birinchi sahifasida «Qanday bajariladi?» yozuvi bor, professor qaytadan tushuntiradi.")]; } },
    bell: { q: function () { return [
      qhQ('#scr-hub .hx[data-k="bell"]', "«Bellashuv» eshigini bosing.", true),
      qhQ("#scr-blh .dr-card, #scr-blh #blh-list > *", "Har fanda bugungi bitta topshiriq. Uchta urinish bor, eng yaxshisi hisobga olinadi.")]; } },
    jadval: { q: function () { return [qhQ("#hub-jd", "Haftalik jadval shu yerda. Turnir kunini tanlang va «Qatnashaman»ni bosing, boyo'g'li eslatib turadi.")]; } },
    qurb: { q: function () { return [qhQ("#hub-sq", "Shokolad qurbaqa shu qatorda. Oltita topshiriqni bajarsangiz, quti ochiladi.", true)]; } },
    qoriq: { q: function () { return [qhQ('#scr-hub .hx[data-k="qoriq"]', "Maxluqlaringiz shu xonada yashaydi.", true)]; } },
    chat: { q: function () { return [qhQ('#scr-hub .hx[data-k="chat"]', "Fakultetdoshlaringiz shu xonada. Kirib, salom yozing.", true)]; } },
    hamyon: { q: function () { return [qhQ("#pm-wal", "Galleonlaringiz shu yerda ko'rinadi.")]; } },
    film: { q: function () { return [
      qhQ("#rows .kv-film:not(.soon)", "Ko'rmoqchi bo'lgan filmingizni bosing. Masalan, birinchisini.", true),
      qhQ("#scr-pleyer #pl-bot", "«Yuklab olish»ni bossangiz, film Telegram chatingizga keladi.")]; } },
    tilfilm: { q: function () { return [
      qhQ("#rows .kv-film:not(.soon)", "Filmni oching.", true),
      qhQ("#scr-pleyer #pl-rows", "Til, dublyaj va sifat shu yerdan tanlanadi.")]; } },
    til: { q: function () { return [qhQ("#pm #pm-langs", "Kerakli tilni bosing, ilova shu zahoti almashadi.")]; } },
    sozlama: { q: function () { return [qhQ("#pm #pm-sec2, #pm #pm-diz", "Ko'rinish, tovush va boshqa sozlamalar shu yerda.")]; } },
    kitob: { q: function () { return [
      qhQ("#rows .kt-shelf", "Kitoblar javoni shu. Yon tomoniga bossangiz, kitob javondan chiqadi."),
      qhQ("#rows .kt-info .kt-go", "Tanlangan kitobni «Ochish» bilan oching.", true),
      qhQ("#scr-kitob #kt-acts button", "«O'qish»ni bosing. Qayerda to'xtasangiz, keyingi safar o'sha betdan ochiladi.")]; } },
    ost: { q: function () { return [qhQ("#rows .ms-row .ms-card:not(.lock)", "Birinchi albom bepul. Uni bosing va tinglang.", true)]; } },
    xat: { q: function () { return [qhQ(yhEl("#scr-cat #hogc") || !$("hogc").classList.contains("hidden") ? "#scr-cat #hogc" : "#scr-cat #owl-cat", "Mana, sizning xatingiz. Uni oching.", true)]; } },
    qasr: { q: function () { return [qhQ("#scr-cat #world-btn", "Xogvartsga shu qasr tugmasi olib kiradi.", true)]; } },
    patronus: { q: function () { return [qhQ("#hub-pat", "Patronus darsi shu yerda. Uni faqat bir marta chaqirasiz.")]; } },
    goya: { fn: function () { goyOch(); }, q: function () { return [qhQ('#scr-hub .hx[data-k="goya"]', "Direktor xonasi shu yerda. Kirib, nima bo'lganini yozing.", true)]; } },
    patmen: { q: function () { return [qhQ("#pm #pu .pu-c:nth-child(3)", "Patronusingiz shu yerda. Bossangiz, u haqida o'qiysiz.")]; } }
  };
  // Turgan sahifadan "nishon" sahifa tomon bitta qadam: qaysi tugma bosilishi kerak
  function qhOtish(joy, nishon) {
    var b = BACK_OF[joy], q = null;
    if (joy === "scr-hub") { q = nishon === "pm" ? ["#scr-hub #pm-btn2", "Profilingiz shu yerda. Bosing."] : ["#scr-hub #hub-back", "Bu narsa kutubxonada. Shu tugma u yerga olib o'tadi."]; }
    else if (joy === "scr-cat") { q = nishon === "pm" ? ["#scr-cat #pm-btn", "Profilingiz shu yerda. Bosing."] : hasHouse() ? ["#scr-cat #world-btn", "Bu narsa Xogvartsda. Qasr tugmasini bosing."] : null; }
    else if (typeof b === "string") { q = ["#" + b, "Avval bu sahifadan chiqamiz. «Ortga»ni bosing."]; }
    return q && yhEl(q[0]) ? qhQ(q[0], q[1], true) : null;
  }
  var qhYo = null;      // {q: qadamlar, i: navbatdagi, kim, n: necha qadam yurildi}
  function qhYur() {
    var y = qhYo, joy, t0 = Date.now(), oldin = y && y.oldin;
    if (!y) { return; }
    (function kut() {
      if (qhYo !== y) { return; }
      joy = qhTop();
      var k = -1, j, q, e, eskirgan = oldin && oldin.joy === joy && oldin.ot;      // «ortga» yoki eshik bosildi, sahifa hali almashmagan
      // Qadam sahifa ustidagi oynada (masalan, qoida oynasi): oyna ochilishi bilan o'sha yerda ko'rsatiladi
      if (y.q[y.i].oyna && (e = y.q[y.i].el())) { qhQadam(y, y.q[y.i], y.i, joy, e); return; }
      if (!gateBusy && !yqUstida() && !eskirgan && !y.q[y.i].oyna) {
        for (j = y.i; j < y.q.length; j++) { if (y.q[j].joy === joy && (!y.q[j].mos || y.q[j].mos())) { k = j; break; } }
        q = k >= 0 ? y.q[k] : qhOtish(joy, y.q[y.i].joy);
        e = q && q.el();
        if (e) { qhQadam(y, q, k, joy, e); return; }
      }
      if (Date.now() - t0 < (gateBusy || yqUstida() ? 20000 : 7000)) { setTimeout(kut, 200); return; }
      qhYo = null; qhTugma();
      showToast(qhT("Bu joyni hozir topa olmadim. Savolni yana bir bor yozib ko'ring."));
    })();
  }
  function qhQadam(y, q, k, joy, e) {
    var r = e.getBoundingClientRect(), uzoq = r.top < 70 || r.bottom > window.innerHeight - 40;
    if (uzoq) { try { e.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (x) {} }      // sakramay, ko'z oldida suriladi
    qhNafas(function () {
      if (qhYo !== y || yq) { return; }
      yqOch([q], { kim: qhT(QH_KIM[y.kim].nom), rasm: qhRasm(y.kim, "yuz"),
        tugash: function () {
          if (k >= 0) { y.i = k + 1; }
          y.oldin = { joy: joy, ot: k < 0 || (q.tap && y.q[y.i] && y.q[y.i].joy !== joy) };
          if (y.i >= y.q.length || ++y.n > 9) { qhYo = null; qhNafas(qhTugma, 300); return; }
          qhNafas(qhYur, 450);
        },
        chala: function () { qhYo = null; qhNafas(qhTugma, 300); } });
      if (q.oyna && yq) { yq.o.style.zIndex = "2700"; }      // sahifa ustidagi oynadan ham yuqorida tursin
      qhTugma();
    }, uzoq ? 650 : 120);
  }
  // Qo'llanma kartasi (js/13-qahramon-yol.js, yasaladi): [kurs, [[tanlovchi, gap, tap], ...]]
  function qhKarta(k) { return { q: function () { return k[1].map(function (x) { return qhQ(x[0], x[1], x[2]); }); } }; }
  function qhYol(nom, kim) {
    var karta = (typeof QH_KARTA !== "undefined" && QH_KARTA[nom]) || null, y = QH_YOL[nom] || (karta && qhKarta(karta)), joy = qhTop();
    if (!y) { return; }
    qhYop(); qhGapYop();
    if (y.fn && !(hasHouse() && kursN() >= GOY_KURS && goyOn())) { y.fn(); return; }
    if (nom === "patronus" && patronus) { nom = "patmen"; }
    // AI hali ochilmagan xonani aytib qolsa - o'rniga kurs kartasi; xat va qasr - fakulteti bor-yo'qligiga qarab
    if (hasHouse() && kursN() < (karta ? karta[0] : { bell: 2, qurb: 2, qoriq: 3, patronus: 3, jadval: 4 }[nom] || 0)) { nom = "kurs"; karta = null; }
    if (nom === "qasr" && !hasHouse()) { nom = "xat"; } else if (nom === "xat" && hasHouse()) { nom = "qasr"; }
    if (nom === "qasr" && joy !== "scr-cat" && ["scr-kitob", "scr-album", "scr-serial", "scr-pleyer", "pm"].indexOf(joy) < 0) { nom = "dars"; }      // allaqachon Xogvartsda
    y = QH_YOL[nom] || qhKarta(karta);
    var q = y.q();
    if (!hasHouse() && q[0].joy === "scr-hub") { nom = "xat"; q = QH_YOL.xat.q(); }
    if (nom === "kurs") { try { window.localStorage.setItem(KURS_OCH, "1"); } catch (e) {} if (hubVisible()) { renderHub(); } }
    qhYo = { q: q, i: 0, kim: kim, n: 0 };
    qhNafas(qhYur, 350);
  }

  /* ---------- BILIM (namuna). Har karta: k - kalit so'zlar, j(s) - [Germiona gapi, Garri gapi], y - yo'l nomi yoki funksiya. Qoidalar o'zgarsa shu yer ham yangilanadi. */
  var QH_BILIM = [
    { k: /kurs/, j: function (s) {
      if (!s) { return ["Kurslar fakultetga tushganingizdan keyin boshlanadi. Avval Xogvarts xatini oching.", "Kurslar Xogvartsda boshlanadi. Avval xatingizni ochib, fakultetingizni biling."]; }
      var q = s.kurs === 2 ? "Uchta shart bor: har fandan " + s.har + " tadan dars, bitta Shokolad qurbaqa kartasi va to'qqiz fanning har birida bellashuv."
        : s.kurs === 5 ? "Haftalik turnirlarda uchta uchrashuvda g'alaba qozonish kerak." : s.kurs === 6 ? "Hamma darslarni tugatish kerak." : s.kurs >= 7 ? "Siz eng yuqori kursdasiz." : "Har fandan " + s.har + " tadan dars o'tish kerak.";
      var h = !s.har ? "" : s.tayyor ? " Hozir 9 fandan " + s.tayyor + " tasi tayyor." : s.jami ? " " + s.jami + " ta darsni o'tib bo'ldingiz." : "";
      return ["Siz " + s.kurs + "-kursdasiz. " + q + h + " Har kuni bitta fan qilsangiz, adashmaysiz.", "Siz " + s.kurs + "-kursdasiz. " + q + h + " Ko'pdek tuyuladi, lekin kuniga bittadan qilsangiz, sezmay qolasiz."]; }, y: "kurs", b: "hub" },
    { k: /(dars).*(ball)|(ball).*(dars)/, j: function () { return ["Hozircha yo'q. Dars mashq va kurs uchun kerak, ball esa bellashuvlarda beriladi.", "Dars ball bermaydi, lekin usiz bellashuvda qiyin bo'ladi. Men buni o'zimda ko'rganman."]; }, y: "dars", b: "hub" },
    { k: /o'?tolma|o'?tib bo'?lma|qiyin|eplolma|tushunma|yordam/, j: function () { return ["Xafa bo'lmang, hamma ham birinchi urinishda o'tmaydi. Darsning boshida «Qanday bajariladi?» degan yozuv bor: professor qadam-baqadam qayta tushuntiradi.", "Menda ham shunday bo'lgan. Dars boshidagi «Qanday bajariladi?»ni bosing, professor boshidan ko'rsatadi."]; }, y: "qiyin", b: "hub" },
    { k: /ball|top ?10|o'?ntalik/, j: function (s) {
      var o = "Kunlik bellashuvlarda birinchi o'nlikka kiring: 1-o'ringa 5 ball, 2-ga 3, 3-ga 2, 4–10-ga 1. Shokolad qurbaqa qutisi 10 ball beradi, turnirlarda ham ball bor.";
      if (s && s.kurs < 2) { o += " Bular 2-kursdan ochiladi, shuning uchun hozir darslarni davom ettiring."; }
      return [o, o + " Har bir ball fakultetingizga boradi."]; }, y: function (s) { return s && s.kurs < 2 ? "dars" : "bell"; }, b: "hub" },
    { k: /galleon|tanga|pul/, j: function () { return ["Hafta yakunida har 10 ballga 1 galleon beriladi, g'olib fakultetga ikki baravar. Shokolad qurbaqa qutisida ham 1 galleon bor.", "Eng oson yo'li — Shokolad qurbaqa, har kuni 1 galleon. Hafta oxirida ballaringiz ham galleonga aylanadi."]; }, y: "hamyon", b: "hub" },
    { k: /turnir|duel|shaxmat|poyga|viktorina|toshcha|jang/, j: function (s) {
      if (s && s.kurs < 4) { return ["Turnirlar 4-kursda ochiladi. Siz hozir " + s.kurs + "-kursdasiz, keling, avval unga nima qolganini ko'raylik.", "Turnirlar 4-kursdan boshlanadi. Shoshilmang, mashq qilishga vaqt bor: hozir " + s.kurs + "-kursdasiz."]; }
      return ["Payshanbadan boshqa har kuni soat 22:00 da turnir bor. Jadvaldan kunini tanlab, «Qatnashaman»ni bosing.", "Har kuni 22:00 da, faqat payshanba dam. Yozilib qo'ysangiz, boyo'g'li eslatadi. Omad!"]; }, y: function (s) { return s && s.kurs < 4 ? "kurs" : "jadval"; }, b: "hub" },
    { k: /bellashuv|musobaqa/, j: function (s) { return ["To'qqiz fanning har birida kuniga bitta bellashuv bor. Uch marta urinasiz, eng yaxshisi olinadi. Xato vaqtga qo'shiladi, shoshilmang." + (s && s.kurs < 2 ? " U 2-kursda ochiladi." : ""), "Bellashuvda hamma bir xil topshiriqni bajaradi, tez va xatosiz bo'lgan yutadi. Yarim tungacha ochiq." + (s && s.kurs < 2 ? " Siz uchun 2-kursda ochiladi." : "")]; }, y: function (s) { return s && s.kurs < 2 ? "kurs" : "bell"; }, b: "hub" },
    { k: /qurbaqa|kartochka|topshiriq/, j: function (s) { return ["Har kuni oltita topshiriq bor. Hammasini bajarsangiz, quti ochiladi: 10 ball, 1 galleon va sehrgar kartochkasi." + (s && s.kurs < 2 ? " U 2-kursda ochiladi." : ""), "Mening birinchi kartochkam Dambldor edi. Oltita topshiriqni bajaring, sizga ham bittasi chiqadi." + (s && s.kurs < 2 ? " U 2-kursda ochiladi." : "")]; }, y: function (s) { return s && s.kurs < 2 ? "kurs" : "qurb"; }, b: "hub" },
    { k: /maxluq|hayvon|qo'?riqxona/, j: function (s) { return ["Maxluqlar «Sehrli maxluqlar parvarishi» darslaridan keladi: har uchinchi darsda bittasi. Kuniga bir marta boqasiz, ular o'sadi." + (s && s.kurs < 3 ? " Qo'riqxona 3-kursda ochiladi." : ""), "Xagridning darslarini o'ting, har uchinchisida yangi maxluq olasiz. Gippogrifga ta'zim qilishni unutmang!" + (s && s.kurs < 3 ? " Qo'riqxona 3-kursda ochiladi." : "")]; }, y: function (s) { return s && s.kurs < 3 ? "kurs" : "qoriq"; }, b: "hub" },
    { k: /patronus/, j: function (s) { if (patronus) { return ["Siz Patronusingizni allaqachon chaqirgansiz. U profilingizda turadi, xarakteri haqida ham yozilgan.", "Sizniki bor-ku! Profilingizni oching, u o'sha yerda. Meniki esa — bug'u."]; } return ["Patronus — eng baxtli xotiradan tug'iladigan himoyachi. Uni Professor Lyupin darsida bir marta chaqirasiz." + (s && s.kurs < 3 ? " Taklif 3-kursda chiqadi." : ""), "Mening Patronusim — bug'u. Sizniki qaysi ekanini Lyupin darsida bilib olasiz, u bir marta aniqlanadi." + (s && s.kurs < 3 ? " Taklif 3-kursda chiqadi." : "")]; }, y: function (s) { return patronus ? "patmen" : s && s.kurs < 3 ? "kurs" : "patronus"; }, b: "hub" },
    { k: /fakultet.*(o'?zgart|almasht)|(o'?zgart|almasht).*fakultet/, j: function () { return ["Yo'q, Saralovchi qalpoqning qarori umrbod. Har fakultetning o'z kuchli tomoni bor.", "Qalpoq qarori o'zgarmaydi. Lekin u sizni bejiz tanlamagan."]; } },
    { k: /xato|ochilma|ishlama|qotib|buzil/, j: function () { return ["Ilovani yopib, qayta oching. Yordam bermasa, nima bo'lganini Direktor xonasiga yozib qoldiring.", "Menda ham bo'lib turadi. Ilovani qayta oching, bo'lmasa Direktor xonasiga yozing."]; }, y: "goya", b: "hub" },
    { k: /xogvarts|fakultet|\bxat|maktub|qasr/, j: function (s) { return hasHouse() ? ["Siz allaqachon Xogvarts o'quvchisisiz. Tepada o'ngdagi qasr tugmasi olib kiradi.", "Siz allaqachon o'zimiznikisiz! Tepadagi qasr tugmasini bosing."] : ["Xat kutubxonada sizni kutyapti. Uni oching: Gringotts, tayoqcha, poyezd va Saralovchi qalpoq. Taxminan 5 daqiqa.", "Menga ham bir kuni xat kelgan edi, hayotim o'zgarib ketdi. Sizniki ham shu yerda, oching!"]; }, y: function () { return hasHouse() ? "qasr" : "xat"; } },
    { k: /boshqa tilda|dublyaj|sifat|rus tilida|ingliz/, j: function () { return ["Ha. Film sahifasida «Ovoz va sifat» bo'limidan tilni, dublyajni va sifatni tanlaysiz.", "Bo'ladi. Filmni oching, til va sifat rasm ostida turadi. O'sha daqiqadan davom etadi."]; }, y: "tilfilm" },
    { k: /\btil/, j: function () { return ["Profilda uchta til bor: o'zbek, rus va ingliz.", "Profilni oching, til eng tepadagi sozlamalarda."]; }, y: "til" },
    { k: /kitob|o'?qi/, j: function () { return ["Kitoblar! Javondan birini tanlang, «Ochish», keyin «O'qish». Qayerda to'xtaganingiz eslab qolinadi. Birinchisi bepul.", "Javondan kitobni tanlab, «O'qish»ni bosasiz. Germiona hammasini uch martadan o'qigan."]; }, y: "kitob" },
    { k: /musiqa|soundtrack|qo'?shiq|albom/, j: function () { return ["Albomlar kutubxonada, filmlardan pastda. Birinchisi bepul, qolganlari 3 galleondan.", "Filmlardan pastda. Birinchi albom bepul, ichida o'sha mashhur kuy ham bor."]; }, y: "ost" },
    { k: /film|kino|yukla|ko'?r(ish|aman|sam)|serial|qism/, j: function () { return ["Filmni bosing: ilovaning o'zida ko'rasiz yoki «Yuklab olish» bilan Telegram chatingizga olasiz.", "Filmni tanlang va «Yuklab olish»ni bosing, u Telegram chatingizga keladi. Xohlasangiz, shu yerning o'zida ham ko'rasiz."]; }, y: "film" },
    { k: /chat|suhbat|do'?st|gaplash/, j: function () { return ["«Umumiy xona»da fakultetdoshlaringiz bilan yozishasiz, Katta zalda esa hamma bilan.", "«Umumiy xona»ga kiring. Ron bilan men ham shunday tanishganmiz, faqat poyezdda."]; }, y: "chat", b: "hub" },
    { k: /sozlama|tovush|ovoz|ko'?rinish|dizayn/, j: function () { return ["Hammasi profil sahifasida, sozlamalar bo'limida.", "Profilni oching, pastroqda sozlamalar bor."]; }, y: "sozlama" },
    { k: /kimsan|kimsiz|robot|\bai\b|haqiqiy|sun'?iy|odammi/, j: function () { return ["Rostini aytaman: men haqiqiy odam emasman, Germiona ohangida gapiradigan AI yordamchiman. Xato qilishim ham mumkin.", "Men AI yordamchiman, haqiqiy Garri emas. Ammo ilovani yaxshi bilaman."]; } },
    { k: /yolg'?iz|xafa|qo'?rq|yig'?la|o'?lgim|charcha/, g: true, j: function () { return ["Buni aytganingiz yaxshi bo'ldi. Men AI'man, shuning uchun bu haqda ishongan kattangiz bilan gaplashing: ota-onangiz, ustozingiz yoki yaqin odamingiz.", "Og'ir paytda yolg'iz qolmaslik kerak. Men AI'man, shuning uchun, iltimos, ishongan kattangizga ayting, u haqiqatan yordam bera oladi."]; } },
    { k: /sevgi|sevasan|uylan|turmush|\bo'?pi(sh|ch|b)/, j: function () { return ["Bu mavzuda gaplashmayman. Keling, Xogvartsga qaytamiz: bugun qaysi darsni o'tamiz?", "Buni qo'ya qolaylik. Yaxshisi, ayting-chi, qaysi film sizga ko'proq yoqadi?"]; } },
    { k: /sevimli|yoqadi|yoqtir/, j: function () { return ["Qadimiy runlar va Arifmantika. Lekin sizga Afsunlardan boshlashni maslahat beraman, u eng tushunarlisi.", "Uchish, albatta. Supurgida shamol yuzingizga urilganda hamma tashvish yerda qoladi."]; } },
    { k: /rahmat|raxmat|zo'?r|ajoyib/, j: function () { return ["Arzimaydi! Yana savol chiqsa, shu yerdaman.", "Arzimaydi. Kerak bo'lsam, chaqiring."]; } },
    { k: /salom|assalom|qalay|yaxshimi/, j: function () { return ["Salom! Bugun nimadan boshlaymiz?", "Salom! Ko'rganimdan xursandman. Nima qilamiz?"]; } }
  ];
  function qhTayyorla(m) { return m.toLowerCase().replace(/\s+/g, " ").replace(/[‘’ʻʼ`´]/g, "'"); }
  // Og'ir gap: server yoki aloqa bo'lmasa ham to'g'ri javob chiqadi. Iboralar qahramon/ogir.json dan (js/13-qahramon-til.js QH_OGIR), serverdagi ogirmi() bilan bir xil
  var QH_KIR = { "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "е": "e", "ж": "j", "з": "z", "и": "i", "й": "y", "к": "k", "л": "l", "м": "m", "н": "n", "о": "o", "п": "p", "р": "r", "с": "s", "т": "t", "у": "u", "ф": "f", "х": "x", "ъ": "", "ы": "i", "э": "e", "қ": "q", "ғ": "g", "ҳ": "x", "ў": "u", "ё": "yo", "ш": "sh", "ч": "ch", "ю": "yu", "я": "ya", "ц": "ts", "щ": "sh", "ь": "" };
  function qhOgir(matn) {
    var a = qhTayyorla(matn), b = a.replace(/[а-яёқғҳў]/g, function (c) { return QH_KIR[c] == null ? c : QH_KIR[c]; }).replace(/o'/g, "u").replace(/'/g, "").replace(/(^|[^sc])h/g, "$1x");
    return typeof QH_OGIR !== "undefined" && ["aniq", "keng"].some(function (t) { var g = QH_OGIR[t]; return new RegExp(g.uz).test(b) || new RegExp(g.ru).test(a) || new RegExp(g.en).test(a); });
  }
  function qhJavob(matn, kim) {
    if (qhOgir(matn)) { return { m: QH_OGIR.javob[lang] || QH_OGIR.javob.uz, jiddiy: true }; }
    var t = qhTayyorla(matn), s = qhKeyin(), i, b;
    // Gurung tayyor gaplariga yozma javob yo'q: «qo'rqinchli kun» og'ir gap, «maxluqdan voqea» yo'riqnoma deb olinmasin
    if (Object.keys(QH_GURUNG).some(function (k) { return QH_GURUNG[k].some(function (x) { return matn === x || matn === qhT(x); }); })) { return { m: qhT("Hozir javob topolmay turibman. Bir ozdan keyin yana so'rab ko'ring."), yoq: true }; }
    if (lang !== "uz" && /одинок|одиноч|груст|плачу|плакать|боюсь|страшно|мне плохо|lonely|\bsad\b|crying|scared|afraid|depress/.test(t)) { return { m: qhT("Buni aytganingiz yaxshi bo'ldi. Men AI yordamchiman, shuning uchun bu haqda ishongan kattangiz bilan gaplashing: ota-onangiz, ustozingiz yoki yaqin odamingiz."), g: true }; }
    if (lang !== "uz") { return { m: qhT("Hozir javob topolmay turibman. Bir ozdan keyin yana so'rab ko'ring."), yoq: true }; }      // tayyor javoblar faqat o'zbekcha
    for (i = 0; i < QH_BILIM.length; i++) {
      b = QH_BILIM[i];
      if (b.k.test(t)) {
        var y = typeof b.y === "function" ? b.y(s) : b.y;
        if (b.b === "hub" && !hasHouse()) { return { m: b.j(s)[kim === "germiona" ? 0 : 1] + (/xat/.test(b.j(s)[0]) ? "" : " Buning uchun avval Xogvartsga kirish kerak."), y: "xat" }; }
        if (kim !== "germiona" && kim !== "garri" && !y && !b.g) { break; }
        return { m: b.j(s)[kim === "garri" ? 1 : 0], y: y, b: b, g: b.g };
      }
    }
    if (kim === "ron" || kim === "xagrid") { return { m: "Hozir javob topolmay turibman. Bir ozdan keyin yana so'rab ko'ring.", yoq: true }; }
    return { m: kim === "germiona" ? "Buni aniq bilmayman, taxmin qilib chalg'itgim kelmaydi. Savolingizni boshqacha yozib ko'rasizmi?" : "Buni bilmas ekanman. Boshqacha so'rab ko'ring, yoki pastdagi savollardan birini tanlang.", yoq: true };
  }

  /* ---------- SUHBAT OYNASI ---------- */
  var qhH = { kim: "germiona", yozuv: { garri: [], germiona: [], ron: [], xagrid: [] }, joy: "scr-hub", band: "", eski: {}, boshi: {} };
  (function () {
    var o = qhEl("div", "qh hidden");
    o.id = "qh";
    o.innerHTML = '<div class="qh-p" role="dialog" aria-modal="true" aria-labelledby="qh-nom"><div class="qh-h"><span class="qh-tan"><img id="qh-im" alt=""></span><div class="qh-nm"><b id="qh-nom"></b><small></small></div>'
      + '<button type="button" class="qh-x" id="qh-x" aria-label="Yopish"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button></div>'
      + '<div class="qh-al" id="qh-al" role="tablist" aria-label="Qahramonni tanlang"></div><div class="qh-l" id="qh-l" aria-live="polite"></div><div class="qh-c" id="qh-c"></div>'
      + '<form class="qh-f" id="qh-f"><input id="qh-i" type="text" maxlength="300" autocomplete="off" enterkeyhint="send" placeholder="Xabar yozing" aria-label="Xabar yozing"><button type="submit" aria-label="Yuborish"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg></button></form></div>';
    document.body.appendChild(o);
    var t = qhEl("button", "qh-t hidden");
    t.id = "qh-t"; t.type = "button";
    t.innerHTML = '<img alt=""><i><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3c5.5 0 9.5 3.6 9.5 8.2S17.5 19.4 12 19.4c-.9 0-1.800-.1-2.600-.3L4.600 21.500l.9-4C3.600 16 2.500 13.700 2.500 11.200 2.500 6.600 6.500 3 12 3z"/></svg></i>';
    t.onclick = function () { qhOch(t.getAttribute("data-kim")); };
    document.body.appendChild(t);
    o.addEventListener("click", function (e) { if (e.target === o) { qhYop(); } });
    $("qh-x").onclick = qhYop;
    Object.keys(QH_KIM).forEach(function (k) {
      var b = qhEl("button"), i = qhEl("img");
      b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("data-kim", k); i.src = qhRasm(k, "yuz"); i.alt = "";
      b.appendChild(i); b.appendChild(qhEl("span", "", qhT(QH_KIM[k].nom)));
      b.onclick = function () { if (k !== qhH.kim) { qhKimQoy(k); } };
      $("qh-al").appendChild(b);
    });
    $("qh-f").onsubmit = function (e) { e.preventDefault(); var i = $("qh-i"), m = i.value.trim(); if (m && !qhH.band) { i.value = ""; qhSora(m); } };
    BACK_PANELS.push(["qh", function () { qhYop(); }]);
  })();

  function qhTop() { return backTopScreen() || ($("scr-cat").classList.contains("hidden") ? "" : "scr-cat"); }
  function qhOch(kim) {
    qhGapYop();
    qhH.joy = qhTop();
    // Til sozlamada almashishi mumkin - oyna har ochilganda yozuvlari yangilanadi
    if (qhH.til !== lang) { qhH.til = lang; Object.keys(qhH.yozuv).forEach(function (k) { if (qhH.yozuv[k].length && qhH.yozuv[k][0].sal) { qhH.yozuv[k][0].m = qhT(QH_KIM[k].sal); } }); $("qh-x").setAttribute("aria-label", qhT("Yopish")); $("qh-al").setAttribute("aria-label", qhT("Qahramonni tanlang")); }
    $("qh").querySelector(".qh-nm small").textContent = qhT("AI yordamchi");
    $("qh-i").placeholder = qhT("Xabar yozing"); $("qh-i").setAttribute("aria-label", qhT("Xabar yozing"));
    [].forEach.call($("qh-al").children, function (b) { b.querySelector("span").textContent = qhT(QH_KIM[b.getAttribute("data-kim")].nom); });
    $("qh").classList.remove("hidden");
    document.documentElement.classList.add("qh-ochiq");
    qhKimQoy(kim || qhKim(qhH.joy) || "germiona");
    qhTugma();
  }
  function qhYop() { $("qh").classList.add("hidden"); document.documentElement.classList.remove("qh-ochiq"); $("qh-i").blur(); qhTugma(); }
  function qhKimQoy(kim) {
    var y = qhH.yozuv[kim];
    qhH.kim = kim;
    $("qh-im").src = qhRasm(kim, "salom");
    $("qh-nom").textContent = qhT(QH_KIM[kim].nom);
    [].forEach.call($("qh-al").children, function (b) { b.setAttribute("aria-selected", b.getAttribute("data-kim") === kim ? "true" : "false"); });
    if (!y.length) { y.push({ u: 0, m: qhT(QH_KIM[kim].sal), sal: 1 }); }
    qhEski(kim);
    $("qh-l").innerHTML = "";
    $("qh-l").appendChild(qhEl("p", "qh-iz", qhT("Qahramonlar sun'iy intellekt, xato qilishi mumkin. Ism, telefon va manzilingizni yozmang. Suhbat sifat va xavfsizlik uchun 30 kun saqlanadi.")));
    // Ochiq izoh (Claude shartlari talab qiladi): qisqa eslatma ostidagi tugma to'liq matnni ochadi
    var hq = qhEl("button", "qh-hq", qhT("Qahramonlar haqida")), hm = qhEl("div", "qh-iz qh-hm hidden", qhT("Garri, Germiona, Ron va Xagrid bilan suhbatni sun'iy intellekt (Anthropic Claude) yozadi, ular haqiqiy odam emas va xato qilishi mumkin. Ilovadan bolalar ham foydalanadi, shuning uchun suhbat hamma uchun bolalarga mos qoidalar bilan cheklangan. Ilova Telegramdagi ismingiz va raqamingizni sun'iy intellektga yubormaydi. Lekin o'zingiz yozgan gap yuboriladi va saqlanadi, shuning uchun ism, telefon, manzil va maktabingizni yozmang. Suhbat matni 30 kun saqlanadi, keyin o'chiriladi. Jamoamiz sifat va xavfsizlik uchun ayrim yozuvlarni ko'rishi mumkin, kim yozgani ko'rsatilmaydi. Noto'g'ri javobni «Javob yoqmadi» bilan belgilang yoki Direktor xonasiga yozing."));
    hq.type = "button"; hm.id = "qh-hm"; hq.setAttribute("aria-controls", "qh-hm"); hq.setAttribute("aria-expanded", "false");
    hq.onclick = function () { var y = hm.classList.toggle("hidden"); hq.setAttribute("aria-expanded", y ? "false" : "true"); if (!y) { hm.scrollIntoView({ block: "nearest" }); } };
    var hd = qhEl("button", "qh-hq qh-hd", qhT("Direktor xonasini ochish")); hd.type = "button"; hd.onclick = function () { qhYol("goya", qhH.kim); };
    hm.appendChild(hd); $("qh-l").appendChild(hq); $("qh-l").appendChild(hm);
    y.forEach(function (x) { qhQator(x, true); });
    qhYozmoqda();
    qhChiplar();
  }
  // Ilova yopib ochilsa ham suhbat uzilmaydi: oldingi gaplar serverdan olinadi (bir marta), salom o'rniga qo'yiladi
  function qhEski(kim) {
    if (qhH.eski[kim] || !qhKalit()) { return; }
    qhH.eski[kim] = 1;
    qhServer({ eski: kim }).then(function (r) {
      var y = qhH.yozuv[kim], hm = $("qh-hm"), ochiq = hm && !hm.classList.contains("hidden");
      if (!r || !r.ok) { qhH.eski[kim] = 0; return; }
      if (!r.eski || !r.eski.length || y.some(function (x) { return x.u; })) { return; }      // suhbat boshlanib bo'lgan: gaplar ikki marta chiqmasin
      var o = []; r.eski.forEach(function (x) { o.push({ u: 1, m: x[0], e: 1 }, { u: 0, m: x[1], e: 1 }); });
      y.splice.apply(y, [0, y[0].sal ? 1 : 0].concat(o));      // salom o'rniga; qahramon boshlagan gap oxirida qoladi
      if (qhH.kim === kim && !$("qh").classList.contains("hidden")) { qhKimQoy(kim); if (ochiq) { $("qh-hm").classList.remove("hidden"); } }
    }).catch(function () { qhH.eski[kim] = 0; });
  }
  function qhChiplar() {
    var c = $("qh-c"), l = QH_SAVOL[qhH.joy] || QH_SAVOL_U;
    if (qhH.joy === "scr-hub" && !hasHouse()) { l = QH_SAVOL["scr-cat"]; }
    var gu = QH_GURUNG[qhH.kim];
    l = [gu[0]].concat(l, gu.slice(1)).map(function (x) { return qhT(x); });
    c.innerHTML = "";
    l.filter(function (s) { return !qhH.yozuv[qhH.kim].some(function (x) { return x.u && !x.e && x.m === s; }); }).forEach(function (s) { var b = qhEl("button", "", s); b.type = "button"; b.onclick = function () { qhSora(s); }; c.appendChild(b); });
    c.scrollLeft = 0;
    var ox = qhH.yozuv[qhH.kim], son = ox[ox.length - 1];
    [].forEach.call(c.children, function (b) { b.disabled = !!qhH.band; });
    c.classList.toggle("hidden", !c.children.length || !!(son && son.jiddiy) || !!(son && son.u && ox.length > 2 && ox[ox.length - 2].jiddiy));      // og'ir gapda o'yin savollari ko'rinmasin
  }
  function qhPast() { var l = $("qh-l"); l.scrollTop = l.scrollHeight; }
  function qhQator(x, jim) {
    var kim = qhH.kim, d = qhEl("div", "qh-m" + (x.u ? " men" : "") + (jim ? " jim" : ""));
    d.appendChild(qhEl("p", "", x.m));
    if (x.y && (QH_YOL[x.y] || (typeof QH_KARTA !== "undefined" && QH_KARTA[x.y]))) { var b = qhEl("button", "qh-k", x.y === "goya" && !(hasHouse() && kursN() >= GOY_KURS && goyOn()) ? qhT("Direktor xonasini ochish") : qhT("Ko'rsating")); b.type = "button"; b.onclick = function () { qhYol(x.y, kim); }; d.appendChild(b); }
    if (x.id) {
      var sh = qhEl("button", "qh-sh", x.sh ? qhT("Rahmat, ko'rib chiqamiz") : qhT("Javob yoqmadi")); sh.type = "button"; sh.disabled = !!x.sh;
      sh.onclick = function () {
        function qoy(v) { x.sh = v; sh.disabled = v; sh.textContent = v ? qhT("Rahmat, ko'rib chiqamiz") : qhT("Javob yoqmadi"); }
        qoy(true);
        qhServer({ shikoyat: x.id }).then(function (r) { if (!r || !r.ok) { qoy(false); } }).catch(function () { qoy(false); });
      };
      d.appendChild(sh);
    }
    $("qh-l").appendChild(d);
    qhPast();
  }
  // Serverga faqat savol va turgan joy kodi ketadi: o'quvchining holati va oldingi savol-javoblar serverning o'zida (qalbakilashtirib bo'lmaydi)
  function qhServer(b) {
    return fetch(API_QAHRAMON, { method: "POST", headers: { "Content-Type": "application/json", "X-Telegram-Init-Data": qhKalit() }, body: JSON.stringify(b) }).then(function (r) { return r.json(); });
  }
  var qhVaqt = 0;
  function qhTekshir(n) {
    if (!qhKalit()) { return; }
    qhVaqt = Date.now(); n = +n || 0;
    qhServer({}).then(function (r) { qhOn = !!(r && r.ok && r.on); qhTugma(); }).catch(function () { if (n < 3) { setTimeout(function () { qhTekshir(n + 1); }, [15000, 60000, 180000][n] * (.8 + Math.random() * .4)); } });      // aloqa uzilsa qayta so'raydi
  }
  document.addEventListener("visibilitychange", function () { if (!document.hidden && !qhOn && Date.now() - qhVaqt > 600000) { qhTekshir(); } });
  // Javob kutilayotgan payt: yuborish tugmasi va tayyor savollar xira; kutilayotgan qahramonda uch nuqta
  function qhBandQoy(kim) {
    qhH.band = kim || "";
    $("qh-f").querySelector("button").disabled = !!kim;
    [].forEach.call($("qh-c").children, function (b) { b.disabled = !!kim; });
  }
  function qhYozmoqda() {
    var k = $("qh-l").querySelector(".yoz");
    if (k) { k.parentNode.removeChild(k); }
    if (!qhH.band || qhH.band !== qhH.kim) { return; }
    k = qhEl("div", "qh-m yoz"); k.innerHTML = "<span></span><span></span><span></span>"; k.setAttribute("aria-label", qhT("yozmoqda"));
    $("qh-l").appendChild(k); qhPast();
    $("qh-im").src = qhRasm(qhH.kim, "oylash");
  }
  function qhSora(m) {
    var kim = qhH.kim, y = qhH.yozuv[kim], t0 = Date.now(), x = null, haqiqiy = false;      // x - shu savolga chiqarilgan javob
    if (qhH.band) { return; }
    y.push({ u: 1, m: m }); qhQator(y[y.length - 1]); qhChiplar();
    qhBandQoy(kim); qhYozmoqda();
    function kor() { return qhH.kim === kim && !$("qh").classList.contains("hidden"); }      // boshqa qahramonga o'tilgan yoki oyna yopiq bo'lsa: javob o'sha suhbatda turadi
    function tayyor(j, ai) {
      if (haqiqiy || (x && !ai)) { return; }
      haqiqiy = !!ai;
      qhNafas(function () {
        var q = { u: 0, m: j.m, y: j.y, id: j.id, jiddiy: !!j.jiddiy }, n = x ? y.indexOf(x) : -1;
        if (n >= 0) { y[n] = q; } else { y.push(q); }      // tayyor javobdan keyin haqiqiysi kelsa - o'rniga qo'yiladi
        x = q;
        if (n < 0) { qhBandQoy(""); }
        if (!kor()) { return; }
        if (n >= 0) { qhKimQoy(kim); return; }
        qhYozmoqda();
        $("qh-im").src = qhRasm(kim, j.yoq || j.jiddiy ? "oylash" : j.y ? "korsat" : "xursand");
        qhQator(q); qhChiplar();
      }, Math.max(0, 700 - (Date.now() - t0)));
    }
    // AI javob bermasa (aloqa, chegara, 25 soniya) - tayyor javob; kunlik savollar tugagan bo'lsa shuni aytadi
    var zaxira = function (r) {
      var j = qhJavob(m, kim);
      if (r && r.error === "pul" && !j.y && !j.jiddiy && !j.g) { j = { m: qhT("Bugun juda ko'p o'quvchi savol berdi, hammaga ulgurolmay qoldim. Keyinroq, yaxshisi ertaga yozing."), yoq: true }; }
      if (r && r.error === "band" && !j.y && !j.jiddiy && !j.g) { j = { m: qhT("Hozir navbat ko'p ekan. Bir daqiqadan keyin yana yozing."), yoq: true }; }
      if (r && r.error === "chegara" && !j.y && !j.jiddiy && !j.g) { j = { m: qhT("Bugun ancha gaplashdik, sehrli siyohim tugab qoldi. Ertaga davom ettiramiz!"), yoq: true }; }
      if (r && r.error === "yopiq") { qhOn = false; }
      tayyor(j);
    };
    setTimeout(zaxira, 25000);
    var bo = qhH.boshi[kim];      // faqat javob kelgach o'chadi: xato bo'lsa keyingi gap bilan yana ketadi
    qhServer({ kim: kim, savol: m, boshi: bo || undefined, lang: lang, joy: qhH.joy, fan: qhH.joy === "scr-fan" ? fanId : undefined, film: qhH.joy === "scr-pleyer" && pl ? pl.id : undefined, filmoldi: filmOlgan() })
      .then(function (r) { if (r && r.ok && r.javob) { qhH.boshi[kim] = ""; tayyor({ m: r.javob, y: r.yol, yoq: r.bilmadim, jiddiy: r.jiddiy, id: r.id }, true); } else { zaxira(r); } }).catch(function () { zaxira(); });
  }
  /* ---------- QAHRAMON O'ZI GAP BOSHLAYDI ---------- har mavzu kuniga bir marta, ikki gap orasi kamida 20 daqiqa; film ketayotganda va hali film olmagan odamga - yo'q */
  var qhGapEl = null, qhGapT = 0;
  function qhKun(k, qoy) { var K = "hp_qh_" + k, b = new Date().toDateString(); try { if (qoy) { localStorage.setItem(K, b); } return localStorage.getItem(K) === b; } catch (e) { return false; } }
  function qhGurungGap() {
    var kun = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5), kimlar = Object.keys(QH_OCH), kim = kimlar[kun % kimlar.length], k = Object.keys(QH_OCH[kim]), kod = k[Math.floor(kun / kimlar.length) % k.length];
    return { k: "gurung", kim: kim, h: "salom", m: qhT(QH_OCH[kim][kod]), b: qhT("Gaplashamiz"), fn: function () {
      var y = qhH.yozuv[kim];
      qhH.boshi[kim] = kod; y.push({ u: 0, m: qhT(QH_OCH[kim][kod]) });
      qhOch(kim);
    } };
  }
  function qhGapTop(joy) {
    if (joy === "scr-hub") {
      var s = qhKeyin(), f = s && s.fan, N = [], t = null, och = hubOchlar(), x;
      if (!s) { return null; }
      // Ron: bugungi turnir (4-kursdan, soat 9:00-21:50, hali yozilmagan bo'lsa)
      try { t = s.kurs >= 4 && jdRoyxat().filter(function (r) { return r.tb.k !== "kubok" && jdBugunmi(r) && !r.ketmoqda && r.qol > 10 && (r.qol < 780 || window.QH_SINOV); })[0]; if (t && jdYozilgan(t)) { t = null; } } catch (e) { t = null; }
      if (t) { x = (JD_TX[lang] || JD_TX.uz)[t.tb.k]; N.push({ k: "turnir", kim: "ron", h: "korsat", m: qhT("Bugun {0} da {1} bor. Siz ham qatnashasizmi? Yozilib qo'ysangiz, boyo'g'li eslatadi.", jdSoat(t.tb), x), b: qhT("Ko'rsating"), fn: function () { qhYol("jadval", "ron"); } }); }
      if (f && !s.jami) { N.push({ k: "dars", kim: "germiona", h: "salom", m: qhT("Xogvartsga xush kelibsiz! Birinchi darsingiz bir daqiqa vaqt oladi. Birga boshlaymizmi?"), b: qhT("Birinchi darsga"), fn: function () { qhYol("dars", "germiona"); } }); }
      else if (f) { N.push({ k: "dars", kim: "germiona", h: "korsat", m: s.har ? qhT("{0} sizni {1}-darsda kutyapti. {2}-kurs uchun shu fandan yana {3} ta dars qoldi. Davom etamizmi?", f.nom, f.n, s.kurs + 1, f.qoldi) : qhT("{0} sizni {1}-darsda kutyapti. Davom etamizmi?", f.nom, f.n), b: qhT("Davom etish"), fn: function () { qhYol("dars", "germiona"); } }); }
      // Xagrid: bugun boqilmagan maxluqlar
      if (s.kurs >= 3 && och) { N.push({ k: "maxluq", kim: "xagrid", h: "salom", m: och === 1 ? qhT("Maxluqingiz bugun hali ovqat yemadi. Borib, bir xabar olaylikmi?") : qhT("{0} ta maxluqingiz bugun hali ovqat yemadi. Borib, bir xabar olaylikmi?", och), b: qhT("Ko'rsating"), fn: function () { qhYol("qoriq", "xagrid"); } }); }
      N = N.filter(function (n) { return !qhKun(n.k); });
      // Bugun bitta eslatma chiqqan bo'lsa, navbat gurungniki: qahramon faqat ish buyuradigan bo'lib qolmasin
      if (!qhKun("gurung") && (!N.length || ["turnir", "dars", "maxluq"].some(function (k) { return qhKun(k); }))) { N.unshift(qhGurungGap()); }
      return N[0] || null;
    }
    if (joy === "scr-cat" && filmOlgan()) {
      var h = null;
      try { h = kvTanla(); } catch (e) {}
      if (h && h.tur === "davom") { var d = kvJoy(h.m.id); return { k: "film", kim: "garri", h: "korsat", m: qhT("«{0}»ni yarmida qoldirgan ekansiz: {1} ko'rilgan. Davom ettiramizmi?", h.m[lang] || h.m.uz, kvVaqt(d / 60)), b: qhT("Davom etish"), fn: function () { qhGapYop(); filmOch(h.m.id); } }; }
      if (!hasHouse()) { return { k: "xat", kim: "garri", h: "salom", m: qhT("Menga ham bir kuni xat kelgan edi, hayotim o'zgarib ketdi. Sizniki ham kelibdi, ochib ko'ramizmi?"), b: qhT("Xatni ko'rsating"), fn: function () { qhYol("xat", "garri"); } }; }
      // Kutubxonada gurung faqat bugungi eslatma chiqib bo'lgach: aks holda Xogvartsdagi turnir va dars eslatmasini to'sib qo'yadi
      return ["turnir", "dars", "maxluq"].some(function (k) { return qhKun(k); }) ? qhGurungGap() : null;
    }
    return null;
  }
  function qhBand() { return !!yq || yqReja || kyTabrikda || !!qhYo || !$("qh").classList.contains("hidden") || yqUstida(); }
  function qhGap() {
    var joy = qhTop(), g;
    if (!qhOn || qhGapEl || qhBand()) { return; }
    g = qhGapTop(joy);
    if (!g || qhKun(g.k)) { return; }
    try { if (Date.now() - (+localStorage.getItem("hp_qh_vaqt") || 0) < 20 * 60000) { return; } localStorage.setItem("hp_qh_vaqt", String(Date.now())); } catch (e) {}      // ikki gap orasi kamida 20 daqiqa
    qhKun(g.k, true);
    var d = qhEl("div", "qh-g"), ic = qhEl("div", "qh-gp"), im = qhEl("img"), q = qhEl("div", "qh-gt");
    im.src = qhRasm(g.kim, g.h); im.alt = "";
    d.appendChild(im);
    ic.appendChild(qhEl("b", "", qhT(QH_KIM[g.kim].nom))); ic.appendChild(qhEl("p", "", g.m));
    var bo = qhEl("button", "qh-k", g.b), yo = qhEl("button", "qh-kk", qhT("Keyinroq")); bo.type = yo.type = "button";
    bo.onclick = g.fn; yo.onclick = qhGapYop;
    q.appendChild(bo); q.appendChild(yo); ic.appendChild(q); d.appendChild(ic); document.body.appendChild(d);
    qhGapEl = d; d.setAttribute("data-joy", joy); d.setAttribute("role", "status");
    qhTugma();
  }
  function qhGapYop() { if (!qhGapEl) { return; } var d = qhGapEl; qhGapEl = null; d.classList.add("ket"); setTimeout(function () { if (d.parentNode) { d.parentNode.removeChild(d); } }, 220); qhTugma(); }

  // Suzuvchi tugma: qaysi sahifa ochiqligiga qarab ko'rinadi va yuzi almashadi
  function qhTugma() {
    var t = $("qh-t"), joy = qhTop(), kim = qhKim(joy), box = $("pl-box"), ek = joy && $(joy);
    if (qhGapEl && (qhGapEl.getAttribute("data-joy") !== joy || yq || yqUstida())) { qhGapYop(); return; }      // yo'riqnoma yoki oyna ochilsa, gap uning tugmasini to'sib qolmasin
    if (joy === "scr-pleyer" && box && !box.classList.contains("bosh")) { kim = ""; }      // film boshlangan
    if (ek && (ek.classList.contains("oyinda") || (joy === "scr-duel" && !$("du-game").classList.contains("hidden")))) { kim = ""; }      // o'yin ketyapti (js/09-turnir-qolip.js tpOyinda)
    var kor = qhOn && !!kim && !qhGapEl && !qhBand();
    t.classList.toggle("hidden", !kor);
    document.body.classList.toggle("qh-bor", kor);      // sahifa oxirida joy qoladi: tugma oxirgi tugmani yopmasin
    if (kim && (t.getAttribute("data-kim") !== kim || t.getAttribute("data-til") !== lang)) { t.setAttribute("data-kim", kim); t.setAttribute("data-til", lang); t.querySelector("img").src = qhRasm(kim, "yuz"); t.setAttribute("aria-label", qhT("{0} bilan gaplashish", qhT(QH_KIM[kim].nom))); }
  }
  qhNafas(function () { qhTekshir(); }, 1500);      // ilova ochilishini sekinlashtirmasin
  (function () {
    var oxir = "";
    setInterval(function () {
      var j = qhTop();
      qhTugma();
      if (j !== oxir) { oxir = j; clearTimeout(qhGapT); qhGapT = 0; }
      if (!qhGapT && (j === "scr-hub" || j === "scr-cat")) { qhGapT = setTimeout(function () { qhGap(); qhGapT = 0; }, 2200); }
    }, 350);
  })();
