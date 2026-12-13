// Екран гри: завантаження текстур, малювання на canvas, джойстик, клітинки бази, меню, Telegram.
import { CONFIG as C } from "./config.js";
import { Game, inRect, lvAt } from "./engine.js";
import { ASSET_NAMES } from "./assets.js";
import * as M from "./meta.js";

const $ = id => document.getElementById(id);
const tg = window.Telegram?.WebApp;
const inTelegram = !!(tg && tg.initData);
// Кнопка «🎮 Ігри» внизу чату відкриває гру з ПОРОЖНІМ initData (так задумано в Telegram), тож для запису в рейтинг дивимось на платформу
const canRate = !!(tg && typeof tg.sendData === "function" && tg.platform && tg.platform !== "unknown" && !tg.initDataUnsafe?.query_id);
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

// ================= збереження (кристали, персонажі, древо, ночі) =================
// У Telegram — хмарне сховище Telegram (прив'язане до твого акаунта, не губиться),
// у звичайному браузері — пам'ять браузера.
const SAVE_KEY = "nt_save_v1";
const cloud = tg?.CloudStorage && tg.isVersionAtLeast?.("6.9") && inTelegram ? tg.CloudStorage : null;
let save = M.newSave();
function readLocal() {
  try { return M.normalize(JSON.parse(localStorage.getItem(SAVE_KEY))); } catch { return M.newSave(); }
}
function loadSave() {
  return new Promise(resolve => {
    if (!cloud) return resolve(readLocal());
    let done = false;
    const finish = v => { if (!done) { done = true; resolve(v); } };
    setTimeout(() => finish(readLocal()), 4000);          // хмара не відповіла — беремо з пам'яті
    try {
      cloud.getItem(SAVE_KEY, (err, v) => {
        if (err || !v) return finish(readLocal());
        // без інтернету гра пише лише в пам'ять телефона — тож беремо новіше з двох
        let fromCloud;
        try { fromCloud = M.normalize(JSON.parse(v)); } catch { return finish(readLocal()); }
        const local = readLocal(), best = M.newer(fromCloud, local);
        finish(best);
        if (best === local && local.rev > fromCloud.rev) try { cloud.setItem(SAVE_KEY, JSON.stringify(local), () => {}); } catch {}
      });
    } catch { finish(readLocal()); }
  });
}
function storeSave() {
  save.rev = (save.rev || 0) + 1;
  const txt = JSON.stringify(save);
  try { localStorage.setItem(SAVE_KEY, txt); } catch {}
  try { cloud?.setItem(SAVE_KEY, txt, () => {}); } catch {}
}

// ================= меню =================
const SCREENS = ["loading", "menu", "nights", "runnersScr", "treeScr", "statsScr", "end"];
function show(which) {
  for (const id of SCREENS) $(id).classList.toggle("hidden", which !== id);
  $("hud").classList.toggle("hidden", which !== "game");
  $("panel").classList.toggle("hidden", which !== "game");
  document.querySelectorAll(".cr").forEach(el => { el.textContent = save.crystals; });
  closeCell();
}
document.querySelectorAll(".back").forEach(b => { b.onclick = () => { haptic("light"); openMenu(); }; });

function openMenu() {
  game = null;
  const r = C.RUNNERS[save.runner];
  $("heroCard").innerHTML = `<img class="px" src="${src("runner_" + save.runner)}" alt=""><span class="txt"><b>${r.name}</b><br>${r.desc}</span>`;
  const done = save.cleared.length;
  $("progress").textContent = `Пройдено ночей: ${done} з ${C.NIGHTS.length}`;
  show("menu");
}
$("toNights").onclick = () => { haptic("light"); renderNights(); show("nights"); };
$("toRunners").onclick = () => { haptic("light"); renderRunners(); show("runnersScr"); };
$("toTree").onclick = () => { haptic("light"); renderTree(); show("treeScr"); };
$("heroCard").onclick = () => $("toRunners").onclick();
$("toStats").onclick = () => { haptic("light"); renderStats(); show("statsScr"); };

