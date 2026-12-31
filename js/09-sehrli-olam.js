/* 9¾ Sehrli olam: xat, Diagon xiyoboni, Gringotts, platforma, xarita
   Ilova kodi bir necha faylga bo'lingan; hammasi BIR umumiy maydonda ishlaydi
   va index.html dagi TARTIBDA yuklanadi. Yuklanish paytida keyingi fayldagi
   narsani chaqirmang - tekshiruv: tools/tartib.js */
"use strict";
  // ---------------------------------------------------------------- SEHRLI OLAM (A)
  // 9¾ ortidagi bosh sahifa: profil, kubok, bo'limlar. Xarita (WORLD_MAPS) keyinroq
  // ikkinchi ko'rinish bo'lib qaytadi, hozircha 9¾ shu yerga olib keladi.
  // Qasr belgisi: Streamline Ultimate "amusement-park-castle-bold" (CC BY 4.0, streamlinehq.com) - egasi tanladi
  // Kutubxona belgisi: Solar "video-library-bold" (CC BY 4.0) - egasi tanladi (2026-10-04, 8-variant)
  var KITOB_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><g fill="currentColor"><path d="M8.50989 2.00001H15.49C15.7225 1.99995 15.9007 1.99991 16.0565 2.01515C17.1643 2.12352 18.0711 2.78958 18.4556 3.68678H5.54428C5.92879 2.78958 6.83555 2.12352 7.94337 2.01515C8.09917 1.99991 8.27741 1.99995 8.50989 2.00001Z"/><path d="M6.31052 4.72312C4.91989 4.72312 3.77963 5.56287 3.3991 6.67691C3.39117 6.70013 3.38356 6.72348 3.37629 6.74693C3.77444 6.62636 4.18881 6.54759 4.60827 6.49382C5.68865 6.35531 7.05399 6.35538 8.64002 6.35547H15.5321C17.1181 6.35538 18.4835 6.35531 19.5639 6.49382C19.9833 6.54759 20.3977 6.62636 20.7958 6.74693C20.7886 6.72348 20.781 6.70013 20.773 6.67691C20.3925 5.56287 19.2522 4.72312 17.8616 4.72312H6.31052Z"/><path fill-rule="evenodd" d="M15.3276 7.54204H8.67239C5.29758 7.54204 3.61017 7.54204 2.66232 8.52887C1.71447 9.5157 1.93748 11.0403 2.38351 14.0896L2.80648 16.9811C3.15626 19.3724 3.33115 20.568 4.22834 21.284C5.12553 22 6.4488 22 9.09534 22H14.9046C17.5512 22 18.8745 22 19.7717 21.284C20.6689 20.568 20.8437 19.3724 21.1935 16.9811L21.6165 14.0896C22.0625 11.0404 22.2855 9.51569 21.3377 8.52887C20.3898 7.54204 18.7024 7.54204 15.3276 7.54204ZM14.5812 15.7942C15.1396 15.4481 15.1396 14.5519 14.5812 14.2058L11.2096 12.1156C10.6669 11.7792 10 12.2171 10 12.9099V17.0901C10 17.7829 10.6669 18.2208 11.2096 17.8844L14.5812 15.7942Z" clip-rule="evenodd"/></g></svg>';
  var QASR_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.89 23.19A7.6 7.6 0 0 1 22 18.5a.5.5 0 0 0-.5-.5h-19a.5.5 0 0 0-.5.5a7.6 7.6 0 0 1-1.89 4.69a.51.51 0 0 0-.06.53a.5.5 0 0 0 .45.28h9a.5.5 0 0 0 .5-.5V22a2 2 0 0 1 4 0v1.5a.5.5 0 0 0 .5.5h9a.5.5 0 0 0 .45-.28a.51.51 0 0 0-.06-.53M2.5 16.5h19a.5.5 0 0 0 .5-.5v-4.39a1 1 0 0 0-.09-.41l-1.57-3.55a1 1 0 0 1-.09-.41v-.53a.5.5 0 0 1 .24-.43L22 5.4a1 1 0 0 0-.14-1.78l-2-.82a.76.76 0 0 0-.7.08a.74.74 0 0 0-.33.62v3.74a1 1 0 0 1-.09.41l-1.65 3.55a1 1 0 0 0-.09.41V14a.5.5 0 0 1-.5.5H16a.5.5 0 0 1-.5-.5V9.65a1 1 0 0 0-.17-.55l-2.41-3.62a1 1 0 0 1-.17-.56V4a.5.5 0 0 1 .25-.47l1.46-.88a1 1 0 0 0-.15-1.78l-2-.82a.76.76 0 0 0-.7.08a.74.74 0 0 0-.33.62v4.17a1 1 0 0 1-.17.56L8.67 9.1a1 1 0 0 0-.17.55V14a.5.5 0 0 1-.5.5h-.5A.5.5 0 0 1 7 14v-2.39a1 1 0 0 0-.09-.41L5.34 7.65a1 1 0 0 1-.09-.41v-.53a.5.5 0 0 1 .24-.43L7 5.4a1 1 0 0 0-.14-1.78l-2-.82a.76.76 0 0 0-.7.08a.74.74 0 0 0-.33.62v3.74a1 1 0 0 1-.09.41L2.09 11.2a1 1 0 0 0-.09.41V16a.5.5 0 0 0 .5.5m9.5-6a1 1 0 1 1-1 1a1 1 0 0 1 1-1"/></svg>';
  var HUB_TX = {
    // Bo'lim nomi "Xogvarts" (egasi, 2026-10-04): tugma qasrga olib kiradi, "9¾ / Sehrli olam" emas.
    kick: { uz: "Sehr maktabi", ru: "Школа магии", en: "School of magic" },      // qisqa: bir qatorga sig'sin
    title: { uz: "Xogvarts", ru: "Хогвартс", en: "Hogwarts" },
    pts: { uz: "ball", ru: "очков", en: "points" },
    g0: { uz: "Hozir ochiq", ru: "Уже открыто", en: "Open now" },
    g1: { uz: "O'qish", ru: "Учёба", en: "Study" },
    g2: { uz: "Xonalar", ru: "Комнаты", en: "Rooms" },
    g3: { uz: "Maydon", ru: "Арена", en: "Arena" },
    bellN: { uz: "Bugun %d ta", ru: "Сегодня: %d", en: "%d today" },
    bellOk: { uz: "Bugun bajarildi", ru: "На сегодня всё", en: "Done for today" },
    rekS: { uz: "Kim uzoqqa boradi", ru: "Кто пройдёт дальше", en: "Who goes furthest" },
    issiq: { uz: "Issiqxona", ru: "Теплица", en: "Greenhouse" },
    issiqS: { uz: "O'simliklar", ru: "Растения", en: "Plants" },
    chatS: { uz: "Suhbat", ru: "Общение", en: "Chat" },
    duel: { uz: "Duel", ru: "Дуэль", en: "Duel" },
    duelS: { uz: "Afsunlar jangi", ru: "Битва заклинаний", en: "Battle of spells" },
    darsP: { uz: "%a / %b dars", ru: "Уроков: %a / %b", en: "%a / %b lessons" },
    bellP: { uz: "Bugun %a / %b", ru: "Сегодня: %a / %b", en: "%a / %b today" },
    rekP: { uz: "%a / %b fanda", ru: "Предметов: %a / %b", en: "%a / %b subjects" },
    qoriqP: { uz: "%a / %b maxluq", ru: "Существ: %a / %b", en: "%a / %b creatures" },
    issiqP: { uz: "%a / %b o'simlik", ru: "Растений: %a / %b", en: "%a / %b plants" },
    chatP: { uz: "%a ta yangi xabar", ru: "Новых сообщений: %a", en: "%a new messages" },
    chatP0: { uz: "Yangi xabar yo'q", ru: "Новых сообщений нет", en: "No new messages" },
    duelV: { uz: "Yakshanba, 22:00", ru: "Воскресенье, 22:00", en: "Sunday, 22:00" },
    chessV: { uz: "Chorshanba, 22:00", ru: "Среда, 22:00", en: "Wednesday, 22:00" },
    vik: { uz: "Viktorina", ru: "Викторина", en: "Quiz" },
    vikS: { uz: "Juma, 22:00", ru: "Пятница, 22:00", en: "Friday, 22:00" },
    tosh: { uz: "Toshchalar", ru: "Плюй-камни", en: "Gobstones" },
    toshS: { uz: "Seshanba, 22:00", ru: "Вторник, 22:00", en: "Tuesday, 22:00" },
    mjang: { uz: "Maxluqlar jangi", ru: "Битва существ", en: "Creature Battle" },
    mjangS: { uz: "Shanba, 22:00", ru: "Суббота, 22:00", en: "Saturday, 22:00" },
    dokon: { uz: "Do'kon", ru: "Лавка", en: "Shop" },
    dokonS: { uz: "Jihoz va damlamalar", ru: "Снаряжение и зелья", en: "Gear and potions" },
    dokonG: { uz: "%a galleon", ru: "%a галл.", en: "%a Galleons" },
    poyga: { uz: "Poyga", ru: "Гонка", en: "Race" },
    poygaS: { uz: "Dushanba, 22:00", ru: "Понедельник, 22:00", en: "Monday, 22:00" },
    sq: { uz: "Shokolad qurbaqa", ru: "Шоколадная лягушка", en: "Chocolate Frog" },
    cup: { uz: "Kubok", ru: "Кубок школы", en: "House Cup" },
    kursda: { uz: "%d-kursda ochiladi", ru: "Откроется на %d-м курсе", en: "Unlocks in year %d" },
    chess: { uz: "Shaxmat", ru: "Шахматы", en: "Chess" },
    chessS: { uz: "Jonli raqib bilan", ru: "С живым соперником", en: "Play a live rival" },
    chessR: { uz: "Reyting %d", ru: "Рейтинг %d", en: "Rating %d" },
    refs: { uz: "Do'stlar", ru: "Друзья", en: "Friends" },
    refsS: { uz: "Taklif reytingi", ru: "Рейтинг приглашений", en: "Invite ranking" },
    // Kubok ostidagi bir gap: o'rin, farq va o'z hissasi (%u fakultet, %o o'rin, %f farq, %k keyingisi)
    cup1: { uz: "%u birinchi, %f ball oldinda", ru: "%u впереди на %f очк.", en: "%u leads by %f points" },
    cupN: { uz: "%u %o-o'rinda, birinchiga %f ball yetmaydi", ru: "%u: %o-е место, до первого %f очк.", en: "%u is in place %o, %f points behind the leader" },
    cupT: { uz: "%u birinchi o'rinni bo'lishmoqda", ru: "%u делит первое место", en: "%u is tied for the lead" },
    cupMen: { uz: "Siz bu hafta %d ball qo'shdingiz", ru: "Ваш вклад за неделю: %d очк.", en: "You added %d points this week" },
    cupMen0: { uz: "Siz bu hafta hali ball qo'shmadingiz", ru: "На этой неделе у вас ещё нет очков", en: "You have not added points this week yet" },
    bg: { uz: "Bugungi ishlar", ru: "Дела на сегодня", en: "To do today" },
    bgOk: { uz: "Hammasi bajarildi", ru: "Всё сделано", en: "All done" },
    bgN: { uz: "%a / %b bajarildi", ru: "Готово: %a / %b", en: "%a / %b done" },
    bgBell: { uz: "%d ta fan kutmoqda, g'olibga +%p ball", ru: "Ждут предметы: %d, победителю +%p очк.", en: "%d subjects waiting, the winner gets +%p" },
    bgBell0: { uz: "Bugun hammasida qatnashdingiz", ru: "Сегодня вы участвовали во всех", en: "You entered them all today" },
    bgIssiq: { uz: "%d ta o'simlik suv kutmoqda", ru: "Ждут полива: %d", en: "%d plants need water" },
    bgIssiq0: { uz: "Hamma o'simlik sug'orilgan", ru: "Все растения политы", en: "All plants are watered" },
    bgQoriq: { uz: "%d ta maxluq och", ru: "Голодны: %d", en: "%d creatures are hungry" },
    bgQoriq0: { uz: "Hamma maxluq to'q", ru: "Все существа сыты", en: "All creatures are fed" },
    bugunS: { uz: "Bugun, %s", ru: "Сегодня, %s", en: "Today, %s" },
    mine: { uz: "Bu hafta siz: %d ball", ru: "Ваши очки за неделю: %d", en: "Your points this week: %d" },
    dailyT: { uz: "Kunlik savol", ru: "Вопрос дня", en: "Daily question" },
    dailyNew: { uz: "Bugungi savol · +10 ball", ru: "Сегодняшний вопрос · +10", en: "Today's question · +10" },
    dailyDone: { uz: "Bugun bajarildi", ru: "На сегодня готово", en: "Done for today" },
    dailyWait: { uz: "Bugungi savolga javob bergansiz. Ertaga yangisi bo'ladi.",
                 ru: "Вы уже ответили на сегодняшний вопрос. Завтра будет новый.",
                 en: "You've answered today's question. A new one comes tomorrow." },
    wandT: { uz: "Tayoqcha", ru: "Волшебная палочка", en: "Wand" },
    wandNone: { uz: "Olivander do'koni: tayoqcha sizni tanlaydi",
                ru: "Лавка Олливандера: палочка выбирает волшебника",
                en: "Ollivanders: the wand chooses the wizard" },
    chessNone: { uz: "Botlar va do'stlar bilan jang", ru: "Бои с ботами и друзьями", en: "Battle bots and friends" },
    rating: { uz: "Reyting %d", ru: "Рейтинг %d", en: "Rating %d" }
  };

  var HUB_ICONS = {
    tasks: "M7 3.5h8l3.5 3.5v13.5h-11.5z M15 3.5v3.5h3.5 M10 11h5.5 M10 14.5h5.5 M10 18h3",
    chat: "M4 5.5h16v10.5H10l-6 4z M8 9.5h8 M8 12.5h5",
    bell: "M7.5 4h9v5a4.5 4.5 0 0 1-9 0z M7.5 5.5H4.5V7a3 3 0 0 0 3 3 M16.5 5.5h3V7a3 3 0 0 1-3 3 M12 13.5V17 M8.5 20h7 M9.5 17h5",
    chess: "M12 3.8a2.4 2.4 0 1 1 0 4.8a2.4 2.4 0 1 1 0-4.8z M9.6 10.8h4.8 M10.4 10.8l-.9 5.6h5l-.9-5.6 M7.3 20.3h9.4l-1.1-3.9H8.4z",
    rek: "M5.5 21V3.5 M5.5 4.5h12l-2.6 3.8 2.6 3.8h-12 M3.5 21h4",
    qoriq: "M12 12.8c-2.6 0-4.6 2-4.6 4.3 0 1.3 1 2.4 2.4 2.4h4.4c1.4 0 2.4-1.1 2.4-2.4 0-2.3-2-4.3-4.6-4.3z M6.2 8.2a1.5 2 0 1 0 .01 0 M10 4.4a1.5 2 0 1 0 .01 0 M14 4.4a1.5 2 0 1 0 .01 0 M17.8 8.2a1.5 2 0 1 0 .01 0",
    refs: "M9 5.5a3 3 0 1 1 0 6a3 3 0 1 1 0-6z M3.5 19.5c0-3.1 2.5-5.5 5.5-5.5s5.5 2.4 5.5 5.5 M15.8 6.2a2.6 2.6 0 1 1 0 5.2 M17 14.2c2.3.5 3.8 2.6 3.8 5",
    wand: "M15 4V2 M15 16v-2 M8 9h2 M20 9h2 M17.8 11.8L19 13 M15 9h.01 M17.8 6.2L19 5 M3 21l9-9 M12.2 6.2L11 5"
  };


  function hubSvg(d) {
    if (!d) { return ""; }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" ' +
           'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"></path></svg>';
  }

  function hubVisible() {
    var el = $("scr-hub");
    return !!el && !el.classList.contains("hidden");
  }

  /* KATTA ZALDAGI QUM SOAT: pastki shishada fakultet rangidagi toshlar, balandligi - ball ulushi (0..1). SVG, rasm yuklanmaydi.
     jon: true - toshlar bir marta pastdan ko'tariladi (birinchi chizishda va kubok marosimida). */
  var hubSoatN = 0, hubSoatJon = false;
  function hubSoat(uy, ulush, jon) {
    var h = HOUSES[uy] || HOUSES.none, id = "qs" + (++hubSoatN), hi = h.hi || h.accent;
    var y = 108 - Math.round(44 * Math.max(.1, Math.min(1, ulush))), n = "http://www.w3.org/2000/svg";
    var tosh = function (x, yy, c, r) { return '<path fill="' + c + '" d="M' + (x - r) + " " + yy + "l" + r * .5 + " " + -r * .8 + "h" + r + "l" + r * .5 + " " + r * .8 + "l" + -r + " " + r + 'z"/><path fill="#fff" opacity=".22" d="M' + (x - r) + " " + yy + "l" + r * .5 + " " + -r * .8 + "h" + r * .5 + "l" + -r * .3 + " " + r * .8 + 'z"/>'; };
    var usti = "";
    [[18, 2], [25, -1], [31, -3], [38, -4], [45, -2], [52, 1], [57, 3]].forEach(function (q, i) { usti += tosh(q[0], y + q[1], [h.accent, hi, h.accent2][i % 3], 4.4); });
    return '<svg class="qsoat' + (jon ? " jon" : "") + '" viewBox="0 0 72 124" xmlns="' + n + '" aria-hidden="true"><defs><clipPath id="' + id + 'c"><path d="M17 13C17 30 31 34 34 43v4C27 55 12 58 12 82v22q0 5 5 5h38q5 0 5-5V82C60 58 45 55 38 47v-4C41 34 55 30 55 13z"/></clipPath>' +
      '<pattern id="' + id + 'p" width="14" height="13" patternUnits="userSpaceOnUse"><rect width="14" height="13" fill="' + h.accent2 + '"/>' + tosh(4, 4, h.accent, 4.2) + tosh(11, 6, hi, 3.6) + tosh(5, 11, h.accent2, 3.8) + tosh(12, 12.5, h.accent, 3.4) + "</pattern></defs>" +
      '<path d="M17 13C17 30 31 34 34 43v4C27 55 12 58 12 82v22q0 5 5 5h38q5 0 5-5V82C60 58 45 55 38 47v-4C41 34 55 30 55 13z" fill="rgba(16,21,32,.72)" stroke="rgba(214,226,244,.5)" stroke-width="1.2"/>' +
      '<g clip-path="url(#' + id + 'c)"><rect x="14" y="27" width="44" height="17" fill="url(#' + id + 'p)" opacity=".75"/><g class="qsoat-t"><rect x="8" y="' + (y + 2) + '" width="56" height="' + (110 - y) + '" fill="url(#' + id + 'p)"/>' + usti + "</g></g>" +
      '<path d="M17 66C14 72 14.500 78 14.500 86v14" fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" opacity=".4"/><path d="M21 17c1 6 4 10 7 13" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" opacity=".35"/>' +
      '<path d="M7 11h2.500v98H7zM62.500 11H65v98h-2.500z" fill="#8f6d38"/><path d="M6 3h60a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM5 109h62a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2zM2 116h68v3a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="#b78d4b"/><path d="M6 3h60v2.500H6zM5 109h62v2H5z" fill="#ecd097" opacity=".8"/></svg>';
  }

  // Bo'limga o'tish: "Ortga" bosilganda shu sahifaga qaytadi.
  function hubGo(fn) {
    return function () {
      worldFrom = "hub";
      $("scr-hub").classList.add("hidden");
      fn();
    };
  }

  // Bir ochilishda bir necha javob ketma-ket keladi: har biri alohida emas, hammasi bitta chizishda (kataklar qayta-qayta yasalmasin,
  // barmoq bosgan katak almashib qolmasin). Ochilishdagi birinchi chizish va drApply darhol chizadi.
  var hubSoyaT = null;
  function hubSoya() {
    clearTimeout(hubSoyaT);
    hubSoyaT = setTimeout(function () { if (hubVisible()) { renderHub(); } }, 120);
  }

  // Ketilgan joy: sahifadagi oxirgi bosish paytidagi holat; qaytganda bosh sahifa o'sha yerdan davom etadi (openHub), kutubxonadan kirganda - tepadan
  var hubY = 0, hubYk = false;
  function renderHub() {
    if (!hubYk) { hubYk = true; $("scr-hub").addEventListener("click", function () { hubY = window.pageYOffset; }, true); }
    var t = T[lang];
    var c = cupT();
    var me = cupMe();
    var hid = me.house || house || "none";
    var hh = HOUSES[hid] || HOUSES.none;
    var root = $("scr-hub");
    root.style.setProperty("--hub-rgb", hh.rgb);
    root.style.setProperty("--hub-accent", hh.accent);

    $("hub-back").innerHTML = KITOB_SVG;
    $("hub-gear").innerHTML = worldIcon("gear");
    try { pmRender(); } catch (e) {}       // sozlama o'rnida profil tugmasi (galleon bilan)
    try { patPaint(); patLoad(); } catch (e) {}   // Patronus testi taklifi (saralangan, hali olmagan bo'lsa)
    try { drLoad(true); } catch (e) {}            // darslar holati (bosh sahifadagi karta soni)
    try { sqLoad(); } catch (e) {}                // Shokolad qurbaqa kartasi: faqat chizadi (so'rov openHub da, bir ochilishga bitta)
    $("hub-kick").textContent = HUB_TX.kick[lang];
    $("hub-title").textContent = HUB_TX.title[lang];

    // Profil kartasi
    var u = tgUser();
    $("hub-name").textContent = u ? (u.first_name || fullName(u)) : t.guest;
    // Do'st taklifi darajasi ("Maggl" va h.k.) bu yerda ko'rsatilmaydi - u faqat Do'stlar sahifasida
    // (fakultet yonida izohsiz turib chalg'itardi). O'rniga galleon qoldig'i.
    $("hub-house").textContent = hid === "none" ? t.houseNote : cupHouseName(hid);
    var gal = 0;
    try { gal = pmGal(); } catch (e) {}
    if (gal > 0) {
      var gl = document.createElement("span");
      gl.className = "hub-gal";
      gl.innerHTML = "<i></i>";
      gl.appendChild(document.createTextNode(String(gal)));
      $("hub-house").appendChild(gl);
    }
    paintCrest($("hub-crest"), hid, hh.crest);
    $("hub-pts").textContent = String(me.points || 0);
    $("hub-pts-l").textContent = HUB_TX.pts[lang];

    // Fakultetsiz: avval saralanish
    var sort = $("hub-sort");
    if (hid === "none") {
      sort.classList.remove("hidden");
      paintHatSmall($("hub-sort-mark"));
      $("hub-sort-t").textContent = t.cardTitle;
      $("hub-sort-s").textContent = t.cardSub;
    } else {
      sort.classList.add("hidden");
    }

    var kn = hid === "none" ? 4 : kursN();
    kursChizilgan = kn;
    root.classList.remove("k1", "k2", "k3", "k4", "k5", "k6", "k7");
    root.classList.add("k" + kn);
    try { kySq(); } catch (e) {}          // 2-kurs yo'riqnomasi paytida qurbaqa kartasi yashirin (js/09-yoriqnoma.js)
    try { hubJadval(JD_ON && hid !== "none" && kn >= 4); } catch (e) {}

    // Kubok: to'rtta qum soati
    var cup = $("hub-cup");
    if (!cupData || kn < 2) {
      cup.classList.add("hidden");
    } else {
      cup.classList.remove("hidden");
      $("hub-cup-t").textContent = t.cupTitle;
      $("hub-cup-time").textContent = cupTimer(t);
      var list = cupSorted();
      var top = 0;
      list.forEach(function (row) { if ((row.total_points || 0) > top) { top = row.total_points || 0; } });
      var scale = Math.max(top, SCALE_FLOOR);
      var tubes = $("hub-tubes");
      tubes.innerHTML = "";
      list.forEach(function (row) {
        var cell = drEl("span", "hub-tube" + (row.house === hid ? " mine" : ""));
        cell.innerHTML = hubSoat(row.house, (row.total_points || 0) / scale, !hubSoatJon);
        cell.appendChild(drEl("b", "", String(row.total_points || 0)));
        cell.appendChild(drEl("small", "", cupHouseName(row.house)));
        tubes.appendChild(cell);
      });
      hubSoatJon = true;
      // Bir gap: fakultet o'rni va farqi, ostida o'quvchining haftalik hissasi
      var mine = $("hub-mine");
      if (!mine) { mine = drEl("span", "hub-mine"); mine.id = "hub-mine"; cup.appendChild(mine); }
      mine.innerHTML = "";
      var orin = -1;
      list.forEach(function (r, i) { if (r.house === hid) { orin = i; } });
      if (orin >= 0) {
        var bosh = list[0].total_points || 0, farq = orin === 0 ? bosh - ((list[1] && list[1].total_points) || 0) : bosh - (list[orin].total_points || 0);
        mine.appendChild(drEl("b", "", HUB_TX[farq <= 0 ? "cupT" : orin === 0 ? "cup1" : "cupN"][lang].replace("%u", cupHouseName(hid)).replace("%o", orin + 1).replace("%f", farq)));
      }
      mine.appendChild(drEl("span", "", me.points ? HUB_TX.cupMen[lang].replace("%d", me.points) : HUB_TX.cupMen0[lang]));
      mine.classList.toggle("hidden", hid === "none");
    }
    try { hubBugun(kn, hid); } catch (e) {}

    // Bo'limlar (egasi, 2026-10-09): uch guruh - O'qish / Xonalar / Maydon; har katak «qasr darchasi»
    // (tepasi ravoqli sahna rasmi, img/hub/<kalit>.webp). Dumaloq nishon ko'rinishi ISHLATILMAYDI.
    var grid = $("hub-grid");
    grid.innerHTML = "";
    var chatN = worldChatN();
    var refsN = (refsData && refsData.me && refsData.me.refs) || 0;
    var dx = drX(), HT = function (k) { return HUB_TX[k][lang]; };
    /* KATAK OSTIDAGI YOZUV - BITTA TIZIM (egasi, 2026-10-11: «hammasida turlicha, bitta tizimga keltirish kerak»):
       «O'qish» va «Xonalar» - o'quvchining HOLATI «N / M nima» ko'rinishida (chatda - yangi xabarlar soni);
       «Maydon» - turnir KUNI VA SOATI. Shior va ta'riflar («Afsunlar jangi», «Suhbat»…) ishlatilmaydi. */
    var hs = { bellJ: 0, fanJ: 0, rekN: 0 };
    DR_FANLAR.forEach(function (f) {
      var st = f.on && drData && drData[f.id];
      if (!st) { return; }
      hs.fanJ++;
      if (st.contest) { hs.bellJ++; }
      if (st.rek > 0) { hs.rekN++; }
    });
    var guruhlar = [
      { t: HT("g1"), k: [
        { key: "dars", title: dx.tile, sub: drJami() ? HT("darsP").replace("%a", drJami()[0]).replace("%b", drJami()[1]) : "", go: drOpen },
        { key: "bell", kurs: 2, title: dx.blTile, sub: hs.bellJ ? HT("bellP").replace("%a", hs.bellJ - Math.max(0, drPending())).replace("%b", hs.bellJ) : "", badge: Math.max(0, drPending()), go: blHomeOpen },
        { key: "rek", kurs: 3, title: dx.rekSec, sub: hs.fanJ ? HT("rekP").replace("%a", hs.rekN).replace("%b", hs.fanJ) : "", go: rekHomeOpen }] },
      // Tartib (egasi, 2026-11-05): tepada Direktor xonasi, Do'kon, Umumiy xona; pastda Qo'riqxona va Issiqxona
      { t: HT("g2"), k: (function () { try { return goyTile(); } catch (e) { return []; } })().concat([
        { key: "dokon", kurs: 2, title: HT("dokon"), sub: dkGalleon() != null ? HT("dokonG").replace("%a", dkGalleon()) : HT("dokonS"), go: dkOpen },
        { key: "chat", title: c.chatT, sub: chatN > 0 ? HT("chatP").replace("%a", chatN > 99 ? "99+" : chatN) : HT("chatP0"), badge: chatN, go: openChat },
        { key: "qoriq", kurs: 3, title: dx.qrT, sub: HT("qoriqP").replace("%a", qrSoni()).replace("%b", 12), go: qrHubOpen },
        { key: "issiq", kurs: 3, title: HT("issiq"), sub: HT("issiqP").replace("%a", isSoni()).replace("%b", 12), badge: isKutmoqda(), go: isHubOpen }]) },
      { t: HT("g3"), k: [
        { key: "poyga", kurs: 4, title: HT("poyga"), sub: HT("poygaS"), go: pgOpen },
        { key: "tosh", kurs: 4, title: HT("tosh"), sub: HT("toshS"), go: gbOpen },
        { key: "chess", kurs: 4, title: HT("chess"), sub: HT("chessV"), go: openChessHub },
        { key: "vik", kurs: 4, title: HT("vik"), sub: HT("vikS"), go: vkOpen },
        { key: "mjang", kurs: 4, title: HT("mjang"), sub: HT("mjangS"), go: mjOpen },
        { key: "duel", kurs: 4, title: HT("duel"), sub: HT("duelV"), go: duOpen }] }
    ];
    hubKurs(grid, kn, hid);
    // Bugungi turnir eshigi ajralib turadi (jadval 4-kursdan)
    var yaqin = kn >= 4 ? jdRoyxat()[0] : null;
    if (yaqin && !(yaqin.ketmoqda || jdBugunmi(yaqin))) { yaqin = null; }
    var eshik = function (tile, cls) {
      var qulf = !!(tile.kurs && kn < tile.kurs), el = drEl("button", "hx" + (qulf ? " qulf" : "") + (cls ? " " + cls : ""));
      if (yaqin && yaqin.tb.k === tile.key) { el.className += " bugun"; tile.sub = HT("bugunS").replace("%s", jdSoat(yaqin.tb)); }
      el.type = "button";
      el.setAttribute("data-k", tile.key);
      var ph = drEl("span", "hx-ph");
      ph.style.backgroundImage = "url(" + IMG_DIR + (tile.key === "cup" ? "sahna/kubok.webp" : "hub/" + tile.key + ".webp" + (tile.key === "poyga" ? "?v=2" : "")) + ")";      // rasm almashgan - keshdagi eskisi chiqmasin
      if (tile.key === "cup") { ph.classList.add("im-kub"); }
      el.appendChild(ph);
      if (!qulf && tile.badge > 0) { el.appendChild(drEl("i", "", tile.badge > 99 ? "99+" : String(tile.badge))); }
      el.appendChild(drEl("b", "", tile.title));
      if (qulf) {      // hali ochilmagan: nima borligi ko'rinib turadi, qachon ochilishi guruh sarlavhasida va bosilganda
        var qt = HT("kursda").replace("%d", tile.kurs);
        el.setAttribute("aria-label", tile.title + ", " + qt); el.setAttribute("data-q", "1");
        el.onclick = function () { showToast(tile.title + ": " + qt); };
      } else {
        el.appendChild(drEl("small", "", (tile.sub || "").replace(/ \/ /g, "\u00a0/\u00a0")));
        el.onclick = tile.self ? tile.go : hubGo(tile.go);
      }
      return el;
    };
    var sarlavha = function (nom, ong) {
      var h = drEl("div", "hg-t" + (ong != null ? " hg-q" : ""));
      h.appendChild(drEl("span", "", nom));
      if (ong) { h.appendChild(drEl("small", "", ong)); }
      grid.appendChild(h);
    };
    var yopiq = {};
    if (kn < 2) { guruhlar = [{ t: HT("g0"), k: guruhlar.reduce(function (a, g) { return a.concat(g.k); }, []) }]; }      // 1-kursda ochig'i ikkita - bitta qatorda
    guruhlar.forEach(function (g) {
      var och = g.k.filter(function (tile) {
        if (!tile.open && hid === "none") { return false; }
        if (tile.kurs && kn < tile.kurs) { (yopiq[tile.kurs] = yopiq[tile.kurs] || []).push(tile); return false; }
        return true;
      });
      if (!och.length) { return; }
      // Ritm: 1 - butun en, 2 - ikkita keng, 3 - birinchisi kengroq, 4 - 2+2, 5 - 3+2, 6 - 3+3 (haftalik turnirlar: du, se, ch, ju, sh, ya)
      var qator = drEl("div", "hg3 hgn" + och.length);
      och.forEach(function (tile) { qator.appendChild(eshik(tile, och.length === 5 ? (qator.children.length < 3 ? "e2" : "e3") : "")); });
      sarlavha(g.t);
      grid.appendChild(qator);
    });
    /* Keyingi kurslarda ochiladiganlar: bosh sahifa qulflar devori bo'lib qolmasin. Navbatdagi kurs - eshiklar (xira, lekin rangli),
       undan keyingilari - bitta tasma. Har guruh tepasida «N-kursda ochiladi». */
    if (kn < 2 && hid !== "none") { yopiq[2] = (yopiq[2] || []).concat([{ key: "sq", kurs: 2, title: HT("sq") }, { key: "cup", kurs: 2, title: HT("cup") }]); }
    Object.keys(yopiq).sort().forEach(function (k, i) {
      var r = yopiq[k];
      sarlavha(HT("kursda").replace("%d", k), "");
      if (i === 0 && r.length <= 4) {
        var q = drEl("div", "hg3 hgq");
        r.forEach(function (tile) { q.appendChild(eshik(tile)); });
        grid.appendChild(q);
        return;
      }
      var f = drEl("button", "hx-f"), fr = drEl("span", "hx-fr");
      f.type = "button";
      r.forEach(function (tile) { var x1 = drEl("i", ""); x1.style.backgroundImage = "url(" + IMG_DIR + "hub/" + tile.key + ".webp" + (tile.key === "poyga" ? "?v=2" : "") + ")"; fr.appendChild(x1); });
      f.appendChild(fr);
      f.appendChild(drEl("b", "", r.map(function (tile) { return tile.title; }).join(", ")));
      f.onclick = function () { showToast(HT("kursda").replace("%d", k)); };
      grid.appendChild(f);
    });

    // «Do'stlar» - kataklar ostida alohida qator (2026-10-11: «Maydon»dagi o'rnini Viktorina oldi); saralanmaganlarga ham ko'rinadi
    var dq = document.createElement("button");
    dq.type = "button";
    dq.className = "hub-row hub-dost";
    dq.innerHTML = '<span class="hub-row-tx"><b></b><span></span></span>' + (refsN > 0 ? '<i class="hub-dost-n"></i>' : "");
    dq.querySelector("b").textContent = HT("refs");
    dq.querySelector(".hub-row-tx span").textContent = HT("refsS");
    if (refsN > 0) { dq.querySelector(".hub-dost-n").textContent = refsN > 99 ? "99+" : String(refsN); }
    dq.onclick = hubGo(openRefs);
    grid.appendChild(dq);

    // Jonli tasma (so'nggi saralanishlar) endi shu sahifaning pastida - ilgari kubok sahifasida edi
    try { renderFeed(); } catch (e) {}

    // Tayoqcha
    $("hub-wand-ic").innerHTML = hubSvg(HUB_ICONS.wand);
    $("hub-wand-t").textContent = HUB_TX.wandT[lang];
    $("hub-wand-s").textContent = wand ? wandLabel(wand, lang) : HUB_TX.wandNone[lang];
  }

  /* KURS KARTASI (kataklar tepasida, 1-3-kursda): hozirgi kurs, keyingisigacha nima qilish kerak va unda nima ochiladi.
     Kurs oshgan bo'lsa (kursKutmoqda) - tabrik oynasi. 4-kursda karta yo'q. */
  var KURS_TX = {
    uz: { kurs: function (n) { return n + "-kurs"; }, qisqa: function (k, a, b) { return k + "-kursgacha: " + a + " / " + b + " fan tayyor"; }, k: "Xogvartsdagi yo'lingiz", vazifa: function (k, n) { return k + "-kursga o'tish uchun har bir fandan " + n + " tadan dars o'ting"; }, tayyor: function (a, b) { return a + " / " + b + " fan tayyor"; }, bell: "Bitta bellashuvda qatnashing",
          gacha: function (n) { return n + "-kursgacha"; }, ochiladi: "ochiladi", davom: function (f, n) { return f + ": " + n + "-darsni boshlash"; }, bDars: "Darslarga o'tish", bBell: "Bellashuvga o'tish",
          och: { 2: "Bellashuv, Shokolad qurbaqa va Xogvarts kubogi", 3: "Rekordlar, Qo'riqxona, Issiqxona va Patronus", 4: "Maydon — Poyga, Toshchalar, Shaxmat, Viktorina, Duel — Jadval va Do'stlar" },
          vz6: function (n) { return "6-kursga o'tish uchun haftalik turnirlarda " + n + " marta g'alaba qozoning"; }, vz6i: "Turnir to'ridagi har yutilgan uchrashuv yoki poyga va viktorinada 1-o'rin", gal: function (a, b) { return a + " / " + b + " g'alaba"; }, vz7: "7-kursga o'tish uchun hamma darslarni tugating", ochN: "yangi nishon", nish: "Yangi nishon:",
          tabrik: function (n) { return "Siz " + n + "-kursga o'tdingiz!"; }, tabrikS: "Yangi xonalar ochildi:", ok: "Davom etish",
          sh3: "3-kursga o'tish uchun uchta shartni bajaring", s1: function (n) { return "Har bir fandan " + n + " tadan dars"; }, s2: "Shokolad qurbaqadan bitta karta oching", s3: "To'qqiz fanning har birida bellashuvda qatnashing",
          sFan: function (a, b) { return a + " / " + b + " fan"; }, bQurb: "Shokolad qurbaqaga o'tish" },
    ru: { kurs: function (n) { return n + "-й курс"; }, qisqa: function (k, a, b) { return "До " + k + "-го курса готово предметов: " + a + " / " + b; }, k: "Ваш путь в Хогвартсе", vazifa: function (k, n) { return "Чтобы перейти на " + k + "-й курс, пройдите по " + n + " урока по каждому предмету"; }, tayyor: function (a, b) { return "Готово: " + a + " / " + b; }, bell: "Поучаствуйте в одном состязании",
          gacha: function (n) { return "До " + n + "-го курса"; }, ochiladi: "откроется", davom: function (f, n) { return f + ": начать урок " + n; }, bDars: "К урокам", bBell: "К состязаниям",
          och: { 2: "Состязания, Шоколадная лягушка и Кубок школы", 3: "Рекорды, Питомник, Теплица и Патронус", 4: "Арена — Дуэль, Шахматы, Викторина — Расписание и Друзья" },
          vz6: function (n) { return "Чтобы перейти на 6-й курс, победите в недельных турнирах: " + n + " раза"; }, vz6i: "Каждая выигранная встреча в сетке или 1-е место в гонке и викторине", gal: function (a, b) { return "Побед: " + a + " / " + b; }, vz7: "Чтобы перейти на 7-й курс, завершите все уроки", ochN: "новый значок", nish: "Новый значок:",
          tabrik: function (n) { return "Вы перешли на " + n + "-й курс!"; }, tabrikS: "Открылись новые комнаты:", ok: "Продолжить",
          sh3: "Чтобы перейти на 3-й курс, выполните три условия", s1: function (n) { return "По " + n + " уроков по каждому предмету"; }, s2: "Откройте одну карточку Шоколадной лягушки", s3: "Поучаствуйте в состязании по каждому из девяти предметов",
          sFan: function (a, b) { return a + " / " + b + " предм."; }, bQurb: "К Шоколадной лягушке" },
    en: { kurs: function (n) { return "Year " + n; }, qisqa: function (k, a, b) { return "Until year " + k + ": " + a + " / " + b + " subjects done"; }, k: "Your path at Hogwarts", vazifa: function (k, n) { return "To reach year " + k + ", pass " + n + " lessons in every subject"; }, tayyor: function (a, b) { return a + " / " + b + " subjects done"; }, bell: "Take part in one contest",
          gacha: function (n) { return "Until year " + n; }, ochiladi: "unlocks", davom: function (f, n) { return f + ": start lesson " + n; }, bDars: "Go to lessons", bBell: "Go to contests",
          och: { 2: "Contests, the Chocolate Frog and the House Cup", 3: "Records, the Menagerie, the Greenhouse and the Patronus", 4: "The Arena — Duel, Chess, Quiz — the Schedule and Friends" },
          vz6: function (n) { return "To reach year 6, win " + n + " times in weekly tournaments"; }, vz6i: "Each match won in a bracket, or 1st place in the race or quiz", gal: function (a, b) { return a + " / " + b + " wins"; }, vz7: "To reach year 7, finish every lesson", ochN: "a new badge", nish: "New badge:",
          tabrik: function (n) { return "You are now in year " + n + "!"; }, tabrikS: "New rooms have opened:", ok: "Continue",
          sh3: "To reach year 3, meet three conditions", s1: function (n) { return n + " lessons in every subject"; }, s2: "Open one Chocolate Frog card", s3: "Enter the contest in each of the nine subjects",
          sFan: function (a, b) { return a + " / " + b + " subjects"; }, bQurb: "Go to the Chocolate Frog" }
  };
  /* BUGUNGI ISHLAR (2-kursdan): kunda bir marta qilinadigan narsalar bitta ro'yxatda - Shokolad qurbaqa (#hub-sq, sqCard chizadi),
     bellashuvlar, issiqxona, qo'riqxona. Hammasi oldindan yuklangan ma'lumotdan: bu yerda SO'ROV YUBORILMAYDI (halqa xavfi). */
  function hubIsh(o) {
    var r = drEl("button", "bg-r" + (o.ok ? " ok" : "")), im = drEl("span", "bg-im"), tx = drEl("span", "bg-tx");
    r.type = "button";
    r.setAttribute("data-ish", o.k);
    im.style.backgroundImage = "url(" + IMG_DIR + { bell: "kubok/kubok-shaffof", issiq: "issiq/mandragora-2", qoriq: "qoriq/gippo-2" }[o.k] + ".webp)";
    if (o.ok) { im.innerHTML = '<i>' + SQ_CHECK + "</i>"; }
    r.appendChild(im);
    tx.appendChild(drEl("b", "", o.t));
    tx.appendChild(drEl("small", "", o.s));
    r.appendChild(tx);
    r.appendChild(hubNuqta(o.a, o.b));
    r.onclick = hubGo(o.fn);
    return r;
  }
  // Halqa: qanchasi bajarilgan, ichida - nechta qolgani
  function hubNuqta(a, b) {
    var q = drEl("span", "bg-n"), u = 94.25 * (b ? a / b : 0);
    q.innerHTML = '<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"/><circle class="t" cx="18" cy="18" r="15" stroke-dasharray="' + u.toFixed(1) + ' 95"/></svg>';
    q.appendChild(drEl("b", "", String(b - a)));
    q.setAttribute("aria-label", a + " / " + b);
    return q;
  }
  function hubOchlar() {
    var n = 0;
    try { ((qrData && qrData.list) || []).forEach(function (m) { if (m.got && !m.today) { n++; } }); } catch (e) {}
    return n;
  }
  function hubBugun(kn, hid) {
    var box = $("hub-bugun"), HT = function (k) { return HUB_TX[k][lang]; };
    if (!box) { return; }
    var kor = hid !== "none" && kn >= 2;
    box.classList.toggle("hidden", !kor);
    if (!kor) { return; }
    var list = $("hub-bg-l"), ish = [], p = drPending(), jami = 0, mukofot = 15;
    [].slice.call(list.querySelectorAll(".bg-r:not(#hub-sq),.dr-btn")).forEach(function (e) { list.removeChild(e); });
    DR_FANLAR.forEach(function (f) { var st = f.on && drData && drData[f.id]; if (st && st.contest) { jami++; if (st.contest.prizes && st.contest.prizes.top) { mukofot = st.contest.prizes.top[0]; } } });
    if (jami) { ish.push({ k: "bell", t: drX().blTile, ok: p <= 0, s: p > 0 ? HT("bgBell").replace("%d", p).replace("%p", mukofot) : HT("bgBell0"), a: jami - Math.max(0, p), b: jami, fn: blHomeOpen }); }
    else if (!drData && drAloqa) {
      var qy = drEl("button", "dr-btn ikkinchi", { uz: "Aloqa yo'q. Qayta urinish", ru: "Нет связи. Повторить", en: "No connection. Try again" }[lang]);
      qy.type = "button"; qy.onclick = drQayta; list.appendChild(qy);
    }
    else if (!drData) { list.appendChild(drEl("span", "bg-r bg-kut")); }      // hali yuklanmagan: joyini egallab turadi
    if (kn >= 3) {
      var o = isSoni(), suv = isKutmoqda(), q = qrSoni(), och = hubOchlar();
      if (o) { ish.push({ k: "issiq", t: HT("issiq"), ok: !suv, s: suv ? HT("bgIssiq").replace("%d", suv) : HT("bgIssiq0"), a: o - suv, b: o, fn: isHubOpen }); }
      if (q) { ish.push({ k: "qoriq", t: drX().qrT, ok: !och, s: och ? HT("bgQoriq").replace("%d", och) : HT("bgQoriq0"), a: q - och, b: q, fn: qrHubOpen }); }
    }
    ish.sort(function (a, b) { return (a.ok ? 1 : 0) - (b.ok ? 1 : 0); }).forEach(function (x) { list.appendChild(hubIsh(x)); });
    hubBugunSon();
  }
  // Sarlavha yonidagi hisob (qurbaqa javobi kechroq keladi - sqCard ham chaqiradi)
  function hubBugunSon() {
    var list = $("hub-bg-l");
    if (!list) { return; }
    var yop = $("scr-hub").classList.contains("sq-yop");      // 2-kurs yo'riqnomasigacha qurbaqa qatori yashirin (kySq)
    var r = [].filter.call(list.querySelectorAll(".bg-r:not(.bg-kut)"), function (e) { return !e.classList.contains("hidden") && !(yop && e.id === "hub-sq"); }), n = r.filter(function (e) { return e.classList.contains("ok") || e.classList.contains("done"); }).length;
    $("hub-bg-t").textContent = HUB_TX.bg[lang];
    $("hub-bg-n").textContent = !r.length ? "" : n === r.length ? HUB_TX.bgOk[lang] : HUB_TX.bgN[lang].replace("%a", n).replace("%b", r.length);
  }

  /* Kurs kartasi: hozirgi kurs, yetti pog'onali yo'l, keyingisiga nima qolgani, to'qqiz fan va ANIQ keyingi qadam tugmasi.
     1-3-kursda to'liq ochiq (yo'riqnoma ham shu yerni ko'rsatadi); 4-kursdan ixcham - sarlavhasi bosilsa ochiladi. */
  var KURS_OCH = "hp_kurs_och";
  function kursOchiq() { try { return window.localStorage.getItem(KURS_OCH) === "1"; } catch (e) { return false; } }
  function hubKurs(grid, kn, hid) {
    var eski = $("hub-kurs"), x = KURS_TX[lang] || KURS_TX.uz;
    if (eski) { eski.parentNode.removeChild(eski); }
    if (kursKutmoqda && hid !== "none") { var yangi = kursKutmoqda; kursKutmoqda = 0; setTimeout(function () { kursTabrik(yangi); }, 350); }
    if (hid === "none" || kn >= 7) { return; }
    // Kurs sharti faqat DARSLAR, HAR FANDAN (egasi, 2026-10-11): 2-kursga 3 tadan, 3-kursga 9 tadan, 4-kursga 15 tadan. fanN - shartni bajargan fanlar soni.
    var k = drKurs || { fans: 9, fan2: 0, fan3: 0, fan4: 0, need2: 3, need3: 9, need4: 15 }, keyin = kn + 1, har = k["need" + keyin] || [0, 0, 3, 9, 15, 24][keyin] || 24;
    var kerak = k.fans || 9, bor = Math.min(k["fan" + keyin] || 0, kerak), uch = kn === 2, gal6 = kn === 5, hammasi = kn === 6, ixcham = kn >= 4, ochiq = !ixcham || kursOchiq();
    var galN = Math.min(k.galaba || 0, k.need6 || 3), qisqa = gal6 ? x.gal(galN, k.need6 || 3) : x.tayyor(bor, kerak);
    var card = drEl("div", "hub-kurs" + (ixcham ? " ixcham" : "") + (ochiq ? " ochiq" : ""));
    card.id = "hub-kurs";
    var tep = drEl(ixcham ? "button" : "div", "hub-kurs-t"), chap = drEl("span", "hub-kurs-n");
    chap.appendChild(drEl("b", "", x.kurs(kn)));
    chap.appendChild(drEl("small", "", ixcham ? gal6 ? x.gacha(keyin) + ": " + qisqa : x.qisqa(keyin, bor, kerak) : x.k));
    tep.appendChild(chap);
    if (ixcham) {
      tep.type = "button";
      tep.setAttribute("aria-expanded", ochiq ? "true" : "false");
      tep.appendChild(drEl("i", "ochgich"));
      tep.onclick = function () { try { window.localStorage.setItem(KURS_OCH, kursOchiq() ? "0" : "1"); } catch (e) {} hubKurs(grid, kn, hid); };
    }
    var boshi = drEl("div", "hub-kurs-b");      // kurs nomi va yo'l chizig'i birga: yo'riqnoma shu yerni yoritadi
    boshi.appendChild(tep);
    card.appendChild(boshi);
    var pog = drEl("span", "hub-kurs-p");
    [1, 2, 3, 4, 5, 6, 7].forEach(function (i) { pog.appendChild(drEl("i", i < kn ? "on" : i === kn ? "on hoz" : "")); });
    boshi.appendChild(pog);
    grid.parentNode.insertBefore(card, grid);
    if (!ochiq) { return; }
    // Nima qilish kerakligi ANIQ yoziladi va to'qqiz fan alohida ko'rsatiladi (egasi, 2026-10-11: «tushunarli bo'lmay qolibdi»)
    var qat = drEl("div", "hub-kurs-q");
    qat.appendChild(drEl("b", "", gal6 ? x.vz6(k.need6 || 3) : hammasi ? x.vz7 : uch ? x.sh3 : x.vazifa(keyin, har)));
    if (gal6) { qat.appendChild(drEl("span", "", x.vz6i)); }
    else if (!uch && !ixcham) { qat.appendChild(drEl("span", "", qisqa)); }
    card.appendChild(qat);
    /* 3-kurs sharti (egasi, 2026-10-11): darslar + bitta Shokolad qurbaqa kartasi + to'qqiz fanning har birida bellashuv.
       Har shart alohida qator: raqam, matn, holat; bajarilgani yashil. Sonlar serverdan (hpdars.kurs: qurb, bellf). */
    var shart = function (i, matn, holat, ok, fn) {
      var r = drEl(fn ? "button" : "div", "hub-kurs-s" + (ok ? " ok" : ""));
      if (fn) { r.type = "button"; r.onclick = hubGo(fn); }
      var bl = drEl("i", "", ok ? null : String(i));
      if (ok) { bl.innerHTML = SQ_CHECK; }
      r.appendChild(bl);
      r.appendChild(drEl("span", "", matn));
      r.appendChild(drEl("em", "", holat));
      card.appendChild(r);
    };
    var qurb = k.qurb || 0, needq = k.needq || 1, bellf = Math.min(k.bellf || 0, kerak), darsOk = bor >= kerak, navbat = null;
    if (uch) { shart(1, x.s1(har), x.sFan(bor, kerak), darsOk, null); }
    var fq = drEl("div", "hub-kurs-f");
    DR_FANLAR.forEach(function (f) {
      var fd = (drData && drData[f.id]) || {}, fHar = hammasi ? (fd.total || 36) : har, lv = Math.min(fHar, fd.level || 0), ok = lv >= fHar;
      var fb = drEl("button", "hub-kurs-fb" + (ok ? " ok" : "")), fi = document.createElement("img"), fs = drEl("span", "");
      fb.type = "button";
      fb.style.setProperty("--ul", String(lv / fHar));
      fi.src = IMG_DIR + "dars/" + f.id + ".webp"; fi.alt = "";
      fb.appendChild(fi);
      if (ok) { fs.innerHTML = SQ_CHECK; } else { fs.appendChild(drEl("small", "", lv + " / " + fHar)); fs.appendChild(drEl("u", "")); }
      fb.appendChild(fs);
      fb.setAttribute("aria-label", (f.nom[lang] || f.nom.uz) + ": " + lv + " / " + fHar);
      fb.onclick = hubGo(function () { fanOpen(f.id); });
      fq.appendChild(fb);
      // keyingi qadam: eng ko'p yurilgan tugallanmagan fan; hech biri boshlanmagan bo'lsa - Afsunlar (yo'riqnomadagidek)
      var og = lv / fHar + (f.id === "afsun" ? .001 : 0);
      if (!ok && drData && f.on && (!navbat || og > navbat.og)) { navbat = { og: og, id: f.id, nom: f.nom[lang] || f.nom.uz, n: (fd.level || 0) + 1 }; }
    });
    if (!gal6) { card.appendChild(fq); }
    if (uch) {
      shart(2, x.s2, Math.min(qurb, needq) + " / " + needq, qurb >= needq, sqOpen);
      shart(3, x.s3, x.sFan(bellf, kerak), bellf >= kerak, function () { blHomeOpen("bell"); });
    }
    if (!ixcham) { card.appendChild(drEl("p", "", HUB_TX.kursda[lang].replace("%d", keyin) + ": " + (x.och[keyin] || x.ochN))); }
    // asosiy tugma - birinchi bajarilmagan shartga olib boradi va aynan nimani ochishini aytadi
    var bq = uch && darsOk && qurb < needq, bb = uch && darsOk && qurb >= needq && bellf < kerak;
    var b = drEl("button", "dr-btn" + (ixcham ? " ikkinchi" : ""), bq ? x.bQurb : bb ? x.bBell : navbat ? x.davom(navbat.nom, navbat.n) : x.bDars);
    b.type = "button";
    b.onclick = hubGo(bq ? sqOpen : bb ? function () { blHomeOpen("bell"); } : navbat ? function () { fanOpen(navbat.id); fanLevel(navbat.id, navbat.n); } : drOpen);      // dars darhol ochiladi, «ortga» - fan sahifasiga
    if (!gal6) { card.appendChild(b); }
  }
  /* KURS TABRIGI (egasi, 2026-10-11: «vizual jihatdan yaxshilash»): yonib turgan kurs muhri, to'rt pog'onali yo'l
     (o'tilganlari belgili), Professor Makgonagall tabrigi, ochilgan xonalar rasmlari va keyingi maqsad. Rang - fakultet urg'usi. */
  var KURS_TB = {
    uz: { kick: "Xogvarts · yangi kurs", muhr: "kurs", mg: "Professor Makgonagall",
          gap: { 2: "Tabriklayman! Birinchi kursni sharaf bilan tugatdingiz. Endi fakultetingiz uchun bellashish vaqti.",
                 3: "Ajoyib! Endi rekord qo'yasiz, maxluq va o'simliklaringizni o'zingiz parvarish qilasiz.",
                 4: "Barakalla! Maydon sizni kutmoqda: duel, shaxmat va viktorina.",
                 5: "Beshinchi kurs! Har bir fanda ancha yo'l bosdingiz. Endi mahoratingizni turnirlarda ko'rsating.",
                 6: "Oltinchi kurs — turnirlarda o'zingizni ko'rsatdingiz. Endi faqat bitta narsa qoldi: hamma darslarni tugatish.",
                 7: "Yettinchi kurs! Hamma darslarni tugatdingiz. Xogvarts siz bilan faxrlanadi." },
          xona: { bell: "Bellashuv", sq: "Shokolad qurbaqa", cup: "Xogvarts kubogi", rek: "Rekordlar", qoriq: "Qo'riqxona", issiq: "Issiqxona", duel: "Duel", chess: "Shaxmat", vik: "Viktorina" },
          qosh: { 3: "va Patronus", 4: "va Hafta jadvali, Do'stlar" } },
    ru: { kick: "Хогвартс · новый курс", muhr: "курс", mg: "Профессор Макгонагалл",
          gap: { 2: "Поздравляю! Первый курс пройден с честью. Теперь пора состязаться за свой факультет.",
                 3: "Превосходно! Теперь вы ставите рекорды и сами ухаживаете за существами и растениями.",
                 4: "Браво! Арена ждёт вас: дуэль, шахматы и викторина.",
                 5: "Пятый курс! Вы далеко продвинулись в каждом предмете. Теперь покажите мастерство на турнирах.",
                 6: "Шестой курс — вы проявили себя на турнирах. Осталось одно: завершить все уроки.",
                 7: "Седьмой курс! Вы завершили все уроки. Хогвартс гордится вами." },
          xona: { bell: "Состязания", sq: "Шоколадная лягушка", cup: "Кубок школы", rek: "Рекорды", qoriq: "Питомник", issiq: "Теплица", duel: "Дуэль", chess: "Шахматы", vik: "Викторина" },
          qosh: { 3: "и Патронус", 4: "и Расписание недели, Друзья" } },
    en: { kick: "Hogwarts · new year", muhr: "year", mg: "Professor McGonagall",
          gap: { 2: "Congratulations! You finished your first year with honour. Now it is time to compete for your house.",
                 3: "Splendid! Now you set records and look after your own creatures and plants.",
                 4: "Well done! The Arena awaits: duels, chess and the quiz.",
                 5: "Fifth year! You have come far in every subject. Now show your skill in the tournaments.",
                 6: "Sixth year — you have proved yourself in the tournaments. One thing is left: finish every lesson.",
                 7: "Seventh year! You have finished every lesson. Hogwarts is proud of you." },
          xona: { bell: "Contests", sq: "Chocolate Frog", cup: "House Cup", rek: "Records", qoriq: "Menagerie", issiq: "Greenhouse", duel: "Duel", chess: "Chess", vik: "Quiz" },
          qosh: { 3: "and the Patronus", 4: "and the Weekly schedule, Friends" } }
  };
  var KURS_XONA = { 2: ["bell", "sq", "cup"], 3: ["rek", "qoriq", "issiq"], 4: ["duel", "chess", "vik"] };
  function kursTabrik(n) {
    var x = KURS_TX[lang] || KURS_TX.uz, t = KURS_TB[lang] || KURS_TB.uz, eski = $("du-info"), i;
    if (eski) { eski.parentNode.removeChild(eski); }
    var orqa = document.createElement("div"), oyna = document.createElement("div");
    // tabrik yopilgach - yangi ochilgan narsalar bo'yicha yo'riqnoma (yqKurs, js/09-yoriqnoma.js)
    // 5-7-kurslar bo'lim ochmaydi: yo'riqnoma ham, yashirish ham yo'q
    var yop = function () { if (orqa.parentNode) { orqa.parentNode.removeChild(orqa); if (n <= 4) { try { kyTabrikYopildi(n); } catch (e) {} } else { setTimeout(nshFresh, 900); } } };
    if (n <= 4) { try { kyTabrikOchildi(n); } catch (e) {} }
    orqa.className = "du-info kurs-tb";
    orqa.id = "du-info";
    orqa.setAttribute("role", "dialog");
    orqa.setAttribute("aria-modal", "true");
    oyna.className = "ktb";
    var uy = "g", ich = drEl("div", "ktb-i");
    try { uy = (validHouse(cupMe().house || house) || "gryffindor").charAt(0); } catch (e) {}
    // Katta zaldagi bayram sahnasi, ustida kurs raqami
    var tepa = drEl("div", "ktb-s");
    tepa.style.backgroundImage = "url(img/yol/tik/gz-" + (/[gsrh]/.test(uy) ? uy : "g") + ".webp)";
    oyna.appendChild(tepa);
    ich.appendChild(drEl("b", "ktb-t", x.tabrik(n)));
    var yol = drEl("div", "ktb-yol");
    for (i = 1; i <= 7; i++) { yol.appendChild(drEl("i", i < n ? "on" : i === n ? "on hoz" : "", i === n ? String(n) : "")); }
    ich.appendChild(yol);
    // Makgonagall tabrigi
    var mg = drEl("div", "ktb-mg"), mim = document.createElement("img"), mt = drEl("div", "ktb-mg-t");
    mim.alt = ""; mim.src = IMG_DIR + "makgonagall/zor.webp";
    mg.appendChild(mim);
    mt.appendChild(drEl("small", "", t.mg));
    mt.appendChild(drEl("p", "", t.gap[n] || ""));
    mg.appendChild(mt);
    ich.appendChild(mg);
    // Ochilgan xonalar: eshik tavaqalari birin-ketin ochiladi (5-7-kursda xona yo'q - eshik ortida yangi nishon)
    ich.appendChild(drEl("b", "ktb-k", n >= 5 ? x.nish : x.tabrikS));
    var xs = drEl("div", "ktb-xona" + (n >= 5 ? " bitta" : ""));
    (n >= 5 ? ["nishon"] : KURS_XONA[n] || []).forEach(function (k) {
      var c = drEl("span", "ktb-x " + k), r = drEl("span", "ktb-x-r"), im = drEl("span", "ktb-im");
      im.style.backgroundImage = "url(" + (k === "nishon" ? IMG_DIR + "nishon/kurs_" + n + ".webp" : k === "cup" ? IMG_DIR + "sahna/kubok.webp" : IMG_DIR + "hub/" + k + ".webp") + ")";
      if (k === "cup") { im.classList.add("im-kub"); }
      r.appendChild(im); r.appendChild(drEl("i", "ch")); r.appendChild(drEl("i", "on"));
      c.appendChild(r);
      if (t.xona[k]) { c.appendChild(drEl("b", "", t.xona[k])); }
      xs.appendChild(c);
    });
    ich.appendChild(xs);
    if (t.qosh[n]) { ich.appendChild(drEl("small", "ktb-qosh", t.qosh[n])); }
    oyna.appendChild(ich);
    // «Keyingi maqsad» bloki yo'q (egasi, 2026-10-11: «ma'lumot ko'payib ketgan») - u bosh sahifadagi kurs kartasida bor
    var past = drEl("div", "ktb-p"), bt = drEl("button", "dr-btn", x.ok);
    bt.type = "button";
    bt.onclick = yop;
    past.appendChild(bt);
    oyna.appendChild(past);
    orqa.appendChild(oyna);
    document.body.appendChild(orqa);
    try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("success"); } } catch (e) {} tovush("kurs");
  }

  function openHub() {
    if (!hasHouse()) { jrHome(); return; }
    // Shokolad qurbaqa topshirig'idan qaytish: "ortga" topshiriqlar ro'yxatiga olib boradi (egasi, 2026-10-05)
    try { if (sqBack()) { return; } } catch (e) {}
    try { if (drBack()) { return; } } catch (e) {}      // darsdan (kunlik savol) qaytish - darslar ro'yxatiga
    try { if (blHomeBack()) { return; } } catch (e) {}  // shaxmatdan qaytish - «Bellashuv» bo'limiga
    stopSortTimer();
    ["scr-cat", "scr-world", "scr-train", "scr-prof", "scr-detail", "scr-lang", "scr-cup", "scr-cup-hist", "scr-house",
     "scr-tasks", "scr-quiz", "scr-chat", "scr-refs", "scr-hall-full", "scr-feed-full",
     "scr-chess-hub", "scr-chess-stats", "scr-dars", "scr-afsun", "scr-iksir", "scr-bell", "scr-blh", "scr-fan", "scr-tarix", "scr-himoya", "scr-uchish", "scr-maxluq", "scr-qoriq", "scr-issiq", "scr-duel", "scr-vik", "scr-poyga", "scr-dokon", "scr-gazeta", "scr-tosh", "scr-mjang", "scr-xarid", "scr-astro", "scr-osimlik", "scr-trans", "scr-qob", "scr-rek"].forEach(function (id) {
      var el = $(id);
      if (el) { el.classList.add("hidden"); }
    });
    $("hub-set").classList.add("hidden");
    $("scr-hub").classList.remove("hidden");
    jdKun = null;
    try { window.scrollTo(0, 0); } catch (e) {}
    try { dkLoad(function () { if (hubVisible()) { var el = document.querySelector('#hub-grid .hx[data-k="dokon"] small'); if (el && dkGalleon() != null && !el.getAttribute("data-q")) { el.textContent = HUB_TX.dokonG[lang].replace("%a", dkGalleon()); } } }); } catch (e) {}      // do'kon: jihozlar holati (daqiqada bir), bosh sahifani qayta chizmaydi
    try { sqLoad(true); } catch (e) {}      // Shokolad qurbaqa holati (har ochilganda yangilanadi - kunlik savol serverda ko'rinadi)
    try { goyHub(); } catch (e) {}          // Direktor xonasi katagi (ko'rinishi o'zgarsagina qayta chizadi)
    try { snLoad(); } catch (e) {}          // so'rovnoma kartasi (daqiqada bir martadan ko'p so'ramaydi, bosh sahifani qayta chizmaydi)
    try { qrLoad(hubSoya); } catch (e) {}   // Qo'riqxona katagidagi son (5 daqiqada bir marta so'raydi)
    try { isLoad(hubSoya); } catch (e) {}   // Issiqxona: sug'orilmaganlar soni (5 daqiqada bir)
    renderHub();
    if (hubY) { try { window.scrollTo(0, hubY); } catch (e) {} hubY = 0; }

    // Sonlar va reyting fonda yangilanadi
    fetchCup(hubSoya);          // shu bitta chizish kubok bilan birga kelgan boshqa sonlarni ham (tasma, darslar) yangilaydi
    var refsN = function () { return (refsData && refsData.me && refsData.me.refs) || 0; }, eskiN = refsN();
    fetchRefsKesh(function () { if (refsN() !== eskiN) { hubSoya(); } });
    try { chatRefreshCounts(); } catch (e) {}
    setTimeout(function () { try { yqBosh(); } catch (e) {} }, 800);     // tugallanmagan bosh sahifa yo'riqnomasi (09-yoriqnoma.js)
    setTimeout(function () { try { yqKursDavom(); } catch (e) {} }, KY_KUT);
    setTimeout(function () { try { kbmAvto(); } catch (e) {} }, 2600);     // hafta yopilgach - kubok marosimi (bir marta)
  }

  function leaveHub() {
    $("scr-hub").classList.add("hidden");
    hubY = 0;
    $("hub-set").classList.add("hidden");
    $("scr-cat").classList.remove("hidden");
    renderCatalog();
  }

  /* HAFTA JADVALI (egasi, 2026-10-11: «qaysi kuni qanday eventlar o'tkazilishi haqida ma'lumot bo'lishi kerak»).
     Haftalik tadbirlar qat'iy kun va soatda (Toshkent): yangi tadbir qo'shilsa JD_TADBIR ga qator yoziladi.
     kun: 0 = dushanba … 6 = yakshanba; d - davomiyligi (daqiqa): shu vaqt ichida «HOZIR» deb ko'rinadi. */
  var JD_ON = true;          // egasi namunani tasdiqladi (2026-10-11)
  /* Ko'rinishi (2026-12-31): tepada tanlangan kunning tadbiri rasmi bilan (odatda - eng yaqini), ostida bugundan boshlab yetti kun
     (bosilsa o'sha kunning tadbiri chiqadi), «Butun hafta» bosilsa to'liq ro'yxat ochiladi/yig'iladi (hp_jd_ochiq).
     Rasm burchagidagi tugma kartani BITTA QATORGA yig'adi (egasi, 2026-10-11: «yig'ish imkoni»; hp_jd_yopiq, shu qurilmada eslanadi).
     yoz - shu yerning o'zidan yozilish so'rovi, olgan - turnir sahifasi ochilgan bo'lsa undagi oxirgi holat (ortiqcha so'rov YO'Q). */
  var JD_KEY = "hp_jd_ochiq", JD_YIQ = "hp_jd_yopiq";
  function jdYiq() { try { return window.localStorage.getItem(JD_YIQ) === "1"; } catch (e) { return false; } }
  function jdYiqQoy(v) { try { window.localStorage.setItem(JD_YIQ, v ? "1" : "0"); } catch (e) {} hubJadval(true); }
  function jdOchiq() { try { return window.localStorage.getItem(JD_KEY) === "1"; } catch (e) { return false; } }
  var JD_TADBIR = [
    { k: "poyga", kun: 0, s: 22, m: 0, d: 10, rgb: "120,170,240", dan: "2026-10-12T22:00:00+05:00", go: function () { pgOpen(); }, yoz: function (b, cb) { pgPost(b, cb); }, olgan: function () { return pgData; } },
    { k: "tosh", kun: 1, s: 22, m: 0, d: 40, rgb: "183,150,230", dan: "2026-10-20T22:00:00+05:00", go: function () { gbOpen(); }, yoz: function (b, cb) { gbPost(b, cb); }, olgan: function () { return gbData; } },
    { k: "chess", kun: 2, s: 22, m: 0, d: 60, rgb: "183,132,209", go: function () { openChessHub(); }, yoz: function (b, cb) { shtPost(b, cb); }, olgan: function () { return shtData; } },
    { k: "vik", kun: 4, s: 22, m: 0, d: 15, rgb: "126,200,160", go: function () { vkOpen(); }, yoz: function (b, cb) { vkPost(b, cb); }, olgan: function () { return vkData; } },
    { k: "mjang", kun: 5, s: 22, m: 0, d: 40, rgb: "239,150,90", dan: "2026-10-24T22:00:00+05:00", go: function () { mjOpen(); }, yoz: function (b, cb) { mjPost(b, cb); }, olgan: function () { return mjData; } },
    { k: "duel", kun: 6, s: 22, m: 0, d: 45, rgb: "224,128,112", go: function () { duOpen(); }, yoz: function (b, cb) { duPost(b, cb); }, olgan: function () { return duData; } },
    { k: "kubok", kun: 6, s: 23, m: 59, d: 1, rgb: "243,213,143", go: function () { openCup(); } }
  ];
  var JD_TX = {
    uz: { t: "Jadval", s: "shu hafta", butun: "Butun hafta", yig: "Yig'ish", bitta: "Jadvalni yig'ish", och: "Jadvalni ochish", kiraman: "Qatnashaman", yozildi: "Siz yozilgansiz", kir: "Kirish", ketdi: "Hozir ketmoqda", ertaga: "Ertaga", bug: "Bugun", keyin: "%s qoldi", eslat: "Yozildingiz. Boshlanishidan 10 daqiqa oldin boyo'g'li eslatadi.", yopiq: "Yozilish yopilgan", xato: "Aloqa uzildi. Yana bir bor bosing.",
          bosh: "Bu kuni turnir yo'q", boshS: "To'qqiz fan bellashuvi har kuni yarim tungacha ochiq", boshB: "Bellashuvlar", kubS: "Shu paytda haftaning eng ko'p ballli fakulteti kubokni oladi", kun: ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"], toliq: ["Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba", "Yakshanba"],
          chess: "Shaxmat turniri", tosh: "Toshchalar turniri", mjang: "Maxluqlar jangi", poyga: "Supurgi poygasi", vik: "Viktorina «Oxirgi sehrgar»", duel: "Duel turniri", kubok: "Kubok hafta yakuni", bugun: "BUGUN", hozir: "HOZIR", qoldi: "qoldi",
          kunQ: "kun", soatQ: "soat", daqQ: "daqiqa", har: "Har kuni", harS: "9 ta bellashuv (yarim tungacha) · Shokolad qurbaqa" },
    ru: { t: "Расписание", s: "эта неделя", butun: "Вся неделя", yig: "Свернуть", bitta: "Свернуть расписание", och: "Развернуть расписание", kiraman: "Участвую", yozildi: "Вы записаны", kir: "Войти", ketdi: "Идёт сейчас", ertaga: "Завтра", bug: "Сегодня", keyin: "Через %s", eslat: "Вы записаны. Сова напомнит за 10 минут до начала.", yopiq: "Запись закрыта", xato: "Нет связи. Нажмите ещё раз.",
          bosh: "В этот день турнира нет", boshS: "Состязания по девяти предметам открыты каждый день до полуночи", boshB: "Состязания", kubS: "В этот момент кубок получает факультет с наибольшим числом очков", kun: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"], toliq: ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"],
          chess: "Шахматный турнир", tosh: "Турнир по плюй-камням", mjang: "Битва существ", poyga: "Гонка на мётлах", vik: "Викторина «Последний волшебник»", duel: "Дуэльный турнир", kubok: "Итоги недели кубка", bugun: "СЕГОДНЯ", hozir: "СЕЙЧАС", qoldi: "осталось",
          kunQ: "дн.", soatQ: "ч", daqQ: "мин", har: "Каждый день", harS: "9 состязаний (до полуночи) · Шоколадная лягушка" },
    en: { t: "Schedule", s: "this week", butun: "Whole week", yig: "Collapse", bitta: "Collapse the schedule", och: "Expand the schedule", kiraman: "I'm in", yozildi: "You're signed up", kir: "Enter", ketdi: "On now", ertaga: "Tomorrow", bug: "Today", keyin: "In %s", eslat: "You're signed up. The owl will remind you 10 minutes before it starts.", yopiq: "Sign-up is closed", xato: "No connection. Tap again.",
          bosh: "No tournament on this day", boshS: "Contests in all nine subjects are open daily until midnight", boshB: "Contests", kubS: "This is when the top-scoring house takes the Cup", kun: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"], toliq: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          chess: "Chess tournament", tosh: "Gobstones tournament", mjang: "Creature Battle", poyga: "Broom race", vik: "Quiz “The Last Wizard”", duel: "Duelling tournament", kubok: "House Cup week ends", bugun: "TODAY", hozir: "NOW", qoldi: "left",
          kunQ: "d", soatQ: "h", daqQ: "min", har: "Every day", harS: "9 contests (until midnight) · Chocolate Frog" }
  };
  // Toshkent vaqti (UTC+5): hafta kuni (0 = dushanba) va haftaning boshidan o'tgan daqiqalar
  function jdHozir() { var tk = new Date(Date.now() + 5 * 3600 * 1000), b = (tk.getUTCDay() + 6) % 7; return { kun: b, daq: b * 1440 + tk.getUTCHours() * 60 + tk.getUTCMinutes() }; }
  function jdIkki(n) { return ("0" + n).slice(-2); }
  function jdSoat(tb) { return jdIkki(tb.s) + ":" + jdIkki(tb.m); }
  // Tadbirlar - eng yaqini birinchi (shu haftada o'tib ketgani keyingi haftaga suriladi)
  function jdRoyxat() {
    var h = jdHozir().daq;
    return JD_TADBIR.map(function (tb) {
      var qol = tb.kun * 1440 + tb.s * 60 + tb.m - h, ketmoqda = qol <= 0 && qol > -tb.d;
      if (qol <= -tb.d) { qol += 7 * 1440; }
      // `dan` - tadbirning birinchi o'tkaziladigan payti: undan oldingi hafta(lar) tashlab ketiladi
      if (tb.dan) { var birinchi = Date.parse(tb.dan); while (Date.now() + qol * 60000 < birinchi - 60000) { qol += 7 * 1440; ketmoqda = false; } }
      return { tb: tb, qol: qol, ketmoqda: ketmoqda };
    }).sort(function (a, b) { return (a.ketmoqda ? -1 : a.qol) - (b.ketmoqda ? -1 : b.qol); });
  }
  function jdBugunmi(r) { return r.tb.kun === jdHozir().kun && r.qol < 1440; }
  function jdQoldi(x, qol) {
    return qol >= 1440 ? Math.floor(qol / 1440) + " " + x.kunQ + (qol % 1440 >= 60 ? " " + Math.floor(qol % 1440 / 60) + " " + x.soatQ : "")
      : qol >= 60 ? Math.floor(qol / 60) + " " + x.soatQ + (qol % 60 ? " " + (qol % 60) + " " + x.daqQ : "") : Math.max(1, qol) + " " + x.daqQ;
  }
  function jdQachon(x, r) {
    var farq = (r.tb.kun - jdHozir().kun + 7) % 7;
    return (jdBugunmi(r) || r.ketmoqda ? x.bug : farq === 1 && r.qol < 2880 ? x.ertaga : x.toliq[r.tb.kun]) + ", " + jdSoat(r.tb);
  }

  /* Yozilganlik: {k: turnir vaqti (soniya)}. Shu qurilmada eslanadi; turnir sahifasi ochilgan bo'lsa - o'shandagi oxirgi holat ustun. */
  var JD_YOZ = "hp_jd_yoz", jdKorgan = {}, jdBand = "", jdKun = null, jdTm = null;
  function jdYozlar() { try { return JSON.parse(window.localStorage.getItem(TK(JD_YOZ)) || "{}") || {}; } catch (e) { return {}; } }
  function jdYozQoy(k, ts) { var y = jdYozlar(); if (ts) { y[k] = ts; } else { delete y[k]; } try { window.localStorage.setItem(TK(JD_YOZ), JSON.stringify(y)); } catch (e) {} }
  function jdVaqt(r) { return Math.round(Date.now() / 1000 + r.qol * 60); }
  function jdYozilgan(r) {
    var tb = r.tb, d = null;
    try { d = tb.olgan && tb.olgan(); } catch (e) {}
    if (d && d.tour && jdKorgan[tb.k] !== d) { jdKorgan[tb.k] = d; jdYozQoy(tb.k, d.tour.joined ? d.tour.ts : 0); }
    return Math.abs((jdYozlar()[tb.k] || 0) - jdVaqt(r)) < 7200;
  }
  // Shu yerning o'zidan yozilish. Boshqa haftaga tushib qolsa yoki javob tushunarsiz bo'lsa - turnir sahifasi ochiladi
  function jdYozil(r) {
    var x = JD_TX[lang] || JD_TX.uz, tb = r.tb, eskirdi;
    if (jdBand) { return; }
    jdBand = tb.k;
    var tugat = function (matn, tur) { if (!jdBand) { return; } clearTimeout(eskirdi); jdBand = ""; if (matn) { showToast(matn, tur); } if (hubVisible()) { hubJadval(true); } };
    eskirdi = setTimeout(function () { tugat(x.xato, "err"); }, 12000);
    hubJadval(true);
    tb.yoz({ join: 1 }, function (res) {
      if (!jdBand) { return; }
      var t = res && res.tour;
      if (!t) { tugat(x.xato, "err"); return; }
      if (t.joined && Math.abs(t.ts - jdVaqt(r)) < 7200) {
        jdYozQoy(tb.k, t.ts);
        try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("success"); } } catch (e) {} tovush("qalam");
        tugat(x.eslat, "ok");
      } else if (t.open === false || res.join_ok === false) { tugat(x.yopiq, "err"); }
      else { tugat(""); if (hubVisible()) { tb.go(); } }
    });
  }

  function hubJadval(korsat) {
    var box = $("hub-jd"), x = JD_TX[lang] || JD_TX.uz;
    if (!box) { return; }
    try { snRender(); } catch (e) {}        // so'rovnoma kartasi (til yoki kurs o'zgarsa yangilanadi)
    box.classList.toggle("hidden", !korsat);
    box.innerHTML = "";
    clearInterval(jdTm);
    if (!korsat) { return; }
    box.classList.toggle("yiq", jdYiq());
    if (jdYiq()) {
      // Yig'ilgan: bitta qator - eng yaqin tadbir va vaqti (yarim daqiqada yangilanadi); bosilsa karta qaytadi
      var qt = drEl("button", "jd-q"), qi = drEl("span", "jd-ri"), qm = drEl("span", "jd-qm"), qb0 = drEl("b", ""), qs = drEl("small", "");
      var qyoz = function () {
        var y = jdRoyxat()[0];
        qi.style.backgroundImage = "url(" + IMG_DIR + (y.tb.k === "kubok" ? "sahna/kubok" : "hub/" + y.tb.k) + ".webp)";
        qi.classList.toggle("im-kub", y.tb.k === "kubok");
        qb0.textContent = x[y.tb.k];
        qs.textContent = y.ketmoqda ? x.ketdi : jdQachon(x, y);
        qt.setAttribute("aria-label", x.och + ". " + qb0.textContent + ", " + qs.textContent);
      };
      qt.type = "button";
      qt.setAttribute("aria-expanded", "false");
      qt.appendChild(qi); qm.appendChild(qb0); qm.appendChild(qs); qt.appendChild(qm); qt.appendChild(drEl("i", "ochgich"));
      qyoz();
      qt.onclick = function () { jdYiqQoy(false); };
      box.appendChild(qt);
      jdTm = setInterval(function () { if (hubVisible()) { qyoz(); } else { clearInterval(jdTm); } }, 30000);
      return;
    }
    var h = jdHozir(), royxat = jdRoyxat(), ochiq = jdOchiq(), turnir = royxat.filter(function (r) { return r.tb.k !== "kubok"; });
    // Kun bo'yicha: bugundan boshlab yetti kunda qaysi tadbir (o'tib ketgan bugungisi - keyingi haftaniki, bugun bo'sh ko'rinadi)
    var kunda = function (kun) { return turnir.filter(function (r) { return r.tb.kun === kun && (r.ketmoqda || r.qol < ((kun - h.kun + 7) % 7 + 1) * 1440); })[0] || null; };
    var tan = jdKun === null ? turnir[0] : kunda(jdKun), tanKun = jdKun === null ? turnir[0].tb.kun : jdKun;

    var bosh = drEl("div", "jd-b"), rasm = drEl("button", "jd-och"), mt = drEl("span", "jd-m"), amal = drEl("div", "jd-a");
    rasm.type = "button";
    rasm.style.backgroundImage = "url(" + IMG_DIR + "sahna/" + (tan ? tan.tb.k : "bell") + ".webp)";
    rasm.style.backgroundPosition = "center " + ({ mjang: "34%", poyga: "44%", vik: "74%" }[tan ? tan.tb.k : ""] || "62%");      // asosiy narsa yozuvdan yuqorida tursin
    if (tan) {
      var son = drEl("small", "", ""), yoz = function () { son.textContent = tan.ketmoqda ? x.ketdi : x.keyin.replace("%s", jdQoldi(x, tan.qol)); };
      mt.appendChild(drEl("span", "jd-v" + (tan.ketmoqda ? " hozir" : ""), jdQachon(x, tan)));
      mt.appendChild(drEl("b", "", x[tan.tb.k]));
      yoz();
      mt.appendChild(son);
      if (tanKun === 6) { var ky = drEl("small", "jd-kub"); ky.innerHTML = xnSvg(XN_YOL.kubok); ky.appendChild(drEl("span", "", "23:59, " + x.kubok)); mt.appendChild(ky); }      // yakshanba: hafta kubogi ham shu kuni
      rasm.onclick = hubGo(tan.tb.go);
      if (tan.ketmoqda || tan.qol <= 5) { var kb = drEl("button", "dr-btn", x.kir); kb.type = "button"; kb.onclick = hubGo(tan.tb.go); amal.appendChild(kb); }
      else if (jdYozilgan(tan)) { var yb = drEl("span", "jd-ok"); yb.innerHTML = SQ_CHECK; yb.appendChild(drEl("b", "", x.yozildi)); amal.appendChild(yb); }
      else {
        var qb = drEl("button", "dr-btn" + (jdBand === tan.tb.k ? " kutmoqda" : ""), x.kiraman);
        qb.type = "button"; qb.disabled = !!jdBand;
        qb.onclick = function () { jdYozil(tan); };
        amal.appendChild(qb);
      }
      // Qolgan vaqt yarim daqiqada bir yangilanadi (faqat matn); vaqti kelganda karta qayta chiziladi
      jdTm = setInterval(function () {
        if (!hubVisible()) { clearInterval(jdTm); return; }
        var y = jdRoyxat().filter(function (r) { return r.tb === tan.tb; })[0], eski = tan;
        tan = y;
        if (y.ketmoqda !== eski.ketmoqda || (y.qol <= 5) !== (eski.qol <= 5) || y.qol > eski.qol + 60) { hubJadval(true); } else { yoz(); }
      }, 30000);
    } else {
      mt.appendChild(drEl("span", "jd-v", tanKun === h.kun ? x.bug : x.toliq[tanKun]));
      mt.appendChild(drEl("b", "", x.bosh));
      mt.appendChild(drEl("small", "", x.boshS));
      rasm.onclick = hubGo(blHomeOpen);
      var bb = drEl("button", "dr-btn ikkinchi", x.boshB); bb.type = "button"; bb.onclick = hubGo(blHomeOpen); amal.appendChild(bb);
    }
    rasm.appendChild(mt);
    bosh.appendChild(rasm);
    bosh.appendChild(amal);
    var yiq = drEl("button", "jd-x");
    yiq.type = "button";
    yiq.setAttribute("aria-label", x.bitta);
    yiq.setAttribute("aria-expanded", "true");
    yiq.appendChild(drEl("i", "ochgich"));
    yiq.onclick = function () { jdYiqQoy(true); };
    bosh.appendChild(yiq);
    box.appendChild(bosh);

    var hafta = drEl("div", "hub-jd-w");
    [0, 1, 2, 3, 4, 5, 6].forEach(function (i) {
      var kun = (h.kun + i) % 7, r = kunda(kun), sana = new Date(Date.now() + 5 * 3600 * 1000 + i * 864e5).getUTCDate();
      var k = drEl("button", "hub-jd-d" + (i === 0 ? " bugun" : "") + (kun === tanKun ? " tan" : "") + (r ? jdYozilgan(r) ? " yoz" : " bor" : ""));
      k.type = "button";
      k.setAttribute("aria-label", x.toliq[kun] + (r ? ": " + x[r.tb.k] : "") + (kun === 6 ? ", " + x.kubok + " 23:59" : ""));
      k.setAttribute("aria-pressed", kun === tanKun ? "true" : "false");
      k.appendChild(drEl("small", "", x.kun[kun]));
      k.appendChild(drEl("b", "", String(sana)));
      var nq = drEl("i", "");
      if (r && jdYozilgan(r)) { nq.innerHTML = SQ_CHECK; }
      k.appendChild(nq);
      if (kun === 6) { var kq = drEl("u", "jd-kq"); kq.innerHTML = xnSvg(XN_YOL.kubok); k.appendChild(kq); }
      k.onclick = function () { jdKun = kun; hubJadval(true); };
      hafta.appendChild(k);
    });
    box.appendChild(hafta);

    if (ochiq) {
      royxat.forEach(function (r) {
        var q = drEl("button", "hub-jd-r" + (r.ketmoqda ? " hozir" : "")), im = drEl("span", "jd-ri"), tx = drEl("span", "hub-jd-m");
        q.type = "button";
        im.style.backgroundImage = "url(" + IMG_DIR + (r.tb.k === "kubok" ? "sahna/kubok" : "hub/" + r.tb.k) + ".webp)";
        im.classList.toggle("im-kub", r.tb.k === "kubok");
        q.appendChild(im);
        tx.appendChild(drEl("b", "", x[r.tb.k]));
        tx.appendChild(drEl("small", "", jdQachon(x, r)));
        q.appendChild(tx);
        q.appendChild(drEl("em", "", r.ketmoqda ? x.ketdi : jdQoldi(x, r.qol)));
        q.onclick = hubGo(r.tb.go);
        box.appendChild(q);
      });
      var har = drEl("p", "hub-jd-f");
      har.appendChild(drEl("b", "", x.har + ": "));
      har.appendChild(document.createTextNode(x.harS));
      box.appendChild(har);
    }
    var tug = drEl("button", "hub-jd-h", ochiq ? x.yig : x.butun);
    tug.type = "button";
    tug.setAttribute("aria-expanded", ochiq ? "true" : "false");
    tug.appendChild(drEl("i", "ochgich"));
    tug.onclick = function () { try { window.localStorage.setItem(JD_KEY, jdOchiq() ? "0" : "1"); } catch (e) {} hubJadval(true); };
    box.appendChild(tug);
  }

  function renderHubSettings() {
    var cur = readStart();
    $("hub-set-title").textContent = W_SET_TX.title[lang];
    $("hub-set-note").textContent = {
      uz: "Xogvarts tanlansa, ilovani ochganingizda to'g'ridan-to'g'ri shu yerga tushasiz.",
      ru: "Если выбрать Хогвартс, приложение будет открываться сразу здесь.",
      en: "Choose Hogwarts and the app will open straight here."
    }[lang];
    $("hub-set-close").textContent = W_SET_TX.close[lang];
    $("hub-set-lib").innerHTML = KITOB_SVG +
                                 "<span>" + W_SET_TX.lib[lang] + "</span>";
    $("hub-set-hub").innerHTML = QASR_SVG + "<span>" + HUB_TX.title[lang] + "</span>";
    $("hub-set-lib").className = cur === "lib" ? "on" : "";
    $("hub-set-pv").classList.toggle("hidden", !jrIsAdmin() || HP_TEST);      // sinov rejimida - pastdagi «Sinov o'quvchisi» bo'limi
    $("hub-pv-ic").innerHTML = hubSvg(AL_ICONS.letter);
    $("hub-pv-t").textContent = al("pvBtn");
    $("hub-pv-s").textContent = al("pvNote");
    $("hub-set-hub").className = cur === "world" ? "on" : "";
  }

  // ---------------------------------------------------------------- DIAGON XIYOBONI
  // Saralanmagan o'quvchi 9¾ dan to'g'ri Xogvartsga tushmaydi - asardagi yo'lni
  // bosib o'tadi: maktub -> g'isht devor -> Diagon xiyoboni (Olivander) ->
  // Kings Kross, 9¾ -> Xogvarts ekspressi -> Katta zal (saralanish) -> Xogvarts.
  var LETTER_KEY = TK("hp_letter"), TRAIN_KEY = TK("hp_train");
  var journey = null;        // "wand" | "house": savollar yo'l ichidan boshlangan
  var trTimer = null;
  // Ko'rish rejimi (adminlar): o'quvchi saralanmagandek ko'rinadi, hech narsa saqlanmaydi
  var jrPreview = false;
  var pv = { wand: null, letter: false, train: false };
  var jrAdminAsked = false;

  var AL_TX = {
    kick: { uz: "London", ru: "Лондон", en: "London" },
    title: { uz: "Diagon xiyoboni", ru: "Косой переулок", en: "Diagon Alley" },
    intro: { uz: "Maktubdagi ro'yxat bo'yicha yuring — Xogvartsga yo'l shu yerdan boshlanadi.",
             ru: "Идите по списку из письма — путь в Хогвартс начинается здесь.",
             en: "Follow the list in your letter — the road to Hogwarts starts here." },
    prog: { uz: "Yo'l", ru: "Путь", en: "Journey" },
    letterAria: { uz: "Maktub", ru: "Письмо", en: "Letter" },
    s0p: { uz: "Diagon xiyoboni", ru: "Косой переулок", en: "Diagon Alley" },
    s0t: { uz: "Gringotts banki", ru: "Банк Гринготтс", en: "Gringotts Bank" },
    s0s: { uz: "Xogvarts sizga ajratgan galleonlar shu yerda", ru: "Здесь галлеоны, которые выделил вам Хогвартс",
           en: "The galleons Hogwarts set aside for you are here" },
    s0d: { uz: "Hamyoningizda %s galleon", ru: "В кошельке %s галлеонов", en: "%s Galleons in your purse" },
    s0c: { uz: "Bankka kirish", ru: "Войти в банк", en: "Enter the bank" },
    sTp: { uz: "Qovoqxona", ru: "«Дырявый котёл»", en: "The Leaky Cauldron" },
    sTt: { uz: "Xagriddan bilet", ru: "Билет от Хагрида", en: "Hagrid's ticket" },
    sTs: { uz: "Xogvarts ekspressiga chipta", ru: "Билет на Хогвартс-экспресс",
           en: "A ticket for the Hogwarts Express" },
    sTl: { uz: "Avval xaridlarni tugating", ru: "Сначала закончите покупки", en: "Finish your shopping first" },
    sTd: { uz: "Bilet cho'ntagingizda", ru: "Билет у вас в кармане", en: "The ticket is in your pocket" },
    s2n: { uz: "Avval biletni oling", ru: "Сначала получите билет", en: "Get your ticket first" },
    sTc: { uz: "Biletni olish", ru: "Получить билет", en: "Take the ticket" },
    s1p: { uz: "Diagon xiyoboni", ru: "Косой переулок", en: "Diagon Alley" },
    s1t: { uz: "Olivander do'koni", ru: "Лавка Олливандера", en: "Ollivanders" },
    s1s: { uz: "Tayoqcha sizni tanlaydi · 5 savol", ru: "Палочка выбирает волшебника · 5 вопросов",
           en: "The wand chooses the wizard · 5 questions" },
    s1l: { uz: "Avval Gringottsdan pul oling", ru: "Сначала возьмите деньги в Гринготтсе",
           en: "Get money from Gringotts first" },
    s1c: { uz: "Do'konga kirish", ru: "Войти в лавку", en: "Step inside" },
    s2p: { uz: "Kings Kross vokzali", ru: "Вокзал Кингс-Кросс", en: "King's Cross Station" },
    s2t: { uz: "9¾ platforma", ru: "Платформа 9¾", en: "Platform 9¾" },
    s2s: { uz: "Xogvarts ekspressi soat 11:00 da jo'naydi", ru: "Хогвартс-экспресс отходит в 11:00",
           en: "The Hogwarts Express leaves at 11:00" },
    s2c: { uz: "Vokzalga yo'l olish", ru: "На вокзал", en: "To the station" },
    s2l: { uz: "Avval tayoqcha oling", ru: "Сначала получите палочку", en: "Get your wand first" },
    s2d: { uz: "Ekspressda Xogvartsga keldingiz", ru: "Вы приехали в Хогвартс на экспрессе", en: "You rode the Express to Hogwarts" },
    s3p: { uz: "Xogvarts", ru: "Хогвартс", en: "Hogwarts" },
    s3t: { uz: "Katta zal", ru: "Большой зал", en: "The Great Hall" },
    s3s: { uz: "Saralovchi qalpoq fakultetingizni aytadi · 8 savol",
           ru: "Распределяющая шляпа назовёт факультет · 8 вопросов",
           en: "The Sorting Hat names your house · 8 questions" },
    s3c: { uz: "Saralanishga kirish", ru: "На распределение", en: "To the Sorting" },
    s3l: { uz: "Avval ekspressga chiqing", ru: "Сначала сядьте на экспресс", en: "Board the Express first" },
    more: { uz: "Xiyobonda yana", ru: "Ещё в переулке", en: "Also in the alley" },
    bankT: { uz: "Gringotts", ru: "Гринготтс", en: "Gringotts" },
    bankS: { uz: "Sehrgarlar banki · tez orada", ru: "Банк волшебников · скоро", en: "The wizarding bank · coming soon" },

    seal: { uz: "X", ru: "Х", en: "H" },
    school: { uz: "Xogvarts jodugarlik va sehrgarlik maktabi", ru: "Школа чародейства и волшебства «Хогвартс»",
              en: "Hogwarts School of Witchcraft and Wizardry" },
    hi: { uz: "Hurmatli %s,", ru: "Дорогой(ая) %s!", en: "Dear %s," },
    body: { uz: "Xogvarts maktabida siz uchun joy ajratilganini mamnuniyat bilan ma'lum qilamiz. O'qish boshlanishidan oldin quyidagilarni bajaring:",
            ru: "С удовольствием сообщаем, что вам предоставлено место в школе «Хогвартс». До начала учёбы сделайте следующее:",
            en: "We are pleased to inform you that a place has been reserved for you at Hogwarts. Before term starts, do the following:" },
    list: {
      uz: ["Diagon xiyobonidagi Olivander do'konidan tayoqcha oling",
           "Kings Kross vokzalida 9¾ platformadan Xogvarts ekspressiga chiqing",
           "Katta zalda Saralovchi qalpoq fakultetingizni aytadi"],
      ru: ["Получите палочку в лавке Олливандера в Косом переулке",
           "Сядьте на Хогвартс-экспресс на платформе 9¾ вокзала Кингс-Кросс",
           "В Большом зале Распределяющая шляпа назовёт ваш факультет"],
      en: ["Get a wand at Ollivanders in Diagon Alley",
           "Board the Hogwarts Express at King's Cross, platform 9¾",
           "In the Great Hall, the Sorting Hat will name your house"]
    },
    share: { uz: "Ulashish", ru: "Поделиться", en: "Share" },
    shareBig: { uz: "Do'stlarga ulashish", ru: "Поделиться с друзьями", en: "Share with friends" },
    shareWait: { uz: "Xat tayyorlanmoqda…", ru: "Письмо готовится…", en: "Preparing the letter…" },
    shareErr: { uz: "Xat tayyorlanmadi, birozdan keyin urinib ko'ring",
                ru: "Письмо не подготовилось, попробуйте позже",
                en: "The letter could not be prepared, try again later" },
    shareStory: { uz: "Menga Xogvartsdan maktub keldi", ru: "Мне пришло письмо из Хогвартса",
                  en: "My Hogwarts letter has arrived" },
    shareBtn: { uz: "Xogvartsga kirish", ru: "В Хогвартс", en: "Enter Hogwarts" },
    sign: { uz: "Minerva Makgonagall, direktor o'rinbosari", ru: "Минерва Макгонагалл, заместитель директора",
            en: "Minerva McGonagall, Deputy Headmistress" },
    hint: { uz: "Xagrid sizni qovoqxona hovlisidagi g'isht devor oldida kutmoqda.",
            ru: "Хагрид ждёт вас у кирпичной стены во дворе «Дырявого котла».",
            en: "Hagrid is waiting by the brick wall behind the Leaky Cauldron." },
    go: { uz: "Diagon xiyoboniga yo'l olish", ru: "Отправиться в Косой переулок", en: "Head to Diagon Alley" },
    later: { uz: "Keyinroq", ru: "Позже", en: "Later" },
    close: { uz: "Yopish", ru: "Закрыть", en: "Close" },

    grKick: { uz: "Diagon xiyoboni", ru: "Косой переулок", en: "Diagon Alley" },
    grTitle: { uz: "Gringotts", ru: "Гринготтс", en: "Gringotts" },
    grP1: { uz: "Goblin kalitingizni ko'zdan kechirdi va boshini qimirlatdi: «Aravacha tayyor».",
            ru: "Гоблин осмотрел ваш ключ и кивнул: «Тележка подана».",
            en: "The goblin examined your key and nodded: \u201cThe cart is ready.\u201d" },
    grGo: { uz: "Aravachaga o'tirish", ru: "Сесть в тележку", en: "Get into the cart" },
    grP2: { uz: "Aravacha zulmatga sho'ng'idi. Tosh ko'priklar, stalaktitlar, yer ostidagi ko'l… Eng pastda esa ajdaho qo'riqlaydi.",
            ru: "Тележка нырнула во тьму. Каменные мосты, сталактиты, подземное озеро… А в самой глубине сторожит дракон.",
            en: "The cart plunged into the dark. Stone bridges, stalactites, an underground lake\u2026 And far below, a dragon stands guard." },
    grGo2: { uz: "687-xonagacha tushish", ru: "Спуститься к сейфу 687", en: "Ride down to vault 687" },
    grP3: { uz: "Aravacha keskin to'xtadi: 687-xona. Goblin oltin kalitni qulfga yaqinlashtirdi.",
            ru: "Тележка резко остановилась: сейф 687. Гоблин поднёс золотой ключ к замку.",
            en: "The cart stopped sharply: vault 687. The goblin raised the golden key to the lock." },
    trBoard: { uz: "Poyezdga chiqish", ru: "Сесть в поезд", en: "Board the train" },
    trOn: { uz: "Bekatgacha borish", ru: "Ехать до станции", en: "Ride to the station" },
    trIn: { uz: "Qasrga kirish", ru: "Войти в замок", en: "Enter the castle" },
    lntOldin: { uz: "Oldingi javobni o'zgartirish", ru: "Изменить прошлый ответ", en: "Change my last answer" },
    hkSavol: { uz: "Savol %a / %b", ru: "Вопрос %a / %b", en: "Question %a / %b" },
    ptJoy: { uz: "Himoya darsi", ru: "Урок защиты", en: "Defence class" },
    ptNom: { uz: "Patronus", ru: "Патронус", en: "Patronus" },
    lntCh: { uz: "Javobni o'zgartirish", ru: "Изменить ответ", en: "Change answer" },
    gzHear: { uz: "Qalpoq qarorini eshitish", ru: "Услышать решение шляпы", en: "Hear the Hat's decision" },
    ltRe: { uz: "Qayta ko'rish", ru: "Посмотреть снова", en: "Watch again" },
    ltReHint: { uz: "Bu yo'lni bosib o'tgansiz. Istagan qadamni bosib, qayta tomosha qiling.",
                ru: "Этот путь вы уже прошли. Нажмите на любой шаг, чтобы посмотреть его снова.",
                en: "You have walked this road. Tap any step to watch it again." },
    uyShare: { uz: "Fakultetimni ulashish", ru: "Поделиться факультетом", en: "Share my house" },
    uyWait: { uz: "Rasm tayyorlanmoqda…", ru: "Картинка готовится…", en: "Preparing the picture…" },
    uyStory: { uz: "Saralovchi qalpoq qaror qildi", ru: "Распределяющая шляпа решила", en: "The Sorting Hat has decided" },
    uyBtn: { uz: "Saralanish", ru: "Распределение", en: "Get sorted" },
    olIn: { uz: "Do'konga kirish", ru: "Войти в лавку", en: "Step inside" },
    ptIn: { uz: "Darsni boshlash", ru: "Начать урок", en: "Begin the lesson" },
    ptTake: { uz: "Ekspekto Patronum!", ru: "Экспекто Патронум!", en: "Expecto Patronum!" },
    olTake: { uz: "Tayoqchani qo'lga olish", ru: "Взять палочку в руку", en: "Take the wand" },
    grWand: { uz: "Olivanderda tayoqcha {n} galleon turadi.", ru: "Палочка у Олливандера стоит {n} галлеонов.",
              en: "A wand at Ollivanders costs {n} Galleons." },
    grOpen: { uz: "Xonani ochish", ru: "Открыть сейф", en: "Open the vault" },
    grGot: { uz: "galleon", ru: "галлеонов", en: "Galleons" },
    grDone: { uz: "Xogvarts sizga ajratgan galleonlar. Xaridlarga yetadi.",
              ru: "Галлеоны, которые выделил вам Хогвартс. На покупки хватит.",
              en: "The galleons Hogwarts set aside for you. Enough for your shopping." },
    grNext: { uz: "Xiyobonga qaytish", ru: "Вернуться в переулок", en: "Back to the alley" },
    // Uzluksiz yo'l: har qadam tugagach tugma to'g'ri keyingi joyga olib boradi
    arrT: { uz: "Xogvartsga yetib keldingiz", ru: "Вы прибыли в Хогвартс", en: "You have arrived at Hogwarts" },
    arrS: { uz: "Poyezd to'xtadi. Oldinda — Katta zal va Saralovchi qalpoq.",
            ru: "Поезд остановился. Впереди — Большой зал и Распределяющая шляпа.",
            en: "The train has stopped. Ahead lie the Great Hall and the Sorting Hat." },
    ltBack: { uz: "Maktubga qaytish", ru: "Вернуться к письму", en: "Back to the letter" },
    nxWand: { uz: "Olivander do'koniga", ru: "В лавку Олливандера", en: "To Ollivanders" },
    nxTrain: { uz: "9¾ platformaga", ru: "На платформу 9¾", en: "To Platform 9¾" },
    nxSort: { uz: "Katta zalga", ru: "В Большой зал", en: "To the Great Hall" },
    walNet: { uz: "Internet uzildi. Yana bir marta bosing", ru: "Связь прервалась. Нажмите ещё раз", en: "Connection lost. Please tap again" },
    walErr: { uz: "Hozir bo'lmadi. Birozdan keyin yana bosing", ru: "Сейчас не получилось. Нажмите чуть позже", en: "That didn't work. Please try again in a moment" },
    walQad: { uz: "Avval oldingi qadamni tugating", ru: "Сначала завершите предыдущий шаг", en: "Finish the previous step first" },
    trTake: { uz: "Biletni olib, devorga yurish", ru: "Взять билет и шагнуть в стену", en: "Take the ticket and walk into the wall" },
    mins: { uz: "Bu bor-yo'g'i 5 daqiqa oladi.", ru: "Это займёт всего 5 минут.", en: "It only takes 5 minutes." },

    tkKick: { uz: "Qovoqxona", ru: "«Дырявый котёл»", en: "The Leaky Cauldron" },
    tkTitle: { uz: "Xagriddan bilet", ru: "Билет от Хагрида", en: "Hagrid's ticket" },
    tkSay: { uz: "«Mana, biletingni yo'qotib qo'yma. Bir sentabr, soat o'n bir. Kings Krossda ko'rishamiz.»",
             ru: "«Вот твой билет, не потеряй. Первого сентября, одиннадцать часов. Увидимся на Кингс-Кроссе.»",
             en: "\u201cHere\u2019s your ticket, don\u2019t lose it. First of September, eleven o\u2019clock. See you at King\u2019s Cross.\u201d" },
    tkTop: { uz: "XOGVARTS EKSPRESSI", ru: "ХОГВАРТС-ЭКСПРЕСС", en: "HOGWARTS EXPRESS" },
    tkSub: { uz: "Kings Kross vokzali · London", ru: "Вокзал Кингс-Кросс · Лондон",
             en: "King's Cross Station · London" },
    tkWhen: { uz: "Jo'nash", ru: "Отправление", en: "Departure" },
    tkWhenV: { uz: "1-sentabr, 11:00", ru: "1 сентября, 11:00", en: "1 September, 11:00" },
    tkSeat: { uz: "Yo'nalish", ru: "Направление", en: "To" },
    tkSeatV: { uz: "Xogvarts", ru: "Хогвартс", en: "Hogwarts" },
    tkGo: { uz: "Biletni olish", ru: "Взять билет", en: "Take the ticket" },
    tkNext: { uz: "Vokzalga yo'l olish", ru: "На вокзал", en: "To the station" },

    trSign: { uz: "PLATFORMA", ru: "ПЛАТФОРМА", en: "PLATFORM" },
    trSignSub: { uz: "Xogvarts ekspressi", ru: "Хогвартс-экспресс", en: "Hogwarts Express" },
    trP1: { uz: "Chiptada yozilgan: 9¾ platforma, soat 11:00. Lekin 9 va 10-platformalar orasida faqat g'isht ustun turibdi…",
            ru: "В билете написано: платформа 9¾, 11:00. Но между платформами 9 и 10 — только кирпичная колонна…",
            en: "Your ticket says platform 9¾, 11:00. But between platforms 9 and 10 there is only a brick pillar…" },
    trP2: { uz: "Sehrgarlar unga to'xtamasdan yurib kirishadi. Ikkilanmang.",
            ru: "Волшебники проходят сквозь неё не останавливаясь. Не сомневайтесь.",
            en: "Wizards walk straight into it without stopping. Don't hesitate." },
    trGo: { uz: "Devorga qarab yurish", ru: "Шагнуть в стену", en: "Walk into the wall" },
    trRideT: { uz: "Shimolga", ru: "На север", en: "Northbound" },
    trHint: { uz: "Davom etish uchun bosing", ru: "Нажмите, чтобы продолжить", en: "Tap to continue" },
    endT: { uz: "Saralanish marosimi", ru: "Церемония распределения", en: "The Sorting Ceremony" },
    endS: { uz: "Saralovchi qalpoq sizni kutmoqda. U aytgan fakultet umrbod qoladi.",
            ru: "Распределяющая шляпа ждёт вас. Факультет, который она назовёт, — навсегда.",
            en: "The Sorting Hat is waiting. The house it names is yours for life." },
    endGo: { uz: "Qalpoq oldiga borish", ru: "Подойти к шляпе", en: "Approach the Hat" },
    rvHouse: { uz: "Xogvartsga kirish", ru: "Войти в Хогвартс", en: "Enter Hogwarts" },
    ilkMk: { uz: "Qasr bilan tanishdingiz. Endi birinchi darsingiz — Afsunlar. Professor Flitvik sizni sinfda kutyapti.",
             ru: "С замком вы познакомились. Теперь ваш первый урок — Заклинания. Профессор Флитвик ждёт вас в классе.",
             en: "Now you know the castle. Your first lesson is Charms. Professor Flitwick is waiting in the classroom." },
    ilkGo: { uz: "Birinchi darsga", ru: "На первый урок", en: "To the first lesson" },
    rvWand: { uz: "Maktubga qaytish", ru: "Вернуться к письму", en: "Back to the letter" },

    pvBtn: { uz: "Sinov o'quvchisi bo'lib kirish", ru: "Войти как тестовый ученик", en: "Enter as a test student" },
    pvNote: { uz: "Faqat adminlar uchun: ilova noldan boshlanadi - fakultet, tayoqcha, ball, chat. Asl profilingizga tegilmaydi.",
              ru: "Только для админов: приложение начнётся с нуля — факультет, палочка, баллы, чат. Ваш профиль не тронут.",
              en: "Admins only: the app starts from zero — house, wand, points, chat. Your real profile is untouched." },
    pvTag: { uz: "Ko'rish rejimi · hech narsa saqlanmaydi", ru: "Режим просмотра · ничего не сохраняется",
             en: "Preview · nothing is saved" }
  };

  var TR_LINES = {
    uz: ["Devor ortida — bug' va qirmizi paravoz: Xogvarts ekspressi.",
         "Soat o'n bir. Hushtak chalindi, poyezd shimolga yo'l oldi.",
         "Deraza ortidan dalalar, keyin tog'lar o'tib bordi. Shirinlik aravachasi ham keldi.",
         "Qorong'i tushdi. Poyezd kichkina bekatda to'xtadi.",
         "Birinchi kurslar qayiqlarda qora ko'l bo'ylab suzdi — ro'parada qasr chiroqlari.",
         "Eshiklar ochildi. Katta zalda minglab shamlar havoda suzib yuribdi."],
    ru: ["За стеной — пар и алый паровоз: Хогвартс-экспресс.",
         "Одиннадцать часов. Гудок — и поезд уходит на север.",
         "За окном поля, потом горы. Мимо проезжает тележка со сладостями.",
         "Стемнело. Поезд остановился на маленькой станции.",
         "Первокурсники плывут в лодках по чёрному озеру — впереди огни замка.",
         "Двери открылись. Над Большим залом парят тысячи свечей."],
    en: ["Beyond the wall — steam and a scarlet engine: the Hogwarts Express.",
         "Eleven o'clock. A whistle, and the train heads north.",
         "Fields roll past the window, then mountains. The sweets trolley rattles by.",
         "Night falls. The train stops at a tiny station.",
         "First-years cross the black lake in little boats — castle lights ahead.",
         "The doors swing open. Thousands of candles float above the Great Hall."]
  };

  var AL_ICONS = {
    book: "M12 6.5c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5c2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5z M12 6.5v13",
    letter: "M3.5 6h17v12h-17z M3.5 6.5l8.5 6.5 8.5-6.5",
    back: "M15 6l-6 6 6 6",
    wand: "M4 20L15.5 8.5 M15.5 8.5l2-2 M18.5 2.5v3 M21.5 5.5h-3 M20.5 2.5l-1 1 M13 11l-2-2",
    train: "M9.609 7h4.782A2.61 2.61 0 0 1 17 9.609a.39.39 0 0 1-.391.391H7.39A.39.39 0 0 1 7 9.609A2.61 2.61 0 0 1 9.609 7 M9 3h6a6 6 0 0 1 6 6v4a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6V9a6 6 0 0 1 6-6 M16 15.01l.01-.011 M8 15.01l.01-.011 M10.5 19l-2 2.5 M13.5 19l2 2.5 M16.5 19l2 2.5 M7.5 19l-2 2.5",
    castle: "M15 19v-2a3 3 0 0 0-6 0v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5h4v3h3V5h4v3h3V5h4v14a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1 M3 11h18",
    bank: "M3 21h18 M3 10h18 M5 6l7-3l7 3 M4 10v11 M20 10v11 M8 14v3 M12 14v3 M16 14v3",
    check: "M5 12.5l4.5 4.5L19 7.5",
    arrow: "M9 6l6 6-6 6",
    share: "M12 15.5V3.5 M8 7l4-3.5L16 7 M4.5 13v6.5a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1V13",
    ticket: "M4 8.5A2.5 2.5 0 0 0 6.5 6h11A2.5 2.5 0 0 0 20 8.5v2a1.5 1.5 0 0 0 0 3v2a2.5 2.5 0 0 0-2.5 2.5h-11A2.5 2.5 0 0 0 4 15.5v-2a1.5 1.5 0 0 0 0-3z M9.5 6v12",
    coin: "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z M9.5 9.5h5 M9.5 14.5h5 M12 7v10"
  };

  // Maktubdagi qadam belgilari - egasi tanlagan tayyor SVG'lar (to'la bo'yalgan):
  // bank - Material Design Icons (Apache-2.0), tayoqcha - Fluent Emoji High Contrast (MIT),
  // qasr - Font Awesome Free (CC BY 4.0), poyezd - Temaki heavy-rail (CC0).
  var AL_FILL = {
    bank: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11.5 1L2 6v2h19V6m-5 4v7h3v-7M2 22h19v-3H2m8-9v7h3v-7m-9 0v7h3v-7z"/></svg>',
    wand: '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M27.87 4.423c.131.284.352.508.644.635l1.215.527a.453.453 0 0 1 0 .83l-1.205.527a1.22 1.22 0 0 0-.643.635l-.954 2.167c-.17.341-.683.341-.854 0l-.954-2.167a1.26 1.26 0 0 0-.643-.635l-1.205-.527a.453.453 0 0 1 0-.83l1.205-.527a1.22 1.22 0 0 0 .643-.635l.954-2.167c.17-.341.683-.341.854 0zm-11.887.742a.9.9 0 0 0 .458.438l.864.36c.26.117.26.457 0 .574l-.864.36a.85.85 0 0 0-.458.438l-.676 1.49c-.125.233-.49.233-.614 0l-.676-1.49a.9.9 0 0 0-.458-.438l-.864-.36a.309.309 0 0 1 0-.574l.864-.36a.85.85 0 0 0 .458-.438l.676-1.49c.125-.233.49-.233.614 0zM4 26l-1.662 1.627a1.146 1.146 0 0 0 0 1.625l.41.41c.44.452 1.17.452 1.61-.01L6 28.007l-.003-.003L20 14l1.674-1.667c.435-.445.435-1.24 0-1.675l-.33-.331C20.9 9.89 20 10 19.5 10.5zm21.95-9.702a.95.95 0 0 1-.46-.48l-.685-1.622c-.128-.261-.492-.261-.61 0l-.685 1.623a.95.95 0 0 1-.46.479l-.857.392c-.257.13-.257.5 0 .62l.856.392a.95.95 0 0 1 .46.48l.686 1.622c.128.261.492.261.61 0l.685-1.622a.95.95 0 0 1 .46-.48l.857-.392c.257-.13.257-.5 0-.62zM12 14a1 1 0 1 0 0-2a1 1 0 0 0 0 2m18-1a1 1 0 1 1-2 0a1 1 0 0 1 2 0M19 4a1 1 0 1 0 0-2a1 1 0 0 0 0 2m1 17a1 1 0 1 1-2 0a1 1 0 0 1 2 0"/></svg>',
    castle: '<svg viewBox="0 0 448 512" aria-hidden="true"><path fill="currentColor" d="M32 192V48c0-8.8 7.2-16 16-16h64c8.8 0 16 7.2 16 16v40c0 4.4 3.6 8 8 8h32c4.4 0 8-3.6 8-8V48c0-8.8 7.2-16 16-16h64c8.8 0 16 7.2 16 16v40c0 4.4 3.6 8 8 8h32c4.4 0 8-3.6 8-8V48c0-8.8 7.2-16 16-16h64c8.8 0 16 7.2 16 16v144c0 10.1-4.7 19.6-12.8 25.6L352 256l16 144H80l16-144l-51.2-38.4c-8.1-6-12.8-15.5-12.8-25.6m176 96h32c8.8 0 16-7.2 16-16v-48c0-17.7-14.3-32-32-32s-32 14.3-32 32v48c0 8.8 7.2 16 16 16M22.6 473.4L64 432h320l41.4 41.4c4.2 4.2 6.6 10 6.6 16c0 12.5-10.1 22.6-22.6 22.6H38.6C26.1 512 16 501.9 16 489.4c0-6 2.4-11.8 6.6-16"/></svg>',
    train: '<svg viewBox="0 0 15 15" aria-hidden="true"><path fill="currentColor" d="m5.75 12.5l-.25.5h4l-.25-.5h1.5L12 15h-1.5l-.5-1H5l-.5 1H3l1.25-2.5zM13 2v8c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V2c0-1.1.9-2 2-2h7c1.1 0 2 .9 2 2M9 9.5c0 .55.45 1 1 1s1-.45 1-1s-.45-1-1-1s-1 .45-1 1m-3 0c0-.55-.45-1-1-1s-1 .45-1 1s.45 1 1 1s1-.45 1-1m-3-6l.01 3c0 .28.23.5.5.5h3c.27 0 .5-.22.5-.5l-.02-3c0-.28-.22-.5-.5-.5H3.5c-.28 0-.5.22-.5.5m5 0l.01 3c0 .28.23.5.5.5h3c.27 0 .5-.22.5-.5l-.02-3c0-.28-.22-.5-.5-.5H8.5c-.28 0-.5.22-.5.5m-4-2c0 .28.22.5.5.5h6c.28 0 .5-.22.5-.5s-.22-.5-.5-.5h-6c-.28 0-.5.22-.5.5"/></svg>'
  };
  // Belgi: to'la bo'yalgan tayyor SVG bo'lsa - o'shani, bo'lmasa chiziqli (hubSvg)
  function alIcon(k) { return AL_FILL[k] || hubSvg(AL_ICONS[k]); }

  function al(k) { return (AL_TX[k] && (AL_TX[k][lang] || AL_TX[k].uz)) || ""; }
  function jrGet(k) {
    if (jrPreview) { return k === LETTER_KEY ? pv.letter : pv.train; }
    try { return window.localStorage.getItem(k) === "1"; } catch (e) { return false; }
  }
  function jrSet(k) {
    if (jrPreview) { if (k === LETTER_KEY) { pv.letter = true; } else { pv.train = true; } return; }
    try { window.localStorage.setItem(k, "1"); } catch (e) {}
  }

  /* Onboarding qadamlari (asardagi yo'l): xat -> xiyobon -> Gringotts ->
     tayoqcha -> bilet -> poyezd -> saralanish. Har qadam serverga
     BIR MARTA yoziladi, panel voronkasi shulardan yig'iladi. Tayoqcha,
     saralash boshlanishi va fakultet alohida yoziladi (report("wand"...)). */
  function onbStep(name) {
    if (jrPreview) { return; }              // eski ko'rish rejimi - yozilmaydi
    var k = TK("hp_onb_" + name);
    try {
      if (window.localStorage.getItem(k) === "1") { return; }
      window.localStorage.setItem(k, "1");
    } catch (e) {}
    report("onb", name);
    try { renderWorldBtn(); } catch (e) {}
  }

  // Yo'l ichidagi tayoqcha: ko'rish rejimida haqiqiysi emas
  function jrWandNow() { return jrPreview ? pv.wand : wand; }

  function jrEl(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) { el.className = cls; }
    if (text != null) { el.textContent = text; }
    return el;
  }

  function hasHouse() { return !jrPreview && !!validHouse(cupMe().house || house); }

  // Admin ekani chat serveridan bilinadi (umumiy xonaning oddiy so'rovi "admin" qaytaradi)
  function jrIsAdmin() {
    if (chatAdmin) { return true; }
    var local = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
    return local && !chatInitData();
  }

  // ---------------------------------------------------------------- SINOV O'QUVCHISI
  var API_TEST_RESET = "https://bot.tizimshunos.uz/api/test/reset";
  var FRESH_KEY = "hp_test_fresh";
  var TEST_LS = ["watched_movies", "house", "wand", "hp_letter", "hp_train", "hp_start"];

  var TEST_TX = {
    bar: { uz: "SINOV O'QUVCHISI", ru: "ТЕСТОВЫЙ УЧЕНИК", en: "TEST STUDENT" },
    zero: { uz: "Noldan", ru: "С нуля", en: "Reset" },
    exit: { uz: "Chiqish", ru: "Выйти", en: "Exit" },
    pmT: { uz: "Siz sinov o'quvchisisiz", ru: "Вы — тестовый ученик", en: "You are the test student" },
    pmS: { uz: "Asl profilingiz saqlangan", ru: "Ваш настоящий профиль сохранён", en: "Your real profile is safe" },
    askIn: { uz: "Sinov o'quvchisi bo'lib kirasizmi? Saralanishdan boshlaysiz, asl profilingiz saqlanib qoladi.",
             ru: "Войти как тестовый ученик? Начнёте с распределения, ваш профиль сохранится.",
             en: "Enter as a test student? You start at the Sorting; your real profile stays." },
    // «Noldan» oynasi (egasi, 2026-10-11): uchta bosqichdan biri
    zeroT: { uz: "Qayerdan boshlaymiz?", ru: "С чего начнём?", en: "Where do we start?" },
    zeroS: { uz: "Sinov o'quvchisi butunlay tozalanadi va tanlangan bosqichdan boshlanadi.", ru: "Тестовый ученик будет полностью очищен и начнёт с выбранного этапа.", en: "The test student is wiped and starts at the chosen stage." },
    zNol: { uz: "0 dan", ru: "С нуля", en: "From zero" },
    zNolS: { uz: "Birinchi marta kirgan odamdek — hech narsa yo'q. Xogvarts maktubi birinchi film olingandan keyin chiqadi.", ru: "Как будто впервые — ничего нет. Письмо из Хогвартса появится после первого фильма.", en: "As if for the first time — nothing yet. The Hogwarts letter appears after the first film." },
    zSar: { uz: "Saralanishdan", ru: "С распределения", en: "From the Sorting" },
    zSarS: { uz: "Maktub, Gringotts, tayoqcha va poyezd o'tilgan — Saralovchi qalpoqdan boshlanadi.", ru: "Письмо, Гринготтс, палочка и поезд пройдены — начнёте со Шляпы.", en: "Letter, Gringotts, wand and train done — you start at the Sorting Hat." },
    zKurs: { uz: "1-kurs tugagan", ru: "1-й курс пройден", en: "Year 1 done" },
    zKursS: { uz: "Saralangan, har fandan 3 tadan dars o'tilgan. Xogvarts 2-kurs tabrigi bilan ochiladi.", ru: "Распределён, по 3 урока по каждому предмету. Хогвартс откроется поздравлением со 2-м курсом.", en: "Sorted, 3 lessons in every subject. Hogwarts opens with the year 2 congratulation." },
    zBekor: { uz: "Bekor qilish", ru: "Отмена", en: "Cancel" }
  };

  // Tasdiqlash oynasi - o'zimizning uslubda (egasi Telegram oynasini yoqtirmadi, 2026-10-03).
  // Matnning birinchi xatboshisi - sarlavha, qolgani - izoh.
  var ASK_TX = { uz: ["Ha", "Yo'q"], ru: ["Да", "Нет"], en: ["Yes", "No"] };
  // opt (ixtiyoriy): {title, ok, no} - sarlavha va tugma yozuvlari
  function testAsk(msg, done, opt) {
    var box = $("hpask");
    opt = opt || {};
    if (!box) { if (!window.confirm || window.confirm(msg)) { done(); } return; }
    var bolak = String(msg || "").split("\n\n"), t = ASK_TX[lang] || ASK_TX.uz;
    // Bitta xatboshi bo'lsa - birinchi savol sarlavha, davomi izoh
    var sv = bolak[0].indexOf("? ");
    if (opt.title) { bolak = [opt.title, String(msg || "")]; }
    else if (bolak.length === 1 && sv > 0) { bolak = [bolak[0].slice(0, sv + 1), bolak[0].slice(sv + 2)]; }
    $("hpask-t").textContent = bolak[0];
    $("hpask-p").textContent = bolak.slice(1).join("\n\n");
    $("hpask-p").classList.toggle("hidden", bolak.length < 2);
    $("hpask-p").style.textAlign = opt.left ? "left" : "";      // ro'yxatli yo'l-yo'riq chapdan o'qiladi
    $("hpask-ok").textContent = opt.ok || t[0];
    $("hpask-no").textContent = opt.no || t[1];
    function yop() { box.classList.add("hidden"); }
    $("hpask-ok").onclick = function () { yop(); done(); };
    $("hpask-no").onclick = function () { yop(); if (opt.noFn) { opt.noFn(); } };      // noFn - ikkinchi tanlov (bo'lmasa shunchaki yopiladi)
    box.onclick = function (ev) { if (ev.target === box) { yop(); } };
    box.classList.remove("hidden");
    try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.impactOccurred("light"); } } catch (e) {}
  }

  function testTx(k) { return (TEST_TX[k] && (TEST_TX[k][lang] || TEST_TX[k].uz)) || ""; }

  // Qurilmadagi sinov xotirasi (localStorage + Telegram buluti)
  function testWipeLocal(done) {
    var keys = TEST_LS.map(function (n) { return "t_" + n; });
    // Onboarding belgilari ("t_hp_onb_*") ro'yxatda yo'q - o'zi topiladi
    try {
      for (var i = 0; i < window.localStorage.length; i++) {
        var k = window.localStorage.key(i);
        if (k && k.indexOf("t_") === 0 && keys.indexOf(k) === -1) { keys.push(k); }
      }
    } catch (e) {}
    keys.forEach(function (k) {
      try { window.localStorage.removeItem(k); } catch (e) {}
    });
    var cloud = false;
    try { cloud = !!(tg && tg.CloudStorage && tg.isVersionAtLeast && tg.isVersionAtLeast("6.9")); } catch (e) {}
    if (!cloud) { done(); return; }
    try { tg.CloudStorage.removeItems(keys, function () { done(); }); }
    catch (e) { done(); }
  }

  function testStart() {
    testAsk(testTx("askIn"), function () {
      try {
        window.localStorage.setItem(TEST_KEY, "1");
        // Kirishda har doim toza boshlansin: qayta yuklangach server tozalanadi
        window.localStorage.setItem(FRESH_KEY, "1");
      } catch (e) {}
      window.location.reload();
    });
  }

  function testExit() {
    try { window.localStorage.removeItem(TEST_KEY); } catch (e) {}
    window.location.reload();
  }

  // Serverdagi sinov hisobini o'chiradi (manfiy raqamli hisob), keyin qurilmani
  // bosqich: "kurs1" - server o'quvchini 1-kursni tugatgan holda qayta yaratadi (javobda fakulteti)
  function testServerWipe(done, bosqich) {
    var d = chatInitData();
    if (!d || !window.fetch) { done(null); return; }
    fetch(API_TEST_RESET, { method: "POST", headers: { "X-Telegram-Init-Data": d, "Content-Type": "application/json" }, body: JSON.stringify({ bosqich: bosqich || "" }) })
      .then(function (r) { return r.json(); })
      ["catch"](function () { return null; })
      .then(function (res) { done(res); });
  }

  /* «Noldan» = SARALANISH BOSHI (egasi, 2026-10-11): maktub, Gringotts, tayoqcha va poyezd o'tilgan deb olinadi.
     Server sinov hisobini o'zi shu holatda qayta yaratadi (hpcup.test_reset); bu yerda qurilmadagi belgilar
     qo'yiladi va qayta yuklangach saralanish ochiladi (testSarBosh). */
  var SAR_KEY = "hp_test_sar";
  function testTayyor() {
    try {
      window.localStorage.setItem(LETTER_KEY, "1");
      window.localStorage.setItem(TRAIN_KEY, "1");
      window.localStorage.setItem(SAR_KEY, "1");
    } catch (e) {}
    try { setWand({ wood: "holly", core: "phoenix", flex: "supple" }); } catch (e) {}
    window.location.reload();
  }
  function testSarBosh() {
    if (!HP_TEST) { return; }
    var bor = false;
    try { bor = window.localStorage.getItem(SAR_KEY) === "1"; window.localStorage.removeItem(SAR_KEY); } catch (e) {}
    if (!bor) { return; }
    setTimeout(function () {
      if (hasHouse() || $("scr-cat").classList.contains("hidden")) { return; }
      try { closeLetter(); } catch (e) {}
      jrSort();
    }, 900);
  }

  /* «Noldan» ikki tanlov (egasi, 2026-10-11): «1-kurs tugagan» - saralangan, har fandan 3 tadan dars (server hpcup.test_reset
     "kurs1"), qayta yuklangach Xogvarts ochiladi va 2-kurs tabrigi chiqadi (qurilmada kurs 1 deb yoziladi); «Saralanishdan» - avvalgidek. */
  var HUB_KEY_T = "hp_test_hub";
  function testKurs1(uy) {
    try {
      window.localStorage.setItem(LETTER_KEY, "1");
      window.localStorage.setItem(TRAIN_KEY, "1");
      window.localStorage.setItem(HUB_KEY_T, "1");
    } catch (e) {}
    try { setWand({ wood: "holly", core: "phoenix", flex: "supple" }); } catch (e) {}
    try { setHouse(uy); } catch (e) {}
    kursYoz(1);
    window.location.reload();
  }
  function testHubBosh() {
    if (!HP_TEST) { return; }
    var bor = false;
    try { bor = window.localStorage.getItem(HUB_KEY_T) === "1"; window.localStorage.removeItem(HUB_KEY_T); } catch (e) {}
    if (!bor) { return; }
    setTimeout(function () { if (hasHouse()) { try { closeLetter(); } catch (e) {} openHub(); } }, 900);
  }
  // bosqich: "nol" - chinakam noldan; null - saralanish boshi; "kurs1" - 1-kurs tugagan
  function testQayta(bosqich) {
    testServerWipe(function (res) {
      testWipeLocal(function () {
        if (bosqich === "kurs1" && res && res.ok && res.house) { testKurs1(res.house); }
        else if (bosqich === "nol") { window.location.reload(); }
        else { testTayyor(); }
      });
    }, bosqich);
  }
  // «Noldan» - uchta bosqichli tanlov oynasi (tasdiq oynasi uslubida, .tsb-*)
  function testReset() {
    var eski = $("tsb");
    if (eski) { eski.parentNode.removeChild(eski); }
    var o = document.createElement("div"), box = document.createElement("div"), yop = function () { if (o.parentNode) { o.parentNode.removeChild(o); } };
    o.id = "tsb"; o.className = "hpask"; box.className = "hpask-box tsb";
    var t = document.createElement("b"); t.className = "hpask-t"; t.textContent = testTx("zeroT"); box.appendChild(t);
    var p = document.createElement("p"); p.className = "hpask-p"; p.textContent = testTx("zeroS"); box.appendChild(p);
    [["nol", "zNol", "zNolS"], [null, "zSar", "zSarS"], ["kurs1", "zKurs", "zKursS"]].forEach(function (v, i) {
      var b = document.createElement("button"), n = document.createElement("i"), tx = document.createElement("span"), bb = document.createElement("b"), sm = document.createElement("small");
      b.type = "button"; b.className = "tsb-o";
      n.textContent = String(i + 1); bb.textContent = testTx(v[1]); sm.textContent = testTx(v[2]);
      tx.appendChild(bb); tx.appendChild(sm); b.appendChild(n); b.appendChild(tx);
      b.onclick = function () { yop(); testQayta(v[0]); };
      box.appendChild(b);
    });
    var c = document.createElement("button"); c.type = "button"; c.className = "tsb-x"; c.textContent = testTx("zBekor"); c.onclick = yop; box.appendChild(c);
    o.appendChild(box);
    o.onclick = function (ev) { if (ev.target === o) { yop(); } };
    document.body.appendChild(o);
  }

  // Kirgandan keyingi birinchi ochilish: hisobni tozalab, chinakam noldan boshlaymiz
  function testFreshCheck() {
    if (!HP_TEST) { return; }
    var fresh = false;
    try { fresh = window.localStorage.getItem(FRESH_KEY) === "1"; } catch (e) {}
    if (!fresh) { return; }
    try { window.localStorage.removeItem(FRESH_KEY); } catch (e) {}
    testServerWipe(function () {
      testWipeLocal(testTayyor);
    });
  }

  /* Sinov o'quvchisi boshqaruvi PROFIL sahifasida (egasi, 2026-10-11: tepadagi qizil tasma olib tashlandi).
     Profil ochilganda (pmFill) chaqiriladi; faqat sinov rejimida ko'rinadi. */
  function testPm() {
    var box = $("pm-test");
    if (!box) { return; }
    box.classList.toggle("hidden", !HP_TEST);
    if (!HP_TEST) { return; }
    $("pm-test-l").textContent = testTx("bar");
    $("pm-test-t").textContent = testTx("pmT");
    $("pm-test-s").textContent = testTx("pmS");
    $("pm-test-0").textContent = testTx("zero");
    $("pm-test-x").textContent = testTx("exit");
    if (!box.getAttribute("data-ok")) {
      box.setAttribute("data-ok", "1");
      $("pm-test-0").addEventListener("click", testReset);
      $("pm-test-x").addEventListener("click", testExit);
    }
  }
  function testBar() { testPm(); }       // tasma yo'q - eski chaqiruvlar uchun

  function jrAdminCheck() {
    if (jrAdminAsked || chatAdmin || !window.fetch) { return; }
    var d = chatInitData();
    if (!d) { return; }
    jrAdminAsked = true;
    chatGet({ room: "global" })
      .then(function (res) { if (res && res.admin !== undefined) { chatAdmin = !!res.admin; } })
      ["catch"](function () { jrAdminAsked = false; });
  }

  // Ko'rishdan chiqish: asl fakultet ranglari bilan Xogvartsga
  function endPreview() {
    if (!jrPreview) { return false; }
    jrPreview = false;
    trStop();
    closeLetter();
    applyHouse(house);
    openHub();
    return true;
  }

  function jrLetterCancel() {
    closeLetter();
    endPreview();
  }

  // 9¾ ortiga: saralangan - Xogvarts (hub), saralanmagan - Diagon xiyoboni.
  // Saralanmagan odam - maktubga: u yerda qayerga kelgani ko'rinadi (jrHome).
  function enterWorld() { if (hasHouse()) { openHub(); } else { jrHome(); } }

  // Fakultet serverdan kechroq kelsa - yo'l ekranlarida qolib ketmasin
  function jrRecheck() {
    if (!hasHouse()) { return; }
    var yolda = ["scr-vault", "scr-train"].some(function (id) { return !$(id).classList.contains("hidden"); });
    if (yolda) { openHub(); }
  }

  function jrHideAll() {
    ["scr-cat", "scr-hub", "scr-world", "scr-prof", "scr-detail", "scr-lang", "scr-train",
     "scr-vault", "scr-serial", "scr-pleyer", "scr-kitob", "pm",
     "scr-hat", "scr-think", "scr-sort", "scr-reveal"].forEach(function (id) {
      var el = $(id);
      if (el) { el.classList.add("hidden"); }
    });
  }

  // Savollardan chiqish (Telegram "Orqaga" yoki 1-savoldagi "Chiqish") - maktubga
  function jrQuit() {
    stopSortTimer();
    hideSortScreens();
    jrHome();
  }

  // Yo'ldan "orqaga": odam kelgan joyiga - kutubxona ustida ochiq maktubga qaytadi
  // (uzluksiz yo'ldan beri xiyobon ro'yxati oraliq bekat emas). Maktubda bajarilgani
  // belgilangan, tugma esa to'xtagan joydan davom ettiradi.
  function jrHome() {
    // Qayta ko'rishdan saralangan odam ham maktubga (esdalik) qaytadi, Xogvartsga emas
    if (hasHouse() && !jrQayta) { openHub(); return; }
    jrQayta = false;
    grStop();
    trStop();
    journey = null;
    jrHideAll();
    $("scr-cat").classList.remove("hidden");
    renderCatalog();
    try { window.scrollTo(0, 0); } catch (e) {}
    openLetter(true);
  }

  /* Yo'lning barcha qadamlari - YAGONA MANBA. Xat kundalik sifatida hammasini
     ko'rsatadi, xiyobon esa faqat o'zidagilarini (`alley: true`). */
  function jrSteps() {
    var w = jrWandNow(), rode = jrGet(TRAIN_KEY), sorted = hasHouse();
    var vault = walHas("vault");
    return [
      { icon: "bank", done: vault, place: al("s0p"), title: al("s0t"),
        sub: vault ? al("s0d").replace("%s", walSum()) : al("s0s"), cta: al("s0c"),
        go: alleyGo(openVault) },
      { icon: "wand", done: !!w, place: al("s1p"), title: al("s1t"),
        sub: !vault ? al("s1l") : ((w && wandLabel(w, lang)) || al("s1s")), cta: al("s1c"), lock: !vault,
        go: alleyGo(jrWand) },
      { icon: "train", done: !!w && rode, place: al("s2p"), title: al("s2t"),
        sub: !w ? al("s2l") : (rode ? al("s2d") : al("s2s")), cta: al("s2c"),
        lock: !w,
        go: function () { closeLetter(); openTrain(); } },
      { icon: "castle", done: sorted, place: al("s3p"), title: al("s3t"),
        sub: (w && rode) || sorted ? al("s3s") : al("s3l"), cta: al("s3c"),
        go: function () { closeLetter(); jrSort(); } }
    ];
  }

  /* Diagon xiyobonidagi ish (Gringotts, Olivander): birinchi marta g'isht devor ochiladi,
     keyin to'g'ri joyning o'ziga kiriladi. Alohida "xiyobon ro'yxati" ekrani yo'q -
     ro'yxat maktubning o'zida (egasi, 2026-10-03). "alley" qadami baribir yoziladi. */
  function alleyGo(fn) {
    return function () {
      var birinchi = false;
      try { birinchi = window.localStorage.getItem(TK("hp_onb_alley")) !== "1"; } catch (e) {}
      function kir() { closeLetter(); jrHideAll(); onbStep("alley"); fn(); }
      if (birinchi) { playGate(kir); } else { kir(); }
    };
  }

  // Maktubdagi tugma yozuvi: navbatdagi joy nomi
  function jrNextLabel() {
    if (!walHas("vault")) { return al("s0c"); }
    if (!jrWandNow()) { return al("nxWand"); }
    if (!jrGet(TRAIN_KEY)) { return al("nxTrain"); }
    return al("nxSort");
  }

  // Birinchi bajarilmagan qadam - hozir qilinishi kerak bo'lgani
  function jrNext(steps) {
    for (var i = 0; i < steps.length; i++) { if (!steps[i].done) { return steps[i]; } }
    return null;
  }

  function jrWand() {
    jrHideAll();
    startWand();
    journey = "wand";
  }

  function jrSort() {
    trStop();
    jrHideAll();
    startSorting();
    journey = "house";
  }

  // ---------------------------------------------------------------- maktub
  var ltVaqt = 0;               // maktub ochilgan payt: ustma-ust bosilgan ikkinchi barmoq darhol keyingi joyga olib ketmasin
  function ltErta() { return Date.now() - ltVaqt < 450; }
  function openLetter(readOnly) {
    ltVaqt = Date.now(); tovush("xat");
    // Qayta o'qish (readOnly) emas, haqiqiy yo'l boshlanishi - voronkaning
    // birinchi qadami. Davom etganlar "alley" bilan ajraladi.
    if (!readOnly) { onbStep("letter"); }
    var u = tgUser();
    var name = u ? (u.first_name || fullName(u)) : T[lang].guest;
    $("lt-seal").textContent = al("seal");
    $("lt-school").textContent = al("school");
    $("lt-hi").textContent = al("hi").replace("%s", name);
    $("lt-body").textContent = al("body") + "\n" + (readOnly && hasHouse() ? al("ltReHint") : al("mins"));
    ltPath(readOnly);
    $("lt-share").innerHTML = hubSvg(AL_ICONS.share) + "<span>" + al("share") + "</span>";
    // Saralangan odam uchun maktub - esdalik: asosiy tugmaning o'zi "ulashish", pastda faqat "Yopish"
    $("lt-share").classList.toggle("hidden", !!readOnly && hasHouse());
    $("lt-sign").textContent = al("sign");
    // Qayta o'qiyotganda pastdagi tugma "Yopish" bo'ladi
    $("lt-later").textContent = readOnly ? al("close") : al("later");
    $("lt").scrollTop = 0;
    $("lt").classList.remove("hidden");
    ltFit();
    if (!readOnly && !ovH.xat) { ovH.xat = true; ovoz("MAKTUB", 900, $("lt")); }      // bir kirishda bir marta: yo'l davomida maktubga qayta-qayta qaytiladi
  }

  /* Xat BITTA EKRANGA sig'ishi kerak: Telegram'da pastga surish ilovani
     yopib yuborardi va odam xatni o'qiy olmasdi. Sig'masa yozuvlar ikki
     bosqichda kichrayadi (.lt-sm -> .lt-xs). */
  function ltFit() {
    var box = $("lt"), card = document.querySelector(".lt-card");
    if (!box || !card) { return; }
    card.classList.remove("lt-sm", "lt-xs");
    var joy = box.clientHeight - 48;        // tepa/past bo'shlig'i
    if (card.offsetHeight <= joy) { return; }
    card.classList.add("lt-sm");
    if (card.offsetHeight > joy) { card.classList.add("lt-xs"); }
  }

  function closeLetter() { $("lt").classList.add("hidden"); }

  /* Xatni ulashish. Server ismga qarab 9:16 rasm yasaydi (bir marta), keyin:
       1) Telegram Stories (7.8+) - eng yaxshisi;
       2) chatga tayyor xabar (8.0+);
       3) oddiy havola (eski Telegram).
     Rasm manzili tokenli - unda ism ham, odam raqami ham yo'q. */
  var API_XAT = "https://bot.tizimshunos.uz/api/xat";
  var xatBor = null;            // {url, share_id} - bir marta so'raladi
  var xatBand = false;

  function xatOl(done) {
    if (xatBor) { done(xatBor); return; }
    var d = chatInitData();
    if (!d || !window.fetch) { done(null); return; }
    fetch(API_XAT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Telegram-Init-Data": d },
      body: JSON.stringify({ lang: lang })
    }).then(function (r) { return r.json(); })
      .then(function (res) {
        xatBor = (res && res.ok && res.url) ? res : null;
        done(xatBor);
      })["catch"](function () { done(null); });
  }

  function xatStory(url, matn, tugma) {
    var params = { text: matn || al("shareStory") };
    try {
      // Havolali tasma faqat Premium hisoblarda ishlaydi - bo'lmasa havolasiz
      tg.shareToStory(url, {
        text: params.text,
        widget_link: { url: "https://t.me/" + BOT + "/catalog?startapp=olam",
                       name: tugma || al("shareBtn") }
      });
      return true;
    } catch (e) {}
    try { tg.shareToStory(url, params); return true; } catch (e) {}
    return false;
  }

  function ltShare() {
    if (xatBand) { return; }
    xatBand = true;
    var kut = showToast(al("shareWait"));
    xatOl(function (res) {
      xatBand = false;
      dismissNote(kut);
      if (!res) { showToast(al("shareErr"), "err"); return; }
      rasmUlash(res);
    });
  }

  // Tayyor rasmni ulashadi: Stories -> chatga tayyor xabar -> oddiy havola (eski Telegram)
  function rasmUlash(res, matn, tugma) {
    try { sqDone("share"); } catch (e) {}
    var story = false, chat = false;
    try { story = !!(tg && tg.shareToStory && tg.isVersionAtLeast && tg.isVersionAtLeast("7.8")); } catch (e) {}
    try { chat = !!(tg && tg.shareMessage && tg.isVersionAtLeast && tg.isVersionAtLeast("8.0")); } catch (e) {}

    if (story && xatStory(res.url, matn, tugma)) { return; }
    if (chat && res.share_id) {
      try { tg.shareMessage(res.share_id, function () {}); return; } catch (e) {}
    }
    // Eng eski holat: rasmni shunchaki ochamiz - odam o'zi saqlaydi
    try { tg.openLink ? tg.openLink(res.url) : window.open(res.url, "_blank"); }
    catch (e) { showToast(al("shareErr"), "err"); }
  }

  /* Fakultetni ulashish (egasi, 2026-10-04): server odamning ismi va fakulteti bilan 9:16 rasm
     yasaydi (hpuy.py); fakultet serverdan olinadi. Ulashish usuli - maktubdagi kabi. */
  var API_UY = "https://bot.tizimshunos.uz/api/uy";
  var uyBor = null, uyBand = false;

  function uyShare() {
    if (uyBand) { return; }
    var d = chatInitData();
    if (!d || !window.fetch) { showToast(al("shareErr"), "err"); return; }
    if (uyBor) { rasmUlash(uyBor, al("uyStory"), al("uyBtn")); return; }
    uyBand = true;
    var kut = showToast(al("uyWait"));
    fetch(API_UY, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Telegram-Init-Data": d },
      body: JSON.stringify({ lang: lang, house: validHouse(cupMe().house || house) || "" })
    }).then(function (r) { return r.json(); })
      .then(function (res) {
        uyBand = false;
        dismissNote(kut);
        if (!(res && res.ok && res.url)) { showToast(al("shareErr"), "err"); return; }
        uyBor = res;
        rasmUlash(res, al("uyStory"), al("uyBtn"));
      })["catch"](function () { uyBand = false; dismissNote(kut); showToast(al("shareErr"), "err"); });
  }

  /* Xatdagi yo'l kundaligi: bajarilgani ✓ bo'lib chiziladi, navbatdagisi
     ajralib turadi va bosilsa o'sha ishga olib boradi, qolganlari qulflangan. */
  function ltPath(readOnly) {
    var box = $("lt-list");
    box.innerHTML = "";
    var steps = jrSteps(), next = jrNext(steps), done = 0;
    // Esdalik: fakultetga tushgan odam maktubni qayta ochsa, yo'l bosib o'tilgan bo'ladi
    // (yo'l paydo bo'lishidan oldin saralanganlarda ham) va tugma ulashadi.
    var esdalik = !!readOnly && hasHouse();
    if (esdalik) {
      // Bosib o'tilgan yo'lni qayta tomosha qilsa bo'ladi (egasi, 2026-10-03): eski
      // saralanganlar yangi komiks yo'lni ko'rsin. Hech narsa o'zgarmaydi (jrQayta).
      var qayta = [openVault, jrWand, openTrain, jrSort];
      steps.forEach(function (st, i) { st.done = true; st.sub = al("ltRe"); st.re = qayta[i]; });
      next = null;
    }

    steps.forEach(function (st) {
      if (st.done) { done++; }
      var on = (st === next);
      var el = jrEl("button", "lt-step " + (st.done ? "done" : on ? "on" : "lock") + (st.re ? " lt-re" : ""));
      el.type = "button";
      var mk = jrEl("span", "lt-mk");
      mk.innerHTML = st.done ? hubSvg(AL_ICONS.check) : alIcon(st.icon);
      el.appendChild(mk);
      var tx = jrEl("span", "lt-st");
      tx.appendChild(jrEl("span", "lt-st-t", st.title));
      // Qulflangan qadamlarda izoh yozilmaydi: kundalik bitta ekranga sig'sin
      if ((on || st.done) && st.sub) { tx.appendChild(jrEl("span", "lt-st-s", st.sub)); }
      el.appendChild(tx);
      el.onclick = function () {
        if (ltErta()) { return; }
        if (on) { jrSet(LETTER_KEY); st.go(); return; }
        if (st.re) { jrQayta = true; closeLetter(); try { closeOwl(); } catch (e) {} st.re(); return; }
        if (st.done) { return; }
        el.classList.remove("shake");
        try { void el.offsetWidth; } catch (e) {}
        el.classList.add("shake");
        try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("warning"); } } catch (e) {}
      };
      box.appendChild(el);
    });

    $("lt-prog-b").style.width = Math.round(done / steps.length * 100) + "%";

    // Asosiy tugma har doim navbatdagi ishni bajaradi
    var go = $("lt-go");
    if (esdalik) {
      go.textContent = al("shareBig");
      go.onclick = ltShare;
    } else if (!next) {
      go.textContent = al("close");
      go.onclick = closeLetter;
    } else {
      // Tugma qayerga olib borishini aytadi; birinchi qadamda - "Diagon xiyoboniga yo'l olish"
      go.textContent = walHas("vault") ? jrNextLabel() : al("go");
      go.onclick = function () {
        if (ltErta()) { return; }
        jrSet(LETTER_KEY);
        next.go();
      };
    }
  }

  /* ---------------------------------------------------------------- GRINGOTTS HAMYONI
     Onboarding iqtisodi: xona ochilganda 25 galleon beriladi, tayoqcha
     shundan sotib olinadi, bilet bepul (Xagrid beradi).
     Haqiqiy holat SERVERDA (hpcup), bu yerda faqat nusxasi turadi. */
  var API_WALLET = "https://bot.tizimshunos.uz/api/wallet";
  var wal = null;              // {galleons, vault, wand, ticket, prices}
  var PRICE_FALLBACK = { wand: 7 };

  function walHas(k) { return !!(wal && wal[k]); }
  function walSum() { return wal ? (wal.galleons || 0) : 0; }

  // Mahalliy sinov (localhost, imzo yo'q): hamyon shu qurilmada yuradi.
  // Jonli Telegram'da bu yo'l ISHLAMAYDI - haqiqiy holat serverdan keladi.
  function walLocal(action, item) {
    var key = TK("hp_wal_demo"), w;
    try { w = JSON.parse(window.localStorage.getItem(key) || "null"); } catch (e) { w = null; }
    if (!w) { w = { galleons: 0, vault: false, wand: false, ticket: false, prices: PRICE_FALLBACK }; }
    var res = { ok: true, wallet: w };
    if (action === "vault" && !w.vault) { w.vault = true; w.galleons += 25; res["new"] = true; }
    else if (action === "buy") {
      var narx = item === "wand" ? w.prices.wand : 0;
      if (!narx || w.wand || w.galleons < narx) { res.ok = false; }
      else { w.galleons -= narx; w.wand = true; }
    } else if (action === "ticket") {
      if (!w.wand) { res.ok = false; } else { w.ticket = true; }
    }
    try { window.localStorage.setItem(key, JSON.stringify(w)); } catch (e) {}
    wal = w;
    return res;
  }

  function walIsLocal() {
    return !chatInitData() && (window.location.hostname === "localhost"
      || window.location.hostname === "127.0.0.1" || window.location.protocol === "file:");
  }

  // Serverga murojaat. Javob kelmasa (masalan tarmoq uzilsa) - jim o'tadi.
  function walApi(action, item, done) {
    if (walIsLocal()) {
      var res = walLocal(action, item);
      setTimeout(function () { done && done(res); }, 40);
      return;
    }
    var d = chatInitData();
    if (!d || !window.fetch) { done && done(null); return; }
    hpPost(API_WALLET, { action: action, item: item || "" }).then(function (r) { return r.json(); })
      .then(function (res) {
        if (res && res.wallet) { wal = res.wallet; }
        done && done(res);
      })["catch"](function () { done && done(null); });
  }

  // Yo'ldagi tugma jim qolmasin: amal o'tmasa sababi aytiladi. "tez" (ustma-ust bosilgan) - o'zi bir marta qayta uradi.
  // true qaytsa - hammasi joyida, davom etsa bo'ladi.
  function walOtdi(res) {
    if (res && res.ok) { return true; }
    showToast(al(!res ? "walNet" : (res.error === "tayoqcha" || res.error === "vault") ? "walQad" : "walErr"), "err");
    return false;
  }
  function walSorov(action, item, done) {
    walApi(action, item, function (res) {
      if (!(res && res.error === "tez")) { done(res); return; }
      setTimeout(function () { walApi(action, item, done); }, 1200);
    });
  }

  function walLoad(done) { walApi("get", null, function () { done && done(); }); }

  /* ---------- Gringotts: komiks kabi - rasmli sahnalar birin-ketin ochiladi ---------- */
  // Har sahna odam tugmani bosganda ochiladi, oldingilari tepada qoladi (egasi, 2026-10-03:
  // "komiks o'qigandek mazza qilsin"). Rasmlar img/yol/gr1..4.jpg - dizayn tizimidagi uslubda.
  var grTimer = null;
  var GR_IMG = ["img/yol/gr1.jpg", "img/yol/gr2.jpg", "img/yol/gr3.jpg", "img/yol/gr4.jpg"];

  function grStop() { if (grTimer) { clearInterval(grTimer); grTimer = null; } }

  function openVault() {
    grStop();
    jrHideAll();
    $("scr-vault").classList.remove("hidden");
    $("gr-back").innerHTML = hubSvg(AL_ICONS.back);
    $("gr-back").setAttribute("aria-label", al("title"));
    $("gr-kick").textContent = al("grKick");
    $("gr-title").textContent = al("grTitle");
    try { window.scrollTo(0, 0); } catch (e) {}
    var st = $("gr-stage");
    st.className = "hk";
    st.innerHTML = "";
    if (walHas("vault") && !jrQayta) { grVault(false); return; }
    GR_IMG.forEach(hkYukla);
    hkTugma(grSahna(0, al("grP1")), al("grGo"), function () {
      hkTugma(grSahna(1, al("grP2")), al("grGo2"), function () {
        hkTugma(grSahna(2, al("grP3")), al("grOpen"), function (b) {
          if (jrQayta) { b.disabled = true; grVault(true); return; }
          b.disabled = true;
          b.classList.add("kut");
          walSorov("vault", null, function (res) {
            b.classList.remove("kut");
            if ($("scr-vault").classList.contains("hidden")) { return; }
            if (!walOtdi(res)) { b.disabled = false; return; }
            try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("success"); } } catch (e) {} tovush("galleon");
            onbStep("gringotts");
            grVault(true);
          });
        }, "", true);
      });
    });
  }

  // Bitta sahna (hk* dvigateli - js/08-saralash.js) va tepadagi yo'l chizig'i
  function grSahna(i, text, cls) {
    var sh = hkSahna($("gr-stage"), { rasm: GR_IMG[i], matn: text, cls: cls });
    hkYol("gr-yol", i + 1, GR_IMG.length);
    if ($("gr-stage").children.length > 1) { hkOt(sh.s); }
    return sh;
  }

  // Oxirgi sahna: ochiq xona va galleonlar (qayta kirganda faqat shu ko'rinadi)
  function grVault(yangi) {
    grStop();
    var sh = grSahna(3, "", "hk-xazina"), c = sh.ich, jami = walSum();
    if (!yangi) { hkYol("gr-yol", 0, 0); }
    var sum = jrEl("div", "gr-sum", yangi ? "0" : String(jami));
    var num = sum.firstChild;
    sum.appendChild(jrEl("small", "", al("grGot")));
    // Qayta ko'rishda xonasi yo'q (eski) odamga "0 galleon" ko'rsatilmaydi
    if (!(jrQayta && !walHas("vault"))) { c.appendChild(sum); }
    c.appendChild(jrEl("p", "hk-m qisqa", al("grDone")));
    ovoz(al("grDone"), yangi ? 1200 : 300, sh.s);
    if (yangi && jami > 0) {
      // Tangalar sanaladi: 0 dan jamigacha
      var n = 0;
      grTimer = setInterval(function () {
        n++;
        num.nodeValue = String(n);
        if (n >= jami) { grStop(); }
      }, Math.max(30, Math.round(1300 / jami)));
    }
    var narx = wal && wal.prices && wal.prices.wand;
    if (narx && !jrWandNow() && !jrQayta) { c.appendChild(jrEl("p", "hk-izoh", al("grWand").replace("{n}", narx))); }
    // Ish bitdi - maktubdagi ro'yxatga qaytiladi, odam u yerdan o'zi davom etadi
    // (egasi, 2026-10-03: uzluksiz o'tish shoshirib qo'ydi).
    hkTugma(sh, al("ltBack"), jrHome);
    if (yangi) { renderWorldBtn(); }
  }

  // ---------------------------------------------------------------- 9¾ platforma
  function trStop() {
    if (trTimer) { clearTimeout(trTimer); trTimer = null; }
  }

  // Komiks kabi: sahnalar odam bosganda birin-ketin ochiladi (rasmlar img/yol/pl1..5.jpg)
  var TR_IMG = ["img/yol/pl1.jpg", "img/yol/pl2.jpg", "img/yol/pl3.jpg", "img/yol/pl4.jpg", "img/yol/pl5.jpg"];

  // Sahna va uning tugmasi; tugma ustida ixtiyoriy izoh
  function trSahna(i, text, tugma, fn, izoh, qolsin) {
    var sh = hkSahna($("trn-stage"), { rasm: TR_IMG[i], matn: text, ovoz: [text, izoh] });
    if (izoh) { sh.ich.appendChild(jrEl("p", "hk-izoh", izoh)); }
    hkYol("trn-yol", i + 1, TR_IMG.length);
    hkTugma(sh, tugma, fn, "", qolsin);
    if (i > 0) { hkOt(sh.s); }
  }

  function openTrain() {
    // Tayoqchasiz platformaga chiqib bo'lmaydi
    if (!jrWandNow() && !jrQayta) { jrHome(); return; }
    trStop();
    jrHideAll();
    $("scr-train").classList.remove("hidden");
    try { window.scrollTo(0, 0); } catch (e) {}
    $("trn-back").innerHTML = hubSvg(AL_ICONS.back);
    $("trn-back").setAttribute("aria-label", al("title"));
    $("trn-kick").textContent = al("s2p");
    $("trn-title").textContent = al("s2t");
    var stage = $("trn-stage");
    stage.className = "hk";
    stage.innerHTML = "";
    TR_IMG.forEach(hkYukla);
    var lines = TR_LINES[lang] || TR_LINES.uz;
    var bilet = walHas("ticket") && !jrQayta;     // qayta ko'rishda Xagrid sahnasi yana ko'rsatiladi

    // 1) Kings Kross: bilet alohida ekran emas - Xagrid uni shu yerda beradi
    trSahna(0, bilet ? al("trP1") : al("tkSay"), bilet ? al("trGo") : al("trTake"), function (b) {
      b.disabled = true;
      if (bilet || jrQayta) { poyezd(); return; }
      b.classList.add("kut");
      // "wand" - tayoqcha qo'lda: xarid so'rovi yo'lda yo'qolgan bo'lsa, server uni shu yerda yozib qo'yadi
      walSorov("ticket", "wand", function (res) {
        b.classList.remove("kut");
        if ($("scr-train").classList.contains("hidden")) { return; }
        if (!walOtdi(res)) {
          b.disabled = false;
          if (res && (res.error === "tayoqcha" || res.error === "vault")) { jrHome(); }
          return;
        }
        onbStep("ticket");
        renderWorldBtn();
        poyezd();
      });
    }, bilet ? al("trP2") : al("trP1"), true);

    // 2) Devor ortida - qirmizi paravoz
    function poyezd() { trSahna(1, lines[0] + " " + lines[1], al("trBoard"), kupe); }
    // 3) Kupe: deraza ortida tog'lar, shirinlik aravachasi
    function kupe() { trSahna(2, lines[2], al("trOn"), kol); }
    // 4) Qora ko'l va qayiqlar
    function kol() { trSahna(3, lines[3] + " " + lines[4], al("trIn"), zal); }
    // 5) Katta zal: yo'l shu yerda tugaydi, saralanish - maktubdagi keyingi qadam
    function zal() {
      if (!jrQayta) { jrSet(TRAIN_KEY); onbStep("train"); }
      $("trn-kick").textContent = al("s3p");
      $("trn-title").textContent = al("s3t");
      trSahna(4, lines[5], al("ltBack"), jrHome, al("arrS"));
      try { if (tg && tg.HapticFeedback) { tg.HapticFeedback.notificationOccurred("success"); } } catch (e) {}
    }
  }

  // ---------------------------------------------------------------- 9¾ eshigi
  // Diagon Alley ravog'i ruhida: g'isht devor paydo bo'ladi, tayoqcha uch g'ishtga
  // tegadi, keyin g'ishtlar o'rtadan chetga qarab bittalab ichkariga buklanib,
  // ravoq ochiladi. Ovoz (snd/gate.m4a, tools/soundgen.py s_gate) shu vaqtlarga
  // moslangan - GATE_* ni o'zgartirsangiz, ovozni ham qayta yarating.
  var GATE_FADE = 160, GATE_TAPS = [200, 290, 380], GATE_SWAP = 520, GATE_OPEN = 820;
  var gateSnd = { ctx: null, data: null, buf: null };
  var gateBusy = false;

  function gatePreload() {
    if (gateSnd.buf || gateSnd.data || !window.fetch) { return; }
    gateSnd.data = true;   // yuklanmoqda
    fetch("snd/gate.m4a?v=2").then(function (r) { return r.arrayBuffer(); })
      .then(function (d) { gateSnd.data = d; })["catch"](function () { gateSnd.data = null; });
  }

  function gateSound(t0) {
    try {
      // iPhone jim rejimda bo'lsa, eshik ham jim ochiladi
      if (navigator.audioSession) { navigator.audioSession.type = "ambient"; }
      if (!gateSnd.ctx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) { return; }
        gateSnd.ctx = new AC();
      }
      var ctx = gateSnd.ctx;
      if (ctx.state === "suspended") { ctx.resume(); }
      var play = function (buf) {
        var late = (Date.now() - t0) / 1000;
        if (late > 0.35) { return; }   // juda kechiksa, ovoz animatsiyadan ajralib qoladi
        var src = ctx.createBufferSource();
        src.buffer = buf;
        src.connect(ctx.destination);
        src.start(0, late);
      };
      if (gateSnd.buf) { play(gateSnd.buf); return; }
      if (gateSnd.data && gateSnd.data.byteLength) {
        var d = gateSnd.data;
        gateSnd.data = null;             // decodeAudioData buferni o'zlashtirib oladi
        ctx.decodeAudioData(d, function (buf) { gateSnd.buf = buf; play(buf); }, function () {});
      } else { gatePreload(); }
    } catch (e) {}
  }

  function gateRound(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r);
    g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r);
    g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y);
    g.closePath();
  }

  // Bir necha xil g'isht (rang, dog'lar, qirralar) - devor bir xil ko'rinmasin.
  function gateSprites(bw, bh, sc) {
    var bases = [[122, 58, 40], [106, 50, 36], [134, 68, 46], [96, 46, 34],
                 [118, 64, 44], [140, 76, 52], [102, 56, 42], [128, 54, 38]];
    return bases.map(function (b) {
      var c = document.createElement("canvas");
      c.width = Math.ceil(bw * sc); c.height = Math.ceil(bh * sc);
      var g = c.getContext("2d");
      g.scale(sc, sc);
      var gr = g.createLinearGradient(0, 0, 0, bh);
      gr.addColorStop(0, "rgb(" + (b[0] + 18) + "," + (b[1] + 10) + "," + (b[2] + 8) + ")");
      gr.addColorStop(1, "rgb(" + (b[0] - 24) + "," + (b[1] - 15) + "," + (b[2] - 11) + ")");
      g.fillStyle = gr;
      gateRound(g, 0, 0, bw, bh, 2.5);
      g.fill();
      for (var i = 0; i < 30; i++) {
        var r = Math.random() * 2.2 + 0.6;
        g.fillStyle = Math.random() < 0.55 ? "rgba(0,0,0," + (Math.random() * 0.22).toFixed(3) + ")"
                                           : "rgba(255,222,190," + (Math.random() * 0.1).toFixed(3) + ")";
        g.fillRect(Math.random() * bw, Math.random() * bh, r, r);
      }
      g.fillStyle = "rgba(255,215,180,.14)"; g.fillRect(2, 0.5, bw - 4, 1.2);
      g.fillStyle = "rgba(0,0,0,.3)"; g.fillRect(2, bh - 1.8, bw - 4, 1.8);
      return c;
    });
  }

  function gateLayout(W, H) {
    var bh = Math.max(24, Math.round(H / 30)), bw = Math.round(bh * 2.3), gap = 3;
    var cw = bw + gap, ch = bh + gap, cx = W / 2, cy = H * 0.55;
    var bricks = [], dust = [], maxd = 0;
    for (var r = 0; r * ch < H + ch; r++) {
      var off = r % 2 ? -cw / 2 : -cw;
      for (var c = 0; off + c * cw < W + cw; c++) {
        var x = off + c * cw, y = r * ch - gap;
        var dx = (x + bw / 2 - cx) / (W * 0.5), dy = (y + bh / 2 - cy) / (H * 0.62);
        var d = Math.sqrt(dx * dx + dy * dy);
        if (d > maxd) { maxd = d; }
        bricks.push({ x: x, y: y, d: d, sp: Math.floor(Math.random() * 8),
                      rot: (Math.random() - 0.5) * 0.6, j: Math.random() * 0.05 });
      }
    }
    bricks.forEach(function (b) { b.d /= maxd; });
    // tayoqcha tegadigan uch g'isht - o'rtaga eng yaqinlari
    var near = bricks.slice().sort(function (a, b) { return a.d - b.d; }).slice(0, 3);
    // surilgan g'isht ortidan ko'tariladigan chang
    bricks.forEach(function (b, k) {
      if (k % 3) { return; }
      var n = 2;
      while (n--) {
        var ang = Math.atan2(b.y + bh / 2 - cy, b.x + bw / 2 - cx) + (Math.random() - 0.5) * 1.2;
        var sp = 20 + Math.random() * 60;
        dust.push({ x: b.x + Math.random() * bw, y: b.y + Math.random() * bh,
                    vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 15,
                    t0: b.d * 0.55 + b.j + 0.12, life: 0.35 + Math.random() * 0.3, r: 1 + Math.random() * 2 });
      }
    });
    return { W: W, H: H, bw: bw, bh: bh, gap: gap, cx: cx, cy: cy, bricks: bricks, near: near, dust: dust };
  }

  function gateFrame(st, now) {
    var g = st.g, W = st.W, H = st.H, bw = st.bw, bh = st.bh, gap = st.gap, t = now - st.t0;
    var cw = bw + gap, ch = bh + gap;
    g.setTransform(st.sc, 0, 0, st.sc, 0, 0);
    g.globalAlpha = 1;
    g.globalCompositeOperation = "source-over";
    g.clearRect(0, 0, W, H);
    var i, b, big = Math.max(W, H);

    if (t < GATE_SWAP) {
      g.globalAlpha = Math.min(1, t / GATE_FADE);
      g.fillStyle = "#1b120d";
      g.fillRect(0, 0, W, H);
      for (i = 0; i < st.bricks.length; i++) {
        b = st.bricks[i];
        var k = st.near.indexOf(b), push = 0;
        if (k >= 0) {
          var tt = t - GATE_TAPS[k];
          if (tt >= 0 && tt < 140) { push = Math.sin(tt / 140 * Math.PI); }
        }
        if (push) {
          var s1 = 1 - push * 0.08;
          g.drawImage(st.sp[b.sp], b.x + bw * (1 - s1) / 2, b.y + bh * (1 - s1) / 2, bw * s1, bh * s1);
        } else {
          g.drawImage(st.sp[b.sp], b.x, b.y, bw, bh);
        }
      }
      g.globalAlpha = Math.min(1, t / GATE_FADE);
      g.fillStyle = st.vig;
      g.fillRect(0, 0, W, H);
      // tayoqcha uchqunlari
      g.globalCompositeOperation = "lighter";
      for (k = 0; k < 3; k++) {
        var ta = (t - GATE_TAPS[k]) / 260;
        if (ta < 0 || ta > 1) { continue; }
        b = st.near[k];
        var gx = b.x + bw / 2, gy = b.y + bh / 2, rad = 30 + ta * 50;
        var sg = g.createRadialGradient(gx, gy, 0, gx, gy, rad);
        sg.addColorStop(0, "rgba(255,236,190," + (0.9 * (1 - ta)).toFixed(3) + ")");
        sg.addColorStop(0.35, "rgba(240,180,90," + (0.45 * (1 - ta)).toFixed(3) + ")");
        sg.addColorStop(1, "rgba(240,180,90,0)");
        g.fillStyle = sg;
        g.fillRect(gx - rad, gy - rad, rad * 2, rad * 2);
      }
      return;
    }

    var p = (t - GATE_SWAP) / GATE_OPEN;
    for (i = 0; i < st.bricks.length; i++) {
      b = st.bricks[i];
      var q = (p - b.d * 0.55 - b.j) / 0.42;
      if (q >= 1) { continue; }
      q = q < 0 ? 0 : q;
      // qorishma (g'isht orasidagi chok) g'ishtdan tezroq yo'qoladi
      var mq = Math.min(1, q * 1.8);
      if (mq < 1) {
        g.globalAlpha = 1 - mq;
        g.fillStyle = "#1b120d";
        g.fillRect(b.x - gap / 2, b.y - gap / 2, cw, ch);
      }
      var e = q * q, s2 = 1 - e * 0.88;
      var ox = (b.x + bw / 2 - st.cx) / W * 26 * e, oy = (b.y + bh / 2 - st.cy) / H * 26 * e;
      g.globalAlpha = 1 - e;
      g.save();
      g.translate(b.x + bw / 2 + ox, b.y + bh / 2 + oy);
      if (e) { g.rotate(b.rot * e); g.scale(s2, s2); }
      g.drawImage(st.sp[b.sp], -bw / 2, -bh / 2, bw, bh);
      if (e > 0.02) {
        g.globalAlpha = (1 - e) * e * 1.6;
        g.fillStyle = "#000";
        g.fillRect(-bw / 2, -bh / 2, bw, bh);
      }
      g.restore();
    }
    g.globalAlpha = Math.max(0, 1 - p * 1.6);
    g.fillStyle = st.vig;
    g.fillRect(0, 0, W, H);
    // chang
    g.globalAlpha = 1;
    for (i = 0; i < st.dust.length; i++) {
      var ds = st.dust[i], age = p - ds.t0;
      if (age < 0 || age > ds.life) { continue; }
      var sec = age * GATE_OPEN / 1000;
      g.fillStyle = "rgba(214,176,136," + (0.55 * (1 - age / ds.life)).toFixed(3) + ")";
      g.fillRect(ds.x + ds.vx * sec, ds.y + ds.vy * sec, ds.r, ds.r);
    }
    // ravoq ortidan iliq tilla nur
    if (p < 0.6) {
      var fl = Math.sin(p / 0.6 * Math.PI);
      var fr = big * (0.25 + p * 0.7);
      var fg = g.createRadialGradient(st.cx, st.cy, 0, st.cx, st.cy, fr);
      fg.addColorStop(0, "rgba(255,226,160," + (0.42 * fl).toFixed(3) + ")");
      fg.addColorStop(0.4, "rgba(231,170,80," + (0.2 * fl).toFixed(3) + ")");
      fg.addColorStop(1, "rgba(231,170,80,0)");
      g.globalCompositeOperation = "lighter";
      g.fillStyle = fg;
      g.fillRect(0, 0, W, H);
    }
  }

  function playGate(after) {
    var gate = $("w-gate"), cv = $("w-gate-cv");
    var slow = false;
    try { slow = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
    catch (e) { slow = false; }
    if (!gate || !cv || !cv.getContext || slow) { after(); return; }
    if (gateBusy) { return; }
    gateBusy = true;

    var t0 = Date.now();
    if (tovH.yoqiq) { gateSound(t0); }
    var W = window.innerWidth, H = window.innerHeight, sc = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(W * sc);
    cv.height = Math.round(H * sc);
    var st = gateLayout(W, H);
    st.g = cv.getContext("2d");
    st.sc = sc;
    st.t0 = t0;
    st.sp = gateSprites(st.bw, st.bh, sc);
    st.vig = st.g.createRadialGradient(st.cx, st.cy, Math.min(W, H) * 0.2, st.cx, st.cy, Math.max(W, H) * 0.75);
    st.vig.addColorStop(0, "rgba(0,0,0,0)");
    st.vig.addColorStop(1, "rgba(0,0,0,.62)");
    st.live = true;

    gate.className = "wgate";
    gate.style.pointerEvents = "auto";   // animatsiya paytida ikkinchi bosish o'tmasin
    var raf = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };
    (function loop() {
      if (!st.live) { return; }
      gateFrame(st, Date.now());
      raf(loop);
    })();
    // rAF ekran yashiringanda to'xtashi mumkin - asosiy qadamlar setTimeout da
    setTimeout(after, GATE_SWAP);
    setTimeout(function () {
      st.live = false;
      gate.className = "wgate hidden";
      gate.style.pointerEvents = "";
      cv.width = cv.height = 1;
      gateBusy = false;
    }, GATE_SWAP + GATE_OPEN + 60);
  }

  // ---------------------------------------------------------------- sozlama
  var START_KEY = TK("hp_start");        // "lib" (kutubxona) yoki "world" (xarita)

  function readStart() {
    try { return window.localStorage.getItem(START_KEY) === "world" ? "world" : "lib"; }
    catch (e) { return "lib"; }
  }

  function saveStart(v) {
    try { window.localStorage.setItem(START_KEY, v); } catch (e) {}
  }

  var W_SET_TX = {
    title: { uz: "Ilova ochilganda", ru: "При открытии", en: "When the app opens" },
    note: {
      uz: "Xarita tanlansa, ilovani ochganingizda to'g'ridan-to'g'ri sehrli olamga tushasiz.",
      ru: "Если выбрать карту, приложение будет открываться сразу в волшебном мире.",
      en: "Choose the map and the app will open straight into the wizarding world."
    },
    lib: { uz: "Kutubxona", ru: "Библиотека", en: "Library" },
    map: { uz: "Xarita", ru: "Карта", en: "Map" },
    close: { uz: "Yopish", ru: "Закрыть", en: "Close" }
  };

  function renderWorldSettings() {
    var cur = readStart();
    $("w-set-title").textContent = W_SET_TX.title[lang];
    $("w-set-note").textContent = W_SET_TX.note[lang];
    $("w-set-close").textContent = W_SET_TX.close[lang];
    $("w-set-lib").innerHTML = worldIcon("book") + "<span>" + W_SET_TX.lib[lang] + "</span>";
    $("w-set-map").innerHTML = worldIcon("map") + "<span>" + W_SET_TX.map[lang] + "</span>";
    $("w-set-lib").className = cur === "lib" ? "on" : "";
    $("w-set-map").className = cur === "world" ? "on" : "";
  }

  function openWorldSettings() {
    renderWorldSettings();
    $("w-set").classList.remove("hidden");
  }

  function setStart(v) {
    saveStart(v);
    renderWorldSettings();
  }

  // ---------------------------------------------------------------- sonlar
  function worldChatN() {
    try { return (chatCounts.house || 0) + (chatCounts.global || 0) + (chatCounts.dm || 0); }
    catch (e) { return 0; }
  }

  function worldTasksN() {
    try { return (tasksData && tasksData.tasks) ? tasksData.tasks.length : 0; }
    catch (e) { return 0; }
  }

  // Xarita ochiq bo'lsa sonlarni yangilab turamiz.
  function worldRefresh() {
    var w = $("scr-world");
    if (w && !w.classList.contains("hidden")) { renderWorld(); }
    if (hubVisible()) { hubSoya(); }
  }

  // ---------------------------------------------------------------- qaytish
  // Xaritadan ochilgan ekran "Ortga" bosilganda xaritaga qaytsin.
  var worldFrom = null;

  function worldReturnTo() {
    if (!worldFrom) { return false; }
    var place = worldFrom;
    worldFrom = null;
    ["scr-cup", "scr-tasks", "scr-quiz", "scr-chat", "scr-refs", "scr-prof",
     "scr-chess-hub", "scr-chess-stats", "scr-hall-full", "scr-feed-full"].forEach(function (id) {
      var el = $(id);
      if (el) { el.classList.add("hidden"); }
    });
    if (place === "hub") { openHub(); } else { openWorld(place); }
    return true;
  }

  function worldGuard(fn) {
    return function () {
      if (worldReturnTo()) { return; }
      return fn.apply(this, arguments);
    };
  }

  // ---------------------------------------------------------------- SEHRLI OLAM
  // Uch xarita: olam -> Xogvarts qasri va Diagon xiyoboni. Rasm soatga qarab
  // almashadi: tong 05-07, kun 07-17, oqshom 17-19, tun 19-05.
  var WORLD_ICONS = {
    castle: "M3 21h18 M5 21V9l3-2 3 2v12 M13 21V6l4-3 4 3v18",
    village: "M4 20h16 M6 20v-8l4-3 4 3v8 M14 20v-6l3-2 3 2v6",
    city: "M4 20V8l5-3 5 3v12 M14 20v-7h6v7 M7 11h1 M7 15h1 M11 11h1 M11 15h1 M17 16h1",
    owl: "M12 7c-3.5 0-6 2.8-6 6.5c0 3.5 2.7 6.5 6 6.5s6-3 6-6.5C18 9.8 15.5 7 12 7z M6.5 9.5L4 4l5 2.2 M17.5 9.5L20 4l-5 2.2 M9.5 12.5h.01 M14.5 12.5h.01",
    chat: "M4 5.5h16v10.5H10l-6 4z M8 9.5h8 M8 12.5h5",
    book: "M12 6.5c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5c2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5z M12 6.5v13",
    quiz: "M7 3.5h8l3.5 3.5v13.5h-11.5z M15 3.5v3.5h3.5 M10 11h5.5 M10 14.5h5.5 M10 18h3",
    hall: "M7 3.5h10 M7 20.5h10 M8 3.5c0 4 8 5 8 8.5s-8 4.5-8 8.5 M16 3.5c0 4-8 5-8 8.5s8 4.5 8 8.5",
    chess: "M12 3.8a2.4 2.4 0 1 1 0 4.8a2.4 2.4 0 1 1 0-4.8z M9.6 10.8h4.8 M10.4 10.8l-.9 5.6h5l-.9-5.6 M7.3 20.3h9.4l-1.1-3.9H8.4z",
    wand: "M4 20L15.5 8.5 M15.5 8.5l2-2 M18.5 2.5v3 M21.5 5.5h-3 M20.5 2.5l-1 1 M13 11l-2-2",
    bank: "M3 20h18 M4 20V9h16v11 M12 3l9 6H3z M8 20v-6h3v6 M14 14h3v3h-3z",
    gear: "M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6z M19.4 13.5l1.6 1.2-2 3.4-1.9-.7a7 7 0 0 1-2 1.2l-.3 2h-4l-.3-2a7 7 0 0 1-2-1.2l-1.9.7-2-3.4 1.6-1.2a7 7 0 0 1 0-2.9L3 9.3l2-3.4 1.9.7a7 7 0 0 1 2-1.2l.3-2h4l.3 2a7 7 0 0 1 2 1.2l1.9-.7 2 3.4-1.6 1.2a7 7 0 0 1 0 2.9z",
    back: "M15 6l-6 6 6 6",
    map: "M3.5 6.5l6-2.5 5 2.5 6-2.5v13.5l-6 2.5-5-2.5-6 2.5z M9.5 4v13.5 M14.5 6.5V20"
  };

  var WORLD_SOON = { uz: "Tez orada", ru: "Скоро", en: "Coming soon" };
  var WORLD_MAPS = {
    world: {
      img: "world",
      title: { uz: "Sehrgarlar olami", ru: "Мир волшебников", en: "The Wizarding World" },
      sub: { uz: "Joyni tanlang", ru: "Выберите место", en: "Choose a place" },
      pins: [
        { dot: [22, 12], side: "l", top: 15.5, icon: "castle",
          name: { uz: "Xogvarts", ru: "Хогвартс", en: "Hogwarts" },
          sub: { uz: "6 ta joy", ru: "6 мест", en: "6 places" },
          badge: function () { return worldChatN() + worldTasksN(); },
          go: function () { openWorld("castle"); } },
        { dot: [73, 58], side: "r", top: 61.5, icon: "village", soon: true,
          name: { uz: "Xogsmid", ru: "Хогсмид", en: "Hogsmeade" },
          sub: WORLD_SOON, go: null },
        { dot: [24, 84], side: "l", top: 87.5, icon: "city",
          name: { uz: "London", ru: "Лондон", en: "London" },
          sub: { uz: "Diagon xiyoboni", ru: "Косой переулок", en: "Diagon Alley" },
          go: function () { openWorld("alley"); } }
      ]
    },
    castle: {
      img: "castle", parent: "world",
      title: { uz: "Xogvarts qasri", ru: "Замок Хогвартс", en: "Hogwarts Castle" },
      sub: { uz: "Xonani tanlang", ru: "Выберите комнату", en: "Choose a room" },
      pins: [
        { dot: [50, 9], side: "r", top: 13, icon: "owl",
          name: { uz: "Boyqushxona", ru: "Совятня", en: "Owlery" },
          sub: { uz: "Do'stlarni taklif qilish", ru: "Пригласить друзей", en: "Invite friends" },
          go: function () { worldFrom = "castle"; leaveWorld(true); openRefs(); } },
        { dot: [50, 27], side: "l", top: 24, icon: "chat",
          name: { uz: "Umumiy xona", ru: "Гостиная", en: "Common Room" },
          sub: { uz: "Muloqot", ru: "Общение", en: "Chat" },
          badge: worldChatN,
          go: function () { worldFrom = "castle"; leaveWorld(true); openChat(); } },
        { dot: [50, 43], side: "r", top: 40, icon: "book",
          name: { uz: "Kutubxona", ru: "Библиотека", en: "Library" },
          sub: { uz: "Filmlar", ru: "Фильмы", en: "Films" },
          go: function () { leaveWorld(false); } },
        { dot: [50, 58], side: "l", top: 55, icon: "quiz",
          name: { uz: "Darsxona", ru: "Класс", en: "Classroom" },
          sub: { uz: "Kunlik savol", ru: "Вопрос дня", en: "Daily question" },
          badge: worldTasksN,
          go: function () { worldFrom = "castle"; leaveWorld(true); openTasks(); } },
        { dot: [50, 73], side: "r", top: 70, icon: "hall",
          name: { uz: "Katta zal", ru: "Большой зал", en: "Great Hall" },
          sub: { uz: "Xogvarts kubogi", ru: "Кубок Хогвартса", en: "The House Cup" },
          go: function () { worldFrom = "castle"; leaveWorld(true); openCup(); } },
        { dot: [50, 89], side: "l", top: 86, icon: "chess",
          name: { uz: "Shaxmat kamerasi", ru: "Шахматный зал", en: "Chess Chamber" },
          sub: { uz: "Sehrgar shaxmati", ru: "Волшебные шахматы", en: "Wizard chess" },
          go: function () { worldFrom = "castle"; leaveWorld(true); openChessHub(); } }
      ]
    },
    alley: {
      img: "alley", parent: "world",
      title: { uz: "Diagon xiyoboni", ru: "Косой переулок", en: "Diagon Alley" },
      sub: { uz: "London", ru: "Лондон", en: "London" },
      pins: [
        { dot: [56, 14], side: "l", top: 17, icon: "bank", soon: true,
          name: { uz: "Gringotts", ru: "Гринготтс", en: "Gringotts" },
          sub: WORLD_SOON, go: null },
        { dot: [78, 70], side: "l", top: 74, icon: "wand",
          name: { uz: "Olivander do'koni", ru: "Лавка Олливандера", en: "Ollivanders" },
          sub: { uz: "Tayoqchangizni toping", ru: "Найдите палочку", en: "Find your wand" },
          go: function () { worldFrom = "alley"; leaveWorld(true); if (wand) { openProfile(); } else { startWand(); } } }
      ]
    }
  };

  var worldPlace = "world";

  // Kun qismi: tong 05:00-07:00, kun 07:00-17:00, oqshom 17:00-19:00, tun 19:00-05:00.
  function worldPhase() {
    var h = new Date().getHours();
    if (h >= 7 && h < 17) { return "kun"; }
    if (h >= 17 && h < 19) { return "oqshom"; }
    if (h >= 5 && h < 7) { return "tong"; }
    return "tun";
  }

  function worldIcon(name) {
    if (!WORLD_ICONS[name]) { return ""; }
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" ' +
           'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
           WORLD_ICONS[name] + '"></path></svg>';
  }

  function renderWorld() {
    var map = WORLD_MAPS[worldPlace];
    var bg = $("w-bg");
    var phase = worldPhase();
    bg.onerror = function () {
      // Bu joy uchun shu payt rasmi hali yo'q bo'lsa - kunduzgisi.
      if (this.src.indexOf("_kun.jpg") === -1) { this.src = "img/world/" + map.img + "_kun.jpg"; }
    };
    bg.src = "img/world/" + map.img + "_" + phase + ".jpg";

    $("w-title").textContent = map.title[lang];
    $("w-sub").textContent = map.sub[lang];

    var left = $("w-left");
    var right = $("w-right");
    left.className = "w-glass";
    right.className = "w-glass";
    if (map.parent) {
      left.innerHTML = worldIcon("back") + "<span>" +
                       (lang === "ru" ? "Карта" : (lang === "en" ? "Map" : "Xarita")) + "</span>";
      left.onclick = function () { openWorld(map.parent); };
      right.innerHTML = "";
      right.appendChild(document.createTextNode(meShort()));
      var crest = document.createElement("span");
      paintCrest(crest, house);
      right.appendChild(crest);
      right.onclick = function () { worldFrom = worldPlace; leaveWorld(true); openProfile(); };
    } else {
      left.innerHTML = "";
      left.appendChild(document.createTextNode(meShort()));
      var crest2 = document.createElement("span");
      paintCrest(crest2, house);
      left.appendChild(crest2);
      left.onclick = function () { worldFrom = worldPlace; leaveWorld(true); openProfile(); };
      right.className = "w-glass w-ic";
      right.innerHTML = worldIcon("gear");
      right.onclick = openWorldSettings;
    }

    var box = $("w-pins");
    box.innerHTML = "";
    map.pins.forEach(function (p) {
      var dot = document.createElement("span");
      dot.className = "w-dot";
      dot.style.left = p.dot[0] + "%";
      dot.style.top = p.dot[1] + "%";
      box.appendChild(dot);

      var pin = document.createElement("button");
      pin.type = "button";
      pin.className = "w-pin" + (p.soon ? " soon" : "");
      pin.style.top = p.top + "%";
      if (p.side === "l") { pin.style.left = "14px"; } else { pin.style.right = "14px"; }
      pin.innerHTML = worldIcon(p.icon) +
                      '<span class="w-pin-tx"><b>' + p.name[lang] + '</b><i>' + p.sub[lang] + '</i></span>';
      var n = p.badge ? p.badge() : 0;
      if (n > 0) {
        var wax = document.createElement("span");
        wax.className = "w-wax";
        wax.textContent = n > 99 ? "99+" : String(n);
        pin.appendChild(wax);
      }
      pin.onclick = function () {
        if (!p.go) { showToast(WORLD_SOON[lang]); return; }
        p.go();
      };
      box.appendChild(pin);
    });
  }

  // Sarlavhadagi qisqa ism: "Sardor · 245"
  function meShort() {
    var name = "";
    try {
      var u = tg && tg.initDataUnsafe && tg.initDataUnsafe.user;
      if (u) { name = u.first_name || u.username || ""; }
    } catch (e) { name = ""; }
    if (!name) { name = "?"; }
    var pts = (cupMe() && cupMe().points) || 0;
    return name + " · " + pts;
  }

  function openWorld(place) {
    worldPlace = (typeof place === "string" && WORLD_MAPS[place]) ? place : "world";
    stopSortTimer();
    ["scr-cat", "scr-prof", "scr-detail", "scr-lang", "scr-cup", "scr-tasks",
     "scr-quiz", "scr-chat", "scr-refs", "scr-hall-full", "scr-feed-full"].forEach(function (id) {
      var el = $(id);
      if (el) { el.classList.add("hidden"); }
    });
    $("w-set").classList.add("hidden");
    $("scr-world").classList.remove("hidden");
    renderWorld();
  }

  function worldBack() {
    var map = WORLD_MAPS[worldPlace];
    if (map && map.parent) { openWorld(map.parent); } else { leaveWorld(false); }
  }

  // keepHidden = true bo'lsa katalog ochilmaydi (boshqa ekran ochilmoqchi).
  function leaveWorld(keepHidden) {
    $("scr-world").classList.add("hidden");
    if (!keepHidden) {
      $("scr-cat").classList.remove("hidden");
      renderCatalog();
    }
  }

  // "Sehrgar" sahifasi Profil sahifasiga qo'shildi (2026-10-04): hamma eski chaqiruvlar o'sha yerga boradi
  function openProfile() {
    stopSortTimer();
    hideSortScreens();
    pmOpen();
  }

  function closeProfile() {
    $("scr-prof").classList.add("hidden");
    $("scr-cat").classList.remove("hidden");
    renderCatalog();
  }
