# 🐾 Dove sono gli animali?

App locale (computer, tablet e telefono) per seguire sulla mappa i viaggi di animali selvatici dotati di collare GPS, giorno per giorno, usando **solo dati gratuiti e aperti**. Pensata per essere semplicissima e adatta anche ai bambini.

## Avvio rapido

Serve solo **Node.js 20+**, senza altre dipendenze.

```bash
npm run data     # scarica e prepara dati e foto (solo la prima volta, ~5 min, ~250 MB di cache)
npm start        # avvia il server
```

Poi apri **http://localhost:8080**.

### Su telefono e tablet
1. Telefono/tablet e PC sulla **stessa rete Wi-Fi**.
2. All'avvio il server stampa un indirizzo tipo `http://192.168.1.11:8080`: aprilo nel browser del telefono.
3. La prima volta Windows chiede di consentire Node.js nel firewall: scegli **Reti private**.
4. Per avere l'icona sulla home: su iPhone/iPad Safari → Condividi → *Aggiungi alla schermata Home*; su Android Chrome → menu ⋮ → *Aggiungi a schermata Home*.

Quando più animali sono quasi nello stesso punto, i segnaposto si aprono a ventaglio così si vedono tutti. Zoomando molto, la mappa Atlante passa da sola alla carta topografica, più dettagliata.

Il layout si adatta da solo: su telefono il pannello sta in basso (si apre e chiude con la linguetta), su tablet in verticale diventa una scheda a due colonne, su tablet in orizzontale e computer sta di lato. Funziona anche ruotando lo schermo.

