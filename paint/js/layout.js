// Розкладка екрана: квадратне поле посередині й зона-джойстик для кожного гравця.
// Телефон стоячи — зони вгорі та внизу; телефон чи планшет лежачи — зліва та справа.
// rot — куди повернути написи, щоб їх читав той, хто сидить з того боку.

export const BAND = 36;      // смужка рахунку над і під полем

export function layout(w, h, humans) {
  const tall = h >= w, gap = 8;
  const side = Math.max(120, Math.floor(tall
    ? Math.min(w - 2 * gap, h - 2 * (BAND + 120 + gap))
    : Math.min(h - 2 * (BAND + 4), w - 2 * (130 + 2 * gap))));
  const ax = Math.round((w - side) / 2), ay = Math.round((h - side) / 2);
  const zones = [];
  const add = (i, x, y, zw, zh, rot) => zones.push({ i, x, y, w: zw, h: zh, rot });
  if (tall) {
    const zh = ay - BAND - gap, top = gap, bot = h - zh, half = (w - 3 * gap) / 2, full = w - 2 * gap, H = zh - gap;
    const right = 2 * gap + half;
    if (humans >= 3) { add(0, gap, bot, half, H, 0); add(2, right, bot, half, H, 0); }
    else add(0, gap, bot, full, H, 0);
    if (humans === 4) { add(3, gap, top, half, H, Math.PI); add(1, right, top, half, H, Math.PI); }
    else if (humans >= 2) add(1, gap, top, full, H, Math.PI);
  } else {
    const zw = ax - 2 * gap, right = w - gap - zw, half = (h - 3 * gap) / 2, full = h - 2 * gap;
    const low = 2 * gap + half, L = Math.PI / 2, R = -Math.PI / 2;
    if (humans === 1) add(0, gap, gap, zw, full, 0);
    if (humans === 2) { add(0, gap, gap, zw, full, L); add(1, right, gap, zw, full, R); }
    if (humans === 3) { add(0, gap, gap, zw, full, L); add(1, right, gap, zw, half, R); add(2, right, low, zw, half, R); }
    if (humans === 4) {
      add(0, gap, low, zw, half, L); add(3, gap, gap, zw, half, L);
      add(1, right, gap, zw, half, R); add(2, right, low, zw, half, R);
    }
  }
  zones.sort((a, b) => a.i - b.i);
  return { tall, arena: { x: ax, y: ay, side }, zones };
}

/** Чия це зона? Коли грає одна людина, джойстиком є весь екран. */
export function zoneAt(L, x, y) {
  if (L.zones.length === 1) return L.zones[0];
  return L.zones.find(z => x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h) || null;
}
