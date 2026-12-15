// Піксельна графіка в стилі картинок користувача: текстури біомів, роботи, гравець, дерева, метал, креслення, верстак.
// Усе малюється в маленьких полотнах (1 піксель = 1 піксель арту), а потім збільшується без розмиття.
export const PX = 4;   // пікселів арту на один блок

let seed = 1;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; return [c, x]; };
const dot = (x, c, px, py, w = 1, h = 1) => { x.fillStyle = c; x.fillRect(px, py, w, h); };

// малюнок рядками: кожна літера — колір із палітри, «.» — порожньо
function sprite(rows, pal) {
  const [c, x] = canvas(rows[0].length, rows.length);
  rows.forEach((r, j) => [...r].forEach((k, i) => { if (pal[k]) dot(x, pal[k], i, j); }));
  return c;
}

// ---------- підлога ----------
// 0 — суха рожево-бура земля з тріщинами (центр), 1 — потріскана бруківка, 2 — оливкова трава (край, «зеленіє»)
const T = 64;
function dirtTile() {
  const [c, x] = canvas(T, T); dot(x, '#8e6f68', 0, 0, T, T);
  for (let i = 0; i < 160; i++) dot(x, rnd() < 0.5 ? '#866563' : '#8b6c66', rnd() * T | 0, rnd() * T | 0, 1 + (rnd() * 2 | 0), 1);
  for (let i = 0; i < 40; i++) dot(x, '#977870', rnd() * T | 0, rnd() * T | 0);
  // довгі навскісні тріщини, що переходять через край плитки
  for (let k = 0; k < 3; k++) { let px = rnd() * T, py = rnd() * T; for (let s = 0; s < 70; s++) { dot(x, '#745454', ((px % T) + T) % T | 0, ((py % T) + T) % T | 0, 2, 1); px += 1; py += rnd() < 0.55 ? -1 : 0; if (rnd() < 0.06) py += 1; } }
  return c;
}
function stoneTile() {
  // бруківка: комірки навколо випадкових точок (з урахуванням того, що плитка повторюється)
  const [c, x] = canvas(T, T), pts = []; for (let i = 0; i < 16; i++) pts.push([rnd() * T, rnd() * T]);
  const near = (px, py) => { let a = 1e9, b = 1e9, id = 0; pts.forEach(([qx, qy], i) => { for (const ox of [-T, 0, T]) for (const oy of [-T, 0, T]) { const d = Math.hypot(px - qx - ox, py - qy - oy); if (d < a) { b = a; a = d; id = i; } else if (d < b) b = d; } }); return [b - a, id]; };
  for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) { const [e, id] = near(i + 0.5, j + 0.5), up = near(i + 0.5, j - 1.5)[0]; let col = id % 3 === 0 ? '#79645f' : id % 3 === 1 ? '#76615c' : '#7c6762'; if (e < 1.6) col = '#5a4646'; else if (up < 1.6) col = '#685251'; else if (rnd() < 0.03) col = '#6c5754'; dot(x, col, i, j); }
  return c;
}
function grassTile() {
  const [c, x] = canvas(T, T); dot(x, '#7f7b5c', 0, 0, T, T);
  for (let i = 0; i < 90; i++) dot(x, rnd() < 0.5 ? '#767455' : '#7a7758', rnd() * T | 0, rnd() * T | 0, 2, 1);
  for (let i = 0; i < 26; i++) { const px = rnd() * T | 0, py = rnd() * T | 0, h = 3 + (rnd() * 3 | 0); dot(x, '#66684a', px, py, 1, h); if (rnd() < 0.4) dot(x, '#6b6b4c', px + 1, py + 1, 1, h - 1); }
  return c;
}
export let floor = [];

