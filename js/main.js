// ─────────────────────────────────────────────────────────────
//  Chauffeur — main game controller
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { CARS, SPAWN, ECON, WORLD } from './config.js';
import { loadCarModel, applyPaint, applyRim } from './carModels.js';
import { Vehicle, DRIVE_MODES } from './vehicle.js';
import { World } from './world.js';
import { Traffic } from './traffic.js';
import { Effects } from './effects.js';
import { AudioEngine } from './audio.js';
import { Input } from './input.js';
import { CameraRig, CAM_NAMES } from './camera.js';
import { Economy } from './economy.js';
import { Missions } from './missions.js';
import { HUD } from './hud.js';
import { Minimap } from './minimap.js';
import { UI } from './ui.js';
import { UNDERGLOW } from './config.js';
import { starsTexture, cloudTexture } from './textures.js';
import { PostFX } from './postfx.js';
import { Loader } from './loader.js';
import { BOUNCE_PATTERNS } from './vehicle.js';

const $ = (id) => document.getElementById(id);
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };

class Game {
  constructor() {
    this.eco = new Economy();
    const S = this.eco.data.settings;
    this.quality = S.quality;
    this.state = 'loading';
    this.hour = this.eco.data.time ?? S.hour;
    this.elapsed = 0;
    this.manualLights = null;

    const canvas = $('game');
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: this.quality !== 'low', powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(window.devicePixelRatio, this.quality === 'high' ? 1.5 : this.quality === 'medium' ? 1.0 : 0.75));
    r.setSize(window.innerWidth, window.innerHeight);
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 0.9;
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.shadowMap.enabled = this.quality !== 'low';
    r.shadowMap.type = THREE.PCFShadowMap;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(S.fov, window.innerWidth / window.innerHeight, 0.1, 4200);
    this.scene.fog = new THREE.Fog(0xb9c6cf, 320, 2900);

    this.setupLighting();
    this.post = new PostFX(this.renderer, this.scene, this.camera, this.quality);
    this.frame = 0;
    this.input = new Input();
    this.audio = new AudioEngine();
    this.camRig = new CameraRig(this.camera);
    this.camRig.baseFov = S.fov;
    this.vehicle = new Vehicle();
    this.hud = new HUD(this.eco);
    this.ui = new UI(this);
    this.fpsAcc = 0; this.fpsN = 0; this.fps = 60;
    this.saveTimer = 0; this.driveCashAcc = 0; this.driveCashT = 0; this.crashCD = 0; this.waterT = 0;

    window.addEventListener('resize', () => this.onResize());
    window.addEventListener('beforeunload', () => this.saveNow());
    document.addEventListener('visibilitychange', () => { if (document.hidden) { this.saveNow(); if (this.state === 'play') this.pause(); } });
    window.addEventListener('pointerdown', () => this.audio.init(), { once: false });
    window.addEventListener('keydown', () => this.audio.init());

