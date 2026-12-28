/* global L */
// Where are the animals? — main app

import { TRIVIA } from "./trivia.js";
import { SOUNDS } from "./sounds.js";
import { canSpeak, noItalian, speak, hush, speaking } from "./speech.js";

const $ = (s) => document.querySelector(s);
// Colors of the individuals: also color-blind children can tell them apart, because they differ in brightness too.
// `on`: color of the text written on top. `dash`: each trail has its own pattern (dash, gap, ... in pixels), so the color is never the only clue.
const COLORS = [
  { color: "#a3030e", on: "#fff", dash: [7, 6] },
  { color: "#17458e", on: "#fff", dash: [0.1, 8] },
  { color: "#4ce087", on: "#17324d", dash: [16, 8] },
  { color: "#febc04", on: "#17324d", dash: [14, 7, 0.1, 7] },
  { color: "#a42ce3", on: "#fff", dash: [1, 0] },
  { color: "#e58133", on: "#17324d", dash: [26, 9] },
  { color: "#0d8289", on: "#fff", dash: [10, 7, 0.1, 7, 0.1, 7] },
  { color: "#93114a", on: "#fff", dash: [0.1, 14] },
];
// API base URL (see config.js): "" = same server, on GitHub Pages the Oracle Cloud server
const API = self.API_BASE || "";
const DAY = 86400;
const fmtDate = new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "long", year: "numeric" });
const fmtTime = new Intl.DateTimeFormat("it-IT", { hour: "2-digit", minute: "2-digit" });
const fmtNum = new Intl.NumberFormat("it-IT", { maximumFractionDigits: 0 });
const fmtNum1 = new Intl.NumberFormat("it-IT", { maximumFractionDigits: 1 });
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const linked = (s) => esc(s).replace(/https:\/\/[^\s()<>]+/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u.replace("https://", "")}</a>`); // text with clickable addresses
// ♂ / ♀ next to the name, only when the scientists recorded it (\uFE0E: plain symbol, not an emoji)
const sexMark = (d) => (d.sex === "m" ? ' <span class="sex" role="img" aria-label="maschio" title="Maschio">♂\uFE0E</span>' : d.sex === "f" ? ' <span class="sex" role="img" aria-label="femmina" title="Femmina">♀\uFE0E</span>' : "");

let animals = [];
const S = {
  animal: null,
  inds: [],       // individuals with data and map layers
  sel: -1,        // -1 = all
  t: 0,
  t0: 0,
  t1: 0,
  playing: false,
  speed: 1,       // days of travel per second of playback
  big: false,     // "Aa": larger text, markers and trails
  tell: false,    // 🗣️: the journey is told aloud
  follow: false,  // the map follows the animal only when 🎯 is pressed
  sat: false,
  refreshTimer: null,
};

// =================== HOME ===================
// On hosting without background processes (PHP version), browsing is what triggers data refreshes:
// the page requests a refresh without waiting for it and, if something changed, redraws the home.
let refreshAsked = 0;
function askRefresh() {
  if (Date.now() - refreshAsked < 5 * 60e3) return;
  refreshAsked = Date.now();
  fetch(API + "api/refresh", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => { if (j?.updated && !$("#home").hidden) loadHome(); })
    .catch(() => {});
}

async function loadHome() {
  try {
    animals = await (await fetch(API + "api/animals")).json();
  } catch {
    $("#home-loading").textContent = "Ops! Non riesco a contattare il server. È acceso? 🔌";
    return;
  }
  $("#home-loading").hidden = true;
  // from most recent (left) to least recent
  const byRecent = [...animals].sort((x, y) => (y.last || 0) - (x.last || 0));
  const live = byRecent.filter((a) => a.live);
  const past = byRecent.filter((a) => !a.live);
  // in Italy right now: one card per individual (opens the animal with that individual already selected)
  const italy = live.flatMap((a) => (a.italy || []).map((it) => ({ a, it })));
  setCards("italy", italy);
  setCards("live", live.map((a) => ({ a })));
  setCards("past", past.map((a) => ({ a })));
  $("#find-groups").hidden = false;
  filterCards(true);
  askRefresh();
}

// There are hundreds of cards: each list draws only the first ones, the others are added while scrolling
const PAGE = 24;
const LISTS = Object.fromEntries(["italy", "live", "past"].map((kind) => [kind, { ul: $(`#cards-${kind}`), all: [], found: [], shown: 0 }]));
const setCards = (kind, list) => { LISTS[kind].all = list; };
const nearEnd = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    nearEnd.unobserve(e.target);
    const list = Object.values(LISTS).find((l) => l.ul === e.target.parentElement);
    if (list && e.target === list.ul.lastElementChild) moreCards(list);
  }
}, { rootMargin: "1000px 0px" }); // well before the end, so nobody sees them appear
function moreCards(list, n = PAGE) {
  const next = list.found.slice(list.shown, list.shown + n);
  list.ul.insertAdjacentHTML("beforeend", next.map(({ a, it }) => card(a, it)).join(""));
  list.shown += next.length;
  if (list.shown < list.found.length) nearEnd.observe(list.ul.lastElementChild);
}
$("#home").addEventListener("click", (e) => {
  const trivia = e.target.closest(".card-trivia");
  if (trivia) return openTrivia(trivia.dataset.trivia);
  const voice = e.target.closest(".card-voice");
  if (voice) return toggleVoice(voice);
  const b = e.target.closest(".card");
  if (!b) return;
  pendingTag = b.dataset.tag || null;
  lastCard = b;
  location.hash = "#/" + b.dataset.id;
});

// buttons by kind of animal: they filter all the animals, also those not drawn yet
let findGroup = "";
function filterCards(keep = false) { // keep: same number of cards as before (data refresh), so the page doesn't jump
  if (!keep) stopVoice();
  nearEnd.disconnect();
  for (const [kind, list] of Object.entries(LISTS)) {
    const n = keep ? Math.max(PAGE, list.shown) : PAGE;
    list.found = list.all.filter((x) => !findGroup || x.a.group === findGroup);
    list.ul.innerHTML = "";
    list.shown = 0;
    moreCards(list, n);
    $(`#${kind}-title`).hidden = $(`#${kind}-sub`).hidden = !list.found.length;
  }
}
$("#find-groups").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  findGroup = b.dataset.group;
  for (const x of $("#find-groups").children) x.setAttribute("aria-pressed", x === b);
  filterCards();
});

// "Oggi alle 10:33", "Ieri alle 10:33", "21 dicembre alle 10:33" (with the year only when it is not the current one).
// Calendar days in local time (not 24h windows): yesterday 13:31 must read "Ieri", not "Oggi"
const fmtDayMonth = new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "long" });
const fmtDayMonthShort = new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "short" });
function whenText(date, short = false) {
  const midnight = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const ago = Math.round((midnight(new Date()) - midnight(date)) / 86400e3);
  const day = ago < 1 ? "Oggi" : ago < 2 ? "Ieri" : (short ? fmtDayMonthShort : date.getFullYear() === new Date().getFullYear() ? fmtDayMonth : fmtDate).format(date);
  return `${day} alle ${fmtTime.format(date)}`;
}

// date on a card: the last position when live, only the years for a journey of the past
function cardDate(a) {
  if (a.live) return whenText(new Date(a.last * 1000));
  const y1 = new Date(a.first * 1000).getFullYear();
  const y2 = new Date(a.last * 1000).getFullYear();
  return y1 === y2 ? String(y2) : `${y1} – ${y2}`;
}

let lastCard = null; // the card that was opened: coming back home, the keyboard and the screen reader start again from it
let pendingTag = null; // individual to select right away (from the "In Italia adesso" cards)

// species of a card: its live and past cards share trivia and sound
const kindOf = (a) => a.kind || a.id;
// full trivia when written, otherwise just the short fact of the catalog
const triviaOf = (a) => TRIVIA[kindOf(a)] || (a.fact ? { id: [], facts: [["🐾", "Una cosa speciale", a.fact]] } : null);
// point of the photo to keep in view (the face) wherever the photo gets cropped
const photoFocus = (a) => a.crop?.focus || "50% 50%";
// the animal with the right photo for one individual: a few species have a different one for females (e.g. lions)
const lookOf = (a, ind) => (ind?.sex === "f" && a.female ? { ...a, ...a.female } : a);

