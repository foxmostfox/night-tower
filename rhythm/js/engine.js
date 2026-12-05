// «Стрибок у ритмі» — логіка гри без малювання (щоб її можна було перевіряти тестами).
// Одиниці — клітинки: кубик має розмір 1×1. Підлога — y = 0, стеля — y = W.H.
// Гра рахується маленькими кроками по 1/240 с, тож вона завжди однакова (і на телефоні, і в тестах).

export const W = {
  H: 11,            // висота світу (від підлоги до стелі)
  DT: 1 / 240,      // один крок гри, с
  // Числа підібрано за замірами гравців для жанру: ~10,39 клітинки/с, стрибок ~2,15 вгору і ~3,6 вперед.
  SPEED: 10.39,     // швидкість бігу, клітинок/с
  G: 115,           // сила тяжіння (стрибок різкий, але довгий: 3 шипи — нормально, 4 — дуже важко, 5 — ніяк)
  JUMP_V: 23.74,    // стрибок кубика: висота ≈ 2,4 клітинки, у повітрі ≈ 0,41 с (≈ 4,3 клітинки)
  PAD_V: 31.1,      // жовтий батут (≈ 4,2 клітинки)
  ORB_V: 23.74,     // жовте кільце в повітрі — як звичайний стрибок
  FALL_MAX: 40,     // найбільша швидкість падіння
  SHIP_ACC: 62,     // ракета: тягне вгору, поки тримаєш
  SHIP_G: 52,       // ракета: падає, коли відпустив
  SHIP_MAX: 10,
  SNAP: 0.5,        // наскільки «пробачаємо» приземлення на край блока (як у жанрі: зачепив кутик — стаєш зверху)
  CORE: 0.4,        // «серце» кубика: гине від блока, лише коли блок зачепив середину кубика
  HURT: 0.72,       // розмір кубика для шипів (трохи менший за малюнок)
  SPIKE_W: 0.2,     // «зона болю» шипа: вузька й низька, як у жанрі
  SPIKE_H: 0.4, 
  ORB_R: 1.25,      // відстань, на якій кільце ловить кубик (з запасом — так чесніше)
  ORB_BUF: 0.12,    // натиснув трохи раніше, ніж долетів до кільця, — теж рахується
};

const EPS = 1e-6;

/** Готує рівень до гри: сортує об'єкти й розкладає їх по стовпчиках, щоб швидко шукати сусідів. */
export function prepare(level) {
  if (level._cols) return level;
  const cols = new Map();
  level.objects.forEach((o, i) => {
    o.id = i;
    const w = o.w || 1;
    for (let c = Math.floor(o.x); c <= Math.floor(o.x + w - EPS); c++) {
      if (!cols.has(c)) cols.set(c, []);
      cols.get(c).push(o);
    }
  });
  level._cols = cols;
  level._portals = level.objects.filter(o => o.t === "portal").sort((a, b) => a.x - b.x);
  return level;
}

export function newRun(level) {
  prepare(level);
  return {
    x: 0, y: 0, vy: 0, g: 1, mode: "cube", speed: 1,
    onGround: true, held: false, holdT: 99,
    used: {}, padIn: {}, pads: {}, dead: false, won: false, t: 0, jumps: 0,
    events: [],   // що сталося за крок (для звуків і ефектів): jump, pad, orb, portal, land, die, win
  };
}

export function clone(s) {
  return { ...s, used: { ...s.used }, padIn: { ...s.padIn }, pads: { ...s.pads }, events: [] };
}

export function progress(s, level) {
  return Math.max(0, Math.min(100, Math.floor((s.x / level.length) * 100)));
}

const overlap = (ax, ay, aw, ah, bx, by, bw, bh) =>
  ax < bx + bw - EPS && ax + aw > bx + EPS && ay < by + bh - EPS && ay + ah > by + EPS;

function nearby(level, x) {
  const out = [];
  const seen = new Set();
  for (let c = Math.floor(x) - 1; c <= Math.floor(x) + 2; c++) {
    const list = level._cols.get(c);
    if (!list) continue;
    for (const o of list) if (!seen.has(o.id)) { seen.add(o.id); out.push(o); }
  }
  return out;
}

