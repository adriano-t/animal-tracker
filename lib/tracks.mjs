// Shared helpers to turn raw positions into light, clean tracks.

import { NAME_POOL } from "./names.mjs";

export const UA = "animal-tracker-local/1.0 (personal, non-commercial)";

const R = 6371; // Earth radius in km
const rad = (d) => (d * Math.PI) / 180;

export function haversine(lat1, lon1, lat2, lon2) {
  const dLat = rad(lat2 - lat1);
  const dLon = rad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

/** Parses one CSV line (handles quotes and commas inside fields). */
export function parseCsvLine(line) {
  const out = [];
  let cur = "";
  let q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (q) {
      if (c === '"') {
        if (line[i + 1] === '"') { cur += '"'; i++; } else q = false;
      } else cur += c;
    } else if (c === '"') q = true;
    else if (c === ",") { out.push(cur); cur = ""; }
    else cur += c;
  }
  out.push(cur);
  return out;
}

/** "2014-07-29 18:59:58.000" (UTC) -> epoch seconds */
export function parseMovebankTime(s) {
  // lenient: some files have garbled seconds (e.g. "07:00:0S"); year-month-day hours:minutes is enough for us
  const m = /^(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d)(?::(\d\d))?/.exec(s || "");
  if (!m) return NaN;
  return Math.round(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0)) / 1000);
}

/**
 * Cleans and slims down the tracks.
 * @param {Map<string, Array<[number,number,number]>>} byInd  tag -> [[t(sec), lat, lon], ...]
 * @param {object} cfg  { gapHours, maxSpeed, maxInd, maxPoints }
 * @param {string[]} names  friendly names to assign
 */
export function buildTracks(byInd, cfg, names = []) {
  const gap = (cfg.gapHours ?? 6) * 3600;
  const maxSpeed = cfg.maxSpeed ?? 100;
  const maxPoints = cfg.maxPoints ?? 2500;
  const minPoints = cfg.minPoints ?? 8;

  const inds = [];
  for (const [tag, raw] of byInd) {
    if (!tag || !tag.trim()) continue; // positions without an individual: we don't know whose they are
    if (cfg.tags && !cfg.tags.includes(tag)) continue;
    let pts = raw
      .filter(([t, la, lo]) => Number.isFinite(t) && Number.isFinite(la) && Number.isFinite(lo) && !(la === 0 && lo === 0) && Math.abs(la) <= 90)
      .sort((a, b) => a[0] - b[0]);

    // 0) animals that never leave home: drop the positions too far from their usual place (sensor errors, disturbed GPS signal)
    if (cfg.homeKm && pts.length) {
      const middle = (k) => pts.map((p) => p[k]).sort((a, b) => a - b)[pts.length >> 1];
      const [la, lo] = [middle(1), middle(2)];
      pts = pts.filter((p) => haversine(la, lo, p[1], p[2]) <= cfg.homeKm);
    }

    // errors found by hand: single days, or dates with day and month swapped (see animals.config.mjs)
    const dropDays = cfg.drop?.[tag];
    if (dropDays) pts = pts.filter((p) => !dropDays.includes(new Date(p[0] * 1000).toISOString().slice(0, 10)));
    if (cfg.mixedDates?.includes(tag)) pts = pts.filter((p) => new Date(p[0] * 1000).getUTCDate() > 12);

    // 1) drop impossible "jumps" (sensor errors)
    const clean = [];
    for (const p of pts) {
      const last = clean[clean.length - 1];
      if (!last) { clean.push(p); continue; }
      const dt = (p[0] - last[0]) / 3600;
      if (dt <= 0) continue;
      const km = haversine(last[1], last[2], p[1], p[2]);
      if (km / Math.max(dt, 0.25) > maxSpeed) continue;
      clean.push(p);
    }

    // 2) keep one point every `gapHours`
    let kept = [];
    for (const p of clean) {
      const last = kept[kept.length - 1];
      if (!last || p[0] - last[0] >= gap) kept.push(p);
    }
    if (clean.length && kept[kept.length - 1] !== clean[clean.length - 1]) kept.push(clean[clean.length - 1]);

    // 3) maximum number of points
    if (kept.length > maxPoints) {
      const step = kept.length / maxPoints;
      const thin = [];
      for (let i = 0; i < maxPoints; i++) thin.push(kept[Math.floor(i * step)]);
      thin.push(kept[kept.length - 1]);
      kept = thin;
    }
    if (kept.length < minPoints) continue;

    // 4) "continuous" longitudes so the line doesn't break at the 180° meridian
    let prevLon = null;
    const points = kept.map(([t, la, lo]) => {
      if (prevLon !== null) {
        while (lo - prevLon > 180) lo -= 360;
        while (lo - prevLon < -180) lo += 360;
      }
      prevLon = lo;
      return [t, +la.toFixed(4), +lo.toFixed(4)];
    });

    let km = 0;
    for (let i = 1; i < points.length; i++) km += haversine(points[i - 1][1], points[i - 1][2], points[i][1], points[i][2]);
    if (km < (cfg.minKm ?? 0)) continue;
    inds.push({ tag, points, km: Math.round(km), start: points[0][0], end: points[points.length - 1][0] });
  }

  // individuals with the longest journey (in time) first
  inds.sort((a, b) => b.end - b.start - (a.end - a.start));
  const chosen = inds.slice(0, cfg.maxInd ?? 8);
  // Names are tied to the collar tag (hash of the tag), so an individual keeps the same name
  // across refreshes even when the ranking above changes. The animal's own themed names come first;
  // when they run out, names come from the shared NAME_POOL. Within one animal names are always unique.
  const used = new Set();
  const pick = (list, tag) => {
    const start = tagHash(tag) % list.length;
    for (let k = 0; k < list.length; k++) {
      const cand = list[(start + k) % list.length]; // first free name, starting from this tag's "own" one
      if (!used.has(cand)) return cand;
    }
    return null;
  };
  for (const ind of [...chosen].sort((a, b) => (a.tag < b.tag ? -1 : 1))) {
    if (cfg.realNames) {
      // use the name given by the scientists (e.g. "Iris_13041" -> "Iris")
      ind.name = ind.tag.replace(/[_-]\d+$/, "").trim() || ind.tag;
      continue;
    }
    let name = (names.length && pick(names, ind.tag)) || pick(NAME_POOL, ind.tag);
    if (!name) name = `Esemplare ${used.size + 1}`; // only with more individuals than all names together
    used.add(name);
    ind.name = name;
  }
  return chosen;
}

