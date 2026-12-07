// Funzioni condivise per trasformare posizioni grezze in tracce leggere e pulite.

export const UA = "animal-tracker-local/1.0 (personal, non-commercial)";

const R = 6371; // raggio terrestre in km
const rad = (d) => (d * Math.PI) / 180;

export function haversine(lat1, lon1, lat2, lon2) {
  const dLat = rad(lat2 - lat1);
  const dLon = rad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

/** Parser di una riga CSV (gestisce virgolette e virgole nei campi). */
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

/** "2014-07-29 18:59:58.000" (UTC) -> secondi epoch */
export function parseMovebankTime(s) {
  // tollerante: alcuni file hanno secondi sporchi (es. "07:00:0S"), ci bastano anno-mese-giorno ore:minuti
  const m = /^(\d{4})-(\d\d)-(\d\d)[ T](\d\d):(\d\d)(?::(\d\d))?/.exec(s || "");
  if (!m) return NaN;
  return Math.round(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0)) / 1000);
}

/**
 * Pulisce e alleggerisce le tracce.
 * @param {Map<string, Array<[number,number,number]>>} byInd  tag -> [[t(sec), lat, lon], ...]
 * @param {object} cfg  { gapHours, maxSpeed, maxInd, maxPoints }
 * @param {string[]} names  nomi simpatici da assegnare
 */
export function buildTracks(byInd, cfg, names = []) {
  const gap = (cfg.gapHours ?? 6) * 3600;
  const maxSpeed = cfg.maxSpeed ?? 100;
  const maxPoints = cfg.maxPoints ?? 2500;
  const minPoints = cfg.minPoints ?? 8;

  const inds = [];
  for (const [tag, raw] of byInd) {
    if (!tag || !tag.trim()) continue; // posizioni senza esemplare: non si sa di chi siano
    const pts = raw
      .filter(([t, la, lo]) => Number.isFinite(t) && Number.isFinite(la) && Number.isFinite(lo) && !(la === 0 && lo === 0) && Math.abs(la) <= 90)
      .sort((a, b) => a[0] - b[0]);

    // 1) scarta i "salti" impossibili (errori del sensore)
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

    // 2) tieni un punto ogni `gapHours`
    let kept = [];
    for (const p of clean) {
      const last = kept[kept.length - 1];
      if (!last || p[0] - last[0] >= gap) kept.push(p);
    }
    if (clean.length && kept[kept.length - 1] !== clean[clean.length - 1]) kept.push(clean[clean.length - 1]);

    // 3) limite massimo di punti
    if (kept.length > maxPoints) {
      const step = kept.length / maxPoints;
      const thin = [];
      for (let i = 0; i < maxPoints; i++) thin.push(kept[Math.floor(i * step)]);
      thin.push(kept[kept.length - 1]);
      kept = thin;
    }
    if (kept.length < minPoints) continue;

    // 4) longitudini "continue" per non spezzare la linea sul meridiano 180°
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
    inds.push({ tag, points, km: Math.round(km), start: points[0][0], end: points[points.length - 1][0] });
  }

  // gli esemplari con il viaggio più lungo (nel tempo) per primi
  inds.sort((a, b) => b.end - b.start - (a.end - a.start));
  const chosen = inds.slice(0, cfg.maxInd ?? 8);
  // ordine stabile per nome: prima chi è stato seguito più a lungo
  chosen.forEach((ind, i) => {
    // realNames: usa il nome dato dagli scienziati (es. "Iris_13041" -> "Iris")
    ind.name = cfg.realNames
      ? ind.tag.replace(/[_-]\d+$/, "").trim() || ind.tag
      : names[i % Math.max(names.length, 1)] || `Esemplare ${i + 1}`;
  });
  return chosen;
}

