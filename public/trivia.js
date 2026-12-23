// Fun facts for each kind of animal, shown by the "💡 Curiosità" button (UI text, so it stays Italian).
// One entry per animal id of animals.config.mjs:
//   id    : identity card   [emoji, label, value] × 4
//   facts : short stories   [emoji, title, text] × 6 (a bit more than one phone screen)
//   name  : (optional) title, when the catalog name doesn't fit
// An animal without an entry simply has no button.

const CICOGNA = {
  name: "Cicogna bianca",
  id: [["⚖️", "Peso", "2,5–4,5 kg"], ["🪽", "Apertura alare", "circa 2 metri"], ["🎂", "Quanto vive", "anche più di 30 anni"], ["🍽️", "Cosa mangia", "insetti, rane, lombrichi, topolini"]],
  facts: [
    ["🥁", "Parla battendo il becco", "La cicogna adulta è quasi muta. Per salutarsi le coppie rovesciano la testa all'indietro e battono il becco velocissime: sembra il suono delle nacchere!"],
    ["🏠", "Un nido pesantissimo", "Ogni anno torna quasi sempre allo stesso nido e aggiunge rami. Dopo molti anni può essere largo più di un metro e mezzo e pesare centinaia di chili."],
    ["🏹", "La cicogna con la freccia", "Nel 1822 in Germania arrivò una cicogna con una freccia africana infilata nel collo. Fu una delle prime prove che d'inverno questi uccelli volano fino in Africa!"],
    ["🌡️", "L'ascensore d'aria", "Sale in cerchio dentro le colonne d'aria calda e poi plana lontano, quasi senza battere le ali. Sul mare l'aria calda non sale: per questo fa il giro da Gibilterra o dal Bosforo."],
    ["🐦‍⬛", "Da piccola ha il becco nero", "I cicognini nascono con becco e zampe scuri. Diventano rosso vivo solo crescendo, grazie ai pigmenti del cibo."],
    ["💦", "Zampe con l'aria condizionata", "Quando fa troppo caldo si fa la pipì sulle zampe! Il liquido evapora e le rinfresca, un po' come il nostro sudore."],
  ],
};

