// Меню верстака (за ескізом користувача): зверху 10 шаблонів, ліворуч назва й картинка робота з аксесуарами,
// посередині код, праворуч список функцій, який можна сховати стрілкою.
import * as A from './art.js';
import { FN, ACC_NAME, ACC_HELP, MAX_LINES, MODS, MOD_SLOTS, slotCost, priceOf, lines, build, buildSpire, HEROES, unlockHero, setHero, UNLOCK, isOpen as blockOpen, unlock } from './game.js';
import { pixelText } from './font.js';

const $ = (id) => document.getElementById(id);
const T = (t, k = 2, c = '#fff') => pixelText(t, k, c);
const img = (c, k) => { const q = document.createElement('canvas'); q.width = c.width * k; q.height = c.height * k; const x = q.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, q.width, q.height); q.className = 'pic'; return q; };
const tall = () => matchMedia('(max-aspect-ratio: 1/1), (max-height: 480px)').matches;   // телефон — дрібніше
let g = null, cur = 0, draft = null, target = null, folded = false, hover = -1, say = () => {};
let coding = false;   // true — код на весь екран (просив користувач), false — екран робота
let sp = false;       // розділ ШПИЛІ (просив користувач: новий розділ у бандурині)
let hr = false;       // розділ ГЕРОЇ: ЯЙЦЕ й ПАВУК (другий персонаж)
const HL = Object.keys(HEROES), heroPic = (id) => (id === 'spider' ? A.spider : A.player);
const L = () => (sp ? g.stpl : g.tpl);   // шаблони розділу, який відкрито

export function isOpen() { return !$('bench').hidden; }
export function open(game, toast) {
  g = game; say = toast; target = null; coding = false;
  $('bench').hidden = false; render();
}
export function close() { $('bench').hidden = true; }
// з коду ✕ повертає до робота; true — повернулися, меню лишається відкритим
export function back() { if (!coding) return false; coding = false; target = null; render(); return true; }

// шаблон, який зараз на екрані (порожня клітинка — чернетка, що збережеться з першою зміною)
const tpl = () => L()[cur] ?? (draft ??= sp ? { name: `ШПИЛЬ ${cur + 1}`, prog: [], spire: true } : { name: `РОБОТ ${cur + 1}`, prog: [], acc: [], mods: [] });
const keep = () => { if (!L()[cur]) { L()[cur] = tpl(); draft = null; } };
const pic = (t, k) => img(sp ? A.spire : A.robotPic(t.acc).img, k);

function render() {
  slots(); left(); code(); fns(); $('bench').classList.toggle('folded', folded); $('bench').classList.toggle('coding', coding);
  $('b-close').innerHTML = T(coding ? '<' : 'Х', 3); $('b-close').setAttribute('aria-label', coding ? 'Назад до робота' : 'Закрити');
}

function slots() {
  const box = $('slots'); box.innerHTML = ''; box.classList.toggle('sp', sp); box.classList.toggle('hr', hr);
  // перемикачі на два інші розділи: РОБОТИ / ШПИЛІ / ГЕРОЇ
  const mode = hr ? 'hr' : sp ? 'sp' : 'rb', TABS = { rb: ['РОБОТИ', A.own.img, ' back'], sp: ['ШПИЛІ', A.spire, ''], hr: ['ГЕРОЇ', A.player, ' hero'] };
  for (const m of ['rb', 'sp', 'hr']) if (m !== mode) {
    const [t, pc, cls] = TABS[m], tb = document.createElement('button'); tb.className = 'slot tab' + cls; tb.title = t;
    tb.append(img(pc, 1)); tb.insertAdjacentHTML('beforeend', T(t, 2));
    tb.onclick = () => { sp = m === 'sp'; hr = m === 'hr'; cur = hr ? HL.indexOf(g.hero) : 0; draft = null; target = null; coding = false; hover = -1; render(); };
    box.append(tb);
  }
  if (hr) {
    HL.forEach((id, i) => { const b = document.createElement('button'); b.className = 'slot' + (i === cur ? ' on' : '') + (g.heroes.includes(id) ? '' : ' locked'); b.title = HEROES[id].name; b.append(img(heroPic(id), 1)); b.onclick = () => { cur = i; render(); }; box.append(b); });
    return;
  }
  L().forEach((t, i) => {
    const b = document.createElement('button'); b.className = 'slot' + (i === cur ? ' on' : '') + (t ? '' : ' empty');
    if (t) b.append(pic(t, 1)); else b.innerHTML = T(String(i + 1), 2, '#d8cfc8');
    b.onclick = () => { cur = i; draft = null; target = null; render(); };
    b.onpointerenter = () => { hover = i; left(); }; b.onpointerleave = () => { hover = -1; left(); };
    box.append(b);
  });
}

