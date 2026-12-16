// Правила гри (без малювання): карта з 3 біомів-квадратів, гравець, роботи-вороги, метал, креслення, груди заліза.
// Одиниця — «блок». Центр карти (0,0) — головний верстак.

// біоми (слова користувача): у центрі трава, навколо грязь, потім пісок — квадрат у квадраті 300×300, 600×600, 900×900;
// карта вища: над піском — сніг із ялинками, під піском — лава й базальт
export const HALF = [150, 300, 450], EDGE = 750;
export const BIOME = ['ТРАВА', 'ГРЯЗЬ', 'ПІСОК', 'СНІГ', 'ЛАВА'];
// температура: угорі (сніг) холодно — 0, унизу (лава) гаряче — 100, у центрі 50
export const tempAt = (y) => Math.round(Math.max(0, Math.min(100, 50 + 50 * y / EDGE)));
// роботи в біомах (слова користувача): урон 1/5/10, ХП 100/150/200, скільки їх 10/20/30
export const ROBO = [
  { name: 'ІРЖАВИЙ РОБОТ', dmg: 1, hp: 100, n: 10, val: 1 },
  { name: 'СТАЛЕВИЙ РОБОТ', dmg: 5, hp: 150, n: 20, val: 2 },
  { name: 'ЛІСОВИЙ РОБОТ', dmg: 10, hp: 200, n: 30, val: 3 },
  { name: 'СНІГОВИЙ РОБОТ', dmg: 15, hp: 250, n: 20, val: 4 },
  { name: 'ЛАВОВИЙ РОБОТ', dmg: 20, hp: 300, n: 20, val: 5 },
  // злюща гайка (ідея користувача): інколи випадає з поламаного ворога, встає й біжить на гравця
  { name: 'ЗЛЮЩА ГАЙКА', dmg: 3, hp: 20, n: 0, val: 1, nut: true },
];
// зламані роботи в пустелі (ідея користувача): лежать, не б'ються; Q — розібрати на запчастини: багато металу й 1–2 схеми; новий з'являється через 3 хв
export const WRECK = { n: 3, hp: 40, metal: [8, 12], bp: [1, 2], back: 180 };
// уламки й бар'єр (ідея користувача): уламки лежать у пустелі, ПРОБІЛ — підняти; 5 уламків — бар'єр (B) поруч, у той бік, куди йдеш;
// вороги крізь бар'єр не проходять і не б'ють через нього, а гравець і наші роботи проходять
export const JUNK = { n: 10, back: 40, cost: 5, len: 24, thick: 6, body: 4 };   // розміри — у клітинках карти (1 = 4 пікселі малюнка)
export const NUT = 5, NUT_CHANCE = 0.15, NUT_RUN = 14, NUT_UP = 0.8;   // гайка трохи повільніша за гравця (18) — можна втекти
export const NO_SPAWN = 60, SEE = 60;          // слова користувача: не з'являються ближче 60 до центру, помічають гравця за 60
export const HIT = 10, HIT_R = 11, HIT_CD = 0.45; // Q б'є на 10 (слова користувача)
export const BOT_R = 7, BOT_CD = 1;           // робот б'є, коли поруч, раз на секунду
export const SPEED = 18, BOT_WALK = 6, BOT_RUN = 11;
// персонажі (ідея користувача): ЯЙЦЕ — як було; ПАВУК — швидший, але слабший; відкривається раз за особливу схему + 3 звичайні
export const HEROES = { egg: { name: 'ЯЙЦЕ', speed: SPEED, hp: 100 }, spider: { name: 'ПАВУК', speed: 26, hp: 60, cost: { sbp: 1, bp: 3 } } };
export const PICK_R = 12, BENCH_R = 16;
export const REGEN = 0.35;                    // ХП відновлюється дуже повільно (слова користувача)
export const BP_CHANCE = 0.25;                // креслення випадає з шансом 25% (слова користувача)
export const PILES = [5, 7, 9, 6, 6];               // скільки груд заліза в кожному біомі
const RESPAWN = 8;

