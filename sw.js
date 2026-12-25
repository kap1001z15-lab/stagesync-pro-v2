const CACHE_NAME = 'stagesync-pro-v5.5';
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
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS)).catch(() => {})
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

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (
    event.request.method !== 'GET' ||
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

  event.respondWith(
    fetch(event.request)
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
      .catch(() => caches.match(event.request).then((res) => res || caches.match('./index.html')))
  );
});
