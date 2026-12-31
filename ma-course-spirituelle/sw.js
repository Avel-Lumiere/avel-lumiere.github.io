// Ma Course Spirituelle — service worker autonome.
const CACHE_PREFIX = "mcs-";
const CACHE = "mcs-v47";
const APP_PATH = new URL(self.registration.scope).pathname;
const CORE_FILES = ["./", "./index.html", "./manifest.webmanifest"];
const OPTIONAL_FILES = [
  "./sentier-haut.webp",
  "./sentier-bas.webp",
  "./fonts/merriweather.woff2",
  "./fonts/merriweather-italique.woff2",
  "./fonts/nunito.woff2",
  "../versets-du-blog.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(CORE_FILES.map(async file => {
      try { await cache.add(file); }
      catch (error) { console.warn("Ressource principale non mise en cache :", file, error); }
    }));
    await Promise.all(OPTIONAL_FILES.map(async file => {
      try { await cache.add(file); }
      catch (error) { console.warn("Ressource facultative ignorée :", file, error); }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith(APP_PATH)) return;
  // Le flux éditorial partagé reste piloté par son propre mécanisme.
  if (url.pathname.endsWith("/versets-du-blog.json")) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request, { cache: "no-cache" });
      if (response && response.ok) {
        await cache.put(request, response.clone()).catch(() => {});
      }
      return response;
    } catch (error) {
      return (await cache.match(request))
        || (request.mode === "navigate" ? await cache.match("./index.html") : null)
        || Response.error();
    }
  })());
});
