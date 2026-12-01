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
  START_COINS: 60,

  ROOMS_MIN: 6,
  ROOMS_MAX: 8,
  EMPTY_ROOMS_MIN: 1,       // скільки кімнат лишаються нічиїми після спавну
  EMPTY_ROOMS_MAX: 2,

  ROOM_NAMES: ["Бібліотека", "Кухня", "Горище", "Оранжерея", "Кузня",
               "Каплиця", "Комора", "Обсерваторія", "Підвал", "Майстерня"],

  // ---------- Мапа (вертикальна, під телефон) ----------
  ROOM_W: 220, ROOM_H: 190, // розмір кімнати
  CORRIDOR_W: 160,          // ширина коридору між кімнатами
  LAIR_H: 170,              // лігво привида вгорі
  HALL_H: 240,              // хол-спавн унизу
  DOOR_W: 74,               // ширина дверного прорізу
  TILE: 32,                 // розмір плитки текстури на мапі

  // ---------- Клітинки бази ----------
  GRID_COLS: 3,             // кімната ділиться на 3×3 клітинки
  GRID_ROWS: 3,
  // клітинка з ліжком — у дальньому від дверей куті (рахуємо від дверей: 0 = біля дверей)

  // ---------- Рух ----------
  PLAYER_SPEED: 230,
  PLAYER_RADIUS: 14,
  BOT_SPEED_MIN: 120,       // боти трохи повільніші — у тебе є шанс обігнати
  BOT_SPEED_MAX: 175,
  BOT_START_DELAY_MIN: 1,   // боти «думають» перед тим, як бігти
  BOT_START_DELAY_MAX: 7,

  // ---------- Ліжко (дохід) ----------
  BED_INCOME: [2, 3, 4, 6, 9, 12, 16, 21],              // монет/с на рівнях 1..8
  BED_UPGRADE_COST: [30, 70, 150, 300, 550, 900, 1400],

  // ---------- Двері ----------
  DOOR_HP: [300, 480, 720, 1050, 1500, 2100, 2900, 4000],
  DOOR_UPGRADE_COST: [50, 110, 220, 400, 650, 1000, 1500], // прокачка = ще й повний ремонт
  REPAIR_COST: 12,
  REPAIR_FRACTION: 0.12,    // ремонт лікує 12% макс. HP
  REPAIR_COOLDOWN: 5,

  // ---------- Будівлі на клітинках ----------
  // cost[рівень-1] — ціна побудови (рівень 1) і кожної прокачки.
  // Кожна наступна така сама будівля в кімнаті дорожча на BUILD_PRICE_GROWTH (50%).
  BUILD_PRICE_GROWTH: 0.5,
  SELL_REFUND: 0.5,         // продаж повертає 50% витраченого
  BUILDINGS: {
    turret: { name: "Турель", emoji: "🗼", desc: "Стріляє в привида біля твоїх дверей",
              cost: [60, 110, 200, 350, 600], damage: [6, 10, 16, 24, 35] },     // шкода/с
    brick:  { name: "Цегляна стіна", emoji: "🧱", desc: "Додає дверям HP",
              cost: [40, 80, 150, 280, 480], door_hp: [80, 170, 300, 480, 750] },
    moss:   { name: "Цілющий мох", emoji: "🌿", desc: "Двері самі лагодяться щосекунди",
              cost: [90, 170, 300, 500], regen: [0.006, 0.011, 0.017, 0.025] },  // частка макс. HP/с
    armor:  { name: "Залізна плита", emoji: "🛡️", desc: "Привид б'є двері слабше",
              cost: [120, 240, 420, 700], reduce: [0.10, 0.17, 0.23, 0.28] },     // −шкоди (не більше 60% разом)
  },
  ARMOR_MAX_REDUCE: 0.6,
  TURRET_RANGE: 80,         // стріляють, лише коли привид біля СВОЇХ дверей (навпроти — 92, не дістають)

  // ---------- Привид ----------
  GHOST_HP_BASE: 450,
  GHOST_HP_GROWTH: 0.22,    // +22% HP за рівень
  GHOST_DMG_BASE: 12,       // шкода дверям/с на 1 рівні
  GHOST_DMG_GROWTH: 0.21,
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
  // bed / door / turret / block — що бот купує по черзі
  BOT_STRATEGIES: {
    oshchadlyvyi: ["bed", "bed", "bed", "door", "turret", "bed", "door", "turret", "block"],
    budivelnyk:   ["door", "bed", "block", "door", "turret", "bed", "block", "turret"],
    strilets:     ["turret", "bed", "turret", "door", "turret", "bed", "door", "block"],
    balans:       ["bed", "door", "turret", "bed", "block", "turret", "door", "block"],
  },
  BOT_NAMES: ["Ліна", "Тарас", "Ярка", "Остап", "Мирося", "Богдан", "Зоряна", "Нестор"],
  BOT_REPAIR_BELOW: 0.5,
};
