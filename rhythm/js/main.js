// «Стрибок у ритмі» — малювання, керування, меню, збереження, зв'язок із Telegram.
import { W, newRun, step, clone, progress, prepare } from "./engine.js";
import { LEVELS } from "./levels.js";
import { Music } from "./music.js";
import * as S from "./save.js";

const $ = id => document.getElementById(id);
const tg = window.Telegram?.WebApp;
const inTelegram = !!(tg && tg.initData);
// Кнопка «🎮 Ігри» внизу чату відкриває гру з ПОРОЖНІМ initData (так задумано в Telegram), тож для запису в рейтинг дивимось на платформу
const canRate = !!(tg && typeof tg.sendData === "function" && tg.platform && tg.platform !== "unknown" && !tg.initDataUnsafe?.query_id);
if (tg) {
  tg.ready(); tg.expand();
  tg.disableVerticalSwipes?.();          // щоб свайп не закривав гру
  tg.setHeaderColor?.("#0b0a18"); tg.setBackgroundColor?.("#0b0a18");
}
const haptic = k => { try { tg?.HapticFeedback?.impactOccurred(k); } catch {} };
LEVELS.forEach(prepare);

// ================= збереження =================
const SAVE_KEY = "rj_save_v1";
const cloud = tg?.CloudStorage && tg.isVersionAtLeast?.("6.9") && inTelegram ? tg.CloudStorage : null;
let save = S.newSave();
const readLocal = () => { try { return S.normalize(JSON.parse(localStorage.getItem(SAVE_KEY))); } catch { return S.newSave(); } };
function loadSave() {
  return new Promise(resolve => {
    if (!cloud) return resolve(readLocal());
    let done = false;
    const finish = v => { if (!done) { done = true; resolve(v); } };
    setTimeout(() => finish(readLocal()), 3000);
    try {
      cloud.getItem(SAVE_KEY, (err, v) => {
        if (err || !v) return finish(readLocal());
        try { finish(S.newer(S.normalize(JSON.parse(v)), readLocal())); } catch { finish(readLocal()); }
      });
    } catch { finish(readLocal()); }
  });
}
function storeSave() {
  save.rev++;
  const txt = JSON.stringify(save);
  try { localStorage.setItem(SAVE_KEY, txt); } catch {}
  try { cloud?.setItem(SAVE_KEY, txt, () => {}); } catch {}
}

// ================= екрани =================
const SCREENS = ["menu", "pause", "win"];
function show(which) {
  SCREENS.forEach(id => $(id).classList.toggle("hidden", id !== which));
  const playing = which === null;
  $("hud").classList.toggle("hidden", !playing && which !== "pause");
  $("practiceTag").classList.toggle("hidden", !(playing && run?.practice));
}

function renderMenu() {
  const box = $("levels");
  box.innerHTML = "";
  LEVELS.forEach((L, i) => {
    const l = save.levels[L.id] || { best: 0, practice: 0, attempts: 0, done: false };
    const card = document.createElement("div");
    card.className = "card";
    card.style.setProperty("--h", L.hue);
    card.innerHTML = `
      <div class="name"><span>${l.done ? "✅ " : ""}${L.name}</span><span class="stars">${L.test ? "тест" : "★".repeat(L.stars)}</span></div>
      <div class="prog"><div style="width:${l.best}%"></div></div>
      <div class="info"><span>Рекорд: ${l.best}%</span><span>🧪 ${l.practice}%</span><span>Спроб: ${l.attempts}</span></div>
      <div class="btns"><button class="big" data-play="${i}">▶️ Грати</button><button data-prac="${i}">🧪 Тренування</button></div>`;
    box.appendChild(card);
  });
  box.querySelectorAll("[data-play]").forEach(b => b.onclick = () => startLevel(+b.dataset.play, false));
  box.querySelectorAll("[data-prac]").forEach(b => b.onclick = () => startLevel(+b.dataset.prac, true));
  $("totals").textContent = `Усього спроб: ${save.attempts} · стрибків: ${save.jumps}`;
  $("muteBtn").textContent = Music.isMuted() ? "🔇" : "🔊";
}
$("muteBtn").onclick = () => { Music.setMuted(!Music.isMuted()); renderMenu(); };
$("hubBtn").onclick = () => { Music.stop(); location.href = "../hub/" + location.search; };   // меню «Бомбосховища»

