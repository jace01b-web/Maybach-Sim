// ─────────────────────────────────────────────────────────────
//  Asset loading that also works from file:// (double-clicking index.html).
//  Browsers block fetch()/XHR and WebGL textures from file://, so models and
//  textures are packed into small .js files ("asset packs") that register
//  themselves on window.__ASSETS. A normal <script> tag can load those anywhere.
// ─────────────────────────────────────────────────────────────
const store = (window.__ASSETS = window.__ASSETS || {});
const pending = new Map();

/** load an asset pack script once */
export function loadPack(src) {
  if (pending.has(src)) return pending.get(src);
  const p = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Could not load ' + src));
    document.head.appendChild(s);
  });
  pending.set(src, p);
  return p;
}

function b64ToBuffer(b64) {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(b64).buffer;
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out.buffer;
}

/** get a binary asset (ArrayBuffer) by its original path, e.g. models/x/car.glb */
export async function getBinary(path, onProgress = () => {}) {
  // fake progress while the big script downloads/parses
  let f = 0;
  const timer = setInterval(() => { f = Math.min(0.92, f + (0.95 - f) * 0.06); onProgress(f); }, 120);
  try {
    if (!store[path]) await loadPack(path + '.js');
    const data = store[path];
    if (!data) throw new Error('Asset missing: ' + path);
    const buf = typeof data === 'string' ? b64ToBuffer(data) : data;
    store[path] = buf; // keep decoded form, drop the string
    onProgress(1);
    return buf;
  } finally { clearInterval(timer); }
}

/** data URL for a packed texture (textures are inlined as data: URLs) */
export function textureURL(path) {
  return store[path] || path;
}
