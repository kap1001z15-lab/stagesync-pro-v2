const CACHE_NAME = 'stagesync-pro-v15.0';
const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './qrcode.min.js',
  './paho-mqtt.min.js',
  './icons/favicon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  // Atomic shell pre-cache: every critical asset must succeed together.
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

function fetchWithTimeout(request, timeoutMs = 2500) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('SW network timeout')), timeoutMs);
    fetch(request).then(
      (resp) => { clearTimeout(timer); resolve(resp); },
      (err) => { clearTimeout(timer); reject(err); }
    );
  });
}

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') {
    self.skipWaiting();
  } else if (event.data === 'CLEAR_CACHE') {
    event.waitUntil(caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k)))));
  }
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (
    event.request.method !== 'GET' ||
    url.pathname.endsWith('/version.json') ||
    url.hostname.includes('supabase.co') ||
    url.hostname.includes('workers.dev') ||
    url.hostname.includes('peerjs.com') ||
    url.hostname.includes('emqx.io') ||
    url.hostname.includes('hivemq.com') ||
    url.hostname.includes('mosquitto.org') ||
    url.hostname.includes('qrserver.com') ||
    url.pathname.startsWith('/api/')
  ) {
    return;
  }

  const isCdnAsset = url.hostname === 'cdn.jsdelivr.net' || url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  const isNav = event.request.mode === 'navigate';
  const isStaticAsset = !isNav && (isCdnAsset || /\.(js|png|jpg|svg|css|woff2)$/i.test(url.pathname));

  if (isStaticAsset) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        const netFetch = fetchWithTimeout(event.request, 4000)
          .then((response) => {
            if (response && response.status === 200 && (response.type === 'basic' || (isCdnAsset && response.type === 'cors'))) {
              const clone = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
            }
            return response;
          })
          .catch(() => cached || Response.error());
        return cached || netFetch;
      })
    );
    return;
  }

  // Normalize all navigation requests (?room=...&pin=...) to canonical ./index.html cache key
  if (isNav) {
    event.respondWith(
      fetchWithTimeout(event.request, 3500)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', clone));
          }
          return response;
        })
        .catch(() => caches.match('./index.html').then((res) => res || Response.error()))
    );
    return;
  }

  event.respondWith(
    fetchWithTimeout(event.request, 2500)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then((res) => res || Response.error()))
  );
});