/**
 * Reads who is male and who is female from a CSV with one row per individual (or per deployment).
 * Returns Map tag -> "m" | "f": unknown sex, or two rows that disagree, means no entry.
 */
export function parseSexes(csv, idCol, sexCol) {
  const lines = csv.replace(/^\uFEFF/, "").split(/\r\n|\r|\n/);
  const head = parseCsvLine(lines[0]);
  const [iId, iSex] = [head.indexOf(idCol), head.indexOf(sexCol)];
  if (iId < 0 || iSex < 0) throw new Error("no sex column in: " + lines[0].slice(0, 100));
  const seen = new Map();
  for (const line of lines.slice(1)) {
    const c = parseCsvLine(line);
    const sex = c[iSex]?.trim().toLowerCase();
    if (!c[iId] || (sex !== "m" && sex !== "f")) continue;
    seen.set(c[iId], seen.has(c[iId]) && seen.get(c[iId]) !== sex ? null : sex);
  }
  return new Map([...seen].filter(([, sex]) => sex));
}

/** Sex of the individuals of a Movebank study, from the API with account. */
export async function fetchMovebankSexes(studyId, user, pass) {
  const p = new URLSearchParams({ entity_type: "individual", study_id: String(studyId), attributes: "local_identifier,sex" });
  const headers = { Authorization: "Basic " + Buffer.from(`${user}:${pass}`).toString("base64") };
  const text = await movebankSerial(() => fetchText(`https://www.movebank.org/movebank/service/direct-read?${p}`, { headers }));
  return parseSexes(text, "local_identifier", "sex"); // a license page instead of the CSV throws
}

/** Small deterministic hash of a string (FNV-1a), used to give each collar tag a stable name. */
function tagHash(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h;
}

/** Downloads a page as text, retrying a few times if the server is busy. */
export async function fetchText(url, opts = {}, tries = 3) {
  let lastErr;
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { ...opts, headers: { "User-Agent": UA, ...(opts.headers || {}) } });
      if (r.status >= 500 || r.status === 429) {
        // server busy or too many requests: wait and retry (longer if it asked us to slow down)
        throw Object.assign(new Error(`HTTP ${r.status} for ${url}`), { wait: r.status === 429 ? 60000 : 3000 * (i + 1) });
      }
      if (!r.ok) throw Object.assign(new Error(`HTTP ${r.status} for ${url}`), { fatal: true });
      return await r.text();
    } catch (e) {
      lastErr = e;
      if (e.fatal) throw e;
      await new Promise((res) => setTimeout(res, e.wait ?? 3000 * (i + 1)));
    }
  }
  throw lastErr;
}

