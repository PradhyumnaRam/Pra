// ============================================================
//  e-Purohita — Service Worker
//  Handles offline caching so the app shell loads without
//  internet. Dynamic data (Supabase) still needs network.
// ============================================================

const CACHE_NAME = 'epurohita-v1';

// Files to cache immediately on install (the "app shell")
const SHELL_FILES = [
  '/index.html',
  '/services.html',
  '/purohits.html',
  '/purohit-profile.html',
  '/purohit-login.html',
  '/purohit-register.html',
  '/family-login.html',
  '/family-register.html',
  '/family-profile.html',
  '/my-bookings.html',
  '/verify-email.html',
  '/forgot-password.html',
  '/purohit-profile-edit.html',
  '/admin-login.html',
  '/config.js',
  '/translations.js',
  '/nav.js',
  '/manifest.json',
  '/android-chrome-192x192.png',
  '/android-chrome-512x512.png',
];

// ---- Install: cache the app shell ----
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      // Cache what we can, skip failures (e.g. missing icons)
      return Promise.allSettled(
        SHELL_FILES.map(url => cache.add(url).catch(() => {}))
      );
    }).then(() => self.skipWaiting())
  );
});

// ---- Activate: clear old caches ----
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

// ---- Fetch: serve from cache, fall back to network ----
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Never intercept Supabase API calls — always go to network
  if (url.hostname.includes('supabase.co')) {
    return; // Let browser handle normally
  }

  // Never intercept Google Fonts or CDN calls
  if (
    url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('fonts.gstatic.com') ||
    url.hostname.includes('cdn.jsdelivr.net')
  ) {
    return;
  }

  // For everything else: Cache First, fall back to network
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;

      // Not in cache — fetch from network and cache for next time
      return fetch(event.request).then(response => {
        // Only cache successful same-origin responses
        if (
          response &&
          response.status === 200 &&
          response.type === 'basic'
        ) {
          const toCache = response.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, toCache);
          });
        }
        return response;
      }).catch(() => {
        // Network failed and not in cache
        // For HTML pages, return index as fallback
        if (event.request.headers.get('accept')?.includes('text/html')) {
          return caches.match('/index.html');
        }
      });
    })
  );
});