function card(a, it = null) {
  const look = lookOf(a, it);
  const photo = look.photo
    ? `<div class="card-photo"><img src="${esc(look.photo)}" alt="" loading="lazy" decoding="async" style="object-position:${esc(photoFocus(look))}"></div>`
    : `<div class="card-photo no-photo"></div>`;
  return `<li><button class="card" style="--c:${a.color}" data-id="${esc(a.id)}" ${it ? `data-tag="${esc(it.tag)}"` : ""} ${a.ready ? "" : "disabled"}
      aria-label="${esc(a.name)}, ${esc(a.habitat)}${a.live ? ", in diretta" : ""}">
    ${photo}
    ${a.live ? `<span class="live-badge"><span class="live-dot"></span> LIVE</span>` : ""}
    <div class="card-body">
      <p class="card-name">${it ? `${esc(it.name)}${sexMark(it)} <span class="card-kind">· ${esc(a.name)}</span>` : esc(a.name)}</p>
      <p class="card-habitat">${it && !it.city && it.near ? "🌊" : "📍"} ${esc(it ? it.city || (it.near ? `In mare, vicino a ${it.near}` : "Italia") : a.habitat)}</p>
      ${it?.last ? `<p class="card-years">📅 ${whenText(new Date(it.last * 1000))}</p>` : a.last ? `<p class="card-years">📅 ${cardDate(a)}</p>` : ""}
    </div>
    <span class="card-go" aria-hidden="true">➜</span>
  </button>
  <div class="card-tools">${triviaOf(a) ? `<button class="btn-trivia card-trivia" data-trivia="${esc(a.id)}" aria-label="Curiosità: ${esc(a.name)}">Curiosità</button>` : ""}
  ${SOUNDS[kindOf(a)] ? `<button class="card-voice" data-kind="${esc(kindOf(a))}" data-voice="${esc(`${a.id}|${it?.tag || ""}`)}" aria-label="Ascolta il verso: ${esc(a.name)}"><svg class="ico-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" stroke-linejoin="round"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" fill="none"/></svg><svg class="ico-stop" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor" stroke="none"/></svg></button>` : ""}</div></li>`;
}

// 🔊 on the cards: plays the voice while the button fills up, another tap stops it. One voice at a time.
const cardAudio = new Audio();
let voiceKey = null; // card that is playing (not its button: a data refresh draws the cards again)
let voiceRaf = 0;
const voiceBtn = () => voiceKey && document.querySelector(`.card-voice[data-voice="${CSS.escape(voiceKey)}"]`);
function drawVoice(btn, on) {
  if (!btn) return;
  btn.classList.toggle("on", on);
  btn.style.setProperty("--p", on && cardAudio.duration ? cardAudio.currentTime / cardAudio.duration : 0);
  if (btn.getAttribute("aria-label").startsWith("Ferma") !== on) btn.setAttribute("aria-label", btn.getAttribute("aria-label").replace(/^[^:]*/, on ? "Ferma il verso" : "Ascolta il verso"));
}
function stopVoice() {
  if (!voiceKey) return;
  cancelAnimationFrame(voiceRaf);
  cardAudio.pause();
  drawVoice(voiceBtn(), false);
  voiceKey = null;
}
function toggleVoice(btn) {
  const key = btn.dataset.voice;
  const same = key === voiceKey;
  stopVoice();
  if (same) return;
  const s = SOUNDS[btn.dataset.kind];
  voiceKey = key;
  cardAudio.src = `audio/${s.file}?v=${s.v}`;
  cardAudio.play().catch((e) => {
    if (e.name === "AbortError" || voiceKey !== key) return; // stopped before it started
    console.warn("Sound failed:", e.message);
    stopVoice();
  });
  const step = () => { drawVoice(voiceBtn(), true); voiceRaf = requestAnimationFrame(step); };
  step();
}
cardAudio.addEventListener("ended", stopVoice);
window.addEventListener("hashchange", stopVoice);

// =================== MAP ===================
let map, layerGroup;
// Free maps, no API key. The 🗺️ button switches between them.
const BASES = [
  {
    label: "Satellite", icon: "🛰️",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    opts: { maxZoom: 18, maxNativeZoom: 17, attribution: "Immagini &copy; Esri, Maxar, Earthstar Geographics" },
    // names of cities, seas and borders on top of the satellite imagery
    extra: {
      url: "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
      opts: { maxZoom: 18, maxNativeZoom: 16, attribution: "Nomi &copy; Esri" },
    },
  },
  {
    label: "Atlante", icon: "🗺️",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}",
    // National Geographic only has detail up to level 12: closer in, it switches by itself to the Esri topographic map.
    // maxNativeZoom: beyond that level Esri has no imagery in many areas (e.g. Galápagos), so the last real tiles get upscaled
    opts: { maxZoom: 12, attribution: "Mappa &copy; Esri, National Geographic, Garmin, HERE, UNEP-WCMC, USGS, NASA" },
    extra: {
      url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
      opts: { minZoom: 12.5, maxZoom: 18, maxNativeZoom: 16, attribution: "Mappa &copy; Esri, HERE, Garmin, USGS, FAO, NOAA" },
    },
  },
  {
    label: "Strade", icon: "🏙️",
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    opts: { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' },
  },
].map((b) => ({
  ...b,
  layer: b.extra ? L.layerGroup([L.tileLayer(b.url, b.opts), L.tileLayer(b.extra.url, b.extra.opts)]) : L.tileLayer(b.url, b.opts),
}));
let baseIdx = 0;

function setBase(i) {
  BASES[baseIdx].layer.remove();
  baseIdx = i % BASES.length;
  BASES[baseIdx].layer.addTo(map);
  const next = BASES[(baseIdx + 1) % BASES.length];
  const btn = $("#btn-layer");
  btn.textContent = next.icon;
  btn.title = `Mappa: ${BASES[baseIdx].label} (tocca per ${next.label})`;
  btn.setAttribute("aria-label", `Cambia mappa: ${next.label}`);
}

let userZooming = false;
function initMap() {
  if (map) return;
  map = L.map("map", { zoomControl: true, attributionControl: false, worldCopyJump: false, minZoom: 2, maxZoom: 18, zoomSnap: 0.5 });
  L.control.attribution({ position: "topright", prefix: '<a href="https://leafletjs.com">Leaflet</a>' }).addTo(map);
  BASES[0].layer.addTo(map);
  setBase(0);
  layerGroup = L.layerGroup().addTo(map);
  map.on("popupopen", onPopupOpen);
  map.setView([30, 0], 2);
  map.on("dragstart", () => setFollow(false));
  // while the user zooms (wheel, pinch) following pauses so it doesn't "fight" with them
  map.on("zoomstart", () => (userZooming = true));
  map.on("zoomend", () => {
    userZooming = false;
    // new zoom = new pixel distances: redraw (dashes stay still) and re-fan the markers
    if (S.animal && S.inds?.length && !$("#tracker").hidden) render(false, true);
    else declutter();
  });
}

// A Leaflet zoom/pan animation interrupted while the map was hidden (back to the home, switching animal)
// never receives its "transitionend": the map stays "animating" and stops loading tiles until the next
// non-animated move (e.g. ▶). Here we close it explicitly and re-measure the container.
function resetMapView() {
  map.stop();
  if (map._animatingZoom) map._onZoomTransitionEnd?.();
  userZooming = false;
  map.invalidateSize({ pan: false });
  map.setView(map.getCenter(), map.getZoom(), { animate: false });
}

// custom crop (from the catalog): centers the face/body and zooms around that point
function cropStyle(a) {
  if (!a.crop) return "";
  // no transform (with the marker animation Chrome would render it blurry):
  // the photo is enlarged and shifted so that the focus point stays put
  const [fx, fy] = String(a.crop.focus || "50% 50%").split(/\s+/).map((v) => parseFloat(v) || 50);
  const z = Math.max(1, +a.crop.zoom || 1);
  return `position:absolute;width:${z * 100}%;height:${z * 100}%;max-width:none;left:${-(z - 1) * fx}%;top:${-(z - 1) * fy}%;object-position:${fx}% ${fy}%`;
}

function pinIcon(ind, small, inactive) {
  const px = (small ? 52 : 66) * (S.big ? 1.25 : 1);
  const a = lookOf(S.animal, ind);
  // on the map, the animal's photo (if missing, the illustration)
  const face = a.photo ? `<img src="${esc(a.photo)}" alt="" style="${cropStyle(a)}">` : a.icon ? `<img class="pin-art" src="${esc(a.icon)}" alt="">` : "";
  return L.divIcon({
    className: "",
    iconSize: [px, px],
    iconAnchor: [px / 2, px / 2],
    html: `<div class="pin-wrap ${small ? "small" : ""} ${inactive ? "inactive" : ""}" style="--c:${ind.color};--on:${ind.on}">
      <div class="pin">${face}</div><span class="pin-name">${esc(ind.name)}${sexMark(ind)}</span></div>`,
  });
}