function renderStats() {
  const st = save.stats;
  const h = Math.floor(st.seconds / 3600), m = Math.floor(st.seconds / 60) % 60;
  const rows = [
    ["🎮", "Ігор зіграно", st.games],
    ["🌅", "Перемог", `${st.wins}${st.games ? ` (${Math.round(100 * st.wins / st.games)}%)` : ""}`],
    ["🌙", "Ночей пройдено", `${save.cleared.length} з ${C.NIGHTS.length}`],
    ["✨", "Привидів розвіяно", st.kills],
    ["💎", "Кристалів зароблено", st.crystals],
    ["♾️", "Рекорд «Нескінченного»", save.bestEndless ? `${save.bestEndless} очок` : "—"],
    ["⏱", "Часу в грі", h ? `${h} год ${m} хв` : `${m} хв`],
    ["🧑", "Персонажів", `${save.owned.length} з ${Object.keys(C.RUNNERS).length}`],
  ];
  $("statsBody").innerHTML = rows.map(([e, t, v]) =>
    `<div class="node"><span class="big-ico">${e}</span><span class="txt"><b>${v}</b><br>${t}</span></div>`).join("") +
    `<p class="tiny">Загальний рейтинг гравців — у боті, команда /top</p>`;
}

function renderNights() {
  const box = $("nightList");
  box.innerHTML = "";
  C.NIGHTS.forEach((N, i) => {
    const n = i + 1, open = M.nightUnlocked(save, n), cleared = save.cleared.includes(n);
    const b = document.createElement("button");
    b.className = "card" + (open ? "" : " locked") + (cleared ? " done" : "");
    const reward = M.nightReward(save, n);
    b.innerHTML = `<span class="big-ico">${cleared ? "✅" : open ? "🌙" : "🔒"}</span>` +
      `<span class="txt"><b>Ніч ${n}</b><br>${Math.round(N.seconds / 60)} хв · привид ×${N.ghost_hp}</span>` +
      `<span class="reward">💎 ${reward}<small>${cleared ? "повтор" : "перше"}</small></span>`;
    b.onclick = () => {
      if (!open) { toast(`🔒 Спершу пройди ніч ${n - 1}`); haptic("soft"); return; }
      startGame({ mode: "survival", night: n });
    };
    box.appendChild(b);
  });
  const open = M.endlessUnlocked(save);
  const e = document.createElement("button");
  e.className = "card" + (open ? "" : " locked");
  e.innerHTML = `<span class="big-ico">${open ? "♾️" : "🔒"}</span><span class="txt"><b>Нескінченний</b><br>` +
    (open ? `1 💎 за хвилину · рекорд ${save.bestEndless}` : `Відкриється після ночі ${C.ENDLESS_UNLOCK_AFTER}`) + `</span>`;
  e.onclick = () => {
    if (!open) { toast(`🔒 Спершу пройди ніч ${C.ENDLESS_UNLOCK_AFTER}`); haptic("soft"); return; }
    startGame({ mode: "endless" });
  };
  box.appendChild(e);
}

function renderRunners() {
  const box = $("runnerList");
  box.innerHTML = "";
  for (const [id, r] of Object.entries(C.RUNNERS)) {
    const has = save.owned.includes(id), on = save.runner === id;
    const row = document.createElement("div");
    row.className = "opt" + (on ? " chosen" : "");
    row.innerHTML = `<img class="px" src="${src("runner_" + id)}" alt=""><span class="txt"><b>${r.name}</b><br>${r.desc}</span>` +
      `<button class="buy"><span class="lbl">${on ? "Обрано" : has ? "Обрати" : "Купити"}</span>` +
      `<span class="cost">${has ? "" : r.price + " 💎"}</span></button>`;
    const b = row.querySelector("button");
    b.disabled = on || (!has && save.crystals < r.price);
    b.onclick = () => {
      if (has) { save.runner = id; haptic("light"); }
      else { const res = M.buyRunner(save, id); toast(res.msg); haptic(res.ok ? "heavy" : "soft"); }
      storeSave(); renderRunners(); show("runnersScr");
    };
    box.appendChild(row);
  }
}

function renderTree() {
  const box = $("treeList");
  box.innerHTML = "";
  for (const [t, tree] of Object.entries(C.TECH)) {
    const have = save.tree[t];
    box.insertAdjacentHTML("beforeend", `<div class="tree-title">${tree.name} <small>${have}/${tree.nodes.length}</small></div>`);
    tree.nodes.forEach((node, i) => {
      const row = document.createElement("div");
      const state = i < have ? "got" : i === have ? "next" : "locked";
      row.className = "node " + state;
      row.innerHTML = `<span class="big-ico">${node.emoji}</span><span class="txt"><b>${node.name}</b><br>${node.desc}</span>` +
        (state === "got" ? `<span class="mark">✅</span>` : state === "locked" ? `<span class="mark">🔒</span>` :
          `<button class="buy"><span class="lbl">Відкрити</span><span class="cost">${node.cost} 💎</span></button>`);
      const b = row.querySelector("button");
      if (b) {
        b.disabled = save.crystals < node.cost;
        b.onclick = () => {
          const res = M.buyNode(save, t);
          toast(res.msg); haptic(res.ok ? "heavy" : "soft");
          storeSave(); renderTree(); show("treeScr");
        };
      }
      box.appendChild(row);
    });
  }
}