// ================= гра =================
let run = null;   // { level, idx, s, practice, attempt, checkpoints, deadT, jumpsBase, paused, finished }
let held = false;

function startLevel(idx, practice) {
  Music.unlock(); Music.sfx("click");
  const level = LEVELS[idx];
  run = {
    level, idx, practice, s: newRun(level), checkpoints: [], cpTimer: 0, deadT: 0, paused: false, finished: false,
    attempt: (save.levels[level.id]?.attempts || 0) + 1, runJumps: 0, totalTime: 0,
  };
  held = false; tapLeft = 0; particles.length = 0; trail.length = 0; rot = 0;
  Music.start(level);
  show(null);
}

function respawn() {
  const { level } = run;
  if (run.practice && run.checkpoints.length) {
    run.s = clone(run.checkpoints[run.checkpoints.length - 1]);
    run.s.held = false; run.s.holdT = 99;
  } else {
    run.s = newRun(level);
    if (!run.practice) run.attempt++;
    Music.start(level);
  }
  run.deadT = 0; held = false; tapLeft = 0; trail.length = 0; rot = 0; run.runJumps = 0;
}

function finishRun(won) {
  const s = run.s, pct = won ? 100 : progress(s, run.level);
  const r = S.applyRun(save, run.level.id, { pct, jumps: run.runJumps, practice: run.practice, won, time: s.t });
  storeSave();
  return r;
}

function onDeath() {
  Music.sfx("die"); haptic("heavy"); Music.stop();
  explode(run.s.x + 0.5, run.s.y + 0.5);
  shake = 0.35;
  const r = finishRun(false);
  if (r.newBest && progress(run.s, run.level) >= 10) flash(`Новий рекорд: ${progress(run.s, run.level)}%!`);
  if (run.practice) Music.start(run.level);
}

let lastSend = null;
function onWin() {
  Music.stop(); Music.sfx("win"); haptic("medium");
  const r = finishRun(true);
  run.finished = true;
  const s = run.s, L = run.level;
  $("winTitle").textContent = run.practice ? "🧪 Тренування пройдено!" : r.first ? "🎉 Рівень пройдено!" : "🎉 Знову пройдено!";
  $("winInfo").innerHTML = `<b>${L.name}</b> ${"★".repeat(L.stars)}<br>` +
    (run.practice ? "А тепер спробуй без точок ◆ — у звичайному режимі!" :
      `Спроба №${run.attempt} · стрибків: ${run.runJumps} · час: ${s.t.toFixed(1)} с`);
  const canSend = canRate && !run.practice && !L.test;   // «Полігон» не йде в рейтинг
  $("sendBtn").classList.toggle("hidden", !canSend);
  $("sendHint").classList.toggle("hidden", !canSend);
  lastSend = { game: "rhythm", level: L.id, attempts: run.attempt, jumps: run.runJumps, seconds: Math.round(s.t) };
  $("nextBtn").classList.toggle("hidden", run.idx >= LEVELS.length - 1 || LEVELS[run.idx + 1].test);
  setTimeout(() => show("win"), 900);
}
$("sendBtn").onclick = () => { try { tg.sendData(JSON.stringify(lastSend)); } catch { flash("Не вдалося надіслати 😕"); } };
$("nextBtn").onclick = () => startLevel(run.idx + 1, false);
$("againBtn").onclick = () => startLevel(run.idx, run.practice);
$("winMenuBtn").onclick = toMenu;

