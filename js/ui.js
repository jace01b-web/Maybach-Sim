// ─────────────────────────────────────────────────────────────
//  Menus: main menu, pause, garage (cars/paint/wheels/upgrades),
//  settings, controls, credits, confirm dialog
// ─────────────────────────────────────────────────────────────
import { CARS, PAINTS, RIMS, UNDERGLOW, UPGRADES, PERKS } from './config.js';

const $ = (id) => document.getElementById(id);
const fmt = (n) => Math.round(n).toLocaleString('en-US');
const icon = (id, cls = '') => `<svg class="ic ${cls}"><use href="#i-${id}"/></svg>`;
const UPG_ICONS = { engine: 'engine', grip: 'tyre', brakes: 'brake', suspension: 'susp', tank: 'fuel', license: 'star' };

export class UI {
  constructor(game) {
    this.g = game;
    this.tab = 'cars';
    this.returnTo = null;
    document.querySelectorAll('[data-act]').forEach((b) => {
      b.addEventListener('click', () => { this.g.audio.init(); this.g.audio.sfx('click'); this.act(b.dataset.act); });
      b.addEventListener('mouseenter', () => this.g.audio.sfx('hover'));
    });
    document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => {
      this.g.audio.sfx('click');
      this.tab = b.dataset.tab;
      document.querySelectorAll('.tabs button').forEach((x) => x.classList.toggle('on', x === b));
      this.moveTabInk();
      this.renderGarage();
    }));
    this.segs = [...document.querySelectorAll('select.seg-src')].map((sel) => makeSegmented(sel, () => this.g.audio.sfx('click')));
    this.bindSettings();
  }

  show(id, on = true) { $(id).classList.toggle('hidden', !on); }

  act(a) {
    const g = this.g;
    switch (a) {
      case 'play': g.play(); break;
      case 'resume': g.resume(); break;
      case 'garage': this.openGarage(); break;
      case 'garage-close': this.closeGarage(); break;
      case 'map': this.show('pause', false); g.openMap(); break;
      case 'reset': g.resetCar(); g.resume(); break;
      case 'quit': g.quitToMenu(); break;
      case 'settings': this.openOverlay('settings'); this.loadSettings(); break;
      case 'settings-close': this.closeOverlay('settings'); break;
      case 'controls': this.openOverlay('controls'); break;
      case 'controls-close': this.closeOverlay('controls'); break;
      case 'credits': this.openOverlay('credits'); break;
      case 'credits-close': this.closeOverlay('credits'); break;
      case 'wipe': this.confirm('Reset all progress? Cash, upgrades and tokens will be lost.', () => { g.noSave = true; g.eco.reset(); location.reload(); }); break;
    }
  }

  openOverlay(id) {
    this.returnTo = !$('pause').classList.contains('hidden') ? 'pause' : !$('menu').classList.contains('hidden') ? 'menu' : null;
    if (this.returnTo === 'pause') this.show('pause', false);
    this.show(id, true);
  }
  closeOverlay(id) {
    this.show(id, false);
    if (this.returnTo === 'pause') this.show('pause', true);
    this.returnTo = null;
  }
  anyOverlay() { return ['settings', 'controls', 'credits', 'confirm', 'bigmap'].some((id) => !$(id).classList.contains('hidden')); }
  closeTopOverlay() {
    for (const id of ['confirm', 'settings', 'controls', 'credits']) if (!$(id).classList.contains('hidden')) { this.closeOverlay(id); return true; }
    if (!$('bigmap').classList.contains('hidden')) { this.g.closeMap(); return true; }
    if (!$('garage').classList.contains('hidden')) { this.closeGarage(); return true; }
    return false;
  }

  confirm(text, yes) {
    $('confirm-text').textContent = text;
    this.show('confirm', true);
    $('confirm-yes').onclick = () => { this.show('confirm', false); yes(); };
    $('confirm-no').onclick = () => this.show('confirm', false);
  }

  // ─── menu ──────────────────────────────────────────────────
  refreshMenu() {
    const d = this.g.eco.data, cfg = CARS[d.car];
    $('menu-car-year').textContent = cfg.year + ' · ' + cfg.badge;
    $('menu-car-name').textContent = cfg.name;
    $('menu-car-blurb').textContent = cfg.blurb;
    const km = (d.stats.dist / 1000).toFixed(1);
    const stat = (label, val) => `<div><small>${label}</small><b>${val}</b></div>`;
    $('menu-stats').innerHTML = stat('Cash', '$' + fmt(d.cash)) + stat('Tokens', d.tokens) + stat('Level', this.g.eco.level)
      + stat('Driven', km + ' km') + stat('Jobs done', d.stats.jobs) + stat('Top speed', Math.round(d.stats.topSpeed) + ' km/h');
  }

  // ─── garage ────────────────────────────────────────────────
  openGarage() {
    this.garageFrom = !$('pause').classList.contains('hidden') ? 'pause' : 'menu';
    this.show('pause', false); this.show('menu', false);
    this.show('garage', true);
    this.g.enterGarage();
    this.renderGarage();
    requestAnimationFrame(() => this.moveTabInk());
  }
  closeGarage() {
    this.show('garage', false);
    this.g.exitGarage(this.garageFrom);
  }

  renderGarage() {
    const eco = this.g.eco, d = eco.data, cs = eco.carState(), cfg = CARS[d.car];
    $('g-cash').textContent = fmt(d.cash); $('g-tokens').textContent = d.tokens; $('g-level').textContent = eco.level;
    const body = $('g-body');
    let h = '';
    const price = (item, owned) => owned ? '<div class="pr owned">Owned</div>' : item.tokens ? `<div class="pr">${icon('token')}${item.tokens}</div>` : item.cost ? `<div class="pr">$${fmt(item.cost)}</div>` : '<div class="pr owned">Free</div>';
    const swatches = (kind, table, ownedList, current) => '<div class="swatches">' + Object.entries(table).map(([id, it]) => {
      const col = it.color || '#222';
      const chip = it.color ? `background:linear-gradient(160deg, ${col}, ${shade(col, -40)})` : 'background:repeating-linear-gradient(45deg,#222 0 6px,#2c2c2c 6px 12px)';
      return `<div class="swatch ${current === id ? 'on' : ''}" data-kind="${kind}" data-id="${id}"><div class="chip" style="${chip}"></div><div class="nm">${it.name}</div>${price(it, ownedList.includes(id))}</div>`;
    }).join('') + '</div>';

    if (this.tab === 'cars') {
      for (const c of Object.values(CARS)) {
        const on = d.car === c.id;
        h += `<div class="carcard ${on ? 'on' : ''}" data-car="${c.id}">
          <div class="bd">${on ? icon('check') : ''}${c.year} ${c.badge}${on ? ', in use' : ''}</div><div class="nm">${c.name}</div>
          <div class="bl">${c.blurb}</div>
          <div class="sp"><span><b>${c.stats.hp}</b> hp</span><span><b>${c.stats.peakTorque}</b> Nm</span><span><b>${c.stats.zeroTo100}s</b> 0–100</span><span><b>${fmt(c.stats.mass)}</b> kg</span></div></div>`;
      }
      h += '<p class="muted small">Both cars are free. Upgrades and paint are saved per car.</p>';
    } else if (this.tab === 'paint') {
      h += `<div class="sect">${cfg.twoTone ? 'Upper body colour' : 'Body colour'}</div>` + swatches('paint', PAINTS, d.ownedPaints, cs.paint);
      if (cfg.twoTone) h += '<div class="sect">Lower body colour (two-tone)</div>' + swatches('paint2', PAINTS, d.ownedPaints, cs.paint2);
      h += '<p class="muted small">Finishes priced in tokens are paid with the tokens hidden around the map.</p>';
    } else if (this.tab === 'wheels') {
      h += '<div class="sect">Rim finish</div>' + swatches('rim', RIMS, d.ownedRims, cs.rim);
      h += '<div class="sect">Underglow</div>' + swatches('glow', UNDERGLOW, d.ownedGlow, cs.glow);
    } else if (this.tab === 'perf') {
      for (const key of Object.keys(UPGRADES)) h += this.upgRow(eco.upgradeInfo(key), 'up', key);
    } else if (this.tab === 'perks') {
      for (const key of Object.keys(PERKS)) h += this.upgRow(eco.perkInfo(key), 'perk', key);
      h += '<p class="muted small">Perks apply to every car. Earn XP by driving, completing jobs and finding tokens.</p>';
    }
    body.innerHTML = h;
    body.querySelectorAll('[data-car]').forEach((el) => el.addEventListener('click', () => { this.g.audio.sfx('click'); this.g.switchCar(el.dataset.car); }));
    body.querySelectorAll('.swatch').forEach((el) => el.addEventListener('click', () => {
      if (eco.equip(el.dataset.kind, el.dataset.id)) { this.g.audio.sfx('cash'); this.g.applyCosmetics(); }
      this.renderGarage();
    }));
    body.querySelectorAll('.buy').forEach((el) => el.addEventListener('click', () => {
      const ok = el.dataset.type === 'up' ? eco.buyUpgrade(el.dataset.key) : eco.buyPerk(el.dataset.key);
      if (ok) { this.g.audio.sfx('bigcash'); this.g.applyUpgrades(); }
      this.renderGarage();
    }));
    // stats footer
    const mods = eco.vehicleMods();
    const hp = Math.round(cfg.stats.hp * mods.torque);
    const zt = (cfg.stats.zeroTo100 / Math.pow(mods.torque, 0.7)).toFixed(1);
    $('g-stats').innerHTML = `<div class="g-stat"><small>Power</small><b>${hp} hp</b></div><div class="g-stat"><small>0–100</small><b>${zt}s</b></div>
      <div class="g-stat"><small>Grip</small><b>${Math.round(mods.grip * 100)}%</b></div><div class="g-stat"><small>Tank</small><b>${cfg.stats.tank + mods.tank} L</b></div>`;
  }

  upgRow(info, type, key) {
    const { def, stage, maxed, cost, reqLevel, locked } = info;
    const pips = Array.from({ length: def.max }, (_, i) => `<i class="${i < stage ? 'on' : ''}"></i>`).join('');
    const btn = maxed ? '<button class="buy" disabled>Maxed</button>' : locked ? `<button class="buy" disabled>Lv ${reqLevel}</button>` :
      `<button class="buy" data-type="${type}" data-key="${key}" ${this.g.eco.data.cash < cost ? 'disabled' : ''}>$${fmt(cost)}</button>`;
    return `<div class="upg"><div class="ic-wrap">${icon(UPG_ICONS[key] || 'star')}</div><div class="tx"><b>${def.name}</b><small>${def.desc}</small><div class="pips">${pips}</div></div>${btn}</div>`;
  }

  // ─── settings ──────────────────────────────────────────────
  bindSettings() {
    const s = () => this.g.eco.data.settings;
    const on = (id, ev, fn) => $(id).addEventListener(ev, fn);
    on('s-quality', 'change', (e) => { s().quality = e.target.value; this.g.eco.save(); $('s-note').textContent = 'Quality saved — reload the page to apply.'; });
    on('s-units', 'change', (e) => { s().units = e.target.value; this.g.applySettings(); });
    on('s-mode', 'change', (e) => { s().mode = e.target.value; this.g.applySettings(); });
    on('s-volume', 'input', (e) => { s().volume = +e.target.value; this.g.applySettings(); });
    on('s-fov', 'input', (e) => { s().fov = +e.target.value; this.g.applySettings(); this.syncRanges(); });
    on('s-cycle', 'change', (e) => { s().timeCycle = e.target.checked; this.g.applySettings(); });
    on('s-hour', 'input', (e) => { this.g.hour = +e.target.value; s().hour = +e.target.value; this.syncRanges(); });
    on('s-volume', 'input', () => this.syncRanges());
    on('s-fps', 'change', (e) => { s().showFps = e.target.checked; this.g.applySettings(); });
    on('s-wet', 'change', (e) => { s().wet = e.target.value === '1'; this.g.applySettings(); });
  }
  loadSettings() {
    const s = this.g.eco.data.settings;
    $('s-quality').value = s.quality; $('s-units').value = s.units; $('s-mode').value = this.g.vehicle.mode;
    $('s-volume').value = s.volume; $('s-fov').value = s.fov; $('s-cycle').checked = s.timeCycle;
    $('s-hour').value = this.g.hour; $('s-fps').checked = s.showFps; $('s-wet').value = s.wet ? '1' : '0';
    this.segs.forEach((sg) => sg.sync());
    this.syncRanges();
  }

  /** range fill + readouts */
  syncRanges() {
    document.querySelectorAll('input[type=range]').forEach((r) => {
      const p = ((+r.value - +r.min) / (+r.max - +r.min)) * 100;
      r.style.setProperty('--p', p.toFixed(1) + '%');
    });
    $('o-fov').textContent = $('s-fov').value + '°';
    const h = +$('s-hour').value, hh = Math.floor(h) % 24, mm = Math.floor((h - Math.floor(h)) * 60);
    $('o-hour').textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
  }

  moveTabInk() {
    const on = document.querySelector('.tabs button.on'), ink = document.querySelector('.tab-ink');
    if (!on || !ink) return;
    ink.style.left = on.offsetLeft + 10 + 'px'; ink.style.width = Math.max(0, on.offsetWidth - 20) + 'px';
  }
}

/** replace a <select> with a segmented control; the select stays the source of truth (value + change events) */
function makeSegmented(sel, onClick) {
  const wrap = document.createElement('div');
  wrap.className = 'seg'; wrap.setAttribute('role', 'radiogroup');
  const ink = document.createElement('i'); ink.className = 'seg-ink'; wrap.appendChild(ink);
  const btns = [...sel.options].map((o) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = o.textContent; b.setAttribute('role', 'radio');
    b.addEventListener('click', () => {
      if (sel.value === o.value) return;
      sel.value = o.value; onClick && onClick();
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      sync();
    });
    wrap.appendChild(b);
    return [o.value, b];
  });
  sel.after(wrap);
  function sync() {
    for (const [v, b] of btns) { const on = v === sel.value; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); if (on && b.offsetWidth) { ink.style.left = b.offsetLeft + 'px'; ink.style.width = b.offsetWidth + 'px'; } }
  }
  return { sync };
}

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.max(0, Math.min(255, v));
  return `rgb(${c((n >> 16) + amt)},${c(((n >> 8) & 255) + amt)},${c((n & 255) + amt)})`;
}
