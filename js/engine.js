// Рушій гри «Нічна вежа». Тут лише логіка — без малювання й без Telegram,
// тому його можна тестувати в Node (./test.sh).
// Гра «безперервна»: main.js щокадру викликає game.update(dt), dt — секунди.
import { CONFIG as DEFAULT } from "./config.js";

// ---------- допоміжне ----------
export function makeRng(seed) {           // передбачуваний генератор випадкових чисел
  let a = seed >>> 0 || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const inRect = (r, p, pad = 0) =>
  p.x - pad >= r.x && p.x + pad <= r.x + r.w && p.y - pad >= r.y && p.y + pad <= r.y + r.h;

/** Склеює бонуси: *_mult множаться, решта додається. (персонаж + древо технологій) */
/** Значення рівня i з таблиці; далі таблиці — продовжує з тим самим множником (рівні без межі). */
export function lvAt(arr, i) {
  if (i < arr.length) return arr[i];
  const n = arr.length;
  if (n < 2) return arr[n - 1];
  const v = arr[n - 1] * (arr[n - 1] / arr[n - 2]) ** (i - n + 1);
  return Number.isInteger(arr[n - 1]) ? Math.round(v) : v;
}

export function mergePerks(...list) {
  const out = {};
  for (const p of list) {
    for (const [k, v] of Object.entries(p || {})) {
      if (k.endsWith("_mult")) out[k] = (out[k] ?? 1) * v;
      else out[k] = (out[k] ?? 0) + v;
    }
  }
  return out;
}

export class Result {
  constructor(ok, msg) { this.ok = ok; this.msg = msg; }
}

// ---------- мапа ----------
// Кімнати стоять уздовж коридору: зліва і справа — кожна сторона своя (карта не дзеркальна).
// masks — масив форм кімнат (з CONFIG.ROOM_MASKS), по черзі: спершу лівий бік, потім правий.
export function buildMap(masks, cfg, leftCount, rightShift = 0) {
  const c = cfg;
  const maxCols = Math.max(...Object.values(c.ROOM_MASKS).map(m => m[0].length));
  const slotW = c.ROOM_DOOR_SIDE + maxCols * c.CELL + c.ROOM_PAD + 12;  // місце під кімнату з кожного боку
  const W = slotW * 2 + c.CORRIDOR_W;
  const cx = slotW + c.CORRIDOR_W / 2;
  const rooms = [];
  const colY = { L: c.LAIR_H, R: c.LAIR_H + rightShift };
  masks.forEach((mask, idx) => {
    const isLeft = idx < leftCount;
    const side = isLeft ? "L" : "R";
    const rows = mask.length, cols = mask[0].length, mid = Math.floor(rows / 2);
    const y = colY[side];
    const wallX = isLeft ? slotW : slotW + c.CORRIDOR_W;     // стіна з дверима (до коридору)
    const dir = isLeft ? -1 : 1;                             // куди «всередину» кімнати від стіни
    const gw = cols * c.CELL, gh = rows * c.CELL;
    const gx = isLeft ? wallX - c.ROOM_DOOR_SIDE - gw : wallX + c.ROOM_DOOR_SIDE;
    const gy = y + c.ROOM_PAD;
    const dy = gy + mid * c.CELL + c.CELL / 2;
    // клітинки за маскою; спершу ближчі до дверей (бот ставить турелі ближче до дверей)
    const list = [];
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        if (mask[r][col] !== "#") continue;
        const sc = isLeft ? cols - 1 - col : col;
        const cell = { x: gx + sc * c.CELL, y: gy + r * c.CELL, w: c.CELL, h: c.CELL, col, row: r };
        cell.cx = cell.x + c.CELL / 2;
        cell.cy = cell.y + c.CELL / 2;
        list.push(cell);
      }
    }
    list.sort((a, b) => a.col - b.col || Math.abs(a.row - mid) - Math.abs(b.row - mid) || a.row - b.row);
    const bedCell = list.findIndex(q => q.col === cols - 1 && q.row === mid);
    const entry = { x: isLeft ? gx + gw - 2 : wallX, y: dy - c.DOOR_W / 2, w: c.ROOM_DOOR_SIDE + 2, h: c.DOOR_W };
    const rect = { x: Math.min(gx, entry.x), y: gy, w: gw + c.ROOM_DOOR_SIDE, h: gh };   // рамка всієї кімнати
    rooms.push({
      idx, side, cols, rows, rect, entry, cellRects: list, bedCell,
      door: { x: wallX, y: dy },
      doorFront: { x: wallX - dir * 30, y: dy },  // де стоїть привид (у коридорі)
      doorInside: { x: entry.x + entry.w / 2, y: dy },
      center: { x: list[bedCell].cx, y: list[bedCell].cy },
      passage: { x: wallX - 50, y: dy - c.DOOR_W / 2, w: 100, h: c.DOOR_W },
    });
    colY[side] = gy + gh + c.ROOM_PAD + c.ROOM_GAP;
  });
  const hallY = Math.max(colY.L, colY.R);
  const H = hallY + c.HALL_H;
  const corridor = { x: slotW, y: 0, w: c.CORRIDOR_W, h: hallY + 60 };
  const hall = { x: 0, y: hallY, w: W, h: c.HALL_H };
  const lair = { x: slotW - 30, y: 0, w: c.CORRIDOR_W + 60, h: c.LAIR_H - 10 };
  return { W, H, cx, corridor, hall, lair, rooms };
}

