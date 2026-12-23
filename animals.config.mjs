// Catalog of the animals and their data sources (all free and open).
//
// Source types:
//  - "repo"     : CSV from the Movebank Data Repository (open archive, downloaded once by `npm run data`)
//  - "usgs-kml" : KML files from the USGS Alaska Science Center (public domain)
//  - "live"     : Movebank public JSON API, read by the server and refreshed every hour
//  - "movebank" : Movebank API with a free account (MOVEBANK_USER / MOVEBANK_PASSWORD in the .env file)
//
// Useful fields:
//  gapHours   : minimum gap (hours) between two kept points, to slim down the tracks
//  maxInd     : maximum number of individuals to show
//  maxSpeed   : km/h above which a point is considered a sensor error
//  taxon      : filters CSV rows by species (when a file contains more than one)
//  wiki       : title of the (English) Wikipedia page to take the photo from
//  photo      : (optional) name of a Wikimedia Commons file to use instead of the photo on the Wikipedia page.
//               Best in landscape format (about 4:3) with the face well inside the frame: the cards are 4:3
//  crop       : { focus: "x% y%", zoom } point of the photo to center in the map marker, and zoom level
//  sound      : (optional) the animal's voice: { file: Wikimedia Commons file, start, dur (seconds), highpass (Hz, cuts wind and rumble),
//               note (shown under the button), author (only if missing on Commons) }
//               or, from xeno-canto.org, { xc: number, author, license, start, dur, ... } ("ND" licenses forbid changes: add asIs: true)
//               or, for any other recording, { local: file in scripts/sounds/, author, license, page, start, dur, ... }, see scripts/sounds.mjs
//  live       : (optional) for a dataset of the past ("repo", "usgs-kml"): a "live" or "movebank" source of the same species, same fields as
//               `source`. The species then has two cards: who transmits now is live, the others stay in "Grandi viaggi del passato"
//  icon       : Twemoji illustration code (SVG), used on the map only if the photo is missing

const REPO = "https://datarepository.movebank.org/server/api/core/bitstreams/";

