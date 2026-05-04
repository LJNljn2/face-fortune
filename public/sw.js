const CACHE_NAME = 'mediapipe-v2';

const MEDIAPIPE_ASSETS = [
  'https://unpkg.com/@mediapipe/tasks-vision@0.10.35/wasm/vision_wasm_internal.wasm',
  'https://unpkg.com/@mediapipe/tasks-vision@0.10.35/wasm/vision_wasm_internal.js',
];

self.addEventListener('install', () => {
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
  const url = event.request.url;
  const isMediaPipe =
    MEDIAPIPE_ASSETS.some((a) => url.startsWith(a)) ||
    url.includes('/mediapipe/face_landmarker.task');

  if (!isMediaPipe) return;

  // Cache-first: serve from cache if available, otherwise fetch and cache
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(event.request);
      if (cached) return cached;

      const response = await fetch(event.request);
      if (response.ok) {
        cache.put(event.request, response.clone());
      }
      return response;
    })
  );
});
