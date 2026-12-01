// Екран гри: завантаження текстур, малювання на canvas, джойстик, клітинки бази, меню, Telegram.
import { CONFIG as C } from "./config.js";
import { Game, inRect } from "./engine.js";
import { ASSET_NAMES } from "./assets.js";

const $ = id => document.getElementById(id);
const tg = window.Telegram?.WebApp;
const inTelegram = !!(tg && tg.initData);
if (tg) {
  tg.ready();
  tg.expand();
  tg.disableVerticalSwipes?.();     // щоб свайп джойстиком не закривав гру
  tg.setHeaderColor?.("#0d0b1a");
  tg.setBackgroundColor?.("#0d0b1a");
}
const haptic = kind => { try { tg?.HapticFeedback?.impactOccurred(kind); } catch {} };

// ================= 1. завантаження текстур ДО гри =================
const IMG = {};
function loadAssets() {
  let done = 0;
  return Promise.all(ASSET_NAMES.map(name => new Promise(resolve => {
    const img = new Image();
    img.onload = img.onerror = async () => {
      try { await img.decode?.(); } catch {}
      IMG[name] = img;
      done++;
      $("loadfill").style.width = `${Math.round((done / ASSET_NAMES.length) * 100)}%`;
      $("loadtext").textContent = `Завантажую текстури… ${done}/${ASSET_NAMES.length}`;
      resolve();
    };
    img.src = `assets/${name}.png`;
  })));
}
const src = name => `assets/${name}.png`;

// ---- що в гравця є (бот передає це в адресі: ?owned=myshko,sova&crystals=12) ----
const params = new URLSearchParams(location.search);
const owned = params.get("owned") ? new Set(params.get("owned").split(",")) : new Set(Object.keys(C.RUNNERS));
for (const [id, r] of Object.entries(C.RUNNERS)) if (r.price === 0) owned.add(id);
const crystalsHave = params.get("crystals");

// ================= меню =================
let mode = "survival";
let runner = [...owned][0] || "myshko";

function buildMenu() {
  $("crystalsHave").textContent = crystalsHave != null ? `· у тебе ${crystalsHave} 💎` : "";
  const box = $("runners");
  box.innerHTML = "";
  for (const [id, r] of Object.entries(C.RUNNERS)) {
    const b = document.createElement("button");
    const has = owned.has(id);
    b.className = "runner" + (id === runner ? " on" : "") + (has ? "" : " locked");
    b.innerHTML = `<img class="px" src="${src("runner_" + id)}" alt=""><span class="txt"><b>${r.name}</b><br>${r.desc}</span>` +
      (has ? "" : `<span>🔒 ${r.price}💎</span>`);
    b.onclick = () => {
      if (!has) { toast(`🔒 ${r.name} купується в боті за ${r.price} 💎`); return; }
      runner = id;
      buildMenu();
    };
    box.appendChild(b);
  }
}
document.querySelectorAll("#modes button").forEach(b => {
  b.onclick = () => {
    mode = b.dataset.mode;
    document.querySelectorAll("#modes button").forEach(x => x.classList.toggle("on", x === b));
  };
});
$("playBtn").onclick = () => startGame();
$("againBtn").onclick = () => startGame();
$("menuBtn").onclick = () => { show("menu"); game = null; };

function show(which) {
  $("loading").classList.toggle("hidden", which !== "loading");
  $("menu").classList.toggle("hidden", which !== "menu");
  $("end").classList.toggle("hidden", which !== "end");
  $("hud").classList.toggle("hidden", which !== "game");
  $("panel").classList.toggle("hidden", which !== "game");
  closeCell();
}

// ================= гра =================
let game = null;
let resultShown = false;

function startGame() {
  game = new Game({ mode, runner, seed: (Math.random() * 2 ** 31) | 0 });
  window.nightTower = game;          // для перевірки з консолі
  resultShown = false;
  $("toasts").innerHTML = "";
  show("game");
  camY = null;
  scale = 1;
}

