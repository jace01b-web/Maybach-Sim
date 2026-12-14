// ─────────────────────────────────────────────────────────────
//  Car model loading + rigging (wheels, body pivot, materials)
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { PAINTS, RIMS } from './config.js';
import { getBinary, textureURL, loadPack } from './assets.js';

const BLANK_PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
const texLoader = new THREE.TextureLoader();
const texCache = new Map();

function tex(url, srgb = true) {
  const key = url + srgb;
  if (texCache.has(key)) return texCache.get(key);
  const t = texLoader.load(textureURL(url));
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = 4;
  t.flipY = true;
  texCache.set(key, t);
  return t;
}

// ─── shared material library ─────────────────────────────────
function makeLib() {
  const P = (o) => new THREE.MeshPhysicalMaterial(o);
  const S = (o) => new THREE.MeshStandardMaterial(o);
  return {
    pianoBlack: P({ name: 'pianoBlack', color: 0x050505, metalness: 0.1, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.03 }),
    chrome: S({ name: 'chrome', color: 0xe6e6e6, metalness: 1, roughness: 0.06 }),
    mirror: S({ name: 'mirror', color: 0xcfd3d6, metalness: 1, roughness: 0.02 }),
    blackChrome: S({ name: 'blackChrome', color: 0x1b1b1d, metalness: 1, roughness: 0.15 }),
    aluminium: S({ name: 'aluminium', color: 0x9a9a9a, metalness: 1, roughness: 0.3 }),
    chassis: S({ name: 'chassis', color: 0x0a0a0a, metalness: 0.2, roughness: 0.85 }),
    satinBlack: S({ name: 'satinBlack', color: 0x080808, metalness: 0.1, roughness: 0.55 }),
    roughPlastic: S({ name: 'roughPlastic', color: 0x0b0b0b, metalness: 0, roughness: 0.8 }),
    tire: S({ name: 'tire', color: 0x111111, metalness: 0, roughness: 0.92 }),
    disc: S({ name: 'disc', color: 0x555555, metalness: 1, roughness: 0.35 }),
    caliper: S({ name: 'caliper', color: 0x2a2a2a, metalness: 0.5, roughness: 0.35 }),
    clearGlass: P({ name: 'clearGlass', color: 0xffffff, metalness: 0, roughness: 0, transparent: true, opacity: 0.12, depthWrite: false, envMapIntensity: 1.5 }),
    tintGlass: P({ name: 'tintGlass', color: 0x0a0c0e, metalness: 0.2, roughness: 0.02, transparent: true, opacity: 0.72, depthWrite: false, envMapIntensity: 1.6 }),
    brake: P({ name: 'brakeGlass', color: 0x5a0000, metalness: 0, roughness: 0.15, transparent: true, opacity: 0.85, emissive: 0xff1010, emissiveIntensity: 0.15, clearcoat: 1 }),
    headlight: S({ name: 'headlight', color: 0xf4f4f4, metalness: 0.3, roughness: 0.2, emissive: 0xfff4e0, emissiveIntensity: 0.25 }),
    rimDark: S({ name: 'rimDark', color: 0x111111, metalness: 0.8, roughness: 0.25 }),
  };
}

function paintMaterial(name) {
  return new THREE.MeshPhysicalMaterial({ name, color: 0x111111, metalness: 0.6, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.03 });
}

export function applyPaint(mat, paintId) {
  const p = PAINTS[paintId] || PAINTS.onyx;
  mat.color.set(p.color);
  mat.metalness = p.metal;
  mat.roughness = p.rough;
  mat.clearcoat = p.cc;
  mat.needsUpdate = true;
}
export function applyRim(mat, rimId) {
  const r = RIMS[rimId] || RIMS.silver;
  mat.color.set(r.color); mat.metalness = r.metal; mat.roughness = r.rough;
}

