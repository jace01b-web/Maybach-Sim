// ─────────────────────────────────────────────────────────────
//  Vehicle physics: bicycle model with tyre slip, weight transfer,
//  9-speed automatic, AWD, ESP, suspension animation, collisions.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';

const G = 9.81;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };

/** E-Active Body Control patterns. The first is the real car's "Free Driving Assist" rocking motion. */
export const BOUNCE_PATTERNS = ['Free Driving Assist', 'Front / back', 'Side to side', 'Wave'];
// Measured from footage of a Mercedes-Maybach GLS 600: smooth sine-shaped heave at ~1.5 Hz,
// about ±5 cm, with all four corners moving together. The body rises first, then sinks.
const BOUNCE_HZ = 1.5, BOUNCE_HEAVE = 0.05;

// ── handling tune (arcade) ──
// Full lock asks for this much yaw (rad/s), falling off gently with speed, so the car turns quickly at ANY speed:
// ~1.7 rad/s at 30 km/h, ~1.45 at 80, ~1.25 at 120, ~1.0 at 200 (a 90° bend at 120 km/h takes about 1.4 s).
const TURN_CAP = 1.95, TURN_FALL = 0.016;
// Shift-drift: target slip angle (rad) at full steering, and how hard the tyres pull the car's path round while sliding
const DRIFT_ANGLE = 0.62, DRIFT_GRIP_ON = 1.25, DRIFT_GRIP_OFF = 2.6;
const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));

function pacejka(slip) {
  // normalised lateral force (peak ≈ 1 at ~8°, falls to ~0.8 when sliding)
  return Math.sin(1.4 * Math.atan(12 * slip));
}

export const DRIVE_MODES = {
  // steerHz: how quickly the wheel follows your input (natural frequency of the steering spring, rad/s)
  comfort: { name: 'Comfort', esp: true, upRpm: 0.72, downRpm: 1500, throttleCurve: 1.5, steerHz: 23, roll: 1.0, freq: 1.0, zeta: 0.27 },
  sport: { name: 'Sport', esp: true, upRpm: 0.93, downRpm: 2700, throttleCurve: 1.0, steerHz: 26, roll: 0.8, freq: 1.4, zeta: 0.4 },
  sportplus: { name: 'Sport+ (ESP off)', esp: false, upRpm: 0.97, downRpm: 3300, throttleCurve: 0.85, steerHz: 29, roll: 0.75, freq: 1.7, zeta: 0.5 },
};

export class Vehicle {
  constructor() {
    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.yaw = 0; this.yawRate = 0;
    this.y = 0; this.vy = 0; this.airborne = false;
    this.steer = 0; this.steerRear = 0; this.steerInput = 0; this.steerVel = 0; this._steerTarget = 0;
    this.gear = 1; this.shiftTimer = 0; this.manual = false;
    this.rpm = 700; this.rpmShown = 700;
    this.throttle = 0; this.brakeIn = 0;
    this.axFilt = 0; this.ayFilt = 0;
    this.pitchT = 0; this.rollT = 0;        // terrain tilt
    this.pitchD = 0; this.rollD = 0; this.pitchV = 0; this.rollV = 0; // body dynamics
    this.heave = 0; this.heaveV = 0; this.res = [0, 0, 0, 0]; this.resPrev = null;
    this.bounceT = 0; this.bouncePhase = 0; this.lift = 0; this.liftS = 0; this.bumpKick = 0;
    this.bounceMode = false; this.bouncePattern = 0; this.bounceClock = 0; this.bounceAmp = 0; this.bounceRamp = 0;
    this.actH = 0; this.actP = 0; this.actR = 0;       // active-suspension body offsets (heave m, pitch rad, roll rad)
    this.prev = { x: 0, z: 0, y: 0, yaw: 0 };           // state before the last physics step (for smooth rendering)
    this.rpos = new THREE.Vector3(); this.ryaw = 0;     // interpolated pose used by the camera
    this.spinF = 0; this.spinR = 0;
    this.slipAmount = 0; this.wheelspin = 0; this.lateralSlip = 0;
    this.driftIn = false; this.driftK = 0; this.drifting = false; this.driftAngle = 0; this._pathRate = 0; this._pathTh = null;
    this.surface = 'road'; this.grip = 1;
    this.engineOn = true;
    this.fuel = 76;
    this.mode = 'comfort';
    this.mods = { torque: 1, grip: 1, brakes: 1, roll: 1, tank: 0 };
    this.impacts = [];
    this.headlights = false; this.braking = false; this.reversing = false;
    this.odometer = 0; this.tripDist = 0;
    this.inWater = false;
    this._g = { h: 0, nx: 0, ny: 1, nz: 0, grip: 1, surface: 'road', water: false };
    this._fwd = new THREE.Vector3(); this._left = new THREE.Vector3();
  }

