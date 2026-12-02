// Музика й звуки «Стрибка в ритмі» — повністю генеруються кодом (Web Audio), без чужих треків.
// Кожен рівень має свій темп (bpm), тональність (root — нота MIDI) і послідовність акордів (prog).

let ctx = null, master = null, musicGain = null, sfxGain = null;
let timer = null, nextTime = 0, stepNo = 0, current = null;
let muted = false;

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = muted ? 0 : 0.8; master.connect(ctx.destination);
  musicGain = ctx.createGain(); musicGain.gain.value = 0.55; musicGain.connect(master);
  sfxGain = ctx.createGain(); sfxGain.gain.value = 0.7; sfxGain.connect(master);
  return ctx;
}

const hz = n => 440 * Math.pow(2, (n - 69) / 12);
const MINOR = [0, 2, 3, 5, 7, 8, 10];

let noiseBuf = null;
function noise() {
  if (noiseBuf) return noiseBuf;
  noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.5, ctx.sampleRate);
  const d = noiseBuf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return noiseBuf;
}

function env(g, t, a, peak, dec) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec);
}

function kick(t) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
  env(g, t, 0.003, 0.9, 0.22); o.connect(g); g.connect(musicGain); o.start(t); o.stop(t + 0.3);
}
function hat(t, loud) {
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noise(); f.type = "highpass"; f.frequency.value = 7000;
  env(g, t, 0.002, loud ? 0.22 : 0.1, 0.05); s.connect(f); f.connect(g); g.connect(musicGain); s.start(t); s.stop(t + 0.08);
}
function clap(t) {
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noise(); f.type = "bandpass"; f.frequency.value = 1800; f.Q.value = 0.8;
  env(g, t, 0.002, 0.45, 0.14); s.connect(f); f.connect(g); g.connect(musicGain); s.start(t); s.stop(t + 0.2);
}
function synth(t, note, len, type, vol, cutoff) {
  const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(hz(note), t);
  f.type = "lowpass"; f.frequency.setValueAtTime(cutoff, t); f.frequency.exponentialRampToValueAtTime(cutoff * 0.3, t + len);
  env(g, t, 0.005, vol, len); o.connect(f); f.connect(g); g.connect(musicGain); o.start(t); o.stop(t + len + 0.05);
}

// простий генератор випадкових чисел із зерном — щоб мелодія рівня завжди була та сама
function rng(seed) { let x = seed * 9301 + 49297; return () => ((x = (x * 9301 + 49297) % 233280) / 233280); }

function makeSong(m) {
  const r = rng(m.seed);
  // мелодія на 2 такти (32 шістнадцятих), повторюється; ноти — зі звукоряду мінору
  const lead = [];
  for (let i = 0; i < 32; i++) {
    const play = i % 4 === 0 ? r() < 0.8 : r() < 0.38;
    lead.push(play ? MINOR[Math.floor(r() * 5)] + (r() < 0.25 ? 12 : 0) : null);
  }
  return { ...m, lead };
}

function playStep(t, n) {
  const s = current, sixteenth = 60 / s.bpm / 4;
  const bar = Math.floor(n / 16), pos = n % 16;
  const chord = s.root + MINOR[s.prog[bar % s.prog.length] % 7];
  if (pos % 4 === 0) kick(t);
  if (pos === 4 || pos === 12) clap(t);
  hat(t, pos % 4 === 2);
  if (pos % 2 === 0) synth(t, chord - 12 + (pos % 8 === 6 ? 12 : 0), sixteenth * 1.8, "sawtooth", 0.28, 900);
  const ln = s.lead[n % 32];
  if (ln !== null && bar >= 2) synth(t, chord + 12 + ln, sixteenth * 1.6, "square", 0.09, 3200);
}

function tick() {
  while (nextTime < ctx.currentTime + 0.12) {
    playStep(nextTime, stepNo++);
    nextTime += 60 / current.bpm / 4;
  }
}

export const Music = {
  unlock() { const c = ensure(); if (c && c.state === "suspended") c.resume(); },
  /** Почати пісню рівня спочатку. */
  start(level) {
    if (!ensure()) return;
    this.stop();
    current = makeSong({ bpm: level.bpm, ...level.music });
    stepNo = 0; nextTime = ctx.currentTime + 0.06;
    timer = setInterval(tick, 25); tick();
  },
  stop() { if (timer) clearInterval(timer); timer = null; },
  /** Скільки секунд триває одна доля (для пульсації фону). */
  beat() { return current ? 60 / current.bpm : 0.5; },
  setMuted(v) { muted = v; if (master) master.gain.value = v ? 0 : 0.8; },
  isMuted() { return muted; },
  sfx(name) {
    if (!ctx || muted) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.connect(g); g.connect(sfxGain);
    if (name === "die") {
      const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g2 = ctx.createGain();
      s.buffer = noise(); f.type = "lowpass"; f.frequency.setValueAtTime(3000, t); f.frequency.exponentialRampToValueAtTime(200, t + 0.4);
      env(g2, t, 0.003, 0.8, 0.4); s.connect(f); f.connect(g2); g2.connect(sfxGain); s.start(t); s.stop(t + 0.5);
      o.type = "square"; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(55, t + 0.3); env(g, t, 0.003, 0.25, 0.3);
    } else if (name === "win") {
      [0, 4, 7, 12].forEach((d, i) => synth(t + i * 0.09, 72 + d, 0.3, "square", 0.15, 4000));
      return;
    } else if (name === "pad" || name === "orb") {
      o.type = "triangle"; o.frequency.setValueAtTime(500, t); o.frequency.exponentialRampToValueAtTime(1400, t + 0.12); env(g, t, 0.003, 0.2, 0.14);
    } else if (name === "portal") {
      o.type = "sine"; o.frequency.setValueAtTime(300, t); o.frequency.exponentialRampToValueAtTime(900, t + 0.25); env(g, t, 0.01, 0.18, 0.25);
    } else { // click (кнопки меню)
      o.type = "triangle"; o.frequency.value = 880; env(g, t, 0.002, 0.12, 0.06);
    }
    o.start(t); o.stop(t + 0.5);
  },
};
