/* KO'RINISH: YANGI YOKI ESKI (egasi, 2027-01: kimlardir eski ko'rinishni afzal ko'ryapti).
   Eski ko'rinish - 2026-12-31 gacha bo'lgan ilova, eski/ papkasida MUZLATILGAN nusxa: yangi ishlar unga qo'shilmaydi.
   Server, ballar va saqlangan tanlovlar bitta (manzil bir xil bo'lgani uchun localStorage ham umumiy).
   Tanlov shu qurilmada: hp_dizayn = "eski" | "yangi"; index.html boshidagi kichik skript ilova ochilishida kerakli nusxaga o'tkazadi.
   Shu fayl ikkala nusxada BIR XIL turadi (eski/js/05-dizayn.js). */
"use strict";
  var DIZ_ESKI = /\/eski\/(index\.html)?$/.test(window.location.pathname);
  var DIZ_TX = {
    uz: { t: "Ko'rinish", y: "Yangi", e: "Eski" },
    ru: { t: "Оформление", y: "Новое", e: "Старое" },
    en: { t: "Design", y: "New", e: "Classic" }
  };
  function dizSoz(eski) {
    if (eski === DIZ_ESKI) { return; }
    try { window.localStorage.setItem("hp_dizayn", eski ? "eski" : "yangi"); window.sessionStorage.setItem("hp_diz_ot", "1"); } catch (e) { return; }      // saqlab bo'lmasa o'tilmaydi (aks holda qaytib kelardi)
    // Havola bilan ochilgan bo'lsa (masalan, serial yoki duel taklifi) o'sha joy ikkinchi marta ochilmasin
    var q = window.location.search.replace(/([?&])(serial|kitob|owl|dm|cup|anketa|screen)=[^&]*/g, "$1").replace(/&{2,}/g, "&").replace(/\?&/, "?").replace(/[?&]$/, "");
    var h = window.location.hash.replace(/([#&])tgWebAppStartParam=[^&]*&?/, "$1");
    window.location.replace((eski ? "eski/" : "../") + q + h);
  }
  function dizChiz() {
    var x = DIZ_TX[lang] || DIZ_TX.uz;
    if (!$("pm-diz-t")) { return; }
    $("pm-diz-t").textContent = x.t;
    [["pm-diz-y", x.y, !DIZ_ESKI], ["pm-diz-e", x.e, DIZ_ESKI]].forEach(function (p) {
      var b = $(p[0]);
      b.textContent = p[1]; b.className = p[2] ? "on" : ""; b.setAttribute("aria-pressed", p[2] ? "true" : "false");
      b.onclick = function () { dizSoz(p[0] === "pm-diz-e"); };
    });
  }
  // Almashtirgandan keyin odam o'sha joyda - profil sozlamalarida qoladi
  (function () {
    try {
      if (window.sessionStorage.getItem("hp_diz_ot") !== "1") { return; }
      window.sessionStorage.removeItem("hp_diz_ot");
      if (tg && tg.initDataUnsafe) { tg.initDataUnsafe.start_param = undefined; }
    } catch (e) { return; }
    var n = 0, iv = setInterval(function () {
      if (++n > 60) { clearInterval(iv); return; }
      if ($("scr-cat").classList.contains("hidden") && $("scr-hub").classList.contains("hidden")) { return; }
      clearInterval(iv);
      setTimeout(function () { try { pmOpen(); $("pm-diz-t").scrollIntoView({ block: "center" }); } catch (e) {} }, 350);
    }, 150);
  })();
