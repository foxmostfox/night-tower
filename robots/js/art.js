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
// 0 — зелена трава (центр), 1 — бура грязь з калюжами, 2 — пісок, 3 — сніг, 4 — базальт із лавою між каменями
const T = 64;
const wrap = (v) => ((v % T) + T) % T | 0;
function mudTile() {
  const [c, x] = canvas(T, T); dot(x, '#7a5a48', 0, 0, T, T);
  for (let i = 0; i < 160; i++) dot(x, rnd() < 0.5 ? '#715240' : '#76563f', rnd() * T | 0, rnd() * T | 0, 1 + (rnd() * 2 | 0), 1);
  for (let i = 0; i < 40; i++) dot(x, '#86654f', rnd() * T | 0, rnd() * T | 0);
  // калюжі: темні плями з відблиском
  for (let k = 0; k < 2; k++) { const px = rnd() * T, py = rnd() * T, w = 5 + rnd() * 5; for (let j = -3; j <= 3; j++) for (let i = -w; i <= w; i++) if ((i / w) ** 2 + (j / 3) ** 2 < 1) dot(x, '#5a4038', wrap(px + i), wrap(py + j)); dot(x, '#8a7068', wrap(px - w / 3), wrap(py - 1), 2, 1); }
  // довгі сліди-борозни
  for (let k = 0; k < 3; k++) { let px = rnd() * T, py = rnd() * T; for (let s = 0; s < 50; s++) { dot(x, '#5e4434', wrap(px), wrap(py), 2, 1); px += 1; py += rnd() < 0.5 ? -1 : 0; if (rnd() < 0.08) py += 1; } }
  return c;
}
function sandTile() {
  const [c, x] = canvas(T, T); dot(x, '#d2b47a', 0, 0, T, T);
  for (let i = 0; i < 200; i++) dot(x, rnd() < 0.5 ? '#c8a96e' : '#dabd86', rnd() * T | 0, rnd() * T | 0);
  // хвилясті брижі від вітру
  for (let k = 0; k < 5; k++) { const py = rnd() * T, ph = rnd() * 6; for (let i = 0; i < T; i++) dot(x, '#b99a62', i, wrap(py + Math.round(Math.sin(i / 6 + ph) * 2))); }
  for (let i = 0; i < 6; i++) dot(x, '#a88a58', rnd() * T | 0, rnd() * T | 0, 2, 1);   // камінці
  return c;
}
function snowTile() {
  const [c, x] = canvas(T, T); dot(x, '#e4edf2', 0, 0, T, T);
  for (let i = 0; i < 160; i++) dot(x, rnd() < 0.5 ? '#d6e2ea' : '#eef5f8', rnd() * T | 0, rnd() * T | 0, 1 + (rnd() * 2 | 0), 1);
  for (let k = 0; k < 4; k++) { const py = rnd() * T, ph = rnd() * 6; for (let i = 0; i < T; i++) if (rnd() < 0.7) dot(x, '#c6d4e0', i, wrap(py + Math.round(Math.sin(i / 8 + ph) * 3))); }
  for (let i = 0; i < 18; i++) dot(x, '#ffffff', rnd() * T | 0, rnd() * T | 0);   // іскорки
  return c;
}
function grassTile() {
  const [c, x] = canvas(T, T); dot(x, '#6f8a4a', 0, 0, T, T);
  for (let i = 0; i < 120; i++) dot(x, rnd() < 0.5 ? '#668244' : '#78924f', rnd() * T | 0, rnd() * T | 0, 2, 1);
  for (let i = 0; i < 40; i++) { const px = rnd() * T | 0, py = rnd() * T | 0, h = 2 + (rnd() * 3 | 0); dot(x, '#56733a', px, py, 1, h); if (rnd() < 0.5) dot(x, '#8aa45c', px + 1, py + 1, 1, h - 1); }
  for (let i = 0; i < 5; i++) dot(x, rnd() < 0.5 ? '#e8d870' : '#e9eef0', rnd() * T | 0, rnd() * T | 0);   // квіточки
  return c;
}
function stoneTile(cols = ['#79645f', '#76615c', '#7c6762', '#5a4646', '#685251', '#6c5754'], glow = null, N = 16) {
  // бруківка: комірки навколо випадкових точок (з урахуванням того, що плитка повторюється)
  const [c, x] = canvas(T, T), pts = []; for (let i = 0; i < N; i++) pts.push([rnd() * T, rnd() * T]);
  const near = (px, py) => { let a = 1e9, b = 1e9, id = 0; pts.forEach(([qx, qy], i) => { for (const ox of [-T, 0, T]) for (const oy of [-T, 0, T]) { const d = Math.hypot(px - qx - ox, py - qy - oy); if (d < a) { b = a; a = d; id = i; } else if (d < b) b = d; } }); return [b - a, id]; };
  for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) { const [e, id] = near(i + 0.5, j + 0.5), up = near(i + 0.5, j - 1.5)[0]; let col = cols[id % 3]; if (glow ? e < 1.1 : e < 1.6) col = glow ? (e < 0.5 ? glow[1] : glow[0]) : cols[3]; else if (up < 1.6) col = cols[4]; else if (rnd() < 0.03) col = cols[5]; dot(x, col, i, j); }
  return c;
}
export let floor = [];

// ---------- роботи ----------
export const bots = [], own = {}, wreck = {};
// «зламаний» вигляд: кольори тьмяніють і сіріють, око гасне, місцями плями іржі
function rust(src) {
  const [c, x] = canvas(src.width, src.height); x.drawImage(src, 0, 0); const d = x.getImageData(0, 0, c.width, c.height), a = d.data;
  for (let i = 0; i < a.length; i += 4) { if (!a[i + 3]) continue; const px = (i / 4) % c.width, py = Math.floor(i / 4 / c.width), m = (a[i] + a[i + 1] + a[i + 2]) / 3;
    if (m < 50) continue;   // обведення лишаємо
    const r = (px * 7 + py * 3) % 9 === 0; a[i] = r ? 168 : m * 0.6 + 78; a[i + 1] = r ? 98 : m * 0.58 + 68; a[i + 2] = r ? 60 : m * 0.56 + 64; }
  x.putImageData(d, 0, 0); return c;
}   // bots — вороги за біомами, own — наш робот
// білий силует — блимає, коли робота вдарили
function flash(src) { const [c, x] = canvas(src.width, src.height); x.drawImage(src, 0, 0); x.globalCompositeOperation = 'source-in'; dot(x, '#fff', 0, 0, c.width, c.height); return c; }