function toMenu() { Music.stop(); Music.sfx("click"); run = null; renderMenu(); show("menu"); }
function pause() {
  if (!run || run.finished || run.paused) return;
  run.paused = true; held = false; tapLeft = 0; Music.stop();
  $("pauseInfo").textContent = `${run.level.name} · ${progress(run.s, run.level)}%` + (run.practice ? " · тренування" : ` · спроба №${run.attempt}`);
  show("pause");
}
$("pauseBtn").onclick = e => { e.stopPropagation(); pause(); };
$("resumeBtn").onclick = () => {
  // у звичайному режимі музика не продовжиться з місця, тож даємо пів секунди підготуватись
  run.paused = false; run.resumeWait = 0.6; Music.start(run.level); show(null);
};
$("restartBtn").onclick = () => startLevel(run.idx, run.practice);
$("toMenuBtn").onclick = toMenu;
document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });

// ================= керування =================
const isUi = t => t.closest?.("button, .screen");
// tapLeft: навіть дуже швидкий тап (натиснув і відпустив між двома кадрами) гра «тримає» ще ~40 мс,
// щоб він не загубився — інакше кільця часом не спрацьовували
let tapLeft = 0;
const TAP_STEPS = 10;
window.addEventListener("pointerdown", e => { if (!isUi(e.target)) { held = true; tapLeft = TAP_STEPS; e.preventDefault(); } }, { passive: false });
window.addEventListener("pointerup", () => { held = false; });
window.addEventListener("pointercancel", () => { held = false; });
const KEYS = new Set(["Space", "ArrowUp", "KeyW"]);
window.addEventListener("keydown", e => {
  if (KEYS.has(e.code)) { if (!e.repeat) tapLeft = TAP_STEPS; held = true; e.preventDefault(); }
  if (e.code === "Escape" || e.code === "KeyP") pause();
});
window.addEventListener("keyup", e => { if (KEYS.has(e.code)) held = false; });

// ================= малювання =================
const cv = $("scene"), g = cv.getContext("2d");
let Wd = 0, Ht = 0, T = 30, groundY = 0, dpr = 1;
function resize() {
  dpr = Math.min(2, window.devicePixelRatio || 1);
  Wd = innerWidth; Ht = innerHeight;
  cv.width = Wd * dpr; cv.height = Ht * dpr;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  T = Math.min(Ht / (W.H + 3), Wd / 16);
  groundY = (Ht + W.H * T) / 2 + T * 0.4;
}
addEventListener("resize", resize); resize();

const particles = [], trail = [];
let rot = 0, shake = 0, flashText = "", flashT = 0;
function flash(t) { flashText = t; flashT = 1.6; }
function explode(x, y) {
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2, v = 2 + Math.random() * 7;
    particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.5 + Math.random() * 0.5, size: 0.12 + Math.random() * 0.2 });
  }
}

const sx = (x, camX) => (x - camX) * T;
const sy = y => groundY - y * T;

function drawBackground(L, camX, t) {
  const h = L.hue, beat = Music.beat();
  const pulse = (t % beat) / beat;
  const glow = 1 - pulse;
  const grd = g.createLinearGradient(0, 0, 0, Ht);
  grd.addColorStop(0, `hsl(${h}, 60%, ${10 + glow * 3}%)`);
  grd.addColorStop(1, `hsl(${(h + 40) % 360}, 70%, ${18 + glow * 4}%)`);
  g.fillStyle = grd; g.fillRect(0, 0, Wd, Ht);
  // далекі квадрати (рухаються повільніше — так здається, що є глибина)
  g.globalAlpha = 0.12 + glow * 0.06;
  g.strokeStyle = `hsl(${h}, 90%, 70%)`; g.lineWidth = 2;
  const far = camX * T * 0.3, size = T * 3;
  for (let i = -1; i < Wd / size + 2; i++) {
    for (let j = 0; j < Ht / size + 1; j++) {
      const x = i * size - (far % size), y = j * size + ((i * 37) % 3) * size / 3;
      if ((i * 7 + j * 3 + Math.floor(far / size)) % 4 === 0) g.strokeRect(x + 6, y + 6, size - 12, size - 12);
    }
  }
  g.globalAlpha = 1;
}

