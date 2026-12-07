// Рівні «Стрибка в ритмі». Усе в клітинках: x — від старту, y — від підлоги (стеля на висоті 11).
// Кубик біжить ~10,4 клітинки за секунду. Кожен рівень тести проходять автоматично (tests/rhythm.test.js),
// тож якщо щось змінити й рівень стане непрохідним — тест про це скаже.

import { generate } from "./gen.js";

const TOP = 10;   // найвищий ряд клітинок (під стелею)

function build(meta, draw) {
  const objects = [];
  const api = {
    /** n шипів на землі/блоці, вістрям угору */
    s: (x, y = 0, n = 1) => { for (let i = 0; i < n; i++) objects.push({ t: "spike", x: x + i, y }); },
    /** n шипів вістрям униз (під стелею чи під блоком) */
    sd: (x, y = TOP, n = 1) => { for (let i = 0; i < n; i++) objects.push({ t: "spike", x: x + i, y, down: true }); },
    b: (x, y, w = 1, h = 1) => objects.push({ t: "block", x, y, w, h }),
    pad: (x, y = 0) => objects.push({ t: "pad", x, y }),
    padd: (x, y = TOP) => objects.push({ t: "pad", x, y, down: true }),
    orb: (x, y) => objects.push({ t: "orb", x, y }),
    p: (x, kind, v) => objects.push({ t: "portal", x, y: 0, kind, v }),
  };
  draw(api);
  return { ...meta, objects };
}

