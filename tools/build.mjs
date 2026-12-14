// Bundles js/*.js (+ three.js) into js/game.bundle.js — a classic script that runs from file://.
// Usage (needs Node.js):  npm i esbuild three@0.187.0  &&  node tools/build.mjs
import { build } from 'esbuild';
await build({ entryPoints: ['js/main.js'], bundle: true, format: 'iife', minify: true, target: 'es2020',
  outfile: 'js/game.bundle.js', alias: { 'three/addons': 'three/examples/jsm' }, logLevel: 'info' });
