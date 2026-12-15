// Правила гри (без малювання): карта з 3 біомів-квадратів, гравець, роботи-вороги, метал, креслення, груди заліза.
// Одиниця — «блок». Центр карти (0,0) — головний верстак.

// біоми — квадрат у квадраті (слова користувача): 300×300, 600×600, 900×900
export const HALF = [150, 300, 450];
// роботи в біомах (слова користувача): урон 1/5/10, ХП 100/150/200, скільки їх 10/20/30
export const ROBO = [
  { name: 'ІРЖАВИЙ РОБОТ', dmg: 1, hp: 100, n: 10, val: 1 },
  { name: 'СТАЛЕВИЙ РОБОТ', dmg: 5, hp: 150, n: 20, val: 2 },
  { name: 'ЛІСОВИЙ РОБОТ', dmg: 10, hp: 200, n: 30, val: 3 },
];
export const NO_SPAWN = 60, SEE = 60;          // слова користувача: не з'являються ближче 60 до центру, помічають гравця за 60
export const HIT = 10, HIT_R = 11, HIT_CD = 0.45; // Q б'є на 10 (слова користувача)
export const BOT_R = 7, BOT_CD = 1;           // робот б'є, коли поруч, раз на секунду
export const SPEED = 18, BOT_WALK = 6, BOT_RUN = 11;
export const PICK_R = 12, BENCH_R = 16;
export const REGEN = 0.35;                    // ХП відновлюється дуже повільно (слова користувача)
export const BP_CHANCE = 0.25;                // креслення випадає з шансом 25% (слова користувача)
export const PILES = [5, 7, 9];               // скільки груд заліза в кожному біомі
const RESPAWN = 8;

export const biomeOf = (x, y) => { const d = Math.max(Math.abs(x), Math.abs(y)); return d < HALF[0] ? 0 : d < HALF[1] ? 1 : 2; };
const rand = (a, b) => a + Math.random() * (b - a);

// випадкова точка в кільці біому b, не ближче NO_SPAWN до центру і (якщо дано) не ближче away до точки p
export function spotIn(b, p = null, away = 0) {
  for (let i = 0; i < 200; i++) {
    const h = HALF[b] - 6, x = rand(-h, h), y = rand(-h, h);
    if (biomeOf(x, y) !== b || Math.hypot(x, y) < NO_SPAWN) continue;
    if (p && Math.hypot(x - p.x, y - p.y) < away) continue;
    return { x, y };
  }
  return { x: HALF[b] - 10, y: 0 };
}

let nextId = 1;
export function makeBot(b, at) {
  const r = ROBO[b];
  return { id: nextId++, b, x: at.x, y: at.y, hp: r.hp, max: r.hp, cd: rand(0, 1), to: null, think: 0, chase: false, face: 1, hurt: 0, walk: Math.random() * 9 };
}

export function newGame(save = null) {
  const g = {
    t: 0, p: { x: 0, y: 24, hp: 100, max: 100, cd: 0, face: 1, walk: 0, hurt: 0, moving: false },
    metal: save?.metal ?? 0, bp: save?.bp ?? 0, made: save?.made ?? 0, kills: save?.kills ?? 0,
    bots: [], items: [], piles: [], wait: [], events: [],
  };
  for (let b = 0; b < 3; b++) {
    for (let i = 0; i < ROBO[b].n; i++) g.bots.push(makeBot(b, spotIn(b)));
    for (let i = 0; i < PILES[b]; i++) g.piles.push(makePile(b));
  }
  return g;
}

function makePile(b, p = null) { const s = spotIn(b, p, 50), n = 6 + Math.floor(Math.random() * 5) + b * 2; return { b, x: s.x, y: s.y, left: n, max: n }; }

const say = (g, t, extra = {}) => g.events.push({ t, ...extra });

// input: {mx, my} — напрям ходьби (довжина ≤ 1), hit / pick / use — натиснуто цього кадру
export function step(g, dt, input = {}) {
  g.t += dt; const p = g.p;
  // гравець
  let mx = input.mx || 0, my = input.my || 0; const l = Math.hypot(mx, my); if (l > 1) { mx /= l; my /= l; }
  p.moving = l > 0.05; if (p.moving) { p.x += mx * SPEED * dt; p.y += my * SPEED * dt; p.walk += dt * 9; if (Math.abs(mx) > 0.2) p.face = Math.sign(mx); }
  const lim = HALF[2] - 4; p.x = Math.max(-lim, Math.min(lim, p.x)); p.y = Math.max(-lim, Math.min(lim, p.y));
  p.cd = Math.max(0, p.cd - dt); p.hurt = Math.max(0, p.hurt - dt);
  if (p.hp < p.max) p.hp = Math.min(p.max, p.hp + REGEN * dt);
  if (input.hit && p.cd <= 0) hit(g);
  if (input.pick) pick(g);
  if (input.use) { if (Math.hypot(p.x, p.y) < BENCH_R) say(g, 'bench'); else say(g, 'far'); }

  // роботи
  for (const o of g.bots) bot(g, o, dt);
  // мертві роботи повертаються в свій біом через кілька секунд
  for (let i = g.wait.length - 1; i >= 0; i--) { const w = g.wait[i]; if ((w.t -= dt) <= 0) { g.bots.push(makeBot(w.b, spotIn(w.b, p, 70))); g.wait.splice(i, 1); } }
  // предмети розлітаються й зупиняються; після пробілу летять до гравця
  for (let i = g.items.length - 1; i >= 0; i--) {
    const it = g.items[i]; it.age += dt;
    if (it.fly) { const dx = p.x - it.x, dy = p.y - it.y, d = Math.hypot(dx, dy); const s = Math.min(d, (30 + it.age * 40) * dt); it.x += dx / (d || 1) * s; it.y += dy / (d || 1) * s; if (d < 2) { take(g, it); g.items.splice(i, 1); } continue; }
    it.x += it.vx * dt; it.y += it.vy * dt; const k = Math.exp(-5 * dt); it.vx *= k; it.vy *= k;
  }
  // порожні груди заліза з'являються знову деінде
  for (const q of g.piles) if (q.left <= 0 && (q.back = (q.back ?? 20) - dt) <= 0) Object.assign(q, makePile(q.b, p), { back: undefined });
  // загинув — знову біля верстака (усе зібране лишається)
  if (p.hp <= 0) { p.hp = p.max; p.x = 0; p.y = 24; for (const o of g.bots) o.chase = false; say(g, 'dead'); }
}

