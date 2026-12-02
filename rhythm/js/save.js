// Збереження прогресу «Стрибка в ритмі»: найкращий відсоток на кожному рівні, спроби, стрибки.
// Чисті функції (без браузера) — їх перевіряють тести.

export function newSave() {
  return { v: 1, rev: 0, attempts: 0, jumps: 0, levels: {} };
}

export function lvl(save, id) {
  if (!save.levels[id]) save.levels[id] = { best: 0, practice: 0, done: false, attempts: 0, wins: 0, bestTime: 0 };
  return save.levels[id];
}

export function normalize(raw) {
  const s = newSave();
  if (!raw || typeof raw !== "object") return s;
  s.rev = Math.max(0, Number(raw.rev) || 0);
  s.attempts = Math.max(0, Number(raw.attempts) || 0);
  s.jumps = Math.max(0, Number(raw.jumps) || 0);
  for (const [id, l] of Object.entries(raw.levels || {})) {
    if (!l || typeof l !== "object") continue;
    s.levels[id] = {
      best: Math.max(0, Math.min(100, Number(l.best) || 0)),
      practice: Math.max(0, Math.min(100, Number(l.practice) || 0)),
      done: !!l.done, attempts: Math.max(0, Number(l.attempts) || 0),
      wins: Math.max(0, Number(l.wins) || 0), bestTime: Math.max(0, Number(l.bestTime) || 0),
    };
  }
  return s;
}

/** Спроба закінчилась (смертю чи перемогою). pct — до скількох відсотків добіг. */
export function applyRun(save, id, { pct, jumps, practice, won, time }) {
  const l = lvl(save, id);
  save.jumps += jumps;
  if (practice) {
    l.practice = Math.max(l.practice, pct);
    return { newBest: false };
  }
  save.attempts++; l.attempts++;
  const newBest = pct > l.best;
  l.best = Math.max(l.best, pct);
  if (won) {
    l.best = 100; l.wins++;
    const first = !l.done; l.done = true;
    if (!l.bestTime || time < l.bestTime) l.bestTime = time;
    return { newBest, first };
  }
  return { newBest };
}

export const newer = (a, b) => ((b?.rev || 0) > (a?.rev || 0) ? b : a);
