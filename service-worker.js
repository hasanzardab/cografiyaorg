// Coğrafiya.org service worker
// Məzmun dəyişəndə VERSION-u artırın ki, köhnə keş silinsin.
const VERSION = 'v1';
const STATIC_CACHE = `cografiya-static-${VERSION}`;
const DATA_CACHE = `cografiya-data-${VERSION}`;

// Fayl adlarını öz saytınıza uyğun düzəldin
const PRECACHE = [
  '/',
  '/index.html',
  '/articles.html',
  '/js/articles.js',
  '/offline.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== STATIC_CACHE && k !== DATA_CACHE)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // yalnız öz saytımız

  // 1) JSON məlumat (məqalələr): əvvəl şəbəkə, alınmasa keş
  if (url.pathname.startsWith('/data/') && url.pathname.endsWith('.json')) {
    event.respondWith(networkFirst(req, DATA_CACHE));
    return;
  }

  // 2) HTML səhifələr: əvvəl şəbəkə, offline olsa keş və ya offline.html
  if (req.mode === 'navigate') {
    event.respondWith(
      networkFirst(req, STATIC_CACHE).catch(() => caches.match('/offline.html'))
    );
    return;
  }

  // 3) Digər fayllar (JS, CSS, şəkil): keşdən göstər, arxada yenilə
  event.respondWith(staleWhileRevalidate(req, STATIC_CACHE));
});

async function networkFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const fresh = await fetch(req);
    if (fresh.ok) cache.put(req, fresh.clone());
    return fresh;
  } catch (err) {
    const cached = await cache.match(req);
    if (cached) return cached;
    throw err;
  }
}

async function staleWhileRevalidate(req, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(req);
  const network = fetch(req)
    .then((res) => {
      if (res.ok) cache.put(req, res.clone());
      return res;
    })
    .catch(() => cached);
  return cached || network;
}
