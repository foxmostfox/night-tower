// Збирач важких рівнів «Стрибка в ритмі» зі своїх «шматочків» перешкод.
// Однакове зерно (seed) — завжди однаковий рівень. Які зерна взяти, підібрано інструментом
// tools/rhythm-pick.mjs: рівень мусить проходитись і мати вузькі (але людські) вікна натискань.

import { W } from "./engine.js";

const TOP = W.H - 1;

function rng(seed) {
  let x = (seed * 2654435761) >>> 0 || 1;
  return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; };
}

// api для шматочка: вміє малювати «догори ногами» (коли тяжіння тягне до стелі)
// і розтягувати відстані на прискоренні k (кубик летить далі — місця для приземлення теж мають бути далі)
function makeApi(objects, flip, x0, k) {
  const sx = x => x0 + Math.round((x - x0) * k);
  return {
    s: (x, y = 0, n = 1) => { const X = sx(x); for (let i = 0; i < n; i++) objects.push(flip ? { t: "spike", x: X + i, y: TOP - y, down: true } : { t: "spike", x: X + i, y }); },
    b: (x, y, w = 1, h = 1) => objects.push({ t: "block", x: sx(x), y: flip ? W.H - y - h : y, w: Math.max(1, Math.round(w * k)), h }),
    pad: (x, y = 0) => objects.push(flip ? { t: "pad", x: sx(x), y: TOP - y, down: true } : { t: "pad", x: sx(x), y }),
    orb: (x, y) => objects.push({ t: "orb", x: x0 + (x - x0) * k, y: flip ? TOP - y : y }),
  };
}

// Шматочки для кубика: кожен малює перешкоди від x. tier: 0 — для всіх, 1 — для важких рівнів, 2 — лише для найважчих.
const CHUNKS = [
  { g: "spike", w: 4, f: (a, x) => a.s(x + 1) },                                                    // один шип
  { g: "spike", w: 5, f: (a, x) => a.s(x + 1, 0, 2) },                                              // два шипи
  { g: "spike", w: 8, f: (a, x) => { a.s(x + 1); a.s(x + 5); } },                                   // два стрибки поспіль
  { g: "block", w: 8, f: (a, x) => { a.b(x + 1, 0, 3, 1); a.s(x + 4, 0, 2); } },                    // з блока через шипи
  { w: 11, g: "pillar", f: (a, x) => { a.b(x + 1, 0, 1, 1); a.s(x + 2, 0, 3); a.b(x + 5, 0, 1, 2); a.s(x + 6, 0, 3); a.b(x + 9, 0, 1, 3); } }, // стовпчики вгору над шипами
  { w: 11, g: "pillar", f: (a, x) => { a.b(x + 1, 0, 1, 2); a.s(x + 2, 0, 3); a.b(x + 5, 0, 1, 2); a.s(x + 6, 0, 3); a.b(x + 9, 0, 1, 2); } }, // рівні стовпчики
  { w: 8, g: "pillar", f: (a, x) => { a.b(x + 1, 0, 1, 2); a.s(x + 2, 0, 3); a.b(x + 5, 0, 1, 1); a.s(x + 6); } },              // стовпчики вниз
  { w: 12, g: "slab", f: (a, x) => { a.s(x + 1, 0, 10); a.b(x + 2, 1, 2, 0.5); a.b(x + 6, 1.5, 2, 0.5); a.b(x + 10, 1, 2, 0.5); } }, // плити над ямою з шипами
  { w: 12, g: "slab", f: (a, x) => { a.b(x + 1, 0, 1, 1); a.s(x + 2, 0, 9); a.b(x + 5, 1.5, 3, 0.5); } },                         // зі стовпчика на плиту й далі
  { w: 10, g: "slab", f: (a, x) => { a.s(x + 1, 0, 8); a.b(x + 3, 1, 3, 0.5); } },                                                 // одна плита над довгою ямою
  { w: 7, g: "pad", f: (a, x) => { a.pad(x + 1); a.s(x + 2, 0, 4); } },                                                        // батут над ямою
  { w: 10, g: "pad", f: (a, x) => { a.pad(x + 1); a.b(x + 4, 0, 5, 3); a.s(x + 7, 3); } },                                     // батут на високий блок, а там шип
  { w: 12, g: "pad", f: (a, x) => { a.pad(x + 1); a.s(x + 2, 0, 8); a.orb(x + 5, 2); } },                                    // батут, а тоді кільце
  { g: "pad", w: 10, f: (a, x) => { a.pad(x + 1); a.b(x + 4, 0, 1, 3); a.s(x + 5, 0, 2); } },     // батут через стіну
  { g: "orb", w: 7, f: (a, x) => { a.s(x + 1, 0, 4); a.orb(x + 3, 2); } },                        // яма з кільцем
  { g: "block", w: 12, f: (a, x) => { a.b(x + 1, 0, 9, 1); a.s(x + 4, 1); a.s(x + 8, 1); } },        // доріжка з шипами
  { g: "orb", w: 10, tier: 1, f: (a, x) => { a.s(x + 1, 0, 7); a.orb(x + 3, 2); a.orb(x + 6, 2); } },        // два кільця поспіль
  { g: "pillar", w: 14, tier: 1, f: (a, x) => { a.b(x + 1, 0, 2, 2); a.s(x + 3, 0, 3); a.b(x + 6, 0, 2, 2); a.s(x + 8, 0, 3); a.b(x + 11, 0, 2, 2); } }, // стовпчики
  { g: "spike", w: 8, tier: 2, f: (a, x) => { a.s(x + 1, 0, 2); a.s(x + 5); } },                 // приземлись у щілину й одразу стрибай
  { g: "spike", w: 6, tier: 1, f: (a, x) => a.s(x + 1, 0, 3) },                                     // три шипи — найдовший стрибок кубика
  { g: "spike", w: 11, tier: 2, f: (a, x) => { a.s(x + 1, 0, 3); a.s(x + 7, 0, 3); } },             // дві трійки поспіль
  { g: "spike", w: 8, tier: 1, f: (a, x) => { a.s(x + 1, 0, 3); a.s(x + 5, 0, 3); } },             // трійка, щілина в 1 клітинку, трійка
  { g: "spike", w: 12, tier: 2, f: (a, x) => { a.s(x + 1, 0, 3); a.s(x + 5, 0, 3); a.s(x + 9, 0, 3); } }, // три трійки з щілинами в 1 клітинку
  { g: "orb", w: 8, tier: 2, f: (a, x) => { a.s(x + 1, 0, 7); a.orb(x + 4, 2); } },              // довга яма з одним кільцем
];

