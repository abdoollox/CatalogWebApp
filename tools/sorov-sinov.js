// So'rovlar sonini sanaydi: ilova ochilishi, Xogvarts bosh sahifasi, bo'limga kirib qaytish, tinch turish.
//
// Nega: 2026-10-07 da bosh sahifa cheksiz so'rov halqasiga tushib ilovani qotirgan, 2026-12-31 gacha esa bitta ochilishda
// bitta so'rov 7 martagacha ketgan. Konsolda xato bo'lmagani uchun buni faqat SANASH ko'rsatadi.
//
// Ishlatish (Chrome kerak; bir marta: cd tools && npm i --no-save puppeteer-core):
//     node tools/sorov-sinov.js          - yangi server taqlidi
//     node tools/sorov-sinov.js eski     - eski server (chatda "get" amali yo'q, leaderboard to'liq)
// Haqiqiy serverga HECH NARSA yuborilmaydi: hamma javob shu yerda yasaladi. "XATO: 0" chiqishi SHART.
"use strict";
const fs = require("fs"), path = require("path"), http = require("http");
const ROOT = process.env.ILOVA || path.join(__dirname, "..");
const pp = require(process.env.PUPPETEER || "puppeteer-core");
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const TUR = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png" };
const TG = `(function(){window.Telegram={WebApp:{initData:"user=%7B%22id%22%3A1%7D&hash=x&auth_date=1",initDataUnsafe:{user:{id:1,first_name:"Sinov"}},version:"8.0",platform:"ios",
isVersionAtLeast:function(){return true},ready(){},expand(){},onEvent(){},offEvent(){},close(){},setHeaderColor(){},setBackgroundColor(){},disableVerticalSwipes(){},requestFullscreen(){},
BackButton:{show(){},hide(){},onClick(){},offClick(){}},HapticFeedback:{impactOccurred(){},notificationOccurred(){},selectionChanged(){}},themeParams:{},colorScheme:"dark"}}})()`;
const UY = ["hufflepuff", "gryffindor", "slytherin", "ravenclaw"];
const kun = (n) => new Date(Date.now() + n * 864e5).toISOString();

