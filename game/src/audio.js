// Procedural WebAudio: soft marimba finds, a dull thunk for misses, a brass
// hint chime, a little fanfare, and an optional slow music-box loop.
// No audio files, no network.
let ctx = null;
let soundOn = true;
let musicTimer = null;
let musicStep = 0;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, dur, type, gain, when = 0, slideTo = null) {
  const ac = ensure();
  if (!ac || !soundOn) return;
  const t0 = ac.currentTime + when;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}
const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
export const sfx = {
  get enabled() { return soundOn; },
  toggle() { soundOn = !soundOn; return soundOn; },
  unlock() { ensure(); },
  found(streak = 1) {
    const base = SCALE[Math.min(SCALE.length - 1, streak - 1)];
    tone(base, 0.34, 'sine', 0.22);
    tone(base * 2, 0.22, 'sine', 0.07);
    tone(base * 1.5, 0.3, 'triangle', 0.1, 0.07);
  },
  wrong() {
    tone(146.83, 0.24, 'triangle', 0.2, 0, 98);
    tone(73.42, 0.3, 'sine', 0.16);
  },
  hint() {
    tone(1567.98, 0.5, 'sine', 0.12);
    tone(2093, 0.65, 'sine', 0.08, 0.12);
  },
  click() { tone(880, 0.07, 'triangle', 0.06); },
  win() {
    [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.51].forEach((f, i) =>
      tone(f, 0.55, 'triangle', 0.16, i * 0.13));
  },
  lose() {
    [392, 349.23, 311.13, 261.63].forEach((f, i) => tone(f, 0.5, 'triangle', 0.14, i * 0.18));
  },
};
const MUSIC_LINE = [392, 0, 523.25, 0, 587.33, 0, 523.25, 0, 440, 0, 523.25, 0, 392, 0, 0, 0,
  349.23, 0, 440, 0, 523.25, 0, 440, 0, 329.63, 0, 392, 0, 0, 0, 0, 0];
export function setMusic(on) {
  if (on && !musicTimer) {
    ensure();
    musicTimer = setInterval(() => {
      const f = MUSIC_LINE[musicStep % MUSIC_LINE.length];
      musicStep++;
      if (f) { tone(f, 1.15, 'sine', 0.045); tone(f * 2, 0.7, 'sine', 0.014); }
      if (musicStep % 16 === 0) tone(130.81, 2.4, 'sine', 0.035);
    }, 340);
  } else if (!on && musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
  return !!musicTimer;
}