## Come si usa
- Tocca un animale.
- **Tutti** mostra tutti gli esemplari insieme, oppure toccane uno per seguirlo da solo.
- Tocca l'animale sulla mappa per vedere la sua **foto** e chi è.
- ▶ fa partire il viaggio; 🐢 🐇 🚀 cambiano la velocità; ⏮ ⏭ vanno avanti o indietro di un giorno; si può anche trascinare la barra del tempo.
- 🛰️ cambia la mappa (Satellite, la predefinita → Atlante → Strade); 🎯 fa seguire l'animale con la mappa (all'inizio è spento). La velocità parte da 🐢.
- Se gli esemplari sono stati seguiti in anni diversi, in modalità *Tutti* diventa una **gara**: partono tutti dal giorno 1.
- Gli animali **IN DIRETTA** si aggiornano da soli: il server riscarica i dati ogni ora (anche se nessuno ha l'app aperta) e la pagina aperta si rinfresca ogni 10 minuti. Serve che il server sia acceso.
- Tastiera: `spazio` play/pausa, `←` `→` giorno precedente/successivo, `Esc` torna indietro.

## Da dove arrivano i dati (analisi delle fonti)

| Fonte | Cosa offre | Accesso | Usata per |
|---|---|---|---|
| **Movebank – API pubblica JSON** (`movebank.org/movebank/service/public/json`) | Tracce GPS degli studi che il proprietario ha reso pubblici, alcuni **aggiornati ogni giorno** | Gratis, senza account | **In diretta:** 🦅 Avvoltoio collorosso, 🕊️ Gabbiani (Olanda), 🪽 Cicogna (Germania). Archivio: Albatro delle Galápagos |
| **Movebank Data Repository** (`datarepository.movebank.org`) | ~400 dataset archiviati e citabili, quasi tutti CC0 | Gratis, senza account | 🐢 🐋 🐳 🐧 🐘 🦓 🐺 🐆 🪽 🦅 |
| **USGS Alaska Science Center** | Posizioni satellitari di orse polari, Mare di Beaufort 1985–2015 (pubblico dominio) | Gratis, senza account | 🐻‍❄️ Orso polare |
| **Movebank – API con account** (`direct-read`) | Migliaia di studi, molti con dati **live** | Gratis, **serve un account** | **In diretta:** 🦩 Fenicottero rosa, 🪽 Cicogne (Baviera), 🦅 Aquila di mare testabianca, 🪁 Nibbio reale, 🦢 Cigno minore, 🪿 Oca delle nevi, 🦅 Aquila giocoliera, 🐢 Tartaruga gigante delle Galápagos, spatola, mignattaio, chiurlo americano, avvoltoio cappuccino, cornacchia, grillaio, falco pecchiaiolo, gabbiano comune |
| Wikipedia / Wikimedia Commons | Foto degli animali | Gratis | Foto delle schede e dei fumetti |
| Twemoji (CC-BY 4.0) | Illustrazioni degli animali | Gratis | Segnaposto sulla mappa |
| Esri, OpenStreetMap | Mappe di sfondo | Gratis, senza chiave | Mappa |

**Valutate e scartate:**
- **OCEARCH** (squali, tartarughe in diretta): i dati passano da Mapotic, protetto da Cloudflare. Non è un'API aperta, quindi non è usabile.
- **Polar Bears International / WWF tracker**: mostrano le orse della Baia di Hudson con aggiornamenti periodici, ma senza dati scaricabili. Le posizioni recenti degli orsi polari non vengono pubblicate apposta, per proteggerli.
- **EarthRanger**: è la piattaforma dei ranger dei parchi, gratuita ma solo per le organizzazioni di conservazione. Le posizioni (rinoceronti, elefanti…) sono riservate per proteggere gli animali dal bracconaggio.
- **Animal Telemetry Network (NOAA)**: i dati sono aperti, ma è un archivio senza posizioni recenti.
- **Dryad**: i download via API richiedono un token (gratuito); i dataset utili erano comunque già coperti da USGS.
- **CARTO basemaps**: ora richiedono una API key, sostituite da Esri e OpenStreetMap.
- **GBIF / eBird**: sono avvistamenti, non tracce di singoli individui.

> Movebank accetta **una sola richiesta alla volta** per indirizzo IP: il server mette in coda gli aggiornamenti e, se riceve "troppe richieste" (429), aspetta un minuto e riprova.

> Nota onesta: animali **in diretta** con dati aperti senza account ce ne sono pochi. Per questo la maggior parte delle schede sono "Grandi viaggi del passato" veri, registrati in passato, da rivivere giorno per giorno. Con un account Movebank gratuito si possono aggiungere altri studi live.

## Trovare altri animali in diretta

Con l'account configurato:

```bash
npm run find-live        # studi con posizioni negli ultimi 3 giorni che puoi scaricare
npm run find-live -- 7   # ultimi 7 giorni
```

Stampa ID, numero di esemplari, specie e data dell'ultima posizione, e salva l'elenco in `.cache/live-studies.json`. Per aggiungerne uno, copia una voce `type: "movebank"` in `animals.config.mjs` e cambia `studyId` (ed eventualmente `taxon` per tenere una sola specie).

## Configurazione facoltativa (`.env`)

Copia `.env.example` in `.env`:

```ini
PORT=8080
LIVE_REFRESH_MINUTES=60
MOVEBANK_USER=il_tuo_utente
MOVEBANK_PASSWORD=la_tua_password
```

### Aggiungere un animale
In `animals.config.mjs` aggiungi una voce. Ecco un esempio con uno studio Movebank live che richiede l'account:

```js
{
  id: "cicogna-live", name: "Cicogna (in diretta)", emoji: "🪽", color: "#e84f8a",
  habitat: "Germania → Africa", move: "volato", fact: "…", wiki: "White_stork",
  names: ["Piuma", "Becco"],
  source: { type: "movebank", studyId: 123456, sensorTypeId: 653, days: 90,
            maxInd: 8, gapHours: 3, maxSpeed: 120, credit: "Movebank – …", license: "…" },
}
```

**Foto sulla mappa:** ogni animale ha `crop: { focus: "40% 30%", zoom: 1.4 }`. `focus` è il punto della foto da tenere al centro del segnaposto, misurato in percentuale da sinistra e dall'alto; `zoom` indica quanto ingrandire. Dopo una modifica basta riavviare il server.

Per i CSV del Data Repository usa `type: "repo"` con l'URL del file, poi esegui `npm run data -- <id>`.

## Struttura
```
server.js              server locale (statici + API + aggiornamento dei dati live)
animals.config.mjs     catalogo animali e fonti
lib/tracks.mjs         pulizia tracce, lettura Movebank
scripts/build-data.mjs download e preparazione dati/foto/Leaflet
public/                app web (HTML/CSS/JS, PWA)
```

## Licenze dei dati
Ogni scheda mostra fonte e licenza in *"Da dove vengono i dati?"*. Quasi tutti i dati sono CC0 o di pubblico dominio. Gli elefanti di Etosha sono CC BY-NC 4.0, cioè ok per uso personale e non commerciale.
