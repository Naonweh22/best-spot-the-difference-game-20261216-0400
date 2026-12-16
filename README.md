# best-spot-the-difference-game-20261216-0400

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Naonweh22/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Naonweh22/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

**Twinlight Harbor** is an original spot-the-difference game that runs entirely
offline in a desktop browser. Two near-identical harbour paintings hang side by
side in brass frames — ORIGINAL and TWIN — and ten quiet changes hide in the
twin of each picture: a flag repainted, a gull flown off, a lantern gone out,
the harbour cat wandered away. Click a difference on either painting and a
gold ring marks it on both, the remaining counter ticks down, and streaks pay
bonus points. Wrong clicks cost five seconds. Three pictures — Dawn Harbor,
Noon Market and Lantern Dusk — each repaint the same harbour in a new light
with a fresh set of ten changes drawn from a catalogue of twenty.

## How to play

- **Click** a difference on either painting
- **Arrow keys / WASD** — move the brass reticle (mirrored on both panels), **Enter** to mark
- **H** — hint (a pulsing ring, limited per picture) · **P / Esc** — pause
- **R** — restart the picture · **1–3** — jump to a picture · **M** — mute

## Run it

```sh
node serve.ts
```

Then open <http://localhost:8080> in desktop Chrome. No build step, no network
requests: every script is a file under `game/` and sounds are synthesised with
WebAudio.

## Layout

- `game/index.html` — the page and canvas shell
- `game/src/config.js` — palettes, the twenty-difference catalogue, three pictures
- `game/src/scene.js` — the harbour painter; only the twin gets the changes
- `game/src/world.js` — run state, click judging, hints, clock, scoring
- `game/src/render.js` — brass frames, markers, HUD counter, overlays
- `game/src/input.js` — mouse and keyboard, reticle mirrored on both panels
- `game/src/audio.js` — synthesised WebAudio chimes
- `game/src/shots.js` — deterministic screenshot staging (`?shot=cover&seed=7`)
- `main.ts` — hands `game/` and `screenshots/` in and writes the dossier

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
