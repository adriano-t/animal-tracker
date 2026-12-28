# 🐾 Dove sono gli animali?

A local app (computer, tablet and phone) for following, day by day on a map, the journeys of wild animals wearing GPS collars, using **only free and open data**. Designed to be very simple and suitable for kids too. The app's interface is in Italian.

## Quick start

All you need is **Node.js 20+**, with no other dependencies.

```bash
npm run data     # download and prepare data and photos (first time only, ~5 min, ~250 MB of cache)
npm start        # start the server
```

Then open **http://localhost:8080**.

### On phones and tablets
1. Phone/tablet and PC on the **same Wi-Fi network**.
2. On startup the server prints an address like `http://192.168.1.11:8080`: open it in the phone's browser.
3. The first time, Windows asks to allow Node.js through the firewall: choose **Private networks**.
4. To get an icon on the home screen: on iPhone/iPad, Safari → Share → *Add to Home Screen*; on Android, Chrome → ⋮ menu → *Add to Home screen*.

When several animals are at almost the same spot, the markers fan out so they are all visible. When you zoom in a lot, the Atlante (atlas) map switches by itself to the more detailed topographic map.

The layout adapts by itself: on phones the panel sits at the bottom (open and close it with the tab), on portrait tablets it becomes a two-column card, on landscape tablets and computers it sits on the side. It also works when rotating the screen.

## How to use it
- At the top of the home page, **In Italia adesso** (in Italy right now) shows the live individuals that are currently in Italy (it updates by itself). Tap one to open it already selected.
- Tap an animal.
- 💡 **Curiosità** (fun facts), on every card and on the map: an identity card and six short stories about that kind of animal, plus its **voice** when a free recording exists.
- **Tutti** (all) shows all individuals together, or tap one to follow it alone.
- Tap the animal on the map to see its **photo** and who it is.
- **♂ / ♀** next to a name means male or female. It only appears when the scientists recorded it (for Movebank studies it needs the account).
- ▶ starts the journey (one day per second); ⏮ ⏭ go forward or back one day; you can also drag the time bar.
- 🛰️ changes the map (Satellite, the default → Atlante → Strade (streets)); 🎯 makes the map follow the animal (off at start).
- If the individuals were tracked in different years, *Tutti* mode becomes a **race**: they all start from day 1.
- **Live or past, one individual at a time:** whoever has been silent for more than 30 days (`MAX_SILENCE` in `lib/split.mjs`) moves to **Grandi viaggi del passato**, and comes back if it transmits again. A species with both kinds has two cards, e.g. `#/poiana-codarossa` and `#/poiana-codarossa-passato`. The server keeps the journeys of the silent ones in `.cache/past/`: don't delete it, they are not downloaded again.
- To add live individuals to a dataset of the past (e.g. a new polar bear), add a `live: { type: "movebank", studyId, days, … }` source next to `source` in `animals.config.mjs`.
- **IN DIRETTA** (live) animals update by themselves: the server re-downloads the data every hour (even if nobody has the app open) and an open page refreshes every 10 minutes. While an update is waiting its turn, the last saved positions are shown. The server needs to be running.
- Keyboard: `space` play/pause, `←` `→` previous/next day, `Esc` goes back.

### For blind, low-vision and color-blind children
- 🗣️ next to the player tells the journey aloud (where the animal is, how far it went and in which direction); **Leggi ad alta voce** in the fun facts reads them, starting with what the animal looks like (`public/looks.js`). Both use the voice of the device (`public/speech.js`): no audio files. Without 🗣️ the same sentences go to the screen reader.
- **Aa** makes text, markers and trails larger, and is remembered. The high-contrast setting of the device is followed too.
- Each individual has its own color **and** its own line pattern, shown under its name, with its initial along the path. The palette (`COLORS` in `public/app.js`) was chosen by simulating the three kinds of color blindness: re-check it before changing a color.

## Where the data comes from (source analysis)