function die(s) { s.dead = true; s.events.push("die"); }

/** Один крок гри. held — чи тримає гравець палець / пробіл. */
export function step(s, level, held) {
  if (s.dead || s.won) return s;
  const { DT } = W;
  s.holdT = held ? (s.held ? s.holdT + DT : 0) : 99;
  s.held = held;
  s.t += DT;
  const prevX = s.x;
  s.x += W.SPEED * s.speed * DT;

  // --- рух угору-вниз ---
  if (s.mode === "cube") {
    if (s.onGround && held) {
      s.vy = W.JUMP_V * s.g; s.onGround = false; s.jumps++; s.events.push("jump");
    }
    s.vy -= W.G * s.g * DT;
    s.vy = Math.max(-W.FALL_MAX, Math.min(W.FALL_MAX, s.vy));
  } else {
    s.vy += (held ? W.SHIP_ACC : -W.SHIP_G) * s.g * DT;
    s.vy = Math.max(-W.SHIP_MAX, Math.min(W.SHIP_MAX, s.vy));
  }
  s.y += s.vy * DT;
  const wasGround = s.onGround;
  s.onGround = false;

  // --- підлога й стеля ---
  if (s.y <= 0) { s.y = 0; if (s.vy < 0) s.vy = 0; if (s.g === 1) s.onGround = true; }
  if (s.y >= W.H - 1) { s.y = W.H - 1; if (s.vy > 0) s.vy = 0; if (s.g === -1) s.onGround = true; }

  const objs = nearby(level, s.x);

  // --- блоки: стати зверху можна, а гине кубик, лише коли блок зачепив його середину ---
  // (як у жанрі: зачепив кутик блока краєм — тебе «підкидає» на нього, тож сходи проходяться легко)
  const cIn = (1 - W.CORE) / 2;
  for (const o of objs) {
    if (o.t !== "block" || !overlap(s.x, s.y, 1, 1, o.x, o.y, o.w, o.h)) continue;
    const top = o.y + o.h, bottom = o.y;
    const reach = W.SNAP + Math.abs(s.vy) * DT;
    // «під ногами» — це верх блока при звичайній тяжінні й низ блока, коли ходиш по стелі
    const feetDepth = s.g === 1 ? top - s.y : s.y + 1 - bottom;
    const headDepth = s.g === 1 ? s.y + 1 - bottom : top - s.y;
    const towardFeet = s.vy * s.g <= 0;
    if (towardFeet && feetDepth <= reach) {
      s.y = s.g === 1 ? top : bottom - 1; s.vy = 0; s.onGround = true;
    } else if (s.mode === "ship" && !towardFeet && headDepth <= reach) {
      s.y = s.g === 1 ? bottom - 1 : top; s.vy = 0;      // ракета ковзає під блоком
    } else if (overlap(s.x + cIn, s.y + cIn, W.CORE, W.CORE, o.x, o.y, o.w, o.h)) { die(s); return s; }
    // інакше лише зачепив кутик краєм — летимо далі, а коли почне падати, стане зверху
  }
  if (s.onGround && !wasGround && s.mode === "cube") s.events.push("land");

  // --- шипи (їхня «зона болю» менша за малюнок — так чесніше) ---
  const ps = W.HURT, px = s.x + (1 - ps) / 2, py = s.y + (1 - ps) / 2;
  for (const o of objs) {
    if (o.t !== "spike") continue;
    const hy = o.down ? o.y + 1 - W.SPIKE_H : o.y;
    if (overlap(px, py, ps, ps, o.x + (1 - W.SPIKE_W) / 2, hy, W.SPIKE_W, W.SPIKE_H)) { die(s); return s; }
  }

  // --- батути й кільця ---
  for (const o of objs) {
    if (o.t === "pad") {
      const hy = o.down ? o.y + 0.7 : o.y;
      if (overlap(s.x, s.y, 1, 1, o.x, hy, 1, 0.3)) {
        if (!s.padIn[o.id]) {
          s.padIn[o.id] = true; s.pads[o.id] = true; s.vy = W.PAD_V * (o.down ? -1 : 1); s.onGround = false; s.events.push("pad");
        }
      } else delete s.padIn[o.id];
    } else if (o.t === "orb" && s.mode === "cube" && !s.used[o.id]) {
      const d = Math.hypot(s.x - o.x, s.y - o.y);
      if (d < W.ORB_R && held && s.holdT <= W.ORB_BUF) {
        s.used[o.id] = true; s.vy = W.ORB_V * s.g; s.onGround = false; s.jumps++; s.events.push("orb");
      }
    }
  }

  // --- портали (спрацьовують, коли середина кубика перетинає портал) ---
  for (const p of level._portals) {
    if (p.x + 0.5 > s.x + 0.5) break;
    if (p.x + 0.5 <= prevX + 0.5) continue;
    if (p.kind === "grav" && s.g !== -1) { s.g = -1; s.vy *= 0.4; s.onGround = false; }
    else if (p.kind === "norm" && s.g !== 1) { s.g = 1; s.vy *= 0.4; s.onGround = false; }
    else if (p.kind === "ship") { s.mode = "ship"; s.vy *= 0.4; s.onGround = false; }
    else if (p.kind === "cube") { s.mode = "cube"; }
    else if (p.kind === "speed") { s.speed = p.v; }
    s.events.push("portal");
  }

  if (s.x >= level.length) { s.won = true; s.events.push("win"); }
  return s;
}