function showTopPhoto(a) {
  const src = a.photo || "icon.svg";
  if ($("#t-photo").getAttribute("src") !== src) $("#t-photo").src = src;
  $("#t-photo").style.objectPosition = photoFocus(a);
}

async function openAnimal(id) {
  const a = animals.find((x) => x.id === id);
  if (!a) return showHome();
  S.animal = a;
  S.follow = false; // each animal starts without following
  $("#home").hidden = true;
  $("#tracker").hidden = false;
  document.title = `${a.name} – Dove sono gli animali?`;
  setTell(false);
  // on phones the panel starts closed, so the map is clearly visible
  const small = innerWidth < 600 && innerHeight > 520; // portrait phones only
  $("#sheet").classList.toggle("collapsed", small);
  $("#sheet-handle").setAttribute("aria-expanded", String(!small));
  initMap();
  resetMapView();
  $("#tracker").style.setProperty("--c", a.color);
  $(".topbar-title").style.setProperty("--c", a.color);
  $("#t-name").textContent = a.name;
  $("#t-name").focus({ preventScroll: true }); // screen readers and keyboard continue from here, not from the hidden home
  $("#t-habitat").textContent = `📍 ${a.habitat}`;
  showTopPhoto(a);
  $("#btn-trivia").hidden = !triviaOf(a);
  $("#credit").innerHTML = `${linked(a.credit)}<br>Licenza: ${linked(a.license)}`;
  const photoLink = (label, c) => (c?.file ? [`${label}: <a href="${esc(c.file)}" target="_blank" rel="noopener">Wikimedia Commons</a>`] : []);
  $("#photo-credit").innerHTML = [...photoLink("Foto", a.photoCredit), ...photoLink("Foto della femmina", a.female?.photoCredit)].join("<br>");
  $("#live-badge").hidden = !a.live;
  $("#who").innerHTML = "";
  $("#date-big").textContent = "Carico il viaggio…";
  $("#date-small").textContent = "";
  layerGroup.clearLayers();
  stop();
  try {
    const data = await (await fetch(`${API}api/track/${id}`)).json();
    if (S.animal !== a) return; // meanwhile the user switched animal
    if (!data.individuals?.length) throw new Error(data.error || "nessun dato");
    setupData(data, true);
    tellSoon(false);
    const at = parseFloat(location.hash.split("@")[1]); // e.g. #/zebra@0.5 = halfway through the journey
    if (at >= 0 && at <= 1) { S.t = S.t0 + (S.t1 - S.t0) * at; render(); }
  } catch (e) {
    $("#date-big").textContent = "Ops! 😕";
    console.warn("Track load failed:", e.message); // technical detail (English) only in the console
    $("#date-small").textContent = "Non riesco a caricare i dati. Riprova più tardi 🙏";
    say(["Non riesco a caricare i dati. Riprova più tardi."]);
  }
  clearInterval(S.refreshTimer);
  if (a.live) S.refreshTimer = setInterval(() => refreshLive(a), 10 * 60e3);
}

async function refreshLive(a) {
  if (S.animal !== a || document.hidden) return;
  try {
    const data = await (await fetch(`${API}api/track/${a.id}`)).json();
    if (S.animal !== a || !data.individuals?.length) return;
    const atEnd = S.t >= S.t1 - 60;
    setupData(data, false, atEnd);
  } catch { /* retry next time */ }
}

function setupData(data, firstTime, keepAtEnd = true) {
  const a = S.animal;
  const prevTag = S.sel >= 0 ? S.inds[S.sel]?.tag : null;
  layerGroup.clearLayers();
  S.updated = data.updated;
  // individuals from most recent (left) to least recent
  const sorted = [...data.individuals].sort((x, y) => y.end - x.end);
  S.inds = sorted.map((d, i) => {
    const pts = smoothPath(d.points);
    const cum = new Float64Array(pts.length);
    for (let k = 1; k < pts.length; k++) cum[k] = cum[k - 1] + km(pts[k - 1][1], pts[k - 1][2], pts[k][1], pts[k][2]);
    // the km shown stay the real ones (the smoothed path cuts corners and is a bit shorter)
    let realKm = 0;
    for (let k = 1; k < d.points.length; k++) realKm += km(d.points[k - 1][1], d.points[k - 1][2], d.points[k][1], d.points[k][2]);
    const scale = cum[pts.length - 1] > 0 ? realKm / cum[pts.length - 1] : 1;
    for (let k = 1; k < pts.length; k++) cum[k] *= scale;
    const { color, on, dash } = COLORS[i % COLORS.length];
    const ll = pts.map((p) => [p[1], p[2]]);
    const ghost = L.polyline(ll); // not drawn: only used for the journey's bounds (bbox)
    // trail in pieces: piece 0 is the most recent (solid), the following ones increasingly faded
    const fade = (k) => 1 - k / (TRAIL_PIECES - 1); // 1 → 0
    const trail = Array.from({ length: TRAIL_PIECES }, (_, k) =>
      // noClip/smoothFactor 0: the line is neither clipped nor simplified, so the dashes stay still
      L.polyline([], { color, weight: 3.5, opacity: 0.15 + 0.8 * fade(k), lineCap: "round", lineJoin: "round", noClip: true, smoothFactor: 0 }),
    );
    const halo = Array.from({ length: TRAIL_PIECES }, (_, k) =>
      L.polyline([], { color: "#fff", weight: 7, opacity: 0.05 + 0.5 * fade(k), lineCap: "round", lineJoin: "round", noClip: true, smoothFactor: 0 }),
    );
    const startPin = L.marker(ll[0], { icon: L.divIcon({ className: "", html: '<div class="start-pin">🏁</div>', iconSize: [24, 24], iconAnchor: [4, 22] }), interactive: false, keyboard: false });
    const marker = L.marker(ll[0], { keyboard: false, title: d.name, riseOnHover: true, icon: pinIcon({ ...d, color, on }, true, false) });
    // the initial of the name, halfway along the path already traveled (only with several animals together)
    const letter = L.marker(ll[0], { icon: L.divIcon({ className: "", html: `<span class="trail-letter" style="--c:${color};--on:${on}">${esc(d.name[0])}</span>`, iconSize: [22, 22] }), interactive: false, keyboard: false, zIndexOffset: -1000 });
    marker.bindPopup(() => popupHtml(S.inds[i]), { className: "animal-pop", maxWidth: 260, minWidth: 220, autoPanPaddingTopLeft: [20, 90] });
    marker.on("click", () => {
      if (S.sel === i) return; // the popup opens by itself
      selectInd(i, { fit: false, keepTime: true }); // redraws the layers (closes the popup)...
      setTimeout(() => S.inds[i]?.marker.openPopup(), 0); // ...so we reopen it
    });
    const ind = { ...d, color, on, dash, pts, ll, cum, ghost, trail, halo, startPin, letter, marker };
    trailLook(ind);
    return ind;
  });

  renderChips();
  // after a refresh the same individual stays selected (even if the order changed)
  let sel = firstTime ? (S.inds.length === 1 ? 0 : -1) : S.inds.findIndex((d) => d.tag === prevTag);
  if (firstTime && pendingTag) {
    const k = S.inds.findIndex((d) => d.tag === pendingTag);
    if (k >= 0) sel = k;
    pendingTag = null;
  }
  selectInd(sel, { fit: firstTime, jump: firstTime, keepTime: !firstTime, toEnd: firstTime ? a.live : keepAtEnd && a.live });
}

function renderChips() {
  const chips = [];
  if (S.inds.length > 1) {
    chips.push(`<button class="chip all" role="radio" data-i="-1" aria-checked="false"><span class="dot" aria-hidden="true">★</span>Tutti</button>`);
  }
  S.inds.forEach((d, i) => {
    chips.push(`<button class="chip" role="radio" data-i="${i}" style="--c:${d.color};--on:${d.on}" aria-checked="false" title="Collare ${esc(d.tag)}">
      <span class="dot" aria-hidden="true">${esc(d.name[0])}</span><span class="chip-text"><span>${esc(d.name)}${sexMark(d)}</span>${S.inds.length > 1 ? `<svg class="chip-line" aria-hidden="true"><path d="M2.5 2.5h400" stroke-dasharray="${d.dash.join(" ")}"/></svg>` : ""}</span></button>`);
  });
  $("#who").innerHTML = chips.join("");
  $("#who").querySelectorAll(".chip").forEach((c) => c.addEventListener("click", () => { selectInd(+c.dataset.i); tellSoon(false); }));
}

