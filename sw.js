// Service worker: guarda la app en el teléfono para que abra y analice sin conexión.
// La versión cambia sola cada vez que se reconstruye el paquete; al subir una versión
// nueva, el teléfono la descarga en segundo plano y la usa en la siguiente apertura.
const CACHE = 'campeones-5fa8372cca';
const ASSETS = [
  "./",
  "champions.js",
  "icons/apple-touch-icon.png",
  "icons/favicon-48.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "index.html",
  "licencias.html",
  "licencias/GPL-2.0.txt",
  "licencias/GPL-3.0.txt",
  "licencias/chess.js-BSD-2-Clause.txt",
  "manifest.webmanifest",
  "vendor/chess.js",
  "vendor/stockfish.asm.js"
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('campeones-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) return hit;
      return fetch(req).catch(() => (req.mode === 'navigate' ? caches.match('./') : Response.error()));
    })
  );
});
