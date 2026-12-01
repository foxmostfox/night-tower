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
  START_COINS: 40,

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
  DOOR_HP: [100, 180, 300, 480, 750, 1100, 1600, 2300],
  DOOR_UPGRADE_COST: [40, 90, 180, 350, 600, 1000, 1500], // прокачка = ще й повний ремонт
  REPAIR_COST: 15,
  REPAIR_FRACTION: 0.25,    // ремонт лікує 25% макс. HP
  REPAIR_COOLDOWN: 4,

  // ---------- Турелі ----------
  TURRET_SLOTS: 3,
  TURRET_BUILD_COST: 60,
  TURRET_DAMAGE: [4, 7, 11, 16, 23, 32],                // шкода/с
  TURRET_UPGRADE_COST: [70, 140, 260, 450, 700],
  TURRET_RANGE: 80,         // стріляють, лише коли привид біля СВОЇХ дверей (навпроти — 92, не дістають)

  // ---------- Привид ----------
  GHOST_HP_BASE: 500,
  GHOST_HP_GROWTH: 0.24,    // +24% HP за рівень
  GHOST_DMG_BASE: 12,       // шкода дверям/с на 1 рівні
  GHOST_DMG_GROWTH: 0.18,
  GHOST_LEVEL_SECONDS: 45,  // раз на скільки секунд сильнішає
  GHOST_SPEED: 110,
  GHOST_RETREAT_AT: 0.25,   // тікає в лігво, коли HP < 25%
  GHOST_HEAL_PER_SEC: 0.08,
  GHOST_RETARGET_SECONDS: 20,
  GHOST_RETARGET_CHANCE: 0.35,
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
    revun:     { emoji: "😱", name: "Ревун",   desc: "Раз на 25 с кричить — турелі кімнати мовчать 5 с",
                 ability: "scream", scream_every: 25, scream_silence: 5 },
    tin:       { emoji: "🌑", name: "Тінь",    desc: "Літає втричі швидше, частіше міняє ціль, але HP −20%",
                 ability: "fast", speed_mult: 3, hp_mult: 0.8, retarget_mult: 0.5 },
    pozhyrach: { emoji: "🧛", name: "Пожирач", desc: "Лікується на 25% від шкоди дверям",
                 ability: "vampire", lifesteal: 0.25 },
  },

  // ---------- Предмети ---------- (кожен — раз на кімнату)
  ITEMS: {
    magnet:  { emoji: "🧲", name: "Монетний магніт", price: 120, desc: "+25% доходу від ліжка", income_mult: 1.25 },
    zasuv:   { emoji: "🔩", name: "Залізний засув",  price: 150, desc: "+30% макс. HP дверей", door_hp_mult: 1.3 },
    dzvin:   { emoji: "🔔", name: "Дзвін тривоги",   price: 180, desc: "Турелі б'ють на 25% сильніше", turret_mult: 1.25 },
    sil:     { emoji: "🧂", name: "Сольова смуга",   price: 200, desc: "Привид б'є ці двері на 20% слабше", ghost_dmg_mult: 0.8 },
    skarb:   { emoji: "🐷", name: "Скарбничка",      price: 100, desc: "Кожні 10 с +2% твоїх монет (до 40)",
               interest_every: 10, interest: 0.02, interest_max: 40 },
    latky:   { emoji: "🧵", name: "Чарівні латки",   price: 220, desc: "Двері самі лагодяться на 1.5%/с", door_regen: 0.015 },
    polyn:   { emoji: "🌿", name: "Пучок полину",    price: 250, desc: "30% шкоди по дверях летить назад у привида", reflect: 0.3 },
    svichka: { emoji: "🕯️", name: "Свічка-оберіг",   price: 300, desc: "Раз рятує: зламані двері → 50% HP", save_once: 0.5 },
  },

  // ---------- Боти ----------
  BOT_STRATEGIES: {
    oshchadlyvyi: ["bed", "bed", "bed", "door", "turret", "bed", "door", "turret"],
    budivelnyk:   ["door", "bed", "door", "turret", "door", "bed", "turret"],
    strilets:     ["turret", "bed", "turret", "door", "turret", "bed", "door"],
    balans:       ["bed", "door", "turret", "bed", "door", "turret", "item"],
  },
  BOT_NAMES: ["Ліна", "Тарас", "Ярка", "Остап", "Мирося", "Богдан", "Зоряна", "Нестор"],
  BOT_EMOJI: ["🧒", "👧", "🧑", "👦", "👩", "🧔", "👱", "🧕"],
  BOT_REPAIR_BELOW: 0.5,
};