// ================= клітинки бази =================
let selCell = -1;
$("cellClose").onclick = () => closeCell();
function closeCell() { selCell = -1; $("cellSheet").classList.add("hidden"); }
$("cellSheet").addEventListener("click", e => { if (e.target.id === "cellSheet") closeCell(); });  // тап повз меню

function openCell(i) {
  selCell = i;
  $("cellSheet").classList.remove("hidden");
  haptic("light");
  renderCell(true);
}

// selCell: номер клітинки, або DOOR — меню дверей
const DOOR = -2;
const BUILD_SPRITE = { turret: "turret_1", solar: "solar", table: "table", atm: "atm", freezer: "freezer" };
const CUR = { coins: "🪙", energy: "⚡" };
function statText(type, lvl) {
  const B = C.BUILDINGS[type];
  if (type === "turret") return `Шкода ${B.damage[lvl - 1]}/с`;
  if (type === "solar") return `+${B.energy[lvl - 1]} ⚡/с`;
  if (type === "table") return `Лагодить ${(B.regen[lvl - 1] * 100).toFixed(1)}% HP/с`;
  if (type === "atm") return `+${B.per_level[lvl - 1]} 🪙/с за рівень турелі`;
  if (type === "freezer") return `−${Math.round(B.reduce[lvl - 1] * 100)}% шкоди`;
  return "";
}

let cellKey = "";
function renderCell(force) {
  const g = game, room = g?.playerRoom;
  if (selCell === -1 || !room || !room.alive || g.phase === "over") { closeCell(); return; }
  const coins = Math.floor(room.coins), energy = Math.floor(room.energy);
  const cell = selCell >= 0 ? room.cells[selCell] : null;
  const cdLeft = Math.max(0, Math.ceil(room.repairReadyAt - g.time));
  // перемальовуємо лише коли щось змінилось (інакше кнопки «блимають» під пальцем)
  const key = JSON.stringify([selCell, cell, coins, energy, room.bed, room.doorLvl, Math.round(room.doorHp), cdLeft]);
  if (!force && key === cellKey) return;
  cellKey = key;
  const body = $("cellBody");
  body.innerHTML = "";
  const have = cur => (cur === "energy" ? room.energy : room.coins);
  const opt = (img, title, desc, price, cur, onClick, cls = "") => {
    const b = document.createElement("button");
    b.className = "opt " + cls;
    const priceText = typeof price === "number" ? `${price} ${CUR[cur]}` : price;
    b.innerHTML = `<img class="px" src="${src(img)}" alt=""><span class="txt"><b>${title}</b><br>${desc}</span>` +
      `<span class="price">${priceText}</span>`;
    b.disabled = typeof price === "number" ? have(cur) < price : price !== "" && !cls.includes("sell");
    b.onclick = () => { const r = onClick(); haptic(r.ok ? "medium" : "soft"); toast(r.msg); renderCell(true); };
    body.appendChild(b);
    return b;
  };

  if (selCell === DOOR) {
    $("cellTitle").textContent = `🚪 Двері · рівень ${room.doorLvl}`;
    const mx = g.doorMax(room);
    const p = g.priceDoor(room);
    const nextHp = C.DOOR_HP[room.doorLvl] != null ? Math.round(C.DOOR_HP[room.doorLvl] * (room.passive.door_hp_mult ?? 1)) : null;
    opt("door", p == null ? "Максимальний рівень" : "Прокачати двері",
      `${Math.ceil(room.doorHp)} / ${mx} HP${nextHp ? ` → ${nextHp} і повний ремонт` : ""}`,
      p == null ? "MAX" : p, "coins", () => g.upgradeDoor());
    const rp = g.priceRepair(room);
    const full = room.doorHp >= mx;
    const rb = opt("table", "Підлатати", `+${Math.round(C.REPAIR_FRACTION * 100)}% HP` + (cdLeft ? ` · ⏳ ${cdLeft} с` : ""),
      full ? "цілі" : rp, "coins", () => g.repairDoor());
    if (cdLeft) rb.disabled = true;
    const fr = g.armor(room);
    if (fr > 0) body.insertAdjacentHTML("beforeend", `<p class="tiny">❄️ Двері заморожені: −${Math.round(fr * 100)}% шкоди</p>`);
    return;
  }
  if (selCell === room.bedCell) {
    $("cellTitle").textContent = `🛏️ Ліжко · рівень ${room.bed}`;
    const p = g.priceBed(room);
    const next = C.BED_INCOME[room.bed] != null ? ` → ${+(C.BED_INCOME[room.bed] * (room.passive.income_mult ?? 1)).toFixed(1)}` : "";
    opt(`bed_${Math.min(4, Math.ceil(room.bed / 2))}`, p == null ? "Максимальний рівень" : "Прокачати ліжко",
      `Дохід ${+g.income(room).toFixed(1)} 🪙/с${next}`, p == null ? "MAX" : p, "coins", () => g.upgradeBed());
    return;
  }
  if (!cell) {
    $("cellTitle").textContent = "Що поставити сюди?";
    for (const [type, B] of Object.entries(C.BUILDINGS)) {
      const n = g.countCells(room, type);
      const full = B.max != null && n >= B.max;
      const lim = B.max != null ? ` (${n}/${B.max})` : "";
      opt(BUILD_SPRITE[type], B.name + lim, `${B.desc}. ${statText(type, 1)}`,
        full ? "ліміт" : g.priceBuild(room, type), B.currency, () => g.build(selCell, type));
    }
    return;
  }
  const B = C.BUILDINGS[cell.type];
  $("cellTitle").textContent = `${B.emoji} ${B.name} · рівень ${cell.lvl}`;
  const up = g.priceUpgrade(room, selCell);
  opt(spriteFor(cell), up == null ? "Максимальний рівень" : `Прокачати до ${cell.lvl + 1}`,
    up == null ? statText(cell.type, cell.lvl) : `${statText(cell.type, cell.lvl)} → ${statText(cell.type, cell.lvl + 1)}`,
    up == null ? "MAX" : up, B.currency, () => g.upgradeCell(selCell));
  opt(spriteFor(cell), "Продати", "Звільнити клітинку", `+${Math.floor(cell.spent * C.SELL_REFUND)} ${CUR[B.currency]}`,
    "coins", () => g.sell(selCell), "sell");
}