// ---------- гравець (за малюнком користувача): кругла голова з великою фіолетовою лінзою, антена з фіолетовою кулькою,
// під головою округле тіло, позаду бежевий мішок, тонкі ніжки ----------
export const player = sprite([
    '...........kkk..........',
    '..........klllk.........',
    '..........klhlk.........',
    '..........klllk.........',
    '...........kkk..........',
    '..........kkkk..........',
    '........kkwwwpkk........',
    '.......kwwwwppppk.......',
    '......kwwwwppppppk......',
    '......kwwwppkkkkpk......',
    '.....kwwwppkLLLLkpk.....',
    '.....kwwppkLllllLkk.....',
    '.....kwpppkLhhllLkk.....',
    '.....kppppLlhllllLk.....',
    '.....kppppkllllllkk.....',
    '......kpppkLllllLk......',
    '......kppppkLLLLkk......',
    '....kk.kkssskkkkk.......',
    '....kbk..kkkkkk.........',
    '.....k..kkkkkkkk........',
    '...kkkkkwwpppppsk.......',
    '..kBbbkwwwpppppssk......',
    '..kBbbkwwwpppppssk......',
    '..kBbbkwwwpppppssk......',
    '..kBbbkwwwpppppssk......',
    '..kBbbkwwwpppppssk......',
    '..kBbbkwwwpppppssk......',
    '..kBbbkwwwpppppssk......',
    '..kBbbkppppppppssk......',
    '..kBbbkppppppppssk......',
    '..kBBBkppppppppssk......',
    '..kBBBkppppppppssk......',
    '...kkkkkssssssssk.......',
    '........kkkkkkkk........',
    '.........k.....k........',
    '.........k.....k........',
    '........kk.....kk.......',
    '........................'
], { k: '#2a2426', w: '#b3a4a0', p: '#9c8c88', s: '#7e6f6c', L: '#6e5a94', l: '#a58ad8', h: '#d2c4f0', b: '#d8b07c', B: '#b98e5c' });

// ---------- ПАВУК — другий персонаж (малюнок користувача): овальне тіло, велика фіолетова лінза спереду, антенка з кулькою, 4 тонкі ноги ----------
export const spider = sprite([
    '..............................',
    '..............k.....kk........',
    '.............k.....khlk.......',
    '.............k.....kllk.......',
    '............k.......kk........',
    '............k.......k.........',
    '...........k.......k..........',
    '..........kkkwwwkkk...........',
    '........kwwwwwwwwwwpk.........',
    '......kkwwwwwwwwpppkkkkkk.....',
    '.....kkwwwwwwwppppkkLLLLkk....',
    '.....kwwwwwpppppppkLhhllLk....',
    '.....kwwpppppppppkLlhllllLk...',
    '.....kpppppppppppkLllllllLk...',
    '.....kpppppppppppkLllllllLk...',
    '.....kkppppppppppskLllllLk....',
    '......kkppppppsssskkLLLLkk....',
    '........kppsssssssskkkkkk.....',
    '......kk..kkkssskkk....kk.....',
    '.....k......k.....k......k....',
    '....k......k.......k......k...',
    '....k.....k.........k.....k...',
    '...k......k.........k......k..',
    '...k......k.........k......k..',
    '...k......k.........k......k..',
    '..k......k...........k......k.',
    '.kk.....kk...........kk.....kk',
    '..............................'
], { k: '#2a2426', w: '#b3a4a0', p: '#9c8c88', s: '#7e6f6c', L: '#6e5a94', l: '#a58ad8', h: '#d2c4f0' });

// ---------- дерева: на кожному біомі своє (суше в центрі, зеленіше на краях) ----------
function tree(kind) {
  const W = 48, H = 60, [c, x] = canvas(W, H), K = '#2a2426', B = '#5e4743', B2 = '#4a3836';
  const line = (x0, y0, x1, y1, w, col) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) | 0; for (let i = 0; i <= n; i++) { const t = i / (n || 1); dot(x, col, Math.round(x0 + (x1 - x0) * t - w / 2), Math.round(y0 + (y1 - y0) * t), w, 1); } };
  const trunk = () => { line(24, 58, 24, 30, 6, K); line(24, 57, 24, 30, 4, B); line(23, 57, 23, 32, 1, B2); dot(x, K, 18, 57, 12, 2); dot(x, B, 19, 56, 10, 1); };
  const branches = [[24, 38, 12, 22], [24, 34, 36, 18], [24, 30, 22, 10], [18, 28, 10, 30], [31, 25, 40, 28], [14, 24, 9, 16], [22, 16, 28, 8]];
  const blob = (bx, by, r, cols) => { for (let j = -r - 1; j <= r + 1; j++) for (let i = -r - 1; i <= r + 1; i++) { const d = Math.hypot(i, j * 1.15); if (d <= r + 1 && d > r - 0.2) dot(x, K, bx + i, by + j); } for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j * 1.15); if (d <= r - 0.2) dot(x, j < -r / 3 ? cols[0] : j > r / 3 ? cols[2] : cols[1], bx + i, by + j); } };
  if (kind === 0) { for (const [a, b, e, f] of branches) { line(a, b, e, f, 3, K); } trunk(); for (const [a, b, e, f] of branches) line(a, b, e, f, 1, B); }
  else if (kind === 1) { for (const [a, b, e, f] of branches) line(a, b, e, f, 3, K); trunk(); for (const [a, b, e, f] of branches) line(a, b, e, f, 1, B); for (const [bx, by, r] of [[12, 21, 4], [36, 17, 5], [28, 8, 4]]) blob(bx, by, r, ['#87885c', '#717348', '#5c5e3a']); }
  else { trunk(); for (const [bx, by, r] of [[15, 26, 9], [33, 24, 9], [24, 15, 11], [24, 28, 9]]) blob(bx, by, r, ['#94b85a', '#6f9a44', '#557a34']); for (let i = 0; i < 14; i++) dot(x, '#a8cc6e', 12 + (rnd() * 24 | 0), 8 + (rnd() * 18 | 0)); }
  return c;
}
// кактус для піску
const cactus = () => sprite([
  '.......kk.......', '......kgGk......', '......kggk......', '......kggk..kk..', '..kk..kggk.kgGk.', '.kgGk.kggk.kggk.', '.kggk.kggk.kggk.',
  '.kggk.kggkkkggk.', '.kggkkkggggggk..', '..kgggggggkkk...', '...kkkkggk......', '......kggk......', '......kggk......', '......kggk......',
  '......kggk......', '.....kkggkk.....', '....kyyyyyyk....', '.....kkkkkk.....'], { k: '#2a2426', g: '#5f8a44', G: '#8ab862', y: '#b99a62' });
