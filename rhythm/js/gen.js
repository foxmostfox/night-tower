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
  { w: 4, f: (a, x) => a.s(x + 1) },                                                    // один шип
  { w: 5, f: (a, x) => a.s(x + 1, 0, 2) },                                              // два шипи
  { w: 8, f: (a, x) => { a.s(x + 1); a.s(x + 5); } },                                   // два стрибки поспіль
  { w: 8, f: (a, x) => { a.b(x + 1, 0, 3, 1); a.s(x + 4, 0, 2); } },                    // з блока через шипи
  { w: 16, f: (a, x) => { a.b(x + 1, 0, 3, 1); a.s(x + 4); a.b(x + 5, 0, 3, 2); a.s(x + 8); a.b(x + 9, 0, 3, 3); a.s(x + 12, 0, 3); } }, // сходи
  { w: 10, f: (a, x) => { a.pad(x + 1); a.b(x + 4, 0, 1, 3); a.s(x + 5, 0, 2); } },     // батут через стіну
  { w: 7, f: (a, x) => { a.s(x + 1, 0, 4); a.orb(x + 3, 2); } },                        // яма з кільцем
  { w: 12, f: (a, x) => { a.b(x + 1, 0, 9, 1); a.s(x + 4, 1); a.s(x + 8, 1); } },        // доріжка з шипами
  { w: 10, tier: 1, f: (a, x) => { a.s(x + 1, 0, 7); a.orb(x + 3, 2); a.orb(x + 6, 2); } },        // два кільця поспіль
  { w: 14, tier: 1, f: (a, x) => { a.b(x + 1, 0, 2, 2); a.s(x + 3, 0, 3); a.b(x + 6, 0, 2, 2); a.s(x + 8, 0, 3); a.b(x + 11, 0, 2, 2); } }, // стовпчики
  { w: 8, tier: 2, f: (a, x) => { a.s(x + 1, 0, 2); a.s(x + 5); } },                 // приземлись у щілину й одразу стрибай
  { w: 6, tier: 1, f: (a, x) => a.s(x + 1, 0, 3) },                                     // три шипи — найдовший стрибок кубика
  { w: 11, tier: 2, f: (a, x) => { a.s(x + 1, 0, 3); a.s(x + 7, 0, 3); } },             // дві трійки поспіль
  { w: 8, tier: 1, f: (a, x) => { a.s(x + 1, 0, 3); a.s(x + 5, 0, 3); } },             // трійка, щілина в 1 клітинку, трійка
  { w: 12, tier: 2, f: (a, x) => { a.s(x + 1, 0, 3); a.s(x + 5, 0, 3); a.s(x + 9, 0, 3); } }, // три трійки з щілинами в 1 клітинку
  { w: 8, tier: 2, f: (a, x) => { a.s(x + 1, 0, 7); a.orb(x + 4, 2); } },              // довга яма з одним кільцем
];

/**
 * Збирає рівень. plan — список частин: "cube" (n шматочків), "grav" (те саме догори ногами),
 * "ship" (коридор для ракети), "speed" (прискорення).
 */
export function generate({ seed, length, plan, rest = [2, 4], gap = 4, tier = 0, pickIndex }) {
  const r = rng(seed);
  const objects = [];
  const pick = () => { const list = CHUNKS.filter(c => (c.tier || 0) <= tier); const i = Math.floor(r() * list.length); return list[pickIndex ?? i]; };
  const restW = () => rest[0] + Math.floor(r() * (rest[1] - rest[0] + 1));
  let x = 12, k = 1;
  for (const part of plan) {
    if (part.t === "cube" || part.t === "grav") {
      const flip = part.t === "grav";
      if (flip) { objects.push({ t: "portal", x, y: 0, kind: "grav" }); x += 9; }   // поки кубик долетить до стелі
      for (let i = 0; i < part.n; i++) { const c = pick(); c.f(makeApi(objects, flip, x, k), x); x += Math.round(c.w * k) + restW(); }
      if (flip) { objects.push({ t: "portal", x, y: 0, kind: "norm" }); x += 9; }
    } else if (part.t === "ship") {
      objects.push({ t: "portal", x, y: 0, kind: "ship" }); x += 5;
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
      x += 3; objects.push({ t: "portal", x, y: 0, kind: "cube" }); x += 5;
    } else if (part.t === "speed") {
      objects.push({ t: "portal", x, y: 0, kind: "speed", v: part.v }); x += 3; k = part.v;
    }
  }
  return { objects, length: Math.max(length || 0, x + 10) };
}
