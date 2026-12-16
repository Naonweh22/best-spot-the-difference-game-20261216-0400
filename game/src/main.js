// Boot and the one loop. ?seed=N is accepted for reproducibility;
// ?shot=cover|market|dusk|won stages a screenshot state (see shots.js).
import { newRun, step, remaining } from './world.js';
import { draw } from './render.js';
import { attachInput } from './input.js';
import { makeAudio } from './audio.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const run = newRun(Number(params.get('seed')) || 1);
const audio = makeAudio();
const view = { w: innerWidth, h: innerHeight };
const shot = params.get('shot');
if (shot) stageShot(run, shot);

function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  view.w = innerWidth; view.h = innerHeight;
  canvas.width = Math.round(view.w * dpr); canvas.height = Math.round(view.h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener('resize', resize); resize();

function announce(r) {
  status.textContent = r.phase === 'play'
    ? `${r.message}. ${remaining(r).length} differences remaining, ${Math.ceil(r.timeLeft)} seconds left.`
    : r.message;
}
attachInput(canvas, run, view, audio, announce);
announce(run);

let last = performance.now(), acc = 0;
function frame(now) {
  acc += Math.min(100, now - last); last = now;
  const stepMs = 1000 / 60;
  while (acc >= stepMs) { if (!shot) step(run, stepMs / 1000, audio); else run.t += stepMs / 1000; acc -= stepMs; }
  draw(ctx, run, view);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
