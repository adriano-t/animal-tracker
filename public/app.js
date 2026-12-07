/* global L */
// Dove sono gli animali? — app principale

const $ = (s) => document.querySelector(s);
const COLORS = ["#ff5d5d", "#2f9bff", "#2fbf71", "#f7b500", "#a855f7", "#ff8a1f", "#14b8a6", "#ec4899"];
const DAY = 86400;
const fmtDate = new Intl.DateTimeFormat("it-IT", { day: "numeric", month: "long", year: "numeric" });
const fmtTime = new Intl.DateTimeFormat("it-IT", { hour: "2-digit", minute: "2-digit" });
const fmtNum = new Intl.NumberFormat("it-IT", { maximumFractionDigits: 0 });
const fmtNum1 = new Intl.NumberFormat("it-IT", { maximumFractionDigits: 1 });
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

let animals = [];
const S = {
  animal: null,
  inds: [],       // esemplari con dati e livelli della mappa
  sel: -1,        // -1 = tutti
  t: 0,
  t0: 0,
  t1: 0,
  playing: false,
  speed: 1,       // giorni al secondo (parte lenta: 🐢)
  follow: false,  // la mappa segue l'animale solo se si preme 🎯
  sat: false,
  refreshTimer: null,
};

// =================== HOME ===================
async function loadHome() {
  try {
    animals = await (await fetch("api/animals")).json();
  } catch {
    $("#home-loading").textContent = "Ops! Non riesco a contattare il server. È acceso? 🔌";
    return;
  }
  $("#home-loading").hidden = true;
  // dal più recente (a sinistra) al meno recente
  const byRecent = [...animals].sort((x, y) => (y.last || 0) - (x.last || 0));
  const live = byRecent.filter((a) => a.live);
  const past = byRecent.filter((a) => !a.live);
  $("#live-title").hidden = $("#live-sub").hidden = !live.length;
  $("#cards-live").innerHTML = live.map(card).join("");
  $("#cards-past").innerHTML = past.map(card).join("");
  document.querySelectorAll(".card").forEach((b) => b.addEventListener("click", () => (location.hash = "#/" + b.dataset.id)));
}

function years(a) {
  const y1 = new Date(a.first * 1000).getFullYear();
  const y2 = new Date(a.last * 1000).getFullYear();
  if (a.live) return "Aggiornato " + fmtDate.format(new Date(a.last * 1000));
  return y1 === y2 ? String(y2) : `${y1} – ${y2}`;
}

function card(a) {
  const photo = a.photo
    ? `<div class="card-photo" style="background-image:url('${esc(a.photo)}')"></div>`
    : `<div class="card-photo no-photo"></div>`;
  return `<li><button class="card" style="--c:${a.color}" data-id="${esc(a.id)}" ${a.ready ? "" : "disabled"}
      aria-label="${esc(a.name)}, ${esc(a.habitat)}${a.live ? ", in diretta" : ""}">
    ${photo}
    ${a.live ? `<span class="live-badge"><span class="live-dot"></span> LIVE</span>` : ""}
    <div class="card-body">
      <p class="card-name">${esc(a.name)}</p>
      <p class="card-habitat">📍 ${esc(a.habitat)}</p>
      ${a.last ? `<p class="card-years">📅 ${years(a)}</p>` : ""}
    </div>
    <span class="card-go" aria-hidden="true">➜</span>
  </button></li>`;
}

// =================== MAPPA ===================
let map, layerGroup;
// Mappe gratuite senza chiave. Il pulsante 🗺️ passa dall'una all'altra.
const BASES = [
  {
    label: "Satellite", icon: "🛰️",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    opts: { maxZoom: 18, maxNativeZoom: 17, attribution: "Immagini &copy; Esri, Maxar, Earthstar Geographics" },
    // nomi di città, mari e confini sopra la foto satellitare
    extra: {
      url: "https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
      opts: { maxZoom: 18, maxNativeZoom: 16, attribution: "Nomi &copy; Esri" },
    },
  },
  {
    label: "Atlante", icon: "🗺️",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}",
    // National Geographic ha dettagli solo fino al livello 12: più vicino passa da sola alla carta topografica Esri.
    // maxNativeZoom: oltre quel livello Esri in molte zone (es. Galápagos) non ha immagini, quindi si ingrandiscono le ultime vere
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
  // mentre l'utente zooma (rotellina, pizzico) l'inseguimento si mette in pausa per non "litigare" con lui
  map.on("zoomstart", () => (userZooming = true));
  map.on("zoomend", () => {
    userZooming = false;
    declutter();
  });
}

