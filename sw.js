const CACH_NAME = 'RDR-v1';
// sw.js
const CACHE_NAME = "static-cache-v1";
const ASSETS = [
  "/",              // root
  "/index.html",    // main page
  "/styles.css",    // your CSS
  "/script.js",     // your JS
  "/icons/icon-192.png",
  "/icons/icon-512.png"
];

// Install event - cache essential files
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

// Fetch event - serve from cache, fallback to network
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return (
        cached ||
        fetch(event.request).catch(() =>
          caches.match("/index.html") // fallback if offline
        )
      );
    })
  );
});
