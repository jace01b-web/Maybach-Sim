// ─────────────────────────────────────────────────────────────
//  Input: keyboard, gamepad, touch
// ─────────────────────────────────────────────────────────────
export class Input {
  constructor() {
    this.keys = new Set();
    this.pressed = new Set();
    this.touch = { throttle: 0, brake: 0, steer: 0, handbrake: false, drift: false };
    this.state = { throttle: 0, brake: 0, steer: 0, handbrake: false, drift: false, shiftUp: false, shiftDown: false };
    this._steerKb = 0;
    this.mouse = { rmb: false, lmb: false, dx: 0, dy: 0, wheel: 0 };
    this.allowLeftDrag = false; // menu / garage turntable
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab', 'ShiftLeft', 'ShiftRight'].includes(e.code)) e.preventDefault();
      if (!this.keys.has(e.code)) this.pressed.add(e.code);
      this.keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => { this.keys.clear(); this.mouse.rmb = this.mouse.lmb = false; });
    const cv = document.getElementById('game');
    // Roblox-style: hold RIGHT mouse to orbit; cursor is locked/hidden while held
    window.addEventListener('mousedown', (e) => {
      if (e.target !== cv && e.target.closest && e.target.closest('button, a, select, input, .garage-panel, .card, .map-panel, .menu-nav')) return;
      if (e.button === 2) { this.mouse.rmb = true; if (e.target === cv) { try { cv.requestPointerLock && cv.requestPointerLock(); } catch (err) { /* ignore */ } } }
      if (e.button === 0) this.mouse.lmb = true;
    });
    window.addEventListener('contextmenu', (e) => { if (!e.target.closest || !e.target.closest('input, select')) e.preventDefault(); });
    window.addEventListener('mouseup', (e) => {
      if (e.button === 2) { this.mouse.rmb = false; if (document.pointerLockElement === cv) document.exitPointerLock(); }
      if (e.button === 0) this.mouse.lmb = false;
    });
    window.addEventListener('mousemove', (e) => {
      if (this.mouse.rmb || (this.mouse.lmb && this.allowLeftDrag)) {
        // ignore the occasional giant jump some browsers emit when pointer lock engages
        if (Math.abs(e.movementX) > 300 || Math.abs(e.movementY) > 300) return;
        this.mouse.dx += e.movementX; this.mouse.dy += e.movementY;
      }
    });
    document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement) this.mouse.rmb = false; });
    window.addEventListener('wheel', (e) => { if (e.target === cv || !e.target.closest || !e.target.closest('.g-body, .garage-panel, .card')) this.mouse.wheel += Math.sign(e.deltaY); }, { passive: true });
    cv.addEventListener('contextmenu', (e) => e.preventDefault());
    this.isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    if (this.isTouch) this.setupTouch();
  }

  setupTouch() {
    const wrap = document.getElementById('touch');
    wrap.classList.remove('hidden');
    const bind = (id, on, off) => {
      const el = document.getElementById(id);
      el.addEventListener('touchstart', (e) => { e.preventDefault(); on(); el.classList.add('on'); }, { passive: false });
      const end = (e) => { e.preventDefault(); off(); el.classList.remove('on'); };
      el.addEventListener('touchend', end, { passive: false }); el.addEventListener('touchcancel', end, { passive: false });
    };
    bind('t-gas', () => (this.touch.throttle = 1), () => (this.touch.throttle = 0));
    bind('t-brake', () => (this.touch.brake = 1), () => (this.touch.brake = 0));
    bind('t-hb', () => (this.touch.drift = true), () => (this.touch.drift = false));   // touch: drift button
    bind('t-left', () => (this.touch.steer = 1), () => (this.touch.steer = 0));
    bind('t-right', () => (this.touch.steer = -1), () => (this.touch.steer = 0));
    bind('t-cam', () => this.pressed.add('KeyC'), () => {});
  }

  down(...codes) { return codes.some((c) => this.keys.has(c)); }
  hit(code) { return this.pressed.has(code); }

  update(dt) {
    const k = (...c) => this.down(...c);
    let thr = k('KeyW', 'ArrowUp') ? 1 : 0;
    let brk = k('KeyS', 'ArrowDown') ? 1 : 0;
    let steerT = (k('KeyA', 'ArrowLeft') ? 1 : 0) - (k('KeyD', 'ArrowRight') ? 1 : 0);
    let hb = k('Space');
    let drift = k('ShiftLeft', 'ShiftRight');
    // raw keyboard steering — the car itself does the (short) smoothing, so there's no double lag
    let steer = steerT;
    // gamepad
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const p of pads) {
      if (!p) continue;
      const ax = p.axes[0] || 0;
      if (Math.abs(ax) > 0.12) steer = -ax * Math.abs(ax) ** 0.5;
      const rt = p.buttons[7]?.value || 0, lt = p.buttons[6]?.value || 0;
      if (rt > 0.05) thr = Math.max(thr, rt);
      if (lt > 0.05) brk = Math.max(brk, lt);
      if (p.buttons[0]?.pressed) hb = true;
      if (p.buttons[5]?.pressed || p.buttons[2]?.pressed) drift = true;   // RB or X: drift
      const btn = (i, code) => { const b = p.buttons[i]?.pressed; if (b && !this['_pb' + i]) this.pressed.add(code); this['_pb' + i] = b; };
      btn(3, 'KeyC'); btn(9, 'Escape'); btn(1, 'KeyE'); btn(12, 'KeyE_UP'); btn(13, 'KeyQ_DN'); btn(4, 'KeyH');
      if (Math.abs(p.axes[2] || 0) > 0.2) this.mouse.dx += (p.axes[2]) * 12;
      break;
    }
    if (this.touch.throttle) thr = 1;
    if (this.touch.brake) brk = 1;
    if (this.touch.steer) steer = this.touch.steer;
    if (this.touch.handbrake) hb = true;
    if (this.touch.drift) drift = true;
    const s = this.state;
    s.throttle = thr; s.brake = brk; s.steer = steer; s.handbrake = hb; s.drift = drift;
    s.shiftUp = this.hit('KeyE_UP') || this.hit('KeyX');
    s.shiftDown = this.hit('KeyQ_DN') || this.hit('ControlRight') || this.hit('KeyZ');
    return s;
  }

  endFrame() { this.pressed.clear(); this.mouse.dx = 0; this.mouse.dy = 0; this.mouse.wheel = 0; }
}
