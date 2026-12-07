// «Битва фарбою» — малювання, джойстики для 1–4 людей на одному екрані, меню.
import { C, MAPS, ITEMS, newGame, step, setInput, percent, ranking } from "./engine.js";
import { layout, zoneAt, BAND } from "./layout.js";
import { sounds, setMuted, unlock } from "./sound.js";

const $ = id => document.getElementById(id);
const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready(); tg.expand(); tg.disableVerticalSwipes?.();
  tg.setHeaderColor?.("#3b1a78"); tg.setBackgroundColor?.("#3b1a78");
}
const COLORS = [
  { name: "Червоний", c: "#ff3d5e", hi: "#ff8a9d", lo: "#b3123a" },
  { name: "Синій", c: "#2b8cff", hi: "#86c0ff", lo: "#0b4cae" },
  { name: "Зелений", c: "#18c964", hi: "#7ff0ac", lo: "#077a3b" },
  { name: "Жовтий", c: "#ffbf00", hi: "#ffe27a", lo: "#b37400" },
];
const ITEM_INFO = {
  bomb: { c: "#ff5fa2", text: "Бомба: велика ляпка" }, fast: { c: "#ff8a1f", text: "Блискавка: швидкість" },
  big: { c: "#9b5cff", text: "Пензель: ширший слід" }, freeze: { c: "#19b8e6", text: "Лід: інші завмирають" },
};
const FONT = 'ui-rounded, "SF Pro Rounded", -apple-system, "Segoe UI", Roboto, sans-serif';
const TAU = Math.PI * 2;

