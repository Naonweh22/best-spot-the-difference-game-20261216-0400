// Run state and rules: find every difference before the clock runs out.
// A wrong click costs time and score; a hint pulses one unfound spot.
import { LEVELS, DIFFS, SCORE } from './config.js';

export function newRun(seed = 1) {
  return {
    seed, phase: 'title', level: 0, score: 0, totalFound: 0,
    found: new Set(), wrong: [], streak: 0, bestStreak: 0,
    timeLeft: 0, hintsLeft: 0, hintId: null, hintT: 0,
    reticle: { x: 320, y: 240 }, message: '', messageT: 0,
    lastFind: null, shake: 0, elapsed: 0, levelTime: 0,
    results: [], t: 0,
  };
}

export function startLevel(run, idx) {
  run.level = idx;
  run.found = new Set(); run.wrong = []; run.streak = 0;
  run.timeLeft = LEVELS[idx].time; run.hintsLeft = LEVELS[idx].hints;
  run.hintId = null; run.hintT = 0; run.levelTime = 0;
  run.phase = 'play';
  run.message = `${LEVELS[idx].name} — find ${LEVELS[idx].diffs.length} differences`;
  run.messageT = 3.2;
}

export function remaining(run) {
  return LEVELS[run.level].diffs.filter((id) => !run.found.has(id));
}

// A click in panel coordinates (either panel — they share coordinates).
export function clickAt(run, x, y, audio) {
  if (run.phase !== 'play') return null;
  let best = null, bestD = 1e9;
  for (const id of remaining(run)) {
    const d = DIFFS[id];
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist < d.r && dist < bestD) { best = id; bestD = dist; }
  }
  if (best) {
    run.found.add(best); run.totalFound++;
    run.streak++; run.bestStreak = Math.max(run.bestStreak, run.streak);
    const gain = SCORE.find + (run.streak - 1) * SCORE.streakBonus;
    run.score += gain;
    run.lastFind = { id: best, t: run.t, gain };
    if (run.hintId === best) { run.hintId = null; run.hintT = 0; }
    run.message = `Found: ${DIFFS[best].label}  (+${gain})`;
    run.messageT = 2.6;
    audio?.find(run.streak);
    if (remaining(run).length === 0) finishLevel(run, audio);
    return best;
  }
  // Already-found spots are not punished twice.
  for (const id of run.found) {
    const d = DIFFS[id];
    if (Math.hypot(x - d.x, y - d.y) < d.r) return null;
  }
  run.streak = 0; run.shake = .35;
  run.timeLeft = Math.max(0, run.timeLeft - 5);
  run.score = Math.max(0, run.score + SCORE.wrong);
  run.wrong.push({ x, y, t: run.t });
  run.message = 'Not a difference — 5 seconds gone';
  run.messageT = 2.2;
  audio?.wrong();
  return null;
}

export function useHint(run, audio) {
  if (run.phase !== 'play' || run.hintsLeft <= 0) return;
  const left = remaining(run);
  if (!left.length) return;
  run.hintsLeft--;
  run.score = Math.max(0, run.score + SCORE.hint);
  run.hintId = left[Math.floor(Math.random() * left.length)];
  run.hintT = 2.4;
  run.message = 'The brass ring pulses where to look';
  run.messageT = 2.2;
  audio?.hint();
}

function finishLevel(run, audio) {
  const bonus = Math.ceil(run.timeLeft) * SCORE.secondLeft;
  run.score += bonus;
  run.results.push({ level: run.level, time: run.levelTime, bonus, cleared: true });
  audio?.clear();
  run.phase = run.level >= LEVELS.length - 1 ? 'won' : 'cleared';
  run.message = run.phase === 'won'
    ? 'Every picture solved — harbour master!'
    : `Picture solved! Time bonus +${bonus}`;
  run.messageT = 99;
}

export function step(run, dt, audio) {
  run.t += dt;
  if (run.messageT > 0 && run.messageT < 90) run.messageT -= dt;
  if (run.shake > 0) run.shake -= dt;
  if (run.hintT > 0) { run.hintT -= dt; if (run.hintT <= 0) run.hintId = null; }
  run.wrong = run.wrong.filter((w) => run.t - w.t < 1.1);
  if (run.phase !== 'play') return;
  run.elapsed += dt; run.levelTime += dt;
  run.timeLeft -= dt;
  if (run.timeLeft <= 10.05 && Math.ceil(run.timeLeft) !== Math.ceil(run.timeLeft + dt)) audio?.tick();
  if (run.timeLeft <= 0) {
    run.timeLeft = 0;
    run.results.push({ level: run.level, time: run.levelTime, bonus: 0, cleared: false });
    run.phase = 'over';
    run.message = `Out of time — ${remaining(run).length} still hiding`;
    run.messageT = 99;
    audio?.over();
  }
}
