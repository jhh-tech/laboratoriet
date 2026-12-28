// Bygger dist/laboratoriet.html: hela spelet i en enda fil, utan PWA-delarna.
// Kör: node tools/build-single.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const read = f => readFileSync(new URL(f, root), 'utf8');
const js = [];
let html = read('index.html')
  .replace('<link rel="stylesheet" href="css/style.css">', () => `<style>\n${read('css/style.css')}</style>`)
  .replace(/<link rel="(manifest|icon|apple-touch-icon)"[^>]*>/g, '')
  .replace(/<script src="([^"]+)"><\/script>\n/g, (_, f) => { if (f !== 'js/pwa.js') js.push(read(f)); return ''; })
  .replace(/<!-- Ordningen[^>]*-->\n/, '')
  .replace('</body>', () => `<script>\n${js.join('')}</script></body>`);
const out = new URL('dist/laboratoriet.html', root);
mkdirSync(new URL('dist/', root), { recursive: true });
writeFileSync(out, html);
console.log(`${fileURLToPath(out)}  ${(html.length / 1024).toFixed(0)} kB`);
