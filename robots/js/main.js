// Малювання, керування й екран гри. Правила — у game.js, картинки — в art.js.
import * as A from './art.js';
import { newGame, step, scrap, placeSpire, SPIRE_GAP, biomeOf, HALF, EDGE, box, tempAt, ROBO, BENCH_R, PICK_R, TREES, TRADER, nearTrader, JUNK, placeWall, wallBox } from './game.js';
import * as Bench from './bench.js';
import { pixelText, glyphs } from './font.js';

const params = new URLSearchParams(location.search), TEST = params.has('test'), MUTE = params.has('mute');
const TOUCH = params.has('touch') || (navigator.maxTouchPoints > 0 && matchMedia('(pointer: coarse)').matches);
const tg = window.Telegram?.WebApp; if (tg) { tg.ready(); tg.expand(); tg.disableVerticalSwipes?.(); tg.setHeaderColor?.('#2a2426'); tg.setBackgroundColor?.('#2a2426'); }
const $ = (id) => document.getElementById(id);
const KEY = 'rb_save_v1', load = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
let g = null, running = false, saveT = 0;
const save = () => { if (!g || TEST) return; try { localStorage.setItem(KEY, JSON.stringify({ metal: g.metal, bp: g.bp, made: g.made, kills: g.kills, x: Math.round(g.p.x), y: Math.round(g.p.y), tpl: g.tpl, open: g.open, stpl: g.stpl, sinv: g.sinv, sbp: g.sbp, junk: g.junk, walls: g.walls.map((w) => ({ x: Math.round(w.x), y: Math.round(w.y), v: w.v })), heroes: g.heroes, hero: g.hero, towers: g.towers.map((s) => ({ name: s.name, prog: s.prog, x: Math.round(s.x), y: Math.round(s.y), hp: Math.ceil(s.hp) })), mine: g.mine.map((r) => ({ name: r.name, prog: r.prog, acc: r.acc, mods: r.mods, x: Math.round(r.x), y: Math.round(r.y), hp: Math.ceil(r.hp), bag: r.bag, bagBp: r.bagBp })) })); } catch { /* */ } };

// ---------- полотно ----------
const cv = $('scene'), ctx = cv.getContext('2d'), low = document.createElement('canvas'), lx = low.getContext('2d');
let P = 3, W = 0, H = 0;   // P — екранних пікселів на піксель арту
function resize() {
  const d = Math.min(window.devicePixelRatio || 1, 3), w = innerWidth * d, h = innerHeight * d;
  cv.width = w; cv.height = h; P = Math.max(3, Math.round(Math.min(w, h * 1.7) / 290));   // великі пікселі (слова користувача: «більш піксельною»)
  W = low.width = Math.ceil(w / P); H = low.height = Math.ceil(h / P); lx.imageSmoothingEnabled = ctx.imageSmoothingEnabled = false;
}
addEventListener('resize', resize); resize();

// дерева стоять завжди на тих самих місцях: у кожному біомі своє
const decor = TREES;

// піксельний текст просто на полотні (той самий шрифт, що й на екрані)
function text(t, x, y, col = '#fff', line = '#2a2426') {
  const rows = [...String(t).toUpperCase()].map((c) => (glyphs[c] ?? glyphs['?']).split(' ')); const w = rows.reduce((a, g) => a + g[0].length + 1, -1);
  for (const [dx, dy, c] of [[-1, 0, line], [1, 0, line], [0, -1, line], [0, 1, line], [0, 0, col]]) { lx.fillStyle = c; let px = Math.round(x - w / 2) + dx; for (const g of rows) { g.forEach((bits, j) => { for (let i = 0; i < bits.length; i++) if (bits[i] === '1') lx.fillRect(px + i, Math.round(y) + j + dy, 1, 1); }); px += g[0].length + 1; } }
}
const pops = [];   // числа, що спливають: +2, -5
const pop = (t, x, y, col) => pops.push({ t, x, y, col, age: 0 });

