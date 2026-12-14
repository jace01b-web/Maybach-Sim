// ─────────────────────────────────────────────────────────────
//  Global configuration: world layout, cars, economy tables
// ─────────────────────────────────────────────────────────────

export const GAME = {
  title: 'Chauffeur',
  subtitle: 'Luxury Driving Simulator',
  version: '1.1.0',
  audio: false,          // sound is switched off for now — set true to re-enable
  traffic: false,        // AI drivers removed for a calm, empty-streets night drive — set true to bring them back
  saveKey: 'chauffeur_sim_save_v1',
};

// World layout (metres). +Y is up. Cars drive on the right.
export const WORLD = {
  GRID: 160,            // distance between city road centre-lines
  CITY_N: 8,            // drivable blocks per side (9 roads per axis); the city carries on as scenery beyond
  CITY_HALF: 640,       // GRID * CITY_N / 2
  ROAD_W: 18,           // city road width (2 lanes each way)
  SIDEWALK: 5,
  CURB_H: 0.15,
  // ── the rest is left over from the old countryside map (not used by the city-only world) ──
  RING_R: 760,          // radius of the old ring highway (centre-line)
  RING_W: 24,
  BOUND: 1040,          // drivable square half-size
  LAKE: { x: 860, z: 860, r: 135, level: -0.7 },
  COAST_Z: -905,        // Ocean Drive centre-line (beach + ocean to the south)
  COAST_X: 960,         // Ocean Drive half-length
  LANE_IN: 2.25,        // lane centre offsets from road centre-line
  LANE_OUT: 6.5,
};
WORLD.ROAD_HALF = WORLD.ROAD_W / 2;
WORLD.ROADS = Array.from({ length: WORLD.CITY_N + 1 }, (_, i) => -WORLD.CITY_HALF + i * WORLD.GRID);

// Spawn: outer lane of the x=0 avenue, heading north (+Z)
export const SPAWN = { x: -6.5, z: -250, yaw: 0 };

// ─── Cars ────────────────────────────────────────────────────
// Car local space after rigging: +Z forward, +X left, +Y up.
export const CARS = {
  maybach2021: {
    id: 'maybach2021',
    name: 'Mercedes-Maybach S-Class',
    year: 2021,
    badge: 'Default',
    blurb: 'Two-tone V12 flagship. Whisper-quiet, endlessly smooth.',
    loader: 'fbx',
    url: 'models/maybach2021/maybach2021.fbx',
    texPath: 'models/maybach2021/textures/',
    texPack: 'models/maybach2021/textures.js',
    rotY: 0,
    hide: [],
    wheels: {
      spin: ['desirefxme_024', 'desirefxme_025', 'MM_Rim_Main_Max', 'M_Rim_Main_Max', 'M_Rim_Main_Max1',
        'M_Rim_Main_Max2', 'MM_RimBadge_Max', 'M_RimBadge_Max', 'M_RimBadge_Max1', 'M_RimBadge_Max2'],
      steerOnly: ['desirefxme_026', 'desirefxme_027'],
      tire: ['desirefxme_024', 'desirefxme_025'],
    },
    twoTone: true,
    defaultPaint: { primary: 'onyx', secondary: 'champagne' },
    defaultRim: 'silver',
    seat: { x: 0.40, y: 1.13, z: -0.15 },
    stats: {
      mass: 2350, peakTorque: 900, hp: 621, redline: 6400, idle: 700,
      gears: [5.35, 3.24, 2.25, 1.64, 1.21, 1.0, 0.87, 0.72, 0.60], reverse: 4.8, final: 2.65,
      topSpeed: 250, dragArea: 0.70, cgHeight: 0.56, frontShare: 0.53, mu: 1.05, steerMax: 0.62,
      awdFront: 0.4, tank: 76, zeroTo100: 4.5,
    },
  },
  maybach2022: {
    id: 'maybach2022',
    name: 'Mercedes-Maybach S-Class',
    year: 2022,
    badge: 'Test car',
    blurb: 'Alternate model for testing. Slightly lighter, sharper steering.',
    loader: 'gltf',
    url: 'models/maybach2022/maybach2022.glb',
    rotY: Math.PI / 2,
    hide: ['Object_6', 'Object_7'],
    wheels: {
      spin: ['Object_37', 'Object_38', 'Object_29', 'Object_34', 'Object_56', 'Object_57'],
      steerOnly: ['Object_58', 'Object_59'],
      tire: ['Object_37', 'Object_38'],
    },
    twoTone: false,
    defaultPaint: { primary: 'obsidian' },
    defaultRim: 'silver',
    seat: { x: 0.40, y: 1.15, z: -0.10 },
    stats: {
      mass: 2280, peakTorque: 830, hp: 563, redline: 6300, idle: 700,
      gears: [5.35, 3.24, 2.25, 1.64, 1.21, 1.0, 0.87, 0.72, 0.60], reverse: 4.8, final: 2.65,
      topSpeed: 250, dragArea: 0.68, cgHeight: 0.55, frontShare: 0.52, mu: 1.07, steerMax: 0.64,
      awdFront: 0.4, tank: 76, zeroTo100: 4.7,
    },
  },
};
export const DEFAULT_CAR = 'maybach2021';