// ---------- збереження ----------
const KEY = "pb_save_v1";
// foes — боти (null = без ботів, так і за замовчуванням); best — рекорд проти ботів, bestSolo — сам на полі
let save = { games: 0, best: 0, bestSolo: 0, humans: 2, foes: null, muted: false };
try { save = { ...save, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
if (![1, 2, 3, 4].includes(save.humans)) save.humans = 2;
if (!["easy", "normal", "hard", null].includes(save.foes)) save.foes = null;
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
setMuted(save.muted);

// ---------- стан ----------
let g, L, W = 0, H = 0, dpr = 1;
let mode = "menu";            // menu | count | play | pause | end
let resumeTo = "play", count = 0, lastMap = -1, acc = 0, last = 0, shake = 0, lastSec = 0;
let wins = [0, 0, 0, 0], parts = [], rings = [], confetti = [];
const sticks = new Map();     // палець → { i, x0, y0, x, y }
const keys = new Set();

const scene = $("scene"), ctx = scene.getContext("2d");
// фарба живе на окремому великому полотні, тому лишається гладкою на будь-якому екрані
const PAINT = 1200, K = PAINT / C.SIZE;
const paint = document.createElement("canvas"); paint.width = paint.height = PAINT;
const pctx = paint.getContext("2d");

function resize() {
  W = window.innerWidth; H = window.innerHeight; dpr = Math.min(2, window.devicePixelRatio || 1);
  scene.width = Math.round(W * dpr); scene.height = Math.round(H * dpr);
  L = layout(W, H, save.humans);
  sticks.clear();
  const A = L.arena;
  $("pauseBtn").style.left = `${A.x + A.side - 34}px`;
  $("pauseBtn").style.top = `${A.y + A.side + 3}px`;
}
window.addEventListener("resize", resize);

// ---------- хід гри ----------
function show(name) {
  for (const id of ["menu", "pause", "end"]) $(id).classList.toggle("hidden", id !== name);
  $("pauseBtn").classList.toggle("hidden", mode !== "count" && mode !== "play");
}
function fresh(humans, bots) {
  let map; do map = Math.floor(Math.random() * MAPS.length); while (map === lastMap);
  lastMap = map;
  g = newGame({ humans, bots, map, seed: Math.floor(Math.random() * 1e9) });
  pctx.clearRect(0, 0, PAINT, PAINT);
  parts = []; rings = []; confetti = []; sticks.clear(); acc = 0; shake = 0; lastSec = 99;
}
function toMenu() { fresh(0, "normal"); mode = "menu"; wins = [0, 0, 0, 0]; drawMenu(); show("menu"); }
function start() {
  unlock();
  resize(); fresh(save.humans, botLevel());
  mode = "count"; count = 3.6; lastSec = 4; show(null);
}
function pause() {
  if (mode !== "play" && mode !== "count") return;
  resumeTo = mode; mode = "pause"; sticks.clear(); show("pause");
}
function finish() {
  mode = "end"; sounds.end(); sticks.clear();
  try { tg?.HapticFeedback?.notificationOccurred("success"); } catch {}
  const r = ranking(g), top = r.filter(x => x.place === 1);
  const alone = g.players.length === 1, best = alone ? "bestSolo" : "best";   // без суперників — окремий рекорд і без кубків
  save.games++;
  const mine = Math.floor(percent(g, 0)), record = save.humans === 1 && mine > save[best];
  if (record) save[best] = mine;
  store();
  if (top.length === 1 && !alone) wins[top[0].i]++;
  $("endTitle").textContent = alone ? `Залито ${mine}%!` : top.length > 1 ? "Нічия!" : `${COLORS[top[0].i].name} переміг!`;
  $("endTitle").style.color = top.length > 1 ? "#fff" : COLORS[top[0].i].hi;
  $("bars").innerHTML = r.map(x => `<div class="res"><i style="background:${COLORS[x.i].c}"></i>
    <b><span>${alone ? "" : `${x.place}. `}${COLORS[x.i].name}${x.bot ? " 🤖" : ""}${wins[x.i] ? ` · 🏆 ${wins[x.i]}` : ""}</span><span>${x.pct.toFixed(1)}%</span></b></div>`).join("");
  $("endInfo").textContent = save.humans > 1 ? "" : `${record ? "Новий рекорд" : "Твій рекорд"} ${alone ? "без ботів" : "проти ботів"}: ${save[best]}%`;
  for (let k = 0; k < 140; k++) confetti.push({ x: Math.random() * W, y: -Math.random() * H, vy: 90 + Math.random() * 160,
    a: Math.random() * TAU, s: 5 + Math.random() * 7, c: top.length > 1 ? COLORS[k % 4].c : k % 3 ? COLORS[top[0].i].c : "#fff" });
  show("end");
  const bars = $("bars").querySelectorAll("i");
  requestAnimationFrame(() => requestAnimationFrame(() => bars.forEach((b, k) => { b.style.width = `${alone ? r[k].pct : (100 * r[k].cells) / (r[0].cells || 1)}%`; })));
}

// ---------- меню ----------
const botLevel = () => (save.humans === 4 ? null : save.foes);
function drawMenu() {
  $("humans").innerHTML = [1, 2, 3, 4].map(n => `<button data-n="${n}" class="${n === save.humans ? "on" : ""}" aria-pressed="${n === save.humans}">${n}
    <span class="dots">${COLORS.slice(0, n).map(c => `<i style="background:${c.c}"></i>`).join("")}</span></button>`).join("");
  const opts = [[null, "Без ботів"], ["easy", "Легкі"], ["normal", "Звичайні"], ["hard", "Злі"]];
  $("bots").innerHTML = opts.map(([b, t]) => `<button data-b="${b || ""}" class="${b === botLevel() ? "on" : ""}" aria-pressed="${b === botLevel()}" ${save.humans === 4 ? "disabled style='opacity:.4'" : ""}>${t}</button>`).join("");
  $("hint").textContent = [, botLevel() ? "Тягни пальцем будь-де, і твоя крапля побіжить." : "Ти сам на полі. Залий якнайбільше й побий свій рекорд!",
    "Сядьте один навпроти одного. У кожного свій бік екрана.",
    "Двоє з одного боку, третій навпроти.",
    "По двоє з кожного боку. У кожного свій кут."][save.humans];
  $("muteBtn").textContent = save.muted ? "🔇" : "🔊";
}
$("humans").onclick = e => { const b = e.target.closest("button"); if (b) { save.humans = +b.dataset.n; store(); resize(); drawMenu(); } };
$("bots").onclick = e => { const b = e.target.closest("button"); if (b && !b.disabled) { save.foes = b.dataset.b || null; store(); drawMenu(); } };
$("muteBtn").onclick = () => { save.muted = !save.muted; setMuted(save.muted); store(); drawMenu(); };
$("hubBtn").onclick = () => { location.href = "../hub/" + location.search; };
$("playBtn").onclick = $("againBtn").onclick = $("restartBtn").onclick = start;
$("toMenuBtn").onclick = $("endMenuBtn").onclick = toMenu;
$("pauseBtn").onclick = pause;
$("resumeBtn").onclick = () => { unlock(); mode = resumeTo; show(null); };
document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
for (const type of ITEMS) {
  const d = document.createElement("div"), c = document.createElement("canvas");
  c.width = c.height = 102; const x = c.getContext("2d"); x.translate(51, 51); x.scale(12, 12); drawItem(x, type);
  d.append(c, ITEM_INFO[type].text); $("legend").append(d);
}

// ---------- керування ----------
const REACH = 42;             // на скільки тягнути палець до повної швидкості
scene.addEventListener("pointerdown", e => {
  if (mode !== "play" && mode !== "count") return;
  e.preventDefault(); unlock();
  const z = zoneAt(L, e.clientX, e.clientY);
  if (!z || [...sticks.values()].some(s => s.i === z.i)) return;     // один палець на гравця
  sticks.set(e.pointerId, { i: z.i, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY });
  try { scene.setPointerCapture(e.pointerId); } catch {}
});
scene.addEventListener("pointermove", e => {
  const s = sticks.get(e.pointerId); if (!s) return;
  s.x = e.clientX; s.y = e.clientY;
  const dx = s.x - s.x0, dy = s.y - s.y0, d = Math.hypot(dx, dy);
  if (d > REACH) { s.x0 = s.x - (dx / d) * REACH; s.y0 = s.y - (dy / d) * REACH; }   // джойстик іде за пальцем
});
for (const ev of ["pointerup", "pointercancel", "lostpointercapture"]) scene.addEventListener(ev, e => sticks.delete(e.pointerId));
for (const ev of ["contextmenu", "touchstart"]) scene.addEventListener(ev, e => e.preventDefault(), { passive: false });
// клавіатура для комп'ютера: WASD, стрілки, IJKL, TFGH
const KEYS = [["KeyW", "KeyA", "KeyS", "KeyD"], ["ArrowUp", "ArrowLeft", "ArrowDown", "ArrowRight"],
  ["KeyI", "KeyJ", "KeyK", "KeyL"], ["KeyT", "KeyF", "KeyG", "KeyH"]];
window.addEventListener("keydown", e => { if (e.code === "Escape") pause(); keys.add(e.code); });
window.addEventListener("keyup", e => keys.delete(e.code));
window.addEventListener("blur", () => { keys.clear(); sticks.clear(); });
function readInput() {
  for (let i = 0; i < save.humans; i++) {
    const s = [...sticks.values()].find(q => q.i === i);
    if (s) { setInput(g, i, (s.x - s.x0) / REACH, (s.y - s.y0) / REACH); continue; }
    const [u, l, d, r] = KEYS[i].map(k => +keys.has(k));
    setInput(g, i, r - l, d - u);
  }
}

// ---------- фарба й ефекти ----------
function flushPaint() {
  for (const s of g.stamps) {
    const col = COLORS[s.i];
    pctx.fillStyle = col.c;
    pctx.beginPath(); pctx.arc(s.x * K, s.y * K, s.r * K, 0, TAU); pctx.fill();
    if (s.r > 10) {           // блиск на великій ляпці
      pctx.strokeStyle = col.hi; pctx.lineWidth = K * 1.1; pctx.lineCap = "round";
      pctx.beginPath(); pctx.arc(s.x * K, s.y * K, s.r * K * 0.78, 3.5, 4.5); pctx.stroke();
    }
  }
  g.stamps.length = 0;
  for (const e of g.events) {
    if (e.type === "end") continue;
    sounds[e.type]();
    const c = e.type === "freeze" ? "#8be9ff" : COLORS[e.i].c;
    rings.push({ x: e.x, y: e.y, c, t: 0, r: e.type === "freeze" ? 90 : e.type === "bomb" ? 24 : 12 });
    if (e.type === "bomb") shake = 0.35;
    for (let k = 0; k < (e.type === "bomb" ? 26 : 10); k++) {
      const a = Math.random() * TAU, v = 12 + Math.random() * 34;
      parts.push({ x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 0.5 + Math.random() * 1.3, t: 0.4 + Math.random() * 0.4, c });
    }
    if (g.players[e.i] && !g.players[e.i].bot) try { tg?.HapticFeedback?.impactOccurred("medium"); } catch {}
  }
  g.events.length = 0;
}

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now;
  if (mode === "count") {
    count -= dt;
    const n = Math.ceil(count - 0.6);
    if (n < lastSec) { lastSec = n; n > 0 ? sounds.tick() : sounds.go(); }
    if (count <= 0.6) { mode = "play"; lastSec = 99; }
  }
  if (mode === "play" || mode === "menu") {
    if (mode === "play") { count = Math.max(0, count - dt); readInput(); }
    acc += dt;
    while (acc >= C.STEP) { step(g); acc -= C.STEP; }
    if (mode === "menu") g.events.length = 0;
    const sec = Math.ceil(g.left);
    if (mode === "play" && sec < lastSec) { lastSec = sec; if (sec <= 5 && sec > 0) sounds.tick(); }
  }
  flushPaint();
  if (g.over && mode === "play") finish();
  if (g.over && mode === "menu") fresh(0, "normal");
  if (mode !== "pause") {
    shake = Math.max(0, shake - dt);
    for (const p of parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.t -= dt; }
    parts = parts.filter(p => p.t > 0);
    for (const r of rings) r.t += dt * 2.2;
    rings = rings.filter(r => r.t < 1);
    for (const c of confetti) { c.y += c.vy * dt; c.a += dt * 4; }
    confetti = confetti.filter(c => c.y < H + 20);
  }
  draw(now / 1000);
  requestAnimationFrame(frame);
}

// ---------- малювання ----------
function circle(x, px, py, r, fill) { x.fillStyle = fill; x.beginPath(); x.arc(px, py, r, 0, TAU); x.fill(); }
function rr(x, px, py, w, h, r) { x.beginPath(); x.roundRect ? x.roundRect(px, py, w, h, r) : x.rect(px, py, w, h); }

function drawItem(x, type) {                      // центр у (0,0), радіус близько 3.4
  circle(x, 0, 0.5, 3.4, "rgba(40,14,92,.25)");
  circle(x, 0, 0, 3.4, "#fff"); circle(x, 0, 0, 2.9, ITEM_INFO[type].c);
  x.fillStyle = x.strokeStyle = "#fff"; x.lineCap = x.lineJoin = "round"; x.lineWidth = 0.5;
  if (type === "bomb") {
    circle(x, -0.2, 0.4, 1.4, "#fff");
    x.beginPath(); x.moveTo(0.7, -0.6); x.quadraticCurveTo(1.1, -1.7, 1.8, -1.4); x.stroke();
  } else if (type === "fast") {
    x.beginPath(); x.moveTo(0.5, -2); x.lineTo(-1.2, 0.4); x.lineTo(-0.1, 0.4); x.lineTo(-0.5, 2); x.lineTo(1.2, -0.4); x.lineTo(0.1, -0.4); x.closePath(); x.fill();
  } else if (type === "big") {
    x.save(); x.rotate(0.7); rr(x, -0.35, -2.1, 0.7, 2.2, 0.3); x.fill();
    x.beginPath(); x.moveTo(-0.9, 0.2); x.lineTo(0.9, 0.2); x.quadraticCurveTo(0.9, 1.4, 0, 2.2); x.quadraticCurveTo(-0.9, 1.4, -0.9, 0.2); x.fill(); x.restore();
  } else {
    for (let k = 0; k < 3; k++) { const a = (k * Math.PI) / 3 + Math.PI / 6, X = Math.cos(a) * 1.9, Y = Math.sin(a) * 1.9; x.beginPath(); x.moveTo(-X, -Y); x.lineTo(X, Y); x.stroke(); }
  }
}

function drawPlayer(p, t) {
  const col = COLORS[p.i], x = ctx, r = C.R;
  x.save(); x.translate(p.x, p.y);
  x.fillStyle = "rgba(40,14,92,.28)"; x.beginPath(); x.ellipse(0, r * 0.75, r * 1.05, r * 0.6, 0, 0, TAU); x.fill();
  if (p.fast) { x.strokeStyle = "#fff"; x.lineWidth = 0.6; x.lineCap = "round";
    for (const o of [-1.8, 0, 1.8]) { x.save(); x.rotate(p.face); x.beginPath(); x.moveTo(-r * 1.5, o); x.lineTo(-r * 2.1 - Math.sin(t * 20 + o) * 0.6, o); x.stroke(); x.restore(); } }
  if (p.big) { x.strokeStyle = "rgba(255,255,255,.8)"; x.lineWidth = 0.5; x.setLineDash([2, 1.5]); x.lineDashOffset = -t * 8;
    x.beginPath(); x.arc(0, 0, C.BRUSH * C.BIG, 0, TAU); x.stroke(); x.setLineDash([]); }
  const b = p.moving ? Math.sin(t * 16 + p.i) * 0.07 : Math.sin(t * 3 + p.i) * 0.03;
  x.scale(1 + b, 1 - b);
  // прикраса в кожного своя — гравців видно не лише за кольором
  x.fillStyle = col.lo; x.strokeStyle = "#fff"; x.lineWidth = 0.6; x.lineJoin = x.lineCap = "round";
  const shape = pts => { x.beginPath(); pts.forEach(([a, c], k) => (k ? x.lineTo(a, c) : x.moveTo(a, c))); x.closePath(); x.stroke(); x.fill(); };
  if (p.i === 0) { shape([[-3.1, -1.6], [-2.9, -5], [-0.6, -3.2]]); shape([[3.1, -1.6], [2.9, -5], [0.6, -3.2]]); }       // вушка
  if (p.i === 1) { x.beginPath(); x.moveTo(0, -3); x.lineTo(0, -5); x.stroke(); circle(x, 0, -5.4, 1.1, "#fff"); circle(x, 0, -5.4, 0.7, col.lo); }   // антена
  if (p.i === 2) { x.beginPath(); x.moveTo(0, -3); x.quadraticCurveTo(0.2, -6.4, 3.4, -5.6); x.quadraticCurveTo(3, -3, 0, -3); x.stroke(); x.fill(); }  // листок
  if (p.i === 3) shape([[-2.3, -2.6], [-2.7, -5.2], [-1.1, -4.1], [0, -5.8], [1.1, -4.1], [2.7, -5.2], [2.3, -2.6]]);    // корона
  circle(x, 0, 0, r, "#fff");
  const gr = x.createRadialGradient(-1.2, -1.4, 0.3, 0, 0, r); gr.addColorStop(0, col.hi); gr.addColorStop(0.65, col.c); gr.addColorStop(1, col.lo);
  circle(x, 0, 0, r - 0.5, gr);
  const ex = Math.cos(p.face) * 0.7, ey = Math.sin(p.face) * 0.6;
  for (const s of [-1.1, 1.1]) { circle(x, s + ex * 0.6, -0.3 + ey * 0.6, 0.95, "#fff"); circle(x, s + ex, -0.3 + ey, 0.48, "#24104d"); }
  if (p.frozen) { x.globalAlpha = 0.72; circle(x, 0, 0, r + 1, "#bdf3ff"); x.globalAlpha = 1; x.strokeStyle = "#fff"; x.lineWidth = 0.5; x.beginPath(); x.arc(0, 0, r + 1, 0, TAU); x.stroke(); }
  x.restore();
}

function text(s, x, y, size, color, rot = 0, align = "center") {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `900 ${size}px ${FONT}`; ctx.textAlign = align; ctx.textBaseline = "middle";
  if (color === "#fff") { ctx.strokeStyle = "rgba(40,14,92,.75)"; ctx.lineWidth = size * 0.16; ctx.lineJoin = "round"; ctx.strokeText(s, 0, 0); }
  ctx.fillStyle = color; ctx.fillText(s, 0, 0); ctx.restore();
}

/** Смужка: час і хто скільки залив. turn — повернути до тих, хто сидить угорі. */
function drawBand(cx, cy, width, turn) {
  ctx.save(); ctx.translate(cx, cy); if (turn) ctx.rotate(Math.PI);
  const x0 = -width / 2 + 44, w = width - 44 - 44;
  text(String(Math.ceil(g.left)), -width / 2 + 20, 0, 24, g.left <= 10 ? "#ffe25a" : "#fff");
  rr(ctx, x0, -8, w, 16, 8); ctx.save(); ctx.clip();
  ctx.fillStyle = "rgba(255,255,255,.22)"; ctx.fillRect(x0, -8, w, 16);
  let x = x0;
  for (const p of g.players) { const pw = (w * p.cells) / g.free; ctx.fillStyle = COLORS[p.i].c; ctx.fillRect(x, -8, pw + 0.5, 16); x += pw; }
  ctx.restore(); ctx.restore();
}

function drawZone(z) {
  const col = COLORS[z.i], cx = z.x + z.w / 2, cy = z.y + z.h / 2, s = [...sticks.values()].find(q => q.i === z.i);
  rr(ctx, z.x, z.y, z.w, z.h, 24); ctx.fillStyle = col.c; ctx.fill();
  if (!s) { ctx.fillStyle = "rgba(40,14,92,.16)"; ctx.fill(); }      // поки не торкаються — трохи темніша
  // відсотки — біля краю поля, повернуті до гравця
  const side = Math.abs(Math.sin(z.rot)) > 0.5, reach = (side ? z.w : z.h) / 2 - 20;
  const px = cx + Math.sin(z.rot) * reach, py = cy - Math.cos(z.rot) * reach;
  text(`${Math.floor(percent(g, z.i))}%`, px, py, 22, "#fff", z.rot);
  const bx = s ? s.x0 : cx, by = s ? s.y0 : cy, kx = s ? s.x : cx, ky = s ? s.y : cy;
  ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(bx, by, Math.min(REACH, z.w / 2 - 8, z.h / 2 - 8), 0, TAU); ctx.stroke();
  circle(ctx, kx, ky, 19, "#fff"); circle(ctx, kx, ky, 14, col.c);
  if (mode === "count" && !s) text("Тягни тут", cx - Math.sin(z.rot) * (reach + 4), cy + Math.cos(z.rot) * (reach + 4), 15, "#fff", z.rot);
}

function draw(t) {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#5a2bd0"); bg.addColorStop(0.5, "#8a2fc9"); bg.addColorStop(1, "#d63a96");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const A = L.arena, k = A.side / C.SIZE, playing = mode !== "menu";
  if (playing) {
    L.zones.forEach(drawZone);
    drawBand(W / 2, A.y - BAND / 2, A.side, L.tall && L.zones.length > 1);
    drawBand(W / 2, A.y + A.side + BAND / 2, A.side, false);
  }
  ctx.save();
  if (shake && mode === "play") ctx.translate(Math.sin(t * 90) * shake * 9, Math.cos(t * 77) * shake * 9);
  ctx.translate(A.x, A.y);
  ctx.save();
  rr(ctx, 0, 0, A.side, A.side, 18); ctx.fillStyle = "#fff7ea"; ctx.fill(); ctx.clip();
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(paint, 0, 0, A.side, A.side);
  ctx.scale(k, k);
  for (const o of g.map) {                         // перешкоди — глянцеві кулі
    circle(ctx, o.x, o.y + 1.4, o.r, "rgba(40,14,92,.3)");
    const gr = ctx.createRadialGradient(o.x - o.r * 0.4, o.y - o.r * 0.5, o.r * 0.1, o.x, o.y, o.r);
    gr.addColorStop(0, "#c9a6ff"); gr.addColorStop(0.5, "#7a48d8"); gr.addColorStop(1, "#4a2199"); circle(ctx, o.x, o.y, o.r, gr);
  }
  for (const it of g.items) {
    const s = Math.min(1, (g.t - it.born) * 4) * (1 + Math.sin(t * 5 + it.x) * 0.07);
    ctx.save(); ctx.translate(it.x, it.y); ctx.scale(s, s); drawItem(ctx, it.type); ctx.restore();
  }
  for (const r of rings) { ctx.globalAlpha = 1 - r.t; ctx.strokeStyle = r.c; ctx.lineWidth = 2.2 * (1 - r.t) + 0.2; ctx.beginPath(); ctx.arc(r.x, r.y, r.r * r.t, 0, TAU); ctx.stroke(); }
  ctx.globalAlpha = 1;
  for (const p of [...g.players].sort((a, b) => a.y - b.y)) drawPlayer(p, t);
  for (const p of parts) circle(ctx, p.x, p.y, p.r * Math.min(1, p.t * 4), p.c);
  ctx.restore();
  if (playing && count > 0) {
    const n = Math.ceil(count - 0.6), f = n > 0 ? 1 + ((count - 0.6) % 1) * 0.35 : 1;
    text(n > 0 ? String(n) : "Фарбуй!", A.side / 2, A.side / 2, (n > 0 ? A.side * 0.36 : A.side * 0.17) * f, "#3b1a78", 0);
  }
  ctx.restore();
  for (const c of confetti) { ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.a); ctx.fillStyle = c.c; rr(ctx, -c.s / 2, -c.s / 4, c.s, c.s / 2, 2); ctx.fill(); ctx.restore(); }
}

resize(); toMenu();
if (new URLSearchParams(location.search).has("debug")) window.__pb = { get g() { return g; }, get L() { return L; }, get mode() { return mode; }, sticks };
if ("serviceWorker" in navigator) navigator.serviceWorker.register("../sw.js", { scope: "../" }).catch(() => {});
requestAnimationFrame(frame);
