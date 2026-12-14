// ─────────────────────────────────────────────────────────────
//  Procedural canvas textures (no image downloads needed)
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';

export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s |= 0; s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvas(w, h = w) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}

function finish(c, { repeat = true, srgb = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = aniso;
  return t;
}

function noiseFill(ctx, w, h, base, spread, r, alpha = 1, size = 1) {
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;
  for (let y = 0; y < h; y += size) for (let x = 0; x < w; x += size) {
    const n = (r() - 0.5) * spread;
    for (let yy = 0; yy < size; yy++) for (let xx = 0; xx < size; xx++) {
      const i = ((y + yy) * w + (x + xx)) * 4;
      d[i] = base[0] + n; d[i + 1] = base[1] + n; d[i + 2] = base[2] + n; d[i + 3] = 255 * alpha;
    }
  }
  ctx.putImageData(img, 0, 0);
}

export function asphaltTexture() {
  const [c, x] = canvas(512);
  const r = rng(11);
  noiseFill(x, 512, 512, [112, 112, 116], 30, r);
  // aggregate speckles
  for (let i = 0; i < 5000; i++) {
    const v = 70 + r() * 90;
    x.fillStyle = `rgba(${v},${v},${v + 3},${0.35 + r() * 0.4})`;
    x.fillRect(r() * 512, r() * 512, 1 + r() * 2, 1 + r() * 2);
  }
  // patches / stains
  for (let i = 0; i < 18; i++) {
    const g = x.createRadialGradient(0, 0, 0, 0, 0, 30 + r() * 70);
    const dark = r() > 0.5;
    g.addColorStop(0, dark ? 'rgba(20,20,22,0.18)' : 'rgba(110,110,110,0.10)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    x.save(); x.translate(r() * 512, r() * 512); x.fillStyle = g; x.fillRect(-100, -100, 200, 200); x.restore();
  }
  // cracks
  x.strokeStyle = 'rgba(25,25,25,0.35)'; x.lineWidth = 1;
  for (let i = 0; i < 8; i++) {
    x.beginPath(); let px = r() * 512, py = r() * 512; x.moveTo(px, py);
    for (let k = 0; k < 8; k++) { px += (r() - 0.5) * 40; py += (r() - 0.5) * 40; x.lineTo(px, py); }
    x.stroke();
  }
  return finish(c);
}

export function grassTexture() {
  const [c, x] = canvas(512);
  const r = rng(22);
  noiseFill(x, 512, 512, [200, 200, 200], 45, r, 1, 2);
  for (let i = 0; i < 9000; i++) {
    const v = 110 + r() * 110;
    x.strokeStyle = `rgba(${v},${v},${v},0.5)`;
    const px = r() * 512, py = r() * 512;
    x.beginPath(); x.moveTo(px, py); x.lineTo(px + (r() - 0.5) * 3, py - 2 - r() * 4); x.stroke();
  }
  for (let i = 0; i < 30; i++) {
    const g = x.createRadialGradient(0, 0, 0, 0, 0, 40 + r() * 80);
    g.addColorStop(0, r() > 0.5 ? 'rgba(90,90,90,0.18)' : 'rgba(210,210,210,0.14)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    x.save(); x.translate(r() * 512, r() * 512); x.fillStyle = g; x.fillRect(-120, -120, 240, 240); x.restore();
  }
  return finish(c, { srgb: true });
}

export function sidewalkTexture() {
  const [c, x] = canvas(256);
  const r = rng(33);
  noiseFill(x, 256, 256, [168, 166, 160], 14, r);
  x.strokeStyle = 'rgba(90,88,84,0.6)'; x.lineWidth = 2;
  for (let i = 0; i <= 4; i++) {
    x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 256); x.stroke();
    x.beginPath(); x.moveTo(0, i * 64); x.lineTo(256, i * 64); x.stroke();
  }
  return finish(c);
}

export function plazaTexture() {
  const [c, x] = canvas(256);
  const r = rng(34);
  noiseFill(x, 256, 256, [150, 140, 126], 16, r);
  x.strokeStyle = 'rgba(80,72,64,0.5)'; x.lineWidth = 1.5;
  for (let yy = 0; yy < 8; yy++) for (let xx = 0; xx < 4; xx++) {
    const off = (yy % 2) * 32;
    x.strokeRect(xx * 64 + off - 64, yy * 32, 64, 32);
    x.strokeRect(xx * 64 + off + 192, yy * 32, 64, 32);
  }
  return finish(c);
}

/** facade atlas: 8×8 windows (one texture repeat = 8 bays × 8 floors) */
export function facadeTextures(style, seed) {
  const W = 512;
  const [c, x] = canvas(W);
  const [e, ex] = canvas(W);
  const r = rng(seed);
  const cell = W / 8;
  const S = {
    glass: { wall: [38, 52, 66], frame: '#1d2731', win: ['#5d7d96', '#7b98ae', '#46637a'], pad: 2, lit: 0.32 },
    office: { wall: [178, 172, 160], frame: '#8f897d', win: ['#2b3a47', '#33434f', '#26323c'], pad: 12, lit: 0.38 },
    brick: { wall: [128, 66, 50], frame: '#6b3527', win: ['#2a2c30', '#30343a', '#24262b'], pad: 14, lit: 0.45 },
    modern: { wall: [52, 52, 56], frame: '#2a2a2e', win: ['#384858', '#2e3c4a', '#45586a'], pad: 6, lit: 0.36 },
    cream: { wall: [214, 202, 178], frame: '#a89a7e', win: ['#27333d', '#2f3d48', '#3a4a57'], pad: 14, lit: 0.42 },
  }[style];
  noiseFill(x, W, W, S.wall, style === 'brick' ? 30 : 12, r, 1, style === 'brick' ? 2 : 1);
  if (style === 'brick') {
    x.strokeStyle = 'rgba(60,30,20,0.35)';
    for (let yy = 0; yy < W; yy += 6) { x.beginPath(); x.moveTo(0, yy); x.lineTo(W, yy); x.stroke(); }
  }
  ex.fillStyle = '#000'; ex.fillRect(0, 0, W, W);
  for (let fy = 0; fy < 8; fy++) {
    // floor slab line
    x.fillStyle = 'rgba(0,0,0,0.18)'; x.fillRect(0, fy * cell, W, 3);
    for (let fx = 0; fx < 8; fx++) {
      const px = fx * cell + S.pad, py = fy * cell + S.pad * 0.8 + 4;
      const w = cell - S.pad * 2, h = cell - S.pad * 1.6 - 4;
      x.fillStyle = S.frame; x.fillRect(px - 2, py - 2, w + 4, h + 4);
      const g = x.createLinearGradient(px, py, px + w, py + h);
      const base = S.win[Math.floor(r() * S.win.length)];
      g.addColorStop(0, base); g.addColorStop(0.55, shade(base, 25)); g.addColorStop(1, shade(base, -10));
      x.fillStyle = g; x.fillRect(px, py, w, h);
      // blinds / mullion
      if (style !== 'glass') { x.fillStyle = 'rgba(0,0,0,0.35)'; x.fillRect(px + w / 2 - 1, py, 2, h); }
      if (r() < 0.25) { x.fillStyle = 'rgba(220,210,190,0.25)'; x.fillRect(px, py, w, h * (0.2 + r() * 0.5)); }
      // emissive
      if (r() < S.lit) {
        const warm = r() < 0.75;
        const v = 0.55 + r() * 0.45;
        ex.fillStyle = warm ? `rgba(255,${190 + r() * 40 | 0},${110 + r() * 50 | 0},${v})` : `rgba(${170 + r() * 50 | 0},${200 + r() * 40 | 0},255,${v})`;
        ex.fillRect(px, py, w, h);
        if (r() < 0.4) { ex.fillStyle = 'rgba(0,0,0,0.5)'; ex.fillRect(px, py, w, h * r() * 0.6); }
      }
    }
  }
  return { map: finish(c), emissive: finish(e) };
}

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const cl = (v) => Math.max(0, Math.min(255, v));
  const r = cl((n >> 16) + amt), g = cl(((n >> 8) & 255) + amt), b = cl((n & 255) + amt);
  return `rgb(${r},${g},${b})`;
}

export function roofTexture() {
  const [c, x] = canvas(256);
  noiseFill(x, 256, 256, [92, 92, 94], 18, rng(44), 1, 2);
  x.strokeStyle = 'rgba(40,40,40,0.4)';
  for (let i = 0; i < 256; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 256); x.stroke(); }
  return finish(c);
}

