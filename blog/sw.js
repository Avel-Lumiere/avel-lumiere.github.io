// Le Blog — service worker autonome, limité à /blog/.
const CACHE = "avel-blog-v2";
const CORE_FILES = ["./", "./index.html", "./manifest.webmanifest"];
const OPTIONAL_FILES = [
  "./icons/blog-avel-lumiere.svg",
  "./articles.json",
  "./contenus.json"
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
      .filter(key => key.startsWith("avel-blog-") && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (!url.pathname.startsWith("/blog/")) return;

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