function spriteFor(cell) {
  if (cell.type === "turret") return `turret_${cell.lvl <= 2 ? 1 : cell.lvl <= 4 ? 2 : 3}`;
  return BUILD_SPRITE[cell.type];
}

// ================= панелі й підказки =================
let lastPanel = 0;
function refreshPanel(force) {
  const now = performance.now();
  if (!force && now - lastPanel < 200) return;
  lastPanel = now;
  const g = game, room = g.playerRoom;
  const inRoom = !!room && room.alive && g.phase !== "over";
  $("hint").className = inRoom ? "small" : "";
  $("hint").textContent = inRoom
    ? "👆 Тицяй на ліжко, двері або клітинку — відкриється меню"
    : "Тягни пальцем по екрану (або WASD / стрілки), щоб бігти. Забіжи у кімнату з зеленими дверима!";
  if (selCell !== -1) renderCell(false);
}

function toast(text) {
  const box = $("toasts");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = text;
  box.appendChild(el);
  while (box.children.length > 4) box.firstChild.remove();
  setTimeout(() => { el.style.opacity = "0"; }, 2600);
  setTimeout(() => el.remove(), 3200);
}

const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

function refreshHud() {
  const g = game, gh = g.ghost, room = g.playerRoom;
  if (g.phase === "spawn") {
    $("timer").textContent = `🏃 Сховайся: ${Math.ceil(g.spawnLeft)} с`;
    $("ghostInfo").textContent = `Цієї ночі: ${gh.kind.emoji} ${gh.kind.name}`;
  } else {
    $("timer").textContent = g.mode === "survival"
      ? `🌙 До світанку ${fmt(Math.max(0, C.SURVIVAL_SECONDS - g.night))}`
      : `♾️ ${fmt(g.night)} · ${g.score()} очок`;
    const st = { moving: "летить", attacking: "ламає двері", retreat: "тікає", healing: "лікується",
                 dead: "розвіяний", idle: "блукає", hidden: "" }[gh.state];
    $("ghostInfo").textContent = `${gh.kind.emoji} ${gh.kind.name} ур.${gh.level} — ${st}`;
  }
  $("coins").innerHTML = room ? `🪙 ${Math.floor(room.coins)}<span class="en">⚡ ${Math.floor(room.energy)}</span>` : "";
  const en = room ? g.energyIncome(room) : 0;
  $("income").textContent = room ? `+${+g.income(room).toFixed(1)} 🪙/с` + (en ? ` · +${en} ⚡/с` : "") : "";
}

