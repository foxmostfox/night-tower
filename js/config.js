// ============================================================
//  «Нічна вежа» — УСІ ЧИСЛА ГРИ ТУТ.
//  Час — у секундах, гроші — у монетах 🪙, відстані — в «одиницях» мапи.
//  Після змін перевір:  ./test.sh
// ============================================================

// x2(старт, скільки) — ціни, де кожна наступна рівно вдвічі більша: x2(10, 4) = [10, 20, 40, 80]
const x2 = (start, n) => Array.from({ length: n }, (_, i) => start * 2 ** i);

export const CONFIG = {
  // ---------- Загальне ----------
  SPAWN_SECONDS: 30,        // скільки часу бігати холом і обирати кімнату
  SPAWN_ALL_IN_SECONDS: 3,  // якщо всі вже сховались — відлік скорочується до цього
  // тривалість кожної ночі — у NIGHTS нижче
  START_COINS: 30,

  ROOMS_MIN: 6,
  ROOMS_MAX: 8,
  EMPTY_ROOMS_MIN: 1,       // скільки кімнат лишаються нічиїми після спавну
  EMPTY_ROOMS_MAX: 2,

  // ---------- Мапа (вертикальна, під телефон) ----------
  // Ліва й права сторони — різні (карта НЕ дзеркальна), а кожна кімната — симетрична фігура.
  CELL: 40,                 // розмір однієї клітинки бази
  // Форми кімнат: # — клітинка, . — стіна. Двері — ЗЛІВА від середнього ряду
  // (для кімнат на лівому боці гра сама віддзеркалює). Ліжко — справа в середньому ряду.
  ROOM_MASKS: {
    iks: [                  // «Ікс» — 27 клітинок
      "##.##",
      "##.##",
      ".###.",
      "#####",
      ".###.",
      "##.##",
      "##.##"],
    khrest: [               // «Хрест» — 27
      ".###.",
      ".###.",
      "#####",
      "#####",
      "#####",
      ".###.",
      ".###."],
    romb: [                 // «Ромб» — 23
      "..#..",
      ".###.",
      "#####",
      "#####",
      "#####",
      ".###.",
      "..#.."],
    kiltse: [               // «Кільце» — 21
      "#####",
      "##.##",
      "#...#",
      "##.##",
      "#####"],
    molot: [                // «Молот» — 20
      ".###",
      ".###",
      "..##",
      "####",
      "..##",
      ".###",
      ".###"],
  },
  ROOM_PAD: 10,             // відступ від стіни до клітинок
  ROOM_DOOR_SIDE: 30,       // вільна смуга біля дверей (там смужка HP)
  ROOM_GAP: 16,             // товщина стіни між кімнатами
  CORRIDOR_W: 150,          // ширина коридору між кімнатами
  LAIR_H: 170,              // лігво привида вгорі
  HALL_H: 240,              // хол-спавн унизу
  DOOR_W: 74,               // ширина дверного прорізу
  TILE: 32,                 // розмір плитки текстури на мапі

  // ---------- Рух ----------
  PLAYER_SPEED: 230,
  PLAYER_RADIUS: 14,
  BOT_SPEED_MIN: 120,       // боти трохи повільніші — у тебе є шанс обігнати
  BOT_SPEED_MAX: 175,
  BOT_START_DELAY_MIN: 1,   // боти «думають» перед тим, як бігти
  BOT_START_DELAY_MAX: 7,

  // ---------- Енергія за високі рівні ----------
  // Прокачка ліжка, дверей і турелі на 6-й рівень і вище просить ще й енергію:
  // 6 рівень — 16 ⚡, 7 — 32 ⚡, 8 — 64 ⚡ … (щоразу вдвічі більше)
  ENERGY_LEVEL_FROM: 6,
  ENERGY_LEVEL_START: 16,

  // ---------- Ліжко (дохід) ----------
  // кожна прокачка — рівно вдвічі більше монет
  BED_INCOME: [1, 2, 4, 8, 16, 32, 64, 128],             // монет/с на рівнях 1..8
  BED_UPGRADE_COST: x2(20, 7),        // 20, 40, 80 … 1280

  // ---------- Двері ----------
  DOOR_HP: [300, 500, 800, 1300, 2100, 3400, 5500, 9000],
  DOOR_UPGRADE_COST: x2(40, 7),       // 40, 80, 160 … 2560; прокачка = ще й повний ремонт
  REPAIR_COST: 10,          // ціна ремонту на 1 рівні дверей…
  REPAIR_COST_GROWTH: 2,    // …і вдвічі більше за кожен наступний рівень дверей
  REPAIR_FRACTION: 0.12,    // ремонт лікує 12% макс. HP
  REPAIR_COOLDOWN: 5,
  DOOR_IDLE_REGEN: 0.01,    // коли привид НЕ б'є двері — вони самі лагодяться на 1% макс. HP/с…
  DOOR_IDLE_DELAY: 3,       // …через 3 с після останнього удару

  // ---------- Будівлі на клітинках ----------
  // tab — розділ меню. currency: "coins" 🪙 або "energy" ⚡ — чим платити.
  // cost[рівень-1] — ціна побудови (рівень 1) і кожної прокачки: кожна рівно вдвічі дорожча.
  // max — скільки таких можна поставити в одну кімнату (null = скільки влізе).
  BUILD_PRICE_GROWTH: 0,    // 0 = кожна нова будівля коштує стільки ж, скільки перша
  SELL_REFUND: 0.5,         // продаж повертає 50% витраченого
  TABS: [
    { id: "defense", name: "🗼 Захист" },
    { id: "ores",    name: "⛏️ Руди" },
    { id: "fun",     name: "🎉 Приколюхи" },
    { id: "premium", name: "💎 Дорогі" },
  ],
  BUILDINGS: {
    // ---- розділ 1: захист ----
    turret:  { tab: "defense", name: "Турель", emoji: "🗼", currency: "coins", max: 5,
               desc: "Стріляє в привида біля твоїх дверей",
               cost: x2(10, 8),                                     // 10, 20, 40 … 1280
               damage: [8, 14, 25, 45, 80, 140, 250, 450] },                     // шкода/с
    solar:   { tab: "defense", name: "Сонячна панель", emoji: "☀️", currency: "coins", max: null,
               desc: "Дає енергію ⚡",
               cost: x2(200, 5), energy: [1, 2, 4, 8, 16] },        // 200, 400, 800, 1600, 3200      // енергії/с
    table:   { tab: "defense", name: "Ремонтний стіл", emoji: "🛠️", currency: "energy", max: null,
               desc: "Сам лагодить двері щосекунди",
               cost: x2(64, 3), regen: [0.01, 0.018, 0.03] },                  // частка макс. HP/с

    // ---- розділ 2: руди (дають монети) ----
    copper:   { tab: "ores", name: "Мідна руда",      emoji: "🟤", currency: "energy", max: null,
                desc: "Приносить монети", cost: [256],  coins: [4] },
    iron:     { tab: "ores", name: "Залізна руда",    emoji: "⚪", currency: "energy", max: null,
                desc: "Приносить монети", cost: [1024], coins: [16] },
    gold:     { tab: "ores", name: "Золота руда",     emoji: "🟡", currency: "energy", max: null,
                desc: "Приносить монети", cost: [2048], coins: [32] },
    diamond:  { tab: "ores", name: "Діамантова руда", emoji: "🔷", currency: "energy", max: null,
                desc: "Приносить монети", cost: [4096], coins: [64] },
    amethyst: { tab: "ores", name: "Аметистова руда", emoji: "🟣", currency: "energy", max: null,
                desc: "Приносить монети", cost: [8192], coins: [128] },

    // ---- розділ 3: приколюхи ----
    cross:   { tab: "fun", name: "Хрест", emoji: "✝️", currency: "energy", max: 1,
               desc: "Раз на 30 с оглушає привида біля твоїх дверей на 5 с",
               cost: [64], every: 30, stun: 5 },
    trap:    { tab: "fun", name: "Капкан", emoji: "🪤", currency: "energy", max: 1,
               desc: "Привид підлетів до твоїх дверей — клац! Забирає 15% його HP (раз на 40 с)",
               cost: [128], every: 40, frac: 0.15 },
    siren:   { tab: "fun", name: "Сирена", emoji: "🚨", currency: "energy", max: 1,
               desc: "Коли привид ламає твої двері — турелі б'ють на 30% сильніше",
               cost: [64], boost: 0.3 },
    atm:     { tab: "fun", name: "Банкомат", emoji: "🏧", currency: "energy", max: null,
               desc: "Дає монети, поки твої турелі стріляють",
               cost: [128], per_level: [1] },
    freezer: { tab: "fun", name: "Морозильник", emoji: "❄️", currency: "energy", max: null,
               desc: "Заморожує двері: привид б'є на 20% слабше",
               cost: [256], reduce: [0.20] },

    // ---- розділ 4: дорогі приколюхи ----
    shield:  { tab: "premium", name: "Кришталевий щит", emoji: "🛡️", currency: "energy", max: 1,
               desc: "Двері мають на 50% більше HP", cost: [512], door_mult: 0.5 },
    mirror:  { tab: "premium", name: "Дзеркало", emoji: "🪞", currency: "energy", max: 1,
               desc: "Чверть шкоди, яку привид завдає дверям, б'є по ньому самому",
               cost: [1024], reflect: 0.25 },
    dome:    { tab: "premium", name: "Купол", emoji: "🔮", currency: "energy", max: 1,
               desc: "Раз на 45 с двері 6 с зовсім не отримують шкоди",
               cost: [2048], every: 45, duration: 6 },
  },
  FREEZE_MAX_REDUCE: 0.6,   // разом морозильники зменшують шкоду не більше ніж на 60%
  TABLE_REGEN_MAX: 0.05,            // ремонтні столи разом лагодять не більше 5% HP/с
  TURRET_RANGE: 80,         // стріляють, лише коли привид ламає СВОЇ двері

  // ---------- Привид ----------
  GHOST_HP_BASE: 450,
  GHOST_HP_GROWTH: 0.5,     // +50% HP за рівень
  GHOST_DMG_BASE: 10,       // шкода дверям/с на 1 рівні
  GHOST_DMG_GROWTH: 0.36,
  GHOST_LEVEL_SECONDS: 50,  // раз на скільки секунд сильнішає
  GHOST_SPEED: 100,
  GHOST_RETREAT_AT: 0.12,   // тікає в лігво, лише коли HP < 12%
  GHOST_HEAL_PER_SEC: 0.07,
  GHOST_RETARGET_SECONDS: 15,
  GHOST_PLAYER_BIAS: 4,            // привид у 4 рази охочіше летить саме до тебе
  GHOST_RETARGET_CHANCE: 0.4,
  GHOST_TARGET_POWER: 1,           // наскільки сильно привид обирає найслабші двері (більше — сильніше)
  GHOST_RESPAWN_SECONDS: 20,  // «Нескінченний»: воскресає через 20 с…
  GHOST_RESPAWN_LEVELS: 2,    // …на 2 рівні сильнішим

  // ---------- 7 ночей ----------
  // seconds — тривалість; ghost_hp / ghost_dmg — у скільки разів привид сильніший за звичайного;
  // reward — кристали 💎 за ПЕРШЕ проходження (повторне — вдвічі менше, з округленням угору)
  NIGHTS: [
    { seconds: 360, ghost_hp: 0.6, ghost_dmg: 1.08,  reward: 5 },
    { seconds: 420, ghost_hp: 0.75, ghost_dmg: 1.1, reward: 8 },
    { seconds: 480, ghost_hp: 0.95, ghost_dmg: 1.15, reward: 12 },
    { seconds: 540, ghost_hp: 1.2, ghost_dmg: 1.3, reward: 18 },
    { seconds: 600, ghost_hp: 1.5, ghost_dmg: 1.45,  reward: 25 },
    { seconds: 600, ghost_hp: 1.9, ghost_dmg: 1.65,  reward: 35 },
    { seconds: 600, ghost_hp: 2.5, ghost_dmg: 1.95,  reward: 50 },
  ],
  REPEAT_REWARD_DIV: 2,        // повторне проходження — у 2 рази менше кристалів
  ENDLESS_UNLOCK_AFTER: 3,     // «Нескінченний» відкривається після 3-ї ночі
  ENDLESS_SECONDS_PER_CRYSTAL: 60,   // у «Нескінченному» — 1 💎 за кожну хвилину
  ENDLESS_CRYSTALS_PER_KILL: 5,

  // ---------- Втікачі ---------- (price — у кристалах 💎, купуються назавжди; 0 = є одразу)
  RUNNERS: {
    myshko: { emoji: "🐭", name: "Мишко",   price: 0,  desc: "Ліжко дає +15% монет",
              passive: { income_mult: 1.15 } },
    gvynt:  { emoji: "🔧", name: "Гвинт",   price: 10, desc: "Ремонт удвічі дешевший і швидший",
              passive: { repair_cost_mult: 0.5, repair_cooldown_mult: 0.5 } },
    sova:   { emoji: "🦉", name: "Сова",    price: 18, desc: "Турелі б'ють на 20% сильніше",
              passive: { turret_mult: 1.2 } },
    kremin: { emoji: "🪨", name: "Кремінь", price: 25, desc: "Двері мають +25% HP",
              passive: { door_hp_mult: 1.25 } },
    mainer: { emoji: "⛏️", name: "Майнер",  price: 35, desc: "Руди дають +50% монет, панелі +25% енергії",
              passive: { ore_mult: 1.5, solar_mult: 1.25 } },
    shepit: { emoji: "🍀", name: "Шепіт",   price: 45, desc: "Бігає на 25% швидше, +40 монет і +16 ⚡ на старті",
              passive: { start_coins: 40, start_energy: 16, speed_mult: 1.25 } },
  },

  // ---------- Древо технологій ---------- (купується за 💎 назавжди, вузли — по черзі)
  // perk: *_mult — множник, решта — додається. Діє в КОЖНІЙ грі.
  TECH: {
    small: { name: "🌱 Мале древо", nodes: [
      { emoji: "🪙", name: "Запаси",       cost: 3,  desc: "+20 монет на старті",        perk: { start_coins: 20 } },
      { emoji: "🚪", name: "Міцні петлі",  cost: 5,  desc: "Двері +5% HP",               perk: { door_hp_mult: 1.05 } },
      { emoji: "👟", name: "Швидкі ноги",  cost: 8,  desc: "Бігаєш на 10% швидше",       perk: { speed_mult: 1.1 } },
      { emoji: "🎯", name: "Гострі кулі",  cost: 12, desc: "Турелі +5% шкоди",           perk: { turret_mult: 1.05 } },
    ] },
    big: { name: "🌳 Велике древо", nodes: [
      { emoji: "🔋", name: "Батарея",          cost: 10, desc: "+32 ⚡ на старті",                 perk: { start_energy: 32 } },
      { emoji: "🔨", name: "Майстер ремонту",  cost: 15, desc: "Ремонт перезаряджається на 30% швидше", perk: { repair_cooldown_mult: 0.7 } },
      { emoji: "🛏️", name: "Перина",           cost: 20, desc: "Ліжко +10% монет",                 perk: { income_mult: 1.1 } },
      { emoji: "☀️", name: "Сонячний вік",     cost: 25, desc: "Сонячні панелі +25% енергії",      perk: { solar_mult: 1.25 } },
      { emoji: "🛡️", name: "Броньовані двері", cost: 30, desc: "Двері +10% HP",                    perk: { door_hp_mult: 1.1 } },
      { emoji: "🔭", name: "Снайпер",          cost: 40, desc: "Турелі +10% шкоди",                perk: { turret_mult: 1.1 } },
      { emoji: "🌅", name: "Ранкове сонце",    cost: 50, desc: "Привид має на 5% менше HP",        perk: { ghost_hp_mult: 0.95 } },
    ] },
  },

  // ---------- Привиди ---------- (гравець НЕ обирає: щоночі випадковий)
  GHOSTS: {
    blukach:   { emoji: "👻", name: "Блукач",  desc: "Звичайний привид без хитрощів", ability: null },
    revun:     { emoji: "😱", name: "Ревун",   desc: "Раз на 25 с кричить — турелі кімнати мовчать 4 с",
                 ability: "scream", scream_every: 25, scream_silence: 4 },
    tin:       { emoji: "🌑", name: "Тінь",    desc: "Літає втричі швидше, частіше міняє ціль, але HP −20%",
                 ability: "fast", speed_mult: 3, hp_mult: 0.8, retarget_mult: 0.5 },
    inii:      { emoji: "❄️", name: "Іній",    desc: "Морозить турелі: біля його дверей б'ють на 40% слабше, але HP −10%",
                 ability: "chill", chill_mult: 0.6, hp_mult: 0.9 },
    pozhyrach: { emoji: "🧛", name: "Пожирач", desc: "Лікується на 25% від шкоди дверям",
                 ability: "vampire", lifesteal: 0.25 },
  },

  // ---------- Боти ----------
  // що бот купує за монети по черзі (bed / door / turret / solar).
  // За енергію бот сам купує: ремонтний стіл → морозильник → банкомат → прокачка столу.
  BOT_STRATEGIES: {
    oshchadlyvyi: ["bed", "bed", "bed", "door", "turret", "bed", "solar", "door", "turret", "bed"],
    budivelnyk:   ["door", "bed", "turret", "door", "bed", "solar", "door", "turret", "bed"],
    strilets:     ["turret", "bed", "turret", "door", "bed", "turret", "solar", "door", "turret"],
    balans:       ["bed", "door", "turret", "bed", "solar", "turret", "door", "bed", "turret"],
  },
  BOT_ENERGY_ORDER: ["table", "cross", "copper", "freezer", "trap", "siren", "copper", "shield", "iron", "table"],
  BOT_NAMES: ["Ліна", "Тарас", "Ярка", "Остап", "Мирося", "Богдан", "Зоряна", "Нестор"],
  BOT_REPAIR_BELOW: 0.5,
};