// ---------- наші роботи: їх збирають на верстаку й дають їм код ----------
export const COST_METAL = 20;                 // робот коштує 20 металу
export const ACC_NAME = { sword: 'МЕЧ', kit: 'АПТЕЧКА', bag: 'МІШЕЧОК', hat: 'ШАПКА', cone: 'КОНУС' };
// аксесуари — лише для краси (слова користувача): робот усе вміє і без них
export const ACC_HELP = { sword: 'ДЛЯ КРАСИ', kit: 'ДЛЯ КРАСИ', bag: 'ДЛЯ КРАСИ', hat: 'ДЛЯ КРАСИ', cone: 'ДЛЯ КРАСИ' };
export const OWN_HP = 100, NEAR = 12, MAX_LINES = 30, BAG = 20, BUILD_CD = 10, MAX_OWN = 20;   // будівництво — раз на 10 с (слова користувача), не більше 20 наших роботів
// скільки блоків у коді: команди, умови в ромбиках і «НЕ» — кожен рахується
const condN = (c) => !c ? 0 : typeof c === 'string' ? 1 : 1 + condN(c.c);
export const blocks = (prog) => (prog || []).reduce((n, x) => n + 1 + condN(x.c) + blocks(x.body) + blocks(x.else), 0);
// робот — лише за залізо (слова користувача): 20 + по 5 за кожен блок коду; аксесуари безкоштовні
// МОДУЛІ покращують робота (слова користувача). Кожен наступний слот удвічі дорожчий: 8, 16, 32, 64 заліза
export const MODS = {
  heal: { t: 'ЛІКУВАННЯ', help: 'ЛІКУЄ НА 5 БІЛЬШЕ', ico: 'kit' },
  run: { t: 'БІГ', help: 'ХОДИТЬ ШВИДШЕ', ico: 'go' },
  collect: { t: 'ЗБИРАННЯ', help: 'ЗБИРАЄ ШВИДШЕ', ico: 'bag' },
  attack: { t: 'АТАКА', help: 'Б\'Є НА 4 СИЛЬНІШЕ', ico: 'sword' },
};
export const MOD_SLOTS = 4, MOD_COST = 8;
export const slotCost = (i) => MOD_COST * 2 ** i;   // ціна слота номер i (з нуля)
const modsCost = (mods) => (mods || []).reduce((n, _, i) => n + slotCost(i), 0);
const modN = (r, m) => (r.mods || []).filter((x) => x === m).length;   // скільки таких модулів у робота
export const priceOf = (t) => ({ metal: (t.spire ? SPIRE_COST : COST_METAL + modsCost(t.mods)) + 5 * blocks(t.prog), bp: 0 });
// ---------- ШПИЛІ (ідея користувача): окремий розділ у бандурині; ставиш там, де стоїш; між шпилями щонайменше 60 ----------
// коштує 100 + по 5 за блок, має 300 ХП (вороги можуть зламати), програмується, як робот, але не ходить
// ---------- ДОБРИЙ РОБОТ із зеленим оком (ідея користувача): десь раз на 2 хв гуляє пустелею хвилину; продає 1 особливу схему за 100 металу + 5 схем ----------
export const TRADER = { metal: 100, bp: 5, every: [90, 150], stay: 60, r: 14, walk: 5 };
export const SPIRE_COST = 100, SPIRE_GAP = 60, SPIRE_HP = 300, SPIRE_R = 24, SPIRE_SLOTS = 5, LURE_R = 100, PULL_R = 50, LURE_T = 6;
// схеми відкривають блоки коду (слова користувача). Решта блоків відкриті з початку
export const UNLOCK = { not: 2, ifelse: 2, or: 2, go_cold: 1, go_hot: 1, c_temp: 1, back: 1, go_bot: 1, go_pile: 1, go_obj: 1, c_obj: 1, heal: 2, stun: 2, boom: 2, build: 3 };
export const isOpen = (g, id) => !UNLOCK[id] || g.open.includes(id);
export function unlock(g, id) { if (isOpen(g, id)) return 'open'; if (g.bp < UNLOCK[id]) return 'poor'; g.bp -= UNLOCK[id]; g.open.push(id); return 'ok'; }
// функції коду (список користувача)
export const FN = {
  c_res: { t: 'РЕСУРС ПОРУЧ', cond: true },
  c_obj: { t: "ОБ'ЄКТ ПОРУЧ", cond: true },
  c_band: { t: 'БАНДУРИНА ПОРУЧ', cond: true },
  c_bot: { t: 'РОБОТ ПОРУЧ', cond: true },   // інший наш робот поруч
  c_full: { t: 'ВСЕ ХП', cond: true },   // у робота повне здоров'я (разом з «НЕ»: якщо не все ХП)
  c_player: { t: 'ГРАВЕЦЬ ПОРУЧ', cond: true },
  c_enemy: { t: 'ВОРОГ ПОРУЧ', cond: true },
  not: { t: 'НЕ', cond: true },
  c_temp: { t: 'ТЕМПЕРАТУРА <', cond: true },   // «температура < 100 / 75 / 50 / 25» (просив користувач)   // «НЕ [умова]» — усередину вставляється інша умова (просив користувач)
  if: { t: 'ЯКЩО', box: true },
  until: { t: 'ПОКИ НЕ', box: true },
  ifelse: { t: 'ЯКЩО', box: true, two: true },   // ЯКЩО … ІНАКШЕ … (просив користувач)
  or: { t: 'ВИПАДКОВО', box: true, two: true, nocond: true },   // … АБО … — робот навмання робить одне з двох (просив користувач)
  go_pile: { t: 'ЙТИ ДО ГОРИ СМІТТЯ' },
  go_obj: { t: "ЙТИ ДО ОБ'ЄКТА" },
  go_res: { t: 'ЙТИ ДО РЕСУРСУ' },
  go_player: { t: 'ЙТИ ДО ГРАВЦЯ' },
  go_enemy: { t: 'ЙТИ ДО ВОРОГА' },
  go_bot: { t: 'ЙТИ ДО РОБОТА' },   // до найближчого нашого робота (просив користувач)
  go_band: { t: 'ЙТИ ДО БАНДУРИНИ' },
  go_cold: { t: 'ЙТИ ДО ХОЛОДУ' },   // угору, до снігу
  go_hot: { t: 'ЙТИ ДО ТЕПЛА' },     // униз, до лави
  attack: { t: 'АТАКА' },
  back: { t: 'ЗНОВУ З ПОЧАТКУ' },   // почати код спочатку (за описом користувача: «Restarts robot's program»)
  boom: { t: 'САМОЗНИЩЕННЯ' },
  build: { t: 'БУДІВНИЦТВО' },
  collect: { t: 'ЗІБРАТИ' },
  stun: { t: 'ОГЛУШЕННЯ' },
  heal: { t: 'ЛІКУВАЛЬНА АУРА' },
  // лише для шпилів
  lure: { t: 'ПРИМАНИТИ ВОРОГІВ', spire: true },   // вороги навколо біжать до шпиля
  pull: { t: 'ПРИТЯГНУТИ ГАЙКИ', spire: true },    // метал навколо летить до шпиля й іде тобі
  make: { t: 'ЗРОБИТИ ГАЙКУ', spire: true },       // поруч зі шпилем з'являється шматок металу   // лікує гравця й наших роботів поруч (просив користувач); з аптечкою — сильніше
};
export const lines = (prog) => prog.reduce((n, x) => n + 1 + (x.body ? lines(x.body) : 0) + (x.else ? lines(x.else) : 0), 0);

export const biomeOf = (x, y) => { if (y <= -HALF[2]) return 3; if (y >= HALF[2]) return 4; const d = Math.max(Math.abs(x), Math.abs(y)); return d < HALF[0] ? 0 : d < HALF[1] ? 1 : 2; };
// межі біому: для квадратів — сам квадрат, для снігу й лави — смуга над і під піском
export const box = (b) => b < 3 ? { x0: -HALF[b], x1: HALF[b], y0: -HALF[b], y1: HALF[b] } : { x0: -HALF[2], x1: HALF[2], y0: b === 3 ? -EDGE : HALF[2], y1: b === 3 ? -HALF[2] : EDGE };
const inBox = (b, p, m) => { const k = box(b); return { x: Math.max(k.x0 + m, Math.min(k.x1 - m, p.x)), y: Math.max(k.y0 + m, Math.min(k.y1 - m, p.y)) }; };
const rand = (a, b) => a + Math.random() * (b - a);