// Movebank accepts only ONE request at a time per IP address: all calls go through this queue.
let movebankQueue = Promise.resolve();
function movebankSerial(fn) {
  const run = movebankQueue.then(fn, fn);
  movebankQueue = run.then(() => new Promise((r) => setTimeout(r, 2000)), () => new Promise((r) => setTimeout(r, 2000)));
  return run;
}

/**
 * Reads Movebank's public JSON API (no login needed for public studies).
 * Returns Map tag -> [[t, lat, lon]].
 */
export async function fetchMovebankPublic(src) {
  const p = new URLSearchParams({ study_id: String(src.studyId), sensor_type: src.sensor || "gps" });
  if (src.days) p.set("timestamp_start", String(Date.now() - src.days * 86400e3));
  const url = `https://www.movebank.org/movebank/service/public/json?${p}`;
  const data = JSON.parse((await movebankSerial(() => fetchText(url))) || "{}");
  const byInd = new Map();
  for (const ind of data.individuals || []) {
    if (src.taxon && ind.individual_taxon_canonical_name !== src.taxon) continue; // empty species = excluded
    const arr = byInd.get(ind.individual_local_identifier) || [];
    for (const l of ind.locations || []) arr.push([Math.round(l.timestamp / 1000), l.location_lat, l.location_long]);
    byInd.set(ind.individual_local_identifier, arr);
  }
  return byInd;
}

/**
 * Movebank API with a free account (direct-read). Handles accepting the study's license.
 * Returns Map tag -> [[t, lat, lon]].
 */
export async function fetchMovebankAuth(src, user, pass) {
  const auth = "Basic " + Buffer.from(`${user}:${pass}`).toString("base64");
  const p = new URLSearchParams({
    entity_type: "event",
    study_id: String(src.studyId),
    attributes: "timestamp,location_lat,location_long,visible,individual_local_identifier,individual_taxon_canonical_name",
  });
  if (src.sensorTypeId) p.set("sensor_type_id", String(src.sensorTypeId));
  if (src.days) {
    const d = new Date(Date.now() - src.days * 86400e3);
    p.set("timestamp_start", d.toISOString().replace(/[-:T]/g, "").slice(0, 14) + "000");
  }
  // only the chosen individuals (much lighter for big studies); a tag with a comma can't be asked for by name
  if (src.tags && !src.tags.some((t) => t.includes(","))) p.set("individual_local_identifier", src.tags.join(","));
  if (src.daily) p.set("event_reduction_profile", "EURING_01"); // one position a day: for studies with millions of them
  if (src.since) p.set("timestamp_start", src.since.replaceAll("-", "") + "000000000");
  if (src.until) p.set("timestamp_end", src.until.replaceAll("-", "") + "000000000");
  const base = "https://www.movebank.org/movebank/service/direct-read?";
  let text = await movebankSerial(() => fetchText(base + p, { headers: { Authorization: auth } }));
  if (/license|terms of use/i.test(text.slice(0, 2000)) && !text.startsWith("timestamp")) {
    // the study asks to accept its license: Movebank wants the md5 of the received text
    const { createHash } = await import("node:crypto");
    p.set("license-md5", createHash("md5").update(text).digest("hex"));
    text = await movebankSerial(() => fetchText(base + p, { headers: { Authorization: auth } }));
  }
  const lines = text.split(/\r?\n/);
  const head = parseCsvLine(lines[0] || "");
  const ix = (n) => head.indexOf(n);
  const [iT, iLa, iLo, iId, iTx, iVis] = ["timestamp", "location_lat", "location_long", "individual_local_identifier", "individual_taxon_canonical_name", "visible"].map(ix);
  const byInd = new Map();
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i]) continue;
    const c = parseCsvLine(lines[i]);
    if (iVis >= 0 && c[iVis] === "false") continue; // marked as wrong by the study owner
    if (src.taxon && c[iTx] !== src.taxon) continue; // empty species = excluded
    const tag = c[iId];
    const arr = byInd.get(tag) || [];
    arr.push([parseMovebankTime(c[iT]), parseFloat(c[iLa]), parseFloat(c[iLo])]);
    byInd.set(tag, arr);
  }
  return byInd;
}