function drawFloorCeil(L, camX) {
  const h = L.hue;
  // підлога
  g.fillStyle = `hsl(${h}, 55%, 9%)`; g.fillRect(0, groundY, Wd, Ht - groundY);
  g.fillStyle = `hsl(${h}, 90%, 65%)`; g.fillRect(0, groundY - 1, Wd, 3);
  // стеля
  const ceil = sy(W.H);
  g.fillStyle = `hsl(${h}, 55%, 9%)`; g.fillRect(0, 0, Wd, ceil);
  g.fillStyle = `hsl(${h}, 90%, 65%)`; g.fillRect(0, ceil - 2, Wd, 3);
  // плитки підлоги, що «їдуть»
  g.strokeStyle = `hsla(${h}, 90%, 65%, .25)`; g.lineWidth = 1;
  const off = (camX * T) % (T * 2);
  for (let x = -off; x < Wd; x += T * 2) {
    g.beginPath(); g.moveTo(x, groundY); g.lineTo(x - T, Ht); g.stroke();
    g.beginPath(); g.moveTo(x, ceil); g.lineTo(x - T, 0); g.stroke();
  }
}

// Блоки бувають різні на вигляд: решітка, цегла, колона (вузький високий стовпчик), смуги й тонка плита.
// Вигляд береться з самого блока (look), з рівня (blockLook) або підбирається сам за формою.
function blockLook(o, L) {
  if (o.look) return o.look;
  if (o.h < 1) return "plate";
  if (o.w === 1 && o.h >= 2) return "column";
  if (L.blockLook) return L.blockLook;
  return ["grid", "brick", "stripe"][Math.abs(Math.floor(o.x * 7 + o.y * 3)) % 3];
}
function drawBlock(o, camX, h, L) {
  const x = sx(o.x, camX), y = sy(o.y + o.h), w = o.w * T, hh = o.h * T;
  const line = `hsl(${h}, 95%, 70%)`, soft = `hsla(${h}, 95%, 70%, .28)`;
  const look = blockLook(o, L);
  if (look === "plate") {                                   // тонка світна плита
    g.fillStyle = `hsla(${h}, 90%, 60%, .35)`; g.shadowColor = line; g.shadowBlur = 12;
    g.fillRect(x, y, w, hh); g.shadowBlur = 0;
    g.strokeStyle = line; g.lineWidth = 2; g.strokeRect(x + 1, y + 1, w - 2, hh - 2);
    return;
  }
  g.fillStyle = "rgba(5,4,14,.92)"; g.fillRect(x, y, w, hh);
  g.save(); g.beginPath(); g.rect(x, y, w, hh); g.clip();
  g.strokeStyle = soft; g.lineWidth = 1;
  if (look === "brick") {                                   // цегла: ряди зі зсувом
    for (let j = 0; j < o.h * 2; j++) {
      const yy = y + j * T / 2; g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke();
      for (let i = (j % 2) * 0.5; i < o.w; i++) { const xx = x + i * T; g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx, yy + T / 2); g.stroke(); }
    }
  } else if (look === "stripe") {                           // косі смуги
    g.lineWidth = T * 0.12;
    for (let d = -hh; d < w; d += T * 0.45) { g.beginPath(); g.moveTo(x + d, y + hh); g.lineTo(x + d + hh, y); g.stroke(); }
  } else if (look === "column") {                           // колона: жолобки й «капітель» зверху
    for (let i = 1; i < 4; i++) { const xx = x + w * i / 4; g.beginPath(); g.moveTo(xx, y + T * 0.3); g.lineTo(xx, y + hh); g.stroke(); }
    g.fillStyle = soft; g.fillRect(x, y, w, T * 0.22);
  } else {                                                  // решітка
    for (let i = 0; i < o.w; i++) for (let j = 0; j < o.h; j++) g.strokeRect(x + i * T + 5, y + j * T + 5, T - 10, T - 10);
  }
  g.restore();
  g.strokeStyle = line; g.lineWidth = 2; g.strokeRect(x + 1, y + 1, w - 2, hh - 2);
}
function drawSpike(o, camX, h) {
  const x = sx(o.x, camX), base = o.down ? sy(o.y + 1) : sy(o.y), tip = o.down ? sy(o.y + 0.1) : sy(o.y + 0.9);
  g.beginPath(); g.moveTo(x + T * 0.08, base); g.lineTo(x + T / 2, tip); g.lineTo(x + T * 0.92, base); g.closePath();
  g.fillStyle = "rgba(8,6,18,.95)"; g.fill();
  g.strokeStyle = "#fff"; g.lineWidth = 2; g.stroke();
  g.strokeStyle = `hsla(${h}, 95%, 70%, .8)`; g.lineWidth = 1; g.stroke();
}
function drawPad(o, camX, t) {
  const x = sx(o.x, camX) + T / 2, y = o.down ? sy(o.y + 1) : sy(o.y);
  const r = T * (0.42 + Math.sin(t * 10) * 0.03);
  g.beginPath(); g.ellipse(x, y, r, T * 0.2, 0, o.down ? 0 : Math.PI, o.down ? Math.PI : Math.PI * 2);
  g.fillStyle = "#ffd84d"; g.shadowColor = "#ffd84d"; g.shadowBlur = 14; g.fill(); g.shadowBlur = 0;
}
function drawOrb(o, camX, t, used) {
  const x = sx(o.x + 0.5, camX), y = sy(o.y + 0.5), r = T * (0.36 + Math.sin(t * 8) * 0.04);
  g.globalAlpha = used ? 0.3 : 1;
  g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2);
  g.strokeStyle = "#ffd84d"; g.lineWidth = 4; g.shadowColor = "#ffd84d"; g.shadowBlur = 16; g.stroke(); g.shadowBlur = 0;
  g.beginPath(); g.arc(x, y, r * 0.45, 0, Math.PI * 2); g.fillStyle = "#fff6c0"; g.fill();
  g.globalAlpha = 1;
}
const PORTAL_COLORS = { grav: "#ffd84d", norm: "#4dc8ff", ship: "#ff5fd2", cube: "#5ef0a0", speed: "#ff8a3d" };
const PORTAL_LABELS = { grav: "⇅", norm: "⇅", ship: "🚀", cube: "■", speed: "»" };
function drawPortal(o, camX, t) {
  const c = PORTAL_COLORS[o.kind], x = sx(o.x + 0.5, camX);
  const top = sy(W.H - 0.3), bot = sy(0.3), mid = (top + bot) / 2, rh = (bot - top) / 2;
  g.save();
  g.shadowColor = c; g.shadowBlur = 20; g.strokeStyle = c; g.lineWidth = 4;
  g.beginPath(); g.ellipse(x, mid, T * 0.45, rh, 0, 0, Math.PI * 2); g.stroke();
  g.globalAlpha = 0.18; g.fillStyle = c; g.fill();
  g.globalAlpha = 0.9; g.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    const k = ((t * 0.8 + i / 3) % 1);
    g.beginPath(); g.ellipse(x, mid, T * 0.45 * (1 - k), rh * (1 - k), 0, 0, Math.PI * 2); g.stroke();
  }
  g.restore();
  g.font = `${Math.round(T * 0.8)}px sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = "#fff"; g.fillText(PORTAL_LABELS[o.kind], x, mid);
}

// кубик гравця — власний дизайн: зелений із бірюзовою серединкою і веселим обличчям
function drawCubeShape(size) {
  const s = size, h = s / 2;
  g.fillStyle = "#5ef0a0"; g.fillRect(-h, -h, s, s);
  g.fillStyle = "#1c8f62"; g.fillRect(-h + s * 0.12, -h + s * 0.12, s * 0.76, s * 0.76);
  g.fillStyle = "#7ff6ff"; g.fillRect(-h + s * 0.2, -h + s * 0.2, s * 0.6, s * 0.6);
  g.fillStyle = "#0b0a18";
  g.fillRect(-s * 0.2, -s * 0.14, s * 0.12, s * 0.16); g.fillRect(s * 0.08, -s * 0.14, s * 0.12, s * 0.16);
  g.fillRect(-s * 0.18, s * 0.1, s * 0.36, s * 0.07);
  g.strokeStyle = "#0b0a18"; g.lineWidth = 2; g.strokeRect(-h, -h, s, s);
}
function drawPlayer(s, camX, dt) {
  const cx = sx(s.x + 0.5, camX), cy = sy(s.y + 0.5);
  if (s.mode === "cube") {
    if (s.onGround) rot += (Math.round(rot / (Math.PI / 2)) * (Math.PI / 2) - rot) * Math.min(1, dt * 25);
    else rot += dt * (Math.PI * W.G / (2 * W.JUMP_V)) * s.g;   // пів оберту за один стрибок
  } else rot = 0;
  // слід
  trail.push({ x: s.x + 0.1, y: s.y + 0.5 }); if (trail.length > 16) trail.shift();
  for (let i = 0; i < trail.length; i++) {
    const p = trail[i], a = i / trail.length;
    g.fillStyle = `rgba(126, 246, 255, ${a * 0.35})`;
    const r = T * 0.22 * a;
    g.fillRect(sx(p.x, camX) - r, sy(p.y) - r, r * 2, r * 2);
  }
  g.save(); g.translate(cx, cy);
  if (s.mode === "ship") {
    g.rotate(Math.atan2(-s.vy, W.SPEED * 1.4));
    if (s.g === -1) g.scale(1, -1);
    // ракета: корпус + кубик-пілот
    g.fillStyle = "#ff5fd2";
    g.beginPath(); g.moveTo(-T * 0.6, T * 0.1); g.lineTo(T * 0.65, T * 0.15); g.lineTo(T * 0.3, T * 0.45); g.lineTo(-T * 0.6, T * 0.45); g.closePath(); g.fill();
    g.strokeStyle = "#0b0a18"; g.lineWidth = 2; g.stroke();
    g.fillStyle = "#ffd84d"; g.fillRect(-T * 0.75, T * 0.2, T * 0.15, T * 0.2);
    g.translate(-T * 0.05, -T * 0.12); drawCubeShape(T * 0.5);
  } else {
    g.rotate(rot);
    drawCubeShape(T * 0.98);
  }
  g.restore();
}

function draw(dt, t) {
  const L = run ? run.level : LEVELS[Math.floor(t / 8) % LEVELS.length];
  const s = run ? run.s : null;
  const camX = s ? s.x - Wd / T * 0.3 : t * 4;
  g.save();
  if (shake > 0) g.translate((Math.random() - 0.5) * shake * 30, (Math.random() - 0.5) * shake * 30);
  drawBackground(L, camX, t);
  drawFloorCeil(L, camX);
  const c0 = Math.floor(camX) - 1, c1 = Math.ceil(camX + Wd / T) + 1;
  const seen = new Set();
  for (let c = c0; c <= c1; c++) {
    for (const o of L._cols.get(c) || []) {
      if (seen.has(o.id)) continue;
      seen.add(o.id);
      if (o.t === "block") drawBlock(o, camX, L.hue, L);
      else if (o.t === "spike") drawSpike(o, camX, L.hue);
      else if (o.t === "pad") drawPad(o, camX, t);
      else if (o.t === "orb") drawOrb(o, camX, t, s?.used[o.id]);
      else if (o.t === "portal") drawPortal(o, camX, t);
    }
  }
  // фініш
  const fx = sx(L.length, camX);
  if (fx < Wd + T) {
    for (let j = 0; j < W.H; j++) for (let k = 0; k < 2; k++) {
      g.fillStyle = (j + k) % 2 ? "#fff" : "#111"; g.fillRect(fx + k * T * 0.4, sy(j + 1), T * 0.4, T);
    }
  }
  if (run) {
    // точки тренування
    for (const cp of run.checkpoints) {
      const x = sx(cp.x + 0.5, camX), y = sy(cp.y + 0.5);
      g.fillStyle = "#5ef0a0"; g.beginPath(); g.moveTo(x, y - T * 0.35); g.lineTo(x + T * 0.25, y); g.lineTo(x, y + T * 0.35); g.lineTo(x - T * 0.25, y); g.fill();
    }
    // напис «Спроба N» стоїть на початку рівня
    if (!run.practice) {
      g.font = `bold ${Math.round(T * 1.1)}px sans-serif`; g.textAlign = "left"; g.textBaseline = "middle";
      g.fillStyle = "rgba(255,255,255,.85)"; g.fillText(`Спроба ${run.attempt}`, sx(3, camX), sy(6));
    }
    if (!s.dead) drawPlayer(s, camX, dt);
  }
  for (const p of particles) {
    g.globalAlpha = Math.max(0, p.life * 1.5);
    g.fillStyle = "#7ff6ff"; g.fillRect(sx(p.x, camX), sy(p.y), p.size * T, p.size * T);
  }
  g.globalAlpha = 1;
  g.restore();
  if (flashT > 0) {
    g.globalAlpha = Math.min(1, flashT);
    g.font = `bold ${Math.round(Math.min(28, T))}px sans-serif`; g.textAlign = "center";
    g.fillStyle = "#ffd84d"; g.fillText(flashText, Wd / 2, sy(W.H) + T * 1.5);
    g.globalAlpha = 1;
  }
}

// ================= головний цикл =================
let lastT = performance.now(), acc = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000);
  lastT = now;
  const t = now / 1000;
  if (run && !run.paused && !run.finished) {
    const s = run.s;
    if (run.resumeWait > 0) run.resumeWait -= dt;
    else if (s.dead) {
      run.deadT += dt;
      if (run.deadT > 0.75) respawn();
    } else {
      acc += dt;
      while (acc >= W.DT) {
        acc -= W.DT;
        step(s, run.level, held || tapLeft > 0);
        if (tapLeft > 0) tapLeft--;
        for (const e of s.events) {
          if (e === "jump" || e === "orb") run.runJumps++;
          if (e === "pad" || e === "orb" || e === "portal") Music.sfx(e);
          if (e === "orb" || e === "pad") haptic("light");
        }
        s.events.length = 0;
        if (s.dead) { onDeath(); break; }
        if (s.won) { onWin(); break; }
        // тренування: точка ◆ кожні 2 с, коли кубик стоїть на чомусь (або летить ракетою)
        if (run.practice) {
          run.cpTimer += W.DT;
          if (run.cpTimer >= 2 && (s.onGround || s.mode === "ship")) {
            run.cpTimer = 0; run.checkpoints.push(clone(s));
          }
        }
      }
      $("barFill").style.width = `${progress(s, run.level)}%`;
      $("pct").textContent = `${progress(s, run.level)}%`;
    }
  } else acc = 0;
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy -= 18 * dt; p.life -= dt;
    if (p.life <= 0) particles.splice(i, 1);
  }
  shake = Math.max(0, shake - dt); flashT = Math.max(0, flashT - dt);
  draw(dt, t);
  requestAnimationFrame(frame);
}

// ================= старт =================
loadSave().then(v => { save = v; renderMenu(); show("menu"); });
renderMenu(); show("menu");
requestAnimationFrame(frame);
if ("serviceWorker" in navigator) navigator.serviceWorker.register("../sw.js", { scope: "../" }).catch(() => {});
// для перевірки на комп'ютері: адреса з ?debug дає доступ до гри з консолі (гравці цього не бачать)
if (location.search.includes("debug")) window.__rj = { get run() { return run; }, setHeld: v => { held = v; }, startLevel };
