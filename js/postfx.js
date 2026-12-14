// ─────────────────────────────────────────────────────────────
//  Post-processing: HDR render → bloom → tone map → FXAA → colour grade
//  The grade is tuned toward a sun-baked, high-contrast "Vice City" look:
//  warm highlights, teal shadows, rich saturation, vignette, a touch of
//  grain, and radial speed blur at high speed.
// ─────────────────────────────────────────────────────────────
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { FXAAShader } from 'three/addons/shaders/FXAAShader.js';

const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uSat: { value: 1.14 },
    uContrast: { value: 1.07 },
    uWarm: { value: 0.5 },
    uVignette: { value: 0.32 },
    uSpeed: { value: 0 },
    uGrain: { value: 0.012 },
    uRes: { value: new THREE.Vector2(1, 1) },
    uLift: { value: 0.0 },
  },
  vertexShader: /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform float uTime, uSat, uContrast, uWarm, uVignette, uSpeed, uGrain, uLift; uniform vec2 uRes;
    varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 uv = vUv, d = uv - 0.5;
      float r2 = dot(d, d);
      // chromatic fringe at the edges
      float ca = 0.0012 * r2 * 4.0;
      vec3 col = vec3(texture2D(tDiffuse, uv + d * ca).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - d * ca).b);
      // radial speed blur (centre stays sharp)
      if (uSpeed > 0.001) {
        vec3 acc = col; float s = uSpeed * 0.035;
        for (int i = 1; i <= 6; i++) acc += texture2D(tDiffuse, uv - d * s * float(i) / 6.0).rgb;
        col = mix(col, acc / 7.0, smoothstep(0.02, 0.2, r2));
      }
      // grade
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, uSat);
      col = (col - 0.5) * uContrast + 0.5 + uLift;
      vec3 shadowTint = vec3(0.93, 1.01, 1.07), highTint = vec3(1.07, 1.0, 0.9);
      col *= mix(vec3(1.0), mix(shadowTint, highTint, smoothstep(0.15, 0.75, l)), uWarm);
      // vignette
      float v = smoothstep(0.95, 0.2, length(d * vec2(1.15, 1.0)));
      col *= mix(1.0, v, uVignette);
      // grain
      col += (hash(uv * uRes + fract(uTime * 7.13)) - 0.5) * uGrain;
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }`,
};

// keeps the sun disc / sky from flooding the bloom (HDR values can be in the thousands)
const ClampShader = {
  uniforms: { tDiffuse: { value: null }, uMax: { value: 5.0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uMax; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); float m = max(c.r, max(c.g, c.b)); if (m > uMax) c.rgb *= uMax / m; gl_FragColor = c; }`,
};

export class PostFX {
  constructor(renderer, scene, camera, quality) {
    this.renderer = renderer;
    this.enabled = quality !== 'low';
    if (!this.enabled) return;
    const w = window.innerWidth, h = window.innerHeight;
    const msaa = quality === 'high' ? 4 : 0;
    const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: msaa });
    this.composer = new EffectComposer(renderer, rt);
    this.composer.setPixelRatio(renderer.getPixelRatio());
    this.composer.addPass(new RenderPass(scene, camera));
    this.clamp = new ShaderPass(ClampShader);
    this.composer.addPass(this.clamp);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(w, h), 0.35, 0.55, 1.6);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    if (!msaa) {
      this.fxaa = new ShaderPass(FXAAShader);
      this.composer.addPass(this.fxaa);
    }
    this.grade = new ShaderPass(GradeShader);
    this.composer.addPass(this.grade);
    this.setSize(w, h);
  }

  setSize(w, h) {
    if (!this.enabled) return;
    this.composer.setPixelRatio(this.renderer.getPixelRatio());
    this.composer.setSize(w, h);
    const pr = this.renderer.getPixelRatio();
    if (this.fxaa) this.fxaa.material.uniforms.resolution.value.set(1 / (w * pr), 1 / (h * pr));
    this.grade.uniforms.uRes.value.set(w * pr, h * pr);
  }

  /** night: 0..1, sunset: 0..1, speed: m/s */
  update(dt, { night = 0, sunset = 0, speed = 0, playing = false }) {
    if (!this.enabled) return;
    const u = this.grade.uniforms;
    u.uTime.value += dt;
    u.uSpeed.value += ((playing ? Math.max(0, (speed - 40) / 60) : 0) - u.uSpeed.value) * Math.min(1, dt * 3);
    u.uWarm.value = 0.45 + sunset * 0.4 - night * 0.25;
    u.uSat.value = 1.12 + sunset * 0.1 + night * 0.08;
    u.uContrast.value = 1.06 + night * 0.05;
    // by day only genuinely hot things bloom (lights, sun glints); at night street lights, neon and signs glow
    this.bloom.strength = 0.18 + night * 0.45;
    this.bloom.threshold = 2.6 - night * 1.6;
    this.clamp.uniforms.uMax.value = 3.0 + night * 2.0;
    this.bloom.radius = 0.55 + night * 0.15;
  }

  render() { if (this.enabled) this.composer.render(); else this.renderer.render(this._scene, this._camera); }
}