function visibleInds() {
  return S.sel === -1 ? S.inds : [S.inds[S.sel]];
}

function selectInd(i, opts = {}) {
  S.sel = i;
  const vis = visibleInds();
  layerGroup.clearLayers();
  vis.forEach((d) => {
    // the future path is not drawn: you only see where the animal has already been
    // (d.ghost is kept only to compute the framing of the whole journey)
    d.halo.forEach((l) => l.addTo(layerGroup));
    d.trail.forEach((l) => l.addTo(layerGroup));
    d.startPin.addTo(layerGroup);
    if (vis.length > 1) d.letter.addTo(layerGroup);
    d.marker.addTo(layerGroup);
  });
  $("#who").querySelectorAll(".chip").forEach((c) => {
    c.setAttribute("aria-checked", String(+c.dataset.i === i));
    c.tabIndex = +c.dataset.i === i ? 0 : -1; // one stop with Tab, then the arrows (see "keyboard" below)
  });
  const cur = $(`#who .chip[aria-checked="true"]`);
  cur?.scrollIntoView({ block: "nearest", inline: "center", behavior: reduceMotion ? "auto" : "smooth" });

  const prevT = S.t;
  // "Race" mode: if the individuals were tracked in different periods (e.g. different years),
  // we start them all together from day 1 instead of using the calendar.
  const maxDur = Math.max(...vis.map((d) => d.end - d.start));
  const union = Math.max(...vis.map((d) => d.end)) - Math.min(...vis.map((d) => d.start));
  const wasRel = S.rel;
  S.rel = vis.length > 1 && !S.animal.live && union > maxDur * 1.5;
  if (S.rel) {
    S.t0 = 0;
    S.t1 = maxDur;
  } else {
    S.t0 = Math.min(...vis.map((d) => d.start));
    S.t1 = Math.max(...vis.map((d) => d.end));
  }
  if (wasRel !== S.rel) opts.keepTime = false;
  const color = i === -1 ? S.animal.color : vis[0].color;
  $("#tracker").style.setProperty("--c", color);
  showTopPhoto(i === -1 ? S.animal : lookOf(S.animal, vis[0]));

  if (opts.keepTime) S.t = opts.toEnd ? S.t1 : Math.min(Math.max(prevT, S.t0), S.t1);
  else S.t = opts.toEnd || S.animal.live ? S.t1 : S.t0;

  lastPlace = null; // new individual: no stale place name
  setFollow(S.follow, true); // following is controlled only by the 🎯 button (off at start)
  const anim = opts.jump ? false : undefined;
  if (opts.fit !== false && i === -1) fitTo(vis, anim);
  render(true, opts.fit !== false && i !== -1);
  if (opts.fit !== false && i !== -1 && vis[0].pos) fitBoundsFree(vis[0].ghost.getBounds(), anim);
}

// Part of the map that is actually visible: excludes the top bar and the panel (bottom or side)
function freeRect() {
  const m = map.getContainer().getBoundingClientRect();
  const r = $("#sheet").getBoundingClientRect();
  const side = r.width < innerWidth * 0.7 && r.left > innerWidth * 0.3;
  const f = { x0: 16, y0: 80, x1: m.width - 16, y1: m.height - 16 };
  if (side) f.x1 = Math.min(f.x1, r.left - m.left - 16);
  else if (r.top < m.bottom) f.y1 = Math.min(f.y1, r.top - m.top - 16);
  if (f.x1 - f.x0 < 80) f.x1 = m.width - 16; // huge panel: use the whole screen
  if (f.y1 - f.y0 < 80) f.y1 = m.height - 16;
  return f;
}

// Puts the point at the center of the free area (not the center of the screen, which may be under the panel)
function centerOn(ll, zoom = map.getZoom(), animate = false) {
  const f = freeRect();
  const size = map.getSize();
  const off = L.point((f.x0 + f.x1) / 2 - size.x / 2, (f.y0 + f.y1) / 2 - size.y / 2);
  const c = map.unproject(map.project(ll, zoom).subtract(off), zoom);
  map.setView(c, zoom, animate ? { animate: true, duration: 0.6 } : { animate: false });
}

// Fits a path (bbox) inside the free area, leaving a small margin
// (enough not to cut off markers and labels at the edges)
const FIT_PAD = 50;
function fitBoundsFree(b, animate = !reduceMotion) {
  if (!b.isValid()) return;
  const f = freeRect();
  const size = map.getSize();
  map.fitBounds(b, {
    paddingTopLeft: [f.x0 + FIT_PAD, f.y0 + FIT_PAD],
    paddingBottomRight: [size.x - f.x1 + FIT_PAD, size.y - f.y1 + FIT_PAD],
    maxZoom: 18, // even tiny paths (turtles move only a few hundred meters)
    animate,
  });
}

// Tapping an individual's name: show its whole path in the free area
function focusInd(d) {
  fitBoundsFree(d.ghost.getBounds());
}

function fitTo(vis, animate) {
  const b = L.latLngBounds([]);
  vis.forEach((d) => b.extend(d.ghost.getBounds()));
  fitBoundsFree(b, animate);
}

// "real" time of an individual (in race mode S.t counts seconds since its start)
const timeOf = (d, t = S.t) => (S.rel ? d.start + t : t);

// (interpolated) position of an individual at time t
function posAt(d, t) {
  const p = d.pts;
  if (t <= p[0][0]) return { lat: p[0][1], lon: p[0][2], i: 0, km: 0, before: t < p[0][0] };
  const n = p.length - 1;
  if (t >= p[n][0]) return { lat: p[n][1], lon: p[n][2], i: n, km: d.cum[n], after: t > p[n][0] };
  let lo = 0, hi = n;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (p[mid][0] <= t) lo = mid; else hi = mid;
  }
  const f = (t - p[lo][0]) / (p[hi][0] - p[lo][0] || 1);
  const lat = p[lo][1] + (p[hi][1] - p[lo][1]) * f;
  const lon = p[lo][2] + (p[hi][2] - p[lo][2]) * f;
  return { lat, lon, i: lo, km: d.cum[lo] + (d.cum[hi] - d.cum[lo]) * f };
}

// If several animals are at almost the same spot (e.g. turtles in the same meadow) the markers
// fan out around the real point, so they are all visible. The actual position doesn't change.
function declutter(vis = visibleInds()) {
  if (!map) return;
  const items = vis
    .filter((d) => d.pos && d.marker.getElement())
    .map((d) => ({ d, p: map.latLngToContainerPoint([d.pos.lat, d.pos.lon]), dx: 0, dy: 0 }));
  const near = items.length > 1 ? 46 : 0; // pixel distance below which two markers overlap
  const done = new Set();
  for (const it of items) {
    if (done.has(it)) continue;
    const group = [it];
    done.add(it);
    for (let g = 0; g < group.length; g++) {
      for (const o of items) if (!done.has(o) && group[g].p.distanceTo(o.p) < near) { group.push(o); done.add(o); }
    }
    if (group.length < 2) continue;
    const cx = group.reduce((s, o) => s + o.p.x, 0) / group.length;
    const cy = group.reduce((s, o) => s + o.p.y, 0) / group.length;
    const r = Math.max(36, (group.length * 70) / (2 * Math.PI));
    group.forEach((o, k) => {
      const ang = (2 * Math.PI * k) / group.length - Math.PI / 2;
      o.dx = cx + r * Math.cos(ang) - o.p.x;
      o.dy = cy + r * Math.sin(ang) - o.p.y;
    });
  }
  for (const it of items) {
    const el = it.d.marker.getElement().firstElementChild;
    if (el) el.style.translate = it.dx || it.dy ? `${it.dx.toFixed(1)}px ${it.dy.toFixed(1)}px` : "";
  }
}

// Smooths the path (Chaikin, 2 passes): softly cuts corners and also interpolates time,
// so animal, trail and km stay consistent. The first and last point (current position) don't change.
const SMOOTH_PASSES = 2;
function smoothPath(points) {
  let p = points;
  for (let n = 0; n < SMOOTH_PASSES && p.length > 2; n++) {
    const out = [p[0]];
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i], b = p[i + 1];
      const mix = (f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
      out.push(mix(0.25), mix(0.75));
    }
    out.push(p[p.length - 1]);
    p = out;
  }
  return p;
}