function server(eski) {
  const azolar = Array.from({ length: 60 }, (_, i) => ({ uid: i + 2, name: "Odam" + i, points: 60 - i }));
  let rev = 1000, uxlagan = [];
  const xabar = (n, a) => Array.from({ length: n }, (_, i) => ({ id: a + i, rev: a + i, uid: 2 + i % 7, name: "Odam" + i % 7, house: UY[i % 4], text: "Salom " + (a + i), time: kun(-0.001), reactions: [] }));
  const s = { oqildi: 0, oxirgi: 0, yangi(n) { const x = xabar(n, rev + 1); rev += n; uxlagan.splice(0).forEach((f) => f({ ok: true, messages: x, rev, banned: false })); return rev; } };
  function oqi(q) {
    if (q.counts) { const r = { ok: true, counts: { global: s.oqildi >= rev ? 0 : 3, house: 0, dm: 0 } }; if (!eski) { r.admin = false; } return r; }
    if (q.dms) { return { ok: true, dms: [{ peer: { uid: 5, name: "Luna", house: "ravenclaw", online: false }, last: { text: "Salom", time: kun(-0.01), uid: 5 }, unread: 0 }], settings: { privacy: "all", blocked: [] } }; }
    if (q.members) { return { ok: true, members: azolar.map((m) => ({ ...m, house: UY[m.uid % 4], online: false })) }; }
    if (q.since != null) { return +q.since < rev ? { ok: true, messages: xabar(rev - q.since, +q.since + 1), rev, banned: false } : new Promise((ok) => { uxlagan.push(ok); setTimeout(() => ok({ ok: true, messages: [], rev, banned: false }), 25000); }); }
    if (q.before) { return { ok: true, messages: xabar(50, q.before - 50), more: true }; }
    return { ok: true, rev, read: s.oqildi || rev, unread: 0, admin: false, banned: false, messages: xabar(50, rev - 49), more: true, peer: /^dm:/.test(q.room) ? { uid: 5, name: "Luna", house: "ravenclaw" } : undefined };
  }
  s.javob = (k, q, b) => {
    if (k === "leaderboard") {
      const j = { houses: UY.map((h, i) => ({ house: h, total_points: 900 - i * 200, active_members: 15, qualified: true, by: { film: 300, chess: 100 } })), sardors: {}, season: { prev_winner: "hufflepuff", ends_at: kun(3) },
        me: { house: "gryffindor", points: 75, max_points: 160, is_active: true, house_rank: 4, by: { film: 25 }, caps: {} }, feed: azolar.slice(0, 50).map((m, i) => ({ uid: m.uid, name: m.name, house: UY[i % 4], ago_minutes: i * 7 })) };
      if (eski || q.zal !== "0") { j.hall = { total: 60, active: 60, members: azolar }; }
      return j;
    }
    if (k === "cup/house") { return { ok: true, total: 60, active: 60, members: azolar }; }
    if (k === "cup/history") { return { ok: true, wins: {}, me: {}, seasons: [{ id: 9, number: 9, status: "active", starts_at: kun(-4), ends_at: kun(3), houses: [], winner: null }, { id: 8, number: 8, status: "closed", starts_at: kun(-11), ends_at: kun(-4), winner: "hufflepuff", houses: UY.map((h, i) => ({ house: h, total_points: 900 - i * 200 })) }] }; }
    if (k === "referrals") { return { ok: true, total: 1, top: [], me: { refs: 2, cup_points: 0 }, ranks: [] }; }
    if (k === "wallet") { return { ok: true, wallet: { galleons: 12, vault: true, wand: true, ticket: true } }; }
    if (k === "pochta") { return { ok: true, items: [], unread: 0, bot: true }; }
    if (k === "sorov" || k === "anketa" || k === "boost") { return { ok: true, on: false }; }
    if (k === "nishon") { return { ok: true, total: 0, list: [], new: [] }; }
    if (k === "sandiq") { return { ok: true, total: 6, opened: false, streak: 3, n: 2, can_open: false, cards: { flamel: 1 }, cards_total: 24, tasks: ["parvarish", "chat", "dars", "bell3", "duel", "bell_top"].map((c, i) => ({ code: c, done: i < 2, tier: 1 })), prizes: { ball: 10, gal: 1, big_every: 7, big_gal: 3 } }; }
    if (k === "dars") { const l = {}; ["tarix", "afsun", "iksir", "himoya", "uchish", "maxluq", "astro", "osimlik", "trans"].forEach((f, i) => { l[f] = { level: 10 + i, total: 36, contest: { item: "10", tries: i < 3 ? 1 : 0, left: 3, top: [], prizes: [5, 3, 2, 1] } }; }); return { ok: true, lessons: l, kurs: { n: 4, lessons: 90, need2: 3, need3: 9, need4: 15, fans: 9 } }; }
    if (k === "tasks") { return { tasks: [] }; }
    if (k === "chat") {
      if (!b) { return oqi(q); }
      if (b.action === "get") { return eski ? { error: "invalid message", _st: 400 } : oqi(b); }
      if (b.action === "read") { s.oqildi = Math.max(s.oqildi, b.id); return { ok: true }; }
      if (b.action) { return { ok: true }; }
      rev++; return { ok: true, message: { id: rev, rev, uid: 1, name: "Sinov", house: "gryffindor", text: b.text, cid: b.cid, time: kun(0), reactions: [] } };
    }
    return { ok: false };
  };
  return s;
}

