// Where the API lives.
// - Empty string: same server that serves the page (local `npm start`, phone on the same Wi-Fi).
// - On GitHub Pages the page is static, so the API is the Oracle Cloud server
//   (nginx proxies /animal-tracker/api/ to the Node server).
// Loaded by index.html and by the service worker (`self` works in both).
self.API_BASE = location.hostname.endsWith("github.io") ? "https://tiz010.sytes.net/animal-tracker/" : "";

// Release number, filled in when the site is published (GitHub workflow) or served (server.js)
self.APP_VERSION = "__VERSION__"; // changes at every release: used to drop the old cache
self.APP_NUMBER = "__NUMBER__"; // shown at the bottom of the home page, e.g. "1.9"
self.APP_DATE = "__DATE__"; // when it was published (ISO, UTC)