// ritaglio su misura (dal catalogo): centra il muso/corpo e ingrandisce attorno a quel punto
function cropStyle(a) {
  if (!a.crop) return "";
  // niente transform (con l'animazione del segnaposto Chrome la disegnerebbe sgranata):
  // la foto viene ingrandita e spostata in modo che il punto di fuoco resti fermo
  const [fx, fy] = String(a.crop.focus || "50% 50%").split(/\s+/).map((v) => parseFloat(v) || 50);
  const z = Math.max(1, +a.crop.zoom || 1);
  return `position:absolute;width:${z * 100}%;height:${z * 100}%;max-width:none;left:${-(z - 1) * fx}%;top:${-(z - 1) * fy}%;object-position:${fx}% ${fy}%`;
}

function pinIcon(ind, small, inactive) {
  const a = S.animal;
  // sulla mappa la foto dell'animale (se manca, l'illustrazione)
  const face = a.photo ? `<img src="${esc(a.photo)}" alt="" style="${cropStyle(a)}">` : a.icon ? `<img class="pin-art" src="${esc(a.icon)}" alt="">` : "";
  return L.divIcon({
    className: "",
    iconSize: small ? [52, 52] : [66, 66],
    iconAnchor: small ? [26, 26] : [33, 33],
    html: `<div class="pin-wrap ${small ? "small" : ""} ${inactive ? "inactive" : ""}" style="--c:${ind.color}">
      <div class="pin">${face}</div><span class="pin-name">${esc(ind.name)}</span></div>`,
  });
}

async function openAnimal(id) {
  const a = animals.find((x) => x.id === id);
  if (!a) return showHome();
  S.animal = a;
  S.follow = false; // ogni animale parte senza inseguimento
  $("#home").hidden = true;
  $("#tracker").hidden = false;
  document.title = `${a.name} – Dove sono gli animali?`;
  // sul telefono il pannello parte chiuso, così la mappa si vede bene
  const small = innerWidth < 600 && innerHeight > 520; // solo telefono in verticale
  $("#sheet").classList.toggle("collapsed", small);
  $("#sheet-handle").setAttribute("aria-expanded", String(!small));
  initMap();
  map.invalidateSize();
  $("#tracker").style.setProperty("--c", a.color);
  $(".topbar-title").style.setProperty("--c", a.color);
  $("#t-name").textContent = a.name;
  $("#t-habitat").textContent = `📍 ${a.habitat}`;
  $("#t-photo").src = a.photo || "icon.svg";
  $("#credit").innerHTML = `${esc(a.credit)}<br>Licenza: ${esc(a.license)}`;
  $("#photo-credit").innerHTML = a.photoCredit?.file
    ? `Foto: <a href="${esc(a.photoCredit.file)}" target="_blank" rel="noopener">Wikimedia Commons</a>`
    : "";
  $("#live-badge").hidden = !a.live;
  $("#who").innerHTML = "";
  $("#date-big").textContent = "Carico il viaggio…";
  $("#date-small").textContent = "";
  layerGroup.clearLayers();
  stop();
  try {
    const data = await (await fetch(`api/track/${id}`)).json();
    if (S.animal !== a) return; // nel frattempo l'utente ha cambiato animale
    if (!data.individuals?.length) throw new Error(data.error || "nessun dato");
    setupData(data, true);
    const at = parseFloat(location.hash.split("@")[1]); // es. #/zebra@0.5 = a metà viaggio
    if (at >= 0 && at <= 1) { S.t = S.t0 + (S.t1 - S.t0) * at; render(); }
  } catch (e) {
    $("#date-big").textContent = "Ops! 😕";
    $("#date-small").textContent = "Non riesco a caricare i dati: " + e.message;
  }
  clearInterval(S.refreshTimer);
  if (a.live) S.refreshTimer = setInterval(() => refreshLive(a), 10 * 60e3);
}

async function refreshLive(a) {
  if (S.animal !== a || document.hidden) return;
  try {
    const data = await (await fetch(`api/track/${a.id}`)).json();
    if (S.animal !== a || !data.individuals?.length) return;
    const atEnd = S.t >= S.t1 - 60;
    setupData(data, false, atEnd);
  } catch { /* riprova al prossimo giro */ }
}