// випадкова точка в кільці біому b, не ближче NO_SPAWN до центру і (якщо дано) не ближче away до точки p
export function spotIn(b, p = null, away = 0) {
  for (let i = 0; i < 200; i++) {
    const k = box(b), x = rand(k.x0 + 6, k.x1 - 6), y = rand(k.y0 + 6, k.y1 - 6);
    if (biomeOf(x, y) !== b || Math.hypot(x, y) < NO_SPAWN) continue;
    if (p && Math.hypot(x - p.x, y - p.y) < away) continue;
    return { x, y };
  }
  const k = box(b); return { x: k.x1 - 10, y: b < 3 ? 0 : (k.y0 + k.y1) / 2 };
}

// дерева стоять завжди на тих самих місцях: у кожному біомі своє
// трава — зелені дерева, грязь — голі, пісок — кактуси, сніг — ялинки, лава — базальтові стовпи
export const TREES = []; { let s = 11; const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; for (let b = 0; b < 5; b++) for (let i = 0; i < [40, 80, 110, 160, 70][b]; i++) { const k = box(b), x = k.x0 + 4 + r() * (k.x1 - k.x0 - 8), y = k.y0 + 4 + r() * (k.y1 - k.y0 - 8); if (biomeOf(x, y) === b && Math.hypot(x, y) > 26) TREES.push({ x, y, b }); } }

let nextId = 1;
export function makeBot(b, at) {
  const r = ROBO[b];
  return { id: nextId++, b, x: at.x, y: at.y, hp: r.hp, max: r.hp, cd: rand(0, 1), to: null, think: 0, chase: false, face: 1, hurt: 0, walk: Math.random() * 9 };
}

export function newGame(save = null) {
  const g = {
    t: 0, p: { x: 0, y: 24, hp: 100, max: 100, cd: 0, face: 1, walk: 0, hurt: 0, moving: false },
    metal: save?.metal ?? 0, bp: save?.bp ?? 0, made: save?.made ?? 0, kills: save?.kills ?? 0,
    bots: [], items: [], piles: [], wait: [], events: [], mine: [],
    tpl: Array.from({ length: 10 }, (_, i) => save?.tpl?.[i] ?? null),
    open: [...(save?.open ?? [])],
    stpl: Array.from({ length: SPIRE_SLOTS }, (_, i) => save?.stpl?.[i] ?? null),   // шаблони шпилів
    sinv: [...(save?.sinv ?? [])],   // збудовані шпилі, які ще треба поставити
    towers: [],
    sbp: save?.sbp ?? 0,   // особливі схеми
    wrecks: [], wreckWait: [],
    scraps: [], scrapWait: [], junk: save?.junk ?? 0,   // уламки на піску й скільки їх у тебе
    walls: (save?.walls ?? []).map((w) => ({ x: w.x, y: w.y, v: !!w.v })),   // поставлені бар'єри
    heroes: [...new Set(['egg', ...(save?.heroes ?? [])])].filter((h) => HEROES[h]), hero: 'egg',   // відкриті персонажі й той, за кого граєш
    trader: null, traderT: 60 + Math.random() * 60,   // перший добрий робот — через 1–2 хв
  };
  if (save?.hero && g.heroes.includes(save.hero)) setHero(g, save.hero);
  for (let i = 0; i < WRECK.n; i++) g.wrecks.push(makeWreck());
  for (let i = 0; i < JUNK.n; i++) g.scraps.push(makeScrap());
  for (let b = 0; b < ROBO.length; b++) {
    for (let i = 0; i < ROBO[b].n; i++) g.bots.push(makeBot(b, spotIn(b)));
    for (let i = 0; i < PILES[b]; i++) g.piles.push(makePile(b));
  }
  for (const r of save?.mine || []) g.mine.push(makeOwn(r, r));
  for (const t of save?.towers || []) g.towers.push(makeTower(t, t));
  return g;
}

// гора сміття: 6–10 шматків (далі від центру — більше), серед них 1 схема (у 3 біомі — 2); вибрав усе — за 20 с з'являється нова
function makePile(b, p = null) { const s = spotIn(b, p, 50), n = 6 + Math.floor(Math.random() * 5) + b * 2; return { b, x: s.x, y: s.y, left: n, max: n, bp: b >= 2 ? 2 : 1 }; }
// один шматок з гори: метал або схема (схеми розкидані серед шматків)
function dig(q) { const isBp = q.bp > 0 && Math.random() < q.bp / q.left; q.left--; if (isBp) q.bp--; return isBp ? 'bp' : 'metal'; }

const say = (g, t, extra = {}) => g.events.push({ t, ...extra });

