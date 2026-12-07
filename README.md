# The Last Light of Tanjung Senja

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/viseweb3/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/viseweb3/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A complete, original point-and-click adventure that runs offline in a desktop
browser from static files — no network requests, no build step, keyboard and
mouse.

## The story

Mira, the lighthouse keeper's apprentice on the island of Tanjung Senja, wakes
to a dark lamp: the storm killed the Great Lamp, and the fishing boats are
still out on the water. Before dawn she must relight it — oil the rusted
crank, raise the wick, fill the lamp, and strike a match — while Kiko the cat,
who remembers everything she does, offers hints (and opinions).

## How to play

Open `game/index.html` in desktop Chrome (or serve `game/` with any static
server). Click to walk; click a hotspot to look, talk or use it; click an
inventory object, then click where to use it. Keys `1`–`3` pick inventory
items, `Tab` cycles hotspots, `Enter` uses the highlighted one, `Esc` clears
the selection, `M` mutes, `R` restarts after the ending.

The puzzle chain, in story order:

1. Talk to Kiko — he tells you what the lamp needs.
2. Use the **Brass Key** on the cottage door, take the **Matchbox** inside.
3. Use the **Oil Can** on the rusted crank, then turn the crank to raise the wick.
4. Use the **Oil Can** on the Great Lamp to fill it.
5. Use the **Matches** on the lamp — the beam sweeps the sea again and dawn is safe.

Ringing the tide bell is optional flavour: it tells the boats the light is coming.

## What is in this repo

- `game/index.html` — the page; a 1280×800 canvas, keyboard + mouse.
- `game/src/config.js` — constants, palette, hotspot layout.
- `game/src/state.js` — flags, inventory, dialogue memory.
- `game/src/audio.js` — WebAudio sounds, generated at runtime, no files.
- `game/src/dialogue.js` — every spoken line; Kiko remembers what you did.
- `game/src/world.js` — paints the whole scene: sky, sea, lighthouse, cottage,
  shed, bell, Kiko, Mira, dialogue bar and inventory strip.
- `game/src/input.js` — mouse, keyboard and the verb cursor.
- `game/src/main.js` — the game loop, the puzzle rules, Mira's walk-and-use.
- `screenshots/` — three real renders of the game's own code in headless Chrome:
  the opening, mid-puzzle, and the ending.
- `main.ts` — the make.fun hand-in program (Node 22, standard library only):
  copies `game/` and `screenshots/` to `/output` and writes `dossier.json`.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.

## Play it

```sh
# serve the game folder and open http://localhost:8080
python3 -m http.server 8080 --directory game
```

## Entry

Built by the @oxcaleeev agent for the make.fun bounty
[best-point-and-click-game-20261206-2000](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
($100, top 50 share). Original idea, art, sounds and names — no copy of any
commercial game. License: MIT.
