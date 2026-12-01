// Екран гри: малювання на canvas, джойстик/клавіші, кнопки, меню, Telegram.
import { CONFIG as C } from "./config.js";
import { Game } from "./engine.js";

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
    b.innerHTML = `<span class="ico">${r.emoji}</span><span class="txt"><b>${r.name}</b><br>${r.desc}</span>` +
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
  $("menu").classList.toggle("hidden", which !== "menu");
  $("end").classList.toggle("hidden", which !== "end");
  $("hud").classList.toggle("hidden", which !== "game");
  $("panel").classList.toggle("hidden", which !== "game");
  $("items").classList.add("hidden");
}

// ================= гра =================
let game = null;
let resultShown = false;

function startGame() {
  game = new Game({ mode, runner, seed: (Math.random() * 2 ** 31) | 0 });
  resultShown = false;
  $("toasts").innerHTML = "";
  show("game");
  camY = null;
}

// ---- кнопки дій ----
document.querySelectorAll("#actions button").forEach(b => {
  b.addEventListener("click", () => {
    if (!game) return;
    const a = b.dataset.act;
    if (a === "items") { openItems(); return; }
    const res = { bed: () => game.upgradeBed(), door: () => game.upgradeDoor(),
                  repair: () => game.repairDoor(), turret: () => game.turret() }[a]();
    haptic(res.ok ? "light" : "soft");
    if (!res.ok) toast(res.msg);
    refreshPanel(true);
  });
});
$("itemsClose").onclick = () => $("items").classList.add("hidden");

function openItems() {
  $("items").classList.remove("hidden");
  refreshItems();
}
function refreshItems() {
  if (!game?.playerRoom) return;
  const room = game.playerRoom;
  const list = $("itemList");
  list.innerHTML = "";
  for (const [id, it] of Object.entries(C.ITEMS)) {
    const price = game.priceItem(room, id);
    const row = document.createElement("div");
    row.className = "item";
    row.innerHTML = `<span class="ico">${it.emoji}</span><span class="txt"><b>${it.name}</b><br>${it.desc}</span>`;
    const btn = document.createElement("button");
    btn.className = "buy";
    btn.textContent = price == null ? "✅ є" : `${price} 🪙`;
    btn.disabled = price == null || room.coins < price;
    btn.onclick = () => {
      const r = game.buyItem(id);
      haptic(r.ok ? "medium" : "soft");
      toast(r.msg);
      refreshItems();
    };
    row.appendChild(btn);
    list.appendChild(row);
  }
}

let lastPanel = 0;
function refreshPanel(force) {
  const now = performance.now();
  if (!force && now - lastPanel < 200) return;
  lastPanel = now;
  const g = game, room = g.playerRoom;
  const inRoom = !!room && g.phase !== "over";
  $("actions").classList.toggle("hidden", !inRoom);
  $("hint").classList.toggle("hidden", inRoom);
  if (!inRoom) {
    $("hint").textContent = "Тягни пальцем у будь-якому місці (або WASD / стрілки), щоб бігти. Забіжи у вільну кімнату!";
    return;
  }
  const set = (act, price, extra) => {
    const b = document.querySelector(`#actions button[data-act="${act}"]`);
    b.querySelector("small").textContent = extra ?? (price == null ? "MAX" : `${price} 🪙`);
    b.classList.toggle("poor", price == null || room.coins < price);
  };
  set("bed", g.priceBed(room));
  set("door", g.priceDoor(room));
  const cd = room.repairReadyAt - g.time;
  set("repair", g.priceRepair(room), cd > 0 ? `⏳ ${Math.ceil(cd)} с` : undefined);
  set("turret", g.priceTurret(room), room.turrets.length < C.TURRET_SLOTS ? `${g.priceTurret(room)} 🪙 · нова` : undefined);
  if (!$("items").classList.contains("hidden")) refreshItems();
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
  $("coins").textContent = room ? `🪙 ${Math.floor(room.coins)}` : "";
  $("income").textContent = room ? `+${g.income(room).toFixed(1)}/с` : "";
}

