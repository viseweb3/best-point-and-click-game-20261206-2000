// input.js — mouse, keyboard and the verb cursor.
// One clear job: turn clicks and keys into game intents.

import { HOTSPOTS, INVENTORY_Y } from './config.js';
import { ITEMS, inventoryOf } from './state.js';

export function hotspotAt(x, y) {
  for (const [id, hs] of Object.entries(HOTSPOTS)) {
    if (x >= hs.x && x <= hs.x + hs.w && y >= hs.y && y <= hs.y + hs.h) return id;
  }
  return null;
}

export function inventorySlotAt(state, x, y) {
  if (y < INVENTORY_Y + 8 || y > INVENTORY_Y + 58) return null;
  const inv = inventoryOf(state);
  for (let i = 0; i < inv.length; i++) {
    const sx = 330 + i * 120;
    if (x >= sx && x <= sx + 104) return inv[i];
  }
  return null;
}

export function verbFor(state, hovered) {
  if (!hovered) return state.selected ? 'Use' : 'Walk';
  if (state.selected) return 'Use';
  if (hovered === 'kiko') return 'Talk';
  if (hovered === 'lamp' || hovered === 'crank' || hovered === 'bell') return 'Use';
  if (hovered === 'door' || hovered === 'oilShed') return 'Look';
  return 'Look';
}

export function verbLabel(state, hovered) {
  if (!hovered) return '';
  const hs = HOTSPOTS[hovered];
  const verb = verbFor(state, hovered);
  if (state.selected) return `${verb} ${ITEMS[state.selected].name} on ${hs.label}`;
  return `${verb} ${hs.label}`;
}

export function cycleHotspots(current) {
  const ids = Object.keys(HOTSPOTS);
  const i = ids.indexOf(current);
  return ids[(i + 1) % ids.length];
}

export function keyForSlot(state, key) {
  const inv = inventoryOf(state);
  const n = parseInt(key, 10);
  if (n >= 1 && n <= inv.length) return inv[n - 1];
  return null;
}
