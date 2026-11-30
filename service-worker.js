// service-worker.js — NAIKKAN VERSION setiap kali kamu mengubah file website,
// supaya cache lama dibuang dan pengunjung dapat versi terbaru.
const VERSION = "v2";
const CACHE = `portfolio-${VERSION}`;
const ASSETS = [
  "./", "./index.html", "./404.html", "./manifest.json",
  "./css/themes.css", "./css/main.css", "./css/components.css", "./css/responsive.css",
  "./js/main.js", "./js/data.js", "./js/utils.js", "./js/render.js", "./js/projects.js", "./js/gallery.js",
  "./js/navigation.js", "./js/theme.js", "./js/theme-init.js", "./js/animations.js", "./js/pwa.js",
  "./assets/images/placeholder.svg", "./assets/icons/favicon.svg",
  "./assets/icons/icon-192.png", "./assets/icons/icon-512.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.allSettled(ASSETS.map((a) => c.add(a)))).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const fontHost = ["fonts.googleapis.com", "fonts.gstatic.com"].includes(url.hostname);
  if (url.origin !== location.origin && !fontHost) return; // link eksternal lain: biarkan browser

  // Halaman: network-first (selalu coba versi terbaru), cadangan dari cache
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return r; })
      .catch(() => caches.match(req).then((m) => m || caches.match("./index.html"))));
    return;
  }
  // Aset & font: cache dulu, perbarui di belakang layar
  e.respondWith(caches.match(req).then((cached) => {
    const net = fetch(req).then((r) => { if (r.ok || r.type === "opaque") { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return r; }).catch(() => cached);
    return cached || net;
  }));
});
