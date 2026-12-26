const CACHE_NAME = 'nn-bill-v9';
const OFFLINE_URL = '/offline.html';
const PRECACHE = [
  '/',
  '/early-access',
  '/app/login',
  '/app/register',
  OFFLINE_URL,
  '/manifest.webmanifest',
  '/pwa-192x192-v2.png',
  '/pwa-512x512-v2.png',
  '/pwa-maskable-192x192-v2.png',
  '/pwa-maskable-512x512-v2.png',
  '/apple-touch-icon-v2.png',
  '/favicon-32x32.png',
  '/favicon.svg',
  '/assets/nnbilllogo.png',
  '/assets/websitelogo.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.allSettled(PRECACHE.map((u) => cache.add(new Request(u, { cache: 'reload' }))));
    await self.skipWaiting();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

function isNavigation(req) {
  return req.mode === 'navigate' || (req.method === 'GET' && req.headers.get('accept')?.includes('text/html'));
}

function shouldBypass(url, req) {
  if (req.method !== 'GET') return true;
  if (url.origin !== self.location.origin) return true;
  if (url.pathname.startsWith('/api/')) return true;
  if (url.pathname.startsWith('/auth/')) return true;
  if (url.hostname.includes('supabase.co')) return true;
  if (url.pathname.includes('supabase')) return true;
  return false;
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (shouldBypass(url, req)) return;

  if (isNavigation(req)) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        const cache = await caches.open(CACHE_NAME);
        cache.put(req, fresh.clone());
        return fresh;
      } catch (err) {
        const cache = await caches.open(CACHE_NAME);
        const cached = await cache.match(req);
        if (cached) return cached;
        const offline = await cache.match(OFFLINE_URL);
        if (offline) return offline;
        return new Response('Offline', { status: 503, headers: { 'Content-Type': 'text/plain' } });
      }
    })());
    return;
  }

  // Static assets: stale-while-revalidate
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(req);
    const fetchPromise = fetch(req).then((res) => {
      if (res && res.ok && (res.type === 'basic' || res.type === 'cors')) {
        cache.put(req, res.clone());
      }
      return res;
    }).catch(() => undefined);
    if (cached) {
      event.waitUntil(fetchPromise);
      return cached;
    }
    const fresh = await fetchPromise;
    if (fresh) return fresh;
    return new Response('', { status: 504 });
  })());
});