// input: {mx, my} — напрям ходьби (довжина ≤ 1), hit / pick / use — натиснуто цього кадру
export function step(g, dt, input = {}) {
  g.t += dt; const p = g.p;
  // гравець
  let mx = input.mx || 0, my = input.my || 0; const l = Math.hypot(mx, my); if (l > 1) { mx /= l; my /= l; }
  p.moving = l > 0.05; if (p.moving) { const sp = HEROES[g.hero].speed; p.x += mx * sp * dt; p.y += my * sp * dt; p.walk += dt * 9; if (Math.abs(mx) > 0.2) p.face = Math.sign(mx); p.dx = mx; p.dy = my; }
  const lim = HALF[2] - 4; p.x = Math.max(-lim, Math.min(lim, p.x)); p.y = Math.max(4 - EDGE, Math.min(EDGE - 4, p.y));
  p.cd = Math.max(0, p.cd - dt); p.hurt = Math.max(0, p.hurt - dt);
  if (p.hp < p.max) p.hp = Math.min(p.max, p.hp + REGEN * dt);
  if (input.hit && p.cd <= 0) hit(g);
  if (input.pick) pick(g);
  trader(g, dt);
  for (const w of g.wrecks) if (w.hurt > 0) w.hurt -= dt;
  for (let i = g.scrapWait.length - 1; i >= 0; i--) if ((g.scrapWait[i] -= dt) <= 0) { g.scrapWait.splice(i, 1); g.scraps.push(makeScrap(p)); }
  for (let i = g.wreckWait.length - 1; i >= 0; i--) if ((g.wreckWait[i] -= dt) <= 0) { g.wreckWait.splice(i, 1); g.wrecks.push(makeWreck(p)); }
  if (input.use) { if (nearTrader(g)) buy(g); else if (Math.hypot(p.x, p.y) < BENCH_R) say(g, 'bench'); else say(g, 'far'); }

  // роботи
  for (const o of g.bots) bot(g, o, dt);
  for (const r of [...g.mine]) own(g, r, dt);
  for (const s of [...g.towers]) tower(g, s, dt);
  // мертві роботи повертаються в свій біом через кілька секунд
  for (let i = g.wait.length - 1; i >= 0; i--) { const w = g.wait[i]; if ((w.t -= dt) <= 0) { g.bots.push(makeBot(w.b, spotIn(w.b, p, 70))); g.wait.splice(i, 1); } }
  // предмети розлітаються й зупиняються; після пробілу летять до гравця
  for (let i = g.items.length - 1; i >= 0; i--) {
    const it = g.items[i]; it.age += dt;
    if (it.to) {   // шпиль притягує: летить до нього й одразу йде тобі в інвентар
      const t = it.to; if (!g.towers.includes(t)) { it.to = null; continue; }
      const dx = t.x - it.x, dy = t.y - 4 - it.y, d = Math.hypot(dx, dy), s = Math.min(d, (20 + it.age * 30) * dt); it.x += dx / (d || 1) * s; it.y += dy / (d || 1) * s;
      if (d < 2) { if (it.kind === 'metal') g.metal += it.v; else g.bp += it.v; say(g, 'stake', { x: t.x, y: t.y, kind: it.kind, v: it.v }); g.items.splice(i, 1); }
      continue;
    }
    if (it.fly) { const dx = p.x - it.x, dy = p.y - it.y, d = Math.hypot(dx, dy); const s = Math.min(d, (30 + it.age * 40) * dt); it.x += dx / (d || 1) * s; it.y += dy / (d || 1) * s; if (d < 2) { take(g, it); g.items.splice(i, 1); } continue; }
    it.x += it.vx * dt; it.y += it.vy * dt; const k = Math.exp(-5 * dt); it.vx *= k; it.vy *= k;
  }
  // порожні груди заліза з'являються знову деінде
  for (const q of g.piles) if (q.left <= 0 && (q.back = (q.back ?? 20) - dt) <= 0) Object.assign(q, makePile(q.b, p), { back: undefined });
  // загинув — знову біля верстака (усе зібране лишається)
  if (p.hp <= 0) { p.hp = p.max; p.x = 0; p.y = 24; for (const o of g.bots) o.chase = false; say(g, 'dead'); }
}

// добрий робот: з'являється в пустелі, повільно гуляє, через хвилину (або трохи після покупки) іде геть
export const nearTrader = (g) => !!g.trader && Math.hypot(g.trader.x - g.p.x, g.trader.y - g.p.y) < TRADER.r;
// персонажі: відкрити (раз) і перемкнутися; ХП не більше, ніж може мати новий персонаж
export function unlockHero(g, id) {
  const h = HEROES[id]; if (!h) return 'none'; if (g.heroes.includes(id)) return 'have';
  const c = h.cost ?? {}; if (g.sbp < (c.sbp ?? 0) || g.bp < (c.bp ?? 0)) return 'poor';
  g.sbp -= c.sbp ?? 0; g.bp -= c.bp ?? 0; g.heroes.push(id); return 'ok';
}
export function setHero(g, id) {
  if (!g.heroes.includes(id)) return 'locked';
  const k = g.p.hp / g.p.max; g.hero = id; g.p.max = HEROES[id].hp; g.p.hp = Math.max(1, Math.round(Math.min(g.p.max, k * g.p.max))); return 'ok';
}
export function spawnTrader(g) { const s = spotIn(2); g.trader = { x: s.x, y: s.y, t: TRADER.stay, sold: false, to: null, think: 0, face: 1, walk: 0, moving: false }; say(g, 'trader', { x: s.x, y: s.y }); return g.trader; }
function trader(g, dt) {
  const tr = g.trader;
  if (!tr) { if ((g.traderT -= dt) <= 0) { g.traderT = rand(...TRADER.every); spawnTrader(g); } return; }
  if ((tr.t -= dt) <= 0) { say(g, 'tgone', { x: tr.x, y: tr.y }); g.trader = null; return; }
  tr.moving = false;
  if (nearTrader(g)) { tr.face = Math.sign(g.p.x - tr.x) || tr.face; return; }   // поруч гравець — зупиняється й дивиться на нього
  if ((tr.think -= dt) <= 0 || !tr.to) { tr.think = rand(2, 5); const s = inBox(2, { x: tr.x + rand(-30, 30), y: tr.y + rand(-30, 30) }, 6); tr.to = biomeOf(s.x, s.y) === 2 ? s : null; }
  if (tr.to) { const ex = tr.to.x - tr.x, ey = tr.to.y - tr.y, e = Math.hypot(ex, ey); if (e > 1) { const k = Math.min(e, TRADER.walk * dt); tr.x += ex / e * k; tr.y += ey / e * k; tr.walk += dt * 6; tr.moving = true; if (Math.abs(ex) > 0.3) tr.face = Math.sign(ex); } else tr.to = null; }
}
// купити особливу схему (E біля доброго робота): одну за зустріч
export function buy(g) {
  const tr = g.trader; if (!tr || !nearTrader(g)) return 'far';
  if (tr.sold) { say(g, 'tsold', { x: tr.x, y: tr.y }); return 'sold'; }
  if (g.metal < TRADER.metal || g.bp < TRADER.bp) { say(g, 'tpoor', { x: tr.x, y: tr.y }); return 'poor'; }
  g.metal -= TRADER.metal; g.bp -= TRADER.bp; g.sbp++; tr.sold = true; tr.t = Math.min(tr.t, 4);   // помахав і за кілька секунд пішов
  say(g, 'tbuy', { x: tr.x, y: tr.y }); return 'ok';
}

