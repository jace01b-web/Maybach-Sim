// ─────────────────────────────────────────────────────────────
//  HUD: speedometer, wallet, level, toasts, job panel, compass
// ─────────────────────────────────────────────────────────────
import { DRIVE_MODES, BOUNCE_PATTERNS } from './vehicle.js';
import { CAM_NAMES } from './camera.js';

const $ = (id) => document.getElementById(id);
const fmt = (n) => Math.round(n).toLocaleString('en-US');
const SVGNS = 'http://www.w3.org/2000/svg';
const iconEl = (id, cls = '') => {
  const s = document.createElementNS(SVGNS, 'svg'); s.setAttribute('class', 'ic ' + cls);
  const u = document.createElementNS(SVGNS, 'use'); u.setAttribute('href', '#i-' + id); s.appendChild(u);
  return s;
};
const TOAST_ICONS = { gold: 'star', warn: 'warn', info: 'info', '': 'check' };
/** text with ◆ turned into the token icon and "Press E"/"Hold E" into a keycap (built with DOM nodes, no innerHTML) */
function richText(el, text) {
  const parts = String(text).split(/(◆|\b(?:Press|Hold) E\b)/);
  for (const p of parts) {
    if (!p) continue;
    if (p === '◆') el.appendChild(iconEl('token', 'tok'));
    else if (/^(Press|Hold) E$/.test(p)) { el.appendChild(document.createTextNode(p.slice(0, -1))); const k = document.createElement('kbd'); k.textContent = 'E'; el.appendChild(k); }
    else el.appendChild(document.createTextNode(p));
  }
}

export class HUD {
  constructor(eco) {
    this.eco = eco;
    this.el = $('hud');
    this.speedo = $('speedo');
    this.sctx = this.speedo.getContext('2d');
    this.shownCash = eco.data.cash;
    this.units = 'kmh';
    this.prompt = null;
    this.toastCount = 0;
    this.hintTimer = 0;
    this.resultTimer = 0;
    this._last = {};
  }

  show(v) { this.el.classList.toggle('hidden', !v); }

  toast(text, kind = '') {
    const box = $('toasts');
    while (box.children.length > 3) box.firstChild.remove();
    const d = document.createElement('div');
    d.className = 'toast ' + kind;
    d.appendChild(iconEl(TOAST_ICONS[kind] || 'info'));
    const sp = document.createElement('span'); richText(sp, text); d.appendChild(sp);
    box.appendChild(d);
    setTimeout(() => d.classList.add('out'), 3600);
    setTimeout(() => d.remove(), 4100);
  }

  popup(text, kind = '') {
    const box = $('popups');
    const d = document.createElement('div');
    d.className = 'popup ' + kind;
    d.textContent = text;
    d.style.left = (8 + Math.random() * 40) + 'px';
    box.appendChild(d);
    setTimeout(() => d.remove(), 1700);
  }

  setPrompt(t) {
    if (t === this.prompt) return;
    this.prompt = t;
    const p = $('prompt');
    p.classList.toggle('hidden', !t);
    if (t) { p.textContent = ''; richText(p, t); }
  }

