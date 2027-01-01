/* AI QAHRAMONLAR - NAMUNA (egasi, 2027-01-02). Garri (kutubxona) va Germiona (Xogvarts) yordamchi bo'ladi:
   1) qahramon o'zi gap boshlaydi - to'xtagan joydan davom ettiradi (qhGap, AI kerak emas);
   2) savolga javob beradi (qhOch, suhbat oynasi) - istalgan savolni istalgan qahramonga bersa bo'ladi;
   3) «Ko'rsating» - ilovaning o'zida joyni yoritib ko'rsatadi (QH_YOL -> yqOch, 09-yoriqnoma.js).
   Javobni AI beradi (/api/qahramon, lokal server; bilim va qoidalar webapp-lokal/qh/); AI javob bermasa QH_BILIM dagi tayyor javob chiqadi.
   Kim qayerda chiqishini ilova tanlaydi (QH_JOY); ro'yxatda yo'q ekranda (o'yin, dars, chat, o'qish) tugma ko'rinmaydi. */
"use strict";
  var QH_KIM = {
    garri: { nom: "Garri", sal: "Salom! Men Garriman. Film, kitob yoki Xogvarts haqida so'rang, bilganimni aytaman." },
    germiona: { nom: "Germiona", sal: "Salom! Men Germionaman. Kurs, dars yoki ball bo'yicha savolingiz bormi? Birga hal qilamiz." }
  };
  var QH_JOY = { "scr-cat": "garri", "scr-serial": "garri", "scr-pleyer": "garri", "scr-album": "garri", "scr-kitob": "germiona",
    "scr-hub": "germiona", "scr-dars": "germiona", "scr-fan": "germiona", "scr-blh": "germiona", "scr-bell": "germiona", "scr-qob": "germiona", "scr-sq": "germiona",
    "scr-cup": "germiona", "scr-house": "germiona", "scr-nsh": "germiona", "scr-qoriq": "germiona", "scr-issiq": "germiona", "scr-dokon": "germiona", "scr-chess-hub": "germiona", "pm": "germiona" };
  // Har sahifada oldindan tayyor savollar: odam nima so'rashni bilmasa ham boshlay oladi
  var QH_SAVOL = { "scr-cat": ["Filmni qanday yuklab olaman?", "Xogvartsga qanday kiraman?", "Tilni qanday almashtiraman?"],
    "scr-pleyer": ["Filmni qanday yuklab olaman?", "Boshqa tilda ko'rsam bo'ladimi?", "Xogvartsga qanday kiraman?"],
    "scr-kitob": ["Kitobni qanday o'qiyman?", "Soundtrack qayerda?", "Galleon qanday yig'iladi?"],
    "scr-hub": ["Keyingi kurs qanday ochiladi?", "Ball qanday yig'iladi?", "Turnirga qanday kiraman?"],
    "scr-dars": ["Darsdan o'tolmayapman", "Keyingi kurs qanday ochiladi?", "Darslar ball beradimi?"] };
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
      if (!eng || og > eng.og) { eng = { og: og, id: f.id, nom: f.nom.uz, n: l + 1, qoldi: h - l }; }
    });
    return { kurs: kn, har: har, tayyor: tayyor, fan: eng, jami: (drJami() || [0])[0], qurb: k.qurb || 0, bellf: k.bellf || 0 };
  }

  /* ---------- YO'LLAR: «Ko'rsating» ---------- bosh - qaysi sahifadan boshlanadi; tap - odam o'zi bosadi */
  function qhQ(sel, m, tap) { return { el: function () { return yhEl(sel); }, m: m, tap: !!tap, nx: "Tushunarli" }; }
  var QH_YOL = {
    kurs: { bosh: "hub", q: function () { return [qhQ("#hub-kurs", "Mana kursingiz. Keyingi kursga nima qolgani shu kartada turadi, har fan alohida.")]; } },
    dars: { bosh: "hub", q: function () { var s = qhKeyin(), f = s && s.fan; return [
      qhQ('#scr-hub .hx[data-k="dars"]', "Avval «Darslar» eshigini bosing.", true),
      qhQ('#scr-dars .dr-card[data-fan="' + (f ? f.id : "afsun") + '"]', (f ? f.nom : "Afsunlar") + " — shu fanni bosing.", true),
      qhQ("#scr-fan .fn-l.now", "Yoritilgan dars — navbatdagisi. Uni bosing va boshlang!", true)]; } },
    qiyin: { bosh: "hub", q: function () { return [
      qhQ('#scr-hub .hx[data-k="dars"]', "«Darslar» eshigini bosing.", true),
      qhQ("#scr-dars .dr-card", "Qiynalayotgan faningizni oching. Darsning birinchi sahifasida «Qanday bajariladi?» yozuvi bor, professor qaytadan tushuntiradi.")]; } },
    bell: { bosh: "hub", q: function () { return [
      qhQ('#scr-hub .hx[data-k="bell"]', "«Bellashuv» eshigini bosing.", true),
      qhQ("#scr-blh .dr-card, #scr-blh #blh-list > *", "Har fanda bugungi bitta topshiriq. Uchta urinish bor, eng yaxshisi hisobga olinadi.")]; } },
    jadval: { bosh: "hub", q: function () { return [qhQ("#hub-jd", "Haftalik jadval shu yerda. Turnir kunini tanlang va «Qatnashaman»ni bosing, boyo'g'li eslatib turadi.")]; } },
    qurb: { bosh: "hub", q: function () { return [qhQ("#hub-sq", "Shokolad qurbaqa shu qatorda. Oltita topshiriqni bajarsangiz, quti ochiladi.", true)]; } },
    qoriq: { bosh: "hub", q: function () { return [qhQ('#scr-hub .hx[data-k="qoriq"]', "Maxluqlaringiz shu xonada yashaydi.", true)]; } },
    chat: { bosh: "hub", q: function () { return [qhQ('#scr-hub .hx[data-k="chat"]', "Fakultetdoshlaringiz shu xonada. Kirib, salom yozing.", true)]; } },
    hamyon: { bosh: "pm", q: function () { return [qhQ("#pm-wal", "Galleonlaringiz shu yerda ko'rinadi.")]; } },
    film: { bosh: "cat", q: function () { return [
      qhQ("#rows .kv-film:not(.soon)", "Ko'rmoqchi bo'lgan filmingizni bosing. Masalan, birinchisini.", true),
      qhQ("#scr-pleyer #pl-bot", "«Yuklab olish»ni bossangiz, film Telegram chatingizga keladi.")]; } },
    tilfilm: { bosh: "cat", q: function () { return [
      qhQ("#rows .kv-film:not(.soon)", "Filmni oching.", true),
      qhQ("#scr-pleyer #pl-rows", "Til, dublyaj va sifat shu yerdan tanlanadi.")]; } },
    til: { bosh: "cat", q: function () { return [qhQ("#scr-cat #pm-btn", "Profilingizni oching.", true), qhQ("#pm #pm-langs", "Kerakli tilni bosing, ilova shu zahoti almashadi.")]; } },
    sozlama: { bosh: "pm", q: function () { return [qhQ("#pm #pm-sec2, #pm #pm-diz", "Ko'rinish, tovush va boshqa sozlamalar shu yerda.")]; } },
    kitob: { bosh: "cat", q: function () { return [
      qhQ("#rows .kt-shelf", "Kitoblar javoni shu. Yon tomoniga bossangiz, kitob javondan chiqadi."),
      qhQ("#rows .kt-info .kt-go", "Tanlangan kitobni «Ochish» bilan oching.", true),
      qhQ("#scr-kitob #kt-acts button", "«O'qish»ni bosing. Qayerda to'xtasangiz, keyingi safar o'sha betdan ochiladi.")]; } },
    ost: { bosh: "cat", q: function () { return [qhQ("#rows .ms-row .ms-card:not(.lock)", "Birinchi albom bepul. Uni bosing va tinglang.", true)]; } },
    xat: { bosh: "cat", q: function () { return [qhQ("#scr-cat #hogc", "Mana, sizning xatingiz. Uni oching.", true)]; } },
    qasr: { bosh: "cat", q: function () { return [qhQ("#scr-cat #world-btn", "Xogvartsga shu qasr tugmasi olib kiradi.", true)]; } },
    patronus: { bosh: "hub", q: function () { return [qhQ("#hub-pat", "Patronus darsi shu yerda. Uni faqat bir marta chaqirasiz.")]; } },
    goya: { bosh: "", fn: function () { goyOch(); } },
    patmen: { bosh: "pm", q: function () { return [qhQ("#pm #pu .pu-c:nth-child(3)", "Patronusingiz shu yerda. Bossangiz, u haqida o'qiysiz.")]; } }
  };
  function qhBosh(b) {
    var ich = !!hasHouse();
    if (b === "hub" && !ich) { b = "cat"; }
    try { pmHide(); } catch (e) {}
    if (b === "hub") {
      try { sqQayt = false; drQayt = false; blQayt = false; rekFan = null; } catch (e) {}
      hubY = 0;
      if ($("scr-hub").classList.contains("hidden")) { [].forEach.call(document.querySelectorAll(".screen"), function (s) { s.classList.add("hidden"); }); openHub(); }
    } else {
      if (backTopScreen()) { try { if (!$("scr-pleyer").classList.contains("hidden")) { plClose(); } } catch (e) {} [].forEach.call(document.querySelectorAll(".screen"), function (s) { s.classList.add("hidden"); }); }
      $("scr-cat").classList.remove("hidden");
      if (b === "pm") { if (ich) { $("scr-cat").classList.add("hidden"); openHub(); } pmOpen(); } else { renderCatalog(); }
    }
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  function qhYol(nom, kim) {
    var y = QH_YOL[nom];
    if (!y) { return; }
    qhYop(); qhGapYop();
    if (nom === "patronus" && patronus) { nom = "patmen"; }
    if (y.fn) { y.fn(); return; }
    // AI hali ochilmagan xonani aytib qolsa - o'rniga kurs kartasi; xat va qasr - fakulteti bor-yo'qligiga qarab
    if (hasHouse() && kursN() < ({ bell: 2, qurb: 2, qoriq: 3, patronus: 3, jadval: 4 }[nom] || 0)) { nom = "kurs"; }
    if (nom === "qasr" && !hasHouse()) { nom = "xat"; } else if (nom === "xat" && hasHouse()) { nom = "qasr"; }
    if (!hasHouse() && y.bosh === "hub") { nom = "xat"; }
    y = QH_YOL[nom];
    if (nom === "kurs") { try { window.localStorage.setItem(KURS_OCH, "1"); } catch (e) {} }
    qhBosh(y.bosh);
    qhNafas(function () {
      if (nom === "kurs" && hubVisible()) { renderHub(); }
      yqOch(y.q(), { kim: QH_KIM[kim].nom, rasm: qhRasm(kim, "yuz"), tugash: function () { qhNafas(qhTugma, 300); } });
      qhTugma();
    }, 750);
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
    { k: /xogvarts|fakultet|xat|maktub|qasr/, j: function (s) { return hasHouse() ? ["Siz allaqachon Xogvarts o'quvchisisiz. Tepada o'ngdagi qasr tugmasi olib kiradi.", "Siz allaqachon o'zimiznikisiz! Tepadagi qasr tugmasini bosing."] : ["Xat kutubxonada sizni kutyapti. Uni oching: Gringotts, tayoqcha, poyezd va Saralovchi qalpoq. Taxminan 5 daqiqa.", "Menga ham bir kuni xat kelgan edi, hayotim o'zgarib ketdi. Sizniki ham shu yerda, oching!"]; }, y: function () { return hasHouse() ? "qasr" : "xat"; } },
    { k: /boshqa tilda|dublyaj|sifat|rus tilida|ingliz/, j: function () { return ["Ha. Film sahifasida «Ovoz va sifat» bo'limidan tilni, dublyajni va sifatni tanlaysiz.", "Bo'ladi. Filmni oching, til va sifat rasm ostida turadi. O'sha daqiqadan davom etadi."]; }, y: "tilfilm" },
    { k: /\btil/, j: function () { return ["Profilda uchta til bor: o'zbek, rus va ingliz.", "Profilni oching, til eng tepadagi sozlamalarda."]; }, y: "til" },
    { k: /kitob|o'?qi/, j: function () { return ["Kitoblar! Javondan birini tanlang, «Ochish», keyin «O'qish». Qayerda to'xtaganingiz eslab qolinadi. Birinchisi bepul.", "Javondan kitobni tanlab, «O'qish»ni bosasiz. Germiona hammasini uch martadan o'qigan."]; }, y: "kitob" },
    { k: /musiqa|soundtrack|qo'?shiq|albom/, j: function () { return ["Albomlar kutubxonada, filmlardan pastda. Birinchisi bepul, qolganlari 3 galleondan.", "Filmlardan pastda. Birinchi albom bepul, ichida o'sha mashhur kuy ham bor."]; }, y: "ost" },
    { k: /film|kino|yukla|ko'?r(ish|aman|sam)|serial|qism/, j: function () { return ["Filmni bosing: ilovaning o'zida ko'rasiz yoki «Yuklab olish» bilan Telegram chatingizga olasiz.", "Filmni tanlang va «Yuklab olish»ni bosing, u Telegram chatingizga keladi. Xohlasangiz, shu yerning o'zida ham ko'rasiz."]; }, y: "film" },
    { k: /chat|suhbat|do'?st|gaplash/, j: function () { return ["«Umumiy xona»da fakultetdoshlaringiz bilan yozishasiz, Katta zalda esa hamma bilan.", "«Umumiy xona»ga kiring. Ron bilan men ham shunday tanishganmiz, faqat poyezdda."]; }, y: "chat", b: "hub" },
    { k: /sozlama|tovush|ovoz|ko'?rinish|dizayn/, j: function () { return ["Hammasi profil sahifasida, sozlamalar bo'limida.", "Profilni oching, pastroqda sozlamalar bor."]; }, y: "sozlama" },
    { k: /kimsan|kimsiz|robot|\bai\b|haqiqiy|sun'?iy|odammi/, j: function () { return ["Rostini aytaman: men haqiqiy odam emasman, Germiona ohangida gapiradigan AI yordamchiman. Xato qilishim ham mumkin.", "Men AI yordamchiman, haqiqiy Garri emas. Ammo ilovani yaxshi bilaman."]; } },
    { k: /yolg'?iz|xafa|qo'?rq|yig'?la|o'?lgim|charcha/, j: function () { return ["Buni aytganingiz yaxshi bo'ldi. Men AI'man, shuning uchun bu haqda ishongan kattangiz bilan gaplashing: ota-onangiz, ustozingiz yoki yaqin odamingiz.", "Og'ir paytda yolg'iz qolmaslik kerak. Men AI'man, shuning uchun, iltimos, ishongan kattangizga ayting, u haqiqatan yordam bera oladi."]; } },
    { k: /sevgi|sevasan|uylan|turmush|o'?pi/, j: function () { return ["Bu mavzuda gaplashmayman. Keling, Xogvartsga qaytamiz: bugun qaysi darsni o'tamiz?", "Buni qo'ya qolaylik. Yaxshisi, ayting-chi, qaysi film sizga ko'proq yoqadi?"]; } },
    { k: /sevimli|yoqadi|yoqtir/, j: function () { return ["Qadimiy runlar va Arifmantika. Lekin sizga Afsunlardan boshlashni maslahat beraman, u eng tushunarlisi.", "Uchish, albatta. Supurgida shamol yuzingizga urilganda hamma tashvish yerda qoladi."]; } },
    { k: /rahmat|raxmat|zo'?r|ajoyib/, j: function () { return ["Arzimaydi! Yana savol chiqsa, shu yerdaman.", "Arzimaydi. Kerak bo'lsam, chaqiring."]; } },
    { k: /salom|assalom|qalay|yaxshimi/, j: function () { return ["Salom! Bugun nimadan boshlaymiz?", "Salom! Ko'rganimdan xursandman. Nima qilamiz?"]; } }
  ];
  function qhTayyorla(m) { return m.toLowerCase().replace(/[‘’ʻʼ`´]/g, "'"); }
  function qhJavob(matn, kim) {
    var t = qhTayyorla(matn), s = qhKeyin(), i, b;
    for (i = 0; i < QH_BILIM.length; i++) {
      b = QH_BILIM[i];
      if (b.k.test(t)) {
        var y = typeof b.y === "function" ? b.y(s) : b.y;
        if (b.b === "hub" && !hasHouse()) { return { m: b.j(s)[kim === "germiona" ? 0 : 1] + (/xat/.test(b.j(s)[0]) ? "" : " Buning uchun avval Xogvartsga kirish kerak."), y: "xat" }; }
        return { m: b.j(s)[kim === "germiona" ? 0 : 1], y: y, b: b };
      }
    }
    return { m: kim === "germiona" ? "Buni aniq bilmayman, taxmin qilib chalg'itgim kelmaydi. Savolingizni boshqacha yozib ko'rasizmi?" : "Buni bilmas ekanman. Boshqacha so'rab ko'ring, yoki pastdagi savollardan birini tanlang.", yoq: true };
  }

  /* ---------- SUHBAT OYNASI ---------- */
  var qhH = { kim: "germiona", yozuv: { garri: [], germiona: [] }, joy: "scr-hub", band: false };
  (function () {
    var o = qhEl("div", "qh hidden");
    o.id = "qh";
    o.innerHTML = '<div class="qh-p" role="dialog" aria-modal="true" aria-labelledby="qh-nom"><div class="qh-h"><span class="qh-tan"><img id="qh-im" alt=""></span><div class="qh-nm"><b id="qh-nom"></b><small>AI yordamchi</small></div>'
      + '<button type="button" class="qh-al" id="qh-al"><img alt=""><span></span></button><button type="button" class="qh-x" id="qh-x" aria-label="Yopish"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button></div>'
      + '<div class="qh-l" id="qh-l" aria-live="polite"></div><div class="qh-c" id="qh-c"></div>'
      + '<form class="qh-f" id="qh-f"><input id="qh-i" type="text" maxlength="200" autocomplete="off" enterkeyhint="send" placeholder="Savolingizni yozing" aria-label="Savolingizni yozing"><button type="submit" aria-label="Yuborish"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg></button></form></div>';
    document.body.appendChild(o);
    var t = qhEl("button", "qh-t hidden");
    t.id = "qh-t"; t.type = "button";
    t.innerHTML = '<img alt=""><i>?</i>';
    t.onclick = function () { qhOch(t.getAttribute("data-kim")); };
    document.body.appendChild(t);
    o.addEventListener("click", function (e) { if (e.target === o) { qhYop(); } });
    $("qh-x").onclick = qhYop;
    $("qh-al").onclick = function () { qhKimQoy(qhH.kim === "garri" ? "germiona" : "garri"); };
    $("qh-f").onsubmit = function (e) { e.preventDefault(); var i = $("qh-i"), m = i.value.trim(); if (m && !qhH.band) { i.value = ""; qhSora(m); } };
    BACK_PANELS.push(["qh", function () { qhYop(); }]);
  })();

  function qhTop() { return backTopScreen() || ($("scr-cat").classList.contains("hidden") ? "" : "scr-cat"); }
  function qhOch(kim) {
    qhGapYop();
    qhH.joy = qhTop();
    $("qh").classList.remove("hidden");
    document.documentElement.classList.add("qh-ochiq");
    qhKimQoy(kim || QH_JOY[qhH.joy] || "germiona");
    qhTugma();
  }
  function qhYop() { $("qh").classList.add("hidden"); document.documentElement.classList.remove("qh-ochiq"); $("qh-i").blur(); qhTugma(); }
  function qhKimQoy(kim) {
    var bq = kim === "garri" ? "germiona" : "garri", y = qhH.yozuv[kim];
    qhH.kim = kim;
    $("qh-im").src = qhRasm(kim, "salom");
    $("qh-nom").textContent = QH_KIM[kim].nom;
    $("qh-al").querySelector("img").src = qhRasm(bq, "yuz");
    $("qh-al").querySelector("span").textContent = QH_KIM[bq].nom;
    $("qh-al").setAttribute("aria-label", QH_KIM[bq].nom + " bilan gaplashish");
    if (!y.length) { y.push({ u: 0, m: QH_KIM[kim].sal }); }
    $("qh-l").innerHTML = "";
    y.forEach(function (x) { qhQator(x, true); });
    qhChiplar();
  }
  function qhChiplar() {
    var c = $("qh-c"), l = QH_SAVOL[qhH.joy] || QH_SAVOL_U;
    if (qhH.joy === "scr-hub" && !hasHouse()) { l = QH_SAVOL["scr-cat"]; }
    c.innerHTML = "";
    l.filter(function (s) { return !qhH.yozuv[qhH.kim].some(function (x) { return x.u && x.m === s; }); }).forEach(function (s) { var b = qhEl("button", "", s); b.type = "button"; b.onclick = function () { qhSora(s); }; c.appendChild(b); });
    c.classList.toggle("hidden", !c.children.length);
  }
  function qhPast() { var l = $("qh-l"); l.scrollTop = l.scrollHeight; }
  function qhQator(x, jim) {
    var kim = qhH.kim, d = qhEl("div", "qh-m" + (x.u ? " men" : "") + (jim ? " jim" : ""));
    d.appendChild(qhEl("p", "", x.m));
    if (x.y && QH_YOL[x.y]) { var b = qhEl("button", "qh-k", "Ko'rsating"); b.type = "button"; b.onclick = function () { qhYol(x.y, kim); }; d.appendChild(b); }
    if (x.davom) { var v = qhEl("button", "qh-k ikki", x.davomN); v.type = "button"; v.onclick = x.davom; d.appendChild(v); }
    $("qh-l").appendChild(d);
    qhPast();
  }
  // O'quvchining holati AI uchun bir-ikki gapda (ismi va raqami yuborilmaydi)
  function qhHolat() {
    var s = qhKeyin(), joy = { "scr-cat": "kutubxona", "scr-pleyer": "film sahifasi", "scr-kitob": "kitob sahifasi", "scr-hub": "Xogvarts bosh sahifasi", "scr-dars": "darslar", "pm": "profil" }[qhH.joy] || "Xogvarts";
    if (!hasHouse()) { return "Hali Xogvartsga kirmagan, fakulteti yo'q. " + (filmOlgan() ? "Film olgan." : "Hali film olmagan.") + " Sahifa: " + joy + "."; }
    var t = "Xogvarts o'quvchisi, fakulteti " + cupHouseName(cupMe().house || house) + ".";
    if (s) { t += " " + s.kurs + "-kurs, jami " + s.jami + " dars o'tgan." + (s.har ? " " + (s.kurs + 1) + "-kurs uchun 9 fandan " + s.tayyor + " tasi tayyor (har fandan " + s.har + " tadan dars)." : "") + (s.kurs === 2 ? " Qurbaqa kartochkasi: " + s.qurb + ", bellashgan fanlar: " + s.bellf + "/9." : "") + (s.fan ? " Navbatdagi dars: " + s.fan.nom + ", " + s.fan.n + "-dars." : ""); }
    return t + (patronus ? " Patronusi bor." : "") + " Sahifa: " + joy + ".";
  }
  // Oldingi savol-javoblar (shu suhbatdagi oxirgi 6 juft)
  function qhTarix(y) { var j = [], i; for (i = 1; i < y.length; i++) { if (!y[i].u && y[i - 1].u) { j.push([y[i - 1].m, y[i].m]); } } return j.slice(-6); }
  function qhSora(m) {
    var kim = qhH.kim, y = qhH.yozuv[kim], t0 = Date.now(), bitdi = false, tarix = qhTarix(y);
    if (qhH.band) { return; }
    qhH.band = true;
    y.push({ u: 1, m: m }); qhQator(y[y.length - 1]); qhChiplar();
    var k = qhEl("div", "qh-m yoz"); k.innerHTML = "<span></span><span></span><span></span>"; k.setAttribute("aria-label", "yozmoqda"); $("qh-l").appendChild(k); qhPast();
    $("qh-im").src = qhRasm(kim, "oylash");
    function tayyor(j) {
      if (bitdi) { return; }
      bitdi = true;
      qhNafas(function () {
        qhH.band = false;
        if (k.parentNode) { k.parentNode.removeChild(k); }
        var x = { u: 0, m: j.m, y: j.y };
        y.push(x);
        if (qhH.kim !== kim || $("qh").classList.contains("hidden")) { return; }
        $("qh-im").src = qhRasm(kim, j.yoq || j.jiddiy ? "oylash" : j.y ? "korsat" : "xursand");
        qhQator(x);
        if (j.jiddiy) { $("qh-c").classList.add("hidden"); }      // og'ir gapda o'yin savollari ko'rinmasin
      }, Math.max(0, 700 - (Date.now() - t0)));
    }
    // AI javob bermasa (aloqa, chegara, 20 soniya) - tayyor javob
    var zaxira = function () { tayyor(qhJavob(m, kim)); };
    setTimeout(zaxira, 20000);
    fetch("/api/qahramon", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kim: kim, savol: m, holat: qhHolat(), tarix: tarix }) })
      .then(function (r) { return r.json(); }).then(function (r) { if (r && r.ok && r.javob) { tayyor({ m: r.javob, y: r.yol, yoq: r.bilmadim, jiddiy: r.jiddiy }); } else { zaxira(); } }).catch(zaxira);
  }
  function qhFan(id, kim) {
    var n = ((drData && drData[id] && drData[id].level) || 0) + 1;
    qhYop(); qhGapYop(); qhBosh("hub");
    qhNafas(function () { hubGo(function () { fanOpen(id); })(); qhNafas(function () { yqOch([qhQ("#scr-fan .fn-l.now", n > 1 ? "Mana, to'xtagan joyingiz. Shu tugmani bosing!" : "Boshlash uchun shu tugmani bosing. Omad!", true)], { kim: QH_KIM[kim].nom, rasm: qhRasm(kim, "yuz"), tugash: function () { qhNafas(qhTugma, 300); } }); qhTugma(); }, 600); }, 350);
  }

  /* ---------- QAHRAMON O'ZI GAP BOSHLAYDI ---------- har mavzu kuniga bir marta; film ketayotganda va hali film olmagan odamga - yo'q */
  var qhGapEl = null, qhGapT = 0;
  function qhKun(k, qoy) { var K = "hp_qh_" + k, b = new Date().toDateString(); try { if (qoy) { localStorage.setItem(K, b); } return localStorage.getItem(K) === b; } catch (e) { return false; } }
  function qhGapTop(joy) {
    if (joy === "scr-hub") {
      var s = qhKeyin(), f = s && s.fan;
      if (!f) { return null; }
      if (!s.jami) { return { k: "dars", kim: "germiona", h: "salom", m: "Xogvartsga xush kelibsiz! Birinchi darsingiz bir daqiqa vaqt oladi. Birga boshlaymizmi?", b: "Birinchi darsga", fn: function () { qhFan("afsun", "germiona"); } }; }
      return { k: "dars", kim: "germiona", h: "korsat", m: f.nom + " sizni " + f.n + "-darsda kutyapti." + (s.har ? " " + (s.kurs + 1) + "-kurs uchun shu fandan yana " + f.qoldi + " ta dars qoldi." : "") + " Davom etamizmi?", b: "Davom etish", fn: function () { qhFan(f.id, "germiona"); } };
    }
    if (joy === "scr-cat" && filmOlgan()) {
      var h = null;
      try { h = kvTanla(); } catch (e) {}
      if (h && h.tur === "davom") { var d = kvJoy(h.m.id); return { k: "film", kim: "garri", h: "korsat", m: "«" + h.m.uz + "»ni yarmida qoldirgan ekansiz: " + kvVaqt(d / 60) + " ko'rilgan. Davom ettiramizmi?", b: "Davom etish", fn: function () { qhGapYop(); filmOch(h.m.id); } }; }
      if (!hasHouse()) { return { k: "xat", kim: "garri", h: "salom", m: "Menga ham bir kuni xat kelgan edi, hayotim o'zgarib ketdi. Sizniki ham kelibdi, ochib ko'ramizmi?", b: "Xatni ko'rsating", fn: function () { qhYol("xat", "garri"); } }; }
    }
    return null;
  }
  function qhBand() { return !!yq || !$("qh").classList.contains("hidden") || yqUstida(); }
  function qhGap() {
    var joy = qhTop(), g;
    if (qhGapEl || qhBand()) { return; }
    g = qhGapTop(joy);
    if (!g || qhKun(g.k)) { return; }
    qhKun(g.k, true);
    var d = qhEl("div", "qh-g"), ic = qhEl("div", "qh-gp"), im = qhEl("img"), q = qhEl("div", "qh-gt");
    im.src = qhRasm(g.kim, g.h); im.alt = "";
    d.appendChild(im);
    ic.appendChild(qhEl("b", "", QH_KIM[g.kim].nom)); ic.appendChild(qhEl("p", "", g.m));
    var bo = qhEl("button", "qh-k", g.b), yo = qhEl("button", "qh-kk", "Keyinroq"); bo.type = yo.type = "button";
    bo.onclick = g.fn; yo.onclick = qhGapYop;
    q.appendChild(bo); q.appendChild(yo); ic.appendChild(q); d.appendChild(ic); document.body.appendChild(d);
    qhGapEl = d; d.setAttribute("data-joy", joy); d.setAttribute("role", "status");
    qhTugma();
  }
  function qhGapYop() { if (!qhGapEl) { return; } var d = qhGapEl; qhGapEl = null; d.classList.add("ket"); setTimeout(function () { if (d.parentNode) { d.parentNode.removeChild(d); } }, 220); qhTugma(); }

  // Suzuvchi tugma: qaysi sahifa ochiqligiga qarab ko'rinadi va yuzi almashadi
  function qhTugma() {
    var t = $("qh-t"), joy = qhTop(), kim = QH_JOY[joy], box = $("pl-box");
    if (qhGapEl && qhGapEl.getAttribute("data-joy") !== joy) { qhGapYop(); return; }
    if (joy === "scr-pleyer" && box && !box.classList.contains("bosh")) { kim = ""; }      // film boshlangan
    var kor = !!kim && !qhGapEl && !qhBand();
    t.classList.toggle("hidden", !kor);
    if (kim && t.getAttribute("data-kim") !== kim) { t.setAttribute("data-kim", kim); t.querySelector("img").src = qhRasm(kim, "yuz"); t.setAttribute("aria-label", QH_KIM[kim].nom + "dan so'rash"); }
  }
  (function () {
    var oxir = "";
    setInterval(function () {
      var j = qhTop();
      qhTugma();
      if (j !== oxir) { oxir = j; clearTimeout(qhGapT); qhGapT = 0; }
      if (!qhGapT && (j === "scr-hub" || j === "scr-cat")) { qhGapT = setTimeout(function () { qhGap(); qhGapT = 0; }, 2200); }
    }, 350);
  })();