function bot(g, o, dt) {
  const r = ROBO[o.b]; o.cd = Math.max(0, o.cd - dt); o.hurt = Math.max(0, o.hurt - dt); o.swing = Math.max(0, (o.swing || 0) - dt);
  if (o.stun > 0) { o.stun -= dt; o.moving = false; return; }   // оглушений конусом — стоїть
  if (o.stand > 0) { o.stand -= dt; o.moving = false; return; }   // гайка ще лежить і встає
  // ціль — найближчий: гравець або наш робот
  let p = g.p, d = Math.hypot(p.x - o.x, p.y - o.y);
  for (const m of [...g.mine, ...g.towers]) { const e = Math.hypot(m.x - o.x, m.y - o.y); if (e < d) { d = e; p = m; } }
  // приманений шпилем — біжить до шпиля, де б той не був
  if (o.lureT > 0) { o.lureT -= dt; const t = g.towers.find((s) => s.id === o.lure); if (t) { p = t; d = Math.hypot(t.x - o.x, t.y - o.y); } else o.lureT = 0; }
  if (r.nut) { p = g.p; d = Math.hypot(p.x - o.x, p.y - o.y); }   // гайка біжить лише на гравця, де б він не був
  o.chase = r.nut || o.lureT > 0 || d < SEE;
  let tx, ty, sp;
  if (o.chase) { tx = p.x; ty = p.y; sp = r.nut ? NUT_RUN : BOT_RUN; }
  else {
    if ((o.think -= dt) <= 0 || !o.to) { o.think = rand(2, 5); const s = inBox(o.b, { x: o.x + rand(-40, 40), y: o.y + rand(-40, 40) }, 6); o.to = biomeOf(s.x, s.y) === o.b && Math.hypot(s.x, s.y) > NO_SPAWN * 0.8 ? s : null; }
    if (o.to && Math.random() < 0.6) { tx = o.to.x; ty = o.to.y; sp = BOT_WALK; }
  }
  o.moving = false;
  if (tx !== undefined) { const ex = tx - o.x, ey = ty - o.y, e = Math.hypot(ex, ey); const stop = o.chase ? BOT_R * 0.6 : 1; if (e > stop) { const s = Math.min(e - stop, sp * dt); o.x += ex / e * s; o.y += ey / e * s; o.walk += dt * 8; o.moving = true; if (Math.abs(ex) > 0.5) o.face = Math.sign(ex); } else if (!o.chase) o.to = null; }
  for (const w of g.walls) pushOut(o, w);   // у бар'єр вороги впираються
  if (o.chase && d < BOT_R && o.cd <= 0 && !blocked(g, o, p)) {
    o.cd = BOT_CD; p.hp -= r.dmg; p.hurt = 0.25; o.swing = 0.25;
    if (p === g.p) say(g, 'hurt', { dmg: r.dmg }); else { say(g, 'ohurt', { x: p.x, y: p.y, dmg: r.dmg }); if (p.hp <= 0) lose(g, p, 'lost'); }   // lose знає і про шпилі
  }
}

// Q: удар по найближчому роботу поруч
export function hit(g) {
  const p = g.p; p.cd = HIT_CD; p.swing = 0.2; let best = null, bd = HIT_R;
  for (const o of g.bots) { const d = Math.hypot(o.x - p.x, o.y - p.y); if (d < bd) { bd = d; best = o; } }
  if (!best) for (const w of g.wrecks) { const d = Math.hypot(w.x - p.x, w.y - 3 - p.y); if (d < bd + 4) { bd = d; best = w; } }   // ворог поруч важливіший за зламаного
  if (best?.wreck) { best.hp -= HIT; best.hurt = 0.15; p.face = Math.sign(best.x - p.x) || p.face; say(g, 'hit', { x: best.x, y: best.y }); if (best.hp <= 0) breakWreck(g, best); return best; }
  if (!best) { say(g, 'miss'); return null; }
  best.hp -= HIT; best.hurt = 0.15; best.chase = true; p.face = Math.sign(best.x - p.x) || p.face;
  const k = 3 / (bd || 1); best.x += (best.x - p.x) * k * 0.3; best.y += (best.y - p.y) * k * 0.3;
  say(g, 'hit', { x: best.x, y: best.y });
  if (best.hp <= 0) kill(g, best);
  return best;
}

// ---------- уламки й бар'єри ----------
export function makeScrap(p = null) { const s = spotIn(2, p, 60); return { x: s.x, y: s.y, k: Math.floor(Math.random() * 3) }; }
export const wallBox = (w) => (w.v ? { hw: JUNK.thick / 2, hh: JUNK.len / 2 } : { hw: JUNK.len / 2, hh: JUNK.thick / 2 });
export function pushOut(o, w) {
  const { hw, hh } = wallBox(w), r = JUNK.body, dx = o.x - w.x, dy = o.y - w.y, px = hw + r - Math.abs(dx), py = hh + r - Math.abs(dy);
  if (px <= 0 || py <= 0) return false;
  if (px < py) o.x += (dx < 0 ? -px : px); else o.y += (dy < 0 ? -py : py);
  return true;
}
const inWall = (x, y, w) => { const { hw, hh } = wallBox(w); return Math.abs(x - w.x) <= hw && Math.abs(y - w.y) <= hh; };
// між a і b стоїть бар'єр — удар не проходить
export function blocked(g, a, b) { for (const w of g.walls) for (let t = 0; t <= 1; t += 0.125) if (inWall(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, w)) return true; return false; }
// B: поставити бар'єр поруч у той бік, куди йшов: ідеш угору/вниз — бар'єр лежить упоперек, ідеш убік — стоїть уздовж
export function placeWall(g) {
  const p = g.p; if (g.junk < JUNK.cost) return 'poor';
  const dx = p.dx ?? p.face, dy = p.dy ?? 0, side = Math.abs(dy) > Math.abs(dx);
  const w = side ? { x: p.x, y: p.y + Math.sign(dy) * 12, v: false } : { x: p.x + (Math.sign(dx) || p.face) * 12, y: p.y, v: true };
  if (Math.hypot(w.x, w.y) < 26) return 'bench';
  g.junk -= JUNK.cost; g.walls.push(w); say(g, 'wall', { x: w.x, y: w.y }); return w;
}

