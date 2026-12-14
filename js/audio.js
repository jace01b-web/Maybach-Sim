// ─────────────────────────────────────────────────────────────
//  Synthesised audio (WebAudio): V12 engine, tyres, wind, SFX
// ─────────────────────────────────────────────────────────────
import { GAME } from './config.js';

export class AudioEngine {
  constructor() { this.ready = false; this.volume = 0.7; this.hornOn = false; }

  init() {
    if (!GAME.audio) return; // muted build: never create an AudioContext
    if (this.ready) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = this.ctx = new AC();
    this.master = ctx.createGain(); this.master.gain.value = this.volume;
    const comp = ctx.createDynamicsCompressor();
    this.master.connect(comp); comp.connect(ctx.destination);

    // noise buffer
    const nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = nb.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.noiseBuf = nb;
    const noise = () => { const s = ctx.createBufferSource(); s.buffer = nb; s.loop = true; s.start(); return s; };

    // engine: layered oscillators → lowpass → gain
    this.engGain = ctx.createGain(); this.engGain.gain.value = 0;
    this.engFilter = ctx.createBiquadFilter(); this.engFilter.type = 'lowpass'; this.engFilter.frequency.value = 600; this.engFilter.Q.value = 0.8;
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(256);
    for (let i = 0; i < 256; i++) { const x = i / 128 - 1; curve[i] = Math.tanh(x * 1.6); }
    shaper.curve = curve;
    this.oscs = [];
    const mk = (type, mult, gain) => {
      const o = ctx.createOscillator(); o.type = type;
      const g = ctx.createGain(); g.gain.value = gain;
      o.connect(g); g.connect(shaper); o.start();
      this.oscs.push({ o, mult, g });
    };
    mk('sawtooth', 0.5, 0.35);
    mk('square', 1.0, 0.12);
    mk('sawtooth', 1.5, 0.10);
    mk('triangle', 0.25, 0.45);
    shaper.connect(this.engFilter); this.engFilter.connect(this.engGain); this.engGain.connect(this.master);
    // intake noise
    this.intake = ctx.createGain(); this.intake.gain.value = 0;
    const ib = ctx.createBiquadFilter(); ib.type = 'bandpass'; ib.frequency.value = 900; ib.Q.value = 0.7;
    noise().connect(ib); ib.connect(this.intake); this.intake.connect(this.master);
    this.intakeF = ib;

    // tyre squeal
    this.skid = ctx.createGain(); this.skid.gain.value = 0;
    const sb = ctx.createBiquadFilter(); sb.type = 'bandpass'; sb.frequency.value = 1500; sb.Q.value = 6;
    const sb2 = ctx.createBiquadFilter(); sb2.type = 'bandpass'; sb2.frequency.value = 2300; sb2.Q.value = 8;
    const n1 = noise(); n1.connect(sb); n1.connect(sb2); sb.connect(this.skid); sb2.connect(this.skid);
    this.skid.connect(this.master);

    // road / wind
    this.wind = ctx.createGain(); this.wind.gain.value = 0;
    const wl = ctx.createBiquadFilter(); wl.type = 'lowpass'; wl.frequency.value = 500;
    noise().connect(wl); wl.connect(this.wind); this.wind.connect(this.master);
    this.windF = wl;

    // horn
    this.horn = ctx.createGain(); this.horn.gain.value = 0;
    const hf = ctx.createBiquadFilter(); hf.type = 'lowpass'; hf.frequency.value = 1800;
    for (const f of [415, 494]) { const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = f; o.connect(hf); o.start(); }
    hf.connect(this.horn); this.horn.connect(this.master);
    this.ready = true;
  }

