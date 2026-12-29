// La Source du Matin autonome — contenus et ressources alignés sur l’application Avel & Lumière.
const CACHE_PREFIX = "sdm-";
const CACHE = "sdm-v12";
const APP_PATH = new URL(self.registration.scope).pathname;
const SHARED_PATHS = new Set([
  "/versets-du-blog.js",
  "/versets-du-blog.json",
  "/avel-engagement.js",
  "/parole-et-lumiere/verse-cover.css",
  "/parole-et-lumiere/verse-cover.js",
  "/parole-et-lumiere/icons/icon-source-du-matin.svg",
  "/parole-et-lumiere/icons/icon-192.png",
  "/parole-et-lumiere/icons/icon-512.png",
  "/parole-et-lumiere/icons/icon-maskable-512.png",
  "/parole-et-lumiere/icons/apple-touch-icon.png"
]);
const CORE_FILES = ["./", "./index.html", "./manifest.webmanifest"];
const OPTIONAL_FILES = [
  "./lac-au-matin.webp",
  "./fonts/playfair.woff2",
  "./fonts/playfair-italique.woff2",
  "./fonts/inter.woff2",
  "../versets-du-blog.js",
  "../versets-du-blog.json",
  "../avel-engagement.js",
  "../parole-et-lumiere/verse-cover.css",
  "../parole-et-lumiere/verse-cover.js",
  "../parole-et-lumiere/icons/icon-source-du-matin.svg",
  "../parole-et-lumiere/icons/icon-192.png",
  "../parole-et-lumiere/icons/icon-512.png",
  "../parole-et-lumiere/icons/icon-maskable-512.png",
  "../parole-et-lumiere/icons/apple-touch-icon.png"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(CORE_FILES.map(async file => {
      try { await cache.add(file); } catch (error) { console.warn("Ressource principale non mise en cache :", file, error); }
    }));
    await Promise.all(OPTIONAL_FILES.map(async file => {
      try { await cache.add(file); } catch (error) { console.warn("Ressource partagée facultative ignorée :", file, error); }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const inApp = url.pathname.startsWith(APP_PATH);
  const isShared = SHARED_PATHS.has(url.pathname);
  if (!inApp && !isShared) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request, { cache: "no-cache" });
      if (response && response.ok) cache.put(request, response.clone()).catch(() => {});
      return response;
    } catch (error) {
      const cached = await cache.match(request);
      if (cached) return cached;
      if (request.mode === "navigate" && inApp) return (await cache.match("./index.html")) || Response.error();
      return Response.error();
    }
  })());
});