function draw(dt) {
  if (!W || !H) return;   // вікно ще без розміру (сховане) — нічого не малюємо
  const p = g.p, cx = Math.round(p.x * A.PX - W / 2), cy = Math.round(p.y * A.PX - H / 2);
  const sx = (x) => Math.round(x * A.PX - cx), sy = (y) => Math.round(y * A.PX - cy);
  // за краєм карти — темна безодня
  lx.fillStyle = '#3a3034'; lx.fillRect(0, 0, W, H);
  // підлога: сніг угорі, лава внизу, далі пісок, грязь і трава в центрі
  for (const b of [3, 4, 2, 1, 0]) {
    const k = box(b), X0 = k.x0 * A.PX, Y0 = k.y0 * A.PX, X1 = k.x1 * A.PX, Y1 = k.y1 * A.PX;
    const x0 = Math.max(X0, cx), y0 = Math.max(Y0, cy), x1 = Math.min(X1, cx + W), y1 = Math.min(Y1, cy + H); if (x1 <= x0 || y1 <= y0) continue;
    lx.save(); lx.beginPath(); lx.rect(x0 - cx, y0 - cy, x1 - x0, y1 - y0); lx.clip();
    for (let ty = Math.floor(y0 / 64); ty * 64 < y1; ty++) for (let tx = Math.floor(x0 / 64); tx * 64 < x1; tx++) lx.drawImage(A.floor[b][((tx * 73856093) ^ (ty * 19349663)) >>> 0 & 3], tx * 64 - cx, ty * 64 - cy);
    lx.restore();
    lx.strokeStyle = b >= 2 ? '#2a2426' : '#4a3a3a'; lx.lineWidth = 2; lx.strokeRect(X0 - cx, Y0 - cy, X1 - X0, Y1 - Y0);
  }
  // усе, що стоїть, — по черзі згори вниз
  const list = [];
  const vis = (x, y, m = 60) => { const X = sx(x), Y = sy(y); return X > -m && X < W + m && Y > -m && Y < H + m; };
  for (const d of decor) if (vis(d.x, d.y)) list.push([d.y, () => { const s = A.trees[d.b]; lx.drawImage(s, sx(d.x) - (s.width >> 1), sy(d.y) - s.height + 1); }]);
  for (const q of g.piles) if (q.left > 0 && vis(q.x, q.y)) list.push([q.y, () => { const s = A.pile, k = 0.75 + 0.25 * q.left / q.max, w = Math.round(s.width * k), h = Math.round(s.height * k); shadow(sx(q.x), sy(q.y), w / 2); lx.drawImage(s, sx(q.x) - (w >> 1), sy(q.y) - h + 1, w, h); if (q.bp > 0) lx.drawImage(A.blueprint, sx(q.x) - (w >> 2) - 3, sy(q.y) - (h >> 1) + 2); /* схема визирає з гори */ }]);
  if (vis(0, 0, 80)) list.push([0, () => { const s = A.bench; shadow(0 - cx, 0 - cy, 34); lx.drawImage(s, -cx - (s.width >> 1), -cy - s.height + 2); if (Math.hypot(p.x, p.y) < BENCH_R) text(TOUCH ? 'ВЕРСТАК' : 'E - ВЕРСТАК', -cx, -cy - s.height - 10, '#ffe08a'); }]);
  for (const it of g.items) if (vis(it.x, it.y)) list.push([it.y - 0.1, () => { const s = it.kind === 'metal' ? A.metal : A.blueprint, b = it.fly ? 0 : Math.round(Math.abs(Math.sin(g.t * 4 + it.x)) * 2); lx.drawImage(s, sx(it.x) - (s.width >> 1), sy(it.y) - s.height - b); }]);
  for (const j of g.scraps) if (vis(j.x, j.y)) list.push([j.y - 0.2, () => { const s = A.scraps[j.k], x = sx(j.x), y = sy(j.y); lx.drawImage(s, x - (s.width >> 1), y - s.height + 1); if (Math.hypot(j.x - p.x, j.y - p.y) < PICK_R) text(TOUCH ? 'ЗІБРАТИ - УЛАМОК' : 'ПРОБІЛ - УЛАМОК', x, y - 12, '#ffe08a'); }]);
  for (const w of g.walls) if (vis(w.x, w.y, 120)) list.push([w.y + wallBox(w).hh, () => drawWall(w, sx(w.x), sy(w.y))]);
  for (const w of g.wrecks) if (vis(w.x, w.y)) list.push([w.y - 6, () => drawWreck(w, sx(w.x), sy(w.y))]);
  for (const o of g.bots) if (vis(o.x, o.y)) list.push([o.y, () => drawBot(o, sx(o.x), sy(o.y))]);
  for (const r of g.mine) if (vis(r.x, r.y)) list.push([r.y, () => drawBot(r, sx(r.x), sy(r.y))]);
  for (const s of g.towers) if (vis(s.x, s.y, 90)) list.push([s.y, () => drawTower(s, sx(s.x), sy(s.y))]);
  if (g.trader && vis(g.trader.x, g.trader.y)) list.push([g.trader.y, () => drawTrader(g.trader, sx(g.trader.x), sy(g.trader.y))]);
  list.push([p.y, () => drawPlayer(sx(p.x), sy(p.y))]);
  list.sort((a, b) => a[0] - b[0]); for (const [, f] of list) f();
  // стрілка до верстака, коли він далеко
  const d = Math.hypot(p.x, p.y); if (d > 30) { const a = Math.atan2(-p.y, -p.x), r = 26, ax = W / 2 + Math.cos(a) * r, ay = H / 2 - 8 + Math.sin(a) * r; lx.save(); lx.translate(Math.round(ax), Math.round(ay)); lx.rotate(Math.round((a + Math.PI / 2) / (Math.PI / 8)) * Math.PI / 8); lx.drawImage(A.arrow, -2, -3); lx.restore(); }
  // числа, що спливають
  for (let i = pops.length - 1; i >= 0; i--) { const q = pops[i]; q.age += dt; if (q.age > 0.9) { pops.splice(i, 1); continue; } text(q.t, sx(q.x), sy(q.y) - 30 - q.age * 18, q.col); }
  // гравця вдарили — червоний край екрана
  if (p.hurt > 0) { lx.fillStyle = `rgba(200,40,30,${p.hurt})`; lx.fillRect(0, 0, W, 3); lx.fillRect(0, H - 3, W, 3); lx.fillRect(0, 0, 3, H); lx.fillRect(W - 3, 0, 3, H); }
  ctx.drawImage(low, 0, 0, W * P, H * P);
}
function shadow(x, y, r) { lx.fillStyle = 'rgba(30,20,24,.28)'; lx.beginPath(); lx.ellipse(x, y, Math.max(3, r), Math.max(2, r * 0.35), 0, 0, Math.PI * 2); lx.fill(); }
function drawBot(o, x, y) {
  const s = o.own ? A.robotPic(o.acc) : A.bots[o.b], img = o.hurt > 0.07 ? s.white : s.img, bob = o.moving ? Math.round(Math.abs(Math.sin(o.walk))) : 0, lean = o.swing > 0 ? 2 * o.face : 0;
  shadow(x, y, 12); lx.save(); lx.translate(x + lean, y - bob); if (o.face < 0) lx.scale(-1, 1);
  if (o.stand > 0) { lx.rotate(-Math.PI / 2 * Math.min(1, o.stand / 0.4)); }   // гайка лежить і піднімається
  lx.drawImage(img, -(img.width >> 1), -img.height + 1); lx.restore();
  // зелена шкала ХП над роботом (слова користувача)
  const w = 24, k = Math.max(0, o.hp / o.max), top = y - img.height - 6; lx.fillStyle = '#2a2426'; lx.fillRect(x - w / 2 - 1, top - 1, w + 2, 5); lx.fillStyle = '#4a3a3a'; lx.fillRect(x - w / 2, top, w, 3); lx.fillStyle = '#62d04a'; lx.fillRect(x - w / 2, top, Math.round(w * k), 3); lx.fillStyle = '#a6f08a'; lx.fillRect(x - w / 2, top, Math.round(w * k), 1);
  if (o.stun > 0) text('!!', x, top - 9, '#ffe08a');   // оглушений
  // назва нашого робота, на який наводишся мишкою
  if (o.own && (o === hoverBot || TOUCH)) text(o.name, x, top - 9, '#9cdcff');
}
// шпиль: кристал світиться, коли шпиль щось робить; над ним шкала ХП і назва
function drawTower(s, x, y) {
  const img = A.spire; shadow(x, y, 14);
  if (s.hurt > 0.07) { lx.globalAlpha = 0.6; }
  lx.drawImage(img, x - (img.width >> 1), y - img.height + 1); lx.globalAlpha = 1;
  if (s.swing > 0) { lx.fillStyle = `rgba(127,227,214,${s.swing * 2})`; lx.beginPath(); lx.arc(x, y - img.height + 5, 6 + (0.3 - s.swing) * 30, 0, Math.PI * 2); lx.fill(); }
  const w = 28, k = Math.max(0, s.hp / s.max), top = y - img.height - 6; lx.fillStyle = '#2a2426'; lx.fillRect(x - w / 2 - 1, top - 1, w + 2, 5); lx.fillStyle = '#4a3a3a'; lx.fillRect(x - w / 2, top, w, 3); lx.fillStyle = '#62d04a'; lx.fillRect(x - w / 2, top, Math.round(w * k), 3);
  if (s === hoverBot || TOUCH) text(s.name, x, top - 9, '#7fe3d6');
}
// бар'єр: уздовж — довгий паркан з уламків, упоперек — вузька купа, що тягнеться вгору
function drawWall(w, x, y) {
  const s = w.v ? A.wallV : A.wallH, b = wallBox(w), hw = b.hw * A.PX, hh = b.hh * A.PX, top = y - hh - 1;   // розмір бар'єра в клітинках → у пікселі
  shadow(x, y + hh + 10, hw + 6); lx.drawImage(s, x - (s.width >> 1), top);
  if (w === hoverBot) text("РОЗІБРАТИ БАР'ЄР", x, top - 8, '#ffe08a');
}
// зламаний робот: лежить на боці; поруч — підказка, як розібрати; після удару — шкала, скільки лишилось
function drawWreck(w, x, y) {
  const s = w.hurt > 0.07 ? A.wreck.white : A.wreck.img; shadow(x, y, 15);
  lx.save(); lx.translate(x, y); lx.scale(w.face, 1); lx.rotate(Math.PI / 2); lx.drawImage(s, -s.width + 2, -(s.height >> 1)); lx.restore();
  const top = y - s.width - 4;
  if (w.hp < w.max) { const bw = 22, k = Math.max(0, w.hp / w.max); lx.fillStyle = '#2a2426'; lx.fillRect(x - bw / 2 - 1, top - 1, bw + 2, 5); lx.fillStyle = '#4a3a3a'; lx.fillRect(x - bw / 2, top, bw, 3); lx.fillStyle = '#c9a27c'; lx.fillRect(x - bw / 2, top, Math.round(bw * k), 3); }
  if (Math.hypot(w.x - g.p.x, w.y - 3 - g.p.y) < 24) text(TOUCH ? 'БИТИ - РОЗІБРАТИ' : 'Q - РОЗІБРАТИ', x, top - 9, '#ffe08a');
}
// добрий робот: ходить пустелею; коли ти поруч — показує, що продає
function drawTrader(t, x, y) {
  const s = A.trader, bob = t.moving ? Math.round(Math.abs(Math.sin(t.walk))) : 0;
  shadow(x, y, 10); lx.save(); lx.translate(x, y - bob); if (t.face < 0) lx.scale(-1, 1); lx.drawImage(s, -(s.width >> 1), -s.height + 1); lx.restore();
  const top = y - s.height - 8;
  if (t.sold) text('ДЯКУЮ!', x, top, '#d8e85a');
  else if (nearTrader(g)) { text(`${TOUCH ? '' : 'E - '}ОСОБЛИВА СХЕМА`, x, top - 9, '#d8e85a'); text(`${TRADER.metal} МЕТАЛУ + ${TRADER.bp} СХЕМ`, x, top, '#fff'); }
}
function drawPlayer(x, y) {
  const p = g.p, sp = g.hero === 'spider', s = sp ? A.spider : A.player, bob = p.moving ? Math.round(Math.abs(Math.sin(p.walk))) : 0;
  shadow(x, y, 8); lx.save(); lx.translate(x, y - bob); if (p.face < 0) lx.scale(-1, 1); lx.drawImage(s, -(s.width >> 1), -s.height + 1);
  // кулак: короткий замах уперед під час удару
  if (p.swing > 0) { const fx = sp ? 13 : 6, fy = sp ? -9 : -14; lx.fillStyle = '#2a2426'; lx.fillRect(fx, fy, 6, 5); lx.fillStyle = '#9c8c88'; lx.fillRect(fx + 1, fy + 1, 4, 3); }
  lx.restore();
}