// ---------- роботи ----------
// спрайт користувача; у кожному біомі панцир свого кольору, а око злих роботів червоне
const SHELL = { '#ba9e7c': 0, '#b49a83': 1, '#9b7665': 2, '#927065': 3 }, LENS = { '#768f91': 0, '#5a6d73': 1, '#a0b1ab': 2 };
const SKINS = [
  { shell: ['#b07a5c', '#a87660', '#8a5a48', '#80543f'], lens: ['#c9503c', '#8a3326', '#f09a7a'] },   // іржавий
  { shell: ['#9aa6b0', '#a3aeb6', '#6f7c88', '#66727e'], lens: ['#d04a3a', '#8e2d22', '#ff9b84'] },   // сталевий
  { shell: ['#7f9a5a', '#86a062', '#5d7642', '#566e3c'], lens: ['#e0402e', '#9a2618', '#ff8a70'] },   // лісовий
  { shell: null, lens: null },                                                                          // свій (як на картинці)
];
const hex = (r, g, b) => '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('');
export const bots = [];
function skin(img, s) {
  const [c, x] = canvas(img.width, img.height); x.drawImage(img, 0, 0); if (!s.shell) return c;
  const d = x.getImageData(0, 0, c.width, c.height), a = d.data;
  for (let i = 0; i < a.length; i += 4) { const h = hex(a[i], a[i + 1], a[i + 2]), k = SHELL[h] ?? null, l = LENS[h] ?? null, to = k !== null ? s.shell[k] : l !== null ? s.lens[l] : null; if (to) { a[i] = parseInt(to.slice(1, 3), 16); a[i + 1] = parseInt(to.slice(3, 5), 16); a[i + 2] = parseInt(to.slice(5, 7), 16); } }
  x.putImageData(d, 0, 0); return c;
}
// білий силует — блимає, коли робота вдарили
function flash(src) { const [c, x] = canvas(src.width, src.height); x.drawImage(src, 0, 0); x.globalCompositeOperation = 'source-in'; dot(x, '#fff', 0, 0, c.width, c.height); return c; }

// ---------- гравець: постать у сірому капюшоні з темною смугою-візором (як у центрі картинки користувача) ----------
export const player = sprite([
  '.....kkkkkkkk.....',
  '....kgggggggwk....',
  '...kgggggggggwk...',
  '..kggggggggggggk..',
  '..kgggggggggggggk.',
  '..kggkkkkkkkkggk..',
  '..kgkdddddddddkgk.',
  '..kgkdcddddddckgk.',
  '..kggkkkkkkkkkggk.',
  '..kgggggggggggggk.',
  '...kggggggggggk...',
  '..kkssssssssssskk.',
  '.kssskssssssskssk.',
  '.ksskssssssssksk..',
  '.kgk.ksssssssk.kgk',
  '.kk..ksssssssk..kk',
  '.....kssskssssk...',
  '.....ksssksssk....',
  '.....kkkk.kkkk....',
], { k: '#2a2426', g: '#8f8a8c', w: '#c9c4c4', d: '#3d3538', c: '#7fd0d8', s: '#6d6467' });

// ---------- дерева: на кожному біомі своє (суше в центрі, зеленіше на краях) ----------
function tree(kind) {
  const W = 48, H = 60, [c, x] = canvas(W, H), K = '#2a2426', B = '#5e4743', B2 = '#4a3836';
  const line = (x0, y0, x1, y1, w, col) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) | 0; for (let i = 0; i <= n; i++) { const t = i / (n || 1); dot(x, col, Math.round(x0 + (x1 - x0) * t - w / 2), Math.round(y0 + (y1 - y0) * t), w, 1); } };
  const trunk = () => { line(24, 58, 24, 30, 6, K); line(24, 57, 24, 30, 4, B); line(23, 57, 23, 32, 1, B2); dot(x, K, 18, 57, 12, 2); dot(x, B, 19, 56, 10, 1); };
  const branches = [[24, 38, 12, 22], [24, 34, 36, 18], [24, 30, 22, 10], [18, 28, 10, 30], [31, 25, 40, 28], [14, 24, 9, 16], [22, 16, 28, 8]];
  const blob = (bx, by, r, cols) => { for (let j = -r - 1; j <= r + 1; j++) for (let i = -r - 1; i <= r + 1; i++) { const d = Math.hypot(i, j * 1.15); if (d <= r + 1 && d > r - 0.2) dot(x, K, bx + i, by + j); } for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j * 1.15); if (d <= r - 0.2) dot(x, j < -r / 3 ? cols[0] : j > r / 3 ? cols[2] : cols[1], bx + i, by + j); } };
  if (kind === 0) { for (const [a, b, e, f] of branches) { line(a, b, e, f, 3, K); } trunk(); for (const [a, b, e, f] of branches) line(a, b, e, f, 1, B); }
  else if (kind === 1) { for (const [a, b, e, f] of branches) line(a, b, e, f, 3, K); trunk(); for (const [a, b, e, f] of branches) line(a, b, e, f, 1, B); for (const [bx, by, r] of [[12, 21, 4], [36, 17, 5], [28, 8, 4]]) blob(bx, by, r, ['#87885c', '#717348', '#5c5e3a']); }
  else { trunk(); for (const [bx, by, r] of [[15, 26, 9], [33, 24, 9], [24, 15, 11], [24, 28, 9]]) blob(bx, by, r, ['#94a862', '#7a8f4e', '#5f733c']); for (let i = 0; i < 14; i++) dot(x, '#a6ba72', 12 + (rnd() * 24 | 0), 8 + (rnd() * 18 | 0)); }
  return c;
}
export let trees = [];