function setupData(data, firstTime, keepAtEnd = true) {
  const a = S.animal;
  const prevTag = S.sel >= 0 ? S.inds[S.sel]?.tag : null;
  layerGroup.clearLayers();
  S.updated = data.updated;
  // esemplari dal più recente (a sinistra) al meno recente
  const sorted = [...data.individuals].sort((x, y) => y.end - x.end);
  S.inds = sorted.map((d, i) => {
    const pts = d.points;
    const cum = new Float64Array(pts.length);
    for (let k = 1; k < pts.length; k++) cum[k] = cum[k - 1] + km(pts[k - 1][1], pts[k - 1][2], pts[k][1], pts[k][2]);
    const color = COLORS[i % COLORS.length];
    const ll = pts.map((p) => [p[1], p[2]]);
    const ghost = L.polyline(ll, { color, weight: 4, opacity: 0.35, dashArray: "2 9", lineCap: "round" });
    const trail = L.polyline([], { color, weight: 6, opacity: 0.95, lineCap: "round", lineJoin: "round" });
    const halo = L.polyline([], { color: "#fff", weight: 11, opacity: 0.8, lineCap: "round", lineJoin: "round" });
    const startPin = L.marker(ll[0], { icon: L.divIcon({ className: "", html: '<div class="start-pin">🏁</div>', iconSize: [24, 24], iconAnchor: [4, 22] }), interactive: false, keyboard: false });
    const marker = L.marker(ll[0], { keyboard: false, title: d.name, riseOnHover: true, icon: pinIcon({ ...d, color }, true, false) });
    marker.bindPopup(() => popupHtml(S.inds[i]), { className: "animal-pop", maxWidth: 260, minWidth: 220, autoPanPaddingTopLeft: [20, 90] });
    marker.on("click", () => {
      if (S.sel === i) return; // il fumetto si apre da solo
      selectInd(i, { fit: false, keepTime: true }); // ridisegna i livelli (chiude il fumetto)...
      setTimeout(() => S.inds[i]?.marker.openPopup(), 0); // ...quindi lo riapriamo
    });
    return { ...d, color, pts, ll, cum, ghost, trail, halo, startPin, marker };
  });

  renderChips();
  // dopo un aggiornamento resta selezionato lo stesso esemplare (anche se l'ordine è cambiato)
  const sel = firstTime ? (S.inds.length === 1 ? 0 : -1) : S.inds.findIndex((d) => d.tag === prevTag);
  selectInd(sel, { fit: firstTime, keepTime: !firstTime, toEnd: firstTime ? a.live : keepAtEnd && a.live });
}

function renderChips() {
  const chips = [];
  if (S.inds.length > 1) {
    chips.push(`<button class="chip all" role="radio" data-i="-1" aria-checked="false"><span class="dot">★</span>Tutti</button>`);
  }
  S.inds.forEach((d, i) => {
    chips.push(`<button class="chip" role="radio" data-i="${i}" style="--c:${d.color}" aria-checked="false" title="Collare ${esc(d.tag)}">
      <span class="dot" aria-hidden="true">${esc(d.name[0])}</span>${esc(d.name)}</button>`);
  });
  $("#who").innerHTML = chips.join("");
  $("#who").querySelectorAll(".chip").forEach((c) => c.addEventListener("click", () => selectInd(+c.dataset.i)));
}

function visibleInds() {
  return S.sel === -1 ? S.inds : [S.inds[S.sel]];
}

function selectInd(i, opts = {}) {
  S.sel = i;
  const vis = visibleInds();
  layerGroup.clearLayers();
  vis.forEach((d) => {
    d.ghost.addTo(layerGroup);
    d.halo.addTo(layerGroup);
    d.trail.addTo(layerGroup);
    d.startPin.addTo(layerGroup);
    d.marker.addTo(layerGroup);
  });
  $("#who").querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-checked", String(+c.dataset.i === i)));
  const cur = $(`#who .chip[aria-checked="true"]`);
  cur?.scrollIntoView({ block: "nearest", inline: "center", behavior: reduceMotion ? "auto" : "smooth" });

  const prevT = S.t;
  // Modalità "gara": se gli esemplari sono stati seguiti in periodi diversi (es. anni diversi),
  // li facciamo partire tutti insieme dal giorno 1 invece di usare il calendario.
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

  if (opts.keepTime) S.t = opts.toEnd ? S.t1 : Math.min(Math.max(prevT, S.t0), S.t1);
  else S.t = opts.toEnd || S.animal.live ? S.t1 : S.t0;

  setFollow(S.follow, true); // l'inseguimento lo decide solo il pulsante 🎯 (spento all'inizio)
  if (opts.fit !== false && i === -1) fitTo(vis);
  render(true, opts.fit !== false && i !== -1);
  if (opts.fit !== false && i !== -1 && vis[0].pos) focusInd(vis[0]);
}

