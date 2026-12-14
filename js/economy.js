// ─────────────────────────────────────────────────────────────
//  Economy + save game: cash, XP/levels, tokens, upgrades, paints
// ─────────────────────────────────────────────────────────────
import { GAME, CARS, DEFAULT_CAR, ECON, UPGRADES, PERKS, PAINTS, RIMS, UNDERGLOW, upgradeCost, xpForLevel } from './config.js';

function defaultCarState(id) {
  const c = CARS[id];
  return {
    paint: c.defaultPaint.primary, paint2: c.defaultPaint.secondary || c.defaultPaint.primary,
    rim: c.defaultRim, glow: 'none',
    up: { engine: 0, grip: 0, brakes: 0, suspension: 0, tank: 0 },
  };
}

export function defaultSave() {
  const cars = {};
  for (const id of Object.keys(CARS)) cars[id] = defaultCarState(id);
  return {
    v: 2, cash: ECON.startCash, xp: 0, tokens: 0,
    stats: { dist: 0, jobs: 0, earned: 0, topSpeed: 0, nearMiss: 0, crashes: 0, playTime: 0 },
    car: DEFAULT_CAR, cars,
    ownedPaints: ['onyx', 'obsidian', 'champagne'], ownedRims: ['silver'], ownedGlow: ['none'],
    perks: { license: 0 },
    collected: [],
    fuel: {},
    settings: { quality: 'medium', units: 'kmh', volume: 0.7, fov: 62, timeCycle: true, hour: 23.2, showFps: false, mode: 'comfort', minimap: true, wet: false },
    time: 23.2,
  };
}

export class Economy {
  constructor() {
    this.data = this.load();
    this.listeners = [];
    this.pendingCash = 0;
    this.streak = 1; this.streakTimer = 0;
    this.distAcc = 0;
  }

  load() {
    const base = defaultSave();
    try {
      const raw = localStorage.getItem(GAME.saveKey);
      if (!raw) return base;
      const d = JSON.parse(raw);
      // deep-merge to survive new fields
      const out = Object.assign(base, d);
      out.settings = Object.assign(defaultSave().settings, d.settings || {});
      out.stats = Object.assign(defaultSave().stats, d.stats || {});
      for (const id of Object.keys(CARS)) {
        out.cars[id] = Object.assign(defaultCarState(id), (d.cars || {})[id] || {});
        out.cars[id].up = Object.assign(defaultCarState(id).up, ((d.cars || {})[id] || {}).up || {});
      }
      if (!CARS[out.car]) out.car = DEFAULT_CAR;
      if (!d.v || d.v < 2) { out.v = 2; out.time = 23.2; out.settings.hour = 23.2; } // v1.2: late-night drive by default
      return out;
    } catch (e) { return base; }
  }

  save() {
    try { localStorage.setItem(GAME.saveKey, JSON.stringify(this.data)); return true; } catch (e) { return false; }
  }
  reset() { this.data = defaultSave(); this.save(); }

  on(fn) { this.listeners.push(fn); }
  emit(type, payload) { for (const fn of this.listeners) fn(type, payload); }

  get level() { let l = 1; while (this.data.xp >= xpForLevel(l + 1)) l++; return l; }
  get levelProgress() {
    const l = this.level, a = xpForLevel(l), b = xpForLevel(l + 1);
    return { level: l, cur: this.data.xp - a, need: b - a, frac: (this.data.xp - a) / (b - a) };
  }
  get earnMult() { return (1 + (this.level - 1) * 0.04) * (1 + this.data.perks.license * 0.05); }
  get jobMult() { return (1 + (this.level - 1) * 0.04) * (1 + this.data.perks.license * 0.10); }

  addCash(amount, reason, silent = false) {
    amount = Math.round(amount);
    if (!amount) return;
    this.data.cash += amount;
    if (amount > 0) this.data.stats.earned += amount;
    this.emit('cash', { amount, reason, silent });
  }
  spend(amount) {
    if (this.data.cash < amount) { this.emit('broke', { amount }); return false; }
    this.data.cash -= amount;
    this.emit('cash', { amount: -amount, silent: true });
    return true;
  }
  addXP(n) {
    const before = this.level;
    this.data.xp += Math.round(n);
    const after = this.level;
    if (after > before) this.emit('level', { level: after });
  }
  addToken(id) {
    if (this.data.collected.includes(id)) return false;
    this.data.collected.push(id);
    this.data.tokens += 1;
    this.addCash(ECON.tokenCash, 'Token found');
    this.addXP(60);
    this.emit('token', { count: this.data.collected.length });
    return true;
  }

