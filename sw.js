// Tap N Pray service worker: lets the app open and show the daily verse offline.
// © 2026–2027 Tap N Pray, https://tapnpray.com. Terms: LICENSE.md
// Bump CACHE_VERSION with every release so visitors get the new files. Keep it the same as
// APP_VERSION in index.html: an app left open compares the two to know that it is out of date.
const CACHE_VERSION = "tnp-v1.11.0";
const CORE_CACHE = `${CACHE_VERSION}-core`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;

// Small files needed to open the app and show today's verse.
const CORE_FILES = [
  "/",
  "/index.html",
  "/manifest.json",
  "/logo.svg",
  "/logo-white.svg",
  "/favicon.png?v=2",
  "/apple-touch-icon.png",
  "/icon-192.png?v=2",
  "/icon-512.png?v=2",
  "/BIBLE/KJV/daily.json"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CORE_CACHE)
      .then(cache => cache.addAll(CORE_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => !k.startsWith(CACHE_VERSION)).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Pages: network first so updates show right away, cached copy when offline.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CORE_CACHE).then(c => c.put("/index.html", copy));
          return res;
        })
        .catch(() => caches.match("/index.html"))
    );
    return;
  }

  // Google Fonts: serve from cache, refresh in the background.
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(staleWhileRevalidate(req));
    return;
  }

  // Everything else on our own site (Bible text, images, sounds, icons).
  // Audio uses range requests, so let the browser handle it directly.
  if (url.origin === self.location.origin && req.destination !== "audio" && !req.headers.has("range")) {
    event.respondWith(staleWhileRevalidate(req));
  }
});

async function staleWhileRevalidate(req) {
  const cache = await caches.open(RUNTIME_CACHE);
  const cached = (await cache.match(req)) || (await caches.match(req));
  const network = fetch(req)
    .then(res => {
      if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
      return res;
    })
    .catch(() => cached);
  return cached || network;
}