// ─── material assignment per model ───────────────────────────
function assignMaterials2021(mesh, lib, refs, cfg) {
  const T = (f, extra = {}) => {
    const m = new THREE.MeshStandardMaterial(Object.assign({ map: tex(cfg.texPath + f), metalness: 0.1, roughness: 0.55 }, extra));
    return m;
  };
  const cache = refs._cache;
  const pick = (old) => {
    const n = old.name;
    if (cache[n]) return cache[n];
    let m;
    switch (n) {
      case 'M:phong4SG1': m = refs.paintPrimary; break;
      case 'M:phong6SG1': m = refs.paintSecondary; break;
      case 'M:phong5SG1': m = lib.pianoBlack; break;
      case 'M:phong7SG1': m = lib.chrome; break;
      case 'M:phong20SG1': m = lib.mirror; break;
      case 'M:phong16SG1': m = lib.blackChrome; break;
      case 'M:phong8SG1': m = lib.chassis; break;
      case 'M:phong9SG1': m = lib.satinBlack; break;
      case 'M:phong10SG1': m = lib.pianoBlack; break;
      case 'M:phong12SG1': m = lib.roughPlastic; break;
      case 'M:phong3SG1': m = refs.brake; break;
      case 'M:phong2SG1': m = lib.clearGlass; break;
      case 'M:phong13SG1': m = lib.tintGlass; break;
      case 'M:phong21SG1': case 'rim_1': m = lib.rimDark; break;
      case 'M:phong22SG1': m = refs.rim; break;
      case 'Material #2125663091': m = lib.tire; break;
      case 'Material #2125663092': m = lib.disc; break;
      case 'Material #2125663093': m = lib.caliper; break;
      case 'M:phong18SG1': m = T('Car_MercedesBenz_MaybachSClass_2021_InteriorTiledSimple_D.png', { roughness: 0.7 }); break;
      case 'M:phong1SG1': m = T('Badge_D.png', { alphaTest: 0.5, metalness: 0.7, roughness: 0.25 }); break;
      case 'M:phong19SG1': m = T('Car_MercedesBenz_MaybachSClass_2021_LBucket_SetB_D.png', { roughness: 0.3 }); refs.tailBucket = m; break;
      case 'M:phong23SG1': m = T('RimBadge_D.png', { alphaTest: 0.5, metalness: 0.8, roughness: 0.2 }); break;
      case 'M:phong17SG1': m = T('GrilleA_D.png', { alphaTest: 0.4, metalness: 0.9, roughness: 0.2 }); break;
      case 'M:phong11SG1':
        m = T('Car_MercedesBenz_MaybachSClass_2021_LBucket_SetA_D.png', {
          roughness: 0.25, metalness: 0.3,
          emissiveMap: tex(cfg.texPath + 'LBucket_Emissive.png'), emissive: 0xfff2dc, emissiveIntensity: 0.4,
        });
        refs.headlightMats.push(m); break;
      case 'M:phong14SG1': m = T('Interior_D.png', { alphaTest: 0.5, roughness: 0.65 }); break;
      case 'M:phong15SG1': m = T('Engine_D.png', { alphaTest: 0.5, roughness: 0.6 }); break;
      default:
        m = new THREE.MeshStandardMaterial({ color: old.color ? old.color.clone() : 0x333333, roughness: 0.5, metalness: 0.2,
          transparent: old.transparent, opacity: old.opacity });
    }
    cache[n] = m;
    return m;
  };
  mesh.material = Array.isArray(mesh.material) ? mesh.material.map(pick) : pick(mesh.material);
}

function assignMaterials2022(mesh, lib, refs) {
  const cache = refs._cache;
  const pick = (old) => {
    const n = old.name;
    if (cache[n]) return cache[n];
    let m;
    switch (n) {
      case 'Car_Paint_With_Flakes': case 'Car_Paint': m = refs.paintPrimary; break;
      case 'Car_paint': m = lib.pianoBlack; break;
      case 'Car_chrome': m = lib.chrome; break;
      case 'Car_plastic_dark': m = lib.satinBlack; break;
      case 'Glass': m = lib.tintGlass; break;
      case 'Red_car_lights_glass': case 'Material.001': m = refs.brake; break;
      case 'Car_Paint.001': m = refs.headlight; refs.headlightMats.push(m); break;
      case 'Material.006': m = lib.aluminium; break;
      case 'Material_2125663092': m = lib.disc; break;
      case 'Material_2125663093': m = lib.caliper; break;
      default:
        m = old;
        if (m.isMeshStandardMaterial) { m.envMapIntensity = 1; }
    }
    cache[n] = m;
    return m;
  };
  mesh.material = Array.isArray(mesh.material) ? mesh.material.map(pick) : pick(mesh.material);
}