// ялинка зі снігом
function fir() {
  const W = 40, H = 58, [c, x] = canvas(W, H), K = '#1f2a2c';
  dot(x, K, 17, 46, 6, 11); dot(x, '#5e4743', 18, 46, 4, 10);
  for (const [top, w, h] of [[2, 8, 14], [12, 13, 16], [24, 18, 18]]) for (let j = 0; j < h; j++) { const r = Math.round(1 + (w - 1) * j / (h - 1)); dot(x, K, 20 - r - 1, top + j, 2 * r + 2, 1); dot(x, j < 3 ? '#f4fbff' : (j + r) % 4 === 0 ? '#e4f0f6' : j % 3 === 0 ? '#2f6a48' : '#3a7a52', 20 - r, top + j, 2 * r, 1); }
  for (let i = 0; i < 10; i++) dot(x, '#f4fbff', 8 + (rnd() * 24 | 0), 14 + (rnd() * 26 | 0), 2, 1);
  return c;
}
// базальтовий стовп із тріщиною лави
const basalt = () => sprite([
  '....kkkkkk......', '...kccccccbk....', '...kaaaaaabk....', '...kaaaoaabkkkk.', '...kaaoaaabkccbk', '...kaaoaaabkaabk', '...kaaaoaabkaabk',
  '...kaaaoaabkaobk', '.kkkaaaaoabkaobk', 'kccbaaaaoabkaabk', 'kaabaaaaaobkaabk', 'kaabaaaaaobkaabk', 'kaobaaaaaabkaabk', 'kaobbbbbbbbbbbbk',
  'kkkkkkkkkkkkkkkk'], { k: '#1c1618', a: '#7a6c70', b: '#564a4e', c: '#a09094', o: '#ffb43a' });
export let trees = [];

// ---------- шпиль: кам'яна основа, металева вежа з кільцями, бірюзовий кристал угорі (колір наших роботів) ----------
export const spire = sprite([
  '.........kk.........',
  '........kttk........',
  '.......ktTTtk.......',
  '.......kTTttk.......',
  '......ktTttttk......',
  '......kTttttTk......',
  '.......kttttk.......',
  '........kttk........',
  '.......kkkkkk.......',
  '......kwwggggk......',
  '.......kwgggk.......',
  '......kkkkkkkk......',
  '......kyyyyyyk......',
  '......kkkkkkkk......',
  '.......kwgggk.......',
  '.......kwgggk.......',
  '.......kwgtgk.......',
  '.......kwgggk.......',
  '.......kwgggk.......',
  '......kkkkkkkk......',
  '......kyyyyyyk......',
  '......kkkkkkkk......',
  '.......kwgggk.......',
  '.......kwgggk.......',
  '.......kwgtgk.......',
  '.......kwgggk.......',
  '.......kwgggk.......',
  '......kkkkkkkk......',
  '......kyyyyyyk......',
  '......kkkkkkkk......',
  '.......kwgggk.......',
  '.......kwgggk.......',
  '.......kwgtgk.......',
  '.......kwgggk.......',
  '.......kwgggk.......',
  '......kkkkkkkk......',
  '......kyyyyyyk......',
  '......kkkkkkkk......',
  '......kwwggggk......',
  '......kwggggsk......',
  '......kwggggsk......',
  '......kwgtggsk......',
  '......kwggggsk......',
  '......kwggggsk......',
  '.....kkkkkkkkkk.....',
  '....kccccccccbbk....',
  '...kcaaaaaaaaaabk...',
  '..kcaaaaaaaaaaaabk..',
  '..kabaaaaaaaaaaabk..',
  '..kbbbbbbbbbbbbbbk..',
  '...kkkkkkkkkkkkkk...',
], { k: '#2a2426', t: '#7fe3d6', T: '#e8fff8', w: '#d8dce0', g: '#9aa2aa', s: '#6f767c', y: '#c9a24a', a: '#8a7d78', b: '#6a5e5a', c: '#a8998f' });

