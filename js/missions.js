// ─────────────────────────────────────────────────────────────
//  Chauffeur jobs, collectible tokens, fuel stations
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { ECON } from './config.js';
import { radialTexture } from './textures.js';

const VIPS = [
  ['Mr. Ashford', 'shipping magnate'], ['Ms. Delacroix', 'fashion house director'], ['Dr. Okonkwo', 'surgeon'],
  ['Lord Pemberton', 'old money'], ['Mrs. Castellane', 'art collector'], ['Mr. Tanaka', 'tech founder'],
  ['Ms. Varga', 'concert pianist'], ['Sheikh Al-Rashid', 'investor'], ['Mr. Lindqvist', 'architect'],
  ['Madame Moreau', 'perfumer'], ['Mr. Okafor', 'football club owner'], ['Ms. Sato', 'film producer'],
  ['Senator Hale', 'politician'], ['Mrs. Abernathy', 'hotel heiress'], ['Mr. Romano', 'restaurateur'],
];
const PLACES = ['The Grand Hotel', 'Opera House', 'Riverside Tower', 'The Embassy', 'Harbour Club', 'Central Gallery',
  'Hartley & Sons Bank', 'Château Restaurant', 'City Hall', 'The Ritz Lounge', 'Private Jet Terminal', 'Concert Hall',
  'Crown Casino', 'Royal Theatre', 'Exchange Plaza', 'St. Albans Hospital'];
const COMPLAINTS = ['"Gently, please — my coffee."', '"Is this a taxi or a rally car?"', '"I said smooth, not fast."', '"Please. Mind the bumps."', '"My driver at home never does that."'];
const PRAISE = ['"Wonderfully smooth."', '"Like floating on a cloud."', '"You drive beautifully."', '"Splendid. I barely noticed the corners."'];

function beacon(color) {
  const g = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 60, 32, 1, true), mat);
  pillar.position.y = 30;
  // vertical fade via vertex colours
  const pos = pillar.geometry.attributes.position, cols = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) { const t = 1 - (pos.getY(i) + 30) / 60; cols[i * 3] = cols[i * 3 + 1] = cols[i * 3 + 2] = t; }
  pillar.geometry.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  mat.vertexColors = true;
  const ring = new THREE.Mesh(new THREE.RingGeometry(3.6, 4.4, 48), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.25;
  const disc = new THREE.Mesh(new THREE.CircleGeometry(3.6, 48), new THREE.MeshBasicMaterial({ map: radialTexture(), color, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending }));
  disc.rotation.x = -Math.PI / 2; disc.position.y = 0.22;
  g.add(pillar, ring, disc);
  g.userData = { ring, pillar };
  return g;
}

export class Missions {
  constructor(scene, world, eco, hud, audio) {
    Object.assign(this, { scene, world, eco, hud, audio });
    this.offers = [];
    this.job = null;
    this.r = Math.random;
    this.group = new THREE.Group(); scene.add(this.group);
    this.tokenMeshes = [];
    this.buildTokens();
    this.refuelling = false;
    this.cooldown = 0;
  }

