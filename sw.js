// Minimaler Service Worker: nötig, damit Android die Seite als App installieren kann.
// Speichert nur die Hülle (Icon, Startseite); die Daten kommen immer live aus Google.
const CACHE = 'reifendruck-huelle-v1';
const DATEIEN = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; // Google-Aufrufe nicht anfassen
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