// ---------- екран: ХП угорі зліва, під ним метал, креслення й роботи ----------
const icon = (c, k = 2) => { const [w, h] = [c.width * k, c.height * k], q = document.createElement('canvas'); q.width = w; q.height = h; const x = q.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, w, h); return `<img alt="" src="${q.toDataURL()}" style="width:${w}px;height:${h}px">`; };
const hud = { hp: -1, metal: -1, bp: -1, made: -1, sbp: -1, junk: -1 };
function ui() {
  const p = g.p, hp = Math.ceil(Math.max(0, p.hp));
  if (hp !== hud.hp) { hud.hp = hp; $('hp').style.setProperty('--v', hp / p.max * 100 + '%'); $('hp').classList.toggle('low', hp <= 25); $('hpt').innerHTML = pixelText(`ХП ${hp}`, 2); }
  for (const k of ['metal', 'bp', 'made']) if (g[k] !== hud[k]) { hud[k] = g[k]; $(k).innerHTML = pixelText(String(g[k]), 2); }
  const t = tempAt(p.y); if (t !== hud.temp) { hud.temp = t; $('temp').innerHTML = pixelText(`${t}`, 2, t < 25 ? '#9cdcff' : t > 75 ? '#ffb070' : '#fff'); }   // температура там, де стоїш
  const nt = nearTrader(g); $('b-use').hidden = !(TOUCH && (nt || Math.hypot(p.x, p.y) < BENCH_R));
  if (nt !== hud.nt) { hud.nt = nt; $('b-use').innerHTML = pixelText(nt ? 'КУПИТИ' : 'ВЕРСТАК', 2); }
  if (g.junk !== hud.junk) { hud.junk = g.junk; $('r-junk').hidden = !g.junk; $('junk').innerHTML = pixelText(String(g.junk), 2, '#d8b07c'); const ok = g.junk >= JUNK.cost; $('b-wall').hidden = !ok; $('b-wall').innerHTML = pixelText(`${TOUCH ? '' : 'B - '}ПОСТАВИТИ БАР'ЄР`, 2); }
  if (g.sbp !== hud.sbp) { hud.sbp = g.sbp; $('r-sbp').hidden = !g.sbp; $('sbp').innerHTML = pixelText(String(g.sbp), 2, '#ffe08a'); }   // особливі схеми — видно, коли є хоч одна
  const n = g.sinv.length; if (n !== hud.sinv) { hud.sinv = n; $('b-spire').hidden = !n; $('b-spire').innerHTML = pixelText(`${TOUCH ? '' : 'F - '}ПОСТАВИТИ ШПИЛЬ${n > 1 ? ': ' + n : ''}`, 2); }
}
// ---------- мінімапа вгорі справа: де твої роботи (слова користувача) ----------
let miniT = 0;
function mini(dt) {
  if ((miniT -= dt) > 0) return; miniT = 0.2;
  const c = $('mini'), x = c.getContext('2d'), k = c.width / (HALF[2] * 2), X = (v) => (v + HALF[2]) * k, Y = (v) => (v + EDGE) * k;
  // біоми: сніг, лава, пісок, грязь, трава
  for (const [b, col] of [[3, '#e4edf2'], [4, '#4a3236'], [2, '#d2b47a'], [1, '#7a5a48'], [0, '#6f8a4a']]) { const q = box(b); x.fillStyle = col; x.fillRect(X(q.x0), Y(q.y0), (q.x1 - q.x0) * k, (q.y1 - q.y0) * k); }
  const dot = (o, col, r) => { x.fillStyle = col; x.fillRect(Math.round(X(o.x) - r / 2), Math.round(Y(o.y) - r / 2), r, r); };
  for (const q of g.piles) if (q.left > 0) dot(q, '#a8633f', 2);
  for (const w of g.wrecks) dot(w, '#5a4a48', 3);   // зламані роботи
  for (const w of g.walls) dot(w, '#9a6a44', 3);   // бар'єри
  for (const o of g.bots) dot(o, '#e0503a', 2);
  dot({ x: 0, y: 4 }, '#ffd23a', 4);                                  // бандурина
  for (const s of g.towers) { dot(s, '#2a2426', 6); dot(s, '#e8fff8', 4); }   // шпилі
  for (const r of g.mine) { dot(r, '#2a2426', 5); dot(r, '#7fe3d6', 3); }   // твої роботи — найпомітніші
  if (g.trader) { dot(g.trader, '#2a2426', 6); dot(g.trader, '#d8e85a', 4); }   // добрий робот
  dot(g.p, '#2a2426', 6); dot(g.p, '#c77dff', 4);                     // ти
}
let toastT = 0; const toast = (t, col = '#fff') => { const e = $('toast'); e.innerHTML = pixelText(t, 2, col); e.classList.add('on'); toastT = 2; };

