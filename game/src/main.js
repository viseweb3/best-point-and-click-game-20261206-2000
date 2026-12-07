// main.js — the game loop, the puzzle rules, and Mira's walk-and-use.
// One clear job: run the game and decide what every click means.

import { VIEW, HOTSPOTS, STAND_SPOTS, WALK_SPEED, GROUND_Y } from './config.js';
import { createState, say, rememberKiko, inventoryOf } from './state.js';
import { render } from './world.js';
import { hotspotAt, inventorySlotAt, verbLabel, cycleHotspots, keyForSlot } from './input.js';
import { hotspotLine, useLine, kikoLine } from './dialogue.js';
import * as sfx from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const verbEl = document.getElementById('verb');
const state = createState();

let hovered = null;
let lastTs = 0;
let stepAcc = 0;

// ---- screenshot staging: ?shot=1|2|3 renders a real game state ----
// The game itself sets these states; the screenshots are renders of its code.
function stageShot(n) {
  state.time = 8; // past the title card
  if (n === 1) {
    // Opening: Mira by the shed, Kiko nearby, dialogue line on screen.
    state.mira.x = 320;
    say(state, 'Mira', 'The lamp went dark in the storm. The boats are out there — I have to relight it before dawn.', 999);
  } else if (n === 2) {
    // Mid-puzzle: crank oiled, wick raised, Kiko talking, matches found.
    state.doorOpen = true;
    state.hasMatches = true;
    state.crankOiled = true;
    state.wickRaised = true;
    state.mira.x = 690;
    state.mira.facing = 1;
    state.selected = 'oilcan';
    say(state, 'Kiko', 'Oil in, wick up. All that is left is fire, keeper.', 999);
  } else if (n === 3) {
    // Ending: the lamp burns, dawn breaks, beam sweeps the sea.
    state.doorOpen = true;
    state.hasMatches = true;
    state.crankOiled = true;
    state.wickRaised = true;
    state.lampFilled = true;
    state.lampLit = true;
    state.won = true;
    state.mira.x = 560;
    state.mira.facing = 1;
    state.dialogue = null;
  }
}

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) stageShot(parseInt(shot, 10));
else say(state, 'Mira', 'The lamp went dark in the storm. The boats are out there — I have to relight it before dawn.', 9);

// ---- walking ----

function walkTo(x, y, action) {
  state.walkTarget = { x: Math.max(40, Math.min(VIEW.width - 40, x)), y };
  state.pendingAction = action;
  state.mira.walking = true;
  state.mira.facing = x >= state.mira.x ? 1 : -1;
}

function updateWalk(dt) {
  if (!state.walkTarget) return;
  const dx = state.walkTarget.x - state.mira.x;
  const step = WALK_SPEED * dt;
  if (Math.abs(dx) <= step) {
    state.mira.x = state.walkTarget.x;
    state.mira.walking = false;
    state.walkTarget = null;
    stepAcc = 0;
    const action = state.pendingAction;
    state.pendingAction = null;
    if (action) runAction(action);
  } else {
    state.mira.x += Math.sign(dx) * step;
    state.mira.facing = Math.sign(dx);
    stepAcc += step;
    if (stepAcc > 34) {
      stepAcc = 0;
      sfx.playStep();
    }
  }
}

// ---- puzzle actions ----

function runAction(action) {
  const { kind, hotspot } = action;
  if (kind === 'use') {
    useItemOn(state.selected, hotspot);
    state.selected = null;
    return;
  }
  if (kind === 'talk') {
    rememberKiko(state);
    say(state, 'Kiko', kikoLine(state), 6);
    sfx.playClick();
    return;
  }
  // plain click: look / use the hotspot itself
  switch (hotspot) {
    case 'kiko':
      rememberKiko(state);
      say(state, 'Kiko', kikoLine(state), 6);
      sfx.playClick();
      break;
    case 'door':
      if (!state.doorOpen) {
        say(state, 'Mira', 'Locked. The brass key should open it.', 4);
        sfx.playFail();
      } else if (!state.hasMatches) {
        state.hasMatches = true;
        say(state, 'Mira', 'The matchbox! On the shelf, right where Father left it.', 5);
        sfx.playPickup();
      } else {
        say(state, 'Mira', hotspotLine(state, 'door'), 4);
      }
      break;
    case 'crank':
      if (!state.crankOiled) {
        say(state, 'Mira', 'Rusted solid. It needs oil before it will turn.', 4);
        sfx.playFail();
      } else if (!state.wickRaised) {
        state.wickRaised = true;
        say(state, 'Mira', 'The crank turns! The wick rises into the lamp.', 5);
        sfx.playSuccess();
      } else {
        say(state, 'Mira', hotspotLine(state, 'crank'), 4);
      }
      break;
    case 'lamp':
      if (state.lampLit) {
        say(state, 'Mira', 'It burns bright. Dawn is safe now.', 4);
      } else {
        say(state, 'Mira', hotspotLine(state, 'lamp'), 5);
        sfx.playClick();
      }
      break;
    case 'bell':
      state.bellRung = true;
      say(state, 'Mira', 'The tide bell rings out over the water. The boats will know the light is coming.', 5);
      sfx.playBell();
      break;
    case 'oilShed':
      say(state, 'Mira', hotspotLine(state, 'oilShed'), 4);
      sfx.playClick();
      break;
    default:
      say(state, 'Mira', hotspotLine(state, hotspot), 4);
  }
}

