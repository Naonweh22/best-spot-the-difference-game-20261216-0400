// Mouse + keyboard. Clicks land in panel coordinates whichever painting
// was clicked; the brass reticle mirrors on both panels for keyboard play.
import { FIELD, LAYOUT, PANEL } from './config.js';
import { clickAt, useHint, startLevel, newRun } from './world.js';

export function toField(run, view, clientX, clientY) {
  const scale = Math.min(view.w / FIELD.w, view.h / FIELD.h);
  return {
    x: (clientX - (view.w - FIELD.w * scale) / 2) / scale,
    y: (clientY - (view.h - FIELD.h * scale) / 2) / scale,
  };
}
export function toPanel(p) {
  for (const box of [LAYOUT.left, LAYOUT.right]) {
    if (p.x >= box.x && p.x <= box.x + box.w && p.y >= box.y && p.y <= box.y + box.h)
      return { x: p.x - box.x, y: p.y - box.y };
  }
  return null;
}

export function advance(run) {
  if (run.phase === 'title') startLevel(run, 0);
  else if (run.phase === 'paused') run.phase = 'play';
  else if (run.phase === 'cleared') startLevel(run, run.level + 1);
  else if (run.phase === 'over') startLevel(run, run.level);
  else if (run.phase === 'won') { Object.assign(run, newRun(run.seed)); startLevel(run, 0); }
}

export function attachInput(canvas, run, view, audio, announce) {
  canvas.addEventListener('pointerdown', (e) => {
    audio.unlock();
    const p = toField(run, view, e.clientX, e.clientY);
    if (run.phase !== 'play') {
      if (Math.abs(p.x - FIELD.w / 2) < 200 && p.y > 480 && p.y < 590) { advance(run); announce(run); }
      return;
    }
    const panel = toPanel(p);
    if (panel) { run.reticle = panel; clickAt(run, panel.x, panel.y, audio); announce(run); }
  });
  canvas.addEventListener('pointermove', (e) => {
    const panel = toPanel(toField(run, view, e.clientX, e.clientY));
    if (panel) run.hover = panel;
  });
  window.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k)) e.preventDefault();
    audio.unlock();
    if (k === 'enter' || k === ' ') {
      if (run.phase !== 'play') { advance(run); announce(run); }
      else { clickAt(run, run.reticle.x, run.reticle.y, audio); announce(run); }
    } else if (k.startsWith('arrow') || 'wasd'.includes(k)) {
      run.reticleOn = true;
      const step = e.shiftKey ? 36 : 14;
      if (k === 'arrowleft' || k === 'a') run.reticle.x -= step;
      if (k === 'arrowright' || k === 'd') run.reticle.x += step;
      if (k === 'arrowup' || k === 'w') run.reticle.y -= step;
      if (k === 'arrowdown' || k === 's') run.reticle.y += step;
      run.reticle.x = Math.max(0, Math.min(PANEL.w, run.reticle.x));
      run.reticle.y = Math.max(0, Math.min(PANEL.h, run.reticle.y));
    } else if (k === 'h') { useHint(run, audio); announce(run); }
    else if (k === 'p' || k === 'escape') {
      if (run.phase === 'play') run.phase = 'paused';
      else if (run.phase === 'paused') run.phase = 'play';
    } else if (k === 'r' && run.phase !== 'title') startLevel(run, run.level);
    else if (k === 'm') { run.muted = audio.toggleMute(); run.message = run.muted ? 'Sound off' : 'Sound on'; run.messageT = 1.6; }
    else if (['1','2','3'].includes(k)) startLevel(run, Number(k) - 1);
  });
}
