// Fetches author and license of every animal photo from Wikimedia Commons, stores them in
// public/img/<id>.json and writes public/img/CREDITS.md (required attribution for CC BY / CC BY-SA).
// Usage: npm run credits

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ANIMALS } from "../animals.config.mjs";
import { UA } from "../lib/tracks.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const IMG = path.join(ROOT, "public", "img");
const strip = (html = "") => html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

// one batched request for all photos (Commons rate-limits many small requests)
const items = [];
const withFemales = ANIMALS.flatMap((a) => (a.female ? [a, { ...a, id: `${a.id}-f`, name: `${a.name} (femmina)` }] : [a]));
for (const a of withFemales) {
  const metaFile = path.join(IMG, `${a.id}.json`);
  if (!fs.existsSync(metaFile)) continue;
  const meta = JSON.parse(fs.readFileSync(metaFile, "utf8"));
  // older builds saved the thumbnail name ("File:3840px-Name.jpg"): strip the size prefix
  const title = decodeURIComponent(meta.file.split("/wiki/")[1] || "").replace(/_/g, " ").replace(/^File:\d+px-/, "File:");
  // a PNG thumbnail may come from a JPG/TIFF original: try those too
  const alts = /\.png$/i.test(title) ? [".jpg", ".jpeg", ".tif", ".tiff"].map((e) => title.replace(/\.png$/i, e)) : [];
  items.push({ a, meta, metaFile, titles: [title, ...alts] });
}
const info = {};
for (let k = 0; k < items.length; k += 10) {
  const batch = items.slice(k, k + 10);
  const body = new URLSearchParams({
    action: "query", format: "json", formatversion: "2", prop: "imageinfo", iiprop: "extmetadata", redirects: "1",
    titles: batch.flatMap((x) => x.titles).join("|"),
  });
  if (k) await new Promise((res) => setTimeout(res, 1500));
  let r;
  for (let i = 0; i < 4; i++) {
    r = await fetch("https://commons.wikimedia.org/w/api.php", { method: "POST", body, headers: { "User-Agent": UA } });
    if (r.status !== 429) break;
    await new Promise((res) => setTimeout(res, Math.min(Number(r.headers.get("retry-after")) || 20, 60) * 1000)); // too fast: Commons says how long to wait
  }
  if (!r.ok) throw new Error(`Commons API: HTTP ${r.status}`);
  const q = (await r.json()).query || {};
  const alias = {}; // requested title -> final title
  for (const n of [...(q.normalized || []), ...(q.redirects || [])]) alias[n.from] = n.to;
  for (const pg of q.pages || []) info[pg.title] = pg.imageinfo?.[0]?.extmetadata || null;
  for (const x of batch) {
    for (const t0 of x.titles) {
      let t = t0;
      for (let hop = 0; hop < 3 && alias[t]; hop++) t = alias[t];
      if (info[t]) { x.ext = info[t]; x.found = t; break; }
    }
  }
}

const rows = [];
for (const { a, meta, metaFile, ext, found } of items) {
  if (ext) {
    meta.file = "https://commons.wikimedia.org/wiki/" + found.replace(/ /g, "_"); // the real file page
    meta.author = strip(ext.Artist?.value) || meta.author || "Unknown";
    meta.license = ext.LicenseShortName?.value || "see file page";
    meta.licenseUrl = ext.LicenseUrl?.value || null;
    fs.writeFileSync(metaFile, JSON.stringify(meta));
  }
  console.log(`${a.id.padEnd(22)} ${(meta.license || "?? not found").padEnd(16)} ${(meta.author || "").slice(0, 50)}`);
  rows.push({ a, meta });
}

const md = [
  "# Photo credits",
  "",
  "Animal photos come from Wikimedia Commons. Each one keeps its own license (not the project's GPL).",
  "",
  "| Animal | Photo | Author | License |",
  "|---|---|---|---|",
  ...rows.map(({ a, meta }) => {
    const name = decodeURIComponent(meta.file.split("File:")[1] || meta.file).replace(/_/g, " ");
    const lic = meta.licenseUrl ? `[${meta.license}](${meta.licenseUrl})` : meta.license || "";
    return `| ${a.name} (\`${a.id}.jpg\`) | [${name.replace(/\|/g, "\\|")}](${meta.file}) | ${(meta.author || "").replace(/\|/g, "\\|")} | ${lic} |`;
  }),
  "",
  "Map fallback illustrations in `public/icons/` are [Twemoji](https://github.com/jdecked/twemoji) (CC-BY 4.0).",
  "",
];
fs.writeFileSync(path.join(IMG, "CREDITS.md"), md.join("\n"));
console.log(`\nWrote public/img/CREDITS.md (${rows.length} photos)`);
