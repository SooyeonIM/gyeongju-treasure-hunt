const CACHE_NAME = "treasure-hunt-v11";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/base.css",
  "./css/radar.css",
  "./css/cards.css",
  "./js/app.js",
  "./js/data/sites.js",
  "./js/geolocation.js",
  "./js/radar.js",
  "./js/unlock.js",
  "./js/camera.js",
  "./js/stamp.js",
  "./js/tts.js",
  "./js/cooldown.js",
  "./js/render.js",
  "./js/confetti.js",
  "./js/certificate.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./photos/hwangnyongsaji.jpg",
  "./photos/gyeongju-museum.jpg",
  "./photos/donggung-wolji.jpg",
  "./photos/daereungwon.jpg",
  "./photos/donggungwon.jpg",
  "./photos/sajik-baseball.jpg",
  "./photos/bunhwangsa.jpg",
  "./photos/gyeongju-tower.jpg",
  "./photos/cheomseongdae.jpg",
  "./photos/sajik-swimming.jpg",
  "./photos/hwangnyongwon.jpg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          return response;
        })
        .catch(() => cached);
    })
  );
});
