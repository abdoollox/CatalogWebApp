/* Do'stlar reytingi
   Ilova kodi bir necha faylga bo'lingan; hammasi BIR umumiy maydonda ishlaydi
   va index.html dagi TARTIBDA yuklanadi. Yuklanish paytida keyingi fayldagi
   narsani chaqirmang - tekshiruv: tools/tartib.js */
"use strict";
  /* ---------- DO'STLAR REYTINGI ---------- */
  // Ma'lumot /api/referrals dan keladi, daraja nomlari ham. Faqat first_year ning nomi shu yerda (REF_BIR): server uni
  // «Birinchi kurs talabasi» deydi, Xogvarts kurslari bilan adashtirardi (4-kurs o'quvchisi «birinchi kurs» bo'lib ko'rinardi).
  var API_REFERRALS = "https://bot.tizimshunos.uz/api/referrals";
  var refsData = null;
  var refsBusy = false, refsNavbat = [];      // so'rov ketayotganda so'raganlar javobni kutadi
  var refsVaqt = 0, refsTil = null;      // oxirgi javob qachon va qaysi tilda olingan

  var REF_T = {
    uz: {
      kick: "Do'stingizni chaqiring", head: "Do'stlar", muk: "Har bir yangi do'st uchun fakultetingizga +%d ball", qisqa: "Reyting", ishlaydi: "Qanday ishlaydi?", kutish: "Yuklanmoqda",
      fail: "Reyting yuklanmadi. Internetni tekshirib, qayta urinib ko'ring.",
      rankLbl: "Do'stlar bo'yicha darajangiz",
      friends: "Do'stlar", place: "O'rin", cup: "Kubok bali",
      next: "Keyingi daraja — %s: yana %f", top: "Eng yuqori darajadasiz!",
      share: "Filmni do'stga ulashish", promo: "Kolleksiyani taklif qilish", topKick: "Eng ko'p do'st taklif qilganlar",
      empty: "Hali hech kim do'st taklif qilmagan. Birinchi bo'ling!", you: "siz",
      howTitle: "Qanday ishlaydi?",
      steps: [
        "Istalgan filmni do'stingizga ulashing — film ostidagi «Ulashish» tugmasi yoki yuqoridagi tugma orqali. Kartadagi havola sizniki, boshqa hech narsa qilish shart emas.",
        "Do'stingiz havolani bosib botga kiradi va kanalga obuna bo'ladi. O'sha filmni u darhol oladi.",
        "Shu zahoti sizga +1 do'st yoziladi, Xogvarts kubogida esa +%d ball. Bot sizga xabar yuboradi."
      ],
      rulesTitle: "Qoidalar",
      rules: [
        "Faqat botga birinchi marta kelgan odam hisoblanadi.",
        "Do'stingiz kanalga obuna bo'lmaguncha ball berilmaydi.",
        "Har bir do'st uchun ball faqat bir marta beriladi.",
        "Do'stingiz bir nechta havolani bossa, birinchi bosgani hisoblanadi.",
        "O'zingizni o'zingiz taklif qila olmaysiz."
      ],
      ratingTitle: "Reyting",
      rating: [
        "O'rin taklif qilingan do'stlar soniga qarab belgilanadi. Teng bo'lsa — shu songa birinchi yetgan yuqorida turadi.",
        "Do'stlar soni doimiy saqlanadi, haftalik mavsum bilan nolga tushmaydi. Kubok ballari esa o'sha haftaning musobaqasiga qo'shiladi.",
        "Fakultetga hali saralanmagan bo'lsangiz ham ball yoziladi — shu hafta ichida saralansangiz, u fakultetingiz hisobiga o'tadi."
      ],
      ranksTitle: "Darajalar",
      fr: function (n) { return n + " ta do'st"; }
    },
    ru: {
      kick: "Позовите друга", head: "Друзья", muk: "За каждого нового друга ваш факультет получает +%d очков", qisqa: "Рейтинг", ishlaydi: "Как это работает?", kutish: "Загрузка",
      fail: "Рейтинг не загрузился. Проверьте интернет и попробуйте ещё раз.",
      rankLbl: "Ваш уровень по друзьям",
      friends: "Друзья", place: "Место", cup: "Очки кубка",
      next: "Следующий уровень — %s: ещё %f", top: "У вас высший уровень!",
      share: "Поделиться фильмом с другом", promo: "Пригласить в коллекцию", topKick: "Больше всех пригласили",
      empty: "Пока никто не пригласил друзей. Будьте первым!", you: "вы",
      howTitle: "Как это работает?",
      steps: [
        "Поделитесь любым фильмом с другом — кнопкой «Поделиться» под фильмом или кнопкой выше. Ссылка в карточке ваша, больше ничего делать не нужно.",
        "Друг переходит по ссылке в бот и подписывается на канал. Этот фильм он получает сразу.",
        "В тот же момент вам засчитывается +1 друг, а в Кубке Хогвартса +%d очков. Бот пришлёт вам сообщение."
      ],
      rulesTitle: "Правила",
      rules: [
        "Считается только тот, кто пришёл в бот впервые.",
        "Пока друг не подписался на канал, очки не начисляются.",
        "За каждого друга очки начисляются только один раз.",
        "Если друг перешёл по нескольким ссылкам, засчитывается первая.",
        "Пригласить самого себя нельзя."
      ],
      ratingTitle: "Рейтинг",
      rating: [
        "Место зависит от числа приглашённых друзей. При равенстве выше тот, кто набрал это число раньше.",
        "Число друзей сохраняется навсегда и не обнуляется с недельным сезоном. Очки кубка идут в соревнование той недели.",
        "Даже если вы ещё не распределены на факультет, очки записываются — распределитесь на этой неделе, и они перейдут вашему факультету."
      ],
      ranksTitle: "Уровни",
      fr: function (n) {
        var a = n % 10, b = n % 100;
        var w = (a === 1 && b !== 11) ? "друг" : (a >= 2 && a <= 4 && (b < 12 || b > 14)) ? "друга" : "друзей";
        return n + " " + w;
      }
    },
    en: {
      kick: "Invite a friend", head: "Friends", muk: "+%d points for your house for every new friend", qisqa: "Leaderboard", ishlaydi: "How does it work?", kutish: "Loading",
      fail: "The leaderboard didn't load. Check your connection and try again.",
      rankLbl: "Your friends rank",
      friends: "Friends", place: "Place", cup: "Cup points",
      next: "Next rank — %s: %f more", top: "You have the highest rank!",
      share: "Share a film with a friend", promo: "Invite to the collection", topKick: "Most friends invited",
      empty: "Nobody has invited a friend yet. Be the first!", you: "you",
      howTitle: "How does it work?",
      steps: [
        "Share any film with a friend — with the “Share” button under the film or the button above. The link in the card is yours, nothing else to do.",
        "Your friend opens the bot through the link and subscribes to the channel. They get that film right away.",
        "At that moment you get +1 friend and +%d points in the Hogwarts Cup. The bot sends you a message."
      ],
      rulesTitle: "Rules",
      rules: [
        "Only people who open the bot for the first time count.",
        "No points until your friend subscribes to the channel.",
        "Each friend counts only once.",
        "If a friend opens several links, the first one counts.",
        "You can't invite yourself."
      ],
      ratingTitle: "Leaderboard",
      rating: [
        "Places depend on the number of friends invited. On a tie, whoever reached that number first ranks higher.",
        "Your friend count is kept forever and doesn't reset with the weekly season. Cup points go to that week's contest.",
        "Even if you haven't been sorted yet, points are recorded — get sorted this week and they go to your house."
      ],
      ranksTitle: "Ranks",
      fr: function (n) { return n + (n === 1 ? " friend" : " friends"); }
    }
  };

  var REF_BIR = { uz: "Boyo'g'li chopari", ru: "Совиный гонец", en: "Owl messenger" };
  function refNom(kod, nom) { return kod === "first_year" ? REF_BIR[lang] || REF_BIR.uz : nom || ""; }

  function refT() { return REF_T[lang] || REF_T.uz; }

  // Bosh sahifadagi son uchun: 5 daqiqada bir marta (til almashsa - darhol). Do'stlar sahifasi doim yangisini oladi.
  function fetchRefsKesh(cb) {
    if (refsData && refsTil === lang && Date.now() - refsVaqt < 300000) { if (cb) { cb(refsData); } return; }
    fetchRefs(cb);
  }

  function fetchRefs(cb) {
    var initData = "";
    try { initData = (tg && tg.initData) || ""; } catch (e) {}
    if (!initData && (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" || window.location.protocol === "file:")) {
      refsData = {
        ok: true, total: 14, pts_per_friend: 20,
        top: [
          {pos: 1, name: "Hermione", house: "gryffindor", refs: 23},
          {pos: 2, name: "Luna", house: "ravenclaw", refs: 11},
          {pos: 3, name: "Cedric", house: "hufflepuff", refs: 7},
          {pos: 4, name: "Draco", house: "slytherin", refs: 5},
          {pos: 5, name: "Neville", house: "gryffindor", refs: 4},
          {pos: 6, name: "Cho", house: "ravenclaw", refs: 3},
          {pos: 7, name: "Ginny", house: "gryffindor", refs: 3},
          {pos: 8, name: "Blaise", house: "slytherin", refs: 2},
          {pos: 9, name: "Hannah", house: "hufflepuff", refs: 2},
          {pos: 10, name: "Dean", house: "gryffindor", refs: 1}
        ],
        me: {refs: 1, place: 12, rank: "first_year", rank_name: "Birinchi kurs talabasi",
             next_need: 5, next_name: "Prefekt", cup_points: 20},
        ranks: [
          {need: 0, code: "muggle", name: "Maggl"}, {need: 1, code: "first_year", name: "Birinchi kurs talabasi"},
          {need: 5, code: "prefect", name: "Prefekt"}, {need: 10, code: "quidditch_captain", name: "Kvidich sardori"},
          {need: 20, code: "auror", name: "Auror"}, {need: 50, code: "great_wizard", name: "Buyuk sehrgar"}
        ]
      };
      if (cb) { cb(refsData); }
      return;
    }
    if (!initData || !window.fetch) { if (cb) { cb(refsData); } return; }
    if (cb) { refsNavbat.push(cb); }
    if (refsBusy) { return; }
    refsBusy = true;
    var til = lang;
    function done(d) {
      refsBusy = false;
      if (d && d.ok) { refsData = d; refsVaqt = Date.now(); refsTil = til; }
      refsNavbat.splice(0).forEach(function (f) { f(refsData); });
    }
    try {
      hpOqi(API_REFERRALS + "?lang=" + encodeURIComponent(lang), {
        method: "GET",
        headers: { "X-Telegram-Init-Data": initData }
      }).then(function (r) { return r.ok ? r.json() : null; })
        .then(done)["catch"](function () { done(null); });
    } catch (e) { done(null); }
  }

  function renderRefsStrip() {
    var r = refT();
    $("refs-kicker").textContent = r.qisqa;
    $("refs-title").textContent = cupT().refsS;
    var me = refsData && refsData.me;
    if (me && me.refs > 0) {
      $("refs-count").textContent = r.fr(me.refs);
      $("refs-pill").classList.remove("hidden");
    } else {
      $("refs-pill").classList.add("hidden");
    }
  }

  function refsEl(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) { el.className = cls; }
    if (text !== undefined) { el.textContent = text; }
    return el;
  }

  function refsRow(m, t) {
    var row = refsEl("button", "rf-q" + (m.me ? " men" : ""));
    row.type = "button";
    row.appendChild(refsEl("span", "rf-orin" + (m.pos <= 3 ? " o" + m.pos : ""), String(m.pos)));
    var yuz = refsEl("span", "rf-yuz"), hh = HOUSES[validHouse(m.house) || ""];
    if (hh && hh.img) { var im = document.createElement("img"); im.alt = ""; im.src = IMG_DIR + hh.img; yuz.appendChild(im); }
    else { yuz.textContent = initials(m.name || ""); }
    row.appendChild(yuz);
    var who = refsEl("span", "rf-ism", m.name || "");
    if (m.me) { who.appendChild(refsEl("i", "", t.you)); }
    row.appendChild(who);
    row.appendChild(refsEl("b", "", String(m.refs || 0)));
    if (!m.uid) { row.disabled = true; }
    return odamLink(row, m);
  }

  // Yig'iq bo'lim: qoidalar o'qimoqchi bo'lganga ochiladi
  function refsYig(nom, bolalar) {
    var d = refsEl("details", "rf-yig");
    d.appendChild(refsEl("summary", "", nom));
    var ich = refsEl("div", "rf-ich");
    bolalar.forEach(function (b) { ich.appendChild(b); });
    d.appendChild(ich);
    return d;
  }

  var refsXato = false;
  function renderRefs() {
    var t = refT();
    var d = refsData || {};
    var me = d.me || {refs: 0};
    var pts = d.pts_per_friend || 20;

    $("refs-back-txt").textContent = T[lang].cupBack;
    $("refs-kick").textContent = t.kick;
    $("refs-head").textContent = t.head;
    $("rf-mukofot").textContent = t.muk.replace("%d", pts);
    $("refs-share").textContent = t.share;
    $("refs-promo").textContent = t.promo;
    $("refs-top-kick").textContent = t.topKick;

    var box = $("refs-me"), list = $("refs-list"), info = $("refs-info");
    // Ma'lumot kelmagan: joyini egallagan xira qatorlar; xato bo'lsa - sababi va qayta urinish
    box.classList.toggle("hidden", !refsData);
    list.classList.toggle("pr-kut", !refsData && !refsXato);
    if (!refsData) {
      list.innerHTML = "";
      info.innerHTML = "";
      if (refsXato) {
        list.appendChild(refsEl("p", "pr-xato", t.fail));
        var q = refsEl("button", "dr-btn ikkinchi", (NSH_IZ[lang] || NSH_IZ.uz).qayta);
        q.type = "button";
        q.onclick = function () { refsXato = false; renderRefs(); refsSora(); };
        list.appendChild(q);
      } else { for (var k = 0; k < 5; k++) { list.appendChild(refsEl("i")); } }
      return;
    }

    // --- sizning darajangiz va keyingisigacha yo'l
    var ranks = d.ranks || [], prev = 0, n = me.refs || 0;
    ranks.forEach(function (x) { if (x.need <= n) { prev = x.need; } });
    box.innerHTML = "";
    var tepa = refsEl("div", "rf-tepa"), nm = refsEl("span");
    nm.appendChild(refsEl("small", "", t.rankLbl));
    nm.appendChild(refsEl("b", "", refNom(me.rank, me.rank_name)));
    tepa.appendChild(nm);
    var nums = refsEl("span", "rf-son");
    [[n, t.friends], [me.place || "—", t.place], [me.cup_points || 0, t.cup]].forEach(function (z) {
      var c = refsEl("span");
      c.appendChild(refsEl("b", "", String(z[0])));
      c.appendChild(refsEl("small", "", z[1]));
      nums.appendChild(c);
    });
    box.appendChild(tepa);
    // Darajalar zinapoyasi: har bo'lak bitta daraja, to'lgani o'tilgan
    if (ranks.length > 1) {
      var zn = refsEl("div", "rf-zina");
      ranks.slice(1).forEach(function (x, i) {
        var bosh = ranks[i].need, u = refsEl("i"), w = Math.max(0, Math.min(1, (n - bosh) / Math.max(1, x.need - bosh)));
        var ic = refsEl("u"); ic.style.transform = "scaleX(" + w.toFixed(3) + ")";
        u.appendChild(ic); zn.appendChild(u);
      });
      box.appendChild(zn);
    }
    box.appendChild(refsEl("p", "rf-keyin", me.next_need
      ? t.next.replace("%s", refNom((ranks.filter(function (x) { return x.need === me.next_need; })[0] || {}).code, me.next_name)).replace("%f", t.fr(me.next_need - n))
      : t.top));
    box.appendChild(nums);

    // --- TOP 10 (+ o'z qatori, agar tashqarida bo'lsa)
    list.innerHTML = "";
    var top = d.top || [];
    if (!top.length) {
      list.appendChild(refsEl("p", "refs-empty", t.empty));
    }
    top.forEach(function (m) { list.appendChild(refsRow(m, t)); });
    if (me.place && me.place > top.length && !top.some(function (m) { return m.me; })) {
      var u = tgUser();
      var o = refsRow({pos: me.place, name: (u && u.first_name) || "—",
        house: cupMe().house, refs: me.refs, me: true}, t);
      o.classList.add("uzoq");
      list.appendChild(o);
    }

    // --- qoidalar: yig'iq
    var ochiq = Array.prototype.map.call(info.querySelectorAll("details"), function (e) { return e.open; });
    info.innerHTML = "";
    info.appendChild(refsYig(t.ishlaydi, t.steps.map(function (txt, i) {
      var st = refsEl("div", "refs-step");
      st.appendChild(refsEl("b", "", String(i + 1)));
      st.appendChild(refsEl("p", "", txt.replace("%d", pts)));
      return st;
    })));
    if (ranks.length) {
      info.appendChild(refsYig(t.ranksTitle, ranks.map(function (x) {
        var lv = refsEl("div", "refs-lvl" + (x.code === me.rank ? " on" : ""));
        lv.appendChild(document.createTextNode(refNom(x.code, x.name)));
        lv.appendChild(refsEl("span", "", t.fr(x.need)));
        return lv;
      })));
    }
    info.appendChild(refsYig(t.rulesTitle, t.rules.concat(t.rating).map(function (txt) { return refsEl("p", "refs-rule", txt); })));
    Array.prototype.forEach.call(info.querySelectorAll("details"), function (e, i) { e.open = !!ochiq[i]; });
  }

  // Eng yangi holat - ochilganda so'raladi
  function refsSora() {
    fetchRefs(function (d) { refsXato = !d; renderRefs(); renderRefsStrip(); });
  }

  function openRefs() {
    renderRefs();
    $("scr-cup").classList.add("hidden");
    $("scr-refs").classList.remove("hidden");
    try { window.scrollTo(0, 0); } catch (e) {}
    refsSora();
  }

  function closeRefs() {
    $("scr-refs").classList.add("hidden");
    if (kelBack()) { return; }
    openCup();
  }

  // Ulashish: bot kartasini tanlangan chatga qo'yadi (inline qidiruv).
  // Karta ichidagi havola ulashgan odamning id sini olib yuradi.
  // query: "" - film qidiruvi, "taklif" - kolleksiyaning reklama kartasi.
  function shareRefs(query) {
    try { sqDone("share"); } catch (e) {}
    try {
      if (tg && tg.switchInlineQuery && tg.isVersionAtLeast && tg.isVersionAtLeast("6.7")) {
        tg.switchInlineQuery(typeof query === "string" ? query : "", ["users", "groups", "channels"]);
        return;
      }
    } catch (e) {}
    // Eski mijozlar: oddiy havola, lekin baribir taklif qilgan odam bilan.
    var u = tgUser();
    var url = "https://t.me/" + BOT + (u ? "?start=ref" + u.id : "");
    try {
      if (tg && tg.openTelegramLink) {
        tg.openTelegramLink("https://t.me/share/url?url=" + encodeURIComponent(url));
        return;
      }
    } catch (e) {}
    try { window.open(url, "_blank"); } catch (e) {}
  }

  function submitTaskAnswer(taskType, questionId, selectedIndex, cb) {
    var initData = "";
    try { initData = (tg && tg.initData) || ""; } catch (e) {}
    if (!initData && (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" || window.location.protocol === "file:")) {
      setTimeout(function() {
        cb({ok: true, correct: selectedIndex === 0, points: 10, correct_index: 0});
      }, 500);
      return;
    }
    if (!initData || !window.fetch) { cb({ok: false}); return; }
    
    window.fetch(API_SUBMIT_TASK, {
      method: "POST",
      headers: { "X-Telegram-Init-Data": initData, "Content-Type": "application/json" },
      body: JSON.stringify({ task_type: taskType, question_id: questionId, selected_index: selectedIndex })
    }).then(function(r) { return r.ok ? r.json() : {ok: false}; })
      .then(cb)["catch"](function() { cb({ok: false}); });
  }

  var currentTask = null;
  var currentQuestionIndex = 0;

  function renderTasksStrip() {
    setTimeout(worldRefresh, 0);
    var strip = $("tasks-strip");
    if (!strip) return;
    strip.classList.remove("hidden");
    
    var count = (tasksData && tasksData.tasks) ? tasksData.tasks.length : 0;
    var c = cupT();
    $("tasks-kicker").textContent = c.tasksT;
    $("tasks-title").textContent = c.tasksS;
    if (count > 0) {
      $("tasks-count").textContent = c.tasksNew.replace("%d", count);
      $("tasks-count").parentNode.querySelector("i").style.display = "";
    } else {
      $("tasks-count").textContent = c.tasksDone;
      $("tasks-count").parentNode.querySelector("i").style.display = "none";
    }
  }

  function openTasks() {
    $("scr-cup").classList.add("hidden");
    $("scr-tasks").classList.remove("hidden");
    
    $("tasks-header").textContent = lang === "uz" ? "Kutilayotgan vazifalar" : lang === "ru" ? "Ожидающие задачи" : "Pending tasks";
    $("tasks-empty").textContent = lang === "uz" ? "Hozircha barcha vazifalarni bajargansiz." : lang === "ru" ? "Пока все задачи выполнены." : "You have completed all tasks for now.";
    $("tasks-back-txt").textContent = T[lang].cupBack;
    $("quiz-back-txt").textContent = lang === "uz" ? "Vazifalar" : lang === "ru" ? "Задачи" : "Tasks";

    // Vazifalar faqat shu sahifa ochilganda olinadi (boshqa joyda ko'rinmaydi)
    if (!tasksData && !tasksBusy) {
      fetchTasks(function () { if (tasksData && !$("scr-tasks").classList.contains("hidden")) { openTasks(); } });
    }
    // Til almashgan bo'lsa - savollarni yangi tilda qayta olamiz
    if (tasksData && tasksLang && tasksLang !== lang && !tasksBusy) {
      var want = lang;
      fetchTasks(function () {
        if (tasksLang === want && !$("scr-tasks").classList.contains("hidden")) { openTasks(); }
      });
    }
    
    var list = $("tasks-list");
    list.innerHTML = "";
    
    if (!tasksData || !tasksData.tasks || tasksData.tasks.length === 0) {
      $("tasks-empty").classList.remove("hidden");
      return;
    }
    $("tasks-empty").classList.add("hidden");
    
    tasksData.tasks.forEach(function(task) {
      var btn = document.createElement("button");
      btn.className = "btn w-100";
      btn.style.textAlign = "left";
      btn.style.padding = "16px";
      btn.style.background = "var(--card)";
      btn.style.color = "var(--text)";
      btn.style.border = "1px solid var(--line)";
      btn.style.borderRadius = "12px";
      btn.style.display = "flex";
      btn.style.alignItems = "center";
      btn.style.justifyContent = "space-between";
      
      var txt = document.createElement("span");
      txt.style.fontWeight = "600";
      txt.textContent = task.title;
      btn.appendChild(txt);
      
      var ar = document.createElement("span");
      ar.textContent = "›";
      ar.style.color = "var(--accent)";
      ar.style.fontSize = "20px";
      btn.appendChild(ar);
      
      btn.onclick = function() {
        startTask(task);
      };
      
      list.appendChild(btn);
    });
  }
  
  function startTask(task) {
    currentTask = task;
    currentQuestionIndex = 0;
    $("scr-tasks").classList.add("hidden");
    $("scr-quiz").classList.remove("hidden");
    renderQuizQuestion();
  }
  
  function renderQuizQuestion() {
    if (!currentTask) return;
    if (currentQuestionIndex >= currentTask.questions.length) {
      var idx = tasksData.tasks.indexOf(currentTask);
      if (idx > -1) { tasksData.tasks.splice(idx, 1); }
      currentTask = null;
      $("scr-quiz").classList.add("hidden");
      // Xogvarts bosh sahifasidan kelgan bo'lsa - o'sha yerga; aks holda vazifalar ro'yxatiga
      if (!worldReturnTo()) { openTasks(); }
      renderTasksStrip();
      if (window.tg && window.tg.HapticFeedback) {
        window.tg.HapticFeedback.notificationOccurred("success");
      }
      return;
    }
    
    var q = currentTask.questions[currentQuestionIndex];
    $("quiz-progress").textContent = (currentQuestionIndex + 1) + " / " + currentTask.questions.length;
    $("quiz-title").textContent = q.body;
    
    var opts = $("quiz-options");
    opts.innerHTML = "";
    
    q.options.forEach(function(optText, idx) {
      var btn = document.createElement("button");
      btn.className = "btn w-100";
      btn.style.padding = "14px";
      btn.style.borderRadius = "12px";
      btn.style.background = "var(--bg-mid)";
      btn.style.color = "var(--text)";
      btn.style.border = "1px solid var(--line)";
      btn.style.textAlign = "left";
      btn.style.fontSize = "16px";
      btn.textContent = optText;
      
      btn.onclick = function() {
        var allBtns = opts.querySelectorAll("button");
        for (var i=0; i<allBtns.length; i++) {
          allBtns[i].disabled = true;
          allBtns[i].style.opacity = "0.7";
        }
        btn.style.opacity = "1";
        
        submitTaskAnswer(currentTask.type, q.id, idx, function(res) {
          if (res.ok) {
            if (res.correct) {
              btn.style.background = "rgba(46, 204, 113, 0.2)";
              btn.style.borderColor = "#2ecc71";
              if (window.tg && window.tg.HapticFeedback) window.tg.HapticFeedback.notificationOccurred("success");
            } else {
              btn.style.background = "rgba(231, 76, 60, 0.2)";
              btn.style.borderColor = "#e74c3c";
              if (res.correct_index !== undefined && allBtns[res.correct_index]) {
                allBtns[res.correct_index].style.background = "rgba(46, 204, 113, 0.2)";
                allBtns[res.correct_index].style.borderColor = "#2ecc71";
                allBtns[res.correct_index].style.opacity = "1";
              }
              if (window.tg && window.tg.HapticFeedback) window.tg.HapticFeedback.notificationOccurred("error");
            }
            if (res.points && res.points > 0 && cupData && cupData.me) {
               cupData.me.points = (cupData.me.points || 0) + res.points;
               // Fakultet jamisi ham darhol o'ssin (keyingi ochilishda server aniq sonni beradi)
               (cupData.houses || []).forEach(function (h) {
                 if (h.house === cupData.me.house) { h.total_points = (h.total_points || 0) + res.points; }
               });
            }
          } else {
            btn.style.background = "rgba(231, 76, 60, 0.2)";
          }
          
          setTimeout(function() {
            currentQuestionIndex++;
            renderQuizQuestion();
          }, 1500);
        });
      };
      
      opts.appendChild(btn);
    });
  }

  function cupPts(v) {
    var n = Number(v);
    return isFinite(n) ? Math.round(n).toString() : "0";
  }

  function cupHouseName(id) {
    return (HOUSES[id] && HOUSES[id][lang]) || id;
  }

  function cupCrestImg(houseId, size) {
    var h = HOUSES[houseId];
    if (!h || !h.img) { return null; }
    var img = document.createElement("img");
    img.src = IMG_DIR + h.img;
    img.alt = "";
    if (size) { img.style.width = img.style.height = size + "px"; }
    return img;
  }

  // "2 kun 14 soat qoldi" yoki "9 soat qoldi"
  function cupTimer(t) {
    if (!cupData || !cupData.season) { return ""; }
    var diff;
    try { diff = new Date(cupData.season.ends_at).getTime() - Date.now(); }
    catch (e) { return ""; }
    if (!(diff > 0)) { return t.cupEnding; }

    // Avval muddat yig'iladi, keyin tilga mos qolipga qo'yiladi:
    // o'zbekchada "... qoldi", ruschada "осталось ..." - so'z tartibi teskari.
    var days = Math.floor(diff / 86400000);
    var hours = Math.floor((diff % 86400000) / 3600000);
    var span;
    if (days >= 1) {
      span = (days === 1 ? t.cupDay1 : t.cupDays).replace("%d", days);
      if (hours >= 1) {
        span += " " + (hours === 1 ? t.cupHour1 : t.cupHours).replace("%d", hours);
      }
    } else {
      var h = Math.max(1, Math.floor(diff / 3600000));
      span = (h === 1 ? t.cupHour1 : t.cupHours).replace("%d", h);
    }
    return t.cupLeftFmt.replace("%s", span);
  }

  // Chegaradan o'tganlar tepada, keyin o'rtacha ball bo'yicha.
  function cupSorted() {
    if (!cupData || !cupData.houses) { return []; }
    var list = cupData.houses.slice();
    list.sort(function (a, b) {
      if (a.qualified !== b.qualified) { return a.qualified ? -1 : 1; }
      if ((b.total_points || 0) !== (a.total_points || 0)) {
        return (b.total_points || 0) - (a.total_points || 0);
      }
      return HOUSE_ORDER.indexOf(a.house) - HOUSE_ORDER.indexOf(b.house);
    });
    return list;
  }

  function cupMe() { return (cupData && cupData.me) || {}; }

  // Gerb 34px + 9px pastdan = naycha balandligining 23%. To'ldirish
  // undan past bo'lsa, gerb havoda osilib qolgandek ko'rinadi.
  var MIN_FILL = 28;

  // Bu mavsumda imtihoni topshirilmagan qismlar. Bot bu maydonni hali
  // yubormasa - bo'sh massiv, ya'ni katalogda hech narsa o'zgarmaydi.
  function examPending(part) {
    var me = cupMe();
    var list = me.exam_pending;
    if (!list || !list.length) { return false; }
    for (var i = 0; i < list.length; i++) {
      if (Number(list[i]) === Number(part)) { return true; }
    }
    return false;
  }
  var SCALE_FLOOR = 100;   // mavsumdagi maksimum 350
