// Prepares the animal voices played in "Curiosità": downloads each recording chosen in animals.config.mjs
// (`sound` field: a Wikimedia Commons file, a xeno-canto.org number, an iNaturalist sound, a Tierstimmenarchiv record or a local file) and saves a short, volume-levelled MP3 in public/audio/.
// Also writes public/sounds.js (read by the page) and public/audio/CREDITS.md (required attribution).
//
// Needs ffmpeg on the PATH: only here, the app itself has no dependencies.
// Usage:  npm run sounds                  (makes the missing ones)
//         npm run sounds -- --force lupo  (makes these again, e.g. after changing start/dur)

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { ANIMALS } from "../animals.config.mjs";
import { UA } from "../lib/tracks.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RAW = path.join(ROOT, ".cache", "raw", "audio");
const OUT = path.join(ROOT, "public", "audio");
const LOCAL = path.join(ROOT, "scripts", "sounds"); // recordings added by hand (`local` instead of `file`)
for (const d of [RAW, OUT]) fs.mkdirSync(d, { recursive: true });

const args = process.argv.slice(2);
const FORCE = args.includes("--force");
const only = args.filter((a) => !a.startsWith("--"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const strip = (html = "") => html.replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

// "CC BY-NC-SA 4.0" -> address of the license
const ccUrl = (l) => { const m = /^CC (BY[A-Z-]*) ([\d.]+)$/.exec(l || ""); return m ? `https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/` : null; };

const list = ANIMALS.filter((a) => a.sound);
const titles = [...new Set(list.filter((a) => a.sound.file).map((a) => `File:${a.sound.file}`))];

// one batched request for all recordings (Commons rate-limits many small requests)
const info = {};
for (let k = 0; k < titles.length; k += 50) {
  const body = new URLSearchParams({
    action: "query", format: "json", formatversion: "2", prop: "imageinfo", iiprop: "url|extmetadata",
    iiextmetadatafilter: "Artist|LicenseShortName|LicenseUrl", titles: titles.slice(k, k + 50).join("|"),
  });
  const r = await fetch("https://commons.wikimedia.org/w/api.php", { method: "POST", body, headers: { "User-Agent": UA } });
  if (!r.ok) throw new Error(`Commons API: HTTP ${r.status}`);
  for (const p of (await r.json()).query?.pages || []) if (p.imageinfo) info[p.title] = p.imageinfo[0];
}

const made = {}; // Commons file -> mp3 name (two animals can share a recording)
const sounds = {};
for (const a of list) {
  const { local, xc, inat, tsa, asIs, file = local || (tsa ? `TSA:${tsa}` : inat ? `iNaturalist ${inat}` : `XC${xc}`), start = 0, dur = 15, highpass = 0, slow = 1, note = "" } = a.sound;
  const cut = asIs && a.sound.dur; // an excerpt of an "ND" recording: cut without re-encoding, nothing else is touched
  const i = local ? {} : tsa ? { url: `https://suche.tierstimmenarchiv.de/download_short.mp3?unique_identifier=TSA:${tsa}` } : inat ? { url: `https://static.inaturalist.org/sounds/${inat}` } : xc ? { url: `https://xeno-canto.org/${xc}/download` } : info[`File:${file}`];
  if (!i || (local && !fs.existsSync(path.join(LOCAL, local)))) { console.log(`❌ ${a.name}: "${file}" not found ${local ? "in scripts/sounds/" : "on Commons"}`); continue; }
  const mp3 = (made[file] ||= `${a.id}.mp3`);
  const dest = path.join(OUT, mp3);
  if (mp3 === `${a.id}.mp3` && (!fs.existsSync(dest) || (FORCE && (!only.length || only.includes(a.id))))) {
    const raw = local ? path.join(LOCAL, local) : path.join(RAW, a.id + (path.extname(new URL(i.url).pathname) || ".audio"));
    const src = raw + ".txt"; // which recording the cached file is
    if (!local && (!fs.existsSync(raw) || !fs.existsSync(src) || fs.readFileSync(src, "utf8") !== file)) {
      const r = await fetch(i.url, { headers: { "User-Agent": UA } });
      if (r.status === 429) { // downloading too fast: Commons says how long to wait
        console.log(`⏳ ${new URL(i.url).hostname} asks to wait ${r.headers.get("retry-after") || "a few"} seconds: run this again later, it resumes from here`);
        process.exit(1);
      }
      if (!r.ok) { console.log(`❌ ${a.name}: HTTP ${r.status}`); continue; }
      fs.writeFileSync(raw, Buffer.from(await r.arrayBuffer()));
      fs.writeFileSync(src, file);
      await sleep(10e3); // Commons blocks for 10 minutes whoever downloads too fast
    }
    // fade in first and out last (reversed), so it works whatever the real length is
    const af = (slow > 1 ? `aresample=441000,asetrate=${441000 / slow},aresample=44100,` : "") + (highpass ? `highpass=f=${highpass},highpass=f=${highpass},` : "") + "loudnorm=I=-18:TP=-2,afade=t=in:d=0.15,areverse,afade=t=in:d=0.6,areverse";
    if (cut) execFileSync("ffmpeg", ["-v", "error", "-y", "-ss", String(start), "-t", String(dur), "-i", raw, "-vn", "-c", "copy", "-f", "mp3", dest], { stdio: "pipe" }); // must already be an MP3
    else if (asIs) fs.copyFileSync(raw, dest); // same
    else try {
      execFileSync("ffmpeg", ["-v", "error", "-y", "-ss", String(start), "-t", String(dur), "-i", raw, "-vn", "-map_metadata", "-1", "-ac", "1", "-ar", "44100", "-af", af, "-b:a", "96k", dest], { stdio: "pipe" });
    } catch (e) {
      console.log(`❌ ${a.name}: ${String(e.stderr || e.message).trim().split("\n")[0]}`); // e.g. a video without sound
      fs.rmSync(dest, { force: true });
      continue;
    }
    console.log(`🔊 ${a.name}: ${Math.round(fs.statSync(dest).size / 1024)} KB`);
  }
  if (!fs.existsSync(dest)) continue; // shared recording that failed for the other animal
  const m = i.extmetadata || {};
  sounds[a.id] = {
    file: mp3,
    v: crypto.createHash("md5").update(fs.readFileSync(dest)).digest("hex").slice(0, 6), // in the URL: browsers keep audio/ for a week
    note,
    author: a.sound.author || strip(m.Artist?.value) || (local ? null : "Autore sconosciuto"),
    license: a.sound.license || strip(m.LicenseShortName?.value) || (local ? null : "vedi la pagina del file"),
    licenseUrl: m.LicenseUrl?.value || ccUrl(a.sound.license),
    ...(asIs && !cut ? { asIs } : {}),
    page: local ? a.sound.page || null : tsa ? `https://suche.tierstimmenarchiv.de/?edit=-1&unique_id=TSA:${tsa}&autologin=true` : inat ? a.sound.page : xc ? `https://xeno-canto.org/${xc}` : `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`,
  };
}

fs.writeFileSync(
  path.join(ROOT, "public", "sounds.js"),
  `// Generated by scripts/sounds.mjs: don't edit by hand, change \`sound\` in animals.config.mjs instead.\nexport const SOUNDS = ${JSON.stringify(sounds, null, 2)};\n`,
);
const cell = (s) => s.replace(/\|/g, "\\|");
fs.writeFileSync(path.join(OUT, "CREDITS.md"), [
  "# Sound credits",
  "",
  "Animal sounds come from Wikimedia Commons, xeno-canto.org (numbers starting with XC), iNaturalist and the Tierstimmenarchiv (Animal Sound Archive) of the Museum für Naturkunde Berlin, except those marked as added by hand. Each one keeps its own license (not the project's GPL).",
  "All of them were shortened, converted to mono MP3 and levelled in volume, except those marked as unmodified.",
  "Licenses with \"NC\" only allow non-commercial use: replace those recordings before adding ads or charging for the app.",
  "",
  "| Animal | Recording | Author | License |",
  "|---|---|---|---|",
  ...list.filter((a) => sounds[a.id]).map((a) => {
    const s = sounds[a.id];
    const pd = s.licenseUrl ? `[${s.license}](${s.licenseUrl})` : s.license || "to be specified";
    const name = cell(a.sound.local ? `${a.sound.local} (added by hand)` : a.sound.xc ? `XC${a.sound.xc}${s.asIs ? " (unmodified)" : a.sound.asIs ? " (excerpt, otherwise unmodified)" : a.sound.slow ? ` (slowed down ${a.sound.slow} times)` : ""}` : a.sound.tsa ? `Tierstimmenarchiv ${a.sound.tsa}` : a.sound.inat ? `iNaturalist ${a.sound.inat}` : a.sound.file);
    return `| ${a.name} (\`${s.file}\`) | ${s.page ? `[${name}](${s.page.replace(/\(/g, "%28").replace(/\)/g, "%29")})` : name} | ${cell(s.author || "to be specified")} | ${pd} |`;
  }),
  "",
].join("\n"));
console.log(`\nWrote public/sounds.js (${Object.keys(sounds).length} animals of ${ANIMALS.length})`);
