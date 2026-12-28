// Small local server: serves the app and the data, and refreshes the "live" animals every hour.
// Start: npm start   →   open the address shown (also from your phone, on the same Wi-Fi network)

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import zlib from "node:zlib";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
import { ANIMALS } from "./animals.config.mjs";
import { MAX_SILENCE, mergeArchive, splitTracks } from "./lib/split.mjs";
import { withRealNames } from "./lib/real-names.mjs";
import { buildTracks, fetchMovebankPublic, fetchMovebankAuth, fetchMovebankSexes, UA } from "./lib/tracks.mjs";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PUB = path.join(ROOT, "public");
const LIVE_CACHE = path.join(ROOT, ".cache", "live");
const PAST_CACHE = path.join(ROOT, ".cache", "past"); // journeys of the live individuals, kept after they fall silent (don't delete: Movebank data older than the live window is not downloaded again)
const SEX_CACHE = path.join(ROOT, ".cache", "sex"); // one file per study: { tag: "m" | "f" }
for (const d of [LIVE_CACHE, PAST_CACHE, SEX_CACHE]) fs.mkdirSync(d, { recursive: true });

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
  ".mp3": "audio/mpeg",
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

// The version in the URL changes with the file, so browsers don't keep showing a replaced photo (img/ is cached for a week)
function photoUrl(id) {
  const f = path.join(PUB, "img", `${id}.jpg`);
  return fs.existsSync(f) ? `img/${id}.jpg?v=${Math.round(fs.statSync(f).mtimeMs / 1000).toString(36)}` : null;
}

// Writes the release number and date into sw.js and config.js (see public/sw.js): they change whenever a file of the page changes
const STAMPED = new Set(["sw.js", "config.js"]);
function stamp(text) {
  const files = fs.readdirSync(PUB, { withFileTypes: true }).filter((d) => d.isFile()).map((d) => d.name).sort();
  const h = crypto.createHash("sha1");
  let last = 0; // the newest file tells when the page was updated
  for (const n of files) {
    const s = fs.statSync(path.join(PUB, n));
    h.update(`${n}:${s.size}:${s.mtimeMs};`);
    last = Math.max(last, s.mtimeMs);
  }
  return text.replace("__VERSION__", h.digest("hex").slice(0, 12)).replace("__NUMBER__", "locale").replace("__DATE__", new Date(last).toISOString());
}

function photoMeta(id) {
  try {
    return JSON.parse(fs.readFileSync(path.join(PUB, "img", `${id}.json`), "utf8"));
  } catch {
    return null;
  }
}

// Where the live positions of a species come from: its own source or, for a dataset of the past, the optional `live` one
function liveSource(a) {
  const s = a.live || a.source;
  if (s.type === "movebank") return MB_USER && MB_PASS ? s : null;
  return s.type === "live" && s.days ? s : null;
}

const readTrack = (file) => { try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch { return {}; } };
const readInds = (file) => readTrack(file).individuals || [];
const mtime = (file) => { try { return fs.statSync(file).mtimeMs; } catch { return 0; } };

// Males and females: Movebank tells in a separate request, repeated once a week per study.
// It is added when the tracks are read, so the journeys archived before get it too.
const SEX_TTL = 7 * 86400e3;
const sexFile = (studyId) => path.join(SEX_CACHE, `${studyId}.json`);
const studiesOf = (a) => [a.source, a.live].filter((s) => s?.studyId && s.type !== "movebank-archive").map((s) => s.studyId);
function withSex(a, inds) {
  const sexes = new Map(studiesOf(a).flatMap((id) => Object.entries(readTrack(sexFile(id)))));
  return inds.map((i) => (!i.sex && sexes.has(i.tag) ? { ...i, sex: sexes.get(i.tag) } : i));
}
const sexInflight = new Set();
function refreshSexes() {
  if (!MB_USER || !MB_PASS) return;
  for (const id of new Set(ANIMALS.flatMap(studiesOf))) {
    if (sexInflight.has(id) || Date.now() - mtime(sexFile(id)) < SEX_TTL) continue;
    sexInflight.add(id);
    fetchMovebankSexes(id, MB_USER, MB_PASS)
      .then((sexes) => fs.writeFileSync(sexFile(id), JSON.stringify(Object.fromEntries(sexes))))
      .catch((e) => console.warn(`⚠ study ${id}: sex of the individuals not available (${e.message})`))
      .finally(() => sexInflight.delete(id));
  }
}

