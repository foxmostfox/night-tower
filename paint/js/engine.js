// «Битва фарбою» — правила гри без малювання (їх перевіряють тести).
// Поле — квадрат SIZE×SIZE. Клітинки потрібні лише для підрахунку, на екрані фарба гладка.

export const C = {
  SIZE: 100, ROUND: 60, STEP: 1 / 60,
  R: 3.6,              // радіус гравця
  SPEED: 27, BRUSH: 4.3,
  OWN: 1.08, ENEMY: 0.74,          // швидкість на своїй / чужій фарбі
  FAST: 1.55, FAST_T: 4,           // ⚡
  BIG: 1.8, BIG_T: 5,              // великий пензель
  BOMB_R: 15, FREEZE_T: 1.6,
  ITEM_R: 3.4, ITEM_EVERY: 3.2, ITEM_MAX: 4,
};
export const ITEMS = ["bomb", "fast", "big", "freeze"];
export const BOTS = {
  easy: { speed: 0.78, think: 1.1, looks: 4 },
  normal: { speed: 0.92, think: 0.65, looks: 10 },
  hard: { speed: 1, think: 0.9, looks: 30 },   // думати частіше 0,6 с — гірше: бот метушиться
};
// круглі перешкоди; кути завжди вільні — там старт
export const MAPS = [
  [],
  [{ x: 50, y: 50, r: 11 }],
  [{ x: 32, y: 50, r: 6 }, { x: 68, y: 50, r: 6 }, { x: 50, y: 32, r: 6 }, { x: 50, y: 68, r: 6 }],
  [{ x: 31, y: 31, r: 6.5 }, { x: 69, y: 31, r: 6.5 }, { x: 31, y: 69, r: 6.5 }, { x: 69, y: 69, r: 6.5 }],
];
// місця: 0 — внизу зліва, 1 — вгорі справа, 2 — внизу справа, 3 — вгорі зліва
const SPAWN = [[12, 88], [88, 12], [88, 88], [12, 12]];

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** humans — скільки людей (1–4); bots — "easy" | "normal" | "hard" | null (без ботів). */
export function newGame({ humans = 1, bots = "normal", map = 0, seed = 1 } = {}) {
  const g = {
    t: 0, left: C.ROUND, over: false, rnd: rng(seed), map: MAPS[map],
    grid: new Uint8Array(C.SIZE * C.SIZE), free: 0, items: [], itemIn: 2, players: [],
    stamps: [], events: [],       // що намалювати й озвучити; main.js забирає їх щокадру
  };
  for (let y = 0; y < C.SIZE; y++) for (let x = 0; x < C.SIZE; x++) {
    if (g.map.some(o => Math.hypot(x + 0.5 - o.x, y + 0.5 - o.y) < o.r)) g.grid[y * C.SIZE + x] = 255;
    else g.free++;
  }
  const count = bots ? 4 : humans;
  for (let i = 0; i < count; i++) {
    const [x, y] = SPAWN[i];
    g.players.push({ i, x, y, ix: 0, iy: 0, face: Math.atan2(50 - y, 50 - x), moving: false, cells: 0,
      fast: 0, big: 0, frozen: 0, drip: 0, bot: i < humans ? null : { ...BOTS[bots], wait: 0, tx: x, ty: y } });
  }
  for (const p of g.players) stamp(g, p.x, p.y, 7, p.i);
  return g;
}

/** Ляпка фарби: зафарбовує клітинки й каже малювальнику, де коло. */
export function stamp(g, cx, cy, r, i) {
  const n = C.SIZE, mine = i + 1;
  for (let y = Math.max(0, Math.floor(cy - r)); y <= Math.min(n - 1, Math.ceil(cy + r)); y++)
    for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(n - 1, Math.ceil(cx + r)); x++) {
      if ((x + 0.5 - cx) ** 2 + (y + 0.5 - cy) ** 2 > r * r) continue;
      const k = y * n + x, was = g.grid[k];
      if (was === 255 || was === mine) continue;
      if (was) g.players[was - 1].cells--;
      g.grid[k] = mine; g.players[i].cells++;
    }
  g.stamps.push({ x: cx, y: cy, r, i });
}

const cellAt = (g, x, y) => {
  const n = C.SIZE, k = v => Math.max(0, Math.min(n - 1, Math.floor(v)));
  return g.grid[k(y) * n + k(x)];
};
export const percent = (g, i) => (100 * g.players[i].cells) / g.free;

/** Місця від першого до останнього; однакова кількість клітинок — однакове місце. */
export function ranking(g) {
  const list = g.players.map(p => ({ i: p.i, bot: !!p.bot, cells: p.cells, pct: percent(g, p.i) }))
    .sort((a, b) => b.cells - a.cells);
  for (const r of list) r.place = 1 + list.filter(o => o.cells > r.cells).length;
  return list;
}

export function setInput(g, i, x, y) {
  const p = g.players[i], d = Math.hypot(x, y);
  p.ix = d > 1 ? x / d : x; p.iy = d > 1 ? y / d : y;
}

export function useItem(g, p, type) {
  g.events.push({ type, i: p.i, x: p.x, y: p.y });
  if (type === "fast") p.fast = C.FAST_T;
  if (type === "big") p.big = C.BIG_T;
  if (type === "freeze") for (const o of g.players) if (o !== p) o.frozen = C.FREEZE_T;
  if (type === "bomb") {
    stamp(g, p.x, p.y, C.BOMB_R, p.i);
    for (let k = 0; k < 14; k++) {
      const a = g.rnd() * 6.283, d = C.BOMB_R * (0.9 + g.rnd() * 0.5);
      stamp(g, p.x + Math.cos(a) * d, p.y + Math.sin(a) * d, 1 + g.rnd() * 2.6, p.i);
    }
  }
}

