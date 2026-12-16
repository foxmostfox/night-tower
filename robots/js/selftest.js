// Самоперевірка (?test): правила гри без людини. Результат — у window.__out (рядки PASS/FAIL).
import { JUNK, placeWall, pushOut, blocked, makeScrap, WRECK, makeWreck, breakWreck, HEROES, unlockHero, setHero, spawnTrader, buy, TRADER, nearTrader, buildSpire, placeSpire, makeTower, SPIRE_GAP, SPIRE_HP, newGame, step, hit, kill, pick, biomeOf, spotIn, HALF, EDGE, tempAt, ROBO, NO_SPAWN, SEE, PICK_R, build, scrap, makeOwn, COST_METAL, TREES, priceOf, slotCost, unlock, isOpen, UNLOCK } from './game.js';
export async function run({ setG }) {
  const out = window.__out = [], ok = (n, c, v = '') => out.push(`${c ? 'PASS' : 'FAIL'} ${n}${c ? '' : ' → ' + v}`);
  const g = newGame(); setG(g); const run = (s, i = {}) => { for (let t = 0; t < s; t += 0.02) step(g, 0.02, i); };
  ok('біоми — квадрат у квадраті', biomeOf(0, 0) === 0 && biomeOf(149, -149) === 0 && biomeOf(151, 0) === 1 && biomeOf(0, 299) === 1 && biomeOf(-301, 0) === 2 && biomeOf(440, 440) === 2);
  ok('угорі сніг, унизу лава, по боках пісок', biomeOf(0, -460) === 3 && biomeOf(-400, -700) === 3 && biomeOf(0, 460) === 4 && biomeOf(400, 740) === 4 && biomeOf(440, 0) === 2);
  ok('температура: сніг 0, центр 50, лава 100', tempAt(-EDGE) === 0 && tempAt(0) === 50 && tempAt(EDGE) === 100 && tempAt(-500) < 25 && tempAt(500) > 75);
  ok('у снігу й лаві є свої вороги, дерева й гори сміття', [3, 4].every((b) => g.bots.some((o) => o.b === b && biomeOf(o.x, o.y) === b) && TREES.some((t) => t.b === b && biomeOf(t.x, t.y) === b) && g.piles.some((q) => q.b === b && biomeOf(q.x, q.y) === b)));
  ok('сніговий і лавовий роботи сильніші', ROBO[3].dmg > ROBO[2].dmg && ROBO[4].dmg > ROBO[3].dmg && ROBO[4].hp > ROBO[2].hp);
  const by = (b) => g.bots.filter((o) => o.b === b);
  ok('роботів 10 / 20 / 30', by(0).length === 10 && by(1).length === 20 && by(2).length === 30, [0, 1, 2].map((b) => by(b).length));
  ok('ніхто не з’являється ближче 60 до центру', g.bots.every((o) => Math.hypot(o.x, o.y) >= NO_SPAWN), Math.min(...g.bots.map((o) => Math.hypot(o.x, o.y))));
  ok('ХП роботів 100 / 150 / 200', [0, 1, 2].every((b) => by(b).every((o) => o.max === ROBO[b].hp)));
  let s = spotIn(0); ok('точка появи в своєму біомі', biomeOf(s.x, s.y) === 0 && Math.hypot(s.x, s.y) >= NO_SPAWN);
  // гравець ходить
  const x0 = g.p.x; run(1, { mx: 1 }); ok('гравець іде праворуч', g.p.x > x0 + 15, g.p.x - x0);
  run(60, { mx: 1 }); ok('за край карти не вийти', g.p.x <= HALF[2], g.p.x);
  { const y0 = g.p.y, kb = g.bots.splice(0); run(60, { my: -1 }); ok('угору можна дійти до снігу, але не за край', g.p.y < -HALF[2] && g.p.y >= -EDGE, g.p.y); g.p.y = y0; g.bots.push(...kb); }   // без ворогів, щоб гравець не загинув дорогою
  // робот помічає за 60 і б'є з силою свого біому
  for (const b of [0, 1, 2]) {
    g.p.x = b === 0 ? 100 : b === 1 ? 220 : 380; g.p.y = 0; g.p.hp = 100; g.bots.length = 0; g.wait.length = 0;
    const o = { ...newGame().bots.find((q) => q.b === b), x: g.p.x + 50, y: 0 }; g.bots.push(o);
    run(0.1); ok(`біом ${b + 1}: робот помітив гравця за 50`, o.chase); const hp = g.p.hp; run(6); const lost = Math.round(hp - g.p.hp + 6 * 0.35);
    ok(`біом ${b + 1}: удар на ${ROBO[b].dmg}`, lost >= ROBO[b].dmg && lost % ROBO[b].dmg <= 1, lost);
  }
  { g.bots.length = 0; const o = { ...newGame().bots[0], x: g.p.x + SEE + 15, y: 0 }; g.bots.push(o); run(0.1); ok('далі 60 — не помічає', !o.chase); }
  // Q б'є на 10
  { g.bots.length = 0; g.p.x = 100; g.p.y = 0; const o = { ...newGame().bots[0], x: 105, y: 0, hp: 100 }; g.bots.push(o); hit(g); ok('Q знімає 10 ХП', o.hp === 90, o.hp); g.p.cd = 0; hit(g); ok('ще удар — 80', o.hp === 80, o.hp); }
  // поламаний робот: 4–6 металу, інколи креслення; пробіл збирає
  { let bp = 0, bad = 0; for (let i = 0; i < 400; i++) { g.items.length = 0; const o = { ...newGame().bots[0], x: 100, y: 0 }; g.bots.push(o); kill(g, o); const m = g.items.filter((it) => it.kind === 'metal').length; if (m < 4 || m > 6) bad++; bp += g.items.some((it) => it.kind === 'bp'); }
    ok('з робота 4–6 шматків металу', !bad, bad); ok('креслення приблизно в чверті випадків', bp > 60 && bp < 140, bp); }
  // злюща гайка: інколи з'являється з поламаного ворога, встає, біжить на гравця й б'є на 3
  { g.bots.length = 0; let n = 0; for (let i = 0; i < 1000; i++) { const o = { ...newGame().bots[0], x: 100, y: 0 }; g.bots.push(o); kill(g, o); n += g.bots.filter((q) => ROBO[q.b].nut).length; g.bots.length = 0; }
    ok('гайка випадає приблизно в 15% випадків', n > 100 && n < 210, n);
    g.items.length = 0; g.wait.length = 0; g.p.x = 0; g.p.y = 24; g.p.hp = 100; const k0 = g.kills;
    let nut = null; for (let i = 0; i < 200 && !nut; i++) { const o = { ...newGame().bots[0], x: 40, y: 24 }; g.bots.push(o); kill(g, o); nut = g.bots.find((q) => ROBO[q.b].nut); g.bots.splice(0, g.bots.length, ...(nut ? [nut] : [])); }
    g.wait.length = 0;
    const x1 = nut.x; run(0.5); ok('гайка спершу лежить і встає', nut.x === x1 && nut.stand > 0);
    run(1); ok('потім біжить на гравця', nut.x < x1 - 5, [x1, Math.round(nut.x)]);
    g.p.x = 200; g.p.y = 24; nut.x = 120; nut.y = 24; run(0.2); ok('гайка біжить на гравця навіть здалеку', nut.chase && nut.x > 120);
    nut.x = 203; nut.y = 24; nut.cd = 0; const hp = g.p.hp; run(0.1); ok('гайка б\'є на 3', Math.round(hp - g.p.hp) === 3, hp - g.p.hp);
    const k1 = g.kills; g.p.cd = 0; hit(g); g.p.cd = 0; hit(g); ok('2 удари Q — гайки нема, не з\'являється знову', !g.bots.includes(nut) && g.wait.length === 0, g.wait.length);
    ok('гайки не рахуються як зламані роботи', g.kills === k1, [k1, g.kills]); void k0; g.items.length = 0; g.bots.length = 0; }
  { g.items.length = 0; g.wait.length = 0; g.bots.length = 0; g.metal = 0; g.p.x = 100; g.p.y = 0; for (const q of g.piles) if (Math.hypot(q.x - 100, q.y) < 40) q.y += 80; const o = { ...newGame().bots.find((q) => q.b === 1), x: 100, y: 0 }; g.bots.push(o); kill(g, o); run(1); const n = g.items.length; pick(g); run(2);
    ok('пробіл збирає метал (у 2 біомі шматок по 2)', g.items.length === 0 && g.metal >= 8 && g.metal % 2 === 0, g.metal + ' ' + n); }
  { const q = g.piles[0]; g.p.x = q.x; g.p.y = q.y; g.bots.length = 0; const m = g.metal, b0 = g.bp, l = q.left; pick(g); run(1); ok('гора сміття дає по шматку (метал або схему)', g.metal + g.bp === m + b0 + 1 && q.left === l - 1, g.metal - m); }
  { const q = g.piles.find((x) => x.b === 0); g.p.x = q.x; g.p.y = q.y; g.bots.length = 0; g.items.length = 0; const m = g.metal, b0 = g.bp, n = q.left + (q.max - q.left);
    Object.assign(q, { left: q.max, bp: 1 }); for (let i = 0; i < 40 && q.left > 0; i++) { pick(g); run(0.3); } run(1);
    ok('гору сміття вибираєш повністю: увесь метал і 1 схема', q.left === 0 && g.bp === b0 + 1 && g.metal === m + q.max - 1, [g.metal - m, g.bp - b0, n]); }
  { g.wait.length = 0; const real = () => g.bots.filter((q) => !ROBO[q.b].nut).length, n = real(); const o = { ...newGame().bots[0], x: 300, y: 300 }; g.bots.push(o); kill(g, o); run(9); ok('зламаний робот повертається', real() === n + 1, real() - n); }
  { g.p.x = 0; g.p.y = 5; g.events.length = 0; step(g, 0.02, { use: true }); ok('E біля верстака', g.events.some((e) => e.t === 'bench')); }
  { g.p.hp = 3; g.p.x = 200; const o = { ...newGame().bots.find((q) => q.b === 1), x: 202, y: 0 }; g.bots.push(o); o.cd = 0; o.chase = true; const m = g.metal; run(0.2); ok('загинув — знову біля верстака, метал лишився', Math.hypot(g.p.x, g.p.y) < 30 && g.p.hp > 90 && g.metal === m); }
  { const k = g.kills, o = { ...newGame().bots[0], x: 300, y: 300 }; g.bots.push(o); kill(g, o); ok('поломки рахуються для рейтингу', g.kills === k + 1); }
  ok('радіус збирання не завеликий', PICK_R <= 14);
  // ---------- верстак і наші роботи ----------
  {
    const G = newGame(); setG(G); const go = (s, i = {}) => { for (let t = 0; t < s; t += 0.02) { step(G, 0.02, i); G.p.hp = 100; } };
    const far = () => { for (const o of G.bots) if (Math.hypot(o.x, o.y) < 120) { o.x = 140; o.y = 140; } };
    ok('у новій грі 10 порожніх шаблонів', G.tpl.length === 10 && G.tpl.every((t) => t === null));
    G.tpl[0] = { name: 'БІЄЦЬ', acc: ['sword', 'hat'], prog: [{ f: 'until', c: 'c_enemy', body: [{ f: 'go_enemy' }] }, { f: 'if', c: 'c_enemy', body: [{ f: 'attack' }] }] };
    G.metal = 5; ok('без металу робота не створити', build(G, 0) === 'poor' && G.mine.length === 0);
    ok('ціна: 20 + по 5 за блок (тут 6 блоків: поки, умова, йти, якщо, умова, атака) = 50', priceOf(G.tpl[0]).metal === 50, priceOf(G.tpl[0]).metal);
    ok('«НЕ» з умовою — це 2 блоки', priceOf({ prog: [{ f: 'if', c: { f: 'not', c: 'c_full' }, body: [] }] }).metal === 35);
    G.metal = 49; G.bp = 0; ok('49 металу — мало', build(G, 0) === 'poor');
    // модулі: слоти 8, 16, 32, 64 заліза
    ok('слоти модулів: 8, 16, 32, 64', [0, 1, 2, 3].map(slotCost).join() === '8,16,32,64');
    ok('два модулі — ціна +8+16', priceOf({ prog: [], mods: ['heal', 'run'] }).metal === 20 + 24);
    { const a = makeOwn({ name: 'А', acc: [], mods: ['attack', 'attack'], prog: [{ f: 'attack' }] }, { x: 300, y: -300 }), z = makeOwn({ name: 'Л', acc: [], mods: ['heal'], prog: [{ f: 'heal' }] }, { x: 300, y: -300 });
      const e = { ...newGame().bots[0], x: 305, y: -300, hp: 100, cd: 99 }; const pt = makeOwn({ name: 'П', acc: [], prog: [] }, { x: 302, y: -300 }); pt.hp = 50;
      const keep = G.mine.splice(0), kb = G.bots.splice(0); G.mine.push(a, z, pt); G.bots.push(e); step(G, 0.02, {});
      ok('2 модулі атаки: б\'є на 16', e.hp === 84, e.hp); ok('модуль лікування: +15', pt.hp === 65, pt.hp);
      const fast = makeOwn({ name: 'Ш', acc: [], mods: ['run'], prog: [{ f: 'go_player' }] }, { x: 300, y: -260 }), slow = makeOwn({ name: 'П2', acc: [], prog: [{ f: 'go_player' }] }, { x: 300, y: -260 });
      G.mine.length = 0; G.bots.length = 0; G.mine.push(fast, slow); const px = G.p.x, py = G.p.y; G.p.x = 300; G.p.y = -200; step(G, 0.5, {}); step(G, 0.5, {});
      ok('модуль бігу: ходить швидше', fast.y - (-260) > (slow.y - (-260)) * 1.3, [Math.round(fast.y), Math.round(slow.y)]);
      G.p.x = px; G.p.y = py; G.mine.length = 0; G.mine.push(...keep); G.bots.length = 0; G.bots.push(...kb); }
    G.metal = 80; G.bp = 5; const r = build(G, 0); ok('робот — лише за залізо: 50 металу, схеми не витрачаються', r && G.metal === 30 && G.bp === 5 && G.made === 1, [G.metal, G.bp, G.made]);
    // схеми відкривають блоки коду
    ok('на початку «будівництво» закрите, «атака» відкрита', !isOpen(G, 'build') && isOpen(G, 'attack'));
    G.bp = 2; ok('мало схем — не відкрити', unlock(G, 'build') === 'poor' && G.bp === 2);
    G.bp = 5; ok('відкрити «будівництво» за 3 схеми', unlock(G, 'build') === 'ok' && isOpen(G, 'build') && G.bp === 5 - UNLOCK.build, G.bp);
    ok('відкриті блоки зберігаються', newGame(JSON.parse(JSON.stringify({ open: G.open }))).open.includes('build'));
    ok('шапка лише для краси: 100 ХП', r.max === 100);
    // ШПИЛІ: 100 + 5 за блок, ставиш там, де стоїш, між ними 60; приманюють, б'ють, притягують і роблять гайки, лікують, будують
    { const keep = G.mine.splice(0), kb = G.bots.splice(0), ki = G.items.splice(0), px = G.p.x, py = G.p.y;
      ok('шпиль: 100 + 5 за блок', priceOf({ spire: true, prog: [{ f: 'make' }, { f: 'pull' }] }).metal === 110);
      G.stpl[0] = { name: 'Ш1', spire: true, prog: [{ f: 'make' }] }; G.metal = 104; G.sinv.length = 0;
      ok('мало металу - шпиль не збудувати', buildSpire(G, 0) === 'poor' && G.metal === 104);
      G.metal = 200; ok('збудований шпиль іде в сумку', buildSpire(G, 0) === 'ok' && G.metal === 95 && G.sinv.length === 1);
      G.p.x = 5; G.p.y = 5; ok('біля верстака не поставити', placeSpire(G) === 'bench' && G.sinv.length === 1);
      G.p.x = 200; G.p.y = 0; const a = placeSpire(G); ok('шпиль стає там, де стоїш', a && a.x === 200 && a.y === 0 && G.towers.includes(a) && a.hp === SPIRE_HP);
      G.metal = 200; buildSpire(G, 0); G.p.x = 200 + SPIRE_GAP - 5; ok('ближче 60 до іншого шпиля — не можна', placeSpire(G) === 'near' && G.sinv.length === 1);
      G.p.x = 200 + SPIRE_GAP + 5; ok('далі 60 — можна', typeof placeSpire(G) === 'object' && G.towers.length === 2);
      G.towers.length = 0; G.p.x = -300; G.p.y = -300;
      // робить гайку, а «притягнути» — забирає її тобі
      const m = makeTower({ name: 'М', prog: [{ f: 'make' }, { f: 'pull' }] }, { x: 200, y: 0 }); G.towers.push(m); const m0 = G.metal;
      go(1); ok('шпиль робить гайку', G.items.length === 1, G.items.length); go(5); ok('притягнута гайка йде в інвентар', G.metal > m0 && G.items.length <= 1, [G.metal - m0, G.items.length]);
      G.towers.length = 0; G.items.length = 0;
      // приманює ворогів, ті б'ють шпиль; шпиль б'є їх атакою
      const l = makeTower({ name: 'П', prog: [{ f: 'lure' }, { f: 'attack' }] }, { x: 200, y: 0 }); G.towers.push(l);
      const e = { ...newGame().bots[0], x: 280, y: 0, hp: 1000, cd: 0 }; G.bots.push(e);
      go(0.1); ok('приманений ворог біжить до шпиля здалеку (80)', e.chase && e.x < 280, e.x); go(10);
      ok('ворог б\'є шпиль, а шпиль б\'є ворога', l.hp < SPIRE_HP && e.hp < 1000, [l.hp, e.hp]);
      l.hp = 1; go(3); ok('зламаний шпиль зникає', !G.towers.includes(l));
      G.bots.length = 0;
      // лікує наших роботів і будує роботів із шаблону
      const h = makeTower({ name: 'Л', prog: [{ f: 'heal' }] }, { x: 200, y: 0 }), v = makeOwn({ name: 'В', acc: [], prog: [] }, { x: 215, y: 0 }); v.hp = 50; G.towers.push(h); G.mine.push(v); go(0.1);
      ok('шпиль лікує нашого робота поруч (до 24)', v.hp === 60, v.hp);
      G.towers.length = 0; G.mine.length = 0; G.tpl[5] = { name: 'ВІД ШПИЛЯ', acc: [], prog: [{ f: 'attack' }] }; G.metal = 100;
      const bt = makeTower({ name: 'Б', prog: [{ f: 'build', n: 5 }] }, { x: 200, y: 0 }); G.towers.push(bt); go(0.1);
      ok('шпиль будує робота з шаблону', G.mine.some((x) => x.name === 'ВІД ШПИЛЯ') && G.metal === 75, [G.mine.length, G.metal]);
      ok('шпиль не ходить', bt.x === 200 && bt.y === 0);
      const sv = newGame(JSON.parse(JSON.stringify({ stpl: G.stpl, sinv: [{ name: 'С', prog: [] }], towers: [{ name: 'Т', prog: [{ f: 'make' }], x: 10, y: 90, hp: 120 }] })));
      ok('шпилі, шаблони й сумка зберігаються', sv.towers.length === 1 && sv.towers[0].hp === 120 && sv.towers[0].gen && sv.stpl[0]?.name === 'Ш1' && sv.sinv.length === 1);
      G.towers.length = 0; G.tpl[5] = null; G.p.x = px; G.p.y = py; G.mine.push(...keep); G.bots.push(...kb); G.items.push(...ki); }
    // нові блоки: ВИПАДКОВО … АБО …, до холоду / тепла, температура < N
    { const keep = G.mine.splice(0), kb = G.bots.splice(0);
      let a = 0, b = 0; for (let i = 0; i < 200; i++) { const o = makeOwn({ name: 'В', acc: [], prog: [{ f: 'or', body: [{ f: 'attack' }], else: [{ f: 'stun' }] }] }, { x: 300, y: 0 }); const v = o.gen.next().value; if (v.f === 'attack') a++; else if (v.f === 'stun') b++; }
      ok('ВИПАДКОВО: робот робить то одне, то інше', a > 60 && b > 60 && a + b === 200, [a, b]);
      const c = makeOwn({ name: 'Х', acc: [], prog: [{ f: 'go_cold' }] }, { x: 300, y: 0 }), h = makeOwn({ name: 'Т', acc: [], prog: [{ f: 'go_hot' }] }, { x: 300, y: 0 }); G.mine.push(c, h); step(G, 0.5, {}); step(G, 0.5, {});
      ok('ЙТИ ДО ХОЛОДУ — угору, ДО ТЕПЛА — униз', c.y < -8 && h.y > 8, [Math.round(c.y), Math.round(h.y)]);
      const t = makeOwn({ name: 'Т2', acc: [], prog: [] }, { x: 300, y: -500 }); G.mine.push(t); step(G, 0.02, {});
      ok('умова «температура < 25» у снігу так, < 50 у лаві ні', t.check({ f: 'c_temp', n: 25 }) && (t.y = 600, !t.check({ f: 'c_temp', n: 50 })) && t.check({ f: 'c_temp', n: 100 }));
      ok('нові блоки рахуються в ціні', priceOf({ prog: [{ f: 'or', body: [{ f: 'go_cold' }], else: [] }, { f: 'if', c: { f: 'c_temp', n: 75 }, body: [] }] }).metal === 20 + 5 * 4);
      ok('нові блоки закриті, відкриваються схемами', !isOpen(G, 'or') && !isOpen(G, 'go_cold') && !isOpen(G, 'c_temp'));
      G.mine.length = 0; G.mine.push(...keep); G.bots.length = 0; G.bots.push(...kb); }
    far(); const e = { ...newGame().bots.find((o) => o.b === 0), x: r.x + 40, y: r.y, hp: 100 }; G.bots.push(e); e.cd = 99;
    go(3); ok('код «поки не ворог поруч — йти до ворога» веде до ворога', Math.hypot(e.x - r.x, e.y - r.y) < 13, Math.round(Math.hypot(e.x - r.x, e.y - r.y)));
    go(4); ok('а «якщо ворог поруч — атака» б\'є по 8 (меч лише для краси)', e.hp < 100 && (100 - e.hp) % 8 === 0, e.hp);
    go(8); ok('робот сам ламає ворога', !G.bots.includes(e) && G.kills >= 1);
    // збирач: зібране одразу в інвентар, на базу носити не треба
    G.items.length = 0; far();
    const c0 = makeOwn({ name: 'Б', acc: [], prog: [{ f: 'collect' }] }, { x: 60, y: 0 }); G.mine.push(c0);
    const it0 = { kind: 'metal', v: 2, x: 62, y: 0, vx: 0, vy: 0, age: 1, fly: false }; const mA = G.metal; G.items.push(it0); go(2); ok('без мішечка «зібрати» теж працює', G.metal >= mA + 2 && !G.items.includes(it0), G.metal - mA);
    G.mine.splice(G.mine.indexOf(c0), 1); G.items.length = 0; for (const q of G.piles) q.left = 0;
    const c = makeOwn({ name: 'ЗБИРАЧ', acc: ['bag'], prog: [{ f: 'if', c: 'c_res', body: [{ f: 'go_res' }, { f: 'collect' }] }, { f: 'until', c: 'c_band', body: [{ f: 'go_band' }] }] }, { x: 60, y: 0 }); G.mine.push(c);
    const mine3 = []; for (let i = 0; i < 3; i++) { const it = { kind: 'metal', v: 2, x: 66 + i, y: 4, vx: 0, vy: 0, age: 1, fly: false }; mine3.push(it); G.items.push(it); }
    const m0 = G.metal; go(2.5); ok('зібраний метал одразу в інвентарі, далеко від верстака', G.metal >= m0 + 6 && c.bag === 0 && mine3.every((it) => !G.items.includes(it)) && Math.hypot(c.x, c.y) > 20, [G.metal - m0, Math.round(Math.hypot(c.x, c.y))]);
    { const keep = G.mine.splice(0); const dig2 = (mods) => { const q = { x: 300, y: 300, left: 99, max: 99, bp: 0 }; G.piles.push(q); const r = makeOwn({ name: 'К', acc: [], mods, prog: [{ f: 'collect' }] }, { x: 301, y: 300 }); G.mine.length = 0; G.mine.push(r); go(4); G.piles.splice(G.piles.indexOf(q), 1); return 99 - q.left; };
      const slow = dig2([]), fast = dig2(['collect', 'collect']); ok('модуль збирання: копає швидше', fast > slow * 1.6, [slow, fast]); G.mine.length = 0; G.mine.push(...keep); }
    // аура лікує, конус оглушає, самознищення
    const h = makeOwn({ name: 'ЛІКАР', acc: ['kit'], prog: [{ f: 'heal' }] }, { x: G.p.x + 3, y: G.p.y }); G.mine.push(h); c.hp = 50; c.x = G.p.x; c.y = G.p.y; c.prog = []; c.gen = makeOwn(c).gen;
    go(2.1); ok('лікувальна аура лікує поруч', c.hp >= 60, c.hp);
    { G.mine.splice(G.mine.indexOf(h), 1); far(); const h2 = makeOwn({ name: 'ЛІКАР2', acc: [], prog: [{ f: 'heal' }] }, { x: -60, y: -60 }), pt = makeOwn({ name: 'ПАЦІЄНТ', acc: [], prog: [] }, { x: -57, y: -60 }); pt.hp = 40; G.mine.push(h2, pt);
      G.p.x = -63; G.p.y = -60; G.p.hp = 50; h2.busy = 0; step(G, 0.02, {}); ok('лікування без аптечки: +10 і роботу, і гравцю', pt.hp === 50 && G.p.hp >= 60, [pt.hp, G.p.hp]); G.mine.splice(G.mine.indexOf(h2), 1); G.mine.splice(G.mine.indexOf(pt), 1); }
    { const fh = makeOwn({ name: 'ХП', acc: [], prog: [] }, { x: -60, y: -60 }); const keepM = G.mine.splice(0); G.mine.push(fh); step(G, 0.001, {});
      ok('«ВСЕ ХП» — так, коли здоров\'я повне', fh.check('c_full') && !fh.check({ f: 'not', c: 'c_full' }));
      fh.hp = 70; ok('«ЯКЩО НЕ ВСЕ ХП» — так, коли поранений', !fh.check('c_full') && fh.check({ f: 'not', c: 'c_full' }));
      ok('«РОБОТ ПОРУЧ» — ні, коли сам', !fh.check('c_bot'));
      const fr = makeOwn({ name: 'ДРУГ', acc: [], prog: [] }, { x: -55, y: -60 }); G.mine.push(fr); step(G, 0.001, {}); ok('«РОБОТ ПОРУЧ» — так, коли інший наш робот поруч', fh.check('c_bot')); G.mine.splice(G.mine.indexOf(fr), 1); G.mine.length = 0; G.mine.push(...keepM); }
    far(); for (const o of G.bots) if (Math.hypot(o.x - 100, o.y - 100) < 40) { o.x = 300; o.y = -300; }
    const s1 = makeOwn({ name: 'К', acc: [], prog: [{ f: 'stun' }] }, { x: 100, y: 100 }); G.mine.push(s1);
    const e2 = { ...newGame().bots[0], x: 106, y: 100 }; G.bots.push(e2); go(0.1); ok('оглушення без конуса — ворог стоїть 2 с', e2.stun > 1.5, e2.stun);
    const b1 = makeOwn({ name: 'БУМ', acc: [], prog: [{ f: 'boom' }] }, { x: 104, y: 100 }); e2.hp = 50; G.mine.push(b1); go(0.1);
    ok('самознищення: робота нема, ворогу -60', !G.mine.includes(b1) && !G.bots.includes(e2));
    // бандурина = верстак; об'єкт = усе, крім гравця; будівництво = робот будує робота
    { const w = makeOwn({ name: 'Ш', acc: [], prog: [{ f: 'until', c: 'c_band', body: [{ f: 'go_band' }] }] }, { x: 90, y: -60 }); G.mine.push(w); go(14);
      { far(); for (const o of G.bots) if (Math.hypot(o.x + 80, o.y + 90) < 60) { o.x = 300; o.y = -300; } const a1 = makeOwn({ name: 'ДРУГ', acc: [], prog: [] }, { x: -100, y: -90 }), a2 = makeOwn({ name: 'ЙДУ', acc: [], prog: [{ f: 'go_bot' }] }, { x: -60, y: -90 }); a1.hp = a2.hp = 9999; const keepMine = G.mine.splice(0); G.mine.push(a1, a2); go(5);
        ok('«йти до робота» веде до нашого робота', Math.hypot(a1.x - a2.x, a1.y - a2.y) < 8, Math.round(Math.hypot(a1.x - a2.x, a1.y - a2.y))); G.mine.length = 0; G.mine.push(...keepMine); }
      ok('«йти до бандурини» приводить до верстака', Math.hypot(w.x, w.y) < 20, Math.round(Math.hypot(w.x, w.y))); G.mine.splice(G.mine.indexOf(w), 1); }
    { const w = makeOwn({ name: 'О', acc: [], prog: [] }, { x: 300, y: 300 }); G.mine.push(w); for (const o of G.bots) if (Math.hypot(o.x - 300, o.y - 300) < 30) { o.x = 140; o.y = 140; }
      for (const q of G.piles) if (Math.hypot(q.x - 300, q.y - 300) < 30) q.left = 0; G.items.length = 0; G.p.x = 302; G.p.y = 300; go(0.05);
      const near = () => w.check('c_obj'), treeNear = TREES.some((tr) => Math.hypot(tr.x - 300, tr.y - 300) < 18);
      ok("гравець — не об'єкт", treeNear || !near());
      ok("«НЕ ворог поруч» — так, коли ворога нема", w.check({ f: 'not', c: 'c_enemy' }) && w.check({ f: 'not', c: null }));
      { const ie = makeOwn({ name: 'ІНАКШЕ', acc: ['cone'], prog: [{ f: 'ifelse', c: 'c_enemy', body: [{ f: 'stun' }], else: [{ f: 'heal' }] }] }, { x: 300, y: 300 }); G.mine.push(ie); go(0.05);
        const a1 = ie.act; G.bots.push({ ...newGame().bots[0], x: 305, y: 300, cd: 99 }); ie.busy = 0; go(0.05); const a2 = ie.act; G.bots.pop(); G.mine.splice(G.mine.indexOf(ie), 1);
        ok('«ЯКЩО … ІНАКШЕ»: нема ворога — інакше, є ворог — якщо', a1 === 'heal' && a2 === 'stun', [a1, a2]); }
      G.items.push({ kind: 'metal', v: 1, x: 305, y: 300, vx: 0, vy: 0, age: 1, fly: false }); go(0.05); ok("метал на землі — об'єкт", near());
      G.items.length = 0; const e9 = { ...newGame().bots[0], x: 306, y: 300 }; G.bots.push(e9); go(0.05); ok("ворожий робот — теж об'єкт", near()); ok("«НЕ ворог поруч» — ні, коли ворог поруч", !w.check({ f: 'not', c: 'c_enemy' }) && w.check({ f: 'not', c: { f: 'not', c: 'c_enemy' } })); G.bots.splice(G.bots.indexOf(e9), 1); G.mine.splice(G.mine.indexOf(w), 1); }
    { far(); G.metal = 100; G.bp = 0; const n0 = G.mine.length, m0 = G.made; const bu = makeOwn({ name: 'БУДІВЕЛЬНИК', acc: [], prog: [{ f: 'build' }] }, { x: 40, y: 40 }); G.mine.push(bu);
      go(1); const nb = G.mine.filter((x) => x.name === 'БУДІВЕЛЬНИК').length; ok('будівництво: робот збудував робота за 25 металу (1 блок)', nb === 2 && G.metal === 75, [nb, G.metal]); void m0; void n0;
      go(5); ok('будує не частіше, ніж раз на 10 с', G.metal >= 50, G.metal);
      for (const x of [...G.mine]) if (x.name === 'БУДІВЕЛЬНИК') G.mine.splice(G.mine.indexOf(x), 1); }
    // «повернутися на початок» — код іде з першого блока, далі не доходить
    { far(); const z = makeOwn({ name: 'КОЛО', acc: [], prog: [{ f: 'heal' }, { f: 'back' }, { f: 'boom' }] }, { x: -80, y: 60 }); G.mine.push(z); go(4);
      ok('«повернутися на початок» запускає код спочатку', G.mine.includes(z)); G.mine.splice(G.mine.indexOf(z), 1); }
    // будівництво за вибраним шаблоном
    { far(); G.metal = 100; G.bp = 0; G.tpl[3] = { name: 'ДОКТОР', acc: [], prog: [{ f: 'heal' }] };
      const bu = makeOwn({ name: 'Б2', acc: [], prog: [{ f: 'build', n: 3 }] }, { x: -40, y: 40 }); G.mine.push(bu); go(0.5);
      const lk = G.mine.filter((x) => x.name === 'ДОКТОР'); ok('будівництво будує робота з вибраного шаблону', lk.length === 1 && lk[0].prog[0].f === 'heal' && G.metal === 75, [lk.length, G.metal]);
      const b3 = makeOwn({ name: 'Б3', acc: [], prog: [{ f: 'build', n: 7 }] }, { x: -40, y: 60 }); G.mine.push(b3); const n1 = G.mine.length; go(0.5);
      ok('з порожнього шаблону нічого не будує', !G.mine.some((x) => x !== b3 && Math.hypot(x.x - b3.x, x.y - b3.y) < 12) && b3.bcd > 0); void n1;
      for (const x of [...G.mine]) if (['ДОКТОР', 'Б2', 'Б3'].includes(x.name)) G.mine.splice(G.mine.indexOf(x), 1); G.tpl[3] = null; }
    // клік по своєму роботу — половина ціни назад
    const mm = G.metal, bb = G.bp; scrap(G, r); ok('розібрати свого — половина ціни назад', G.metal === mm + Math.floor(priceOf(r).metal / 2) + r.bag && G.bp === bb + r.bagBp && !G.mine.includes(r), [G.metal - mm, G.bp - bb]);
    // вороги б'ють і наших роботів
    far(); const v = makeOwn({ name: 'ЖЕРТВА', acc: [], prog: [] }, { x: 200, y: 0 }); G.mine.push(v); G.p.x = -100; G.p.y = -100;
    const e3 = { ...newGame().bots.find((o) => o.b === 1), x: 206, y: 0, cd: 0 }; G.bots.push(e3); go(3); ok('вороги б\'ють і наших роботів', v.hp < 100, v.hp);
    { const m1 = G.made, was = [...G.mine]; v.hp = 1; go(3); const lost = was.filter((x) => !G.mine.includes(x)).length; ok('зламаний ворогом робот віднімається з лічильника', !G.mine.includes(v) && G.made === Math.max(0, m1 - lost), [m1, G.made, lost]); }
    // збереження: шаблони й роботи на місці після перезапуску
    const sv = JSON.parse(JSON.stringify({ metal: 1, tpl: G.tpl, mine: G.mine.map((x) => ({ name: x.name, prog: x.prog, acc: x.acc, x: x.x, y: x.y, hp: x.hp, bag: x.bag })) }));
    const G2 = newGame(sv); ok('шаблони й роботи зберігаються', G2.tpl[0]?.name === 'БІЄЦЬ' && G2.mine.length === G.mine.length && G2.mine.every((x) => x.gen));
  }
  // добрий робот із зеленим оком: раз на ~2 хв у пустелі, продає 1 особливу схему за 100 металу + 5 схем
  { const T = newGame(), go = (t, inp = {}) => { for (let i = 0; i < t * 20; i++) { T.bots.length = 0; T.p.hp = 100; step(T, 0.05, inp); } };
    ok('добрий робот: на старті його нема, прийде за 1–2 хв', !T.trader && T.traderT >= 60 && T.traderT <= 120, Math.round(T.traderT));
    T.traderT = 0.01; go(0.1); const tr = T.trader;
    ok('добрий робот з’являється в пустелі', !!tr && biomeOf(tr.x, tr.y) === 2, tr && [Math.round(tr.x), Math.round(tr.y)]);
    let inDesert = true; for (let i = 0; i < 300; i++) { go(0.1); if (T.trader && biomeOf(T.trader.x, T.trader.y) !== 2) inDesert = false; }
    ok('гуляє тільки пустелею', inDesert && !!T.trader);
    T.p.x = T.trader.x + 40; T.p.y = T.trader.y; ok('здалеку купити не можна', buy(T) === 'far');
    T.p.x = T.trader.x + 6; T.p.y = T.trader.y; T.metal = 99; T.bp = 9; ok('мало металу — не продає й нічого не бере', buy(T) === 'poor' && T.metal === 99 && T.bp === 9 && T.sbp === 0);
    T.metal = 120; T.bp = 6; T.events.length = 0; go(0.05, { use: true }); T.p.x = T.trader.x + 6; T.p.y = T.trader.y;
    ok('E поруч — купив за 100 металу + 5 схем', T.sbp === 1 && T.metal === 20 && T.bp === 1 && T.trader.sold, [T.sbp, T.metal, T.bp]);
    T.metal = 500; T.bp = 50; ok('друга схема за зустріч — ні', buy(T) === 'sold' && T.sbp === 1 && T.metal === 500);
    go(5); ok('після покупки скоро йде, наступний — за 1,5–2,5 хв', !T.trader && T.traderT >= 85 && T.traderT <= 150, Math.round(T.traderT));
    spawnTrader(T); go(TRADER.stay - 1); const still = !!T.trader; go(2); ok('без покупки гуляє хвилину й іде', still && !T.trader);
    ok('особливі схеми зберігаються', newGame({ sbp: 2 }).sbp === 2 && newGame().sbp === 0); void nearTrader; }
  // другий персонаж ПАВУК: відкрити раз за особливу схему + 3 звичайні, швидший (26) і слабший (60 ХП)
  { const H = newGame(), walk = () => { H.bots.length = 0; H.p.x = 0; H.p.y = 24; step(H, 1, { mx: 1 }); return H.p.x; };
    ok('на старті граєш за ЯЙЦЕ, ПАВУК закритий', H.hero === 'egg' && !H.heroes.includes('spider') && setHero(H, 'spider') === 'locked' && H.hero === 'egg');
    H.sbp = 1; H.bp = 2; ok('без 3 схем ПАВУКА не відкрити', unlockHero(H, 'spider') === 'poor' && H.sbp === 1 && H.bp === 2);
    H.sbp = 0; H.bp = 9; ok('без особливої схеми теж ні', unlockHero(H, 'spider') === 'poor' && H.bp === 9);
    H.sbp = 1; H.bp = 4; ok('відкрити ПАВУКА: -1 особлива, -3 схеми', unlockHero(H, 'spider') === 'ok' && H.sbp === 0 && H.bp === 1 && H.heroes.includes('spider'));
    ok('вдруге платити не треба', unlockHero(H, 'spider') === 'have' && H.bp === 1);
    const e = walk(); setHero(H, 'spider'); const sx = walk();
    ok('ПАВУК швидший за ЯЙЦЕ: 26 проти 18', Math.abs(e - 18) < 0.5 && Math.abs(sx - 26) < 0.5, [Math.round(e), Math.round(sx)]);
    ok('у ПАВУКА 60 ХП', H.p.max === 60 && H.p.hp <= 60 && HEROES.spider.hp === 60);
    setHero(H, 'egg'); ok('назад на ЯЙЦЕ — знову 100 ХП', H.hero === 'egg' && H.p.max === 100);
    setHero(H, 'spider'); const G3 = newGame(JSON.parse(JSON.stringify({ heroes: H.heroes, hero: H.hero })));
    ok('персонаж зберігається', G3.hero === 'spider' && G3.p.max === 60 && G3.heroes.includes('spider'));
    ok('без відкритого ПАВУКА збереження не вмикає його', newGame({ hero: 'spider' }).hero === 'egg'); }
  // зламані роботи в пустелі: 3 штуки, Q розбирає за 4 удари, багато металу й 1–2 схеми, новий — через 3 хв
  { const Z = newGame(); Z.bots.length = 0;
    ok('у пустелі 3 зламані роботи', Z.wrecks.length === WRECK.n && Z.wrecks.every((w) => biomeOf(w.x, w.y) === 2));
    const w = Z.wrecks[0]; Z.p.x = w.x + 6; Z.p.y = w.y - 3; Z.items.length = 0;
    for (let i = 0; i < 3; i++) { Z.p.cd = 0; hit(Z); } ok('після 3 ударів ще лежить', Z.wrecks.includes(w) && w.hp === 10, w.hp);
    Z.p.cd = 0; hit(Z); const met = Z.items.filter((x) => x.kind === 'metal').length, bp = Z.items.filter((x) => x.kind === 'bp').length;
    ok('4-й удар розбирає: 8–12 металу й 1–2 схеми', !Z.wrecks.includes(w) && met >= 8 && met <= 12 && bp >= 1 && bp <= 2, [met, bp]);
    const hp0 = Z.p.hp; for (let i = 0; i < 40; i++) { Z.bots.length = 0; step(Z, 0.05, {}); } ok('зламані не б\'ються', Z.p.hp >= hp0);
    ok('новий з\'явиться через 3 хв', Z.wrecks.length === 2 && Z.wreckWait.length === 1); for (let i = 0; i < 1800; i++) { Z.bots.length = 0; Z.p.hp = 100; step(Z, 0.1, {}); }
    ok('через 3 хв знову 3, і новий у пустелі', Z.wrecks.length === 3 && Z.wrecks.every((x) => biomeOf(x.x, x.y) === 2));
    const e = { ...newGame().bots[0], x: Z.wrecks[0].x + 4, y: Z.wrecks[0].y - 3, hp: 100 }; Z.bots.push(e); Z.p.x = Z.wrecks[0].x + 6; Z.p.y = Z.wrecks[0].y - 3; Z.p.cd = 0; const hw = Z.wrecks[0].hp; hit(Z);
    ok('коли поруч ворог — Q б\'є ворога, а не зламаного', e.hp === 90 && Z.wrecks[0].hp === hw); void makeWreck; void breakWreck; }
  // уламки й бар'єр: уламки в пустелі, ПРОБІЛ — підняти; 5 уламків — бар'єр; вороги не проходять і не б'ють крізь нього, а ми проходимо
  { const B = newGame(), tick = (t, inp = {}) => { for (let i = 0; i < t * 20; i++) step(B, 0.05, inp); };
    ok('у пустелі 10 уламків', B.scraps.length === JUNK.n && B.scraps.every((j) => biomeOf(j.x, j.y) === 2));
    B.bots.length = 0; const j = B.scraps[0]; B.p.x = j.x + 3; B.p.y = j.y; B.items.length = 0; pick(B);
    ok('ПРОБІЛ біля уламка — +1 уламок', B.junk === 1 && !B.scraps.includes(j) && B.scrapWait.length === 1);
    for (let i = 0; i < 900; i++) { B.bots.length = 0; B.p.hp = 100; step(B, 0.05, {}); } ok('через 40 с уламок з\'являється знову', B.scraps.length === JUNK.n);
    B.junk = 4; B.p.x = 200; B.p.y = 0; ok('мало уламків — бар\'єр не ставиться', placeWall(B) === 'poor' && B.junk === 4);
    B.junk = 7; B.p.dx = 1; B.p.dy = 0; const w = placeWall(B);
    ok('йдеш праворуч — бар\'єр стає праворуч уздовж, -5 уламків', w.v && w.x === 212 && w.y === 0 && B.junk === 2, w);
    B.junk = 5; B.p.dx = 0; B.p.dy = -1; const w2 = placeWall(B); ok('йдеш угору — бар\'єр лягає впоперек угорі', !w2.v && w2.x === 200 && w2.y === -12);
    B.junk = 5; B.p.x = 0; B.p.y = 10; B.p.dx = 1; B.p.dy = 0; ok('біля верстака не можна', placeWall(B) === 'bench' && B.junk === 5);
    // ворог біжить на гравця крізь бар'єр — впирається й не б'є
    B.walls.length = 0; B.walls.push({ x: 200, y: 0, v: true }); B.p.x = 194; B.p.y = 0; B.p.hp = 100; B.mine.length = 0; B.towers.length = 0;
    const e = { ...newGame().bots.find((o) => o.b === 2), x: 230, y: 0, cd: 0 }; B.bots.length = 0; B.bots.push(e);
    for (let i = 0; i < 80; i++) { step(B, 0.05, {}); B.p.x = 194; B.p.y = 0; }
    ok('ворог не проходить крізь бар\'єр', e.x >= 200 + JUNK.thick / 2 + JUNK.body - 0.01, Math.round(e.x * 10) / 10);
    ok('і не б\'є гравця через бар\'єр', B.p.hp >= 100 - 0.5, B.p.hp);
    B.bots.length = 0; B.p.x = 190; B.p.y = 0; tick(1, { mx: 1 }); ok('гравець проходить крізь бар\'єр', B.p.x > 205, Math.round(B.p.x));
    const G4 = newGame(JSON.parse(JSON.stringify({ junk: 3, walls: [{ x: 5, y: 6, v: true }] }))); ok('уламки й бар\'єри зберігаються', G4.junk === 3 && G4.walls.length === 1 && G4.walls[0].v);
    const o = { x: 200, y: 3 }; pushOut(o, { x: 200, y: 0, v: false }); ok('виштовхує вбік від бар\'єра', Math.abs(o.y) >= JUNK.thick / 2 + JUNK.body - 0.01);
    ok('blocked бачить бар\'єр між двома точками', blocked({ walls: [{ x: 0, y: 0, v: true }] }, { x: -10, y: 0 }, { x: 10, y: 0 }) && !blocked({ walls: [{ x: 0, y: 0, v: true }] }, { x: -10, y: 30 }, { x: 10, y: 30 })); void makeScrap; }
  out.push('ГОТОВО');
}