// Individuals of a species: those transmitting now and those of the past (lib/split.mjs). Rebuilt when a file changes
// and every 10 minutes, because an individual moves to the past just by being silent.
const splitCache = new Map();
function tracksOf(a) {
  const [live, past, fixed] = [path.join(LIVE_CACHE, `${a.id}.json`), path.join(PAST_CACHE, `${a.id}.json`), path.join(PUB, "data", `${a.id}.json`)];
  const src = liveSource(a);
  const key = [live, past, fixed, ...studiesOf(a).map(sexFile)].map(mtime).join() + (src ? `,${Math.floor(Date.now() / 600e3)}` : "");
  const hit = splitCache.get(a.id);
  if (hit?.key === key) return hit;
  const downloaded = !!src && mtime(live) > 0;
  const saved = readInds(fixed);
  const last = readTrack(live);
  // Silence is counted up to the last download: if Movebank or this server were down for days, nobody was really silent
  const now = Date.now() / 1000;
  const asOf = last.updated && now - last.updated / 1000 < MAX_SILENCE ? last.updated / 1000 : now;
  const out = src
    ? { ...splitTracks(downloaded ? last.individuals || [] : saved, readInds(past), saved, asOf) }
    : { live: [], past: saved };
  out.live = withRealNames(a.id, withSex(a, out.live));
  out.past = withRealNames(a.id, withSex(a, out.past));
  Object.assign(out, { key, downloaded, updated: last.updated || null });
  splitCache.set(a.id, out);
  return out;
}

// A species with both kinds of individuals has two cards: "lupo" (live) and "lupo-passato"
const PAST_ID = "-passato";

// Who is in Italy right now: last position of each live individual.
// A quick first filter with a bounding box around Italy, then confirmed by country name (Nominatim, cached).
const ITALY_MAX_AGE = MAX_SILENCE; // same rule as the Live section: any live individual whose last fix is in Italy
const IT_BOX = { s: 35.3, n: 47.2, w: 6.5, e: 18.8 };
function italyNow(inds) {
  const out = [];
  for (const i of inds) {
    const [t, lat, lon0] = i.points[i.points.length - 1];
    if (Date.now() / 1000 - t > ITALY_MAX_AGE) continue; // silent tag: not "right now" anymore
    const lon = ((((lon0 + 180) % 360) + 360) % 360) - 180;
    if (lat < IT_BOX.s || lat > IT_BOX.n || lon < IT_BOX.w || lon > IT_BOX.e) continue;
    const key = `${lat.toFixed(2)},${lon.toFixed(2)}`;
    const pl = places[key];
    if (!pl || staleOffshore(pl)) placeName(lat, lon).catch(() => {}); // will be known on the next pass
    if (!pl) continue;
    if (pl.cc === "it" || (!pl.cc && pl.country === "Italia")) out.push({ tag: i.tag, name: i.name, sex: i.sex, city: pl.city || (pl.near ? null : pl.region) || null, near: pl.near || null, last: t });
  }
  return out;
}

function catalog() {
  return ANIMALS.filter((a) => a.source.type !== "movebank" || (MB_USER && MB_PASS)).flatMap((a) => {
    const t = tracksOf(a);
    const src = liveSource(a);
    // just added and not downloaded yet: it counts as live, the first download can take a while in the Movebank queue
    const live = !!src && (t.live.length > 0 || !t.downloaded);
    const cards = [];
    if (live) cards.push(cardData(a, a.id, true, t.live, [src]));
    if (t.past.length || !live) cards.push(cardData(a, live ? a.id + PAST_ID : a.id, false, t.past, a.live ? [a.source, ...(src ? [src] : [])] : [a.source]));
    return cards;
  });
}

// end of the credits: who chose the names of the individuals
function namesNote(inds) {
  const real = inds.filter((i) => i.official).length;
  return !real ? "nomi inventati" : real === inds.length ? "nomi dati dagli scienziati" : "nomi in parte dati dagli scienziati, in parte inventati";
}