// ---------- наші роботи під мишкою / пальцем: назва; натиснути — розібрати (половина ціни назад) ----------
let hoverBot = null;
function botAt(cx0, cy0) {
  const d = Math.min(window.devicePixelRatio || 1, 3), X = cx0 * d / P, Y = cy0 * d / P;
  const wx = (X - W / 2) / A.PX + g.p.x, wy = (Y - H / 2) / A.PX + g.p.y;
  let best = null, bd = 6; for (const r of g.mine) { const e = Math.hypot(r.x - wx, r.y - 3 - wy); if (e < bd) { bd = e; best = r; } }
  for (const s of g.towers) { const e = Math.hypot(s.x - wx, s.y - 4 - wy); if (e < bd) { bd = e; best = s; } }
  if (!best) for (const w of g.walls) { const { hw, hh } = wallBox(w); if (Math.abs(wx - w.x) < hw + 1 && wy > w.y - hh - 1 && wy < w.y + hh + 4) best = w; }   // бар'єр: клік — розібрати
  return best;
}
cv.addEventListener('mousemove', (e) => { if (g) hoverBot = botAt(e.clientX, e.clientY); cv.style.cursor = hoverBot ? 'pointer' : ''; });
cv.addEventListener('click', (e) => { if (!running || TOUCH) return; const r = botAt(e.clientX, e.clientY); if (r) breakBot(r); });
// поставити шпиль із сумки там, де стоїш
function putSpire() {
  const r = placeSpire(g);
  if (r === 'near') toast(`ЗАБЛИЗЬКО ДО ІНШОГО ШПИЛЯ - ТРЕБА ${SPIRE_GAP}`, '#ff7a64');
  else if (r === 'bench') toast('ЗАБЛИЗЬКО ДО ВЕРСТАКА', '#ff7a64');
  else if (r && r !== 'none') { toast(`${r.name} СТОЇТЬ!`, '#a6f08a'); save(); }
}
function putWall() {
  const r = placeWall(g);
  if (r === 'poor') toast(`ТРЕБА ${JUNK.cost} УЛАМКІВ`, '#ff7a64');
  else if (r === 'bench') toast('ЗАБЛИЗЬКО ДО ВЕРСТАКА', '#ff7a64');
  else { toast("БАР'ЄР СТОЇТЬ! ВОРОГИ НЕ ПРОЙДУТЬ", '#a6f08a'); save(); }
}
function breakBot(r) {
  if (g.walls.includes(r)) { g.walls.splice(g.walls.indexOf(r), 1); g.junk += JUNK.cost; toast(`БАР'ЄР РОЗІБРАНО: +${JUNK.cost} УЛАМКІВ`, '#ffe08a'); save(); return; } const b = scrap(g, r); toast(`${r.name} РОЗІБРАНО: +${b.metal} МЕТАЛУ${b.bp ? ` +${b.bp} СХ.` : ''}`, '#ffe08a'); }

