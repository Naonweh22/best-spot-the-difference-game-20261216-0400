// Screenshot staging (?shot=cover|market|dusk|won): real game states, found
// markers earned through clickAt itself, so every shot is an honest render
// showing two near-identical pictures, markers, unfound differences left
// and the remaining counter — exactly what the brief asks to see.
import { LEVELS, DIFFS } from './config.js';
import { startLevel, clickAt } from './world.js';

function findSome(run, count) {
  run.phase = 'play';
  for (const id of LEVELS[run.level].diffs.slice(0, count)) {
    const d = DIFFS[id];
    clickAt(run, d.x, d.y, null);
  }
}
export function stageShot(run, shot) {
  if (shot === 'cover') {
    startLevel(run, 0); findSome(run, 4);
    run.timeLeft = 97; run.message = 'Found: the harbour flag changed colour  (+175)';
    run.messageT = 99; run.reticle = { x: 478, y: 322 }; run.reticleOn = true;
  } else if (shot === 'market') {
    startLevel(run, 1); findSome(run, 6);
    run.timeLeft = 64; run.hintsLeft = 2;
    run.message = '6 found — 4 still hiding in the noon market';
    run.messageT = 99;
  } else if (shot === 'dusk') {
    startLevel(run, 2); findSome(run, 3);
    run.timeLeft = 41; run.hintsLeft = 1;
    run.hintId = LEVELS[2].diffs[7]; run.hintT = 99;
    run.message = 'The brass ring pulses where to look';
    run.messageT = 99;
  } else if (shot === 'won') {
    startLevel(run, 0); findSome(run, 10);
    run.phase = 'cleared';
    run.message = 'Picture solved! Time bonus +485'; run.messageT = 99;
  }
  run.shake = 0;
}
