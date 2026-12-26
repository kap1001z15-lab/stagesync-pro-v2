const CACHE_NAME = 'stagesync-pro-v13.0';
const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './qrcode.min.js',
  './paho-mqtt.min.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(SHELL_ASSETS.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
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
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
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

  const isCdnAsset = url.hostname === 'cdn.jsdelivr.net';
  const isNav = event.request.mode === 'navigate';

  event.respondWith(
    fetchWithTimeout(event.request, 2500)
      .then((response) => {
        if (
          response &&
          response.status === 200 &&
          (response.type === 'basic' || (isCdnAsset && response.type === 'cors'))
        ) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() =>
        caches.match(event.request).then((res) => {
          if (res) return res;
          if (isNav) return caches.match('./index.html');
          return Response.error();
        })
      )
  );
});
