// ─────────────────────────────────────────────────────────────
//  Camera rig — Roblox-style follow/orbit camera:
//    hold RIGHT mouse + drag  → orbit around the car (cursor locks)
//    mouse wheel              → zoom in / out
//    camera keeps your angle; it only drifts back behind the car
//    while you're driving and haven't touched the mouse for a bit.
//  Other modes: bonnet, driver seat (RMB = look around), cinematic.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';

export const CAM_MODES = ['chase', 'hood', 'cockpit', 'cinematic'];
export const CAM_NAMES = { chase: 'Follow', hood: 'Bonnet', cockpit: 'Driver seat', cinematic: 'Cinematic' };

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export class CameraRig {
  constructor(camera) {
    this.cam = camera;
    this.mode = 'chase';
    this.followYaw = 0;          // smoothed car heading
    this.yawOff = 0;             // user orbit offset (relative to car)
    this.pitch = 0.2;            // elevation angle
    this.dist = 8.5; this.distS = 8.5;
    this.idle = 99;
    this.lookYaw = 0; this.lookPitch = 0; // cockpit free-look
    this.shake = 0;
    this.pos = new THREE.Vector3(0, 5, -10);
    this.target = new THREE.Vector3();
    this.showAngle = 0.6; this.showSide = 0;
    this.cine = { t: 0, pos: new THREE.Vector3() };
    this.baseFov = 62;
    this._v = new THREE.Vector3(); this._q = new THREE.Quaternion(); this._d = new THREE.Vector3();
  }

  next() {
    const i = CAM_MODES.indexOf(this.mode);
    this.mode = CAM_MODES[(i + 1) % CAM_MODES.length];
    this.cine.t = 0; this.lookYaw = 0; this.lookPitch = 0;
    return this.mode;
  }
  snapBehind(yaw) { this.followYaw = yaw; this.yawOff = 0; }
  addShake(s) { this.shake = Math.min(1.2, this.shake + s); }

  /** distance along the ray target→pos before hitting a building (0..1) */
  rayBuildings(world, a, b) {
    let tMin = 1;
    const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    for (const bl of world.buildings) {
      // quick reject
      if (Math.max(a.x, b.x) < bl.x0 - 0.5 || Math.min(a.x, b.x) > bl.x1 + 0.5 || Math.max(a.z, b.z) < bl.z0 - 0.5 || Math.min(a.z, b.z) > bl.z1 + 0.5) continue;
      let t0 = 0, t1 = tMin, ok = true;
      for (const [o, d, lo, hi] of [[a.x, dx, bl.x0 - 0.4, bl.x1 + 0.4], [a.y, dy, 0, bl.h + 0.4], [a.z, dz, bl.z0 - 0.4, bl.z1 + 0.4]]) {
        if (Math.abs(d) < 1e-6) { if (o < lo || o > hi) { ok = false; break; } continue; }
        let ta = (lo - o) / d, tb = (hi - o) / d;
        if (ta > tb) [ta, tb] = [tb, ta];
        t0 = Math.max(t0, ta); t1 = Math.min(t1, tb);
        if (t0 > t1) { ok = false; break; }
      }
      if (ok && t0 < tMin) tMin = t0;
    }
    return tMin;
  }

  update(dt, v, world, mouse, showroom = false) {
    const cam = this.cam;
    if (!v || !v.rig) return;
    const rig = v.rig;
    // interpolated pose (between physics steps), so the camera glides instead of stepping at 60 Hz
    const p = v.rpos || v.pos, yaw = v.ryaw ?? v.yaw, y = v.rpos ? v.rpos.y : v.y;
    const rdx = mouse ? mouse.dx : 0, rdy = mouse ? mouse.dy : 0;
    const dragging = !!(rdx || rdy);
    if (dragging) this.idle = 0; else this.idle += dt;
    if (mouse && mouse.wheel) this.dist = clamp(this.dist * (1 + mouse.wheel * 0.12), 3.4, 32);
    this.distS = lerp(this.distS, this.dist, 1 - Math.exp(-dt * 10));

    let fov = this.baseFov, near = 0.1;

    if (showroom) {
      this.showAngle += dt * 0.1 - rdx * 0.005;
      this.pitch = clamp(this.pitch + rdy * 0.003, -0.05, 0.9);
      const d = 8.6 * clamp(this.distS / 8.5, 0.6, 2), a = yaw + this.showAngle;
      const ph = 0.1 + this.pitch * 0.5;
      this.pos.set(p.x + Math.sin(a) * d * Math.cos(ph), y + 1.0 + Math.sin(ph) * d, p.z + Math.cos(a) * d * Math.cos(ph));
      this.target.set(p.x, y + 0.75, p.z);
      const rx = Math.cos(a), rz = -Math.sin(a);
      this.target.x += rx * this.showSide * 2.6; this.target.z += rz * this.showSide * 2.6;
      cam.position.copy(this.pos);
      cam.lookAt(this.target);
      fov = 45;
    } else if (this.mode === 'chase') {
      // orbit input
      this.yawOff = wrap(this.yawOff - rdx * 0.0045);
      this.pitch = clamp(this.pitch + rdy * 0.0035, -0.3, 1.35);
      // follow the car's heading with a little lag (feels weighty, never snaps)
      this.followYaw += wrap(yaw - this.followYaw) * (1 - Math.exp(-dt * 8));
      // drift back behind the car when driving and not touching the mouse
      if (this.idle > 2.2 && v.speed > 6) {
        const k = 1 - Math.exp(-dt * 0.8);
        this.yawOff = wrap(this.yawOff) * (1 - k);
        this.pitch = lerp(this.pitch, 0.2, k);
      }
      const camYaw = this.followYaw + this.yawOff;
      this.target.set(p.x, y + 1.3, p.z);
      const d = this.distS, cp = Math.cos(this.pitch), sp = Math.sin(this.pitch);
      const want = this._v.set(p.x - Math.sin(camYaw) * d * cp, y + 1.3 + sp * d, p.z - Math.cos(camYaw) * d * cp);
      // keep the camera out of buildings and the ground
      const t = this.rayBuildings(world, this.target, want);
      if (t < 1) want.lerpVectors(this.target, want, Math.max(0.08, t - 0.04));
      const gy = world.heightAt(want.x, want.z) + 0.45;
      if (want.y < gy) want.y = gy;
      cam.position.copy(want);
      cam.lookAt(this.target);
      fov = this.baseFov + Math.min(16, v.speed * 0.2);
    } else if (this.mode === 'hood' || this.mode === 'cockpit') {
      this.lookYaw = clamp(this.lookYaw - rdx * 0.004, -2.6, 2.6);
      this.lookPitch = clamp(this.lookPitch - rdy * 0.003, -0.6, 0.6);
      if (this.idle > 1.5) { this.lookYaw *= Math.exp(-dt * 3); this.lookPitch *= Math.exp(-dt * 3); }
      const seat = this.mode === 'cockpit' ? rig.cfg.seat : { x: 0, y: 1.38, z: rig.front * 0.35 };
      this._v.set(seat.x, seat.y, seat.z);
      rig.body.updateWorldMatrix(true, false);
      rig.body.localToWorld(this._v);
      cam.position.copy(this._v);
      rig.body.getWorldQuaternion(this._q);
      const f = this._d.set(Math.sin(this.lookYaw) * Math.cos(this.lookPitch), Math.sin(this.lookPitch) - 0.04, Math.cos(this.lookYaw) * Math.cos(this.lookPitch)).applyQuaternion(this._q);
      this.target.copy(cam.position).addScaledVector(f, 10);
      cam.lookAt(this.target);
      fov = (this.mode === 'cockpit' ? 70 : 66) + Math.min(10, v.speed * 0.12);
      near = 0.05;
    } else if (this.mode === 'cinematic') {
      this.cine.t -= dt;
      if (this.cine.t <= 0 || this.cine.pos.distanceTo(p) > 90) {
        this.cine.t = 6 + Math.random() * 3;
        const ahead = 25 + v.speed * 2.2;
        const side = (Math.random() < 0.5 ? -1 : 1) * (6 + Math.random() * 10);
        const fx = Math.sin(yaw), fz = Math.cos(yaw);
        const x = p.x + fx * ahead + fz * side, z = p.z + fz * ahead - fx * side;
        this.cine.pos.set(x, world.heightAt(x, z) + 0.8 + Math.random() * 3, z);
      }
      cam.position.copy(this.cine.pos);
      this.target.set(p.x, y + 0.8, p.z);
      cam.lookAt(this.target);
      fov = Math.max(22, 55 - this.cine.pos.distanceTo(p) * 0.35);
    }
    if (this.shake > 0) {
      cam.position.x += (Math.random() - 0.5) * this.shake * 0.25;
      cam.position.y += (Math.random() - 0.5) * this.shake * 0.25;
      this.shake = Math.max(0, this.shake - dt * 2.5);
    }
    if (Math.abs(cam.fov - fov) > 0.05 || cam.near !== near) {
      cam.fov = lerp(cam.fov, fov, 1 - Math.exp(-dt * 4)); cam.near = near; cam.updateProjectionMatrix();
    }
  }
}
