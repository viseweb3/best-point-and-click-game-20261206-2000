// state.js — the game's memory: flags, inventory, dialogue and the win.
// One clear job: hold what happened so the world and the NPC can remember it.

export function createState() {
  return {
    // Puzzle flags, in story order.
    doorOpen: false,
    hasMatches: false,
    crankOiled: false,
    wickRaised: false,
    lampFilled: false,
    lampLit: false,
    bellRung: false,
    won: false,
    metKiko: false,
    talkedToKiko: 0,
    // Selected inventory item id, or null.
    selected: null,
    // Mira's position and walk target.
    mira: { x: 320, y: 600, facing: 1, walking: false },
    walkTarget: null,
    pendingAction: null, // { kind, hotspot } to run when Mira arrives
    dialogue: null,      // { speaker, text, until }
    hint: '',
    beamAngle: 0,
    time: 0,
  };
}

export const ITEMS = {
  key:     { id: 'key',     name: 'Brass Key',  color: '#d8b45a', shape: 'key' },
  oilcan:  { id: 'oilcan',  name: 'Oil Can',    color: '#7a8a99', shape: 'can' },
  matches: { id: 'matches', name: 'Matchbox',   color: '#b3402e', shape: 'box' },
};

export function startInventory() {
  // Mira begins the night with two objects: the brass key and the oil can.
  return ['key', 'oilcan'];
}

export function inventoryOf(state) {
  const inv = startInventory();
  if (state.hasMatches) inv.push('matches');
  return inv;
}

export function say(state, speaker, text, seconds = 5) {
  state.dialogue = { speaker, text, until: state.time + seconds };
}

export function rememberKiko(state) {
  state.talkedToKiko += 1;
  state.metKiko = true;
}