| Source | What it offers | Access | Used for |
|---|---|---|---|
| **Movebank – public JSON API** (`movebank.org/movebank/service/public/json`) | GPS tracks from studies the owner has made public, some **updated daily** | Free, no account | **Live:** 🦅 Turkey vulture, 🕊️ Gulls (Netherlands), 🪽 Stork (Germany). Archive: Waved albatross (Galápagos) |
| **Movebank Data Repository** (`datarepository.movebank.org`) | ~400 archived, citable datasets, almost all CC0 | Free, no account | 🐢 🐋 🐳 🐧 🐘 🦓 🐺 🐆 🪽 🦅 |
| **USGS Alaska Science Center** | Satellite positions of female polar bears, Beaufort Sea 1985–2015 (public domain) | Free, no account | 🐻‍❄️ Polar bear |
| **Movebank – API with account** (`direct-read`) | Thousands of studies, many with **live** data | Free, **account required** | **Live:** 🦩 Greater flamingo, 🪽 Storks (Bavaria), 🦅 Bald eagle, 🪁 Red kite, 🪿 Snow goose, 🦅 Bateleur, 🐢 Galápagos giant tortoise, spoonbill, glossy ibis, long-billed curlew, hooded vulture, carrion crow, lesser kestrel, honey buzzard, black-headed gull, griffon vulture, common buzzard, red-tailed hawk, gray hawk, Mediterranean gull, gull-billed tern |
| Wikipedia / Wikimedia Commons | Animal photos | Free | Photos on the cards and popups |
| Twemoji (CC-BY 4.0) | Animal illustrations | Free | Map markers |
| Esri, OpenStreetMap | Base maps | Free, no key | Map |
| OpenStreetMap Nominatim | Place name from coordinates | Free, no key (max 1 request/s, cached in `.cache/places.json`) | City/country where the animal is |
| Photon (komoot, OpenStreetMap data) | Closest town to a point | Free, no key | Animals just off the coast, where Nominatim only knows the country ("In mare, vicino a Cervia") |

**Evaluated and rejected:**
- **OCEARCH** (sharks, live turtles): the data goes through Mapotic, protected by Cloudflare. It is not an open API, so it can't be used.
- **Polar Bears International / WWF tracker**: they show the Hudson Bay bears with periodic updates, but without downloadable data. Recent polar bear positions are deliberately not published, to protect them.
- **EarthRanger**: the park rangers' platform, free but only for conservation organizations. Positions (rhinos, elephants…) are restricted to protect the animals from poaching.
- **Animal Telemetry Network (NOAA)**: the data is open, but it's an archive without recent positions.
- **Dryad**: API downloads require a (free) token; the useful datasets were already covered by USGS anyway.
- **CARTO basemaps**: now require an API key; replaced by Esri and OpenStreetMap.
- **INBO studies (Belgium: turtle doves, marsh harriers, Mediterranean, Armenian and herring gulls)**: Movebank lists them as updated today, but the positions arrive with a delay of about six months (in December 2026 the last ones were from the end of June), so they can't be live. Exception: DELTATRACK (ID 1258895879, herring gulls of the Dutch coast) has no delay and is in the app.
- **GBIF / eBird**: these are sightings, not tracks of individual animals.

> Movebank accepts **only one request at a time** per IP address: the server queues the refreshes and, if it gets "too many requests" (429), waits a minute and retries.

> Honest note: there are few **live** animals with open data that need no account. That's why most cards are real "Grandi viaggi del passato" (great journeys of the past), recorded in the past, to relive day by day. With a free Movebank account you can add more live studies.

### The big archive

`animals.archive.mjs` holds about 300 more species, almost all journeys of the past, from open Movebank studies (CC0, CC BY 4.0, CC BY-NC 4.0: author, study and license are shown on each card and written in each entry). The entries are compact: a helper at the bottom of the file turns them into normal catalog entries. Their tracks are thinned out (at most 8 individuals and 700 points each) and committed in `public/data/`; `npm run data -- <id>` downloads them again and needs the Movebank account. Studies whose terms are written by hand (`CUSTOM`), or with only light-level geolocators or a few points, were left out. Their fun facts are in `public/trivia-archive.js`, loaded only when 💡 is opened; without an entry there, the button shows only the short `fact`.