// ---------- дрібниці ----------
export const metal = sprite(['.kkkkk.', 'kwwgggk', 'kgggggk', '.kkkkk.'], { k: '#2a2426', w: '#d8dce0', g: '#9aa2aa' });
export const blueprint = sprite(['kkkkkkk', 'kbbbbbk', 'kbwwwbk', 'kbwbwbk', 'kbwwwbk', 'kbbwbbk', 'kbbbbbk', 'kkkkkkk'], { k: '#1d2a3a', b: '#3e74b8', w: '#cfe3ff' });
export const pile = sprite([
  '......kkkk..........',
  '....kkwggkkk........',
  '...kgggkkgwgk.kkk...',
  '..kwggkgggggkkwgk...',
  '.kgggkwgggkgggggkk..',
  'kgggggggkgggwggggk..',
  'kkgggwgggggggkggggk.',
  '.kkkkkkkkkkkkkkkkk..',
], { k: '#2a2426', w: '#d0d4d8', g: '#8e959c' });
// головний верстак: широкий дерев'яний стіл із лещатами, шестернею, інструментами й недоробленим роботом
function makeBench() {
  const W = 72, H = 50, [c, x] = canvas(W, H), K = '#2a2426', box = (px, py, w, h, col, edge = K) => { dot(x, edge, px, py, w, h); dot(x, col, px + 1, py + 1, w - 2, h - 2); };
  // ніжки й поперечина
  for (const lx of [4, 62]) box(lx, 24, 7, 26, '#7a5442');
  box(4, 40, 65, 5, '#6a4636');
  // стільниця
  box(0, 16, 72, 10, '#a87a58'); dot(x, '#c59a74', 1, 17, 70, 2); for (let i = 6; i < 70; i += 11) dot(x, '#8e6448', i, 19, 1, 6);
  // лещата зліва
  box(5, 6, 14, 11, '#8e959c'); dot(x, '#c8ced4', 6, 7, 12, 2); box(8, 2, 8, 5, '#6f767c'); dot(x, K, 18, 9, 5, 2);
  // шестерня
  const gx = 34, gy = 8; for (let a = 0; a < 8; a++) { const t = a * Math.PI / 4; dot(x, K, Math.round(gx + Math.cos(t) * 7) - 1, Math.round(gy + Math.sin(t) * 7) - 1, 3, 3); }
  for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const d = Math.hypot(i, j); if (d <= 6) dot(x, d > 5 ? K : d < 2 ? K : '#e0b84e', gx + i, gy + j); }
  dot(x, '#f2d27a', gx - 3, gy - 4, 3, 1);
  // гайковий ключ і болти
  dot(x, K, 44, 12, 12, 3); dot(x, '#9aa2aa', 45, 13, 10, 1); dot(x, K, 54, 10, 4, 7); dot(x, '#9aa2aa', 55, 11, 2, 5);
  for (const [bx, by] of [[60, 12], [64, 13], [48, 9]]) { dot(x, K, bx, by, 3, 3); dot(x, '#c8ced4', bx + 1, by + 1, 1, 1); }
  return c;
}
export let bench = null;
export const arrow = sprite(['..k..', '.kwk.', 'kwwwk', '.kwk.', '.kwk.', '.kkk.'], { k: '#2a2426', w: '#f2e6c8' });