// ---------- гра ----------
export class Game {
  // night — номер ночі 1..7 (для «Виживання»); perks — бонуси з древа технологій
  constructor({ mode = "survival", night = 1, runner = "myshko", ghost = null, perks = {}, seed = Date.now(), cfg = DEFAULT } = {}) {
    const c = (this.cfg = cfg);
    if (!["survival", "endless"].includes(mode)) throw new Error("mode: survival або endless");
    this.mode = mode;
    this.nightNo = mode === "survival" ? Math.max(1, Math.min(c.NIGHTS.length, night)) : 0;
    this.nightCfg = mode === "survival" ? c.NIGHTS[this.nightNo - 1]
      : { seconds: Infinity, ghost_hp: 1, ghost_dmg: 1, reward: 0 };
    this.runnerId = runner;
    this.runner = c.RUNNERS[runner];
    this.perks = mergePerks(this.runner.passive, perks);     // усі бонуси гравця разом
    this.rand = makeRng(seed);

    const n = this.randInt(c.ROOMS_MIN, c.ROOMS_MAX);
    // форми по колу з перемішаного списку — сусідні кімнати різні
    const kinds = this.shuffle(Object.keys(c.ROOM_MASKS));
    const masks = Array.from({ length: n }, (_, i) => c.ROOM_MASKS[kinds[i % kinds.length]]);
    const leftCount = this.pick([Math.floor(n / 2), Math.ceil(n / 2)]);
    this.map = buildMap(masks, c, leftCount, Math.round(this.rand() * c.CELL * 3));
    this.rooms = this.map.rooms.map(m => ({
      ...m, owner: null, alive: false, coins: 0, energy: 0, bed: 1, doorLvl: 1, doorHp: c.DOOR_HP[0],
      cells: new Array(m.cellRects.length).fill(null),   // null або {type, lvl, spent}
      repairReadyAt: 0, silencedUntil: 0, passive: {}, firing: false, hitFlash: 0,
      crossReadyAt: 0, trapReadyAt: 0, domeReadyAt: 0, domeUntil: 0,
    }));

    this.phase = "spawn";            // spawn → night → over
    this.spawnLeft = c.SPAWN_SECONDS;
    this.time = 0;                   // секунд від початку (разом зі спавном)
    this.night = 0;                  // секунд ночі (після спавну)
    this.kills = 0;
    this.result = null;              // win / lose / quit
    this.reason = "";
    this.crystals = 0;
    this.log = [];
    this.events = [];                // нові події для показу (main.js забирає)

    // гравець у холі
    const hall = this.map.hall;
    const passive = this.perks;
    this.player = {
      kind: "player", sprite: "runner_" + runner, x: this.map.cx, y: hall.y + hall.h * 0.6,
      r: c.PLAYER_RADIUS, speed: c.PLAYER_SPEED * (passive.speed_mult || 1), room: null,
      vx: 0, vy: 0, face: 1,
    };
    this.playerRoom = null;

    // боти: скільки кімнат лишиться порожніми, стільки й менше ботів
    const empty = this.randInt(c.EMPTY_ROOMS_MIN, c.EMPTY_ROOMS_MAX);
    const botCount = Math.max(1, n - 1 - empty);
    const nameIdx = this.shuffle([...c.BOT_NAMES.keys()]).slice(0, botCount);
    const strategies = Object.keys(c.BOT_STRATEGIES);
    this.bots = nameIdx.map(ni => ({
      kind: "bot", name: c.BOT_NAMES[ni], sprite: "bot_" + ni,
      x: hall.x + 40 + this.rand() * (hall.w - 80), y: hall.y + 40 + this.rand() * (hall.h - 80),
      r: c.PLAYER_RADIUS, speed: c.BOT_SPEED_MIN + this.rand() * (c.BOT_SPEED_MAX - c.BOT_SPEED_MIN),
      delay: c.BOT_START_DELAY_MIN + this.rand() * (c.BOT_START_DELAY_MAX - c.BOT_START_DELAY_MIN),
      room: null, target: null, path: [], dead: false, face: 1,
      order: c.BOT_STRATEGIES[this.pick(strategies)], step: 0,
    }));

    // привид: випадковий, якщо не задано
    const gid = ghost || this.pick(Object.keys(c.GHOSTS));
    this.ghost = {
      id: gid, kind: c.GHOSTS[gid], level: 1, bonus: 0, hp: 0, state: "hidden",
      x: this.map.cx, y: this.map.lair.y + this.map.lair.h / 2, path: [], target: null,
      timer: 0, retargetTimer: 0, screamTimer: 0, face: 1, stunUntil: 0,
    };
    this.ghost.hp = this.ghostMaxHp();
    this.event(`🏃 Біжи! ${c.SPAWN_SECONDS} с, щоб забігти в кімнату. Цієї ночі: ${this.ghost.kind.emoji} ${this.ghost.kind.name}`);
  }

