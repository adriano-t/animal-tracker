// Service worker (active on localhost or https): try the network first, fall back to the last saved copy.
// This way the app and the most recently viewed journeys open even without a connection.
importScripts("config.js"); // sets self.API_BASE
const CACHE = "animali-v4";
const SHELL = ["./", "index.html", "style.css", "app.js", "trivia.js", "sounds.js", "config.js", "icon.svg", "manifest.webmanifest", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];

self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) =>
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())),
);
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  // same-origin files, plus the API when it lives on another server (GitHub Pages + Oracle Cloud)
  const isApi = self.API_BASE && e.request.url.startsWith(self.API_BASE);
  if (e.request.method !== "GET" || (url.origin !== location.origin && !isApi)) return;
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        if (r.status === 200) { // not 206: pieces of audio can't be cached
          const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
        return r;
      })
      .catch(() => caches.match(e.request)),
  );
});