  setRig(rig, cfg) {
    this.rig = rig; this.cfg = cfg; this.s = cfg.stats;
    this.L = rig.wheelbase;
    this.a = this.L * (1 - this.s.frontShare);   // CG → front axle
    this.b = this.L * this.s.frontShare;         // CG → rear axle
    this.axleMid = (rig.axleF + rig.axleR) / 2;
    this.R = rig.radius || 0.37;
    this.m = this.s.mass;
    this.Iz = this.m * (this.L * this.L + rig.width * rig.width) / 12 * 1.15;
    this.circles = [-1, 0, 1].map((k) => ({ off: k * (rig.length / 2 - rig.width / 2 + 0.1), r: rig.width / 2 }));
  }

  get speed() { return Math.hypot(this.vel.x, this.vel.z); }
  get kmh() { return this.speed * 3.6; }
  get forwardSpeed() { return this.vel.x * Math.sin(this.yaw) + this.vel.z * Math.cos(this.yaw); }
  get tankSize() { return this.s.tank + this.mods.tank; }

  reset(x, z, yaw, world) {
    this.pos.set(x, 0, z);
    this.vel.set(0, 0, 0);
    this.yaw = yaw; this.yawRate = 0; this.steer = 0; this.steerRear = 0; this.steerVel = 0; this._steerTarget = 0;
    this.gear = 1; this.vy = 0; this.airborne = false; this.throttle = 0; this.steerInput = 0; this.rpm = this.s ? this.s.idle : 700;
    this.axFilt = this.ayFilt = 0; this._prevTarget = undefined;
    this.driftK = 0; this.drifting = false; this.driftAngle = 0; this._pathRate = 0; this._pathTh = null;
    this.pitchD = this.rollD = this.pitchV = this.rollV = 0;
    this.heave = this.heaveV = 0; this.resPrev = null; this.bounceT = 0; this.impactT = 0; this.airT = 0;
    this._g.nx = 0; this._g.ny = 1; this._g.nz = 0;
    if (world) { this.y = world.heightAt(x, z); }
    this.prev.x = x; this.prev.z = z; this.prev.y = this.y; this.prev.yaw = yaw;
    this.rpos.set(x, this.y, z); this.ryaw = yaw;
  }