  setVolume(v) { this.volume = v; if (this.ready) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05); }

  update(v, active) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    if (!v || !active) {
      this.engGain.gain.setTargetAtTime(0, t, 0.1); this.skid.gain.setTargetAtTime(0, t, 0.05);
      this.wind.gain.setTargetAtTime(0, t, 0.1); this.intake.gain.setTargetAtTime(0, t, 0.1);
      this.horn.gain.setTargetAtTime(0, t, 0.02);
      return;
    }
    const on = v.engineOn && v.fuel > 0;
    const rpm = v.rpm;
    const f = (rpm / 60) * 6; // V12: 6 firing pulses per revolution
    for (const o of this.oscs) o.o.frequency.setTargetAtTime(Math.max(20, f * o.mult), t, 0.03);
    const thr = v.throttle;
    this.engFilter.frequency.setTargetAtTime(250 + thr * 1400 + rpm * 0.25, t, 0.05);
    this.engGain.gain.setTargetAtTime(on ? 0.06 + thr * 0.11 + rpm / 6500 * 0.05 : 0, t, 0.06);
    this.intake.gain.setTargetAtTime(on ? thr * (rpm / 6500) * 0.05 : 0, t, 0.08);
    this.intakeF.frequency.setTargetAtTime(500 + rpm * 0.3, t, 0.05);
    const sk = (v.surface === 'road' || v.surface === 'pavement') ? v.slipAmount : 0;
    this.skid.gain.setTargetAtTime(sk > 0.25 ? Math.min(0.22, (sk - 0.2) * 0.35) : 0, t, 0.05);
    const sp = v.speed;
    this.wind.gain.setTargetAtTime(Math.min(0.16, sp * sp * 0.000045 + (v.surface === 'grass' ? sp * 0.004 : 0)), t, 0.1);
    this.windF.frequency.setTargetAtTime(300 + sp * 14, t, 0.1);
    this.horn.gain.setTargetAtTime(this.hornOn ? 0.12 : 0, t, 0.01);
  }

  _tone(freq, dur, type = 'sine', gain = 0.15, delay = 0, slide = 0) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime + delay;
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  }
  _noise(dur, freq, gain, delay = 0) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime + delay;
    const s = ctx.createBufferSource(); s.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = freq;
    const g = ctx.createGain(); g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(this.master); s.start(t); s.stop(t + dur + 0.05);
  }

  sfx(name, strength = 1) {
    switch (name) {
      case 'cash': this._tone(1318, 0.12, 'sine', 0.08); this._tone(1760, 0.2, 'sine', 0.07, 0.06); break;
      case 'bigcash': [880, 1108, 1318, 1760].forEach((f, i) => this._tone(f, 0.3, 'triangle', 0.08, i * 0.07)); break;
      case 'token': [1046, 1318, 1568, 2093].forEach((f, i) => this._tone(f, 0.35, 'sine', 0.09, i * 0.06)); break;
      case 'crash': this._noise(0.4 + strength * 0.3, 900, Math.min(0.6, 0.15 + strength * 0.05)); this._tone(70, 0.3, 'sine', Math.min(0.4, strength * 0.05), 0, 0.5); break;
      case 'click': this._tone(900, 0.05, 'square', 0.04); break;
      case 'hover': this._tone(1400, 0.03, 'sine', 0.025); break;
      case 'door': this._noise(0.18, 300, 0.35); this._tone(110, 0.15, 'sine', 0.2, 0, 0.6); break;
      case 'level': [523, 659, 784, 1046, 1318].forEach((f, i) => this._tone(f, 0.4, 'triangle', 0.09, i * 0.09)); break;
      case 'fuel': this._tone(600, 0.06, 'sine', 0.03); break;
      case 'error': this._tone(220, 0.2, 'square', 0.06); this._tone(180, 0.25, 'square', 0.06, 0.12); break;
      case 'start': this._noise(0.6, 400, 0.15); this._tone(55, 0.9, 'sawtooth', 0.12, 0.05, 2.2); break;
      case 'mission': [659, 880, 1174].forEach((f, i) => this._tone(f, 0.25, 'sine', 0.08, i * 0.1)); break;
    }
  }
}
