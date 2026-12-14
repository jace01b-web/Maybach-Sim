// ─────────────────────────────────────────────────────────────
//  AI traffic: city grid cars that obey lights, ring-road cruisers
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { WORLD, GAME } from './config.js';
import { rng } from './textures.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const { ROADS, ROAD_HALF, RING_R, CITY_N } = WORLD;
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]]; // +x, +z, -x, -z
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

const PALETTE = ['#e9e9e6', '#1b1c1f', '#7d8288', '#8e1b1b', '#1d3557', '#c9c3b5', '#3c4a3a', '#5b3b2a', '#d4d1c7', '#283044', '#a3a7ab', '#6b0f1a'];

const SHARED = {};
function sharedMats() {
  if (SHARED.body) return SHARED;
  SHARED.body = new THREE.MeshStandardMaterial({ vertexColors: true, metalness: 0.45, roughness: 0.38 });
  SHARED.head = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff3d6, emissiveIntensity: 0.8 });
  SHARED.tailOff = new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff1a1a, emissiveIntensity: 0.4 });
  SHARED.tailOn = new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff1a1a, emissiveIntensity: 2.4 });
  return SHARED;
}
function colored(g, hex) {
  g = g.index ? g.toNonIndexed() : g;
  const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g;
}

function buildCarMesh(r) {
  const M = sharedMats();
  const kind = r() < 0.2 ? 'suv' : r() < 0.35 ? 'van' : 'sedan';
  const L = kind === 'van' ? 5.0 : kind === 'suv' ? 4.7 : 4.6;
  const W = kind === 'van' ? 2.0 : 1.85;
  const H = kind === 'van' ? 1.25 : kind === 'suv' ? 0.95 : 0.75;
  const col = PALETTE[Math.floor(r() * PALETTE.length)];
  const parts = [];
  const box = (w, h, d, x, y, z, c) => parts.push(colored(new THREE.BoxGeometry(w, h, d).translate(x, y, z), c));
  box(W, H, L, 0, 0.32 + H / 2, 0, col);
  const cabH = kind === 'van' ? 0.75 : 0.62, cabL = kind === 'van' ? L * 0.72 : L * 0.52, cz = kind === 'van' ? -0.25 : -0.2;
  box(W * 0.9, cabH, cabL, 0, 0.32 + H + cabH / 2 - 0.02, cz, 0x15191d);
  box(W * 0.86, 0.06, cabL * 0.92, 0, 0.32 + H + cabH + 0.01, cz, col);
  box(W * 1.01, 0.28, 0.25, 0, 0.42, L / 2, 0x111111);
  box(W * 1.01, 0.28, 0.25, 0, 0.42, -L / 2, 0x111111);
  for (const [x, z] of [[W / 2 - 0.1, L / 2 - 0.85], [-W / 2 + 0.1, L / 2 - 0.85], [W / 2 - 0.1, -L / 2 + 0.85], [-W / 2 + 0.1, -L / 2 + 0.85]]) {
    const w = new THREE.CylinderGeometry(0.34, 0.34, 0.26, 12); w.rotateZ(Math.PI / 2); w.translate(x, 0.34, z);
    parts.push(colored(w, 0x121212));
  }
  const g = new THREE.Group();
  const body = new THREE.Mesh(mergeGeometries(parts), M.body);
  body.castShadow = true;
  const heads = [], tails = [];
  for (const s of [1, -1]) {
    heads.push(new THREE.BoxGeometry(0.45, 0.14, 0.05).translate(s * (W / 2 - 0.3), 0.32 + H * 0.7, L / 2 + 0.01));
    tails.push(new THREE.BoxGeometry(0.45, 0.14, 0.05).translate(s * (W / 2 - 0.3), 0.32 + H * 0.7, -L / 2 - 0.01));
  }
  const head = new THREE.Mesh(mergeGeometries(heads), M.head);
  const tail = new THREE.Mesh(mergeGeometries(tails), M.tailOff);
  g.add(body, head, tail);
  return { group: g, L, W, tail };
}

