// Catalog of the animals and their data sources (all free and open).
//
// Source types:
//  - "repo"     : CSV from the Movebank Data Repository (open archive, downloaded once by `npm run data`)
//  - "usgs-kml" : KML files from the USGS Alaska Science Center (public domain)
//  - "live"     : Movebank public JSON API, read by the server and refreshed every hour
//  - "movebank" : Movebank API with a free account (MOVEBANK_USER / MOVEBANK_PASSWORD in the .env file)
//  - "movebank-archive" : a finished study read with the same account, downloaded once by `npm run data` (open licenses only: the result is committed)
//
// Useful fields:
//  gapHours   : minimum gap (hours) between two kept points, to slim down the tracks
//  maxInd     : maximum number of individuals to show
//  tags       : shows only these individuals (collar tags), when the study has many
//  minKm      : leaves out who travelled less than this in total (e.g. a collar that fell off and lies on the ground)
//  homeKm     : for animals that don't travel: drops the positions farther than this from their usual place (sensor errors)
//  daily      : ("movebank-archive" only) downloads one position a day per individual, for studies with millions of them
//  since/until: ("movebank-archive" only) first day to download and first day to leave out, "YYYY-MM-DD"
//  drop       : { tag: ["YYYY-MM-DD", ...] } days (UTC) to leave out: sensor errors that maxSpeed can't catch
//  mixedDates : tags whose dates have day and month swapped here and there: only the days from the 13th on are kept, the others can't be trusted
//  maxSpeed   : km/h above which a point is considered a sensor error
//  ref        : ("repo" only) the "reference-data" CSV of the same dataset, which says who is male and who is female
//  sex        : "m" or "f" when the whole dataset is of one sex. Movebank studies need neither: the account API tells
//  taxon      : filters CSV rows by species (when a file contains more than one)
//  wiki       : title of the (English) Wikipedia page to take the photo from
//  photo      : (optional) name of a Wikimedia Commons file to use instead of the photo on the Wikipedia page.
//               Best in landscape format (about 4:3) with the face well inside the frame: the cards are 4:3
//  crop       : { focus: "x% y%", zoom } point of the photo to center in the map marker, and zoom level
//  female     : (optional) { photo, crop } shown for the individuals known to be female: only for species where the difference is evident
//  sound      : (optional) the animal's voice: { file: Wikimedia Commons file, start, dur (seconds), highpass (Hz, cuts wind and rumble),
//               note (shown under the button), author (only if missing on Commons) }
//               or, from xeno-canto.org, { xc: number, author, license, start, dur, ... } ("ND" licenses forbid changes: add asIs: true,
//               which keeps the whole MP3, or only the part between start and dur, without touching it). slow: 10 = ten times slower, to hear the ultrasounds of bats
//               or, from the Animal Sound Archive of the Berlin museum (tierstimmenarchiv.de), { tsa: record id without "TSA:", author, license, start, dur, ... }
//               or, for any other recording, { local: file in scripts/sounds/, author, license, page, start, dur, ... }, see scripts/sounds.mjs
//  live       : (optional) for a dataset of the past ("repo", "usgs-kml"): a "live" or "movebank" source of the same species, same fields as
//               `source`. The species then has two cards: who transmits now is live, the others stay in "Grandi viaggi del passato"
//  icon       : Twemoji illustration code (SVG), used on the map only if the photo is missing

import { ARCHIVE } from "./animals.archive.mjs"; // hundreds of other species, in a more compact form

const REPO = "https://datarepository.movebank.org/server/api/core/bitstreams/";