  setJob(j) {
    const box = $('job');
    box.classList.toggle('hidden', !j);
    if (!j) return;
    this._set('j-vip', j.vip);
    this._set('j-title', j.title + (j.premium ? ' · premium client' : ''));
    this._set('j-eyebrow', j.premium ? 'Premium chauffeur job' : 'Chauffeur job');
    this._set('j-dest', j.phase === 'boarding' ? 'Boarding…' : j.place);
    const tEl = $('j-time');
    const t = Math.max(0, j.time);
    tEl.textContent = j.time < 0 ? 'Late' : `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
    tEl.classList.toggle('late', j.time < 20);
    const c = $('j-comfort');
    c.style.width = j.comfort + '%';
    c.style.background = j.comfort > 75 ? '#79d98b' : j.comfort > 45 ? '#e8c36a' : '#ff6464';
  }

  setJobDistance(d) { this._set('j-dist', d == null ? '—' : this.dist(d)); }

  jobResult(r) {
    const el = $('result');
    const stars = Math.max(1, Math.round(r.comfort / 20));
    const star = (on) => `<svg class="ic ${on ? 'on' : ''}"><use href="#i-star"/></svg>`;
    el.innerHTML = `<div class="r-eyebrow">${r.premium ? 'Premium job complete' : 'Job complete'}</div>
      <h3>${r.vip}</h3><div class="muted small">Arrived at ${r.place}</div>
      <div class="big">+$${fmt(r.pay + r.tip)}</div>
      <div class="stars">${Array.from({ length: 5 }, (_, i) => star(i < stars)).join('')}</div>
      <div class="rows"><div><span>Fare</span><b>$${fmt(r.pay)}</b></div><div><span>Tip</span><b>${r.tip ? '$' + fmt(r.tip) : '—'}</b></div>
      <div><span>Comfort</span><b>${r.comfort}%</b></div><div><span>Timing</span><b>${r.timeFactor > 1 ? 'Early ×1.25' : r.timeFactor < 1 ? 'Late ×0.6' : 'On time'}</b></div></div>`;
    el.classList.remove('hidden');
    this.resultTimer = 5;
  }

  _set(id, txt) { if (this._last[id] !== txt) { this._last[id] = txt; $(id).textContent = txt; } }

  speed(ms) { return this.units === 'mph' ? ms * 2.23694 : ms * 3.6; }
  dist(m) { return this.units === 'mph' ? (m > 400 ? (m / 1609).toFixed(2) + ' mi' : Math.round(m * 1.094) + ' yd') : (m > 1000 ? (m / 1000).toFixed(2) + ' km' : Math.round(m) + ' m'); }

  update(dt, v, ctx) {
    const d = this.eco.data;
    // cash ticker
    const diff = d.cash - this.shownCash;
    this.shownCash += Math.abs(diff) < 1 ? diff : diff * Math.min(1, dt * 6);
    this._set('h-cash', fmt(this.shownCash));
    this._set('h-tokens', String(d.tokens));
    const lp = this.eco.levelProgress;
    this._set('h-level', String(lp.level));
    $('h-xp').style.width = (lp.frac * 100).toFixed(1) + '%';
    const ringOff = (119.4 * (1 - lp.frac)).toFixed(1);
    if (this._ring !== ringOff) { this._ring = ringOff; $('h-xp-ring').style.strokeDashoffset = ringOff; }
    const st = $('h-streak');
    this._set('h-streak', '×' + this.eco.streak.toFixed(2));
    st.classList.toggle('lost', this.eco.streak <= 1);

    // fuel
    const fr = v.fuel / v.tankSize;
    const fb = $('h-fuel');
    fb.style.width = (fr * 100).toFixed(1) + '%';
    fb.classList.toggle('low', fr < 0.15);
    this._set('h-fuel-l', Math.ceil(v.fuel) + ' L');
    this._set('h-mode', DRIVE_MODES[v.mode].name.replace(' (ESP off)', ''));
    this._set('h-cam', CAM_NAMES[ctx.camMode]);
    $('h-lights').className = v.headlights ? 'on' : 'dim';
    $('h-bounce').className = v.bounceMode ? 'on' : 'dim';
    this.updateBodyControl(v);
    this._set('clock', ctx.clock);
    if (ctx.fps != null) { $('fps').classList.remove('hidden'); this._set('fps', ctx.fps + ' fps'); } else $('fps').classList.add('hidden');

    // compass to objective
    const comp = $('compass');
    if (ctx.objective) {
      comp.classList.remove('hidden');
      const o = ctx.objective;
      const dx = o.x - v.pos.x, dz = o.z - v.pos.z;
      const ang = Math.atan2(dx, dz) - v.yaw; // relative to car heading; positive = to the left
      $('c-arrow').style.transform = `rotate(${(-ang * 180 / Math.PI - 90).toFixed(1)}deg)`;
      this._set('c-label', o.label);
      const dist = Math.hypot(dx, dz);
      this._set('c-dist', this.dist(dist));
      this.setJobDistance(dist);
    } else { comp.classList.add('hidden'); this.setJobDistance(null); }

    // hint fades after a while
    this.hintTimer += dt;
    if (this.hintTimer > 25) $('hint-card').style.opacity = 0;
    if (this.hintTimer > 27) $('hint-card').classList.add('hidden');

    if (this.resultTimer > 0) { this.resultTimer -= dt; if (this.resultTimer <= 0) $('result').classList.add('hidden'); }

    this.drawSpeedo(v);
  }

  /** drift meter: live angle and the cash the current drift is worth */
  setDrift(d) {
    const el = $('drift');
    if (!d) { if (!this._driftHidden) { this._driftHidden = true; el.classList.add('hidden'); } return; }
    if (this._driftHidden !== false) { this._driftHidden = false; el.classList.remove('hidden'); }
    this._set('d-ang', Math.round(d.angle * 57.3) + '°');
    this._set('d-cash', '+$' + fmt(d.cash));
    el.classList.toggle('idle', !d.live);
  }

  /** E-Active Body Control card: a little side view of the car that moves with the real actuators */
  updateBodyControl(v) {
    const show = v.bounceMode || v.bounceAmp > 0.02;
    if (show !== this._abcShown) { this._abcShown = show; $('abc').classList.toggle('hidden', !show); }
    if (!show) return;
    const pat = v.bouncePattern % BOUNCE_PATTERNS.length;
    this._set('abc-title', BOUNCE_PATTERNS[pat]);
    const sub = !v.bounceMode ? 'Settling' : v.speed >= 6 ? 'Slow to under 20 km/h to start' : v.bounceAmp < 0.98 ? 'Starting up' :
      pat === 0 ? 'Rocking the body to free the car' : 'Active body control demo';
    this._set('abc-sub', sub);
    // body offset in px: ±5 cm ≈ ±6 px; pitch and roll shown as a tilt of the side view
    const y = -v.actH * 120, rot = (-v.actP * 180 / Math.PI) * 2.2, sq = 1 - Math.abs(v.actR) * 2.5;
    $('abc-body').setAttribute('transform', `translate(0 ${y.toFixed(2)}) rotate(${rot.toFixed(2)} 80 40) translate(80 40) scale(1 ${sq.toFixed(3)}) translate(-80 -40)`);
    const vel = v.actH - (this._lastH ?? v.actH); this._lastH = v.actH;
    $('abc-arrows').setAttribute('transform', vel < 0 ? 'rotate(180 80 8)' : '');
    $('abc-arrows').style.opacity = Math.min(1, Math.abs(vel) * 400).toFixed(2);
  }

  drawSpeedo(v) {
    const c = this.sctx, W = 300, cx = 150, cy = 150;
    c.clearRect(0, 0, W, W);
    const mph = this.units === 'mph';
    const max = mph ? 180 : 280;
    const spd = Math.abs(this.speed(v.forwardSpeed));
    this.spdS = this.spdS == null ? spd : this.spdS + (spd - this.spdS) * 0.35;   // needle eases instead of twitching
    const a0 = Math.PI * 0.75, a1 = Math.PI * 2.25;
    // dial face: night-cabin glass
    const g = c.createRadialGradient(cx, cy - 30, 20, cx, cy, 142);
    g.addColorStop(0, 'rgba(26,34,56,0.92)'); g.addColorStop(0.7, 'rgba(11,15,26,0.88)'); g.addColorStop(1, 'rgba(7,10,18,0.6)');
    c.fillStyle = g; c.beginPath(); c.arc(cx, cy, 140, 0, Math.PI * 2); c.fill();
    // bezel: the coachline (a thick and a thin rose-gold ring)
    const bz = c.createLinearGradient(0, 0, W, W);
    bz.addColorStop(0, '#f0d6b2'); bz.addColorStop(0.5, '#a77f58'); bz.addColorStop(1, '#d8b38a');
    c.strokeStyle = bz; c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, 140, 0, Math.PI * 2); c.stroke();
    c.globalAlpha = 0.45; c.lineWidth = 0.8; c.beginPath(); c.arc(cx, cy, 135.5, 0, Math.PI * 2); c.stroke(); c.globalAlpha = 1;
    // ticks
    const minorStep = mph ? 5 : 10, majorStep = mph ? 20 : 40;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let sp = 0; sp <= max; sp += minorStep) {
      const a = a0 + (a1 - a0) * (sp / max);
      const major = sp % majorStep === 0, lit = sp <= this.spdS;
      const r0 = major ? 113 : 119, r1 = 126;
      c.strokeStyle = lit ? (major ? '#f0d6b2' : 'rgba(216,179,138,0.75)') : (major ? 'rgba(239,231,218,0.8)' : 'rgba(239,231,218,0.28)');
      c.lineWidth = major ? 2 : 1;
      c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); c.stroke();
      if (major) {
        c.fillStyle = lit ? '#f0d6b2' : 'rgba(239,231,218,0.62)'; c.font = '500 12px Inter, sans-serif';
        c.fillText(String(sp), cx + Math.cos(a) * 98, cy + Math.sin(a) * 98);
      }
    }
    // speed arc with a soft glow
    const as = a0 + (a1 - a0) * Math.min(1, this.spdS / max);
    if (this.spdS > 0.3) {
      const sg = c.createLinearGradient(0, W, W, 0);
      sg.addColorStop(0, '#a77f58'); sg.addColorStop(1, '#f6dfbd');
      c.save(); c.shadowColor = 'rgba(240,214,178,0.6)'; c.shadowBlur = 10;
      c.strokeStyle = sg; c.lineWidth = 3; c.lineCap = 'round';
      c.beginPath(); c.arc(cx, cy, 130.5, a0, as); c.stroke(); c.restore();
    }
    // rpm ring (inner, segmented)
    const rf = Math.min(1, v.rpm / (v.s ? v.s.redline : 6500));
    const r0 = Math.PI * 0.8, r1 = Math.PI * 2.2, segs = 28;
    c.lineWidth = 5; c.lineCap = 'butt';
    for (let i = 0; i < segs; i++) {
      const f0 = i / segs, f1 = (i + 0.72) / segs;
      const on = f0 < rf, red = f0 > 0.86;
      c.strokeStyle = on ? (red ? '#ff7a66' : 'rgba(216,179,138,0.9)') : (red ? 'rgba(255,122,102,0.22)' : 'rgba(239,231,218,0.08)');
      c.beginPath(); c.arc(cx, cy, 70, r0 + (r1 - r0) * f0, r0 + (r1 - r0) * f1); c.stroke();
    }
    // needle: slim, rose-gold, with a short tail
    c.save(); c.translate(cx, cy); c.rotate(as);
    c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 4;
    const ng = c.createLinearGradient(80, 0, 128, 0); ng.addColorStop(0, 'rgba(240,214,178,0)'); ng.addColorStop(1, '#fff1dc');
    c.strokeStyle = ng; c.lineWidth = 2.5; c.lineCap = 'round';
    c.beginPath(); c.moveTo(82, 0); c.lineTo(127, 0); c.stroke(); c.restore();
    // digital speed
    c.fillStyle = '#efe7da'; c.font = '600 54px Inter, sans-serif';
    c.fillText(String(Math.round(spd)), cx, cy - 6);
    c.fillStyle = 'rgba(142,149,166,0.95)'; c.font = '500 11px Inter, sans-serif';
    c.fillText(mph ? 'mph' : 'km/h', cx, cy + 26);
    // gear
    const gear = v.gear === -1 ? 'R' : (Math.abs(v.forwardSpeed) < 0.3 && v.throttle < 0.05 ? (v.manual ? 'M' + v.gear : 'N') : (v.manual ? 'M' : 'D') + v.gear);
    c.fillStyle = v.gear === -1 ? '#ff7a66' : '#d8b38a'; c.font = '600 19px Inter, sans-serif';
    c.fillText(gear, cx, cy + 58);
    c.fillStyle = 'rgba(142,149,166,0.8)'; c.font = '500 10px Inter, sans-serif';
    c.fillText(Math.round(v.rpm / 10) * 10 + ' rpm', cx, cy + 80);
  }
}