// ---------- керування ----------
const keys = new Set(), press = { hit: false, pick: false, use: false };
addEventListener('keydown', (e) => { if (Bench.isOpen()) { if (e.code === 'KeyE' || e.code === 'Escape') closeBench(); return; } if (!running) return; keys.add(e.code); if (e.code === 'KeyQ') press.hit = true; if (e.code === 'Space') { press.pick = true; e.preventDefault(); } if (e.code === 'KeyE') press.use = true; if (e.code === 'KeyF') putSpire(); if (e.code === 'KeyB') putWall(); });
addEventListener('keyup', (e) => keys.delete(e.code));
addEventListener('blur', () => keys.clear());
const stick = { id: null, x: 0, y: 0, dx: 0, dy: 0 };
if (TOUCH) {
  document.body.classList.add('touch');
  const st = $('stick'), knob = $('knob'), R = 46;
  let tap = null;
  cv.addEventListener('touchstart', (e) => { for (const t of e.changedTouches) tap = { x: t.clientX, y: t.clientY, t: performance.now() }; for (const t of e.changedTouches) if (stick.id === null && t.clientX < innerWidth * 0.55) { stick.id = t.identifier; stick.x = t.clientX; stick.y = t.clientY; stick.dx = stick.dy = 0; st.style.left = t.clientX + 'px'; st.style.top = t.clientY + 'px'; st.classList.add('on'); } e.preventDefault(); }, { passive: false });
  cv.addEventListener('touchmove', (e) => { for (const t of e.changedTouches) if (t.identifier === stick.id) { let dx = t.clientX - stick.x, dy = t.clientY - stick.y; const l = Math.hypot(dx, dy); if (l > R) { dx *= R / l; dy *= R / l; } stick.dx = dx / R; stick.dy = dy / R; knob.style.transform = `translate(${dx}px,${dy}px)`; } e.preventDefault(); }, { passive: false });
  const end = (e) => { for (const t of e.changedTouches) if (tap && running && performance.now() - tap.t < 300 && Math.hypot(t.clientX - tap.x, t.clientY - tap.y) < 12) { const r = botAt(t.clientX, t.clientY); if (r) breakBot(r); } tap = null; for (const t of e.changedTouches) if (t.identifier === stick.id) { stick.id = null; stick.dx = stick.dy = 0; knob.style.transform = ''; st.classList.remove('on'); } };
  cv.addEventListener('touchend', end); cv.addEventListener('touchcancel', end);
  for (const [id, k] of [['b-hit', 'hit'], ['b-pick', 'pick'], ['b-use', 'use']]) $(id).addEventListener('touchstart', (e) => { e.preventDefault(); press[k] = true; $(id).classList.add('down'); }, { passive: false });
  for (const id of ['b-hit', 'b-pick', 'b-use']) $(id).addEventListener('touchend', () => $(id).classList.remove('down'));
}
function input() {
  const k = (c) => +keys.has(c);
  let mx = k('KeyD') + k('ArrowRight') - k('KeyA') - k('ArrowLeft'), my = k('KeyS') + k('ArrowDown') - k('KeyW') - k('ArrowUp');
  if (stick.id !== null) { mx = stick.dx; my = stick.dy; }
  const r = { mx, my, ...press }; press.hit = press.pick = press.use = false; return r;
}