const MAIN = [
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
    sound: { tsa: "Ursus_maritimus_V_2132_10_1", start: 6, dur: 10, highpass: 80, author: "Günter Tembrock / Tierstimmenarchiv", license: "CC BY-NC-SA 4.0" },
    names: ["Nanuk", "Aurora", "Neve", "Kira", "Luna", "Siku", "Bianca", "Tundra"],
    source: {
      type: "usgs-kml",
      base: "https://alaska.usgs.gov/products/data/tracking/PolarBear_satellite_location_data_southernBeaufortSea_1985_2015/",
      index: "https://alaska.usgs.gov/products/data/tracking/tracking.php?groupid=13",
      sex: "f", // the USGS page says they are all adult females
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
      license: "CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)",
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
    name: "Cicogna bianca",
    icon: "1f426", // fallback SVG illustration (if the photo is missing)
    color: "#d6336c",
    habitat: "Dalla Baviera alla Spagna",
    move: "volato",
    fact: "Queste cicogne vivono in Baviera e d'inverno volano verso sud. Oggi molte si fermano in Spagna invece di arrivare fino in Africa!",
    wiki: "White_stork",
    crop: { focus: "68% 48%", zoom: 1.5 }, // photo crop inside the map marker
    sound: { file: "Ciconia ciconia bill-clattering.ogg", start: 8, note: "Non è una voce: sono i becchi che battono!" },
    names: ["Lulù", "Gioia", "Fiocco", "Becco", "Piuma", "Nuvola", "Volo", "Nido", "Aria", "Zampa", "Campanile", "Cielo"],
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
      license: "CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)",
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
      license: "CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/)",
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
    sound: { tsa: "Haliaeetus_leucocephalus_Lue_59_4_1", start: 0, dur: 8.8, highpass: 500, note: "Eccola senza doppiaggio: è proprio la sua voce!", author: "Hans Lütgens / Tierstimmenarchiv", license: "CC BY-SA 4.0" },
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
      license: "CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/)",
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
      license: "CC0",
    },
  },
  {
    id: "cigno",
    name: "Cigno minore",
    icon: "1f9a2", // fallback SVG illustration (if the photo is missing)
    color: "#5c7cfa",
    habitat: "Dall'Alaska alla California e all'Atlantico",
    move: "volato",
    fact: "D'estate vive nella tundra dell'Artico e d'inverno vola per migliaia di chilometri verso laghi più caldi.",
    wiki: "Tundra_swan",
    crop: { focus: "16% 28%", zoom: 1.4 }, // photo crop inside the map marker
    sound: { tsa: "Cygnus_columbianus_V_1304_1_1", start: 10, dur: 10, highpass: 250, author: "Michael Schubert / Tierstimmenarchiv", license: "CC BY-NC-SA 4.0" },
    names: ["Neve", "Piuma", "Lago", "Perla", "Seta"],
    source: {
      type: "movebank-archive",
      studyId: 446053425,
      sensorTypeId: 82798, // Argos
      tags: ["TUSW_KZ10", "TUSW_KZ8", "TUSW_YK10", "TUSW_NS5", "TUSW_NS8", "TUSW_NS7", "TUSW_KS4", "TUSW_CB1"],
      gapHours: 12,
      maxSpeed: 100,
      maxPoints: 700,
      credit: "Ely C.R., Terenzi J., Tibbitts T.L., Douglas D.C. (2020), \"Tracking data for Tundra Swans (Cygnus columbianus)\", U.S. Geological Survey, https://doi.org/10.5066/P9KBR79C – Movebank, studio \"tundraSwan_USGS_ASC_argos\" (ID 446053425). Tracce semplificate, nomi inventati.",
      license: "CC0",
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
      license: "CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/)",
    },
  },
  {
    id: "rapaci-africa",
    name: "Aquila giocoliera",
    icon: "1f985", // fallback SVG illustration (if the photo is missing)
    color: "#b91c1c",
    habitat: "Sudafrica e Mozambico",
    move: "volato",
    fact: "L'aquila giocoliera fa acrobazie in volo come un giocoliere!",
    wiki: "Bateleur",
    crop: { focus: "45% 38%", zoom: 2.2 }, // photo crop inside the map marker
    sound: { xc: 940364, start: 1.4, highpass: 300, author: "Vikram", license: "CC BY-NC-SA 4.0" },
    names: ["Giocoliere", "Acrobata", "Savana", "Baobab"],
    source: {
      type: "movebank", // requires the free account (MOVEBANK_USER / MOVEBANK_PASSWORD in .env)
      studyId: 1941203363,
      sensorTypeId: 653, // GPS
      taxon: "Terathopius ecaudatus", // the study also has a white-headed vulture and tawny eagles, with too few positions to be live
      days: 30,
      maxInd: 4,
      gapHours: 3,
      maxSpeed: 120,
      credit: "Movebank – Study 1941203363 \"South Africa vultures VfA MPIAB\" (MPI of Animal Behavior)",
      license: "CC0",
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
    sound: { inat: "479688.wav", page: "https://www.inaturalist.org/observations/123028634", start: 6.5, dur: 18, note: "Una tartaruga che ringhia: chi l'avrebbe detto?", author: "Daniel Arias-Cruzatty", license: "CC BY-NC 4.0" },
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
      license: "CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)",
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
      license: "CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/)",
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
    sound: { tsa: "Plegadis_falcinellus_Lue_62_1_1", start: 0, dur: 7.3, highpass: 200, author: "Hans Lütgens / Tierstimmenarchiv", license: "CC BY-SA 4.0" },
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
      license: "CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/)",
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
      license: "CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/)",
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
      license: "CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)",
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
      license: "CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/)",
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
    female: { photo: "Femmina Falco Grillaio 5555.jpg", crop: { focus: "61% 5%", zoom: 1.7 } }, // brown and spotted, without the grey head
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
      license: "CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/)",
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
      license: "CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/)",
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
      license: "CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)",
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
      license: "CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)",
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
      license: "CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/)",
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
      license: "CC0",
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
      license: "CC0",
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
      license: "CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/)",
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
      license: "CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/)",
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
      ref: REPO + "955baa76-7eb0-4e08-8d3c-f8a424d72c0b/content",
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
      ref: REPO + "2886e8dc-f94f-41e8-9bd1-82f29f862ea7/content",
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
      ref: REPO + "b1e098cf-cafa-447e-9338-9079b093fbd5/content",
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
      ref: REPO + "fd8ea925-8d82-43ba-8782-7c94fa8524ef/content",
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
    sound: { tsa: "Loxodonta_africana_S_496_1_1", start: 11.2, dur: 9.3, highpass: 80, note: "È il barrito: fa la tromba con la proboscide!", author: "Günter Tembrock / Tierstimmenarchiv", license: "CC BY-NC-SA 4.0" },
    names: ["Dumbo", "Tembo", "Zanna", "Savana", "Baobab", "Polvere", "Grande", "Acacia"],
    source: {
      type: "repo",
      url: REPO + "b0eb0919-9265-40c5-953c-770abc223e08/content",
      ref: REPO + "a6b84691-a1e1-4cc5-a3d3-4bed21d6d670/content",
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
      ref: REPO + "2f9f6e10-d570-4f83-bee8-98acf20ec8c2/content",
      maxInd: 8,
      gapHours: 6,
      maxSpeed: 40,
      credit: "Movebank Data Repository – \"Migratory Burchell's zebra in northern Botswana\" (Bartlam-Brooks et al.)",
      license: "CC0",
    },
  },
  {
    id: "leone",
    name: "Leone",
    icon: "1f981", // fallback SVG illustration (if the photo is missing)
    color: "#c8922e",
    habitat: "Kalahari, Botswana",
    move: "camminato",
    fact: "Nel Kalahari le prede sono poche e sparse: per trovarle un leone può camminare anche 48 km in un giorno solo!",
    wiki: "Lion",
    crop: { focus: "39% 42%", zoom: 1.6 }, // photo crop inside the map marker
    female: { photo: "A lioness aproaching towards us.jpg", crop: { focus: "50% 10%", zoom: 2.2 } }, // no mane
    sound: { tsa: "Panthera_leo_V_2117_19_2", start: 4.8, dur: 16.4, highpass: 60, note: "Questo leone viveva in uno zoo: ruggisce proprio come i suoi cugini liberi.", author: "Günter Tembrock / Tierstimmenarchiv", license: "CC BY-NC-SA 4.0" },
    names: ["Savana", "Tau", "Kalahari", "Duna", "Zampa", "Acacia", "Tramonto", "Sabbia"],
    source: {
      type: "movebank-archive",
      studyId: 3809257699,
      taxon: "Panthera leo",
      sensorTypeId: 653,
      maxInd: 8,
      gapHours: 6,
      maxSpeed: 30,
      credit: "MacFarlane K. (2014), \"The ecology and management of Kalahari lions in a conflict area in central Botswana\", tesi, Australian National University, https://doi.org/10.25911/5d78d54c1a50c – Movebank, studio \"African lions in Central Kalahari Botswana\" (ID 3809257699), consultato a dicembre 2026. Tracce semplificate, nomi inventati.",
      license: "CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)",
    },
  },
  {
    id: "bisonte",
    name: "Bisonte americano",
    icon: "1f9ac", // fallback SVG illustration (if the photo is missing)
    color: "#8b5a3c",
    habitat: "Praterie del Missouri, USA",
    move: "camminato",
    fact: "Il bisonte è l'animale terrestre più pesante del Nord America: un maschio può pesare quasi una tonnellata, ma corre più veloce di te!",
    wiki: "American_bison",
    crop: { focus: "72% 48%", zoom: 1.6 }, // photo crop inside the map marker
    sound: { local: "bisonte.mp3", dur: 11, author: "National Park Service / Shan Burson", license: "Public domain", page: "https://www.nps.gov/yell/learn/photosmultimedia/sounds-bison.htm", note: "Sembra un leone? È un bisonte che fa sapere a tutti che c'è!" },
    names: ["Prateria", "Nuvola", "Tuono", "Cannella", "Trifoglio", "Vento", "Cometa", "Quercia"],
    source: {
      type: "movebank-archive", // the last collar went silent on 26 October 2026: if they transmit again, add a `live` source
      studyId: 8019591,
      taxon: "Bison bison",
      sensorTypeId: 653,
      since: "2025-08-01",
      minKm: 100,
      maxInd: 8,
      gapHours: 6,
      maxSpeed: 40,
      credit: "Movebank – studio \"Missouri Bison Tracking Project\" (ID 8019591), Stephen Blake; collari del Max Planck Institute, con The Nature Conservancy e Missouri Department of Natural Resources. Consultato a dicembre 2026. Tracce semplificate, nomi inventati.",
      license: "CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)",
    },
  },
  {
    id: "cervo",
    name: "Cervo dalla coda bianca",
    icon: "1f98c", // fallback SVG illustration (if the photo is missing)
    color: "#a8672f",
    habitat: "Saint Louis, USA",
    move: "camminato",
    fact: "Quando si spaventa alza la coda: sotto è tutta bianca, come una bandierina che avvisa gli altri del pericolo!",
    wiki: "White-tailed_deer",
    photo: "White tailed doe odocoileus virginianus standing alertly in low brush and looking.jpg", // a female, like the one on the map
    crop: { focus: "40% 8%", zoom: 2.2 }, // photo crop inside the map marker
    sound: { inat: "2181228.wav", page: "https://www.inaturalist.org/observations/405114921", start: 0, dur: 7.7, highpass: 200, note: "Sbuffa forte per avvisare gli altri: attenzione, pericolo!", author: "Don Abrams", license: "CC BY-NC 4.0" },
    names: ["Ghianda", "Foglia", "Castagna", "Radura"],
    source: {
      type: "movebank-archive", // the collar still transmits, but it has not moved since the first days of October 2026
      studyId: 1605024900,
      sensorTypeId: 653, // GPS
      taxon: "Odocoileus virginianus",
      since: "2026-03-12",
      until: "2026-10-03",
      maxInd: 6,
      gapHours: 2,
      maxSpeed: 50,
      credit: "Movebank – Study 1605024900 \"Forest Park Living Lab\"",
      license: "CC0",
    },
  },
  {
    id: "cormorano",
    name: "Cormorano di Brandt",
    icon: "1f426", // fallback SVG illustration (if the photo is missing)
    color: "#2563a8",
    habitat: "Costa del Pacifico, Canada e USA",
    move: "volato",
    fact: "È un sub bravissimo: si tuffa e insegue i pesci sott'acqua spingendosi con le zampe palmate!",
    wiki: "Brandt's_cormorant",
    crop: { focus: "38% 6%", zoom: 1.6 }, // photo crop inside the map marker
    sound: { xc: 560035, start: 2, dur: 15, highpass: 200, author: "Paul Marvin", license: "CC BY-NC-SA 4.0", note: "Non canta: brontola! Qui è in mezzo alla sua colonia." },
    names: ["Tuffo", "Scoglio", "Alga", "Spruzzo", "Marea", "Corrente", "Boa", "Salsedine"],
    source: {
      type: "movebank-archive",
      studyId: 3066962629,
      sensorTypeId: 653,
      taxon: "Phalacrocorax penicillatus",
      tags: ["112802260", "112802259", "112802267", "112802255", "112802258", "112802273", "112802279", "112802256"], // of 30 birds, the longest journeys
      gapHours: 3,
      maxSpeed: 90,
      credit: "Canadian Wildlife Service, Environment and Climate Change Canada (G. McClelland) – Movebank, studio \"Brandt's Cormorant BRAC, Salish Sea BC Canada (GPS)\" (ID 3066962629). Tracce semplificate, nomi inventati.",
      license: "CC0",
    },
  },
  {
    id: "volpe-artica",
    name: "Volpe artica",
    icon: "1f98a", // fallback SVG illustration (if the photo is missing)
    color: "#5b8fb0",
    habitat: "Isola di Bylot, Canada",
    move: "camminato",
    fact: "È piccola come un gatto grande, ma cammina tantissimo sul mare ghiacciato: alcune di queste volpi sono arrivate a più di 1.000 km da casa!",
    wiki: "Arctic_fox",
    photo: "Sleepy Arctic Fox (41624435701).jpg",
    crop: { focus: "15% 52%", zoom: 1.3 }, // photo crop inside the map marker
    sound: { tsa: "Alopex_lagopus_DIG_24_20_0", start: 0.2, dur: 11, highpass: 200, author: "Karl-Heinz Frommolt / Tierstimmenarchiv", license: "CC BY-NC-SA 4.0" },
    names: ["Fiocco", "Brina", "Ghiaccio", "Nebbia", "Boreale", "Pepita", "Batuffolo", "Artico"],
    source: {
      type: "movebank-archive",
      studyId: 942774711,
      sensorTypeId: 82798, // Argos: less precise than GPS, errors up to some km
      taxon: "Vulpes lagopus",
      tags: ["OORO", "BOBJ", "BORJ", "BRRO", "BROB", "VOOB", "JVRB", "JRJO"], // of 170 foxes, long journeys without big gaps
      gapHours: 20,
      maxSpeed: 8,
      credit: "Berteaux D. (2021), Movebank – studio \"Arctic fox Bylot - Argos tracking\" (ID 942774711), https://www.doi.org/10.5441/001/1.3gg33bd4. Tracce semplificate, nomi inventati.",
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
    names: ["Akela", "Fang", "Ombra", "Luna", "Grigio", "Artiglio", "Bosco", "Stella"],
    source: {
      type: "repo",
      url: REPO + "4640a4f8-4fb3-4415-b8ea-3101050236cb/content",
      ref: REPO + "af08602e-e6f9-4890-81f8-595473165a6b/content",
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
    sound: { inat: "1131567.m4a", page: "https://www.inaturalist.org/observations/229182043", start: 0.4, dur: 8, highpass: 60, note: "Sembra una sega nel legno!", author: "sea-kangaroo", license: "CC BY-NC 4.0" },
    names: ["Macchia", "Onça", "Tigre", "Ambra", "Felix", "Giungla", "Ruggito", "Sole"],
    source: {
      type: "repo",
      url: REPO + "6e6e50c2-5ca9-4092-af15-d3bf967dd8e5/content",
      ref: REPO + "36c08be6-c879-4655-aebc-f9eafc4df17c/content",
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
    names: ["Piuma", "Becco", "Nuvola", "Zampalunga", "Campanile", "Volo", "Nido", "Aria"],
    source: {
      type: "repo",
      url: REPO + "ae24a70e-d5b4-482d-90ff-40b849842c25/content",
      ref: REPO + "da77d56d-3b83-450e-9433-b76e96a5e490/content",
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
    names: ["Roccia", "Artemide", "Vetta", "Picco", "Falco", "Cielo", "Orione", "Ali"],
    source: {
      type: "repo",
      url: REPO + "a989c4a6-a66f-4614-84f1-35d7876c63aa/content",
      ref: REPO + "05e7ce68-7ffc-4f6d-a83f-d2ffb713f8b5/content",
      maxInd: 8,
      drop: { "11515a": ["2005-10-17"] },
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
      license: "CC0",
    },
  },
];

// Group of each animal in the filter of the home page: whoever is not listed here is a bird
const GROUPS = {
  mammiferi: ["orso-polare", "elefante", "zebra", "leone", "bisonte", "cervo", "volpe-artica", "lupo", "giaguaro"],
  mare: ["tartaruga-caretta", "balena-azzurra", "megattera"],
  rettili: ["tartaruga-galapagos"],
};
const groupOf = (id) => Object.keys(GROUPS).find((g) => GROUPS[g].includes(id)) || "uccelli";

export const ANIMALS = [...MAIN.map((a) => ({ group: groupOf(a.id), ...a })), ...ARCHIVE];
