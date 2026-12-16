// Synthesised WebAudio: soft chimes for finds, a low thud for misses.
// Created on the first user gesture; silent until then, never required.
export function makeAudio() {
  let ctx = null, muted = false;
  const ensure = () => {
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
    if (ctx?.state === 'suspended') ctx.resume();
    return ctx;
  };
  const tone = (freq, dur, type = 'sine', gain = .12, when = 0) => {
    if (muted || !ensure()) return;
    const t0 = ctx.currentTime + when;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
    o.connect(g).connect(ctx.destination); o.start(t0); o.stop(t0 + dur);
  };
  return {
    unlock: ensure,
    toggleMute() { muted = !muted; return muted; },
    get muted() { return muted; },
    find(streak = 1) { const base = 620 + Math.min(streak, 8) * 55; tone(base, .22); tone(base * 1.5, .3, 'sine', .09, .07); },
    wrong() { tone(150, .25, 'triangle', .14); tone(110, .3, 'triangle', .1, .05); },
    hint() { tone(880, .18, 'sine', .07); tone(1174, .24, 'sine', .06, .1); },
    tick() { tone(980, .06, 'square', .03); },
    clear() { [523, 659, 784, 1046].forEach((f, i) => tone(f, .34, 'sine', .11, i * .11)); },
    over() { [392, 330, 262].forEach((f, i) => tone(f, .4, 'triangle', .11, i * .16)); },
  };
}