  // ─── tokens ────────────────────────────────────────────────
  buildTokens() {
    const gold = new THREE.MeshStandardMaterial({ color: 0xe0b55a, metalness: 1, roughness: 0.15, emissive: 0x7a5410, emissiveIntensity: 0.5 });
    const geo = new THREE.OctahedronGeometry(0.75, 0);
    const ringG = new THREE.TorusGeometry(1.15, 0.07, 8, 40);
    const glowM = new THREE.SpriteMaterial({ map: radialTexture('rgba(255,215,120,0.9)', 'rgba(255,190,80,0.25)'), color: 0xffd27a, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    for (const s of this.world.tokenSpots) {
      if (this.eco.data.collected.includes(s.id)) continue;
      const g = new THREE.Group();
      const gem = new THREE.Mesh(geo, gold); gem.scale.y = 1.4;
      const ring = new THREE.Mesh(ringG, gold);
      const glow = new THREE.Sprite(glowM); glow.scale.set(4.5, 4.5, 1);
      g.add(gem, ring, glow);
      g.position.set(s.x, s.y, s.z);
      g.userData = { spot: s, gem, ring, base: s.y };
      this.group.add(g);
      this.tokenMeshes.push(g);
    }
  }

  // ─── offers ────────────────────────────────────────────────
  makeOffer(px, pz) {
    const spots = this.world.pickupSpots;
    for (let k = 0; k < 60; k++) {
      const s = spots[Math.floor(this.r() * spots.length)];
      const d = Math.hypot(s.x - px, s.z - pz);
      if (d < 140 || d > 900) continue;
      if (this.offers.some((o) => Math.hypot(o.x - s.x, o.z - s.z) < 120)) continue;
      const [name, title] = VIPS[Math.floor(this.r() * VIPS.length)];
      const premium = this.r() < 0.18;
      const o = { ...s, name, title, premium, mesh: beacon(premium ? 0xc88cff : 0xf2c66d) };
      o.mesh.position.set(s.x, this.world.heightAt(s.x, s.z), s.z);
      this.group.add(o.mesh);
      this.offers.push(o);
      return o;
    }
    return null;
  }

  clearOffers() { for (const o of this.offers) this.group.remove(o.mesh); this.offers = []; }

  startJob(o, px, pz) {
    const spots = this.world.pickupSpots;
    let dest = null;
    for (let k = 0; k < 100; k++) {
      const s = spots[Math.floor(this.r() * spots.length)];
      const d = Math.hypot(s.x - o.x, s.z - o.z);
      if (d > 420 && d < 1300) { dest = s; break; }
    }
    if (!dest) dest = spots[Math.floor(this.r() * spots.length)];
    const dist = Math.hypot(dest.x - o.x, dest.z - o.z) * 1.25; // manhattan-ish
    const mesh = beacon(0x6fd3ff);
    mesh.position.set(dest.x, this.world.heightAt(dest.x, dest.z), dest.z);
    this.group.add(mesh);
    this.job = {
      vip: o.name, title: o.title, premium: o.premium, place: PLACES[Math.floor(this.r() * PLACES.length)],
      dest, mesh, dist, time: dist / 11 + 40, limit: dist / 11 + 40, comfort: 100, hits: 0, phase: 'boarding', board: 0,
      lastComment: 0,
    };
    this.group.remove(o.mesh);
    this.offers = this.offers.filter((x) => x !== o);
    this.audio.sfx('door');
    this.hud.toast(`${o.name} is getting in…`, 'gold');
  }

  cancelJob(reason = 'Job cancelled') {
    if (!this.job) return;
    this.group.remove(this.job.mesh);
    this.job = null;
    this.hud.toast(reason, 'warn');
    this.audio.sfx('error');
    this.cooldown = 4;
  }

  finishJob() {
    const j = this.job;
    const timeFactor = j.time > j.limit * 0.35 ? 1.25 : j.time > 0 ? 1.0 : 0.6;
    const comfortFactor = 0.35 + 0.65 * (j.comfort / 100);
    let pay = (70 + j.dist * 0.2) * comfortFactor * timeFactor * this.eco.jobMult * (j.premium ? 2 : 1);
    const tip = j.comfort >= 90 ? pay * 0.25 : 0;
    pay = Math.round(pay); const tipR = Math.round(tip);
    this.eco.addCash(pay + tipR, 'Job complete');
    this.eco.addXP(90 + j.dist * 0.07 * (j.premium ? 1.6 : 1));
    this.eco.data.stats.jobs++;
    if (j.premium && j.comfort > 80) { this.eco.data.tokens++; this.hud.toast('Premium client bonus: +1 ◆ token', 'gold'); }
    this.eco.save();
    this.group.remove(j.mesh);
    this.audio.sfx('door'); this.audio.sfx('bigcash');
    this.hud.jobResult({ vip: j.vip, place: j.place, pay, tip: tipR, comfort: Math.round(j.comfort), timeFactor, premium: j.premium });
    this.job = null;
    this.cooldown = 3;
  }

  // ─── per-frame ─────────────────────────────────────────────
  update(dt, v, input, t) {
    const p = v.pos;
    const kmh = v.kmh;
    let prompt = null;

    // tokens
    for (let i = this.tokenMeshes.length - 1; i >= 0; i--) {
      const m = this.tokenMeshes[i], u = m.userData;
      u.gem.rotation.y += dt * 1.8; u.ring.rotation.x = Math.sin(t * 1.3) * 0.6; u.ring.rotation.y += dt;
      m.position.y = u.base + Math.sin(t * 2 + i) * 0.25;
      const dx = p.x - m.position.x, dz = p.z - m.position.z;
      if (dx * dx + dz * dz < 12 && Math.abs(v.y + 0.8 - m.position.y) < 4) {
        if (this.eco.addToken(u.spot.id)) {
          this.audio.sfx('token');
          this.hud.toast(`◆ Token collected  (${this.eco.data.collected.length}/${this.world.tokenSpots.length})`, 'gold');
          this.hud.popup(`+$${ECON.tokenCash}`, 'gold');
          this.eco.save();
        }
        this.group.remove(m);
        this.tokenMeshes.splice(i, 1);
      }
    }

    // offers
    this.cooldown = Math.max(0, this.cooldown - dt);
    if (!this.job && this.cooldown <= 0) while (this.offers.length < 3) { if (!this.makeOffer(p.x, p.z)) break; }
    for (const o of this.offers) {
      o.mesh.userData.ring.rotation.z += dt;
      o.mesh.userData.pillar.material.opacity = 0.2 + Math.sin(t * 3) * 0.06;
      const d = Math.hypot(p.x - o.x, p.z - o.z);
      if (!this.job && d < 6) {
        if (kmh < 8) { this.startJob(o, p.x, p.z); break; }
        prompt = 'Stop here to pick up ' + o.name;
      }
    }

    // active job
    const j = this.job;
    if (j) {
      j.mesh.userData.ring.rotation.z += dt;
      if (j.phase === 'boarding') {
        j.board += dt;
        prompt = `${j.vip} is boarding… ${Math.max(0, 2 - j.board).toFixed(1)}s`;
        if (kmh > 6) j.board = Math.max(0, j.board - dt * 2);
        if (j.board >= 2) { j.phase = 'driving'; this.hud.toast(`Destination: ${j.place}`, 'info'); this.audio.sfx('mission'); }
      } else {
        j.time -= dt;
        // comfort scoring
        const ax = Math.abs(v.axFilt), ay = Math.abs(v.ayFilt);
        const harsh = Math.max(0, ax - 4.0) * 1.3 + Math.max(0, ay - 5.2) + (v.slipAmount > 0.35 ? 2 : 0) + (v.airborne ? 6 : 0);
        if (harsh > 0) {
          j.comfort = Math.max(0, j.comfort - harsh * dt * 5);
          if (harsh > 2 && t - j.lastComment > 9) { j.lastComment = t; this.hud.toast(COMPLAINTS[Math.floor(this.r() * COMPLAINTS.length)], 'warn'); }
        }
        for (const imp of v.impacts) if (!imp.landing && imp.speed > 1.5) {
          j.comfort = Math.max(0, j.comfort - Math.min(25, 6 + imp.speed * 2));
          if (t - j.lastComment > 3) { j.lastComment = t; this.hud.toast('"Good heavens! Was that necessary?"', 'warn'); }
        }
        if (j.comfort > 96 && t - j.lastComment > 45) { j.lastComment = t; this.hud.toast(PRAISE[Math.floor(this.r() * PRAISE.length)], 'info'); }
        const d = Math.hypot(p.x - j.dest.x, p.z - j.dest.z);
        if (d < 7) {
          if (kmh < 8) this.finishJob();
          else prompt = 'Stop to drop off ' + j.vip;
        }
      }
    }

    // fuel stations
    this.refuelling = false;
    for (const g of this.world.gasStations) {
      const d = Math.hypot(p.x - g.x, p.z - g.z);
      if (d < g.r) {
        const missing = v.tankSize - v.fuel;
        if (missing < 0.5) { prompt = prompt || `${g.name} — tank full`; break; }
        if (kmh > 3) { prompt = prompt || `${g.name}: stop to refuel`; break; }
        const cost = missing * ECON.fuelPrice;
        prompt = `Hold E to refuel  ·  ${missing.toFixed(0)} L  ·  $${cost.toFixed(0)}`;
        if (input.down('KeyE')) {
          const L = Math.min(missing, 10 * dt);
          const c = L * ECON.fuelPrice;
          if (this.eco.data.cash >= c) {
            this.eco.data.cash -= c; this.eco.emit('cash', { amount: -c, silent: true });
            v.fuel += L; this.refuelling = true;
            if (Math.random() < dt * 8) this.audio.sfx('fuel');
          } else prompt = 'Not enough cash to refuel';
        }
        break;
      }
    }
    // out of fuel
    if (v.fuel <= 0.01) {
      prompt = `Out of fuel! Press E for roadside delivery (20 L, $${ECON.roadsideFuel})`;
      if (input.hit('KeyE')) {
        if (this.eco.spend(ECON.roadsideFuel)) { v.fuel = 20; this.hud.toast('Fuel delivered. Drive to a station to fill up.', 'info'); this.audio.sfx('cash'); }
        else { v.fuel = 8; this.hud.toast('No cash… a kind stranger gave you 8 L.', 'warn'); }
      }
    }
    this.hud.setPrompt(prompt);
    this.hud.setJob(this.job);
  }

  /** objective for the HUD compass / minimap */
  objective() {
    if (this.job) return this.job.phase === 'boarding' ? null : { x: this.job.dest.x, z: this.job.dest.z, color: '#6fd3ff', label: this.job.place };
    return null;
  }
}