  torqueAt(rpm) {
    const pts = [[0, 0.5], [800, 0.55], [1800, 1], [4300, 1], [5400, 0.93], [6200, 0.78], [7000, 0.6]];
    for (let i = 1; i < pts.length; i++) {
      if (rpm <= pts[i][0]) {
        const t = (rpm - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]);
        return lerp(pts[i - 1][1], pts[i][1], t) * this.s.peakTorque;
      }
    }
    return 0.6 * this.s.peakTorque;
  }

  ratio() { return this.gear === -1 ? this.s.reverse : this.s.gears[this.gear - 1]; }

  update(dt, inp, world, colliders) {
    if (!this.rig) return;
    const mode = DRIVE_MODES[this.mode];
    this.prev.x = this.pos.x; this.prev.z = this.pos.z; this.prev.y = this.y; this.prev.yaw = this.yaw;
    // steering input is smoothed inside step() by a critically damped spring
    this._steerTarget = clamp(inp.steer || 0, -1, 1);

    // gear / direction logic (arcade style: brake → reverse when stopped)
    const vxNow = this.forwardSpeed;
    let throttle = 0, brake = 0;
    if (this.gear === -1) {
      if (inp.brake > 0.05) throttle = inp.brake;
      if (inp.throttle > 0.05) { if (vxNow < -0.6) brake = inp.throttle; else this.gear = 1; }
    } else {
      if (inp.throttle > 0.05) throttle = inp.throttle;
      if (inp.brake > 0.05) { if (vxNow > 0.6) brake = inp.brake; else { this.gear = -1; throttle = inp.brake; } }
    }
    if (inp.shiftUp && this.manual && this.gear >= 1 && this.gear < 9) { this.gear++; this.shiftTimer = 0.25; }
    if (inp.shiftDown && this.manual && this.gear > 1) { this.gear--; this.shiftTimer = 0.25; }
    throttle = Math.pow(throttle, mode.throttleCurve);
    if (this.fuel <= 0 || !this.engineOn) throttle = 0;
    this.throttle = lerp(this.throttle, throttle, 1 - Math.exp(-dt * 10));
    this.brakeIn = brake;
    this.handbrake = !!inp.handbrake;
    this.driftIn = !!inp.drift;
    this.braking = brake > 0.05 || this.handbrake;
    this.reversing = this.gear === -1;

    const steps = 3, h = dt / steps;
    this.impacts.length = 0;
    for (let i = 0; i < steps; i++) this.step(h, world, colliders, mode);

    this.autoShift(dt, mode);
    this.fuelUse(dt);
    this.updateVertical(dt, world);
    this.updateVisuals(dt, mode);
  }

  step(h, world, colliders, mode) {
    const s = this.s, m = this.m, a = this.a, b = this.b, L = this.L;
    const fwd = this._fwd.set(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    const left = this._left.set(fwd.z, 0, -fwd.x);
    let vx = this.vel.x * fwd.x + this.vel.z * fwd.z;
    let vy = this.vel.x * left.x + this.vel.z * left.z;
    const speed = Math.hypot(vx, vy);
    let r = this.yawRate;

    // ground
    const gnd = world.getGround(this.pos.x, this.pos.z, this._g);
    this.surface = gnd.surface; this.grip = gnd.grip; this.inWater = gnd.water;
    const mu = s.mu * gnd.grip * this.mods.grip;

    // ── steering wheel: critically damped spring toward your input ──
    // smooth S-shaped turn-in with no jerk or overshoot, and it centres a little quicker than it turns in
    const sT = this._steerTarget, sNow = this.steerInput;
    const centring = Math.abs(sT) < Math.abs(sNow) - 0.01 || (sT !== 0 && Math.sign(sT) !== Math.sign(sNow) && Math.abs(sNow) > 0.02);
    const wn = mode.steerHz * (centring ? 1.25 : 1) / (1 + speed * 0.008);
    this.steerVel += (wn * wn * (sT - sNow) - 2 * wn * this.steerVel) * h;
    this.steerInput = sNow + this.steerVel * h;
    if (Math.abs(this.steerInput) >= 1) { this.steerInput = Math.sign(this.steerInput); this.steerVel = 0; }

    // ── steering geometry ──
    const avs = Math.abs(vx);
    // rear-axle steering, like the real S-Class: the rear wheels turn up to ~10° the OPPOSITE way below
    // ~55 km/h (much tighter turns), and a few degrees the SAME way at motorway speed (calmer lane changes)
    const kRear = -0.29 * (1 - smoothstep(7, 16, avs)) + 0.07 * smoothstep(18, 32, avs);
    const assist = 1 + 0.22 * Math.exp(-avs / 9);                      // extra turn-in at city speeds
    const yawFac = (1 - kRear) * assist;
    // Steering asks for a yaw RATE: the geometric limit at parking speeds, and an arcade cap above that
    // (much higher than real tyres allow), so turning stays quick at motorway speed. Grass etc. lowers the cap.
    const geoMax = s.steerMax * (this.mods.steer || 1) / (1 + avs * 0.012);
    const gripK = clamp(gnd.grip * this.mods.grip, 0.45, 1.25);
    const rCap = TURN_CAP / (1 + avs * TURN_FALL) * (0.5 + 0.5 * gripK);
    const rGeo = avs * Math.tan(geoMax) * yawFac / L;
    const rFull = Math.min(rGeo, rCap);
    // front wheel angle that matches that yaw rate (what you see the wheels do)
    this.steer = this.steerInput * Math.min(geoMax, Math.atan(rFull * L / (Math.max(avs, 0.05) * yawFac)));
    this.steerRear = this.steer * kRear;

    // engine
    const ratio = this.ratio() * s.final;
    const wheelRpm = Math.abs(vx) / this.R * 60 / (2 * Math.PI);
    let rpm = wheelRpm * ratio;
    const stall = 2200 + this.throttle * 800;
    if (rpm < stall) rpm = lerp(Math.max(rpm, s.idle), Math.max(rpm, s.idle + this.throttle * (stall - s.idle)), 1);
    const onRev = rpm > s.redline;
    if (this.fuel <= 0 || !this.engineOn) rpm = Math.max(0, rpm * 0.98);
    this.rpm = clamp(rpm, 0, s.redline + 200);
    let thr = this.throttle * (onRev ? 0.1 : 1) * (this.shiftTimer > 0 ? 0.35 : 1);
    const topSpeed = (s.topSpeed + (this.mods.torque - 1) * 120) / 3.6;
    if (this.gear > 0 && vx > topSpeed) thr = 0;
    if (this.gear === -1 && vx < -8) thr = 0;
    let tq = this.torqueAt(this.rpm) * this.mods.torque * thr;
    const conv = wheelRpm * ratio < stall ? 1 + 0.6 * (1 - (wheelRpm * ratio) / stall) : 1;
    let Fdrive = tq * ratio * conv * 0.88 / this.R * (this.gear === -1 ? -1 : 1);

    // weight transfer (using filtered longitudinal accel)
    const hcg = s.cgHeight;
    let FzF = m * G * b / L - m * this.axFilt * hcg / L;
    FzF = clamp(FzF, m * G * 0.2, m * G * 0.8);
    const FzR = m * G - FzF;

    // traction limit (AWD split)
    const maxTraction = mu * m * G * 0.68;
    this.wheelspin = 0;
    if (Math.abs(Fdrive) > maxTraction) {
      this.wheelspin = (Math.abs(Fdrive) - maxTraction) / maxTraction;
      Fdrive = Math.sign(Fdrive) * maxTraction * (mode.esp ? 1 : 0.92);
    }
    const FdF = Fdrive * s.awdFront, FdR = Fdrive * (1 - s.awdFront);

    // braking
    let FbF = 0, FbR = 0;
    if (this.brakeIn > 0 && Math.abs(vx) > 0.05) {
      const Fb = this.brakeIn * m * G * 1.05 * this.mods.brakes;
      FbF = Math.min(Fb * 0.62, mu * FzF) * Math.sign(vx);
      FbR = Math.min(Fb * 0.38, mu * FzR) * Math.sign(vx);
    }
    if (this.handbrake && Math.abs(vx) > 0.05) FbR = mu * FzR * (Math.abs(vx) < 6 ? 0.8 : 0.16) * Math.sign(vx);
    // engine braking / rolling resistance when coasting
    const coast = (thr < 0.02 && this.gear > 0 ? 260 + 4 * Math.abs(vx) : 0) * Math.sign(vx);

    // ── longitudinal ──
    const drag = 0.5 * 1.2 * s.dragArea;
    let Fx = (this.airborne ? 0 : Fdrive - FbF - FbR - coast) - drag * vx * speed - 14 * vx;
    if (gnd.water) Fx -= vx * m * 0.9;
    const ax = Fx / m;
    const gAlong = G * gnd.ny * (gnd.nx * fwd.x + gnd.nz * fwd.z);   // slope pulls you along the heading
    const gSide = G * gnd.ny * (gnd.nx * left.x + gnd.nz * left.z);
    vx += (ax + gAlong) * h;

    // ── steering: the car goes where it's pointed ──
    const avx = Math.abs(vx);
    const rDes = (vx >= 0 ? 1 : -1) * this.steerInput * rFull;
    const hitK = (this.impactT || 0) > 0 ? Math.min(1, this.impactT) : 0; // 0..1 right after a crash
    let rT = rDes;
    const hbDrift = this.handbrake && avx > 4;
    if (hbDrift) {
      // handbrake swings the tail out; the further it's already swung, the less extra rotation (holdable drift)
      const swing = Math.abs(Math.atan2(vy, avx));
      rT = clamp(rDes * 1.4 + Math.sign(rDes || 0) * 0.2, -1.3, 1.3) * Math.max(0.15, 1 - swing / 0.9);
    }
    // ── Shift drift: the tail swings out to a slip angle set by your steering, and you hold it with the
    //    throttle; countersteer to swing it back, release Shift to regain grip smoothly ──
    const wantDrift = this.driftIn && avx > 6 && !this.airborne && this.gear !== -1;
    this.driftK = clamp(this.driftK + (wantDrift ? h / 0.12 : -h / 0.45), 0, 1);
    const dK = smoothstep(0, 1, this.driftK);
    const beta = Math.atan2(vy, Math.max(avx, 0.5));                    // + = the car is moving to the LEFT of where it points
    if (dK > 0) {
      const betaT = -this.steerInput * DRIFT_ANGLE * (0.7 + 0.3 * this.throttle);
      const rDrift = this._pathRate + 5.5 * (beta - betaT);              // follow the path, plus swing toward the target angle
      rT = lerp(rT, clamp(rDrift, -2.8, 2.8), dK);
    }
    if (!this.airborne) {
      const tau = (0.045 + avx * 0.0004) * (1 + hitK * 5);             // yaw response time (s): snappy (slow right after a crash)
      r += (rT - r) * (1 - Math.exp(-h / tau));
    }
    // lateral velocity relaxes toward "no sideways slip at the pivot point"; counter-steering rear wheels
    // move that pivot forward from the rear axle, so the tail swings round tighter
    const x0 = L * (-kRear) / (1 - kRear);
    const vyT = r * (L / 2 - x0);
    let gripRate = this.airborne ? 0 : (hbDrift ? 1.8 : mode.esp ? 11 : 6.5) * Math.min(1, gnd.grip + 0.15);
    // while drifting the tyres only slowly pull the path round (more throttle = more slide)
    gripRate = lerp(gripRate, lerp(DRIFT_GRIP_OFF, DRIFT_GRIP_ON, this.throttle) * Math.min(1, gnd.grip + 0.2), dK);
    gripRate *= 1 - hitK * 0.6;
    this.impactT = Math.max(0, (this.impactT || 0) - h);
    const sp0 = Math.hypot(vx, vy);
    vy += (vyT - vy) * (1 - Math.exp(-h * gripRate)) + gSide * h;
    if (dK > 0 && sp0 > 1) {
      // a drift swings the velocity round instead of scrubbing it all off (keeps the slide going)
      const sp1 = Math.hypot(vx, vy), keep = lerp(sp1, sp0 * (1 - h * (0.05 + 0.22 * Math.abs(beta))), dK) / Math.max(sp1, 1e-3);
      vx *= keep; vy *= keep;
    }
    this.driftAngle = Math.abs(beta);
    this.drifting = dK > 0.4 && Math.abs(beta) > 0.18 && avx > 5;
    if (gnd.water) vy *= Math.exp(-h * 3);

    // stopping logic (prevent brake oscillation, hold still when stopped)
    const spdNow = Math.hypot(vx, vy);
    if ((this.brakeIn > 0 || this.handbrake) && spdNow < 0.35 && thr < 0.05) { vx = 0; vy *= 0.5; r *= 0.5; }
    if (thr < 0.02 && this.brakeIn === 0 && spdNow < 0.12 && !this.airborne) { vx = 0; vy *= 0.8; }
    this.vel.x = vx * fwd.x + vy * left.x;
    this.vel.z = vx * fwd.z + vy * left.z;

    this.yawRate = r;
    this.yaw += r * h;
    // how fast the direction of travel is turning (used to hold a drift)
    if (Math.hypot(this.vel.x, this.vel.z) > 2) {
      const th = Math.atan2(this.vel.x, this.vel.z);
      if (this._pathTh !== null) this._pathRate = lerp(this._pathRate, wrapA(th - this._pathTh) / h, 1 - Math.exp(-h * 25));
      this._pathTh = th;
    } else { this._pathTh = null; this._pathRate = 0; }
    this.pos.x += this.vel.x * h;
    this.pos.z += this.vel.z * h;
    const d = Math.hypot(this.vel.x, this.vel.z) * h;
    this.odometer += d; this.tripDist += d;

    this.axFilt = lerp(this.axFilt, ax, 1 - Math.exp(-h * 6));
    this.ayFilt = lerp(this.ayFilt, vx * r, 1 - Math.exp(-h * 6));
    const slide = Math.abs(vy - vyT) / Math.max(spdNow, 2);          // sideways slide angle (rad-ish)
    this.lateralSlip = slide * (spdNow > 3 ? 1 : 0);
    const spin = mode.esp ? 0 : this.wheelspin * 0.5;                // traction control hides wheelspin in Comfort/Sport
    this.slipAmount = clamp((slide - 0.1) * 3.5 + spin, 0, 1) * (this.airborne || spdNow < 3 ? 0 : 1);

    // collisions
    this.collide(colliders);
  }

  collide(colliders) {
    if (!colliders) return;
    const fwdx = Math.sin(this.yaw), fwdz = Math.cos(this.yaw);
    const m = this.m, invM = 1 / m, invI = 1 / this.Iz;
    for (const c of this.circles) {
      const cx = this.pos.x + fwdx * (c.off + this.axleMid), cz = this.pos.z + fwdz * (c.off + this.axleMid);
      const hits = colliders.query(cx, cz, c.r, this.y);
      for (const hit of hits) {
        const nx = hit.nx, nz = hit.nz;
        // push out of the object (no energy added)
        this.pos.x += nx * hit.pen; this.pos.z += nz * hit.pen;
        // contact point, lever arm and the contact point's velocity (v + ω × r)
        const rx = cx - nx * c.r - this.pos.x, rz = cz - nz * c.r - this.pos.z;
        const vpx = this.vel.x + this.yawRate * rz, vpz = this.vel.z - this.yawRate * rx;
        const vn = vpx * nx + vpz * nz;
        if (vn >= 0) continue;
        const speed = -vn;
        const ref = hit.ref;
        // breakable street furniture (lamp posts) snaps off instead of stopping the car dead
        if (ref && ref.breakable && !ref.dead && speed > 5) {
          ref.dead = true;
          if (ref.onBreak) ref.onBreak(-nx, -nz, speed);
          const keep = 0.75; // lose ~25% of the closing speed through the post
          this.vel.x += nx * speed * (1 - keep); this.vel.z += nz * speed * (1 - keep);
          this.impacts.push({ speed: speed * 0.4, x: cx - nx * c.r, z: cz - nz * c.r, broke: true, dvF: -speed * 0.25, dvL: 0 });
          continue;
        }
        const e = 0.06;                                    // cars crumple — almost no bounce
        const rn = rz * nx - rx * nz;                       // (r × n)·y
        const j = (1 + e) * speed / (invM + rn * rn * invI);
        let dvx = j * nx * invM, dvz = j * nz * invM, dw = rn * j * invI;
        // scraping friction along the surface
        const tx = -nz, tz = nx, vt = vpx * tx + vpz * tz;
        const rt = rz * tx - rx * tz;
        const jtMax = 0.28 * j;
        const jt = clamp(-vt / (invM + rt * rt * invI), -jtMax, jtMax);
        dvx += jt * tx * invM; dvz += jt * tz * invM; dw += rt * jt * invI;
        this.vel.x += dvx; this.vel.z += dvz;
        this.yawRate += dw * 0.55;
        // loosen the tyres for a moment so the car can actually spin / slide after a real hit
        this.impactT = Math.max(this.impactT || 0, clamp((speed - 2) / 12, 0, 1.0));
        // body reaction, in car-local terms (forward / left)
        const dvF = dvx * fwdx + dvz * fwdz, dvL = dvx * fwdz - dvz * fwdx;
        this.impacts.push({ speed, x: cx - nx * c.r, z: cz - nz * c.r, dynamic: !!hit.dynamic, dvF, dvL });
      }
    }
  }

  autoShift(dt, mode) {
    this.shiftTimer = Math.max(0, this.shiftTimer - dt);
    if (this.manual || this.gear < 1 || this.shiftTimer > 0) return;
    const s = this.s;
    const vx = this.forwardSpeed;
    const rpmIn = (g) => Math.abs(vx) / this.R * 60 / (2 * Math.PI) * s.gears[g - 1] * s.final;
    const kick = this.throttle > 0.85;
    const upAt = s.redline * (kick ? 0.97 : mode.upRpm);
    const atTop = vx > (s.topSpeed / 3.6) * 0.97 && this.gear < 9 && rpmIn(this.gear + 1) > 2200;
    if (atTop || this.gear < 9 && rpmIn(this.gear) > upAt && this.throttle > 0.02 || (this.gear < 9 && this.throttle < 0.02 && rpmIn(this.gear) > 2600 && vx > 8)) {
      this.gear++; this.shiftTimer = 0.28;
    } else if (this.gear > 1) {
      const down = rpmIn(this.gear) < mode.downRpm || (kick && rpmIn(this.gear - 1) < s.redline * 0.86 && rpmIn(this.gear) < 4200);
      if (down && rpmIn(this.gear - 1) < s.redline * 0.95) { this.gear--; this.shiftTimer = 0.22; }
    }
  }

  fuelUse(dt) {
    if (!this.engineOn || this.fuel <= 0) return;
    const load = this.throttle * (this.rpm / this.s.redline);
    this.fuel = Math.max(0, this.fuel - (0.007 + 0.15 * load) * dt);
  }

  updateVertical(dt, world) {
    const rig = this.rig;
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
    const hAt = (lx, lz) => world.heightAt(this.pos.x + cy * lx + sy * lz, this.pos.z - sy * lx + cy * lz);
    const hw = rig.track / 2;
    const zf = rig.axleF, zr = rig.axleR;
    const hFL = hAt(hw, zf), hFR = hAt(-hw, zf), hRL = hAt(hw, zr), hRR = hAt(-hw, zr);
    const target = (hFL + hFR + hRL + hRR) / 4;
    // vertical speed the ground "asks" for, from the surface slope under the car (smooth: curbs / steps don't launch you)
    const g = this._g;
    const vGround = clamp(-(g.nx * this.vel.x + g.nz * this.vel.z) / Math.max(g.ny, 0.35), -25, 25);
    if (!this.airborne) {
      // leave the ground only when it falls away faster than gravity can pull the car down (real crest jumps)
      if (this.vy - vGround > G * dt * 1.1 + 0.25 && this.y > target - 0.02) {
        this.airborne = true;
        this.vy -= G * dt; this.y += this.vy * dt;
      } else {
        this.y = target; this.vy = vGround;
      }
    } else {
      this.vy -= G * dt;
      this.y += this.vy * dt;
      if (this.y <= target) {
        const hitV = vGround - this.vy;
        if (hitV > 2.5) this.impacts.push({ speed: hitV * 0.6, landing: true });
        this.y = target; this.vy = vGround; this.airborne = false;
      }
    }
    this.airT = this.airborne ? (this.airT || 0) + dt : 0;
    const pT = -Math.atan2((hFL + hFR) / 2 - (hRL + hRR) / 2, rig.wheelbase);
    const rT = Math.atan2((hFL + hRL) / 2 - (hFR + hRR) / 2, rig.track);
    if (this.airborne) {
      // in the air the nose slowly follows the flight path
      const flight = -Math.atan2(this.vy, Math.max(this.speed, 4)) * 0.6;
      this.pitchT = lerp(this.pitchT, flight, 1 - Math.exp(-dt * 1.6));
      this.rollT = lerp(this.rollT, 0, 1 - Math.exp(-dt * 1.0));
    } else {
      const kk = 1 - Math.exp(-dt * 14);
      this.pitchT = lerp(this.pitchT, pT, kk);
      this.rollT = lerp(this.rollT, rT, kk);
    }
    this._wheelH = [hFL, hFR, hRL, hRR];
    // per-corner road input for the suspension: height of the road under each tyre
    // relative to the car's reference plane (+ small road texture / swells)
    const R = (lx, lz) => world.roughAt(this.pos.x + cy * lx + sy * lz, this.pos.z - sy * lx + cy * lz);
    const plane = (h, lx, lz) => h - (this.y - this.pitchT * lz + this.rollT * lx);
    this.res[0] = plane(hFL, hw, zf) + R(hw, zf);
    this.res[1] = plane(hFR, -hw, zf) + R(-hw, zf);
    this.res[2] = plane(hRL, hw, zr) + R(hw, zr);
    this.res[3] = plane(hRR, -hw, zr) + R(-hw, zr);
  }

  updateVisuals(dt, mode) {
    const rig = this.rig;
    const vx = this.forwardSpeed;
    // ── air suspension: body heave / pitch / roll on four corner springs ──
    const stage = (1 - this.mods.roll) / 0.16;           // suspension upgrade stage
    const f = mode.freq * (1 + stage * 0.04), zeta = mode.zeta + stage * 0.04;
    const w = 2 * Math.PI * f, wp = w * 1.12, wr = w * 1.22;
    const rollK = this.mods.roll * mode.roll;
    const pitchTarget = clamp(-this.axFilt * 0.006, -0.06, 0.06) * rollK;
    const rollTarget = clamp(this.ayFilt * 0.0085, -0.08, 0.08) * rollK;
    const hw = rig.track / 2, zf = rig.axleF, zr = rig.axleR;
    const X = [hw, -hw, hw, -hw], Z = [zf, zf, zr, zr];
    const sz2 = 2 * zf * zf + 2 * zr * zr, sx2 = 4 * hw * hw;
    const res = this.res;
    if (!this.resPrev) this.resPrev = res.slice();
    const dres = res.map((r, i) => clamp((r - this.resPrev[i]) / Math.max(dt, 1e-4), -0.6, 0.6));
    this.resPrev = res.slice();
    for (const imp of this.impacts) {
      if (imp.landing) { this.heaveV -= Math.min(1.2, imp.speed * 0.08); this.pitchV += imp.speed * 0.008; }
      else {
        // a frontal hit dives the nose, a side hit rolls the body away from the impact
        this.pitchV += clamp(-(imp.dvF || 0) * 0.025, -0.5, 0.5);
        this.rollV += clamp(-(imp.dvL || 0) * 0.03, -0.5, 0.5);
      }
    }
    // E-Active Body Control: the actuators move the body directly (it isn't bouncing on its springs)
    this.bounceActuators(dt);
    this.liftS += (this.lift - this.liftS) * (1 - Math.exp(-dt * 1.5));
    const N = 4, h = dt / N;
    for (let s = 0; s < N; s++) {
      let eh = 0, ehd = 0, ep = 0, epd = 0, er = 0, erd = 0;
      for (let i = 0; i < 4; i++) {
        const d = this.heave - this.pitchD * Z[i] + this.rollD * X[i];
        const dd = this.heaveV - this.pitchV * Z[i] + this.rollV * X[i];
        const e = res[i] - d, ed = dres[i] - dd;
        eh += e / 4; ehd += ed / 4; ep += e * Z[i] / sz2; epd += ed * Z[i] / sz2; er += e * X[i] / sx2; erd += ed * X[i] / sx2;
      }
      const aH = w * w * eh + 2 * zeta * w * ehd;
      const aP = -(wp * wp * ep + 2 * zeta * wp * epd) + wp * wp * pitchTarget;
      const aR = wr * wr * er + 2 * zeta * wr * erd + wr * wr * rollTarget;
      this.heaveV += aH * h;
      this.pitchV += aP * h;
      this.rollV += aR * h;
      this.heave += this.heaveV * h; this.pitchD += this.pitchV * h; this.rollD += this.rollV * h;
    }
    // bump stops
    const stop = (val, vel, lim) => (Math.abs(val) > lim ? [Math.sign(val) * lim, vel * -0.25] : [val, vel]);
    [this.heave, this.heaveV] = stop(this.heave, this.heaveV, 0.11);
    [this.pitchD, this.pitchV] = stop(this.pitchD, this.pitchV, 0.075);
    [this.rollD, this.rollV] = stop(this.rollD, this.rollV, 0.085);

    const g = rig.group;
    g.position.set(this.pos.x, this.y, this.pos.z);
    g.rotation.set(this.pitchT, this.yaw, this.rollT);
    rig.bodyPivot.position.y = (rig.pivotY ?? 0.55) + this.heave + this.liftS + this.actH;
    rig.bodyPivot.rotation.set(this.pitchD + this.actP, 0, this.rollD + this.actR);

    // wheels
    const spinRate = vx / this.R;
    this.spinF += spinRate * dt;
    const rearSpin = this.handbrake ? 0 : spinRate + (this.wheelspin > 0 ? Math.sign(this.gear) * this.wheelspin * 30 : 0);
    this.spinR += rearSpin * dt;
    const W = rig.wheels;
    const susp = (key, idx) => {
      const w = W[key];
      w.steer.rotation.y = key[0] === 'F' ? this.steer * (key[1] === (this.steer > 0 ? 'L' : 'R') ? 1.08 : 0.94) : this.steerRear;
      w.spin.rotation.x = key[0] === 'F' ? this.spinF : this.spinR;
      // tyre follows the road; the body floats on top of it
      w.root.position.y = w.baseY + clamp(this.res[idx], -0.08, 0.13);
    };
    susp('FL', 0); susp('FR', 1); susp('RL', 2); susp('RR', 3);
  }

  /**
   * E-Active Body Control. Pattern 0 is the real car's "Free Driving Assist": the body is lifted and
   * lowered in a smooth rhythm (~1.5 Hz, about ±5 cm) on all four corners at once, with the wheels staying
   * planted. It eases in over about a second, keeps going while it's on, and settles gently when turned
   * off or when you drive away (it only works below 20 km/h).
   */
  bounceActuators(dt) {
    const want = this.bounceMode && this.speed < 6 ? 1 : 0;
    // linear ramp, shaped with smoothstep below, so the motion starts and stops without a jolt
    this.bounceRamp = clamp(this.bounceRamp + (want ? dt / 1.1 : -dt / 0.7), 0, 1);
    const env = smoothstep(0, 1, this.bounceRamp);
    this.bounceAmp = env;
    if (env <= 0) { this.bounceClock = 0; this.actH = this.actP = this.actR = 0; return; }
    this.bounceClock += dt;
    const ph = 2 * Math.PI * BOUNCE_HZ * this.bounceClock;
    const sn = Math.sin(ph), cs = Math.cos(ph);
    // a touch of the 2nd harmonic: the real body lingers very slightly at the top of each lift
    const lift = sn + 0.06 * Math.sin(2 * ph - Math.PI / 2) + 0.06;
    let H = 0, P = 0, R = 0;
    switch (this.bouncePattern % 4) {
      case 0: H = BOUNCE_HEAVE * lift; P = -0.003 * sn; break;            // real: pure heave, nose leads a hair
      case 1: H = 0.012 * (1 - cs); P = 0.034 * sn; break;               // rock front and back
      case 2: H = 0.012 * (1 - cs); R = 0.04 * sn; break;                // rock side to side
      case 3: H = 0.02 * (1 - cs); P = 0.026 * sn; R = 0.032 * cs; break; // corners rise in turn (wave)
    }
    this.actH = H * env; this.actP = P * env; this.actR = R * env;
  }

  /** set the rendered pose between the last two physics steps (alpha 0..1) so motion is smooth at any frame rate */
  interpolate(alpha) {
    if (!this.rig) return;
    const a = clamp(alpha, 0, 1), p = this.prev;
    this.rpos.set(lerp(p.x, this.pos.x, a), lerp(p.y, this.y, a), lerp(p.z, this.pos.z, a));
    this.ryaw = lerp(p.yaw, this.yaw, a);
    const g = this.rig.group;
    g.position.copy(this.rpos);
    g.rotation.set(this.pitchT, this.ryaw, this.rollT);
  }

  /** wheel contact points in world space (for skid marks / smoke) */
  wheelWorld(key, out) {
    const w = this.rig.wheels[key];
    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
    out.set(this.pos.x + cy * w.x + sy * w.z, this.y + 0.03, this.pos.z - sy * w.x + cy * w.z);
    return out;
  }
}
