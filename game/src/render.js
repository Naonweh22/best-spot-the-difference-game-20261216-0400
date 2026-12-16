// Renderer: walnut-and-brass frame, the two paintings, found markers on
// BOTH panels, the remaining counter, clock, hints and overlays.
import { FIELD, LAYOUT, LEVELS, DIFFS } from './config.js';
import { drawScene } from './scene.js';
import { remaining } from './world.js';

function rr(c, x, y, w, h, r) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r); c.closePath();
}
function text(c, s, x, y, size, col, align = 'center', weight = 700) {
  c.fillStyle = col; c.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y);
}
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, Math.ceil(s % 60))).padStart(2, '0')}`;

function marker(c, x, y, r, pulse) {
  c.strokeStyle = '#ffdf6b'; c.lineWidth = 5;
  c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 6;
  c.beginPath(); c.arc(x, y, r + pulse, 0, 7); c.stroke();
  c.shadowBlur = 0;
  c.strokeStyle = '#e4572e'; c.lineWidth = 2.4;
  c.beginPath(); c.arc(x, y, r + pulse, 0, 7); c.stroke();
  // Check tick at the top of the ring.
  c.strokeStyle = '#ffdf6b'; c.lineWidth = 4; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x + r * .55, y - r - pulse + 2);
  c.lineTo(x + r * .78, y - r - pulse + 12);
  c.lineTo(x + r * 1.12, y - r - pulse - 8); c.stroke();
}

function panel(c, run, box, altered, label) {
  // Brass frame with corner screws.
  c.fillStyle = '#3a2a1c'; rr(c, box.x - 14, box.y - 14, box.w + 28, box.h + 28, 14); c.fill();
  c.fillStyle = '#c9a24e'; rr(c, box.x - 7, box.y - 7, box.w + 14, box.h + 14, 9); c.fill();
  drawScene(c, box.x, box.y, LEVELS[run.level], altered, run.t);
  for (const id of run.found) {
    const d = DIFFS[id];
    const fresh = run.lastFind?.id === id ? Math.max(0, 1 - (run.t - run.lastFind.t)) * 10 : 0;
    marker(c, box.x + d.x, box.y + d.y, Math.min(d.r, 42), fresh);
  }
  if (run.hintId && run.hintT > 0) {
    const d = DIFFS[run.hintId];
    const p = (Math.sin(run.t * 7) + 1) / 2;
    c.strokeStyle = `rgba(255,223,107,${.45 + p * .5})`; c.lineWidth = 4;
    c.setLineDash([10, 8]);
    c.beginPath(); c.arc(box.x + d.x, box.y + d.y, 58 + p * 12, 0, 7); c.stroke();
    c.setLineDash([]);
  }
  for (const w of run.wrong) {
    const a = Math.max(0, 1 - (run.t - w.t) / 1.1);
    c.strokeStyle = `rgba(230,60,50,${a})`; c.lineWidth = 5; c.lineCap = 'round';
    const x = box.x + w.x, y = box.y + w.y;
    c.beginPath(); c.moveTo(x - 13, y - 13); c.lineTo(x + 13, y + 13);
    c.moveTo(x + 13, y - 13); c.lineTo(x - 13, y + 13); c.stroke();
  }
  text(c, label, box.x + box.w / 2, box.y - 23, 18, '#e8d9b8');
}

export function draw(c, run, view) {
  const { w, h } = view;
  const scale = Math.min(w / FIELD.w, h / FIELD.h);
  c.fillStyle = '#101826'; c.fillRect(0, 0, w, h);
  c.save();
  c.translate((w - FIELD.w * scale) / 2, (h - FIELD.h * scale) / 2);
  c.scale(scale, scale);
  if (run.shake > 0) c.translate((Math.random() - .5) * run.shake * 14, (Math.random() - .5) * run.shake * 10);

  const bg = c.createLinearGradient(0, 0, 0, FIELD.h);
  bg.addColorStop(0, '#1b2a44'); bg.addColorStop(1, '#101826');
  c.fillStyle = bg; c.fillRect(0, 0, FIELD.w, FIELD.h);
  // Faint chart grid.
  c.strokeStyle = 'rgba(140,170,210,.07)'; c.lineWidth = 1;
  for (let x = 0; x <= FIELD.w; x += 60) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, FIELD.h); c.stroke(); }
  for (let y = 0; y <= FIELD.h; y += 60) { c.beginPath(); c.moveTo(0, y); c.lineTo(FIELD.w, y); c.stroke(); }

  text(c, 'TWINLIGHT HARBOR', FIELD.w / 2, 44, 44, '#f3e2c2');
  text(c, 'spot the difference · two paintings, ten quiet changes', FIELD.w / 2, 78, 19, '#9db8d6', 'center', 400);

  const level = LEVELS[run.level];
  const left = remaining(run).length;
  // HUD pills: level, remaining, clock, score, hints.
  const pill = (x, label, value, col = '#f3e2c2') => {
    c.fillStyle = 'rgba(16,24,38,.72)'; rr(c, x, 96, 196, 40, 20); c.fill();
    c.strokeStyle = 'rgba(201,162,78,.6)'; c.lineWidth = 1.6; rr(c, x, 96, 196, 40, 20); c.stroke();
    text(c, label, x + 18, 117, 15, '#9db8d6', 'left', 400);
    text(c, value, x + 178, 117, 22, col, 'right');
  };
  pill(56, 'PICTURE', `${run.level + 1} of 3`);
  pill(392, 'LEFT', `${left} of ${level.diffs.length}`, left ? '#ffdf6b' : '#7fb069');
  pill(624, 'TIME', fmt(run.timeLeft), run.timeLeft <= 15 && run.phase === 'play' ? '#ff7a6b' : '#f3e2c2');
  pill(856, 'SCORE', String(run.score));
  pill(1188, 'HINTS', '✦'.repeat(run.hintsLeft) || '—', '#ffdf6b');

  const altered = new Set(level.diffs);
  panel(c, run, LAYOUT.left, new Set(), 'ORIGINAL');
  panel(c, run, LAYOUT.right, altered, 'TWIN');
  // Versus medallion between the frames.
  c.fillStyle = '#c9a24e'; c.beginPath(); c.arc(720, 412, 27, 0, 7); c.fill();
  c.fillStyle = '#1b2a44'; c.beginPath(); c.arc(720, 412, 21, 0, 7); c.fill();
  text(c, '≠', 720, 414, 30, '#ffdf6b');

  // Progress dots.
  level.diffs.forEach((id, i) => {
    const x = FIELD.w / 2 + (i - (level.diffs.length - 1) / 2) * 34;
    c.fillStyle = run.found.has(id) ? '#7fb069' : 'rgba(157,184,214,.35)';
    c.beginPath(); c.arc(x, 690, 9, 0, 7); c.fill();
    if (run.found.has(id)) text(c, '✓', x, 691, 13, '#101826');
  });

  if (run.messageT > 0) text(c, run.message, FIELD.w / 2, 728, 24, '#ffdf6b');
  text(c, 'Click a difference on either painting · Arrows + Enter · H hint · P pause · R restart · M mute',
    FIELD.w / 2, 862, 18, '#8aa5c4', 'center', 400);
  if (run.streak >= 2 && run.phase === 'play')
    text(c, `streak ×${run.streak}`, FIELD.w / 2, 758, 20, '#f2845c');

  // Keyboard reticle on both panels.
  if (run.phase === 'play' && run.reticleOn) {
    for (const box of [LAYOUT.left, LAYOUT.right]) {
      const x = box.x + run.reticle.x, y = box.y + run.reticle.y;
      c.strokeStyle = '#ffdf6b'; c.lineWidth = 2.6;
      c.beginPath(); c.arc(x, y, 17, 0, 7); c.stroke();
      c.beginPath();
      c.moveTo(x - 26, y); c.lineTo(x - 9, y); c.moveTo(x + 9, y); c.lineTo(x + 26, y);
      c.moveTo(x, y - 26); c.lineTo(x, y - 9); c.moveTo(x, y + 9); c.lineTo(x, y + 26);
      c.stroke();
    }
  }

  if (run.phase !== 'play') overlay(c, run);
  c.restore();
  return scale;
}

function overlay(c, run) {
  c.fillStyle = 'rgba(10,16,28,.66)'; c.fillRect(0, 0, FIELD.w, FIELD.h);
  const cx = FIELD.w / 2;
  c.fillStyle = '#f7ecd2'; rr(c, cx - 360, 238, 720, 424, 22); c.fill();
  c.strokeStyle = '#c9a24e'; c.lineWidth = 5; rr(c, cx - 360, 238, 720, 424, 22); c.stroke();
  if (run.phase === 'title') {
    text(c, 'Twinlight Harbor', cx, 310, 52, '#2c3e50');
    text(c, 'Two harbour paintings. Ten quiet changes in each.', cx, 356, 22, '#5a6b7d', 'center', 400);
    text(c, 'Click a difference on either picture before the clock', cx, 404, 21, '#2c3e50', 'center', 400);
    text(c, 'runs out. Wrong clicks cost 5 seconds. Three pictures:', cx, 434, 21, '#2c3e50', 'center', 400);
    text(c, 'Dawn Harbor · Noon Market · Lantern Dusk', cx, 474, 22, '#8a5a2e');
    button(c, cx, 548, '▶  Start — Dawn Harbor');
    text(c, 'or press Enter · H hint · P pause', cx, 612, 17, '#8a97a8', 'center', 400);
  } else if (run.phase === 'paused') {
    text(c, 'Paused', cx, 360, 48, '#2c3e50');
    text(c, `${remaining(run).length} differences still hiding`, cx, 414, 22, '#5a6b7d', 'center', 400);
    button(c, cx, 500, '▶  Keep looking');
  } else if (run.phase === 'cleared' || run.phase === 'won') {
    text(c, run.phase === 'won' ? 'Harbour Master!' : 'Picture Solved!', cx, 330, 48, '#2c3e50');
    text(c, run.message, cx, 386, 22, '#5a6b7d', 'center', 400);
    text(c, `Score ${run.score} · best streak ×${run.bestStreak} · found ${run.totalFound}`, cx, 434, 23, '#8a5a2e');
    button(c, cx, 522, run.phase === 'won' ? '↻  Play again' : `▶  Next — ${LEVELS[run.level + 1].name}`);
  } else if (run.phase === 'over') {
    text(c, 'Out of Time', cx, 330, 48, '#b23a2e');
    text(c, run.message, cx, 386, 22, '#5a6b7d', 'center', 400);
    text(c, `Score ${run.score} · found ${run.totalFound} in all`, cx, 434, 23, '#8a5a2e');
    button(c, cx, 522, '↻  Try this picture again');
  }
}
function button(c, cx, y, label) {
  c.fillStyle = '#2e7d6b'; rr(c, cx - 190, y - 30, 380, 60, 30); c.fill();
  c.strokeStyle = '#1f5a4d'; c.lineWidth = 3; rr(c, cx - 190, y - 30, 380, 60, 30); c.stroke();
  text(c, label, cx, y + 1, 25, '#ffffff');
}
export const BUTTON = { x: FIELD.w / 2 - 190, y: 518, w: 380, h: 60 };