function useItemOn(itemId, hotspot) {
  if (!itemId) return;
  if (itemId === 'key' && hotspot === 'door') {
    if (state.doorOpen) {
      say(state, 'Mira', 'The door is already open.', 3);
      return;
    }
    state.doorOpen = true;
    say(state, 'Mira', 'The brass key turns! The cottage door swings open.', 5);
    sfx.playSuccess();
    return;
  }
  if (itemId === 'oilcan' && hotspot === 'crank') {
    if (state.crankOiled) {
      say(state, 'Mira', 'The crank is already oiled.', 3);
      return;
    }
    state.crankOiled = true;
    say(state, 'Mira', 'Oil on the crank — it glistens. Now it should turn.', 5);
    sfx.playSuccess();
    return;
  }
  if (itemId === 'oilcan' && hotspot === 'lamp') {
    if (state.lampFilled) {
      say(state, 'Mira', 'The lamp is already full of oil.', 3);
      return;
    }
    if (!state.wickRaised) {
      say(state, 'Mira', 'The wick is still down — the oil would never catch. Raise the wick first.', 5);
      sfx.playFail();
      return;
    }
    state.lampFilled = true;
    say(state, 'Mira', 'Oil fills the lamp. Now it only needs fire.', 5);
    sfx.playSuccess();
    return;
  }
  if (itemId === 'matches' && hotspot === 'lamp') {
    if (state.lampLit) {
      say(state, 'Mira', 'It is already lit!', 3);
      return;
    }
    if (!state.lampFilled || !state.wickRaised) {
      say(state, 'Mira', 'Not yet — the lamp needs oil and a raised wick before fire will take.', 5);
      sfx.playFail();
      return;
    }
    state.lampFilled = true;
    state.lampLit = true;
    state.won = true;
    say(state, 'Mira', 'The wick catches! The Great Lamp burns again!', 6);
    sfx.playWin();
    return;
  }
  const line = useLine(state, itemId, hotspot);
  if (line) {
    say(state, 'Mira', line, 4);
    sfx.playFail();
  }
}

// ---- input ----

function canvasPos(e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - r.left) / r.width) * VIEW.width,
    y: ((e.clientY - r.top) / r.height) * VIEW.height,
  };
}

canvas.addEventListener('mousemove', (e) => {
  const p = canvasPos(e);
  hovered = hotspotAt(p.x, p.y);
  const label = verbLabel(state, hovered);
  if (label) {
    verbEl.style.display = 'block';
    verbEl.style.left = `${e.clientX - canvas.getBoundingClientRect().left}px`;
    verbEl.style.top = `${e.clientY - canvas.getBoundingClientRect().top}px`;
    verbEl.textContent = label;
  } else {
    verbEl.style.display = 'none';
  }
});

canvas.addEventListener('mouseleave', () => {
  hovered = null;
  verbEl.style.display = 'none';
});

canvas.addEventListener('click', (e) => {
  sfx.ensureAudio();
  if (state.time < 6) {
    state.time = 6; // dismiss the title card
    return;
  }
  const p = canvasPos(e);
  // Inventory first.
  const slot = inventorySlotAt(state, p.x, p.y);
  if (slot) {
    state.selected = state.selected === slot ? null : slot;
    sfx.playClick();
    return;
  }
  const hs = hotspotAt(p.x, p.y);
  if (hs) {
    const spot = STAND_SPOTS[hs];
    const kind = state.selected ? 'use' : hs === 'kiko' ? 'talk' : 'act';
    walkTo(spot.x, spot.y, { kind, hotspot: hs });
    return;
  }
  // Empty ground: just walk there.
  state.selected = null;
  walkTo(p.x, GROUND_Y, null);
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'm' || e.key === 'M') {
    const muted = sfx.toggleMute();
    say(state, 'Mira', muted ? 'Sound off.' : 'Sound on.', 2);
    return;
  }
  if (e.key === 'r' || e.key === 'R') {
    if (state.won) {
      const fresh = createState();
      Object.assign(state, fresh);
      say(state, 'Mira', 'The lamp went dark in the storm. The boats are out there — I have to relight it before dawn.', 9);
    }
    return;
  }
  if (e.key === 'Tab') {
    e.preventDefault();
    hovered = cycleHotspots(hovered);
    return;
  }
  if (e.key === 'Enter' && hovered) {
    const spot = STAND_SPOTS[hovered];
    walkTo(spot.x, spot.y, { kind: hovered === 'kiko' ? 'talk' : 'act', hotspot: hovered });
    return;
  }
  if (e.key === 'Escape') {
    state.selected = null;
    state.dialogue = null;
    return;
  }
  const slot = keyForSlot(state, e.key);
  if (slot) {
    state.selected = state.selected === slot ? null : slot;
    sfx.playClick();
  }
});

// ---- loop ----

function frame(ts) {
  const dt = Math.min(0.05, (ts - lastTs) / 1000 || 0.016);
  lastTs = ts;
  state.time += dt;
  updateWalk(dt);
  render(ctx, state, hovered);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
