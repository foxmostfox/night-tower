// ============================================================
//  «Нічна вежа» — УСІ ЧИСЛА ГРИ ТУТ.
//  Час — у секундах, гроші — у монетах 🪙, відстані — в «одиницях» мапи.
//  Після змін перевір:  ./test.sh
// ============================================================

export const CONFIG = {
  // ---------- Загальне ----------
  SPAWN_SECONDS: 30,        // скільки часу бігати холом і обирати кімнату
  SPAWN_ALL_IN_SECONDS: 3,  // якщо всі вже сховались — відлік скорочується до цього
  SURVIVAL_SECONDS: 600,    // «Виживання»: тривалість ночі (10 хв)
  START_COINS: 100,

  ROOM_PAIRS_MIN: 3,        // кімнати йдуть парами: ліва й дзеркальна права
  ROOM_PAIRS_MAX: 4,        // 3–4 пари = 6–8 кімнат
  EMPTY_ROOMS_MIN: 1,       // скільки кімнат лишаються нічиїми після спавну
  EMPTY_ROOMS_MAX: 2,

  ROOM_NAMES: ["Бібліотека", "Кухня", "Горище", "Оранжерея", "Кузня",
               "Каплиця", "Комора", "Обсерваторія", "Підвал", "Майстерня"],

  // ---------- Мапа (вертикальна, під телефон) ----------
  CELL: 44,                 // розмір однієї клітинки бази
  // форми кімнат [стовпчики, ряди]: у кожної пари своя, ліва й права — дзеркальні
  ROOM_SHAPES: [[3, 6], [4, 5], [3, 7], [4, 6]],   // 18, 20, 21, 24 клітинки (пари не повторюються)
  ROOM_PAD: 10,             // відступ від стіни до клітинок
  ROOM_DOOR_SIDE: 30,       // вільна смуга біля дверей (там смужка HP)
  ROOM_HEAD: 22,            // місце під назву кімнати
  ROOM_GAP: 14,             // товщина стіни між кімнатами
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

  // ---------- Ліжко (дохід) ----------
  // кожна прокачка — рівно вдвічі більше монет
  BED_INCOME: [1, 2, 4, 8, 16, 32, 64, 128],             // монет/с на рівнях 1..8
  BED_UPGRADE_COST: [25, 60, 160, 400, 1000, 2500, 6000],

  // ---------- Двері ----------
  DOOR_HP: [300, 500, 800, 1300, 2100, 3400, 5500, 9000],
  DOOR_UPGRADE_COST: [50, 120, 280, 600, 1300, 2800, 6000], // прокачка = ще й повний ремонт
  REPAIR_COST: 12,          // ціна ремонту на 1 рівні дверей…
  REPAIR_COST_GROWTH: 1.6,  // …і ×1.6 за кожен наступний рівень дверей
  REPAIR_FRACTION: 0.12,    // ремонт лікує 12% макс. HP
  REPAIR_COOLDOWN: 5,

  // ---------- Будівлі на клітинках ----------
  // currency: "coins" 🪙 або "energy" ⚡ — чим платити.
  // cost[рівень-1] — ціна побудови (рівень 1) і кожної прокачки.
  // Кожна наступна така сама будівля в кімнаті дорожча на BUILD_PRICE_GROWTH (50%).
  // max — скільки таких можна поставити в одну кімнату (null = скільки влізе).
  BUILD_PRICE_GROWTH: 0.5,
  SELL_REFUND: 0.5,         // продаж повертає 50% витраченого
  BUILDINGS: {
    turret:  { name: "Турель", emoji: "🗼", currency: "coins", max: 5,
               desc: "Стріляє в привида біля твоїх дверей",
               cost: [60, 150, 400, 1000, 2500], damage: [8, 18, 40, 90, 200] },   // шкода/с
    solar:   { name: "Сонячна панель", emoji: "☀️", currency: "coins", max: null,
               desc: "Дає енергію ⚡",
               cost: [200, 500, 1200], energy: [1, 2, 4] },                         // енергії/с
    table:   { name: "Ремонтний стіл", emoji: "🛠️", currency: "energy", max: null,
               desc: "Сам лагодить двері щосекунди",
               cost: [64, 160, 400], regen: [0.01, 0.018, 0.03] },                  // частка макс. HP/с
    atm:     { name: "Банкомат", emoji: "🏧", currency: "energy", max: null,
               desc: "Дає монети, поки твої турелі стріляють",
               cost: [128], per_level: [1] },
    freezer: { name: "Морозильник", emoji: "❄️", currency: "energy", max: null,
               desc: "Заморожує двері: привид б'є на 20% слабше",
               cost: [256], reduce: [0.20] },
  },
  FREEZE_MAX_REDUCE: 0.6,   // разом морозильники зменшують шкоду не більше ніж на 60%
  TURRET_RANGE: 80,         // стріляють, лише коли привид біля СВОЇХ дверей (навпроти — 90, не дістають)

  // ---------- Привид ----------
  GHOST_HP_BASE: 450,
  GHOST_HP_GROWTH: 0.3,     // +30% HP за рівень
  GHOST_DMG_BASE: 10,       // шкода дверям/с на 1 рівні
  GHOST_DMG_GROWTH: 0.26,
  GHOST_LEVEL_SECONDS: 50,  // раз на скільки секунд сильнішає
  GHOST_SPEED: 100,
  GHOST_RETREAT_AT: 0.3,    // тікає в лігво, коли HP < 30%
  GHOST_HEAL_PER_SEC: 0.07,
  GHOST_RETARGET_SECONDS: 15,
  GHOST_RETARGET_CHANCE: 0.4,
  GHOST_RESPAWN_SECONDS: 20,  // «Нескінченний»: воскресає через 20 с…
  GHOST_RESPAWN_LEVELS: 2,    // …на 2 рівні сильнішим

  // ---------- Кристали 💎 (купують втікачів) ----------
  CRYSTALS_PER_SECONDS: 20, // 1 кристал за кожні 20 с ночі
  CRYSTALS_PER_GHOST_LEVEL: 1,
  CRYSTALS_WIN_BONUS: 25,
  CRYSTALS_PER_KILL: 10,

  // ---------- Втікачі ---------- (price — у кристалах 💎, 0 = є одразу)
  RUNNERS: {
    myshko: { emoji: "🐭", name: "Мишко",   price: 0,  desc: "Ліжко дає +15% монет",
              passive: { income_mult: 1.15 } },
    gvynt:  { emoji: "🔧", name: "Гвинт",   price: 25, desc: "Ремонт удвічі дешевший і швидший",
              passive: { repair_cost_mult: 0.5, repair_cooldown_mult: 0.5 } },
    sova:   { emoji: "🦉", name: "Сова",    price: 40, desc: "Турелі б'ють на 20% сильніше",
              passive: { turret_mult: 1.2 } },
    kremin: { emoji: "🪨", name: "Кремінь", price: 60, desc: "Двері мають +25% HP",
              passive: { door_hp_mult: 1.25 } },
    shepit: { emoji: "🍀", name: "Шепіт",   price: 90, desc: "Бігає на 25% швидше, +80 монет на старті",
              passive: { start_coins: 80, speed_mult: 1.25 } },
  },

  // ---------- Привиди ---------- (гравець НЕ обирає: щоночі випадковий)
  GHOSTS: {
    blukach:   { emoji: "👻", name: "Блукач",  desc: "Звичайний привид без хитрощів", ability: null },
    revun:     { emoji: "😱", name: "Ревун",   desc: "Раз на 25 с кричить — турелі кімнати мовчать 4 с",
                 ability: "scream", scream_every: 25, scream_silence: 4 },
    tin:       { emoji: "🌑", name: "Тінь",    desc: "Літає втричі швидше, частіше міняє ціль, але HP −20%",
                 ability: "fast", speed_mult: 3, hp_mult: 0.8, retarget_mult: 0.5 },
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
  BOT_ENERGY_ORDER: ["table", "freezer", "atm", "table", "freezer", "table"],
  BOT_NAMES: ["Ліна", "Тарас", "Ярка", "Остап", "Мирося", "Богдан", "Зоряна", "Нестор"],
  BOT_REPAIR_BELOW: 0.5,
};