// зламаний робот у пустелі: лежить на боці; p — щоб новий не з'явився прямо біля гравця
export function makeWreck(p = null) { const s = spotIn(2, p, 80); return { wreck: true, x: s.x, y: s.y, hp: WRECK.hp, max: WRECK.hp, hurt: 0, face: Math.random() < 0.5 ? -1 : 1 }; }
export function breakWreck(g, w) {
  g.wrecks.splice(g.wrecks.indexOf(w), 1); g.wreckWait.push(WRECK.back);
  const ri = ([a, b]) => a + Math.floor(Math.random() * (b - a + 1)), n = ri(WRECK.metal), k = ri(WRECK.bp);
  const drop = (kind, v) => { const a = Math.random() * Math.PI * 2, s = rand(14, 34); g.items.push({ kind, v, x: w.x, y: w.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, age: 0, fly: false }); };
  for (let i = 0; i < n; i++) drop('metal', ROBO[2].val);
  for (let i = 0; i < k; i++) drop('bp', 1);
  say(g, 'wreck', { x: w.x, y: w.y, n });
}

// робот зламався: 4–6 шматків металу (дорожчі в далеких біомах) і з шансом 25% креслення
export function kill(g, o) {
  const nut = ROBO[o.b].nut;
  g.bots.splice(g.bots.indexOf(o), 1);
  if (!nut) { g.kills++; g.wait.push({ b: o.b, t: RESPAWN }); }   // для рейтингу: скільки ворожих роботів зламано; гайки не рахуються й не з'являються знову
  const n = nut ? 1 + Math.floor(Math.random() * 2) : 4 + Math.floor(Math.random() * 3), drop = (kind, v) => { const a = Math.random() * Math.PI * 2, s = rand(14, 30); g.items.push({ kind, v, x: o.x, y: o.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, age: 0, fly: false }); };
  for (let i = 0; i < n; i++) drop('metal', ROBO[o.b].val);
  if (!nut && Math.random() < BP_CHANCE) drop('bp', 1);
  say(g, 'kill', { x: o.x, y: o.y, n });
  if (!nut && Math.random() < NUT_CHANCE) { g.bots.push({ ...makeBot(NUT, o), stand: NUT_UP }); say(g, 'nut', { x: o.x, y: o.y }); }
}

// пробіл: усе поруч летить до гравця; біля груди заліза — відбиваєш один шматок
export function pick(g) {
  const p = g.p; let got = 0;
  for (const it of g.items) if (!it.fly && it.age > 0.25 && Math.hypot(it.x - p.x, it.y - p.y) < PICK_R) { it.fly = true; it.age = 0; got++; }
  const j = g.scraps.find((j) => Math.hypot(j.x - p.x, j.y - p.y) < PICK_R);
  if (j) { g.scraps.splice(g.scraps.indexOf(j), 1); g.scrapWait.push(JUNK.back); g.junk++; say(g, 'junk', { x: j.x, y: j.y }); got++; }
  const q = g.piles.find((q) => q.left > 0 && Math.hypot(q.x - p.x, q.y - p.y) < PICK_R);
  if (q) { const kind = dig(q), a = Math.random() * Math.PI * 2; g.items.push({ kind, v: 1, x: q.x, y: q.y, vx: Math.cos(a) * 3, vy: Math.sin(a) * 3, age: 1, fly: true }); say(g, 'mine', { x: q.x, y: q.y }); got++; }
  if (!got) say(g, 'nothing');
  return got;
}

function take(g, it) { if (it.kind === 'metal') g.metal += it.v; else g.bp += it.v; say(g, 'take', { kind: it.kind, v: it.v }); }

// ---------- наші роботи ----------
let ownId = 1;
const BENCH = { x: 0, y: 4, bench: true };   // де стоїть верстак (бандурина)
export function makeOwn(t, at = { x: 0, y: 10 }) {
  const acc = [...(t.acc || [])], max = OWN_HP;
  const r = { id: ownId++, own: true, name: t.name || 'РОБОТ', prog: JSON.parse(JSON.stringify(t.prog || [])), acc, mods: [...(t.mods || [])], x: at.x, y: at.y, hp: Math.min(max, t.hp ?? max), max,
    bag: t.bag ?? 0, bagBp: t.bagBp ?? 0, act: null, busy: 0, cd: 0, face: 1, hurt: 0, walk: 0, moving: false, swing: 0, acts: 0 };
  r.gen = life(r); return r;
}
// створити робота з шаблону: метал і креслення списуються
export function build(g, i) {
  const t = g.tpl[i]; if (!t) return 'empty';
  const c = priceOf(t); if (g.metal < c.metal || g.bp < c.bp) return 'poor';
  g.metal -= c.metal; g.bp -= c.bp; g.made++;
  const a = Math.random() * Math.PI * 2, r = makeOwn(t, { x: Math.cos(a) * 9, y: 6 + Math.abs(Math.sin(a)) * 6 }); g.mine.push(r); say(g, 'built', { name: r.name }); return r;
}
// клік по своєму роботу — розібрати й отримати половину ціни (слова користувача)
export function scrap(g, r) {
  const c = priceOf(r), back = { metal: Math.floor(c.metal / 2) + (r.bag || 0), bp: Math.floor(c.bp / 2) + (r.bagBp || 0) };
  g.metal += back.metal; g.bp += back.bp; lose(g, r, 'scrap', back); return back;
}
// лічильник роботів зменшується, коли робота більше нема (слова користувача: «віднімаються коли їх вбили»)
function lose(g, r, why, extra = {}) {
  if (r.tower) { const i = g.towers.indexOf(r); if (i < 0) return; g.towers.splice(i, 1); say(g, why, { x: r.x, y: r.y, name: r.name, tower: true, ...extra }); return; }
  const i = g.mine.indexOf(r); if (i < 0) return; g.mine.splice(i, 1); g.made = Math.max(0, g.made - 1); say(g, why, { x: r.x, y: r.y, name: r.name, ...extra });
}
// шпиль: стоїть на місці, виконує свій код
export function makeTower(t, at) {
  const s = { id: ownId++, tower: true, spire: true, name: t.name || 'ШПИЛЬ', prog: JSON.parse(JSON.stringify(t.prog || [])), x: at.x, y: at.y, hp: Math.min(SPIRE_HP, t.hp ?? SPIRE_HP), max: SPIRE_HP,
    act: null, busy: 0, cd: 0, bcd: 0, face: 1, hurt: 0, swing: 0, acts: 0 };
  s.gen = life(s); return s;
}
// збудувати шпиль із шаблону (у бандурині): метал списується, шпиль іде в сумку
export function buildSpire(g, i) {
  const t = g.stpl[i]; if (!t) return 'empty';
  const c = priceOf({ ...t, spire: true }); if (g.metal < c.metal) return 'poor';
  g.metal -= c.metal; g.sinv.push({ name: t.name, prog: JSON.parse(JSON.stringify(t.prog || [])) }); return 'ok';
}
// поставити шпиль із сумки там, де стоїш: не ближче 60 до іншого шпиля і не впритул до верстака
export function placeSpire(g) {
  if (!g.sinv.length) return 'none';
  const p = g.p; if (Math.hypot(p.x, p.y) < BENCH_R + 6) return 'bench';
  if (g.towers.some((s) => Math.hypot(s.x - p.x, s.y - p.y) < SPIRE_GAP)) return 'near';
  const s = makeTower(g.sinv.shift(), { x: p.x, y: p.y }); g.towers.push(s); say(g, 'placed', { x: s.x, y: s.y, name: s.name }); return s;
}
function tower(g, s, dt) {
  s.hurt = Math.max(0, s.hurt - dt); s.swing = Math.max(0, s.swing - dt); s.bcd = Math.max(0, (s.bcd || 0) - dt);
  s.check = checker(g, s);
  if (s.busy <= 0) start(g, s);
  s.busy -= dt;
}

