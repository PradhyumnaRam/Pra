// ============================================================
//  e-Purohita — Service Worker v2
//  Network first, cache as fallback. Never blocks the app.
// ============================================================

const CACHE_NAME = 'epurohita-v2';

const SHELL_FILES = [
  '/',
  '/index.html',
  '/services.html',
  '/purohits.html',
  '/purohit-profile.html',
  '/purohit-login.html',
  '/family-login.html',
  '/family-register.html',
  '/family-profile.html',
  '/my-bookings.html',
  '/config.js',
  '/translations.js',
  '/manifest.json',
];

// Install — cache shell files, don't fail if some are missing
self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.allSettled(SHELL_FILES.map(url => cache.add(url).catch(() => {})))
    )
  );
});

// Activate — clear old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Fetch — NETWORK FIRST strategy
// Always try network; only use cache if network fails
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Pass through all non-GET requests and external APIs
  if (event.request.method !== 'GET') return;
  if (url.hostname.includes('supabase.co')) return;
  if (url.hostname.includes('fonts.googleapis.com')) return;
  if (url.hostname.includes('fonts.gstatic.com')) return;
  if (url.hostname.includes('cdn.jsdelivr.net')) return;

  event.respondWith(
    fetch(event.request)
      .then(response => {
        // Cache successful responses for future offline use
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => {
        // Network failed — try cache
        return caches.match(event.request).then(cached => {
          if (cached) return cached;
          // Last resort for HTML pages — return index
          if (event.request.headers.get('accept')?.includes('text/html')) {
            return caches.match('/index.html');
          }
        });
      })
  );
});