export const LEVELS = [
  build({
    id: "first", name: "Перший крок", stars: 1, length: 172,
    hue: 205, bpm: 124, music: { root: 45, prog: [0, 5, 3, 4], seed: 1 },
  }, ({ s, b, pad, orb }) => {
    s(16); s(26); s(35, 0, 2); s(45);
    b(54, 0, 3, 1); s(57, 0, 2);
    b(64, 0, 1, 1); s(65, 0, 3); b(68, 0, 1, 2); s(69, 0, 3); b(72, 0, 1, 3); s(73, 0, 3);   // стовпчики над шипами
    pad(85); b(88, 0, 1, 3);
    s(100, 0, 4); orb(102, 2);
    s(115); s(122, 0, 2);
    b(130, 0, 4, 1); s(134, 0, 2);
    s(145); s(152, 0, 2);
  }),

  build({
    id: "pulse", name: "Пульс", stars: 2, length: 236,
    hue: 285, bpm: 138, music: { root: 43, prog: [0, 3, 5, 4], seed: 2 },
  }, ({ s, sd, b, pad, padd, orb, p }) => {
    s(14, 0, 2); s(23, 0, 2);
    b(32, 0, 1, 1); s(33, 0, 3); b(36, 0, 1, 2); s(37, 0, 3); b(40, 0, 1, 2); s(41, 0, 3); b(44, 0, 4, 2); s(48, 0, 3);   // стовпчики
    // догори ногами
    p(58, "grav");
    sd(68); sd(76, TOP, 2); sd(85, TOP, 2);
    b(92, 9, 4, 2); sd(96, TOP, 3);
    p(104, "norm");
    s(112, 0, 2); orb(119, 2); s(117, 0, 4);
    pad(130); b(133, 0, 1, 4); s(134, 0, 3);
    b(142, 0, 1, 1); s(143, 0, 3); b(146, 0, 1, 2); s(147, 0, 3); b(150, 0, 1, 3); s(151, 0, 3);   // стовпчики вгору
    p(166, "grav"); padd(173); sd(176, TOP, 2);
    p(184, "norm");
    s(196, 0, 2); s(206, 0, 2); s(214, 0, 2); s(224);
  }),

  // ★★ Рівні зі своєю «фішкою» (зібрані з шматочків потрібних груп, зерна — з tools/rhythm-pick.mjs)
  {
    id: "stovpchyky", name: "Стовпчики", stars: 2, hue: 165, bpm: 132, blockLook: "brick",
    music: { root: 47, prog: [0, 3, 4, 3], seed: 6 },
    ...generate({ seed: 1, rest: [2, 3], only: ["pillar", "slab", "spike"], plan: [{ t: "cube", n: 13 }] }),
  },
  {
    id: "batuty", name: "Батути", stars: 2, hue: 48, bpm: 136, blockLook: "stripe",
    music: { root: 44, prog: [0, 5, 4, 5], seed: 7 },
    ...generate({ seed: 1, rest: [2, 3], only: ["pad", "orb", "spike"], plan: [{ t: "cube", n: 6 }, { t: "grav", n: 4 }, { t: "cube", n: 5 }] }),
  },
  build({
    id: "storm", name: "Буря", stars: 3, length: 262,
    hue: 18, bpm: 150, music: { root: 41, prog: [0, 6, 3, 5], seed: 3 },
  }, ({ s, sd, b, orb, p, pad }) => {
    s(14, 0, 2); b(24, 0, 3, 1); s(27, 0, 3); s(36, 0, 2);
    // ракета: коридор із перешкодами
    p(44, "ship");
    b(50, 0, 6, 3); b(58, 7, 6, 4); b(66, 0, 6, 4); b(74, 6, 6, 5);
    b(82, 0, 4, 2); b(82, 8, 4, 3); b(88, 0, 4, 5); b(94, 6, 4, 5);
    b(100, 0, 10, 3); b(100, 8, 10, 3); s(103, 3, 3); sd(106, 7, 2);
    p(110, "grav");
    b(117, 0, 5, 4); b(124, 8, 6, 3); b(134, 0, 4, 4);
    p(140, "norm");
    p(144, "cube"); p(148, "speed", 1.2);
    s(154, 0, 2); s(162, 0, 2); b(172, 0, 3, 1); s(175, 0, 3);
    pad(184); b(188, 0, 1, 4); s(189, 0, 4);
    orb(199, 2); s(197, 0, 6);
    p(208, "grav"); sd(216, TOP, 2); sd(225, TOP, 2); p(232, "norm");
    s(240, 0, 2); s(248, 0, 2); s(254);
  }),

  // ★★★ «Ракета» (здебільшого політ) і «Перевертень» (то підлога, то стеля)
  {
    id: "raketa", name: "Ракета", stars: 3, hue: 350, bpm: 146, blockLook: "grid",
    music: { root: 42, prog: [0, 4, 5, 3], seed: 8 },
    ...generate({ seed: 21, rest: [2, 3], only: ["spike", "block"], plan: [{ t: "cube", n: 3 }, { t: "ship", n: 14, gap: 5 },
      { t: "cube", n: 3 }, { t: "ship", n: 16, gap: 4 }, { t: "cube", n: 3 }] }),
  },
  {
    id: "pereverten", name: "Перевертень", stars: 3, hue: 260, bpm: 152, blockLook: "brick",
    music: { root: 39, prog: [0, 3, 6, 4], seed: 10 },
    ...generate({ seed: 2, rest: [1, 3], plan: [{ t: "cube", n: 3 }, { t: "grav", n: 5 }, { t: "cube", n: 3 }, { t: "grav", n: 5 },
      { t: "speed", v: 1.1 }, { t: "cube", n: 3 }, { t: "grav", n: 4 }] }),
  },
  // Два найважчі рівні зібрано зі своїх шматочків (rhythm/js/gen.js). Плани й зерна підібрано
  // інструментом tools/rhythm-pick.mjs: Перевірено tools/rhythm-human.mjs: «Гроза» проходиться з допуском 60 мс (але не 100),
  // «Безодня» — з допуском 40 мс. Чесність кожного натискання окремо й виліт із ракети — tools/rhythm-fair.mjs.
  {
    id: "groza", name: "Гроза", stars: 4, hue: 190, bpm: 160, music: { root: 40, prog: [0, 5, 6, 4], seed: 4 },
    ...generate({ seed: 20, rest: [1, 2], tier: 1, only: ["spike", "orb", "pillar", "slab", "block"], plan: [{ t: "cube", n: 6 }, { t: "speed", v: 1.15 }, { t: "cube", n: 5 },
      { t: "grav", n: 5 }, { t: "ship", n: 12, gap: 4 }, { t: "cube", n: 8 }] }),
  },
  {
    id: "bezodnia", name: "Безодня", stars: 5, hue: 330, bpm: 172, music: { root: 38, prog: [0, 6, 5, 3], seed: 5 },
    ...generate({ seed: 9, rest: [1, 2], tier: 2, only: ["spike", "orb", "pillar", "slab", "block"], plan: [{ t: "cube", n: 5 }, { t: "speed", v: 1.25 }, { t: "cube", n: 5 },
      { t: "grav", n: 6 }, { t: "ship", n: 14, gap: 4 }, { t: "cube", n: 6 }, { t: "grav", n: 5 }, { t: "cube", n: 7 }] }),
  },
  // 🧪 Тестовий «Полігон»: перевірити фізику — стовпчики-сходинки, потім 3 шипи (нормально) і 4 шипи (дуже важко).
  // Не йде в рейтинг бота і не рахується в «пройдено рівнів».
  build({
    id: "poligon", name: "🧪 Полігон", stars: 0, test: true, length: 66,
    hue: 120, bpm: 120, music: { root: 45, prog: [0, 4], seed: 9 },
  }, ({ s, b }) => {
    s(14, 0, 2); b(16, 0, 1, 1);                                          // 2 шипи впритул до першого стовпчика
    s(17, 0, 3); b(20, 0, 1, 2); s(21, 0, 3); b(24, 0, 1, 3);             // стовпчики-сходинки, між ними — шипи внизу
    s(36, 0, 3);                                                        // 3 шипи
    s(52, 0, 4);                                                        // 4 шипи
  }),
];