/**
 * Шукає, як пройти рівень (для тестів і перевірки рівнів): рішення «тримати/відпустити» кожні 0,05 с.
 * Повертає { ok, path, maxX } — path = масив true/false для кожного рішення.
 */
export function solve(level, { stepsPer = 12, preferHold = false, strict = false } = {}) {
  prepare(level);
  // strict — «як задумано»: не можна оминути жоден батут і жодне кільце (людина не вгадає хитрих обхідних стрибків)
  const must = strict ? level.objects.filter(o => o.t === "pad" || o.t === "orb").sort((a, b) => a.x - b.x) : [];
  const missed = c => { for (const o of must) { if (o.x + 1.5 > c.x) return false; if (!(o.t === "pad" ? c.pads[o.id] : c.used[o.id])) return true; } return false; };
  const seen = new Set();
  let maxX = 0;
  const order = preferHold ? [true, false] : [false, true];
  // без рекурсії — власний стек (рівні довгі)
  const stack = [{ s: newRun(level), d: 0, i: 0, node: null }];
  const pathOf = node => { const out = []; for (let n = node; n; n = n.up) out.push(n.h); return out.reverse(); };
  while (stack.length) {
    const top = stack[stack.length - 1];
    if (top.i >= 2) { stack.pop(); continue; }
    const h = order[top.i++];
    const c = clone(top.s);
    for (let k = 0; k < stepsPer && !c.dead && !c.won; k++) step(c, level, h);
    maxX = Math.max(maxX, c.x);
    if (c.won) return { ok: true, path: pathOf({ h, up: top.node }), maxX };
    if (c.dead || (strict && missed(c))) continue;
    const key = `${top.d}:${Math.round(c.x * 4)}:${Math.round(c.y * 16)}:${Math.round(c.vy * 2)}:${c.g}:${c.mode}:${c.onGround ? 1 : 0}:${h ? 1 : 0}:${Object.keys(c.used).length}`;
    if (seen.has(key)) continue;
    seen.add(key);
    stack.push({ s: c, d: top.d + 1, i: 0, node: { h, up: top.node } });
  }
  return { ok: false, path: null, maxX };
}

/** Прогоняє рівень за готовим планом (масив рішень). Корисно для перевірок. */
export function replay(level, path, stepsPer = 12) {
  const s = newRun(level);
  for (const h of path) for (let k = 0; k < stepsPer && !s.dead && !s.won; k++) step(s, level, h);
  return s;
}