// ================= гра =================
let game = null;
let resultShown = false;

let lastStart = null;
function startGame(opts) {
  lastStart = opts;
  game = new Game({ ...opts, runner: save.runner, perks: M.perksFor(save), seed: (Math.random() * 2 ** 31) | 0 });
  window.nightTower = game;          // для перевірки з консолі
  resultShown = false;
  $("toasts").innerHTML = "";
  show("game");
  cam.init = false;
  cam.manual = false;
}
$("againBtn").onclick = () => startGame(lastStart);
$("nextBtn").onclick = () => startGame({ mode: "survival", night: lastStart.night + 1 });
$("menuBtn").onclick = () => openMenu();

// ================= клітинки бази =================
let selCell = -1;
$("cellClose").onclick = () => closeCell();
let openedAt = 0;
function closeCell() { selCell = -1; $("cellSheet").classList.add("hidden"); }
// тап повз меню закриває його. Але НЕ одразу після відкриття: той самий дотик, що відкрив меню,
// браузер ще «клацає» по темному фону — через це меню закривалось за мить.
const GUARD_MS = 450;
// «Щит» від подвійного кліку: перші 0,45 с після відкриття меню жоден клік у ньому не рахується
// (ні купівля, ні продаж, ні закриття) — інакше дотик, що відкрив меню, натискав кнопку під пальцем.
$("cellSheet").addEventListener("click", e => {
  if (performance.now() - openedAt < GUARD_MS) { e.stopPropagation(); e.preventDefault(); }
}, true);
$("cellSheet").addEventListener("click", e => { if (e.target.id === "cellSheet") closeCell(); });

function openCell(i) {
  selCell = i;
  openedAt = performance.now();
  sellArmed = { cell: -1, t: 0 };
  $("cellSheet").classList.remove("hidden");
  haptic("light");
  renderCell(true);
}

// selCell: номер клітинки, або DOOR — меню дверей
const DOOR = -2;
const BUILD_SPRITE = { turret: "turret_1" };          // решта будівель — картинка з такою ж назвою
const spriteOf = type => BUILD_SPRITE[type] || type;
const CUR = { coins: "🪙", energy: "⚡" };
let curTab = "defense";
let sellArmed = { cell: -1, t: 0 };   // перше натискання «Продати» лише питає «точно?»
function statText(type, lvl) {
  const B = C.BUILDINGS[type];
  if (type === "turret") return `Шкода ${lvAt(B.damage, lvl - 1)}/с`;
  if (type === "solar") return `+${lvAt(B.energy, lvl - 1)} ⚡/с`;
  if (type === "table") return `Лагодить ${(lvAt(B.regen, lvl - 1) * 100).toFixed(1)}% HP/с`;
  if (type === "atm") return `+${lvAt(B.per_level, lvl - 1)} 🪙/с за рівень турелі`;
  if (type === "freezer") return `−${Math.round(lvAt(B.reduce, lvl - 1) * 100)}% шкоди`;
  if (B.coins) return `+${lvAt(B.coins, lvl - 1)} 🪙/с`;
  return "";
}
function fmtCost(k) {
  if (!k) return "MAX";
  const parts = [];
  if (k.coins) parts.push(`${k.coins} 🪙`);
  if (k.energy) parts.push(`${k.energy} ⚡`);
  return parts.join("<br>") || "0";
}