function left() {
  if (hr) { heroLeft(); return; }
  $('b-code').hidden = false;
  const t = hover >= 0 ? (L()[hover] ?? { name: 'ПОРОЖНЬО', acc: [] }) : tpl();
  // назва робота, на який наводишся (слова користувача); натиснути — перейменувати
  $('rname').innerHTML = T(t.name, 3, '#ffe08a');
  $('rname').onclick = () => { if (hover >= 0) return; const n = prompt('Назва робота', tpl().name); if (n == null) return; const clean = n.toUpperCase().replace(/[^А-ЯҐЄІЇ0-9 '!?-]/g, '').trim().slice(0, 14); if (clean) { keep(); tpl().name = clean; render(); } };
  const big = innerWidth > 700 && innerHeight > 500; $('rpic').innerHTML = ''; $('rpic').append(pic(t, sp ? (big ? 6 : 3) : big ? 8 : 5));
  if (hover >= 0) return;
  $('accs').hidden = $('mods').hidden = sp;   // у шпиля немає аксесуарів і модулів
  if (sp) { spireLeft(); return; }
  // аксесуари: ✓ / ✗ біля кожного (як на картинці користувача)
  const box = $('accs'); box.innerHTML = '';
  for (const a of A.ACC) {
    const on = tpl().acc.includes(a), b = document.createElement('button'); b.className = 'acc' + (on ? ' on' : ''); b.title = `${ACC_NAME[a]}: ${ACC_HELP[a]}`;
    b.append(img(A.icons[on ? 'yes' : 'no'], 1), img(A.icons[a], tall() ? 1 : 2));
    b.onclick = () => { keep(); const L = tpl().acc; if (on) L.splice(L.indexOf(a), 1); else L.push(a); say(on ? `${ACC_NAME[a]} ЗНЯТО` : `${ACC_NAME[a]}: ${ACC_HELP[a]}`, '#ffe08a'); render(); };
    box.append(b);
  }
  // МОДУЛІ: слоти (кожен наступний удвічі дорожчий), натиснути на модуль — покласти в слот, на слот — вийняти
  const mb = $('mods'); mb.innerHTML = '';
  const ms = tpl().mods ??= [], row = el('div', 'mrow');
  row.insertAdjacentHTML('beforeend', T('МОДУЛІ', 2, '#ffe08a'));
  ms.forEach((m, i) => { const b = el('button', 'mslot on'); b.title = `${MODS[m].t}: ${MODS[m].help}`; b.append(ico(MODS[m].ico)); b.onclick = () => { keep(); ms.splice(i, 1); say(`${MODS[m].t} ВИЙНЯТО`, '#ffe08a'); render(); }; row.append(b); });
  for (let i = ms.length; i < MOD_SLOTS; i++) { const b = el('span', 'mslot'); b.append(img(A.metal, 2)); b.insertAdjacentHTML('beforeend', T(String(slotCost(i)), 2, '#d8cfc8')); row.append(b); }
  const pick = el('div', 'mrow');
  for (const m in MODS) {
    const b = el('button', 'mpick'); b.title = `${MODS[m].t}: ${MODS[m].help}`; b.append(ico(MODS[m].ico)); b.insertAdjacentHTML('beforeend', T(MODS[m].t, 2));
    b.onclick = () => { if (ms.length >= MOD_SLOTS) { say('УСІ СЛОТИ ЗАЙНЯТІ', '#ff7a64'); return; } keep(); const i = ms.length; ms.push(m); say(`${MODS[m].t}: ${MODS[m].help}`, '#a6f08a'); render(); };
    pick.append(b);
  }
  mb.append(row, pick);
  const c = priceOf(tpl()), okM = g.metal >= c.metal, okB = g.bp >= c.bp;
  $('price').innerHTML = '';
  $('price').append(img(A.metal, 3)); $('price').insertAdjacentHTML('beforeend', T(`${c.metal}`, 2, okM ? '#fff' : '#ff7a64'));
  if (c.bp) { $('price').append(img(A.blueprint, 2)); $('price').insertAdjacentHTML('beforeend', T(`${c.bp}`, 2, okB ? '#fff' : '#ff7a64')); }
  const has = lines(tpl().prog) > 0, bc = $('b-code');
  bc.innerHTML = T(has ? 'ЗМІНИТИ КОД' : 'СТВОРИТИ КОД', 2); bc.classList.toggle('fresh', !has);
  bc.onclick = () => { keep(); coding = true; folded = false; target = null; render(); if (!has) say(matchMedia('(max-aspect-ratio: 1/1)').matches ? 'ПЕРЕТЯГУЙ БЛОКИ ЗНИЗУ СЮДИ' : 'ПЕРЕТЯГУЙ БЛОКИ СПРАВА СЮДИ', '#ffe08a'); };
  const bb = $('b-build'); bb.innerHTML = T('СТВОРИТИ РОБОТА', 2); bb.classList.toggle('poor', !(okM && okB));
  bb.onclick = () => {
    if (!lines(tpl().prog)) { say('СПЕРШУ ДАЙ РОБОТУ КОД', '#ff7a64'); return; }
    keep(); const r = build(g, cur);
    if (r === 'poor') say(`ТРЕБА ${c.metal} МЕТАЛУ`, '#ff7a64');
    else if (r && r !== 'empty') { say(`${r.name} ГОТОВИЙ!`, '#a6f08a'); render(); }
  };
}

// розділ ГЕРОЇ: картинка, швидкість і ХП; ПАВУКА відкриваєш раз (особлива схема + 3 звичайні), далі перемикаєшся будь-коли
function heroLeft() {
  const id = HL[cur], h = HEROES[id], own = g.heroes.includes(id), now = g.hero === id;
  $('rname').innerHTML = T(h.name, 3, '#ffe08a'); $('rname').onclick = null;
  const big = innerWidth > 700 && innerHeight > 500; $('rpic').innerHTML = ''; $('rpic').append(img(heroPic(id), big ? 7 : 4));
  $('mods').hidden = true; $('b-code').hidden = true; $('accs').hidden = false; $('accs').innerHTML = T(`ШВИДКІСТЬ ${h.speed}   ХП ${h.hp}`, 2);
  const pr = $('price'), bb = $('b-build'); pr.innerHTML = '';
  if (!own) {
    const c = h.cost, ok1 = g.sbp >= c.sbp, ok2 = g.bp >= c.bp;
    pr.append(img(A.sblueprint, 2)); pr.insertAdjacentHTML('beforeend', T(`${c.sbp}`, 2, ok1 ? '#fff' : '#ff7a64'));
    pr.append(img(A.blueprint, 2)); pr.insertAdjacentHTML('beforeend', T(`${c.bp}`, 2, ok2 ? '#fff' : '#ff7a64'));
    bb.innerHTML = T('ВІДКРИТИ', 2); bb.classList.toggle('poor', !(ok1 && ok2));
    bb.onclick = () => { const r = unlockHero(g, id); if (r === 'poor') say(`ТРЕБА ${c.sbp} ОСОБЛИВУ СХЕМУ Й ${c.bp} ЗВИЧАЙНІ`, '#ff7a64'); else if (r === 'ok') { setHero(g, id); say(`${h.name} ВІДКРИТО! ТЕПЕР ТИ ${h.name}`, '#a6f08a'); render(); } };
  } else {
    bb.innerHTML = T(now ? 'ТИ ГРАЄШ ЗА НЬОГО' : 'ГРАТИ ЗА НЬОГО', 2); bb.classList.toggle('poor', now);
    bb.onclick = () => { if (now) return; setHero(g, id); say(`ТЕПЕР ТИ ${h.name}`, '#a6f08a'); render(); };
  }
}

// розділ ШПИЛІ: ціна, код, «створити шпиль» — збудований шпиль іде в сумку, а ставиш його на карті там, де стоїш
function spireLeft() {
  const c = priceOf(tpl()), ok = g.metal >= c.metal;
  $('price').innerHTML = ''; $('price').append(img(A.metal, 3)); $('price').insertAdjacentHTML('beforeend', T(`${c.metal}`, 2, ok ? '#fff' : '#ff7a64'));
  const has = lines(tpl().prog) > 0, bc = $('b-code');
  bc.innerHTML = T(has ? 'ЗМІНИТИ КОД' : 'СТВОРИТИ КОД', 2); bc.classList.toggle('fresh', !has);
  bc.onclick = () => { keep(); coding = true; folded = false; target = null; render(); };
  const bb = $('b-build'); bb.innerHTML = T('СТВОРИТИ ШПИЛЬ', 2); bb.classList.toggle('poor', !ok);
  bb.onclick = () => {
    if (!has) { say('СПЕРШУ ДАЙ ШПИЛЮ КОД', '#ff7a64'); return; }
    keep(); const r = buildSpire(g, cur);
    if (r === 'poor') say(`ТРЕБА ${c.metal} МЕТАЛУ`, '#ff7a64');
    else if (r === 'ok') { say('ШПИЛЬ ГОТОВИЙ! ВИЙДИ Й ПОСТАВ ЙОГО', '#a6f08a'); render(); }
  };
}

// ---------- код, як у Scratch: кольорові блоки-пазли, ЯКЩО / ПОКИ НЕ обгортають інші блоки, умови — шестикутники ----------
// колір і іконки кожного блока (кольори — як у Scratch)
const LOOK = {
  go_pile: ['#4c97ff', 'go', 'pile'], go_obj: ['#4c97ff', 'go', 'obj'], go_res: ['#4c97ff', 'go', 'res'], go_player: ['#4c97ff', 'go', 'player'], go_enemy: ['#4c97ff', 'go', 'enemy'], go_bot: ['#4c97ff', 'go', 'own'], go_band: ['#4c97ff', 'go', 'bench'], go_cold: ['#4c97ff', 'go', 'snow'], go_hot: ['#4c97ff', 'go', 'fire'],
  lure: ['#ff8c1a', 'enemy'], pull: ['#59c059', 'magnet'], make: ['#0fbd8c', 'res'],
  back: ['#ffab19', 'flag'], attack: ['#ff6680', 'sword'], collect: ['#59c059', 'bag'], heal: ['#cf63cf', 'kit'], stun: ['#9966ff', 'cone'], boom: ['#ff8c1a', 'boom'], build: ['#0fbd8c', 'gear'],
  c_res: ['#5cb1d6', 'res'], c_obj: ['#5cb1d6', 'obj'], c_band: ['#5cb1d6', 'bench'], c_full: ['#5cb1d6', 'heart'], c_bot: ['#5cb1d6', 'own'], c_player: ['#5cb1d6', 'player'], c_enemy: ['#5cb1d6', 'enemy'], c_temp: ['#5cb1d6', 'temp'],
  not: ['#59c059'], if: ['#ffab19', 'ask'], ifelse: ['#ffab19', 'ask'], or: ['#ffab19', 'dice'], until: ['#ffab19', 'loop'],
};
const ico = (n) => (A.blockIcons[n] ? img(A.blockIcons[n], 2) : img(A.icons[n], 1));
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
// вміст блока: іконки + напис
function face(id, into) { const [, ...ic] = LOOK[id]; for (const n of ic) into.append(ico(n)); into.insertAdjacentHTML('beforeend', T(FN[id].t, 2)); return into; }
function hexa(id) { const h = el('span', 'hex'); h.style.setProperty('--c', LOOK[id][0]); return face(id, h); }
const mkCond = (id) => (id === 'not' ? { f: 'not', c: null } : id === 'c_temp' ? { f: 'c_temp', n: 50 } : id);
const TEMPS = [100, 75, 50, 25];
// «ТЕМПЕРАТУРА < N»: натиснути на число — наступне (100, 75, 50, 25)
function tempHex(c, live) {
  const h = hexa('c_temp'), v = el('span', 'cslot pick', T(String(c ? c.n : 50), 2));
  if (live) v.onclick = (e) => { if (drag?.moved) return; e.stopPropagation(); keep(); c.n = TEMPS[(TEMPS.indexOf(c.n) + 1) % TEMPS.length]; code(); };
  h.append(v); return h;
}
// умова на екрані: звичайна — шестикутник; «НЕ» — зелений шестикутник з віконцем для ще однієї умови
function hexOf(c, live = true) {
  if (typeof c !== 'object') return hexa(c);
  if (c.f === 'c_temp') return tempHex(c, live);
  const h = el('span', 'hex not'); h.style.setProperty('--c', LOOK.not[0]); h.insertAdjacentHTML('beforeend', T('НЕ', 2));
  h.append(live ? slotEl(c) : el('span', 'cslot', T('УМОВА', 2, '#ffffff88'))); return h;
}
// віконце для умови (у ЯКЩО / ПОКИ НЕ або всередині НЕ): натиснути порожнє — далі обрана умова стане сюди; повне — прибрати умову
function slotEl(n) {
  const slot = el('span', 'cslot'); slot._node = n;
  if (n.c) slot.append(hexOf(n.c)); else slot.innerHTML = T('УМОВА', 2, '#ffffff88');
  if (n === target) slot.classList.add('hot');
  slot.onclick = (e) => { if (drag?.moved) return; e.stopPropagation(); if (n.c) { keep(); n.c = null; if (target && !has(tpl().prog, target) && !hasCond(tpl().prog, target)) target = null; render(); } else { target = n; code(); say(matchMedia('(max-aspect-ratio: 1/1)').matches ? 'ТЕПЕР ОБЕРИ УМОВУ ЗНИЗУ' : 'ТЕПЕР ОБЕРИ УМОВУ СПРАВА', '#ffe08a'); } };
  return slot;
}
const inCond = (c, x) => !!c && typeof c === 'object' && (c === x || inCond(c.c, x));
const hasCond = (body, x) => body.some((n) => inCond(n.c, x) || (n.body && hasCond(n.body, x)) || (n.else && hasCond(n.else, x)));
const noNeed = (id) => FN[id].need && !tpl().acc.includes(FN[id].need);

const where = new Map();   // масив рядків коду → його елемент на екрані (куди кидати блоки)
function code() {
  const box = $('code'); box.innerHTML = ''; where.clear();
  const pr = el('div', 'cname', T(`КОД: ${tpl().name}   ЦІНА: ${priceOf(tpl()).metal}`, 2, '#ffe08a')); pr.append(img(A.metal, 2)); box.append(pr);   // чий це код і скільки коштує (+5 за блок)
  const script = el('div', 'script');
  const hat = el('div', 'blk hat'); hat.style.setProperty('--c', '#ffbf00'); hat.append(ico('flag')); hat.insertAdjacentHTML('beforeend', T(sp ? 'КОЛИ ШПИЛЬ ПОСТАВЛЕНО' : 'КОЛИ РОБОТА СТВОРЕНО', 2)); script.append(hat);
  script.append(stack(tpl().prog));
  const cap = el('div', 'blk cap'); cap.style.setProperty('--c', '#ffab19'); cap.append(ico('loop')); cap.insertAdjacentHTML('beforeend', T('І ЗНОВУ ПО КОЛУ', 2)); script.append(cap);
  box.append(script);
  if (!tpl().prog.length) box.append(el('div', 'tip', T('ПЕРЕТЯГНИ БЛОК ПІД ПРАПОРЕЦЬ.\nВИКИНЬ БЛОК З КОДУ - ВІН ЗНИКНЕ', 2, '#d8cfc8')));
}
function stack(body) {
  const s = el('div', 'stack'); where.set(body, s); s._body = body;
  for (const n of body) s.append(block(n, body));
  return s;
}
function block(n, body) {
  const [col] = LOOK[n.f], b = el('div', 'blk' + (n.body ? ' c' : '') + (n === target ? ' target' : '') + (noNeed(n.f) ? ' off' : ''));
  b.style.setProperty('--c', col); b._node = n; b._body = body;
  if (n.body) {
    const top = el('div', 'bar'); top.append(ico(LOOK[n.f][1])); top.insertAdjacentHTML('beforeend', T(FN[n.f].t, 2));
    // віконце для умови (шестикутник)
    if (!FN[n.f].nocond) top.append(slotEl(n)); b.append(top);
    const inner = stack(n.body); inner.classList.add('inner'); if (!n.body.length) inner.append(el('div', 'empty'));
    b.append(inner);
    if (n.else) {   // друга половина: ІНАКШЕ
      const mid = el('div', 'bar mid'); mid.innerHTML = T(n.f === 'or' ? 'АБО' : 'ІНАКШЕ', 2); b.append(mid);
      const in2 = stack(n.else); in2.classList.add('inner'); if (!n.else.length) in2.append(el('div', 'empty')); b.append(in2);
    }
    b.append(el('div', 'bar bot'));
    top.onclick = () => { if (drag?.moved) return; target = target === n ? null : n; code(); };
  } else face(n.f, b);
  if (n.f === 'build') {
    // кого будувати: СЕБЕ або шаблон 1–10; натиснути — наступний
    const pick = el('span', 'cslot pick', T(n.n == null ? (sp ? 'ОБЕРИ РОБОТА' : 'СЕБЕ') : `${n.n + 1}: ${g.tpl[n.n]?.name ?? 'ПОРОЖНЬО'}`, 2));
    pick.onclick = (e) => { if (drag?.moved) return; e.stopPropagation(); keep(); n.n = n.n == null ? 0 : n.n >= 9 ? (sp ? 0 : null) : n.n + 1; code(); };   // шпиль «себе» не будує
    b.append(pick);
  }
  grab(b, { node: n, body });
  return b;
}
const has = (body, n) => body.some((x) => x === n || (x.body && has(x.body, n)) || (x.else && has(x.else, n)));
const box = (id) => (FN[id].two ? { f: id, c: null, body: [], else: [] } : { f: id, c: null, body: [] });
const mk = (id) => (FN[id].box ? box(id) : id === 'build' && sp ? { f: id, n: 0 } : { f: id });   // новий блок

// натиснути на блок справа — він стає в кінець коду (або всередину виділеного ЯКЩО / ПОКИ НЕ)
function add(node) {
  keep(); const prog = tpl().prog;
  if (lines(prog) + 1 > MAX_LINES) { say(`НЕ БІЛЬШЕ ${MAX_LINES} БЛОКІВ`, '#ff7a64'); return; }
  (target?.body ? target.body : prog).push(node);
  if (node.body) target = node;   // нова обгортка — далі додаємо всередину неї
  render();
}
function tapFn(id) {
  const f = FN[id];
  if (!blockOpen(g, id)) {   // закритий блок: натиснути — відкрити за схеми
    const r = unlock(g, id);
    if (r === 'poor') say(`ТРЕБА СХЕМ: ${UNLOCK[id]} - Є ${g.bp}`, '#ff7a64'); else { say(`ВІДКРИТО НОВИЙ БЛОК: ${f.t}`, '#a6f08a'); render(); }
    return;
  }
  if (f.cond) {   // умова: у порожнє віконце виділеної обгортки, інакше — нове ЯКЩО з нею
    if (target && !target.c && !FN[target.f]?.nocond) { keep(); target.c = mkCond(id); if (id === 'not') target = target.c; render(); return; }
    const n = { f: 'if', c: mkCond(id), body: [] }; add(n); if (id === 'not') { target = n.c; render(); } return;
  }
  if (noNeed(id)) { say(`ПОТРІБЕН ${ACC_NAME[f.need]}`, '#ff7a64'); return; }
  add(mk(id));
}

// ---------- перетягування (мишкою і пальцем) ----------
let drag = null, ghost = null, mark = null;
function grab(b, payload) {
  b.addEventListener('pointerdown', (e) => {
    if (e.button > 0 || drag) return; e.stopPropagation();
    drag = { x: e.clientX, y: e.clientY, id: e.pointerId, el: b, p: payload, moved: false, mouse: e.pointerType === 'mouse' };
    // пальцем: потримати — і тягнути в будь-який бік; або одразу тягнути вбік (вгору-вниз — це прокрутка)
    if (!drag.mouse) drag.hold = setTimeout(() => { if (drag && !drag.moved) begin(drag.x, drag.y); }, 320);
  });
}
function begin(x, y) {
  drag.moved = true; clearTimeout(drag.hold);
  const src = drag.el.classList.contains('c') ? drag.el : drag.el;
  ghost = src.cloneNode(true); ghost.classList.add('ghost'); ghost.classList.remove('target');
  const r = src.getBoundingClientRect(); drag.dx = x - r.left; drag.dy = y - r.top; ghost.style.width = r.width + 'px';
  $('bench').append(ghost); if (drag.p.node) drag.el.classList.add('moving');
  navigator.vibrate?.(15); follow(x, y);
}
function follow(x, y) {
  ghost.style.transform = `translate(${x - drag.dx}px, ${y - drag.dy}px)`;
  const t = dropAt(x, y); mark?.remove(); mark = null;
  document.querySelectorAll('#code .cslot.hot').forEach((s) => s.classList.remove('hot'));
  if (!t) return;
  if (t.slot) { t.slot.classList.add('hot'); return; }
  mark = el('div', 'drop'); const host = where.get(t.body); const kids = [...host.children].filter((k) => k.classList.contains('blk') && !k.classList.contains('moving'));
  const all = [...host.children].filter((k) => k.classList.contains('blk')); const before = all[t.index];
  if (before) host.insertBefore(mark, before); else host.append(mark);
  void kids;
}
// куди впаде блок під пальцем: {slot} — у віконце умови; {body, index} — між блоками; null — поза кодом (викинути)
function dropAt(x, y) {
  const hit = document.elementFromPoint(x, y); if (!hit || !hit.closest('#code')) return null;
  const cond = drag.p.fn ? FN[drag.p.fn].cond : false;
  if (cond) { const s = hit.closest('.cslot'); if (s && s._node) return { slot: s }; }
  const b = hit.closest('#code .blk:not(.hat):not(.cap)');
  if (b && !b.classList.contains('moving') && !(drag.p.node && drag.el.contains(b))) {
    const r = (b.querySelector(':scope > .bar') || b).getBoundingClientRect(), i = b._body.indexOf(b._node);
    if (b.classList.contains('c')) {
      if (hit.closest('.bar.bot') === b.querySelector(':scope > .bar.bot')) return { body: b._body, index: i + 1 };
      if (b._node.else && hit.closest('.bar.mid') === b.querySelector(':scope > .bar.mid')) return { body: b._node.else, index: 0 };
      if (y < r.top + r.height / 2) return { body: b._body, index: i };
      return { body: b._node.body, index: 0 };
    }
    return { body: b._body, index: y < r.top + r.height / 2 ? i : i + 1 };
  }
  const inner = hit.closest('.inner'); if (inner && !(drag.p.node && drag.el.contains(inner))) return { body: inner._body, index: inner._body.length };
  if (hit.closest('.hat')) return { body: tpl().prog, index: 0 };
  return { body: tpl().prog, index: tpl().prog.length };
}
function finish(x, y) {
  const t = dropAt(x, y), p = drag.p; ghost.remove(); ghost = null; mark?.remove(); mark = null;
  drag.el.classList.remove('moving');
  keep();
  if (p.fn) {   // новий блок зі списку
    const f = FN[p.fn];
    if (!t) return;
    if (!blockOpen(g, p.fn)) { say('БЛОК ЗАКРИТИЙ - НАТИСНИ НА НЬОГО', '#ff7a64'); return; }
    if (f.cond) { if (t.slot) t.slot._node.c = mkCond(p.fn); else ins(t, { f: 'if', c: mkCond(p.fn), body: [] }); }
    else if (noNeed(p.fn)) { say(`ПОТРІБЕН ${ACC_NAME[f.need]}`, '#ff7a64'); return; }
    else if (lines(tpl().prog) + 1 > MAX_LINES) { say(`НЕ БІЛЬШЕ ${MAX_LINES} БЛОКІВ`, '#ff7a64'); return; }
    else ins(t, mk(p.fn));
  } else {      // блок із коду: перенести або викинути
    const i = p.body.indexOf(p.node);
    if (!t || t.slot) { p.body.splice(i, 1); if (target && !has(tpl().prog, target)) target = null; say('БЛОК ВИКИНУТО', '#d8cfc8'); }
    else { p.body.splice(i, 1); ins(t.body === p.body && t.index > i ? { ...t, index: t.index - 1 } : t, p.node); }
  }
  render();
}
function ins(t, node) { t.body.splice(t.index, 0, node); }
addEventListener('pointermove', (e) => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!drag.moved) {
    if (Math.hypot(dx, dy) < 7) return;
    if (!drag.mouse && Math.abs(dy) > Math.abs(dx)) { clearTimeout(drag.hold); drag = null; return; }   // палець пішов угору-вниз — це прокрутка
    begin(e.clientX, e.clientY);
  }
  follow(e.clientX, e.clientY);
});
addEventListener('touchmove', (e) => { if (drag?.moved) e.preventDefault(); }, { passive: false });
const up = (e) => {
  if (!drag || e.pointerId !== drag.id) return; clearTimeout(drag.hold);
  if (drag.moved) { finish(e.clientX, e.clientY); setTimeout(() => { drag = null; }); }
  else { const p = drag.p; drag = null; if (p.fn && e.type === 'pointerup') tapFn(p.fn); }
};
addEventListener('pointerup', up); addEventListener('pointercancel', (e) => { if (drag && e.pointerId === drag.id && !drag.moved) { clearTimeout(drag.hold); drag = null; } });

// ---------- блоки справа (ховаються стрілкою) ----------
function fns() {
  $('fold').innerHTML = T(folded ? '<' : '>', 3); $('fold').onclick = () => { folded = !folded; render(); };
  const box = $('fnlist'); box.innerHTML = '';
  const head = (t, c) => { const h = el('div', 'fh'); h.innerHTML = `<i style="background:${c}"></i>` + T(t, 2, '#ffe08a'); box.append(h); };
  const put = (id) => {
    const f = FN[id], b = el('div', 'blk pal' + (f.box ? ' c' : '') + (noNeed(id) ? ' off' : ''));
    b.style.setProperty('--c', LOOK[id][0]);
    if (f.cond) { b.classList.add('hexwrap'); b.append(id === 'not' ? hexOf(mkCond(id), false) : id === 'c_temp' ? tempHex(null, false) : hexa(id)); }
    else if (f.box) { const top = el('div', 'bar'); top.append(ico(LOOK[id][1])); top.insertAdjacentHTML('beforeend', T(f.t, 2)); if (!f.nocond) top.append(el('span', 'cslot', T('УМОВА', 2, '#ffffff88'))); b.append(top, el('div', 'inner mini')); if (f.two) { const mid = el('div', 'bar mid'); mid.innerHTML = T(id === 'or' ? 'АБО' : 'ІНАКШЕ', 2); b.append(mid, el('div', 'inner mini')); } b.append(el('div', 'bar bot')); }
    else face(id, b);
    if (noNeed(id)) b.append(img(A.icons[f.need], 1));
    if (!blockOpen(g, id)) { b.classList.add('locked'); const l = el('span', 'lock'); l.append(ico('lock'), img(A.blueprint, 2)); l.insertAdjacentHTML('beforeend', T(String(UNLOCK[id]), 2)); b.append(l); }
    grab(b, { fn: id }); box.append(b);
  };
  // скільки схем є: ними відкриваються закриті блоки (із замочком)
  const bl = el('div', 'fh bpline'); bl.append(img(A.blueprint, 2)); bl.insertAdjacentHTML('beforeend', T(`СХЕМ: ${g.bp}`, 2, '#cfe3ff')); box.append(bl);
  head('КЕРУВАННЯ', '#ffab19'); put('if'); put('ifelse'); put('or'); put('until'); put('back');
  head('УМОВИ', '#5cb1d6'); for (const id of ['not', 'c_full', 'c_temp', 'c_enemy', 'c_player', 'c_bot', 'c_res', 'c_obj', 'c_band']) put(id);
  if (sp) { head('ДІЇ ШПИЛЯ', '#ff6680'); for (const id of ['lure', 'attack', 'pull', 'make', 'heal', 'stun', 'build']) put(id); return; }   // шпиль не ходить
  head('РУХ', '#4c97ff'); for (const id of ['go_enemy', 'go_player', 'go_bot', 'go_res', 'go_pile', 'go_obj', 'go_band', 'go_cold', 'go_hot']) put(id);
  head('ДІЇ', '#ff6680'); for (const id of ['attack', 'collect', 'heal', 'stun', 'build', 'boom']) put(id);
}
