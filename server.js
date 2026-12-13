// Small local server: serves the app and the data, and refreshes the "live" animals every hour.
// Start: npm start   →   open the address shown (also from your phone, on the same Wi-Fi network)

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import { ANIMALS } from "./animals.config.mjs";
import { buildTracks, fetchMovebankPublic, fetchMovebankAuth } from "./lib/tracks.mjs";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PUB = path.join(ROOT, "public");
const LIVE_CACHE = path.join(ROOT, ".cache", "live");
fs.mkdirSync(LIVE_CACHE, { recursive: true });

// --- .env (optional) ------------------------------------------------------
const envFile = path.join(ROOT, ".env");
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.HOST || "0.0.0.0";
const LIVE_TTL = (Number(process.env.LIVE_REFRESH_MINUTES) || 60) * 60e3;
const MB_USER = process.env.MOVEBANK_USER;
const MB_PASS = process.env.MOVEBANK_PASSWORD;
const TRUST_PROXY = process.env.TRUST_PROXY === "1";
const ALLOWED_ORIGINS = new Set(
  (process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
};

// CORS is only enabled for /api/* and only for explicitly allowed origins.
function corsHeaders(req) {
  const origin = req.headers.origin;
  if (!origin || !ALLOWED_ORIGINS.has(origin)) return {};
  return { "Access-Control-Allow-Origin": origin, Vary: "Origin" };
}

function send(req, res, status, body, type = "application/json; charset=utf-8", extra = {}) {
  const buf = Buffer.isBuffer(body) ? body : Buffer.from(typeof body === "string" ? body : JSON.stringify(body));
  const gz = /gzip/.test(req.headers["accept-encoding"] || "") && /json|javascript|css|html|svg/.test(type) && buf.length > 1024;
  const cors = req.url.startsWith("/api/") ? corsHeaders(req) : {};
  res.writeHead(status, { "Content-Type": type, ...(gz ? { "Content-Encoding": "gzip" } : {}), ...cors, ...extra });
  res.end(gz ? zlib.gzipSync(buf) : buf);
}

// --- Client IP and in-memory rate limiting ------------------------------------------------
// Behind a reverse proxy the client IP is the first X-Forwarded-For entry (only when trusted).
function clientIp(req) {
  if (TRUST_PROXY) {
    const raw = req.headers["x-forwarded-for"];
    const first = Array.isArray(raw) ? raw[0] : raw;
    if (first && first.trim()) return first.split(",")[0].trim();
  }
  return req.socket.remoteAddress || "unknown";
}

const RATE_WINDOW_MS = 60e3;
const rateWindows = new Map(); // `${bucket}|${ip}` -> { start, count }
function rateLimited(req, bucket, limit) {
  const now = Date.now();
  const id = `${bucket}|${clientIp(req)}`;
  let win = rateWindows.get(id);
  if (!win || now - win.start >= RATE_WINDOW_MS) {
    win = { start: now, count: 0 };
    rateWindows.set(id, win);
  }
  win.count++;
  return win.count > limit;
}
setInterval(() => {
  const now = Date.now();
  for (const [id, win] of rateWindows) if (now - win.start >= 2 * RATE_WINDOW_MS) rateWindows.delete(id);
}, RATE_WINDOW_MS).unref();

function photoMeta(id) {
  try {
    return JSON.parse(fs.readFileSync(path.join(PUB, "img", `${id}.json`), "utf8"));
  } catch {
    return null;
  }
}

// "Live" = Movebank study with a window of recent days; the others are journeys saved on disk
const isLive = (a) => (a.source.type === "live" && !!a.source.days) || a.source.type === "movebank";
// A live animal silent for a month moves to "Grandi viaggi del passato"; it returns to Live as soon as new positions arrive
const LIVE_MAX_SILENCE = 30 * 86400; // seconds
const isActive = (a, span) => isLive(a) && !!span.last && Date.now() / 1000 - span.last < LIVE_MAX_SILENCE;

// First and last date of each animal (to sort by most recent). Re-read only when the file changes.
const spanCache = new Map();
function dateSpan(a) {
  const live = path.join(LIVE_CACHE, `${a.id}.json`);
  const file = isLive(a) && fs.existsSync(live) ? live : path.join(PUB, "data", `${a.id}.json`);
  if (!fs.existsSync(file)) return { first: null, last: null };
  const mtime = fs.statSync(file).mtimeMs;
  const hit = spanCache.get(file);
  if (hit && hit.mtime === mtime) return hit.span;
  let span = { first: null, last: null };
  try {
    const inds = JSON.parse(fs.readFileSync(file, "utf8")).individuals || [];
    if (inds.length) span = { first: Math.min(...inds.map((i) => i.start)), last: Math.max(...inds.map((i) => i.end)) };
  } catch { /* file being written: retry on the next request */ }
  spanCache.set(file, { mtime, span });
  return span;
}

// Who is in Italy right now: last position of each live individual.
// A quick first filter with a bounding box around Italy, then confirmed by country name (Nominatim, cached).
const ITALY_MAX_AGE = LIVE_MAX_SILENCE; // same rule as the Live section: any live individual whose last fix is in Italy
const IT_BOX = { s: 35.3, n: 47.2, w: 6.5, e: 18.8 };
function italyNow(a) {
  if (!isLive(a)) return [];
  const file = path.join(LIVE_CACHE, `${a.id}.json`);
  if (!fs.existsSync(file)) return [];
  let inds = [];
  try { inds = JSON.parse(fs.readFileSync(file, "utf8")).individuals || []; } catch { return []; }
  const out = [];
  for (const i of inds) {
    const [t, lat, lon0] = i.points[i.points.length - 1];
    if (Date.now() / 1000 - t > ITALY_MAX_AGE) continue; // silent tag: not "right now" anymore
    const lon = ((((lon0 + 180) % 360) + 360) % 360) - 180;
    if (lat < IT_BOX.s || lat > IT_BOX.n || lon < IT_BOX.w || lon > IT_BOX.e) continue;
    const key = `${lat.toFixed(2)},${lon.toFixed(2)}`;
    const pl = places[key];
    if (!pl) { placeName(lat, lon).catch(() => {}); continue; } // will be known on the next pass
    if (pl.cc === "it" || (!pl.cc && pl.country === "Italia")) out.push({ tag: i.tag, name: i.name, city: pl.city || pl.region || null });
  }
  return out;
}

function catalog() {
  return ANIMALS.filter((a) => a.source.type !== "movebank" || (MB_USER && MB_PASS)).map((a) => {
    const span = dateSpan(a);
    const live = isActive(a, span);
    return {
    id: a.id,
    name: a.name,
    color: a.color,
    habitat: a.habitat,
    move: a.move,
    fact: a.fact,
    live,
    italy: live ? italyNow(a) : [],
    crop: a.crop || null,
    icon: fs.existsSync(path.join(PUB, "icons", `${a.id}.svg`)) ? `icons/${a.id}.svg` : null,
    photo: fs.existsSync(path.join(PUB, "img", `${a.id}.jpg`)) ? `img/${a.id}.jpg` : null,
    photoCredit: photoMeta(a.id),
    ...span,
    credit: a.source.credit,
    license: a.source.license,
    ready: isLive(a) || fs.existsSync(path.join(PUB, "data", `${a.id}.json`)),
    };
  });
}

const inflight = new Map();
async function liveTrack(a) {
  const file = path.join(LIVE_CACHE, `${a.id}.json`);
  if (fs.existsSync(file) && Date.now() - fs.statSync(file).mtimeMs < LIVE_TTL) return fs.readFileSync(file);
  if (inflight.has(a.id)) return inflight.get(a.id);
  const job = (async () => {
    try {
      const byInd = a.source.type === "movebank" ? await fetchMovebankAuth(a.source, MB_USER, MB_PASS) : await fetchMovebankPublic(a.source);
      const individuals = buildTracks(byInd, a.source, a.names);
      if (!individuals.length) throw new Error("no data received");
      const buf = Buffer.from(JSON.stringify({ id: a.id, updated: Date.now(), live: true, individuals }));
      fs.writeFileSync(file, buf);
      scheduleTrackCellsRefresh();
      console.log(`🔄 ${a.name}: updated (${individuals.length} individuals)`);
      return buf;
    } catch (e) {
      console.warn(`⚠ ${a.name}: refresh failed (${e.message}), using the last available copy`);
      if (fs.existsSync(file)) return fs.readFileSync(file);
      const fallback = path.join(PUB, "data", `${a.id}.json`);
      if (fs.existsSync(fallback)) return fs.readFileSync(fallback);
      throw e;
    } finally {
      inflight.delete(a.id);
    }
  })();
  inflight.set(a.id, job);
  return job;
}

// --- Tracked areas for /api/place ------------------------------------------------------
// Place names are only useful next to an animal, so keep a Set of rounded 0.5° grid cells
// covering every known track (live cache + public/data). It is rebuilt after track updates.
const GRID = 0.5;
let trackCells = new Set();
function addTrackCells(cells, file) {
  try {
    const data = JSON.parse(fs.readFileSync(file, "utf8"));
    for (const ind of data.individuals || []) {
      for (const [, lat, lon] of ind.points || []) {
        if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
        const lonN = ((((lon + 180) % 360) + 360) % 360) - 180;
        cells.add(`${Math.round(lat / GRID)},${Math.round(lonN / GRID)}`);
      }
    }
  } catch { /* file missing or being written: ignore it */ }
}
function rebuildTrackCells() {
  const cells = new Set();
  for (const dir of [LIVE_CACHE, path.join(PUB, "data")]) {
    let names = [];
    try { names = fs.readdirSync(dir); } catch { continue; }
    for (const name of names) if (name.endsWith(".json")) addTrackCells(cells, path.join(dir, name));
  }
  trackCells = cells;
}
let trackCellsTimer = null;
function scheduleTrackCellsRefresh() {
  if (trackCellsTimer) return;
  trackCellsTimer = setTimeout(() => { trackCellsTimer = null; rebuildTrackCells(); }, 2000);
  trackCellsTimer.unref();
}
function isNearTrack(lat, lon) {
  return trackCells.has(`${Math.round(lat / GRID)},${Math.round(lon / GRID)}`);
}
rebuildTrackCells();

// --- Place name (city) from coordinates: OpenStreetMap's Nominatim, free ---------------
// Usage policy: at most 1 request per second and cached results. Responses are saved to disk.
const PLACES_FILE = path.join(ROOT, ".cache", "places.json");
let places = {};
try { places = JSON.parse(fs.readFileSync(PLACES_FILE, "utf8")); } catch { /* first run */ }
// Old entries (without the Italian-name pass) are looked up again
const PLACES_V = 2;
for (const k of Object.keys(places)) if (!places[k].sea && places[k].v !== PLACES_V) delete places[k];
// Country names always in Italian (from the ISO code), place names cleaned of administrative notes in brackets
const COUNTRY_IT = new Intl.DisplayNames(["it"], { type: "region" });
const cleanName = (s) => (s ? s.replace(/\s*\([^)]*\)/g, "").replace(/^(Parroquia|Municipio|Comune di|Provincia di|Province of|County of)\s+/i, "").trim() || null : null);
let placesDirty = false;
setInterval(() => {
  if (placesDirty) { fs.writeFileSync(PLACES_FILE, JSON.stringify(places)); placesDirty = false; }
}, 10000);
let nominatimQueue = Promise.resolve();
function placeName(lat, lon) {
  const key = `${lat.toFixed(2)},${lon.toFixed(2)}`; // ~1 km
  if (key in places) return Promise.resolve(places[key]);
  const job = nominatimQueue.then(async () => {
    if (key in places) return places[key];
    const u = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=10&namedetails=1&accept-language=it&lat=${lat}&lon=${lon}`;
    const r = await fetch(u, { headers: { "User-Agent": "animal-tracker-local/1.0 (personal, non-commercial)" } });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const j = await r.json();
    const a = j.address || {};
    const nd = j.namedetails || {};
    let city = a.city || a.town || a.village || a.municipality || a.hamlet || a.county || a.state_district || a.state || null;
    // the found place's own Italian name, when OpenStreetMap has it (e.g. "Monaco di Baviera")
    if (nd["name:it"] && city && city === (nd.name || j.name)) city = nd["name:it"];
    city = cleanName(city);
    const region = cleanName(a.state);
    const cc = a.country_code || null;
    let country = a.country || null;
    try { if (cc) country = COUNTRY_IT.of(cc.toUpperCase()) || country; } catch { /* unknown code */ }
    const out = j.error ? { sea: true } : { v: PLACES_V, city, region: city === region ? null : region, country, cc };
    places[key] = out;
    placesDirty = true;
    return out;
  });
  nominatimQueue = job.then(() => new Promise((r) => setTimeout(r, 1100)), () => new Promise((r) => setTimeout(r, 1100)));
  return job;
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://x");
    const p = decodeURIComponent(url.pathname);

    if (req.method === "OPTIONS" && p.startsWith("/api/")) {
      res.writeHead(204, {
        ...corsHeaders(req),
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Max-Age": "86400",
      });
      return res.end();
    }

    if (p.startsWith("/api/")) {
      const isPlace = p === "/api/place";
      if (rateLimited(req, isPlace ? "place" : "api", isPlace ? 30 : 120)) {
        return send(req, res, 429, { error: "too many requests" }, undefined, { "Retry-After": "60" });
      }
    }

    if (p === "/api/place") {
      const lat = Number(url.searchParams.get("lat"));
      let lon = Number(url.searchParams.get("lon"));
      if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90) return send(req, res, 400, { error: "invalid coordinates" });
      lon = ((((lon + 180) % 360) + 360) % 360) - 180; // tracks can go beyond ±180°
      // Cached places are always fine; new lookups only near known tracks.
      if (!(`${lat.toFixed(2)},${lon.toFixed(2)}` in places) && !isNearTrack(lat, lon)) {
        return send(req, res, 403, { error: "outside tracked areas" });
      }
      try {
        return send(req, res, 200, await placeName(lat, lon), undefined, { "Cache-Control": "max-age=86400" });
      } catch (e) {
        return send(req, res, 502, { error: e.message });
      }
    }

    if (p === "/api/refresh") return send(req, res, 200, { updated: 0, skipped: "the Node server refreshes on its own" });

    if (p === "/api/animals") return send(req, res, 200, catalog(), undefined, { "Cache-Control": "no-cache" });

    const m = p.match(/^\/api\/track\/([a-z0-9-]+)$/);
    if (m) {
      const a = ANIMALS.find((x) => x.id === m[1]);
      if (!a) return send(req, res, 404, { error: "unknown animal" });
      if (isLive(a)) return send(req, res, 200, await liveTrack(a), undefined, { "Cache-Control": "no-cache" });
      const f = path.join(PUB, "data", `${a.id}.json`);
      if (!fs.existsSync(f)) return send(req, res, 404, { error: "data not downloaded yet: run npm run data" });
      return send(req, res, 200, fs.readFileSync(f), undefined, { "Cache-Control": "no-cache" });
    }

    // static files
    let f = path.normalize(path.join(PUB, p === "/" ? "index.html" : p));
    if (!f.startsWith(PUB)) return send(req, res, 403, "forbidden", "text/plain");
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return send(req, res, 404, "not found", "text/plain");
    const type = MIME[path.extname(f).toLowerCase()] || "application/octet-stream";
    const cache = /\/(vendor|img|icons)\//.test(f.replaceAll("\\", "/")) ? "public, max-age=604800" : "no-cache";
    send(req, res, 200, fs.readFileSync(f), type, { "Cache-Control": cache });
  } catch (e) {
    console.error(e);
    send(req, res, 500, { error: e.message });
  }
});

// Refresh the live animals automatically, even if nobody has the app open
function refreshAllLive() {
  for (const a of ANIMALS) {
    if (isLive(a)) liveTrack(a).catch(() => {}); // they go through the queue anyway, one at a time
  }
}
setInterval(refreshAllLive, LIVE_TTL + 5000);
// after refreshes, pre-fetch place names for the "In Italia adesso" section
setInterval(() => catalog(), 5 * 60e3);
setTimeout(() => catalog(), 30e3);

server.listen(PORT, HOST, () => {
  refreshAllLive();
  const ips = Object.values(os.networkInterfaces())
    .flat()
    .filter((i) => i && i.family === "IPv4" && !i.internal)
    .map((i) => i.address);
  console.log(`\n🐾  Animal Tracker is ready!\n`);
  console.log(`   On this computer:  http://localhost:${PORT}`);
  if (HOST === "0.0.0.0" || HOST === "::") {
    for (const ip of ips) console.log(`   On your phone:     http://${ip}:${PORT}   (same Wi-Fi network)`);
  }
  console.log(MB_USER ? `\n   Movebank account: active` : `\n   Movebank account: not configured (optional, see README)`);
  console.log(`   Live animals refreshed every ${LIVE_TTL / 60e3} minutes.\n`);
});
