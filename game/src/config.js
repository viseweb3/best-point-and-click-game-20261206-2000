// config.js — constants, palette and hotspot layout for Tanjung Senja.
// One clear job: every number the rest of the game shares lives here.

export const VIEW = { width: 1280, height: 800 };

export const PALETTE = {
  nightSkyTop: '#0b1026',
  nightSkyMid: '#1c2a52',
  horizonGlow: '#e8a34c',
  seaDeep: '#12233d',
  seaLight: '#2c4a72',
  sand: '#c9a86a',
  sandDark: '#a8894f',
  rock: '#3a3f52',
  rockLight: '#565d75',
  lighthouseWhite: '#f4ead2',
  lighthouseRed: '#b3402e',
  roof: '#7a2e22',
  doorWood: '#5d3a22',
  lampGlass: '#ffd97a',
  lampGlow: '#ffbf3f',
  foliage: '#2e4d33',
  foliageLight: '#4a7a4f',
  miraCoat: '#c65b3c',
  miraHair: '#2b2118',
  miraSkin: '#e8b98a',
  catFur: '#d8c9a3',
  catStripe: '#8a7448',
  uiPanel: 'rgba(12, 16, 40, 0.88)',
  uiBorder: '#c9a86a',
  uiText: '#ffe9a8',
  uiDim: '#b8a67e',
};

// Hotspot rectangles in scene coordinates (x, y, w, h).
export const HOTSPOTS = {
  lamp:    { x: 585, y: 60,  w: 110, h: 110, label: 'the Great Lamp' },
  crank:   { x: 700, y: 470, w: 90,  h: 90,  label: 'the rusted crank' },
  door:    { x: 880, y: 430, w: 90,  h: 150, label: 'the cottage door' },
  oilShed: { x: 180, y: 470, w: 130, h: 130, label: 'the oil shed' },
  kiko:    { x: 420, y: 540, w: 90,  h: 70,  label: 'Kiko the cat' },
  bell:    { x: 1050, y: 330, w: 70, h: 110, label: 'the tide bell' },
};

// Where Mira stands to use each hotspot.
export const STAND_SPOTS = {
  lamp:  { x: 640, y: 590 },
  crank: { x: 690, y: 590 },
  door:  { x: 900, y: 600 },
  oilShed:{ x: 250, y: 600 },
  kiko:  { x: 480, y: 600 },
  bell:  { x: 1040, y: 600 },
};

export const WALK_SPEED = 260; // pixels per second
export const GROUND_Y = 600;   // Mira walks along this line
export const INVENTORY_Y = 716;
export const DIALOGUE_Y = 610;