// Parte della mappa davvero visibile: esclude la barra in alto e il pannello (in basso o di lato)
function freeRect() {
  const m = map.getContainer().getBoundingClientRect();
  const r = $("#sheet").getBoundingClientRect();
  const side = r.width < innerWidth * 0.7 && r.left > innerWidth * 0.3;
  const f = { x0: 16, y0: 80, x1: m.width - 16, y1: m.height - 16 };
  if (side) f.x1 = Math.min(f.x1, r.left - m.left - 16);
  else if (r.top < m.bottom) f.y1 = Math.min(f.y1, r.top - m.top - 16);
  if (f.x1 - f.x0 < 80) f.x1 = m.width - 16; // pannello enorme: usa tutto lo schermo
  if (f.y1 - f.y0 < 80) f.y1 = m.height - 16;
  return f;
}

// Mette il punto al centro dell'area libera (non al centro dello schermo, che può stare sotto il pannello)
function centerOn(ll, zoom = map.getZoom(), animate = false) {
  const f = freeRect();
  const size = map.getSize();
  const off = L.point((f.x0 + f.x1) / 2 - size.x / 2, (f.y0 + f.y1) / 2 - size.y / 2);
  const c = map.unproject(map.project(ll, zoom).subtract(off), zoom);
  map.setView(c, zoom, animate ? { animate: true, duration: 0.6 } : { animate: false });
}

// Inquadra un percorso (bbox) dentro l'area libera, lasciando un piccolo margine
// (abbastanza da non tagliare segnaposto ed etichetta ai bordi)
const FIT_PAD = 50;
function fitBoundsFree(b) {
  if (!b.isValid()) return;
  const f = freeRect();
  const size = map.getSize();
  map.fitBounds(b, {
    paddingTopLeft: [f.x0 + FIT_PAD, f.y0 + FIT_PAD],
    paddingBottomRight: [size.x - f.x1 + FIT_PAD, size.y - f.y1 + FIT_PAD],
    maxZoom: 18, // anche percorsi minuscoli (le tartarughe si spostano di poche centinaia di metri)
    animate: !reduceMotion,
  });
}

// Toccando il nome di un esemplare: tutto il suo percorso nell'area libera
function focusInd(d) {
  fitBoundsFree(d.ghost.getBounds());
}

function fitTo(vis) {
  const b = L.latLngBounds([]);
  vis.forEach((d) => b.extend(d.ghost.getBounds()));
  fitBoundsFree(b);
}

// tempo "reale" di un esemplare (in modalità gara S.t conta i secondi dalla sua partenza)
const timeOf = (d, t = S.t) => (S.rel ? d.start + t : t);

// posizione (interpolata) di un esemplare al tempo t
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