With this many cards the home page has buttons by kind of animal (`group` in the catalog) and draws the cards a few at a time while scrolling.

## Finding more live animals

With the account configured:

```bash
npm run find-live        # studies with positions in the last 3 days that you can download
npm run find-live -- 7   # last 7 days
```

It prints the ID, number of individuals, species and date of the last position, and saves the list to `.cache/live-studies.json`. To add one, copy a `type: "movebank"` entry in `animals.config.mjs` and change `studyId` (and optionally `taxon` to keep a single species).

## Optional configuration (`.env`)

Copy `.env.example` to `.env`:

```ini
PORT=8080
LIVE_REFRESH_MINUTES=60
MOVEBANK_USER=il_tuo_utente
MOVEBANK_PASSWORD=la_tua_password
```

### Adding an animal
Add an entry in `animals.config.mjs`. Here is an example with a live Movebank study that requires the account:

```js
{
  id: "cicogna-live", name: "Cicogna bianca", color: "#e84f8a",
  habitat: "Germania → Africa", move: "volato", fact: "…", wiki: "White_stork",
  names: ["Piuma", "Becco"],
  source: { type: "movebank", studyId: 123456, sensorTypeId: 653, days: 90,
            maxInd: 8, gapHours: 3, maxSpeed: 120, credit: "Movebank – …", license: "…" },
}
```

**Fun facts:** add an entry with the same `id` in `public/trivia.js` (4 identity-card values + 6 facts). Without it the animal simply has no 💡 button.