class AICar {
  constructor(mesh, kind) {
    Object.assign(this, mesh);
    this.kind = kind;            // 'city' | 'ring'
    this.pos = new THREE.Vector2();
    this.yaw = 0; this.v = 0; this.vMax = 12;
    this.path = []; this.pi = 0;
    this.knock = null; this.stuck = 0; this.ignoreObs = 0;
    this.nearMissCD = 0;
  }
}

export class Traffic {
  constructor(scene, world, quality = 'medium') {
    this.scene = scene; this.world = world;
    this.cars = [];
    this.group = new THREE.Group(); scene.add(this.group);
    this.r = rng(777);
    const nCity = quality === 'low' ? 14 : quality === 'high' ? 34 : 26;
    let nRing = quality === 'low' ? 6 : quality === 'high' ? 16 : 12;
    nRing = 0;   // city-only map: no ring highway any more
    const nCityFinal = GAME.traffic ? nCity : 0;
    for (let i = 0; i < nCityFinal; i++) this.spawnCity();
    for (let i = 0; i < nRing; i++) this.spawnRing(i, nRing);
    world.colliders.dynamic.push(this);
  }

  spawnCity() {
    const r = this.r;
    const car = new AICar(buildCarMesh(r), 'city');
    car.lane = r() < 0.5 ? WORLD.LANE_IN : WORLD.LANE_OUT;
    car.vMax = 10 + r() * 5;
    // random node + direction
    for (let k = 0; k < 50; k++) {
      const i = Math.floor(r() * (CITY_N + 1)), j = Math.floor(r() * (CITY_N + 1)), d = Math.floor(r() * 4);
      const ni = i + DIRS[d][0], nj = j + DIRS[d][1];
      if (ni < 0 || nj < 0 || ni > CITY_N || nj > CITY_N) continue;
      car.node = [i, j]; car.dir = d;
      break;
    }
    this.planLeg(car, true);
    const p = car.path[0], q = car.path[1];
    const t = r();
    car.pos.set(p.x + (q.x - p.x) * t, p.z + (q.z - p.z) * t);
    car.pi = 1;
    car.yaw = Math.atan2(q.x - p.x, q.z - p.z);
    car.v = car.vMax * 0.6;
    this.cars.push(car);
    this.group.add(car.group);
  }

  spawnRing(i, n) {
    const r = this.r;
    const car = new AICar(buildCarMesh(r), 'ring');
    const inner = i % 2 === 0;
    car.dirSign = inner ? 1 : -1;            // inner lanes travel with increasing angle
    car.radius = RING_R + (inner ? -1 : 1) * (r() < 0.5 ? 2.9 : 8.7);
    car.theta = (i / n) * Math.PI * 2 + r() * 0.2;
    car.vMax = 21 + r() * 8;
    car.v = car.vMax;
    car.pos.set(Math.cos(car.theta) * car.radius, Math.sin(car.theta) * car.radius);
    this.ringPath(car);
    car.yaw = Math.atan2(car.path[0].x - car.pos.x, car.path[0].z - car.pos.y);
    this.cars.push(car);
    this.group.add(car.group);
  }

  ringPath(car) {
    car.path = [];
    for (let k = 1; k <= 12; k++) {
      const th = car.theta + car.dirSign * k * (14 / car.radius);
      car.path.push({ x: Math.cos(th) * car.radius, z: Math.sin(th) * car.radius });
    }
    car.pi = 0;
  }

