// Меню верстака (за ескізом користувача): зверху 10 шаблонів, ліворуч назва й картинка робота з аксесуарами,
// посередині код, праворуч список функцій, який можна сховати стрілкою.
import * as A from './art.js';
import { FN, ACC_NAME, ACC_HELP, MAX_LINES, priceOf, lines, build } from './game.js';
import { pixelText } from './font.js';

const $ = (id) => document.getElementById(id);
const T = (t, k = 2, c = '#fff') => pixelText(t, k, c);
const img = (c, k) => { const q = document.createElement('canvas'); q.width = c.width * k; q.height = c.height * k; const x = q.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, q.width, q.height); q.className = 'pic'; return q; };
const tall = () => matchMedia('(max-aspect-ratio: 1/1), (max-height: 480px)').matches;   // телефон — дрібніше
let g = null, cur = 0, draft = null, target = null, wantCond = null, folded = false, hover = -1, say = () => {};

export function isOpen() { return !$('bench').hidden; }
export function open(game, toast) {
  g = game; say = toast; target = null; wantCond = null;
  $('bench').hidden = false; render();
}
export function close() { $('bench').hidden = true; }

// шаблон, який зараз на екрані (порожня клітинка — чернетка, що збережеться з першою зміною)
const tpl = () => g.tpl[cur] ?? (draft ??= { name: `РОБОТ ${cur + 1}`, prog: [], acc: [] });
const keep = () => { if (!g.tpl[cur]) { g.tpl[cur] = tpl(); draft = null; } };

function render() { slots(); left(); code(); fns(); $('bench').classList.toggle('folded', folded); }

function slots() {
  const box = $('slots'); box.innerHTML = '';
  g.tpl.forEach((t, i) => {
    const b = document.createElement('button'); b.className = 'slot' + (i === cur ? ' on' : '') + (t ? '' : ' empty');
    if (t) b.append(img(A.robotPic(t.acc).img, 1)); else b.innerHTML = T(String(i + 1), 2, '#d8cfc8');
    b.onclick = () => { cur = i; draft = null; target = null; wantCond = null; render(); };
    b.onpointerenter = () => { hover = i; left(); }; b.onpointerleave = () => { hover = -1; left(); };
    box.append(b);
  });
}