    this.bindEconomyEvents();
  }

  // ─── setup ─────────────────────────────────────────────────
  setupLighting() {
    const scene = this.scene;
    this.hemi = new THREE.HemisphereLight(0xcfe3ff, 0x5a5040, 0.8);
    scene.add(this.hemi);
    const sun = this.sun = new THREE.DirectionalLight(0xffffff, 3);
    sun.castShadow = this.quality !== 'low';
    const sm = this.quality === 'high' ? 4096 : 2048;
    sun.shadow.mapSize.set(sm, sm);
    const sc = sun.shadow.camera; const ext = this.quality === 'high' ? 60 : 45;
    sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 1; sc.far = 600; sc.updateProjectionMatrix();
    sun.shadow.bias = -0.0001; sun.shadow.normalBias = 0.02;
    scene.add(sun); scene.add(sun.target);

    this.sky = new Sky(); this.sky.scale.setScalar(10000);
    scene.add(this.sky);
    const u = this.sky.material.uniforms;
    u.turbidity.value = 5; u.rayleigh.value = 1.4; u.mieCoefficient.value = 0.004; u.mieDirectionalG.value = 0.82;
    // separate sky scene for environment reflections
    this.envScene = new THREE.Scene();
    this.envSky = new Sky(); this.envSky.scale.setScalar(1000);
    const eu = this.envSky.material.uniforms;
    eu.turbidity.value = 5; eu.rayleigh.value = 1.4; eu.mieCoefficient.value = 0.004; eu.mieDirectionalG.value = 0.82;
    this.envScene.add(this.envSky);
    // a few soft "city" lights in the env scene so night reflections aren't pitch black
    const glow = new THREE.Mesh(new THREE.SphereGeometry(400, 16, 8), new THREE.MeshBasicMaterial({ color: 0x0a0c12, side: THREE.BackSide }));
    glow.position.y = -420; this.envScene.add(glow);
    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.lastEnvHour = -99;

    // stars
    const n = 1800, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const th = Math.random() * Math.PI * 2, ph = Math.acos(Math.random() * 0.95);
      pos[i * 3] = Math.sin(ph) * Math.cos(th) * 3000; pos[i * 3 + 1] = Math.cos(ph) * 3000; pos[i * 3 + 2] = Math.sin(ph) * Math.sin(th) * 3000;
    }
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.stars = new THREE.Points(sg, new THREE.PointsMaterial({ size: 11, map: starsTexture(), transparent: true, opacity: 0, depthWrite: false, fog: false, sizeAttenuation: true }));
    scene.add(this.stars);
    // night sky: navy zenith, warm city glow on the horizon, moon with halo (fades in over the day sky)
    this.nightSkyMat = new THREE.ShaderMaterial({
      uniforms: { uNight: { value: 0 }, uMoonDir: { value: new THREE.Vector3(0.3, 0.5, -0.8).normalize() } },
      vertexShader: `varying vec3 vDir; void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vDir = wp.xyz - cameraPosition; gl_Position = projectionMatrix * viewMatrix * wp; }`,
      fragmentShader: `uniform float uNight; uniform vec3 uMoonDir; varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir); float h = d.y;
          vec3 zenith = vec3(0.004, 0.007, 0.022), mid = vec3(0.016, 0.022, 0.058);
          vec3 warm = vec3(0.19, 0.095, 0.06), cool = vec3(0.07, 0.055, 0.13);
          float band = exp(-max(h, 0.0) * 8.0);
          float az = 0.5 + 0.5 * sin(atan(d.z, d.x) * 2.0 + 1.3);
          vec3 col = mix(mid, zenith, smoothstep(0.0, 0.65, h));
          col += mix(cool, warm, az) * band * 1.3;
          float md = dot(d, normalize(uMoonDir));
          col += vec3(0.8, 0.84, 0.95) * smoothstep(0.99955, 0.99968, md) * 5.0;
          col += vec3(0.3, 0.34, 0.48) * pow(max(md, 0.0), 90.0) * 0.5 + vec3(0.09, 0.1, 0.16) * pow(max(md, 0.0), 10.0) * 0.25;
          if (h < 0.0) col = mix(col, warm * 0.5, smoothstep(0.0, -0.08, h));
          gl_FragColor = vec4(col, uNight);
        }`,
      transparent: true, depthWrite: false, side: THREE.BackSide, fog: false,
    });
    this.nightSky = new THREE.Mesh(new THREE.SphereGeometry(3400, 48, 24), this.nightSkyMat);
    this.nightSky.renderOrder = -3; this.nightSky.frustumCulled = false;
    scene.add(this.nightSky);
    const envNight = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), this.nightSkyMat);
    this.envScene.add(envNight);
    this.stars.renderOrder = -2;
    this.sunDir = new THREE.Vector3();
    // photographer's lights for the menu / garage showroom


    // live reflections on the player's car (cube map follows the car)
    if (this.quality !== 'low') {
      this.cubeRT = new THREE.WebGLCubeRenderTarget(this.quality === 'high' ? 256 : 128, { type: THREE.HalfFloatType });
      this.cubeCam = new THREE.CubeCamera(0.5, 900, this.cubeRT);
      this.cubeEvery = this.quality === 'high' ? 2 : 4;
      scene.add(this.cubeCam);
    }

    // drifting cloud layer
    const ct = cloudTexture();
    this.cloudMat = new THREE.ShaderMaterial({
      uniforms: { map: { value: ct }, offset: { value: new THREE.Vector2() }, color: { value: new THREE.Color(1, 1, 1) }, shade: { value: new THREE.Color(0.7, 0.72, 0.78) }, opacity: { value: 0.9 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `uniform sampler2D map; uniform vec2 offset; uniform vec3 color, shade; uniform float opacity; varying vec2 vUv;
        void main(){ vec4 t = texture2D(map, vUv * 3.0 + offset); vec4 t2 = texture2D(map, vUv * 1.3 + offset * 0.4333 + 0.37);
          float a = max(t.a, t2.a * 0.8); float fade = smoothstep(0.5, 0.22, length(vUv - 0.5));
          vec3 c = mix(shade, color, clamp(1.0 - a * 0.7, 0.0, 1.0));
          gl_FragColor = vec4(c, a * fade * opacity); }`,
      transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false,
    });
    this.clouds = new THREE.Mesh(new THREE.PlaneGeometry(7600, 7600).rotateX(-Math.PI / 2), this.cloudMat);
    this.clouds.renderOrder = -1;
    scene.add(this.clouds);
  }

  async start() {
    const L = this.loader = new Loader();
    L.set(0.02, 'Preparing the city');
    await nextFrame();
    // the city is built in steps with a painted frame between each, so the bar keeps moving
    this.world = new World(this.scene, this.quality);
    const steps = this.world.buildSteps();
    for (let i = 0; i < steps.length; i++) {
      L.set(0.03 + 0.3 * (i / steps.length), steps[i][0]);
      await nextFrame();
      steps[i][1]();
    }
    L.set(0.34, 'Opening the fuel stations'); await nextFrame();
    this.traffic = new Traffic(this.scene, this.world, this.quality);
    this.traffic.onNearMiss = () => {
      if (this.state !== 'play') return;
      const amt = Math.round(ECON.nearMiss * this.eco.earnMult);
      this.eco.addCash(amt, 'Near miss', true);
      this.eco.data.stats.nearMiss++;
      this.hud.popup(`+$${amt} near miss`, 'gold');
      this.audio.sfx('cash');
    };
    this.setupStreetLights();
    this.effects = new Effects(this.scene, this.renderer);
    this.effects.setPixelRatio(this.renderer.getPixelRatio(), window.innerHeight);
    this.minimap = new Minimap(this.world);
    this.missions = new Missions(this.scene, this.world, this.eco, this.hud, this.audio);
    const car = CARS[this.eco.data.car];
    L.set(0.38, `Bringing the ${car.year} ${car.name} round`); await nextFrame();
    try {
      await this.loadCar(this.eco.data.car, (f) => L.set(0.38 + f * 0.4));
    } catch (e) {
      console.error(e);
      L.error('The car model could not be loaded: ' + e.message);
      return;
    }
    const sp = SPAWN;
    this.vehicle.reset(sp.x, sp.z, sp.yaw, this.world);
    this.vehicle.fuel = this.eco.data.fuel[this.eco.data.car] ?? this.vehicle.tankSize;
    this.applySettings();
    this.updateSky(0, true);
    // the slow bits that used to freeze the end of loading, now done in small slices behind the screen:
    L.set(0.8, 'Polishing the paintwork'); await nextFrame();
    await this.uploadTextures((f) => L.set(0.8 + f * 0.07));
    L.set(0.88, 'Warming up the lights'); await nextFrame();
    await this.compileShaders();
    // render a few real frames while the loading screen still covers them: reflections, shadows,
    // post-processing and anything left to compile all happen here instead of on the first visible frame
    L.set(0.93, 'Opening the doors'); await nextFrame();
    this.toMenu();
    this.clock = { t: performance.now(), getDelta() { const n = performance.now(); const d = (n - this.t) / 1000; this.t = n; return d; } };
    for (let i = 0; i < 4; i++) {
      this.loop();
      L.set(0.93 + (i + 1) * 0.0175);
      await nextFrame();
    }
    L.set(1, 'Ready');
    await sleep(350);
    this.clock.getDelta();
    this.renderer.setAnimationLoop(() => this.loop());
    await this.loader.finish();
  }

  /** upload every loaded texture to the GPU a few at a time (big texture uploads are what stall a first frame) */
  async uploadTextures(onProgress) {
    const set = new Set();
    this.scene.traverse((o) => {
      if (!o.material) return;
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
        for (const k in m) { const t = m[k]; if (t && t.isTexture && !t.isRenderTargetTexture) set.add(t); }
        if (m.uniforms) for (const u of Object.values(m.uniforms)) if (u && u.value && u.value.isTexture && !u.value.isRenderTargetTexture) set.add(u.value);
      }
    });
    const list = [...set];
    // images decoded from data: URLs may still be finishing
    const waits = list.map((t) => t.image).filter((im) => im && im.tagName === 'IMG' && !im.complete)
      .map((im) => new Promise((r) => { im.addEventListener('load', r, { once: true }); im.addEventListener('error', r, { once: true }); setTimeout(r, 4000); }));
    if (waits.length) { await Promise.all(waits); await nextFrame(); }
    let t0 = performance.now();
    for (let i = 0; i < list.length; i++) {
      const t = list[i];
      if (t.version > 0 && t.image) { try { this.renderer.initTexture(t); } catch (e) { /* ignore */ } }
      if (performance.now() - t0 > 24) { onProgress((i + 1) / list.length); await nextFrame(); t0 = performance.now(); }
    }
    onProgress(1);
  }

  /** compile every shader without blocking (uses the browser's parallel shader compile when available) */
  async compileShaders() {
    const r = this.renderer;
    try {
      if (r.compileAsync) await Promise.race([r.compileAsync(this.scene, this.camera), sleep(10000)]);
      else r.compile(this.scene, this.camera);
    } catch (e) { /* ignore */ }
  }

  async loadCar(id, onProgress) {
    const cfg = CARS[id];
    const rig = await loadCarModel(cfg, onProgress);
    if (this.vehicle.rig) { this.scene.remove(this.vehicle.rig.group); this.vehicle.rig.dispose(); }
    this.scene.add(rig.group);
    const keepPos = this.vehicle.rig ? { x: this.vehicle.pos.x, z: this.vehicle.pos.z, yaw: this.vehicle.yaw } : null;
    this.vehicle.setRig(rig, cfg);
    if (keepPos) { this.vehicle.pos.x = keepPos.x; this.vehicle.pos.z = keepPos.z; this.vehicle.yaw = keepPos.yaw; }
    this.applyCosmetics();
    this.applyUpgrades();
    if (this.envRT) { this.collectEnvMats(); this.assignEnv(); }
    this.vehicle.updateVisuals(0, DRIVE_MODES[this.vehicle.mode]);
  }

  async switchCar(id) {
    if (this.loadingCar || id === this.eco.data.car) return;
    this.loadingCar = true;
    this.eco.data.fuel[this.eco.data.car] = this.vehicle.fuel;
    this.hud.toast(`Bringing the ${CARS[id].year} ${CARS[id].name} round…`, 'info');
    const prev = this.eco.data.car;
    try {
      this.eco.data.car = id;
      await this.loadCar(id, () => {});
      this.vehicle.fuel = this.eco.data.fuel[id] ?? this.vehicle.tankSize;
      this.eco.save();
      this.ui.renderGarage(); this.ui.refreshMenu();
      this.audio.sfx('start');
    } catch (e) { console.error(e); this.eco.data.car = prev; this.hud.toast('Could not load that car: ' + e.message, 'warn'); }
    this.loadingCar = false;
  }

  applyCosmetics() {
    const rig = this.vehicle.rig; if (!rig) return;
    const cs = this.eco.carState();
    applyPaint(rig.refs.paintPrimary, cs.paint);
    applyPaint(rig.refs.paintSecondary, rig.cfg.twoTone ? cs.paint2 : cs.paint);
    applyRim(rig.refs.rim, cs.rim);
    const glow = UNDERGLOW[cs.glow];
    rig.underglow.visible = !!glow?.color;
    if (glow?.color) rig.underglow.material.color.set(glow.color);
  }
  applyUpgrades() {
    const m = this.eco.vehicleMods();
    this.vehicle.mods = m;
    this.vehicle.fuel = Math.min(this.vehicle.fuel, this.vehicle.tankSize);
  }
  applySettings() {
    const s = this.eco.data.settings;
    this.hud.units = s.units;
    this.audio.setVolume(s.volume);
    this.camRig.baseFov = s.fov;
    this.vehicle.mode = s.mode in DRIVE_MODES ? s.mode : 'comfort';
    this.showFps = s.showFps;
    if (this.world) { this.world.setWet(!!s.wet); this.updateEnvIntensity(); }
    this.eco.save();
  }

  bindEconomyEvents() {
    this.eco.on((type, p) => {
      if (type === 'cash' && p.amount > 0) {
        if (p.silent) { this.driveCashAcc += p.amount; }
        else { this.hud.popup(`+$${p.amount.toLocaleString()}${p.reason && p.reason !== 'drive' ? '  ' + p.reason : ''}`, 'gold'); }
      }
      if (type === 'level') { this.hud.toast(`Level ${p.level} reached — new upgrades may be unlocked`, 'gold'); this.audio.sfx('level'); }
      if (type === 'broke') { this.hud.toast(p.tokens ? `You need ◆ ${p.tokens} tokens` : 'Not enough cash', 'warn'); this.audio.sfx('error'); }
      if (type === 'streak') {
        if (p.lost) this.hud.popup('Streak lost', 'red');
        else { this.hud.popup(`Clean driving ×${p.streak.toFixed(2)}`, ''); }
      }
    });
  }

  // ─── state transitions ─────────────────────────────────────
  toMenu() {
    this.state = 'menu';
    this.ui.refreshMenu();
    this.ui.show('menu', true); this.ui.show('pause', false);
    this.hud.show(false);
  }
  play() {
    this.ui.show('menu', false);
    this.hud.show(true);
    this.state = 'play';
    this.audio.init(); this.audio.sfx('start');
    this.camRig.mode = this.camRig.mode === 'cinematic' ? 'chase' : this.camRig.mode;
    this.camRig.snapBehind(this.vehicle.yaw);
    if (!this._welcomed) {
      this._welcomed = true;
      this.hud.toast(`Welcome, driver. Your ${CARS[this.eco.data.car].year} ${CARS[this.eco.data.car].name} awaits.`, 'gold');
    }
  }
  pause() { if (this.state !== 'play') return; this.state = 'pause'; this.ui.show('pause', true); this.saveNow(); }
  resume() { this.ui.show('pause', false); this.state = 'play'; this.clock.getDelta(); }
  quitToMenu() { this.saveNow(); this.missions.cancelJob('Job abandoned'); this.ui.show('pause', false); this.toMenu(); }
  enterGarage() { this.prevState = this.state; this.state = 'garage'; this.hud.show(false); this.vehicle.vel.set(0, 0, 0); }
  exitGarage(from) {
    this.saveNow();
    if (from === 'pause') { this.state = 'pause'; this.hud.show(true); this.ui.show('pause', true); }
    else this.toMenu();
  }
  openMap() { this.mapFrom = this.state; this.state = 'map'; this.ui.show('bigmap', true); this.minimap.drawBig(this.mapCtx()); }
  closeMap() { this.ui.show('bigmap', false); this.state = this.mapFrom === 'pause' ? 'play' : (this.mapFrom || 'play'); if (this.state === 'pause') this.state = 'play'; this.clock.getDelta(); }
  resetCar() {
    const v = this.vehicle;
    const p = this.world.nearestRoadPoint(v.pos.x, v.pos.z);
    v.reset(p.x, p.z, p.yaw, this.world);
    this.camRig.snapBehind(p.yaw);
    this.hud.toast('Car returned to the road', 'info');
  }
  saveNow() {
    if (!this.world || this.noSave) return;
    this.eco.data.fuel[this.eco.data.car] = this.vehicle.fuel;
    this.eco.data.time = this.hour;
    this.eco.save();
  }

  mapCtx() {
    return { offers: this.missions.offers, job: this.missions.job, traffic: this.traffic, tokens: this.missions.tokenMeshes, vehicle: this.vehicle };
  }

  onResize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.post && this.post.setSize(w, h);
    this.effects && this.effects.setPixelRatio(this.renderer.getPixelRatio(), h);
  }

  // ─── sky / time of day ─────────────────────────────────────
  updateSky(dt, force = false) {
    const s = this.eco.data.settings;
    if (s.timeCycle && (this.state === 'play' || this.state === 'menu')) this.hour = (this.hour + dt / (this.night > 0.5 ? 240 : 60)) % 24; // nights last ~30 real minutes
    const h = this.hour;
    // sunrise ≈ 05:30, sunset ≈ 19:30
    const elev = Math.sin(((h - 5.5) / 14) * Math.PI) * (Math.PI / 2.5);
    const az = ((h - 5.5) / 14) * Math.PI + 0.6;
    this.sunDir.set(Math.cos(az) * Math.cos(elev), Math.sin(elev), Math.sin(az) * Math.cos(elev));
    const se = this.sunDir.y;
    const day = smooth(-0.08, 0.25, se);
    const night = 1 - smooth(-0.14, 0.05, se);
    this.night = night;
    const sunsetK = smooth(0.35, 0.0, Math.abs(se)) * (se > -0.1 ? 1 : 0);
    this.sunsetK = sunsetK;
    if (this.cloudMat) {
      const cu = this.cloudMat.uniforms;
      // at night clouds are lit from below by the city: dusky orange-grey against the navy sky
      cu.color.value.setRGB(1, 1, 1).lerp(new THREE.Color(1.0, 0.62, 0.42), sunsetK).lerp(new THREE.Color(0.11, 0.085, 0.09), night);
      cu.shade.value.setRGB(0.62, 0.66, 0.74).lerp(new THREE.Color(0.55, 0.32, 0.38), sunsetK).lerp(new THREE.Color(0.035, 0.035, 0.055), night);
      cu.opacity.value = 0.75 - night * 0.2;
    }

    const u = this.sky.material.uniforms, eu = this.envSky.material.uniforms;
    u.sunPosition.value.copy(this.sunDir); eu.sunPosition.value.copy(this.sunDir);
    u.rayleigh.value = eu.rayleigh.value = 1.2 + sunsetK * 1.5;

    const sunCol = new THREE.Color(0xfff1df).lerp(new THREE.Color(0xff9a55), sunsetK);
    if (se > -0.05) {
      this.sun.color.copy(sunCol);
      this.sun.intensity = 3.0 * smooth(-0.05, 0.2, se);
      this.sunLightDir = this.sunDir;
    } else {
      // moonlight
      this.sun.color.set(0x8fa6d6);
      this.sun.intensity = 0.9 * night;
      this.sunLightDir = this._moonDir || (this._moonDir = new THREE.Vector3());
      this._moonDir.copy(this.sunDir).multiplyScalar(-1);
    }
    this.hemi.intensity = 0.15 + 0.55 * day + 0.42 * night + (this.showBoost || 0) * 0.5;
    this.hemi.color.set(0xcfe3ff).lerp(new THREE.Color(0x2c3c6a), night);
    this.hemi.groundColor.set(0x5a5040).lerp(new THREE.Color(0x4a3222), night); // warm city glow bouncing off the streets
    const fogDay = new THREE.Color(0xc2cfd8), fogSet = new THREE.Color(0xd9a98a), fogNight = new THREE.Color(0x171a24);
    this.scene.fog.color.copy(fogDay).lerp(fogSet, sunsetK * 0.7).lerp(fogNight, night);
    this.scene.fog.near = 320 - night * 200; this.scene.fog.far = 2900 - night * 1500; // soft late-night mist
    this.renderer.toneMappingExposure = 0.62 + night * 0.5;
    this.dayK = day;
    this.updateEnvIntensity();
    this.stars.material.opacity = night * 0.9;
    this.nightSkyMat.uniforms.uNight.value = night;
    if (this._moonDir) this.nightSkyMat.uniforms.uMoonDir.value.copy(this._moonDir).setY(Math.max(0.12, this._moonDir.y)).normalize();
    this.world && this.world.setNight(night);

    if (force || Math.abs(h - this.lastEnvHour) > 0.2) {
      this.lastEnvHour = h;
      if (this.envRT) this.envRT.dispose();
      this.envRT = this.pmrem.fromScene(this.envScene, 0.02);
      this.collectEnvMats();
      this.assignEnv();
    }
    const hh = Math.floor(h), mm = Math.floor((h - hh) * 60);
    this.clockText = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  }

  /** reflective materials get the sky env map explicitly (car strong, world subtle) */
  collectEnvMats() {
    const list = [], seen = new Set();
    const add = (m, k) => { if (!m || seen.has(m) || !m.isMeshStandardMaterial) return; seen.add(m); list.push({ m, k }); };
    const rig = this.vehicle.rig;
    if (rig) rig.group.traverse((o) => { if (o.isMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { add(m, m.name && m.name.includes('Glass') ? 1.1 : 0.8); if (list.length && list[list.length - 1].m === m) list[list.length - 1].car = true; }); });
    if (this.world) {
      this.world.buildingMats.forEach((m, i) => add(m, i < 2 ? 0.55 : 0.18));
      add(this.world.waterMat, 0.7);
      add(this.world.roadMat, 1.0); list[list.length - 1].road = true;
    }
    if (this.traffic) this.traffic.group.traverse((o) => { if (o.isMesh) add(o.material, 0.6); });
    this.envMats = list;
  }
  assignEnv() {
    for (const e of this.envMats) {
      const tex = e.car && this.cubeRT ? this.cubeRT.texture : this.envRT.texture;
      if (e.m.envMap !== tex) { e.m.envMap = tex; e.m.needsUpdate = true; }
    }
    this.updateEnvIntensity();
  }
  updateEnvIntensity() {
    if (!this.envMats) return;
    const d = this.dayK ?? 1;
    for (const e of this.envMats) {
      if (e.car && this.cubeRT) e.m.envMapIntensity = e.k * 0.85;       // live cube map already has real lighting
      else if (e.road) e.m.envMapIntensity = this.world.wet ? 0.6 * (0.1 + 0.5 * d) : 0;
      else e.m.envMapIntensity = e.k * (0.05 + 0.32 * d);
    }
  }

  // ─── input actions ─────────────────────────────────────────
  handleKeys() {
    const inp = this.input;
    if (inp.hit('Escape') || inp.hit('KeyP')) {
      if (this.ui.closeTopOverlay()) { /* closed overlay */ }
      else if (this.state === 'play') this.pause();
      else if (this.state === 'pause') this.resume();
    }
    if (this.state === 'menu' && (inp.hit('Enter') || inp.hit('NumpadEnter')) && this.ui && !this.ui.anyOverlay()) { this.play(); return; }
    if (inp.hit('KeyM') && (this.state === 'play' || this.state === 'map')) { if (this.state === 'map') this.closeMap(); else this.openMap(); }
    if (this.state !== 'play') return;
    const v = this.vehicle;
    if (inp.hit('KeyC')) { const m = this.camRig.next(); this.hud.toast('Camera: ' + CAM_NAMES[m]); }
    if (inp.hit('KeyL')) { this.manualLights = !(this.manualLights ?? v.headlights); this.audio.sfx('click'); }
    if (inp.hit('KeyT')) {
      const keys = Object.keys(DRIVE_MODES); v.mode = keys[(keys.indexOf(v.mode) + 1) % keys.length];
      this.eco.data.settings.mode = v.mode; this.hud.toast('Drive mode: ' + DRIVE_MODES[v.mode].name, 'info'); this.audio.sfx('click');
    }
    if (inp.hit('KeyG')) { v.manual = !v.manual; if (v.gear < 1) v.gear = 1; this.hud.toast(v.manual ? 'Manual gears — X up, Z down' : 'Automatic gears', 'info'); }
    if (inp.hit('KeyR')) this.resetCar();
    // E-Active Body Control: B toggles BOUNCE MODE, N switches the bounce pattern, U raises/lowers ride height
    if (inp.hit('KeyB')) {
      v.bounceMode = !v.bounceMode;
      if (!v.bounceMode) this.hud.toast('Bounce mode off', 'info');
      else if (v.speed > 6) this.hud.toast('Bounce mode is on. Slow to under 20 km/h to start it', 'warn');
    }
    if (inp.hit('KeyN')) {
      v.bouncePattern = (v.bouncePattern + 1) % BOUNCE_PATTERNS.length;
      if (!v.bounceMode) this.hud.toast('Bounce pattern: ' + BOUNCE_PATTERNS[v.bouncePattern] + '. Press B to start', 'info');
    }
    if (inp.hit('KeyU')) { v.lift = v.lift > 0 ? 0 : 0.05; this.hud.toast(v.lift ? 'Air suspension: raised (+5 cm)' : 'Air suspension: normal height', 'info'); }
    if (inp.hit('Backspace')) this.missions.cancelJob();
    this.audio.hornOn = inp.down('KeyH');
  }

  // ─── frame ─────────────────────────────────────────────────
  loop() {
    // real frame time (capped at 0.25 s so a tab-switch doesn't explode); physics runs in fixed 1/60 s steps,
    // so turning, gravity and speed stay REAL-TIME even when the frame rate is low
    const dt = Math.min(0.25, this.clock.getDelta());
    this.elapsed += dt;
    const inp = this.input;
    const state = inp.update(dt);
    this.handleKeys();
    const v = this.vehicle;
    const playing = this.state === 'play';
    const frozen = this.state === 'pause' || this.state === 'map';

    if (!frozen) {
      const drive = playing ? { ...state } : { throttle: 0, brake: 0, steer: 0, handbrake: true };
      const STEP = 1 / 60;
      this.simAcc = (this.simAcc || 0) + dt;
      const frameImpacts = [];
      let n = 0;
      while (this.simAcc >= STEP && n < 15) {
        v.update(STEP, drive, this.world, this.world.colliders);
        frameImpacts.push(...v.impacts);
        drive.shiftUp = drive.shiftDown = false; // one gear change per key press
        this.simAcc -= STEP; n++;
      }
      if (n === 15) this.simAcc = 0;
      v.impacts = frameImpacts;
      v.interpolate(this.simAcc / STEP);
      this.traffic.update(dt, { x: v.pos.x, z: v.pos.z }, v.speed);
      this.world.update(dt, this.elapsed);
    } else this.simAcc = 0;

    if (playing) {
      // collisions
      this.crashCD = Math.max(0, this.crashCD - dt);
      let crashed = false;
      for (const imp of v.impacts) {
        if (imp.landing) { if (imp.speed > 3) this.camRig.addShake(Math.min(0.4, imp.speed * 0.03)); continue; }
        if (imp.broke) { this.hud.toast('Lamp post down!', 'warn'); this.effects.burst(imp.x, v.y + 0.6, imp.z, 8, [0.6, 0.6, 0.6]); }
        if (imp.speed > 1.8 && this.crashCD <= 0) {
          this.crashCD = 0.6;
          this.camRig.addShake(Math.min(0.6, imp.speed * 0.035));
          this.audio.sfx('crash', imp.speed);
          this.effects.burst(imp.x, v.y + 0.6, imp.z, Math.min(18, 4 + imp.speed));
          if (imp.speed > 4) crashed = true;
        }
      }
      if (crashed && this.eco.streak > 1) this.hud.toast('Collision. Clean-driving streak lost', 'warn');
      // drift scoring: angle × speed while sliding; banked a moment after the drift ends, lost on a crash
      if (v.drifting) { this.driftT = (this.driftT || 0) + dt; this.driftScore = (this.driftScore || 0) + dt * v.speed * v.driftAngle * 1.6; this.driftIdle = 0; }
      else if (this.driftScore) {
        this.driftIdle = (this.driftIdle || 0) + dt;
        if (this.driftIdle > 0.8) {
          const amt = Math.round(this.driftScore * this.eco.earnMult);
          if (amt >= 5 && this.driftT > 0.6) { this.eco.addCash(amt, 'drift'); this.audio.sfx('cash'); }
          this.driftScore = 0; this.driftT = 0;
        }
      }
      if (crashed && this.driftScore > 3) { this.hud.popup('Drift lost', 'red'); this.driftScore = 0; this.driftT = 0; }
      this.hud.setDrift(v.drifting || this.driftScore > 3 ? { angle: v.driftAngle, cash: Math.round((this.driftScore || 0) * this.eco.earnMult), live: v.drifting } : null);
      const metres = v.speed * dt;
      this.eco.drive(dt, metres, v.kmh, v.surface === 'road', crashed);
      this.missions.update(dt, v, inp, this.elapsed);
      // drive cash popups (batched)
      this.driveCashT += dt;
      if (this.driveCashT > 4 && this.driveCashAcc > 0) { this.hud.popup(`+$${this.driveCashAcc}`); this.driveCashAcc = 0; this.driveCashT = 0; }
      // water / stuck
      if (v.inWater && v.y < WORLD.LAKE.level - 0.9) {
        this.waterT += dt;
        if (this.waterT > 1.5) {
          this.waterT = 0;
          this.eco.spend(Math.min(ECON.towFee, this.eco.data.cash));
          this.resetCar();
          this.hud.toast(`Towed out of the lake — $${ECON.towFee} fee`, 'warn');
          this.missions.job && (this.missions.job.comfort = Math.max(0, this.missions.job.comfort - 40));
        }
      } else this.waterT = 0;
      this.saveTimer += dt;
      if (this.saveTimer > 15) { this.saveTimer = 0; this.saveNow(); }
    }

    this.updateSky(frozen ? 0 : dt);
    // lights
    const autoLights = this.night > 0.35;
    v.headlights = this.manualLights ?? autoLights;
    if (this.manualLights !== null && this.manualLights === autoLights) this.manualLights = null; // re-sync to auto
    this.updateCarLights();

    this.effects.update(frozen ? 0 : dt, playing ? v : null);
    const showroom = this.state === 'menu' || this.state === 'garage';
    this.camRig.showSide = this.state === 'garage' ? 1 : this.state === 'menu' ? -0.8 : 0;
    inp.allowLeftDrag = showroom;
    this.showBoost = showroom ? 1 : 0;
    this.camRig.update(dt, v, this.world, inp.mouse, showroom);
    this.stars.position.copy(this.camera.position);
    this.sky.position.copy(this.camera.position);
    this.nightSky.position.copy(this.camera.position);

    // shadow follows the car
    const ld = this.sunLightDir || this.sunDir;
    this.sun.position.set(v.pos.x + ld.x * 250, v.y + ld.y * 250 + 5, v.pos.z + ld.z * 250);
    this.sun.target.position.set(v.pos.x, v.y, v.pos.z);

    if (playing || this.state === 'pause') {
      this.hud.update(dt, v, { camMode: this.camRig.mode, clock: this.clockText, objective: this.missions.objective() || this.minimap.waypoint, fps: this.showFps ? this.fps : null });
      if ((this._mmFrame = (this._mmFrame || 0) + 1) % 2 === 0) this.minimap.draw(v, this.mapCtx());
    }
    if (this.state === 'map' && (this._bmFrame = (this._bmFrame || 0) + 1) % 10 === 0) this.minimap.drawBig(this.mapCtx());
    this.audio.update(v, playing);

    this.frame++;
    if (this.cubeCam && v.rig) this.updateReflections(v);
    // shadows: every frame by day, every few frames at night (moon shadows barely move)
    this.renderer.shadowMap.autoUpdate = false;
    if (this.frame % (this.night > 0.6 ? 6 : this.shadowEvery || 1) === 0) this.renderer.shadowMap.needsUpdate = true;
    this.clouds.position.set(this.camera.position.x, 820, this.camera.position.z);
    // world-locked clouds (plane follows the camera, texture compensates) + slow wind drift
    this.cloudMat.uniforms.offset.value.set((this.camera.position.x / 7600) * 3 + this.elapsed * 0.0015, (-this.camera.position.z / 7600) * 3 + this.elapsed * 0.0006);
    this.updateStreetLights(dt);
    this.post.update(dt, { night: this.night, sunset: this.sunsetK || 0, speed: v.speed, playing });
    if (this.post.enabled) this.post.composer.render(); else this.renderer.render(this.scene, this.camera);
    inp.endFrame();

    // fps
    this.fpsAcc += dt; this.fpsN++;
    if (this.fpsAcc > 0.5) {
      this.fps = Math.round(this.fpsN / this.fpsAcc); this.fpsAcc = 0; this.fpsN = 0;
      // if the game can't hold ~30 fps while driving, drop the expensive extras so steering stays responsive
      if (playing && !this.autoLowered && this.eco.data.settings.autoQuality !== false) {
        this.slowT = this.fps < 34 ? (this.slowT || 0) + 0.5 : 0;
        if (this.slowT > 3) { this.slowT = -2; this.lowerQuality(); }
      }
    }
  }

  /** car reflections: render ONE cube face per frame (round-robin) instead of six */
  updateReflections(v) {
    const r = this.renderer, cam = this.cubeCam;
    v.rig.group.visible = false; this.effects.points.visible = false;
    cam.position.set(v.pos.x, v.y + 0.8, v.pos.z);
    cam.updateMatrixWorld(true);
    if (!this.cubeReady) { cam.update(r, this.scene); this.cubeReady = true; }
    else {
      const prev = r.getRenderTarget();
      const faces = this.quality === 'high' ? 2 : 1;
      for (let k = 0; k < faces; k++) {
        const f = (this.cubeFace = ((this.cubeFace || 0) + 1) % 6);
        r.setRenderTarget(this.cubeRT, f);
        r.render(this.scene, cam.children[f]);
        if (f === 5) this.cubeRT.texture.needsPMREMUpdate = true;
      }
      r.setRenderTarget(prev);
    }
    v.rig.group.visible = true; this.effects.points.visible = true;
  }

  /** step down one notch of visual cost; called repeatedly while the frame rate stays low */
  lowerQuality() {
    this.perfLevel = (this.perfLevel || 0) + 1;
    const L = this.perfLevel;
    if (L === 1) {
      if (this.cubeCam) { this.scene.remove(this.cubeCam); this.cubeCam = null; this.cubeRT = null; this.collectEnvMats(); this.assignEnv(); }
      this.shadowEvery = 3;
      this.sun.shadow.mapSize.set(1024, 1024); if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
    } else if (L === 2) {
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 0.75));
      this.onResize();
      if (this.post.bloom) this.post.bloom.enabled = false;
    } else if (L === 3) {
      this.renderer.setPixelRatio(0.6); this.onResize();
      if (this.post.enabled) this.post.enabled = false;
      this.world.lampMesh.cones.visible = false; this.world.conesOff = true;
    } else { this.autoLowered = true; return; }
    this.hud.toast(`Graphics lowered automatically for smoother driving (step ${L}/3) — change in Settings`, 'info');
  }

  /** a pool of real spotlights that follows the car between the nearest lamp posts, + a glow on every lamp */
  setupStreetLights() {
    const lamps = this.world.lamps;
    this.lampHeads = lamps.map((l) => ({ x: l.x + Math.sin(l.ang) * 2.47, y: (l.y || 0) + 7.95, z: l.z + Math.cos(l.ang) * 2.47 }));
    this.world.onLampBroken = (i) => {
      this.lampHeads[i].dead = true;
      const pa = this.lampGlow.geometry.attributes.position; pa.setY(i, -1000); pa.needsUpdate = true;
      this.lampTimer = 0;
    };
    const n = this.quality === 'low' ? 4 : this.quality === 'high' ? 12 : 8;
    this.lampLights = [];
    for (let i = 0; i < n; i++) {
      const s = new THREE.SpotLight(0xffc98a, 0, 30, 0.92, 0.8, 1.6);
      s.castShadow = false;
      this.scene.add(s); this.scene.add(s.target);
      this.lampLights.push(s);
    }
    const pos = new Float32Array(this.lampHeads.length * 3);
    this.lampHeads.forEach((h, i) => { pos[i * 3] = h.x; pos[i * 3 + 1] = h.y - 0.1; pos[i * 3 + 2] = h.z; });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.lampGlow = new THREE.Points(g, new THREE.PointsMaterial({ size: 3.2, map: starsTexture(), color: 0xffd7a0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, toneMapped: false }));
    this.lampGlow.frustumCulled = false;
    this.scene.add(this.lampGlow);
    this.lampTimer = 0;
  }
  updateStreetLights(dt) {
    const v = this.vehicle, on = this.night;
    this.lampGlow.material.opacity = on * 0.95;
    this.lampTimer -= dt;
    if (this.lampTimer <= 0) {
      this.lampTimer = 0.25;
      const px = v.pos.x, pz = v.pos.z;
      const near = [];
      for (let i = 0; i < this.lampHeads.length; i++) { const h = this.lampHeads[i]; if (h.dead) continue; const d2 = (h.x - px) ** 2 + (h.z - pz) ** 2; if (d2 < 160 * 160) near.push([d2, i]); }
      near.sort((a, b) => a[0] - b[0]); near.length = Math.min(near.length, this.lampLights.length);
      this.lampLights.forEach((s, k) => { if (k >= near.length) s.userData.fade = 0; });
      near.forEach(([d2, i], k) => {
        const h = this.lampHeads[i], s = this.lampLights[k];
        s.position.set(h.x, h.y, h.z); s.target.position.set(h.x, h.y - 8, h.z); s.target.updateMatrixWorld();
        s.userData.fade = Math.min(1, Math.max(0, (140 - Math.sqrt(d2)) / 40)); // fade far ones out to avoid popping
      });
    }
    for (const s of this.lampLights) s.intensity = on * 60 * (s.userData.fade ?? 0);
  }

  updateCarLights() {
    const v = this.vehicle, rig = v.rig; if (!rig) return;
    const on = v.headlights;
    for (const m of rig.refs.headlightMats) m.emissiveIntensity = on ? 3.2 : 0.45;
    for (const s of rig.spots) s.intensity = on ? 70 : 0;
    rig.refs.brake.emissiveIntensity = v.braking && this.state === 'play' ? 5 : on ? 1.4 : 0.25;
    if (rig.underglow.visible) rig.underglow.material.opacity = 0.45 + this.night * 0.5;
  }
}

const game = new Game();
window.__game = game;
game.start().catch((e) => {
  console.error(e);
  if (game.loader) game.loader.error('Something went wrong while loading: ' + e.message);
  else document.getElementById('load-text').textContent = 'Error: ' + e.message;
});
