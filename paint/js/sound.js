// Звуки «Битви фарбою» — створюються кодом, без файлів.
let ctx = null, muted = false;
export const setMuted = m => { muted = m; };
/** Викликати з натискання: інакше телефон не дозволить звук. */
export function unlock() {
  try { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state !== "running") ctx.resume().catch(() => {}); } catch {}
}
function tone(f0, f1, dur, type = "sine", vol = 0.18, at = 0) {
  if (muted || !ctx || ctx.state !== "running") return;
  const t = ctx.currentTime + at, o = ctx.createOscillator(), v = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(vol, t + 0.012);
  v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(v).connect(ctx.destination); o.start(t); o.stop(t + dur + 0.02);
}
export const sounds = {
  tick: () => tone(520, 520, 0.12, "triangle"),
  go: () => tone(780, 1040, 0.35, "triangle", 0.22),
  bomb: () => { tone(260, 45, 0.45, "sine", 0.4); tone(900, 180, 0.2, "triangle", 0.12); },
  fast: () => tone(400, 1300, 0.25, "triangle"),
  big: () => { tone(330, 440, 0.14, "triangle"); tone(440, 660, 0.18, "triangle", 0.18, 0.12); },
  freeze: () => [1500, 1900, 2400].forEach((f, k) => tone(f, f * 0.9, 0.25, "sine", 0.1, k * 0.06)),
  end: () => [523, 659, 784, 1047].forEach((f, k) => tone(f, f, 0.3, "triangle", 0.2, k * 0.13)),
};
