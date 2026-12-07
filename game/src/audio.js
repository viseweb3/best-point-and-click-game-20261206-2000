// audio.js — tiny WebAudio sounds, generated at runtime, no files.
// One clear job: every blip, chime and bell the game makes.

let ctx = null;
let muted = false;

export function ensureAudio() {
  if (!ctx) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    } catch {
      ctx = null;
    }
  }
  if (ctx && ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}

function tone(freq, dur, type = 'sine', gain = 0.12, when = 0) {
  if (muted) return;
  const ac = ensureAudio();
  if (!ac) return;
  const t0 = ac.currentTime + when;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(gain, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export function playClick() { tone(660, 0.07, 'triangle', 0.08); }
export function playStep() { tone(180, 0.05, 'sine', 0.03); }
export function playPickup() { tone(520, 0.12, 'triangle', 0.1); tone(780, 0.16, 'triangle', 0.1, 0.08); }
export function playSuccess() { tone(523, 0.18, 'sine', 0.12); tone(659, 0.18, 'sine', 0.12, 0.12); tone(784, 0.3, 'sine', 0.12, 0.24); }
export function playFail() { tone(220, 0.2, 'sawtooth', 0.05); tone(185, 0.25, 'sawtooth', 0.05, 0.1); }
export function playBell() {
  tone(392, 0.9, 'sine', 0.14);
  tone(587, 0.9, 'sine', 0.08, 0.02);
  tone(784, 1.2, 'sine', 0.05, 0.05);
}
export function playWin() {
  [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.4, 'sine', 0.12, i * 0.14));
}
