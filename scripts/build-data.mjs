// Scarica i dati aperti, li pulisce e li salva in public/data/*.json.
// Scarica anche le foto degli animali (Wikipedia/Wikimedia Commons) e Leaflet.
//
// Uso:  npm run data              (tutto)
//       npm run data -- lupo zebra  (solo alcuni animali)
//       npm run data -- --force     (riscarica anche i file già in cache)

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import { ANIMALS } from "../animals.config.mjs";
import { buildTracks, parseCsvLine, parseMovebankTime, fetchText, fetchMovebankPublic, UA } from "../lib/tracks.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CACHE = path.join(ROOT, ".cache", "raw");
const OUT = path.join(ROOT, "public", "data");
const IMG = path.join(ROOT, "public", "img");
const VENDOR = path.join(ROOT, "public", "vendor", "leaflet");
const ICONS = path.join(ROOT, "public", "icons");
for (const d of [CACHE, OUT, IMG, VENDOR, ICONS]) fs.mkdirSync(d, { recursive: true });

const args = process.argv.slice(2);
const FORCE = args.includes("--force");
const only = args.filter((a) => !a.startsWith("--"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log(...a);

async function download(url, dest) {
  if (!FORCE && fs.existsSync(dest) && fs.statSync(dest).size > 0) return dest;
  log(`   ⬇  scarico ${url}`);
  const r = await fetch(url, { headers: { "User-Agent": UA } });
  if (!r.ok) throw new Error(`HTTP ${r.status} per ${url}`);
  const tmp = dest + ".part";
  await pipeline(Readable.fromWeb(r.body), fs.createWriteStream(tmp));
  fs.renameSync(tmp, dest);
  return dest;
}

/** Apre il primo file .csv dentro uno zip come stream (senza librerie esterne). */
function zipCsvStream(zipPath) {
  const fd = fs.openSync(zipPath, "r");
  const size = fs.fstatSync(fd).size;
  const tailLen = Math.min(size, 65557);
  const tail = Buffer.alloc(tailLen);
  fs.readSync(fd, tail, 0, tailLen, size - tailLen);
  const eocd = tail.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (eocd < 0) throw new Error("zip non valido");
  let cdOff = tail.readUInt32LE(eocd + 16);
  const n = tail.readUInt16LE(eocd + 10);
  const cd = Buffer.alloc(size - cdOff);
  fs.readSync(fd, cd, 0, cd.length, cdOff);
  let p = 0;
  for (let i = 0; i < n; i++) {
    const method = cd.readUInt16LE(p + 10);
    const compSize = cd.readUInt32LE(p + 20);
    const nameLen = cd.readUInt16LE(p + 28);
    const extraLen = cd.readUInt16LE(p + 30);
    const commLen = cd.readUInt16LE(p + 32);
    const localOff = cd.readUInt32LE(p + 42);
    const name = cd.toString("utf8", p + 46, p + 46 + nameLen);
    p += 46 + nameLen + extraLen + commLen;
    if (!/\.csv$/i.test(name) || name.startsWith("__MACOSX")) continue;
    const lh = Buffer.alloc(30);
    fs.readSync(fd, lh, 0, 30, localOff);
    const start = localOff + 30 + lh.readUInt16LE(26) + lh.readUInt16LE(28);
    fs.closeSync(fd);
    const raw = fs.createReadStream(zipPath, { start, end: start + compSize - 1 });
    return method === 8 ? raw.pipe(zlib.createInflateRaw()) : raw;
  }
  throw new Error("nessun CSV nello zip");
}

async function readRepoCsv(file, src) {
  const input = src.zip ? zipCsvStream(file) : fs.createReadStream(file);
  const rl = readline.createInterface({ input, crlfDelay: Infinity });
  let head = null;
  let iT, iLa, iLo, iId, iTx, iVis;
  const byInd = new Map();
  let rows = 0;
  for await (const line of rl) {
    if (!head) {
      head = parseCsvLine(line.replace(/^﻿/, ""));
      const ix = (n) => head.indexOf(n);
      [iT, iLa, iLo, iId, iTx, iVis] = ["timestamp", "location-lat", "location-long", "individual-local-identifier", "individual-taxon-canonical-name", "visible"].map(ix);
      if (iT < 0 || iLa < 0 || iLo < 0 || iId < 0) throw new Error("colonne inattese: " + head.join(","));
      continue;
    }
    if (!line) continue;
    const c = parseCsvLine(line);
    if (iVis >= 0 && c[iVis] === "false") continue;
    if (src.taxon && iTx >= 0 && c[iTx] !== src.taxon) continue;
    const la = parseFloat(c[iLa]);
    const lo = parseFloat(c[iLo]);
    if (!Number.isFinite(la) || !Number.isFinite(lo)) continue;
    const tag = c[iId];
    let arr = byInd.get(tag);
    if (!arr) byInd.set(tag, (arr = []));
    arr.push([parseMovebankTime(c[iT]), la, lo]);
    rows++;
  }
  log(`   ${rows.toLocaleString("it")} posizioni, ${byInd.size} esemplari nel file`);
  return byInd;
}

async function readUsgsKml(src, id) {
  const html = await fetchText(src.index);
  const files = [...new Set([...html.matchAll(/href="[^"]*?([^"/]+\.kml)"/g)].map((m) => m[1]))];
  log(`   ${files.length} file KML trovati`);
  const byInd = new Map();
  for (const f of files) {
    const dest = path.join(CACHE, `${id}-${f}`);
    try {
      await download(src.base + f, dest);
    } catch (e) {
      log(`   ⚠ ${f}: ${e.message}`);
      continue;
    }
    const kml = fs.readFileSync(dest, "utf8");
    const pts = [];
    for (const m of kml.matchAll(/<Placemark>([\s\S]*?)<\/Placemark>/g)) {
      const when = m[1].match(/<when>([^<]+)<\/when>/);
      const coord = m[1].match(/<Point>\s*<coordinates>\s*([-\d.]+),([-\d.]+)/);
      if (when && coord) pts.push([Math.round(Date.parse(when[1]) / 1000), parseFloat(coord[2]), parseFloat(coord[1])]);
    }
    const tag = f.replace(/^.*_(\d+_[A-Za-z]+)\.kml$/, "$1");
    byInd.set(tag, pts);
    await sleep(300);
  }
  return byInd;
}

async function photo(a) {
  const dest = path.join(IMG, `${a.id}.jpg`);
  const meta = path.join(IMG, `${a.id}.json`);
  if (!FORCE && fs.existsSync(dest) && fs.existsSync(meta)) return;
  try {
    const s = JSON.parse(await fetchText(`https://en.wikipedia.org/api/rest_v1/page/summary/${a.wiki}`));
    const thumb = s.thumbnail?.source || s.originalimage?.source;
    if (!thumb) throw new Error("nessuna immagine");
    // Wikimedia accetta solo alcune larghezze standard: proviamo 500px, poi la miniatura originale
    const big = thumb.split("?")[0].replace("//thumb.wikimedia.org/", "//upload.wikimedia.org/").replace(/\/\d+px-/, "/500px-");
    try {
      await download(big, dest);
    } catch {
      await download(thumb, dest);
    }
    const url = thumb;
    // nome del file su Commons: ultimo pezzo dell'immagine originale (".../commons/3/37/Nome_file.jpg")
    const orig = s.originalimage?.source || url.split("?")[0].replace(/\/[^/]+$/, "").replace("/thumb/", "/");
    const file = decodeURIComponent(orig.split("?")[0].split("/").pop() || "");
    fs.writeFileSync(meta, JSON.stringify({ page: s.content_urls?.desktop?.page, file: file ? `https://commons.wikimedia.org/wiki/File:${file}` : null }));
    log(`   📷 foto ok`);
  } catch (e) {
    log(`   ⚠ foto non scaricata (${e.message}): verrà usata l'emoji`);
  }
}

async function icon(a) {
  if (!a.icon) return;
  try {
    await download(`https://cdn.jsdelivr.net/gh/jdecked/twemoji@latest/assets/svg/${a.icon}.svg`, path.join(ICONS, `${a.id}.svg`));
  } catch (e) {
    log(`   ⚠ illustrazione non scaricata (${e.message})`);
  }
}

async function vendor() {
  const base = "https://unpkg.com/leaflet@1.9.4/dist/";
  for (const f of ["leaflet.js", "leaflet.css", "images/marker-icon.png", "images/marker-shadow.png", "images/layers.png"]) {
    const dest = path.join(VENDOR, f);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    await download(base + f, dest);
  }
}

async function main() {
  log("🗺  Leaflet…");
  await vendor();
  const list = ANIMALS.filter((a) => !only.length || only.includes(a.id));
  const report = [];
  for (const a of list) {
    log(`\n${a.emoji}  ${a.name}`);
    await photo(a);
    await icon(a);
    const src = a.source;
    try {
      let byInd;
      if (src.type === "repo") {
        const file = await download(src.url, path.join(CACHE, `${a.id}${src.zip ? ".zip" : ".csv"}`));
        byInd = await readRepoCsv(file, src);
      } else if (src.type === "usgs-kml") {
        byInd = await readUsgsKml(src, a.id);
      } else if (src.type === "live") {
        // i dati "live" vengono letti dal server in tempo reale: qui salviamo solo una copia di riserva
        byInd = await fetchMovebankPublic(src);
      } else continue;
      const individuals = buildTracks(byInd, src, a.names);
      fs.writeFileSync(path.join(OUT, `${a.id}.json`), JSON.stringify({ id: a.id, updated: Date.now(), individuals }));
      const kb = Math.round(fs.statSync(path.join(OUT, `${a.id}.json`)).size / 1024);
      log(`   ✅ ${individuals.length} esemplari salvati (${kb} KB)`);
      report.push(`${a.emoji} ${a.name}: ${individuals.length} esemplari`);
    } catch (e) {
      log(`   ❌ errore: ${e.message}`);
      report.push(`${a.emoji} ${a.name}: ERRORE ${e.message}`);
    }
  }
  log("\n— Riepilogo —\n" + report.join("\n"));
}

main();