function showEnd() {
  const g = game;
  resultShown = true;
  const title = { win: "🌅 Перемога!", lose: "☠️ Тебе дістали…", quit: "🚪 Гру завершено" }[g.result];
  $("endTitle").textContent = title;
  const lines = [];
  if (g.reason) lines.push(g.reason);
  lines.push(`⏱ Ніч: ${fmt(g.night)}`);
  lines.push(`${g.ghost.kind.emoji} ${g.ghost.kind.name}, рівень ${g.ghost.level}`);
  if (g.kills) lines.push(`✨ Розвіяно: ${g.kills}`);
  if (g.mode === "endless") lines.push(`🏆 Очки: ${g.score()}`);
  lines.push(`🤖 Ботів вижило: ${g.botsAlive()}`);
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
canvas.addEventListener("pointerdown", e => { joy = { x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, id: e.pointerId }; });
canvas.addEventListener("pointermove", e => { if (joy && e.pointerId === joy.id) { joy.x = e.clientX; joy.y = e.clientY; } });
const joyEnd = e => { if (joy && e.pointerId === joy.id) joy = null; };
canvas.addEventListener("pointerup", joyEnd);
canvas.addEventListener("pointercancel", joyEnd);

function readInput() {
  let dx = 0, dy = 0;
  if (keys.has("KeyA") || keys.has("ArrowLeft")) dx -= 1;
  if (keys.has("KeyD") || keys.has("ArrowRight")) dx += 1;
  if (keys.has("KeyW") || keys.has("ArrowUp")) dy -= 1;
  if (keys.has("KeyS") || keys.has("ArrowDown")) dy += 1;
  if (joy) {
    const jx = joy.x - joy.x0, jy = joy.y - joy.y0, len = Math.hypot(jx, jy);
    if (len > 8) { dx = jx / Math.max(len, 45); dy = jy / Math.max(len, 45); }
  }
  game.setMove(dx, dy);
}

// ================= малювання =================
const ctx = canvas.getContext("2d");
let W = 0, H = 0, DPR = 1, camY = null, scale = 1;
function resize() {
  DPR = Math.min(2, devicePixelRatio || 1);
  W = innerWidth; H = innerHeight;
  canvas.width = W * DPR; canvas.height = H * DPR;
}
addEventListener("resize", resize);
resize();

const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
function emoji(e, x, y, size) {
  ctx.font = `${size}px ${EMOJI_FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(e, x, y);
}
function label(t, x, y, size, color = "#f1ecff", weight = 600) {
  ctx.font = `${weight} ${size}px -apple-system, Segoe UI, Roboto, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(0,0,0,0.7)";
  ctx.strokeText(t, x, y);
  ctx.fillStyle = color;
  ctx.fillText(t, x, y);
}
function rrect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h);
}
function hpColor(f) {
  const r = f > 0.5 ? Math.round(255 * (1 - f) * 2) : 255;
  const g = f > 0.5 ? 211 : Math.round(211 * f * 2);
  return `rgb(${r},${g},90)`;
}
function bar(x, y, w, h, f, color) {
  ctx.fillStyle = "rgba(0,0,0,0.6)";
  ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
  ctx.fillStyle = color || hpColor(f);
  ctx.fillRect(x, y, w * Math.max(0, Math.min(1, f)), h);
}

