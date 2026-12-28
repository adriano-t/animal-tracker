// Service worker (active on localhost or https): try the network first, fall back to the last saved copy.
// This way the app and the most recently viewed journeys open even without a connection.
importScripts("config.js"); // sets self.API_BASE

// Changes by itself at every release (see "Releases and cache" in the README): never edit it by hand.
// A different value makes browsers install this file again, which drops the old cache and updates the open pages.
const VERSION = "__VERSION__";
const CACHE = `animali-${VERSION}`;
const DATA = "animali-data"; // journeys already viewed: kept across releases, so they still open offline
const SHELL = ["./", "index.html", "style.css", "app.js", "trivia.js", "trivia-archive.js", "looks.js", "speech.js", "sounds.js", "config.js", "icon.svg", "manifest.webmanifest", "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css"];

// "reload" skips the browser's own cache: GitHub Pages lets it reuse files for 10 minutes
self.addEventListener("install", (e) => e.waitUntil(
  caches.open(CACHE).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()),
));
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  const old = (await caches.keys()).filter((k) => k !== CACHE && k !== DATA);
  await Promise.all(old.map((k) => caches.delete(k)));
  await self.clients.claim();
  // Pages from before automatic updates (caches "animali-v1"..."v4") don't understand the message: reload them from here
  const legacy = old.some((k) => /^animali-v\d+$/.test(k));
  for (const c of await self.clients.matchAll({ type: "window" })) {
    if (legacy) c.navigate(c.url).catch(() => {});
    else c.postMessage({ version: VERSION }); // app.js reloads at a good moment
  }
})()));
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  // same-origin files, plus the API when it lives on another server (GitHub Pages + Oracle Cloud)
  const isRemoteApi = self.API_BASE && e.request.url.startsWith(self.API_BASE);
  if (e.request.method !== "GET" || (url.origin !== location.origin && !isRemoteApi)) return;
  const isApi = isRemoteApi || url.pathname.includes("/api/");
  // Code and pages: always ask the server if they changed (a tiny 304 answer when they didn't).
  // Photos and sounds have their version in the URL, so the browser can keep them.
  const fresh = !isApi && !/\/(vendor|img|icons|audio)\//.test(url.pathname);
  e.respondWith(
    fetch(e.request, fresh ? { cache: "no-cache" } : undefined)
      .then((r) => {
        if (r.status === 200) { // not 206: pieces of audio can't be cached
          const copy = r.clone(); caches.open(isApi ? DATA : CACHE).then((c) => c.put(e.request, copy)); }
        return r;
      })
      .catch(() => caches.match(e.request)),
  );
});
