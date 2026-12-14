// ─────────────────────────────────────────────────────────────
//  The map: a city grid you can drive, more city around it (scenery), props, colliders
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { WORLD } from './config.js';
import * as TX from './textures.js';

const { GRID, CITY_HALF, ROAD_HALF, ROADS, CURB_H, SIDEWALK } = WORLD;
const N = WORLD.CITY_N;
/** the drivable city is CITY_N × CITY_N blocks; the streets and buildings carry on (scenery only) out to here */
export const EXT_HALF = CITY_HALF + 3 * GRID;
/** drivable limit: the outer edge of the perimeter street's far pavement */
export const EDGE = CITY_HALF + ROAD_HALF + SIDEWALK - 0.6;
const XROADS = Array.from({ length: Math.round((EXT_HALF * 2) / GRID) + 1 }, (_, i) => -EXT_HALF + i * GRID);
const XN = XROADS.length - 1;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };

// ─── value noise ─────────────────────────────────────────────
function hash2(ix, iz) {
  let h = Math.imul(ix, 374761393) + Math.imul(iz, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function vnoise(x, z) {
  const ix = Math.floor(x), iz = Math.floor(z);
  let fx = x - ix, fz = z - iz;
  fx = fx * fx * (3 - 2 * fx); fz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz), b = hash2(ix + 1, iz), c = hash2(ix, iz + 1), d = hash2(ix + 1, iz + 1);
  return lerp(lerp(a, b, fx), lerp(c, d, fx), fz);
}
export function fbm(x, z, oct = 4) {
  let s = 0, a = 0.5, f = 1, n = 0;
  for (let i = 0; i < oct; i++) { s += a * vnoise(x * f, z * f); n += a; a *= 0.5; f *= 2.03; }
  return s / n;
}

// ─── colliders (spatial hash) ────────────────────────────────
export class Colliders {
  constructor(cell = 40) { this.cell = cell; this.map = new Map(); this.dynamic = []; this.stamp = 0; }
  _k(i, j) { return (i + 2048) * 4096 + (j + 2048); }
  _insert(c, minX, minZ, maxX, maxZ) {
    const s = this.cell;
    for (let i = Math.floor(minX / s); i <= Math.floor(maxX / s); i++)
      for (let j = Math.floor(minZ / s); j <= Math.floor(maxZ / s); j++) {
        const k = this._k(i, j);
        let l = this.map.get(k); if (!l) this.map.set(k, (l = []));
        l.push(c);
      }
  }
  addBox(minX, minZ, maxX, maxZ, tag) { const c = { t: 0, minX, minZ, maxX, maxZ, tag, q: 0 }; this._insert(c, minX, minZ, maxX, maxZ); return c; }
  addCircle(x, z, r, tag) { const c = { t: 1, x, z, r, tag, q: 0 }; this._insert(c, x - r, z - r, x + r, z + r); return c; }
  query(x, z, r) {
    const out = [];
    const q = ++this.stamp, s = this.cell;
    for (let i = Math.floor((x - r) / s); i <= Math.floor((x + r) / s); i++)
      for (let j = Math.floor((z - r) / s); j <= Math.floor((z + r) / s); j++) {
        const l = this.map.get(this._k(i, j)); if (!l) continue;
        for (const c of l) {
          if (c.q === q || c.dead) continue; c.q = q;
          if (c.t === 0) {
            const qx = clamp(x, c.minX, c.maxX), qz = clamp(z, c.minZ, c.maxZ);
            const dx = x - qx, dz = z - qz, d2 = dx * dx + dz * dz;
            if (d2 >= r * r) continue;
            if (d2 > 1e-8) { const d = Math.sqrt(d2); out.push({ nx: dx / d, nz: dz / d, pen: r - d, tag: c.tag, ref: c }); }
            else {
              const l1 = x - c.minX, l2 = c.maxX - x, l3 = z - c.minZ, l4 = c.maxZ - z;
              const m = Math.min(l1, l2, l3, l4);
              if (m === l1) out.push({ nx: -1, nz: 0, pen: l1 + r, tag: c.tag });
              else if (m === l2) out.push({ nx: 1, nz: 0, pen: l2 + r, tag: c.tag });
              else if (m === l3) out.push({ nx: 0, nz: -1, pen: l3 + r, tag: c.tag });
              else out.push({ nx: 0, nz: 1, pen: l4 + r, tag: c.tag });
            }
          } else {
            const dx = x - c.x, dz = z - c.z, rr = r + c.r, d2 = dx * dx + dz * dz;
            if (d2 >= rr * rr || d2 < 1e-8) continue;
            const d = Math.sqrt(d2);
            out.push({ nx: dx / d, nz: dz / d, pen: rr - d, tag: c.tag, ref: c });
          }
        }
      }
    for (const dyn of this.dynamic) dyn.collide(x, z, r, out);
    return out;
  }
  blocked(x, z, r) { const d = this.dynamic; this.dynamic = []; const b = this.query(x, z, r).length > 0; this.dynamic = d; return b; }
}

// ─── geometry helpers ────────────────────────────────────────
class GeoBuilder {
  constructor() { this.p = []; this.n = []; this.uv = []; this.c = []; }
  quad(a, b, c, d, n, uvs, cols = [1, 1, 1, 1]) { // a,b,c,d CCW seen from normal side; cols = grey shade per corner (fake AO)
    this.p.push(...a, ...b, ...c, ...a, ...c, ...d);
    for (let i = 0; i < 6; i++) this.n.push(...n);
    const [ua, ub, uc, ud] = uvs;
    this.uv.push(...ua, ...ub, ...uc, ...ua, ...uc, ...ud);
    const [ca, cb, cc, cd] = cols;
    for (const k of [ca, cb, cc, ca, cc, cd]) this.c.push(k, k, k);
  }
  flat(x, z, len, wid, ang, y, hf = null) { // quad centred at x,z, length along (sin ang, cos ang); hf(x,z) = ground height
    const dx = Math.sin(ang), dz = Math.cos(ang), px = dz, pz = -dx;
    const hl = len / 2, hw = wid / 2;
    const A = [x - dx * hl - px * hw, y, z - dz * hl - pz * hw];
    const B = [x - dx * hl + px * hw, y, z - dz * hl + pz * hw];
    const C = [x + dx * hl + px * hw, y, z + dz * hl + pz * hw];
    const D = [x + dx * hl - px * hw, y, z + dz * hl - pz * hw];
    if (hf) for (const P of [A, B, C, D]) P[1] = y + hf(P[0], P[2]);
    this.quad(A, D, C, B, [0, 1, 0], [[0, 0], [0, 1], [1, 1], [1, 0]]);
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    return g;
  }
}

/** give a geometry a flat vertex colour (for merged multi-colour meshes) */
function tint(g, hex, k = 1) {
  g = g.index ? g.toNonIndexed() : g;
  const c = new THREE.Color(hex).multiplyScalar(k), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}
const NEON = [0xff2a8a, 0x22d3ff, 0xa24bff, 0xff9a2a, 0x3dffb0];

function worldUV(geo, scale) {
  const p = geo.attributes.position, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { uv[i * 2] = p.getX(i) / scale; uv[i * 2 + 1] = p.getZ(i) / scale; }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geo;
}

function boxGeo(w, h, d, x, y, z, uvScale = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (uvScale) {
    const uv = g.attributes.uv;
    // faces: +x,-x,+y,-y,+z,-z (4 verts each)
    const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    for (let f = 0; f < 6; f++) for (let v = 0; v < 4; v++) {
      const i = f * 4 + v; uv.setXY(i, uv.getX(i) * dims[f][0] / uvScale, uv.getY(i) * dims[f][1] / uvScale);
    }
  }
  g.translate(x, y, z);
  return g;
}

// ─── World ───────────────────────────────────────────────────
export class World {
  constructor(scene, quality = 'medium') {
    this.scene = scene;
    this.quality = quality;
    this.group = new THREE.Group();
    scene.add(this.group);
    this.colliders = new Colliders();
    this.rand = TX.rng(20240611);
    this.gasStations = [];
    this.pickupSpots = [];
    this.tokenSpots = [];
    this.buildings = [];
    this.parks = [];
    this.lightPhase = '';
    this.turbines = [];
    this.night = 0;
    this.blockType = [];
  }

  build() { for (const [, fn] of this.buildSteps()) fn(); }

  /** the build split into steps, so the loading screen can breathe between them */
  buildSteps() {
    return [
      ['Paving the streets', () => { this.buildTextures(); this.assignBlocks(); this.buildGround(); this.buildRoads(); }],
      ['Raising the skyline', () => this.buildBlocks()],
      ['Filling in the city around you', () => this.buildOuterCity()],
      ['Lighting the avenues', () => { this.buildRooftops(); this.buildBillboards(); this.buildStreetLights(); this.buildTrafficLights(); this.buildBarriers(); }],
      ['Planting street trees', () => this.buildTrees()],
      ['Opening the streets', () => { this.buildBounds(); this.buildSpots(); this.buildMinimap(); }],
    ];
  }

  buildTextures() {
    this.tex = {
      asphalt: TX.asphaltTexture(), grass: TX.grassTexture(), sidewalk: TX.sidewalkTexture(),
      plaza: TX.plazaTexture(), roof: TX.roofTexture(), pool: TX.radialTexture('rgba(255,220,170,0.9)', 'rgba(255,200,140,0.25)'),
      bark: TX.barkTexture(),
    };
  }

  // ─── queries ───────────────────────────────────────────────
  isRoad(x, z) {
    // the grid (drivable city + the scenery streets beyond it) is all one lattice of roads
    if (Math.abs(x) > EXT_HALF + ROAD_HALF || Math.abs(z) > EXT_HALF + ROAD_HALF) return false;
    const gx = clamp(Math.round((x + EXT_HALF) / GRID), 0, XN), gz = clamp(Math.round((z + EXT_HALF) / GRID), 0, XN);
    return Math.abs(x - XROADS[gx]) < ROAD_HALF || Math.abs(z - XROADS[gz]) < ROAD_HALF;
  }

  blockAt(x, z) {
    if (Math.abs(x) >= CITY_HALF || Math.abs(z) >= CITY_HALF) return null;
    const bi = Math.floor((x + CITY_HALF) / GRID), bj = Math.floor((z + CITY_HALF) / GRID);
    const x0 = ROADS[bi] + ROAD_HALF, x1 = ROADS[bi + 1] - ROAD_HALF;
    const z0 = ROADS[bj] + ROAD_HALF, z1 = ROADS[bj + 1] - ROAD_HALF;
    if (x <= x0 || x >= x1 || z <= z0 || z >= z1) return null;
    return { bi, bj, type: this.blockType[bi][bj], x0, x1, z0, z1 };
  }

  /** road deck height if (x,z) is on a road surface outside the city (bridges included), else null */
  heightAt(x, z) {
    const m = Math.max(Math.abs(x), Math.abs(z));
    if (m < CITY_HALF) return this.blockAt(x, z) ? CURB_H : 0;
    if (m < CITY_HALF + ROAD_HALF) return 0;
    return this.isRoad(x, z) ? 0 : CURB_H;                   // pavements of the blocks beyond the perimeter street
  }

  /** small road texture + long gentle swells, used only by the suspension (not collisions) */
  roughAt(x, z) {
    const swell = (vnoise(x / 34 + 3.1, z / 34 - 7.7) - 0.5) * 0.035;
    if (this.isRoad(x, z)) return swell + (vnoise(x * 0.9, z * 0.9) - 0.5) * 0.008;
    const b = this.blockAt(x, z);
    if (b && b.type !== 'park') return (vnoise(x * 1.3, z * 1.3) - 0.5) * 0.01;
    const sandy = this.surfaceHint ? this.surfaceHint(x, z) : 0;
    return swell * 1.4 + (fbm(x * 0.3, z * 0.3, 2) - 0.5) * 0.07 + (vnoise(x * 2.2, z * 2.2) - 0.5) * 0.025 * (1 - sandy);
  }

  getGround(x, z, out = {}) {
    out.h = this.heightAt(x, z);
    out.nx = 0; out.ny = 1; out.nz = 0;                      // the city is flat
    out.water = false;
    if (this.isRoad(x, z)) { out.surface = 'road'; out.grip = 1; return out; }
    const b = this.blockAt(x, z);
    if (b && b.type === 'park') { out.surface = 'grass'; out.grip = 0.78; return out; }
    out.surface = 'pavement'; out.grip = 0.95;
    return out;
  }

  /** nearest drivable lane position for respawns */
  nearestRoadPoint(x, z) {
    const cands = [];
    const lo = -CITY_HALF + 20, hi = CITY_HALF - 20;
    for (const X of ROADS) cands.push({ x: X - WORLD.LANE_OUT, z: clamp(z, lo, hi), yaw: 0 });
    for (const Z of ROADS) cands.push({ x: clamp(x, lo, hi), z: Z + WORLD.LANE_OUT, yaw: Math.PI / 2 });
    let best = cands[0], bd = Infinity;
    for (const c of cands) { const d = (c.x - x) ** 2 + (c.z - z) ** 2; if (d < bd) { bd = d; best = c; } }
    return best;
  }

  /** traffic light state for vehicles travelling along an axis ('x' | 'z') */
  lightState(axis, t = this.time || 0) {
    const c = t % 26;
    if (axis === 'z') return c < 11 ? 'G' : c < 14 ? 'Y' : 'R';
    return c >= 15 && c < 23 ? 'G' : c >= 23 && c < 25 ? 'Y' : 'R';
  }

  // ─── build: block plan ─────────────────────────────────────
  assignBlocks() {
    for (let i = 0; i < N; i++) { this.blockType[i] = []; for (let j = 0; j < N; j++) this.blockType[i][j] = 'build'; }
    [[1, 5], [5, 1], [6, 6], [0, 0]].forEach(([i, j]) => (this.blockType[i][j] = 'park'));
    [[0, 3], [7, 4], [3, 7]].forEach(([i, j]) => (this.blockType[i][j] = 'gas'));
    this.blockType[4][3] = 'plaza';
  }

  // ─── ground under everything (flat city) ─────────────────────
  buildGround() {
    const size = (EXT_HALF + 1400) * 2;
    const g = new THREE.PlaneGeometry(size, size).rotateX(-Math.PI / 2).translate(0, -0.08, 0);
    worldUV(g, 9);
    const t = this.tex.asphalt.clone(); t.needsUpdate = true;
    const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: t, color: 0x6c6e73, roughness: 0.95 }));
    mesh.receiveShadow = true;
    this.group.add(mesh);
    this.terrain = mesh;
  }

  // ─── roads + markings ──────────────────────────────────────
  buildRoads() {
    const asphalt = new THREE.MeshStandardMaterial({ map: this.tex.asphalt, roughness: 0.9, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    this.roadMat = asphalt;
    this.tex.asphalt.repeat.set(1, 1);
    // one asphalt sheet under the whole grid; block pavements sit on top of it
    const span = EXT_HALF + ROAD_HALF;
    const sheet = new THREE.PlaneGeometry(span * 2, span * 2); sheet.rotateX(-Math.PI / 2); sheet.translate(0, 0.02, 0);
    const mesh = new THREE.Mesh(worldUV(sheet, 9), asphalt);
    mesh.receiveShadow = true;
    this.group.add(mesh);

    // markings
    const W = new GeoBuilder(), Y = new GeoBuilder();
    const yM = 0.045;
    const lineSet = (along, cx, cz, from, to, ang, opts) => {
      // `along`: road direction unit (dx,dz); line positions measured from (cx,cz)
      const [dx, dz] = along, px = dz, pz = -dx;
      const len = to - from, mid = (from + to) / 2;
      const at = (t, off) => [cx + dx * t + px * off, cz + dz * t + pz * off];
      // double yellow
      for (const o of [-0.2, 0.2]) { const [x, z] = at(mid, o); Y.flat(x, z, len, 0.13, ang, yM); }
      // edge lines
      for (const o of [-(ROAD_HALF - 0.5), ROAD_HALF - 0.5]) { const [x, z] = at(mid, o); W.flat(x, z, len, 0.15, ang, yM); }
      // lane dashes
      for (let t = from + 2; t < to - 3; t += 9) for (const o of [-4.4, 4.4]) { const [x, z] = at(t + 1.5, o); W.flat(x, z, 3, 0.13, ang, yM); }
    };
    const crosswalk = (cx, cz, dx, dz, ang) => {
      // stripes across a road just before an intersection, road direction (dx,dz)
      const px = dz, pz = -dx;
      const t = ROAD_HALF + 2.2;
      for (let o = -ROAD_HALF + 1.2; o <= ROAD_HALF - 1.2; o += 1.35) {
        W.flat(cx + dx * t + px * o, cz + dz * t + pz * o, 3, 0.6, ang, yM);
      }
      // stop line on the incoming half (right side for vehicles moving toward the intersection, i.e. -d)
      const sl = ROAD_HALF + 4.3;
      W.flat(cx + dx * sl + px * (ROAD_HALF / 2), cz + dz * sl + pz * (ROAD_HALF / 2), 0.45, ROAD_HALF - 0.6, ang, yM);
    };
    // every street segment, drivable or not, so the roads visibly carry on past the edge of the map
    for (let k = 0; k <= XN; k++) {
      for (let s = 0; s < XN; s++) {
        const a = XROADS[s] + ROAD_HALF + 6, b = XROADS[s + 1] - ROAD_HALF - 6;
        lineSet([0, 1], XROADS[k], 0, a, b, 0);            // along z at x = XROADS[k]
        lineSet([1, 0], 0, XROADS[k], a, b, Math.PI / 2);  // along x at z = XROADS[k]
      }
    }
    // crosswalks at every approach (drivable junctions and the first ring beyond)
    const reach = CITY_HALF + GRID;
    for (let i = 0; i <= XN; i++) for (let j = 0; j <= XN; j++) {
      const cx = XROADS[i], cz = XROADS[j];
      if (Math.abs(cx) > reach || Math.abs(cz) > reach) continue;
      crosswalk(cx, cz, 0, 1, 0); crosswalk(cx, cz, 0, -1, Math.PI);
      crosswalk(cx, cz, 1, 0, Math.PI / 2); crosswalk(cx, cz, -1, 0, -Math.PI / 2);
    }
    const mm = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    const wm = new THREE.Mesh(W.geometry(), mm(0xe8e8e2)); wm.receiveShadow = true;
    const ym = new THREE.Mesh(Y.geometry(), mm(0xd9a521)); ym.receiveShadow = true;
    this.group.add(wm, ym);
  }

  // ─── city blocks, buildings, parks, gas stations ───────────
  buildBlocks() {
    const r = this.rand;
    const slabs = { pave: [], grass: [], gas: [], plaza: [] };
    const styles = ['glass', 'modern', 'office', 'cream', 'brick', 'decoPink', 'decoMint', 'decoBlue'];
    const decoCols = { decoPink: '#eab5c2', decoMint: '#a9dcc8', decoBlue: '#a8cbe6' };
    this.facades = {};
    styles.forEach((s, i) => (this.facades[s] = decoCols[s] ? TX.decoFacade(decoCols[s], 200 + i) : TX.facadeTextures(s, 100 + i)));
    const shopB = new GeoBuilder();
    const neonGeos = [];
    const wallB = {}; styles.forEach((s) => (wallB[s] = new GeoBuilder()));
    const roofB = new GeoBuilder();
    this.trees = [];

    // opts.far: scenery beyond the drivable streets (no collider, skipped by rooftop clutter);
    // opts.shops: false skips the lit ground-floor shopfronts
    const addBuilding = (x0, z0, x1, z1, height, style, opts = {}) => {
      const B = wallB[style];
      const bayW = 25.6, floorH = 28.8;
      const uo = Math.floor(r() * 8) / 8, vo = Math.floor(r() * 8) / 8;
      const h0 = CURB_H, h1 = CURB_H + height;
      const walls = [
        [[x0, z1], [x1, z1], [0, 0, 1]], [[x1, z1], [x1, z0], [1, 0, 0]],
        [[x1, z0], [x0, z0], [0, 0, -1]], [[x0, z0], [x0, z1], [-1, 0, 0]],
      ];
      const lowH = Math.min(height, 10);
      for (const [[ax, az], [bx, bz], n] of walls) {
        const len = Math.hypot(bx - ax, bz - az);
        const u1 = uo + len / bayW, v1 = vo + height / floorH, vL = vo + lowH / floorH;
        // lower part darkens toward the ground (cheap ambient occlusion)
        B.quad([ax, h0, az], [bx, h0, bz], [bx, h0 + lowH, bz], [ax, h0 + lowH, az], n, [[uo, vo], [u1, vo], [u1, vL], [uo, vL]], [0.55, 0.55, 1, 1]);
        if (height > lowH) B.quad([ax, h0 + lowH, az], [bx, h0 + lowH, bz], [bx, h1, bz], [ax, h1, az], n, [[uo, vL], [u1, vL], [u1, v1], [uo, v1]]);
        // ground-floor shops, sitting just proud of the wall
        if (height > 7 && len > 8 && opts.shops !== false) {
          const ox = n[0] * 0.08, oz = n[2] * 0.08, sh = 4.6, s0 = Math.floor(r() * 4) / 4, su = len / 16;
          shopB.quad([ax + ox, h0, az + oz], [bx + ox, h0, bz + oz], [bx + ox, h0 + sh, bz + oz], [ax + ox, h0 + sh, az + oz], n, [[s0, 0], [s0 + su, 0], [s0 + su, 1], [s0, 1]], [0.72, 0.72, 1, 1]);
        }
      }
      // rooftop neon outlines (Vice City nights)
      if (height > 34 && r() < 0.6) {
        const col = NEON[Math.floor(r() * NEON.length)], t = 0.28, y = h1 + 0.15;
        const w = x1 - x0, d = z1 - z0;
        neonGeos.push(tint(new THREE.BoxGeometry(w, t, t).translate((x0 + x1) / 2, y, z0), col));
        neonGeos.push(tint(new THREE.BoxGeometry(w, t, t).translate((x0 + x1) / 2, y, z1), col));
        neonGeos.push(tint(new THREE.BoxGeometry(t, t, d).translate(x0, y, (z0 + z1) / 2), col));
        neonGeos.push(tint(new THREE.BoxGeometry(t, t, d).translate(x1, y, (z0 + z1) / 2), col));
        if (r() < 0.45) for (const [cx, cz] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]])
          neonGeos.push(tint(new THREE.BoxGeometry(t, height - 8, t).translate(cx, h0 + 8 + (height - 8) / 2, cz), col));
      }
      roofB.quad([x0, h1, z1], [x1, h1, z1], [x1, h1, z0], [x0, h1, z0], [0, 1, 0],
        [[x0 / 20, z1 / 20], [x1 / 20, z1 / 20], [x1 / 20, z0 / 20], [x0 / 20, z0 / 20]]);
      if (!opts.far) this.colliders.addBox(x0, z0, x1, z1, 'building');
      this.buildings.push({ x0, z0, x1, z1, h: h1, style, far: !!opts.far });
    };
    const pickStyle = (h) => {
      const deco = ['decoPink', 'decoMint', 'decoBlue'][Math.floor(r() * 3)];
      return h > 70 ? (r() < 0.6 ? 'glass' : 'modern') : h > 32 ? (r() < 0.25 ? deco : styles[Math.floor(r() * 4)]) : (r() < 0.5 ? deco : r() < 0.5 ? 'brick' : 'cream');
    };

    for (let bi = 0; bi < N; bi++) for (let bj = 0; bj < N; bj++) {
      const type = this.blockType[bi][bj];
      const x0 = ROADS[bi] + ROAD_HALF, x1 = ROADS[bi + 1] - ROAD_HALF;
      const z0 = ROADS[bj] + ROAD_HALF, z1 = ROADS[bj + 1] - ROAD_HALF;
      const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      const slab = boxGeo(w, CURB_H, d, cx, CURB_H / 2, cz, 1.6);
      if (type === 'park') {
        // pavement rim + grass interior
        slabs.pave.push(boxGeo(w, CURB_H, d, cx, CURB_H / 2 - 0.001, cz, 1.6));
        slabs.grass.push(boxGeo(w - SIDEWALK * 2, 0.02, d - SIDEWALK * 2, cx, CURB_H + 0.005, cz, 6));
        slabs.plaza.push(boxGeo(6, 0.03, d - SIDEWALK * 2, cx, CURB_H + 0.02, cz, 3));
        slabs.plaza.push(boxGeo(w - SIDEWALK * 2, 0.03, 6, cx, CURB_H + 0.02, cz, 3));
        this.parks.push({ x0, z0, x1, z1 });
        this.buildFountain(cx, cz);
        for (let k = 0; k < 70; k++) {
          const tx = lerp(x0 + 9, x1 - 9, r()), tz = lerp(z0 + 9, z1 - 9, r());
          if (Math.abs(tx - cx) < 8 || Math.abs(tz - cz) < 8) continue;
          this.trees.push({ x: tx, z: tz, y: CURB_H, s: 0.8 + r() * 0.7, kind: r() < 0.3 ? 1 : 0 });
        }
        continue;
      }
      if (type === 'gas') { slabs.gas.push(slab); this.buildGasStation(x0, z0, x1, z1, bi, bj); continue; }
      if (type === 'plaza') {
        slabs.plaza.push(slab);
        // one landmark tower in the middle + low pavilions
        addBuilding(cx - 22, cz - 22, cx + 22, cz + 22, 165, 'glass');
        for (const [ox, oz] of [[-48, -48], [48, -48], [-48, 48], [48, 48]])
          this.trees.push({ x: cx + ox, z: cz + oz, y: CURB_H, s: 1.1, kind: 0 });
        continue;
      }
      slabs.pave.push(slab);
      // subdivide the inner lot
      const lots = [];
      const split = (ax, az, bx, bz, depth) => {
        const lw = bx - ax, ld = bz - az;
        if ((lw < 62 && ld < 62) || depth > 3) { lots.push([ax, az, bx, bz]); return; }
        const gap = 4 + r() * 3;
        if (lw > ld) { const s = lerp(ax + lw * 0.35, ax + lw * 0.65, r()); split(ax, az, s - gap / 2, bz, depth + 1); split(s + gap / 2, az, bx, bz, depth + 1); }
        else { const s = lerp(az + ld * 0.35, az + ld * 0.65, r()); split(ax, az, bx, s - gap / 2, depth + 1); split(ax, s + gap / 2, bx, bz, depth + 1); }
      };
      split(x0 + SIDEWALK + 1, z0 + SIDEWALK + 1, x1 - SIDEWALK - 1, z1 - SIDEWALK - 1, 0);
      // two business districts (downtown in the middle, a second cluster to the north-west), dense mid-rise between
      const d0 = Math.hypot(cx, cz), d1 = Math.hypot(cx + 400, cz - 380);
      const down = Math.max(Math.exp(-(d0 * d0) / (2 * 300 * 300)), 0.8 * Math.exp(-(d1 * d1) / (2 * 170 * 170)));
      for (const [ax, az, bx, bz] of lots) {
        const sb = 1 + r() * 2.5;
        const h = 13 + r() * 22 + down * (30 + r() * 130) * (r() < 0.85 ? 1 : 0.3);
        const style = pickStyle(h);
        addBuilding(ax + sb, az + sb, bx - sb, bz - sb, h, style);
        if (h > 55 && r() < 0.7) {
          const iw = (bx - ax) * 0.25, id = (bz - az) * 0.25;
          const top = CURB_H + h;
          // setback crown (doesn't need collider)
          const B = wallB[style];
          const xx0 = ax + sb + iw, xx1 = bx - sb - iw, zz0 = az + sb + id, zz1 = bz - sb - id, hh = 8 + r() * 18;
          const walls = [[[xx0, zz1], [xx1, zz1], [0, 0, 1]], [[xx1, zz1], [xx1, zz0], [1, 0, 0]], [[xx1, zz0], [xx0, zz0], [0, 0, -1]], [[xx0, zz0], [xx0, zz1], [-1, 0, 0]]];
          for (const [[p, q], [s2, t2], n] of walls) {
            const len = Math.hypot(s2 - p, t2 - q);
            B.quad([p, top, q], [s2, top, t2], [s2, top + hh, t2], [p, top + hh, q], n, [[0, 0], [len / 25.6, 0], [len / 25.6, hh / 28.8], [0, hh / 28.8]]);
          }
          roofB.quad([xx0, top + hh, zz1], [xx1, top + hh, zz1], [xx1, top + hh, zz0], [xx0, top + hh, zz0], [0, 1, 0], [[0, 0], [1, 0], [1, 1], [0, 1]]);
        }
      }
      // sidewalk trees
      for (const [ax, az, bx, bz, ang] of [[x0 + 2.5, z0 + 12, x0 + 2.5, z1 - 12], [x1 - 2.5, z0 + 12, x1 - 2.5, z1 - 12], [x0 + 12, z0 + 2.5, x1 - 12, z0 + 2.5], [x0 + 12, z1 - 2.5, x1 - 12, z1 - 2.5]]) {
        const len = Math.hypot(bx - ax, bz - az);
        for (let t = 8; t < len - 4; t += 22) {
          if (r() < 0.25) continue;
          const k = t / len;
          this.trees.push({ x: lerp(ax, bx, k), z: lerp(az, bz, k), y: CURB_H, s: 0.7 + r() * 0.3, kind: r() < 0.65 ? 2 : 0 });
        }
      }
    }

    this._bb = { addBuilding, pickStyle, slabs, wallB, roofB, shopB, neonGeos, styles, r };
  }

  /** more city beyond the drivable streets: the grid carries on for three blocks, then a distant skyline */
  buildOuterCity() {
    const { addBuilding, pickStyle, slabs, r } = this._bb;
    for (let bi = 0; bi < XN; bi++) for (let bj = 0; bj < XN; bj++) {
      const ax = XROADS[bi], bx = XROADS[bi + 1], az = XROADS[bj], bz = XROADS[bj + 1];
      if (ax >= -CITY_HALF && bx <= CITY_HALF && az >= -CITY_HALF && bz <= CITY_HALF) continue;   // drivable block
      const ring = Math.round((Math.max(Math.abs(ax + bx), Math.abs(az + bz)) / 2 - CITY_HALF + GRID / 2) / GRID);  // 1 = next to the map
      const x0 = ax + ROAD_HALF, x1 = bx - ROAD_HALF, z0 = az + ROAD_HALF, z1 = bz - ROAD_HALF;
      const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      slabs.pave.push(boxGeo(w, CURB_H, d, cx, CURB_H / 2, cz, 1.6));
      // 2 × 2 lots (3 × 2 now and then), tall towers sprinkled through
      const nx = r() < 0.3 ? 3 : 2, nz = 2, gap = 5;
      const ix0 = x0 + SIDEWALK + 1, iz0 = z0 + SIDEWALK + 1, iw = (w - SIDEWALK * 2 - 2 - gap * (nx - 1)) / nx, id = (d - SIDEWALK * 2 - 2 - gap * (nz - 1)) / nz;
      for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) {
        const lx0 = ix0 + a * (iw + gap), lz0 = iz0 + b * (id + gap), sb = 1 + r() * 2.5;
        const tower = r() < 0.2 + ring * 0.05;
        const h = tower ? 70 + r() * 130 : 16 + r() * 34;
        addBuilding(lx0 + sb, lz0 + sb, lx0 + iw - sb, lz0 + id - sb, h, pickStyle(h), { far: true, shops: ring === 1 });
      }
      // street trees along the pavements you can see from the map
      if (ring === 1) for (const [px0, pz0, px1, pz1] of [[x0 + 2.5, z0 + 12, x0 + 2.5, z1 - 12], [x1 - 2.5, z0 + 12, x1 - 2.5, z1 - 12], [x0 + 12, z0 + 2.5, x1 - 12, z0 + 2.5], [x0 + 12, z1 - 2.5, x1 - 12, z1 - 2.5]]) {
        const len = Math.hypot(px1 - px0, pz1 - pz0);
        for (let t = 8; t < len - 4; t += 26) {
          if (r() < 0.3) continue;
          const k = t / len;
          this.trees.push({ x: lerp(px0, px1, k), z: lerp(pz0, pz1, k), y: CURB_H, s: 0.7 + r() * 0.3, kind: r() < 0.6 ? 2 : 0, far: true });
        }
      }
    }
    // distant skyline all the way round (fades into the night haze)
    for (let k = 0; k < 170; k++) {
      const ang = r() * Math.PI * 2, rad = EXT_HALF + 80 + r() * 900;
      const x = Math.cos(ang) * rad * 1.15, z = Math.sin(ang) * rad * 1.15;
      if (Math.max(Math.abs(x), Math.abs(z)) < EXT_HALF + 40) continue;
      const w = 24 + r() * 36, dd = 24 + r() * 36, h = 50 + r() * r() * 230;
      addBuilding(x - w / 2, z - dd / 2, x + w / 2, z + dd / 2, h, h > 110 ? (r() < 0.6 ? 'glass' : 'modern') : pickStyle(h), { far: true, shops: false });
    }
    this.finishBlocks();
  }

  finishBlocks() {
    const { slabs, wallB, roofB, shopB, neonGeos, styles } = this._bb;
    this._bb = null;
    const mat = (map, rough = 0.9, color = 0xffffff) => new THREE.MeshStandardMaterial({ map, roughness: rough, color });
    const addSlabs = (list, m) => { if (!list.length) return; const mesh = new THREE.Mesh(mergeGeometries(list.map((g) => g.toNonIndexed())), m); mesh.receiveShadow = true; this.group.add(mesh); };
    addSlabs(slabs.pave, mat(this.tex.sidewalk));
    const gt = this.tex.grass.clone(); gt.repeat.set(1, 1); gt.needsUpdate = true;
    addSlabs(slabs.grass, mat(gt, 1, 0x6f9a48));
    addSlabs(slabs.gas, mat(this.tex.asphalt, 0.85, 0x9a9a9a));
    addSlabs(slabs.plaza, mat(this.tex.plaza, 0.85));

    this.buildingMats = [];
    for (const s of styles) {
      const f = this.facades[s];
      const m = new THREE.MeshStandardMaterial({
        map: f.map, emissiveMap: f.emissive, emissive: 0xffffff, emissiveIntensity: 0, vertexColors: true,
        roughness: s === 'glass' ? 0.12 : s === 'modern' ? 0.32 : 0.8, metalness: s === 'glass' ? 0.65 : s === 'modern' ? 0.3 : 0.05,
      });
      this.buildingMats.push(m);
      const mesh = new THREE.Mesh(wallB[s].geometry(), m);
      mesh.castShadow = true; mesh.receiveShadow = true;
      this.group.add(mesh);
    }
    const sf = TX.storefrontTextures();
    this.shopMat = new THREE.MeshStandardMaterial({ map: sf.map, emissiveMap: sf.emissive, emissive: 0xffffff, emissiveIntensity: 0.1, roughness: 0.45, metalness: 0.15, vertexColors: true });
    const shops = new THREE.Mesh(shopB.geometry(), this.shopMat); shops.receiveShadow = true;
    this.group.add(shops);
    if (neonGeos.length) {
      this.neonMat = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
      this.group.add(new THREE.Mesh(mergeGeometries(neonGeos), this.neonMat));
    }
    const roof = new THREE.Mesh(roofB.geometry(), new THREE.MeshStandardMaterial({ map: this.tex.roof, roughness: 0.95 }));
    roof.receiveShadow = true; roof.castShadow = true;
    this.group.add(roof);
  }

  // ─── rooftop clutter + aircraft warning lights ─────────────
  buildRooftops() {
    const r = TX.rng(5150);
    const boxes = [], red = [];
    for (const b of this.buildings) {
      const w = b.x1 - b.x0, d = b.z1 - b.z0;
      if (b.h > 55) for (const [x, z] of [[b.x0 + 0.5, b.z0 + 0.5], [b.x1 - 0.5, b.z1 - 0.5], [b.x0 + 0.5, b.z1 - 0.5], [b.x1 - 0.5, b.z0 + 0.5]]) red.push(x, b.h + 1.2, z);
      if (b.far || w < 10 || d < 10 || b.h < 6) continue;
      const n = 1 + Math.floor(r() * 3);
      for (let k = 0; k < n; k++) {
        const sx = 2 + r() * 3.5, sz = 2 + r() * 3, sy = 1.2 + r() * 2;
        const x = lerp(b.x0 + sx, b.x1 - sx, r()), z = lerp(b.z0 + sz, b.z1 - sz, r());
        boxes.push(tint(new THREE.BoxGeometry(sx, sy, sz).translate(x, b.h + sy / 2, z), r() < 0.5 ? 0x8a8c90 : 0x6d7075));
      }
      if (b.h < 45 && r() < 0.25 && (b.style === 'brick' || b.style === 'cream' || b.style.startsWith('deco'))) {
        // classic water tower
        const x = lerp(b.x0 + 4, b.x1 - 4, r()), z = lerp(b.z0 + 4, b.z1 - 4, r());
        boxes.push(tint(new THREE.CylinderGeometry(2.2, 2.2, 3.4, 14).translate(x, b.h + 3.4 + 1.7, z), 0x6b4a33));
        boxes.push(tint(new THREE.ConeGeometry(2.4, 1.4, 14).translate(x, b.h + 6.8 + 0.7, z), 0x4b3426));
        for (const [ox, oz] of [[-1.4, -1.4], [1.4, -1.4], [-1.4, 1.4], [1.4, 1.4]]) boxes.push(tint(new THREE.BoxGeometry(0.2, 3.4, 0.2).translate(x + ox, b.h + 1.7, z + oz), 0x3a3a3a));
      }
    }
    if (boxes.length) {
      const mesh = new THREE.Mesh(mergeGeometries(boxes.map((g) => { if (g.attributes.uv) g.deleteAttribute('uv'); return g; })), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, metalness: 0.3 }));
      mesh.castShadow = mesh.receiveShadow = true;
      this.group.add(mesh);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(red, 3));
    this.aircraftMat = new THREE.PointsMaterial({ size: 2.4, map: TX.starsTexture(), color: 0xff2a1a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
    this.aircraft = new THREE.Points(g, this.aircraftMat);
    this.group.add(this.aircraft);
  }

  // ─── billboards: rooftops downtown + along the ring highway ─
  buildBillboards() {
    const r = TX.rng(777);
    const frameM = new THREE.MeshStandardMaterial({ color: 0x2a2d31, roughness: 0.6, metalness: 0.6 });
    this.billboardMats = [];
    const mats = [];
    for (let k = 0; k < 6; k++) {
      const t = TX.billboardTexture(k);
      const m = new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: 0xffffff, emissiveIntensity: 0.15, roughness: 0.5 });
      mats.push(m); this.billboardMats.push(m);
    }
    const panel = (x, y, z, ang, w, h, k, posts) => {
      const g = new THREE.Group();
      const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mats[k % mats.length]);
      face.position.y = h / 2;
      const back = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, h + 0.6, 0.4), frameM);
      back.position.set(0, h / 2, -0.25);
      g.add(face, back);
      if (posts) for (const sx of [-w * 0.3, w * 0.3]) {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.4, posts, 10), frameM);
        p.position.set(sx, -posts / 2, -0.25); g.add(p);
      }
      g.position.set(x, y + (posts || 0), z); g.rotation.y = ang;
      g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      this.group.add(g);
      return g;
    };
    // rooftops: pick mid-height buildings on the drivable blocks, face the nearest road
    const cands = this.buildings.filter((b) => !b.far && b.h > 14 && b.h < 52 && b.x1 - b.x0 > 16);
    for (let k = 0; k < 26 && cands.length; k++) {
      const b = cands.splice(Math.floor(r() * cands.length), 1)[0];
      const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
      const gx = ROADS[clamp(Math.round((cx + CITY_HALF) / GRID), 0, N)], gz = ROADS[clamp(Math.round((cz + CITY_HALF) / GRID), 0, N)];
      const alongX = Math.abs(cx - gx) < Math.abs(cz - gz);
      const ang = alongX ? (gx > cx ? Math.PI / 2 : -Math.PI / 2) : (gz > cz ? 0 : Math.PI);
      const ex = alongX ? (gx > cx ? b.x1 - 2 : b.x0 + 2) : cx, ez = alongX ? cz : (gz > cz ? b.z1 - 2 : b.z0 + 2);
      panel(ex, b.h + 0.4, ez, ang, 12, 4.5, k, 2.2);
    }
  }

  buildFountain(cx, cz) {
    const stone = new THREE.MeshStandardMaterial({ color: 0xbab2a3, roughness: 0.8 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(6, 6.4, 0.8, 40), stone);
    base.position.set(cx, CURB_H + 0.4, cz);
    const water = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, 0.1, 40), new THREE.MeshStandardMaterial({ color: 0x3f7e95, roughness: 0.05, metalness: 0.2 }));
    water.position.set(cx, CURB_H + 0.72, cz);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.9, 3, 16), stone);
    col.position.set(cx, CURB_H + 1.8, cz);
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(2, 1, 0.5, 24), stone);
    bowl.position.set(cx, CURB_H + 3.3, cz);
    [base, col, bowl].forEach((m) => { m.castShadow = m.receiveShadow = true; });
    this.group.add(base, water, col, bowl);
    this.colliders.addCircle(cx, cz, 6.4, 'fountain');
  }

  buildGasStation(x0, z0, x1, z1, bi, bj) {
    // canopy placed in the block corner closest to the city centre roads
    const cx = bi < N / 2 ? x1 - 34 : x0 + 34;
    const cz = bj < N / 2 ? z1 - 30 : z0 + 30;
    const steel = new THREE.MeshStandardMaterial({ color: 0xdedede, roughness: 0.4, metalness: 0.6 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x1e2226, roughness: 0.6 });
    const accent = new THREE.MeshStandardMaterial({ color: 0x0b2e4a, roughness: 0.4, emissive: 0x2a6ea8, emissiveIntensity: 0.2 });
    const g = new THREE.Group();
    const roof = new THREE.Mesh(new THREE.BoxGeometry(30, 1.0, 18), steel);
    roof.position.set(0, 6, 0);
    const band = new THREE.Mesh(new THREE.BoxGeometry(30.2, 0.5, 18.2), accent);
    band.position.set(0, 5.6, 0);
    const under = new THREE.Mesh(new THREE.PlaneGeometry(29, 17), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff6e8, emissiveIntensity: 0.15 }));
    under.rotation.x = Math.PI / 2; under.position.y = 5.48;
    g.add(roof, band, under);
    this.gasMats = this.gasMats || [];
    this.gasMats.push(under.material, accent);
    for (const [px, pz] of [[-11, -5.5], [11, -5.5], [-11, 5.5], [11, 5.5]]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 5.6, 12), steel);
      p.position.set(px, 2.8, pz); g.add(p);
      this.colliders.addCircle(cx + px, cz + pz, 0.45, 'pillar');
    }
    for (const [px, pz] of [[-5, 0], [5, 0]]) {
      const isl = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.25, 8), new THREE.MeshStandardMaterial({ color: 0xbfbfbf }));
      isl.position.set(px, 0.13, pz); g.add(isl);
      for (const oz of [-2.2, 2.2]) {
        const pump = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.9, 0.6), dark);
        pump.position.set(px, 1.2, pz + oz); g.add(pump);
        const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.4), new THREE.MeshBasicMaterial({ color: 0x66ccff }));
        scr.position.set(px + 0.46, 1.6, pz + oz); scr.rotation.y = Math.PI / 2; g.add(scr);
        const scr2 = scr.clone(); scr2.position.x = px - 0.46; scr2.rotation.y = -Math.PI / 2; g.add(scr2);
      }
      this.colliders.addBox(cx + px - 1.1, cz - 4, cx + px + 1.1, cz + 4, 'pump');
    }
    // shop
    const shop = new THREE.Mesh(new THREE.BoxGeometry(22, 5, 12), new THREE.MeshStandardMaterial({ color: 0xe9e4da, roughness: 0.8 }));
    const sx = bi < N / 2 ? -26 : 26;
    shop.position.set(0, 2.5, bj < N / 2 ? -26 : 26);
    g.add(shop);
    const sp = shop.position;
    this.colliders.addBox(cx + sp.x - 11, cz + sp.z - 6, cx + sp.x + 11, cz + sp.z + 6, 'shop');
    // sign
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 512;
    const c = cv.getContext('2d');
    c.fillStyle = '#0b2e4a'; c.fillRect(0, 0, 256, 512);
    c.fillStyle = '#e8c77a'; c.font = 'bold 64px Georgia'; c.textAlign = 'center'; c.fillText('FUEL', 128, 100);
    c.fillStyle = '#ffffff'; c.font = '28px Arial'; c.fillText('PREMIUM', 128, 190);
    c.font = 'bold 60px Arial'; c.fillText('$1.85', 128, 260);
    c.font = '28px Arial'; c.fillText('PER LITRE', 128, 310);
    c.fillStyle = '#e8c77a'; c.fillRect(30, 380, 196, 6);
    c.font = '26px Georgia'; c.fillText('OPEN 24H', 128, 450);
    const st = new THREE.CanvasTexture(cv); st.colorSpace = THREE.SRGBColorSpace;
    const sign = new THREE.Mesh(new THREE.BoxGeometry(3, 6, 0.5), [dark, dark, dark, dark,
      new THREE.MeshStandardMaterial({ map: st, emissiveMap: st, emissive: 0xffffff, emissiveIntensity: 0.3 }),
      new THREE.MeshStandardMaterial({ map: st, emissiveMap: st, emissive: 0xffffff, emissiveIntensity: 0.3 })]);
    sign.position.set(sx * 0.45, 5, bj < N / 2 ? 12 : -12);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 2.5), dark); pole.position.set(sign.position.x, 1.2, sign.position.z);
    g.add(sign, pole);
    this.gasMats.push(sign.material[4], sign.material[5]);
    this.colliders.addCircle(cx + sign.position.x, cz + sign.position.z, 1.6, 'sign');
    g.position.set(cx, CURB_H, cz);
    g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    this.group.add(g);
    this.gasStations.push({ x: cx, z: cz, r: 14, name: ['Westside', 'Harbour', 'Northgate'][this.gasStations.length] + ' Fuel' });
  }

  // ─── street lights (instanced) ─────────────────────────────
  buildStreetLights() {
    const lamps = [];
    const add = (x, z, ang) => lamps.push({ x, z, ang });
    const reach = CITY_HALF + GRID;   // lamps on the scenery streets too, so they glow away into the distance
    for (let k = 0; k <= XN; k++) for (let sg = 0; sg < XN; sg++) {
      const R = XROADS[k], a0 = XROADS[sg], b0 = XROADS[sg + 1];
      if (Math.abs(R) > reach || Math.max(Math.abs(a0), Math.abs(b0)) > reach) continue;
      const inside = Math.abs(R) <= CITY_HALF && a0 >= -CITY_HALF && b0 <= CITY_HALF;
      const a = a0 + ROAD_HALF + 14, b = b0 - ROAD_HALF - 14, step = inside ? 32 : 40;
      for (let t = a; t <= b; t += step) {
        add(R - ROAD_HALF - 1.2, t, Math.PI / 2); add(R + ROAD_HALF + 1.2, t + step / 2, -Math.PI / 2);
        add(t, R - ROAD_HALF - 1.2, 0); add(t + step / 2, R + ROAD_HALF + 1.2, Math.PI);
      }
    }
    const n = lamps.length;
    const metal = new THREE.MeshStandardMaterial({ color: 0x30353b, roughness: 0.45, metalness: 0.75 });
    // lamp post: plinth + tapered pole + curved arm + cobra-head luminaire (one merged geometry)
    const parts = [
      new THREE.CylinderGeometry(0.24, 0.3, 0.55, 10).translate(0, 0.27, 0),
      new THREE.CylinderGeometry(0.08, 0.15, 7.7, 10).translate(0, 0.55 + 3.85, 0),
      new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 8.1, 0), new THREE.Vector3(0, 8.55, 0.7), new THREE.Vector3(0, 8.25, 2.1)), 10, 0.06, 6),
      new THREE.BoxGeometry(0.46, 0.17, 1.0).translate(0, 8.17, 2.45),
      new THREE.CylinderGeometry(0.06, 0.06, 0.12, 6).translate(0, 8.3, 2.45),
    ].map((g) => (g.index ? g.toNonIndexed() : g));
    parts.forEach((g) => { if (g.attributes.uv) g.deleteAttribute('uv'); });
    const postG = mergeGeometries(parts);
    const post = new THREE.InstancedMesh(postG, metal, n);
    this.lampHeadMat = new THREE.MeshStandardMaterial({ color: 0x222222, emissive: 0xffd9a0, emissiveIntensity: 0.0, roughness: 0.4 });
    const head = new THREE.InstancedMesh(new THREE.BoxGeometry(0.36, 0.03, 0.78).translate(0, 8.07, 2.47), this.lampHeadMat, n);
    this.poolMat = new THREE.MeshBasicMaterial({ map: this.tex.pool, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, color: 0xffc98a, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
    const pool = new THREE.InstancedMesh(new THREE.PlaneGeometry(15, 15).rotateX(-Math.PI / 2).translate(0, 0.07, 3.5), this.poolMat, n);
    // soft volumetric cone of light under each lamp (misty night look)
    const coneG = new THREE.ConeGeometry(4.2, 8.0, 20, 1, true).translate(0, 4.0, 0);
    this.coneMat = new THREE.ShaderMaterial({
      uniforms: { uNight: { value: 0 }, uColor: { value: new THREE.Color(1.0, 0.78, 0.5) } },
      vertexShader: `varying float vH; varying vec3 vN; varying vec3 vV;
        void main(){ vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0); vH = position.y / 8.0;
          vN = normalize(mat3(modelMatrix * instanceMatrix) * normal); vV = normalize(cameraPosition - wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp; }`,
      fragmentShader: `uniform float uNight; uniform vec3 uColor; varying float vH; varying vec3 vN; varying vec3 vV;
        void main(){ float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.6); float a = pow(vH, 1.4) * edge * 0.075 * uNight;
          gl_FragColor = vec4(uColor * a, a); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    });
    const cones = new THREE.InstancedMesh(coneG, this.coneMat, n);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3();
    lamps.forEach((l, i) => {
      const y = CURB_H; l.y = y; l.i = i;
      q.setFromAxisAngle(up, l.ang); p.set(l.x, y, l.z);
      m.compose(p, q, one);
      post.setMatrixAt(i, m); head.setMatrixAt(i, m);
      p.y = 0.02;
      m.compose(p, q, one); pool.setMatrixAt(i, m);
      // cone: apex at the luminaire, base on the ground
      const hx = l.x + Math.sin(l.ang) * 2.47, hz = l.z + Math.cos(l.ang) * 2.47, gy = 0.02;
      const hh = (y + 8.0) - gy;
      m.compose(p.set(hx, gy, hz), q, new THREE.Vector3(1, hh / 8.0, 1)); cones.setMatrixAt(i, m);
      const col = this.colliders.addCircle(l.x, l.z, 0.24, 'lamp');
      col.breakable = true;
      col.onBreak = (fx, fz) => this.breakLamp(i, fx, fz);
    });
    post.castShadow = true;
    pool.frustumCulled = false; cones.frustumCulled = false;
    cones.renderOrder = 2;
    this.group.add(post, head, pool, cones);
    this.lamps = lamps;
    this.lampMesh = { post, head, pool, cones };
    this.brokenLamps = new Set();
  }

  /** knock a lamp post over in the direction it was hit */
  breakLamp(i, fx, fz) {
    const l = this.lamps[i], M = this.lampMesh;
    this.brokenLamps.add(i);
    const len = Math.hypot(fx, fz) || 1; fx /= len; fz /= len;
    const tilt = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(fz, 0, -fx), 1.42 + Math.random() * 0.1);
    const yawQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), l.ang);
    const m = new THREE.Matrix4().compose(new THREE.Vector3(l.x + fx * 0.3, l.y + 0.1, l.z + fz * 0.3), tilt.multiply(yawQ), new THREE.Vector3(1, 1, 1));
    M.post.setMatrixAt(i, m); M.head.setMatrixAt(i, m);
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    M.pool.setMatrixAt(i, zero); M.cones.setMatrixAt(i, zero);
    for (const k of ['post', 'head', 'pool', 'cones']) M[k].instanceMatrix.needsUpdate = true;
    if (this.onLampBroken) this.onLampBroken(i);
  }

  // ─── traffic lights ────────────────────────────────────────
  buildTrafficLights() {
    const N = WORLD.CITY_N;
    const heads = [];
    for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
      const cx = ROADS[i], cz = ROADS[j];
      // approaches: vehicles travelling in direction d arrive from -d side
      const dirs = [];
      if (j > 0) dirs.push([0, 1]);   // moving +z, comes from south
      if (j < N) dirs.push([0, -1]);
      if (i > 0) dirs.push([1, 0]);
      if (i < N) dirs.push([-1, 0]);
      if (dirs.length < 3) continue;
      for (const [dx, dz] of dirs) {
        const rx = -dz, rz = dx; // right of travel: right = (-dz, dx)
        const px = cx - dx * (ROAD_HALF + 1.5) + rx * (ROAD_HALF + 1.5);
        const pz = cz - dz * (ROAD_HALF + 1.5) + rz * (ROAD_HALF + 1.5);
        heads.push({ x: px, z: pz, face: Math.atan2(-dx, -dz), axis: dx !== 0 ? 'x' : 'z', rx, rz });
      }
    }
    const n = heads.length;
    const metal = new THREE.MeshStandardMaterial({ color: 0x1c1f22, roughness: 0.5, metalness: 0.6 });
    const poleG = new THREE.CylinderGeometry(0.11, 0.13, 5.2, 8).translate(0, 2.6 + CURB_H, 0);
    const armG = new THREE.BoxGeometry(4.5, 0.14, 0.14).translate(2.25, 5.1 + CURB_H, 0);
    const boxG = new THREE.BoxGeometry(0.42, 1.15, 0.32).translate(4.2, 4.4 + CURB_H, 0);
    const poleM = new THREE.InstancedMesh(poleG, metal, n), armM = new THREE.InstancedMesh(armG, metal, n), boxM = new THREE.InstancedMesh(boxG, metal, n);
    const lampG = new THREE.SphereGeometry(0.12, 10, 8);
    const lampM = new THREE.InstancedMesh(lampG, new THREE.MeshBasicMaterial({ toneMapped: false }), n * 3);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3();
    const local = new THREE.Vector3();
    heads.forEach((h, i) => {
      // local +x of the pole frame points toward the road (left of travel = -right)
      const ang = Math.atan2(-h.rz, h.rx) + Math.PI; // rotate so +x → -right
      q.setFromAxisAngle(up, ang);
      p.set(h.x, 0, h.z);
      m.compose(p, q, one);
      poleM.setMatrixAt(i, m); armM.setMatrixAt(i, m); boxM.setMatrixAt(i, m);
      // lamps on the face pointing at oncoming vehicles: face direction = -d
      for (let k = 0; k < 3; k++) {
        local.set(4.2, 4.78 + CURB_H - k * 0.37, 0).applyQuaternion(q);
        const fx = Math.sin(h.face), fz = Math.cos(h.face);
        p.set(h.x + local.x + fx * 0.17, local.y, h.z + local.z + fz * 0.17);
        m.compose(p, q, one);
        lampM.setMatrixAt(i * 3 + k, m);
      }
      this.colliders.addCircle(h.x, h.z, 0.2, 'signal');
    });
    lampM.instanceMatrix.needsUpdate = true;
    poleM.castShadow = armM.castShadow = boxM.castShadow = true;
    this.group.add(poleM, armM, boxM, lampM);
    this.tlHeads = heads; this.tlLamps = lampM;
    this.updateTrafficLights(0, true);
  }

  /** "road closed" barriers where each street leaves the drivable city */
  buildBarriers() {
    const r = TX.rng(31337);
    const concrete = [], stripes = [], lamps = [];
    const signs = [];
    const at = CITY_HALF + ROAD_HALF + 1.6;            // just past the perimeter street
    const place = (cx, cz, alongX) => {
      // a row of jersey barriers across the street; alongX = the street runs along x
      const seg = 2.9, n = Math.ceil(WORLD.ROAD_W / seg);
      for (let k = 0; k < n; k++) {
        const o = -WORLD.ROAD_W / 2 + seg * (k + 0.5) + (r() - 0.5) * 0.15;
        const x = alongX ? cx : cx + o, z = alongX ? cz + o : cz, rot = alongX ? Math.PI / 2 : 0;
        const base = new THREE.BoxGeometry(seg - 0.12, 0.42, 0.62).translate(0, 0.21, 0);
        const top = new THREE.BoxGeometry(seg - 0.12, 0.5, 0.24).translate(0, 0.66, 0);
        for (const g of [base, top]) { g.rotateY(rot); g.translate(x, 0, z); concrete.push(tint(g, 0xb9b6ae)); }
        // red / white reflective band
        const band = new THREE.BoxGeometry(seg - 0.1, 0.14, 0.27).translate(0, 0.72, 0);
        band.rotateY(rot); band.translate(x, 0, z); stripes.push(tint(band, k % 2 ? 0xffffff : 0xd8262a));
        if (k % 2 === 0) lamps.push(x, 1.05, z);
      }
      signs.push({ x: cx, z: cz, rot: alongX ? Math.PI / 2 : 0 });
      // two thin posts holding the sign above the barrier
      for (const o of [-1.2, 1.2]) concrete.push(tint(new THREE.BoxGeometry(0.08, 1.4, 0.08).translate(alongX ? cx : cx + o, 1.3, alongX ? cz + o : cz), 0x3a3d42));
      this.colliders.addBox(cx - (alongX ? 0.5 : WORLD.ROAD_W / 2), cz - (alongX ? WORLD.ROAD_W / 2 : 0.5), cx + (alongX ? 0.5 : WORLD.ROAD_W / 2), cz + (alongX ? WORLD.ROAD_W / 2 : 0.5), 'barrier');
    };
    for (const R of ROADS) for (const sg of [-1, 1]) { place(R, sg * at, false); place(sg * at, R, true); }
    const cm = new THREE.Mesh(mergeGeometries(concrete.map((g) => g.toNonIndexed())), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }));
    const sm = new THREE.Mesh(mergeGeometries(stripes.map((g) => g.toNonIndexed())), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, emissive: 0x330404, emissiveIntensity: 1 }));
    cm.castShadow = cm.receiveShadow = sm.castShadow = true;
    this.group.add(cm, sm);
    // "Road closed" sign on each barrier
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 192;
    const c = cv.getContext('2d');
    c.fillStyle = '#f4f1ea'; c.fillRect(0, 0, 512, 192);
    c.fillStyle = '#c81e22'; c.fillRect(10, 10, 492, 172); c.fillStyle = '#f4f1ea'; c.fillRect(22, 22, 468, 148);
    c.fillStyle = '#16181b'; c.font = 'bold 62px Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('ROAD CLOSED', 256, 98);
    const st = new THREE.CanvasTexture(cv); st.colorSpace = THREE.SRGBColorSpace;
    this.barrierSignMat = new THREE.MeshStandardMaterial({ map: st, emissiveMap: st, emissive: 0xffffff, emissiveIntensity: 0.05, roughness: 0.5 });
    const board = new THREE.PlaneGeometry(3.2, 1.2);
    const boards = new THREE.InstancedMesh(board, this.barrierSignMat, signs.length * 2);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), one = new THREE.Vector3(1, 1, 1), pp = new THREE.Vector3();
    signs.forEach((sg, i) => {
      // facing both ways (into the city and out of it)
      for (const f of [0, 1]) {
        const ang = sg.rot + f * Math.PI;                 // the board faces +z before rotating
        q.setFromAxisAngle(up, ang);
        pp.set(sg.x + Math.sin(ang) * 0.16, 1.65, sg.z + Math.cos(ang) * 0.16);
        boards.setMatrixAt(i * 2 + f, m.compose(pp, q, one));
      }
    });
    boards.castShadow = true;
    this.group.add(boards);
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lamps, 3));
    this.barrierLampMat = new THREE.PointsMaterial({ size: 0.9, map: TX.starsTexture(), color: 0xffb020, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
    this.group.add(new THREE.Points(lg, this.barrierLampMat));
  }

  updateTrafficLights(t, force) {
    const sx = this.lightState('x', t), sz = this.lightState('z', t);
    const key = sx + sz;
    if (!force && key === this.lightPhase) return;
    this.lightPhase = key;
    const on = { R: new THREE.Color(3, 0.15, 0.1), Y: new THREE.Color(3, 1.6, 0.1), G: new THREE.Color(0.2, 3, 0.8) };
    const off = new THREE.Color(0.07, 0.07, 0.07);
    this.tlHeads.forEach((h, i) => {
      const s = h.axis === 'x' ? sx : sz;
      this.tlLamps.setColorAt(i * 3, s === 'R' ? on.R : off);
      this.tlLamps.setColorAt(i * 3 + 1, s === 'Y' ? on.Y : off);
      this.tlLamps.setColorAt(i * 3 + 2, s === 'G' ? on.G : off);
    });
    this.tlLamps.instanceColor.needsUpdate = true;
  }

  buildTrees() {
    this.buildPalms(this.trees.filter((t) => t.kind === 2));
    const trees = this.trees.filter((t) => t.kind !== 2);
    const n = trees.length;
    const trunkG = new THREE.CylinderGeometry(0.18, 0.3, 3.2, 7).translate(0, 1.6, 0);
    // broadleaf: a cluster of blobs (darker underneath) instead of one ball
    const blobs = [[0, 4.7, 0, 2.2], [1.3, 4.2, 0.4, 1.5], [-1.2, 4.3, -0.5, 1.6], [0.3, 5.6, -0.9, 1.5], [-0.4, 5.5, 1.0, 1.4], [0.9, 3.7, -1.0, 1.2]];
    const leafG = mergeGeometries(blobs.map(([x, y, z, rad]) => {
      const g = new THREE.IcosahedronGeometry(rad, 1).translate(x, y, z);
      const p = g.attributes.position, cols = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) { const k = 0.55 + 0.45 * smooth(3.0, 6.4, p.getY(i)); cols[i * 3] = cols[i * 3 + 1] = cols[i * 3 + 2] = k; }
      g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
      g.deleteAttribute('uv');
      return g;
    }));
    // pine: three stacked cones
    const pineG = mergeGeometries([[2.3, 3.6, 3.6], [1.8, 3.2, 5.6], [1.2, 2.8, 7.4]].map(([rad, h, y]) => {
      const g = new THREE.ConeGeometry(rad, h, 9).translate(0, y, 0).toNonIndexed();
      const p = g.attributes.position, cols = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) { const k = 0.6 + 0.4 * smooth(y - h / 2, y + h / 2, p.getY(i)); cols[i * 3] = cols[i * 3 + 1] = cols[i * 3 + 2] = k; }
      g.setAttribute('color', new THREE.BufferAttribute(cols, 3)); g.deleteAttribute('uv');
      return g;
    }));
    // jitter leaf vertices for organic shapes
    const jitter = (g, amt) => {
      // offset depends only on the vertex position, so corners shared by several triangles stay welded
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
        const k = hash2(Math.round(x * 100) + Math.round(z * 37), Math.round(y * 100)) - 0.5;
        const k2 = hash2(Math.round(z * 100), Math.round(x * 53) + Math.round(y * 11)) - 0.5;
        p.setXYZ(i, x * (1 + k * amt), y * (1 + k2 * amt * 0.5), z * (1 + k * amt));
      }
      g.computeVertexNormals();
    };
    jitter(leafG, 0.12);
    const trunkM = new THREE.MeshStandardMaterial({ map: this.tex.bark, roughness: 1 });
    const leafM = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, vertexColors: true });
    const kinds = [trees.filter((t) => t.kind === 0), trees.filter((t) => t.kind === 1)];
    const trunk = new THREE.InstancedMesh(trunkG, trunkM, n);
    const leaf = new THREE.InstancedMesh(leafG, leafM, kinds[0].length || 1);
    const pine = new THREE.InstancedMesh(pineG, leafM, kinds[1].length || 1);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
    const r = TX.rng(99);
    let ti = 0;
    kinds.forEach((list, k) => {
      const mesh = k === 0 ? leaf : pine;
      list.forEach((t, i) => {
        q.setFromAxisAngle(up, r() * 6.28); s.setScalar(t.s); p.set(t.x, t.y - 0.1, t.z);
        m.compose(p, q, s);
        trunk.setMatrixAt(ti++, m);
        mesh.setMatrixAt(i, m);
        col.setHSL(k === 0 ? 0.22 + r() * 0.08 : 0.3 + r() * 0.05, 0.45 + r() * 0.2, k === 0 ? 0.26 + r() * 0.12 : 0.18 + r() * 0.06);
        mesh.setColorAt(i, col);
        if (!t.far) this.colliders.addCircle(t.x, t.z, 0.4 * t.s, 'tree');
      });
    });
    leaf.count = kinds[0].length; pine.count = kinds[1].length;
    [trunk, leaf, pine].forEach((mm) => { mm.castShadow = true; mm.receiveShadow = true; this.group.add(mm); });
  }

  buildPalms(list) {
    if (!list.length) return;
    const r = TX.rng(4711);
    // trunk: tapered cylinder, bent into a gentle curve
    const trunkG = new THREE.CylinderGeometry(0.16, 0.3, 9, 8, 12, true).translate(0, 4.5, 0);
    const tp = trunkG.attributes.position;
    for (let i = 0; i < tp.count; i++) { const y = tp.getY(i); tp.setX(i, tp.getX(i) + 0.016 * y * y); }
    trunkG.computeVertexNormals();
    const top = new THREE.Vector3(0.016 * 81, 9, 0);
    // crown: drooping fronds with leaflet texture
    const fronds = [];
    const n = 11;
    for (let k = 0; k < n; k++) {
      const len = 4.4 + r() * 1.2;
      const g = new THREE.PlaneGeometry(1.25, len, 2, 10);
      g.rotateX(-Math.PI / 2); g.translate(0, 0, len / 2); // lies along +z from origin
      const p = g.attributes.position;
      const lift = 0.5 + r() * 0.35, droop = 0.075 + r() * 0.05;
      for (let i = 0; i < p.count; i++) {
        const zz = p.getZ(i), xx = p.getX(i);
        p.setY(i, zz * lift - zz * zz * droop - Math.abs(xx) * 0.35);
      }
      g.computeVertexNormals();
      g.rotateZ((r() - 0.5) * 0.3);
      g.rotateY((k / n) * Math.PI * 2 + r() * 0.3);
      g.translate(top.x, top.y - 0.1, top.z);
      fronds.push(g);
    }
    const nut = new THREE.SphereGeometry(0.17, 7, 6);
    for (let k = 0; k < 4; k++) fronds.push(tint(nut.clone().translate(top.x + Math.cos(k * 1.6) * 0.25, top.y - 0.35, top.z + Math.sin(k * 1.6) * 0.25), 0x5b4325));
    const crownG = mergeGeometries(fronds.map((g) => { const ng = g.index ? g.toNonIndexed() : g; if (!ng.attributes.color) return tint(ng, 0xffffff); return ng; }));
    const trunkM = new THREE.MeshStandardMaterial({ map: TX.palmBarkTexture(), roughness: 0.95 });
    trunkM.map.repeat.set(2, 3);
    const leafM = new THREE.MeshStandardMaterial({ map: TX.frondTexture(), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.75, vertexColors: true });
    const trunk = new THREE.InstancedMesh(trunkG, trunkM, list.length);
    const crown = new THREE.InstancedMesh(crownG, leafM, list.length);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), col = new THREE.Color();
    list.forEach((t, i) => {
      q.setFromAxisAngle(up, r() * 6.283); s.setScalar(t.s); p.set(t.x, t.y - 0.1, t.z);
      m.compose(p, q, s);
      trunk.setMatrixAt(i, m); crown.setMatrixAt(i, m);
      col.setHSL(0.2 + r() * 0.07, 0.5 + r() * 0.2, 0.55 + r() * 0.2);
      crown.setColorAt(i, col);
      if (!t.far) this.colliders.addCircle(t.x, t.z, 0.35 * t.s, 'palm');
    });
    [trunk, crown].forEach((mm) => { mm.castShadow = true; mm.receiveShadow = true; this.group.add(mm); });
    this.palmCount = list.length;
  }

  buildBounds() {
    const B = EDGE, T = 600;
    this.colliders.addBox(-B - T, -B - T, B + T, -B, 'bound');
    this.colliders.addBox(-B - T, B, B + T, B + T, 'bound');
    this.colliders.addBox(-B - T, -B, -B, B, 'bound');
    this.colliders.addBox(B, -B, B + T, B, 'bound');
  }

  // ─── mission pickup spots + token spots ────────────────────
  buildSpots() {
    const N = WORLD.CITY_N, off = ROAD_HALF - 1.6;
    for (let k = 0; k <= N; k++) for (let s = 0; s < N; s++) {
      const a = ROADS[s] + ROAD_HALF + 22, b = ROADS[s + 1] - ROAD_HALF - 22;
      for (let t = a; t <= b; t += 28) {
        const X = ROADS[k], Z = ROADS[k];
        // heading +z → right side is -x
        this.pickupSpots.push({ x: X - off, z: t, yaw: 0 });
        this.pickupSpots.push({ x: X + off, z: t, yaw: Math.PI });
        this.pickupSpots.push({ x: t, z: Z + off, yaw: Math.PI / 2 });
        this.pickupSpots.push({ x: t, z: Z - off, yaw: -Math.PI / 2 });
      }
    }
    const r = TX.rng(4242);
    const want = 30;
    let tries = 0;
    while (this.tokenSpots.length < want && tries++ < 5000) {
      const lim = CITY_HALF + ROAD_HALF - 4;
      const x = (r() - 0.5) * 2 * lim, z = (r() - 0.5) * 2 * lim;
      const h = this.heightAt(x, z);
      if (this.colliders.blocked(x, z, 3)) continue;
      if (this.tokenSpots.some((t) => Math.hypot(t.x - x, t.z - z) < 75)) continue;
      this.tokenSpots.push({ id: 't' + this.tokenSpots.length, x, z, y: h + 1.4 });
    }
  }

  // ─── minimap texture ───────────────────────────────────────
  buildMinimap() {
    const S = 1024, EXT = CITY_HALF + GRID, k = S / (EXT * 2);
    const cv = document.createElement('canvas'); cv.width = cv.height = S;
    const c = cv.getContext('2d');
    const tx = (x) => (x + EXT) * k, tz = (z) => (z + EXT) * k;
    c.fillStyle = '#17191d'; c.fillRect(0, 0, S, S);
    // blocks (scenery blocks beyond the map a shade darker)
    for (let bi = 0; bi < XN; bi++) for (let bj = 0; bj < XN; bj++) {
      const x0 = XROADS[bi] + ROAD_HALF, x1 = XROADS[bi + 1] - ROAD_HALF, z0 = XROADS[bj] + ROAD_HALF, z1 = XROADS[bj + 1] - ROAD_HALF;
      const b = this.blockAt((x0 + x1) / 2, (z0 + z1) / 2);
      c.fillStyle = !b ? '#24272b' : b.type === 'park' ? '#3f6a3a' : '#3b3e43';
      c.fillRect(tx(x0), tz(z0), (x1 - x0) * k, (z1 - z0) * k);
    }
    for (const b of this.buildings) { c.fillStyle = b.far ? '#3a3d42' : '#5b6068'; c.fillRect(tx(b.x0), tz(b.z0), (b.x1 - b.x0) * k, (b.z1 - b.z0) * k); }
    // roads: drivable ones light, the closed-off scenery streets dim
    c.lineCap = 'butt'; c.lineWidth = WORLD.ROAD_W * k;
    const span = CITY_HALF + ROAD_HALF;
    c.strokeStyle = '#4a4d52';
    for (const R of XROADS) {
      c.beginPath(); c.moveTo(tx(R), tz(-EXT)); c.lineTo(tx(R), tz(EXT)); c.stroke();
      c.beginPath(); c.moveTo(tx(-EXT), tz(R)); c.lineTo(tx(EXT), tz(R)); c.stroke();
    }
    c.strokeStyle = '#a7a9ad';
    for (const R of ROADS) {
      c.beginPath(); c.moveTo(tx(R), tz(-span)); c.lineTo(tx(R), tz(span)); c.stroke();
      c.beginPath(); c.moveTo(tx(-span), tz(R)); c.lineTo(tx(span), tz(R)); c.stroke();
    }
    // barrier marks where streets are closed
    c.fillStyle = '#d8262a';
    const at = CITY_HALF + ROAD_HALF + 1.6;
    for (const R of ROADS) for (const sg of [-1, 1]) {
      c.fillRect(tx(R - ROAD_HALF), tz(sg * at) - 2, WORLD.ROAD_W * k, 4);
      c.fillRect(tx(sg * at) - 2, tz(R - ROAD_HALF), 4, WORLD.ROAD_W * k);
    }
    c.fillStyle = '#d6b36a';
    for (const g of this.gasStations) { c.beginPath(); c.arc(tx(g.x), tz(g.z), 5, 0, 6.28); c.fill(); }
    this.map = { canvas: cv, scale: k, ext: EXT, size: S };
  }

  /** "after the rain": glossy, darker roads that mirror the sky and lights */
  setWet(on) {
    this.wet = on;
    this.roadMat.roughness = on ? 0.28 : 0.9;
    this.roadMat.metalness = on ? 0.1 : 0;
    this.roadMat.color.setScalar(on ? 0.6 : 1);
    this.roadMat.needsUpdate = true;
  }

  // ─── per-frame ─────────────────────────────────────────────
  setNight(nf) {
    this.night = nf;
    for (const m of this.buildingMats) m.emissiveIntensity = nf * 0.7;
    this.lampHeadMat.emissiveIntensity = nf * 4;
    this.poolMat.opacity = nf * (this.wet ? 0.45 : 0.6);
    if (this.coneMat) this.coneMat.uniforms.uNight.value = nf;
    if (this.billboardMats) this.billboardMats.forEach((m) => (m.emissiveIntensity = 0.12 + nf * 1.1));
    if (this.barrierSignMat) this.barrierSignMat.emissiveIntensity = 0.05 + nf * 0.5;
    if (this.lampMesh) this.lampMesh.cones.visible = nf > 0.02 && !this.conesOff;
    if (this.neonMat) this.neonMat.color.setScalar(0.3 + nf * 1.5);
    if (this.shopMat) this.shopMat.emissiveIntensity = 0.06 + nf * 0.55;
    if (this.gasMats) this.gasMats.forEach((m) => (m.emissiveIntensity = 0.2 + nf * 1.2));
  }

  update(dt, t) {
    this.time = t;
    for (const tb of this.turbines) tb.rotor.rotation.z += tb.speed * dt;
    if (this.aircraftMat) this.aircraftMat.opacity = this.night * (Math.sin(t * 2.6) > 0.55 ? 1 : 0.08);
    if (this.barrierLampMat) this.barrierLampMat.opacity = (0.35 + this.night * 0.65) * (Math.sin(t * 5.5) > 0 ? 1 : 0.15);
    if (this.waterNormal) { this.waterNormal.offset.x += dt * 0.012; this.waterNormal.offset.y += dt * 0.007; }
    if (this.foamTex) { this.foamTex.offset.x += dt * 0.01; this.foamMat.opacity = 0.45 + 0.25 * Math.sin(t * 0.9); }
    this.updateTrafficLights(t, false);
  }
}