/**
 * Збирає рівень. plan — список частин: "cube" (n шматочків), "grav" (те саме догори ногами),
 * "ship" (коридор для ракети), "speed" (прискорення). only — які групи шматочків брати
 * (spike, block, pillar, pad, orb), щоб рівні були різні.
 */
export function generate({ seed, length, plan, rest = [2, 4], gap = 4, tier = 0, only, pickIndex }) {
  const r = rng(seed);
  const objects = [];
  const pick = () => { const list = CHUNKS.filter(c => (c.tier || 0) <= tier && (!only || only.includes(c.g))); const i = Math.floor(r() * list.length); return list[pickIndex ?? i]; };
  const restW = () => rest[0] + Math.floor(r() * (rest[1] - rest[0] + 1));
  let x = 12, k = 1;
  for (const part of plan) {
    if (part.t === "cube" || part.t === "grav") {
      const flip = part.t === "grav";
      if (flip) { objects.push({ t: "portal", x, y: 0, kind: "grav" }); x += 9; }   // поки кубик долетить до стелі
      for (let i = 0; i < part.n; i++) { const c = pick(); c.f(makeApi(objects, flip, x, k), x); x += Math.round(c.w * k) + restW(); }
      if (flip) { objects.push({ t: "portal", x, y: 0, kind: "norm" }); x += 9; }
    } else if (part.t === "ship") {
      objects.push({ t: "portal", x, y: 0, kind: "ship" }); x += Math.round(9 * k);   // щоб ракета встигла піднятися до входу в коридор
      const g = part.gap || gap;
      let c = Math.floor((W.H - g) / 2), last = 0;
      for (let i = 0; i < part.n; i++) {
        const w = 3 + Math.floor(r() * 3);
        if (c > 0) objects.push({ t: "block", x, y: 0, w, h: c });
        if (c + g < W.H) objects.push({ t: "block", x, y: c + g, w, h: W.H - c - g });
        x += w;
        // коридор зсувається щонайбільше на 1 клітинку і без різких «зигзагів»:
        // після зсуву вгору — рівно або далі вгору (і так само вниз), інакше ракета не встигне
        let d = Math.floor(r() * 3) - 1;
        if (last !== 0 && d === -last) d = 0;
        const nc = Math.max(1, Math.min(W.H - g - 1, c + d));
        last = nc - c; c = nc;
      }
      x += 3; objects.push({ t: "portal", x, y: 0, kind: "cube" }); x += Math.round(12 * k);   // кубик випадає з ракети з будь-якої висоти: встигнути впасти, побачити й стрибнути
    } else if (part.t === "speed") {
      objects.push({ t: "portal", x, y: 0, kind: "speed", v: part.v }); x += 3; k = part.v;
    }
  }
  return { objects, length: Math.max(length || 0, x + 10) };
}
