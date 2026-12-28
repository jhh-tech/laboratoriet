/* Gör att spelet fungerar utan internet. Nätet först, den sparade kopian som reserv:
   en ny version syns därför direkt. Lägg till nya filer i FILES. */
const CACHE = 'laboratoriet-v1';
const FILES = [
  './', 'css/style.css', 'manifest.webmanifest',
  'js/world.js',
  'js/audio.js',
  'js/game.js',
  'js/input.js',
  'js/gfx/core.js',
  'js/gfx/shaders.js',
  'js/gfx/textures.js',
  'js/gfx/mesh.js',
  'js/gfx/level.js',
  'js/gfx/monsters.js',
  'js/gfx/items.js',
  'js/gfx/render.js',
  'js/main.js',
  'js/pwa.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('laboratoriet-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const r = e.request, host = new URL(r.url).hostname;
  if (r.method !== 'GET') return;
  if (host !== location.hostname && !/^fonts\.(googleapis|gstatic)\.com$/.test(host)) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok || res.type === 'opaque') { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r, copy))); }
    return res;
  }).catch(async () => (await caches.match(r)) || (r.mode === 'navigate' ? caches.match('./') : Response.error())));
});