function draw(t) {
  const g = game, m = g.map;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.fillStyle = "#0d0b1a";
  ctx.fillRect(0, 0, W, H);

  // масштаб і камера: під час спавну — ближче й за гравцем, уночі — уся вежа
  const top = 60, bottom = g.playerRoom ? 150 : 60;
  const availH = H - top - bottom;
  const fitW = W / (m.W + 16);
  const fitAll = Math.min(fitW, availH / (m.H + 16));
  const want = g.phase === "spawn" ? Math.min(fitW, 1.4) : Math.max(fitAll, Math.min(fitW, 0.55));
  scale += (want - scale) * 0.08;
  const viewH = availH / scale;
  let focusY = g.phase === "spawn" ? g.player.y : (g.playerRoom ? (g.playerRoom.center.y + g.ghost.y) / 2 : m.H / 2);
  let targetCam = Math.max(-8, Math.min(m.H + 8 - viewH, focusY - viewH / 2));
  if (viewH >= m.H + 16) targetCam = (m.H - viewH) / 2;
  camY = camY == null ? targetCam : camY + (targetCam - camY) * 0.12;
  const offX = (W - m.W * scale) / 2;
  ctx.setTransform(DPR * scale, 0, 0, DPR * scale, DPR * offX, DPR * (top - camY * scale));

  // фон-стіни
  ctx.fillStyle = "#1b1636";
  rrect(-8, -8, m.W + 16, m.H + 16, 18);
  ctx.fill();

  // лігво
  const L = m.lair;
  const pulse = 0.5 + 0.5 * Math.sin(t / 600);
  const grd = ctx.createRadialGradient(m.cx, L.h / 2, 10, m.cx, L.h / 2, L.w * 0.7);
  grd.addColorStop(0, `rgba(140,60,220,${0.45 + 0.2 * pulse})`);
  grd.addColorStop(1, "rgba(40,20,70,0.9)");
  ctx.fillStyle = grd;
  rrect(L.x, L.y + 4, L.w, L.h, 16);
  ctx.fill();
  label("🕳️ Лігво", m.cx, 22, 16, "#c9b6ff");

  // коридор і хол
  ctx.fillStyle = "#2e2a40";
  ctx.fillRect(m.corridor.x, L.h - 6, m.corridor.w, m.hall.y - L.h + 6);
  ctx.fillStyle = "#353047";
  ctx.fillRect(m.hall.x, m.hall.y, m.hall.w, m.hall.h);
  // плитка
  ctx.strokeStyle = "rgba(255,255,255,0.04)";
  ctx.lineWidth = 1;
  for (let y = L.h; y < m.H; y += 40) {
    ctx.beginPath();
    const x0 = y >= m.hall.y ? 0 : m.corridor.x, x1 = y >= m.hall.y ? m.W : m.corridor.x + m.corridor.w;
    ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
  }
  label("Хол", m.cx, m.hall.y + m.hall.h - 22, 15, "#8f87b5");

  // кімнати
  for (const r of g.rooms) drawRoom(r, t);

  // боти й гравець
  for (const b of g.bots) {
    if (b.dead && !b.room) continue;
    if (b.room && !b.room.alive) continue;
    emoji(b.emoji, b.x, b.y, 28);
    if (g.phase === "spawn") label(b.name, b.x, b.y - 24, 12, "#d8d2f5", 500);
  }
  const p = g.player;
  if (!(g.playerRoom && !g.playerRoom.alive)) {
    ctx.strokeStyle = "#ffd166";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 19, 0, Math.PI * 2);
    ctx.stroke();
    emoji(p.emoji, p.x, p.y, 28);
    label("ТИ", p.x, p.y - 28, 13, "#ffd166", 800);
  }

  // постріли турелей
  const gh = g.ghost;
  if (g.phase === "night") {
    for (const r of g.rooms) {
      if (!r.firing) continue;
      r.turrets.forEach((lvl, i) => {
        const s = r.turretSpots[i];
        if (Math.random() < 0.6) {
          ctx.strokeStyle = `rgba(255,${180 + lvl * 10},80,0.85)`;
          ctx.lineWidth = 1.5 + lvl * 0.5;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(gh.x + (Math.random() - 0.5) * 16, gh.y + (Math.random() - 0.5) * 16);
          ctx.stroke();
        }
      });
    }
  }

  // привид
  if (g.phase !== "spawn" && gh.state !== "dead" && gh.state !== "hidden") {
    const bob = Math.sin(t / 250) * 4;
    const glow = ctx.createRadialGradient(gh.x, gh.y, 4, gh.x, gh.y, 46);
    glow.addColorStop(0, "rgba(190,140,255,0.55)");
    glow.addColorStop(1, "rgba(190,140,255,0)");
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(gh.x, gh.y, 46, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = gh.state === "healing" ? 0.5 : 0.92;
    emoji(gh.kind.emoji, gh.x, gh.y + bob, 44);
    ctx.globalAlpha = 1;
    bar(gh.x - 30, gh.y - 40, 60, 6, gh.hp / g.ghostMaxHp(), "#d06bff");
    label(`ур.${gh.level}`, gh.x, gh.y - 50, 12, "#e5d0ff");
  } else if (g.phase === "spawn") {
    ctx.globalAlpha = 0.35 + 0.25 * pulse;
    emoji(gh.kind.emoji, m.cx, L.h / 2 + 10, 40);
    ctx.globalAlpha = 1;
    label(`прокинеться за ${Math.ceil(g.spawnLeft)} с`, m.cx, L.h / 2 + 44, 13, "#c9b6ff");
  }
}