// виконання коду: рядок за рядком, по колу; ЯКЩО — заходить усередину, коли умова є; ПОКИ НЕ — повторює, доки умови нема
function* run(r, body) {
  for (const n of body) {
    if (n.f === 'if') { if (r.check(n.c)) yield* run(r, n.body); }
    else if (n.f === 'ifelse') { yield* run(r, r.check(n.c) ? n.body : n.else || []); }
    else if (n.f === 'or') { yield* run(r, Math.random() < 0.5 ? n.body : n.else || []); }   // навмання одне з двох
    else if (n.f === 'until') { while (!r.check(n.c)) { const a = r.acts; yield* run(r, n.body); if (r.acts === a) yield 'idle'; } }
    else { r.acts++; yield n; }
  }
}
function* life(r) { for (;;) { const a = r.acts; yield* run(r, r.prog); if (r.acts === a) yield 'idle'; } }

const nearest = (list, r, R, ok = () => true) => { let best = null, bd = R; for (const o of list) { if (!ok(o)) continue; const d = Math.hypot(o.x - r.x, o.y - r.y); if (d < bd) { bd = d; best = o; } } return best; };
function look(g, r, what, R) {
  if (what === 'res') return nearest(g.items, r, R, (it) => !it.fly && it.age > 0.25);
  if (what === 'pile') return nearest(g.piles, r, R, (q) => q.left > 0);
  if (what === 'player') return Math.hypot(g.p.x - r.x, g.p.y - r.y) < R ? g.p : null;
  if (what === 'enemy') return nearest(g.bots, r, R);
  if (what === 'bot') return nearest(g.mine, r, R, (m) => m !== r);
  // бандурина — це верстак; об'єкт — усе, крім гравця (слова користувача): купи, верстак, роботи, метал, дерева
  // холод — угору, тепло — униз (до краю карти)
  if (what === 'cold' || what === 'hot') return { x: r.x, y: Math.max(6 - EDGE, Math.min(EDGE - 6, r.y + (what === 'cold' ? -30 : 30))) };
  if (what === 'band') return Math.hypot(r.x, r.y - 4) < R ? BENCH : null;
  if (what === 'obj') return nearest([...g.piles.filter((q) => q.left > 0), BENCH, ...g.bots, ...g.mine.filter((m) => m !== r), ...g.towers.filter((s) => s !== r), ...g.items.filter((it) => !it.fly), ...TREES], r, R);
  return null;
}
const DUR = { idle: 0.25, attack: 1, collect: 1, stun: 1, heal: 1, lure: 1, pull: 1, make: 3 };
// умова: назва (c_enemy…) або { f: 'not', c: умова всередині } / { f: 'c_temp', n }; шпиль бачить далі, ніж робот
const checker = (g, r) => { const R = r.tower ? SPIRE_R : NEAR; const ck = (c) => !c ? false : typeof c === 'object' ? (c.f === 'not' ? !ck(c.c) : c.f === 'c_temp' ? tempAt(r.y) < c.n : false) : c === 'c_full' ? r.hp >= r.max : !!look(g, r, c.slice(2), c === 'c_band' || c === 'c_obj' ? R + 6 : R); return ck; };
function own(g, r, dt) {
  r.cd = Math.max(0, r.cd - dt); r.hurt = Math.max(0, r.hurt - dt); r.swing = Math.max(0, r.swing - dt); r.moving = false;
  // умова: назва (c_enemy…) або { f: 'not', c: умова всередині }; порожнє «НЕ» — як у Scratch, правда
  r.check = checker(g, r);
  r.bcd = Math.max(0, (r.bcd || 0) - dt);
  if (Math.hypot(r.x, r.y - 4) < NEAR + 6) unload(g, r);   // «бандурина поруч» — мішечок вивантажується сам
  if (r.busy <= 0) start(g, r);
  if (!g.mine.includes(r)) return;
  r.busy -= dt;
  // ходьба: «йти до …» — 1 секунда (слова користувача)
  if (r.act?.startsWith('go_')) {
    const t = look(g, r, r.act.slice(3), 200);
    if (t) { const ex = t.x - r.x, ey = t.y - r.y, e = Math.hypot(ex, ey), stop = t.bench ? 9 : 5; if (e > stop) { const k = Math.min(e - stop, 12 * (1 + 0.4 * modN(r, 'run')) * dt); r.x += ex / e * k; r.y += ey / e * k; r.walk += dt * 8; r.moving = true; if (Math.abs(ex) > 0.3) r.face = Math.sign(ex); } }
    else r.busy = Math.min(r.busy, 0.25);
  }
}
function unload(g, r) { if (r.bag || r.bagBp) { g.metal += r.bag; g.bp += r.bagBp; say(g, 'unload', { x: r.x, y: r.y, v: r.bag, bp: r.bagBp }); r.bag = r.bagBp = 0; } }
function start(g, r) {
  const v = r.gen.next().value, node = typeof v === 'object' ? v : null, f = node ? node.f : v, fn = FN[f]; r.act = f; r.busy = DUR[f] ?? 1;
  const R = r.tower ? SPIRE_R : NEAR;   // шпиль дістає далі
  if (r.tower && (f.startsWith('go_') || f === 'collect' || f === 'boom')) { r.act = null; r.busy = 0.25; return; }   // шпиль не ходить
  if (!r.tower && fn?.spire) { r.busy = 0.25; return; }
  if (f === 'back') { r.gen = life(r); r.busy = 0.1; }   // код іде з першого блока
  else if (f === 'attack') { const o = look(g, r, 'enemy', R); if (!o) { r.busy = 0.25; return; } const dmg = 8 + 4 * modN(r, 'attack'); o.hp -= dmg; o.hurt = 0.15; r.swing = 0.25; r.face = Math.sign(o.x - r.x) || r.face; say(g, 'ohit', { x: o.x, y: o.y, dmg }); if (o.hp <= 0) kill(g, o); }
  else if (f === 'collect') {   // зібране одразу йде тобі в інвентар (слова користувача), носити на базу не треба
    let got = 0; for (let i = g.items.length - 1; i >= 0; i--) { const it = g.items[i]; if (!it.fly && it.age > 0.25 && Math.hypot(it.x - r.x, it.y - r.y) < PICK_R) { if (it.kind === 'metal') g.metal += it.v; else g.bp += it.v; g.items.splice(i, 1); got++; } }
    const q = !got && g.piles.find((q) => q.left > 0 && Math.hypot(q.x - r.x, q.y - r.y) < PICK_R); if (q) { if (dig(q) === 'bp') g.bp++; else g.metal++; got++; say(g, 'mine', { x: q.x, y: q.y }); }
    if (!got) r.busy = 0.25; else { say(g, 'rtake', { x: r.x, y: r.y, n: got }); r.busy = 1 / (1 + 0.5 * modN(r, 'collect')); }   // модуль збирання — швидше
  }
  else if (f === 'stun') { const o = look(g, r, 'enemy', R); if (!o) { r.busy = 0.25; return; } o.stun = 2; o.chase = false; say(g, 'stun', { x: o.x, y: o.y }); }
  else if (f === 'heal') { const hv = 10 + 5 * modN(r, 'heal'); let n = 0; for (const t of [g.p, ...g.mine, ...g.towers]) if (t !== r && Math.hypot(t.x - r.x, t.y - r.y) < R && t.hp < t.max) { t.hp = Math.min(t.max, t.hp + hv); n++; } say(g, 'aura', { x: r.x, y: r.y, n, v: hv }); }
  else if (f === 'build') {
    // будує робота за вибраним шаблоном (1–10) або такого самого, як він сам; платить метал і креслення зі складу гравця
    const t = node?.n != null ? g.tpl[node.n] : r.tower ? null : r;   // шпиль будує лише з шаблону
    if (!t) { r.busy = 0.25; r.bcd = 2; say(g, 'rnotpl', { x: r.x, y: r.y }); return; }
    if (r.bcd > 0 || g.mine.length >= MAX_OWN) { r.busy = 0.25; return; }
    const c = priceOf(t); if (g.metal < c.metal || g.bp < c.bp) { r.busy = 0.25; r.bcd = 2; say(g, 'rpoor', { x: r.x, y: r.y }); return; }
    g.metal -= c.metal; g.bp -= c.bp; g.made++; r.bcd = BUILD_CD; r.swing = 0.25;
    const n = makeOwn({ name: t.name, prog: t.prog, acc: t.acc, mods: t.mods }, { x: r.x + (Math.random() < 0.5 ? -7 : 7), y: r.y + (r.tower ? 8 : 3) }); n.bcd = BUILD_CD; g.mine.push(n); say(g, 'rbuilt', { x: n.x, y: n.y, name: n.name });
  }
  else if (f === 'lure') { let n = 0; for (const o of g.bots) if (!ROBO[o.b].nut && Math.hypot(o.x - r.x, o.y - r.y) < LURE_R) { o.lure = r.id; o.lureT = LURE_T; n++; } say(g, 'lure', { x: r.x, y: r.y, n }); r.swing = 0.3; if (!n) r.busy = 0.25; }
  else if (f === 'pull') { let n = 0; for (const it of g.items) if (!it.fly && !it.to && Math.hypot(it.x - r.x, it.y - r.y) < PULL_R) { it.to = r; it.age = 0; n++; } if (n) { r.swing = 0.3; say(g, 'pull', { x: r.x, y: r.y, n }); } else r.busy = 0.25; }
  else if (f === 'make') { const a = Math.random() * Math.PI * 2; g.items.push({ kind: 'metal', v: 1, x: r.x, y: r.y, vx: Math.cos(a) * 16, vy: Math.sin(a) * 16, age: 0, fly: false }); r.swing = 0.3; say(g, 'make', { x: r.x, y: r.y }); }
  else if (f === 'boom') { for (const o of [...g.bots]) if (Math.hypot(o.x - r.x, o.y - r.y) < 14) { o.hp -= 60; o.hurt = 0.2; if (o.hp <= 0) kill(g, o); } lose(g, r, 'boom'); }
}
