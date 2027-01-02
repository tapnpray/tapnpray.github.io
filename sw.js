// Tap N Pray service worker: lets the app open and show the daily verse offline.
// © 2026–2027 Tap N Pray, https://tapnpray.com. Terms: LICENSE.md
// Bump CACHE_VERSION with every release so visitors get the new files. Keep it the same as
// APP_VERSION in index.html: an app left open compares the two to know that it is out of date.
const CACHE_VERSION = "tnp-v1.25.1";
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
  "/BIBLE/KJV/daily.json",
  "/BIBLE/KJV/explain.json"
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
        keys.filter(k => !k.startsWith(CACHE_VERSION) && k !== "reminder" && k !== "hope").map(k => caches.delete(k))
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

  // Books of Hope's readings saved on this phone (index.html puts them in the "hope" cache).
  if (url.origin === self.location.origin && url.pathname.startsWith("/saved/heart/")) {
    event.respondWith(savedReading(req, url.pathname));
    return;
  }

  // Everything else on our own site (Bible text, images, sounds, icons).
  // Audio uses range requests, so let the browser handle it directly.
  if (url.origin === self.location.origin && req.destination !== "audio" && !req.headers.has("range")) {
    event.respondWith(staleWhileRevalidate(req));
  }
});

// Players ask for a part of the file at a time (iPhone insists on it), so answer with just that part.
async function savedReading(req, path) {
  const whole = await (await caches.open("hope")).match(path);
  if (!whole) return new Response(null, { status: 404 });
  const body = await whole.blob(), headers = { "content-type": "audio/mpeg", "accept-ranges": "bytes" };
  const r = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get("range") || "");
  if (!r || !(r[1] || r[2])) return new Response(body, { headers: { ...headers, "content-length": String(body.size) } });
  const start = r[1] ? Number(r[1]) : Math.max(body.size - Number(r[2]), 0);
  const end = r[1] && r[2] ? Math.min(Number(r[2]), body.size - 1) : body.size - 1;
  if (start > end) return new Response(null, { status: 416, headers: { "content-range": `bytes */${body.size}` } });
  return new Response(body.slice(start, end + 1, "audio/mpeg"), { status: 206, headers: { ...headers, "content-length": String(end - start + 1), "content-range": `bytes ${start}-${end}/${body.size}` } });
}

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

// The evening reminder. The push itself is empty: the words come from a note the app leaves on this phone.
self.addEventListener("push", event => event.waitUntil(remind()));
async function readNote() {
  try { return (await (await (await caches.open("reminder")).match("/note")).json()) || {}; } catch (e) { return {}; }
}
async function remind() {
  const note = await readNote(), now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const n = (note.day === today ? note.left : note.fresh) || 3, where = note.book ? `in ${note.book}` : "of reading or listening";
  const closed = note.day === today && note.closed; // closed while offline, so the sender didn't know. A push must always show something.
  await self.registration.showNotification(closed ? "Today’s circle is closed" : "Today’s circle is still open", {
    body: closed ? "Well done. See you tomorrow." : `${n} minute${n === 1 ? "" : "s"} ${where} will close it.`,
    icon: "/icon-192.png?v=2", tag: "circle"
  });
}
self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil((async () => {
    const open = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    if (open.length) { try { await open[0].focus(); return; } catch (e) { /* open a new one */ } }
    const note = await readNote();
    await self.clients.openWindow(note.app ? `/?app=${note.app}` : "/");
  })());
});
