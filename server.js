// Piccolo server locale: serve l'app e i dati, e aggiorna ogni ora gli animali "in diretta".
// Avvio: npm start   →   apri l'indirizzo mostrato (anche dal telefono, sulla stessa rete Wi-Fi)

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

// --- .env (facoltativo) ---------------------------------------------------
const envFile = path.join(ROOT, ".env");
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
const PORT = Number(process.env.PORT) || 8080;
const LIVE_TTL = (Number(process.env.LIVE_REFRESH_MINUTES) || 60) * 60e3;
const MB_USER = process.env.MOVEBANK_USER;
const MB_PASS = process.env.MOVEBANK_PASSWORD;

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

function send(req, res, status, body, type = "application/json; charset=utf-8", extra = {}) {
  const buf = Buffer.isBuffer(body) ? body : Buffer.from(typeof body === "string" ? body : JSON.stringify(body));
  const gz = /gzip/.test(req.headers["accept-encoding"] || "") && /json|javascript|css|html|svg/.test(type) && buf.length > 1024;
  res.writeHead(status, { "Content-Type": type, ...(gz ? { "Content-Encoding": "gzip" } : {}), ...extra });
  res.end(gz ? zlib.gzipSync(buf) : buf);
}

function photoMeta(id) {
  try {
    return JSON.parse(fs.readFileSync(path.join(PUB, "img", `${id}.json`), "utf8"));
  } catch {
    return null;
  }
}

// "In diretta" = studio Movebank con finestra di giorni recenti; gli altri sono viaggi salvati su disco
const isLive = (a) => (a.source.type === "live" && !!a.source.days) || a.source.type === "movebank";

// Prima e ultima data di ogni animale (per ordinare dal più recente). Riletta solo se il file cambia.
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
  } catch { /* file in scrittura: riprova alla prossima richiesta */ }
  spanCache.set(file, { mtime, span });
  return span;
}

function catalog() {
  return ANIMALS.filter((a) => a.source.type !== "movebank" || (MB_USER && MB_PASS)).map((a) => ({
    id: a.id,
    name: a.name,
    emoji: a.emoji,
    color: a.color,
    habitat: a.habitat,
    move: a.move,
    fact: a.fact,
    live: isLive(a),
    crop: a.crop || null,
    icon: fs.existsSync(path.join(PUB, "icons", `${a.id}.svg`)) ? `icons/${a.id}.svg` : null,
    photo: fs.existsSync(path.join(PUB, "img", `${a.id}.jpg`)) ? `img/${a.id}.jpg` : null,
    photoCredit: photoMeta(a.id),
    ...dateSpan(a),
    credit: a.source.credit,
    license: a.source.license,
    ready: isLive(a) || fs.existsSync(path.join(PUB, "data", `${a.id}.json`)),
  }));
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
      if (!individuals.length) throw new Error("nessun dato ricevuto");
      const buf = Buffer.from(JSON.stringify({ id: a.id, updated: Date.now(), live: true, individuals }));
      fs.writeFileSync(file, buf);
      console.log(`🔄 ${a.name}: aggiornato (${individuals.length} esemplari)`);
      return buf;
    } catch (e) {
      console.warn(`⚠ ${a.name}: aggiornamento fallito (${e.message}), uso l'ultima copia disponibile`);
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

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://x");
    const p = decodeURIComponent(url.pathname);

    if (p === "/api/animals") return send(req, res, 200, catalog(), undefined, { "Cache-Control": "no-cache" });

    const m = p.match(/^\/api\/track\/([a-z0-9-]+)$/);
    if (m) {
      const a = ANIMALS.find((x) => x.id === m[1]);
      if (!a) return send(req, res, 404, { error: "animale sconosciuto" });
      if (isLive(a)) return send(req, res, 200, await liveTrack(a), undefined, { "Cache-Control": "no-cache" });
      const f = path.join(PUB, "data", `${a.id}.json`);
      if (!fs.existsSync(f)) return send(req, res, 404, { error: "dati non ancora scaricati: esegui npm run data" });
      return send(req, res, 200, fs.readFileSync(f), undefined, { "Cache-Control": "no-cache" });
    }

    // file statici
    let f = path.normalize(path.join(PUB, p === "/" ? "index.html" : p));
    if (!f.startsWith(PUB)) return send(req, res, 403, "vietato", "text/plain");
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return send(req, res, 404, "non trovato", "text/plain");
    const type = MIME[path.extname(f).toLowerCase()] || "application/octet-stream";
    const cache = /\/(vendor|img|icons)\//.test(f.replaceAll("\\", "/")) ? "public, max-age=604800" : "no-cache";
    send(req, res, 200, fs.readFileSync(f), type, { "Cache-Control": cache });
  } catch (e) {
    console.error(e);
    send(req, res, 500, { error: e.message });
  }
});

// Aggiorna da solo gli animali in diretta, anche se nessuno ha l'app aperta
function refreshAllLive() {
  for (const a of ANIMALS) {
    if (isLive(a)) liveTrack(a).catch(() => {}); // passano comunque in coda, uno alla volta
  }
}
setInterval(refreshAllLive, LIVE_TTL + 5000);

server.listen(PORT, "0.0.0.0", () => {
  refreshAllLive();
  const ips = Object.values(os.networkInterfaces())
    .flat()
    .filter((i) => i && i.family === "IPv4" && !i.internal)
    .map((i) => i.address);
  console.log(`\n🐾  Animal Tracker è pronto!\n`);
  console.log(`   Sul computer:  http://localhost:${PORT}`);
  for (const ip of ips) console.log(`   Sul telefono:  http://${ip}:${PORT}   (stessa rete Wi-Fi)`);
  console.log(MB_USER ? `\n   Account Movebank: attivo (${MB_USER})` : `\n   Account Movebank: non configurato (facoltativo, vedi README)`);
  console.log(`   Animali in diretta aggiornati ogni ${LIVE_TTL / 60e3} minuti.\n`);
});