function bot(g, o, dt) {
  const p = g.p, r = ROBO[o.b]; o.cd = Math.max(0, o.cd - dt); o.hurt = Math.max(0, o.hurt - dt);
  const dx = p.x - o.x, dy = p.y - o.y, d = Math.hypot(dx, dy);
  o.chase = d < SEE;
  let tx, ty, sp;
  if (o.chase) { tx = p.x; ty = p.y; sp = BOT_RUN; }
  else {
    if ((o.think -= dt) <= 0 || !o.to) { o.think = rand(2, 5); const h = HALF[o.b] - 6; let s = { x: o.x + rand(-40, 40), y: o.y + rand(-40, 40) }; s.x = Math.max(-h, Math.min(h, s.x)); s.y = Math.max(-h, Math.min(h, s.y)); o.to = biomeOf(s.x, s.y) === o.b && Math.hypot(s.x, s.y) > NO_SPAWN * 0.8 ? s : null; }
    if (o.to && Math.random() < 0.6) { tx = o.to.x; ty = o.to.y; sp = BOT_WALK; }
  }
  o.moving = false;
  if (tx !== undefined) { const ex = tx - o.x, ey = ty - o.y, e = Math.hypot(ex, ey); const stop = o.chase ? BOT_R * 0.6 : 1; if (e > stop) { const s = Math.min(e - stop, sp * dt); o.x += ex / e * s; o.y += ey / e * s; o.walk += dt * 8; o.moving = true; if (Math.abs(ex) > 0.5) o.face = Math.sign(ex); } else if (!o.chase) o.to = null; }
  if (o.chase && d < BOT_R && o.cd <= 0) { o.cd = BOT_CD; p.hp -= r.dmg; p.hurt = 0.25; o.swing = 0.25; say(g, 'hurt', { dmg: r.dmg }); }
  o.swing = Math.max(0, (o.swing || 0) - dt);
}

// Q: удар по найближчому роботу поруч
export function hit(g) {
  const p = g.p; p.cd = HIT_CD; p.swing = 0.2; let best = null, bd = HIT_R;
  for (const o of g.bots) { const d = Math.hypot(o.x - p.x, o.y - p.y); if (d < bd) { bd = d; best = o; } }
  if (!best) { say(g, 'miss'); return null; }
  best.hp -= HIT; best.hurt = 0.15; best.chase = true; p.face = Math.sign(best.x - p.x) || p.face;
  const k = 3 / (bd || 1); best.x += (best.x - p.x) * k * 0.3; best.y += (best.y - p.y) * k * 0.3;
  say(g, 'hit', { x: best.x, y: best.y });
  if (best.hp <= 0) kill(g, best);
  return best;
}

// робот зламався: 4–6 шматків металу (дорожчі в далеких біомах) і з шансом 25% креслення
export function kill(g, o) {
  g.kills++;   // для рейтингу: скільки ворожих роботів зламано за всю гру
  g.bots.splice(g.bots.indexOf(o), 1); g.wait.push({ b: o.b, t: RESPAWN });
  const n = 4 + Math.floor(Math.random() * 3), drop = (kind, v) => { const a = Math.random() * Math.PI * 2, s = rand(14, 30); g.items.push({ kind, v, x: o.x, y: o.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, age: 0, fly: false }); };
  for (let i = 0; i < n; i++) drop('metal', ROBO[o.b].val);
  if (Math.random() < BP_CHANCE) drop('bp', 1);
  say(g, 'kill', { x: o.x, y: o.y, n });
}

// пробіл: усе поруч летить до гравця; біля груди заліза — відбиваєш один шматок
export function pick(g) {
  const p = g.p; let got = 0;
  for (const it of g.items) if (!it.fly && it.age > 0.25 && Math.hypot(it.x - p.x, it.y - p.y) < PICK_R) { it.fly = true; it.age = 0; got++; }
  const q = g.piles.find((q) => q.left > 0 && Math.hypot(q.x - p.x, q.y - p.y) < PICK_R);
  if (q) { q.left--; const a = Math.random() * Math.PI * 2; g.items.push({ kind: 'metal', v: 1, x: q.x, y: q.y, vx: Math.cos(a) * 3, vy: Math.sin(a) * 3, age: 1, fly: true }); say(g, 'mine', { x: q.x, y: q.y }); got++; }
  if (!got) say(g, 'nothing');
  return got;
}

function take(g, it) { if (it.kind === 'metal') g.metal += it.v; else g.bp += it.v; say(g, 'take', { kind: it.kind, v: it.v }); }