export const TRIVIA = {
  "orso-polare": {
    id: [["⚖️", "Peso", "maschi 300–700 kg, femmine la metà"], ["📏", "Lunghezza", "2–2,5 metri"], ["🎂", "Quanto vive", "circa 25 anni"], ["🍽️", "Cosa mangia", "soprattutto foche"]],
    facts: [
      ["🖤", "Sotto è tutto nero", "Il suo pelo non è bianco: ogni pelo è trasparente e vuoto come una cannuccia, e riflette la luce della neve. La pelle, sotto, è nera!"],
      ["🏊", "Nuotatore da record", "Proprio nel mare di Beaufort gli scienziati hanno seguito un'orsa che ha nuotato per nove giorni di fila: 687 chilometri senza mai fermarsi."],
      ["👃", "Un naso incredibile", "Sente l'odore di una foca a più di un chilometro di distanza, anche quando è nascosta sotto la neve."],
      ["🐾", "Zampe come racchette da neve", "Le zampe sono larghe fino a 30 centimetri: distribuiscono il peso sul ghiaccio sottile e in acqua fanno da pagaie."],
      ["🍼", "Alla nascita è minuscolo", "Un cucciolo appena nato pesa poco più di mezzo chilo, come un porcellino d'India. Cresce al caldo in una tana di neve bevendo un latte grassissimo."],
      ["🐧", "Non ha mai visto un pinguino", "Gli orsi polari vivono intorno al Polo Nord, i pinguini nella metà sud del mondo. In natura non si incontrano mai!"],
    ],
  },
  avvoltoio: {
    id: [["⚖️", "Peso", "1–2,4 kg"], ["🪽", "Apertura alare", "1,6–1,8 metri"], ["🎂", "Quanto vive", "anche più di 15 anni"], ["🍽️", "Cosa mangia", "animali già morti"]],
    facts: [
      ["👃", "Trova il cibo col naso", "Quasi tutti gli uccelli sentono poco gli odori. Lui invece fiuta una carcassa anche sotto gli alberi fitti, dove dall'alto non si vede niente."],
      ["🧼", "Pelato per restare pulito", "La testa senza piume sembra buffa, ma è comodissima: quando mangia, lo sporco non resta attaccato e il sole la disinfetta."],
      ["🤫", "Non sa cantare", "Gli manca l'organo che gli altri uccelli usano per la voce: sa fare soltanto soffi e grugniti."],
      ["🤢", "Difesa puzzolente", "Se un predatore si avvicina troppo, gli vomita addosso! L'odore è così terribile che di solito basta per farlo scappare."],
      ["✌️", "Vola a forma di V", "Tiene le ali un po' sollevate, come una V, e dondola da una parte all'altra. È il trucco per riconoscerlo da lontano."],
      ["🧹", "Lo spazzino della natura", "Mangiando gli animali morti ripulisce campi e strade. I suoi succhi gastrici fortissimi distruggono molti microbi pericolosi."],
    ],
  },
  gabbiano: {
    id: [["⚖️", "Peso", "0,7–1 kg"], ["🪽", "Apertura alare", "1,2–1,5 metri"], ["🎂", "Quanto vive", "anche più di 30 anni"], ["🍽️", "Cosa mangia", "pesci, granchi, insetti e un po' di tutto"]],
    facts: [
      ["🔴", "Il pulsante della pappa", "Vedi la macchia rossa sul becco giallo? I pulcini ci picchiettano sopra e il genitore fa uscire il cibo. Funziona proprio come un campanello!"],
      ["🧂", "Beve acqua di mare", "Sopra gli occhi ha due ghiandole speciali che tolgono il sale dal sangue. Poi il sale esce in goccioline dal naso."],
      ["💃", "La danza della pioggia", "A volte batte i piedi veloce veloce sull'erba. Le vibrazioni somigliano alla pioggia: i lombrichi salgono in superficie… e gnam!"],
      ["🧥", "Quattro anni per vestirsi da grande", "Da giovane è tutto marrone a macchioline. Cambia piume un po' alla volta e diventa bianco e grigio scuro solo verso i quattro anni."],
      ["🦵", "Si riconosce dalle zampe", "I gabbiani di questo gruppo vengono da una colonia dove vivono insieme due specie: lo zafferano ha le zampe gialle, il gabbiano reale nordico le ha rosa."],
      ["🔋", "Uno zainetto a energia solare", "Il suo GPS pesa pochi grammi e si ricarica con il sole. Per questo può raccontarci i viaggi dello stesso gabbiano per anni."],
    ],
  },
  "cicogna-live": CICOGNA,
  cicogna: CICOGNA,
  fenicottero: {
    id: [["⚖️", "Peso", "2–4 kg"], ["📏", "Altezza", "1,1–1,5 metri"], ["🎂", "Quanto vive", "30–40 anni, e anche di più"], ["🍽️", "Cosa mangia", "gamberetti, alghe, larve"]],
    facts: [
      ["🩶", "Nasce grigio", "I pulcini sono grigi! Il rosa arriva dopo due o tre anni, grazie ai coloranti naturali contenuti nei gamberetti e nelle alghe che mangia."],
      ["🙃", "Mangia a testa in giù", "Infila il becco nell'acqua al contrario e lo usa come un colino: la lingua pompa l'acqua dentro e fuori e il cibo resta intrappolato."],
      ["🦵", "Quello non è il ginocchio", "La parte che si piega all'indietro a metà zampa è la caviglia. Il ginocchio vero è più in alto, nascosto tra le piume."],
      ["🥛", "Un latte rosso", "Mamma e papà danno ai piccoli un \"latte\" rosso prodotto nella gola. È così nutriente che, mentre allevano i pulcini, i genitori possono diventare più pallidi."],
      ["🩰", "Ballano tutti insieme", "Per trovare un compagno, centinaia di fenicotteri marciano in gruppo, girano la testa e aprono le ali nello stesso momento. Sembra una coreografia!"],
      ["🇮🇹", "Vive anche in Italia", "Si può vedere in Sardegna, nel delta del Po, in Toscana e in Puglia. A Cagliari nidifica vicinissimo alla città."],
    ],
  },
  "aquila-calva": {
    id: [["⚖️", "Peso", "3–6,5 kg"], ["🪽", "Apertura alare", "1,8–2,3 metri"], ["🎂", "Quanto vive", "20–30 anni"], ["🍽️", "Cosa mangia", "pesci, uccelli acquatici, carogne"]],
    facts: [
      ["👴", "Non è affatto calva", "In inglese si chiama \"bald eagle\", che oggi vuol dire aquila calva. Ma la testa è piena di piume: \"bald\" un tempo indicava anche una macchia bianca."],
      ["🎨", "La testa bianca arriva dopo", "I giovani sono tutti marroni. La testa e la coda diventano bianche solo verso i cinque anni."],
      ["🏰", "Il nido più grande", "Un nido trovato in Florida era largo quasi 3 metri e profondo 6. Pesava più di due tonnellate, come un'automobile grande!"],
      ["🎬", "Al cinema è doppiata", "Il suo verso vero è un fischio acuto e un po' tremolante. Nei film spesso usano al suo posto il grido di un altro rapace, la poiana codarossa."],
      ["🏴‍☠️", "Un po' pirata", "Quando può, ruba il pesce agli altri: insegue il falco pescatore finché lascia cadere la preda e la prende al volo."],
      ["💚", "Salvata in tempo", "Negli anni Sessanta un pesticida, il DDT, rendeva fragili le sue uova e stava scomparendo. Dopo il divieto è tornata: una bella vittoria per la natura."],
    ],
  },
  nibbio: {
    id: [["⚖️", "Peso", "0,8–1,3 kg"], ["🪽", "Apertura alare", "1,6–1,8 metri"], ["🎂", "Quanto vive", "anche più di 20 anni"], ["🍽️", "Cosa mangia", "carogne, topolini, lombrichi"]],
    facts: [
      ["✂️", "La coda è un timone", "Gira la coda a forbice da una parte e dall'altra per curvare nell'aria. Guardala bene: non sta ferma un attimo!"],
      ["🪁", "Ha dato il nome all'aquilone", "In inglese \"kite\" vuol dire sia nibbio sia aquilone: il giocattolo si chiama così proprio perché resta sospeso nel cielo come lui."],
      ["🧸", "Un nido pieno di sorprese", "Arreda il nido con stracci, carta, plastica e a volte perfino con giocattoli. In Inghilterra, secoli fa, si diceva di stare attenti al bucato steso!"],
      ["🏙️", "Spazzino di Londra", "Nel Medioevo i nibbi volavano sopra le strade di Londra e mangiavano i rifiuti. Erano così utili che la legge li proteggeva."],
      ["🪱", "Rapace, ma non troppo", "Sembra un grande cacciatore, ma ha zampe piuttosto deboli. Spesso si accontenta di carogne e, quando piove, di lombrichi."],
      ["🇮🇹", "Un tesoro della Basilicata", "In Italia la regione con più nibbi reali è la Basilicata. D'inverno arrivano ospiti dal nord e dormono in gruppo sugli stessi alberi."],
    ],
  },
  cigno: {
    id: [["⚖️", "Peso", "4–10 kg"], ["🪽", "Apertura alare", "1,7–2,1 metri"], ["🎂", "Quanto vive", "anche più di 20 anni"], ["🍽️", "Cosa mangia", "piante d'acqua, tuberi, chicchi"]],
    facts: [
      ["🪶", "Venticinquemila piume", "Qualcuno ha avuto la pazienza di contarle tutte: un cigno minore americano ne aveva più di 25.000! La maggior parte è su testa e collo."],
      ["🟡", "Il becco è una carta d'identità", "Nei cigni che vivono in Europa le macchie gialle sul becco sono diverse per ognuno. Gli scienziati imparano a riconoscerli guardandoli in faccia."],
      ["👨‍👩‍👧‍👦", "In viaggio con la famiglia", "I piccoli fanno il primo lungo viaggio con mamma e papà e restano con loro tutto l'inverno. Così imparano la strada."],
      ["🩶", "Il brutto anatroccolo", "I giovani cigni sono davvero grigi, come nella fiaba. Diventano bianchi durante il primo anno e mezzo di vita."],
      ["🍑", "Sedere all'aria", "Per mangiare le piante sul fondo infila testa e collo sott'acqua e lascia fuori solo la coda. Il collo lungo gli serve proprio a questo."],
      ["💤", "Un letto che galleggia", "D'inverno dorme spesso sull'acqua, con la testa sotto l'ala: lì è più difficile per una volpe o un coyote avvicinarsi."],
    ],
  },
  "oca-delle-nevi": {
    id: [["⚖️", "Peso", "2–3,5 kg"], ["🪽", "Apertura alare", "1,3–1,6 metri"], ["🎂", "Quanto vive", "anche più di 20 anni"], ["🍽️", "Cosa mangia", "erba, radici, chicchi"]],
    facts: [
      ["💙", "Bianca oppure blu", "Alcune oche delle nevi sono grigio-blu con la testa bianca. Per molto tempo si pensò che fossero una specie diversa, invece sono sorelle!"],
      ["😁", "Sembra che sorrida", "Ai lati del becco ha una striscia nera con i bordi seghettati. Serve a strappare radici, ma le dà un'aria da furbetta."],
      ["🐣", "Piccoli gran camminatori", "I pulcini lasciano il nido il giorno dopo la nascita. Con i genitori possono camminare per decine di chilometri in cerca di erba fresca."],
      ["🦉", "Una vicina pericolosa… e utile", "A volte fa il nido vicino a quello del gufo delle nevi. Il gufo tiene lontane le volpi, e così protegge anche le uova delle oche."],
      ["🟠", "Faccia arrugginita", "Se la testa sembra arancione non è malata: scava nel fango ricco di ferro e le piume si macchiano di ruggine."],
      ["🌨️", "Una nevicata al contrario", "In viaggio si ritrovano in stormi di decine di migliaia. Quando si alzano in volo tutte insieme sembra che la neve salga verso il cielo."],
    ],
  },
  "rapaci-africa": {
    id: [["⚖️", "Peso", "2–3 kg"], ["🪽", "Apertura alare", "1,6–1,9 metri"], ["🎂", "Quanto vive", "oltre 20 anni"], ["🍽️", "Cosa mangia", "carogne, serpenti, piccoli animali"]],
    facts: [
      ["🎪", "Un nome da circo", "Il suo nome francese, \"bateleur\", vuol dire saltimbanco. In volo si inclina da un lato all'altro, come un equilibrista che cammina sul filo."],
      ["✂️", "Quasi senza coda", "La coda è così corta che in volo le zampe spuntano fuori! Per curvare non può usarla, quindi piega le ali."],
      ["😳", "Una faccia che cambia colore", "La pelle del muso è rossa e brillante. Quando l'aquila è agitata o rilassata può diventare più accesa o più pallida."],
      ["🟤", "Ci mette anni a colorarsi", "I giovani sono marroni con il muso verdastro. Per diventare neri, rossi e bianchi come i genitori servono sei o sette anni."],
      ["✈️", "Sempre in volo", "Passa in aria gran parte della giornata e percorre anche centinaia di chilometri, planando basso in cerca di cibo."],
      ["🥚", "Un solo uovo", "Ogni volta la coppia depone un solo uovo e cura il piccolo per mesi. Anche per questo è una specie in pericolo, da proteggere."],
    ],
  },
  "tartaruga-galapagos": {
    id: [["⚖️", "Peso", "fino a 250 kg e oltre"], ["📏", "Lunghezza", "fino a 1,5 metri"], ["🎂", "Quanto vive", "più di 100 anni"], ["🍽️", "Cosa mangia", "erba, foglie, frutti, cactus"]],
    facts: [
      ["🏝️", "Le isole hanno il suo nome", "\"Galápago\" è un'antica parola spagnola legata alle tartarughe. I marinai chiamarono così le isole perché ne erano piene."],
      ["⏳", "Un anno senza mangiare", "Può resistere fino a un anno senza cibo né acqua, usando le riserve di grasso e di acqua che ha nel corpo."],
      ["🐴", "Gusci a cupola o a sella", "Dove c'è tanta erba il guscio è tondo come una cupola. Sulle isole aride è rialzato davanti, così il collo si allunga fino ai cactus."],
      ["😴", "Campionessa di pisolini", "Riposa anche 16 ore al giorno. Le piace stare a mollo nelle pozze di fango, che la proteggono da freddo e zanzare."],
      ["🌱", "La giardiniera delle isole", "Mangia i frutti in un posto e lascia i semi, con la cacca, da un'altra parte. Così pianta nuovi alberi lungo il cammino!"],
      ["👴", "Il super papà Diego", "Sull'isola di Española erano rimaste solo 14 tartarughe. Una di quelle che hanno salvato la specie, Diego, ha avuto centinaia di figli!"],
    ],
  },
  spatola: {
    id: [["⚖️", "Peso", "1,1–2 kg"], ["🪽", "Apertura alare", "1,2–1,35 metri"], ["🎂", "Quanto vive", "anche più di 25 anni"], ["🍽️", "Cosa mangia", "pesciolini, gamberetti, insetti d'acqua"]],
    facts: [
      ["🥄", "Un cucchiaio che sente", "La punta del becco è sensibilissima. Anche nell'acqua torbida, appena tocca un pesciolino il becco si chiude di scatto."],
      ["🐣", "Il cucchiaio cresce dopo", "I pulcini nascono con un beccuccio corto e normale. La forma a cucchiaio arriva poco a poco, nelle prime settimane."],
      ["👑", "Pronta per la festa", "In primavera gli adulti mettono il vestito elegante: un ciuffo di piume lunghe sulla testa e una sfumatura gialla sul petto."],
      ["📏", "Vola col collo dritto", "Gli aironi volano col collo piegato a S. La spatola invece lo tiene ben teso: così la riconosci anche da lontano."],
      ["🤐", "Un uccello silenzioso", "Non canta quasi mai. Quando è emozionata, però, sbatte il becco come fanno le cicogne."],
      ["🇮🇹", "È tornata in Italia", "Ha ricominciato a fare il nido da noi nel 1989, nelle Valli di Comacchio. D'inverno si può incontrare anche in Sardegna."],
    ],
  },
  mignattaio: {
    id: [["⚖️", "Peso", "500–800 grammi"], ["🪽", "Apertura alare", "80–105 cm"], ["🎂", "Quanto vive", "fino a circa 20 anni"], ["🍽️", "Cosa mangia", "insetti, lumachine, sanguisughe"]],
    facts: [
      ["🩸", "Da dove viene il nome", "\"Mignatta\" è un altro nome della sanguisuga. Il mignattaio si chiama così perché mangia anche quelle!"],
      ["🌈", "Piume che cambiano colore", "Il verde e il viola non sono una tinta: le piume riflettono la luce in modo speciale, come una bolla di sapone. All'ombra sembra quasi nero."],
      ["🌙", "Un becco a falce", "Il becco curvo gli permette di frugare nel fango. Il suo nome scientifico, Plegadis, viene proprio dalla parola greca per \"falce\"."],
      ["🌍", "Giramondo", "È l'ibis più diffuso del pianeta: vive in Europa, Africa, Asia, Australia e nelle Americhe. Tutti i continenti tranne l'Antartide!"],
      ["🥚", "Uova azzurre", "Depone tre o quattro uova di un bellissimo verde-azzurro, in nidi costruiti tra le canne e gli alberi vicino all'acqua."],
      ["➰", "In fila indiana nel cielo", "Gli stormi volano spesso in lunghe file ondeggianti, alternando battiti veloci e brevi planate."],
    ],
  },
  chiurlo: {
    id: [["⚖️", "Peso", "0,5–0,95 kg"], ["🪽", "Apertura alare", "65–90 cm"], ["🎂", "Quanto vive", "circa 8–10 anni"], ["🍽️", "Cosa mangia", "vermi, granchietti, cavallette"]],
    facts: [
      ["📏", "Un becco esagerato", "Può superare i 20 centimetri, più di un terzo del corpo! Le femmine lo hanno più lungo e più curvo dei maschi."],
      ["🥢", "Pinzette intelligenti", "Riesce ad aprire solo la punta del becco, mentre il resto è infilato nel fango. Così afferra i vermi nelle loro gallerie."],
      ["🌙", "Il becco della luna nuova", "Il nome scientifico Numenius ricorda la luna nuova: la falce sottile della luna è curva proprio come il suo becco."],
      ["📣", "Dice il suo nome", "In inglese si chiama \"curlew\" perché il suo richiamo suona come \"cur-lii, cur-lii\"."],
      ["👨‍🍼", "Papà resta di guardia", "I pulcini camminano poche ore dopo la nascita. Dopo due o tre settimane spesso la mamma parte, e a badare ai piccoli resta il papà."],
      ["🌾", "Dal prato alla spiaggia", "D'estate fa il nido nelle praterie, lontano dal mare. D'inverno cambia vita e va sulle coste e nei campi del sud, fino in Messico."],
    ],
  },
  capovaccaio: {
    id: [["⚖️", "Peso", "1,5–2,6 kg"], ["🪽", "Apertura alare", "1,55–1,8 metri"], ["🎂", "Quanto vive", "20–25 anni"], ["🍽️", "Cosa mangia", "carogne, insetti, avanzi"]],
    facts: [
      ["🧥", "Un cappuccio di lana", "Le piumette morbide su nuca e collo sembrano il cappuccio di una felpa: da qui viene il suo nome."],
      ["🥢", "Il becco da precisione", "È uno degli avvoltoi più piccoli dell'Africa. Aspetta che i grandi abbiano finito, poi usa il becco sottile per prendere i pezzetti rimasti tra le ossa."],
      ["😳", "Arrossisce", "Quando si agita o litiga per il cibo la pelle del muso, di solito rosa chiaro, diventa rossa in pochi istanti."],
      ["🏘️", "Vicino di casa", "In Africa occidentale vive anche in villaggi e mercati, dove ripulisce gli avanzi. In Sudafrica invece preferisce i grandi parchi."],
      ["🥚", "Un figlio alla volta", "Fa il nido in alto sugli alberi e depone un solo uovo. Mamma e papà si danno il cambio per scaldarlo."],
      ["🆘", "Ha bisogno di aiuto", "È in pericolo critico di estinzione, soprattutto per il veleno e la caccia. I GPS aiutano gli scienziati a capire dove proteggerlo."],
    ],
  },
  cornacchia: {
    id: [["⚖️", "Peso", "400–600 grammi"], ["🪽", "Apertura alare", "85–100 cm"], ["🎂", "Quanto vive", "fino a circa 20 anni"], ["🍽️", "Cosa mangia", "di tutto!"]],
    facts: [
      ["🔢", "Sa contare ad alta voce", "In un esperimento alcune cornacchie hanno imparato a gracchiare una, due, tre o quattro volte a comando. Pochissimi animali ci riescono!"],
      ["🚗", "Lo schiaccianoci a quattro ruote", "In Giappone le cornacchie mettono le noci sulla strada, aspettano che le auto le rompano e poi vanno a prenderle."],
      ["🧰", "Una famiglia di geni", "Fa parte dei corvidi, come corvi, gazze e ghiandaie. Una sua parente della Nuova Caledonia costruisce uncini con i rametti per pescare le larve."],
      ["📦", "Dispense segrete", "Nasconde il cibo in tanti posti diversi e se li ricorda. Se un'altra cornacchia la guarda, a volte torna dopo e cambia nascondiglio."],
      ["🦅", "Coraggiosa", "Insieme alle compagne insegue poiane e aquile molto più grandi per allontanarle dal nido. Si chiama \"mobbing\"."],
      ["🖤", "Corvo o cornacchia?", "Il corvo imperiale è molto più grande e ha la coda a rombo. In gran parte d'Italia, poi, la cornacchia è grigia e nera, non tutta nera."],
    ],
  },
  grillaio: {
    id: [["⚖️", "Peso", "100–200 grammi"], ["🪽", "Apertura alare", "60–70 cm"], ["🎂", "Quanto vive", "fino a circa 10 anni"], ["🍽️", "Cosa mangia", "grilli, cavallette, coleotteri"]],
    facts: [
      ["🏛️", "Un falco di città", "Ama i tetti e i vecchi muri dei centri storici. A Matera, Altamura e Gravina in Puglia ci sono tra le colonie più grandi d'Europa!"],
      ["👫", "Gli piace la compagnia", "Molti falchi vivono da soli. Lui invece nidifica in colonia e la sera dorme su grandi alberi insieme a centinaia di amici."],
      ["💅", "Unghie bianche", "Somiglia tantissimo al gheppio. Il trucco degli esperti è guardare gli artigli: quelli del grillaio sono chiari, quelli del gheppio neri."],
      ["🎨", "Lui e lei sono diversi", "Il maschio ha la testa grigio-azzurra e la schiena color mattone. La femmina è marrone a macchioline, così si nasconde meglio nel nido."],
      ["🚁", "Fermo nell'aria", "Controvento riesce a restare sospeso nello stesso punto, come un elicottero, mentre cerca gli insetti nell'erba."],
      ["🧑‍🌾", "Amico dei contadini", "Una famiglia di grillai mangia moltissime cavallette in una stagione. Per aiutarli, in molte città si mettono nidi artificiali sui tetti."],
    ],
  },
  pecchiaiolo: {
    id: [["⚖️", "Peso", "0,6–1 kg"], ["🪽", "Apertura alare", "1,2–1,4 metri"], ["🎂", "Quanto vive", "anche più di 20 anni"], ["🍽️", "Cosa mangia", "larve di vespe e calabroni"]],
    facts: [
      ["🐝", "Un nome che ronza", "\"Pecchia\" è un'antica parola italiana per dire ape. In realtà gli piacciono di più i nidi di vespe e calabroni."],
      ["🥸", "Maestro di travestimenti", "Le sue piume somigliano a quelle della poiana, più forte di lui. Forse così i rapaci più grandi ci pensano due volte prima di attaccarlo."],
      ["⛏️", "Zampe da scavatore", "Segue le vespe fino al nido e poi scava nel terreno con le zampe robuste, anche per mezz'ora, finché trova i favi."],
      ["🇮🇹", "Migliaia sullo Stretto", "Ogni primavera decine di migliaia di pecchiaioli attraversano lo Stretto di Messina tornando dall'Africa. È uno dei grandi spettacoli della natura in Italia!"],
      ["🧭", "Primo viaggio senza genitori", "Gli adulti partono prima. I giovani, a pochi mesi di vita, devono trovare la strada per l'Africa da soli."],
      ["🌿", "Foglie fresche nel nido", "La coppia porta spesso rametti con foglie verdi nel nido. Forse servono a tenerlo più pulito, dato che lì dentro finiscono tanti favi."],
    ],
  },
  "gabbiano-comune": {
    id: [["⚖️", "Peso", "200–400 grammi"], ["🪽", "Apertura alare", "circa 1 metro"], ["🎂", "Quanto vive", "anche più di 30 anni"], ["🍽️", "Cosa mangia", "insetti, vermi, pesciolini, briciole"]],
    facts: [
      ["😂", "Il gabbiano che ride", "Il suo nome scientifico, \"ridibundus\", vuol dire \"che ride molto\". Ascolta il suo verso: sembra proprio una risata!"],
      ["🎭", "Mette e toglie la maschera", "Il cappuccio marrone compare alla fine dell'inverno e sparisce dopo l'estate. Se vedi un gabbianello con un puntino scuro dietro l'occhio, è lui."],
      ["🕵️", "Fa sparire le prove", "Appena nasce un pulcino, il genitore porta via il guscio rotto. L'interno bianco si vede da lontano e attirerebbe i ladri di uova."],
      ["🚜", "Segue i trattori", "Quando un contadino ara il campo arrivano in tanti dietro al trattore, pronti a prendere i vermi e le larve che escono dalla terra."],
      ["🐜", "A caccia di formiche volanti", "D'estate, quando le formiche con le ali sciamano, le acchiappa in volo una dopo l'altra."],
      ["🏙️", "Ospite d'inverno", "Nei mesi freddi arriva in Italia dal nord Europa e lo trovi anche lontano dal mare: sui laghi, lungo i fiumi e nelle città."],
    ],
  },
  grifone: {
    id: [["⚖️", "Peso", "6–11 kg"], ["🪽", "Apertura alare", "2,4–2,8 metri"], ["🎂", "Quanto vive", "20–30 anni"], ["🍽️", "Cosa mangia", "animali già morti"]],
    facts: [
      ["🛩️", "Grande come un tavolo", "Con le ali aperte arriva quasi a 2,8 metri. Per non faticare aspetta che il sole scaldi l'aria e poi si lascia portare in alto."],
      ["👀", "Occhi puntati sugli amici", "I grifoni cercano il cibo sparsi nel cielo e si tengono d'occhio. Se uno scende, gli altri capiscono che ha trovato qualcosa e lo seguono."],
      ["🧣", "Una sciarpa di piume", "Intorno al collo ha un collare morbido. Testa e collo hanno solo un piumino corto, facile da tenere pulito."],
      ["🏢", "Condomini sulla roccia", "Fa il nido in colonia sulle pareti a picco. La coppia ha un solo uovo all'anno e i genitori si danno il cambio."],
      ["🧹", "Ripulisce in un lampo", "Un gruppo di grifoni può finire una pecora morta in pochissimo tempo. Così la natura resta pulita e circolano meno malattie."],
      ["🇮🇹", "È tornato in Italia", "In Sardegna non è mai scomparso del tutto. In Friuli, Abruzzo, Sicilia e altre zone è stato riportato dall'uomo, e oggi vola di nuovo."],
    ],
  },
  poiana: {
    id: [["⚖️", "Peso", "0,6–1,3 kg"], ["🪽", "Apertura alare", "1,1–1,3 metri"], ["🎂", "Quanto vive", "anche più di 20 anni"], ["🍽️", "Cosa mangia", "topolini, lombrichi, insetti"]],
    facts: [
      ["🐱", "Miagola!", "Il suo verso è un \"piiee-ii\" lamentoso che somiglia al miagolio di un gatto. Alza gli occhi: forse il gatto è in cielo!"],
      ["🎨", "Ognuna di un colore diverso", "Ci sono poiane quasi bianche, marroni o molto scure. Due vicine di casa possono sembrare di specie diverse."],
      ["🪵", "Cacciatrice paziente", "Resta ferma a lungo su un palo o su un ramo a guardare l'erba. Appena si muove un topolino, scivola giù in silenzio."],
      ["🪱", "Passeggiate nei prati", "Dopo la pioggia la puoi vedere camminare nei campi: sta cercando lombrichi, proprio come farebbe un merlo gigante."],
      ["💃", "Acrobazie di primavera", "Maschio e femmina volano in cerchio insieme, si tuffano e risalgono. A volte si passano perfino dei rametti."],
      ["🇮🇹", "Facile da incontrare", "È uno dei rapaci più comuni d'Italia. Cercala sui pali lungo le strade di campagna, soprattutto d'inverno."],
    ],
  },
  "poiana-codarossa": {
    id: [["⚖️", "Peso", "0,7–1,6 kg"], ["🪽", "Apertura alare", "1,1–1,4 metri"], ["🎂", "Quanto vive", "anche più di 20 anni"], ["🍽️", "Cosa mangia", "topi, scoiattoli, conigli, serpenti"]],
    facts: [
      ["🎬", "Una star del cinema", "Il grido potente che nei film senti quando appare un'aquila spesso è il suo! Sta un po' dietro le quinte, come una doppiatrice."],
      ["🔴", "La coda rossa arriva dopo", "I giovani hanno la coda marrone a righe. Quella color mattone spunta verso i due anni."],
      ["🏙️", "Le piace anche la città", "A New York una poiana chiamata Pale Male fece il nido su un palazzo elegante vicino a Central Park e diventò famosissima."],
      ["🐍", "Caccia i serpenti", "Cattura anche i serpenti, perfino quelli a sonagli. Le squame dure sulle zampe la aiutano a proteggersi."],
      ["🤝", "Lavoro di squadra", "A volte la coppia caccia insieme: una sta da un lato dell'albero e l'altra da quello opposto, così lo scoiattolo non sa dove scappare."],
      ["🌳", "Nel parco con gli scienziati", "Queste poiane vivono a Forest Park, un grande parco nel mezzo di Saint Louis. Lì gli scienziati studiano tanti animali diversi che abitano vicino alle persone."],
    ],
  },
  "poiana-grigia": {
    id: [["⚖️", "Peso", "400–650 grammi"], ["🪽", "Apertura alare", "circa 90 cm"], ["🎂", "Quanto vive", "10 anni e anche di più"], ["🍽️", "Cosa mangia", "soprattutto lucertole"]],
    facts: [
      ["🦎", "Specialista in lucertole", "Molti rapaci cercano topi. Lei preferisce lucertole e altri rettili, che afferra sui rami o a terra con uno scatto improvviso."],
      ["👻", "Il fantasma grigio", "È color cenere, con sottili righe sul petto. Tra i rami in ombra è difficilissima da vedere."],
      ["🌵", "Una rarità negli Stati Uniti", "Vive soprattutto in Messico e America Centrale. Negli Stati Uniti la si trova quasi solo vicino al confine, in Arizona, Nuovo Messico e Texas."],
      ["🌳", "Alberi lungo il fiume", "In zone molto secche fa il nido sugli alberi alti vicino ai corsi d'acqua. Senza quei boschetti non saprebbe dove vivere."],
      ["🔬", "Scoperta a metà", "Per anni è stata considerata uguale a una sua parente del Sud America. Studiandone voce, piume e DNA si è capito che sono due specie."],
      ["🎽", "Da piccola è a strisce", "I giovani sono marroni e bianchi, pieni di macchie. Il grigio elegante arriva con la prima grande muta."],
    ],
  },
  "gabbiano-corallino": {
    id: [["⚖️", "Peso", "200–350 grammi"], ["🪽", "Apertura alare", "circa 1 metro"], ["🎂", "Quanto vive", "anche più di 15 anni"], ["🍽️", "Cosa mangia", "insetti, pesciolini, molluschi"]],
    facts: [
      ["🪸", "Rosso come il corallo", "Il suo nome italiano viene dal colore del becco e delle zampe degli adulti, che sembrano dipinti con il corallo."],
      ["🎩", "Il cappuccio nero nero", "In primavera la testa diventa nera, con due mezzelune bianche intorno agli occhi. Il gabbiano comune invece ha il cappuccio marrone."],
      ["🤍", "Punte delle ali bianche", "Molti gabbiani hanno la punta delle ali nera. Quella dell'adulto è tutta bianca: contro il sole sembra quasi trasparente."],
      ["🗺️", "Da raro a viaggiatore", "Un tempo nidificava quasi solo intorno al Mar Nero. Negli ultimi decenni si è diffuso in gran parte d'Europa, Italia compresa."],
      ["🌾", "Pescatore e contadino", "D'estate cerca insetti nei campi, d'inverno passa più tempo in mare. Sa cambiare menù a seconda della stagione."],
      ["😸", "Un verso buffo", "Non ride come il gabbiano comune: fa un \"iè-aah\" nasale, che sale e scende, come se fosse molto stupito."],
    ],
  },
  sterna: {
    id: [["⚖️", "Peso", "150–300 grammi"], ["🪽", "Apertura alare", "85–100 cm"], ["🎂", "Quanto vive", "anche più di 15 anni"], ["🍽️", "Cosa mangia", "insetti, granchietti, lucertole"]],
    facts: [
      ["🦗", "La sterna che non si tuffa", "Quasi tutte le sterne si buttano in acqua per pescare. Lei preferisce acchiappare cavallette e libellule in volo o raccogliere granchi sul fango."],
      ["🖤", "Zampe e becco neri", "Il nome \"zampenere\" dice tutto. Anche il becco è nero, corto e robusto, un po' come quello di un gabbiano."],
      ["🎓", "Il berretto dell'estate", "Quando fa il nido ha un berretto nero e lucido. In inverno sparisce e resta solo una macchia scura dietro l'occhio."],
      ["🌍", "Vacanze in Africa", "Passa la bella stagione nelle lagune del Mediterraneo e l'inverno in Africa. Quelle che segui qui sono arrivate fino in Senegal e Gambia!"],
      ["🐣", "Nido semplicissimo", "Fa una buchetta nella sabbia o nel fango secco, su piccole isole, vicino a tante altre coppie. Le uova macchiettate si confondono con il terreno."],
      ["🇮🇹", "Anche da noi", "Si riproduce anche in Italia, per esempio nel delta del Po, in Puglia e in Sardegna."],
    ],
  },
  "tartaruga-caretta": {
    id: [["⚖️", "Peso", "80–150 kg"], ["📏", "Lunghezza del guscio", "80–110 cm"], ["🎂", "Quanto vive", "oltre 50 anni"], ["🍽️", "Cosa mangia", "granchi, molluschi, meduse"]],
    facts: [
      ["🧭", "Ha una bussola in testa", "Sente il campo magnetico della Terra. Da adulta riesce così a tornare a deporre le uova nella zona dove è nata."],
      ["🌡️", "Maschio o femmina? Decide il caldo", "Se la sabbia del nido è più calda nascono più femmine, se è più fresca più maschi. La temperatura che divide a metà è circa 29 gradi."],
      ["🏖️", "Nasce anche in Italia", "In estate la mamma scava di notte una buca e depone circa cento uova. Negli ultimi anni i nidi sulle nostre spiagge sono diventati centinaia!"],
      ["💧", "Lacrime salate", "Quando esce dall'acqua sembra che pianga. Non è triste: elimina dagli occhi il sale di troppo."],
      ["😮‍💨", "Dorme trattenendo il fiato", "Respira aria come noi, ma quando riposa sul fondo può restare sott'acqua anche per ore."],
      ["🛍️", "Attenzione alla plastica", "Un sacchetto che galleggia somiglia a una medusa e può farle molto male. Raccogliere i rifiuti in spiaggia la aiuta davvero."],
    ],
  },
  "balena-azzurra": {
    id: [["⚖️", "Peso", "100–150 tonnellate"], ["📏", "Lunghezza", "24–30 metri"], ["🎂", "Quanto vive", "80–90 anni"], ["🍽️", "Cosa mangia", "krill, minuscoli gamberetti"]],
    facts: [
      ["🦕", "Più grande dei dinosauri", "È considerata l'animale più pesante mai vissuto. La sua lingua, da sola, pesa più o meno come un elefante!"],
      ["❤️", "Un cuore lentissimo", "Il cuore pesa circa 180 chili. Quando la balena si immerge rallenta moltissimo: anche solo due battiti al minuto."],
      ["🦐", "Gigante che mangia briciole", "Si nutre di gamberetti lunghi pochi centimetri. Apre la bocca enorme, la riempie d'acqua e filtra tutto: ne mangia tonnellate ogni giorno."],
      ["🍼", "Un neonato da record", "Alla nascita il piccolo è lungo già 7 metri. Beve quasi 200 litri di latte e ingrassa circa 90 chili… al giorno!"],
      ["🔊", "Voce potentissima", "I suoi suoni viaggiano sott'acqua per centinaia di chilometri. Ma sono così bassi che le nostre orecchie quasi non li sentono."],
      ["💚", "Una storia da non ripetere", "Un tempo la caccia l'aveva quasi fatta sparire. Dal 1966 è protetta e, piano piano, sta tornando."],
    ],
  },
  megattera: {
    id: [["⚖️", "Peso", "25–35 tonnellate"], ["📏", "Lunghezza", "12–16 metri"], ["🎂", "Quanto vive", "50 anni e anche di più"], ["🍽️", "Cosa mangia", "krill e piccoli pesci"]],
    facts: [
      ["🎶", "Una canzone che va di moda", "A cantare sono i maschi. Nella stessa zona cantano tutti la stessa canzone, che cambia col tempo e passa da un gruppo all'altro come una hit!"],
      ["🫧", "La trappola di bolle", "Alcune megattere cacciano in squadra: nuotano in cerchio soffiando bolle, i pesci restano chiusi dentro e loro salgono a bocca aperta."],
      ["🖐️", "Pinne da gigante", "Le pinne davanti sono lunghe fino a un terzo del corpo, circa 5 metri. Sono tra le \"braccia\" più lunghe del mondo animale."],
      ["🔍", "La coda è un'impronta digitale", "Sotto la coda ognuna ha un disegno bianco e nero diverso. Gli scienziati le riconoscono dalle fotografie."],
      ["🤸", "Salti da 30 tonnellate", "Si lancia fuori dall'acqua e ricade con un tonfo enorme. Forse è un messaggio per le altre, o un modo per grattarsi via i parassiti."],
      ["🧳", "In viaggio senza merenda", "D'estate fa scorta di cibo nei mari freddi. Poi nuota per migliaia di chilometri verso acque calde, dove nascono i piccoli, mangiando pochissimo."],
    ],
  },
  "pinguino-imperatore": {
    id: [["⚖️", "Peso", "22–45 kg"], ["📏", "Altezza", "fino a 1,2 metri"], ["🎂", "Quanto vive", "circa 20 anni"], ["🍽️", "Cosa mangia", "pesci, krill, calamari"]],
    facts: [
      ["👨‍🍼", "Il papà più paziente", "La mamma depone un uovo e va al mare. Il papà lo tiene in equilibrio sui piedi per circa due mesi, nel buio e nel gelo, senza mangiare nulla!"],
      ["🤿", "Sommozzatore campione", "È l'uccello che si immerge più a fondo: oltre 500 metri. Il record di apnea è di 32 minuti."],
      ["🤗", "Il super abbraccio", "Con 50 gradi sotto zero si stringono in migliaia. A turno chi è fuori passa al centro, così tutti si scaldano."],
      ["📢", "Riconosce la voce", "In mezzo a migliaia di pinguini uguali, genitori e piccoli si ritrovano ascoltandosi: ogni voce è diversa."],
      ["🛷", "Scivola sulla pancia", "Quando è stanco di camminare si butta sulla pancia e si spinge con le zampe, come su uno slittino."],
      ["🌊", "Subito indipendente", "A circa cinque mesi i giovani cambiano il piumino grigio con piume impermeabili e vanno in mare. Nessuno gli insegna a nuotare o a pescare!"],
    ],
  },
  elefante: {
    id: [["⚖️", "Peso", "2,5–7 tonnellate"], ["📏", "Altezza", "2,5–4 metri"], ["🎂", "Quanto vive", "60–70 anni"], ["🍽️", "Cosa mangia", "erba, foglie, cortecce: oltre 100 kg al giorno"]],
    facts: [
      ["🐘", "Una proboscide tuttofare", "Naso, mano, cannuccia e tromba insieme. Con decine di migliaia di fasci di muscoli può sollevare un tronco o raccogliere un singolo filo d'erba."],
      ["🦶", "Ascolta con i piedi", "Parla anche con suoni così bassi che noi non li sentiamo. Viaggiano per chilometri nell'aria e nel terreno, e lui ne sente le vibrazioni con le zampe."],
      ["👵", "Comanda la nonna", "Il branco è guidato dalla femmina più anziana: è lei che ricorda dove si trova l'acqua e quali pericoli evitare."],
      ["🌬️", "Orecchie ventilatore", "Le grandi orecchie sono piene di vene. Sventolandole raffredda il sangue e abbassa la temperatura di tutto il corpo."],
      ["🤰", "Quasi due anni nella pancia", "La gravidanza dura circa 22 mesi. Il piccolo pesa un centinaio di chili e si alza in piedi poco dopo essere nato."],
      ["🧴", "Crema solare di fango", "Si rotola nel fango e si spruzza di polvere per proteggere la pelle dal sole e dagli insetti."],
    ],
  },
  zebra: {
    id: [["⚖️", "Peso", "200–350 kg"], ["📏", "Altezza alla spalla", "1,1–1,45 metri"], ["🎂", "Quanto vive", "circa 20 anni"], ["🍽️", "Cosa mangia", "erba, tanta erba"]],
    facts: [
      ["🦓", "Strisce tutte diverse", "Non esistono due zebre con lo stesso disegno. Le strisce sono come le nostre impronte digitali!"],
      ["🪰", "Un pigiama contro i tafani", "Perché le strisce? Gli scienziati hanno scoperto che confondono i tafani: arrivano vicino, ma non riescono ad atterrare bene."],
      ["🏃", "In piedi in un quarto d'ora", "Il puledro si alza pochi minuti dopo la nascita e dopo circa un'ora sa già correre. Deve stare al passo con il branco!"],
      ["👃", "Mamma, sei tu?", "Nelle prime ore la mamma tiene lontane le altre zebre. Così il piccolo impara a riconoscere le sue strisce, la sua voce e il suo odore."],
      ["🐕", "Non nitrisce, abbaia", "Il verso della zebra non somiglia a quello del cavallo: sembra quasi l'abbaiare acuto di un cagnolino."],
      ["🗺️", "Una strada dimenticata", "In Botswana per decenni una recinzione bloccò la migrazione. Quando fu tolta le zebre ripresero il cammino, anche se nessuna di loro lo aveva mai fatto!"],
    ],
  },
  lupo: {
    id: [["⚖️", "Peso", "30–50 kg"], ["📏", "Lunghezza", "1–1,6 metri, più la coda"], ["🎂", "Quanto vive", "6–8 anni in natura"], ["🍽️", "Cosa mangia", "cervi, cinghiali e altri animali"]],
    facts: [
      ["👨‍👩‍👧‍👦", "Il branco è una famiglia", "Di solito è formato da mamma, papà e figli di età diverse. I fratelli maggiori fanno da babysitter ai cuccioli."],
      ["🌕", "Non ulula alla luna", "Ulula per chiamare i compagni e per dire agli altri branchi \"qui ci siamo noi\". In spazi aperti si sente anche a 10 chilometri!"],
      ["🐶", "Il nonno di tutti i cani", "Tutti i cani, dal chihuahua all'alano, discendono da antichi lupi che migliaia di anni fa si avvicinarono all'uomo."],
      ["🏞️", "Il ritorno a Yellowstone", "Nel parco i lupi erano spariti da circa 70 anni. Nel 1995 ne furono riportati 14 dal Canada, e da allora sono tornati a formare molti branchi."],
      ["👀", "Occhi che cambiano", "I cuccioli nascono ciechi e poi hanno gli occhi azzurri. Dopo qualche mese diventano gialli o dorati."],
      ["🇮🇹", "Vive anche vicino a noi", "In Italia ci sono circa 3.300 lupi, sugli Appennini e sulle Alpi. Sono molto timidi e di solito evitano le persone."],
    ],
  },
  giaguaro: {
    id: [["⚖️", "Peso", "50–100 kg, a volte di più"], ["📏", "Lunghezza", "1,2–1,8 metri, più la coda"], ["🎂", "Quanto vive", "12–15 anni"], ["🍽️", "Cosa mangia", "capibara, caimani, pecari"]],
    facts: [
      ["🌹", "Macchie a forma di rosa", "Per distinguerlo dal leopardo guarda le macchie: quelle del giaguaro sono \"rosette\" grandi con dei puntini dentro."],
      ["🦷", "Un morso fortissimo", "In rapporto alla sua taglia ha uno dei morsi più potenti tra i grandi felini. Può bucare perfino il guscio di una tartaruga."],
      ["🏊", "Gli piace l'acqua", "A differenza di molti gatti nuota volentieri. Nel Pantanal caccia i caimani lungo la riva e si tuffa per prenderli."],
      ["🖤", "Pantera nera", "Qualche giaguaro nasce con il pelo tutto nero. Ma se lo guardi alla luce giusta, le macchie si vedono ancora!"],
      ["🪚", "Un ruggito che sega", "Il suo verso non è un lungo ruggito come quello del leone: è una serie di colpi rauchi, come una sega che taglia il legno."],
      ["🥇", "Il re delle Americhe", "È il più grande felino d'America e il terzo del mondo, dopo tigre e leone. Quelli del Pantanal sono tra i più grossi di tutti."],
    ],
  },
  "aquila-reale": {
    id: [["⚖️", "Peso", "3–6,5 kg"], ["🪽", "Apertura alare", "1,8–2,3 metri"], ["🎂", "Quanto vive", "anche più di 30 anni"], ["🍽️", "Cosa mangia", "lepri, marmotte, scoiattoli"]],
    facts: [
      ["🚄", "Veloce come un treno", "Quando si lancia in picchiata può superare i 240 chilometri all'ora: è tra gli animali più veloci del mondo."],
      ["🎢", "Le montagne russe dell'amore", "In primavera il maschio sale altissimo, si butta giù con le ali chiuse e risale, tante volte di fila. Vuole farsi notare!"],
      ["🏠", "Case per tutte le stagioni", "Una coppia può avere diversi nidi sulle rocce e usarne uno diverso ogni anno. Li aggiusta e diventano sempre più grandi."],
      ["🤍", "I giovani hanno le macchie bianche", "Sotto le ali e sulla coda i giovani hanno zone bianche ben visibili. Spariscono verso i cinque anni, quando diventano adulti."],
      ["👑", "Perché reale?", "Da sempre è simbolo di forza: la portavano sulle insegne i soldati romani, e per i Greci era l'uccello di Zeus."],
      ["🇮🇹", "Regina delle nostre montagne", "Vive anche in Italia, su Alpi, Appennini, Sardegna e Sicilia. Se vedi una grande sagoma scura che gira in cerchio sopra una cima, potrebbe essere lei."],
    ],
  },
  albatro: {
    id: [["⚖️", "Peso", "3–4 kg"], ["🪽", "Apertura alare", "2,2–2,4 metri"], ["🎂", "Quanto vive", "anche 40 anni"], ["🍽️", "Cosa mangia", "calamari, pesci, crostacei"]],
    facts: [
      ["🤺", "Un ballo con i becchi", "Le coppie fanno una danza buffissima: incrociano i becchi come spade, li battono, si inchinano e puntano la testa al cielo."],
      ["💞", "Fedele per anni", "Ogni anno ritrova lo stesso compagno sulla stessa isola, dopo mesi passati da solo in mare."],
      ["🏝️", "Quasi tutti sulla stessa isola", "Quasi tutti gli albatri delle Galápagos nascono a Española. Per questo ogni pericolo sull'isola è un problema per l'intera specie."],
      ["🛫", "Serve la pista di decollo", "A terra è goffo e fatica ad alzarsi. A Española cammina fino al bordo della scogliera e si butta: gli scienziati la chiamano \"aeroporto\"!"],
      ["🔒", "Ali con il blocco", "Un tendine speciale tiene le ali aperte senza sforzo. Così può planare per ore quasi senza usare i muscoli."],
      ["🥚", "Mette l'uovo a spasso", "Non costruisce un vero nido e ogni tanto fa rotolare il suo unico uovo da una parte all'altra. Il perché è ancora un mistero!"],
    ],
  },
};