export const ANIMALS = [
  {
    id: "orso-polare",
    name: "Orso polare",
    icon: "1f43b-200d-2744-fe0f", // fallback SVG illustration (if the photo is missing)
    color: "#3aa0ff",
    habitat: "Mare di Beaufort, Alaska",
    move: "camminato e nuotato",
    fact: "Le mamme orso polare portano un collare GPS: così gli scienziati scoprono come cambia il ghiaccio marino. Sanno nuotare per giorni interi!",
    wiki: "Polar_bear",
    crop: { focus: "30% 45%", zoom: 1.5 }, // photo crop inside the map marker
    names: ["Nanuk", "Aurora", "Neve", "Kira", "Luna", "Siku", "Bianca", "Tundra"],
    source: {
      type: "usgs-kml",
      base: "https://alaska.usgs.gov/products/data/tracking/PolarBear_satellite_location_data_southernBeaufortSea_1985_2015/",
      index: "https://alaska.usgs.gov/products/data/tracking/tracking.php?groupid=13",
      maxInd: 8,
      gapHours: 20,
      maxSpeed: 15,
      credit: "USGS Alaska Science Center – Polar bear satellite locations, Southern Beaufort Sea 1985–2015 (doi:10.5066/F7RV0MK4)",
      license: "Pubblico dominio (USGS)",
    },
  },
  {
    id: "avvoltoio",
    name: "Avvoltoio collorosso",
    icon: "1f426-200d-2b1b", // fallback SVG illustration (if the photo is missing)
    color: "#e2553f",
    habitat: "Americhe",
    move: "volato",
    fact: "Ha un fiuto eccezionale: sente l'odore del cibo da chilometri di distanza. Questi avvoltoi sono seguiti IN DIRETTA!",
    wiki: "Turkey_vulture",
    photo: "20230607 turkey vulture PD26408 1.jpg",
    crop: { focus: "52% 42%", zoom: 1.4 }, // photo crop inside the map marker
    sound: { xc: 520288, start: 33, highpass: 150, author: "Cristian Pinto", license: "CC BY-NC-SA 4.0", note: "Non ha una vera voce: soffia come un gatto arrabbiato!" },
    names: ["Rubino", "Zorro", "Pepe", "Cometa", "Fiamma", "Razzo", "Bruno", "Vento"],
    source: {
      type: "live",
      studyId: 481458,
      taxon: "Cathartes aura",
      sensor: "gps",
      days: 120,
      maxInd: 8,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 481458 \"Turkey vultures in North and South America\" (Bildstein, Bechard et al.)",
      license: "Dati pubblici Movebank (uso personale/non commerciale)",
    },
  },
  {
    id: "gabbiano",
    name: "Gabbiano",
    icon: "1f54a", // fallback SVG illustration (if the photo is missing)
    color: "#0f9bd7",
    habitat: "Dall'Olanda alla Spagna e al Marocco",
    move: "volato",
    fact: "Questi gabbiani fanno il nido in Olanda e portano un piccolo GPS a energia solare. D'inverno volano a sud, fino in Spagna, Portogallo e Marocco!",
    wiki: "Lesser_black-backed_gull",
    crop: { focus: "22% 22%", zoom: 1.5 }, // photo crop inside the map marker
    sound: { file: "Gaviota sombría (Larus fuscus).wav", highpass: 300 },
    names: ["Spruzzo", "Vela", "Faro", "Ancora", "Gelato", "Porto", "Bussola", "Molo", "Remo", "Boa", "Scia", "Marea"],
    source: {
      type: "live",
      studyId: 1258895879,
      sensor: "gps",
      days: 30,
      maxInd: 12,
      gapHours: 2,
      maxSpeed: 100,
      credit: "Movebank – Study 1258895879 \"DELTATRACK – Herring gulls and lesser black-backed gulls breeding at Neeltje Jans\" (INBO – Stienen, Buijs, de Visser et al.)",
      license: "CC0 (dataset pubblicato su Zenodo, doi:10.5281/zenodo.10209520)",
    },
  },
  {
    id: "cicogna-live",
    name: "Cicogna in diretta",
    icon: "1f426", // fallback SVG illustration (if the photo is missing)
    color: "#d6336c",
    habitat: "Dalla Baviera alla Spagna",
    move: "volato",
    fact: "Queste cicogne vivono in Baviera e d'inverno volano verso sud. Oggi molte si fermano in Spagna invece di arrivare fino in Africa!",
    wiki: "White_stork",
    crop: { focus: "68% 48%", zoom: 1.5 }, // photo crop inside the map marker
    sound: { file: "Ciconia ciconia bill-clattering.ogg", start: 8, note: "Non è una voce: sono i becchi che battono!" },
    names: ["Lulù", "Gioia", "Fiocco", "Becco", "Piuma", "Nuvola", "Volo", "Nido", "Aria", "Zampa", "Bianca", "Cielo"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 24442409,
      sensorTypeId: 653, // GPS
      taxon: "Ciconia ciconia",
      days: 60,
      maxInd: 12,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 24442409 \"LifeTrack White Stork Bavaria\" (MPI of Animal Behavior – Fiedler, Wikelski et al.)",
      license: "Dati Movebank visibili con account (uso personale, non commerciale)",
    },
  },
  {
    id: "fenicottero",
    name: "Fenicottero rosa",
    icon: "1f9a9", // fallback SVG illustration (if the photo is missing)
    color: "#ff6fa5",
    habitat: "Francia, Spagna e Portogallo",
    move: "volato",
    fact: "Il fenicottero è rosa perché mangia piccoli gamberetti pieni di colore! Dorme in piedi su una zampa sola.",
    wiki: "Greater_flamingo",
    crop: { focus: "55% 45%", zoom: 1.5 }, // photo crop inside the map marker
    sound: { file: "Phoenicopterus roseus - Greater Flamingo XC432217.mp3", start: 1 },
    names: ["Rosa", "Confetto", "Fragola", "Zucchero", "Petalo", "Lampone", "Corallo", "Ciliegia", "Pesca", "Fucsia", "Gomma", "Tulipano"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 1552820885,
      sensorTypeId: 653, // GPS
      taxon: "Phoenicopterus roseus",
      days: 30,
      maxInd: 12,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 1552820885 \"MigraLion\" (programma di marcatura del Golfo del Leone, Francia)",
      license: "Dati Movebank visibili con account (uso personale, non commerciale)",
    },
  },
  {
    id: "aquila-calva",
    name: "Aquila di mare testabianca",
    icon: "1f985", // fallback SVG illustration (if the photo is missing)
    color: "#7a4b2a",
    habitat: "Coste del Pacifico, Canada e USA",
    move: "volato",
    fact: "È il simbolo degli Stati Uniti. Pesca i salmoni afferrandoli al volo con i suoi artigli fortissimi!",
    wiki: "Bald_eagle",
    crop: { focus: "45% 40%", zoom: 1.8 }, // photo crop inside the map marker
    sound: { local: "aquila-calva.mp3", start: 6.9, highpass: 500, author: "YouTube, «Call of a Bald Eagle»", note: "Eccola senza doppiaggio: è proprio la sua voce!" }, // TODO: add channel, license and page (video link)
    names: ["Artiglio", "Capitano", "Salmone", "Vetta", "Fulmine", "Nuvola"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 430263960,
      sensorTypeId: 653, // GPS
      taxon: "Haliaeetus leucocephalus",
      days: 30,
      maxInd: 8,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 430263960 \"Bald Eagle in the Pacific Northwest\"",
      license: "Dati Movebank visibili con account (uso personale, non commerciale)",
    },
  },
  {
    id: "nibbio",
    name: "Nibbio reale",
    icon: "1f985", // fallback SVG illustration (if the photo is missing)
    color: "#c2410c",
    habitat: "Dalla Germania alla Spagna",
    move: "volato",
    fact: "Il nibbio reale ha la coda a forma di forbice e plana nel cielo come un aquilone, quasi senza muovere le ali.",
    wiki: "Red_kite",
    crop: { focus: "50% 55%", zoom: 1.4 }, // photo crop inside the map marker
    sound: { file: "Milvus milvus - Red Kite XC518958.mp3", start: 16, dur: 13, highpass: 700 },
    names: ["Aquilone", "Forbice", "Ruggine", "Brezza", "Vortice", "Picco", "Planata", "Girandola"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 501903109,
      sensorTypeId: 653, // GPS
      taxon: "Milvus milvus",
      days: 30,
      maxInd: 8,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 501903109 \"Red Kite MPI-AB Baden-Wuerttemberg\" (MPI of Animal Behavior)",
      license: "Dati Movebank visibili con account (uso personale, non commerciale)",
    },
  },
  {
    id: "cigno",
    name: "Cigno minore",
    icon: "1f9a2", // fallback SVG illustration (if the photo is missing)
    color: "#5c7cfa",
    habitat: "Dall'Idaho alla California",
    move: "volato",
    fact: "D'estate vive nella tundra dell'Artico e d'inverno vola per migliaia di chilometri verso laghi più caldi.",
    wiki: "Tundra_swan",
    crop: { focus: "16% 28%", zoom: 1.4 }, // photo crop inside the map marker
    sound: { local: "cigno.mp3", dur: 32, author: "YouTube" }, // TODO: add channel, license and page (video link)
    names: ["Neve", "Piuma", "Lago", "Perla", "Seta"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 2021208867,
      sensorTypeId: 653, // GPS
      taxon: "Cygnus columbianus",
      days: 30,
      maxInd: 6,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 2021208867 \"Idaho Bunker Hill Tundra Swans\"",
      license: "Dati Movebank visibili con account (uso personale, non commerciale)",
    },
  },
  {
    id: "oca-delle-nevi",
    name: "Oca delle nevi",
    icon: "1fabf", // fallback SVG illustration (if the photo is missing)
    color: "#94a3b8",
    habitat: "Canada (Québec)",
    move: "volato",
    fact: "Le oche delle nevi viaggiano in stormi enormi a forma di V: a turno, una fa da capofila e le altre si riposano!",
    wiki: "Snow_goose",
    crop: { focus: "60% 30%", zoom: 1.4 }, // photo crop inside the map marker
    sound: { file: "Chen caerulescens Lue0063 01.wav", start: 9.2, highpass: 250 },
    names: ["Fiocco", "Ghiaccio", "Bufera", "Cristallo", "Inverno", "Slitta", "Pupazzo", "Brina", "Gelo", "Valanga"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 1442516400,
      sensorTypeId: 653, // GPS
      taxon: "Anser caerulescens",
      days: 30,
      maxInd: 10,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 1442516400 \"Greater snow goose migration\"",
      license: "Dati Movebank visibili con account (uso personale, non commerciale)",
    },
  },
  {
    id: "rapaci-africa",
    name: "Aquila giocoliera",
    icon: "1f985", // fallback SVG illustration (if the photo is missing)
    color: "#b91c1c",
    habitat: "Sudafrica e Mozambico",
    move: "volato",
    fact: "L'aquila giocoliera fa acrobazie in volo come un giocoliere! Qui c'è anche un avvoltoio testabianca, seguito insieme a lei.",
    wiki: "Bateleur",
    crop: { focus: "45% 38%", zoom: 2.2 }, // photo crop inside the map marker
    sound: { xc: 940364, start: 1.4, highpass: 300, author: "Vikram", license: "CC BY-NC-SA 4.0" },
    names: ["Giocoliere", "Acrobata", "Savana", "Baobab"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 1941203363,
      sensorTypeId: 653, // GPS
      days: 30,
      maxInd: 4,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 1941203363 \"South Africa vultures VfA MPIAB\" (MPI of Animal Behavior)",
      license: "Dati Movebank visibili con account (uso personale, non commerciale)",
    },
  },
  {
    id: "tartaruga-galapagos",
    name: "Tartaruga gigante",
    icon: "1f422", // fallback SVG illustration (if the photo is missing)
    color: "#4d7c0f",
    habitat: "Isola di Santa Cruz, Galápagos",
    move: "camminato",
    fact: "Le tartarughe giganti possono vivere più di 100 anni e pesare quanto un pianoforte! Camminano piano piano su e giù per il vulcano, seguendo l'erba più buona.",
    wiki: "Galápagos_tortoise",
    crop: { focus: "88% 45%", zoom: 1.5 }, // photo crop inside the map marker
    sound: { local: "tartaruga-galapagos.ogg", author: "naturepedia, «Growling Galapagos giant tortoise»", note: "Una tartaruga che ringhia: chi l'avrebbe detto?" }, // TODO: add license and page (video link)
    names: [],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 2928116,
      sensorTypeId: 653, // GPS
      days: 60,
      maxInd: 12,
      gapHours: 6,
      maxSpeed: 5,
      realNames: true, // the scientists gave each turtle a name
      credit: "Movebank – Study 2928116 \"Galapagos Tortoise Movement Ecology Programme\" (Blake, Cabrera, Bastille-Rousseau et al.)",
      license: "CC BY (licenza dello studio accettata tramite l'account)",
    },
  },
  {
    id: "spatola",
    name: "Spatola",
    icon: "1f426", // fallback SVG illustration (if the photo is missing)
    color: "#0e7490",
    habitat: "Portogallo, Spagna e Sardegna",
    move: "volato",
    fact: "La spatola ha il becco piatto come un cucchiaio! Lo muove a destra e sinistra nell'acqua bassa per pescare pesciolini e gamberetti.",
    wiki: "Eurasian_spoonbill",
    crop: { focus: "42% 40%", zoom: 1.5 }, // photo crop inside the map marker
    sound: { file: "Platalea leucorodia - Eurasian Spoonbill XC432229.mp3", start: 6, highpass: 300 },
    names: ["Cucchiaio", "Paletta", "Neve", "Spruzzo", "Laguna", "Piuma", "Ondina", "Remo", "Fango", "Riva"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 1552820885,
      sensorTypeId: 653, // GPS
      taxon: "Platalea leucorodia",
      days: 30,
      maxInd: 10,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 1552820885 \"MigraLion [ID_PROG 1190]\"",
      license: "Dati Movebank visibili con account (uso personale, non commerciale)",
    },
  },
  {
    id: "mignattaio",
    name: "Mignattaio",
    icon: "1f426", // fallback SVG illustration (if the photo is missing)
    color: "#7c3aed",
    habitat: "Dal Portogallo al delta dell'Ebro",
    move: "volato",
    fact: "Il mignattaio sembra nero, ma al sole le sue piume brillano di verde e viola come un arcobaleno di metallo!",
    wiki: "Glossy_ibis",
    crop: { focus: "50% 38%", zoom: 1.6 }, // photo crop inside the map marker
    sound: { local: "mignattaio.mp3", author: "YouTube, «Glossy ibis call»" }, // TODO: add channel, license and page (video link)
    names: ["Riflesso", "Bronzo", "Falce", "Smeraldo", "Ombra", "Lucciola", "Viola", "Ricciolo", "Ramato", "Notte"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 1552820885,
      sensorTypeId: 653, // GPS
      taxon: "Plegadis falcinellus",
      days: 30,
      maxInd: 10,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 1552820885 \"MigraLion [ID_PROG 1190]\"",
      license: "Dati Movebank visibili con account (uso personale, non commerciale)",
    },
  },
  {
    id: "chiurlo",
    name: "Chiurlo americano",
    icon: "1f426", // fallback SVG illustration (if the photo is missing)
    color: "#a16207",
    habitat: "Dalle montagne dell'Idaho al Texas",
    move: "volato",
    fact: "Il chiurlo americano ha un becco lunghissimo e curvo: lo infila nel fango come una cannuccia per trovare vermi e granchietti.",
    wiki: "Long-billed_curlew",
    crop: { focus: "60% 18%", zoom: 1.8 }, // photo crop inside the map marker
    sound: { xc: 386108, highpass: 500, author: "Thomas Magarian", license: "CC BY-NC-SA 4.0" },
    names: ["Cannuccia", "Sabbia", "Ricurvo", "Becco", "Duna", "Fango"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 42451582,
      sensorTypeId: 653, // GPS
      taxon: "Numenius americanus",
      days: 30,
      maxInd: 6,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 42451582 \"Long-billed Curlew Migration from the Intermountain West\"",
      license: "Dati Movebank visibili con account (uso personale, non commerciale)",
    },
  },
  {
    id: "capovaccaio",
    name: "Avvoltoio cappuccino",
    icon: "1f985", // fallback SVG illustration (if the photo is missing)
    color: "#9f1239",
    habitat: "Sudafrica",
    move: "volato",
    fact: "L'avvoltoio cappuccino è lo spazzino della savana: tiene pulita la natura e, quando si emoziona, la sua faccia diventa rossa!",
    wiki: "Hooded_vulture",
    photo: "Hooded Vulture.JPG",
    crop: { focus: "47% 32%", zoom: 2.2 }, // photo crop inside the map marker
    sound: { xc: 277865, asIs: true, author: "Andrew Spencer", license: "CC BY-NC-ND 4.0" },
    names: ["Cappuccio", "Savana", "Spazzino", "Polvere", "Baobab", "Sole"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 14671003,
      sensorTypeId: 653, // GPS
      taxon: "Necrosyrtes monachus",
      days: 30,
      maxInd: 6,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 14671003 \"Hooded Vulture Africa\"",
      license: "Dati Movebank visibili con account (uso personale, non commerciale)",
    },
  },
  {
    id: "cornacchia",
    name: "Cornacchia",
    icon: "1f426-200d-2b1b", // fallback SVG illustration (if the photo is missing)
    color: "#334155",
    habitat: "Parigi, Francia",
    move: "volato",
    fact: "Le cornacchie sono tra gli uccelli più intelligenti del mondo: sanno usare gli attrezzi e si ricordano la faccia delle persone!",
    wiki: "Carrion_crow",
    crop: { focus: "45% 50%", zoom: 1.3 }, // photo crop inside the map marker
    sound: { file: "Corvus corone - Carrion Crow XC459813.mp3" },
    names: ["Carbone", "Furbetta", "Notte", "Inchiostro", "Pepe", "Liquirizia", "Ombretta", "Moka"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 1266784970,
      sensorTypeId: 653, // GPS
      taxon: "Corvus corone",
      days: 30,
      maxInd: 8,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 1266784970 \"Corvus corone [ID_PROG 883]\"",
      license: "Dati Movebank visibili con account (uso personale, non commerciale)",
    },
  },
  {
    id: "grillaio",
    name: "Grillaio",
    icon: "1f985", // fallback SVG illustration (if the photo is missing)
    color: "#ea580c",
    habitat: "Dalla Spagna al Marocco",
    move: "volato",
    fact: "Il grillaio è un piccolo falco che mangia soprattutto grilli e cavallette. D'inverno vola fino in Africa!",
    wiki: "Lesser_kestrel",
    crop: { focus: "54% 38%", zoom: 2.0 }, // photo crop inside the map marker
    sound: { file: "Falco naumanni.ogg" },
    names: ["Grillo", "Cavalletta", "Scintilla", "Zefiro"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 2961927604,
      sensorTypeId: 653, // GPS
      taxon: "Falco naumanni",
      days: 30,
      maxInd: 4,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 2961927604 \"(EBD) Lesser Kestrel (Falco naumanni) Spain, MERCURIO-SUMHAL\"",
      license: "Dati Movebank visibili con account (uso personale, non commerciale)",
    },
  },
  {
    id: "pecchiaiolo",
    name: "Falco pecchiaiolo",
    icon: "1f985", // fallback SVG illustration (if the photo is missing)
    color: "#854d0e",
    habitat: "Dalla Finlandia all'Africa",
    move: "volato",
    fact: "Il falco pecchiaiolo scava nei nidi delle vespe per mangiarne le larve. Le sue piume sul muso sono dure come una corazza contro le punture!",
    wiki: "European_honey_buzzard",
    photo: "Honey Buzzard Portrait.jpg",
    crop: { focus: "42% 40%", zoom: 1.4 }, // photo crop inside the map marker
    sound: { file: "Pernis apivorus - European Honey Buzzard XC580934.mp3" },
    names: ["Miele", "Vespa", "Favo", "Ronzio"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 2201086728,
      sensorTypeId: 653, // GPS
      taxon: "Pernis apivorus",
      days: 30,
      maxInd: 4,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 2201086728 \"European Honey Buzzard_Finland\"",
      license: "Dati Movebank visibili con account (uso personale, non commerciale)",
    },
  },
  {
    id: "gabbiano-comune",
    name: "Gabbiano comune",
    icon: "1f54a", // fallback SVG illustration (if the photo is missing)
    color: "#0284c7",
    habitat: "Dalla Francia al Portogallo",
    move: "volato",
    fact: "In estate il gabbiano comune ha la testa color cioccolato, ma d'inverno diventa bianca con solo una macchiolina dietro l'occhio.",
    wiki: "Black-headed_gull",
    crop: { focus: "32% 20%", zoom: 1.5 }, // photo crop inside the map marker
    sound: { file: "Chroicocephalus ridibundus - Black-headed Gull XC143894.mp3", highpass: 400, note: "Senti la risata?" },
    names: ["Cioccolato", "Onda", "Schiuma", "Vela", "Spruzzo", "Gelato"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 278258431,
      sensorTypeId: 653, // GPS
      taxon: "Chroicocephalus ridibundus",
      days: 30,
      maxInd: 6,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 278258431 \"Black-headed gull - Chroicocephalus ridibundus - PP382\"",
      license: "Dati Movebank visibili con account (uso personale, non commerciale)",
    },
  },
  {
    id: "grifone",
    name: "Grifone",
    icon: "1f985", // fallback SVG illustration (if the photo is missing)
    color: "#92400e",
    habitat: "Montagne del nord della Spagna",
    move: "volato",
    fact: "Il grifone plana per ore sopra le montagne quasi senza battere le ali: è uno degli uccelli più grandi d'Europa!",
    wiki: "Griffon_vulture",
    crop: { focus: "72% 45%", zoom: 1.4 }, // photo crop inside the map marker
    sound: { xc: 977785, start: 1, author: "Pere Josa", license: "CC BY-NC-SA 4.0" },
    names: ["Nuvola", "Vetta", "Vento", "Roccia"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 186178781,
      sensorTypeId: 653, // GPS
      taxon: "Gyps fulvus",
      days: 30,
      maxInd: 6,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 186178781 \"Raptors NABU Moessingen public\"",
      license: "CC BY (licenza dello studio accettata tramite l'account)",
    },
  },
  {
    id: "poiana",
    name: "Poiana",
    icon: "1f985", // fallback SVG illustration (if the photo is missing)
    color: "#78350f",
    habitat: "Austria e Ungheria",
    move: "volato",
    fact: "La poiana sta spesso ferma su un palo o un ramo ad aspettare che passi un topolino. Il suo verso sembra un miagolio!",
    wiki: "Common_buzzard",
    photo: "Buteo buteo 1 (Lukasz Lukasik).jpg",
    crop: { focus: "50% 32%", zoom: 1.8 }, // photo crop inside the map marker
    sound: { file: "Buteo buteo - Common Buzzard XC538277.mp3", note: "Sembra un gatto, vero?" },
    names: ["Miagolio", "Palo", "Bosco", "Ruga"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 7634109701,
      sensorTypeId: 653, // GPS
      taxon: "Buteo buteo",
      days: 30,
      maxInd: 4,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 7634109701 \"Buteo SumasgutnerLab Austria 2025\"",
      license: "CC BY-NC (licenza dello studio accettata tramite l'account)",
    },
  },
  {
    id: "poiana-codarossa",
    name: "Poiana codarossa",
    icon: "1f985", // fallback SVG illustration (if the photo is missing)
    color: "#b45309",
    habitat: "Saint Louis, USA",
    move: "volato",
    fact: "Il suo grido è così bello che nei film lo usano per far parlare le aquile!",
    wiki: "Red-tailed_hawk",
    crop: { focus: "60% 35%", zoom: 1.8 }, // photo crop inside the map marker
    sound: { file: "Buteo jamaicensis - Red-tailed Hawk XC71575.mp3", note: "Riconosci il grido dei film?" },
    names: ["Hollywood", "Ruggine", "Attore", "Fulva", "Stella", "Regista"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 1605024900,
      sensorTypeId: 653, // GPS
      taxon: "Buteo jamaicensis",
      days: 30,
      maxInd: 6,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 1605024900 \"Forest Park Living Lab\"",
      license: "CC0 (licenza dello studio accettata tramite l'account)",
    },
  },
  {
    id: "poiana-grigia",
    name: "Poiana grigia",
    icon: "1f985", // fallback SVG illustration (if the photo is missing)
    color: "#64748b",
    habitat: "Confine tra Texas e Messico",
    move: "volato",
    fact: "La poiana grigia è specializzata in lucertole: le sorprende sui rami tuffandosi tra gli alberi.",
    wiki: "Gray_hawk",
    photo: "Buteo plagiatus Tamaulipas.jpg",
    crop: { focus: "45% 32%", zoom: 1.8 }, // photo crop inside the map marker
    sound: { xc: 1196602, start: 0.8, dur: 4, highpass: 500, author: "Richard E. Webster", license: "CC BY-NC-SA 4.0" },
    names: ["Cenere", "Argento", "Nebbia", "Lucertola", "Texas", "Mezquite", "Fumo", "Perla"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 1233933180,
      sensorTypeId: 653, // GPS
      taxon: "Buteo plagiatus",
      days: 30,
      maxInd: 8,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 1233933180 \"Multi-Scale Spatial and Movement Ecology of Gray Hawks in a Fragmented Subtropical Landscape\"",
      license: "CC0 (licenza dello studio accettata tramite l'account)",
    },
  },
  {
    id: "gabbiano-corallino",
    name: "Gabbiano corallino",
    icon: "1f54a", // fallback SVG illustration (if the photo is missing)
    color: "#dc2626",
    habitat: "Coste della Spagna",
    move: "volato",
    fact: "Ha il becco e le zampe rosso corallo, e in primavera un cappuccio nero come la notte.",
    wiki: "Mediterranean_gull",
    crop: { focus: "72% 45%", zoom: 1.8 }, // photo crop inside the map marker
    sound: { xc: 1091846, start: 19, highpass: 500, author: "Noé Ferrari", license: "CC BY 4.0" },
    names: ["Corallo", "Rubino", "Scoglio", "Conchiglia"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 1552820885,
      sensorTypeId: 653, // GPS
      taxon: "Ichthyaetus melanocephalus",
      days: 30,
      maxInd: 6,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 1552820885 \"MigraLion [ID_PROG 1190]\"",
      license: "Dati Movebank visibili con account (uso personale, non commerciale)",
    },
  },
  {
    id: "sterna",
    name: "Sterna zampenere",
    icon: "1f54a", // fallback SVG illustration (if the photo is missing)
    color: "#475569",
    habitat: "Dalla Francia al Senegal",
    move: "volato",
    fact: "Vola leggera come una rondine e acchiappa gli insetti in volo. D'inverno va fino in Africa!",
    wiki: "Gull-billed_tern",
    crop: { focus: "52% 25%", zoom: 1.7 }, // photo crop inside the map marker
    sound: { file: "Gelochelidon nilotica - Gull-billed Tern XC431990.mp3" },
    names: ["Rondine", "Sahel", "Saetta", "Zefiro"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 1552820885,
      sensorTypeId: 653, // GPS
      taxon: "Gelochelidon nilotica",
      days: 60,
      maxInd: 4,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 1552820885 \"MigraLion [ID_PROG 1190]\"",
      license: "Dati Movebank visibili con account (uso personale, non commerciale)",
    },
  },
  {
    id: "tartaruga-caretta",
    name: "Tartaruga Caretta",
    icon: "1f422", // fallback SVG illustration (if the photo is missing)
    color: "#21a179",
    habitat: "Mar Mediterraneo",
    move: "nuotato",
    fact: "Queste tartarughe sono state curate e liberate dalla Stazione Zoologica di Napoli. Viaggiano per tutto il Mediterraneo!",
    wiki: "Loggerhead_sea_turtle",
    crop: { focus: "50% 40%", zoom: 1.4 }, // photo crop inside the map marker
    names: ["Partenope", "Sirena", "Marina", "Onda", "Corallo", "Scoglio", "Perla", "Delfo"],
    source: {
      type: "repo",
      url: REPO + "cd8fe255-d496-4a55-b6c6-e6953562386d/content",
      maxInd: 8,
      gapHours: 12,
      maxSpeed: 12,
      credit: "Movebank Data Repository – \"Satellite Tracking of Oceanic Loggerhead Turtles in the Mediterranean\" (Chimienti, Blasi, Hochscheid 2020)",
      license: "CC0",
    },
  },
  {
    id: "balena-azzurra",
    name: "Balenottera azzurra",
    icon: "1f40b", // fallback SVG illustration (if the photo is missing)
    color: "#2f6fde",
    habitat: "Oceano Pacifico, California",
    move: "nuotato",
    fact: "È l'animale più grande mai esistito: lunga come 3 autobus e con un cuore grande come un'automobilina!",
    wiki: "Blue_whale",
    crop: { focus: "50% 45%", zoom: 1.6 }, // photo crop inside the map marker
    sound: { file: "Blue whale atlantic1.ogg", author: "NOAA", note: "Accelerato: dal vivo è troppo grave per le nostre orecchie." },
    names: ["Oceano", "Gigante", "Blu", "Abisso", "Tempesta", "Mare", "Azzurra", "Nettuno"],
    source: {
      type: "repo",
      url: REPO + "715d54f1-08ee-45eb-98a7-92c24026ae59/content",
      taxon: "Balaenoptera musculus",
      maxInd: 8,
      gapHours: 8,
      maxSpeed: 20,
      credit: "Movebank Data Repository – \"Blue and fin whales Southern California 2014-2015\" (Irvine, Mate, Palacios et al. 2020)",
      license: "CC0",
    },
  },
  {
    id: "megattera",
    name: "Megattera",
    icon: "1f433", // fallback SVG illustration (if the photo is missing)
    color: "#5b4bd6",
    habitat: "Australia e Antartide",
    move: "nuotato",
    fact: "Le megattere cantano canzoni lunghissime sott'acqua e d'estate nuotano fino all'Antartide per mangiare krill.",
    wiki: "Humpback_whale",
    crop: { focus: "55% 35%", zoom: 1.3 }, // photo crop inside the map marker
    sound: { file: "Humpback-Whale-Song-on-the-Southern-Ocean-Feeding-Grounds-Implications-for-Cultural-Transmission-pone.0079422.s002.oga", note: "Un pezzo della canzone cantata nel 2009 vicino all'Australia." },
    names: ["Melodia", "Salto", "Canto", "Spruzzo", "Coda", "Krill", "Eco", "Bolla"],
    source: {
      type: "repo",
      url: REPO + "aca1254b-7574-4677-a4d0-5fc23415859f/content",
      maxInd: 8,
      gapHours: 12,
      maxSpeed: 20,
      credit: "Movebank Data Repository – \"Australia's east coast humpback whales\" (Andrews-Goff et al. 2023)",
      license: "CC0",
    },
  },
  {
    id: "pinguino-imperatore",
    name: "Pinguino imperatore",
    icon: "1f427", // fallback SVG illustration (if the photo is missing)
    color: "#f2a900",
    habitat: "Oceano Antartico",
    move: "nuotato",
    fact: "Questi sono pinguini giovani al loro primo grande viaggio in mare aperto, lontano dalla colonia dove sono nati.",
    wiki: "Emperor_penguin",
    photo: "Aptenodytes forsteri -Snow Hill Island, Antarctica -juvenile-8c.jpg",
    crop: { focus: "42% 40%", zoom: 1.7 }, // photo crop inside the map marker
    sound: { xc: 689246, start: 0.2, dur: 2.9, highpass: 900, author: "Santiago Imberti", license: "CC BY-NC-SA 4.0" },
    names: ["Pingu", "Frac", "Ghiaccio", "Tuffo", "Polo", "Fiocco", "Brina", "Iceberg"],
    source: {
      type: "repo",
      url: REPO + "4c1e9a5a-9f31-4f45-9ba7-d95f37e2b85b/content",
      maxInd: 8,
      gapHours: 12,
      maxSpeed: 15,
      credit: "Movebank Data Repository – \"Juvenile emperor penguin range…\" (Houstin et al. 2022)",
      license: "CC0",
    },
  },
  {
    id: "elefante",
    name: "Elefante africano",
    icon: "1f418", // fallback SVG illustration (if the photo is missing)
    color: "#8a6d5a",
    habitat: "Parco Etosha, Namibia",
    move: "camminato",
    fact: "Gli elefanti ricordano dove trovare l'acqua anche dopo molti anni, e fanno avanti e indietro tra le pozze.",
    wiki: "African_bush_elephant",
    crop: { focus: "35% 50%", zoom: 1.3 }, // photo crop inside the map marker
    sound: { local: "elefante.mp3", start: 5.8, dur: 5.6, author: "YouTube, «Elephant trumpet»", note: "È il barrito: fa la tromba con la proboscide!" }, // TODO: add channel, license and page (video link)
    names: ["Dumbo", "Tembo", "Zanna", "Savana", "Baobab", "Polvere", "Grande", "Nala"],
    source: {
      type: "repo",
      url: REPO + "b0eb0919-9265-40c5-953c-770abc223e08/content",
      zip: true,
      maxInd: 8,
      gapHours: 12,
      maxSpeed: 15,
      credit: "Movebank Data Repository – \"African elephants in Etosha National Park\" (Tsalyuk et al. 2018)",
      license: "CC BY-NC 4.0",
    },
  },
  {
    id: "zebra",
    name: "Zebra",
    icon: "1f993", // fallback SVG illustration (if the photo is missing)
    color: "#333a44",
    habitat: "Botswana",
    move: "galoppato",
    fact: "Le zebre del Botswana fanno una delle migrazioni più lunghe dell'Africa per trovare erba fresca dopo le piogge.",
    wiki: "Plains_zebra",
    crop: { focus: "40% 42%", zoom: 1.6 }, // photo crop inside the map marker
    sound: { xc: 1059103, author: "Bernard BOUSQUET", license: "CC BY-NC-SA 4.0", note: "Non nitrisce come un cavallo: sembra quasi un cagnolino!" },
    names: ["Strisce", "Zig", "Zag", "Pigiama", "Lampo", "Domino", "Codice", "Barra"],
    source: {
      type: "repo",
      url: REPO + "9672ab98-93db-4943-bbb0-ef1a9435545d/content",
      maxInd: 8,
      gapHours: 6,
      maxSpeed: 40,
      credit: "Movebank Data Repository – \"Migratory Burchell's zebra in northern Botswana\" (Bartlam-Brooks et al.)",
      license: "CC0",
    },
  },
  {
    id: "lupo",
    name: "Lupo",
    icon: "1f43a", // fallback SVG illustration (if the photo is missing)
    color: "#6b7a8f",
    habitat: "Parco di Yellowstone, USA",
    move: "corso",
    fact: "I lupi vivono in branco, come una grande famiglia, e possono percorrere anche 50 km in un giorno.",
    wiki: "Wolf",
    crop: { focus: "62% 40%", zoom: 1.6 }, // photo crop inside the map marker
    sound: { file: "Wolf howls.ogg", author: "U.S. Fish and Wildlife Service" },
    names: ["Akela", "Fang", "Ombra", "Luna", "Grigio", "Artiglio", "Balto", "Stella"],
    source: {
      type: "repo",
      url: REPO + "4640a4f8-4fb3-4415-b8ea-3101050236cb/content",
      maxInd: 8,
      gapHours: 6,
      maxSpeed: 40,
      credit: "Movebank Data Repository – \"Wolves, Stahler, Yellowstone National Park\" [part]",
      license: "CC0",
    },
  },
  {
    id: "giaguaro",
    name: "Giaguaro",
    icon: "1f406", // fallback SVG illustration (if the photo is missing)
    color: "#d98a1f",
    habitat: "Pantanal, Brasile",
    move: "camminato",
    fact: "Il giaguaro è un grande nuotatore: nel Pantanal, la palude più grande del mondo, attraversa fiumi pieni di caimani!",
    wiki: "Jaguar",
    crop: { focus: "75% 45%", zoom: 1.5 }, // photo crop inside the map marker
    sound: { file: "Jaguar saw.flac", note: "Sembra una sega nel legno!" },
    names: ["Macchia", "Onça", "Tigre", "Ambra", "Felix", "Giungla", "Ruggito", "Sole"],
    source: {
      type: "repo",
      url: REPO + "6e6e50c2-5ca9-4092-af15-d3bf967dd8e5/content",
      maxInd: 8,
      gapHours: 6,
      maxSpeed: 30,
      credit: "Movebank Data Repository – \"Movement ecology of the jaguar in the Brazilian Pantanal\"",
      license: "CC0",
    },
  },
  {
    id: "cicogna",
    name: "Cicogna bianca",
    icon: "1f426", // fallback SVG illustration (if the photo is missing)
    color: "#e84f8a",
    habitat: "Dal Kosovo all'Africa",
    move: "volato",
    fact: "Le cicogne migrano ogni anno dall'Europa all'Africa e ritorno, planando sulle correnti d'aria calda senza quasi sbattere le ali.",
    wiki: "White_stork",
    crop: { focus: "68% 48%", zoom: 1.5 }, // photo crop inside the map marker
    sound: { file: "Ciconia ciconia bill-clattering.ogg", start: 8, note: "Non è una voce: sono i becchi che battono!" },
    names: ["Piuma", "Becco", "Nuvola", "Zampalunga", "Bianca", "Volo", "Nido", "Aria"],
    source: {
      type: "repo",
      url: REPO + "ae24a70e-d5b4-482d-90ff-40b849842c25/content",
      maxInd: 8,
      gapHours: 6,
      maxSpeed: 120,
      credit: "Movebank Data Repository – \"LifeTrack White Stork Kosova\" (Kays et al. 2021)",
      license: "CC0",
    },
  },
  {
    id: "aquila-reale",
    name: "Aquila reale",
    icon: "1f985", // fallback SVG illustration (if the photo is missing)
    color: "#a0522d",
    habitat: "Montagne del Nord America",
    move: "volato",
    fact: "L'aquila reale ha una vista 8 volte più potente della nostra: vede un coniglio da più di 3 km!",
    wiki: "Golden_eagle",
    crop: { focus: "55% 45%", zoom: 1.2 }, // photo crop inside the map marker
    sound: { file: "Golden Eagle (Aquila chrysaetos) (W1CDR0001387 BD6).ogg", author: "Lawrence Shove, The British Library" },
    names: ["Regina", "Artemide", "Vetta", "Picco", "Falco", "Cielo", "Orione", "Ali"],
    source: {
      type: "repo",
      url: REPO + "a989c4a6-a66f-4614-84f1-35d7876c63aa/content",
      maxInd: 8,
      gapHours: 12,
      maxSpeed: 120,
      credit: "Movebank Data Repository – \"HawkWatch International Golden Eagles\"",
      license: "CC0",
    },
  },
  {
    id: "albatro",
    name: "Albatro delle Galápagos",
    icon: "1f54a", // fallback SVG illustration (if the photo is missing)
    color: "#14a3b8",
    habitat: "Isole Galápagos e Perù",
    move: "volato",
    fact: "Gli albatri planano sul mare per ore senza battere le ali, sfruttando il vento delle onde.",
    wiki: "Waved_albatross",
    photo: "Phoebastria irrorata -Waved Albatross adult and chick.jpg",
    crop: { focus: "27% 50%", zoom: 1.5 }, // photo crop inside the map marker
    sound: { xc: 236435, start: 61, dur: 20, highpass: 400, author: "Niels Krabbe", license: "CC BY-NC-SA 4.0", note: "Senti i colpi? Sono i becchi della coppia che si corteggia." },
    names: ["Darwin", "Brezza", "Planata", "Isola", "Gabby", "Spuma", "Marea", "Lido"],
    source: {
      type: "live",
      studyId: 2911040,
      sensor: "gps",
      maxInd: 8,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 2911040 \"Galapagos Albatrosses\" (Cruz, Wikelski et al.)",
      license: "Dati pubblici Movebank",
    },
  },
];
