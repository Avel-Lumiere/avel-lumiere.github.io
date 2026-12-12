// La Source du Matin – fonctionnement hors ligne (réseau d'abord, sinon la copie gardée)
const CACHE = "pel-v15";
const FILES = ["./", "./index.html", "../versets-du-blog.js", "./manifest.webmanifest", "./icons/icon-source-du-matin.svg", "./icons/icon-source-du-matin.webp", "./icons/icon-192.png", "./icons/icon-512.png", "./fond-meditation.jpg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(CACHE.split("-")[0]+"-") && k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  if (new URL(e.request.url).pathname.endsWith("/versets-du-blog.json")) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match("./index.html"))));
});
