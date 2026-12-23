// Menyimpan kerangka halaman saja. Data keluarga (/api) tidak pernah disimpan.
const CACHE = 'silsilah-v1.1';
const BERKAS = ['/', '/manifest.webmanifest', '/ikon-192.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BERKAS)));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || !BERKAS.includes(url.pathname)) return;
  // Utamakan jaringan agar pembaruan langsung terasa, cadangan dari simpanan saat offline
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const salin = r.clone(); caches.open(CACHE).then(c => c.put(e.request, salin)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
