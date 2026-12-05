// Coğrafiya.org service worker
// VERSION scripts/build.mjs tərəfindən build zamanı avtomatik yaradılır.
const VERSION = 'v20';
const STATIC_CACHE = `cografiya-static-${VERSION}`;
const DATA_CACHE = `cografiya-data-${VERSION}`;
const CDN_CACHE = `cografiya-cdn-${VERSION}`;

// Yalnız mövcud fayllar (biri tapılmasa quraşdırma uğursuz olur)
const PRECACHE = [
  '/',
  '/index.html',
  '/quizzes.html',
  '/tools.html',
  '/articles.html',
  '/xeriteler.html',
  '/contact.html',
  '/offline.html',
  '/css/style.css',
  '/js/tailwind-config.js',
  '/js/main.js',
  '/js/theme.js',
  '/js/articles.js',
  '/js/lessons.js',
  '/js/stats.js',
  '/js/channel-stats.js',
  '/js/pwa.js',
  '/js/layout.js',
  '/js/winter.js',
  '/js/tapmaca-engine.js',
  '/img/iii.webp',
  '/img/solar/sun.jpg',
  '/img/solar/mercury.jpg',
  '/img/solar/venus.jpg',
  '/img/solar/venusAtmo.jpg',
  '/img/solar/earth.jpg',
  '/img/solar/moon.jpg',
  '/img/solar/mars.jpg',
  '/img/solar/jupiter.jpg',
  '/img/solar/saturn.jpg',
  '/img/solar/uranus.jpg',
  '/img/solar/neptune.jpg',
  '/img/solar/stars.jpg',
  '/icon/icon-192.png'
];

// Tailwind CDN, ikonlar və şriftlər offline də işləsin deyə keşlənən xarici hostlar
const CDN_HOSTS = [
  'cdn.tailwindcss.com',
  'unpkg.com',
  'cdn.jsdelivr.net',
  'fonts.googleapis.com',
  'fonts.gstatic.com'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  const keep = [STATIC_CACHE, DATA_CACHE, CDN_CACHE];
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !keep.includes(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Xarici hostlar: yalnız siyahıdakılar keşlənir (Supabase və s. toxunulmaz qalır)
  if (url.origin !== location.origin) {
    if (CDN_HOSTS.includes(url.hostname)) {
      event.respondWith(staleWhileRevalidate(req, CDN_CACHE));
    }
    return;
  }

  // 1) JSON məlumat (məqalələr, xəbərlər, testlər): əvvəl şəbəkə, alınmasa keş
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

// Opaque (no-cors) cavablar da CDN skriptləri üçün keşlənir
const cacheable = (res) => res && (res.ok || res.type === 'opaque');

async function networkFirst(req, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const fresh = await fetch(req);
    if (cacheable(fresh)) cache.put(req, fresh.clone());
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
      if (cacheable(res)) cache.put(req, res.clone());
      return res;
    })
    .catch(() => cached || Response.error());
  return cached || network;
}