// ─── geometry helpers ────────────────────────────────────────
function toFloatGeometry(src) {
  const g = new THREE.BufferGeometry();
  for (const name of Object.keys(src.attributes)) {
    const a = src.attributes[name];
    const n = a.count, s = a.itemSize;
    const arr = new Float32Array(n * s);
    for (let i = 0; i < n; i++) {
      arr[i * s] = a.getX(i);
      if (s > 1) arr[i * s + 1] = a.getY(i);
      if (s > 2) arr[i * s + 2] = a.getZ(i);
      if (s > 3) arr[i * s + 3] = a.getW(i);
    }
    g.setAttribute(name, new THREE.BufferAttribute(arr, s));
  }
  if (src.index) g.setIndex(src.index.clone());
  for (const gr of src.groups) g.addGroup(gr.start, gr.count, gr.materialIndex);
  return g;
}

/** Re-order triangles so each material has exactly one draw group (FBX files are badly fragmented) */
function consolidateGroups(geom) {
  const groups = geom.groups;
  if (groups.length <= 1) return geom;
  const mats = [...new Set(groups.map((g) => g.materialIndex))].sort((a, b) => a - b);
  if (mats.length === groups.length) return geom;
  if (geom.index) {
    const src = geom.index.array, out = new (src.constructor)(src.length);
    let o = 0; const ng = [];
    for (const mi of mats) {
      const s0 = o;
      for (const g of groups) if (g.materialIndex === mi) { out.set(src.subarray(g.start, g.start + g.count), o); o += g.count; }
      ng.push({ start: s0, count: o - s0, materialIndex: mi });
    }
    geom.setIndex(new THREE.BufferAttribute(out.subarray(0, o), 1));
    geom.clearGroups(); ng.forEach((g) => geom.addGroup(g.start, g.count, g.materialIndex));
    return geom;
  }
  const names = Object.keys(geom.attributes);
  const total = groups.reduce((s, g) => s + g.count, 0);
  const outs = {};
  for (const n of names) { const a = geom.attributes[n]; outs[n] = new Float32Array(total * a.itemSize); }
  let o = 0; const ng = [];
  for (const mi of mats) {
    const s0 = o;
    for (const g of groups) if (g.materialIndex === mi) {
      for (const n of names) {
        const a = geom.attributes[n], sz = a.itemSize;
        if (a.isInterleavedBufferAttribute || a.normalized || !(a.array instanceof Float32Array)) {
          for (let i = 0; i < g.count; i++) for (let k = 0; k < sz; k++) outs[n][(o + i) * sz + k] = a.getComponent ? a.getComponent(g.start + i, k) : [a.getX, a.getY, a.getZ, a.getW][k].call(a, g.start + i);
        } else outs[n].set(a.array.subarray(g.start * sz, (g.start + g.count) * sz), o * sz);
      }
      o += g.count;
    }
    ng.push({ start: s0, count: o - s0, materialIndex: mi });
  }
  const res = new THREE.BufferGeometry();
  for (const n of names) res.setAttribute(n, new THREE.BufferAttribute(outs[n], geom.attributes[n].itemSize));
  ng.forEach((g) => res.addGroup(g.start, g.count, g.materialIndex));
  geom.dispose();
  return res;
}

