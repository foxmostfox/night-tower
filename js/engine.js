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

export class Result {
  constructor(ok, msg) { this.ok = ok; this.msg = msg; }
}

// ---------- мапа ----------
// shapes — форма кожної пари кімнат [стовпчики, ряди]. Ліва кімната пари — дзеркало правої.
export function buildMap(shapes, cfg, names) {
  const c = cfg;
  const maxCols = Math.max(...c.ROOM_SHAPES.map(s => s[0]));
  const slotW = maxCols * c.CELL + c.ROOM_PAD + c.ROOM_DOOR_SIDE + 12;       // місце під кімнату з кожного боку
  const W = slotW * 2 + c.CORRIDOR_W;
  const cx = slotW + c.CORRIDOR_W / 2;
  const rooms = [];
  let y = c.LAIR_H;
  shapes.forEach(([cols, rows], pair) => {
    const roomW = cols * c.CELL + c.ROOM_PAD + c.ROOM_DOOR_SIDE + 12;
    const roomH = rows * c.CELL + c.ROOM_HEAD + c.ROOM_PAD + 12;
    for (const isLeft of [true, false]) {
      const idx = rooms.length;
      const wallX = isLeft ? slotW : slotW + c.CORRIDOR_W;     // стіна з дверима (до коридору)
      const x = isLeft ? wallX - roomW : wallX;
      const dir = isLeft ? -1 : 1;                             // куди «всередину» кімнати від стіни
      const rect = { x: x + 6, y: y + 6, w: roomW - 12, h: roomH - 12 };
      const gx = isLeft ? rect.x + rect.w - c.ROOM_DOOR_SIDE - cols * c.CELL : rect.x + c.ROOM_DOOR_SIDE;
      const gy = rect.y + c.ROOM_HEAD;
      const dy = gy + (rows * c.CELL) / 2;
      // клітинки: номер = ряд × cols + стовпчик; стовпчик 0 — біля дверей
      const cells = [];
      for (let r = 0; r < rows; r++) {
        for (let col = 0; col < cols; col++) {
          const screenCol = isLeft ? cols - 1 - col : col;
          const cell = { x: gx + screenCol * c.CELL, y: gy + r * c.CELL, w: c.CELL, h: c.CELL };
          cell.cx = cell.x + c.CELL / 2;
          cell.cy = cell.y + c.CELL / 2;
          cells.push(cell);
        }
      }
      const bedCell = Math.floor(rows / 2) * cols + cols - 1;  // посередині, найдалі від дверей
      rooms.push({
        idx, pair, name: names[idx], side: isLeft ? "L" : "R", cols, rows,
        rect, cellRects: cells, bedCell,
        door: { x: wallX, y: dy },
        doorFront: { x: wallX - dir * 30, y: dy },  // де стоїть привид (у коридорі)
        doorInside: { x: wallX + dir * 40, y: dy },
        center: { x: x + roomW / 2, y: dy },
        passage: { x: wallX - 50, y: dy - c.DOOR_W / 2, w: 100, h: c.DOOR_W },
      });
    }
    y += roomH + c.ROOM_GAP;
  });
  const hallY = y;
  const H = hallY + c.HALL_H;
  const corridor = { x: slotW, y: 0, w: c.CORRIDOR_W, h: hallY + 60 };
  const hall = { x: 0, y: hallY, w: W, h: c.HALL_H };
  const lair = { x: slotW - 30, y: 0, w: c.CORRIDOR_W + 60, h: c.LAIR_H - 10 };
  return { W, H, cx, corridor, hall, lair, rooms };
}

