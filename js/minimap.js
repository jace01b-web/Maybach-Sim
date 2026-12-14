// ─────────────────────────────────────────────────────────────
//  Minimap (rotating, player-centred) and full-screen map
// ─────────────────────────────────────────────────────────────
export class Minimap {
  constructor(world) {
    this.world = world;
    this.cv = document.getElementById('minimap');
    this.c = this.cv.getContext('2d');
    this.big = document.getElementById('bigmap-canvas');
    this.bc = this.big.getContext('2d');
    this.range = 260; // metres shown across radius
    this.waypoint = null;
    this.big.addEventListener('click', (e) => {
      const r = this.big.getBoundingClientRect();
      const m = world.map;
      // canvas is drawn rotated 180° (north up, east right)
      const px = (1 - (e.clientX - r.left) / r.width) * m.size, py = (1 - (e.clientY - r.top) / r.height) * m.size;
      const x = px / m.scale - m.ext, z = py / m.scale - m.ext;
      this.waypoint = this.waypoint && Math.hypot(this.waypoint.x - x, this.waypoint.z - z) < 30 ? null : { x, z, color: '#ff5a5a', label: 'Waypoint' };
      this.drawBig(this._last);
    });
  }

  _markers(ctx) {
    const list = [];
    for (const o of ctx.offers) list.push({ x: o.x, z: o.z, color: o.premium ? '#c88cff' : '#f2c66d', r: 6, ring: true });
    if (ctx.job && ctx.job.phase !== 'boarding') list.push({ x: ctx.job.dest.x, z: ctx.job.dest.z, color: '#6fd3ff', r: 7, ring: true });
    for (const g of this.world.gasStations) list.push({ x: g.x, z: g.z, color: '#d6b36a', r: 4, icon: 'F' });
    if (this.waypoint) list.push({ ...this.waypoint, r: 6, ring: true });
    return list;
  }

  draw(v, ctx) {
    const c = this.c, S = this.cv.width, h = S / 2;
    const m = this.world.map;
    const k = h / this.range;            // px per metre on the minimap
    const zoom = k / m.scale;            // minimap px per map-texture px
    c.save();
    c.clearRect(0, 0, S, S);
    c.beginPath(); c.arc(h, h, h, 0, Math.PI * 2); c.clip();
    c.fillStyle = '#16181a'; c.fillRect(0, 0, S, S);
    c.translate(h, h);
    c.rotate(Math.PI + v.yaw); // car heading up, car-left on screen-left (pure rotation)
    const px = (v.pos.x + m.ext) * m.scale, pz = (v.pos.z + m.ext) * m.scale;
    c.drawImage(m.canvas, -px * zoom, -pz * zoom, m.size * zoom, m.size * zoom);
    // traffic
    c.fillStyle = 'rgba(230,230,230,0.75)';
    ctx.traffic.forEachCar((x, z) => {
      const dx = (x - v.pos.x) * k, dz = (z - v.pos.z) * k;
      if (dx * dx + dz * dz < h * h) { c.fillRect(dx - 1.8, dz - 1.8, 3.6, 3.6); }
    });
    // markers (clamped to rim)
    for (const mk of this._markers(ctx)) {
      let dx = (mk.x - v.pos.x) * k, dz = (mk.z - v.pos.z) * k;
      const d = Math.hypot(dx, dz);
      const edge = d > h - 10;
      if (edge) { dx *= (h - 10) / d; dz *= (h - 10) / d; }
      c.fillStyle = mk.color;
      c.beginPath(); c.arc(dx, dz, edge ? 4 : mk.r * 0.8, 0, Math.PI * 2); c.fill();
      if (mk.ring && !edge) { c.strokeStyle = mk.color; c.lineWidth = 1.5; c.beginPath(); c.arc(dx, dz, mk.r + 3, 0, Math.PI * 2); c.stroke(); }
    }
    // tokens (only nearby, as a hint)
    c.fillStyle = '#ffd27a';
    for (const t of ctx.tokens) {
      const dx = (t.position.x - v.pos.x) * k, dz = (t.position.z - v.pos.z) * k;
      if (dx * dx + dz * dz < (h * 0.8) ** 2) { c.save(); c.translate(dx, dz); c.rotate(Math.PI / 4); c.fillRect(-3, -3, 6, 6); c.restore(); }
    }
    c.restore();
    // player arrow (always centre, pointing up)
    c.fillStyle = '#f4efe6'; c.strokeStyle = '#0a0a0a'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(h, h - 9); c.lineTo(h + 6.5, h + 7); c.lineTo(h, h + 3.5); c.lineTo(h - 6.5, h + 7); c.closePath(); c.fill(); c.stroke();
    // vignette rim
    const g = c.createRadialGradient(h, h, h * 0.72, h, h, h);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.55)');
    c.fillStyle = g; c.fillRect(0, 0, S, S);
    // zoom out at speed
    this.range += ((180 + v.speed * 5) - this.range) * 0.02;
  }

  drawBig(ctx) {
    if (!ctx) return;
    this._last = ctx;
    const c = this.bc, S = this.big.width, m = this.world.map, k = S / m.size;
    c.clearRect(0, 0, S, S);
    c.save();
    // texture has +x right, +z down; world north is +z and east is -x → rotate 180°
    c.translate(S, S); c.scale(-1, -1);
    c.drawImage(m.canvas, 0, 0, S, S);
    const tp = (x, z) => [(x + m.ext) * m.scale * k, (z + m.ext) * m.scale * k];
    c.fillStyle = 'rgba(230,230,230,0.6)';
    ctx.traffic.forEachCar((x, z) => { const [px, py] = tp(x, z); c.fillRect(px - 1.5, py - 1.5, 3, 3); });
    for (const t of ctx.tokens) { const [px, py] = tp(t.position.x, t.position.z); c.save(); c.translate(px, py); c.rotate(Math.PI / 4); c.fillStyle = '#ffd27a'; c.fillRect(-4, -4, 8, 8); c.restore(); }
    for (const mk of this._markers(ctx)) {
      const [px, py] = tp(mk.x, mk.z);
      c.fillStyle = mk.color; c.beginPath(); c.arc(px, py, mk.r + 1, 0, Math.PI * 2); c.fill();
      if (mk.ring) { c.strokeStyle = mk.color; c.lineWidth = 2; c.beginPath(); c.arc(px, py, mk.r + 6, 0, Math.PI * 2); c.stroke(); }
    }
    // player
    const v = ctx.vehicle; const [px, py] = tp(v.pos.x, v.pos.z);
    c.translate(px, py); c.rotate(Math.PI - v.yaw);
    c.fillStyle = '#ffffff'; c.strokeStyle = '#000'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, -12); c.lineTo(8, 9); c.lineTo(0, 4); c.lineTo(-8, 9); c.closePath(); c.fill(); c.stroke();
    c.restore();
    // compass label
    c.fillStyle = '#d8b878'; c.font = '700 14px Inter'; c.textAlign = 'center';
    c.fillText('N', S / 2, 20);
  }
}