exports.och = async (o = {}) => {
  const srv = http.createServer((r, w) => {
    const f = path.join(ROOT, decodeURIComponent(r.url.split("?")[0]).replace(/\/$/, "/index.html"));
    fs.readFile(f, (e, d) => { w.writeHead(e ? 404 : 200, { "Content-Type": TUR[path.extname(f)] || "application/octet-stream" }); w.end(d); });
  });
  await new Promise((ok) => srv.listen(0, "127.0.0.1", ok));
  const b = await pp.launch({ executablePath: CHROME, headless: "new" }), p = await b.newPage(), s = server(o.eski);
  await p.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  p.log = []; p.xato = []; p.yoq = []; p.server = s;
  p.on("pageerror", (e) => p.xato.push(e.message.slice(0, 200)));
  await p.setRequestInterception(true);
  p.on("request", async (r) => {
    const u = new URL(r.url()), cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type, X-Telegram-Init-Data, X-HP-Test", "Access-Control-Max-Age": "86400" };
    if (u.hostname === "127.0.0.1") { return r.continue(); }
    if (/telegram/.test(u.hostname)) { return r.respond({ contentType: "text/javascript", body: TG }); }
    if (u.hostname !== "bot.tizimshunos.uz") { return r.abort(); }
    const k = u.pathname.replace("/api/", ""), q = Object.fromEntries(u.searchParams);
    if (r.method() === "OPTIONS") { p.log.push("OPTIONS " + k); return r.respond({ status: 204, headers: cors }); }
    let tana = null; try { tana = JSON.parse(r.postData()); } catch (e) {}
    if (/initData|hash=/.test(u.search)) { p.xato.push("ruxsatnoma manzilda: " + k); }
    const o2 = r.method() === "POST" && tana && tana.action === "get" ? tana : q, nima = k !== "chat" ? "" : ["counts", "dms", "members", "before", "after", "wait"].find((x) => o2[x]) || (tana && tana.action !== "get" ? tana.action || "send" : "och");
    const xato = k === "chat" && o.eski && tana && tana.action === "get";
    if (!xato) { p.log.push(k + (nima ? ":" + nima : "")); } else { p.log.push("chat:rad"); }
    await new Promise((ok) => setTimeout(ok, 60 + (k.length * 37) % 180));
    let j = await s.javob(k, q, tana), st = 200;
    if (j._st) { st = j._st; delete j._st; }
    try { await r.respond({ status: st, contentType: "application/json", headers: cors, body: JSON.stringify(j) }); } catch (e) {}
  });
  p.on("response", (r) => { if (r.status() === 404 && !/favicon/.test(r.url()) && r.url().indexOf("127.0.0.1") > 0) { p.yoq.push(r.url()); } });
  await p.evaluateOnNewDocument((ls) => { for (const k in ls) { if (localStorage.getItem(k) === null) { localStorage.setItem(k, ls[k]); } } },
    Object.assign({ pref_lang: "uz", house: "gryffindor", hp_kurs: "4", hp_kq: "9", hp_kbm_8: "1", hp_sn_yoq: "0" }, o.ls || {}));
  await p.goto("http://127.0.0.1:" + srv.address().port + "/" + (o.yol || ""), { waitUntil: "domcontentloaded" });
  p.kut = (ms) => new Promise((ok) => setTimeout(ok, ms));
  // f ni bajarib, ms ichida ketgan so'rovlarni sanaydi
  p.sana = async (f, ms, a = p.log.length) => { if (f) { await p.evaluate(f); } await p.kut(ms); const m = {}; p.log.slice(a).forEach((x) => { m[x] = (m[x] || 0) + 1; }); return m; };
  p.yop = async () => { await b.close(); srv.close(); };
  return p;
};

if (require.main === module) (async () => {
  const eski = process.argv[2] === "eski", p = await exports.och({ eski });
  let xato = 0;
  const tek = (nom, m, chegara, ruxsat) => {
    const yomon = Object.keys(m).filter((k) => !/^OPTIONS|^chat:rad/.test(k) && (m[k] > chegara || (ruxsat && !ruxsat.test(k))));
    if (yomon.length) { xato++; }
    console.log((yomon.length ? "XATO  " : "ok    ") + nom + ": " + JSON.stringify(m) + (yomon.length ? "  <- " + yomon.join(", ") : ""));
  };
  tek("ilova ochilishi", await p.sana(null, 5000, 0), 1);
  tek("bosh sahifa, birinchi ochilish", await p.sana(() => openHub(), 5000), 1);
  tek("darslarga kirish", await p.sana(() => hubGo(drOpen)(), 1500), 1);
  tek("bosh sahifaga qaytish", await p.sana(() => $("dr-back").click(), 4500), 1);
  tek("kubokka kirish", await p.sana(() => hubGo(openCup)(), 1500), 1);
  tek("bosh sahifaga qaytish", await p.sana(() => $("cup-back").click(), 4500), 1);
  tek("chatga kirish", await p.sana(() => hubGo(openChat)(), 1500), 1);
  tek("chatdan qaytish", await p.sana(() => $("chat-back").click(), 4500), 2);
  tek("tinch 22 soniya", await p.sana(null, 22000), 1, /^presence$|^pochta$/);
  if (p.xato.length) { xato++; console.log("SAHIFA XATOSI", p.xato); }
  if (p.yoq.length) { xato++; console.log("TOPILMAGAN FAYL", p.yoq); }
  console.log("XATO: " + xato);
  await p.yop();
  process.exit(xato ? 1 : 0);
})();