// ---------- події гри → звуки й написи ----------
function events() {
  for (const e of g.events) {
    if (e.t === 'take') pop('+' + e.v, g.p.x, g.p.y - 2, e.kind === 'metal' ? '#dfe4ea' : '#9cc8ff');
    else if (e.t === 'hurt') pop('-' + e.dmg, g.p.x, g.p.y - 4, '#ff7a64');
    else if (e.t === 'hit') pop('-10', e.x, e.y - 4, '#ffe08a');
    else if (e.t === 'bench') openBench();
    else if (e.t === 'ohit') pop('-' + e.dmg, e.x, e.y - 4, '#9cdcff');
    else if (e.t === 'ohurt') pop('-' + e.dmg, e.x, e.y - 4, '#ff7a64');
    else if (e.t === 'lost') toast(`${e.tower ? 'ШПИЛЬ ' : ''}${e.name} ЗЛАМАЛИ ВОРОГИ`, '#ff7a64');
    else if (e.t === 'boom') { pop('БУМ!', e.x, e.y - 4, '#ffb84a'); }
    else if (e.t === 'stun') pop('ОГЛУШЕНО', e.x, e.y - 6, '#ffe08a');
    else if (e.t === 'lure' && e.n) pop('ДО МЕНЕ!', e.x, e.y - 12, '#ffb84a');
    else if (e.t === 'pull') pop('ГАЙКИ, СЮДИ!', e.x, e.y - 12, '#c9e2dd');
    else if (e.t === 'stake') pop('+' + e.v, e.x, e.y - 12, e.kind === 'metal' ? '#dfe4ea' : '#9cc8ff');
    else if (e.t === 'make') pop('+ГАЙКА', e.x, e.y - 12, '#dfe4ea');
    else if (e.t === 'trader') toast("У ПУСТЕЛІ З'ЯВИВСЯ ДОБРИЙ РОБОТ!", '#d8e85a');
    else if (e.t === 'tgone') pop('БУВАЙ!', e.x, e.y - 8, '#d8e85a');
    else if (e.t === 'tpoor') toast(`ТРЕБА ${TRADER.metal} МЕТАЛУ Й ${TRADER.bp} СХЕМ`, '#ff7a64');
    else if (e.t === 'tsold') pop('СХЕМ БІЛЬШЕ НЕМА', e.x, e.y - 8, '#ffe08a');
    else if (e.t === 'tbuy') toast('ОСОБЛИВА СХЕМА ТВОЯ!', '#d8e85a');
    else if (e.t === 'junk') pop('+УЛАМОК', e.x, e.y - 6, '#d8b07c');
    else if (e.t === 'wreck') pop('ЗАПЧАСТИНИ!', e.x, e.y - 8, '#c9a27c');
    else if (e.t === 'nut') pop('ГАЙКА ОЖИЛА!', e.x, e.y - 6, '#ff7a64');
    else if (e.t === 'aura' && e.n) pop('+' + (e.v || 5) + ' ХП', e.x, e.y - 6, '#a6f08a');
    else if (e.t === 'unload') pop('+' + e.v, e.x, e.y - 6, '#dfe4ea');
    else if (e.t === 'rtake') pop('+' + e.n, e.x, e.y - 6, '#c9e2dd');
    else if (e.t === 'rbuilt') { pop('НОВИЙ РОБОТ!', e.x, e.y - 6, '#a6f08a'); }
    else if (e.t === 'rpoor') pop('МАЛО МЕТАЛУ', e.x, e.y - 6, '#ff7a64');
    else if (e.t === 'rnotpl') pop('ШАБЛОН ПОРОЖНІЙ', e.x, e.y - 6, '#ff7a64');
    else if (e.t === 'far') toast('ВЕРСТАК ДАЛЕКО - ЙДИ ЗА СТРІЛКОЮ');
    else if (e.t === 'dead') toast('ТЕБЕ ЗЛАМАЛИ! ТИ БІЛЯ ВЕРСТАКА', '#ff7a64');
  }
  g.events.length = 0;
}