function showEnd() {
  const g = game;
  const title = { win: "🌅 Перемога!", lose: "☠️ Тебе дістали…", quit: "🚪 Гру завершено" }[g.result];
  $("endTitle").textContent = title;
  const lines = [];
  if (g.reason) lines.push(g.reason);
  lines.push(`⏱ Ніч: ${fmt(g.night)}`);
  lines.push(`${g.ghost.kind.emoji} ${g.ghost.kind.name}, рівень ${g.ghost.level}`);
  if (g.kills) lines.push(`✨ Розвіяно: ${g.kills}`);
  if (g.mode === "endless") lines.push(`🏆 Очки: ${g.score()}`);
  lines.push(`🧑‍🤝‍🧑 Ботів вижило: ${g.botsAlive()}`);
  lines.push(`💎 Кристали: +${g.crystals}`);
  $("endStats").innerHTML = lines.join("<br>");
  $("sendBtn").classList.toggle("hidden", !inTelegram);
  show("end");
  haptic(g.result === "win" ? "heavy" : "rigid");
}

// Надіслати результат у бот (Telegram закриє гру, а бот збереже кристали)
$("sendBtn").onclick = () => {
  const g = game;
  tg.sendData(JSON.stringify({
    v: 1, mode: g.mode, runner: g.runnerId, ghost: g.ghost.id, result: g.result,
    night: Math.floor(g.night), level: g.ghost.level, kills: g.kills, crystals: g.crystals, score: g.score(),
  }));
};

// ================= керування =================
const keys = new Set();
addEventListener("keydown", e => { keys.add(e.code); });
addEventListener("keyup", e => { keys.delete(e.code); });
const canvas = $("scene");
let joy = null;           // {x0,y0,x,y} — віртуальний джойстик у пікселях екрана
canvas.addEventListener("pointerdown", e => {
  joy = { x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, id: e.pointerId, moved: false };
});
canvas.addEventListener("pointermove", e => {
  if (joy && e.pointerId === joy.id) {
    joy.x = e.clientX; joy.y = e.clientY;
    if (Math.hypot(joy.x - joy.x0, joy.y - joy.y0) > 10) joy.moved = true;
  }
});
const joyEnd = e => {
  if (!joy || e.pointerId !== joy.id) return;
  if (!joy.moved && game) tapAt(e.clientX, e.clientY);   // короткий дотик = «тицьнути»
  joy = null;
};
canvas.addEventListener("pointerup", joyEnd);
canvas.addEventListener("pointercancel", e => { if (joy && e.pointerId === joy.id) joy = null; });

function tapAt(sx, sy) {
  const room = game.playerRoom;
  if (!room || !room.alive || game.phase === "over") { closeCell(); return; }
  const p = { x: (sx - view.offX) / view.scale, y: (sy - view.top) / view.scale + view.camY };
  const d = room.door, dw = C.DOOR_W;
  if (inRect({ x: d.x - 34, y: d.y - dw / 2 - 6, w: 68, h: dw + 12 }, p)) { openCell(DOOR); return; }
  const i = room.cellRects.findIndex(r => inRect({ x: r.x - 1, y: r.y - 1, w: r.w + 2, h: r.h + 2 }, p));
  if (i >= 0) openCell(i);
  else closeCell();
}

