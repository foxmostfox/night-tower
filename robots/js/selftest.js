// Самоперевірка (?test): правила гри без людини. Результат — у window.__out (рядки PASS/FAIL).
import { newGame, step, hit, kill, pick, biomeOf, spotIn, HALF, ROBO, NO_SPAWN, SEE, PICK_R } from './game.js';
export async function run({ setG }) {
  const out = window.__out = [], ok = (n, c, v = '') => out.push(`${c ? 'PASS' : 'FAIL'} ${n}${c ? '' : ' → ' + v}`);
  const g = newGame(); setG(g); const run = (s, i = {}) => { for (let t = 0; t < s; t += 0.02) step(g, 0.02, i); };
  ok('біоми — квадрат у квадраті', biomeOf(0, 0) === 0 && biomeOf(149, -149) === 0 && biomeOf(151, 0) === 1 && biomeOf(0, 299) === 1 && biomeOf(-301, 0) === 2 && biomeOf(440, 440) === 2);
  const by = (b) => g.bots.filter((o) => o.b === b);
  ok('роботів 10 / 20 / 30', by(0).length === 10 && by(1).length === 20 && by(2).length === 30, [0, 1, 2].map((b) => by(b).length));
  ok('ніхто не з’являється ближче 60 до центру', g.bots.every((o) => Math.hypot(o.x, o.y) >= NO_SPAWN), Math.min(...g.bots.map((o) => Math.hypot(o.x, o.y))));
  ok('ХП роботів 100 / 150 / 200', [0, 1, 2].every((b) => by(b).every((o) => o.max === ROBO[b].hp)));
  let s = spotIn(0); ok('точка появи в своєму біомі', biomeOf(s.x, s.y) === 0 && Math.hypot(s.x, s.y) >= NO_SPAWN);
  // гравець ходить
  const x0 = g.p.x; run(1, { mx: 1 }); ok('гравець іде праворуч', g.p.x > x0 + 15, g.p.x - x0);
  run(60, { mx: 1 }); ok('за край карти не вийти', g.p.x <= HALF[2], g.p.x);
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
  { g.items.length = 0; g.wait.length = 0; g.bots.length = 0; g.metal = 0; g.p.x = 100; g.p.y = 0; for (const q of g.piles) if (Math.hypot(q.x - 100, q.y) < 40) q.y += 80; const o = { ...newGame().bots.find((q) => q.b === 1), x: 100, y: 0 }; g.bots.push(o); kill(g, o); run(1); const n = g.items.length; pick(g); run(2);
    ok('пробіл збирає метал (у 2 біомі шматок по 2)', g.items.length === 0 && g.metal >= 8 && g.metal % 2 === 0, g.metal + ' ' + n); }
  { const q = g.piles[0]; g.p.x = q.x; g.p.y = q.y; g.bots.length = 0; const m = g.metal, l = q.left; pick(g); run(1); ok('груда заліза дає метал по шматку', g.metal === m + 1 && q.left === l - 1, g.metal - m); }
  { g.wait.length = 0; const n = g.bots.length; const o = { ...newGame().bots[0], x: 300, y: 300 }; g.bots.push(o); kill(g, o); run(9); ok('зламаний робот повертається', g.bots.length === n + 1, g.bots.length - n); }
  { g.p.x = 0; g.p.y = 5; g.events.length = 0; step(g, 0.02, { use: true }); ok('E біля верстака', g.events.some((e) => e.t === 'bench')); }
  { g.p.hp = 3; g.p.x = 200; const o = { ...newGame().bots.find((q) => q.b === 1), x: 202, y: 0 }; g.bots.push(o); o.cd = 0; o.chase = true; const m = g.metal; run(0.2); ok('загинув — знову біля верстака, метал лишився', Math.hypot(g.p.x, g.p.y) < 30 && g.p.hp > 90 && g.metal === m); }
  { const k = g.kills, o = { ...newGame().bots[0], x: 300, y: 300 }; g.bots.push(o); kill(g, o); ok('поломки рахуються для рейтингу', g.kills === k + 1); }
  ok('радіус збирання не завеликий', PICK_R <= 14);
  out.push('ГОТОВО');
}