// Se più animali sono quasi nello stesso punto (es. tartarughe nello stesso prato) i segnaposto
// si aprono a ventaglio attorno al punto vero, così si vedono tutti. La posizione reale non cambia.
function declutter(vis = visibleInds()) {
  if (!map) return;
  const items = vis
    .filter((d) => d.pos && d.marker.getElement())
    .map((d) => ({ d, p: map.latLngToContainerPoint([d.pos.lat, d.pos.lon]), dx: 0, dy: 0 }));
  const near = items.length > 1 ? 46 : 0; // distanza in pixel sotto cui due segnaposto si coprono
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

function render(forceIcons = false, skipFollow = false) {
  const t = S.t;
  const vis = visibleInds();
  const small = vis.length > 1;
  let focus = null;
  for (const d of vis) {
    const pos = posAt(d, timeOf(d, t));
    // grigio = non ancora partito, oppure viaggio finito (per gli animali in diretta resta colorato: è l'ultima posizione nota)
    const inactive = small && !!(pos.before || (pos.after && !S.animal.live));
    if (forceIcons || d._small !== small || d._inactive !== inactive) {
      d.marker.setIcon(pinIcon(d, small, inactive));
      d._small = small;
      d._inactive = inactive;
    }
    d.marker.setLatLng([pos.lat, pos.lon]);
    const trailPts = pos.before ? [] : d.ll.slice(0, pos.i + 1).concat([[pos.lat, pos.lon]]);
    d.trail.setLatLngs(trailPts);
    d.halo.setLatLngs(trailPts);
    d.pos = pos;
    if (!focus) focus = d;
  }
  declutter(vis);

  if (S.follow && focus && !skipFollow && !userZooming) followTarget(vis, focus);
  updatePanel();
}

// Inseguimento: un esemplare resta al centro; in "Tutti" si segue il centro del gruppo (non in modalità gara)
function followTarget(vis, focus) {
  let ll;
  if (S.sel !== -1) ll = L.latLng(focus.pos.lat, focus.pos.lon);
  else {
    if (S.rel || !S.playing) return;
    const ps = vis.filter((d) => d.pos && !d.pos.before);
    if (!ps.length) return;
    ll = L.latLng(ps.reduce((s, d) => s + d.pos.lat, 0) / ps.length, ps.reduce((s, d) => s + d.pos.lon, 0) / ps.length);
  }
  if (S.playing) return centerOn(ll); // durante il play: ogni fotogramma, così il movimento è fluido
  // da fermo (⏮ ⏭, barra del tempo): si sposta solo se l'animale sta per uscire dall'area libera
  const f = freeRect();
  const p = map.latLngToContainerPoint(ll);
  const mx = 40, my = 40; // solo se sta davvero per uscire dall'area visibile
  if (p.x < f.x0 + mx || p.x > f.x1 - mx || p.y < f.y0 + my || p.y > f.y1 - my) centerOn(ll, map.getZoom(), !reduceMotion);
}

function updatePanel() {
  const t = S.t;
  const a = S.animal;
  const vis = visibleInds();
  const date = new Date(t * 1000);
  const dayN = Math.floor((t - S.t0) / DAY) + 1;
  const totDays = Math.max(1, Math.ceil((S.t1 - S.t0) / DAY));

  let big = fmtDate.format(date);
  let small = `Giorno ${fmtNum.format(dayN)} di ${fmtNum.format(totDays)}`;
  if (S.rel) {
    big = `Giorno ${fmtNum.format(Math.min(dayN, totDays))} del viaggio`;
    small = "🏁 Gara! Partono tutti insieme (in anni diversi)";
  } else if (a.live) {
    const ago = (Date.now() / 1000 - t) / DAY;
    if (S.t >= S.t1 - 60) {
      big = ago < 1 ? `Oggi alle ${fmtTime.format(date)}` : ago < 2 ? `Ieri alle ${fmtTime.format(date)}` : big;
      small = `📡 Ultima posizione ricevuta · controllato alle ${fmtTime.format(new Date(S.updated || Date.now()))}`;
    }
  }
  $("#date-big").textContent = "📅 " + big;
  $("#date-small").textContent = small;

  // statistiche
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

  // linea del tempo
  const span = S.t1 - S.t0 || 1;
  const v = Math.round(((t - S.t0) / span) * 1000);
  const tl = $("#timeline");
  if (document.activeElement !== tl || !tl.matches(":active")) tl.value = v;
  tl.style.setProperty("--p", `${v / 10}%`);
  tl.setAttribute("aria-valuetext", `${big}, giorno ${dayN}`);
}

// fumetto che si apre toccando l'animale: foto vera + chi è
function popupHtml(d) {
  const a = S.animal;
  const pos = d.pos || posAt(d, timeOf(d));
  const from = fmtDate.format(new Date(d.start * 1000));
  const to = fmtDate.format(new Date(d.end * 1000));
  return `<div class="pop" style="--c:${d.color}">
    ${a.photo ? `<img class="pop-photo" src="${esc(a.photo)}" alt="Foto di ${esc(a.name)}">` : ""}
    <div class="pop-body">
      <p class="pop-name">${esc(d.name)}</p>
      <p class="pop-kind">${esc(a.name)} · collare ${esc(d.tag)}</p>
      <p class="pop-line">📏 ${fmtNum.format(pos.km)} km ${esc(a.move)} finora</p>
      <p class="pop-line">🗓️ Seguito dal ${from}<br>al ${to}</p>
    </div></div>`;
}

// =================== RIPRODUZIONE ===================
let rafId = 0, lastTs = 0;
function play() {
  if (S.t >= S.t1) S.t = S.t0;
  S.playing = true;
  $("#btn-play").textContent = "⏸";
  $("#btn-play").setAttribute("aria-label", "Metti in pausa");
  lastTs = performance.now();
  rafId = requestAnimationFrame(tick);
}
function stop() {
  S.playing = false;
  cancelAnimationFrame(rafId);
  $("#btn-play").textContent = "▶";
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
    toast(`🎉 Fine del viaggio! ${who} ${S.animal.move} ${fmtNum.format(tot)} km`);
    return;
  }
  rafId = requestAnimationFrame(tick);
}
function step(days) {
  stop();
  S.t = Math.min(S.t1, Math.max(S.t0, S.t + days * DAY));
  render();
}
function setFollow(on, silent) {
  S.follow = on;
  $("#btn-follow").setAttribute("aria-pressed", String(on));
  if (on && !silent) render();
}

