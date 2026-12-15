# Twinlens — The Cartographer's Doubles

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sidodadi-dev/twinlens/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/sidodadi-dev/twinlens/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Entry for the make.fun bounty: https://make.fun/bounty/best-spot-the-difference-game-20261215-0400

Twelve hand-drawn plates from a travelling mapmaker's atlas — and twelve sly
doubles. Every pair is painted procedurally on canvas from one shared painter's
kit, so the two pictures share a single style and only the planted differences
change: things missing, added, repainted, resized, moved or re-patterned.

## What's inside

- **12 scenes**: Harbor Dawn, Night Market, Alpine Cabin, Desert Oasis, Coral
  Reef, City Rooftops, Farm Morning, Autumn Park, Moon Landing, The Golden
  Crust bakery, Rainy Street and the Library Nook.
- **123 planted differences** (8–12 per plate), each with a name the game
  announces when you ring it ("the dock cat slipped away").
- **4 modes**: Campaign (unlocks + 3 stars per plate), Timed (wrong clicks
  cost 5 seconds), Zen (no timer, no penalty) and a seeded Daily Double that
  is the same plate for everyone that day.
- **Streak multiplier** up to ×8 for quick chained finds, 3 pulsing hints per
  plate, wrong-click penalties, score with speed/time bonuses.
- **14 achievements**, atlas level select with live thumbnails, stars and
  locks, progress saved in localStorage.
- **Feel**: animated vermilion rings with check badges on both plates, find
  bursts, wrong-click X marks, confetti, a magnifier lens, keyboard reticle
  (arrows + Enter), pause/restart, procedural WebAudio sounds (find chime
  rises with your streak) and an optional music-box loop.
- Runs fully offline from `game/index.html` — no network requests, no assets,
  no libraries. Keyboard and mouse.

## Layout

- `game/index.html` + `game/style.css` — page, HUD and screens.
- `game/src/scenes1.js`, `scenes2.js`, `scenes3.js` — the twelve plates and
  their difference lists; `scenes.js` is the atlas index.
- `game/src/paint.js` — the shared painter's kit every plate is drawn from.
- `game/src/game.js` — one play session: timer, streak, hints, markers,
  magnifier, confetti, scoring.
- `game/src/main.js` — title, mode select, level grid, achievements, win/lose.
- `game/src/audio.js`, `save.js`, `rng.js` — procedural sound, localStorage
  progress/achievements, seeded randomness for the Daily Double.
- `main.ts` — hands the game in: copies `game/` and `screenshots/` to the
  output directory and writes `dossier.json` with the vendored make.fun
  library (`vendor/makefun-game.ts`, unchanged from the kit).

## Run it

Serve `game/` with any static file server and open `index.html`, or just open
the file in a desktop browser. To produce the hand-in output:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed — see `LICENSE`.