**Voice:** add `sound: { file: "Commons file.ogg", start: 3, dur: 15, note: "…" }` (a Wikimedia Commons recording, seconds to keep, optional line shown under the button; `highpass: 400` cuts wind and rumble below that many Hz, `author` fills in a name missing on Commons), `sound: { xc: 977785, author, license }` for a xeno-canto.org recording, `sound: { inat: "1205112.m4a", page, author, license }` for an iNaturalist one (name of the sound file and page of the observation), `sound: { tsa: "Caracal_caracal_S_548_2_1", author, license }` for the [Tierstimmenarchiv](https://suche.tierstimmenarchiv.de) of the Berlin natural history museum (record id without `TSA:`), or `sound: { local: "file.mp3", author, license, page }` for a recording of your own put in `scripts/sounds/`, then run `npm run sounds` (needs ffmpeg).

**Photo:** by default it is the one on the `wiki` page. If the face gets cut off (cards are 4:3), pick another Wikimedia Commons file with `photo: "File name.jpg"`, then run `npm run data -- --photos --force <id>` and `npm run credits`.

**Photo of females:** where males and females look clearly different (lions, lesser kestrels), `female: { photo: "File name.jpg", crop: { … } }` gives the individuals known to be female their own photo.

**Photos on the map:** each animal has `crop: { focus: "40% 30%", zoom: 1.4 }`. `focus` is the point of the photo to keep at the center of the marker, measured as a percentage from the left and from the top; `zoom` says how much to enlarge it. The same `focus` point also stays in view on the cards and popups. After a change, just restart the server.

For Data Repository CSVs use `type: "repo"` with the file URL, then run `npm run data -- <id>`.

## Structure
```
server.js              local server (static files + API + live data refresh)
animals.config.mjs     animal catalog and sources
animals.archive.mjs    ~300 more species in compact form, joined to the catalog
lib/tracks.mjs         track cleaning, Movebank reading
lib/split.mjs          who is live and who belongs to the past, archive of the silent ones
lib/names.mjs          shared pool of invented individual names
lib/real-names.mjs     names given by the scientists, used instead of the invented ones
scripts/build-data.mjs download and preparation of data/photos/Leaflet
scripts/find-live.mjs  list live Movebank studies your account can download
scripts/sounds.mjs     animal voices -> public/audio/, public/sounds.js (needs ffmpeg)
scripts/photo-credits.mjs  author/license of each photo -> public/img/CREDITS.md
public/trivia.js       fun facts of each animal ("Curiosità" button)
public/trivia-archive.js  the same for the species of the big archive
public/looks.js        what each species looks like, in words (a new animal needs its line here too)
public/speech.js       reading aloud with the voice of the device
public/                web app (HTML/CSS/JS, PWA); public/config.js = API base URL
```

## Deploy (GitHub Pages + your own API server)

- **Frontend:** `.github/workflows/pages.yml` publishes `public/` to GitHub Pages on every push to `master`
  (enable it once in *Settings → Pages → Source: GitHub Actions*).
- **API:** run `node server.js` on any server behind an HTTPS reverse proxy. `public/config.js` decides where
  the page looks for the API: on `*.github.io` it uses the remote server, everywhere else the same origin.
- Server-side variables (see `.env.example`): `HOST=127.0.0.1` behind a proxy, `ALLOWED_ORIGINS` = the Pages origin
  (CORS), `TRUST_PROXY=1` to rate-limit by the real client IP. `/api/place` only answers near known tracks.

### Releases and cache

Nobody has to clear the cache by hand: every release has its own number, written in place of `__VERSION__` in `public/sw.js`
and `public/config.js` by the GitHub workflow (or by `server.js`, when it serves the page). Browsers see that the service worker
changed, drop the old files and reload the open app as soon as nobody is looking at a journey. Don't edit the number by hand. The bottom of the home page shows the version (`1.` + number of the GitHub publication) and its date.

## License

The **source code** is released under the [GNU General Public License v3.0 or later](LICENSE) (GPL-3.0-or-later).

Data, photos and third-party files are **not** covered by the GPL and keep their own licenses:

| What | Where | License |
|---|---|---|
| Animal tracks | `public/data/` | see the table below and *"Da dove vengono i dati?"* in each card |
| Animal photos (resized) | `public/img/` | CC BY / CC BY-SA / public domain, author per photo in [`public/img/CREDITS.md`](public/img/CREDITS.md) |
| Animal sounds (shortened) | `public/audio/` | CC BY / CC BY-SA / public domain, several **CC BY-NC-SA / BY-NC-ND (non-commercial only)**, and some added by hand; author per recording in [`public/audio/CREDITS.md`](public/audio/CREDITS.md) |
| Map fallback illustrations | `public/icons/` | [Twemoji](https://github.com/jdecked/twemoji), CC-BY 4.0 |
| Leaflet | `public/vendor/leaflet/` | BSD-2-Clause |
| Base maps (loaded at runtime) | Esri, OpenStreetMap | their terms of use |

Live Movebank data is downloaded at runtime and is never stored in the repository (`.cache/` is ignored).

## Data licenses
Each card shows its source and license under *"Da dove vengono i dati?"* (where does the data come from?). The bundled data is partly CC0 or public domain, partly CC BY 4.0 and partly CC BY-NC 4.0 (**non-commercial only**): for the species of `animals.archive.mjs` the author, study and license are in each entry. The Etosha elephants are CC BY-NC 4.0 (attribution, non-commercial use only). The Kalahari lions are CC BY 4.0: MacFarlane K. (2014), [The ecology and management of Kalahari lions in a conflict area in central Botswana](https://doi.org/10.25911/5d78d54c1a50c), Movebank study 3809257699. The Missouri bison are CC BY 4.0: Stephen Blake, "Missouri Bison Tracking Project", Movebank study 8019591. The Saint Louis deer (study 1605024900), the Bylot arctic foxes (Berteaux D. 2021, [doi:10.5441/001/1.3gg33bd4](https://www.doi.org/10.5441/001/1.3gg33bd4)) and the Brandt's cormorants (Canadian Wildlife Service, study 3066962629) are CC0. For the lions and the bison, tracks are simplified and names invented. The live Movebank studies are CC0, CC BY 4.0 or CC BY-NC 4.0, as chosen by their owners (checked in December 2026). The tundra swans (Ely C.R. et al. 2020, U.S. Geological Survey, [doi:10.5066/P9KBR79C](https://doi.org/10.5066/P9KBR79C), study 446053425) are CC0 and replace a live study without an open license. The vulture tracks are not committed: `npm run data` builds them locally.