let cellKey = "";
function renderCell(force) {
  const g = game, room = g?.playerRoom;
  if (selCell === -1 || !room || !room.alive || g.phase === "over") { closeCell(); return; }
  const coins = Math.floor(room.coins), energy = Math.floor(room.energy);
  const cell = selCell >= 0 ? room.cells[selCell] : null;
  const cdLeft = Math.max(0, Math.ceil(room.repairReadyAt - g.time));
  // перемальовуємо лише коли щось змінилось (інакше кнопки «блимають» під пальцем)
  const armedNow = sellArmed.cell === selCell && performance.now() - sellArmed.t < 3000;
  const key = JSON.stringify([selCell, cell, coins, energy, room.bed, room.doorLvl, Math.round(room.doorHp), cdLeft, curTab, armedNow]);
  if (!force && key === cellKey) return;
  cellKey = key;
  const body = $("cellBody");
  body.innerHTML = "";
  // cost — {coins, energy} (кнопку можна натиснути, якщо вистачає) або рядок (тоді кнопка вимкнена)
  // рядок меню: ЗЛІВА — що це (картинка, назва, опис), СПРАВА — зелена кнопка з ціною.
  // cost — {coins, energy} (кнопка активна, якщо вистачає) або рядок (тоді кнопка сіра: MAX, ліміт…)
  const opt = (img, title, desc, cost, onClick, cls = "", btn = "Купити") => {
    const row = document.createElement("div");
    row.className = "opt " + cls;
    const priceText = typeof cost === "string" ? cost : fmtCost(cost);
    const sell = cls.includes("sell");
    const label = sell ? "Продати" : typeof cost === "string" ? "" : btn;
    row.innerHTML = `<img class="px" src="${src(img)}" alt=""><span class="txt"><b>${title}</b><br>${desc}</span>` +
      `<button class="buy"><span class="lbl">${label}</span><span class="cost">${priceText}</span></button>`;
    const b = row.querySelector("button");
    b.disabled = sell ? false : typeof cost === "string" || !g.canAfford(room, cost);
    b.onclick = () => {
      if (sell && !(sellArmed.cell === selCell && performance.now() - sellArmed.t < 3000)) {
        sellArmed = { cell: selCell, t: performance.now() };   // продаж — лише з другого натискання
        haptic("soft");
        renderCell(true);
        return;
      }
      sellArmed = { cell: -1, t: 0 };
      const r = onClick(); haptic(r.ok ? "medium" : "soft"); toast(r.msg); renderCell(true);
    };
    body.appendChild(row);
    return b;
  };

  if (selCell === DOOR) {
    $("cellTitle").textContent = `🚪 Двері · рівень ${room.doorLvl}`;
    const mx = g.doorMax(room);
    const k = g.costDoor(room);
    const nextHp = Math.round(lvAt(C.DOOR_HP, room.doorLvl) * mx / lvAt(C.DOOR_HP, room.doorLvl - 1));
    opt("door", "Прокачати двері", `${Math.ceil(room.doorHp)} / ${mx} HP → ${nextHp} і повний ремонт`,
      k, () => g.upgradeDoor(), "", "Прокачати");
    const full = room.doorHp >= mx;
    opt("table", "Підлатати", `+${Math.round(C.REPAIR_FRACTION * 100)}% HP` + (cdLeft ? ` · ⏳ ${cdLeft} с` : ""),
      full ? "цілі" : cdLeft ? `⏳ ${cdLeft} с` : { coins: g.priceRepair(room), energy: 0 }, () => g.repairDoor(), "", "Лагодити");
    const fr = g.armor(room);
    if (fr > 0) body.insertAdjacentHTML("beforeend", `<p class="tiny">❄️ Двері заморожені: −${Math.round(fr * 100)}% шкоди</p>`);
    return;
  }
  if (selCell === room.bedCell) {
    $("cellTitle").textContent = `🛏️ Ліжко · рівень ${room.bed}`;
    const k = g.costBed(room);
    const mult = room.passive.income_mult ?? 1;
    const next = ` → ${+(lvAt(C.BED_INCOME, room.bed) * mult).toFixed(1)}`;
    opt(`bed_${Math.min(4, Math.ceil(room.bed / 2))}`, "Прокачати ліжко",
      `Дохід ${+g.bedIncome(room).toFixed(1)} 🪙/с${next}`, k, () => g.upgradeBed(), "", "Прокачати");
    return;
  }
  if (!cell) {
    $("cellTitle").textContent = "Що поставити сюди?";
    const tabs = document.createElement("div");
    tabs.className = "tabs";
    for (const t of C.TABS) {
      const b = document.createElement("button");
      b.textContent = t.name;
      b.className = t.id === curTab ? "on" : "";
      b.onclick = () => { curTab = t.id; haptic("light"); renderCell(true); };
      tabs.appendChild(b);
    }
    body.appendChild(tabs);
    for (const [type, B] of Object.entries(C.BUILDINGS)) {
      if (B.tab !== curTab) continue;
      const n = g.countCells(room, type);
      const full = B.max != null && n >= B.max;
      const lim = B.max != null ? ` (${n}/${B.max})` : n ? ` (є ${n})` : "";
      const st = statText(type, 1);
      opt(spriteOf(type), B.name + lim, B.desc + (st ? `. ${st}` : ""),
        full ? "ліміт" : g.costBuild(room, type), () => {
          const r = g.build(selCell, type);
          if (r.ok) closeCell();          // купив — меню закривається (прокачка — окремим тапом по будівлі)
          return r;
        });
    }
    return;
  }
  const B = C.BUILDINGS[cell.type];
  $("cellTitle").textContent = `${B.emoji} ${B.name}` + (B.cost.length > 1 ? ` · рівень ${cell.lvl}` : "");
  const k = g.costUpgrade(room, selCell);
  if (B.cost.length > 1) {
    opt(spriteFor(cell), k ? `Прокачати до ${cell.lvl + 1}` : "Максимальний рівень",
      k ? `${statText(cell.type, cell.lvl)} → ${statText(cell.type, cell.lvl + 1)}` : statText(cell.type, cell.lvl),
      k || "MAX", () => g.upgradeCell(selCell), "", "Прокачати");
  } else {
    body.insertAdjacentHTML("beforeend", `<div class="cellinfo"><img class="px" src="${src(spriteFor(cell))}" alt=""><span>${B.desc}${statText(cell.type, 1) ? ". " + statText(cell.type, 1) : ""}</span></div>`);
  }
  const armed = sellArmed.cell === selCell && performance.now() - sellArmed.t < 3000;
  opt(spriteFor(cell), armed ? "Точно продати?" : "Продати", armed ? "Натисни ще раз" : "Звільнити клітинку", `+${Math.floor(cell.spent * C.SELL_REFUND)} ${CUR[B.currency]}`,
    () => g.sell(selCell), "sell");
}