// ─── Paints ──────────────────────────────────────────────────
// cost in cash ($) or tokens (◆)
export const PAINTS = {
  onyx:       { name: 'Onyx Black',        color: '#0c0b0c', metal: 0.3, rough: 0.26, cc: 1, cost: 0 },
  obsidian:   { name: 'Obsidian Black',    color: '#121418', metal: 0.4, rough: 0.28, cc: 1, cost: 0 },
  champagne:  { name: 'Kalahari Champagne',color: '#9a8a68', metal: 0.75, rough: 0.30, cc: 1, cost: 0 },
  bordeaux:   { name: 'Rubellite Bordeaux',color: '#3a0710', metal: 0.6, rough: 0.30, cc: 1, cost: 1500 },
  diamond:    { name: 'Diamond White',     color: '#e7e6e1', metal: 0.25, rough: 0.30, cc: 1, cost: 1500 },
  selenite:   { name: 'Selenite Grey',     color: '#5b5e62', metal: 0.7, rough: 0.32, cc: 1, cost: 1500 },
  nautical:   { name: 'Nautical Blue',     color: '#0e1d36', metal: 0.65, rough: 0.30, cc: 1, cost: 2000 },
  emerald:    { name: 'Emerald Green',     color: '#0b2a1f', metal: 0.65, rough: 0.30, cc: 1, cost: 2000 },
  silverarrow:{ name: 'Iridium Silver',    color: '#a5a8ab', metal: 0.85, rough: 0.28, cc: 1, cost: 2500 },
  sunset:     { name: 'Hyacinth Red',      color: '#6e0b14', metal: 0.6, rough: 0.28, cc: 1, cost: 2500 },
  // token paints
  gold:       { name: 'Liquid Gold',       color: '#c9a24a', metal: 1.0, rough: 0.18, cc: 1, tokens: 5 },
  rosegold:   { name: 'Rose Gold',         color: '#b7786a', metal: 1.0, rough: 0.2,  cc: 1, tokens: 5 },
  matte:      { name: 'Matte Obsidian',    color: '#151515', metal: 0.2, rough: 0.75, cc: 0, tokens: 6 },
  chrome:     { name: 'Mirror Chrome',     color: '#d8d8d8', metal: 1.0, rough: 0.04, cc: 0.5, tokens: 10 },
};

export const RIMS = {
  silver:   { name: 'Polished Silver', color: '#b9bbbe', metal: 1, rough: 0.18, cost: 0 },
  black:    { name: 'Gloss Black',     color: '#0d0d0e', metal: 0.6, rough: 0.2, cost: 800 },
  gunmetal: { name: 'Gunmetal',        color: '#3d3f43', metal: 1, rough: 0.3, cost: 800 },
  gold:     { name: 'Brushed Gold',    color: '#b08d45', metal: 1, rough: 0.25, cost: 1200 },
};

export const UNDERGLOW = {
  none:   { name: 'None', color: null, tokens: 0 },
  ice:    { name: 'Ice White', color: '#cfe8ff', tokens: 8 },
  amber:  { name: 'Champagne Amber', color: '#ffb35c', tokens: 8 },
  violet: { name: 'Royal Violet', color: '#9b5cff', tokens: 8 },
};

// ─── Upgrades (per car) ──────────────────────────────────────
export const UPGRADES = {
  engine:     { name: 'Engine Tune',        icon: '⚙', desc: '+7% torque per stage', max: 5, base: 3000, growth: 1.75, level: [1, 2, 4, 6, 9] },
  grip:       { name: 'Performance Tyres',  icon: '◎', desc: '+5% grip per stage',    max: 5, base: 2200, growth: 1.7,  level: [1, 2, 3, 5, 8] },
  brakes:     { name: 'Ceramic Brakes',     icon: '◉', desc: '+10% stopping power',   max: 4, base: 1800, growth: 1.7,  level: [1, 2, 4, 6] },
  suspension: { name: 'Air Body Control',   icon: '≋', desc: 'Less body roll, sharper turn-in', max: 4, base: 2000, growth: 1.7, level: [1, 3, 5, 7] },
  tank:       { name: 'Extended Tank',      icon: '⛽', desc: '+12 L fuel capacity',   max: 3, base: 1500, growth: 1.8,  level: [1, 2, 4] },
};
// account-wide perks
export const PERKS = {
  license: { name: 'Chauffeur Licence', icon: '★', desc: '+10% job pay and +5% driving cash per tier', max: 5, base: 4000, growth: 2.0, level: [2, 4, 6, 9, 12] },
};

export const ECON = {
  startCash: 750,
  cashPerMetre: 0.035,
  fuelPrice: 1.85,       // $/L
  towFee: 250,
  roadsideFuel: 220,     // emergency delivery of 20 L
  repairPerHit: 0,       // keep it friendly
  nearMiss: 30,
  tokenCash: 150,
};

export function upgradeCost(def, stage) {
  return Math.round(def.base * Math.pow(def.growth, stage) / 50) * 50;
}

export function xpForLevel(level) {
  // cumulative XP needed to reach `level`
  return Math.round(300 * Math.pow(level - 1, 1.55));
}