function cardData(a, id, live, inds, sources) {
  return {
    id,
    kind: a.id, // same photo, trivia and sound for both cards of a species
    name: a.name,
    group: a.group,
    color: a.color,
    habitat: a.habitat,
    move: a.move,
    fact: a.fact || null,
    live,
    italy: live ? italyNow(inds) : [],
    crop: a.crop || null,
    icon: fs.existsSync(path.join(PUB, "icons", `${a.id}.svg`)) ? `icons/${a.id}.svg` : null,
    photo: photoUrl(a.id),
    photoCredit: photoMeta(a.id),
    female: a.female && photoUrl(`${a.id}-f`) ? { photo: photoUrl(`${a.id}-f`), crop: a.female.crop || null, photoCredit: photoMeta(`${a.id}-f`) } : null,
    first: inds.length ? Math.min(...inds.map((i) => i.start)) : null, // to sort by most recent
    last: inds.length ? Math.max(...inds.map((i) => i.end)) : null,
    credit: [...new Set(sources.map((s) => s.credit))].join(" · ").replaceAll("nomi inventati", namesNote(inds)),
    license: [...new Set(sources.map((s) => s.license))].join(" · "),
    ready: live || inds.length > 0 || !!liveSource(a),
  };
}

// Movebank answers one request at a time, so a refresh may wait minutes for its turn: whoever opens an animal
// gets the last saved copy right away, while the refresh goes on in the background (the page re-reads it later).
// Only an animal never downloaded before has to wait.
async function ensureLive(a) {
  const file = path.join(LIVE_CACHE, `${a.id}.json`);
  if (!fs.existsSync(file)) return refreshTrack(a, file);
  if (Date.now() - fs.statSync(file).mtimeMs >= LIVE_TTL) refreshTrack(a, file).catch(() => {});
}

// Journeys of one card: "lupo" = the live ones (or the past ones when nobody is live), "lupo-passato" = only the past ones
async function cardTracks(a, pastOnly) {
  if (liveSource(a) && !pastOnly) {
    try { await ensureLive(a); } catch (e) { if (!tracksOf(a).live.length && !tracksOf(a).past.length) throw e; }
  }
  const t = tracksOf(a);
  const live = !pastOnly && t.live.length > 0;
  return { id: pastOnly ? a.id + PAST_ID : a.id, updated: t.updated, live, individuals: live ? t.live : t.past };
}

const inflight = new Map();
function refreshTrack(a, file) {
  if (inflight.has(a.id)) return inflight.get(a.id);
  const job = (async () => {
    try {
      const src = liveSource(a);
      const byInd = src.type === "movebank" ? await fetchMovebankAuth(src, MB_USER, MB_PASS) : await fetchMovebankPublic(src);
      const individuals = buildTracks(byInd, src, a.names);
      if (!individuals.length) throw new Error("no data received");
      // first the archive: the previous download may still have points that are missing from the new one
      const past = path.join(PAST_CACHE, `${a.id}.json`);
      const archive = mergeArchive(mergeArchive(readInds(past), readInds(file)), individuals, byInd);
      fs.writeFileSync(`${past}.tmp`, JSON.stringify({ id: a.id, individuals: archive }));
      fs.renameSync(`${past}.tmp`, past); // never leaves a half-written archive
      fs.writeFileSync(file, JSON.stringify({ id: a.id, updated: Date.now(), live: true, individuals }));
      scheduleTrackCellsRefresh();
      console.log(`🔄 ${a.name}: updated (${individuals.length} individuals)`);
    } catch (e) {
      console.warn(`⚠ ${a.name}: refresh failed (${e.message}), using the last available copy`);
      if (!fs.existsSync(file)) throw e;
    } finally {
      inflight.delete(a.id);
    }
  })();
  inflight.set(a.id, job);
  return job;
}