  // ----- випадковість -----
  randInt(a, b) { return a + Math.floor(this.rand() * (b - a + 1)); }
  pick(arr) { return arr[Math.floor(this.rand() * arr.length)]; }
  shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(this.rand() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  event(text) {
    this.log.push(text);
    if (this.log.length > 6) this.log.shift();
    this.events.push(text);
  }
  takeEvents() { const e = this.events; this.events = []; return e; }

  // ================= характеристики =================
  sumCells(room, type, key) {
    const B = this.cfg.BUILDINGS[type];
    let s = 0;
    for (const cell of room.cells) if (cell && cell.type === type) s += lvAt(B[key], cell.lvl - 1);
    return s;
  }
  countCells(room, type) { return room.cells.filter(c => c && c.type === type).length; }
  has(room, type) { return this.countCells(room, type) > 0; }
  bedIncome(room) { return lvAt(this.cfg.BED_INCOME, room.bed - 1) * (room.passive.income_mult ?? 1); }
  oreIncome(room) {
    let s = 0;
    for (const cell of room.cells) if (cell && this.cfg.BUILDINGS[cell.type].coins) s += this.cfg.BUILDINGS[cell.type].coins[0];
    return s * (room.passive.ore_mult ?? 1);
  }
  income(room) { return this.bedIncome(room) + this.oreIncome(room); }   // монет/с (ліжко + руди)
  doorMax(room) {
    const shield = this.has(room, "shield") ? 1 + this.cfg.BUILDINGS.shield.door_mult : 1;
    return Math.round(lvAt(this.cfg.DOOR_HP, room.doorLvl - 1) * (room.passive.door_hp_mult ?? 1) * shield);
  }
  doorRegen(room) { return Math.min(this.cfg.TABLE_REGEN_MAX, this.sumCells(room, "table", "regen")); }
  armor(room) { return Math.min(this.cfg.FREEZE_MAX_REDUCE, this.sumCells(room, "freezer", "reduce")); }
  energyIncome(room) { return this.sumCells(room, "solar", "energy") * (room.passive.solar_mult ?? 1); }
  turretDps(room) {
    const g = this.ghost;
    const siren = this.has(room, "siren") && g?.state === "attacking" && g.target === room
      ? 1 + this.cfg.BUILDINGS.siren.boost : 1;
    const chill = g?.kind.ability === "chill" && g.state === "attacking" && g.target === room ? g.kind.chill_mult : 1;
    return this.sumCells(room, "turret", "damage") * (room.passive.turret_mult ?? 1) * siren * chill;
  }
  /** Скільки монет/с дають банкомати, поки турелі стріляють. */
  atmIncome(room) {
    let lv = 0;
    for (const cell of room.cells) if (cell && cell.type === "turret") lv += cell.lvl;
    return lv * this.sumCells(room, "atm", "per_level");
  }
  ghostMaxHp() {
    const c = this.cfg, g = this.ghost;
    return c.GHOST_HP_BASE * (1 + c.GHOST_HP_GROWTH) ** (g.level - 1) * (g.kind.hp_mult ?? 1) *
      this.nightCfg.ghost_hp * (this.perks.ghost_hp_mult ?? 1);
  }
  ghostDamage() {
    const c = this.cfg;
    return c.GHOST_DMG_BASE * (1 + c.GHOST_DMG_GROWTH) ** (this.ghost.level - 1) * this.nightCfg.ghost_dmg;
  }
  ghostSpeed() { return this.cfg.GHOST_SPEED * (this.ghost.kind.speed_mult ?? 1); }

  // ---- ціни: {coins, energy} або null (= максимум) ----
  /** Скільки енергії просить прокачка на рівень lvl (ліжко, двері, турель). */
  levelEnergy(lvl) {
    const c = this.cfg;
    return lvl >= c.ENERGY_LEVEL_FROM ? c.ENERGY_LEVEL_START * 2 ** (lvl - c.ENERGY_LEVEL_FROM) : 0;
  }
  costBed(r) {
    return { coins: lvAt(this.cfg.BED_UPGRADE_COST, r.bed - 1), energy: this.levelEnergy(r.bed + 1) };
  }
  costDoor(r) {
    return { coins: lvAt(this.cfg.DOOR_UPGRADE_COST, r.doorLvl - 1), energy: this.levelEnergy(r.doorLvl + 1) };
  }
  costBuild(r, type) {
    const B = this.cfg.BUILDINGS[type];
    const p = Math.round(B.cost[0] * (1 + this.cfg.BUILD_PRICE_GROWTH * this.countCells(r, type)));
    return B.currency === "energy" ? { coins: 0, energy: p } : { coins: p, energy: 0 };
  }
  costUpgrade(r, i) {
    const cell = r.cells[i];
    if (!cell) return null;
    const B = this.cfg.BUILDINGS[cell.type];
    if (B.cost.length < 2) return null;            // будівля без рівнів (руда, хрест…)
    const p = lvAt(B.cost, cell.lvl);              // рівні без межі: кожен ×2
    const cost = B.currency === "energy" ? { coins: 0, energy: p } : { coins: p, energy: 0 };
    if (cell.type === "turret") cost.energy += this.levelEnergy(cell.lvl + 1);
    return cost;
  }
  canAfford(r, cost) { return !!cost && r.coins >= cost.coins && r.energy >= cost.energy; }
  // старі короткі назви (головна валюта)
  priceBed(r) { return this.costBed(r)?.coins ?? null; }
  priceDoor(r) { return this.costDoor(r)?.coins ?? null; }
  priceBuild(r, type) { const k = this.costBuild(r, type); return k.coins || k.energy; }
  priceUpgrade(r, i) { const k = this.costUpgrade(r, i); return k ? k.coins || k.energy : null; }
  priceRepair(r) {
    const c = this.cfg;
    return Math.max(1, Math.round(c.REPAIR_COST * c.REPAIR_COST_GROWTH ** (r.doorLvl - 1) * (r.passive.repair_cost_mult ?? 1)));
  }
  freeCells(r) {
    const out = [];
    r.cells.forEach((cell, i) => { if (!cell && i !== r.bedCell) out.push(i); });
    return out;
  }

  // ================= дії (спільні для гравця й ботів) =================
  act(room, action, arg) {
    if (this.phase === "over") return new Result(false, "Гра скінчилась");
    if (!room || !room.alive) return new Result(false, "Спершу забіжи в кімнату");
    const c = this.cfg;
    const pay = cost => {
      if (cost == null) return new Result(false, "Вже максимум");
      const lack = [];
      if (room.coins < cost.coins) lack.push(`${cost.coins} 🪙`);
      if (room.energy < cost.energy) lack.push(`${cost.energy} ⚡`);
      if (lack.length) return new Result(false, `Треба ${lack.join(" і ")}`);
      room.coins -= cost.coins;
      room.energy -= cost.energy;
      return null;
    };
    const keepDoorRatio = fn => {         // будівлі міняють макс. HP — HP дверей зсуваємо разом
      const old = this.doorMax(room);
      fn();
      room.doorHp = Math.max(0, Math.min(this.doorMax(room), room.doorHp + this.doorMax(room) - old));
    };
    let err;
    switch (action) {
      case "bed":
        if ((err = pay(this.costBed(room)))) return err;
        room.bed++;
        return new Result(true, `🛏️ Ліжко → рівень ${room.bed}`);
      case "door":
        if ((err = pay(this.costDoor(room)))) return err;
        room.doorLvl++;
        room.doorHp = this.doorMax(room);
        return new Result(true, `🚪 Двері → рівень ${room.doorLvl}`);
      case "repair": {
        const mx = this.doorMax(room);
        if (room.doorHp >= mx) return new Result(false, "Двері цілі");
        if (this.time < room.repairReadyAt)
          return new Result(false, `Ремонт через ${Math.ceil(room.repairReadyAt - this.time)} с`);
        if ((err = pay({ coins: this.priceRepair(room), energy: 0 }))) return err;
        room.doorHp = Math.min(mx, room.doorHp + mx * c.REPAIR_FRACTION);
        room.repairReadyAt = this.time + c.REPAIR_COOLDOWN * (room.passive.repair_cooldown_mult ?? 1);
        return new Result(true, "🔨 Підлатано");
      }
      case "build": {                    // arg = {cell, type}
        const B = c.BUILDINGS[arg?.type];
        const i = arg?.cell;
        if (!B) return new Result(false, "Невідома будівля");
        if (!(i >= 0 && i < room.cells.length) || i === room.bedCell) return new Result(false, "Тут не можна");
        if (room.cells[i]) return new Result(false, "Клітинка зайнята");
        if (B.max != null && this.countCells(room, arg.type) >= B.max)
          return new Result(false, `Більше ${B.max} не можна`);
        const cost = this.costBuild(room, arg.type);
        if ((err = pay(cost))) return err;
        keepDoorRatio(() => { room.cells[i] = { type: arg.type, lvl: 1, spent: cost.coins || cost.energy }; });
        return new Result(true, `${B.emoji} ${B.name} збудовано`);
      }
      case "upgrade": {                  // arg = номер клітинки
        const cell = room.cells[arg];
        if (!cell) return new Result(false, "Тут порожньо");
        const B = c.BUILDINGS[cell.type];
        const cost = this.costUpgrade(room, arg);
        if ((err = pay(cost))) return err;
        keepDoorRatio(() => { cell.lvl++; cell.spent += B.currency === "energy" ? cost.energy : cost.coins; });
        return new Result(true, `${B.emoji} ${B.name} → рівень ${cell.lvl}`);
      }
      case "sell": {                     // arg = номер клітинки
        const cell = room.cells[arg];
        if (!cell) return new Result(false, "Тут порожньо");
        const cur = c.BUILDINGS[cell.type].currency;
        const back = Math.floor(cell.spent * c.SELL_REFUND);
        keepDoorRatio(() => { room.cells[arg] = null; });
        room[cur] += back;
        return new Result(true, `Продано: +${back} ${cur === "energy" ? "⚡" : "🪙"}`);
      }
    }
    return new Result(false, "Невідома дія");
  }
  // короткі кнопки гравця
  upgradeBed() { return this.act(this.playerRoom, "bed"); }
  upgradeDoor() { return this.act(this.playerRoom, "door"); }
  repairDoor() { return this.act(this.playerRoom, "repair"); }
  build(cell, type) { return this.act(this.playerRoom, "build", { cell, type }); }
  upgradeCell(cell) { return this.act(this.playerRoom, "upgrade", cell); }
  sell(cell) { return this.act(this.playerRoom, "sell", cell); }
  quit() { if (this.phase !== "over") { this.result = "quit"; this.finish(); } }

  // ================= рух =================
  /** Куди гравець може ступити: хол, коридор і ВІЛЬНІ кімнати. */
  walkable(p, r) {
    const m = this.map;
    if (inRect(m.hall, p, r) || inRect({ ...m.corridor, y: m.lair.h }, p, r)) return true;
    for (const room of this.rooms) {
      if (room.owner) continue;           // зайнята — двері зачинені
      if (inRect(room.passage, p, r) || inRect(room.entry, p, r)) return true;
    }
    return false;
  }

  /** Гравець задає напрямок (джойстик/клавіші): dx, dy від -1 до 1. */
  setMove(dx, dy) {
    const len = Math.hypot(dx, dy);
    if (len > 1) { dx /= len; dy /= len; }
    this.player.vx = dx;
    this.player.vy = dy;
    if (dx) this.player.face = Math.sign(dx);
  }

  movePlayer(dt) {
    const p = this.player;
    if (p.room || this.phase !== "spawn") return;
    const sx = p.vx * p.speed * dt, sy = p.vy * p.speed * dt;
    if (!sx && !sy) return;
    const here = this.walkable(p, p.r);
    const tryMove = (nx, ny) => {
      if (!here || this.walkable({ x: nx, y: ny }, p.r)) { p.x = nx; p.y = ny; return true; }
      return false;
    };
    if (!tryMove(p.x + sx, p.y + sy)) {
      if (!tryMove(p.x + sx, p.y) && sx) {
        // «магніт» дверей: біжиш у стіну поруч із вільними дверима — підтягує до прорізу
        const door = this.rooms.find(r => !r.owner && Math.abs(r.door.x - p.x) < 60 &&
          Math.sign(r.door.x - p.x) === Math.sign(sx) && Math.abs(r.door.y - p.y) < this.cfg.DOOR_W);
        if (door) {
          const dy = door.door.y - p.y;
          tryMove(p.x, p.y + Math.sign(dy) * Math.min(Math.abs(dy), Math.abs(sx)));
        } else tryMove(p.x, p.y + sy);
      }
    }
    // забіг усередину вільної кімнати?
    for (const room of this.rooms) {
      if (!room.owner && inRect(room.entry, p)) {
        this.occupy(room, p);
        break;
      }
    }
  }

  occupy(room, who) {
    const c = this.cfg;
    room.owner = who;
    room.alive = true;
    who.room = room;
    const bed = room.cellRects[room.bedCell];
    who.x = bed.cx;                       // лягає на ліжко
    who.y = bed.cy;
    if (who.kind === "player") {
      room.passive = { ...this.perks };
      room.coins = c.START_COINS + (room.passive.start_coins ?? 0);
      room.energy = room.passive.start_energy ?? 0;
      this.playerRoom = room;
      this.event("🚪 Ти сховався! Тицяй на клітинки, ліжко чи двері");
    } else {
      room.coins = c.START_COINS;
      // якщо гравець стояв у прорізі цих дверей — виштовхуємо в коридор
      const p = this.player;
      if (!p.room && inRect(room.passage, p)) { p.x = room.doorFront.x; p.y = room.doorFront.y; }
      this.event(`${who.name} сховався(лась)`);
    }
    room.doorHp = this.doorMax(room);
  }

  botPathTo(bot, room) {
    const m = this.map;
    const path = [];
    if (bot.y > m.hall.y - 10) path.push({ x: m.cx, y: m.hall.y - 20 });   // з холу в коридор
    path.push({ x: m.cx, y: room.door.y }, room.doorInside);
    bot.target = room;
    bot.path = path;
  }

  moveAlong(e, speed, dt) {
    let step = speed * dt;
    while (step > 0 && e.path.length) {
      const wp = e.path[0];
      const d = dist(e, wp);
      if (Math.abs(wp.x - e.x) > 1) e.face = Math.sign(wp.x - e.x);
      if (d <= step) { e.x = wp.x; e.y = wp.y; step -= d; e.path.shift(); }
      else { e.x += ((wp.x - e.x) / d) * step; e.y += ((wp.y - e.y) / d) * step; step = 0; }
    }
    return e.path.length === 0;
  }

  moveBots(dt) {
    for (const b of this.bots) {
      if (b.room || b.dead) continue;
      if (b.delay > 0) { b.delay -= dt; continue; }
      if (!b.target || b.target.owner) {
        // ціль зайняли — шукаємо найближчу вільну, на яку ще ніхто з ботів не біжить
        const taken = new Set(this.bots.filter(o => o !== b && !o.room && o.target).map(o => o.target));
        const free = this.rooms.filter(r => !r.owner && !taken.has(r));
        const pool = free.length ? free : this.rooms.filter(r => !r.owner);
        if (!pool.length) continue;
        pool.sort((a, z) => dist(b, a.door) - dist(b, z.door));
        this.botPathTo(b, b.target ? pool[0] : this.pick(pool));
      }
      if (this.moveAlong(b, b.speed, dt) && b.target && !b.target.owner) this.occupy(b.target, b);
    }
  }

  // ================= головний крок =================
  update(dt) {
    // великі dt (вкладка була згорнута) ріжемо на шматочки — фізика не «стрибає»
    while (dt > 0 && this.phase !== "over") {
      const s = Math.min(dt, 0.05);
      this.step(s);
      dt -= s;
    }
  }

  step(dt) {
    const c = this.cfg;
    this.time += dt;
    this.movePlayer(dt);
    this.moveBots(dt);
    this.economy(dt);

    if (this.phase === "spawn") {
      this.spawnLeft -= dt;
      const allIn = this.player.room && this.bots.every(b => b.room);
      if (allIn) this.spawnLeft = Math.min(this.spawnLeft, c.SPAWN_ALL_IN_SECONDS);
      if (this.spawnLeft <= 0) this.startNight();
      return;
    }

    this.night += dt;
    this.ghostLevelUp();
    this.ghostStep(dt);
    if (this.phase !== "night") return;
    for (const r of this.rooms) if (r.alive && r.owner.kind === "bot") this.botTurn(r, r.owner);
    if (this.autopilot && this.playerRoom?.alive) this.botTurn(this.playerRoom, this.autopilot);

    if (this.mode === "survival" && this.night >= this.nightCfg.seconds) {
      this.result = "win";
      this.event("🌅 Світанок! Привид розчинився.");
      this.finish();
    }
  }

  startNight() {
    this.phase = "night";
    this.spawnLeft = 0;
    if (!this.player.room) {
      this.result = "lose";
      this.reason = "Не вдалося сховатися вчасно";
      this.event("☠️ Привид знайшов тебе в коридорі…");
      this.finish();
      return;
    }
    for (const b of this.bots) if (!b.room) b.dead = true;
    const g = this.ghost;
    g.hp = this.ghostMaxHp();
    this.event(`${g.kind.emoji} ${g.kind.name} вилетів з лігва!`);
    this.chooseTarget();
  }

  economy(dt) {
    for (const r of this.rooms) {
      if (!r.alive) continue;
      r.coins += this.income(r) * dt;
      r.energy += this.energyIncome(r) * dt;
      if (r.domeUntil > this.time) r.hitFlash = 0;
      // двері потроху лагодяться самі, поки по них не б'ють (+ ремонтний стіл — завжди)
      const g = this.ghost;
      const underAttack = g.state === "attacking" && g.target === r;
      const idle = !underAttack && this.time - (r.lastHitAt ?? -1e9) >= this.cfg.DOOR_IDLE_DELAY ? this.cfg.DOOR_IDLE_REGEN : 0;
      const regen = this.doorRegen(r) + idle;
      if (regen && r.doorHp < this.doorMax(r)) r.doorHp = Math.min(this.doorMax(r), r.doorHp + this.doorMax(r) * regen * dt);
      if (r.hitFlash > 0) r.hitFlash -= dt;
    }
  }

  // ================= привид =================
  ghostLevelUp() {
    const g = this.ghost;
    if (g.state === "dead") return;
    const lvl = 1 + Math.floor(this.night / this.cfg.GHOST_LEVEL_SECONDS) + g.bonus;
    if (lvl > g.level) {
      const ratio = g.hp / this.ghostMaxHp();
      g.level = lvl;
      g.hp = ratio * this.ghostMaxHp();
      this.event(`⬆️ Привид сильнішає: рівень ${g.level}`);
    }
  }

  threat(room) { return room.doorHp / (1 - this.armor(room)) + this.turretDps(room) * 8; }

  chooseTarget() {
    const g = this.ghost;
    const alive = this.rooms.filter(r => r.alive);
    if (!alive.length) { g.state = "idle"; g.target = null; return; }
    const w = alive.map(r => (r === this.playerRoom ? this.cfg.GHOST_PLAYER_BIAS : 1) / (this.threat(r) + 30) ** this.cfg.GHOST_TARGET_POWER);
    let x = this.rand() * w.reduce((a, b) => a + b, 0);
    let room = alive[alive.length - 1];
    for (let i = 0; i < alive.length; i++) { x -= w[i]; if (x <= 0) { room = alive[i]; break; } }
    g.target = room;
    g.state = "moving";
    g.path = [{ x: this.map.cx, y: g.y }, { x: this.map.cx, y: room.doorFront.y }, room.doorFront];
    g.retargetTimer = this.cfg.GHOST_RETARGET_SECONDS * (g.kind.retarget_mult ?? 1);
    this.event(room === this.playerRoom ? "👣 Привид летить ДО ТЕБЕ!" : `👣 Привид летить до дверей: ${room.owner.name}`);
  }

  turretsShoot(dt) {
    const g = this.ghost;
    for (const r of this.rooms) {
      r.firing = false;
      if (!r.alive || this.time < r.silencedUntil) continue;
      const dps = this.turretDps(r);
      // стріляють лише по привиду, що прийшов саме до цих дверей (а не пролітає повз)
      if (dps > 0 && g.target === r && dist(g, r.doorFront) <= this.cfg.TURRET_RANGE) {
        g.hp -= dps * dt;
        r.coins += this.atmIncome(r) * dt;     // банкомат платить, поки турелі стріляють
        r.firing = true;
      }
    }
  }

  ghostStep(dt) {
    const g = this.ghost, c = this.cfg;
    if (g.state === "dead") {
      g.timer -= dt;
      if (g.timer <= 0) {
        g.hp = this.ghostMaxHp();
        g.x = this.map.cx; g.y = this.map.lair.y + this.map.lair.h / 2;
        g.state = "idle";
        this.event(`💀 Привид повернувся — рівень ${g.level}!`);
        this.chooseTarget();
      }
      return;
    }
    if (g.state === "idle") { this.chooseTarget(); return; }
    if (g.state === "healing") {
      const mx = this.ghostMaxHp();
      g.hp = Math.min(mx, g.hp + mx * c.GHOST_HEAL_PER_SEC * dt);
      if (g.hp >= mx) this.chooseTarget();
      return;
    }

    // привид у коридорі — турелі стріляють
    this.turretsShoot(dt);
    if (this.checkGhostDead()) return;

    if (g.state === "retreat") {
      if (this.moveAlong(g, this.ghostSpeed(), dt)) g.state = "healing";
      return;
    }

    const room = g.target;
    if (!room || !room.alive) { this.chooseTarget(); return; }

    if (g.state === "moving") {
      if (this.moveAlong(g, this.ghostSpeed(), dt)) {
        g.state = "attacking";
        g.screamTimer = g.kind.scream_every ?? 0;
        this.event(room === this.playerRoom ? "💥 Привид ламає ТВОЇ двері!" : `💥 Привид ламає двері: ${room.owner.name}`);
        const T = c.BUILDINGS.trap;
        if (this.has(room, "trap") && this.time >= room.trapReadyAt) {   // капкан клацає
          room.trapReadyAt = this.time + T.every;
          g.hp -= this.ghostMaxHp() * T.frac;
          if (room === this.playerRoom) this.event(`🪤 Клац! Капкан забрав у привида ${Math.round(T.frac * 100)}% HP`);
          if (this.checkGhostDead()) return;
        }
      }
      return;
    }

    // ---- attacking ----
    const B = c.BUILDINGS;
    if (this.has(room, "cross") && this.time >= room.crossReadyAt) {     // хрест оглушає
      room.crossReadyAt = this.time + B.cross.every;
      g.stunUntil = this.time + B.cross.stun;
      this.event(`✝️ Хрест оглушив привида на ${B.cross.stun} с!`);
    }
    if (this.has(room, "dome") && this.time >= room.domeReadyAt) {       // купол
      room.domeReadyAt = this.time + B.dome.every;
      room.domeUntil = this.time + B.dome.duration;
      if (room === this.playerRoom) this.event(`🔮 Купол! Двері ${B.dome.duration} с невразливі`);
    }
    if (this.time < g.stunUntil) return;                                  // оглушений — не б'є
    if (g.kind.ability === "scream") {
      g.screamTimer -= dt;
      if (g.screamTimer <= 0) {
        g.screamTimer = g.kind.scream_every;
        room.silencedUntil = this.time + g.kind.scream_silence;
        this.event(`😱 Крик! Турелі ${room === this.playerRoom ? "твої" : room.owner.name} мовчать ${g.kind.scream_silence} с`);
      }
    }
    const dmg = this.time < room.domeUntil ? 0 : this.ghostDamage() * (1 - this.armor(room)) * dt;
    room.doorHp -= dmg;
    if (dmg) { room.hitFlash = 0.15; room.lastHitAt = this.time; }
    if (this.has(room, "mirror")) g.hp -= dmg * B.mirror.reflect;       // дзеркало повертає шкоду
    if (this.checkGhostDead()) return;
    if (g.kind.ability === "vampire") g.hp = Math.min(this.ghostMaxHp(), g.hp + dmg * g.kind.lifesteal);

    if (room.doorHp <= 0) { this.doorBroken(room); return; }

    if (g.hp < this.ghostMaxHp() * c.GHOST_RETREAT_AT) {
      g.state = "retreat";
      g.target = null;
      g.path = [{ x: this.map.cx, y: g.y }, { x: this.map.cx, y: this.map.lair.y + this.map.lair.h / 2 }];
      this.event("🩸 Привид поранений і тікає в лігво");
      return;
    }

    g.retargetTimer -= dt;
    if (g.retargetTimer <= 0) {
      g.retargetTimer = c.GHOST_RETARGET_SECONDS * (g.kind.retarget_mult ?? 1);
      if (this.rand() < c.GHOST_RETARGET_CHANCE) {
        const others = this.rooms.filter(r => r.alive && r !== room);
        if (others.length) {
          const weakest = others.reduce((a, b) => (this.threat(a) <= this.threat(b) ? a : b));
          if (this.threat(weakest) < 0.5 * this.threat(room)) {
            this.event("🤔 Привид передумав — шукає слабші двері");
            this.chooseTarget();
          }
        }
      }
    }
  }

  checkGhostDead() {
    const g = this.ghost;
    if (g.hp > 0) return false;
    this.kills++;
    if (this.mode === "survival") {
      this.event("✨ Привида знищено! Вежа врятована!");
      this.result = "win";
      this.finish();
    } else {
      g.state = "dead";
      g.timer = this.cfg.GHOST_RESPAWN_SECONDS;
      g.target = null;
      g.path = [];
      g.bonus += this.cfg.GHOST_RESPAWN_LEVELS;
      this.event(`✨ Привида розвіяно! Повернеться за ${g.timer} с — сильнішим`);
    }
    return true;
  }

  doorBroken(room) {
    room.doorHp = 0;
    room.alive = false;
    room.owner.dead = true;
    if (room === this.playerRoom) {
      this.result = "lose";
      this.reason = "Двері впали";
      this.event("☠️ Двері впали… Привид дістав тебе.");
      this.finish();
    } else {
      this.event(`☠️ ${room.owner.name} не вижив(ла)…`);
      this.chooseTarget();
    }
  }

  // ================= боти =================
  botTurn(room, bot) {
    const g = this.ghost, c = this.cfg;
    if (g.state === "attacking" && g.target === room && room.doorHp < this.doorMax(room) * c.BOT_REPAIR_BELOW) {
      if (this.act(room, "repair").ok) return;
    }
    // енергія — окремий гаманець: купуємо по своєму списку, щойно вистачає
    bot.estep ??= 0;
    if (this.has(room, "solar")) {
      const plan = this.botPlan(room, c.BOT_ENERGY_ORDER[bot.estep % c.BOT_ENERGY_ORDER.length]);
      if (!plan) bot.estep++;
      else if (this.canAfford(room, plan.cost)) { this.act(room, plan.action, plan.arg); bot.estep++; }
    }
    const want = bot.order[bot.step % bot.order.length];
    let plan;
    if (want === "bed") plan = { action: "bed", cost: this.costBed(room) };
    else if (want === "door") plan = { action: "door", cost: this.costDoor(room) };
    else plan = this.botPlan(room, want);
    if (!plan || !plan.cost) { bot.step++; return; }
    if (plan.cost.energy > 0 && !this.has(room, "solar")) { bot.step++; return; }   // енергії не буде
    if (this.canAfford(room, plan.cost)) { this.act(room, plan.action, plan.arg); bot.step++; }
  }

  /** Будувати нову будівлю (на вільній клітинці біля дверей) чи прокачати найслабшу таку ж. */
  botPlan(room, type) {
    const B = this.cfg.BUILDINGS[type];
    const free = this.freeCells(room);
    const count = this.countCells(room, type);
    const cap = B.max ?? (type === "solar" ? 2 : 3);
    if (free.length && count < cap) return { action: "build", arg: { cell: free[0], type }, cost: this.costBuild(room, type) };
    let best = -1;
    room.cells.forEach((cell, i) => {
      if (cell && cell.type === type && this.costUpgrade(room, i) &&
          (best < 0 || cell.lvl < room.cells[best].lvl)) best = i;
    });
    return best < 0 ? null : { action: "upgrade", arg: best, cost: this.costUpgrade(room, best) };
  }

  // ================= кінець =================
  finish() {
    // кристали за «Виживання» рахує meta.js (перше чи повторне проходження ночі);
    // тут — лише «Нескінченний»: 1 💎 за хвилину + за кожного розвіяного привида
    const c = this.cfg;
    this.phase = "over";
    this.crystals = this.mode === "endless"
      ? Math.floor(this.night / c.ENDLESS_SECONDS_PER_CRYSTAL) + this.kills * c.ENDLESS_CRYSTALS_PER_KILL : 0;
  }

  score() { return Math.floor(this.night) + this.ghost.level * 30 + this.kills * 200; }
  botsAlive() { return this.rooms.filter(r => r.alive && r.owner.kind === "bot").length; }
}