// ---------- роботи-вороги: у кожному біомі свій, зовсім не схожий на робота гравця ----------
const FOES = [
  sprite([ // 1 біом — іржавий коробковий робот на двох ногах, одне червоне око, погнута антена
    '..........k...........',
    '.........kck..........',
    '..........kk..........',
    '...........k..........',
    '....kkkkkkkkkkkkkk....',
    '...kccaaaaaaaaaaaak...',
    '...kcaaaakkkkkaaabk...',
    '...kaaaaakrRrkaaabk...',
    '...kaaaaakrrrkaaabk...',
    '...kaaaaaakkkaaaabk...',
    '...kaabaaaaaaaabaabk..',
    '...kaaaakkkkkkaaabk...',
    '...kbbbbbbbbbbbbbbk...',
    '....kkkkkkkkkkkkkk....',
    '.....kmk......kmk.....',
    '...kkmmkk...kkkmmkk...',
    '..kaaaaaak..kaaaaaak..',
    '..kabaabak..kabaabak..',
    '..kaaaaaak..kaaaaaak..',
    '...kkkkkk....kkkkkk...',
    '....kmk........kmk....',
    '....kmk........kmk....',
    '...kkkkk......kkkkk...',
    '..kbbbbbk....kbbbbbk..',
  ], { k: '#2a2426', a: '#a8633f', b: '#7a4430', c: '#c98a5c', m: '#6f767c', r: '#b8321e', R: '#ff7a5a' }),
  sprite([ // 2 біом — сталевий павук: пласкій корпус, два ока, клешні й чотири ноги
    '.......kkkkkkkkkkkk.......',
    '.....kkccccccccccbbkk.....',
    '....kccaaaaaaaaaaaabbk....',
    'kk.kcaaakkkaaaakkkaaabk.kk',
    'kmkkaaakrRrkaakrRrkaabkkmk',
    'kmmkaaakrrrkaakrrrkaabkmmk',
    '.kmkaaaakkkaaaakkkaaabkmk.',
    '..kkaaaaaaaaaaaaaaaaabkk..',
    '..kmkbaakkkkkkkkkkaabkmk..',
    '.kmmkkbbbbbbbbbbbbbbkkmmk.',
    '.kmk.kkkkkkkkkkkkkkkk.kmk.',
    'kmk..kmk..........kmk..kmk',
    'kmk..kmk..........kmk..kmk',
    'kk..kmk............kmk..kk',
    '...kmk..............kmk...',
    '..kmk................kmk..',
    '..kk..................kk..',
  ], { k: '#1f2228', a: '#8a96a2', b: '#5f6b78', c: '#b8c4ce', m: '#4a525c', r: '#c0281c', R: '#ff6a50' }),
  sprite([ // 3 біом — великий лісовий робот: мох і листя на голові, червоний візор, важкі кулаки
    '.......kk..kkk..kk.........',
    '......kLLkkLLLkkLLk........',
    '.....kLlLLLlLLLlLLLk.......',
    '....kkkkkkkkkkkkkkkkk......',
    '....kcaaaaaaaaaaaaabk......',
    '....kakkkkkkkkkkkkabk......',
    '....kakrRRRrrRRRrkabk......',
    '....kakkkkkkkkkkkkabk......',
    '....kaaaaaaaaaaaaaabk......',
    '.kkkkkkkkkkkkkkkkkkkkkkk...',
    'kcaakcaaaaaaaaaaaaaabkaabk.',
    'kaabkaaLaaaaaaaaLaaabkaabk.',
    'kaabkaLLLaaakkkaaaaabkaabk.',
    'kaabkaaaaaaakrkaaaaabkaabk.',
    'kaabkaaaaaaakkkaaaLabkaabk.',
    'kkkkkaaaaaaaaaaaaLLLbkkkkk.',
    'kmmmkbbbbbbbbbbbbbbbbkmmmk.',
    'kmmmkkkkkkkkkkkkkkkkkkmmmk.',
    '.kkk..kaaak.....kaaak.kkk..',
    '......kaabk.....kaabk......',
    '......kaabk.....kaabk......',
    '.....kkkkkkk...kkkkkkk.....',
    '.....kbbbbbk...kbbbbbk.....',
  ], { k: '#262a20', a: '#6f7f4c', b: '#4f5c36', c: '#8fa064', m: '#6f767c', L: '#7fa04a', l: '#5c7a34', r: '#b8241a', R: '#ff6a4a' }),
];

// усе, що потребує картинки користувача, — після її завантаження
export async function load() {
  seed = 7; trees = [0, 1, 2].map(tree); bench = makeBench(); floor = [0, 1, 2].map((b) => { if (b === 1) { const t = stoneTile(); return [t, t, t, t]; } return Array.from({ length: 4 }, () => (b === 0 ? dirtTile : grassTile)()); });   // бруківка одна й безшовна
  const img = new Image(); img.src = 'img/robot.png'; await img.decode();
  for (const c of FOES) bots.push({ img: c, white: flash(c) }); { const c = skin(img, SKINS[3]); bots.push({ img: c, white: flash(c) }); }   // 0–2 — вороги, 3 — робот гравця (картинка користувача)
}
