// ─────────────────────────────────────────────────────────────
//  Visual effects: tyre smoke / dust, skid marks, sparks
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { smokeTexture } from './textures.js';

export class Effects {
  constructor(scene, renderer) {
    this.scene = scene;
    this.renderer = renderer;
    // particles
    const N = this.N = 260;
    const g = new THREE.BufferGeometry();
    this.pos = new Float32Array(N * 3);
    this.size = new Float32Array(N);
    this.alpha = new Float32Array(N);
    this.col = new Float32Array(N * 3);
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('size', new THREE.BufferAttribute(this.size, 1));
    g.setAttribute('alpha', new THREE.BufferAttribute(this.alpha, 1));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    this.parts = Array.from({ length: N }, () => ({ life: 0, max: 1, vx: 0, vy: 0, vz: 0, s0: 1, s1: 3, a0: 0.5 }));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: smokeTexture() }, scale: { value: 400 } },
      vertexShader: `attribute float size; attribute float alpha; attribute vec3 color; varying float vA; varying vec3 vC;
        uniform float scale;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * scale / -mv.z; gl_Position = projectionMatrix * mv; vA = alpha; vC = color; }`,
      fragmentShader: `uniform sampler2D map; varying float vA; varying vec3 vC;
        void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vC, t.a * vA * 3.0); }`,
      transparent: true, depthWrite: false,
    });
    this.points = new THREE.Points(g, this.mat);
    this.points.frustumCulled = false;
    scene.add(this.points);
    this.next = 0;

    // skid marks
    const S = this.S = 900;
    const sg = new THREE.BufferGeometry();
    this.skPos = new Float32Array(S * 6 * 3);
    this.skA = new Float32Array(S * 6);
    sg.setAttribute('position', new THREE.BufferAttribute(this.skPos, 3));
    sg.setAttribute('a', new THREE.BufferAttribute(this.skA, 1));
    this.skMat = new THREE.ShaderMaterial({
      vertexShader: 'attribute float a; varying float vA; void main(){ vA=a; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);} ',
      fragmentShader: 'varying float vA; void main(){ gl_FragColor = vec4(0.03,0.03,0.03, vA*0.55); }',
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8,
    });
    this.skids = new THREE.Mesh(sg, this.skMat);
    this.skids.frustumCulled = false;
    scene.add(this.skids);
    this.skIdx = 0;
    this.lastMark = {};
    this.tmp = new THREE.Vector3();
  }

  setPixelRatio(pr, height) { this.mat.uniforms.scale.value = height * 0.5 * pr; }

  emit(x, y, z, { vx = 0, vy = 1, vz = 0, life = 1.6, s0 = 0.8, s1 = 4.5, a0 = 0.35, color = [0.85, 0.85, 0.85] } = {}) {
    const i = this.next; this.next = (this.next + 1) % this.N;
    const p = this.parts[i];
    p.life = life; p.max = life; p.vx = vx; p.vy = vy; p.vz = vz; p.s0 = s0; p.s1 = s1; p.a0 = a0;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
    this.col[i * 3] = color[0]; this.col[i * 3 + 1] = color[1]; this.col[i * 3 + 2] = color[2];
  }

  mark(key, p, on, width = 0.26) {
    const last = this.lastMark[key];
    if (!on) { this.lastMark[key] = null; return; }
    if (!last) { this.lastMark[key] = p.clone(); return; }
    const dx = p.x - last.x, dz = p.z - last.z, d = Math.hypot(dx, dz);
    if (d < 0.5) return;
    if (d > 5) { this.lastMark[key] = p.clone(); return; }
    const nx = -dz / d * width / 2, nz = dx / d * width / 2;
    const i = this.skIdx; this.skIdx = (this.skIdx + 1) % this.S;
    const y0 = last.y + 0.02, y1 = p.y + 0.02;
    const v = [last.x - nx, y0, last.z - nz, last.x + nx, y0, last.z + nz, p.x + nx, y1, p.z + nz,
      last.x - nx, y0, last.z - nz, p.x + nx, y1, p.z + nz, p.x - nx, y1, p.z - nz];
    this.skPos.set(v, i * 18);
    for (let k = 0; k < 6; k++) this.skA[i * 6 + k] = 1;
    this.skids.geometry.attributes.position.needsUpdate = true;
    this.skids.geometry.attributes.a.needsUpdate = true;
    last.copy(p);
  }

  update(dt, vehicle) {
    // particles
    for (let i = 0; i < this.N; i++) {
      const p = this.parts[i];
      if (p.life <= 0) { this.alpha[i] = 0; continue; }
      p.life -= dt;
      const t = 1 - p.life / p.max;
      this.pos[i * 3] += p.vx * dt; this.pos[i * 3 + 1] += p.vy * dt; this.pos[i * 3 + 2] += p.vz * dt;
      p.vx *= 0.97; p.vz *= 0.97; p.vy *= 0.98;
      this.size[i] = p.s0 + (p.s1 - p.s0) * t;
      this.alpha[i] = p.a0 * (1 - t) * Math.min(1, t * 8);
    }
    const ga = this.points.geometry.attributes;
    ga.position.needsUpdate = ga.size.needsUpdate = ga.alpha.needsUpdate = ga.color.needsUpdate = true;
    // slowly fade skid marks
    if ((this._fadeT = (this._fadeT || 0) + dt) > 0.5) {
      this._fadeT = 0;
      let changed = false;
      for (let i = 0; i < this.skA.length; i++) if (this.skA[i] > 0) { this.skA[i] = Math.max(0, this.skA[i] - 0.004); changed = true; }
      if (changed) this.skids.geometry.attributes.a.needsUpdate = true;
    }

    if (!vehicle || !vehicle.rig) return;
    const v = vehicle;
    const sp = v.speed;
    const slip = v.slipAmount;
    const surf = v.surface;
    const w = this.tmp;
    for (const key of ['RL', 'RR', 'FL', 'FR']) {
      v.wheelWorld(key, w);
      const rear = key[0] === 'R';
      const skidOn = !v.airborne && (surf === 'road' || surf === 'pavement') && ((rear && slip > 0.25) || (v.brakeIn > 0.85 && sp > 12 && rear));
      this.mark(key, w, skidOn && (rear || slip > 0.6));
      if (v.airborne) continue;
      if ((surf === 'road' || surf === 'pavement') && rear && slip > 0.35 && Math.random() < slip * 0.6) {
        this.emit(w.x, w.y + 0.25, w.z, { vx: (Math.random() - 0.5) * 2 - v.vel.x * 0.1, vy: 0.8 + Math.random(), vz: (Math.random() - 0.5) * 2 - v.vel.z * 0.1, life: 1.4 + Math.random() * 0.6, s0: 0.7, s1: 3.6, a0: 0.09 + slip * 0.12, color: [0.55, 0.55, 0.57] });
      }
      if ((surf === 'grass' || surf === 'sand') && sp > 6 && Math.random() < Math.min(0.7, sp / 35)) {
        const c = surf === 'sand' ? [0.78, 0.7, 0.52] : [0.55, 0.47, 0.35];
        this.emit(w.x, w.y + 0.2, w.z, { vx: -v.vel.x * 0.15 + (Math.random() - 0.5), vy: 0.6 + Math.random() * 0.8, vz: -v.vel.z * 0.15 + (Math.random() - 0.5), life: 1.4, s0: 0.8, s1: 4, a0: 0.16, color: c });
      }
      if (surf === 'water' && sp > 2 && Math.random() < 0.8) {
        this.emit(w.x, w.y + 0.3, w.z, { vx: (Math.random() - 0.5) * 3, vy: 2 + Math.random() * 2, vz: (Math.random() - 0.5) * 3, life: 0.9, s0: 0.5, s1: 2.5, a0: 0.35, color: [0.85, 0.92, 1] });
      }
    }
  }

  burst(x, y, z, n = 10, color = [0.7, 0.7, 0.7]) {
    for (let i = 0; i < n; i++) this.emit(x, y, z, { vx: (Math.random() - 0.5) * 5, vy: Math.random() * 2.5, vz: (Math.random() - 0.5) * 5, life: 1 + Math.random(), s0: 0.6, s1: 3, a0: 0.3, color });
  }
}