function readInput() {
  let dx = 0, dy = 0;
  if (keys.has("KeyA") || keys.has("ArrowLeft")) dx -= 1;
  if (keys.has("KeyD") || keys.has("ArrowRight")) dx += 1;
  if (keys.has("KeyW") || keys.has("ArrowUp")) dy -= 1;
  if (keys.has("KeyS") || keys.has("ArrowDown")) dy += 1;
  if (joy && joy.moved) {
    const jx = joy.x - joy.x0, jy = joy.y - joy.y0, len = Math.hypot(jx, jy);
    if (len > 8) { dx = jx / Math.max(len, 45); dy = jy / Math.max(len, 45); }
  }
  game.setMove(dx, dy);
}

// ================= малювання =================
const ctx = canvas.getContext("2d");
let W = 0, H = 0, DPR = 1, camY = null, scale = 1;
const view = { offX: 0, top: 0, scale: 1, camY: 0 };
function resize() {
  DPR = Math.min(2, devicePixelRatio || 1);
  W = innerWidth; H = innerHeight;
  canvas.width = W * DPR; canvas.height = H * DPR;
}
addEventListener("resize", resize);
resize();

const patterns = {};
function pattern(name) {
  if (!patterns[name]) {
    const p = ctx.createPattern(IMG[name], "repeat");
    p.setTransform?.(new DOMMatrix().scale(C.TILE / 16));
    patterns[name] = p;
  }
  return patterns[name];
}
function sprite(name, x, y, size, flip = false, angle = 0, alpha = 1) {
  const img = IMG[name];
  if (!img) return;
  const w = size, h = size * (img.height / img.width);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  if (angle) ctx.rotate(angle);
  if (flip) ctx.scale(-1, 1);
  ctx.drawImage(img, -w / 2, -h / 2, w, h);
  ctx.restore();
}
function label(t, x, y, size, color = "#f1ecff", weight = 700) {
  ctx.font = `${weight} ${size}px -apple-system, Segoe UI, Roboto, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(0,0,0,0.75)";
  ctx.strokeText(t, x, y);
  ctx.fillStyle = color;
  ctx.fillText(t, x, y);
}
function hpColor(f) {
  const r = f > 0.5 ? Math.round(255 * (1 - f) * 2) : 255;
  const g = f > 0.5 ? 211 : Math.round(211 * f * 2);
  return `rgb(${r},${g},90)`;
}
function bar(x, y, w, h, f, color) {
  ctx.fillStyle = "rgba(0,0,0,0.65)";
  ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
  ctx.fillStyle = color || hpColor(f);
  ctx.fillRect(x, y, w * Math.max(0, Math.min(1, f)), h);
}

function draw(t) {
  const g = game, m = g.map;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.fillStyle = "#0d0b1a";
  ctx.fillRect(0, 0, W, H);

  // масштаб і камера: під час спавну — ближче й за гравцем, уночі — по ширині, на твою кімнату й привида
  // коли відкрите меню клітинки — твоя кімната піднімається над ним
  const top = 62, bottom = 56;
  const availH = H - top - bottom;
  const fitW = W / (m.W + 16);
  const want = g.phase === "spawn" ? Math.min(fitW * 1.25, 1.6) : Math.min(fitW, 1.4);
  scale += (want - scale) * 0.08;
  const viewH = availH / scale;
  const focusY = g.phase === "spawn" ? g.player.y
    : g.playerRoom ? (g.playerRoom.center.y * 2 + g.ghost.y) / 3 : m.H / 2;
  let targetCam = Math.max(-8, Math.min(m.H + 8 - viewH, focusY - viewH / 2));
  if (viewH >= m.H + 16) targetCam = (m.H - viewH) / 2;
  camY = camY == null ? targetCam : camY + (targetCam - camY) * 0.12;
  let offX = (W - m.W * scale) / 2;
  if (g.phase === "spawn" && m.W * scale > W) {     // при наближенні — стежимо й по горизонталі
    offX = Math.max(W - m.W * scale - 8, Math.min(8, W / 2 - g.player.x * scale));
  }
  Object.assign(view, { offX, top, scale, camY });
  ctx.setTransform(DPR * scale, 0, 0, DPR * scale, DPR * offX, DPR * (top - camY * scale));
  ctx.imageSmoothingEnabled = false;

  // стіни — усе тло
  ctx.fillStyle = pattern("tile_wall");
  ctx.fillRect(-16, -16, m.W + 32, m.H + 32);

  // лігво
  const L = m.lair;
  ctx.fillStyle = pattern("tile_lair");
  ctx.fillRect(L.x, L.y + 4, L.w, L.h);
  const pulse = 0.5 + 0.5 * Math.sin(t / 600);
  const grd = ctx.createRadialGradient(m.cx, L.h / 2, 10, m.cx, L.h / 2, L.w * 0.7);
  grd.addColorStop(0, `rgba(170,90,255,${0.25 + 0.15 * pulse})`);
  grd.addColorStop(1, "rgba(40,20,70,0)");
  ctx.fillStyle = grd;
  ctx.fillRect(L.x, L.y + 4, L.w, L.h);
  label("Лігво", m.cx, 20, 15, "#d9c6ff");

  // коридор і хол
  ctx.fillStyle = pattern("tile_stone");
  ctx.fillRect(m.corridor.x, L.h - 6, m.corridor.w, m.hall.y - L.h + 6);
  ctx.fillStyle = pattern("tile_hall");
  ctx.fillRect(m.hall.x + 6, m.hall.y, m.hall.w - 12, m.hall.h - 6);
  label("Хол", m.cx, m.hall.y + m.hall.h - 24, 14, "#a89fd0");

  for (const r of g.rooms) drawRoom(r, t);

  // боти й гравець, що біжать (у кімнатах їх малює drawRoom)
  for (const b of g.bots) {
    if (b.room || b.dead) continue;
    const moving = b.path.length && b.delay <= 0;
    sprite(b.sprite, b.x, b.y - (moving ? Math.abs(Math.sin(t / 90)) * 3 : 0), 34, b.face < 0);
    if (g.phase === "spawn") label(b.name, b.x, b.y - 26, 11, "#d8d2f5", 600);
  }
  const p = g.player;
  if (!p.room) {
    const moving = p.vx || p.vy;
    ctx.fillStyle = "rgba(255,209,102,0.25)";
    ctx.beginPath(); ctx.ellipse(p.x, p.y + 14, 15, 6, 0, 0, Math.PI * 2); ctx.fill();
    sprite(p.sprite, p.x, p.y - (moving ? Math.abs(Math.sin(t / 80)) * 4 : 0), 36, p.face < 0);
    label("ТИ", p.x, p.y - 28, 12, "#ffd166", 900);
  }

  // постріли турелей
  const gh = g.ghost;
  if (g.phase === "night") {
    for (const r of g.rooms) {
      if (!r.firing) continue;
      r.cells.forEach((cell, i) => {
        if (!cell || cell.type !== "turret" || Math.random() > 0.55) return;
        const c = r.cellRects[i];
        ctx.strokeStyle = cell.lvl >= 5 ? "rgba(255,220,90,0.95)" : cell.lvl >= 3 ? "rgba(120,190,255,0.9)" : "rgba(255,140,90,0.9)";
        ctx.lineWidth = 1.5 + cell.lvl * 0.4;
        ctx.beginPath();
        ctx.moveTo(c.cx, c.cy);
        ctx.lineTo(gh.x + (Math.random() - 0.5) * 14, gh.y + (Math.random() - 0.5) * 14);
        ctx.stroke();
      });
    }
  }

  // привид
  if (g.phase !== "spawn" && gh.state !== "dead" && gh.state !== "hidden") {
    const bob = Math.sin(t / 250) * 4;
    const glow = ctx.createRadialGradient(gh.x, gh.y, 4, gh.x, gh.y, 50);
    glow.addColorStop(0, "rgba(190,140,255,0.45)");
    glow.addColorStop(1, "rgba(190,140,255,0)");
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(gh.x, gh.y, 50, 0, Math.PI * 2); ctx.fill();
    const lunge = gh.state === "attacking" ? Math.sin(t / 70) * 3 : 0;
    sprite("ghost_" + gh.id, gh.x + lunge, gh.y + bob, 54, gh.face < 0, 0, gh.state === "healing" ? 0.5 : 0.95);
    bar(gh.x - 30, gh.y - 42, 60, 6, gh.hp / g.ghostMaxHp(), "#d06bff");
    label(`ур.${gh.level}`, gh.x, gh.y - 52, 12, "#eadcff");
  } else if (g.phase === "spawn") {
    sprite("ghost_" + gh.id, m.cx, L.h / 2 + 6, 50, false, 0, 0.35 + 0.25 * pulse);
    label(`прокинеться за ${Math.ceil(g.spawnLeft)} с`, m.cx, L.h / 2 + 46, 12, "#d9c6ff");
  }
}

function drawRoom(r, t) {
  const g = game;
  const R = r.rect;
  const mine = r === g.playerRoom;
  ctx.fillStyle = pattern("tile_wood");
  ctx.fillRect(R.x, R.y, R.w, R.h);
  if (!r.owner && g.phase !== "spawn") { ctx.fillStyle = "rgba(10,8,20,0.45)"; ctx.fillRect(R.x, R.y, R.w, R.h); }
  if (r.owner && !r.alive) { ctx.fillStyle = "rgba(10,8,20,0.6)"; ctx.fillRect(R.x, R.y, R.w, R.h); }
  if (mine) {
    ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 3;
    ctx.strokeRect(R.x + 1.5, R.y + 1.5, R.w - 3, R.h - 3);
  }
  label(r.name, R.x + R.w / 2, R.y + 12, 11, mine ? "#ffd166" : "#e6ddff", 700);

  if (r.owner) {
    // клітинки
    r.cellRects.forEach((c, i) => {
      const cell = r.cells[i];
      if (mine && r.alive && i !== r.bedCell) {
        ctx.strokeStyle = i === selCell ? "#ffd166" : "rgba(255,255,255,0.22)";
        ctx.lineWidth = i === selCell ? 2.5 : 1;
        ctx.setLineDash(i === selCell || cell ? [] : [4, 4]);
        ctx.strokeRect(c.x + 3, c.y + 3, c.w - 6, c.h - 6);
        ctx.setLineDash([]);
        if (!cell) label("+", c.cx, c.cy, 16, "rgba(255,255,255,0.35)", 400);
      }
      if (i === r.bedCell) {
        sprite(`bed_${Math.min(4, Math.ceil(r.bed / 2))}`, c.cx, c.cy, Math.min(c.w, c.h) - 4);
        if (mine) label(`${r.bed}`, c.x + c.w - 9, c.y + c.h - 8, 11, "#ffd166");
        if (r.alive) sprite(r.owner.sprite, c.cx, c.cy - 4, 30, r.side === "L");
        else sprite("grave", c.cx, c.cy, 32);
        if (mine && i === selCell) { ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 2.5; ctx.strokeRect(c.x + 3, c.y + 3, c.w - 6, c.h - 6); }
      }
      if (!cell) return;
      const size = Math.min(c.w, c.h) - 10;
      if (cell.type === "turret") {
        const gh = g.ghost;
        const ang = g.phase === "night" && gh.state !== "dead" ? Math.atan2(gh.y - c.cy, gh.x - c.cx) + Math.PI / 2 : 0;
        const silent = r.silencedUntil > g.time;
        sprite(spriteFor(cell), c.cx, c.cy, size, false, ang, silent ? 0.5 : 1);
      } else {
        sprite(spriteFor(cell), c.cx, c.cy, size);
      }
      // рівень — кружечки знизу
      for (let k = 0; k < cell.lvl; k++) {
        ctx.fillStyle = "#ffd166";
        ctx.fillRect(c.x + 7 + k * 6, c.y + c.h - 9, 4, 4);
      }
    });
  } else if (g.phase === "spawn") {
    const pulse = 0.5 + 0.5 * Math.sin(t / 300);
    label("вільно", R.x + R.w / 2, R.y + R.h / 2, 15, `rgba(120,240,160,${0.55 + 0.45 * pulse})`);
  }

  // двері
  const d = r.door, dw = C.DOOR_W;
  if (!r.owner) {
    if (g.phase === "spawn") {
      ctx.fillStyle = `rgba(95,211,141,${0.35 + 0.25 * Math.sin(t / 250)})`;
      ctx.fillRect(d.x - 7, d.y - dw / 2, 14, dw);
    }
  } else if (r.doorHp > 0) {
    const f = r.doorHp / g.doorMax(r);
    ctx.drawImage(IMG.door, d.x - 8, d.y - dw / 2, 16, dw);
    if (g.armor(r) > 0) {               // морозильник: двері вкриті льодом
      ctx.fillStyle = "rgba(150,215,255,0.45)"; ctx.fillRect(d.x - 9, d.y - dw / 2 - 1, 18, dw + 2);
      ctx.strokeStyle = "rgba(230,248,255,0.9)"; ctx.lineWidth = 1;
      ctx.strokeRect(d.x - 9, d.y - dw / 2 - 1, 18, dw + 2);
    }
    if (r.hitFlash > 0) { ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(d.x - 8, d.y - dw / 2, 16, dw); }
    if (mine && selCell === DOOR) { ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 2.5; ctx.strokeRect(d.x - 12, d.y - dw / 2 - 4, 24, dw + 8); }
    // тріщини, коли двері слабкі
    if (f < 0.5) {
      ctx.strokeStyle = "rgba(20,10,5,0.9)"; ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(d.x - 6, d.y - 10); ctx.lineTo(d.x + 2, d.y - 2); ctx.lineTo(d.x - 3, d.y + 8);
      if (f < 0.25) { ctx.moveTo(d.x + 6, d.y - 24); ctx.lineTo(d.x - 1, d.y - 16); ctx.lineTo(d.x + 4, d.y + 22); }
      ctx.stroke();
    }
    const bx = r.side === "L" ? d.x - 20 : d.x + 20;
    ctx.save();
    ctx.translate(bx, d.y);
    bar(-3, -dw / 2, 6, dw, 1, "#222");
    ctx.fillStyle = hpColor(f);
    ctx.fillRect(-3, dw / 2 - dw * f, 6, dw * f);
    ctx.restore();
    if (mine) label(`${Math.ceil(r.doorHp)}`, bx, d.y - dw / 2 - 9, 11, hpColor(f));
  } else {
    ctx.fillStyle = "#0a0810";
    ctx.fillRect(d.x - 4, d.y - dw / 2, 8, dw);
  }
}

// ================= головний цикл =================
let last = performance.now();
function frame(t) {
  const dt = Math.min(0.25, (t - last) / 1000);
  last = t;
  if (game && game.phase !== "over") {
    readInput();
    game.update(dt);
    for (const e of game.takeEvents()) toast(e);
    refreshHud();
    refreshPanel(false);
  }
  if (game) {
    draw(t);
    if (game.phase === "over" && !resultShown) {
      resultShown = true;
      for (const e of game.takeEvents()) toast(e);
      closeCell();
      setTimeout(showEnd, 1300);
    }
  } else {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.fillStyle = "#0d0b1a";
    ctx.fillRect(0, 0, W, H);
  }
  requestAnimationFrame(frame);
}

show("loading");
loadAssets().then(() => {
  buildMenu();
  show("menu");
  requestAnimationFrame(frame);
});
