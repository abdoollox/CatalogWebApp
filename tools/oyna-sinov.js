// Yo'riqnoma, nishon tabrigi va kechikib chiqadigan kartalar bir-birini to'smasligini tekshiradi (haqiqiy barmoq bosishi bilan).
//
// Nega: 2026-12-31 da nishon tabrigi ochiq yo'riqnoma ustiga chiqib, ilovada hech narsa bosilmay qolgan edi.
// Ishlatish sorov-sinov.js dagidek: node tools/oyna-sinov.js. "XATO: 0" chiqishi SHART.
"use strict";
const { och } = require("./sorov-sinov.js");
const KUT = { hp_kq: "1", hp_kq_t: "1" };
const HUB = { hp_start: "world", hp_kurs: "3", hp_kyq_1: "1", hp_kyq_2: "1", hp_kyq_2b: "1", hp_kyq_3: "1", hp_kyq_3t: "1" };
let xato = 0;
const tek = (nom, ok, izoh) => { if (!ok) { xato++; } console.log((ok ? "ok    " : "XATO  ") + nom + (ok ? "" : "  <- " + JSON.stringify(izoh))); };

async function ilova(ls, sekin, ustun) {
  const p = await och({ ls }), j = p.server.javob;
  p.server.javob = async (k, q, b) => {
    const r = await j(k, q, b);
    if (sekin[k]) { await p.kut(sekin[k]); }
    if (k === "nishon") { r.new = b && b.seen ? [] : ["film_1"]; }
    if (k === "dars" && r.kurs) { r.kurs = { n: 3, lessons: 90, need2: 3, need3: 9, need4: 15, fans: 9, fan2: 9, fan3: 9, fan4: 0, bellf: 9, bellar: 9, qurb: 1, needq: 1 }; }
    return ustun && ustun[k] ? ustun[k] : r;
  };
  p.hol = () => p.evaluate(() => ({ yq: !!yq, nsh: !$("nsh").classList.contains("hidden") }));
  p.bos = async (sel) => {
    const c = await p.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, sel);
    await p.touchscreen.tap(c[0], c[1]); await p.kut(400);
  };
  p.kutHol = async (f, ms) => { const t = Date.now(); let h; do { h = await p.hol(); if (f(h)) { return h; } await p.kut(100); } while (Date.now() - t < ms); return h; };
  p.tugat = async (nom) => { tek(nom + ": sahifa xatosi yo'q", !p.xato.length, p.xato); await p.yop(); };
  return p;
}

const SINOV = {
  // Odatdagi tartib: avval tabrik, u yopilgach yo'riqnoma
  tartib: (nom, ls) => async () => {
    const p = await ilova(ls, {});
    let h = await p.kutHol((x) => x.nsh || x.yq, 1900);
    tek(nom + ": tabrik yo'riqnomadan oldin chiqadi", h.nsh && !h.yq, h);
    await p.kut(5000); h = await p.hol();
    tek(nom + ": tabrik ochiq turganda yo'riqnoma kutadi", h.nsh && !h.yq, h);
    await p.bos("#nsh-ok"); h = await p.hol();
    tek(nom + ": «Yopish» ishlaydi", !h.nsh, h);
    h = await p.kutHol((x) => x.yq, 4000);
    tek(nom + ": tabrikdan keyin yo'riqnoma ochiladi", h.yq && !h.nsh, h);
    await p.tugat(nom);
  },
  // Server sekin: yo'riqnoma oldin ochiladi, tabrik u tugagach chiqadi
  sekin: (nom, ls) => async () => {
    const p = await ilova(ls, { nishon: 4000 });
    let h = await p.kutHol((x) => x.yq, 4000);
    await p.kut(5000); h = await p.hol();
    tek(nom + ": kech kelgan tabrik yo'riqnoma ustiga chiqmaydi", h.yq && !h.nsh, h);
    await p.evaluate(() => yqTugat());
    h = await p.kutHol((x) => x.nsh, 3000);
    tek(nom + ": yo'riqnoma tugagach tabrik chiqadi", h.nsh && !h.yq, h);
    await p.bos("#nsh-ok"); h = await p.hol();
    tek(nom + ": «Yopish» ishlaydi", !h.nsh, h);
    await p.tugat(nom);
  },
  // Oxirgi himoya: oyna baribir ustiga chiqib qolsa ham yopiladi
  ustida: async () => {
    const p = await ilova(KUT, { nishon: 60000 });
    await p.kutHol((x) => x.yq, 4000);
    await p.evaluate(() => nshOne({ code: "film_1", got: true }));
    await p.kut(400); await p.bos("#nsh-ok");
    const h = await p.hol();
    tek("ustida: ochiq yo'riqnoma ustidagi oyna yopiladi", h.yq && !h.nsh, h);
    await p.yop();
  },
  // Kubok javob bermasa nishonlar baribir so'raladi
  kubok: async () => {
    const p = await ilova({}, { leaderboard: 60000 });
    await p.kut(1500);
    tek("kubok kechiksa: nishon hali so'ralmagan", p.log.indexOf("nishon") < 0, p.log);
    await p.kut(2500);
    tek("kubok kechiksa: 3 soniyada so'raladi", p.log.filter((x) => x === "nishon").length === 1, p.log);
    await p.yop();
  },
  // So'rovnoma kartasi kutubxonani kech surmaydi
  karta: async () => {
    const p = await ilova({}, {}, { anketa: { ok: true, on: true, done: false, sovga: 20 }, nishon: { ok: true, total: 0, list: [], new: [] } });
    const y = () => p.evaluate(() => { const c = $("ankc"), e = document.querySelector("#rows .kv-film"); return { karta: !!c && !c.classList.contains("hidden"), y: e ? Math.round(e.getBoundingClientRect().top + scrollY) : null }; });
    await p.kut(1200); const a = await y(); await p.kut(4000); const b = await y();
    tek("karta: birinchi soniyada chiqadi", a.karta, a);
    tek("karta: keyin filmlar siljimaydi", a.y === b.y, [a, b]);
    await p.yop();
  }
};

(async () => {
  await Promise.all([SINOV.tartib("kutubxona", KUT)(), SINOV.tartib("bosh sahifa", HUB)(), SINOV.sekin("kutubxona, sekin", KUT)(), SINOV.sekin("bosh sahifa, sekin", HUB)()]);
  await Promise.all([SINOV.ustida(), SINOV.kubok(), SINOV.karta()]);
  console.log("XATO: " + xato);
  process.exit(xato ? 1 : 0);
})();
