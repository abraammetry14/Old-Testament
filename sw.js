// Lightweight PWA Service Worker for Old Testament Master Survey
const CACHE_NAME = "ot-master-v1";
const CORE_ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./app/styles.css",
  "./app/data.js",
  "./app/i18n.js",
  "./app/i18n_details.js",
  "./app/app.js",
  "./app/assets/icon-192.png",
  "./app/assets/icon-512.png",
  "./app/assets/favicon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  // Network-first for HTML/JS/CSS, cache fallback when offline; bypass large video/audio streams
  const url = event.request.url;
  if (event.request.method !== "GET" || url.endsWith(".mp4") || url.endsWith(".m4a")) return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
