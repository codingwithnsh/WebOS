const CACHE_NAME = 'apexos-v2.0.0';
const ASSETS = [
  './',
  'index.html',
  'style.css',
  'index.js',
  'features.js',
  'extra_features.js',
  'manifest.json',
  'assets/apex-paint.png',
  'assets/background.png',
  'assets/boot-sound.wav',
  'assets/apexpad.png',
  'assets/browser.png',
  'assets/calculator.png',
  'assets/calendar.svg',
  'assets/clock.png',
  'assets/folder.png',
  'assets/ide.svg',
  'assets/music-player.png',
  'assets/notesync.svg',
  'assets/settings.png',
  'assets/snake-retro.png',
  'assets/sticky-notes.png',
  'assets/task-manager.png',
  'assets/terminal.png',
  'assets/weather.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => caches.delete(cacheName))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      const fetchPromise = fetch(event.request).then(networkResponse => {
        if (networkResponse && networkResponse.status === 200) {
          const cacheCopy = networkResponse.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, cacheCopy));
        }
        return networkResponse;
      }).catch(() => {
        // Fallback for offline if not in cache
      });

      return cachedResponse || fetchPromise;
    })
  );
});