function left() {
  const t = hover >= 0 ? (g.tpl[hover] ?? { name: 'ПОРОЖНЬО', acc: [] }) : tpl();
  // назва робота, на який наводишся (слова користувача); натиснути — перейменувати
  $('rname').innerHTML = T(t.name, 3, '#ffe08a');
  $('rname').onclick = () => { if (hover >= 0) return; const n = prompt('Назва робота', tpl().name); if (n == null) return; const clean = n.toUpperCase().replace(/[^А-ЯҐЄІЇ0-9 '!?-]/g, '').trim().slice(0, 14); if (clean) { keep(); tpl().name = clean; render(); } };
  const pic = $('rpic'); pic.innerHTML = ''; pic.append(img(A.robotPic(t.acc).img, tall() ? 3 : innerWidth > 700 && innerHeight > 500 ? 6 : 4));
  if (hover >= 0) return;
  // аксесуари: ✓ / ✗ біля кожного (як на картинці користувача)
  const box = $('accs'); box.innerHTML = '';
  for (const a of A.ACC) {
    const on = tpl().acc.includes(a), b = document.createElement('button'); b.className = 'acc' + (on ? ' on' : ''); b.title = `${ACC_NAME[a]}: ${ACC_HELP[a]}`;
    b.append(img(A.icons[on ? 'yes' : 'no'], 1), img(A.icons[a], tall() ? 1 : 2));
    b.onclick = () => { keep(); const L = tpl().acc; if (on) L.splice(L.indexOf(a), 1); else L.push(a); say(on ? `${ACC_NAME[a]} ЗНЯТО` : `${ACC_NAME[a]}: ${ACC_HELP[a]}`, '#ffe08a'); render(); };
    box.append(b);
  }
  const c = priceOf(tpl().acc), okM = g.metal >= c.metal, okB = g.bp >= c.bp;
  $('price').innerHTML = '';
  $('price').append(img(A.metal, 3)); $('price').insertAdjacentHTML('beforeend', T(`${c.metal}`, 2, okM ? '#fff' : '#ff7a64'));
  if (c.bp) { $('price').append(img(A.blueprint, 2)); $('price').insertAdjacentHTML('beforeend', T(`${c.bp}`, 2, okB ? '#fff' : '#ff7a64')); }
  const bb = $('b-build'); bb.innerHTML = T('СТВОРИТИ РОБОТА', 2); bb.classList.toggle('poor', !(okM && okB));
  bb.onclick = () => {
    if (!lines(tpl().prog)) { say('СПЕРШУ ДАЙ РОБОТУ КОД', '#ff7a64'); return; }
    keep(); const r = build(g, cur);
    if (r === 'poor') say(!okM ? `ТРЕБА ${c.metal} МЕТАЛУ` : `ТРЕБА ${c.bp} КРЕСЛЕНЬ`, '#ff7a64');
    else if (r && r !== 'empty') { say(`${r.name} ГОТОВИЙ!`, '#a6f08a'); render(); }
  };
}

// ---------- код ----------
function code() {
  const box = $('code'); box.innerHTML = ''; const prog = tpl().prog;
  if (!prog.length) {
    // порожньо — велика кнопка «Створити код» (слова користувача)
    const b = document.createElement('button'); b.className = 'big make'; b.innerHTML = T('СТВОРИТИ КОД', 3);
    b.onclick = () => { folded = false; render(); say('ОБИРАЙ ФУНКЦІЇ СПРАВА', '#ffe08a'); }; box.append(b); return;
  }
  const walk = (body, depth) => {
    for (const n of body) {
      const row = document.createElement('div'); row.className = 'ln' + (n.body ? ' blk' : '') + (n === target ? ' target' : ''); row.style.paddingLeft = 8 + depth * 22 + 'px';
      const f = FN[n.f], txt = n.body ? `${f.t} ${FN[n.c].t}:` : f.t;
      row.innerHTML = T(txt, 2, n.body ? '#ffe08a' : f.soon ? '#9a8f8a' : '#fff');
      if (n.body) row.onclick = () => { target = target === n ? null : n; code(); };
      const x = document.createElement('button'); x.className = 'del'; x.innerHTML = T('Х', 2, '#ff7a64');
      x.onclick = (e) => { e.stopPropagation(); keep(); body.splice(body.indexOf(n), 1); if (target && !has(tpl().prog, target)) target = null; render(); };
      row.append(x); box.append(row);
      if (n.body) { walk(n.body, depth + 1); if (n === target) hint(depth + 1); }
    }
  };
  const hint = (depth) => { const h = document.createElement('div'); h.className = 'here'; h.style.marginLeft = 8 + depth * 22 + 'px'; h.innerHTML = T('+ СЮДИ', 2, '#ffe08a'); box.append(h); };
  walk(prog, 0); if (!target) hint(0);
}
const has = (body, n) => body.some((x) => x === n || (x.body && has(x.body, n)));

function add(node) {
  keep(); const prog = tpl().prog;
  if (lines(prog) + 1 > MAX_LINES) { say(`НЕ БІЛЬШЕ ${MAX_LINES} РЯДКІВ`, '#ff7a64'); return; }
  (target ? target.body : prog).push(node);
  if (node.body) target = node;   // нова умова — далі додаємо всередину неї
  render(); const box = $('code'); box.scrollTop = box.scrollHeight;
}

// ---------- функції (праворуч, ховаються стрілкою) ----------
function fns() {
  $('fold').innerHTML = T(folded ? '<' : '>', 3); $('fold').onclick = () => { folded = !folded; render(); };
  const box = $('fnlist'); box.innerHTML = '';
  const head = (t) => { const h = document.createElement('div'); h.className = 'fh'; h.innerHTML = T(t, 2, '#ffe08a'); box.append(h); };
  const btn = (id) => {
    const f = FN[id], need = f.need && !tpl().acc.includes(f.need), b = document.createElement('button');
    b.className = 'fn' + (f.cond ? ' cond' : '') + (f.box ? ' boxf' : '') + (f.soon || need ? ' off' : '') + (wantCond && f.cond ? ' pick' : '') + (wantCond === id ? ' on' : '');
    b.innerHTML = T(f.t + (f.soon ? ' ?' : ''), 2, f.soon || need ? '#bdb2ad' : '#fff');
    if (need) b.append(img(A.icons[f.need], 1));
    b.onclick = () => {
      if (f.soon) { say(`${f.t}: ЩЕ НЕ ПРИДУМАНО, ЩО ЦЕ`, '#ffe08a'); return; }
      if (f.box) { wantCond = wantCond === id ? null : id; fns(); if (wantCond) say('ТЕПЕР ОБЕРИ УМОВУ', '#ffe08a'); return; }
      if (f.cond) { add({ f: wantCond || 'if', c: id, body: [] }); wantCond = null; return; }
      if (need) { say(`ПОТРІБЕН ${ACC_NAME[f.need]}`, '#ff7a64'); return; }
      add({ f: id });
    };
    box.append(b);
  };
  head('УМОВИ'); for (const id of ['if', 'until']) btn(id); for (const id of Object.keys(FN)) if (FN[id].cond) btn(id);
  head('ДІЇ'); for (const id of Object.keys(FN)) if (!FN[id].cond && !FN[id].box) btn(id);
}