function spriteFor(cell) {
  if (cell.type === "turret") return `turret_${cell.lvl <= 2 ? 1 : cell.lvl <= 4 ? 2 : 3}`;
  return spriteOf(cell.type);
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

let playersKey = "";
function refreshPlayers() {
  const g = game;
  const list = g.rooms.filter(r => r.owner);
  // до кінця бігу показуємо всіх бігунів
  const who = g.phase === "spawn" ? [g.player, ...g.bots].map(o => ({ o, alive: !o.dead })) : list.map(r => ({ o: r.owner, alive: r.alive }));
  const key = who.map(w => w.o.sprite + w.alive).join("|");
  if (key === playersKey) return;
  playersKey = key;
  $("players").innerHTML = who.map(w =>
    `<span class="pl${w.alive ? "" : " dead"}${w.o === g.player ? " me" : ""}"><img class="px" src="${src(w.o.sprite)}" alt="">` +
    `${w.alive ? "" : "<i>✖</i>"}</span>`).join("") +
    `<span class="cnt">живих: ${who.filter(w => w.alive).length}</span>`;
}

function refreshHud() {
  const g = game, gh = g.ghost, room = g.playerRoom;
  refreshPlayers();
  if (g.phase === "spawn") {
    $("timer").textContent = `🏃 Сховайся: ${Math.ceil(g.spawnLeft)} с`;
    $("ghostInfo").textContent = `Цієї ночі: ${gh.kind.emoji} ${gh.kind.name}`;
  } else {
    $("timer").textContent = g.mode === "survival"
      ? `🌙 Ніч ${g.nightNo} · до світанку ${fmt(Math.max(0, g.nightCfg.seconds - g.night))}`
      : `♾️ ${fmt(g.night)} · ${g.score()} очок`;
    const st = { moving: "летить", attacking: "ламає двері", retreat: "тікає", healing: "лікується",
                 dead: "розвіяний", idle: "блукає", hidden: "" }[gh.state];
    $("ghostInfo").textContent = `${gh.kind.emoji} ${gh.kind.name} ур.${gh.level} — ${st}`;
  }
  $("coins").innerHTML = room ? `🪙 ${Math.floor(room.coins)}<span class="en">⚡ ${Math.floor(room.energy)}</span>` : "";
  const en = room ? g.energyIncome(room) : 0;
  $("income").textContent = room ? `+${+g.income(room).toFixed(1)} 🪙/с` + (en ? ` · +${en} ⚡/с` : "") : "";
}

let lastResult = null;
// результат у бота: Telegram сам закриває гру, а бот записує результат (для /stats і /top)
$("sendBtn").onclick = () => {
  if (!lastResult) return;
  haptic("medium");
  try { tg.sendData(JSON.stringify(lastResult)); } catch { toast("Не вдалося надіслати 😕"); }
};

function showEnd() {
  const g = game;
  const res = M.applyResult(save, g);       // кристали й пройдені ночі — одразу в збереження
  storeSave();
  const title = { win: g.mode === "survival" ? `🌅 Ніч ${g.nightNo} пройдено!` : "🌅 Перемога!",
                  lose: "☠️ Тебе дістали…", quit: "🚪 Гру завершено" }[g.result];
  $("endTitle").textContent = title;
  const lines = [];
  if (g.reason) lines.push(g.reason);
  lines.push(`⏱ Протримався: ${fmt(g.night)}`);
  lines.push(`${g.ghost.kind.emoji} ${g.ghost.kind.name}, рівень ${g.ghost.level}`);
  if (g.kills) lines.push(`✨ Розвіяно: ${g.kills}`);
  if (g.mode === "endless") lines.push(`🏆 Очки: ${g.score()} · рекорд ${save.bestEndless}`);
  lines.push(`🧑‍🤝‍🧑 Ботів вижило: ${g.botsAlive()}`);
  lines.push(`<b class="gain">💎 +${res.crystals}</b>` + (g.mode === "survival" && g.result === "win"
    ? (res.first ? " — перше проходження!" : " — повтор (вдвічі менше)") : "") + ` · усього ${save.crystals}`);
  if (g.mode === "survival" && g.result === "win" && g.nightNo === C.ENDLESS_UNLOCK_AFTER && res.first)
    lines.push("♾️ Відкрито «Нескінченний» режим!");
  $("endStats").innerHTML = lines.join("<br>");
  const hasNext = g.mode === "survival" && g.result === "win" && g.nightNo < C.NIGHTS.length;
  $("nextBtn").classList.toggle("hidden", !hasNext);
  const canSend = canRate && g.result !== "quit";
  $("sendBtn").classList.toggle("hidden", !canSend);
  $("sendHint").classList.toggle("hidden", !canSend);
  lastResult = { result: g.result, mode: g.mode, night_no: g.nightNo, night: Math.floor(g.night), level: g.ghost.level,
    crystals: res.crystals, kills: g.kills, ghost: g.ghost.id, score: g.mode === "endless" ? g.score() : 0,
    cleared: save.cleared.length ? Math.max(...save.cleared) : 0, best: save.bestEndless };
  if (hasNext) $("nextBtn").textContent = `▶️ Ніч ${g.nightNo + 1}`;
  show("end");
  haptic(g.result === "win" ? "heavy" : "rigid");
}

// ================= керування =================
const keys = new Set();
addEventListener("keydown", e => { keys.add(e.code); });
addEventListener("keyup", e => { keys.delete(e.code); });
const canvas = $("scene");
let joy = null;           // {x0,y0,x,y} — віртуальний джойстик у пікселях екрана
// у кімнаті палець не біжить, а посуває камеру
const panning = () => game && game.player.room && game.phase !== "over";
canvas.addEventListener("pointerdown", e => {
  joy = { x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, id: e.pointerId, moved: false };
});
canvas.addEventListener("pointermove", e => {
  if (!joy || e.pointerId !== joy.id) return;
  joy.x = e.clientX; joy.y = e.clientY;
  if (Math.hypot(joy.x - joy.x0, joy.y - joy.y0) > 10) joy.moved = true;
  if (joy.moved && panning()) {
    cam.manual = true;
    cam.x -= (joy.x - joy.lx) / cam.scale;
    cam.y -= (joy.y - joy.ly) / cam.scale;
  }
  joy.lx = joy.x; joy.ly = joy.y;
});
const joyEnd = e => {
  if (!joy || e.pointerId !== joy.id) return;
  if (!joy.moved && game) tapAt(e.clientX, e.clientY);   // короткий дотик = «тицьнути»
  joy = null;
};
canvas.addEventListener("pointerup", joyEnd);
canvas.addEventListener("pointercancel", e => { if (joy && e.pointerId === joy.id) joy = null; });
$("homeBtn").onclick = () => { cam.manual = false; haptic("light"); };

function tapAt(sx, sy) {
  const room = game.playerRoom;
  if (!room || !room.alive || game.phase === "over") { closeCell(); return; }
  const p = { x: (sx - view.sx) / cam.scale + cam.x, y: (sy - view.sy) / cam.scale + cam.y };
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
  if (joy && joy.moved && !game.player.room) {
    const jx = joy.x - joy.x0, jy = joy.y - joy.y0, len = Math.hypot(jx, jy);
    if (len > 8) { dx = jx / Math.max(len, 45); dy = jy / Math.max(len, 45); }
  }
  game.setMove(dx, dy);
}

// ================= малювання =================
const ctx = canvas.getContext("2d");
let W = 0, H = 0, DPR = 1;
const cam = { x: 0, y: 0, scale: 1, init: false, manual: false };   // центр камери у світі
const view = { sx: 0, sy: 0 };                                       // де на екрані центр камери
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

  // камера: на спавні — за гравцем; у кімнаті — твоя кімната крупно (за привидом НЕ стежить).
  // Пальцем можна посунути карту, кнопка 🏠 повертає до кімнати.
  const top = 92, bottom = 56;
  const availH = H - top - bottom;
  const R = g.playerRoom;
  let want, tx, ty;
  if (!R) {
    want = Math.max(0.6, Math.min(1.6, W / 420));
    tx = g.player.x; ty = g.player.y;
  } else {
    const rcx = R.rect.x + R.rect.w / 2;
    want = Math.max(0.45, Math.min(1.8, W / (R.rect.w + C.CORRIDOR_W * 0.8 + 30), availH / (R.rect.h + 140)));
    tx = rcx + (m.cx - rcx) * 0.42; ty = R.door.y;
  }
  cam.scale = cam.init ? cam.scale + (want - cam.scale) * 0.1 : want;
  if (!cam.manual) {
    cam.x = cam.init ? cam.x + (tx - cam.x) * 0.12 : tx;
    cam.y = cam.init ? cam.y + (ty - cam.y) * 0.12 : ty;
  }
  cam.init = true;
  const vw = W / cam.scale, vh = availH / cam.scale;
  const clampAxis = (v, half, size) => (half * 2 >= size + 20 ? size / 2 : Math.max(half - 10, Math.min(size - half + 10, v)));
  cam.x = clampAxis(cam.x, vw / 2, m.W);
  cam.y = clampAxis(cam.y, vh / 2, m.H);
  $("homeBtn").classList.toggle("hidden", !(cam.manual && R));
  view.sx = W / 2; view.sy = top + availH / 2;
  const scale = cam.scale;
  ctx.setTransform(DPR * scale, 0, 0, DPR * scale, DPR * (view.sx - cam.x * scale), DPR * (view.sy - cam.y * scale));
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
    const stunned = gh.stunUntil > g.time;
    const lunge = gh.state === "attacking" && !stunned ? Math.sin(t / 70) * 3 : 0;
    sprite("ghost_" + gh.id, gh.x + lunge, gh.y + bob, 54, gh.face < 0, 0, gh.state === "healing" ? 0.5 : 0.95);
    bar(gh.x - 30, gh.y - 42, 60, 6, gh.hp / g.ghostMaxHp(), "#d06bff");
    label(`ур.${gh.level}`, gh.x, gh.y - 52, 12, "#eadcff");
    if (stunned) for (let k = 0; k < 3; k++) {           // зірочки — оглушений хрестом
      const a = t / 300 + (k * Math.PI * 2) / 3;
      label("✦", gh.x + Math.cos(a) * 22, gh.y - 24 + Math.sin(a) * 6, 14, "#fff3b0");
    }
  } else if (g.phase === "spawn") {
    sprite("ghost_" + gh.id, m.cx, L.h / 2 + 6, 50, false, 0, 0.35 + 0.25 * pulse);
    label(`прокинеться за ${Math.ceil(g.spawnLeft)} с`, m.cx, L.h / 2 + 46, 12, "#d9c6ff");
  }

  // привид поза екраном — стрілочка з краю
  if (g.phase === "night" && gh.state !== "dead") {
    const sx = (gh.x - cam.x) * cam.scale + view.sx, sy = (gh.y - cam.y) * cam.scale + view.sy;
    const x0 = 24, x1 = W - 24, y0 = top + 20, y1 = H - bottom - 20;
    if (sx < x0 || sx > x1 || sy < y0 || sy > y1) {
      const ex = Math.max(x0, Math.min(x1, sx)), ey = Math.max(y0, Math.min(y1, sy));
      const ang = Math.atan2(sy - ey, sx - ex) || Math.atan2(sy - view.sy, sx - view.sx);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.save();
      ctx.translate(ex, ey); ctx.rotate(ang);
      ctx.fillStyle = gh.target === R ? "#ff5d73" : "rgba(208,107,255,0.9)";
      ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(-8, -9); ctx.lineTo(-8, 9); ctx.closePath(); ctx.fill();
      ctx.restore();
      label("👻", ex - Math.cos(ang) * 20, ey - Math.sin(ang) * 20, 16);
    }
  }
}