function think(g, p) {
  const b = p.bot;
  b.wait = b.think * (0.7 + g.rnd() * 0.6);
  let best = -1e9;
  const look = (x, y, bonus) => {
    let gain = 0;
    for (let dy = -6; dy <= 6; dy += 4) for (let dx = -6; dx <= 6; dx += 4) {
      const X = x + dx, Y = y + dy;
      if (X < 0 || Y < 0 || X >= C.SIZE || Y >= C.SIZE) continue;
      const c = cellAt(g, X, Y);
      if (c !== p.i + 1 && c !== 255) gain += c ? 1.15 : 1;
    }
    const v = gain + bonus - Math.hypot(x - p.x, y - p.y) * 0.16;
    if (v > best) { best = v; b.tx = x; b.ty = y; }
  };
  for (let k = 0; k < b.looks; k++) look(5 + g.rnd() * 90, 5 + g.rnd() * 90, 0);
  for (const it of g.items) look(it.x, it.y, 7);
}

function pushOut(g, p) {
  for (const o of g.map) {
    const dx = p.x - o.x, dy = p.y - o.y, d = Math.hypot(dx, dy) || 1e-6, m = o.r + C.R;
    if (d < m) { p.x = o.x + (dx / d) * m; p.y = o.y + (dy / d) * m; }
  }
  p.x = Math.max(C.R, Math.min(C.SIZE - C.R, p.x));
  p.y = Math.max(C.R, Math.min(C.SIZE - C.R, p.y));
}

/** Один крок гри (1/60 с). */
export function step(g) {
  if (g.over) return;
  const dt = C.STEP;
  g.t += dt; g.left = Math.max(0, C.ROUND - g.t);

  for (const p of g.players) {
    p.fast = Math.max(0, p.fast - dt); p.big = Math.max(0, p.big - dt);
    if (p.frozen > 0) { p.frozen = Math.max(0, p.frozen - dt); p.moving = false; continue; }
    if (p.bot) {
      p.bot.wait -= dt;
      const d = Math.hypot(p.bot.tx - p.x, p.bot.ty - p.y);
      if (p.bot.wait <= 0 || d < 2) think(g, p);
      // плавний поворот, щоб бот не смикався
      const a = Math.atan2(p.bot.ty - p.y, p.bot.tx - p.x);
      p.ix += (Math.cos(a) - p.ix) * 0.14; p.iy += (Math.sin(a) - p.iy) * 0.14;
    }
    const m = Math.hypot(p.ix, p.iy);
    p.moving = m > 0.12;
    if (!p.moving) continue;
    p.face = Math.atan2(p.iy, p.ix);
    const under = cellAt(g, p.x, p.y);
    const ground = under === p.i + 1 ? C.OWN : under && under !== 255 ? C.ENEMY : 1;
    const v = C.SPEED * ground * (p.fast ? C.FAST : 1) * (p.bot ? p.bot.speed : 1);
    p.x += p.ix * v * dt; p.y += p.iy * v * dt;
  }
  // гравці штовхаються
  for (const a of g.players) for (const b of g.players) {
    if (b.i <= a.i) continue;
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1e-6, over = 2 * C.R - d;
    if (over > 0) {
      a.x -= (dx / d) * over / 2; a.y -= (dy / d) * over / 2;
      b.x += (dx / d) * over / 2; b.y += (dy / d) * over / 2;
    }
  }
  // по черзі щокроку міняємо, хто фарбує останнім, — щоб ніхто не мав переваги
  const n = g.players.length, first = Math.round(g.t / dt) % n;
  for (let k = 0; k < n; k++) {
    const p = g.players[(first + k) % n];
    pushOut(g, p);
    if (!p.moving) continue;
    const r = C.BRUSH * (p.big ? C.BIG : 1);
    stamp(g, p.x, p.y, r, p.i);
    p.drip -= dt;
    if (p.drip <= 0) {            // крапельки збоку — край фарби живий, а не рівний
      p.drip = 0.05 + g.rnd() * 0.1;
      const a = p.face + (g.rnd() < 0.5 ? 1.57 : -1.57) + (g.rnd() - 0.5);
      stamp(g, p.x + Math.cos(a) * r * 1.1, p.y + Math.sin(a) * r * 1.1, 0.7 + g.rnd() * 1.5, p.i);
    }
    const hit = g.items.findIndex(it => Math.hypot(it.x - p.x, it.y - p.y) < C.R + C.ITEM_R);
    if (hit >= 0) useItem(g, p, g.items.splice(hit, 1)[0].type);
  }
  // бонуси
  g.itemIn -= dt;
  if (g.itemIn <= 0) {
    g.itemIn = C.ITEM_EVERY;
    for (let tries = 0; tries < 20 && g.items.length < C.ITEM_MAX; tries++) {
      const x = 10 + g.rnd() * 80, y = 10 + g.rnd() * 80;
      if (g.map.some(o => Math.hypot(o.x - x, o.y - y) < o.r + 6)) continue;
      if (g.players.some(p => Math.hypot(p.x - x, p.y - y) < 14)) continue;
      if (g.items.some(o => Math.hypot(o.x - x, o.y - y) < 12)) continue;
      const types = g.players.length > 1 ? ITEMS : ITEMS.filter(q => q !== "freeze");   // наодинці морозити нікого
      g.items.push({ x, y, type: types[Math.floor(g.rnd() * types.length)], born: g.t });
      break;
    }
  }
  if (g.left <= 0) { g.over = true; g.events.push({ type: "end" }); }
}
