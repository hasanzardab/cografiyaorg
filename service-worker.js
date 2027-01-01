// Coğrafiya.org service worker
// VERSION scripts/build.mjs tərəfindən build zamanı avtomatik yaradılır.
const VERSION = 'v-20261228-1-sync';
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
  '/yaddas-kartlari.html',
  '/xeriteler.html',
  '/contact.html',
  '/istehsalat-teqvimi.html',
  '/css/istehsalat-teqvimi.css',
  '/js/istehsalat-teqvimi.js',
  '/offline.html',
  '/css/style.css',
  '/css/tailwind.css',
  '/js/tailwind-config.js',
  '/js/main.js',
  '/js/theme.js',
  '/js/articles.js',
  '/js/home-games.js',
  '/js/lessons.js',
  '/js/cards.js',
  '/js/stats.js',
  '/js/channel-stats.js',
  '/js/pwa.js',
  '/js/layout.js',
  '/js/winter.js',
  '/js/tapmaca-engine.js',
  '/js/game-stats.js',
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

  // 3) JS və CSS: əvvəl şəbəkə (yeni testlər və silmələr dərhal görünsün), alınmasa keş
  if (/\.(js|css|json)$/.test(url.pathname)) {
    event.respondWith(networkFirst(req, STATIC_CACHE));
    return;
  }

  // 4) Digər fayllar (şəkil və s.): keşdən göstər, arxada yenilə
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