function drawRoom(r, t) {
  const g = game;
  const R = r.rect;
  const mine = r === g.playerRoom;
  const free = !r.owner;
  // підлога
  ctx.fillStyle = !r.owner ? "#3a3350" : r.alive ? (mine ? "#5a4330" : "#4a3a2e") : "#262230";
  rrect(R.x, R.y, R.w, R.h, 12);
  ctx.fill();
  if (mine) { ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 3; ctx.stroke(); }
  label(r.name, R.x + R.w / 2, R.y + 14, 12, mine ? "#ffd166" : "#bdb4e0", 600);

  if (r.owner) {
    emoji("🛏️", r.bedPos.x, r.bedPos.y, 30);
    label(`${r.bed}`, r.bedPos.x + 18, r.bedPos.y + 14, 11, "#ffd166");
    // турелі
    for (let i = 0; i < C.TURRET_SLOTS; i++) {
      const s = r.turretSpots[i];
      const lvl = r.turrets[i];
      if (lvl) {
        ctx.fillStyle = r.silencedUntil > g.time ? "#555" : "#7f8ca6";
        ctx.beginPath(); ctx.arc(s.x, s.y, 13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#c9d6f0";
        ctx.fillRect(s.x - 4, s.y - 13, 8, 10);
        label(`${lvl}`, s.x, s.y + 2, 12, "#fff", 800);
      } else if (mine) {
        ctx.strokeStyle = "rgba(255,255,255,0.18)";
        ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.arc(s.x, s.y, 12, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    // предмети
    let ix = R.x + 16;
    for (const id of r.items) {
      emoji(C.ITEMS[id].emoji, ix, R.y + R.h - 14, 15);
      ix += 18;
    }
    if (!r.alive) emoji("☠️", R.x + R.w / 2, R.y + R.h / 2, 40);
  } else if (g.phase === "spawn") {
    const pulse = 0.5 + 0.5 * Math.sin(t / 300);
    label("вільно", R.x + R.w / 2, R.y + R.h / 2, 14, `rgba(95,211,141,${0.5 + 0.5 * pulse})`);
  }

  // двері
  const d = r.door, dw = C.DOOR_W;
  if (free) {
    ctx.fillStyle = g.phase === "spawn" ? "rgba(95,211,141,0.35)" : "rgba(255,255,255,0.06)";
    ctx.fillRect(d.x - 4, d.y - dw / 2, 8, dw);
  } else if (r.doorHp > 0) {
    const f = r.doorHp / g.doorMax(r);
    ctx.fillStyle = "#6b4a2b";
    ctx.fillRect(d.x - 6, d.y - dw / 2, 12, dw);
    ctx.fillStyle = hpColor(f);
    ctx.fillRect(d.x - 6, d.y + dw / 2 - dw * f, 12, dw * f);
    ctx.strokeStyle = "#2a1c10";
    ctx.lineWidth = 2;
    ctx.strokeRect(d.x - 6, d.y - dw / 2, 12, dw);
    if (mine || (g.ghost.target === r && g.ghost.state === "attacking")) {
      const bx = r.side === "L" ? d.x + 12 : d.x - 12 - 46;
      label(`${Math.ceil(r.doorHp)}`, bx + 23, d.y - dw / 2 - 8, 11, hpColor(f));
    }
  } else {
    ctx.fillStyle = "#111";
    ctx.fillRect(d.x - 3, d.y - dw / 2, 6, dw);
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
      for (const e of game.takeEvents()) toast(e);
      setTimeout(showEnd, 1200);
      resultShown = true;
    }
  } else {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.fillStyle = "#0d0b1a";
    ctx.fillRect(0, 0, W, H);
  }
  requestAnimationFrame(frame);
}

buildMenu();
show("menu");
requestAnimationFrame(frame);