  /** build the next leg (straight segment to the stop line, then a turn through the node) */
  planLeg(car, initial) {
    const [i, j] = car.node; const d = DIRS[car.dir];
    const right = [-d[1], d[0]];
    const A = { x: ROADS[i], z: ROADS[j] };
    const ni = i + d[0], nj = j + d[1];
    const B = { x: ROADS[ni], z: ROADS[nj] };
    const off = car.lane, gap = ROAD_HALF + 3;
    const pts = [];
    pts.push({ x: A.x + d[0] * gap + right[0] * off, z: A.z + d[1] * gap + right[1] * off });
    const stop = { x: B.x - d[0] * gap + right[0] * off, z: B.z - d[1] * gap + right[1] * off, stop: true, axis: d[0] !== 0 ? 'x' : 'z' };
    pts.push(stop);
    // choose next direction at B
    const opts = [];
    for (const turn of [0, 1, -1]) { // straight, left, right
      const nd = (car.dir + (turn === 1 ? 1 : turn === -1 ? 3 : 0)) % 4;
      const ti = ni + DIRS[nd][0], tj = nj + DIRS[nd][1];
      if (ti < 0 || tj < 0 || ti > CITY_N || tj > CITY_N) continue;
      opts.push({ nd, w: turn === 0 ? 2.2 : 1 });
    }
    // leaving direction must exist; with left-turn sign: dir index +1 is CCW (from +x to +z) which is a LEFT turn when +X is "left"
    let total = opts.reduce((s, o) => s + o.w, 0), pick = this.r() * total, nd = opts[0]?.nd ?? (car.dir + 2) % 4;
    for (const o of opts) { pick -= o.w; if (pick <= 0) { nd = o.nd; break; } }
    const d2 = DIRS[nd], right2 = [-d2[1], d2[0]];
    const end = { x: B.x + d2[0] * gap + right2[0] * off, z: B.z + d2[1] * gap + right2[1] * off };
    if (nd === car.dir) pts.push({ x: (stop.x + end.x) / 2, z: (stop.z + end.z) / 2, inter: true });
    else {
      const ctrl = { x: B.x + right[0] * off + right2[0] * off, z: B.z + right[1] * off + right2[1] * off };
      if (nd === (car.dir + 2) % 4) { ctrl.x = B.x + d[0] * 6; ctrl.z = B.z + d[1] * 6; }
      for (let k = 1; k <= 6; k++) {
        const t = k / 7, a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
        pts.push({ x: a * stop.x + b * ctrl.x + c * end.x, z: a * stop.z + b * ctrl.z + c * end.z, inter: true, turn: true });
      }
    }
    pts.push({ x: end.x, z: end.z, inter: true });
    car.path = initial ? pts : pts.slice(1);
    car.pi = 0;
    car.node = [ni, nj];
    car.dir = nd;
  }

  /** dynamic collider provider for the player */
  collide(x, z, r, out) {
    for (const c of this.cars) {
      const fx = Math.sin(c.yaw), fz = Math.cos(c.yaw);
      for (const k of [-0.28, 0.28]) {
        const cx = c.pos.x + fx * c.L * k * 1.1, cz = c.pos.y + fz * c.L * k * 1.1;
        const dx = x - cx, dz = z - cz, rr = r + c.W / 2 + 0.1, d2 = dx * dx + dz * dz;
        if (d2 < rr * rr && d2 > 1e-6) {
          const d = Math.sqrt(d2);
          out.push({ nx: dx / d, nz: dz / d, pen: (rr - d) * 0.6, dynamic: true, tag: 'car', onHit: (ix, iz) => this.hit(c, ix, iz) });
        }
      }
    }
  }

  hit(c, ix, iz) {
    c.knock = { vx: ix * 0.6, vz: iz * 0.6, t: 1.4 };
    c.v *= 0.2;
    this.lastHit = c;
  }