export function radialTexture(inner = 'rgba(255,255,255,1)', mid = 'rgba(255,255,255,0.35)') {
  const [c, x] = canvas(128);
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, inner); g.addColorStop(0.4, mid); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return finish(c, { repeat: false });
}

export function smokeTexture() {
  const [c, x] = canvas(128);
  const r = rng(55);
  for (let i = 0; i < 26; i++) {
    const px = 64 + (r() - 0.5) * 50, py = 64 + (r() - 0.5) * 50, rad = 14 + r() * 30;
    const g = x.createRadialGradient(px, py, 0, px, py, rad);
    g.addColorStop(0, 'rgba(255,255,255,0.22)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  }
  return finish(c, { repeat: false });
}

export function barkTexture() {
  const [c, x] = canvas(64, 128);
  noiseFill(x, 64, 128, [90, 70, 52], 30, rng(66), 1, 2);
  return finish(c);
}

export function starsTexture() {
  const [c, x] = canvas(32);
  const g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.6)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 32, 32);
  return finish(c, { repeat: false });
}

// ─── v1.1 additions: Vice-City-style details ─────────────────
/** pastel art-deco facade (pink / mint / blue) */
export function decoFacade(wallHex, seed) {
  const W = 512;
  const [c, x] = canvas(W); const [e, ex] = canvas(W);
  const r = rng(seed);
  x.fillStyle = wallHex; x.fillRect(0, 0, W, W);
  noiseFill2(x, W, 10, r);
  ex.fillStyle = '#000'; ex.fillRect(0, 0, W, W);
  const cell = W / 8;
  for (let fy = 0; fy < 8; fy++) {
    // white deco banding between floors
    x.fillStyle = 'rgba(255,255,255,0.55)'; x.fillRect(0, fy * cell, W, 5);
    x.fillStyle = 'rgba(0,0,0,0.08)'; x.fillRect(0, fy * cell + 5, W, 2);
    for (let fx = 0; fx < 8; fx++) {
      const px = fx * cell + 12, py = fy * cell + 16, w = cell - 24, h = cell - 26;
      x.fillStyle = '#f4f1ea'; x.fillRect(px - 3, py - 3, w + 6, h + 6);
      const g = x.createLinearGradient(px, py, px, py + h);
      g.addColorStop(0, '#5f8fa8'); g.addColorStop(1, '#203845');
      x.fillStyle = g; x.fillRect(px, py, w, h);
      x.fillStyle = 'rgba(255,255,255,0.8)'; x.fillRect(px + w / 2 - 1, py, 2, h);
      if (r() < 0.4) { ex.fillStyle = `rgba(255,${200 + r() * 40 | 0},${140 + r() * 40 | 0},${0.6 + r() * 0.4})`; ex.fillRect(px, py, w, h); }
    }
  }
  return { map: finish(c), emissive: finish(e) };
}
function noiseFill2(x, W, amt, r) {
  const img = x.getImageData(0, 0, W, W), d = img.data;
  for (let i = 0; i < d.length; i += 4) { const n = (r() - 0.5) * amt; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  x.putImageData(img, 0, 0);
}

/** ground-floor shops: 4 units per texture repeat (16 m) */
export function storefrontTextures() {
  const W = 1024, H = 256;
  const [c, x] = canvas(W, H); const [e, ex] = canvas(W, H);
  const r = rng(808);
  const names = ['CAFÉ', 'BOUTIQUE', 'DELI', 'PHARMACY', 'GELATO', 'BAR', 'SALON', 'BOOKS', 'SUSHI', 'GALLERY', 'TAILOR', 'FLORIST'];
  const awn = ['#c0392b', '#1f6f8b', '#2e7d32', '#f0b429', '#8e44ad', '#e67e22', '#16a085', '#d35400'];
  const neon = ['#ff3d9a', '#33e1ff', '#ffb347', '#b26bff', '#7dff6a'];
  ex.fillStyle = '#000'; ex.fillRect(0, 0, W, H);
  for (let k = 0; k < 4; k++) {
    const X = k * 256;
    x.fillStyle = ['#d9d2c5', '#3a3633', '#c8b9a6', '#e8e4dc'][k]; x.fillRect(X, 0, 256, H);
    // sign board
    const sc = neon[Math.floor(r() * neon.length)];
    x.fillStyle = '#16181b'; x.fillRect(X + 16, 14, 224, 46);
    x.font = 'bold 30px Georgia'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const nm = names[Math.floor(r() * names.length)];
    x.fillStyle = sc; x.fillText(nm, X + 128, 38);
    ex.font = 'bold 30px Georgia'; ex.textAlign = 'center'; ex.textBaseline = 'middle'; ex.fillStyle = sc; ex.fillText(nm, X + 128, 38);
    // awning
    const ac = awn[Math.floor(r() * awn.length)];
    for (let s = 0; s < 8; s++) { x.fillStyle = s % 2 ? ac : '#f3efe6'; x.fillRect(X + 10 + s * 29.5, 66, 29.5, 26); }
    x.fillStyle = 'rgba(0,0,0,0.25)'; x.fillRect(X + 10, 92, 236, 6);
    // window + door
    const gw = x.createLinearGradient(0, 100, 0, 246);
    gw.addColorStop(0, '#2b3a44'); gw.addColorStop(1, '#0f1418');
    x.fillStyle = '#111'; x.fillRect(X + 14, 100, 228, 146);
    x.fillStyle = gw; x.fillRect(X + 18, 104, 150, 138); x.fillRect(X + 176, 104, 62, 138);
    // interior hints
    for (let i = 0; i < 5; i++) { x.fillStyle = `rgba(${180 + r() * 60 | 0},${150 + r() * 60 | 0},${110 + r() * 50 | 0},0.25)`; x.fillRect(X + 26 + r() * 120, 150 + r() * 70, 10 + r() * 30, 20 + r() * 30); }
    x.fillStyle = 'rgba(255,255,255,0.12)'; x.beginPath(); x.moveTo(X + 18, 104); x.lineTo(X + 70, 104); x.lineTo(X + 18, 190); x.fill();
    // emissive: lit shop window
    const eg = ex.createLinearGradient(0, 104, 0, 242);
    eg.addColorStop(0, 'rgba(255,214,150,0.95)'); eg.addColorStop(1, 'rgba(255,170,90,0.6)');
    ex.fillStyle = eg; ex.fillRect(X + 18, 104, 150, 138); ex.fillStyle = 'rgba(255,200,130,0.7)'; ex.fillRect(X + 176, 104, 62, 138);
  }
  return { map: finish(c), emissive: finish(e) };
}

export function frondTexture() {
  const [c, x] = canvas(128, 512);
  x.clearRect(0, 0, 128, 512);
  x.strokeStyle = '#5c6b2a'; x.lineWidth = 4;
  x.beginPath(); x.moveTo(64, 0); x.lineTo(64, 512); x.stroke();
  const r = rng(91);
  for (let y = 8; y < 500; y += 7) {
    const t = y / 512, len = 58 * Math.sin(Math.PI * Math.min(1, t * 1.15 + 0.05));
    for (const s of [-1, 1]) {
      const g = 90 + r() * 60;
      x.strokeStyle = `rgb(${40 + r() * 30 | 0},${g | 0},${30 + r() * 20 | 0})`;
      x.lineWidth = 3.2;
      x.beginPath(); x.moveTo(64, y); x.quadraticCurveTo(64 + s * len * 0.5, y + 10, 64 + s * len, y + 26); x.stroke();
    }
  }
  return finish(c, { repeat: false });
}

export function palmBarkTexture() {
  const [c, x] = canvas(64, 256);
  x.fillStyle = '#8a7558'; x.fillRect(0, 0, 64, 256);
  const r = rng(92);
  for (let y = 0; y < 256; y += 8) {
    x.fillStyle = `rgba(60,45,30,${0.35 + r() * 0.3})`; x.fillRect(0, y, 64, 3);
    x.fillStyle = 'rgba(200,180,150,0.25)'; x.fillRect(0, y + 3, 64, 2);
  }
  return finish(c);
}

/** tileable ripple normal map (for water) */
export function waterNormalTexture() {
  const S = 256;
  const [c, x] = canvas(S);
  const hgt = new Float32Array(S * S);
  const waves = [];
  const r = rng(93);
  for (let i = 0; i < 18; i++) waves.push({ kx: Math.round((r() - 0.5) * 16), ky: Math.round((r() - 0.5) * 16), a: 0.3 + r(), p: r() * 6.28 });
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    let h = 0; for (const w of waves) h += w.a * Math.sin(((w.kx * i + w.ky * j) / S) * 6.283 + w.p);
    hgt[j * S + i] = h;
  }
  const img = x.createImageData(S, S);
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const hx = hgt[j * S + ((i + 1) % S)] - hgt[j * S + ((i - 1 + S) % S)];
    const hy = hgt[((j + 1) % S) * S + i] - hgt[((j - 1 + S) % S) * S + i];
    const nx = -hx * 0.35, ny = -hy * 0.35, nz = 1, l = Math.hypot(nx, ny, nz);
    const k = (j * S + i) * 4;
    img.data[k] = (nx / l * 0.5 + 0.5) * 255; img.data[k + 1] = (ny / l * 0.5 + 0.5) * 255; img.data[k + 2] = (nz / l * 0.5 + 0.5) * 255; img.data[k + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  return finish(c, { srgb: false });
}

/** tileable fbm cloud texture */
export function cloudTexture() {
  const S = 512;
  const [c, x] = canvas(S);
  const r = rng(94);
  const G = 16; const grid = [];
  const oct = [];
  for (let o = 0; o < 5; o++) {
    const n = G << o, g = new Float32Array(n * n);
    for (let i = 0; i < g.length; i++) g[i] = r();
    oct.push({ n, g });
  }
  const sample = (o, u, v) => {
    const { n, g } = oct[o];
    const x0 = u * n, y0 = v * n, ix = Math.floor(x0), iy = Math.floor(y0);
    let fx = x0 - ix, fy = y0 - iy; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    const a = g[(iy % n) * n + (ix % n)], b = g[(iy % n) * n + ((ix + 1) % n)], cc = g[((iy + 1) % n) * n + (ix % n)], d = g[((iy + 1) % n) * n + ((ix + 1) % n)];
    return a + (b - a) * fx + (cc - a) * fy + (a - b - cc + d) * fx * fy;
  };
  const img = x.createImageData(S, S);
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    let v = 0, amp = 0.5;
    for (let o = 0; o < 5; o++) { v += sample(o, i / S, j / S) * amp; amp *= 0.5; }
    v = v / 0.97;
    const a = Math.max(0, Math.min(1, (v - 0.5) * 3.2));
    const k = (j * S + i) * 4;
    const shade = 255 - (1 - a) * 40;
    img.data[k] = shade; img.data[k + 1] = shade; img.data[k + 2] = shade; img.data[k + 3] = a * a * 255;
  }
  x.putImageData(img, 0, 0);
  return finish(c);
}

