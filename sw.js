/* Guarda todo el juego en el teléfono para que funcione sin internet. Cambia VERSION al subir archivos nuevos. */
const VERSION = 'ajedrez3d-v1';
const ARCHIVOS = [
  './',
  'fonts.css',
  'fonts/AlegreyaSans-latin-5aUu9_-1phKLFgshYDvh6Vwt5alOqEp2i0VBuxM.woff2',
  'fonts/AlegreyaSans-latin-5aUu9_-1phKLFgshYDvh6Vwt5eFIqEp2i0VBuxM.woff2',
  'fonts/AlegreyaSans-latin-5aUz9_-1phKLFgshYDvh6Vwt7VptvWdUhm8.woff2',
  'fonts/AlegreyaSans-latin-ext-5aUu9_-1phKLFgshYDvh6Vwt5alOqER2i0VBuxOCBA.woff2',
  'fonts/AlegreyaSans-latin-ext-5aUu9_-1phKLFgshYDvh6Vwt5eFIqER2i0VBuxOCBA.woff2',
  'fonts/AlegreyaSans-latin-ext-5aUz9_-1phKLFgshYDvh6Vwt7VRtvWdUhm97sg.woff2',
  'fonts/Grenze-latin-O4ZTFGb7hR12BxqH-GImuA8alw.woff2',
  'fonts/Grenze-latin-ext-O4ZTFGb7hR12BxqH9mImuA8al1md.woff2',
  'icons/apple-touch-icon.png',
  'icons/favicon-32.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'index.html',
  'manifest.webmanifest',
  'vendor/OrbitControls.js',
  'vendor/chess.js',
  'vendor/motor.js',
  'vendor/stockfish-19-lite-single.js',
  'vendor/stockfish-19-lite-single.wasm',
  'vendor/three.min.js',
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r).then(res => {
    if (res.ok) { const copia = res.clone(); caches.open(VERSION).then(c => c.put(r, copia)); }
    return res;
  }).catch(() => r.mode === 'navigate' ? caches.match('./') : Response.error())));
});
