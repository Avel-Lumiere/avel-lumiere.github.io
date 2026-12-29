const CACHE_NAME = "avel-home-v19";
const APP_SHELL = [
  "/",
  "/index.html",
  "/manifest-v2.webmanifest",
  "/assets/avel-lumiere-logo-sans-rayons-v2.svg",
  "/assets/logo-avel-lumiere-original.svg",
  "/la-source-du-matin/fonts/playfair.woff2",
  "/parole-et-lumiere/icons/icon-192.png",
  "/ma-course-spirituelle/icons/icon-192.png",
  "/blog/",
  "/blog/manifest.webmanifest",
  "/blog/icons/blog-avel-lumiere.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith("avel-home-") && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate" && (url.pathname === "/" || url.pathname === "/index.html")) {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
          return response;
        })
        .catch(async () => (await caches.match(request)) || caches.match("/index.html"))
    );
    return;
  }

  if (APP_SHELL.includes(url.pathname)) {
    event.respondWith(
      caches.match(request).then(cached => cached || fetch(request).then(response => {
        if (response.ok) caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
        return response;
      }))
    );
  }
});