// Fading trail: recently traveled segments are solid, older ones gradually lighter (but still visible)
const TRAIL_PIECES = 6;
// width and pattern of the lines (thicker with "Aa")
function trailLook(d) {
  const k = S.big ? 1.7 : 1;
  const dash = d.dash.map((n) => +(n * k).toFixed(1));
  d.period = dash.reduce((s, n) => s + n, 0);
  d.trail.forEach((l) => { l.setStyle({ weight: 3.5 * k, dashArray: dash.join(" ") }); l._dashOff = null; });
  d.halo.forEach((l) => l.setStyle({ weight: 7 * k }));
}
const TRAIL_FADE = 0.15;  // the fade covers this fraction of the journey (smaller = fades sooner)

// Pixel distance of each point from the start of the journey, at the current zoom: used to
// restart each piece's dash pattern at the right offset (otherwise the dashes "crawl").
function pxLengths(d) {
  const z = map.getZoom();
  if (d._pxZ === z) return d._px;
  const px = new Float64Array(d.ll.length);
  let prev = map.project(d.ll[0], z);
  for (let i = 1; i < d.ll.length; i++) {
    const q = map.project(d.ll[i], z);
    px[i] = px[i - 1] + prev.distanceTo(q);
    prev = q;
  }
  d._pxZ = z;
  return (d._px = px);
}
function drawTrail(d, pos, now) {
  if (pos.before) {
    d.trail.forEach((l) => l.setLatLngs([]));
    d.halo.forEach((l) => l.setLatLngs([]));
    return;
  }
  const window = Math.max(DAY, (S.t1 - S.t0) * TRAIL_FADE); // duration of the "fade"
  const px = pxLengths(d);
  const step = window / (TRAIL_PIECES - 1);
  const p = d.pts;
  const cur = [pos.lat, pos.lon];
  // index of the first point with time >= c (binary search between 0 and pos.i+1)
  const idx = (c) => {
    let lo = 0, hi = pos.i + 1;
    while (lo < hi) {
      const m = (lo + hi) >> 1;
      if (p[m][0] < c) lo = m + 1; else hi = m;
    }
    return lo;
  };
  let end = pos.i + 1; // the most recent piece reaches the current position
  for (let k = 0; k < TRAIL_PIECES; k++) {
    const start = k === TRAIL_PIECES - 1 ? 0 : Math.max(0, idx(now - (k + 1) * step) - 1);
    const pts = d.ll.slice(start, end);
    if (k === 0) pts.push(cur); // pieces touch: each one ends at the first point of the more recent piece
    const seg = pts.length > 1 ? pts : [];
    d.trail[k].setLatLngs(seg);
    const off = (px[start] % d.period).toFixed(1);
    if (d.trail[k]._dashOff !== off) {
      d.trail[k].setStyle({ dashOffset: off });
      d.trail[k]._dashOff = off;
    }
    d.halo[k].setLatLngs(seg);
    end = Math.max(start + 1, 1);
    if (start === 0) {
      for (let r = k + 1; r < TRAIL_PIECES; r++) { d.trail[r].setLatLngs([]); d.halo[r].setLatLngs([]); }
      break;
    }
  }
}

// moves the initial to the middle of the path traveled so far; hidden while it would end up under the photo or the flag
function placeLetter(d, pos) {
  const el = d.letter.getElement();
  if (!el) return;
  let lo = 0, hi = pos.i;
  while (lo < hi) { const m = (lo + hi) >> 1; if (d.cum[m] < pos.km / 2) lo = m + 1; else hi = m; }
  const at = d.ll[lo];
  const p = map.latLngToContainerPoint(at);
  const free = !pos.before && [[pos.lat, pos.lon], d.ll[0]].every((q) => p.distanceTo(map.latLngToContainerPoint(q)) > (S.big ? 60 : 48));
  el.style.visibility = free ? "" : "hidden";
  if (free) d.letter.setLatLng(at);
}

function render(forceIcons = false, skipFollow = false) {
  const t = S.t;
  const vis = visibleInds();
  const small = vis.length > 1;
  let focus = null;
  for (const d of vis) {
    const pos = posAt(d, timeOf(d, t));
    // gray = not started yet, or journey over (live animals stay colored: it's the last known position)
    const inactive = small && !!(pos.before || (pos.after && !S.animal.live));
    if (forceIcons || d._small !== small || d._inactive !== inactive) {
      d.marker.setIcon(pinIcon(d, small, inactive));
      d._small = small;
      d._inactive = inactive;
    }
    d.marker.setLatLng([pos.lat, pos.lon]);
    drawTrail(d, pos, timeOf(d, t));
    d.pos = pos;
    if (small) placeLetter(d, pos);
    if (!focus) focus = d;
  }
  declutter(vis);

  if (S.follow && focus && !skipFollow && !userZooming) followTarget(vis, focus);
  updatePanel();
}

// Following: one individual stays centered; in "Tutti" (all) the group's center is followed (not in race mode)
function followTarget(vis, focus) {
  let ll;
  if (S.sel !== -1) ll = L.latLng(focus.pos.lat, focus.pos.lon);
  else {
    if (S.rel || !S.playing) return;
    const ps = vis.filter((d) => d.pos && !d.pos.before);
    if (!ps.length) return;
    ll = L.latLng(ps.reduce((s, d) => s + d.pos.lat, 0) / ps.length, ps.reduce((s, d) => s + d.pos.lon, 0) / ps.length);
  }
  if (S.playing) return centerOn(ll); // during playback: every frame, so the motion is smooth
  // when paused (⏮ ⏭, time bar): only pans if the animal is about to leave the free area
  const f = freeRect();
  const p = map.latLngToContainerPoint(ll);
  const mx = 40, my = 40; // only if it is really about to leave the visible area
  if (p.x < f.x0 + mx || p.x > f.x1 - mx || p.y < f.y0 + my || p.y > f.y1 - my) centerOn(ll, map.getZoom(), !reduceMotion);
}

