// ─────────────────────────────────────────────────────────────
//  Loading screen controller.
//  The bar is a CSS transform transition and the glint is a CSS animation,
//  so both keep moving on the compositor even while the main thread is busy
//  parsing the car or building the city (no frozen bar).
// ─────────────────────────────────────────────────────────────
const $ = (id) => document.getElementById(id);
const TIPS = [
  'Hold <kbd>Shift</kbd> while steering to drift. Countersteer to swing it back, and let go to grip up.',
  'Park up and press <kbd>B</kbd> to try Free Driving Assist, the rocking motion from the real car.',
  'The rear wheels steer too: below about 55 km/h they turn the opposite way, so U-turns are tight.',
  'Hold the right mouse button and drag to look around the car. Scroll to zoom.',
  'Smooth driving keeps your passengers comfortable, and comfortable passengers tip better.',
  'Press <kbd>U</kbd> to raise the air suspension for kerbs and rough ground.',
];

export class Loader {
  constructor() {
    this.el = $('loading'); this.fill = $('load-fill'); this.text = $('load-text'); this.pct = $('load-pct'); this.tip = $('load-tip');
    this.target = 0; this.label = '';
    this.tipI = 0;
    this.tipTimer = setInterval(() => {
      this.tipI = (this.tipI + 1) % TIPS.length;
      this.tip.style.opacity = 0;
      setTimeout(() => { this.tip.innerHTML = TIPS[this.tipI]; this.tip.style.opacity = 1; }, 300);
    }, 5200);
    this.tip.style.transition = 'opacity .3s';
  }

  /** move the bar to f (0..1, never backwards) and optionally change the label */
  set(f, label) {
    f = Math.max(this.target, Math.min(1, f));
    if (f !== this.target) {
      this.target = f;
      this.fill.style.transform = `scaleX(${f.toFixed(4)})`;
      this.pct.textContent = Math.round(f * 100) + '%';
      this.el.querySelector('.coachline').setAttribute('aria-valuenow', Math.round(f * 100));
    }
    if (label && label !== this.label) {
      this.label = label;
      // swap straight away (a timer could be held up by the heavy loading work) and fade the new text in
      this.text.textContent = label;
      this.text.classList.remove('swap'); void this.text.offsetWidth; this.text.classList.add('swap');
    }
  }

  error(msg) {
    clearInterval(this.tipTimer);
    this.text.classList.remove('swap');
    this.text.textContent = msg;
    this.text.style.color = '#ff9a88';
  }

  /** fade the whole screen out (CSS), then remove it */
  finish() {
    clearInterval(this.tipTimer);
    return new Promise((resolve) => {
      this.el.classList.add('done');
      setTimeout(() => { this.el.classList.add('hidden'); resolve(); }, 950);
    });
  }
}