let toastTimer;
function toast(msg) {
  const el = $("#toast");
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

// =================== EVENTI ===================
$("#btn-play").addEventListener("click", () => (S.playing ? stop() : play()));
$("#btn-prev").addEventListener("click", () => step(-1));
$("#btn-next").addEventListener("click", () => step(1));
$("#timeline").addEventListener("input", (e) => {
  stop();
  S.t = S.t0 + ((S.t1 - S.t0) * +e.target.value) / 1000;
  render();
});
document.querySelectorAll(".speed button").forEach((b) =>
  b.addEventListener("click", () => {
    S.speed = +b.dataset.speed;
    document.querySelectorAll(".speed button").forEach((x) => x.setAttribute("aria-checked", String(x === b)));
  }),
);
$("#btn-follow").addEventListener("click", () => setFollow(!S.follow));
$("#btn-layer").addEventListener("click", () => setBase(baseIdx + 1));
$("#btn-back").addEventListener("click", () => {
  if (history.state?.fromHome) history.back();
  else location.hash = "";
});
$("#sheet-handle").addEventListener("click", () => {
  const c = $("#sheet").classList.toggle("collapsed");
  $("#sheet-handle").setAttribute("aria-expanded", String(!c));
});
document.addEventListener("keydown", (e) => {
  if ($("#tracker").hidden || e.target.closest("input, textarea")) return;
  if (e.key === " " && !e.target.closest("button")) { e.preventDefault(); S.playing ? stop() : play(); }
  else if (e.key === "ArrowRight" && !e.target.closest("button")) step(1);
  else if (e.key === "ArrowLeft" && !e.target.closest("button")) step(-1);
  else if (e.key === "Escape") $("#btn-back").click();
});
// il fumetto con la foto non deve finire sotto il pannello
function sheetCover() {
  const r = $("#sheet").getBoundingClientRect();
  const side = r.width < innerWidth * 0.7 && r.left > innerWidth * 0.3;
  return side ? [innerWidth - r.left + 20, 20] : [20, Math.max(0, innerHeight - r.top) + 20];
}
function onPopupOpen(e) {
  e.popup.options.autoPanPaddingBottomRight = sheetCover();
  e.popup._adjustPan?.();
}

// rotazione del tablet/telefono: ricentra il percorso (solo se cambia l'orientamento,
// non quando la barra del browser appare/scompare)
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

// =================== NAVIGAZIONE ===================
function showHome() {
  stop();
  clearInterval(S.refreshTimer);
  S.animal = null;
  $("#tracker").hidden = true;
  $("#home").hidden = false;
  document.title = "Dove sono gli animali?";
}
function route() {
  const id = location.hash.replace(/^#\/?/, "").split("@")[0];
  if (id) openAnimal(id); else showHome();
}
window.addEventListener("hashchange", (e) => {
  if (location.hash && !new URL(e.oldURL).hash) history.replaceState({ fromHome: true }, "");
  route();
});

await loadHome();
route();

if ("serviceWorker" in navigator && isSecureContext) navigator.serviceWorker.register("sw.js").catch(() => {});