export function foamTexture() {
  const [c, x] = canvas(256, 64);
  const r = rng(95);
  for (let i = 0; i < 400; i++) {
    const px = r() * 256, py = 10 + r() * 30 + Math.sin(px * 0.05) * 6, rad = 2 + r() * 7;
    const g = x.createRadialGradient(px, py, 0, px, py, rad);
    g.addColorStop(0, 'rgba(255,255,255,0.8)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(px - rad, py - rad, rad * 2, rad * 2);
  }
  return finish(c);
}

/** night-lit billboard ads (original brands) */
export function billboardTexture(k) {
  const W = 1024, H = 384;
  const [c, x] = canvas(W, H);
  const designs = [
    { bg: ['#0b1d3a', '#1d4f91'], t1: 'VICE FM 98.7', t2: 'LATE NIGHT • SOFT JAZZ • CITY POP', ac: '#ff4fa3' },
    { bg: ['#2b0e2f', '#8a2a66'], t1: 'AURELIA', t2: 'RESORT & SPA  —  OCEAN DRIVE', ac: '#ffd27a' },
    { bg: ['#101010', '#3a3a3a'], t1: 'NIGHT OWL DINER', t2: 'OPEN 24 HOURS  •  PIE & COFFEE', ac: '#5ee7ff' },
    { bg: ['#06281f', '#0f6b55'], t1: 'PACIFIC TRUST', t2: 'PRIVATE BANKING SINCE 1921', ac: '#e8d39a' },
    { bg: ['#3a0b0b', '#b0302a'], t1: 'SUNSET CINEMA', t2: 'MIDNIGHT SCREENINGS EVERY FRIDAY', ac: '#ffe3a1' },
    { bg: ['#141432', '#3b3b9a'], t1: 'CHAUFFEUR', t2: 'ARRIVE BEAUTIFULLY', ac: '#d8b878' },
  ];
  const d = designs[k % designs.length];
  const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, d.bg[0]); g.addColorStop(1, d.bg[1]);
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  const r = rng(300 + k);
  for (let i = 0; i < 6; i++) { x.strokeStyle = `rgba(255,255,255,${0.04 + r() * 0.05})`; x.lineWidth = 30 + r() * 60; x.beginPath(); x.moveTo(r() * W, 0); x.lineTo(r() * W, H); x.stroke(); }
  x.fillStyle = d.ac; x.fillRect(60, H - 70, W - 120, 6);
  x.textAlign = 'left'; x.textBaseline = 'middle';
  x.fillStyle = '#ffffff'; x.font = 'bold 120px Georgia'; x.fillText(d.t1, 60, H / 2 - 40);
  x.fillStyle = d.ac; x.font = '600 38px Arial'; x.fillText(d.t2, 64, H / 2 + 70);
  x.strokeStyle = 'rgba(255,255,255,0.25)'; x.lineWidth = 8; x.strokeRect(14, 14, W - 28, H - 28);
  return finish(c, { repeat: false });
}