  /** continuous driving income. Called every frame. */
  drive(dt, metres, kmh, onRoad, crashed) {
    this.data.stats.dist += metres;
    this.data.stats.playTime += dt;
    if (kmh > this.data.stats.topSpeed) this.data.stats.topSpeed = kmh;
    if (crashed) { this.streak = 1; this.streakTimer = 0; this.data.stats.crashes++; this.emit('streak', { streak: 1, lost: true }); }
    if (kmh > 25) {
      this.streakTimer += dt;
      if (this.streakTimer > 20 && this.streak < 3) { this.streak = Math.round((this.streak + 0.25) * 100) / 100; this.streakTimer = 0; this.emit('streak', { streak: this.streak }); }
    }
    let rate = ECON.cashPerMetre;
    if (kmh > 60) rate *= 1.4;
    if (kmh > 120) rate *= 1.35;
    if (!onRoad) rate *= 0.6;
    this.pendingCash += metres * rate * this.streak * this.earnMult;
    this.distAcc += metres;
    if (this.distAcc > 120) { this.addXP(this.distAcc * 0.05 * this.streak); this.distAcc = 0; }
    if (this.pendingCash >= 5) {
      const amt = Math.floor(this.pendingCash);
      this.pendingCash -= amt;
      this.addCash(amt, 'drive', true);
    }
  }

  // ─── shop helpers ──────────────────────────────────────────
  carState(id = this.data.car) { return this.data.cars[id]; }

  upgradeInfo(key, carId = this.data.car) {
    const def = UPGRADES[key];
    const stage = this.carState(carId).up[key];
    const maxed = stage >= def.max;
    return { def, stage, maxed, cost: maxed ? 0 : upgradeCost(def, stage), reqLevel: maxed ? 0 : def.level[stage], locked: !maxed && this.level < def.level[stage] };
  }
  buyUpgrade(key) {
    const info = this.upgradeInfo(key);
    if (info.maxed || info.locked) return false;
    if (!this.spend(info.cost)) return false;
    this.carState().up[key]++;
    this.save();
    this.emit('upgrade', { key });
    return true;
  }
  perkInfo(key) {
    const def = PERKS[key], stage = this.data.perks[key], maxed = stage >= def.max;
    return { def, stage, maxed, cost: maxed ? 0 : upgradeCost(def, stage), reqLevel: maxed ? 0 : def.level[stage], locked: !maxed && this.level < def.level[stage] };
  }
  buyPerk(key) {
    const info = this.perkInfo(key);
    if (info.maxed || info.locked) return false;
    if (!this.spend(info.cost)) return false;
    this.data.perks[key]++;
    this.save();
    return true;
  }
  /** buy (if needed) and equip a cosmetic. kind: paint|paint2|rim|glow */
  equip(kind, id) {
    const table = kind === 'rim' ? RIMS : kind === 'glow' ? UNDERGLOW : PAINTS;
    const owned = kind === 'rim' ? this.data.ownedRims : kind === 'glow' ? this.data.ownedGlow : this.data.ownedPaints;
    const item = table[id];
    if (!owned.includes(id)) {
      if (item.tokens) {
        if (this.data.tokens < item.tokens) { this.emit('broke', { tokens: item.tokens }); return false; }
        this.data.tokens -= item.tokens;
      } else if (!this.spend(item.cost || 0)) return false;
      owned.push(id);
    }
    this.carState()[kind] = id;
    this.save();
    return true;
  }

  vehicleMods(carId = this.data.car) {
    const u = this.carState(carId).up;
    return { torque: 1 + u.engine * 0.07, grip: 1 + u.grip * 0.05, brakes: 1 + u.brakes * 0.1, roll: 1 - u.suspension * 0.16, tank: u.tank * 12, steer: 1 + u.suspension * 0.03 };
  }
}