/** Split a mesh's triangles into buckets keyed by classify(centroid) in car space */
function splitMesh(mesh, classify) {
  mesh.updateWorldMatrix(true, false);
  let g = toFloatGeometry(mesh.geometry);
  if (g.index) g = g.toNonIndexed();
  g.applyMatrix4(mesh.matrixWorld);
  const pos = g.attributes.position;
  const names = Object.keys(g.attributes);
  const groups = g.groups.length ? g.groups : [{ start: 0, count: pos.count, materialIndex: 0 }];
  const buckets = {};
  const c = new THREE.Vector3();
  for (const gr of groups) {
    const t0 = Math.floor(gr.start / 3), t1 = Math.floor((gr.start + gr.count) / 3);
    for (let t = t0; t < t1; t++) {
      const i = t * 3;
      c.set(
        (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3,
        (pos.getY(i) + pos.getY(i + 1) + pos.getY(i + 2)) / 3,
        (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3);
      const key = classify(c);
      let b = buckets[key];
      if (!b) { b = buckets[key] = { data: {}, groups: [], verts: 0 }; names.forEach(n => (b.data[n] = [])); }
      for (const n of names) {
        const a = g.attributes[n], s = a.itemSize, arr = a.array;
        for (let k = 0; k < 3 * s; k++) b.data[n].push(arr[i * s + k]);
      }
      const last = b.groups[b.groups.length - 1];
      if (last && last.materialIndex === gr.materialIndex && last.start + last.count === b.verts) last.count += 3;
      else b.groups.push({ start: b.verts, count: 3, materialIndex: gr.materialIndex });
      b.verts += 3;
    }
  }
  const out = {};
  for (const key of Object.keys(buckets)) {
    const b = buckets[key];
    const ng = new THREE.BufferGeometry();
    for (const n of names) ng.setAttribute(n, new THREE.Float32BufferAttribute(b.data[n], g.attributes[n].itemSize));
    if (Array.isArray(mesh.material)) b.groups.forEach(gr => ng.addGroup(gr.start, gr.count, gr.materialIndex));
    out[key] = ng;
  }
  g.dispose();
  return out;
}

// ─── main entry ──────────────────────────────────────────────
export async function loadCarModel(cfg, onProgress = () => {}) {
  const manager = new THREE.LoadingManager();
  manager.setURLModifier((url) => (/\.(png|jpe?g|tga|bmp|dds|tiff?|psd)$/i.test(url) && !url.startsWith('data:') ? BLANK_PNG : url));
  if (cfg.texPack) await loadPack(cfg.texPack);
  const buf = await getBinary(cfg.url, onProgress);
  await new Promise((r) => setTimeout(r, 30)); // let the progress text paint before the heavy parse
  let obj;
  if (cfg.loader === 'fbx') {
    obj = new FBXLoader(manager).parse(buf, '');
  } else {
    const l = new GLTFLoader(manager);
    l.setMeshoptDecoder(MeshoptDecoder);
    obj = (await l.parseAsync(buf, '')).scene;
  }
  onProgress(1);
  return rigCar(obj, cfg);
}

function rigCar(obj, cfg) {
  const lib = makeLib();
  const refs = {
    _cache: {},
    paintPrimary: paintMaterial('paintPrimary'),
    paintSecondary: paintMaterial('paintSecondary'),
    rim: new THREE.MeshStandardMaterial({ name: 'rim', color: 0xbbbbbb, metalness: 1, roughness: 0.18 }),
    brake: lib.brake.clone(),
    headlight: lib.headlight.clone(),
    headlightMats: [],
  };

  const holder = new THREE.Group();
  holder.add(obj);
  holder.rotation.y = cfg.rotY || 0;

  const hide = new Set(cfg.hide || []);
  const wheelSet = new Set([...cfg.wheels.spin, ...cfg.wheels.steerOnly]);
  const tireSet = new Set(cfg.wheels.tire);
  const spinSet = new Set(cfg.wheels.spin);
  const toRemove = [], wheelMeshes = [];
  obj.traverse((o) => {
    if (!o.isMesh) return;
    if (hide.has(o.name)) { toRemove.push(o); return; }
    if (cfg.loader === 'fbx') assignMaterials2021(o, lib, refs, cfg); else assignMaterials2022(o, lib, refs);
    o.castShadow = true; o.receiveShadow = true;
    if (Array.isArray(o.material) && o.geometry.groups.length > o.material.length) o.geometry = consolidateGroups(o.geometry);
    if (wheelSet.has(o.name)) wheelMeshes.push(o);
  });
  toRemove.forEach((o) => o.parent.remove(o));

  // centre the car: tyres touch y=0, origin at middle of wheelbase
  holder.updateMatrixWorld(true);
  const tireBox = new THREE.Box3();
  wheelMeshes.filter((m) => tireSet.has(m.name)).forEach((m) => tireBox.expandByObject(m, true));
  const tc = tireBox.getCenter(new THREE.Vector3());
  holder.position.set(-tc.x, -tireBox.min.y, -tc.z);
  holder.updateMatrixWorld(true);

  // split wheel meshes into the four corners
  const classify = (c) => (c.z > 0 ? 'F' : 'R') + (c.x > 0 ? 'L' : 'R');
  const parts = { FL: [], FR: [], RL: [], RR: [] };
  for (const m of wheelMeshes) {
    const split = splitMesh(m, classify);
    for (const key of Object.keys(split)) {
      let mat = m.material;
      if (tireSet.has(m.name)) mat = Array.isArray(mat) ? mat.map(() => lib.tire) : lib.tire;
      parts[key].push({ geom: split[key], mat, spin: spinSet.has(m.name), tire: tireSet.has(m.name) });
    }
    m.parent.remove(m);
    m.geometry.dispose();
  }

  const car = new THREE.Group();
  car.name = cfg.id;
  car.rotation.order = 'YXZ';
  const pivotY = 0.55;
  const bodyPivot = new THREE.Group();
  bodyPivot.position.y = pivotY;
  bodyPivot.rotation.order = 'YXZ';
  const body = new THREE.Group();
  body.position.y = -pivotY;
  body.add(holder);
  bodyPivot.add(body);
  car.add(bodyPivot);

  const wheels = {};
  for (const key of Object.keys(parts)) {
    const box = new THREE.Box3();
    parts[key].filter((p) => p.tire).forEach((p) => { p.geom.computeBoundingBox(); box.union(p.geom.boundingBox); });
    if (box.isEmpty()) parts[key].forEach((p) => { p.geom.computeBoundingBox(); box.union(p.geom.boundingBox); });
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const root = new THREE.Group(); root.position.copy(center);
    const steer = new THREE.Group(); root.add(steer);
    const spin = new THREE.Group(); steer.add(spin);
    for (const p of parts[key]) {
      p.geom.translate(-center.x, -center.y, -center.z);
      p.geom.computeBoundingSphere();
        if (Array.isArray(p.mat)) p.geom = consolidateGroups(p.geom);
      const mesh = new THREE.Mesh(p.geom, p.mat);
      mesh.castShadow = true;
      (p.spin ? spin : steer).add(mesh);
    }
    car.add(root);
    wheels[key] = { root, steer, spin, baseY: center.y, radius: size.y / 2, x: center.x, z: center.z };
  }

  car.updateMatrixWorld(true);
  const bbox = new THREE.Box3().setFromObject(body, true);
  const size = bbox.getSize(new THREE.Vector3());
  const zF = (wheels.FL.z + wheels.FR.z) / 2, zR = (wheels.RL.z + wheels.RR.z) / 2;

  const rig = {
    cfg, group: car, bodyPivot, body, wheels, refs, lib, pivotY,
    wheelbase: zF - zR, axleF: zF, axleR: zR,
    track: Math.abs(wheels.FL.x - wheels.FR.x),
    radius: (wheels.FL.radius + wheels.RL.radius) / 2,
    length: size.z, width: size.x, height: size.y,
    front: bbox.max.z, rear: bbox.min.z,
    dispose() {
      car.traverse((o) => { if (o.isMesh) o.geometry.dispose(); });
      const mats = new Set();
      car.traverse((o) => { if (o.isMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => mats.add(m)); });
      mats.forEach((m) => m.dispose());
    },
  };
  addLights(rig);
  return rig;
}

// headlight spots, underglow plane, light glow sprites
function addLights(rig) {
  const { group, front, rear, width } = rig;
  const spots = [];
  for (const side of [1, -1]) {
    const s = new THREE.SpotLight(0xfff1dd, 0, 90, 0.42, 0.55, 1.4);
    s.position.set(side * (width / 2 - 0.4), 0.72, front - 0.35);
    s.target.position.set(side * (width / 2 - 0.4), 0, front + 20);
    s.castShadow = false;
    rig.bodyPivot.add(s); rig.bodyPivot.add(s.target);
    spots.push(s);
  }
  rig.spots = spots;

  // underglow
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const cx = cv.getContext('2d');
  const gr = cx.createRadialGradient(64, 64, 4, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  cx.fillStyle = gr; cx.fillRect(0, 0, 128, 128);
  const glowTex = new THREE.CanvasTexture(cv);
  const under = new THREE.Mesh(new THREE.PlaneGeometry(rig.width * 2.2, rig.length * 1.5),
    new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, color: 0xffffff }));
  under.rotation.x = -Math.PI / 2;
  under.position.y = 0.04;
  under.visible = false;
  group.add(under);
  rig.underglow = under;

  // soft contact shadow so the car always looks planted
  const cv2 = document.createElement('canvas'); cv2.width = cv2.height = 128;
  const c2 = cv2.getContext('2d');
  const g2 = c2.createRadialGradient(64, 64, 8, 64, 64, 63);
  g2.addColorStop(0, 'rgba(0,0,0,0.8)'); g2.addColorStop(0.5, 'rgba(0,0,0,0.55)'); g2.addColorStop(1, 'rgba(0,0,0,0)');
  c2.fillStyle = g2; c2.fillRect(0, 0, 128, 128);
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(rig.width * 1.25, rig.length * 1.08),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv2), transparent: true, opacity: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -10, polygonOffsetUnits: -10 }));
  blob.rotation.x = -Math.PI / 2; blob.position.y = 0.035;
  group.add(blob);
  rig.blob = blob;

  // tail / reverse light helper positions (for fx)
  rig.rearZ = rear;
}

export function disposeRig(rig) { if (rig) rig.dispose(); }
