// Прогрес гравця МІЖ іграми: кристали 💎, куплені персонажі, древо технологій, пройдені ночі.
// Тут лише правила (без браузера) — тому це можна тестувати (./test.sh).
// Зберігає/читає дані main.js (хмара Telegram або пам'ять браузера).
import { CONFIG as C } from "./config.js";
import { mergePerks } from "./engine.js";

export function newSave() {
  return { v: 1, rev: 0, crystals: 0, owned: ["myshko"], runner: "myshko", tree: { small: 0, big: 0 }, cleared: [], bestEndless: 0,
    stats: { games: 0, wins: 0, kills: 0, crystals: 0, seconds: 0 } };
}

/** Перевіряє й «лікує» збережені дані (раптом там щось зламане чи старе). */
export function normalize(raw) {
  const s = newSave();
  if (!raw || typeof raw !== "object") return s;
  s.crystals = Math.max(0, Math.floor(Number(raw.crystals) || 0));
  if (Array.isArray(raw.owned)) s.owned = [...new Set(["myshko", ...raw.owned.filter(id => C.RUNNERS[id])])];
  for (const [id, r] of Object.entries(C.RUNNERS)) if (r.price === 0 && !s.owned.includes(id)) s.owned.push(id);
  s.runner = s.owned.includes(raw.runner) ? raw.runner : s.owned[0];
  for (const t of Object.keys(C.TECH)) {
    const n = Math.floor(Number(raw.tree?.[t]) || 0);
    s.tree[t] = Math.max(0, Math.min(C.TECH[t].nodes.length, n));
  }
  if (Array.isArray(raw.cleared)) s.cleared = [...new Set(raw.cleared.map(Number).filter(n => n >= 1 && n <= C.NIGHTS.length))].sort((a, b) => a - b);
  s.bestEndless = Math.max(0, Math.floor(Number(raw.bestEndless) || 0));
  s.rev = Math.max(0, Math.floor(Number(raw.rev) || 0));
  for (const k of Object.keys(s.stats)) s.stats[k] = Math.max(0, Math.floor(Number(raw.stats?.[k]) || 0));
  return s;
}

/** З двох збережень (хмара й телефон) бере новіше — те, що змінювалось більше разів. */
export function newer(a, b) {
  return (b.rev ?? 0) > (a.rev ?? 0) ? b : a;
}

// ---------- ночі ----------
export const nightUnlocked = (save, n) => n === 1 || save.cleared.includes(n - 1);
export const endlessUnlocked = save => save.cleared.includes(C.ENDLESS_UNLOCK_AFTER);

/** Скільки 💎 дасть ніч n: перше проходження — повна нагорода, повторне — вдвічі менше. */
export function nightReward(save, n) {
  const base = C.NIGHTS[n - 1].reward;
  return save.cleared.includes(n) ? Math.ceil(base / C.REPEAT_REWARD_DIV) : base;
}

/** Записує результат гри. Повертає {crystals, first} — скільки дали і чи це перше проходження. */
export function applyResult(save, game) {
  let crystals = 0, first = false;
  if (game.mode === "survival") {
    if (game.result === "win") {
      crystals = nightReward(save, game.nightNo);
      first = !save.cleared.includes(game.nightNo);
      if (first) save.cleared = [...save.cleared, game.nightNo].sort((a, b) => a - b);
    }
  } else {
    crystals = game.crystals;
    save.bestEndless = Math.max(save.bestEndless, game.score());
  }
  save.crystals += crystals;
  const st = save.stats;
  st.games++;
  if (game.result === "win") st.wins++;
  st.kills += game.kills || 0;
  st.crystals += crystals;
  st.seconds += Math.floor(game.night || 0);
  return { crystals, first };
}

// ---------- персонажі ----------
export function buyRunner(save, id) {
  const r = C.RUNNERS[id];
  if (!r) return { ok: false, msg: "Такого персонажа нема" };
  if (save.owned.includes(id)) return { ok: false, msg: "Вже твій" };
  if (save.crystals < r.price) return { ok: false, msg: `Треба ${r.price} 💎` };
  save.crystals -= r.price;
  save.owned.push(id);
  save.runner = id;
  return { ok: true, msg: `${r.emoji} ${r.name} тепер твій назавжди!` };
}

// ---------- древо технологій ----------
/** Наступний вузол дерева t (або null, якщо все куплено). */
export const nextNode = (save, t) => C.TECH[t].nodes[save.tree[t]] ?? null;

export function buyNode(save, t) {
  const node = nextNode(save, t);
  if (!node) return { ok: false, msg: "Древо вже повністю прокачане" };
  if (save.crystals < node.cost) return { ok: false, msg: `Треба ${node.cost} 💎` };
  save.crystals -= node.cost;
  save.tree[t]++;
  return { ok: true, msg: `${node.emoji} ${node.name} — відкрито!` };
}

/** Усі бонуси з куплених вузлів обох дерев — передаються в нову гру. */
export function perksFor(save) {
  const list = [];
  for (const [t, tree] of Object.entries(C.TECH)) for (let i = 0; i < save.tree[t]; i++) list.push(tree.nodes[i].perk);
  return mergePerks(...list);
}