// ---------- дрібниці ----------
export const metal = sprite(['.kkkkk.', 'kwwgggk', 'kgggggk', '.kkkkk.'], { k: '#2a2426', w: '#d8dce0', g: '#9aa2aa' });
export const blueprint = sprite(['kkkkkkk', 'kbbbbbk', 'kbwwwbk', 'kbwbwbk', 'kbwwwbk', 'kbbwbbk', 'kbbbbbk', 'kkkkkkk'], { k: '#1d2a3a', b: '#3e74b8', w: '#cfe3ff' });
// гора сміття (просив користувач — справжня гора, не нижча за гравця): купа пластин, іржі, труба, шина, шестерня
export let pile = null;
function makeJunk() {
  const W = 50, H = 42, [c, x] = canvas(W, H), cx = W / 2;
  // обрис гори: горб із нерівним верхом
  const top = []; for (let i = 0; i < W; i++) { const u = (i + 0.5 - cx) / (W / 2 - 1); top.push(u * u >= 1 ? H : Math.round(H - 2 - 36 * Math.pow(1 - u * u, 0.8) + (rnd() < 0.35 ? -1 : 0) + (rnd() < 0.2 ? 1 : 0))); }
  const inside = (i, j) => i >= 0 && i < W && j >= top[i] && j < H - 1;
  for (let i = 0; i < W; i++) for (let j = top[i]; j < H - 1; j++) dot(x, j > H - 8 ? '#4c4648' : '#5d5759', i, j);
  // пластини й шматки: від верху до низу, кожна з темним обрисом і світлою кромкою
  const COL = [['#9aa2aa', '#c9cfd4'], ['#7d858c', '#a7aeb4'], ['#b0b7bd', '#e0e4e8'], ['#a8633f', '#c98a5e'], ['#8a5a3c', '#ab7a55'], ['#6c7a86', '#93a2ae'], ['#8e959c', '#bfc5ca']];
  const bits = []; for (let k = 0; k < 70; k++) { const bx = 2 + rnd() * (W - 6) | 0, by = top[Math.min(W - 1, bx + 1)] + rnd() * (H - top[Math.min(W - 1, bx + 1)]) | 0; bits.push([bx, by]); }
  bits.sort((a, b) => a[1] - b[1]);
  for (const [bx, by] of bits) {
    const w = 3 + rnd() * 6 | 0, h = 2 + rnd() * 3 | 0, [f, l] = COL[rnd() * COL.length | 0];
    for (let i = -1; i <= w; i++) for (let j = -1; j <= h; j++) { const px = bx + i, py = by + j; if (!inside(px, py)) continue; const edge = i < 0 || j < 0 || i === w || j === h; dot(x, edge ? '#2a2426' : j === 0 ? l : f, px, py); }
    if (w > 4 && rnd() < 0.5 && inside(bx + 1, by + 1)) dot(x, '#2a2426', bx + 1, by + 1);   // болт
  }
  // труба стирчить угору
  for (let t = 0; t < 12; t++) { const px = 31 + (t * 0.45 | 0), py = 15 - t; for (let w = 0; w < 4; w++) dot(x, w === 0 || w === 3 ? '#2a2426' : w === 1 ? '#c9cfd4' : '#8e959c', px + w, py); }
  for (let w = 0; w < 6; w++) dot(x, '#2a2426', 35 + w - 1, 3);
  // стара шина збоку
  for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { const d = Math.hypot(i, j); const px = 11 + i, py = 29 + j; if (d <= 6.4) dot(x, d > 5.6 ? '#2a2426' : d > 2.6 ? (j < -1 ? '#4a4446' : '#363033') : d > 1.8 ? '#2a2426' : '#5d5759', px, py); }
  // шестерня нагорі
  for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) { const d = Math.hypot(i, j), a = Math.atan2(j, i), tooth = Math.cos(a * 8) > 0.3; const px = 19 + i, py = 10 + j; if (d <= (tooth ? 5.3 : 4.2)) dot(x, d > (tooth ? 4.5 : 3.5) ? '#2a2426' : d < 1.6 ? '#2a2426' : j < 0 ? '#e0b84e' : '#b98e2e', px, py); }
  // темний обрис гори
  for (let i = 0; i < W; i++) for (let j = 0; j < H; j++) { if (inside(i, j)) continue; if (inside(i + 1, j) || inside(i - 1, j) || inside(i, j + 1) || inside(i, j - 1)) { const d = x.getImageData(i, j, 1, 1).data; if (!d[3]) dot(x, '#2a2426', i, j); } }
  for (let i = 0; i < W; i++) if (top[i] < H - 1) dot(x, '#2a2426', i, H - 1);
  return c;
}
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
let BIG;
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
  sprite(BIG = [ // 3 біом — великий лісовий робот: мох і листя на голові, червоний візор, важкі кулаки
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
  // сніг — крижаний робот зі снігом на голові й синім візором
  sprite(BIG, { k: '#1f2a36', a: '#a9c4d8', b: '#7f9db4', c: '#d8ecf6', m: '#5f7484', L: '#f4fbff', l: '#cfe3ef', r: '#1f5ac8', R: '#7fd0ff' }),
  // лава — базальтовий робот, на голові й тілі світиться магма
  sprite(BIG, { k: '#1c1618', a: '#4a3c40', b: '#30262a', c: '#66545a', m: '#3a3034', L: '#ff8a1a', l: '#ffcf4a', r: '#ff3a10', R: '#ffd04a' }),
  // злюща гайка (за малюнком користувача): світла шестерня з червоним центром, тонкі чорні ручки й ніжки
  sprite([
    '.......k.k.......',
    '......kwkwk......',
    '....k.kwwwk.k....',
    '...kwkwwwwwkwk...',
    '....kwwkkkwwk....',
    '..kkwwkrrrkwwkk..',
    '.kkwwwkrRrkwwwkk.',
    'k..kwwkrrrkwwk..k',
    'k...kwwkkkwwk...k',
    'k..kwkwwwwwkwk..k',
    '.k..k.kwwwk.k..k.',
    '......kwkwk......',
    '.......k.k.......',
    '.....k.....k.....',
    '....k.......k....',
    '....k.......k....',
    '...kk.......kk...',
  ], { k: '#1c1618', w: '#d8d4d0', r: '#c8281c', R: '#ff6a50' }),
];

// ---------- наш робот (його збираємо на верстаку): кругле тіло, бірюзова лінза, антена-пружинка — за малюнком користувача ----------
const OWN = sprite([
    '......................',
    '........kkkkk.........',
    '........ktTtk.........',
    '........ktttk.........',
    '........ktttk.........',
    '........kkkkk.........',
    '..........k...........',
    '..........k...........',
    '...........k..........',
    '...........k..........',
    '..........k...........',
    '.......kkkkkkk........',
    '......kkwwpppkk.......',
    '....kkwwwppppppkk.....',
    '....kwwwppppppppk.....',
    '...kwwwppppppppppk....',
    '..kkwwpppppppppppkk...',
    '..kwwpppppppkkkkppk...',
    '..kwppppppkkLLLLkkk...',
    '..kpppppppkLHHllLkk...',
    '..kppppppkLlHllllLk...',
    '..kppppppkLllllllLk...',
    '..kkpppppkLllllllLk...',
    '...kpppppkLllllllLk...',
    '....kpppppkLllllLk....',
    '....kkppppkkLLLLkk....',
    '......kksssskkkk......',
    '.......kkkkkkkk.......',
    '.......kk....kk.......',
    '......kkk....kkk......',
    '......................',
    '......................'
], { k: '#2a2426', w: '#b39c9e', p: '#9c8587', s: '#7d6769', t: '#8fb3b3', T: '#d2ebe6', L: '#5f8a8c', l: '#8fb3b3', H: '#c9e2dd' });

// ---------- добрий робот із зеленим оком (малюнок користувача): кругле тіло, велике жовто-зелене око, ліхтарик на гнучкій руці, дві тонкі ніжки ----------
export const trader = sprite([
  '........................',
  '...........c............',
  '..kkk........c..........',
  '.kHYYk....c.............',
  '.kYYYk........c.........',
  '..kkk...................',
  '...k........k...........',
  '...k.......k.k..........',
  '..k.........k...........',
  '..k.........k...........',
  '..k.......kkkkk.........',
  '..k.....kkkwwwkkk.......',
  '...k...kkwwwwwppkk......',
  '...k..kwwwwwwpppppk.....',
  '....kkkwwwwwppkkkkkk....',
  '.....kwwwwpppkkyyykk....',
  '....kkwwwpppkkyyYyykk...',
  '....kwwpppppkyyHHYyyk...',
  '....kwppppppkyYYYYYyk...',
  '....kpppppppkyyYYYyyk...',
  '....kkppppppkkyyYyykk...',
  '.....kpppppppkkyyykk....',
  '.....kkpppppppkkkkkk....',
  '......kppppppsssssk.....',
  '.......kkppssssskk......',
  '........kkkssskkk.......',
  '.........kkkkkkk........',
  '.........k.....k........',
  '.........k.....k........',
  '........k.......k.......',
  '.......kk.......kk......',
  '........................'
], { k: '#2a2426', w: '#c4b0b0', p: '#a89395', s: '#857072', y: '#9fb83a', Y: '#d8e85a', H: '#f6ffc8', c: '#9cdcff' });
// особлива схема: золота, з зіркою
export const sblueprint = sprite(['kkkkkkk', 'kbbbbbk', 'kbbwbbk', 'kwwwwwk', 'kbwwwbk', 'kbwbwbk', 'kbbbbbk', 'kkkkkkk'], { k: '#3a2a10', b: '#c99a2e', w: '#fff1b8' });

// ---------- уламки й бар'єр (ідея користувача): дошки, листи заліза й іржаві шматки, з яких складаєш перешкоду для ворогів ----------
const JUNK_PAL = { F: '#9a6a44', k: '#2a2426', m: '#8e8a8a', n: '#bdb8b5', M: '#6f7a80', o: '#4e4a4a', w: '#9a6a44', W: '#c08a5a', d: '#6e4a30', r: '#a0583a', R: '#c47a52' };
export const scraps = [
  sprite(['kkkkkkkkk.', 'kWWWWWWWWk', 'kwdwwdwwwk', '.kkkkkkkkk'], JUNK_PAL),
  sprite(['.kkkkkk.', 'knnnnnnk', 'kmmommmk', 'kmmmmomk', '.kkkkkk.'], JUNK_PAL),
  sprite(['..kkk...', '.kRRRkk.', 'kRrrrrRk', '.kkrrrk.', '...kkk..'], JUNK_PAL),
];
export const wallH = sprite([
  '..........kkkkkkkkkkkkk..................................kkkkkkkkkkkkkkk..........................',
  '.........knnnnnnnnnnnnnkkkkkkkkkkkkk.........kkkkkkkkkkkknnnnnnnnkWWWWWWk......................kk.',
  '.kkkkkkkkkmmmmmmmmmmmmmkRRRRRRRRRRRRk.......kWWWWWWWWWWWWkMoMMMMMkwwwwwwkkkkkkkkkk............knnk',
  'kWWWWWWWWWkmommmmmmmmmmkrrrRrrrrrrrrkkkkkkkkkwwwwwwwwwwwwkMMMMMoMkwwwwwwknnnnnnnnnkkkkkkkkkkkkkMMk',
  'kdddddddddkmmmmmommmmmmkrRrrrrrrrrrrknnnnnnnnkdddddddddddkMMMMMMMkddddddkmmmmmmmmmknnnnnnnnnnnnMMk',
  'kwwwwwwwwwkmmmmmmmmmommkrrrrrrrrrrRrkoMMMMMMMkwwwwwwwwwwwkMMMMMMMkwwwwwwkmmmmmmmmmkMMMMMoMMMMMMMMk',
  'kwwwwwwwwwkmmmmmmmmmmmmkrrrrrrrrRrrrkMMMMoMMMkwwwwwwwwwwwkoMMMMMMkwwwwwwkmmommmmmmkMMMMMMMMMoMMMMk',
  'kwwwwwwwwwkommmmmmmmmmmkrrrrrrRrrrrrkMMMMMMMMkwwwwwwwwwwwkMMMMoMMkwwwwwwkmmmmmmommkMMMMMMMMMMMMMok',
  'kdddddddddkmmmmommmmmmmkrrrrRrrrrrrrkMMMMMMMMkdddddddddddkMMMMMMMkddddddkmmmmmmmmmkoMMMMMMMMMMMMMk',
  'kwwwwwwwwwkmmmmmmmmommmkrrRrrrrrrrrrkMMMMMMMMkwwwwwwwwwwwkMMMMMMMkwwwwwwkmmmmmmmmmkMMMMoMMMMMMMMMk',
  'kwwwwwwwwwkmmmmmmmmmmmmkRrrrrrrrrrrRkMMMoMMMMkwwwwwwwwwwwkMMMMMMMkwwwwwwkmommmmmmmkMMMMMMMMoMMMMMk',
  'kwwwwwwwwwkmmmmmmmmmmmmkrrrrrrrrrRrrkMMMMMMMokwwwwwwwwwwwkMMMoMMMkwwwwwwkmmmmmommmkMMMMMMMMMMMMoMk',
  'kdddddddddkmmmommmmmmmmkrrrrrrrRrrrrkMMMMMMMMkdddddddddddkMMMMMMMkddddddkmmmmmmmmmkMMMMMMMMMMMMMMk',
  'kwwwwwwwwwkmmmmmmmommmmkrrrrrRrrrrrrkMMMMMMMMkwwwwwwwwwwwkMMMMMMMkwwwwwwkmmmmmmmmmkMMMoMMMMMMMMMMk',
  'kwwwwwwwwwkmmmmmmmmmmmokrrrRrrrrrrrrkMMoMMMMMkwwwwwwwwwwwkMMMMMMMkwwwwwwkommmmmmmmkMMMMMMMoMMMMMMk',
  'kwwwwwwwwwkmmmmmmmmmmmmkrRrrrrrrrrrrkMMMMMMoMkwwwwwwwwwwwkMMoMMMMkwwwwwwkmmmmommmmkMMMMMMMMMMMoMMk',
  'kdddddddddkmmommmmmmmmmkrrrrrrrrrrRrkMMMMMMMMkdddddddddddkMMMMMMokddddddkmmmmmmmmokMMMMMMMMMMMMMMk',
  'kwwwwwwwwwkmmmmmmommmmmkrrrrrrrrRrrrkMMMMMMMMkwwwwwwwwwwwkMMMMMMMkwwwwwwkmmmmmmmmmkMMoMMMMMMMMMMMk',
  'kwwwwwwwwwkmmmmmmmmmmomkrrrrrrRrrrrrkMoMMMMMMkwwwwwwwwwwwkMMMMMMMkwwwwwwkmmmmmmmmmkMMMMMMoMMMMMMMk',
  'kwwwwwwwwwkmmmmmmmmmmmmkrrrrRrrrrrrrkMMMMMoMMkwwwwwwwwwwwkMoMMMMMkwwwwwwkmmmommmmmkMMMMMMMMMMoMMMk',
  'kdddddddddkmommmmmmmmmmkrrRrrrrrrrrrkMMMMMMMMkdddddddddddkMMMMMoMkddddddkmmmmmmmomkMMMMMMMMMMMMMMk',
  'kwwwwwwwwwkmmmmmommmmmmkRrrrrrrrrrrRkMMMMMMMMkwwwwwwwwwwwkMMMMMMMkwwwwwwkmmmmmmmmmkMoMMMMMMMMMMMMk',
  'kwwwwwwwwwkmmmmmmmmmommkrrrrrrrrrRrrkoMMMMMMMkwwwwwwwwwwwkMMMMMMMkwwwwwwkmmmmmmmmmkMMMMMoMMMMMMMMk',
  'kwwwwwwwwwkmmmmmmmmmmmmkrrrrrrrRrrrrkMMMMoMMMkwwwwwwwwwwwkoMMMMMMkwwwwwwkmmommmmmmkMMMMMMMMMoMMMMk',
  'kdddddddddkommmmmmmmmmmkrrrrrRrrrrrrkMMMMMMMMkdddddddddddkMMMMoMMkddddddkmmmmmmommkMMMMMMMMMMMMMok',
  'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddddk',
  '.kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk.'
], JUNK_PAL);
export const wallV = sprite([
  '...kkkkkkkkkkkkkkkkkkkk...',
  '..kRRRRRRRRRRRRRRRRRRRRk..',
  '..krrrrRrrrrrrrrrrRrrrrk..',
  '..krrRrrrrrrrrrrRrrrrrrk..',
  '..kRrrrrrrrrrrRrrrrrrrrk..',
  '..krrrrrrrrrRrrrrrrrrrrk..',
  '..krrrrrrrRrrrrrrrrrrRrk..',
  '..krrrrrRrrrrrrrrrrRrrrk..',
  '..krrrRrrrrrrrrrrRrrrrrk..',
  '..krRrrrrrrrrrrRrrrrrrrk..',
  '..krrrrrrrrrrRrrrrrrrrrk..',
  '.knkkkkkkkkkkkkkkkkkkkknk.',
  '.kmnnnnnnnnnnnnnnnnnnnnmk.',
  '.kmmmmmmmmmmmmmmmmommmmmk.',
  '.kmmmommmmmmmmmmmmmmmmomk.',
  '.kmmmmmmmommmmmmmmmmmmmmk.',
  '.kmmmmmmmmmmmommmmmmmmmmk.',
  '.kmmmmmmmmmmmmmmmommmmmmk.',
  '.kmmommmmmmmmmmmmmmmmommk.',
  '.kmmmmmmommmmmmmmmmmmmmmk.',
  '.kmmmmmmmmmmommmmmmmmmmmk.',
  '.kmmmmmmmmmmmmmmommmmmmmk.',
  '.kmommmmmmmmmmmmmmmmommmk.',
  '.kmmmmmommmmmmmmmmmmmmmmk.',
  '.kmmmmmmmmmommmmmmmmmmmmk.',
  'knmmmmmmmmmmmmmommmmmmmmnk',
  'kmommmmmmmmmmmmmmmmommmmmk',
  'kmmmmmommmmmmmmmmmmmmmmomk',
  'kmmmmmmmmmommmmmmmmmmmmmmk',
  'kmmmmmmmmmmmmmommmmmmmmmmk',
  'kommmmmmmmmmmmmmmmommmmmmk',
  'kmmmmommmmmmmmmmmmmmmmommk',
  'kmmmmmmmmommmmmmmmmmmmmmmk',
  'kmmmmmmmmmmmmommmmmmmmmmmk',
  '.kkkkkkkkkkkkkkkkkkkkkkkk.',
  '.kRRRRRRRRRRRRRRRRRRRRRRk.',
  '.krrrRrrrrrrrrrrRrrrrrrrk.',
  '.krRrrrrrrrrrrRrrrrrrrrrk.',
  '.krrrrrrrrrrRrrrrrrrrrrRk.',
  '.krrrrrrrrRrrrrrrrrrrRrrk.',
  '.krrrrrrRrrrrrrrrrrRrrrrk.',
  '..kkkkkkkkkkkkkkkkkkkkkk..',
  '..knnnnnnnnnnnnnnnnnnnnk..',
  '..kMMMMMMMMMMMMMMMMoMMMk..',
  '..kMMMoMMMMMMMMMMMMMMMMk..',
  '..kMMMMMMMoMMMMMMMMMMMMk..',
  '..kMMMMMMMMMMMoMMMMMMMMk..',
  '..kMMMMMMMMMMMMMMMoMMMMk..',
  '..kMMoMMMMMMMMMMMMMMMMok..',
  '.kkMMMMMMoMMMMMMMMMMMMMkk.',
  'kWWkkkkkkkkkkkkkkkkkkkkWWk',
  'kwwWWWWWWWWWWWWWWWWWWWWwdk',
  'kwwwdwwwdwwwdwwwdwwwdwwwdk',
  'kwwwdwwwdwwwdwwwdwwwdwwwdk',
  'kwwwdwwwdwwwdwwwdwwwdwwwdk',
  'kwwwdwwwdwwwdwwwdwwwdwwwdk',
  'kwwwdwwwdwwwdwwwdwwwdwwwdk',
  '.kkkkkkkkkkkkkkkkkkkkkkkk.',
  '.knnnnnnnnnnnnnnnnnnnnnnk.',
  '.kMMMMMMMMMMMMMoMMMMMMMMk.',
  '.koMMMMMMMMMMMMMMMMoMMMMk.',
  '.kMMMMoMMMMMMMMMMMMMMMMok.',
  '.kMMMMMMMMoMMMMMMMMMMMMMk.',
  '.kMMMMMMMMMMMMoMMMMMMMMMk.',
  '.kMMMMMMMMMMMMMMMMoMMMMMk.',
  '.kMMMoMMMMMMMMMMMMMMMMoMk.',
  'knMMMMMMMoMMMMMMMMMMMMMMnk',
  'kMMMMMMMMMMMMoMMMMMMMMMMMk',
  'kMMMMMMMMMMMMMMMMoMMMMMMMk',
  'kMMMoMMMMMMMMMMMMMMMMoMMMk',
  'kMMMMMMMoMMMMMMMMMMMMMMMMk',
  'kMMMMMMMMMMMoMMMMMMMMMMMMk',
  'kMMMMMMMMMMMMMMMoMMMMMMMMk',
  'kMMoMMMMMMMMMMMMMMMMoMMMMk',
  '.kkkkkkkkkkkkkkkkkkkkkkkk.',
  '..kWWWWWWWWWWWWWWWWWWWWk..',
  '..kwdwwwdwwwdwwwdwwwdwwk..',
  '..kwdwwwdwwwdwwwdwwwdwwk..',
  '..kwdwwwdwwwdwwwdwwwdwwk..',
  '..kwdwwwdwwwdwwwdwwwdwwk..',
  '.kkwdwwwdwwwdwwwdwwwdwwkk.',
  'kWWwdwwwdwwwdwwwdwwwdwwWWk',
  'kwwwdwwwdwwwdwwwdwwwdwwwdk',
  'kwwwdwwwdwwwdwwwdwwwdwwwdk',
  'kwwwdwwwdwwwdwwwdwwwdwwwdk',
  'kwwwdwwwdwwwdwwwdwwwdwwwdk',
  'kwwwdwwwdwwwdwwwdwwwdwwwdk',
  'kwwwdwwwdwwwdwwwdwwwdwwwdk',
  'kwwwdwwwdwwwdwwwdwwwdwwwdk',
  'kwwwdwwwdwwwdwwwdwwwdwwwdk',
  'kwwwdwwwdwwwdwwwdwwwdwwwdk',
  'kwwwdwwwdwwwdwwwdwwwdwwwdk',
  'kwwwdwwwdwwwdwwwdwwwdwwwdk',
  'kwwwdwwwdwwwdwwwdwwwdwwwdk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkk',
  'knnnnnnnnnnnnnnnnnnnnnnnnk',
  'kmmmmmmmmmommmmmmmmmmmmmmk',
  'kkkkkkkkkkkkkkkkkkkkkkkkkk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kwwwwwdwwwwwdwwwwwdwwwwwdk',
  'kddddddddddddddddddddddddk',
  '.kkkkkkkkkkkkkkkkkkkkkkkk.'
], JUNK_PAL);

// ---------- аксесуари на нашому роботі (слова користувача: меч, аптечка, мішечок, шапка, конус) ----------
// маленькі версії іконок користувача, щоб їх було видно прямо на роботі; робот дивиться праворуч
const WEAR = {
  bag: { x: 0, y: 15, img: sprite([
    '...kk...',
    '..kddk..',
    '.kkkkkk.',
    'kbbbbbbk',
    'kbwbbbbk',
    'kbbbbbbk',
    'kbbbbbBk',
    'kBbbbbBk',
    '.kBBBBk.',
    '..kkkk..',
  ], { k: '#2a2426', b: '#c9a27c', B: '#a8805e', w: '#e0c19c', d: '#b48a62' }) },
  kit: { x: 6, y: 22, img: sprite([
    '.kkkkkk.',
    'kccccccc',
    'kcccgccc',
    'kccgggck',
    'kcccgcck',
    '.kkkkkk.',
  ].map((r) => r.replace(/c$/, 'k')), { k: '#2a2426', c: '#d9d0b6', g: '#7d7a3a' }) },
  hat: { x: 5, y: 9, img: sprite([
    '.......kkkkkkk........',
    '....kkkhhhhhhhkkk.....',
    '...khhhhHhhhhhhhhk....',
    '..khhhHhhhhhHhhhhhk...',
    '.khhhHhhhhhhHhhhhhhk..',
    '.khhhhhhhhhhhhhhhhhk..',
    'kkkkkkkkkkkkkkkkkkkkk.',
    'kssssssssssssssssssssk',
    '.kkkkkkkkkkkkkkkkkkkk.',
  ], { k: '#2a2426', h: '#d1a77a', H: '#b48a62', s: '#a8805e' }) },
  cone: { x: 18, y: 2, img: sprite([
    '...k...',
    '..kok..',
    '..kok..',
    '.kooOk.',
    '.kowOk.',
    'kooooOk',
    'kowooOk',
    'kkkkkkk',
  ], { k: '#2a2426', o: '#c0704e', O: '#96503a', w: '#e8b48c' }) },
  sword: { x: 22, y: 12, img: sprite([
    '......kk',
    '.....krk',
    '....krrk',
    '...krrk.',
    '..krrk..',
    'kkrrk...',
    'kmkk....',
    '.kmk....',
    'k.kk....',
  ], { k: '#2a2426', r: '#b0604c', m: '#8a4436' }) },
};
export const ACC = ['sword', 'kit', 'bag', 'hat', 'cone'];
// наш робот з аксесуарами (картинка готується один раз на кожен набір)
const pics = new Map();
export function robotPic(acc = []) {
  const key = ACC.filter((a) => acc.includes(a)).join(); if (pics.has(key)) return pics.get(key);
  const [c, x] = canvas(32, 32);
  if (acc.includes('bag')) x.drawImage(WEAR.bag.img, WEAR.bag.x, WEAR.bag.y);
  x.drawImage(OWN, 5, 0);
  for (const a of ['kit', 'hat', 'cone', 'sword']) if (acc.includes(a)) x.drawImage(WEAR[a].img, WEAR[a].x, WEAR[a].y);
  const v = { img: c, white: flash(c) }; pics.set(key, v); return v;
}
// ---------- іконки для блоків коду (10×10, на екрані вдвічі більші) ----------
const K = '#2a2426';
export const blockIcons = {
  go: sprite(['..........', '.....k....', '.....kk...', 'kkkkkkwk..', 'kwwwwwwwk.', 'kwwwwwwwwk', 'kwwwwwwwk.', 'kkkkkkwk..', '.....kk...', '.....k....'], { k: K, w: '#ffffff' }),
  pile: sprite(['..........', '..........', '....kk....', '...kwgk...', '..kgwggk..', '.kggkgwgk.', 'kgwggggggk', 'kgggwggwgk', 'kkkkkkkkkk', '..........'], { k: K, w: '#e4e8ec', g: '#9aa2aa' }),
  res: sprite(['..........', '.kkkkk....', 'kwwgggk...', 'kgggggk...', '.kkkkk....', '....kkkkk.', '...kwwgggk', '...kgggggk', '....kkkkk.', '..........'], { k: K, w: '#e4e8ec', g: '#9aa2aa' }),
  player: sprite(['...kk.....', '..kllk....', '...kk.....', '..kkkkk...', '.kpppkkk..', 'kppkllk...', 'kppkllk...', '.kkpkkk...', 'bkpppk....', 'bkkk.kk...'], { k: K, l: '#a58ad8', p: '#9c8c88', b: '#d8b07c' }),
  enemy: sprite(['....k.....', '..kkkkkk..', '.kaaaaaak.', '.kakkkkak.', '.kakrrkak.', '.kakkkkak.', '.kaaaaaak.', '..kkkkkk..', '..kk..kk..', '.kkk..kkk.'], { k: K, a: '#a8633f', r: '#ff5a3a' }),
  bench: sprite(['..kk..kk..', '.kmmk.kyk.', '..kk...k..', 'kkkkkkkkkk', 'kttttttttk', 'kkkkkkkkkk', '.kb....kb.', '.kb....kb.', '.kb....kb.', '.kk....kk.'], { k: K, m: '#9aa2aa', y: '#e0b84e', t: '#c59a74', b: '#7a5442' }),
  obj: sprite(['kkkkkkkkkk', 'kbttttttbk', 'ktbttttbtk', 'kttbttbttk', 'ktttbbtttk', 'ktttbbtttk', 'kttbttbttk', 'ktbttttbtk', 'kbttttttbk', 'kkkkkkkkkk'], { k: K, t: '#c59a74', b: '#8e6448' }),
  lock: sprite(['...kkkk...', '..kwwwwk..', '.kwk..kwk.', '.kwk..kwk.', 'kkkkkkkkkk', 'kyyyyyyyyk', 'kyyykkyyyk', 'kyyykkyyyk', 'kyyyyyyyyk', 'kkkkkkkkkk'], { k: K, w: '#d8dce0', y: '#e0b84e' }),
  heart: sprite(['.kk...kk..', 'krrk.krrk.', 'krwrkrrrk.', 'krrrrrrrk.', 'krrrrrrrk.', '.krrrrrk..', '..krrrk...', '...krk....', '....k.....', '..........'], { k: K, r: '#e8485a', w: '#ffb3bb' }),
  own: sprite(['....kk....', '....kk....', '..kkkkkk..', '.kppppppk.', 'kppppkkkpk', 'kpppkttkk.', 'kpppkttk..', '.kpppkkpk.', '..kkkkkk..', '..kk..kk..'], { k: K, p: '#b9a7a6', t: '#7fd3c6' }),
  home: sprite(['....kk....', '...kwwk...', '..kwwwwk..', '.kwwwwwwk.', 'kkwwwwwwkk', '.kwwkkwwk.', '.kwwkkwwk.', '.kwwkkwwk.', '.kkkkkkkk.', '..........'], { k: K, w: '#ffffff' }),
  boom: sprite(['....k.....', '.k..ky..k.', '..kkyyykk.', '.kyyooyyk.', 'kkyorroyk.', '.kyorroykk', '.kyyooyyk.', '.kkyyykk..', '.k..yk..k.', '.....k....'], { k: K, y: '#ffe08a', o: '#ffab19', r: '#e0503a' }),
  gear: sprite(['...k..k...', '..kykkyk..', '.kyyyyyyk.', 'kkyykkyykk', '.kyk..kyk.', '.kyk..kyk.', 'kkyykkyykk', '.kyyyyyyk.', '..kykkyk..', '...k..k...'], { k: K, y: '#ffffff' }),
  ask: sprite(['..kkkkk...', '.kwwwwwk..', 'kwwkkkwwk.', '.kk..kwwk.', '....kwwk..', '...kwwk...', '...kwwk...', '....kk....', '...kwwk...', '....kk....'], { k: K, w: '#ffffff' }),
  loop: sprite(['...kkkk.k.', '..kwwwwkwk', '.kwkkkkwwk', 'kwk..kwwwk', 'kwk...kkk.', 'kwk.......', 'kwk...kk..', '.kwkkkkwk.', '..kwwwwk..', '...kkkk...'], { k: K, w: '#ffffff' }),
  magnet: sprite(['.kkk.kkk..', 'kwwk.kwwk.', 'krrk.krrk.', 'krrk.krrk.', 'krrk.krrk.', 'krrkkkrrk.', 'krrrrrrrk.', '.krrrrrk..', '..kkkkk...', '..........'], { k: '#2a2426', w: '#e9eef0', r: '#d8402c' }),
  dice: sprite(['kkkkkkkkk.', 'kwwwwwwwk.', 'kwkwwwkwk.', 'kwwwwwwwk.', 'kwwwkwwwk.', 'kwwwwwwwk.', 'kwkwwwkwk.', 'kwwwwwwwk.', 'kkkkkkkkk.', '..........'], { k: '#2a2426', w: '#ffffff' }),
  snow: sprite(['....k.....', '.k..k..k..', '..k.k.k...', '...kwk....', 'kkkwwwkkk.', '...kwk....', '..k.k.k...', '.k..k..k..', '....k.....', '..........'], { k: '#cfefff', w: '#ffffff' }),
  fire: sprite(['....k.....', '...kok....', '...kook...', '..kooook..', '.kooyyook.', '.koyyyyok.', '.koyyyyok.', '..kooook..', '...kkkk...', '..........'], { k: '#2a2426', o: '#ff6a1a', y: '#ffd04a' }),
  temp: sprite(['...kkk....', '..kwwwk...', '..kwrwk...', '..kwrwk...', '..kwrwk...', '..kwrwk...', '.kwrrrwk..', '.kwrrrwk..', '..kkkkk...', '..........'], { k: '#2a2426', w: '#ffffff', r: '#ff4a3a' }),
  flag: sprite(['kk........', 'kgkkkk.kk.', 'kggggkkggk', 'kggggggggk', 'kggggggggk', 'kgkkggggk.', 'kk..kkkk..', 'kk........', 'kk........', 'kk........'], { k: K, g: '#59c059' }),
};

// іконки користувача (меч, аптечка, мішечок, шапка, конус, ✓, ✗) — для меню верстака
export const icons = {};

// усе, що потребує картинки користувача, — після її завантаження
export async function load() {
  seed = 7; trees = [tree(2), tree(0), cactus(), fir(), basalt()]; bench = makeBench(); pile = makeJunk();
  const lava = stoneTile(['#3e3438', '#3a3034', '#433a3e', '#2a2224', '#2e2628', '#352c30'], ['#ff6a1a', '#ffc040'], 7);   // базальт одна безшовна плитка
  floor = [grassTile, mudTile, sandTile, snowTile].map((f) => Array.from({ length: 4 }, f)); floor.push([lava, lava, lava, lava]);
  wreck.img = rust(FOES[2]); wreck.white = flash(wreck.img);   // зламаний робот у пустелі — пустельний ворог, сірий і поїдений іржею
  for (const c of FOES) bots.push({ img: c, white: flash(c) }); own.img = OWN; own.white = flash(OWN);   // вороги за біомами; наш робот окремо
  const im = new Image(); im.src = 'img/aks.png'; await im.decode();
  ['no', 'sword', 'kit', 'yes', 'bag', 'hat', 'cone'].forEach((k, i) => { const [c, x] = canvas(20, 21); x.drawImage(im, i * 20, 0, 20, 21, 0, 0, 20, 21); icons[k] = c; });
}
