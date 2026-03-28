// ================================================================
// SERVICE WORKER — Canonical pattern for Ken's PWAs
// ================================================================
// Usage:
//   1. Replace 'appname-v1' with your app's cache name
//   2. Update CACHE_URLS with your app's files
//   3. Bump version number on each deploy to bust stale caches
// ================================================================

const CACHE = 'appname-v1';
const CACHE_URLS = ['./', './index.html', './manifest.json'];

// Install: cache app shell
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(CACHE_URLS))
  );
});

// Activate: clean old caches, notify clients
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then(clients => clients.forEach(c => c.postMessage('SW_UPDATED')))
  );
});

// Fetch: network-first for HTML, cache-first for other assets
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (!e.request.url.startsWith(self.location.origin)) return;

  const isHTML = e.request.destination === 'document' || e.request.url.endsWith('.html');

  if (isHTML) {
    // Network-first for HTML — ensures users get fresh code on reload
    // cache: 'no-store' bypasses HTTP cache so Safari never serves stale code
    e.respondWith(
      fetch(e.request, { cache: 'no-store' })
        .then(res => {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
          return res;
        })
        .catch(() => caches.match(e.request))
    );
  } else {
    // Cache-first for assets (icons, manifest, fonts)
    e.respondWith(
      caches.match(e.request).then(cached => cached || fetch(e.request))
    );
  }
});
