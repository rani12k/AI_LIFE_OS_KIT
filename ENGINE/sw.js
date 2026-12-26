const CACHE_NAME = 'lifeos-pwa-v1798034412';
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.pathname.startsWith('/api/') || url.pathname === '/mcp' || url.pathname.startsWith('/oauth/')) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
// CACHE_BUST_20261226131314

// BUST_1798288494313