// ---------- гра ----------
export class Game {
  constructor({ mode = "survival", runner = "myshko", ghost = null, seed = Date.now(), cfg = DEFAULT } = {}) {
    const c = (this.cfg = cfg);
    if (!["survival", "endless"].includes(mode)) throw new Error("mode: survival або endless");
    this.mode = mode;
    this.runnerId = runner;
    this.runner = c.RUNNERS[runner];
    this.rand = makeRng(seed);

    const pairs = this.randInt(c.ROOM_PAIRS_MIN, c.ROOM_PAIRS_MAX);
    const shapes = this.shuffle([...c.ROOM_SHAPES]).slice(0, pairs);   // кожна пара — своя форма
    const n = pairs * 2;
    const names = this.shuffle([...c.ROOM_NAMES]).slice(0, n);
    this.map = buildMap(shapes, c, names);
    this.rooms = this.map.rooms.map(m => ({
      ...m, owner: null, alive: false, coins: 0, energy: 0, bed: 1, doorLvl: 1, doorHp: c.DOOR_HP[0],
      cells: new Array(m.cols * m.rows).fill(null),   // null або {type, lvl, spent}
      repairReadyAt: 0, silencedUntil: 0, passive: {}, firing: false, hitFlash: 0,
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
    const passive = this.runner.passive;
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
      timer: 0, retargetTimer: 0, screamTimer: 0, face: 1,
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
    for (const cell of room.cells) if (cell && cell.type === type) s += B[key][cell.lvl - 1];
    return s;
  }
  countCells(room, type) { return room.cells.filter(c => c && c.type === type).length; }
  income(room) { return this.cfg.BED_INCOME[room.bed - 1] * (room.passive.income_mult ?? 1); }
  doorMax(room) { return Math.round(this.cfg.DOOR_HP[room.doorLvl - 1] * (room.passive.door_hp_mult ?? 1)); }
  doorRegen(room) { return this.sumCells(room, "table", "regen"); }
  armor(room) { return Math.min(this.cfg.FREEZE_MAX_REDUCE, this.sumCells(room, "freezer", "reduce")); }
  energyIncome(room) { return this.sumCells(room, "solar", "energy"); }
  turretDps(room) { return this.sumCells(room, "turret", "damage") * (room.passive.turret_mult ?? 1); }
  /** Скільки монет/с дають банкомати, поки турелі стріляють. */
  atmIncome(room) {
    let lv = 0;
    for (const cell of room.cells) if (cell && cell.type === "turret") lv += cell.lvl;
    return lv * this.sumCells(room, "atm", "per_level");
  }
  ghostMaxHp() {
    const c = this.cfg, g = this.ghost;
    return c.GHOST_HP_BASE * (1 + c.GHOST_HP_GROWTH) ** (g.level - 1) * (g.kind.hp_mult ?? 1);
  }
  ghostDamage() {
    const c = this.cfg;
    return c.GHOST_DMG_BASE * (1 + c.GHOST_DMG_GROWTH) ** (this.ghost.level - 1);
  }
  ghostSpeed() { return this.cfg.GHOST_SPEED * (this.ghost.kind.speed_mult ?? 1); }

  // ---- ціни (null = максимум або неможливо) ----
  priceBed(r) { return this.cfg.BED_UPGRADE_COST[r.bed - 1] ?? null; }
  priceDoor(r) { return this.cfg.DOOR_UPGRADE_COST[r.doorLvl - 1] ?? null; }
  priceRepair(r) {
    const c = this.cfg;
    return Math.max(1, Math.round(c.REPAIR_COST * c.REPAIR_COST_GROWTH ** (r.doorLvl - 1) * (r.passive.repair_cost_mult ?? 1)));
  }
  priceBuild(r, type) {
    const B = this.cfg.BUILDINGS[type];
    return Math.round(B.cost[0] * (1 + this.cfg.BUILD_PRICE_GROWTH * this.countCells(r, type)));
  }
  priceUpgrade(r, i) {
    const cell = r.cells[i];
    if (!cell) return null;
    return this.cfg.BUILDINGS[cell.type].cost[cell.lvl] ?? null;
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
    const pay = (price, cur = "coins") => {
      if (price == null) return new Result(false, "Вже максимум");
      if (room[cur] < price) return new Result(false, `Треба ${price} ${cur === "energy" ? "⚡" : "🪙"}`);
      room[cur] -= price;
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
        if ((err = pay(this.priceBed(room)))) return err;
        room.bed++;
        return new Result(true, `🛏️ Ліжко → рівень ${room.bed}`);
      case "door":
        if ((err = pay(this.priceDoor(room)))) return err;
        room.doorLvl++;
        room.doorHp = this.doorMax(room);
        return new Result(true, `🚪 Двері → рівень ${room.doorLvl}`);
      case "repair": {
        const mx = this.doorMax(room);
        if (room.doorHp >= mx) return new Result(false, "Двері цілі");
        if (this.time < room.repairReadyAt)
          return new Result(false, `Ремонт через ${Math.ceil(room.repairReadyAt - this.time)} с`);
        if ((err = pay(this.priceRepair(room)))) return err;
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
        const price = this.priceBuild(room, arg.type);
        if ((err = pay(price, B.currency))) return err;
        keepDoorRatio(() => { room.cells[i] = { type: arg.type, lvl: 1, spent: price }; });
        return new Result(true, `${B.emoji} ${B.name} збудовано`);
      }
      case "upgrade": {                  // arg = номер клітинки
        const cell = room.cells[arg];
        if (!cell) return new Result(false, "Тут порожньо");
        const B = c.BUILDINGS[cell.type];
        const price = this.priceUpgrade(room, arg);
        if ((err = pay(price, B.currency))) return err;
        keepDoorRatio(() => { cell.lvl++; cell.spent += price; });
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
      if (inRect(room.passage, p, r) || inRect(room.rect, p, r)) return true;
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
      if (!room.owner && inRect(room.rect, p, p.r)) {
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
      room.passive = { ...this.runner.passive };
      room.coins = c.START_COINS + (room.passive.start_coins ?? 0);
      this.playerRoom = room;
      this.event(`🚪 Ти в кімнаті «${room.name}». Тицяй на клітинки, щоб будувати!`);
    } else {
      room.coins = c.START_COINS;
      // якщо гравець стояв у прорізі цих дверей — виштовхуємо в коридор
      const p = this.player;
      if (!p.room && inRect(room.passage, p)) { p.x = room.doorFront.x; p.y = room.doorFront.y; }
      this.event(`${who.name} зайняв(ла) «${room.name}»`);
    }
    room.doorHp = this.doorMax(room);
  }

  botPathTo(bot, room) {
    const m = this.map;
    const path = [];
    if (bot.y > m.hall.y - 10) path.push({ x: m.cx, y: m.hall.y - 20 });   // з холу в коридор
    path.push({ x: m.cx, y: room.door.y }, room.doorInside, room.center);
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

    if (this.mode === "survival" && this.night >= c.SURVIVAL_SECONDS) {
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
      const regen = this.doorRegen(r);
      if (regen) r.doorHp = Math.min(this.doorMax(r), r.doorHp + this.doorMax(r) * regen * dt);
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
    const w = alive.map(r => 1 / (this.threat(r) + 30) ** 2);
    let x = this.rand() * w.reduce((a, b) => a + b, 0);
    let room = alive[alive.length - 1];
    for (let i = 0; i < alive.length; i++) { x -= w[i]; if (x <= 0) { room = alive[i]; break; } }
    g.target = room;
    g.state = "moving";
    g.path = [{ x: this.map.cx, y: g.y }, { x: this.map.cx, y: room.doorFront.y }, room.doorFront];
    g.retargetTimer = this.cfg.GHOST_RETARGET_SECONDS * (g.kind.retarget_mult ?? 1);
    this.event(room === this.playerRoom ? "👣 Привид летить ДО ТЕБЕ!" : `👣 Привид летить до «${room.name}»`);
  }

  turretsShoot(dt) {
    const g = this.ghost;
    for (const r of this.rooms) {
      r.firing = false;
      if (!r.alive || this.time < r.silencedUntil) continue;
      const dps = this.turretDps(r);
      if (dps > 0 && dist(g, r.doorFront) <= this.cfg.TURRET_RANGE) {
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
        this.event(room === this.playerRoom ? "💥 Привид ламає ТВОЇ двері!" : `💥 Привид ламає двері «${room.name}»`);
      }
      return;
    }

    // ---- attacking ----
    if (g.kind.ability === "scream") {
      g.screamTimer -= dt;
      if (g.screamTimer <= 0) {
        g.screamTimer = g.kind.scream_every;
        room.silencedUntil = this.time + g.kind.scream_silence;
        this.event(`😱 Крик! Турелі «${room.name}» мовчать ${g.kind.scream_silence} с`);
      }
    }
    const dmg = this.ghostDamage() * (1 - this.armor(room)) * dt;
    room.doorHp -= dmg;
    room.hitFlash = 0.15;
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
      this.event(`☠️ ${room.owner.name} («${room.name}») не вижив(ла)…`);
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
    const ewant = c.BOT_ENERGY_ORDER[bot.estep % c.BOT_ENERGY_ORDER.length];
    if (this.countCells(room, "solar")) {
      const plan = this.botPlan(room, ewant);
      if (!plan) bot.estep++;
      else if (room.energy >= plan.price) { this.act(room, plan.action, plan.arg); bot.estep++; }
    }
    const want = bot.order[bot.step % bot.order.length];
    let plan;
    if (want === "bed") plan = { action: "bed", price: this.priceBed(room) };
    else if (want === "door") plan = { action: "door", price: this.priceDoor(room) };
    else plan = this.botPlan(room, want);
    if (!plan || plan.price == null) { bot.step++; return; }
    if (room.coins >= plan.price) { this.act(room, plan.action, plan.arg); bot.step++; }
  }

  /** Будувати нову будівлю (на вільній клітинці біля дверей) чи прокачати найслабшу таку ж. */
  botPlan(room, type) {
    const B = this.cfg.BUILDINGS[type];
    const free = this.freeCells(room);
    const count = this.countCells(room, type);
    const cap = B.max ?? (type === "solar" ? 2 : 3);
    if (free.length && count < cap) return { action: "build", arg: { cell: free[0], type }, price: this.priceBuild(room, type) };
    let best = -1;
    room.cells.forEach((cell, i) => {
      if (cell && cell.type === type && this.priceUpgrade(room, i) != null &&
          (best < 0 || cell.lvl < room.cells[best].lvl)) best = i;
    });
    return best < 0 ? null : { action: "upgrade", arg: best, price: this.priceUpgrade(room, best) };
  }

  // ================= кінець =================
  finish() {
    const c = this.cfg;
    this.phase = "over";
    let s = Math.floor(this.night / c.CRYSTALS_PER_SECONDS);
    if (this.night > 0) s += this.ghost.level * c.CRYSTALS_PER_GHOST_LEVEL;
    s += this.kills * c.CRYSTALS_PER_KILL;
    if (this.result === "win") s += c.CRYSTALS_WIN_BONUS;
    this.crystals = s;
  }

  score() { return Math.floor(this.night) + this.ghost.level * 30 + this.kills * 200; }
  botsAlive() { return this.rooms.filter(r => r.alive && r.owner.kind === "bot").length; }
}