// Name of the place where the animal is (asked to the server, which uses OpenStreetMap). During playback
// at most one place is requested at a time, and only once the animal has moved a few km.
const placeCache = new Map();
let placePending = null, lastPlace = null, placeAsked = null;
function placeText(pos) {
  const key = `${pos.lat.toFixed(1)},${pos.lon.toFixed(1)}`; // ~10 km
  const hit = placeCache.get(key);
  if (hit !== undefined) return (lastPlace = hit);
  if (!placePending) {
    placePending = key;
    placeAsked = fetch(`${API}api/place?lat=${pos.lat.toFixed(3)}&lon=${pos.lon.toFixed(3)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((p) => {
        let txt = null;
        if (p?.sea) txt = "🌊 In mare aperto";
        else if (p?.near) txt = "🌊 Vicino a " + [p.near, p.country].filter(Boolean).join(", ");
        else if (p?.city || p?.country) txt = "📍 " + [p.city, p.region, p.country].filter(Boolean).filter((v, i, arr) => arr.indexOf(v) === i).join(", ");
        placeCache.set(key, txt);
      })
      .catch(() => placeCache.set(key, null))
      .finally(() => {
        placePending = null;
        if (!S.playing && S.animal) updatePanel(); // when paused, update the text right away
      });
  }
  return lastPlace; // meanwhile keep the previous place
}

function updatePanel() {
  const t = S.t;
  const a = S.animal;
  const vis = visibleInds();
  const date = new Date(t * 1000);
  const totDays = Math.max(1, Math.ceil((S.t1 - S.t0) / DAY));
  const dayN = Math.min(totDays, Math.floor((t - S.t0) / DAY) + 1); // t = t1 on an exact day boundary would give totDays + 1

  let big = fmtDate.format(date);
  let small = `Giorno ${fmtNum.format(dayN)} di ${fmtNum.format(totDays)}`;
  if (S.rel) {
    big = `Giorno ${fmtNum.format(Math.min(dayN, totDays))} del viaggio`;
    small = "🏁 Gara! Partono tutti insieme (in anni diversi)";
  } else if (a.live) {
    if (S.t >= S.t1 - 60) {
      big = whenText(date, true); // short month, so it stays on one line on phones; the last position always shows its time too, even if it is a few days old
      small = `📡 Ultima posizione ricevuta · controllato alle ${fmtTime.format(new Date(S.updated || Date.now()))}`;
    }
  }
  // instead of the small line: where the animal is (city, region, country)
  if (vis.length === 1 && vis[0].pos && !vis[0].pos.before) small = placeText(vis[0].pos) ?? small;
  else if (vis.length > 1 && a.live) small = "📍 Tocca un animale per sapere dove si trova";
  $("#date-big").textContent = "📅 " + big;
  $("#date-small").textContent = small;

  // stats
  let kmTot = 0, kmDay = 0;
  for (const d of vis) {
    const pos = d.pos || posAt(d, timeOf(d, t));
    const prev = posAt(d, timeOf(d, t) - DAY);
    kmTot += pos.km;
    kmDay += Math.max(0, pos.km - prev.km);
  }
  $("#s-km").textContent = `${fmtNum.format(kmTot)} km`;
  $("#s-km-label").textContent = vis.length > 1 ? `${a.move} tutti insieme` : a.move;
  $("#s-days").textContent = fmtNum.format(Math.min(dayN, totDays));
  $("#s-today").textContent = `${kmDay < 10 ? fmtNum1.format(kmDay) : fmtNum.format(kmDay)} km`;

  // timeline
  const span = S.t1 - S.t0 || 1;
  const v = Math.round(((t - S.t0) / span) * 1000);
  const tl = $("#timeline");
  if (document.activeElement !== tl || !tl.matches(":active")) tl.value = v;
  tl.style.setProperty("--p", `${v / 10}%`);
  tl.setAttribute("aria-valuetext", `${big}, giorno ${dayN}`);
}

// popup that opens when tapping the animal: real photo + who it is
function popupHtml(d) {
  const a = lookOf(S.animal, d);
  const pos = d.pos || posAt(d, timeOf(d));
  const from = fmtDate.format(new Date(d.start * 1000));
  const to = fmtDate.format(new Date(d.end * 1000));
  return `<div class="pop" style="--c:${d.color}">
    ${a.photo ? `<img class="pop-photo" style="object-position:${esc(photoFocus(a))}" src="${esc(a.photo)}" alt="Foto di ${esc(a.name)}">` : ""}
    <div class="pop-body">
      <p class="pop-name">${esc(d.name)}${sexMark(d)}</p>
      <p class="pop-kind">${esc(a.name)} · collare ${esc(d.tag)}</p>
      ${d.official ? `<p class="pop-line">🏷️ Nome dato dagli scienziati</p>` : ""}
      <p class="pop-line">📏 ${fmtNum.format(pos.km)} km ${esc(a.move)} finora</p>
      <p class="pop-line">🗓️ Seguito dal ${from}<br>al ${to}</p>
    </div></div>`;
}

// =================== TRIVIA ===================
// One screen of fun facts per kind of animal (trivia.js). It adds a history entry, so the phone's "back" closes it.
const triviaDlg = $("#trivia");
async function openTrivia(id) {
  const a = animals.find((x) => x.id === id);
  let t = a && triviaOf(a);
  if (t && !TRIVIA[kindOf(a)]) { // species of the big archive: their facts are in a separate file
    const more = await import("./trivia-archive.js").then((m) => m.TRIVIA_ARCHIVE[kindOf(a)], () => null); // offline: just the short fact
    if (more) t = { ...more, facts: [...t.facts, ...more.facts] };
  }
  if (!t || triviaDlg.open) return;
  const look = await import("./looks.js").then((m) => m.LOOKS[kindOf(a)], () => null);
  if (triviaDlg.open) return; // tapped twice
  if (look) t = { ...t, facts: [["🎨", "Com'è fatto", look], ...t.facts] };
  stop();
  stopVoice();
  triviaDlg.style.setProperty("--c", a.color);
  $("#trivia-title").textContent = t.name || a.name;
  const img = $("#trivia-photo");
  img.hidden = !a.photo;
  if (a.photo) { img.src = a.photo; img.style.objectPosition = photoFocus(a); }
  $("#trivia-id").hidden = !t.id.length;
  $("#trivia-id").innerHTML = t.id.map(([ico, label, val]) => `<div><dt><span aria-hidden="true">${ico}</span> ${esc(label)}</dt><dd>${esc(val)}</dd></div>`).join("");
  $("#trivia-list").innerHTML = t.facts.map(([ico, title, text]) => `<li><span class="trivia-ico" aria-hidden="true">${ico === "🇮🇹" ? '<span class="flag-it"></span>' : ico}</span><div><h3>${esc(title)}</h3><p>${esc(text)}</p></div></li>`).join("");
  $("#trivia-source").hidden = !t.source; // optional: [name, page] some of the facts come from
  $("#trivia-source").innerHTML = t.source ? `Con dati di: <a href="${esc(t.source[1])}" target="_blank" rel="noopener">${esc(t.source[0])}</a>` : "";
  setupSound(kindOf(a));
  setTell(false);
  reading = [`${t.name || a.name}.`, ...t.id.map(([, label, val]) => `${label}: ${val}.`), ...t.facts.map(([, title, text]) => `${title}. ${text}`)];
  readUi(false);
  history.pushState({ ...history.state, trivia: true }, "");
  triviaDlg.showModal();
  triviaDlg.scrollTop = 0;
}
// The animal's voice (sounds.js, made by scripts/sounds.mjs). Animals without a free recording have no player.
const audio = $("#sound-audio");
function setupSound(id) {
  const s = SOUNDS[id];
  $("#sound").hidden = !s;
  audio.pause();
  if (!s) return;
  audio.src = `audio/${s.file}?v=${s.v}`;
  $("#sound-note").textContent = s.note || "";
  const by = esc(s.author || "");
  $("#sound-credit").innerHTML = by ? `Registrazione: ${s.page ? `<a href="${esc(s.page)}" target="_blank" rel="noopener">${by}</a>` : by}${s.license ? ` · ${esc(s.license)}` : ""}${s.asIs ? "" : ", accorciata"}` : "";
  soundUi();
}
function soundUi() {
  const on = !audio.paused && !audio.ended;
  $("#sound-ico").textContent = on ? "⏸\uFE0E" : "▶\uFE0E";
  $("#sound-label").textContent = on ? "Ferma" : "Ascolta il verso";
  $("#sound-btn").style.setProperty("--p", `${audio.duration ? (audio.currentTime / audio.duration) * 100 : 0}%`);
}
$("#sound-btn").addEventListener("click", () => {
  if (!audio.paused) return audio.pause();
  if (audio.ended) audio.currentTime = 0;
  audio.play().catch((e) => {
    if (e.name === "AbortError") return; // closed before it started
    console.warn("Sound failed:", e.message);
    $("#sound-label").textContent = "Non riesco a farlo sentire 😕";
  });
});
// 🗣️ "Leggi ad alta voce": identity card and facts, with the voice of the device; the fact being read is highlighted
let reading = [];
$("#read-btn").hidden = !canSpeak;
function readUi(on, i = -1) {
  $("#read-ico").textContent = on ? "⏹" : "🗣️";
  $("#read-label").textContent = on ? "Ferma la lettura" : "Leggi ad alta voce";
  const items = [...$("#trivia-list").children];
  const cur = items[i - (reading.length - items.length)];
  items.forEach((li) => li.classList.toggle("reading", on && li === cur));
  if (on) cur?.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
}
$("#read-btn").addEventListener("click", () => {
  if (speaking) { hush(); return readUi(false); }
  warnVoice();
  audio.pause();
  speak(reading, { onPart: (i) => readUi(true, i), onEnd: () => readUi(false) });
});
audio.addEventListener("play", () => { if (speaking) { hush(); readUi(false); } }); // one voice at a time
for (const ev of ["play", "pause", "ended", "timeupdate"]) audio.addEventListener(ev, soundUi);
triviaDlg.addEventListener("close", () => { audio.pause(); hush(); readUi(false); });

function closeTrivia() {
  if (history.state?.trivia) history.back(); // popstate closes the dialog
  else triviaDlg.close();
}
window.addEventListener("popstate", () => { if (triviaDlg.open) triviaDlg.close(); });
triviaDlg.addEventListener("cancel", (e) => { e.preventDefault(); closeTrivia(); }); // Esc
triviaDlg.addEventListener("click", (e) => { if (e.target === triviaDlg) closeTrivia(); }); // tap outside
$("#trivia-close").addEventListener("click", closeTrivia);
$("#btn-trivia").addEventListener("click", () => S.animal && openTrivia(S.animal.id));

// =================== PLAYBACK ===================
let rafId = 0, lastTs = 0;
function play() {
  if (S.t >= S.t1) S.t = S.t0;
  S.playing = true;
  milestone(true);
  $("#btn-play").textContent = "⏸\uFE0E";
  $("#btn-play").setAttribute("aria-label", "Metti in pausa");
  lastTs = performance.now();
  rafId = requestAnimationFrame(tick);
}
function stop() {
  S.playing = false;
  cancelAnimationFrame(rafId);
  $("#btn-play").textContent = "▶\uFE0E";
  $("#btn-play").setAttribute("aria-label", "Fai partire il viaggio");
}
function tick(ts) {
  const dt = Math.min(0.1, (ts - lastTs) / 1000);
  lastTs = ts;
  S.t = Math.min(S.t1, S.t + dt * S.speed * DAY);
  render();
  if (S.t >= S.t1) {
    stop();
    const vis = visibleInds();
    const who = vis.length > 1 ? "Tutti insieme hanno" : `${vis[0].name} ha`;
    const tot = vis.reduce((s, d) => s + d.cum[d.cum.length - 1], 0);
    toast(`🎉 Fine del viaggio! ${who} ${S.animal.move} ${fmtNum.format(tot)} km`, true);
    return;
  }
  milestone();
  rafId = requestAnimationFrame(tick);
}
function step(days) {
  stop();
  S.t = Math.min(S.t1, Math.max(S.t0, S.t + days * DAY));
  render();
  tellSoon();
}

// =================== THE JOURNEY IN WORDS ===================
// The map says nothing to a child who can't see it: here the same things become a sentence. With 🗣️ on it is spoken by the
// device, otherwise it goes to the screen reader (#news). Never continuously: after a step, and now and then during playback.
const WINDS = ["nord", "nord est", "est", "sud est", "sud", "sud ovest", "ovest", "nord ovest"];
function heading(from, to) {
  const r = Math.PI / 180;
  const y = Math.sin((to.lon - from.lon) * r) * Math.cos(to.lat * r);
  const x = Math.cos(from.lat * r) * Math.sin(to.lat * r) - Math.sin(from.lat * r) * Math.cos(to.lat * r) * Math.cos((to.lon - from.lon) * r);
  return WINDS[Math.round(((Math.atan2(y, x) / r + 360) % 360) / 45) % 8];
}
const kmWords = (n) => (n < 1 ? "meno di 1 km" : `${fmtNum.format(n)} km`);
function whereWords(pos) {
  const p = pos && !pos.before && placeText(pos);
  if (!p) return "";
  if (p.startsWith("🌊")) return p.includes("Vicino") ? `Si trova in mare, ${p.slice(3).replace("Vicino", "vicino")}.` : "Si trova in mare aperto.";
  return `Si trova vicino a ${p.slice(3)}.`;
}
function journeyWords(short = false) {
  const a = S.animal, vis = visibleInds();
  const day = S.rel ? $("#date-big").textContent : fmtDate.format(new Date(S.t * 1000));
  const total = vis.reduce((s, d) => s + (d.pos || posAt(d, timeOf(d))).km, 0);
  if (vis.length > 1) {
    const names = vis.map((d) => d.name).join(", ");
    return [`${day}.`, ...(short ? [] : [`${a.name}: qui ci sono ${vis.length} animali. ${names}.`]), `Insieme hanno ${a.move} ${kmWords(total)}.`, ...(short ? [] : ["Scegli un nome per sapere dove si trova."])];
  }
  const d = vis[0], now = timeOf(d), pos = posAt(d, now), prev = posAt(d, now - DAY);
  if (pos.before) return [`${day}.`, `${d.name} non è ancora partito.`.replace("partito", d.sex === "f" ? "partita" : "partito")];
  if (now - d.pts[0][0] < DAY / 2) return [`${short ? "" : `${d.name}, ${a.name}. `}${day}.`, "Il viaggio comincia qui.", whereWords(pos)].filter(Boolean);
  const dayKm = pos.km - prev.km;
  const straight = km(prev.lat, prev.lon, pos.lat, pos.lon);
  const moved = dayKm < 0.5 ? "Nell'ultimo giorno è rimasto quasi fermo.".replace("rimasto quasi fermo", d.sex === "f" ? "rimasta quasi ferma" : "rimasto quasi fermo")
    : `Nell'ultimo giorno ha ${a.move} ${kmWords(dayKm)}${straight > 1 ? `, verso ${heading(prev, pos)}` : ""}.`;
  return [`${short ? "" : `${d.name}, ${a.name}. `}${day}.`, whereWords(pos), moved, ...(short ? [] : [`Dall'inizio del viaggio ha ${a.move} ${kmWords(pos.km)}.`])].filter(Boolean);
}
function say(parts) {
  if (S.tell) speak(parts);
  else $("#news").textContent = parts.join(" ").replace(/[📅📍🌊🏁🎉]\s*/gu, "");
}
let tellTimer = 0;
// after a step: waits for the last tap, and for the name of the place if it is still on its way
function tellSoon(short = true) {
  clearTimeout(tellTimer);
  tellTimer = setTimeout(async () => {
    const a = S.animal;
    if (!a || S.playing) return;
    const vis = visibleInds();
    if (vis.length === 1) {
      whereWords(vis[0].pos);
      if (placePending) await Promise.race([placeAsked, new Promise((r) => setTimeout(r, 2500))]);
    }
    if (S.animal === a && !S.playing && !triviaDlg.open) say(journeyWords(short));
  }, 500);
}
// during playback: at every fifth of the journey, but never more than once every 12 seconds and never over another sentence
let toldAt = 0, toldPart = 0;
function milestone(reset = false) {
  const part = Math.floor(((S.t - S.t0) / (S.t1 - S.t0 || 1)) * 5);
  if (reset) { toldPart = part; toldAt = performance.now(); return; }
  if (part === toldPart || performance.now() - toldAt < 12e3 || (S.tell && speaking)) return;
  toldPart = part;
  toldAt = performance.now();
  say(journeyWords(true));
}
// Only a warning, once: the list of voices can be incomplete, so the reading is tried anyway
let voiceWarned = false;
function warnVoice() {
  if (voiceWarned || !noItalian()) return;
  voiceWarned = true;
  alert("Non trovo la voce italiana su questo dispositivo: provo lo stesso. Se non si sente o parla in un'altra lingua, un adulto può aggiungerla dalle impostazioni, alla voce \"sintesi vocale\".");
}
function setTell(on) {
  if (S.tell && !on) hush();
  clearTimeout(tellTimer);
  S.tell = on;
  $("#btn-tell").setAttribute("aria-pressed", String(on));
}
$("#btn-tell").hidden = !canSpeak;
$("#btn-tell").addEventListener("click", () => {
  if (S.tell) return setTell(false);
  warnVoice();
  setTell(true);
  if (S.inds.length) say(journeyWords(S.playing)); // right now: on iPhone the voice must start during the tap
});

// =================== LARGE TEXT ===================
function setBig(on) {
  S.big = on;
  document.documentElement.classList.toggle("big", on);
  document.querySelectorAll(".btn-big").forEach((b) => b.setAttribute("aria-pressed", String(on)));
  S.inds.forEach(trailLook);
  if (S.animal && S.inds.length) render(true);
}
document.querySelectorAll(".btn-big").forEach((b) => b.addEventListener("click", () => {
  setBig(!S.big);
  try { localStorage.setItem("big", S.big ? "1" : ""); } catch { /* private browsing: it lasts until the page is closed */ }
}));
try { if (localStorage.getItem("big")) setBig(true); } catch { /* as above */ }
function setFollow(on, silent) {
  S.follow = on;
  $("#btn-follow").setAttribute("aria-pressed", String(on));
  if (on && !silent) render();
}

let toastTimer;
function toast(msg, withVoice = false) {
  const el = $("#toast");
  if (withVoice) say([msg]);
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el.hidden = true), 4500);
}