/** Зелена пульсуюча рамка + стрілочка: «це можна прокачати — грошей вистачає». */
function canUp(x, y, w, h, t) {
  const a = 0.55 + 0.45 * Math.sin(t / 220);
  ctx.save();
  ctx.shadowColor = "#5fd38d"; ctx.shadowBlur = 8;
  ctx.strokeStyle = `rgba(95,211,141,${a})`; ctx.lineWidth = 2.5;
  ctx.strokeRect(x, y, w, h);
  ctx.restore();
  label("▲", x + w - 7, y + 8 - 2 * Math.sin(t / 220), 11, `rgba(120,240,160,${a})`);
}

function drawRoom(r, t) {
  const g = game;
  const R = r.rect;
  const mine = r === g.playerRoom;
  // підлога — лише там, де є клітинки (кімната-фігура) + прохід від дверей
  const floor = () => {
    ctx.beginPath();
    for (const c of r.cellRects) ctx.rect(c.x - 0.5, c.y - 0.5, c.w + 1, c.h + 1);
    const e = r.entry;
    ctx.rect(e.x, e.y + (e.h - C.CELL) / 2, e.w, C.CELL);
  };
  if (mine) {                           // золота обводка твоєї кімнати
    ctx.save();
    ctx.shadowColor = "#ffd166"; ctx.shadowBlur = 10;
    ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 4;
    floor(); ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = pattern("tile_wood");
  floor(); ctx.fill();
  const shade = !r.owner && g.phase !== "spawn" ? 0.45 : r.owner && !r.alive ? 0.6 : 0;
  if (shade) { ctx.fillStyle = `rgba(10,8,20,${shade})`; floor(); ctx.fill(); }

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
      if (mine && r.alive && (i === r.bedCell ? g.canAfford(r, g.costBed(r)) : cell && g.canAfford(r, g.costUpgrade(r, i))))
        canUp(c.x + 2, c.y + 2, c.w - 4, c.h - 4, t);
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
      if (C.BUILDINGS[cell.type].cost.length > 1 && cell.lvl > 8) {
        label(`${cell.lvl}`, c.x + 10, c.y + c.h - 7, 10, "#7fd8ff");
      } else if (C.BUILDINGS[cell.type].cost.length > 1) {
        for (let k = 0; k < cell.lvl; k++) {
          ctx.fillStyle = k >= 5 ? "#7fd8ff" : "#ffd166";     // з 6 рівня — блакитні (за енергію)
          ctx.fillRect(c.x + 4 + k * 4, c.y + c.h - 7, 3, 3);
        }
      }
    });
  } else if (g.phase === "spawn") {
    const pulse = 0.5 + 0.5 * Math.sin(t / 300);
    label("вільно", r.center.x + (r.door.x - r.center.x) * 0.45, r.door.y, 15, `rgba(120,240,160,${0.55 + 0.45 * pulse})`);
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
    if (r.domeUntil > g.time) {         // купол
      ctx.fillStyle = `rgba(185,140,255,${0.25 + 0.1 * Math.sin(t / 120)})`;
      ctx.strokeStyle = "rgba(230,210,255,0.9)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(d.x, d.y, 26, dw / 2 + 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    if (mine && r.alive && g.canAfford(r, g.costDoor(r))) canUp(d.x - 12, d.y - dw / 2 - 4, 24, dw + 8, t);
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
Promise.all([loadAssets(), loadSave().then(v => { save = v; })]).then(() => {
  openMenu();
  requestAnimationFrame(frame);
});

// ================= гра без інтернету =================
// «Запам'ятовувач» (sw.js) зберігає файли гри на телефоні — наступного разу вона відкриється й без інтернету.
$("toHub").onclick = () => { location.href = "hub/" + location.search; };   // назад у меню «Бомбосховища»
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
const showOffline = () => $("offline").classList.toggle("hidden", navigator.onLine);
addEventListener("online", showOffline);
addEventListener("offline", showOffline);
showOffline();