// --- Tracked areas for /api/place ------------------------------------------------------
// Place names are only useful next to an animal, so keep a Set of rounded 0.5° grid cells
// covering every known track (live cache + archive + public/data). It is rebuilt after track updates.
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
  for (const dir of [LIVE_CACHE, PAST_CACHE, path.join(PUB, "data")]) {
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
// A few km off the coast (territorial waters) Nominatim only knows the country, with no city: we then ask
// Photon (OpenStreetMap data, free, no key) for the closest town. `near` = that town, null = none within range.
const NEAR_KM = 40;
async function nearestTown(lat, lon) {
  const r = await fetch(`https://photon.komoot.io/reverse?lat=${lat}&lon=${lon}&radius=${NEAR_KM}&layer=city&limit=1`, {
    headers: { "User-Agent": UA },
    signal: AbortSignal.timeout(10e3),
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const p = (await r.json()).features?.[0]?.properties;
  return p ? { city: cleanName(p.name), region: cleanName(p.state) } : null;
}
// Offshore entry whose nearest town could not be asked yet (older cache, or Photon was down): try again
const staleOffshore = (pl) => !pl.sea && !pl.city && pl.near === undefined && !(pl.retry > Date.now());

let nominatimQueue = Promise.resolve();
function placeName(lat, lon) {
  const key = `${lat.toFixed(2)},${lon.toFixed(2)}`; // ~1 km
  const known = () => key in places && !staleOffshore(places[key]);
  if (known()) return Promise.resolve(places[key]);
  const job = nominatimQueue.then(async () => {
    if (known()) return places[key];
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
    if (!out.sea && !out.city) {
      try {
        const town = await nearestTown(lat, lon);
        out.near = town?.city || null;
        out.region ||= town?.region || null;
      } catch (e) {
        out.retry = Date.now() + 3600e3; // Photon unreachable: keep the country, ask again in an hour
        console.warn(`⚠ nearest town: ${e.message}`);
      }
    }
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
      const pastOnly = m[1].endsWith(PAST_ID);
      const a = ANIMALS.find((x) => x.id === (pastOnly ? m[1].slice(0, -PAST_ID.length) : m[1]));
      if (!a) return send(req, res, 404, { error: "unknown animal" });
      if (liveSource(a)) {
        const t = await cardTracks(a, pastOnly);
        return send(req, res, t.individuals.length ? 200 : 404, t.individuals.length ? t : { error: "no journeys" }, undefined, { "Cache-Control": "no-cache" });
      }
      const f = path.join(PUB, "data", `${a.id}.json`);
      if (!fs.existsSync(f)) return send(req, res, 404, { error: "data not downloaded yet: run npm run data" });
      return send(req, res, 200, { ...readTrack(f), individuals: tracksOf(a).past }, undefined, { "Cache-Control": "no-cache" });
    }

    // static files
    let f = path.normalize(path.join(PUB, p === "/" ? "index.html" : p));
    if (!f.startsWith(PUB)) return send(req, res, 403, "forbidden", "text/plain");
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return send(req, res, 404, "not found", "text/plain");
    const type = MIME[path.extname(f).toLowerCase()] || "application/octet-stream";
    const cache = /\/(vendor|img|icons|audio)\//.test(f.replaceAll("\\", "/")) ? "public, max-age=604800" : "no-cache";
    let body = fs.readFileSync(f);
    if (STAMPED.has(path.relative(PUB, f))) body = Buffer.from(stamp(body.toString()));
    // iPhone and iPad only play audio from servers that answer partial requests ("Range: bytes=0-1")
    const range = type.startsWith("audio/") && /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || "");
    if (range && (range[1] || range[2])) {
      const from = range[1] ? Number(range[1]) : Math.max(0, body.length - Number(range[2]));
      const to = range[1] && range[2] ? Math.min(Number(range[2]), body.length - 1) : body.length - 1;
      if (from > to) return send(req, res, 416, "", type, { "Content-Range": `bytes */${body.length}` });
      return send(req, res, 206, body.subarray(from, to + 1), type, {
        "Cache-Control": cache, "Accept-Ranges": "bytes", "Content-Range": `bytes ${from}-${to}/${body.length}`, "Content-Length": to - from + 1,
      });
    }
    send(req, res, 200, body, type, { "Cache-Control": cache, ...(type.startsWith("audio/") ? { "Accept-Ranges": "bytes", "Content-Length": body.length } : {}) });
  } catch (e) {
    console.error(e);
    send(req, res, 500, { error: e.message });
  }
});

// Refresh the live animals automatically, even if nobody has the app open
function refreshAllLive() {
  for (const a of ANIMALS) {
    if (liveSource(a)) ensureLive(a).catch(() => {}); // they go through the queue anyway, one at a time
  }
  refreshSexes(); // after the positions, in the same queue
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