function km(lat1, lon1, lat2, lon2) {
  const r = Math.PI / 180;
  const a = Math.sin(((lat2 - lat1) * r) / 2) ** 2 + Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(((lon2 - lon1) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(a));
}

// =================== EVENTS ===================
$("#btn-play").addEventListener("click", () => {
  if (!S.playing) return play();
  stop();
  tellSoon();
});
$("#btn-prev").addEventListener("click", () => step(-1));
$("#btn-next").addEventListener("click", () => step(1));
$("#timeline").addEventListener("change", () => tellSoon());
$("#timeline").addEventListener("input", (e) => {
  stop();
  S.t = S.t0 + ((S.t1 - S.t0) * +e.target.value) / 1000;
  render();
});
$("#btn-follow").addEventListener("click", () => setFollow(!S.follow));
$("#btn-layer").addEventListener("click", () => setBase(baseIdx + 1));
$("#btn-back").addEventListener("click", () => {
  if (history.state?.fromHome) history.back();
  else location.hash = "";
});
function setSheet(open) {
  $("#sheet").classList.toggle("collapsed", !open);
  $("#sheet-handle").setAttribute("aria-expanded", String(open));
  setTimeout(() => map?.invalidateSize({ pan: false }), 320);
}
let sheetDragged = false;
$("#sheet-handle").addEventListener("click", () => {
  if (sheetDragged) return (sheetDragged = false);
  setSheet($("#sheet").classList.contains("collapsed"));
});
// Bottom sheet: drag it up/down with the finger (or mouse) from the top strip; a tap still opens/closes it
(function sheetDrag() {
  const sheet = $("#sheet");
  let drag = null;
  const ty = () => new DOMMatrixReadOnly(getComputedStyle(sheet).transform).m42;
  // the whole top strip (handle, chips row, date) grabs the panel; buttons and the timeline do not
  const grab = (e) => e.target.closest("#sheet-grip, .when") && !e.target.closest(".live-badge, input");
  sheet.addEventListener("pointerdown", (e) => {
    if (!grab(e)) return;
    if (getComputedStyle($("#sheet-handle")).display === "none") return; // side panel: nothing to drag
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const collapsed = sheet.classList.contains("collapsed");
    sheet.style.transition = "none";
    sheet.classList.add("collapsed");
    const closedY = ty();
    sheet.classList.toggle("collapsed", collapsed);
    drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, from: collapsed ? closedY : 0, closedY, moved: false, last: e.clientY, lastT: e.timeStamp, v: 0 };
  });
  sheet.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dy = e.clientY - drag.y0;
    if (!drag.moved) {
      const dx = e.clientX - drag.x0;
      if (Math.abs(dy) < 6 && Math.abs(dx) < 6) return;
      if (Math.abs(dx) > Math.abs(dy)) { end(e, true); return; } // sideways: it is scrolling the chips
      drag.moved = true;
      sheet.setPointerCapture(e.pointerId);
      sheet.classList.remove("collapsed"); // full height while dragging
    }
    const y = Math.min(drag.closedY, Math.max(0, drag.from + dy));
    sheet.style.transform = `translateY(${y}px)`;
    const dt = e.timeStamp - drag.lastT;
    if (dt > 0) drag.v = (e.clientY - drag.last) / dt;
    drag.last = e.clientY;
    drag.lastT = e.timeStamp;
    e.preventDefault();
  });
  // after a real drag, swallow the click that follows (on the handle, a chip or the date)
  const eatClick = (c) => { c.stopPropagation(); c.preventDefault(); };
  function end(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    sheet.style.transition = "";
    sheet.style.transform = "";
    if (!d.moved) { sheet.classList.toggle("collapsed", d.from > 0); return; }
    sheetDragged = true;
    setTimeout(() => (sheetDragged = false), 50);
    window.addEventListener("click", eatClick, true);
    setTimeout(() => window.removeEventListener("click", eatClick, true), 50);
    const y = Math.min(d.closedY, Math.max(0, d.from + (e.clientY - d.y0)));
    // a quick flick decides, otherwise the nearest position
    const open = Math.abs(d.v) > 0.4 ? d.v < 0 : y < d.closedY / 2;
    setSheet(open);
  };
  sheet.addEventListener("pointerup", end);
  sheet.addEventListener("pointercancel", end);
})();
// keyboard: arrow up/down on the handle opens/closes the panel
$("#sheet-handle").addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); e.stopPropagation(); setSheet(e.key === "ArrowUp"); }
});
// arrows on the names: the previous or next one, as in any group of radio buttons
$("#who").addEventListener("keydown", (e) => {
  const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  if (!move) return;
  e.preventDefault();
  const chips = [...$("#who").children];
  const next = chips[(chips.indexOf(e.target.closest(".chip")) + move + chips.length) % chips.length];
  next?.focus();
  next?.click();
});
document.addEventListener("keydown", (e) => {
  if ($("#tracker").hidden || triviaDlg.open || e.target.closest("input, textarea")) return;
  if (e.key === " " && !e.target.closest("button")) { e.preventDefault(); S.playing ? stop() : play(); }
  else if (e.key === "ArrowRight" && !e.target.closest("button")) step(1);
  else if (e.key === "ArrowLeft" && !e.target.closest("button")) step(-1);
  else if (e.key === "Escape") $("#btn-back").click();
});
// the photo popup must not end up under the panel
function sheetCover() {
  const r = $("#sheet").getBoundingClientRect();
  const side = r.width < innerWidth * 0.7 && r.left > innerWidth * 0.3;
  return side ? [innerWidth - r.left + 20, 20] : [20, Math.max(0, innerHeight - r.top) + 20];
}
function onPopupOpen(e) {
  e.popup.options.autoPanPaddingBottomRight = sheetCover();
  e.popup._adjustPan?.();
}

