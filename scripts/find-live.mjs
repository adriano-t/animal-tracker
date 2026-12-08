// Searches Movebank for studies with recent positions that your account can download.
// Usage:  npm run find-live              (last 3 days)
//         npm run find-live -- 7         (last 7 days)
// Credentials are read from .env (MOVEBANK_USER / MOVEBANK_PASSWORD) and are never printed.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseCsvLine, parseMovebankTime, fetchText } from "../lib/tracks.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const env = {};
for (const line of fs.readFileSync(path.join(ROOT, ".env"), "utf8").split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
  if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
}
if (!env.MOVEBANK_USER || !env.MOVEBANK_PASSWORD) {
  console.error("MOVEBANK_USER / MOVEBANK_PASSWORD are missing from the .env file");
  process.exit(1);
}
const days = Number(process.argv[2]) || 3;
const auth = "Basic " + Buffer.from(`${env.MOVEBANK_USER}:${env.MOVEBANK_PASSWORD}`).toString("base64");
const attrs = [
  "id", "name", "timestamp_last_deployed_location", "number_of_individuals", "number_of_deployed_locations",
  "taxon_ids", "sensor_type_ids", "license_type", "i_have_download_access", "i_can_see_data",
  "main_location_lat", "main_location_long", "principal_investigator_name",
].join(",");

console.log("Asking Movebank for the list of studies (this may take a minute)…");
let text;
try {
  text = await fetchText(`https://www.movebank.org/movebank/service/direct-read?entity_type=study&attributes=${attrs}`, {
    headers: { Authorization: auth },
  });
} catch (e) {
  console.error("Error:", e.message.replace(/\/\/[^@/]+@/, "//")); // never show credentials
  process.exit(1);
}
const lines = text.split(/\r?\n/).filter(Boolean);
const head = parseCsvLine(lines[0]);
const rows = lines.slice(1).map((l) => Object.fromEntries(parseCsvLine(l).map((v, i) => [head[i], v])));
const since = Date.now() / 1000 - days * 86400;

const live = rows
  .map((r) => ({ ...r, last: parseMovebankTime(r.timestamp_last_deployed_location || "") }))
  .filter((r) => r.last >= since)
  .sort((a, b) => b.last - a.last);

const canDownload = live.filter((r) => r.i_have_download_access === "true");
console.log(`\nTotal studies: ${rows.length}  ·  with positions in the last ${days} days: ${live.length}  ·  downloadable with your account: ${canDownload.length}\n`);
const out = canDownload.map((r) => ({
  id: r.id,
  name: r.name,
  taxa: r.taxon_ids,
  individuals: r.number_of_individuals,
  sensors: r.sensor_type_ids,
  license: r.license_type,
  last: new Date(r.last * 1000).toISOString().slice(0, 16).replace("T", " "),
  where: r.main_location_lat ? `${(+r.main_location_lat).toFixed(1)}, ${(+r.main_location_long).toFixed(1)}` : "",
  pi: r.principal_investigator_name,
}));
for (const r of out) console.log(`${r.id.padEnd(11)} ${r.last}  ${r.individuals.padStart(4)} ind  ${r.taxa.slice(0, 40).padEnd(40)}  ${r.name.slice(0, 70)}`);
fs.mkdirSync(path.join(ROOT, ".cache"), { recursive: true });
// also the recent studies you can see but not download (you can ask the principal investigator for permission)
fs.writeFileSync(
  path.join(ROOT, ".cache", "live-studies-all.json"),
  JSON.stringify(live.map((r) => ({ id: r.id, name: r.name, taxa: r.taxon_ids, individuals: r.number_of_individuals, download: r.i_have_download_access === "true", last: new Date(r.last * 1000).toISOString().slice(0, 10), pi: r.principal_investigator_name })), null, 1),
);
fs.writeFileSync(path.join(ROOT, ".cache", "live-studies.json"), JSON.stringify(out, null, 1));
console.log(`\nFull list saved to .cache/live-studies.json`);