  update(dt, player, playerSpeed) {
    const cars = this.cars;
    for (const c of cars) {
      c.nearMissCD = Math.max(0, c.nearMissCD - dt);
      if (c.knock) {
        c.pos.x += c.knock.vx * dt; c.pos.y += c.knock.vz * dt;
        c.knock.vx *= 0.95; c.knock.vz *= 0.95;
        c.knock.t -= dt;
        if (c.knock.t <= 0) c.knock = null;
        this.place(c, dt);
        continue;
      }
      if (c.kind === 'ring' && c.pi >= c.path.length - 6) {
        c.theta = Math.atan2(c.pos.y, c.pos.x);
        this.ringPath(c);
      }
      let tgt = c.path[c.pi];
      if (!tgt) { if (c.kind === 'city') this.planLeg(c); else this.ringPath(c); tgt = c.path[c.pi]; }
      let dx = tgt.x - c.pos.x, dz = tgt.z - c.pos.y;
      let dist = Math.hypot(dx, dz);
      const redAt = (t, d) => { if (!t.stop) return false; const s = this.world.lightState(t.axis); return s === 'R' || (s === 'Y' && d > 12); };
      if (dist < (tgt.turn ? 2.5 : 3.2) && !(redAt(tgt, 99) && c.v < 4)) {
        c.pi++;
        if (c.pi >= c.path.length) { if (c.kind === 'city') this.planLeg(c); else this.ringPath(c); }
        tgt = c.path[c.pi]; dx = tgt.x - c.pos.x; dz = tgt.z - c.pos.y; dist = Math.hypot(dx, dz);
      }
      // speed planning
      let vT = c.vMax;
      const upcoming = c.path.slice(c.pi, c.pi + 3);
      if (upcoming.some((p) => p.turn)) vT = Math.min(vT, 6.5);
      if (tgt.stop) {
        const s = this.world.lightState(tgt.axis);
        if (s !== 'G' && !(s === 'Y' && dist < 12 && c.v > 4)) vT = Math.min(vT, Math.sqrt(Math.max(0, 2 * 3.5 * (dist - 1.5))));
      }
      // obstacles ahead (player + other AI)
      const fx = Math.sin(c.yaw), fz = Math.cos(c.yaw);
      const look = (ox, oz, len) => {
        const rx = ox - c.pos.x, rz = oz - c.pos.y;
        const ahead = rx * fx + rz * fz;
        if (ahead < 0 || ahead > 26) return;
        const lat = Math.abs(rx * fz - rz * fx);
        if (lat > 2.3) return;
        vT = Math.min(vT, Math.max(0, (ahead - len / 2 - c.L / 2 - 2.5) * 0.9));
      };
      if (player) look(player.x, player.z, 5.5);
      if (c.ignoreObs <= 0) for (const o of cars) if (o !== c) look(o.pos.x, o.pos.y, o.L);
      c.ignoreObs = Math.max(0, c.ignoreObs - dt);
      if (vT < 0.3 && !tgt.stop) { c.stuck += dt; if (c.stuck > 7) { c.ignoreObs = 2.5; c.stuck = 0; } } else c.stuck = 0;

      c.v += clamp(vT - c.v, -7 * dt, 2.6 * dt);
      c.v = Math.max(0, c.v);
      // steer toward target
      const want = Math.atan2(dx, dz);
      let dy = want - c.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      const maxTurn = (0.4 + c.v * 0.16) * dt;
      c.yaw += clamp(dy, -maxTurn, maxTurn);
      c.pos.x += Math.sin(c.yaw) * c.v * dt;
      c.pos.y += Math.cos(c.yaw) * c.v * dt;
      c.braking = vT < c.v - 0.5;
      this.place(c, dt);

      // near-miss detection
      if (player && playerSpeed > 14 && c.nearMissCD <= 0) {
        const d = Math.hypot(player.x - c.pos.x, player.z - c.pos.y);
        if (d < 4.1 && d > 2.6) { c.nearMissCD = 4; this.onNearMiss && this.onNearMiss(c); }
      }
    }
  }

  place(c, dt) {
    const y = this.world.heightAt(c.pos.x, c.pos.y);
    c.group.position.set(c.pos.x, y, c.pos.y);
    c.group.rotation.y = c.yaw;
    c.tail.material = c.braking ? SHARED.tailOn : SHARED.tailOff;
  }

  /** positions for the minimap */
  forEachCar(fn) { for (const c of this.cars) fn(c.pos.x, c.pos.y, c.yaw); }
}