// tablet/phone rotation: re-center the path (only when the orientation changes,
// not when the browser bar appears/disappears)
let rotTimer, wasLandscape = innerWidth > innerHeight;
window.addEventListener("resize", () => {
  clearTimeout(rotTimer);
  rotTimer = setTimeout(() => {
    if (!map || $("#tracker").hidden || !S.inds.length) return;
    map.invalidateSize();
    const land = innerWidth > innerHeight;
    if (land !== wasLandscape) fitTo(visibleInds());
    wasLandscape = land;
  }, 300);
});
document.addEventListener("visibilitychange", () => { if (!document.hidden && S.animal?.live) refreshLive(S.animal); });

// =================== NAVIGATION ===================
function showHome() {
  stop();
  if (map) { map.stop(); if (map._animatingZoom) map._onZoomTransitionEnd?.(); }
  clearInterval(S.refreshTimer);
  S.animal = null;
  $("#tracker").hidden = true;
  $("#home").hidden = false;
  document.title = "Dove sono gli animali?";
  setTell(false);
  if (lastCard) { // drawn again meanwhile (data refresh)? Then look for the same one
    const same = lastCard.isConnected ? lastCard : [...document.querySelectorAll(".card")].find((c) => c.dataset.id === lastCard.dataset.id && c.dataset.tag === lastCard.dataset.tag);
    (same || $("#home-title")).focus({ preventScroll: true });
    lastCard = null;
  }
  applyUpdate();
}
function route() {
  const id = location.hash.replace(/^#\/?/, "").split("@")[0];
  if (id) openAnimal(id); else showHome();
}
window.addEventListener("hashchange", (e) => {
  if (location.hash && !new URL(e.oldURL).hash) history.replaceState({ fromHome: true }, "");
  route();
});

// =================== VERSION ===================
// Filled in at every release (see config.js). Nothing is shown if the numbers are missing.
{
  const date = new Date(self.APP_DATE);
  if (!isNaN(date)) {
    $("#app-version").textContent = `Versione ${self.APP_NUMBER} · aggiornata il ${fmtDate.format(date)} alle ${fmtTime.format(date)}`;
    $("#app-version").hidden = false;
  }
}

// =================== AUTOMATIC UPDATES ===================
// An installed app can stay open for days: every time it comes back on screen (and every 15 minutes) we look for a
// new release. The service worker (sw.js) downloads it and tells us; the page then reloads by itself, but never
// while a journey or the trivia is on screen: it waits for the home page or for the app to go in the background.
let updateReady = false;
function applyUpdate() {
  if (!updateReady || !(document.hidden || ($("#tracker").hidden && !triviaDlg.open))) return;
  updateReady = false;
  location.reload();
}
if ("serviceWorker" in navigator && isSecureContext) {
  const sw = navigator.serviceWorker;
  sw.addEventListener("message", (e) => {
    if (!e.data?.version || e.data.version === self.APP_VERSION) return; // this page is already the new one
    updateReady = true;
    applyUpdate();
  });
  sw.startMessages();
  sw.register("sw.js", { updateViaCache: "none" }).then((reg) => {
    const check = () => { if (!document.hidden) reg.update().catch(() => {}); }; // fails offline: next time
    document.addEventListener("visibilitychange", check);
    setInterval(check, 15 * 60e3);
  }).catch(() => {});
  document.addEventListener("visibilitychange", applyUpdate);
  triviaDlg.addEventListener("close", applyUpdate);
}

await loadHome();
route();