/** Scarica una pagina come testo, con qualche tentativo se il server è occupato. */
export async function fetchText(url, opts = {}, tries = 3) {
  let lastErr;
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { ...opts, headers: { "User-Agent": UA, ...(opts.headers || {}) } });
      if (r.status >= 500 || r.status === 429) {
        // server occupato o troppe richieste: aspetta e riprova (più a lungo se ci ha chiesto di rallentare)
        throw Object.assign(new Error(`HTTP ${r.status} per ${url}`), { wait: r.status === 429 ? 60000 : 3000 * (i + 1) });
      }
      if (!r.ok) throw Object.assign(new Error(`HTTP ${r.status} per ${url}`), { fatal: true });
      return await r.text();
    } catch (e) {
      lastErr = e;
      if (e.fatal) throw e;
      await new Promise((res) => setTimeout(res, e.wait ?? 3000 * (i + 1)));
    }
  }
  throw lastErr;
}

// Movebank accetta UNA sola richiesta alla volta per indirizzo IP: tutte le chiamate passano da questa coda.
let movebankQueue = Promise.resolve();
function movebankSerial(fn) {
  const run = movebankQueue.then(fn, fn);
  movebankQueue = run.then(() => new Promise((r) => setTimeout(r, 2000)), () => new Promise((r) => setTimeout(r, 2000)));
  return run;
}

/**
 * Legge l'API pubblica JSON di Movebank (nessun login necessario per gli studi pubblici).
 * Ritorna Map tag -> [[t, lat, lon]].
 */
export async function fetchMovebankPublic(src) {
  const p = new URLSearchParams({ study_id: String(src.studyId), sensor_type: src.sensor || "gps" });
  if (src.days) p.set("timestamp_start", String(Date.now() - src.days * 86400e3));
  const url = `https://www.movebank.org/movebank/service/public/json?${p}`;
  const data = JSON.parse((await movebankSerial(() => fetchText(url))) || "{}");
  const byInd = new Map();
  for (const ind of data.individuals || []) {
    if (src.taxon && ind.individual_taxon_canonical_name !== src.taxon) continue; // specie vuota = esclusa
    const arr = byInd.get(ind.individual_local_identifier) || [];
    for (const l of ind.locations || []) arr.push([Math.round(l.timestamp / 1000), l.location_lat, l.location_long]);
    byInd.set(ind.individual_local_identifier, arr);
  }
  return byInd;
}

/**
 * API Movebank con account gratuito (direct-read). Gestisce l'accettazione della licenza dello studio.
 * Ritorna Map tag -> [[t, lat, lon]].
 */
export async function fetchMovebankAuth(src, user, pass) {
  const auth = "Basic " + Buffer.from(`${user}:${pass}`).toString("base64");
  const p = new URLSearchParams({
    entity_type: "event",
    study_id: String(src.studyId),
    attributes: "timestamp,location_lat,location_long,individual_local_identifier,individual_taxon_canonical_name",
  });
  if (src.sensorTypeId) p.set("sensor_type_id", String(src.sensorTypeId));
  if (src.days) {
    const d = new Date(Date.now() - src.days * 86400e3);
    p.set("timestamp_start", d.toISOString().replace(/[-:T]/g, "").slice(0, 14) + "000");
  }
  const base = "https://www.movebank.org/movebank/service/direct-read?";
  let text = await movebankSerial(() => fetchText(base + p, { headers: { Authorization: auth } }));
  if (/license|terms of use/i.test(text.slice(0, 2000)) && !text.startsWith("timestamp")) {
    // lo studio chiede di accettare la licenza: Movebank vuole l'md5 del testo ricevuto
    const { createHash } = await import("node:crypto");
    p.set("license-md5", createHash("md5").update(text).digest("hex"));
    text = await movebankSerial(() => fetchText(base + p, { headers: { Authorization: auth } }));
  }
  const lines = text.split(/\r?\n/);
  const head = parseCsvLine(lines[0] || "");
  const ix = (n) => head.indexOf(n);
  const [iT, iLa, iLo, iId, iTx] = ["timestamp", "location_lat", "location_long", "individual_local_identifier", "individual_taxon_canonical_name"].map(ix);
  const byInd = new Map();
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i]) continue;
    const c = parseCsvLine(lines[i]);
    if (src.taxon && c[iTx] !== src.taxon) continue; // specie vuota = esclusa
    const tag = c[iId];
    const arr = byInd.get(tag) || [];
    arr.push([parseMovebankTime(c[iT]), parseFloat(c[iLa]), parseFloat(c[iLo])]);
    byInd.set(tag, arr);
  }
  return byInd;
}