function openBench() { running = false; keys.clear(); Bench.open(g, toast); }
function closeBench() { if (Bench.back()) return; Bench.close(); running = true; save(); }

let last = 0;
function frame(t) {
  const dt = Math.min(0.05, (t - last) / 1000 || 0); last = t;
  if (running) { step(g, dt, input()); events(); if ((saveT -= dt) <= 0) { saveT = 3; save(); } }
  if (toastT > 0 && (toastT -= dt) <= 0) $('toast').classList.remove('on');
  draw(dt); ui(); mini(dt); requestAnimationFrame(frame);
}

async function start() {
  await A.load();
  const s = load(); g = newGame(s); if (s && Number.isFinite(s.x)) { g.p.x = s.x; g.p.y = s.y; }
  $('i-metal').innerHTML = icon(A.metal, 3); $('i-bp').innerHTML = icon(A.blueprint, 3); $('i-made').innerHTML = icon(A.own.img, 1); $('i-temp').innerHTML = icon(A.blockIcons.temp, 3); $('i-sbp').innerHTML = icon(A.sblueprint, 3); $('i-junk').innerHTML = icon(A.scraps[1], 3);
  $('title').innerHTML = pixelText('ЗАЛІЗНІ\nРОБОТИ', 5, '#ffe08a'); $('play').innerHTML = pixelText('ГРАТИ', 3);
  $('help').innerHTML = TOUCH ? pixelText('ЛІВОЮ ЧАСТИНОЮ ЕКРАНА - ХОДИТИ', 2, '#d8cfc8') : pixelText('WASD - ХОДИТИ   Q - БИТИ\nПРОБІЛ - ЗІБРАТИ   E - ВЕРСТАК', 2, '#d8cfc8');
  $('b-hit').innerHTML = pixelText('БИТИ', 2); $('b-pick').innerHTML = pixelText('ЗІБРАТИ', 2); $('b-use').innerHTML = pixelText('ВЕРСТАК', 2);
  $('b-close').innerHTML = pixelText('Х', 3); $('b-close').onclick = closeBench;
  $('b-spire').onclick = (e) => { e.stopPropagation(); if (running) putSpire(); };
  $('b-wall').onclick = (e) => { e.stopPropagation(); if (running) putWall(); };
  $('play').onclick = () => { $('menu').hidden = true; document.body.classList.add('play'); running = true; };
  $('hub').onclick = $('hub2').onclick = () => { save(); const q = new URLSearchParams(location.search); for (const k of ['test', 'mute', 'touch', 'r', 'v']) q.delete(k); location.href = '../hub/' + (q.toString() ? '?' + q : ''); };   // 🛡️ і в меню, і під мінімапою під час гри
  addEventListener('pagehide', save); document.addEventListener('visibilitychange', () => document.hidden && save());
  requestAnimationFrame(frame);
  if (TEST) (await import('./selftest.js')).run({ g, step, setG: (x) => { g = x; } });
}
window.__rb = { get g() { return g; }, step: (dt, i) => step(g, dt, i), A, Bench, openBench, closeBench };
start();
