// Downloads the open data, cleans it and saves it to public/data/*.json.
// Also downloads the animal photos (Wikipedia/Wikimedia Commons) and Leaflet.
//
// Usage:  npm run data                (everything)
//         npm run data -- lupo zebra  (only some animals)
//         npm run data -- --force     (re-download files that are already cached too)
//         npm run data -- --photos --force lupo   (only photo and illustration, tracks untouched)

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import { ANIMALS } from "../animals.config.mjs";
import { buildTracks, parseCsvLine, parseMovebankTime, fetchText, fetchMovebankPublic, fetchMovebankAuth, fetchMovebankSexes, parseSexes, UA } from "../lib/tracks.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CACHE = path.join(ROOT, ".cache", "raw");
const OUT = path.join(ROOT, "public", "data");
const IMG = path.join(ROOT, "public", "img");
const VENDOR = path.join(ROOT, "public", "vendor", "leaflet");
const ICONS = path.join(ROOT, "public", "icons");
for (const d of [CACHE, OUT, IMG, VENDOR, ICONS]) fs.mkdirSync(d, { recursive: true });

try { process.loadEnvFile(path.join(ROOT, ".env")); } catch { /* optional: only "movebank-archive" sources need the account */ }

const args = process.argv.slice(2);
const FORCE = args.includes("--force");
const PHOTOS_ONLY = args.includes("--photos");
const only = args.filter((a) => !a.startsWith("--"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const log = (...a) => console.log(...a);

async function download(url, dest) {
  if (!FORCE && fs.existsSync(dest) && fs.statSync(dest).size > 0) return dest;
  log(`   ⬇  downloading ${url}`);
  const r = await fetch(url, { headers: { "User-Agent": UA } });
  if (!r.ok) throw new Error(`HTTP ${r.status} for ${url}`);
  const tmp = dest + ".part";
  await pipeline(Readable.fromWeb(r.body), fs.createWriteStream(tmp));
  fs.renameSync(tmp, dest);
  return dest;
}

/** Opens the first .csv file inside a zip as a stream (no external libraries). */
function zipCsvStream(zipPath) {
  const fd = fs.openSync(zipPath, "r");
  const size = fs.fstatSync(fd).size;
  const tailLen = Math.min(size, 65557);
  const tail = Buffer.alloc(tailLen);
  fs.readSync(fd, tail, 0, tailLen, size - tailLen);
  const eocd = tail.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (eocd < 0) throw new Error("invalid zip");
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
  throw new Error("no CSV in the zip");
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
      if (iT < 0 || iLa < 0 || iLo < 0 || iId < 0) throw new Error("unexpected columns: " + head.join(","));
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
  log(`   ${rows.toLocaleString("it")} positions, ${byInd.size} individuals in the file`);
  return byInd;
}

async function readUsgsKml(src, id) {
  const html = await fetchText(src.index);
  const files = [...new Set([...html.matchAll(/href="[^"]*?([^"/]+\.kml)"/g)].map((m) => m[1]))];
  log(`   ${files.length} KML files found`);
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

/** Photo chosen by hand on Wikimedia Commons (`photo` field), instead of the one on the Wikipedia page. */
async function commonsPhoto(a, dest, meta) {
  const q = new URLSearchParams({ action: "query", format: "json", formatversion: "2", prop: "imageinfo", iiprop: "url", iiurlwidth: "500", titles: `File:${a.photo}` });
  const info = JSON.parse(await fetchText(`https://commons.wikimedia.org/w/api.php?${q}`)).query?.pages?.[0]?.imageinfo?.[0];
  if (!info) throw new Error(`"${a.photo}" not found on Commons`);
  await download(info.thumburl.split("?")[0], dest);
  fs.writeFileSync(meta, JSON.stringify({ page: `https://en.wikipedia.org/wiki/${a.wiki}`, file: `https://commons.wikimedia.org/wiki/File:${a.photo.replace(/ /g, "_")}` }));
  log(`   📷 photo ok`);
}

async function photo(a) {
  const dest = path.join(IMG, `${a.id}.jpg`);
  const meta = path.join(IMG, `${a.id}.json`);
  if (!FORCE && fs.existsSync(dest) && fs.existsSync(meta)) return;
  try {
    if (a.photo) return await commonsPhoto(a, dest, meta);
    const s = JSON.parse(await fetchText(`https://en.wikipedia.org/api/rest_v1/page/summary/${a.wiki}`));
    const thumb = s.thumbnail?.source || s.originalimage?.source;
    if (!thumb) throw new Error("no image");
    // Wikimedia only accepts some standard widths: try 500px, then the original thumbnail
    const big = thumb.split("?")[0].replace("//thumb.wikimedia.org/", "//upload.wikimedia.org/").replace(/\/\d+px-/, "/500px-");
    try {
      await download(big, dest);
    } catch {
      await download(thumb, dest);
    }
    const url = thumb;
    // file name on Commons: last segment of the original image (".../commons/3/37/Nome_file.jpg")
    const orig = s.originalimage?.source || url.split("?")[0].replace(/\/[^/]+$/, "").replace("/thumb/", "/");
    // thumbnail URLs look like ".../thumb/3/37/Original.jpg/3840px-Original.jpg": take the original name
    const clean = orig.split("?")[0];
    const thumbMatch = clean.match(/\/thumb\/[0-9a-f]\/[0-9a-f]{2}\/([^/]+)\//);
    const file = decodeURIComponent(thumbMatch ? thumbMatch[1] : clean.split("/").pop() || "");
    fs.writeFileSync(meta, JSON.stringify({ page: s.content_urls?.desktop?.page, file: file ? `https://commons.wikimedia.org/wiki/File:${file}` : null }));
    log(`   📷 photo ok`);
  } catch (e) {
    log(`   ⚠ photo not downloaded (${e.message}): the illustration will be used`);
  }
}

async function icon(a) {
  if (!a.icon) return;
  try {
    await download(`https://cdn.jsdelivr.net/gh/jdecked/twemoji@latest/assets/svg/${a.icon}.svg`, path.join(ICONS, `${a.id}.svg`));
  } catch (e) {
    log(`   ⚠ illustration not downloaded (${e.message})`);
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

/** Adds `sex` ("m" / "f") to the individuals, when the source gives it. */
async function addSex(a, individuals) {
  const src = a.source;
  const { MOVEBANK_USER: user, MOVEBANK_PASSWORD: pass } = process.env;
  try {
    let sexes = new Map();
    if (src.ref) sexes = parseSexes(fs.readFileSync(await download(src.ref, path.join(CACHE, `${a.id}-ref.csv`)), "utf8"), "animal-id", "animal-sex");
    else if (src.studyId && user && pass) sexes = await fetchMovebankSexes(src.studyId, user, pass);
    for (const i of individuals) {
      const sex = src.sex || sexes.get(i.tag);
      if (sex) i.sex = sex;
    }
    log(`   ⚥ sex known for ${individuals.filter((i) => i.sex).length} of ${individuals.length}`);
  } catch (e) {
    log(`   ⚠ sex not available (${e.message})`);
  }
}

async function main() {
  if (!PHOTOS_ONLY) {
    log("🗺  Leaflet…");
    await vendor();
  }
  const list = ANIMALS.filter((a) => !only.length || only.includes(a.id));
  const report = [];
  for (const a of list) {
    log(`\n▸ ${a.name}`);
    await photo(a);
    if (a.female) await photo({ ...a, ...a.female, id: `${a.id}-f` });
    await icon(a);
    if (PHOTOS_ONLY) continue;
    const src = a.source;
    try {
      let byInd;
      if (src.type === "repo") {
        const file = await download(src.url, path.join(CACHE, `${a.id}${src.zip ? ".zip" : ".csv"}`));
        byInd = await readRepoCsv(file, src);
      } else if (src.type === "usgs-kml") {
        byInd = await readUsgsKml(src, a.id);
      } else if (src.type === "live") {
        // "live" data is read by the server in real time: here we only save a backup copy
        byInd = await fetchMovebankPublic(src);
      } else if (src.type === "movebank-archive") {
        const { MOVEBANK_USER: user, MOVEBANK_PASSWORD: pass } = process.env;
        if (!user || !pass) {
          log("   ⚠ needs MOVEBANK_USER / MOVEBANK_PASSWORD in .env: keeping the saved tracks");
          continue;
        }
        byInd = await fetchMovebankAuth(src, user, pass);
      } else continue;
      const individuals = buildTracks(byInd, src, a.names);
      await addSex(a, individuals);
      fs.writeFileSync(path.join(OUT, `${a.id}.json`), JSON.stringify({ id: a.id, updated: Date.now(), individuals }));
      const kb = Math.round(fs.statSync(path.join(OUT, `${a.id}.json`)).size / 1024);
      log(`   ✅ ${individuals.length} individuals saved (${kb} KB)`);
      report.push(`${a.name}: ${individuals.length} individuals`);
    } catch (e) {
      log(`   ❌ error: ${e.message}`);
      report.push(`${a.name}: ERROR ${e.message}`);
    }
  }
  log("\n— Summary —\n" + report.join("\n"));
}

main();
