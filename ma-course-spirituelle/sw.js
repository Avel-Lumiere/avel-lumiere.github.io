// Ma Course Spirituelle — service worker autonome.
const CACHE = "mcs-v39";
const CORE_FILES = ["./", "./index.html", "./manifest.webmanifest"];
const OPTIONAL_FILES = [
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
      .filter(key => key.startsWith("mcs-") && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith("/ma-course-spirituelle/")) return;
  if (url.pathname.endsWith("/versets-du-blog.json")) return;

  event.respondWith((async () => {
    try {
      const response = await fetch(request, { cache: "no-cache" });
      if (response && response.ok) {
        const cache = await caches.open(CACHE);
        cache.put(request, response.clone()).catch(() => {});
      }
      return response;
    } catch (error) {
      return (await caches.match(request))
        || (await caches.match("./index.html"))
        || Response.error();
    }
  })());
});
