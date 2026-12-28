// Fun facts of the species in animals.archive.mjs, same format as trivia.js (UI text, so it stays Italian).
// Separate file because it is big: the page loads it only when "💡 Curiosità" is opened.
// `fact` of the catalog entry is added by app.js as one more story.
export const TRIVIA_ARCHIVE = {
  "airone-azzurro": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Great_blue_heron"],
    id: [["⚖️","Peso","1,8–3,6 kg"],["🪽","Apertura alare","1,7–2 metri"],["🍽️","Cosa mangia","soprattutto pesci"]],
    facts: [
      ["📏", "Alto come un bambino", "In piedi arriva fino a 1 metro e 38: più o meno come un bambino di dieci anni!"],
      ["🌊", "Zampe da trampoliere", "Con le sue zampe lunghissime pesca dove l'acqua è troppo profonda per gli altri aironi."],
      ["💙", "Uova azzurre", "La femmina depone da tre a sei uova di un delicato colore azzurro chiaro."],
    ],
  },
  "airone-bianco": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/airone-bianco-maggiore"],
    id: [["⚖️","Peso","0,7–1,5 kg"],["🪽","Apertura alare","1,3–1,7 metri"],["🍽️","Cosa mangia","pesci, rane e insetti"]],
    facts: [
      ["🏅", "Un simbolo famoso", "È il simbolo della Audubon, una grande associazione americana che protegge gli uccelli."],
      ["👰", "Vestito da sposa", "In primavera gli crescono sul dorso lunghe piume sottili come pizzo, che apre a ventaglio per farsi bello."],
      ["🇮🇹", "In Italia dal 1990", "Il primo nido italiano è stato trovato nel 1990. Oggi le coppie sono centinaia, soprattutto al Nord."],
    ],
  },
  "airone-rosso": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/airone-rosso"],
    id: [["⚖️","Peso","0,5–1,4 kg"],["🪽","Apertura alare","1,2–1,5 metri"],["🍽️","Cosa mangia","pesci, rane e insetti"]],
    facts: [
      ["🪶", "Magrissimo", "È lungo quasi un metro ma può pesare solo mezzo chilo: come un pacco di pasta!"],
      ["👨‍👩‍👧", "Turni in famiglia", "Mamma e papà covano a turno per circa 26 giorni le uova verde-azzurro."],
      ["🎯", "Agguato!", "Resta fermo in acqua ad aspettare, poi afferra la preda con il becco robusto."],
    ],
  },
  "airone-tricolore": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Tricolored_heron"],
    id: [["⚖️","Peso","330–415 grammi"],["🪽","Apertura alare","circa 95 cm"],["🍽️","Cosa mangia","soprattutto pesciolini"]],
    facts: [
      ["🎨", "Tre colori", "È blu-grigio sopra, bianco sotto e con sfumature rossicce sul collo: ecco perché si chiama così."],
      ["🧍", "Meglio da solo", "Agli altri aironi piace la compagnia, lui invece spesso pesca per conto suo."],
      ["💧", "Con la pancia nell'acqua", "Entra in acqua fino alla pancia, più a fondo di altri aironi della sua taglia."],
    ],
  },
  "albanella-minore": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/albanella-minore"],
    id: [["⚖️","Peso","225–450 grammi"],["🪽","Apertura alare","1–1,2 metri"],["🍽️","Cosa mangia","topolini, uccellini e grossi insetti"]],
    facts: [
      ["🤹", "Consegna al volo", "Il papà lascia cadere il cibo in aria e la mamma lo prende al volo, a testa in giù!"],
      ["💃", "Acrobata innamorato", "In primavera maschio e femmina fanno in cielo tuffi e capriole, gridando forte."],
      ["🌾", "Vola lento e basso", "Sfiora i campi a circa 30 chilometri all'ora per guardare bene tra le spighe."],
    ],
  },
  "albanella-reale": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/albanella-reale"],
    id: [["⚖️","Peso","290–750 grammi"],["🪽","Apertura alare","1–1,2 metri"],["🎂","Quanto vive","fino a 16 anni"],["🍽️","Cosa mangia","topolini e uccellini"]],
    facts: [
      ["👫", "Lui grigio, lei marrone", "Maschio e femmina sono così diversi che un tempo qualcuno li credeva due specie!"],
      ["🎁", "Papà fa la spesa", "Mentre la femmina cova, il maschio caccia per lei e poi anche per i pulcini."],
      ["🎢", "Montagne russe", "Per conquistare la femmina, il maschio sale e scende in volo come sulle montagne russe."],
    ],
  },
  "albatro-testagrigia": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Grey-headed_albatross"],
    id: [["⚖️","Peso","2,8–4,4 kg"],["🪽","Apertura alare","circa 2,2 metri"],["🍽️","Cosa mangia","calamari, pesci e krill"]],
    facts: [
      ["🥚", "Un uovo solo", "Depone un solo uovo e lo cova per 72 giorni: più di due mesi!"],
      ["🤿", "Sa anche tuffarsi", "Per inseguire una preda può scendere fino a sette metri sott'acqua."],
      ["🏔️", "Nido con vista", "Costruisce un nido grande sui pendii ripidi, così per partire gli basta lanciarsi nel vento."],
    ],
  },
  "alce": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Moose"],
    id: [["⚖️","Peso","200–700 kg"],["📏","Altezza","1,4–2,1 metri alla spalla"],["🎂","Quanto vive","15–25 anni"],["🍽️","Cosa mangia","foglie, rametti e piante d'acqua"]],
    facts: [
      ["📐", "Palchi giganti", "Nei grandi maschi dell'Alaska i palchi possono superare i due metri di larghezza: come un letto!"],
      ["🏊", "Mangia sott'acqua", "Adora le piante dei laghi: nuota benissimo e mette tutta la testa sotto per raccoglierle."],
      ["🥾", "Zampe da neve", "Le zampe lunghissime gli permettono di camminare anche nella neve alta."],
    ],
  },
  "alzavola": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/alzavola"],
    id: [["⚖️","Peso","circa 350 grammi"],["🪽","Apertura alare","53–59 cm"],["🎂","Quanto vive","anche più di 25 anni"],["🍽️","Cosa mangia","semi e animaletti d'acqua"]],
    facts: [
      ["🙃", "A testa in giù", "Per mangiare mette la testa sott'acqua e lascia la coda per aria."],
      ["💚", "Mascherina verde", "Il maschio ha la testa castana con una striscia verde brillante, come una maschera da supereroe."],
      ["🇮🇹", "Ospite d'inverno", "In Italia si vede soprattutto nei mesi freddi, in laghi e paludi."],
    ],
  },
  "anastomo-asiatico": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Asian_openbill"],
    id: [["📏","Lunghezza","circa 80 cm"],["🍽️","Cosa mangia","soprattutto lumache d'acqua"]],
    facts: [
      ["🙈", "Bravo anche bendato", "Uno studioso scoprì che trova le lumache anche con gli occhi coperti: gli basta il tatto!"],
      ["🐌", "Senza rompere il guscio", "Con la punta del becco stacca la lumaca dal guscio con grande precisione."],
      ["👶", "Da piccolo il becco si chiude", "I giovani non hanno ancora lo spazio nel becco: si forma quando crescono."],
    ],
  },
  "anatra-nera": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/American_black_duck"],
    id: [["⚖️","Peso","0,7–1,6 kg"],["🪽","Apertura alare","88–95 cm"],["🍽️","Cosa mangia","piante d'acqua, semi e molluschi"]],
    facts: [
      ["🏋️", "La più pesante", "Tra tutte le anatre del suo gruppo è quella che in media pesa di più."],
      ["💜", "Un tocco viola", "Sembra tutta scura, ma quando apre le ali mostra uno specchietto viola lucente."],
      ["🥚", "Quasi un mese di cova", "Le uova si schiudono dopo circa 25 giorni. Intanto il maschio fa la guardia."],
    ],
  },
  "anatra-sposa": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Wood_duck"],
    id: [["⚖️","Peso","450–860 grammi"],["🪽","Apertura alare","66–73 cm"],["🍽️","Cosa mangia","ghiande, bacche, semi e insetti"]],
    facts: [
      ["🌰", "Schiaccianoci nella pancia", "Inghiotte le ghiande intere: ci pensa il suo stomaco robusto a romperle."],
      ["🏨", "Uova dalla vicina", "A volte una femmina depone le uova nel nido di un'altra: ne sono state trovate più di trenta insieme!"],
      ["🌳", "Anatra da albero", "È una delle poche anatre che si posano sui rami, grazie agli artigli sulle zampe."],
    ],
  },
  "antilocapra": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Pronghorn"],
    id: [["⚖️","Peso","40–65 kg"],["📏","Altezza","circa 90 cm alla spalla"],["🎂","Quanto vive","circa 10 anni"],["🍽️","Cosa mangia","erbe e arbusti"]],
    facts: [
      ["🏁", "Veloce e resistente", "Può correre a 56 chilometri all'ora per più di sei chilometri: pochissimi animali ci riescono."],
      ["👻", "In fuga da un fantasma", "Forse è così veloce perché un tempo in America vivevano grandi felini velocissimi, oggi scomparsi."],
      ["🤍", "Segnale di pericolo", "Quando ha paura gonfia il pelo bianco del sedere: le compagne lo vedono da lontanissimo."],
    ],
  },
  "antilope-saltante": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Springbok"],
    id: [["⚖️","Peso","27–42 kg"],["📏","Altezza","71–86 cm alla spalla"],["🎂","Quanto vive","fino a 10 anni"],["🍽️","Cosa mangia","arbusti, erba e piante succose"]],
    facts: [
      ["🦘", "Due metri in alto", "I suoi salti sul posto arrivano a due metri: come scavalcare un adulto!"],
      ["💧", "Quasi non beve", "Può vivere a lungo senza bere, perché trova l'acqua nelle piante succose che mangia."],
      ["🏉", "Una squadra col suo nome", "In Sudafrica è un simbolo nazionale: la squadra di rugby si chiama Springboks, proprio come lei."],
    ],
  },
  "antilope-tibetana": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Tibetan_antelope"],
    id: [["⚖️","Peso","26–39 kg"],["📏","Altezza","74–83 cm alla spalla"],["🎂","Quanto vive","circa 10 anni"],["🍽️","Cosa mangia","erbe, anche sotto la neve"]],
    facts: [
      ["👶", "In piedi in 15 minuti", "I cuccioli si alzano appena un quarto d'ora dopo la nascita."],
      ["🩸", "Sangue da alta quota", "Da adulta conserva un sangue speciale che cattura più ossigeno: altri mammiferi ce l'hanno solo prima di nascere."],
      ["⛏️", "Scava per mangiare", "D'inverno raspa la neve con gli zoccoli per trovare l'erba nascosta."],
    ],
  },
  "aquila-anatraia": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Lesser_spotted_eagle"],
    id: [["⚖️","Peso","1–2 kg"],["🪽","Apertura alare","circa 1,5 metri"],["🍽️","Cosa mangia","topolini, rane e altri piccoli animali"]],
    facts: [
      ["🌍", "Tutti per la stessa strada", "In autunno migliaia di queste aquile passano da Israele: volano dove l'aria calda le porta su."],
      ["👣", "Aquila camminatrice", "Spesso va a piedi nei prati per cercare rane e insetti."],
      ["🙈", "Molto timida", "È prudente e difficile da vedere: ama i boschi tranquilli vicino ai prati umidi."],
    ],
  },
  "aquila-delle-steppe": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Steppe_eagle"],
    id: [["⚖️","Peso","2–4,9 kg"],["🪽","Apertura alare","1,65–2,2 metri"],["🍽️","Cosa mangia","citelli (piccoli scoiattoli di terra)"]],
    facts: [
      ["🌑", "Attenta alla sua ombra", "È stata vista scendere sulla preda evitando di farle ombra addosso, per non farsi scoprire."],
      ["🐜", "D'inverno, insetti", "In Africa questa grande aquila si riempie la pancia anche con sciami di termiti."],
      ["😊", "Sembra che sorrida", "L'angolo giallo del becco arriva fin sotto l'occhio: pare un lungo sorriso."],
    ],
  },
  "aquila-di-mare": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/White-tailed_eagle"],
    id: [["⚖️","Peso","3–6,9 kg"],["🪽","Apertura alare","1,8–2,45 metri"],["🎂","Quanto vive","spesso oltre 12 anni"],["🍽️","Cosa mangia","pesci e uccelli acquatici"]],
    facts: [
      ["🏠", "Nidi enormi", "Riusa lo stesso nido per anni, aggiungendo rami: può diventare largo più di un adulto disteso."],
      ["🔙", "Il grande ritorno", "In Gran Bretagna era sparita del tutto. È stata riportata con aquilotti arrivati dalla Norvegia."],
      ["🤍", "Coda bianca da grandi", "I giovani sono tutti marroni: la coda diventa bianca solo dopo alcuni anni."],
    ],
  },
  "aquila-pescatrice-panciabianca": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/White-bellied_sea_eagle"],
    id: [["⚖️","Peso","fino a 4,5 kg"],["🪽","Apertura alare","1,8–2,2 metri"],["🎂","Quanto vive","circa 30 anni"],["🍽️","Cosa mangia","pesci, tartarughe e uccelli"]],
    facts: [
      ["🤝", "Mano nella mano", "Le coppie volano in alto, una si gira a pancia in su e cercano di afferrarsi gli artigli!"],
      ["💍", "Insieme per sempre", "Maschio e femmina restano insieme per tutta la vita."],
      ["🌏", "Dall'India all'Australia", "Vive lungo coste e grandi fiumi di tutto il Sud-est asiatico, fino alla Tasmania."],
    ],
  },
  "aquila-rapace": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Tawny_eagle"],
    id: [["⚖️","Peso","1,6–3,1 kg"],["🪽","Apertura alare","1,6–1,9 metri"],["🎂","Quanto vive","almeno 16 anni"],["🍽️","Cosa mangia","un po' di tutto, anche animali morti"]],
    facts: [
      ["🏴‍☠️", "Pirata dei cieli", "Insegue gli altri rapaci finché non lasciano cadere la preda."],
      ["🐜", "Festa delle termiti", "Quando escono le termiti con le ali mangia accanto ad altri rapaci, per una volta senza litigare."],
      ["🍴", "Mangia quello che trova", "Le altre aquile hanno un cibo preferito, lei invece si accontenta di tutto."],
    ],
  },
  "aracari": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Collared_aracari"],
    id: [["⚖️","Peso","175–250 grammi"],["📏","Lunghezza","38–41 cm"],["🍽️","Cosa mangia","frutta, insetti e uova"]],
    facts: [
      ["🧑‍🌾", "Giardiniere della foresta", "Inghiotte la frutta e lascia cadere i semi lontano: così fa nascere nuovi alberi."],
      ["🪶", "Becco leggero", "Il becco sembra pesante, ma dentro è pieno di piccoli spazi d'aria."],
      ["🥚", "Cova veloce", "Mamma e papà covano insieme e i pulcini nascono dopo circa 16 giorni."],
    ],
  },
  "astore-americano": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/American_goshawk"],
    id: [["⚖️","Peso","0,65–1,5 kg"],["🪽","Apertura alare","1–1,15 metri"],["🍽️","Cosa mangia","uccelli, scoiattoli e conigli"]],
    facts: [
      ["🌲", "Slalom tra gli alberi", "Le ali corte e la coda lunga gli fanno da timone: vola veloce anche nel bosco fitto."],
      ["👩", "Lei è più grande", "Come in quasi tutti i rapaci, la femmina è molto più pesante del maschio."],
      ["👁️", "Gli occhi cambiano colore", "Da giovane ha gli occhi gialli. Diventano arancioni e poi rossi con gli anni."],
    ],
  },
  "astore-crestato": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Crested_goshawk"],
    id: [["📏","Lunghezza","30–46 cm"],["🍽️","Cosa mangia","uccelli, lucertole e piccoli mammiferi"]],
    facts: [
      ["🤫", "Cacciatore a sorpresa", "Aspetta nascosto su un ramo e parte all'improvviso."],
      ["🩳", "Pantaloncini a righe", "Le sue cosce sono coperte di piume a strisce: sembra che porti i calzoncini!"],
      ["🏙️", "Rapace di città", "In città come Singapore e Taipei fa il nido anche negli alberi dei parchi."],
    ],
  },
  "avocetta": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/avocetta"],
    id: [["⚖️","Peso","270–380 grammi"],["🪽","Apertura alare","67–80 cm"],["🎂","Quanto vive","di solito 12 anni, record 36"],["🍽️","Cosa mangia","gamberetti, vermi e insetti"]],
    facts: [
      ["🧮", "Un record di 36 anni", "Un'avocetta con l'anellino è arrivata a 36 anni: tantissimi per un uccello così leggero."],
      ["🏊", "Nuota pure", "Ha le zampe un po' palmate, così può galleggiare e nuotare."],
      ["🇮🇹", "Di casa nelle saline", "In Italia fa il nido soprattutto nelle saline e nelle lagune, dall'Adriatico alla Sardegna."],
    ],
  },
  "avvoltoio-nero": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Black_vulture"],
    id: [["⚖️","Peso","1,2–3 kg"],["🪽","Apertura alare","1,3–1,7 metri"],["🍽️","Cosa mangia","animali morti, uova e rifiuti"]],
    facts: [
      ["💆", "Massaggi dal vicino", "A volte un altro rapace, il caracara, abbassa la testa davanti a lui per farsi pulire le piume!"],
      ["💃", "Ballo a terra", "Per farsi notare i maschi girano intorno alla femmina con le ali aperte, muovendo la testa su e giù."],
      ["👨‍👩‍👧‍👦", "Famiglia unita", "Le famiglie restano legate a lungo e si aiutano a trovare il cibo."],
    ],
  },
  "avvoltoio-orecchiuto": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Lappet-faced_vulture"],
    id: [["⚖️","Peso","6–9 kg"],["🪽","Apertura alare","2,5–2,9 metri"],["🍽️","Cosa mangia","carcasse, anche pelle e tendini"]],
    facts: [
      ["🍽️", "Mangia gli avanzi più duri", "Spesso aspetta che gli altri abbiano finito, poi mangia pelle e tendini che nessuno vuole."],
      ["👂", "Orecchie finte", "Quelle che sembrano orecchie sono pieghe di pelle nuda ai lati della testa."],
      ["💗", "Genitori adottivi", "Una coppia ha cresciuto con successo il pulcino di un'altra specie, un avvoltoio testabianca!"],
    ],
  },
  "avvoltoio-reale": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/King_vulture"],
    id: [["⚖️","Peso","2,7–4,5 kg"],["🪽","Apertura alare","1,2–2 metri"],["🎂","Quanto vive","30 anni e più in cattività"],["🍽️","Cosa mangia","animali morti"]],
    facts: [
      ["🎂", "Un nonno di 47 anni", "In uno zoo di New York un maschio ha superato i 47 anni."],
      ["🤐", "Senza voce", "Gli manca l'organo della voce: fa solo versi bassi, sibili e schiocchi con il becco."],
      ["💪", "Becco fortissimo", "Per la sua grandezza ha il becco più forte tra gli avvoltoi d'America."],
    ],
  },
  "avvoltoio-testabianca": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/White-headed_vulture"],
    id: [["⚖️","Peso","4–4,7 kg"],["🪽","Apertura alare","2–2,3 metri"],["🍽️","Cosa mangia","animali morti e piccole prede"]],
    facts: [
      ["🔍", "Ali come impronte digitali", "Il disegno bianco e nero delle ali è diverso in ognuno: così gli scienziati li riconoscono."],
      ["👀", "Vede meglio davanti", "Rispetto ai grifoni ha una vista frontale più ampia: forse perché ogni tanto caccia da solo."],
      ["👩", "Femmine più grandi", "È l'unico avvoltoio africano in cui la femmina è un po' più grande del maschio."],
    ],
  },
  "babbuino-nero": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Chacma_baboon"],
    id: [["⚖️","Peso","21–45 kg i maschi"],["📏","Lunghezza","50–115 cm, più la coda"],["🍽️","Cosa mangia","frutta, semi, radici e insetti"]],
    facts: [
      ["🦪", "Pranzo al mare", "Vicino al Capo di Buona Speranza scende sulla spiaggia e raccoglie i molluschi."],
      ["😬", "Denti da leopardo", "I maschi hanno canini lunghissimi: li mostrano sbadigliando per dire \"stai lontano!\"."],
      ["🧹", "Pulirsi è volersi bene", "Passano ore a togliersi polvere e insetti dal pelo a vicenda: serve a fare amicizia."],
    ],
  },
  "babbuino": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Olive_baboon"],
    id: [["⚖️","Peso","15–24 kg"],["📏","Altezza","70 cm circa i maschi"],["🍽️","Cosa mangia","quasi tutto: erba, frutta, insetti"]],
    facts: [
      ["🤱", "Si aggrappa subito", "Il piccolo impara già nella prima settimana a tenersi da solo al pelo della mamma."],
      ["📡", "Un gruppo intero col GPS", "Questi babbuini portavano tutti il collare insieme: così si è scoperto come scelgono la strada."],
      ["🌍", "Sa vivere ovunque", "Savana, foresta o montagna: trova da mangiare quasi in ogni ambiente."],
    ],
  },
  "balena-della-groenlandia": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Bowhead_whale"],
    id: [["⚖️","Peso","fino a circa 100 tonnellate"],["📏","Lunghezza","14–18 metri"],["🎂","Quanto vive","anche più di 200 anni"],["🍽️","Cosa mangia","krill e gamberetti minuscoli"]],
    facts: [
      ["👄", "La bocca più grande del mondo", "La sua bocca è lunga quasi un terzo del corpo: nessun animale ce l'ha così grande."],
      ["🧊", "Rompighiaccio", "Con la testa robustissima spacca il ghiaccio dal basso per aprirsi un buco e respirare."],
      ["🪮", "Denti? No, spazzole!", "Al posto dei denti ha lamine lunghe anche più di quattro metri, che filtrano il cibo dall'acqua."],
    ],
  },
  "balenottera-comune": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Fin_whale"],
    id: [["⚖️","Peso","40–80 tonnellate"],["📏","Lunghezza","20–27 metri"],["🎂","Quanto vive","anche più di 60 anni"],["🍽️","Cosa mangia","krill, calamari e pesciolini"]],
    facts: [
      ["💨", "Il levriero del mare", "Nonostante la mole nuota velocissima: può superare i 40 chilometri all'ora."],
      ["🌗", "Mascella bicolore", "La mascella è bianca a destra e scura a sinistra. Nessuno sa con certezza perché!"],
      ["🇮🇹", "La balena di casa nostra", "D'estate si raduna nel Mar Ligure, dove un santuario speciale protegge balene e delfini."],
    ],
  },
  "barbagianni": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/barbagianni"],
    id: [["⚖️","Peso","250–550 grammi"],["🪽","Apertura alare","80–95 cm"],["🍽️","Cosa mangia","soprattutto topolini"]],
    facts: [
      ["💕", "Innamorati fedeli", "Di solito maschio e femmina restano insieme per tutta la vita."],
      ["😱", "Non fa \"uh uh\"", "Il suo verso è un grido lungo e acuto: nelle notti buie ha fatto nascere tante storie di fantasmi."],
      ["🏚️", "Inquilino dei fienili", "Fa il nido in fienili, campanili e vecchie case abbandonate."],
    ],
  },
  "barbagianni-americano": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/American_barn_owl"],
    id: [["⚖️","Peso","400–700 grammi"],["🪽","Apertura alare","circa 1–1,25 metri"],["🍽️","Cosa mangia","topi e altri roditori"]],
    facts: [
      ["🍇", "Aiutante delle vigne", "In California i contadini mettono casette per lui nelle vigne: mangia i topi e protegge l'uva."],
      ["👂", "Orecchie storte", "Ha un orecchio più in alto dell'altro: così capisce esattamente da dove viene un rumore."],
      ["💞", "Coppie affiatate", "Il maschio corteggia la femmina con voli in picchiata intorno a lei."],
    ],
  },
  "beccaccia-americana": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/American_woodcock"],
    id: [["⚖️","Peso","140–230 grammi"],["🪽","Apertura alare","42–48 cm"],["🎂","Quanto vive","fino a 8 anni"],["🍽️","Cosa mangia","soprattutto lombrichi"]],
    facts: [
      ["🥢", "Becco a pinzetta", "Riesce ad aprire solo la punta del becco sottoterra, per afferrare i vermi."],
      ["🪱", "Incantatrice di vermi", "Forse il suo dondolio fa muovere i lombrichi sottoterra, così lei li trova."],
      ["🌅", "Spettacolo al tramonto", "In primavera il maschio sale a spirale nel cielo, poi scende a zig-zag cinguettando."],
    ],
  },
  "beccaccia-di-mare": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/beccaccia-mare"],
    id: [["⚖️","Peso","400–745 grammi"],["🪽","Apertura alare","80–86 cm"],["🎂","Quanto vive","record: almeno 46 anni"],["🍽️","Cosa mangia","cozze, vongole e vermi"]],
    facts: [
      ["🎂", "Che età!", "Un esemplare con l'anellino messo nel 1982 è stato ritrovato nel 2025: aveva almeno 46 anni."],
      ["🦪", "Le ostriche? Quasi mai", "In inglese si chiama \"acchiappa-ostriche\", ma in realtà ne mangia pochissime."],
      ["🇮🇹", "Anche in Italia", "Fa il nido sulle spiagge e nelle lagune dell'alto Adriatico, come il Delta del Po."],
    ],
  },
  "beccaccino": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/beccaccino"],
    id: [["⚖️","Peso","80–140 grammi"],["🪽","Apertura alare","44–47 cm"],["🍽️","Cosa mangia","insetti e lombrichi"]],
    facts: [
      ["⚡", "Fuga a zig-zag", "Quando si spaventa parte velocissimo cambiando direzione di continuo."],
      ["🎵", "Suona con la coda", "Non è la voce: nei tuffi in volo l'aria fa vibrare due piume della coda."],
      ["📏", "Che becco!", "Il becco misura circa 6 centimetri: un quarto di tutto il corpo."],
    ],
  },
  "beccapesci": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/beccapesci"],
    id: [["⚖️","Peso","200–300 grammi"],["🪽","Apertura alare","95–105 cm"],["🍽️","Cosa mangia","pesciolini"]],
    facts: [
      ["🎁", "Un pesce in regalo", "Il maschio offre un pesce alla femmina per conquistarla."],
      ["🤿", "Tuffo a freccia", "Si lancia in mare dall'alto per prendere i pesci sotto la superficie."],
      ["🇮🇹", "Lo trovi in laguna", "In Italia fa il nido nella Laguna di Venezia, nelle Valli di Comacchio e in Puglia."],
    ],
  },
  "becco-a-forbice": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Black_skimmer"],
    id: [["⚖️","Peso","210–450 grammi"],["🪽","Apertura alare","1–1,3 metri"],["🍽️","Cosa mangia","pesciolini"]],
    facts: [
      ["🐱", "Occhi da gatto", "È l'unico uccello con le pupille a fessura verticale, come i gatti: lo proteggono dalla luce."],
      ["🌙", "Pesca al buio", "Pesca soprattutto all'alba, al tramonto e di notte: gli basta sentire il pesce che tocca il becco."],
      ["👶", "Da piccolo il becco è pari", "I pulcini nascono con le due metà del becco lunghe uguali: quella sotto si allunga dopo."],
    ],
  },
  "berta-atlantica": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Cory's_shearwater"],
    id: [["⚖️","Peso","600–950 grammi"],["🪽","Apertura alare","1,1–1,25 metri"],["🍽️","Cosa mangia","pesci e calamari"]],
    facts: [
      ["🤿", "Sub esperta", "Per prendere i pesci può immergersi anche oltre i 15 metri."],
      ["👃", "Naso a tubicino", "Sopra il becco ha due tubicini: da lì butta fuori il sale dell'acqua di mare."],
      ["🏝️", "Isole lontane", "Fa il nido in buchi e grotte su isole come le Azzorre, le Canarie e Madeira."],
    ],
  },
  "berta-maggiore": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/berta-maggiore"],
    id: [["⚖️","Peso","circa 600 grammi"],["🪽","Apertura alare","1,1–1,2 metri"],["🍽️","Cosa mangia","pesciolini, calamari e gamberetti"]],
    facts: [
      ["🇮🇹", "Anche alle Tremiti", "Le isole Tremiti si chiamano anche \"Diomedee\": da lì viene il suo nome scientifico, Calonectris diomedea."],
      ["🏙️", "Una città di berte", "La colonia più grande è a Zembra, un'isoletta rocciosa davanti alla Tunisia."],
      ["🌙", "Torna solo di notte", "Rientra al nido con il buio, per non farsi vedere dai predatori."],
    ],
  },
  "berta-minore": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/berta-minore"],
    id: [["⚖️","Peso","350–500 grammi"],["🪽","Apertura alare","70–84 cm"],["🍽️","Cosa mangia","pesci e molluschi"]],
    facts: [
      ["🌀", "Fantasmi del Bosforo", "A Istanbul passano in lunghe file senza fermarsi mai: per questo le chiamavano \"anime dannate\"."],
      ["🕳️", "Nido nascosto", "Depone un solo uovo in una tana o in una fessura della roccia."],
      ["🐀", "Il suo nemico è piccolo", "I topi arrivati sulle isole con le navi mangiano uova e pulcini: per aiutarla bisogna toglierli."],
    ],
  },
  "berta-minore-atlantica": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Manx_shearwater"],
    id: [["⚖️","Peso","350–575 grammi"],["🪽","Apertura alare","76–89 cm"],["🎂","Quanto vive","anche più di 50 anni"],["🍽️","Cosa mangia","pesciolini, gamberetti e calamari"]],
    facts: [
      ["🧭", "Trova sempre casa", "Portata a centinaia di chilometri dal nido, anche lontano dal mare, sa tornare dritta alla sua tana."],
      ["🕳️", "Vive in una tana", "Fa il nido sottoterra, in buche che a volte erano di conigli."],
      ["🚶", "A terra è goffa", "Ha le zampe molto indietro: perfette per nuotare, pessime per camminare."],
    ],
  },
  "biancone": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/biancone"],
    id: [["⚖️","Peso","1,2–2,3 kg"],["🪽","Apertura alare","1,6–1,95 metri"],["🍽️","Cosa mangia","soprattutto serpenti"]],
    facts: [
      ["🍝", "Come uno spaghetto", "Inghiotte il serpente intero. Al nido il piccolo tira la coda che spunta dal becco del genitore!"],
      ["🚁", "Fermo nel cielo", "Sa restare sospeso nel vento quasi immobile, mentre cerca i serpenti a terra."],
      ["🇮🇹", "Il giro largo", "Molti bianconi italiani non attraversano il mare: passano da Francia, Spagna e Gibilterra."],
    ],
  },
  "bradipo-didattilo": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Hoffmann's_two-toed_sloth"],
    id: [["⚖️","Peso","2,1–9 kg"],["📏","Lunghezza","54–72 cm"],["🎂","Quanto vive","fino a 43 anni in cattività"],["🍽️","Cosa mangia","foglie, germogli e frutta"]],
    facts: [
      ["✌️", "Due dita davanti", "Si chiama didattilo perché ha due dita sulle zampe davanti. Dietro invece ne ha tre."],
      ["🔋", "Risparmia energia", "Non è pigro: le foglie danno poca energia e lui la consuma pianissimo."],
      ["👶", "Un anno nella pancia", "La mamma aspetta il piccolo per quasi un anno. Appena nato ha già gli artigli per aggrapparsi."],
    ],
  },
  "bradipo-tridattilo": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Brown-throated_sloth"],
    id: [["⚖️","Peso","2,2–6,3 kg"],["📏","Lunghezza","circa 42–80 cm"],["🎂","Quanto vive","30–40 anni"],["🍽️","Cosa mangia","foglie tenere"]],
    facts: [
      ["🧷", "Organi legati", "Il fegato e lo stomaco sono \"legati\" alle costole: così a testa in giù non schiacciano i polmoni."],
      ["🦉", "Gira la testa", "Ha più ossa nel collo di noi e può girare la testa quasi tutta all'indietro."],
      ["🏊", "Nuota meglio di come cammina", "A terra striscia piano piano, ma in acqua se la cava benissimo."],
    ],
  },
  "bucero-bicorne": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Great_hornbill"],
    id: [["⚖️","Peso","2–4 kg"],["🪽","Apertura alare","circa 1,5 metri"],["🎂","Quanto vive","quasi 50 anni in cattività"],["🍽️","Cosa mangia","soprattutto frutta"]],
    facts: [
      ["💧", "Beve con la frutta", "Non ha bisogno di cercare l'acqua: gli basta quella che c'è nei frutti."],
      ["🎉", "Feste in volo", "Anche venti buceri insieme si esibiscono in voli e scontri di casco."],
      ["🖌️", "Si trucca da solo", "Il becco è bianco: diventa giallo e arancione con un olio che produce lui stesso."],
    ],
  },
  "bucero-di-decken": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Von_der_Decken's_hornbill"],
    id: [["⚖️","Peso","120–210 grammi"],["📏","Lunghezza","circa 35 cm"],["🍽️","Cosa mangia","insetti, frutta e semi"]],
    facts: [
      ["🧱", "Porta di fango", "La femmina si chiude nel buco dell'albero con un cemento di fango, cacca e frutta. Resta solo una fessura."],
      ["🎨", "Lui rosso, lei nera", "Il maschio ha il becco rosso e giallo, la femmina ce l'ha nero."],
      ["🚨", "Vedetta delle manguste", "In cambio delle cavallette avvisa le manguste quando arriva un rapace."],
    ],
  },
  "bucero-coronato": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Wreathed_hornbill"],
    id: [["⚖️","Peso","1,4–3,7 kg"],["📏","Lunghezza","75–90 cm"],["🍽️","Cosa mangia","frutta, soprattutto fichi"]],
    facts: [
      ["🌱", "Pianta alberi", "Inghiotte i frutti interi e lascia i semi intatti in giro per la foresta."],
      ["🏢", "Nido all'ultimo piano", "Sceglie buchi nei tronchi tra i 18 e i 28 metri d'altezza: come al settimo piano!"],
      ["🎈", "Sacca colorata", "Sotto la gola ha una sacca di pelle: gialla nel maschio, blu nella femmina."],
    ],
  },
  "bucero-trombettiere": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Trumpeter_hornbill"],
    id: [["⚖️","Peso","0,45–1 kg"],["📏","Lunghezza","58–65 cm"],["🎂","Quanto vive","fino a 20 anni"],["🍽️","Cosa mangia","soprattutto frutta"]],
    facts: [
      ["🧱", "Murata viva", "La femmina cova chiusa dentro il buco dell'albero e riceve il cibo da una fessura."],
      ["🎺", "Trombetta sul becco", "Il casco sul becco è quasi vuoto. Quello del maschio è molto più grande."],
      ["🧠", "Uccello furbo", "È un uccello molto intelligente e curioso."],
    ],
  },
  "bufalo-africano": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/African_buffalo"],
    id: [["⚖️","Peso","500–900 kg"],["📏","Altezza","fino a 1,7 metri alla spalla"],["🎂","Quanto vive","circa 12 anni, a volte 20"],["🍽️","Cosa mangia","erba"]],
    facts: [
      ["🗳️", "Si vota!", "Per scegliere dove andare le femmine si alzano e guardano in una direzione: vince quella più scelta."],
      ["🏃", "Grosso ma veloce", "Può correre a quasi 60 chilometri all'ora."],
      ["👩‍👧", "Mamma e figlia vicine", "Le femmine restano nello stesso branco per tutta la vita, spesso accanto alla mamma."],
    ],
  },
  "bufalo-indiano": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Water_buffalo"],
    id: [["⚖️","Peso","300–550 kg, a volte 1.000"],["📏","Altezza","circa 1,3 metri al garrese"],["🍽️","Cosa mangia","erba e piante d'acqua"]],
    facts: [
      ["👣", "Zoccoli da palude", "Ha zoccoli larghi che non affondano nel fango: per questo aiuta gli uomini nelle risaie."],
      ["🤰", "Dieci mesi di attesa", "La mamma aspetta il piccolo per circa dieci mesi."],
      ["🎨", "Bufali a macchie", "In Indonesia esistono bufali rarissimi, bianchi e neri a macchie, considerati preziosissimi."],
    ],
  },
  "calliope": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Siberian_rubythroat"],
    id: [["⚖️","Peso","circa 20 grammi"],["📏","Lunghezza","circa 15 cm"],["🍽️","Cosa mangia","insetti e bacche"]],
    facts: [
      ["🎤", "Canta di notte", "In primavera il maschio canta anche dopo il tramonto, imitando a volte altri uccelli."],
      ["⚖️", "Leggerissima", "Pesa quanto quattro cucchiaini di zucchero, eppure vola dalla Siberia ai tropici."],
      ["🫣", "Sempre nascosta", "Resta tra i cespugli fitti: spesso si sente cantare ma non si vede."],
    ],
  },
  "camoscio": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Chamois"],
    id: [["⚖️","Peso","25–60 kg"],["📏","Altezza","70–80 cm alla spalla"],["🎂","Quanto vive","15–17 anni"],["🍽️","Cosa mangia","erbe d'estate, cortecce d'inverno"]],
    facts: [
      ["🤸", "Salti pazzeschi", "Salta due metri in alto e sei metri in lungo."],
      ["⛰️", "Corre in montagna", "Sui pendii arriva a 50 chilometri all'ora: come un'auto in città!"],
      ["🪝", "Corna a uncino", "Hanno le corna sia i maschi sia le femmine, e non le perdono mai."],
    ],
  },
  "canapiglia": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/canapiglia"],
    id: [["⚖️","Peso","850–990 grammi"],["🪽","Apertura alare","78–85 cm"],["🍽️","Cosa mangia","piante d'acqua"]],
    facts: [
      ["😂", "Il rutto romantico", "Per conquistare la femmina il maschio alza la testa, fischia e fa un verso che sembra un rutto!"],
      ["🤍", "Finestrella bianca", "In volo si riconosce dal quadratino bianco sulle ali."],
      ["🤫", "Anatra silenziosa", "Fuori dal corteggiamento parla pochissimo."],
    ],
  },
  "cane": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Dog"],
    id: [["⚖️","Peso","da 0,5 a 80 kg"],["📏","Altezza","da 15 a 80 cm"],["🎂","Quanto vive","circa 10–13 anni"],["🍽️","Cosa mangia","carne, ma anche riso e pasta"]],
    facts: [
      ["📏", "Forme per tutti i gusti", "Un alano può pesare cento volte più di un chihuahua, eppure sono la stessa specie."],
      ["🍞", "Ha imparato a mangiare il pane", "Vivendo con noi, a differenza del lupo digerisce bene anche pane e riso."],
      ["🏊", "Non tutti nuotano", "In uno studio su 412 cani, circa uno su tre non sapeva nuotare!"],
    ],
  },
  "cane-procione": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Common_raccoon_dog"],
    id: [["⚖️","Peso","3 kg in primavera, 7 e più in autunno"],["📏","Lunghezza","circa 50–70 cm"],["🎂","Quanto vive","6–7 anni, 11 in cattività"],["🍽️","Cosa mangia","insetti, topi, rane, frutta"]],
    facts: [
      ["🍔", "Scorta di grasso", "Prima dell'inverno mangia tanto da raddoppiare il peso."],
      ["🐸", "Sciacqua i rospi", "Mangia anche i rospi velenosi: fa tantissima saliva per diluire il veleno."],
      ["💑", "Coppia fissa", "Maschio e femmina restano insieme e il papà aiuta a crescere i cuccioli."],
    ],
  },
  "capodoglio": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Sperm_whale"],
    id: [["⚖️","Peso","15–45 tonnellate"],["📏","Lunghezza","11–16 metri"],["🎂","Quanto vive","anche più di 70 anni"],["🍽️","Cosa mangia","soprattutto calamari"]],
    facts: [
      ["🧠", "Il cervello più grande", "Ha il cervello più grande di tutti gli animali: pesa cinque volte il nostro."],
      ["🔊", "Parla a clic", "Con i clic trova i calamari nel buio e chiacchiera: ogni famiglia ha il suo \"dialetto\"."],
      ["🤿", "Sub da record", "Può scendere oltre i duemila metri, dove è sempre notte."],
    ],
  },
  "avvoltoio-egiziano": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/capovaccaio"],
    id: [["⚖️","Peso","circa 2 kg"],["🪽","Apertura alare","1,5–1,7 metri"],["🎂","Quanto vive","21 anni in natura, 51 in cattività"],["🍽️","Cosa mangia","animali morti, uova e piccole prede"]],
    facts: [
      ["🏺", "Amico dei faraoni", "Gli antichi Egizi lo disegnavano nei geroglifici: valeva la lettera A!"],
      ["💛", "Trucco di bellezza", "La faccia gialla dipende da sostanze che trova… mangiando la cacca di altri animali."],
      ["🗣️", "Dove si mangia oggi?", "La sera si riuniscono in tanti: chi non ha trovato cibo segue gli altri il giorno dopo."],
    ],
  },
  "capra": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Goat"],
    id: [["⚖️","Peso","da 20 a 140 kg"],["🎂","Quanto vive","15–18 anni"],["🍽️","Cosa mangia","erba, foglie e rametti"]],
    facts: [
      ["🧗", "Arrampicatrice nata", "Ha un equilibrio incredibile: in Marocco le capre salgono perfino sugli alberi!"],
      ["🥛", "Una fabbrica di latte", "Una capra da latte può farne più di due litri al giorno, per dieci mesi all'anno."],
      ["🤰", "Cinque mesi", "I capretti nascono dopo circa cinque mesi e in poche ore sanno già camminare."],
    ],
  },
  "caracal": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Caracal"],
    id: [["⚖️","Peso","8–19 kg"],["📏","Altezza","40–50 cm alla spalla"],["🎂","Quanto vive","fino a 16 anni in cattività"],["🍽️","Cosa mangia","topi, uccelli, lepri e piccole antilopi"]],
    facts: [
      ["👂", "Orecchie nere", "Il suo nome viene dal turco e vuol dire proprio \"orecchie nere\"."],
      ["💪", "Più forte di quanto sembri", "Può catturare prede due o tre volte più grandi di lui."],
      ["🐈", "Agguato da vicino", "Si avvicina di nascosto fino a cinque metri, poi scatta."],
    ],
  },
  "caracara-striato": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Striated_caracara"],
    id: [["⚖️","Peso","circa 1,2 kg"],["🪽","Apertura alare","1,15–1,25 metri"],["🍽️","Cosa mangia","uccelli marini, uova e animali morti"]],
    facts: [
      ["🧩", "Risolve i rompicapi", "Negli esperimenti ha saputo aprire scatole complicate per prendere il cibo, come i pappagalli."],
      ["🐧", "Vicino di casa dei pinguini", "Vive accanto alle colonie di pinguini e di foche, dove trova sempre qualcosa."],
      ["🏃", "Un falco che corre", "È parente dei falchi, ma passa molto tempo a terra, camminando e correndo."],
    ],
  },
  "cavaliere-d-italia": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/cavaliere-ditalia"],
    id: [["⚖️","Peso","150–200 grammi"],["🪽","Apertura alare","65–80 cm"],["🍽️","Cosa mangia","insetti e animaletti d'acqua"]],
    facts: [
      ["🦵", "Gambe da record", "In rapporto al corpo ha tra le zampe più lunghe di tutti gli uccelli."],
      ["📣", "Allarme!", "Se qualcuno si avvicina al nido, tutta la colonia si alza in volo gridando."],
      ["🇮🇹", "Un nome italiano", "Bianco, nero ed elegante, sembrava un cavaliere: in Italia nidifica in saline, risaie e paludi."],
    ],
  },
  "mustang": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Mustang"],
    id: [["⚖️","Peso","300–450 kg"],["📏","Altezza","1,4–1,5 metri al garrese"],["🍽️","Cosa mangia","erba e arbusti"]],
    facts: [
      ["🗣️", "Che vuol dire \"mustang\"?", "Il nome viene da una parola spagnola che indicava gli animali senza padrone."],
      ["🏜️", "Piccoli ma tosti", "Sono più bassi di molti cavalli domestici, ma resistentissimi."],
      ["🏡", "Si possono adottare", "Negli Stati Uniti dal 1978 alcuni mustang vengono dati in adozione a famiglie."],
    ],
  },
  "cebo-cappuccino": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Colombian_white-faced_capuchin"],
    id: [["⚖️","Peso","1,5–4 kg"],["📏","Lunghezza","33–45 cm, più la coda"],["🍽️","Cosa mangia","frutta, insetti e piccoli animali"]],
    facts: [
      ["⛪", "Come un frate", "Si chiama così perché il pelo ricorda il cappuccio dei frati cappuccini."],
      ["🌀", "Coda a ricciolo", "La coda è lunga più del corpo: la arrotola ai rami per tenersi."],
      ["🪨", "Usa gli attrezzi", "Su un'isola di Panama questi cebi spaccano noci e conchiglie con le pietre."],
    ],
  },
  "cebo-testagrossa": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Large-headed_capuchin"],
    id: [["⚖️","Peso","2–4,5 kg"],["📏","Lunghezza","35–50 cm, più la coda"],["🍽️","Cosa mangia","frutta dura, semi e insetti"]],
    facts: [
      ["💪", "Mascelle robuste", "I muscoli per masticare sono così grandi che la testa sembra enorme."],
      ["👨‍👩‍👧‍👦", "In compagnia", "Vive in gruppi di una decina di scimmie, che cercano il cibo insieme."],
      ["🌳", "Amazzonia", "Passa la giornata sugli alberi della foresta amazzonica."],
    ],
  },
  "cercoletto": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Kinkajou"],
    id: [["⚖️","Peso","1,4–4,6 kg"],["📏","Lunghezza","82–133 cm con la coda"],["🎂","Quanto vive","23 anni in cattività, record 42"],["🍽️","Cosa mangia","frutta, soprattutto fichi"]],
    facts: [
      ["🍯", "L'orso del miele", "In America lo chiamano \"orso del miele\", ma è parente dei procioni."],
      ["🔄", "Piedi al contrario", "Può girare i piedi all'indietro: così scende dagli alberi a testa in giù."],
      ["🌙", "Vita di notte", "Dorme tutto il giorno in un buco d'albero ed esce solo con il buio."],
    ],
  },
  "cervo-mulo": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Mule_deer"],
    id: [["⚖️","Peso","55–150 kg"],["📏","Altezza","80–106 cm alla spalla"],["🍽️","Cosa mangia","foglie, rametti ed erbe"]],
    facts: [
      ["🛤️", "Un viaggio da record", "In Wyoming alcuni cervi camminano per 240 chilometri dall'inverno all'estate."],
      ["🗺️", "La strada a memoria", "I cerbiatti imparano il percorso seguendo la mamma, e poi lo rifanno per tutta la vita."],
      ["🖤", "Codina nera", "Si riconosce dalla punta nera della coda."],
    ],
  },
  "chiurlo-maggiore": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/chiurlo-maggiore"],
    id: [["⚖️","Peso","0,4–1,3 kg"],["🪽","Apertura alare","89–106 cm"],["🎂","Quanto vive","record: oltre 33 anni"],["🍽️","Cosa mangia","vermi, granchi e insetti"]],
    facts: [
      ["👩", "Lei ha il becco più lungo", "Maschio e femmina sono uguali, ma il becco della femmina è più lungo."],
      ["🛡️", "Guardia del corpo", "A volte fa il nido vicino a un gheppio, che tiene lontane le cornacchie."],
      ["🎂", "Nonna chiurlo", "Una femmina con l'anellino messo nel 1992 era ancora viva nel 2026!"],
    ],
  },
  "chiurlo-piccolo": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Eurasian_whimbrel"],
    id: [["⚖️","Peso","270–490 grammi"],["🪽","Apertura alare","75–90 cm"],["🍽️","Cosa mangia","granchi, vermi e bacche"]],
    facts: [
      ["🫐", "Pieno di mirtilli", "Prima di partire si riempie di bacche: sono la benzina per il viaggio."],
      ["🌀", "Dentro gli uragani", "Alcuni chiurli con il GPS hanno attraversato delle tempeste sull'oceano e ce l'hanno fatta."],
      ["🦀", "Becco a misura di granchio", "La curva del becco entra perfettamente nelle tane dei granchi."],
    ],
  },
  "cicogna-nera": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/cicogna-nera"],
    id: [["⚖️","Peso","circa 3 kg"],["🪽","Apertura alare","1,45–1,8 metri"],["🍽️","Cosa mangia","pesci, rane e insetti"]],
    facts: [
      ["🌈", "Nera ma colorata", "Al sole le piume nere brillano di verde e viola."],
      ["🤐", "Il contrario di sua cugina", "La cicogna bianca vive sui tetti e fa rumore, lei scappa dalla gente ed è silenziosa."],
      ["🇮🇹", "Italiana dal 1994", "Ha iniziato a fare il nido da noi negli anni Novanta e oggi è più comune al Sud."],
    ],
  },
  "cicogna-orientale": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Oriental_stork"],
    id: [["⚖️","Peso","2,8–5,9 kg"],["🪽","Apertura alare","circa 2,2 metri"],["🍽️","Cosa mangia","pesci, rane e insetti"]],
    facts: [
      ["🎎", "Salvata dal Giappone", "In Giappone l'ultima selvatica morì nel 1971. Dal 2005 si liberano cicogne nate in centri speciali."],
      ["📏", "Più grande della nostra", "In piedi può arrivare a un metro e mezzo."],
      ["🌾", "Risaie amiche", "I contadini coltivano riso senza veleni, così lei trova rane e pesci."],
    ],
  },
  "cigno-selvatico": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Whooper_swan"],
    id: [["⚖️","Peso","7,4–14 kg"],["🪽","Apertura alare","2–2,75 metri"],["🎂","Quanto vive","10–15 anni"],["🍽️","Cosa mangia","piante d'acqua e radici"]],
    facts: [
      ["✈️", "Visto dal radar", "Nel 1967 un pilota avvistò una trentina di cigni in volo a più di ottomila metri!"],
      ["🙆", "Andiamo?", "Prima di partire muovono la testa: se lo fanno in tanti, il gruppo li segue."],
      ["🚀", "Veloce", "Con il vento a favore può volare a 100 chilometri all'ora."],
    ],
  },
  "cinghiale": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Wild_boar"],
    id: [["⚖️","Peso","50–200 kg"],["📏","Altezza","fino a 1 metro alla spalla"],["🎂","Quanto vive","10–14 anni al massimo"],["🍽️","Cosa mangia","ghiande, radici, insetti e un po' di tutto"]],
    facts: [
      ["⛏️", "Aratro vivente", "Scava anche nel terreno ghiacciato, fino a dieci centimetri."],
      ["🏃", "Corre e salta", "Va a 40 chilometri all'ora e salta ostacoli alti un metro e mezzo."],
      ["🗣️", "Ogni famiglia la sua voce", "I piccoli imitano i suoni della mamma: ogni cucciolata può avere versi tutti suoi."],
    ],
  },
  "civetta-delle-nevi": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Snowy_owl"],
    id: [["⚖️","Peso","1,3–2,5 kg"],["🪽","Apertura alare","1,2–1,65 metri"],["🎂","Quanto vive","circa 10 anni, fino a 30 in cattività"],["🍽️","Cosa mangia","soprattutto lemming"]],
    facts: [
      ["🐹", "Decidono i lemming", "Se ci sono tanti lemming fa molte uova, se ce ne sono pochi può non farne nessuna."],
      ["🧦", "Calzini di piume", "Ha piume fittissime fino alle dita: non sente il freddo nemmeno sul ghiaccio."],
      ["🤍", "I maschi sono più bianchi", "Le femmine e i giovani hanno tante macchioline scure."],
    ],
  },
  "coati": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/White-nosed_coati"],
    id: [["⚖️","Peso","4–6 kg"],["📏","Lunghezza","circa 110 cm, metà è coda"],["🎂","Quanto vive","circa 14 anni in cattività"],["🍽️","Cosa mangia","insetti, frutta e lucertole"]],
    facts: [
      ["👃", "Naso snodato", "Muove il naso in tutte le direzioni per infilarlo in buchi e fessure."],
      ["👩‍👩‍👧", "Bande di mamme", "Femmine e piccoli vivono in gruppo, i maschi adulti quasi sempre da soli."],
      ["🌳", "Dorme in alto", "Di notte il gruppo si rifugia sugli alberi."],
    ],
  },
  "codone": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/codone"],
    id: [["⚖️","Peso","0,45–1,3 kg"],["🪽","Apertura alare","80–95 cm"],["🍽️","Cosa mangia","semi, piante e animaletti d'acqua"]],
    facts: [
      ["🦒", "Arriva più a fondo", "Con il collo lungo prende il cibo fino a 30 centimetri sotto l'acqua."],
      ["👶", "Subito al lavoro", "Appena nati, i pulcini seguono la mamma in acqua e cercano da soli gli insetti."],
      ["🇮🇹", "Ospite d'inverno", "In Italia arriva con il freddo, in lagune e paludi."],
    ],
  },
  "condor": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Andean_condor"],
    id: [["⚖️","Peso","7,5–15 kg"],["🪽","Apertura alare","2,7–3,3 metri"],["🎂","Quanto vive","50–70 anni"],["🍽️","Cosa mangia","animali morti"]],
    facts: [
      ["👑", "Lui ha la cresta", "Il maschio ha una cresta sulla testa ed è più grande della femmina: tra i rapaci è raro."],
      ["😳", "Diventa rosso", "Quando si agita o si innamora, la pelle di testa e collo cambia colore."],
      ["🚩", "Simbolo delle Ande", "È un simbolo nazionale di Bolivia, Cile, Colombia, Ecuador e Perù."],
    ],
  },
  "coniglio-pigmeo": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Pygmy_rabbit"],
    id: [["⚖️","Peso","375–500 grammi"],["📏","Lunghezza","23–30 cm"],["🍽️","Cosa mangia","soprattutto un cespuglio chiamato artemisia"]],
    facts: [
      ["🌿", "Quasi un solo piatto", "D'inverno mangia quasi soltanto foglie di artemisia, che per altri animali sono indigeste."],
      ["⛏️", "Scava da solo", "È uno dei pochi conigli americani che si scavano la tana."],
      ["❄️", "Gallerie nella neve", "D'inverno fa tunnel sotto la neve per andare da un cespuglio all'altro."],
    ],
  },
  "cormorano-comune": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/cormorano"],
    id: [["⚖️","Peso","1,5–5,3 kg"],["🪽","Apertura alare","1,2–1,6 metri"],["🍽️","Cosa mangia","pesci"]],
    facts: [
      ["🎣", "Pescatore per l'uomo", "In Cina e Giappone c'era chi pescava con i cormorani legati a una cordicella."],
      ["💎", "Occhi verdi", "Visto da vicino ha occhi color smeraldo e piume con riflessi di bronzo."],
      ["🪝", "Becco a uncino", "La punta curva del becco non lascia scappare i pesci più scivolosi."],
    ],
  },
  "cormorano-facciarossa": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Red-faced_cormorant"],
    id: [["⚖️","Peso","1,5–2,3 kg"],["🪽","Apertura alare","circa 1,1–1,2 metri"],["🍽️","Cosa mangia","pesci e granchi"]],
    facts: [
      ["🧗", "Casa sul precipizio", "Fa il nido su sporgenze strettissime, dove le volpi non arrivano."],
      ["🌋", "Tra vulcani e nebbia", "Vive tutto l'anno intorno alle isole fredde tra l'Alaska e il Giappone."],
      ["🔵", "Becco colorato", "In primavera la faccia diventa rosso acceso e il becco ha una macchia blu."],
    ],
  },
  "guanay": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Guanay_cormorant"],
    id: [["⚖️","Peso","circa 1,8–2,5 kg"],["📏","Lunghezza","circa 75 cm"],["🍽️","Cosa mangia","soprattutto acciughe"]],
    facts: [
      ["💩", "La cacca che valeva oro", "La sua cacca, il guano, era un concime così prezioso che un tempo le navi venivano a prenderla da tutto il mondo."],
      ["🌊", "Amico del freddo", "Pesca nella corrente di Humboldt, un fiume d'acqua fredda pieno di pesci."],
      ["🏙️", "Vicini stretti", "Nelle colonie i nidi sono così vicini che gli uccelli quasi si toccano."],
    ],
  },
  "cormorano-orecchiuto": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Double-crested_cormorant"],
    id: [["⚖️","Peso","1,2–2,5 kg"],["🪽","Apertura alare","1,15–1,25 metri"],["🍽️","Cosa mangia","soprattutto pesci"]],
    facts: [
      ["🤿", "Un minuto senza respirare", "Si tuffa fino a sette metri e resta sotto anche per più di un minuto."],
      ["🦶", "Spinge con i piedi", "Sott'acqua tiene le ali chiuse e nuota solo con le zampe palmate."],
      ["☀️", "Ad asciugare", "Le sue piume si bagnano: per questo poi sta fermo al sole con le ali aperte."],
    ],
  },
  "cormorano-pelagico": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Pelagic_cormorant"],
    id: [["⚖️","Peso","1,5–2,4 kg"],["🪽","Apertura alare","circa 1 metro"],["🍽️","Cosa mangia","pesci e gamberetti di fondale"]],
    facts: [
      ["🤿", "Giù fino al fondo", "Può scendere a più di 40 metri per cercare i pesci tra gli scogli."],
      ["🪽", "Ali corte", "Le ali piccole vanno bene per nuotare, ma per volare gli costano tantissima fatica."],
      ["🥱", "Sbadigli d'amore", "Per corteggiare butta la testa all'indietro e sembra che sbadigli!"],
    ],
  },
  "cormorano-zamperosse": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Red-legged_cormorant"],
    id: [["⚖️","Peso","1,3–1,5 kg"],["🪽","Apertura alare","circa 90 cm"],["🍽️","Cosa mangia","pesci, gamberetti e calamari"]],
    facts: [
      ["🐦", "La voce da passerotto", "Gli altri cormorani grugniscono, lui invece cinguetta."],
      ["🙅", "Non si asciuga al sole", "Quasi tutti i cormorani aprono le ali per asciugarle: lui non è mai stato visto farlo."],
      ["🥚", "Un mese di cova", "Le uova si schiudono dopo circa 30 giorni."],
    ],
  },
  "corvo-americano": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/American_crow"],
    id: [["⚖️","Peso","316–620 grammi"],["🪽","Apertura alare","85–100 cm"],["🎂","Quanto vive","7–8 anni"],["🍽️","Cosa mangia","di tutto: insetti, semi, avanzi"]],
    facts: [
      ["👨‍👩‍👧‍👦", "Fratelli babysitter", "I giovani restano con i genitori e aiutano a crescere i fratellini."],
      ["🎭", "Imitatore", "Sa copiare le voci di altri animali, perfino quella di un gufo."],
      ["🌙", "Dormitori affollati", "D'inverno si riuniscono la sera a migliaia sugli stessi alberi."],
    ],
  },
  "coyote": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Coyote"],
    id: [["⚖️","Peso","7–20 kg"],["📏","Lunghezza","1–1,35 metri con la coda"],["🍽️","Cosa mangia","topi, conigli, frutta e un po' di tutto"]],
    facts: [
      ["🎶", "Coro notturno", "Bastano due o tre coyote che ululano per sembrare un branco intero!"],
      ["🦡", "Caccia con il tasso", "A volte caccia insieme al tasso americano: uno insegue, l'altro scava."],
      ["📜", "Protagonista delle leggende", "Nei racconti dei nativi americani è un furbacchione che ne combina di tutti i colori."],
    ],
  },
  "cuculo": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/cuculo"],
    id: [["⚖️","Peso","110–130 grammi"],["🪽","Apertura alare","55–60 cm"],["🎂","Quanto vive","record: quasi 7 anni"],["🍽️","Cosa mangia","insetti e bruchi pelosi"]],
    facts: [
      ["🥸", "Travestito da sparviere", "Il petto a righe lo fa sembrare un rapace: gli uccellini scappano e lei depone l'uovo in pace."],
      ["⏰", "Uovo con anticipo", "La femmina tiene l'uovo nella pancia un giorno in più: così il suo piccolo nasce prima degli altri."],
      ["🐛", "Mangia l'immangiabile", "Adora i bruchi pelosi, che quasi tutti gli altri uccelli evitano."],
    ],
  },
  "cuculo-africano": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/African_cuckoo"],
    id: [["⚖️","Peso","95–110 grammi"],["📏","Lunghezza","circa 32 cm"],["🍽️","Cosa mangia","bruchi e altri insetti"]],
    facts: [
      ["🦅", "Sembra un falco", "Vola così veloce e dritto che si può scambiare per un rapace."],
      ["🐛", "Ghiotto di bruchi", "Mangia bruchi lisci e pelosi, ma anche coleotteri e termiti con le ali."],
      ["🥚", "Nidi in prestito", "Anche lui depone le uova nel nido di altri uccelli, come il drongo."],
    ],
  },
  "cuculo-dal-ciuffo": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/cuculo-dal-ciuffo"],
    id: [["⚖️","Peso","circa 150 grammi"],["🪽","Apertura alare","58–61 cm"],["🍽️","Cosa mangia","soprattutto bruchi pelosi"]],
    facts: [
      ["🤢", "Inquilino puzzolente", "Se viene disturbato il piccolo fa uno schizzo puzzolente: così può tenere lontani i predatori dal nido."],
      ["🤝", "Non butta fuori nessuno", "Al contrario del cuculo comune, di solito non spinge via gli altri pulcini."],
      ["🇮🇹", "Arriva prestissimo", "In Italia si vede soprattutto in Toscana, Lazio e Sardegna, già a fine inverno."],
    ],
  },
  "damigella-di-numidia": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Demoiselle_crane"],
    id: [["⚖️","Peso","2–3 kg"],["🪽","Apertura alare","1,55–1,8 metri"],["🍽️","Cosa mangia","semi, erba e insetti"]],
    facts: [
      ["💃", "Ballerina elegante", "Le gru ballano per corteggiarsi: lei fa pochi salti e sembra una ballerina classica."],
      ["🍛", "Ospite d'onore", "In un villaggio dell'India, Khichan, ogni inverno la gente dà da mangiare a migliaia di damigelle."],
      ["👑", "Un nome da regina", "Si dice che sia stata la regina Maria Antonietta a chiamarla \"damigella\", per la sua grazia."],
    ],
  },
  "dendrocigna-di-giava": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Lesser_whistling_duck"],
    id: [["⚖️","Peso","450–600 grammi"],["📏","Lunghezza","circa 40 cm"],["🍽️","Cosa mangia","piante d'acqua, riso, pesciolini"]],
    facts: [
      ["🌳", "Nido sull'albero", "Fa spesso il nido nei buchi dei tronchi o usa vecchi nidi di altri uccelli."],
      ["👨‍👩‍👧", "Tutti e due covano", "Mamma e papà si danno il cambio sulle 7–12 uova: tra le anatre è raro."],
      ["🦆", "Si tuffa", "È bravissima a tuffarsi per cercare le piante sommerse."],
    ],
  },
  "dendrocigna-fulva": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Fulvous_whistling_duck"],
    id: [["⚖️","Peso","0,7–1 kg"],["🪽","Apertura alare","85–93 cm"],["🍽️","Cosa mangia","semi, erbe e radici"]],
    facts: [
      ["💍", "Insieme per la vita", "Maschio e femmina restano uniti per sempre."],
      ["👨‍🍼", "Papà premuroso", "Si danno il cambio una volta al giorno, e spesso è il papà a covare di più."],
      ["💃", "Ballo di coppia", "Dopo l'accoppiamento ballano fianco a fianco nell'acqua."],
    ],
  },
  "edredone": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/edredone"],
    id: [["⚖️","Peso","0,8–3 kg"],["🪽","Apertura alare","80–110 cm"],["🍽️","Cosa mangia","cozze, granchi e ricci"]],
    facts: [
      ["🦪", "Ingoia le cozze intere", "Il suo stomaco è così forte che spacca i gusci come uno schiaccianoci."],
      ["🚀", "Pesante ma velocissimo", "Può volare a più di 110 chilometri all'ora."],
      ["😮", "Oooh!", "Il maschio fa un verso buffissimo, che sembra una persona stupita: \"a-ooo!\"."],
    ],
  },
  "edredone-dagli-occhiali": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Spectacled_eider"],
    id: [["⚖️","Peso","1,3–1,8 kg"],["📏","Lunghezza","52–57 cm"],["🍽️","Cosa mangia","molluschi, granchi e insetti"]],
    facts: [
      ["🥽", "Occhiali finti", "Il maschio ha intorno agli occhi due cerchi bianchi bordati di nero: sembrano occhialini."],
      ["👶", "Subito in acqua", "Poco dopo la nascita i pulcini seguono la mamma nello stagno."],
      ["🧊", "Tutti insieme nel ghiaccio", "D'inverno si stringono a migliaia nelle poche aperture d'acqua: il loro calore aiuta a non farle gelare."],
    ],
  },
  "edredone-di-steller": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Steller's_eider"],
    id: [["⚖️","Peso","circa 860 grammi"],["🪽","Apertura alare","circa 70 cm"],["🎂","Quanto vive","fino a 21 anni"],["🍽️","Cosa mangia","gamberetti e piccoli molluschi"]],
    facts: [
      ["🔬", "Il nome di un esploratore", "Georg Steller lo descrisse nel Settecento, durante un viaggio avventuroso in Alaska."],
      ["👩", "Mamma cova da sola", "Per circa 25 giorni la femmina resta sul nido senza aiuto."],
      ["🦐", "A caccia di prede svelte", "È specializzato nel prendere gamberetti piccoli e velocissimi."],
    ],
  },
  "elefante-di-foresta": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/African_forest_elephant"],
    id: [["⚖️","Peso","circa 2 tonnellate"],["📏","Altezza","circa 2,2 metri alla spalla"],["🎂","Quanto vive","60–70 anni"],["🍽️","Cosa mangia","frutta, foglie e cortecce"]],
    facts: [
      ["📏", "Il più piccolo", "È la più piccola delle tre specie di elefanti… ma pesa comunque come un'automobile!"],
      ["🧂", "Al bar dei minerali", "Si riunisce nelle radure per bere acqua ricca di sali minerali."],
      ["🦷", "Zanne dritte", "Ha le zanne più dritte dell'elefante di savana: così non si impigliano tra gli alberi."],
    ],
  },
  "elefante-marino": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Northern_elephant_seal"],
    id: [["⚖️","Peso","maschi 1,5–2,3 tonnellate"],["📏","Lunghezza","4–5 metri i maschi"],["🍽️","Cosa mangia","calamari e pesci degli abissi"]],
    facts: [
      ["😴", "Dorme mentre affonda", "In mare fa pisolini sott'acqua, scendendo piano piano come una foglia."],
      ["🥸", "Baffi radar", "Con i baffi sente i movimenti dell'acqua e trova le prede nel buio."],
      ["🥊", "Scontri tra giganti", "I maschi si sfidano a colpi di petto e ruggiti amplificati dal nasone."],
    ],
  },
  "falco-della-regina": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/falco-della-regina"],
    id: [["⚖️","Peso","350–450 grammi"],["🪽","Apertura alare","87–104 cm"],["🍽️","Cosa mangia","insetti e uccellini in viaggio"]],
    facts: [
      ["🍂", "Pulcini d'autunno", "Quasi tutti nascono in primavera, i suoi a fine estate: quando passano tanti uccelli da cacciare."],
      ["🗄️", "La dispensa", "In Marocco alcuni tengono le prede vive bloccate nelle fessure della roccia, per mangiarle dopo."],
      ["🇮🇹", "Falco delle isole", "In Italia fa il nido sulle scogliere di Sardegna, Sicilia e isole minori."],
    ],
  },
  "falco-di-palude": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/falco-palude"],
    id: [["⚖️","Peso","400–800 grammi"],["🪽","Apertura alare","1,15–1,3 metri"],["🍽️","Cosa mangia","topolini, uccelli e rane"]],
    facts: [
      ["🔰", "Ali a V", "Plana basso sulle canne con le ali sollevate, come una V."],
      ["👑", "Lei ha la testa d'oro", "La femmina è marrone con la testa color crema, il maschio ha ali grigie e nere."],
      ["🌾", "Nascosto tra le canne", "Fa il nido a terra, nel canneto fitto. In Italia si vede tutto l'anno, soprattutto al Nord."],
    ],
  },
  "falco-pellegrino": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/falco-pellegrino"],
    id: [["⚖️","Peso","0,6–1,3 kg"],["🪽","Apertura alare","74–120 cm"],["🍽️","Cosa mangia","soprattutto uccelli"]],
    facts: [
      ["🏙️", "Vive sui grattacieli", "Oltre alle scogliere gli piacciono torri e palazzi: da lì caccia i piccioni."],
      ["💍", "Fedele", "La coppia resta insieme per la vita e torna spesso allo stesso nido."],
      ["🛡️", "Salvato in tempo", "Un veleno per insetti, il DDT, lo aveva quasi fatto sparire. Vietato quello, è tornato."],
    ],
  },
  "falco-pescatore": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Osprey"],
    id: [["⚖️","Peso","0,9–2,1 kg"],["🪽","Apertura alare","1,3–1,8 metri"],["🎂","Quanto vive","7–10 anni, record quasi 27"],["🍽️","Cosa mangia","pesci"]],
    facts: [
      ["🐟", "Pesce a favore di vento", "Quando porta via un pesce lo gira con la testa in avanti, così fa meno resistenza all'aria."],
      ["🌍", "In quasi tutto il mondo", "Vive in tutti i continenti, tranne l'Antartide."],
      ["🇮🇹", "Il ritorno in Toscana", "Aveva smesso di fare il nido in Italia. È tornato nel 2011, nel Parco della Maremma."],
    ],
  },
  "fenicottero-minore": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Lesser_flamingo"],
    id: [["⚖️","Peso","1,2–2,7 kg"],["🪽","Apertura alare","90–105 cm"],["🍽️","Cosa mangia","alghe microscopiche"]],
    facts: [
      ["🧪", "Laghi impossibili", "Vive in laghi così salati e caustici che ad altri animali brucerebbero la pelle."],
      ["🙃", "Mangia a testa in giù", "Mette il becco al contrario nell'acqua e filtra le alghe."],
      ["🩰", "Balletto di gruppo", "A centinaia marciano stretti tutti insieme, girando la testa di qua e di là."],
    ],
  },
  "ferro-di-cavallo": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Greater_horseshoe_bat"],
    id: [["⚖️","Peso","fino a 30 grammi"],["🪽","Apertura alare","35–40 cm"],["🎂","Quanto vive","fino a 30 anni"],["🍽️","Cosa mangia","falene e coleotteri"]],
    facts: [
      ["🎂", "Piccolo ma longevo", "Pesa come una lettera eppure può vivere trent'anni."],
      ["🧥", "Avvolto nel mantello", "Quando dorme si appende e si avvolge nelle ali, proprio come Dracula."],
      ["💩", "Aiuta i pascoli", "Mangia anche molti scarabei stercorari, che trova dove pascolano le mucche."],
    ],
  },
  "fetonte-codabianca": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/White-tailed_tropicbird"],
    id: [["⚖️","Peso","circa 300–350 grammi"],["🪽","Apertura alare","circa 90 cm"],["🍽️","Cosa mangia","pesci volanti, calamari e granchi"]],
    facts: [
      ["🤿", "Tuffo da 20 metri", "Si lancia in mare da un'altezza di sei piani!"],
      ["🎗️", "Coda a nastro", "Le due piume centrali della coda sono lunghissime, più del corpo."],
      ["🏝️", "Simbolo delle Bermuda", "Il suo ritorno annuncia la primavera: è disegnato anche sulle monete."],
    ],
  },
  "fetonte-codarossa": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Red-tailed_tropicbird"],
    id: [["⚖️","Peso","circa 800 grammi"],["🪽","Apertura alare","1,1–1,2 metri"],["🍽️","Cosa mangia","pesci volanti e calamari"]],
    facts: [
      ["🎏", "Coda rossa sottile", "Due piume rosse, lunghe 35 centimetri, sembrano fili appesi alla coda."],
      ["🥚", "Un solo uovo", "Mamma e papà lo covano a turno per circa sei settimane."],
      ["✈️", "Spesa lontanissima", "Mentre uno cova, l'altro può restare a pesca in mare per più di sei giorni."],
    ],
  },
  "fischione": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/fischione"],
    id: [["⚖️","Peso","0,5–1 kg"],["🪽","Apertura alare","71–80 cm"],["🍽️","Cosa mangia","erba e piante d'acqua"]],
    facts: [
      ["🐑", "Pascola come una pecora", "Esce dall'acqua in gruppo e bruca l'erba dei prati."],
      ["💛", "Cresta di crema", "Il maschio ha la testa rossiccia con una striscia gialla sulla fronte."],
      ["🇮🇹", "Le lagune d'inverno", "In Italia i gruppi più grandi si trovano nella Laguna di Venezia."],
    ],
  },
  "foca-comune": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Harbor_seal"],
    id: [["⚖️","Peso","55–168 kg"],["📏","Lunghezza","fino a 1,85 metri"],["🍽️","Cosa mangia","pesci e qualche granchio"]],
    facts: [
      ["👶", "Nuota subito", "Il cucciolo sa nuotare e tuffarsi poche ore dopo la nascita."],
      ["🔍", "Macchie uniche", "Ogni foca ha un disegno di macchie diverso, come le nostre impronte digitali."],
      ["🍌", "La posa a banana", "Quando riposa sugli scogli solleva testa e coda, per tenerle asciutte e al caldo."],
    ],
  },
  "foca-dagli-anelli": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Ringed_seal"],
    id: [["⚖️","Peso","50–70 kg"],["📏","Lunghezza","circa 1,5 metri"],["🎂","Quanto vive","fino a 40 anni"],["🍽️","Cosa mangia","merluzzi artici e gamberetti"]],
    facts: [
      ["🏠", "Casa di neve", "Il cucciolo nasce in una tana scavata nella neve sopra il ghiaccio, al riparo dal vento."],
      ["🐻‍❄️", "Attenta all'orso!", "È la preda preferita dell'orso polare: per questo respira e scappa in fretta."],
      ["📏", "La più piccola", "È la foca più piccola e più comune dell'Artico."],
    ],
  },
  "foca-grigia": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Grey_seal"],
    id: [["⚖️","Peso","100–310 kg"],["📏","Lunghezza","1,6–2,3 metri"],["🍽️","Cosa mangia","pesci, polpi e aragoste"]],
    facts: [
      ["🍼", "Latte super grasso", "Il latte della mamma è così ricco che il cucciolo ingrassa quasi due chili al giorno."],
      ["👏", "Batte le \"mani\"", "Sott'acqua i maschi battono le pinne con uno schiocco fortissimo, per farsi notare."],
      ["🏝️", "Isola delle foche", "A Sable Island, in Canada, in un solo anno sono nati più di 76.000 cuccioli."],
    ],
  },
  "folaga": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/folaga"],
    id: [["⚖️","Peso","circa 750–890 grammi"],["🪽","Apertura alare","70–80 cm"],["🍽️","Cosa mangia","alghe, piante e animaletti d'acqua"]],
    facts: [
      ["🏃", "Corre sull'acqua", "Per prendere il volo deve fare una lunga corsa sulla superficie."],
      ["🥊", "Litigiosa", "Difende il suo pezzo di lago a zampate e schizzi."],
      ["🎨", "Pulcini punk", "I piccoli hanno la testa quasi calva, con piume rosse e arancioni."],
    ],
  },
  "fratino": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/fratino"],
    id: [["⚖️","Peso","circa 40 grammi"],["🪽","Apertura alare","42–45 cm"],["🍽️","Cosa mangia","insetti e piccoli gamberetti"]],
    facts: [
      ["🎭", "Attore nato", "Finge di avere un'ala rotta per allontanare i predatori dal nido."],
      ["🏃", "Corri e fermati", "Per cacciare fa una corsetta, si ferma, guarda e becca."],
      ["👨‍🍼", "Papà di notte", "Spesso il papà cova di notte e la mamma di giorno."],
    ],
  },
  "fregata-di-ascensione": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Ascension_frigatebird"],
    id: [["⚖️","Peso","circa 1,25 kg"],["🪽","Apertura alare","circa 2 metri"],["🍽️","Cosa mangia","pesci volanti e piccole tartarughe"]],
    facts: [
      ["🐈", "Tornata a casa", "I gatti l'avevano cacciata dall'isola principale. Tolti i gatti, è tornata a fare il nido lì."],
      ["🌧️", "Non può bagnarsi", "È un uccello marino, ma le sue piume non sono impermeabili: evita di posarsi in acqua."],
      ["🏴‍☠️", "Pirata", "A volte insegue gli altri uccelli per rubare il pesce."],
    ],
  },
  "fregata": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Magnificent_frigatebird"],
    id: [["⚖️","Peso","1,1–1,6 kg"],["🪽","Apertura alare","2,2–2,4 metri"],["🍽️","Cosa mangia","pesci volanti e calamari"]],
    facts: [
      ["🚀", "Velocissima", "Può superare i 150 chilometri all'ora."],
      ["🏴‍☠️", "Ruba il pranzo", "Tormenta gli altri uccelli finché non sputano il pesce, poi lo prende al volo."],
      ["🥚", "Cova da record", "Mamma e papà covano un solo uovo per quasi due mesi."],
    ],
  },
  "fulmaro": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Northern_fulmar"],
    id: [["⚖️","Peso","450–1000 grammi"],["🪽","Apertura alare","1–1,15 metri"],["🎂","Quanto vive","oltre 30 anni, a volte 50"],["🍽️","Cosa mangia","gamberetti, pesci e calamari"]],
    facts: [
      ["👃", "Ottimo fiuto", "Trova il cibo con l'odorato, anche in mezzo al mare aperto."],
      ["💞", "Vecchi amici", "Le coppie restano insieme per tantissimi anni."],
      ["🧮", "Un termometro del mare", "Gli scienziati guardano cosa ha mangiato per capire quanta plastica c'è in mare."],
    ],
  },
  "gabbiano-glauco-del-pacifico": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Glaucous-winged_gull"],
    id: [["⚖️","Peso","0,7–1,7 kg"],["🪽","Apertura alare","1,2–1,5 metri"],["🎂","Quanto vive","record: più di 37 anni"],["🍽️","Cosa mangia","molluschi, stelle marine, pesci"]],
    facts: [
      ["⭐", "Ingoia le stelle marine", "Lo si vede spesso con le braccia di una stella che spuntano dal becco!"],
      ["🗑️", "Ladro di sacchetti", "In città buca i sacchi della spazzatura per cercare da mangiare."],
      ["🩶", "Niente nero", "Le punte delle ali sono grigie come il dorso, invece che nere."],
    ],
  },
  "gabbiano-armeno": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Armenian_gull"],
    id: [["⚖️","Peso","600–960 grammi"],["🪽","Apertura alare","1,2–1,45 metri"],["🍽️","Cosa mangia","pesci, insetti e avanzi"]],
    facts: [
      ["🏔️", "Gabbiano di montagna", "Le colonie più grandi sono sul lago Sevan, in Armenia, a circa 1.900 metri di altezza."],
      ["👁️", "Sguardo scuro", "Ha gli occhi scuri: molti altri gabbiani grandi li hanno chiari."],
      ["⚫", "Becco ad anello", "Vicino alla punta il becco ha una fascia nera e una macchia rossa."],
    ],
  },
  "gabbiano-avorio": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Ivory_gull"],
    id: [["⚖️","Peso","450–690 grammi"],["🪽","Apertura alare","1,1–1,2 metri"],["🍽️","Cosa mangia","pesci, gamberetti e avanzi degli orsi"]],
    facts: [
      ["🧊", "Vive sul ghiaccio", "Resta tutto l'anno vicino al ghiaccio marino: raramente si spinge più a sud."],
      ["🦵", "Zampette nere", "Tutto bianco, ma con le zampe nere e gli occhi scurissimi."],
      ["🌡️", "In pericolo", "Il ghiaccio si scioglie e lui perde la casa: per questo gli scienziati lo seguono."],
    ],
  },
  "gabbiano-codadirondine": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Swallow-tailed_gull"],
    id: [["⚖️","Peso","600–800 grammi"],["🪽","Apertura alare","circa 1,3 metri"],["🍽️","Cosa mangia","calamari e pesci"]],
    facts: [
      ["👁️", "Occhi anti-buio", "Ha occhi enormi con un cerchio rosso intorno: vedono benissimo di notte."],
      ["🌆", "Partenza al tramonto", "Al tramonto tutta la colonia parte verso il mare gridando."],
      ["🥚", "Un uovo alla volta", "Depone un solo uovo e lo cova per poco più di un mese."],
    ],
  },
  "gabbiano-corso": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/gabbiano-corso"],
    id: [["⚖️","Peso","450–700 grammi"],["🪽","Apertura alare","1,1–1,4 metri"],["🍽️","Cosa mangia","soprattutto pesci"]],
    facts: [
      ["📜", "Il nome di uno studioso", "Il suo nome latino, audouinii, ricorda il naturalista francese Audouin."],
      ["📈", "Salvato dalla scomparsa", "Negli anni Sessanta ne restavano pochissimi. Proteggendo le isole, sono tornati a migliaia."],
      ["🇮🇹", "Isole italiane", "Fa il nido in Sardegna, nell'Arcipelago Toscano e in altre isole."],
    ],
  },
  "gabbiano-del-caspio": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Caspian_gull"],
    id: [["⚖️","Peso","0,7–1,6 kg"],["🪽","Apertura alare","1,4–1,55 metri"],["🍽️","Cosa mangia","pesci, topi, insetti e avanzi"]],
    facts: [
      ["🐹", "Caccia nella steppa", "In primavera vola lontano dal lago per prendere i citelli, piccoli scoiattoli di terra."],
      ["🦵", "Alto e snello", "Ha zampe e becco più lunghi e sottili del gabbiano reale."],
      ["🥚", "Due o tre uova", "I genitori le covano per circa quattro settimane."],
    ],
  },
  "gabbiano-di-sabine": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Sabine's_gull"],
    id: [["⚖️","Peso","circa 200 grammi"],["🪽","Apertura alare","90–100 cm"],["🍽️","Cosa mangia","insetti d'estate, pesciolini in mare"]],
    facts: [
      ["🏆", "Il gabbiano che viaggia di più", "Ogni anno può volare fino a 39.000 chilometri: quasi il giro della Terra!"],
      ["🔺", "Ali a triangoli", "In volo mostra un disegno di triangoli neri, bianchi e grigi."],
      ["👨", "Il fratello di Sabine", "Lo scopritore, Edward Sabine, mandò gli esemplari a suo fratello, che gli diede il nome di famiglia."],
    ],
  },
  "gabbiano-di-thayer": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Thayer's_gull"],
    id: [["⚖️","Peso","0,7–1,5 kg"],["🪽","Apertura alare","1,3–1,5 metri"],["🍽️","Cosa mangia","pesci, molluschi e avanzi"]],
    facts: [
      ["🤔", "Il gabbiano rompicapo", "Gli scienziati hanno discusso per anni se fosse una specie a sé o un tipo di gabbiano d'Islanda."],
      ["🧗", "Nido sulla parete", "Depone le uova su scogliere ripidissime, lontano dalle volpi artiche."],
      ["🕶️", "Occhi scuri", "Spesso ha gli occhi scuri, che lo distinguono da altri gabbiani simili."],
    ],
  },
  "gabbiano-glauco": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Glaucous_gull"],
    id: [["⚖️","Peso","1–2,7 kg"],["🪽","Apertura alare","1,3–1,7 metri"],["🍽️","Cosa mangia","pesci, uova, uccellini e avanzi"]],
    facts: [
      ["🥈", "Secondo al mondo", "È il secondo gabbiano più grande che esista."],
      ["🤍", "Senza nero", "Non ha nemmeno una piuma nera, né sulle ali né sulla coda."],
      ["🐻‍❄️", "Al seguito dell'orso", "Come il gabbiano avorio, mangia volentieri gli avanzi dell'orso polare."],
    ],
  },
  "gabbiano-reale-mediterraneo": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/gabbiano-reale"],
    id: [["⚖️","Peso","0,55–1,6 kg"],["🪽","Apertura alare","1,2–1,55 metri"],["🍽️","Cosa mangia","di tutto: pesci, insetti, avanzi"]],
    facts: [
      ["🦵", "Zampe gialle", "In inglese si chiama \"gabbiano dalle zampe gialle\". Il gabbiano reale nordico le ha rosa."],
      ["🐀", "Cacciatore di città", "Durante il lockdown a Roma trovava pochi rifiuti e si è messo a cacciare topi e uccelli."],
      ["👶", "Al nido per poco", "I pulcini imparano a volare dopo 35–40 giorni."],
    ],
  },
  "gabbiano-reale-americano": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/American_herring_gull"],
    id: [["⚖️","Peso","1–1,65 kg"],["🪽","Apertura alare","1,2–1,55 metri"],["🍽️","Cosa mangia","cozze, granchi, pesci e avanzi"]],
    facts: [
      ["🌊", "Traversata dell'oceano", "Nel 1937 uno nato in Canada fu ritrovato in Spagna!"],
      ["💞", "Coppie affiatate", "Alcune coppie restano vicine tutto l'anno, altre si ritrovano solo in primavera."],
      ["👨‍👩‍👧", "Tutto a metà", "Mamma e papà costruiscono il nido, covano e danno da mangiare insieme."],
    ],
  },
  "gabbiano-reale-nordico": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/European_herring_gull"],
    id: [["⚖️","Peso","0,7–1,5 kg"],["🪽","Apertura alare","1,25–1,55 metri"],["🍽️","Cosa mangia","granchi, pesci, lombrichi e avanzi"]],
    facts: [
      ["🔴", "Il bottone della pappa", "I pulcini beccano la macchia rossa sul becco dei genitori per dire: ho fame!"],
      ["🍞", "Pescatore furbo", "È stato visto usare pezzetti di pane come esca per catturare i pesci rossi."],
      ["🎂", "Vita lunga", "Il più vecchio conosciuto è arrivato a 49 anni!"],
    ],
  },
  "gabbiano-roseo": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/gabbiano-roseo"],
    id: [["⚖️","Peso","220–350 grammi"],["🪽","Apertura alare","90–102 cm"],["🍽️","Cosa mangia","pesciolini e insetti"]],
    facts: [
      ["🤿", "Pesca al volo", "Vola a pochi metri dall'acqua e si tuffa quando vede un pesce."],
      ["🧂", "Ama il sale", "Vive in saline e lagune salate."],
      ["🇮🇹", "In Italia dal 1976", "Da noi fa il nido in Puglia, Sardegna, Sicilia e nelle Valli di Comacchio."],
    ],
  },
  "gabbiano-tridattilo": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Black-legged_kittiwake"],
    id: [["⚖️","Peso","305–525 grammi"],["🪽","Apertura alare","91–105 cm"],["🍽️","Cosa mangia","pesci e gamberetti"]],
    facts: [
      ["3️⃣", "Tre dita", "\"Tridattilo\" vuol dire con tre dita: il quarto dito quasi non si vede."],
      ["🗣️", "Dice il suo nome", "In inglese si chiama \"kittiwake\", proprio come il suo verso: kitti-ueik!"],
      ["🧘", "Pulcini immobili", "I piccoli imparano a stare fermissimi: un passo di troppo e si cade dalla scogliera."],
    ],
  },
  "gallo-cedrone": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/gallo-cedrone"],
    id: [["⚖️","Peso","maschi circa 4 kg, femmine 1,8"],["🪽","Apertura alare","70–125 cm"],["🍽️","Cosa mangia","mirtilli, germogli e aghi di pino"]],
    facts: [
      ["🎿", "Racchette incorporate", "D'inverno gli crescono ai lati delle dita delle frange che lo aiutano sulla neve."],
      ["🌲", "Mangia aghi di pino", "Nei mesi freddi vive quasi solo di aghi di conifere."],
      ["🤫", "Ha bisogno di silenzio", "Se lo spaventi d'inverno spreca energie preziose: nel bosco resta sui sentieri!"],
    ],
  },
  "garzetta-nivea": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Snowy_egret"],
    id: [["⚖️","Peso","circa 370 grammi"],["🪽","Apertura alare","circa 1 metro"],["🍽️","Cosa mangia","pesci, gamberi, rane e insetti"]],
    facts: [
      ["👒", "Più cara dell'oro", "Nell'Ottocento le sue piume finivano sui cappelli delle signore. Così nacquero le prime leggi per proteggere gli uccelli."],
      ["💛", "Pantofole gialle", "I piedi gialli, in fondo alle zampe nere, sembrano pantofoline."],
      ["🎪", "Corteggiatore scatenato", "Il maschio fa inchini, tuffi e capriole per conquistare la femmina."],
    ],
  },
  "gatto": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Cat"],
    id: [["⚖️","Peso","4–5 kg"],["📏","Lunghezza","circa 46 cm, più la coda"],["🎂","Quanto vive","12–18 anni"],["🍽️","Cosa mangia","carne: topi, uccellini e crocchette"]],
    facts: [
      ["👶", "Miagola per noi", "Da adulti i gatti miagolano poco tra loro: lo fanno soprattutto per parlare con le persone."],
      ["🎯", "Cade in piedi", "Ha una schiena così flessibile che si gira in aria in un attimo."],
      ["🧼", "Pulitissimo", "Passa tantissimo tempo a leccarsi il pelo: la lingua ruvida funziona come un pettine."],
    ],
  },
  "gatto-pescatore": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Fishing_cat"],
    id: [["⚖️","Peso","5–17 kg"],["📏","Lunghezza","57–78 cm, più la coda"],["🎂","Quanto vive","fino a 10 anni in cattività"],["🍽️","Cosa mangia","soprattutto pesci"]],
    facts: [
      ["🎣", "Il trucco dell'insetto", "Tocca piano l'acqua con la zampa, come farebbe un insetto: il pesce si avvicina… preso!"],
      ["🧥", "Cappotto impermeabile", "Sotto il pelo ha una seconda pelliccia fittissima che non fa passare l'acqua."],
      ["👶", "Gattini minuscoli", "Alla nascita pesano solo 170 grammi, come una mela."],
    ],
  },
  "gazza-marina": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Razorbill"],
    id: [["⚖️","Peso","500–890 grammi"],["🪽","Apertura alare","63–68 cm"],["🎂","Quanto vive","circa 13 anni, record 41"],["🍽️","Cosa mangia","pesciolini"]],
    facts: [
      ["💍", "Un amore solo", "Sceglie un compagno e resta con lui per tutta la vita."],
      ["🐧", "Non è un pinguino", "Gli somiglia, ma vive al Nord e sa volare benissimo."],
      ["🤿", "Nuotatrice profonda", "Può scendere a più di cento metri per inseguire i pesci."],
    ],
  },
  "germano-reale": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/germano-reale"],
    id: [["⚖️","Peso","0,7–1,6 kg"],["🪽","Apertura alare","81–98 cm"],["🍽️","Cosa mangia","piante, semi, insetti"]],
    facts: [
      ["😴", "Dorme con un occhio aperto", "Metà del cervello riposa, l'altra metà controlla se arriva un predatore."],
      ["👴", "Il nonno delle papere", "Quasi tutte le anatre domestiche discendono da lui."],
      ["👶", "In volo dopo due mesi", "Gli anatroccoli nuotano subito, ma volano solo dopo 50–60 giorni."],
    ],
  },
  "ghepardo": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Cheetah"],
    id: [["⚖️","Peso","21–65 kg"],["📏","Altezza","67–94 cm alla spalla"],["🎂","Quanto vive","fino a 14–15 anni"],["🍽️","Cosa mangia","gazzelle, impala e lepri"]],
    facts: [
      ["😿", "Lacrime nere", "Le righe nere sul muso forse lo aiutano a non farsi abbagliare dal sole."],
      ["🐱", "Fa le fusa", "Non sa ruggire: fa le fusa, miagola e cinguetta come un uccellino!"],
      ["🎯", "Avvicinamento segreto", "Si avvicina piano, poi scatta. La corsa dura spesso meno di un minuto."],
    ],
  },
  "gheppio": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/gheppio"],
    id: [["⚖️","Peso","140–310 grammi"],["🪽","Apertura alare","65–82 cm"],["🎂","Quanto vive","spesso pochi anni, record 24"],["🍽️","Cosa mangia","topolini, insetti e lucertole"]],
    facts: [
      ["👫", "Colori diversi", "Il maschio ha testa e coda grigie, la femmina è marrone a righe."],
      ["🪟", "Vicino di casa", "Fa il nido su palazzi, chiese, tralicci e persino nei vasi sui balconi."],
      ["🎯", "Testa immobile", "Mentre sta sospeso nel vento il corpo si muove, ma la testa resta ferma come fissata con la colla."],
    ],
  },
  "gheppio-australiano": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Nankeen_kestrel"],
    id: [["⚖️","Peso","115–270 grammi"],["🪽","Apertura alare","66–78 cm"],["🍽️","Cosa mangia","insetti, topolini e lucertole"]],
    facts: [
      ["🐢", "Non ha fretta", "Gli altri falchi puntano sulla velocità, lui preferisce aspettare e guardare."],
      ["🎁", "Papà rifornisce", "La femmina cova da sola per quasi un mese, il maschio le porta da mangiare."],
      ["🏠", "Si adatta", "Va bene un albero cavo, una scogliera o il tetto di un palazzo."],
    ],
  },
  "ghiandaia": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/ghiandaia"],
    id: [["⚖️","Peso","140–190 grammi"],["🪽","Apertura alare","52–58 cm"],["🍽️","Cosa mangia","ghiande, faggiole e insetti"]],
    facts: [
      ["🎭", "Imita i rapaci", "Sa copiare la poiana e l'astore così bene da ingannare anche gli esperti."],
      ["🐜", "Il bagno di formiche", "Si siede sui formicai: l'acido delle formiche forse la aiuta contro i parassiti."],
      ["💙", "Piume preziose", "Sulle ali ha piccole piume azzurre a righe nere, bellissime."],
    ],
  },
  "ghiandaia-marina": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/ghiandaia-marina"],
    id: [["⚖️","Peso","circa 130–150 grammi"],["🪽","Apertura alare","52–58 cm"],["🍽️","Cosa mangia","coleotteri, cavallette e lucertole"]],
    facts: [
      ["🤢", "Vomito all'arancia", "Se hanno paura, i pulcini vomitano un liquido arancione puzzolente."],
      ["👀", "Vedetta sui fili", "Sta ferma sui cavi della luce e scende di colpo quando vede un insetto."],
      ["📦", "Casette per lei", "Fa il nido in buchi e vecchi casolari: in Italia la aiutano con le cassette nido."],
    ],
  },
  "girfalco": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Gyrfalcon"],
    id: [["⚖️","Peso","0,8–2,1 kg"],["🪽","Apertura alare","1,1–1,35 metri"],["🎂","Quanto vive","fino a 20 anni"],["🍽️","Cosa mangia","pernici bianche e uccelli marini"]],
    facts: [
      ["👑", "Falco da re", "Nel Medioevo era il falco più prezioso: si regalava a re e imperatori."],
      ["🏠", "Nidi antichissimi", "In Groenlandia alcuni nidi sono usati, generazione dopo generazione, da più di duemila anni!"],
      ["🧊", "Riposa sugli iceberg", "D'inverno alcuni vivono in mare, riposando sui ghiacci galleggianti."],
    ],
  },
  "globicefalo": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Short-finned_pilot_whale"],
    id: [["⚖️","Peso","fino a 3–4 tonnellate"],["📏","Lunghezza","fino a 7,2 metri"],["🎂","Quanto vive","45 anni i maschi, 60 le femmine"],["🍽️","Cosa mangia","soprattutto calamari"]],
    facts: [
      ["👵", "Nonne preziose", "Le femmine smettono di fare cuccioli verso i 40 anni, poi aiutano il resto della famiglia."],
      ["🐆", "Il ghepardo degli abissi", "Fa scatti velocissimi in profondità per rincorrere i calamari."],
      ["👋", "Schiaffi all'acqua", "Batte la coda sulla superficie: può essere un gioco o un messaggio."],
    ],
  },
  "gnu": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Blue_wildebeest"],
    id: [["⚖️","Peso","140–290 kg"],["📏","Altezza","1,15–1,45 metri alla spalla"],["🎂","Quanto vive","circa 20 anni in cattività"],["🍽️","Cosa mangia","erba bassa e fresca"]],
    facts: [
      ["👶", "Pronti in pochi minuti", "I piccoli nascono quasi tutti nello stesso periodo e dopo pochi minuti sanno già correre."],
      ["🏃", "Veloce come un'auto", "Può arrivare a 80 chilometri all'ora."],
      ["🐮", "Fa \"gnu\"", "Il suo nome imita il verso che fa: un muggito corto, \"gnu!\"."],
    ],
  },
  "grifone-del-bengala": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/White-rumped_vulture"],
    id: [["⚖️","Peso","3,5–7,5 kg"],["🪽","Apertura alare","1,9–2,6 metri"],["🍽️","Cosa mangia","animali morti"]],
    facts: [
      ["💊", "Colpa di una medicina", "Si chiama diclofenac: innocua per le mucche, mortale per lui. Oggi in molti Paesi è vietata."],
      ["🏠", "Palazzo di nidi", "Fa il nido in gruppo sui grandi alberi, anche vicino ai villaggi."],
      ["💗", "Coccole col becco", "Per corteggiarla il maschio accarezza con il becco la testa e il collo della femmina."],
    ],
  },
  "grifone-dell-himalaya": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Himalayan_vulture"],
    id: [["⚖️","Peso","6–12,5 kg"],["🪽","Apertura alare","2,6–3,1 metri"],["🍽️","Cosa mangia","animali morti, soprattutto yak"]],
    facts: [
      ["🥈", "Quasi il più grande", "È tra gli avvoltoi più grandi del mondo: ad ali aperte può arrivare a tre metri."],
      ["🥚", "Due mesi di cova", "Depone un solo uovo e lo cova per quasi due mesi."],
      ["❄️", "Collo di piume", "Ha un collare di piume morbide che lo scalda nel gelo."],
    ],
  },
  "grifone-africano": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/White-backed_vulture"],
    id: [["⚖️","Peso","4,2–7,2 kg"],["🪽","Apertura alare","2–2,25 metri"],["🍽️","Cosa mangia","animali morti"]],
    facts: [
      ["👀", "Copiare dai vicini", "Se un grifone scende a mangiare, gli altri lo vedono da lontano e arrivano tutti."],
      ["🌳", "Nido in cima", "Fa il nido in cima agli alberi alti della savana."],
      ["⏳", "Cresce con calma", "Il piccolo resta nel nido per quattro o cinque mesi."],
    ],
  },
  "gru-americana": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Whooping_crane"],
    id: [["⚖️","Peso","6–7,3 kg"],["🪽","Apertura alare","2–2,3 metri"],["🍽️","Cosa mangia","granchi, molluschi, insetti e piante"]],
    facts: [
      ["🎺", "Tromba nella gola", "La sua voce si sente a chilometri: dentro il petto ha una trachea lunghissima e arrotolata."],
      ["🧑‍🎨", "Mamme travestite", "Chi alleva i pulcini si veste da gru e usa un pupazzo, così non si abituano alle persone."],
      ["📏", "La più alta d'America", "In piedi è alta circa un metro e mezzo."],
    ],
  },
  "gru-antigone": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Sarus_crane"],
    id: [["⚖️","Peso","5–12 kg"],["🪽","Apertura alare","2,2–2,5 metri"],["🍽️","Cosa mangia","radici, semi e insetti"]],
    facts: [
      ["💍", "Simbolo dell'amore", "In India si crede che resti fedele per tutta la vita: agli sposi si augura di essere come loro."],
      ["🔴", "Cappuccio rosso", "Ha la testa e la parte alta del collo rosse, senza piume."],
      ["🌾", "Vicina dei contadini", "Fa il nido anche nelle risaie, in mezzo ai campi."],
    ],
  },
  "gru-canadese": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Sandhill_crane"],
    id: [["⚖️","Peso","3–5 kg"],["🪽","Apertura alare","1,65–2,3 metri"],["🍽️","Cosa mangia","semi, mais, radici e insetti"]],
    facts: [
      ["🦴", "Antichissima", "Gru come lei volavano già due milioni e mezzo di anni fa: è tra gli uccelli più antichi."],
      ["🎨", "Si dipinge", "Si spalma fango sulle piume grigie, che diventano color ruggine."],
      ["👶", "Subito in piedi", "I pulcini nascono con gli occhi aperti e lasciano il nido dopo un giorno."],
    ],
  },
  "gru": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Common_crane"],
    id: [["⚖️","Peso","3–6 kg"],["🪽","Apertura alare","1,8–2,4 metri"],["🎂","Quanto vive","di solito fino a 25 anni"],["🍽️","Cosa mangia","radici, semi, bacche e ghiande"]],
    facts: [
      ["🎺", "Si sente prima di vederla", "Le gru in viaggio chiamano forte: alza gli occhi e cerca una grande V nel cielo."],
      ["🔴", "Macchia rossa", "Quella sulla testa non è di piume: è pelle rossa."],
      ["🌙", "Dorme con i piedi a mollo", "Di notte riposa nell'acqua bassa, dove sente arrivare i nemici."],
    ],
  },
  "gru-collobianco": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/White-naped_crane"],
    id: [["⚖️","Peso","circa 5,6 kg"],["📏","Altezza","circa 1,3 metri"],["🍽️","Cosa mangia","radici, tuberi e chicchi di riso"]],
    facts: [
      ["🇰🇷", "La pace dei confini", "Molte passano l'inverno nella zona vuota tra le due Coree, dove non entra quasi nessuno."],
      ["🦵", "Zampe rosa", "È grigia e bianca, con le zampe di un bel rosa."],
      ["🌾", "Pasto d'inverno", "Nei mesi freddi raccoglie nei campi i chicchi di riso caduti."],
    ],
  },
  "gru-collonero": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Black-necked_crane"],
    id: [["⚖️","Peso","circa 5,5 kg"],["🪽","Apertura alare","circa 2,35 metri"],["🍽️","Cosa mangia","radici, insetti, orzo e patate"]],
    facts: [
      ["⛰️", "Gru di montagna", "È l'unica gru che vive tutto l'anno in alta quota."],
      ["🥔", "Ruba patate", "A volte scava nei campi per mangiare patate, carote e rape."],
      ["👘", "Riconosce i vestiti", "Pare che si fidi di più di chi porta gli abiti tradizionali del posto."],
    ],
  },
  "guaciaro": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Oilbird"],
    id: [["⚖️","Peso","350–475 grammi"],["🪽","Apertura alare","circa 95 cm"],["🍽️","Cosa mangia","frutti, soprattutto di palma"]],
    facts: [
      ["👁️", "Occhi da campione", "I suoi occhi raccolgono più luce di quelli di qualsiasi altro uccello."],
      ["🍼", "Pulcini cicciottelli", "I piccoli mangiano così tanta frutta che arrivano a pesare più dei genitori."],
      ["🌱", "Semina la foresta", "Mangia i frutti di tantissime piante e ne sparge i semi volando."],
    ],
  },
  "gufo-della-virginia": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Great_horned_owl"],
    id: [["⚖️","Peso","1–2,5 kg"],["🪽","Apertura alare","0,9–1,5 metri"],["🎂","Quanto vive","circa 13 anni, record quasi 29"],["🍽️","Cosa mangia","conigli, topi e perfino puzzole"]],
    facts: [
      ["🦨", "Non teme le puzzole", "È uno dei pochi che caccia le puzzole: sente poco gli odori."],
      ["🔄", "Testa girevole", "Può girare la testa di 270 gradi, quasi un giro completo."],
      ["🦶", "Piedoni", "Con le dita aperte la sua zampa è lunga circa venti centimetri."],
    ],
  },
  "gufo-di-palude": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Short-eared_owl"],
    id: [["⚖️","Peso","206–475 grammi"],["🪽","Apertura alare","85–110 cm"],["🍽️","Cosa mangia","soprattutto topolini"]],
    facts: [
      ["👏", "Applaude in volo", "Per farsi notare il maschio batte le ali sotto la pancia: sembra un applauso."],
      ["👂", "Ciuffi quasi invisibili", "Ha due ciuffetti così piccoli che si vedono solo quando si spaventa."],
      ["🌍", "Gran viaggiatore", "Vola anche sopra il mare e ha raggiunto isole lontanissime, come le Hawaii."],
    ],
  },
  "ninox-del-giappone": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Northern_boobook"],
    id: [["⚖️","Peso","170–230 grammi"],["🪽","Apertura alare","60–70 cm"],["🍽️","Cosa mangia","soprattutto insetti"]],
    facts: [
      ["🌙", "Spuntino al lampione", "Sta fermo su un ramo e prende al volo falene e coleotteri."],
      ["🦅", "Mezzo falco", "Ha la testa tonda, senza disco sul muso, e la coda lunga: sembra un falco."],
      ["🎵", "Uh-uh, uh-uh", "Il suo canto è fatto di due note ripetute, nelle notti di primavera."],
    ],
  },
  "gufo-reale": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/gufo-reale"],
    id: [["⚖️","Peso","1,5–4,6 kg"],["🪽","Apertura alare","1,6–1,9 metri"],["🎂","Quanto vive","fino a 20 anni"],["🍽️","Cosa mangia","topi, ricci, conigli e uccelli"]],
    facts: [
      ["📣", "Un nome che canta", "Il suo nome latino, Bubo bubo, imita il suo verso profondo."],
      ["🦔", "Mangia i ricci", "Con gli artigli riesce a sfilare la pelle spinosa del riccio."],
      ["⛰️", "Nido nella roccia", "In Italia fa il nido su pareti rocciose e cave, soprattutto in montagna."],
    ],
  },
  "ibis-bianco": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/American_white_ibis"],
    id: [["⚖️","Peso","0,6–1,3 kg"],["🪽","Apertura alare","90–105 cm"],["🎂","Quanto vive","circa 16 anni, 20 in cattività"],["🍽️","Cosa mangia","gamberi di fiume, granchi e insetti"]],
    facts: [
      ["🌀", "Lo dice la leggenda", "Si racconta che sia l'ultimo a ripararsi dagli uragani e il primo a tornare."],
      ["🎨", "Da grigio a bianco", "I giovani sono marroni: diventano bianchi verso i due anni."],
      ["🔴", "Faccia rossa", "In primavera becco, faccia e zampe diventano di un rosso acceso."],
    ],
  },
  "ibis-eremita": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Northern_bald_ibis"],
    id: [["⚖️","Peso","1–1,3 kg"],["🪽","Apertura alare","1,25–1,35 metri"],["🎂","Quanto vive","20–25 anni in cattività"],["🍽️","Cosa mangia","insetti, lucertole e vermi"]],
    facts: [
      ["👩‍✈️", "Mamma pilota", "Due persone allevano i pulcini e poi volano davanti a loro: gli ibis le seguono come fossero i genitori."],
      ["🇮🇹", "Inverno in Toscana", "Molti passano l'inverno nella laguna di Orbetello."],
      ["🎸", "Ciuffo da punk", "Ha la testa rossa e pelata e un ciuffo di piume lunghe sul collo."],
    ],
  },
  "khulan": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Mongolian_wild_ass"],
    id: [["⚖️","Peso","200–260 kg"],["📏","Altezza","circa 1,3 metri alla spalla"],["🍽️","Cosa mangia","erba e arbusti"]],
    facts: [
      ["🏃", "Vento del deserto", "È uno dei cavallini selvatici più veloci: può raggiungere i 70 chilometri all'ora."],
      ["🌍", "Spazi enormi", "In un anno si sposta in un'area enorme, anche di decine di migliaia di chilometri quadrati."],
      ["🚧", "Fermato dalle barriere", "Recinti e ferrovie gli bloccano la strada: gli scienziati studiano come aiutarlo a passare."],
    ],
  },
  "labbo-codalunga": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Long-tailed_jaeger"],
    id: [["⚖️","Peso","230–444 grammi"],["🪽","Apertura alare","1–1,2 metri"],["🍽️","Cosa mangia","lemming, pesciolini e insetti"]],
    facts: [
      ["🎏", "Coda da aquilone", "D'estate le due piume centrali della coda sporgono di 15 centimetri."],
      ["🥚", "Decidono i lemming", "Se quell'anno i lemming sono pochi, spesso non fa nemmeno il nido."],
      ["📏", "Il più piccolo", "È il più piccolo della famiglia dei labbi, famosi ladri di pesce."],
    ],
  },
  "lamantino": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/West_Indian_manatee"],
    id: [["⚖️","Peso","200–600 kg"],["📏","Lunghezza","2,7–3,5 metri"],["🎂","Quanto vive","50 anni e più"],["🍽️","Cosa mangia","piante d'acqua"]],
    facts: [
      ["🦷", "Denti a nastro", "I denti consumati cadono e da dietro ne arrivano sempre di nuovi, come su un nastro trasportatore."],
      ["🎂", "Il nonno Snooty", "Un lamantino di nome Snooty è vissuto 69 anni in Florida."],
      ["🧜", "Sirena per sbaglio", "Forse i marinai, vedendolo da lontano, hanno inventato le sirene."],
    ],
  },
  "lemure-catta": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Ring-tailed_lemur"],
    id: [["⚖️","Peso","2,2–3,5 kg"],["📏","Lunghezza","39–46 cm, più 60 di coda"],["🎂","Quanto vive","fino a 27 anni in cattività"],["🍽️","Cosa mangia","frutta e foglie, molto tamarindo"]],
    facts: [
      ["🦨", "Gare di puzza", "I maschi si strofinano la coda con il loro odore e la agitano contro il rivale: vince chi puzza di più!"],
      ["👑", "Comandano le femmine", "Nel gruppo sono loro a mangiare per prime."],
      ["🏁", "Coda-bandiera", "La tengono dritta in alto per non perdersi di vista."],
    ],
  },
  "leone-marino": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/California_sea_lion"],
    id: [["⚖️","Peso","femmine circa 100 kg, maschi 350"],["📏","Lunghezza","2,1–2,7 metri"],["🍽️","Cosa mangia","pesci, calamari e polpi"]],
    facts: [
      ["🎵", "Ronan batte il tempo", "Una femmina di nome Ronan ha imparato a muovere la testa a ritmo di musica."],
      ["🤿", "Dieci minuti sott'acqua", "Può tuffarsi oltre i 270 metri e restare sotto quasi dieci minuti."],
      ["🐶", "Abbaia", "Il suo verso sembra proprio quello di un cane."],
    ],
  },
  "leopardo": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Leopard"],
    id: [["⚖️","Peso","20–72 kg"],["📏","Lunghezza","92–183 cm, più la coda"],["🎂","Quanto vive","record 24 anni in cattività"],["🍽️","Cosa mangia","antilopi, scimmie e piccoli animali"]],
    facts: [
      ["🌹", "Macchie a rosetta", "Le macchie sembrano piccole rose, e ogni leopardo ha un disegno tutto suo."],
      ["🤸", "Salti da campione", "Salta sei metri in lungo e tre in alto."],
      ["🐾", "Un gatto adattabile", "Vive in savane, foreste, montagne e perfino alla periferia di grandi città."],
    ],
  },
  "lepre-artica": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Arctic_hare"],
    id: [["⚖️","Peso","2,5–5,5 kg"],["📏","Lunghezza","43–70 cm"],["🍽️","Cosa mangia","soprattutto salice artico"]],
    facts: [
      ["🌨️", "Quasi un solo cibo", "Il salice artico è quasi tutta la sua dieta: lo trova scavando nella neve."],
      ["⚾", "Palla di pelo", "Con il gelo si raggomitola e nasconde orecchie e zampe per restare al caldo."],
      ["🦘", "In piedi", "Sa correre e saltellare sulle sole zampe posteriori, come un piccolo canguro."],
    ],
  },
  "lepre": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/European_hare"],
    id: [["⚖️","Peso","3,5–5 kg"],["📏","Lunghezza","55–65 cm"],["🍽️","Cosa mangia","erba, germogli e cortecce"]],
    facts: [
      ["🥊", "Boxe d'amore", "Spesso è la femmina che prende a pugni un maschio troppo insistente!"],
      ["👀", "Nata pronta", "I leprotti nascono con il pelo e gli occhi aperti. I conigli invece nascono nudi e ciechi."],
      ["🌱", "Senza tana", "Non scava: riposa in una piccola conca tra l'erba e scappa solo all'ultimo momento."],
    ],
  },
  "lince-rossa": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Bobcat"],
    id: [["⚖️","Peso","4–18 kg"],["📏","Lunghezza","fino a 125 cm con la coda"],["🎂","Quanto vive","circa 7 anni"],["🍽️","Cosa mangia","conigli, lepri e topi"]],
    facts: [
      ["👂", "Orecchie a punta", "Ha piccoli ciuffi neri sulle orecchie, come le altre linci."],
      ["🕵️", "Maestra di nascondino", "Vive anche vicino alle case, ma quasi nessuno la vede."],
      ["🌗", "Cambia orario", "D'inverno esce di più di giorno, perché è allora che si muovono le sue prede."],
    ],
  },
  "martora-pescatrice": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Fisher_(animal)"],
    id: [["⚖️","Peso","2–6 kg"],["📏","Lunghezza","75–120 cm con la coda"],["🎂","Quanto vive","circa 10 anni"],["🍽️","Cosa mangia","lepri, istrici, scoiattoli e frutta"]],
    facts: [
      ["🌲", "A testa in giù", "Gira le zampe dietro quasi al contrario, così scende dai tronchi a testa in giù."],
      ["❓", "Un nome sbagliato", "Forse \"pescatrice\" viene da una vecchia parola per la puzzola europea, a cui somiglia."],
      ["🐶", "Grande come un gatto lungo", "È una delle martore più grandi del Nord America."],
    ],
  },
  "marzaiola-americana": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Blue-winged_teal"],
    id: [["⚖️","Peso","circa 370 grammi"],["🪽","Apertura alare","circa 58 cm"],["🍽️","Cosa mangia","semi, piante e animaletti"]],
    facts: [
      ["🌙", "Mezzaluna bianca", "In primavera il maschio ha davanti all'occhio una mezzaluna bianca."],
      ["💙", "Ali azzurre", "Quando vola mostra sulle ali una grande macchia celeste."],
      ["🚫", "Un mese senza volare", "D'estate il maschio cambia le piume tutte insieme e per tre o quattro settimane non vola."],
    ],
  },
  "merlo": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/merlo"],
    id: [["⚖️","Peso","80–125 grammi"],["🪽","Apertura alare","34–38 cm"],["🎂","Quanto vive","in media 2–3 anni, record quasi 22"],["🍽️","Cosa mangia","vermi, insetti e bacche"]],
    facts: [
      ["👂", "Ascolta i lombrichi", "Corre, si ferma e piega la testa: sta cercando i vermi nel prato."],
      ["👩", "Lei è marrone", "La femmina non è nera ma marrone: così si nasconde quando cova."],
      ["❄️", "I giorni della merla", "Una leggenda italiana dice che i merli erano bianchi e diventarono neri rifugiandosi in un camino!"],
    ],
  },
  "merlo-rugginoso": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Rusty_blackbird"],
    id: [["⚖️","Peso","circa 60 grammi"],["🪽","Apertura alare","circa 37 cm"],["🍽️","Cosa mangia","insetti d'acqua e semi"]],
    facts: [
      ["🍃", "Gira le foglie", "Cammina nell'acqua bassa e rovescia le foglie con il becco per trovare insetti."],
      ["📉", "Mistero da risolvere", "Negli ultimi decenni è diminuito tantissimo e gli scienziati cercano di capire perché."],
      ["🚪", "Cigola", "Il suo canto finisce con un suono acuto, come un cancello arrugginito!"],
    ],
  },
  "molosso-di-cestoni": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/European_free-tailed_bat"],
    id: [["⚖️","Peso","25–50 grammi"],["🪽","Apertura alare","40–45 cm"],["🍽️","Cosa mangia","falene e altri insetti"]],
    facts: [
      ["👂", "Lo senti anche tu", "I suoi richiami sono così bassi che anche noi possiamo sentirli: sembrano dei \"tsic\"."],
      ["🐭", "Coda da topo", "La sua coda spunta libera oltre la pelle delle ali: tra i pipistrelli europei è raro."],
      ["💧", "Beve poco", "Quasi tutta l'acqua che gli serve la prende dagli insetti."],
    ],
  },
  "moretta-americana": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Lesser_scaup"],
    id: [["⚖️","Peso","0,45–1,1 kg"],["🪽","Apertura alare","68–78 cm"],["🎂","Quanto vive","record: oltre 18 anni"],["🍽️","Cosa mangia","cozze, vongole e semi"]],
    facts: [
      ["💙", "Becco blu", "Il maschio ha il becco azzurrino: gli americani la chiamano anche \"beccoblù\"."],
      ["🤿", "Pesca sul fondo", "Si tuffa e filtra il fango per trovare i molluschi."],
      ["🦆", "Tantissime", "È una delle anatre tuffatrici più numerose d'America."],
    ],
  },
  "moretta-codona": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/moretta-codona"],
    id: [["⚖️","Peso","0,6–1 kg"],["🪽","Apertura alare","65–82 cm"],["🍽️","Cosa mangia","molluschi e gamberetti"]],
    facts: [
      ["🎶", "Canterina", "Il maschio ha un richiamo musicale che si sente da lontanissimo."],
      ["👗", "Cambia vestito", "Ha un piumaggio per l'inverno, tutto bianco, e uno scuro per l'estate."],
      ["📏", "Coda lunghissima", "Le piume della coda del maschio sporgono fino a 15 centimetri."],
    ],
  },
  "moriglione": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/moriglione"],
    id: [["⚖️","Peso","0,5–1,2 kg"],["🪽","Apertura alare","72–82 cm"],["🍽️","Cosa mangia","piante, semi e piccoli molluschi"]],
    facts: [
      ["🚀", "Vola veloce", "In volo raggiunge gli 80 chilometri all'ora."],
      ["🏃", "Decollo con rincorsa", "Come molte anatre tuffatrici corre sull'acqua prima di alzarsi."],
      ["🤫", "Quasi muto", "Il maschio di solito tace: fischia piano solo quando corteggia."],
    ],
  },
  "mucca": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Cattle"],
    id: [["⚖️","Peso","600–800 kg le femmine"],["📏","Altezza","circa 1,3–1,5 metri"],["🎂","Quanto vive","fino a 20 anni"],["🍽️","Cosa mangia","erba e trifoglio"]],
    facts: [
      ["🍽️", "Quattro stanze nella pancia", "Lo stomaco ha quattro parti: l'erba torna in bocca e viene masticata di nuovo."],
      ["👀", "Vede quasi dappertutto", "Con gli occhi ai lati della testa controlla quasi tutto intorno a sé."],
      ["🧬", "Nipote dell'uro", "Discende dall'uro, un bue selvatico gigante addomesticato più di diecimila anni fa."],
    ],
  },
  "mugnaiaccio": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Great_black-backed_gull"],
    id: [["⚖️","Peso","0,75–2,3 kg"],["🪽","Apertura alare","1,5–1,7 metri"],["🍽️","Cosa mangia","pesci, uccelli, uova e avanzi"]],
    facts: [
      ["😋", "Bocca larga", "Mangia quasi tutto quello che riesce a inghiottire, anche intero."],
      ["👨‍👩‍👧", "Turni di cova", "Mamma e papà covano le tre uova per circa 28 giorni."],
      ["🏴‍☠️", "Il bullo della spiaggia", "È così grosso che gli altri gabbiani gli lasciano il posto."],
    ],
  },
  "narvalo": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Narwhal"],
    id: [["⚖️","Peso","800–1.600 kg"],["📏","Lunghezza","3–5,5 metri"],["🎂","Quanto vive","circa 50 anni"],["🍽️","Cosa mangia","merluzzi, halibut, gamberi e calamari"]],
    facts: [
      ["🌀", "Dente a spirale", "Il dente gira su se stesso come un cavatappi e al suo interno ha tantissimi nervi."],
      ["🤿", "Negli abissi", "Può scendere oltre i duemila metri, più di quasi tutte le altre balene."],
      ["👑", "Il segreto degli unicorni", "Nel Medioevo i suoi denti si vendevano ai re come veri corni di unicorno!"],
    ],
  },
  "nibbio-bruno": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/nibbio-bruno"],
    id: [["⚖️","Peso","600–930 grammi"],["🪽","Apertura alare","1,35–1,7 metri"],["🍽️","Cosa mangia","animali morti, pesci e avanzi"]],
    facts: [
      ["🔥", "Amico dei pompieri? No!", "In Australia alcuni sono stati visti spostare rametti accesi per far uscire le prede."],
      ["🪁", "Timone di coda", "Gira la coda di continuo per cambiare direzione, senza battere le ali."],
      ["🥪", "Attento al panino", "In Asia e Africa in certe città scende a rubare il cibo dalle mani."],
    ],
  },
  "nibbio-chiocciolaio": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Snail_kite"],
    id: [["⚖️","Peso","350–570 grammi"],["🪽","Apertura alare","1–1,2 metri"],["🍽️","Cosa mangia","quasi solo lumache d'acqua"]],
    facts: [
      ["🪝", "Becco che cresce", "In Florida sono arrivate lumache più grandi: in pochi anni anche i becchi dei nibbi sono diventati più grandi."],
      ["🧭", "Segue l'acqua", "Se la palude si asciuga, vola via a cercarne un'altra."],
      ["🔴", "Occhi rossi", "Gli adulti hanno gli occhi di un rosso acceso."],
    ],
  },
  "nitticora": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/nitticora"],
    id: [["⚖️","Peso","500–800 grammi"],["🪽","Apertura alare","1,05–1,15 metri"],["🍽️","Cosa mangia","pesci, rane, gamberi e insetti"]],
    facts: [
      ["🐦‍⬛", "Il corvo della notte", "Il suo nome vuol dire \"corvo della notte\": di sera fa un verso rauco, \"quak!\"."],
      ["🩰", "Zampe rosa", "Quando si innamora le zampe gialle diventano rosa per qualche settimana."],
      ["🎀", "Piume sulla nuca", "Dietro la testa ha due o tre lunghe piume bianche, che alza per salutare."],
    ],
  },
  "nottola-di-leisler": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Lesser_noctule"],
    id: [["⚖️","Peso","11–20 grammi"],["🪽","Apertura alare","26–33 cm"],["🍽️","Cosa mangia","falene, zanzare e coleotteri"]],
    facts: [
      ["🌇", "Esce presto", "Parte a caccia subito dopo il tramonto, quando c'è ancora un po' di luce."],
      ["☘️", "Regina d'Irlanda", "Nel resto d'Europa è rara, ma in Irlanda è tra i pipistrelli più comuni."],
      ["🌳", "Dorme negli alberi", "Di giorno riposa nei buchi dei tronchi o nelle cassette per pipistrelli."],
    ],
  },
  "oca-canadese": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Canada_goose"],
    id: [["⚖️","Peso","3–6,5 kg"],["🪽","Apertura alare","1,3–1,85 metri"],["🎂","Quanto vive","10–24 anni"],["🍽️","Cosa mangia","erba e chicchi"]],
    facts: [
      ["💍", "Coppia fissa", "Maschio e femmina restano insieme per tutta la vita e difendono i piccoli con coraggio."],
      ["🗺️", "Strada di famiglia", "I giovani imparano il viaggio volando insieme ai genitori."],
      ["🏙️", "Le piacciono i parchi", "In molte città vive nei prati vicino ai laghetti… e lascia tante cacche!"],
    ],
  },
  "oca-colombaccio": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Brant_(goose)"],
    id: [["⚖️","Peso","0,9–2,2 kg"],["🪽","Apertura alare","1–1,2 metri"],["🍽️","Cosa mangia","erbe di mare, muschi e piantine"]],
    facts: [
      ["🧂", "Beve acqua salata", "Come i gabbiani ha ghiandole speciali che eliminano il sale."],
      ["🐟", "Oca o pesce?", "Un tempo in Irlanda si poteva mangiare di venerdì, perché veniva considerata… un pesce!"],
      ["👶", "Autonomi subito", "Un giorno dopo la nascita i piccoli camminano, nuotano e mangiano da soli."],
    ],
  },
  "oca-dell-orinoco": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Orinoco_goose"],
    id: [["⚖️","Peso","1,3–1,8 kg"],["📏","Lunghezza","60–75 cm"],["🍽️","Cosa mangia","erba, semi e alghe"]],
    facts: [
      ["🎺", "Lui fischia, lei gracida", "Il maschio fa un fischio, la femmina un verso più rauco."],
      ["🛡️", "Guardia attenta", "Mentre lei cova, il maschio resta vicino a proteggerla."],
      ["🚶", "Preferisce camminare", "Passa quasi tutto il giorno a terra, sulle spiagge dei fiumi."],
    ],
  },
  "oca-di-hutchins": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Cackling_goose"],
    id: [["⚖️","Peso","1,2–2,5 kg"],["🪽","Apertura alare","circa 1,1–1,2 metri"],["🎂","Quanto vive","circa 20 anni"],["🍽️","Cosa mangia","erba, bacche e chicchi"]],
    facts: [
      ["👶", "Pulcini minuscoli", "Fa il nido nella tundra dell'Artico, dove l'estate dura pochissimo."],
      ["🔬", "Promossa a specie", "Fino al 2004 era considerata solo un tipo piccolo di oca canadese."],
      ["💍", "Sempre insieme", "La coppia può restare unita per tutta la vita."],
    ],
  },
  "oca-facciabianca": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Barnacle_goose"],
    id: [["⚖️","Peso","1,2–2,2 kg"],["🪽","Apertura alare","1,2–1,45 metri"],["🍽️","Cosa mangia","erba e foglioline"]],
    facts: [
      ["🐚", "Nata da una conchiglia?", "Nel Medioevo nessuno vedeva i suoi nidi, lassù nell'Artico: si credeva nascesse dalle conchiglie!"],
      ["⛪", "Vietata dal Papa", "Nel 1215 papa Innocenzo III proibì di mangiarla in Quaresima come se fosse pesce."],
      ["🎭", "Mascherina bianca", "Ha la faccia bianca e il collo nero, come un cappuccio."],
    ],
  },
  "oca-granaiola": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Bean_goose"],
    id: [["⚖️","Peso","1,7–4 kg"],["🪽","Apertura alare","1,4–1,75 metri"],["🍽️","Cosa mangia","erba, semi e radici"]],
    facts: [
      ["💞", "Amore al secondo inverno", "Sceglie il compagno verso i due anni e resta con lui per la vita."],
      ["🥕", "Becco bicolore", "Il becco è nero e arancione, le zampe sono arancioni."],
      ["🌲", "Paludi del Nord", "D'estate fa il nido tra i boschi e le paludi di Scandinavia e Siberia."],
    ],
  },
  "oca-imperatore": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Emperor_goose"],
    id: [["⚖️","Peso","2,3–3,1 kg"],["🪽","Apertura alare","circa 1,2 metri"],["🎂","Quanto vive","12 anni in natura, 25 in cattività"],["🍽️","Cosa mangia","bacche d'estate, molluschi d'inverno"]],
    facts: [
      ["🎨", "Testa arancione", "La testa è bianca, ma spesso diventa color ruggine per il ferro che c'è nell'acqua."],
      ["🐟", "Poco buona", "Mangia molti molluschi: per questo la sua carne ha un sapore forte che non piace a tutti."],
      ["👶", "Mangiano da soli", "Poche ore dopo la nascita i pulcini camminano, nuotano e trovano il cibo."],
    ],
  },
  "oca-indiana": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Bar-headed_goose"],
    id: [["⚖️","Peso","1,9–3,2 kg"],["🪽","Apertura alare","1,4–1,6 metri"],["🍽️","Cosa mangia","erba, orzo, riso"]],
    facts: [
      ["🫁", "Sangue speciale", "Il suo sangue cattura l'ossigeno meglio di quello delle altre oche: utile dove l'aria è sottile."],
      ["🎢", "Su e giù", "Per risparmiare energia segue le montagne salendo e scendendo, come sulle montagne russe."],
      ["🖤", "Due righe in testa", "Si riconosce dalle due strisce nere sulla testa bianca."],
    ],
  },
  "oca-lombardella": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/oca-lombardella"],
    id: [["⚖️","Peso","1,9–3,3 kg"],["🪽","Apertura alare","1,3–1,65 metri"],["🍽️","Cosa mangia","erba, semi e germogli"]],
    facts: [
      ["👨‍👩‍👧", "Famiglia lunga", "I giovani restano con i genitori per anni, e a volte ci sono anche i nonni!"],
      ["😂", "Ride", "Il suo verso acuto ricorda una risata."],
      ["🇮🇹", "Inverno in Italia", "Alcune arrivano nelle zone umide del Nord-est e della Maremma."],
    ],
  },
  "oca-selvatica": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/oca-selvatica"],
    id: [["⚖️","Peso","2,5–4 kg"],["🪽","Apertura alare","1,45–1,8 metri"],["🍽️","Cosa mangia","erba, foglie e chicchi"]],
    facts: [
      ["🧑‍🔬", "La mamma era Konrad", "Lo scienziato Konrad Lorenz fu seguito per anni dalle oche che lo credevano la loro mamma."],
      ["🗣️", "Si riconoscono dalla voce", "Le oche di un gruppo sanno distinguere chi le chiama."],
      ["💍", "Fedeli", "Di solito scelgono un compagno per tutta la vita."],
    ],
  },
  "oca-zamperosee": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Pink-footed_goose"],
    id: [["⚖️","Peso","1,8–3,4 kg"],["🪽","Apertura alare","1,35–1,7 metri"],["🍽️","Cosa mangia","piante della tundra, erba, patate"]],
    facts: [
      ["🧊", "Isole di ghiaccio", "Fa il nido in Islanda, Groenlandia e alle isole Svalbard."],
      ["🪂", "Cadere apposta", "Per scendere in fretta si gira di lato e lascia uscire l'aria dalle ali, come una foglia."],
      ["🥚", "Quattro settimane", "La femmina cova da tre a cinque uova per quasi un mese."],
    ],
  },
  "opossum": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Virginia_opossum"],
    id: [["⚖️","Peso","1,9–2,8 kg"],["📏","Lunghezza","33–55 cm, più la coda"],["🎂","Quanto vive","1–2 anni"],["🍽️","Cosa mangia","frutta, insetti, uova e avanzi"]],
    facts: [
      ["👝", "Come un canguro", "È un marsupiale: i piccoli crescono nella tasca della mamma. È l'unico del Nord America."],
      ["🐝", "Nato minuscolo", "Alla nascita, dopo soli 12 giorni di gravidanza, è grande come un'ape."],
      ["🐍", "Non teme i serpenti", "Il suo sangue lo protegge dal veleno di molti serpenti."],
    ],
  },
  "orchetto-marino": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Common_scoter"],
    id: [["⚖️","Peso","circa 1 kg"],["🪽","Apertura alare","79–90 cm"],["🍽️","Cosa mangia","cozze e altri molluschi"]],
    facts: [
      ["🌬️", "Fischia nel vento", "Le ali del maschio in volo fanno un leggero fischio."],
      ["🤿", "Tuffo di gruppo", "Spesso tutto il gruppo si immerge quasi insieme."],
      ["⛵", "Mare d'inverno", "Sta al largo, dove galleggia come un tappo anche tra le onde grandi."],
    ],
  },
  "orco-marino": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/orco-marino"],
    id: [["⚖️","Peso","1,1–2 kg"],["🪽","Apertura alare","90–100 cm"],["🍽️","Cosa mangia","cozze, granchi e vermi"]],
    facts: [
      ["👩", "Cova la mamma", "La femmina cova da sola per quasi un mese."],
      ["⬜", "Finestra sulle ali", "Quando apre le ali compare un quadrato bianco: è il modo per riconoscerlo."],
      ["🇮🇹", "Raro in Italia", "D'inverno qualcuno arriva nell'alto Adriatico."],
    ],
  },
  "orco-marino-dagli-occhiali": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Surf_scoter"],
    id: [["⚖️","Peso","0,9–1 kg"],["🪽","Apertura alare","circa 77 cm"],["🍽️","Cosa mangia","cozze e altri animaletti di fondale"]],
    facts: [
      ["🤡", "Naso da clown", "I pescatori americani scherzano sul suo becco gonfio e colorato, da vero clown."],
      ["🥚", "Uova di pesce", "In primavera segue le aringhe per mangiarne le uova."],
      ["💥", "Puk-puk!", "Quando corteggia, il maschio gorgoglia e fa un verso che sembra uno scoppio."],
    ],
  },
  "orso-nero": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/American_black_bear"],
    id: [["⚖️","Peso","40–250 kg"],["📏","Altezza","70–105 cm alla spalla"],["🎂","Quanto vive","circa 18 anni, record 39"],["🍽️","Cosa mangia","bacche, ghiande, insetti e pesci"]],
    facts: [
      ["💪", "Fortissimo", "Un orso di 55 chili è stato visto rovesciare con una zampa pietre di 140 chili."],
      ["🏃", "Non scappare!", "Corre a più di 40 chilometri all'ora, più veloce di qualsiasi persona."],
      ["😴", "Mamma nel sonno", "I cuccioli nascono in pieno inverno, nella tana, mentre la mamma riposa."],
    ],
  },
  "parrocchetto-dal-collare": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Rose-ringed_parakeet"],
    id: [["⚖️","Peso","100–140 grammi"],["🪽","Apertura alare","42–48 cm"],["🍽️","Cosa mangia","frutta, semi e germogli"]],
    facts: [
      ["📿", "Collana solo per lui", "Il maschio adulto ha un collare rosa e nero, la femmina no."],
      ["🗣️", "Sa parlare", "In cattività impara a ripetere parole. Era amato già dagli antichi Romani."],
      ["❄️", "Resiste al freddo", "Viene da Paesi caldi, ma sopravvive anche agli inverni del Nord Europa."],
    ],
  },
  "passero-corona-dorata": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Golden-crowned_sparrow"],
    id: [["⚖️","Peso","19–35 grammi"],["🪽","Apertura alare","circa 25 cm"],["🎂","Quanto vive","record: oltre 10 anni"],["🍽️","Cosa mangia","semi, bacche e germogli"]],
    facts: [
      ["⛏️", "Canzone dei minatori", "I cercatori d'oro in Alaska lo chiamavano \"Willie lo stanco\", perché il suo canto sembra dire \"sono così stanco\"."],
      ["🦶", "Gratta e becca", "Cerca i semi saltellando e raspando il terreno con le zampe."],
      ["🎨", "Vince la corona più bella", "Tra sconosciuti comanda chi ha la corona più grande e colorata."],
    ],
  },
  "pavoncella": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/pavoncella"],
    id: [["⚖️","Peso","128–330 grammi"],["🪽","Apertura alare","67–87 cm"],["🍽️","Cosa mangia","insetti e vermetti"]],
    facts: [
      ["🎪", "Capriole in cielo", "In primavera il maschio si lancia, si avvita e risale gridando \"pii-uit!\"."],
      ["🐛", "Il trucco del piedino", "Fa tremare una zampa sul terreno per far muovere i vermi."],
      ["🇮🇹", "Amica dei prati", "In Italia fa il nido soprattutto in Pianura Padana, nei campi e nelle risaie."],
    ],
  },
  "pecari": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Collared_peccary"],
    id: [["⚖️","Peso","15–30 kg"],["📏","Altezza","50–60 cm alla spalla"],["🍽️","Cosa mangia","fichi d'India, radici, semi e frutta"]],
    facts: [
      ["🌵", "Mangia i cactus con le spine", "I fichi d'India gli danno sia il cibo sia l'acqua."],
      ["🐗", "Non è un maiale", "Gli somiglia, ma appartiene a un'altra famiglia, tutta americana."],
      ["😬", "Batte i denti", "Quando ha paura fa schioccare i denti: un rumore che fa scappare i nemici."],
    ],
  },
  "pecora": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Sheep"],
    id: [["⚖️","Peso","45–160 kg"],["🎂","Quanto vive","10–12 anni, a volte 20"],["🍽️","Cosa mangia","erba e fieno"]],
    facts: [
      ["🧶", "Lana senza fine", "La lana cresce sempre: va tosata ogni anno, altrimenti diventa un peso."],
      ["👀", "Vede dietro di sé", "Con gli occhi ai lati della testa controlla quasi tutto intorno senza girarsi."],
      ["🐑", "Si fa quello che fanno gli altri", "Se una si muove, le altre la seguono: in gruppo si sentono sicure."],
    ],
  },
  "bighorn": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Bighorn_sheep"],
    id: [["⚖️","Peso","53–143 kg"],["📏","Altezza","80–105 cm alla spalla"],["🎂","Quanto vive","10–14 anni"],["🍽️","Cosa mangia","erba e arbusti"]],
    facts: [
      ["🏋️", "Corna pesantissime", "Le corna di un maschio possono pesare 14 chili, più di tutte le sue ossa insieme."],
      ["🪖", "Casco naturale", "Dentro il cranio e le corna ha strutture che assorbono i colpi."],
      ["🧗", "Equilibrio perfetto", "Cammina su sporgenze larghe pochi centimetri."],
    ],
  },
  "pecora-di-dall": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Dall_sheep"],
    id: [["⚖️","Peso","50–110 kg"],["📏","Altezza","80–100 cm alla spalla"],["🎂","Quanto vive","12–16 anni"],["🍽️","Cosa mangia","erba, muschi e licheni"]],
    facts: [
      ["🧂", "In viaggio per il sale", "In primavera cammina a lungo per leccare le rocce ricche di minerali."],
      ["⛰️", "Scappa in salita", "Se arriva un lupo corre sulle pareti ripide, dove nessuno la segue."],
      ["📖", "Corna come tronchi", "Le corna crescono d'estate e si fermano d'inverno: così si formano gli anelli."],
    ],
  },
  "pedionomo": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Plains-wanderer"],
    id: [["⚖️","Peso","40–95 grammi"],["📏","Lunghezza","15–19 cm"],["🍽️","Cosa mangia","semi e insetti"]],
    facts: [
      ["👨‍🍼", "Fa tutto papà", "La femmina depone quattro uova, il maschio le cova e cresce i pulcini."],
      ["🦶", "In punta di piedi", "Si alza sulla punta delle zampe per guardare sopra l'erba."],
      ["🌾", "Erba su misura", "L'erba non deve essere né troppo alta né troppo bassa: se cambia, lui sparisce."],
    ],
  },
  "pellicano-bianco": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Great_white_pelican"],
    id: [["⚖️","Peso","9–15 kg i maschi"],["🪽","Apertura alare","2,3–3,6 metri"],["🍽️","Cosa mangia","pesci: oltre un chilo al giorno"]],
    facts: [
      ["🛬", "Gigante del cielo", "Tra gli uccelli, solo i grandi albatri possono avere ali più larghe."],
      ["🥅", "Un retino sotto il becco", "La sacca non serve a tenere il cibo: è una rete per raccogliere i pesci e scolare l'acqua."],
      ["🕊️", "Ladro di piccioni", "A Londra, in un parco, alcuni pellicani sono famosi per aver ingoiato dei piccioni!"],
    ],
  },
  "pellicano-bruno": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Brown_pelican"],
    id: [["⚖️","Peso","2–5 kg"],["🪽","Apertura alare","2–2,3 metri"],["🎂","Quanto vive","record: oltre 31 anni in cattività"],["🍽️","Cosa mangia","soprattutto pesci"]],
    facts: [
      ["📏", "Il più piccolo", "È il più piccolo dei pellicani, ma le sue ali superano comunque i due metri."],
      ["🦶", "Cova con i piedi", "Tiene le uova al caldo appoggiandoci sopra le zampe palmate."],
      ["💪", "Una bella ripresa", "Un veleno, il DDT, rendeva fragili le sue uova. Vietato quello, è tornato numeroso."],
    ],
  },
  "pernice-di-mare": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/pernice-mare"],
    id: [["⚖️","Peso","60–95 grammi"],["🪽","Apertura alare","60–70 cm"],["🍽️","Cosa mangia","cavallette, libellule e altri insetti"]],
    facts: [
      ["❓", "Non è una pernice", "Il nome inganna: è parente degli uccelli di riva."],
      ["🎭", "Finta ferita", "Se ti avvicini al nido si butta a terra con le ali aperte, fingendo di stare male."],
      ["🇮🇹", "Rara in Italia", "Fa il nido in poche zone, come Sicilia, Sardegna e coste dell'Adriatico."],
    ],
  },
  "petrello-antartico": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Antarctic_petrel"],
    id: [["⚖️","Peso","circa 675 grammi"],["🪽","Apertura alare","1–1,1 metri"],["🍽️","Cosa mangia","krill, pesciolini e calamari"]],
    facts: [
      ["🏔️", "Città tra i ghiacci", "Si pensa che la colonia più grande abbia avuto fino a un milione di uccelli."],
      ["🥚", "Un uovo sul gelo", "I genitori covano un solo uovo per circa 46 giorni."],
      ["🧊", "Si riposa sugli iceberg", "In mare spesso lo si vede in gruppo sopra i ghiacci galleggianti."],
    ],
  },
  "petrello-delle-antille": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Black-capped_petrel"],
    id: [["⚖️","Peso","circa 280 grammi"],["🪽","Apertura alare","circa 94 cm"],["🍽️","Cosa mangia","calamari e pesciolini"]],
    facts: [
      ["🔎", "Perso e ritrovato", "Si credeva scomparso: i nidi sono stati ritrovati nel 1963 sulle montagne di Haiti."],
      ["🌙", "Arriva di notte", "Raggiunge il nido solo con il buio, volando dal mare fino in montagna."],
      ["⛰️", "Marinaio di montagna", "Vive in mare aperto, ma scava il nido nel terreno di boschi altissimi."],
    ],
  },
  "pettirosso-americano": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/American_robin"],
    id: [["⚖️","Peso","59–94 grammi"],["🪽","Apertura alare","31–41 cm"],["🎂","Quanto vive","in media 2 anni, record 14"],["🍽️","Cosa mangia","lombrichi, insetti e bacche"]],
    facts: [
      ["🎨", "Azzurro pettirosso", "In inglese \"robin egg blue\" è proprio il nome di quell'azzurro-verde."],
      ["🌷", "Annuncia la primavera", "Per i bambini americani vedere il primo pettirosso vuol dire: l'inverno è finito!"],
      ["❓", "Non è un pettirosso", "È parente del nostro merlo: ha solo il petto arancione."],
    ],
  },
  "piccione-plumbeo": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Plumbeous_pigeon"],
    id: [["⚖️","Peso","172–231 grammi"],["📏","Lunghezza","circa 34 cm"],["🍽️","Cosa mangia","frutti e bacche"]],
    facts: [
      ["🩶", "Color piombo", "\"Plumbeo\" vuol dire del colore del piombo, cioè grigio scuro."],
      ["🌿", "Mangia vischio", "Tra i suoi cibi preferiti ci sono le bacche delle piante che crescono sugli alberi."],
      ["🎵", "Tre note", "Il suo canto è breve e profondo e si ripete tra le foglie."],
    ],
  },
  "pinguino-del-fiordland": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Fiordland_penguin"],
    id: [["⚖️","Peso","3–4 kg"],["📏","Lunghezza","circa 55 cm"],["🍽️","Cosa mangia","calamari, krill e pesci"]],
    facts: [
      ["🌧️", "Pinguino della giungla", "Fa il nido tra le radici degli alberi, in una foresta dove piove tantissimo."],
      ["🥚", "Due uova diverse", "Depone due uova: il primo è molto più piccolo del secondo."],
      ["🏊", "Nuota lontanissimo", "Finita la stagione dei nidi nuota fino a metà strada verso l'Antartide."],
    ],
  },
  "pinguino-di-adelia": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Ad%C3%A9lie_penguin"],
    id: [["⚖️","Peso","3,8–8,2 kg"],["📏","Lunghezza","70–73 cm"],["🍽️","Cosa mangia","krill e pesciolini"]],
    facts: [
      ["💌", "Un nome d'amore", "Un esploratore francese gli diede il nome di sua moglie, Adèle."],
      ["🚀", "Salta fuori dal mare", "Con una spinta può balzare dall'acqua sul ghiaccio, anche a tre metri d'altezza."],
      ["⏱️", "Turni lunghissimi", "Mamma e papà covano a turno per circa 12 giorni ciascuno, senza mangiare."],
    ],
  },
  "pinguino-di-humboldt": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Humboldt_penguin"],
    id: [["⚖️","Peso","2,9–6 kg"],["📏","Lunghezza","56–70 cm"],["🍽️","Cosa mangia","acciughe, sardine e calamari"]],
    facts: [
      ["👅", "Lingua spinosa", "Sulla lingua ha delle piccole spine che non lasciano scappare i pesci."],
      ["🕳️", "Casa nel guano", "Spesso scava il nido nella vecchia cacca degli uccelli, fresca e all'ombra."],
      ["🫏", "Raglia", "Il suo richiamo sembra proprio quello di un asino!"],
    ],
  },
  "piovanello-degli-scogli": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Surfbird"],
    id: [["⚖️","Peso","133–251 grammi"],["🪽","Apertura alare","63–67 cm"],["🍽️","Cosa mangia","cozze, balani e insetti"]],
    facts: [
      ["🌎", "Costa infinita", "D'inverno vive lungo una striscia di costa lunghissima, dall'Alaska alla punta del Cile."],
      ["🔨", "Strappa le conchiglie", "Con un colpo di testa stacca i molluschi dagli scogli."],
      ["🎭", "Sorpresa!", "Se un caribù si avvicina al nido, gli vola in faccia all'ultimo momento."],
    ],
  },
  "piovanello-maggiore": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/piovanello-maggiore"],
    id: [["⚖️","Peso","115–215 grammi"],["🪽","Apertura alare","47–53 cm"],["🎂","Quanto vive","oltre 20 anni"],["🍽️","Cosa mangia","vongole, vermi, insetti"]],
    facts: [
      ["🌙", "Il vecchio B95", "Uno con l'anellino \"B95\" ha volato così tanto da arrivare sulla Luna e quasi tornare!"],
      ["🦀", "Uova di limulo", "Durante il viaggio si riempie di uova di limulo su una spiaggia americana."],
      ["👨‍🍼", "Restano i papà", "Quando nascono i pulcini la mamma parte e ci pensa il papà."],
    ],
  },
  "pipistrello-dal-naso-a-lancia": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Greater_spear-nosed_bat"],
    id: [["⚖️","Peso","circa 80 grammi"],["🪽","Apertura alare","circa 45–55 cm"],["🍽️","Cosa mangia","frutta, insetti e nettare"]],
    facts: [
      ["🗡️", "Foglia sul naso", "Sul naso ha una punta di pelle a forma di lancia, che dirige gli ultrasuoni."],
      ["🤱", "Babysitter", "Se un piccolo cade nella grotta, le femmine del gruppo lo difendono."],
      ["📣", "Vieni, c'è da mangiare!", "Con i richiami si aiutano a volare insieme verso gli alberi pieni di cibo."],
    ],
  },
  "pipistrello-del-nettare": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Greater_long-nosed_bat"],
    id: [["⚖️","Peso","circa 25 grammi"],["🪽","Apertura alare","circa 35–40 cm"],["🍽️","Cosa mangia","nettare e polline"]],
    facts: [
      ["🌵", "Segue i fiori", "In primavera viaggia verso nord man mano che sbocciano i cactus e le agavi."],
      ["🚁", "Fermo davanti al fiore", "Sa restare sospeso in aria, come un colibrì."],
      ["🌼", "Musetto giallo", "Dopo cena ha la faccia coperta di polline."],
    ],
  },
  "pipistrello-della-frutta": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Straw-coloured_fruit_bat"],
    id: [["⚖️","Peso","230–350 grammi"],["🪽","Apertura alare","75–95 cm"],["🍽️","Cosa mangia","frutta, fiori e nettare"]],
    facts: [
      ["🐘", "Più degli gnu", "Ogni autunno fino a dieci milioni si radunano in Zambia: è la migrazione di mammiferi più grande della Terra."],
      ["🌳", "Rami che si spezzano", "Sugli alberi sono così tanti che a volte i rami si rompono per il peso."],
      ["🟡", "Color paglia", "In inglese si chiama \"pipistrello color paglia\" per il pelo giallastro."],
    ],
  },
  "pipistrello-dell-angola": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Angolan_rousette"],
    id: [["⚖️","Peso","60–87 grammi"],["🍽️","Cosa mangia","frutta e nettare"]],
    facts: [
      ["👀", "Vede con gli occhi", "Come molti pipistrelli della frutta si orienta soprattutto con vista e odorato."],
      ["🌱", "Giardiniere notturno", "Trasporta polline e semi da un albero all'altro."],
      ["🛰️", "GPS mignon", "Gli scienziati lo hanno seguito di notte sul Monte Elgon, un vecchio vulcano."],
    ],
  },
  "pipistrello-pescatore": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Myotis_vivesi"],
    id: [["⚖️","Peso","circa 25–30 grammi"],["🪽","Apertura alare","circa 40 cm"],["🍽️","Cosa mangia","pesciolini e gamberetti"]],
    facts: [
      ["🦶", "Piedoni", "Ha piedi enormi, con unghie appiattite che tagliano l'acqua come lame."],
      ["🪨", "Letto di sassi", "Di giorno dorme sotto le pietre, sulle isolette del Golfo di California."],
      ["🌊", "Vita da marinaio", "Per pescare vola di notte sul mare aperto, lontano dalla costa."],
    ],
  },
  "pipistrello-testa-di-martello": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Hammer-headed_bat"],
    id: [["⚖️","Peso","maschi 420 grammi, femmine 230"],["🪽","Apertura alare","fino a quasi 1 metro"],["🍽️","Cosa mangia","fichi, mango e banane"]],
    facts: [
      ["📏", "Il gigante d'Africa", "È il pipistrello più grande dell'Africa continentale."],
      ["🎤", "Gara di canto", "I maschi si mettono in fila lungo il fiume e fanno \"honk!\" anche per ore."],
      ["😴", "Dorme tra le foglie", "Di giorno riposa appeso ai rami, in piccoli gruppi."],
    ],
  },
  "piro-piro-codalunga": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Upland_sandpiper"],
    id: [["⚖️","Peso","100–200 grammi"],["🪽","Apertura alare","50–55 cm"],["🍽️","Cosa mangia","cavallette, grilli e semi"]],
    facts: [
      ["🪵", "Vedetta sul palo", "Dopo l'atterraggio tiene per un momento le ali alzate. Poi si mette di guardia sui pali."],
      ["⏳", "Vacanza cortissima", "Resta nei prati del Nord solo pochi mesi: poi torna in Sud America."],
      ["🦗", "Amico dei contadini", "Mangia tantissimi insetti che rovinano i campi."],
    ],
  },
  "piro-piro-fulvo": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Buff-breasted_sandpiper"],
    id: [["⚖️","Peso","50–80 grammi"],["🪽","Apertura alare","43–47 cm"],["🍽️","Cosa mangia","insetti e ragni"]],
    facts: [
      ["🕺", "La pista da ballo", "I maschi si riuniscono tutti nello stesso posto e ballano davanti alle femmine."],
      ["🐝", "Mangia i bombi", "Nell'Artico cattura anche i grandi bombi pelosi."],
      ["🐂", "Prati di mucche", "In Argentina e Uruguay d'inverno sta nei prati bassi, dove pascola il bestiame."],
    ],
  },
  "pittima-marmorizzata": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Marbled_godwit"],
    id: [["⚖️","Peso","240–520 grammi"],["🪽","Apertura alare","70–88 cm"],["🍽️","Cosa mangia","insetti, granchi e vermi"]],
    facts: [
      ["📏", "La più grande", "È la più grande delle quattro specie di pittime."],
      ["🥢", "Becco da 13 centimetri", "Lo infila nella sabbia bagnata fino agli occhi."],
      ["🌾", "Mare e prateria", "D'inverno sta in spiaggia, d'estate fa il nido nell'erba delle grandi pianure."],
    ],
  },
  "pittima-minore": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Bar-tailed_godwit"],
    id: [["⚖️","Peso","230–450 grammi"],["🪽","Apertura alare","70–80 cm"],["🍽️","Cosa mangia","vermi, granchi e insetti"]],
    facts: [
      ["🏆", "Il record di B6", "Nel 2022 un giovane di pochi mesi è volato dall'Alaska alla Tasmania: più di 13.000 chilometri senza soste!"],
      ["🎒", "Pieno di carburante", "Prima di partire diventa grassissima e il suo stomaco si restringe per fare spazio."],
      ["🚫", "Non può fermarsi", "Non sa galleggiare bene: sull'oceano deve volare giorno e notte."],
    ],
  },
  "pittima-reale": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/pittima-reale"],
    id: [["⚖️","Peso","280–340 grammi"],["🪽","Apertura alare","70–82 cm"],["🍽️","Cosa mangia","insetti, vermi e piantine"]],
    facts: [
      ["⏰", "Appuntamento preciso", "In Islanda le coppie passano l'inverno lontane, ma tornano al nido quasi lo stesso giorno!"],
      ["🎭", "Uova nascoste", "Mentre cova si copre tirandosi sopra i fili d'erba."],
      ["🇮🇹", "Sosta in risaia", "In primavera molte si fermano nelle risaie del Nord Italia."],
    ],
  },
  "piviere-montano": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Mountain_plover"],
    id: [["⚖️","Peso","circa 100 grammi"],["📏","Lunghezza","20–25 cm"],["🍽️","Cosa mangia","insetti e altri piccoli animali"]],
    facts: [
      ["🐮", "Fa \"muu\"", "Quando corteggia fa un verso che sembra una mucca lontana!"],
      ["👨‍👩‍👧", "Un nido a testa", "La femmina lascia il primo nido al papà, poi ne fa un altro e lo cura da sola."],
      ["🐕", "Vicino dei cani della prateria", "Gli piace la terra spoglia attorno alle loro tane: lì si confonde benissimo."],
    ],
  },
  "piviere-tortolino": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/piviere-tortolino"],
    id: [["⚖️","Peso","90–145 grammi"],["🪽","Apertura alare","57–64 cm"],["🍽️","Cosa mangia","insetti, lumache e vermi"]],
    facts: [
      ["😊", "Si fida di tutti", "È così tranquillo che spesso si lascia avvicinare a pochi passi."],
      ["⛰️", "Cima per cima", "Durante il viaggio si ferma ogni anno sulle stesse montagne."],
      ["🇮🇹", "Il nido sulla Majella", "In Italia ha fatto il nido in alta montagna, in Abruzzo e sulle Alpi."],
    ],
  },
  "pivieressa": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/pivieressa"],
    id: [["⚖️","Peso","190–280 grammi"],["🪽","Apertura alare","71–83 cm"],["🍽️","Cosa mangia","vermi, molluschi e granchi"]],
    facts: [
      ["😢", "Fischio triste", "Il suo richiamo di tre note, \"pii-uu-ii\", sembra malinconico."],
      ["⬛", "Ascelle nere", "In volo si riconosce da due macchie nere sotto le ali."],
      ["🥚", "Nido all'aperto", "Cova quattro uova sulla tundra per quasi un mese."],
    ],
  },
  "poiana-alilarghe": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Broad-winged_hawk"],
    id: [["⚖️","Peso","265–560 grammi"],["🪽","Apertura alare","74–100 cm"],["🍽️","Cosa mangia","topolini, rane, rettili e insetti"]],
    facts: [
      ["💧", "Quasi non beve", "Le basta l'acqua contenuta nelle sue prede."],
      ["🎪", "Acrobazie d'amore", "Per conquistare la femmina fa tuffi e ruote in aria."],
      ["🌎", "Fino all'Amazzonia", "Dai boschi del Canada arriva al Sud America, volando quasi senza battere le ali."],
    ],
  },
  "poiana-calzata": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Rough-legged_buzzard"],
    id: [["⚖️","Peso","0,6–1,7 kg"],["🪽","Apertura alare","1,2–1,55 metri"],["🎂","Quanto vive","fino a 19 anni"],["🍽️","Cosa mangia","topolini e lemming"]],
    facts: [
      ["🚁", "Ferma nel vento", "È una delle poche poiane che sa restare sospesa in aria."],
      ["🐭", "Un topolino dopo l'altro", "Ogni giorno deve mangiare circa 100 grammi: più o meno il peso di qualche topolino."],
      ["🦴", "Nido con ossa", "Nella tundra gli alberi sono pochi: a volte nel nido finiscono anche ossa di renna."],
    ],
  },
  "poiana-codabianca": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Long-legged_buzzard"],
    id: [["⚖️","Peso","0,6–1,8 kg"],["🪽","Apertura alare","1,1–1,6 metri"],["🍽️","Cosa mangia","topi, lucertole, serpenti"]],
    facts: [
      ["🎯", "Aspetta e salta", "Sta ferma su un sasso o un palo, poi piomba sulla preda."],
      ["🧡", "Coda color arancia", "La coda è chiara, quasi arancione, senza righe."],
      ["🇮🇹", "Visita il Sud", "In Italia è rara: si vede soprattutto in Sicilia e Puglia."],
    ],
  },
  "poiana-di-swainson": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Swainson's_hawk"],
    id: [["⚖️","Peso","0,5–1,7 kg"],["🪽","Apertura alare","1,2–1,4 metri"],["🎂","Quanto vive","record: oltre 26 anni"],["🍽️","Cosa mangia","topi d'estate, cavallette d'inverno"]],
    facts: [
      ["🦗", "Festa di cavallette", "In Argentina mangia quasi solo insetti: per questo la chiamano \"falco delle cavallette\"."],
      ["🤝", "Salvata insieme", "Negli anni Novanta un veleno ne uccise migliaia. Argentina, Stati Uniti e Canada lo fermarono."],
      ["🚜", "Segue il trattore", "Quando i contadini arano arriva subito: escono topolini e insetti."],
    ],
  },
  "poiana-golabianca": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/White-throated_hawk"],
    id: [["⚖️","Peso","circa 400–600 grammi"],["🪽","Apertura alare","84–102 cm"],["🍽️","Cosa mangia","insetti, topi e uccelli"]],
    facts: [
      ["🪵", "Preda grossa", "Può catturare anche un picchio di Magellano, grande quasi quanto lei."],
      ["🌲", "Foreste del Sud", "Fa il nido nei boschi di faggio australe tra Cile e Argentina."],
      ["🥚", "Una o due uova", "La femmina cova per circa un mese, poi i piccoli volano dopo 40 giorni."],
    ],
  },
  "procione": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Raccoon"],
    id: [["⚖️","Peso","5–26 kg"],["📏","Lunghezza","40–70 cm, più la coda"],["🎂","Quanto vive","2–3 anni in natura, 20 in cattività"],["🍽️","Cosa mangia","di tutto: gamberi, frutta, insetti"]],
    facts: [
      ["🧼", "Lava il cibo?", "Sembra che lo lavi, ma in realtà lo tasta: con le zampe bagnate sente ancora meglio."],
      ["🔓", "Scassinatore", "Negli esperimenti ha aperto lucchetti e chiusure, e se ne ricordava dopo anni."],
      ["🇮🇹", "Qui non dovrebbe esserci", "È arrivato anche in Italia, scappato o liberato: ma può far male agli animali del posto."],
    ],
  },
  "pseudorca": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/False_killer_whale"],
    id: [["⚖️","Peso","700 kg–2 tonnellate"],["📏","Lunghezza","4,5–6 metri"],["🎂","Quanto vive","circa 60 anni"],["🍽️","Cosa mangia","pesci e calamari"]],
    facts: [
      ["🐋", "Falsa orca", "Il nome vuol dire proprio \"falsa orca\", perché il cranio delle due specie si somiglia."],
      ["👵", "Nonne del mare", "Le femmine vivono ancora a lungo dopo aver smesso di fare cuccioli."],
      ["💞", "Amica dei delfini", "È stata vista viaggiare per anni insieme ai tursiopi."],
    ],
  },
  "pulcinella-dai-ciuffi": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Tufted_puffin"],
    id: [["⚖️","Peso","circa 750 grammi"],["🪽","Apertura alare","circa 65 cm"],["🍽️","Cosa mangia","pesci e calamari"]],
    facts: [
      ["🎭", "Solo d'estate", "In autunno perde i ciuffi e la faccia bianca: ricrescono in primavera."],
      ["🕳️", "Tana profonda", "Scava una galleria lunga anche più di un metro e mezzo per l'unico uovo."],
      ["🤿", "Vola sott'acqua", "Le ali corte sono fatte per nuotare: in aria deve batterle velocissime."],
    ],
  },
  "pulcinella-di-mare": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Atlantic_puffin"],
    id: [["⚖️","Peso","circa 400 grammi"],["🪽","Apertura alare","47–63 cm"],["🎂","Quanto vive","20 anni e più"],["🍽️","Cosa mangia","pesciolini"]],
    facts: [
      ["🏃", "Ali frullatore", "Vola a 80 chilometri all'ora battendo le ali centinaia di volte al minuto."],
      ["👶", "I \"pufflini\"", "I piccoli si chiamano pufflin: in Islanda i bambini li aiutano a trovare il mare!"],
      ["🎨", "Becco stagionale", "D'inverno perde la parte colorata del becco, che diventa grigio e piccolo."],
    ],
  },
  "puma": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Cougar"],
    id: [["⚖️","Peso","34–72 kg"],["📏","Lunghezza","1,5–2,75 metri con la coda"],["🎂","Quanto vive","8–13 anni"],["🍽️","Cosa mangia","cervi e altri animali"]],
    facts: [
      ["📛", "Quaranta nomi", "Puma, coguaro, leone di montagna… in inglese ha più di 40 nomi: è un record mondiale!"],
      ["🦘", "Che gambe!", "Le zampe dietro sono le più lunghe tra i felini: salta anche più di cinque metri in alto."],
      ["🌎", "Dal Canada alla Patagonia", "È il mammifero selvatico più diffuso di tutte le Americhe."],
    ],
  },
  "rallo-reale": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/King_rail"],
    id: [["⚖️","Peso","300–370 grammi"],["🪽","Apertura alare","49–52 cm"],["🍽️","Cosa mangia","gamberi di fiume e insetti"]],
    facts: [
      ["🖤", "Pulcini neri", "I piccoli nascono coperti di piumino tutto nero."],
      ["🍼", "Imboccati a lungo", "Escono subito dal nido, ma i genitori li nutrono fino a sei settimane."],
      ["🏠", "Nido col tetto", "Piega le erbe sopra il nido per nasconderlo."],
    ],
  },
  "rana-temporaria": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Common_frog"],
    id: [["⚖️","Peso","circa 23 grammi"],["📏","Lunghezza","6–9 cm"],["🍽️","Cosa mangia","insetti, lumache e vermi"]],
    facts: [
      ["❄️", "Sotto il ghiaccio", "In montagna può passare l'inverno sul fondo di uno stagno gelato, respirando con la pelle."],
      ["🌿", "Da vegetariana a cacciatrice", "I girini mangiano alghe. Quando spuntano le zampe dietro iniziano a mangiare animaletti."],
      ["🎨", "Cambia tono", "Può diventare più chiara o più scura per somigliare a ciò che ha intorno."],
    ],
  },
  "re-degli-edredoni": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/King_eider"],
    id: [["⚖️","Peso","circa 1,6 kg"],["🪽","Apertura alare","86–102 cm"],["🎂","Quanto vive","record: quasi 19 anni"],["🍽️","Cosa mangia","molluschi, granchi, ricci di mare"]],
    facts: [
      ["👶", "Asilo nido", "Le femmine crescono i pulcini tutte insieme, in grandi gruppi."],
      ["✨", "Merita uno sguardo", "Il suo nome latino, spectabilis, vuol dire \"che vale la pena guardare\"."],
      ["🤿", "Sub del ghiaccio", "Può tuffarsi oltre i 25 metri per raccogliere cibo dal fondo."],
    ],
  },
  "re-di-quaglie": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/re-quaglie"],
    id: [["⚖️","Peso","145–165 grammi"],["🪽","Apertura alare","42–53 cm"],["🍽️","Cosa mangia","insetti, lombrichi e semi"]],
    facts: [
      ["🫥", "Si sente ma non si vede", "Resta nascosto nell'erba alta: quasi sempre lo si scopre solo dalla voce."],
      ["🧭", "Sa già la strada", "Anche i pulcini nati in cattività, una volta liberi, volano da soli fino in Africa."],
      ["🚜", "Attenti alla falce", "Fa il nido nei prati: tagliando l'erba dal centro verso l'esterno i piccoli riescono a scappare."],
    ],
  },
  "renna": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Reindeer"],
    id: [["⚖️","Peso","80–180 kg"],["📏","Altezza","85–150 cm alla spalla"],["🎂","Quanto vive","fino a 17 anni"],["🍽️","Cosa mangia","licheni, erbe e foglie"]],
    facts: [
      ["🔊", "Zampe che fanno clic", "Quando cammina i tendini schioccano: così il gruppo non si perde nella nebbia."],
      ["🥾", "Zoccoli che cambiano", "D'inverno i bordi diventano duri e taglienti per non scivolare sul ghiaccio."],
      ["👃", "Naso termosifone", "Il naso scalda l'aria gelida prima che arrivi ai polmoni."],
    ],
  },
  "rondine": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/rondine"],
    id: [["⚖️","Peso","16–22 grammi"],["🪽","Apertura alare","32–34,5 cm"],["🎂","Quanto vive","di solito meno di 4 anni, record 11"],["🍽️","Cosa mangia","insetti presi al volo"]],
    facts: [
      ["🧱", "Muratrice", "Costruisce il nido con centinaia di palline di fango portate nel becco."],
      ["💧", "Beve volando", "Sfiora l'acqua a bocca aperta senza fermarsi."],
      ["🇮🇹", "San Benedetto", "\"San Benedetto, la rondine sotto il tetto\": un vecchio detto la aspetta il 21 marzo."],
    ],
  },
  "rondine-purpurea": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Purple_martin"],
    id: [["⚖️","Peso","45–60 grammi"],["🪽","Apertura alare","fino a 38 cm"],["🍽️","Cosa mangia","insetti volanti"]],
    facts: [
      ["📏", "La più grande", "È la rondine più grande del Nord America."],
      ["🎃", "Case di zucca", "I nativi americani appendevano zucche vuote per farle fare il nido."],
      ["🌆", "Nuvole di rondini", "A fine estate si radunano a migliaia per dormire: si vedono perfino sui radar!"],
    ],
  },
  "salamandra-gigante": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Japanese_giant_salamander"],
    id: [["⚖️","Peso","fino a 25 kg"],["📏","Lunghezza","fino a 1,5 metri"],["🎂","Quanto vive","più di 50 anni in cattività"],["🍽️","Cosa mangia","pesci, granchi, rane e insetti"]],
    facts: [
      ["🥉", "Terzo posto", "È il terzo anfibio più grande del mondo, dopo le sue cugine cinesi."],
      ["🙈", "Vede pochissimo", "Ha occhi minuscoli: sente le prede dai movimenti dell'acqua."],
      ["👨‍🍼", "Il signore della tana", "Il maschio più grosso fa la guardia alle uova per mesi."],
    ],
  },
  "sciacallo-dalla-gualdrappa": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Black-backed_jackal"],
    id: [["⚖️","Peso","6–13 kg"],["📏","Altezza","38–48 cm alla spalla"],["🎂","Quanto vive","circa 7 anni"],["🍽️","Cosa mangia","topi, insetti, frutta e avanzi"]],
    facts: [
      ["👨‍👩‍👧‍👦", "Fratelli maggiori", "I figli grandi restano ad aiutare con i nuovi cuccioli."],
      ["🦁", "Coraggioso", "Si avvicina anche ai leoni per rubare un boccone."],
      ["🦂", "Mangia gli scorpioni", "Il suo menù comprende coleotteri, cavallette, ragni e scorpioni."],
    ],
  },
  "sciacallo-dorato": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Golden_jackal"],
    id: [["⚖️","Peso","6–14 kg"],["📏","Lunghezza","70–85 cm, più la coda"],["🍽️","Cosa mangia","topi, frutta, insetti e avanzi"]],
    facts: [
      ["🇮🇹", "È arrivato da solo", "È entrato in Italia dal Friuli, negli anni Ottanta, senza che nessuno lo portasse."],
      ["🔎", "Riconoscerli dal petto", "Ognuno ha un disegno chiaro diverso su gola e petto."],
      ["🏺", "Il dio Anubi", "Gli antichi Egizi davano una testa di sciacallo al dio Anubi."],
    ],
  },
  "scimmia-ragno": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Geoffroy's_spider_monkey"],
    id: [["⚖️","Peso","6–9 kg"],["📏","Lunghezza","30–63 cm, più la coda"],["🍽️","Cosa mangia","soprattutto frutta matura"]],
    facts: [
      ["🖐️", "Senza pollice", "Ha mani a uncino quasi senza pollice: perfette per dondolarsi."],
      ["🗺️", "Mappa in testa", "Ricorda dove sono gli alberi e quando la frutta sarà matura."],
      ["📣", "Ognuna la sua voce", "I richiami sono diversi: così si riconoscono anche senza vedersi."],
    ],
  },
  "serpente-gatto-verde": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Boiga_cyanea"],
    id: [["📏","Lunghezza","fino a circa 1,9 metri"],["🍽️","Cosa mangia","lucertole, uccelli, rane e altri serpenti"]],
    facts: [
      ["🎨", "Da rosso a verde", "Da piccolo è rossiccio con la testa verde: diventa tutto verde crescendo."],
      ["➰", "Nodo tra i rami", "Di giorno dorme arrotolato tra le foglie."],
      ["🥚", "Uova nascoste", "La femmina depone da 7 a 14 uova."],
    ],
  },
  "sgarza-ciuffetto": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/sgarza-ciuffetto"],
    id: [["⚖️","Peso","230–370 grammi"],["🪽","Apertura alare","80–92 cm"],["🍽️","Cosa mangia","pesciolini, rane e insetti"]],
    facts: [
      ["🎣", "Usa l'esca", "A volte posa un insetto sull'acqua per attirare i pesci!"],
      ["💙", "Becco azzurro", "In primavera il becco diventa blu con la punta nera."],
      ["🇮🇹", "Anche da noi", "In Italia fa il nido insieme alle nitticore e alle garzette, soprattutto in Pianura Padana."],
    ],
  },
  "smergo-maggiore": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/smergo-maggiore"],
    id: [["⚖️","Peso","0,9–2,1 kg"],["🪽","Apertura alare","78–97 cm"],["🍽️","Cosa mangia","soprattutto pesci"]],
    facts: [
      ["🪚", "Becco a sega", "Per i bordi seghettati gli inglesi lo chiamano \"beccosega\"."],
      ["👩‍👧‍👦", "Mamma da record", "In un lago americano una femmina guidava da sola più di 70 piccoli!"],
      ["🌳", "Salto dal nido", "Fa il nido nei tronchi cavi: i piccoli si lanciano giù a un giorno di vita."],
    ],
  },
  "sparviere-di-cooper": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Cooper's_hawk"],
    id: [["⚖️","Peso","220–680 grammi"],["🪽","Apertura alare","62–99 cm"],["🍽️","Cosa mangia","uccelli e scoiattoli"]],
    facts: [
      ["🚦", "Il trucco del semaforo", "Uno è stato visto usare le auto ferme al semaforo per avvicinarsi di nascosto alle prede."],
      ["👩", "Lei è più grossa", "La femmina può pesare molto più del maschio."],
      ["🏙️", "Rapace di città", "Oggi vive anche in molte città americane."],
    ],
  },
  "sparviere-giapponese": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Japanese_sparrowhawk"],
    id: [["⚖️","Peso","92–190 grammi"],["🪽","Apertura alare","46–58 cm"],["🍽️","Cosa mangia","uccellini e insetti"]],
    facts: [
      ["🏝️", "Di isola in isola", "Per andare a svernare vola dal Giappone fino in Indonesia."],
      ["🙇", "Inchini di coppia", "Prima di fare il nido maschio e femmina si inchinano e si chiamano."],
      ["🥚", "Meno di un mese", "Le uova si schiudono dopo 25–28 giorni."],
    ],
  },
  "sparviere-levantino": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Levant_sparrowhawk"],
    id: [["⚖️","Peso","140–275 grammi"],["🪽","Apertura alare","65–75 cm"],["🍽️","Cosa mangia","lucertole, insetti e uccellini"]],
    facts: [
      ["🦎", "Preferisce le lucertole", "Gli altri sparvieri cacciano uccelli, lui ama lucertole e cavallette."],
      ["🌀", "Tutti a Eilat", "In primavera anche migliaia in un giorno passano sopra Eilat, in Israele."],
      ["🕶️", "Occhi scuri", "Ha gli occhi scuri: lo sparviere europeo li ha gialli o arancioni."],
    ],
  },
  "squalo-balena": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Whale_shark"],
    id: [["⚖️","Peso","circa 15 tonnellate"],["📏","Lunghezza","fino a 18,8 metri"],["🎂","Quanto vive","forse 80 anni e più"],["🍽️","Cosa mangia","plancton, uova di pesce e krill"]],
    facts: [
      ["👄", "Bocca enorme", "La bocca è larga più di un metro, ma non può inghiottire niente di grosso."],
      ["🦷", "Tremila dentini", "Ha migliaia di denti minuscoli, che quasi non usa."],
      ["🌌", "Gli astronomi lo aiutano", "Per riconoscerli dalle macchie si usa un programma nato per le stelle."],
    ],
  },
  "sterna-artica": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Arctic_tern"],
    id: [["⚖️","Peso","circa 100 grammi"],["🪽","Apertura alare","76–85 cm"],["🎂","Quanto vive","15–30 anni, record 31"],["🍽️","Cosa mangia","pesciolini e gamberetti"]],
    facts: [
      ["🌙", "Tre volte sulla Luna", "In tutta la vita può volare come tre viaggi di andata e ritorno sulla Luna!"],
      ["⛑️", "Attento alla testa", "Se ti avvicini al nido ti becca sulla testa: in Islanda si alza un bastone per difendersi."],
      ["🤫", "Il grande silenzio", "Prima di partire tutta la colonia smette di gridare e si alza in volo insieme."],
    ],
  },
  "sterna-comune": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/sterna-comune"],
    id: [["⚖️","Peso","110–145 grammi"],["🪽","Apertura alare","77–98 cm"],["🎂","Quanto vive","circa 12 anni, record 33"],["🍽️","Cosa mangia","pesciolini"]],
    facts: [
      ["🎣", "Tuffo preciso", "Si ferma in aria, guarda e si tuffa a freccia."],
      ["🌙", "Vola anche di notte", "In viaggio vola al buio fino a tremila metri di altezza."],
      ["🇮🇹", "Dove vederla", "In Italia fa il nido sui fiumi del Nord e nelle lagune adriatiche."],
    ],
  },
  "sterna-di-dougall": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Roseate_tern"],
    id: [["⚖️","Peso","90–130 grammi"],["🪽","Apertura alare","67–76 cm"],["🍽️","Cosa mangia","pesciolini di mare"]],
    facts: [
      ["🏠", "Case su misura", "Le piace il nido al coperto: gli scienziati le mettono piccole casette di legno."],
      ["🏴‍☠️", "Qualche furtarello", "A volte ruba il pesce ad altri uccelli."],
      ["🇮🇪", "L'isola preferita", "Più di tre quarti di quelle europee fanno il nido su un'isoletta vicino a Dublino."],
    ],
  },
  "sterna-maggiore": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Caspian_tern"],
    id: [["⚖️","Peso","530–780 grammi"],["🪽","Apertura alare","1,3–1,45 metri"],["🍽️","Cosa mangia","soprattutto pesci"]],
    facts: [
      ["🥕", "Becco a carota", "Ha un becco enorme, rosso-arancione."],
      ["👨‍👧", "In viaggio con papà", "Con il GPS si è scoperto che di solito è il papà ad accompagnare il giovane."],
      ["🌍", "Gira il mondo", "Vive in quasi tutti i continenti."],
    ],
  },
  "sterna-scura": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Sooty_tern"],
    id: [["⚖️","Peso","150–240 grammi"],["🪽","Apertura alare","82–94 cm"],["🎂","Quanto vive","anche più di 30 anni"],["🍽️","Cosa mangia","pesciolini e calamari"]],
    facts: [
      ["😴", "Pisolini in volo", "Si pensa che dorma per pochi istanti mentre vola."],
      ["🐟", "Amica dei tonni", "Segue i tonni, che spingono i pesciolini verso la superficie."],
      ["📣", "Wide-awake", "I marinai la chiamavano \"ben sveglia\", perché la colonia grida giorno e notte."],
    ],
  },
  "strolaga-beccogiallo": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Yellow-billed_loon"],
    id: [["⚖️","Peso","4–6,4 kg"],["🪽","Apertura alare","1,35–1,6 metri"],["🍽️","Cosa mangia","soprattutto pesci"]],
    facts: [
      ["🍌", "Becco color avorio", "Il grande becco giallo chiaro punta un po' all'insù."],
      ["🐺", "Ulula", "Il suo canto sembra una risata o un ululato, nel silenzio della tundra."],
      ["🛫", "Pista lunga", "È pesante: per decollare deve correre a lungo sull'acqua."],
    ],
  },
  "strolaga-minore": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/strolaga-minore"],
    id: [["⚖️","Peso","1–2,7 kg"],["🪽","Apertura alare","91–120 cm"],["🍽️","Cosa mangia","soprattutto pesci"]],
    facts: [
      ["🛫", "Partenza veloce", "È la strolaga più piccola e leggera: le basta un laghetto per decollare."],
      ["💞", "Coppia affiatata", "Maschio e femmina stanno insieme per anni e cantano in duetto."],
      ["🇮🇹", "In Italia d'inverno", "Si può vedere sulle coste dell'alto Adriatico, con il vestito grigio."],
    ],
  },
  "struzzo": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Common_ostrich"],
    id: [["⚖️","Peso","90–130 kg"],["📏","Altezza","1,75–2,75 metri"],["🎂","Quanto vive","30–40 anni"],["🍽️","Cosa mangia","erba, semi, frutti e qualche insetto"]],
    facts: [
      ["👁️", "Occhi giganti", "Ogni occhio misura cinque centimetri: è il più grande tra gli animali di terra."],
      ["🥚", "Uovo da record", "Il suo uovo pesa quanto più di venti uova di gallina."],
      ["🙈", "Non mette la testa sotto la sabbia", "È una bugia! Si abbassa per girare le uova o per nascondersi."],
    ],
  },
  "allodola-dei-prati": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Eastern_meadowlark"],
    id: [["⚖️","Peso","76–150 grammi"],["🪽","Apertura alare","35–40 cm"],["🍽️","Cosa mangia","grilli, coleotteri e semi"]],
    facts: [
      ["❓", "Non è un'allodola", "In inglese si chiama \"allodola dei prati\", ma è parente dei merli americani."],
      ["🎶", "Fischio limpido", "Canta dai pali delle recinzioni con fischi dolci che scendono."],
      ["🏠", "Nido col tetto", "Costruisce a terra un nido coperto d'erba, a volte con un piccolo tunnel d'ingresso."],
    ],
  },
  "succiacapre-americano": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Common_nighthawk"],
    id: [["⚖️","Peso","55–98 grammi"],["🪽","Apertura alare","51–61 cm"],["🎂","Quanto vive","4–5 anni"],["🍽️","Cosa mangia","formiche volanti, falene e coleotteri"]],
    facts: [
      ["💥", "Boom!", "Il maschio si lancia in picchiata e l'aria tra le piume fa un rombo."],
      ["👄", "Bocca nascosta", "Il becco è minuscolo, ma la bocca si apre larghissima."],
      ["🏢", "Nido sui tetti", "In città depone le uova sui tetti piatti coperti di ghiaia."],
    ],
  },
  "succiacapre-orientale": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Eastern_whip-poor-will"],
    id: [["⚖️","Peso","42–69 grammi"],["🪽","Apertura alare","45–50 cm"],["🍽️","Cosa mangia","falene, coleotteri e zanzare"]],
    facts: [
      ["🍂", "Foglia secca", "Di giorno dorme a terra: sembra proprio una foglia."],
      ["🌕", "Aspetta la luna", "Le uova si schiudono spesso vicino alla luna piena: con più luce si caccia meglio."],
      ["👻", "Uccello delle storie", "È famoso nei racconti americani di paura, come quello di Sleepy Hollow."],
    ],
  },
  "sula-bassana": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Northern_gannet"],
    id: [["⚖️","Peso","2,3–3,6 kg"],["🪽","Apertura alare","1,7–1,8 metri"],["🎂","Quanto vive","circa 17 anni, record 37"],["🍽️","Cosa mangia","sgombri, aringhe e altri pesci"]],
    facts: [
      ["🏙️", "Rocce bianche", "Le scogliere sembrano innevate: sono decine di migliaia di sule!"],
      ["💙", "Occhi di ghiaccio", "Ha occhi azzurri cerchiati di blu e la testa color miele."],
      ["🇮🇹", "Anche in Italia", "Vive nell'Atlantico, ma d'inverno passa nei nostri mari. Qualche coppia ha fatto il nido in Liguria!"],
    ],
  },
  "sula-del-peru": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Peruvian_booby"],
    id: [["⚖️","Peso","1,3–1,5 kg"],["🪽","Apertura alare","circa 1,5 metri"],["🍽️","Cosa mangia","acciughe"]],
    facts: [
      ["🏎️", "Velocissima", "Di solito vola a 44 chilometri all'ora, ma può arrivare a quasi 140."],
      ["🤿", "Tuffo lampo", "Resta sott'acqua al massimo una quindicina di secondi."],
      ["🔵", "Uova azzurrine", "Mamma e papà covano a turno uova di un azzurro pallido."],
    ],
  },
  "sula-fosca": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Brown_booby"],
    id: [["⚖️","Peso","1–1,3 kg"],["🪽","Apertura alare","1,3–1,5 metri"],["🍽️","Cosa mangia","pesci volanti e altri pesciolini"]],
    facts: [
      ["👫", "Facce diverse", "Vicino all'occhio il maschio ha la pelle blu, la femmina gialla."],
      ["🐬", "Pesca con i delfini", "Quando tonni e delfini spingono su i pesci, lei si tuffa."],
      ["⚓", "Passeggera", "Riposa volentieri su navi e boe."],
    ],
  },
  "sula-mascherata": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Masked_booby"],
    id: [["⚖️","Peso","1,2–2,2 kg"],["🪽","Apertura alare","1,6–1,7 metri"],["🍽️","Cosa mangia","pesci volanti e calamari"]],
    facts: [
      ["🏴‍☠️", "Vittima dei pirati", "Le fregate la inseguono finché non lascia cadere il pesce."],
      ["🏜️", "Isola tutta per lei", "La colonia più grande è su Clipperton, un anello di sabbia in mezzo al Pacifico."],
      ["💃", "Regali di sassolini", "Per corteggiare la femmina il maschio le offre sassi e piume."],
    ],
  },
  "tacchino-selvatico": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Wild_turkey"],
    id: [["⚖️","Peso","maschi 5–11 kg"],["🪽","Apertura alare","1,25–1,45 metri"],["🍽️","Cosa mangia","ghiande, semi, erbe e insetti"]],
    facts: [
      ["🎨", "Cambia colore", "La testa del maschio può diventare rossa, blu o bianca a seconda dell'umore!"],
      ["🧔", "La barba", "Sul petto il maschio ha un ciuffo di piume sottili che sembra una barba."],
      ["🚀", "Sprint", "Può correre a 40 chilometri all'ora e in volo è ancora più veloce."],
    ],
  },
  "taira": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Tayra"],
    id: [["⚖️","Peso","2,7–7 kg"],["📏","Lunghezza","56–71 cm, più la coda"],["🍽️","Cosa mangia","frutta, topi, miele e lucertole"]],
    facts: [
      ["👴", "Testa da vecchietto", "Il corpo è scuro e la testa spesso grigia: in alcuni Paesi la chiamano \"testa di vecchio\"."],
      ["👃", "Caccia col naso", "Non vede molto bene: segue gli odori e poi insegue la preda."],
      ["🔎", "Macchia personale", "Ognuna ha sul petto una macchia chiara diversa."],
    ],
  },
  "tantalo-americano": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Wood_stork"],
    id: [["⚖️","Peso","2–3,3 kg"],["🪽","Apertura alare","1,4–1,8 metri"],["🍽️","Cosa mangia","pesci, granchi, rane e insetti"]],
    facts: [
      ["⚡", "Riflessi da supereroe", "Chiude il becco in 25 millesimi di secondo: tra i movimenti più veloci degli animali."],
      ["🐊", "Guardiano coccodrillo", "Fa il nido sopra l'acqua con gli alligatori: tengono lontani i procioni."],
      ["🧑‍🦲", "Testa pelata", "Gli adulti hanno la testa nuda e rugosa, come la corteccia."],
    ],
  },
  "tapiro-di-baird": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Baird's_tapir"],
    id: [["⚖️","Peso","150–300 kg"],["📏","Lunghezza","1,8–2,5 metri"],["🎂","Quanto vive","25–30 anni"],["🍽️","Cosa mangia","foglie, frutti e rametti"]],
    facts: [
      ["🤰", "Tredici mesi", "La mamma aspetta il cucciolo per circa 400 giorni."],
      ["🏊", "Nuoto a tre settimane", "I piccoli imparano prestissimo a nuotare."],
      ["🌱", "Semina gli alberi", "Mangia frutti grandi e ne sparge i semi nella foresta."],
    ],
  },
  "tapiro": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/South_American_tapir"],
    id: [["⚖️","Peso","circa 225 kg"],["📏","Lunghezza","1,8–2,5 metri"],["🎂","Quanto vive","25–30 anni"],["🍽️","Cosa mangia","foglie, frutta e piante d'acqua"]],
    facts: [
      ["🦏", "Parente dei rinoceronti", "Non è un maiale né un elefante: i suoi parenti sono cavalli e rinoceronti."],
      ["💇", "Criniera corta", "Ha una crestina di peli duri sul collo che lo protegge dai morsi."],
      ["🚿", "Fugge in acqua", "Se arriva un giaguaro si tuffa nel fiume."],
    ],
  },
  "tarabusino": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/tarabusino"],
    id: [["⚖️","Peso","110–150 grammi"],["🪽","Apertura alare","52–58 cm"],["🍽️","Cosa mangia","pesciolini, rane e insetti"]],
    facts: [
      ["🐕", "Abbaia nel canneto", "Il maschio ha un verso basso e ripetuto, come un cane lontano."],
      ["🤸", "Spaccata tra le canne", "Sta appeso con una zampa su una canna e una sull'altra."],
      ["🇮🇹", "Estate in Italia", "Arriva ad aprile e riparte per l'Africa a fine estate."],
    ],
  },
  "tarabuso-americano": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/American_bittern"],
    id: [["⚖️","Peso","370–1070 grammi"],["🪽","Apertura alare","92–115 cm"],["🍽️","Cosa mangia","pesci, rane, insetti e gamberi"]],
    facts: [
      ["🫧", "Si gonfia d'aria", "Per fare il suo verso ingoia aria e la butta fuori: \"gonk-a-ciunk!\"."],
      ["👀", "Occhi verso il basso", "Anche con il becco all'insù riesce a guardare davanti a sé."],
      ["🤍", "Piume segrete", "Quando si arrabbia fa spuntare dalle spalle due ciuffi bianchi."],
    ],
  },
  "tartaruga-del-fango": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Striped_mud_turtle"],
    id: [["📏","Lunghezza","8–12 cm"],["🍽️","Cosa mangia","insetti, lumache, pesci e piante"]],
    facts: [
      ["📏", "Sta in una mano", "Il guscio è lungo più o meno quanto uno smartphone, o anche meno."],
      ["🚶", "Fa due passi", "Dopo la pioggia la si trova spesso a passeggio lontano dall'acqua."],
      ["🌡️", "Uova pazienti", "I piccoli possono aspettare mesi dentro l'uovo finché il tempo non è giusto."],
    ],
  },
  "tartaruga-del-texas": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Texas_tortoise"],
    id: [["⚖️","Peso","circa 2–3 kg"],["📏","Lunghezza","fino a circa 22 cm"],["🎂","Quanto vive","anche 60 anni"],["🍽️","Cosa mangia","cactus, erba e frutti"]],
    facts: [
      ["🌵", "Muso rosso", "Dopo aver mangiato i frutti dei cactus ha la bocca tutta colorata!"],
      ["🥊", "Duello col guscio", "I maschi si spingono finché uno non finisce a pancia in su."],
      ["🚿", "Bacinella naturale", "Scava leggermente il terreno per raccogliere l'acqua quando piove."],
    ],
  },
  "tartaruga-embricata": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Hawksbill_sea_turtle"],
    id: [["⚖️","Peso","circa 80 kg"],["📏","Lunghezza","circa 1 metro"],["🍽️","Cosa mangia","soprattutto spugne di mare"]],
    facts: [
      ["✨", "Brilla", "È stata il primo rettile visto brillare di verde e rosso sotto una luce blu!"],
      ["🛡️", "Guscio a tegole", "Le placche del guscio sono sovrapposte come le tegole di un tetto."],
      ["🚫", "Non comprarla", "Un tempo col suo guscio si facevano pettini e occhiali: oggi è vietato."],
    ],
  },
  "tartaruga-verde": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Green_sea_turtle"],
    id: [["⚖️","Peso","68–190 kg"],["📏","Lunghezza","78–112 cm"],["🎂","Quanto vive","fino a 90 anni"],["🍽️","Cosa mangia","erbe di mare e alghe"]],
    facts: [
      ["💚", "Verde dentro", "Si chiama così per il grasso verde sotto il guscio, non per il colore fuori."],
      ["✂️", "Tagliaerba del mare", "Brucando tiene sane le praterie sott'acqua."],
      ["🌡️", "Decide il caldo", "Con la sabbia più calda nascono femmine, con quella più fresca maschi."],
    ],
  },
  "tordo-di-bicknell": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Bicknell's_thrush"],
    id: [["⚖️","Peso","25–30 grammi"],["🪽","Apertura alare","circa 30 cm"],["🍽️","Cosa mangia","coleotteri, formiche e bacche"]],
    facts: [
      ["👨‍👨‍👦", "Tanti papà", "In un nido possono esserci più maschi che portano da mangiare ai piccoli."],
      ["🌫️", "Tra le nuvole", "Vive in boschetti di abeti bassi, sempre nella nebbia."],
      ["⚡", "Crescita lampo", "In 12 giorni i pulcini passano da grandi come un'arachide a pronti per uscire."],
    ],
  },
  "tortora-selvatica": {
    source: ["Lipu","https://www.lipu.it/uccelli/conoscerli-proteggerli/tortora-selvatica"],
    id: [["⚖️","Peso","100–156 grammi"],["🪽","Apertura alare","47–53 cm"],["🍽️","Cosa mangia","semi di erbe"]],
    facts: [
      ["🏷️", "Tur-tur", "Il nome \"tortora\" e quello latino turtur imitano il suo canto."],
      ["🥛", "Latte di piccione", "I genitori nutrono i pulcini con una pappa speciale, che si chiama proprio \"latte\"."],
      ["📉", "Aiutiamola", "In Europa ne sono rimaste molte meno di un tempo."],
    ],
  },
  "totano-semipalmato": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Willet"],
    id: [["⚖️","Peso","200–330 grammi"],["🪽","Apertura alare","60–70 cm"],["🍽️","Cosa mangia","granchi, vermi e molluschi"]],
    facts: [
      ["📣", "Dice il suo nome", "In inglese è \"willet\", come il suo grido: pil-uil-uillet!"],
      ["🌙", "Papà copre la notte", "Di notte cova quasi sempre il maschio."],
      ["🏡", "Stesso posto, stesso amore", "Le coppie tornano spesso insieme nello stesso prato."],
    ],
  },
  "totano-zampegialle": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Lesser_yellowlegs"],
    id: [["⚖️","Peso","67–94 grammi"],["🪽","Apertura alare","59–64 cm"],["🍽️","Cosa mangia","insetti, pesciolini e gamberetti"]],
    facts: [
      ["📢", "Grande urlatore", "Se vede un pericolo grida senza sosta, anche dalla cima di un albero."],
      ["👨‍👩‍👧", "Cova a turno", "Mamma e papà covano per 22–23 giorni."],
      ["🌀", "Aspetta gli uragani", "Con i trasmettitori si è visto che nel viaggio deve affrontare tempeste enormi."],
    ],
  },
  "tricheco": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Walrus"],
    id: [["⚖️","Peso","600 kg–1,7 tonnellate"],["📏","Lunghezza","2,2–3,5 metri"],["🎂","Quanto vive","20–30 anni"],["🍽️","Cosa mangia","vongole, vermi e gamberi"]],
    facts: [
      ["🥣", "Aspira-vongole", "Succhia le vongole fuori dal guscio: in un pasto può mangiarne migliaia."],
      ["🎨", "Diventa rosa", "Al sole la pelle diventa rosa, nell'acqua gelida è quasi bianca."],
      ["🎈", "Galleggiante", "Gonfia due sacche nel collo per dormire a galla."],
    ],
  },
  "tucano-carenato": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Keel-billed_toucan"],
    id: [["⚖️","Peso","380–500 grammi"],["📏","Lunghezza","42–55 cm"],["🎂","Quanto vive","circa 20 anni"],["🍽️","Cosa mangia","frutta, insetti e lucertole"]],
    facts: [
      ["🎾", "Lancio della frutta", "Prende un frutto con la punta del becco e lo lancia in gola buttando indietro la testa."],
      ["😴", "Si piega a palla", "Per dormire gira il becco sulla schiena e lo copre con la coda."],
      ["🇧🇿", "Simbolo del Belize", "È l'uccello nazionale di questo piccolo Paese."],
    ],
  },
  "tucano-di-swainson": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Yellow-throated_toucan"],
    id: [["⚖️","Peso","584–746 grammi"],["📏","Lunghezza","47–61 cm"],["🍽️","Cosa mangia","frutta, insetti e lucertole"]],
    facts: [
      ["🎁", "Imbocca la fidanzata", "Il maschio offre frutta alla femmina e le pulisce le piume."],
      ["📣", "Yo-yip!", "Al tramonto canta dalla cima degli alberi e si sente da lontanissimo."],
      ["🏠", "Casa in affitto", "Fa il nido nei buchi naturali dei tronchi: non sa scavarli da solo."],
    ],
  },
  "uria": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Common_murre"],
    id: [["⚖️","Peso","0,95–1,05 kg"],["🪽","Apertura alare","61–73 cm"],["🎂","Quanto vive","circa 20 anni"],["🍽️","Cosa mangia","pesciolini"]],
    facts: [
      ["🎨", "Uova tutte diverse", "Ogni uovo ha un colore e un disegno suo: così i genitori lo riconoscono."],
      ["🪂", "Il gran salto", "A tre settimane il piccolo si butta dalla scogliera senza saper volare: il papà lo aspetta in mare."],
      ["🦶", "Senza nido", "Tiene l'unico uovo sui piedi, sulla roccia nuda."],
    ],
  },
  "uria-di-brunnich": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Thick-billed_murre"],
    id: [["⚖️","Peso","0,74–1,5 kg"],["🪽","Apertura alare","64–81 cm"],["🍽️","Cosa mangia","pesci e gamberetti"]],
    facts: [
      ["🏢", "Il condominio più stretto", "Ogni uccello ha uno spazio grande meno di una mattonella."],
      ["⏱️", "Tre minuti sotto", "Resta sott'acqua anche più di tre minuti."],
      ["🏊", "Migra a nuoto", "I giovani e i papà fanno la prima parte del viaggio nuotando."],
    ],
  },
  "uria-nera": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Black_guillemot"],
    id: [["⚖️","Peso","300–460 grammi"],["🪽","Apertura alare","52–58 cm"],["🍽️","Cosa mangia","pesci di fondale e gamberetti"]],
    facts: [
      ["👄", "Bocca rossa", "Apre il becco e mostra una gola rosso fuoco, come le zampe."],
      ["🕶️", "Nido nascosto", "Depone le uova nelle fessure tra gli scogli."],
      ["🤍", "D'inverno si schiarisce", "Nei mesi freddi diventa quasi tutta bianca e grigia."],
    ],
  },
  "urietta-antica": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Ancient_murrelet"],
    id: [["⚖️","Peso","circa 200 grammi"],["🪽","Apertura alare","40–45 cm"],["🍽️","Cosa mangia","krill e pesciolini"]],
    facts: [
      ["👴", "Perché \"antica\"?", "In primavera ha piume bianche sulla testa e sulla schiena grigia: sembra una vecchietta con lo scialle."],
      ["🌏", "Attraversa il Pacifico", "Alcune volano dal Canada fino a Cina e Giappone, per 8.000 chilometri."],
      ["🌊", "Cresciuta in mare", "I piccoli non vengono mai nutriti nel nido: mangiano solo in mare."],
    ],
  },
  "urietta-di-kittlitz": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Kittlitz's_murrelet"],
    id: [["⚖️","Peso","circa 220 grammi"],["🪽","Apertura alare","circa 43 cm"],["🍽️","Cosa mangia","pesciolini e krill"]],
    facts: [
      ["🪨", "Travestita da sasso", "Le sue piume a macchie la rendono invisibile tra le pietre."],
      ["🥚", "Un uovo solitario", "Fa il nido da sola, non in colonia, e depone un solo uovo."],
      ["🧊", "Uccello dei ghiacciai", "Pesca nell'acqua torbida dove i ghiacciai finiscono nel mare."],
    ],
  },
  "varano": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Asian_water_monitor"],
    id: [["⚖️","Peso","circa 20 kg"],["📏","Lunghezza","1,5–2 metri, record 3,2"],["🎂","Quanto vive","11–25 anni"],["🍽️","Cosa mangia","pesci, rane, uova e animali morti"]],
    facts: [
      ["👅", "Annusa con la lingua", "La lingua biforcuta raccoglie gli odori da destra e da sinistra."],
      ["🥈", "Secondo al mondo", "Tra le lucertole più grandi viene subito dopo il drago di Komodo."],
      ["🏙️", "Turista a Bangkok", "Vive anche nei parchi delle città asiatiche, tra la gente che passeggia."],
    ],
  },
  "vespertilio-maggiore": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Greater_mouse-eared_bat"],
    id: [["⚖️","Peso","20–40 grammi"],["🪽","Apertura alare","circa 40 cm"],["🎂","Quanto vive","più di 35 anni"],["🍽️","Cosa mangia","soprattutto coleotteri"]],
    facts: [
      ["🚶", "Caccia a terra", "Vola bassissimo e atterra per prendere gli insetti tra le foglie."],
      ["⛪", "Nelle soffitte", "Le mamme si riuniscono d'estate in soffitte e campanili caldi."],
      ["🎂", "Vecchietto minuscolo", "Pesa come una caramella grande ma può vivere più di 35 anni!"],
    ],
  },
  "volpe-delle-ande": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Culpeo"],
    id: [["⚖️","Peso","8–11 kg"],["📏","Lunghezza","94–133 cm con la coda"],["🍽️","Cosa mangia","topi, conigli, uccelli e lucertole"]],
    facts: [
      ["🥈", "Seconda in Sud America", "È il secondo canide selvatico più grande del continente, dopo il crisocione."],
      ["👶", "Cuccioli in primavera", "Dopo circa due mesi nascono da due a cinque piccoli."],
      ["🌋", "Vive sul vulcano", "Quella seguita con il GPS gira intorno al Cotopaxi, un vulcano altissimo."],
    ],
  },
  "volpe-grigia": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Gray_fox"],
    id: [["⚖️","Peso","3,6–7 kg"],["📏","Lunghezza","80–112 cm con la coda"],["🍽️","Cosa mangia","conigli, topi, frutta e insetti"]],
    facts: [
      ["🪝", "Artigli da gatto", "Ha unghie curve con cui sale sui tronchi, anche dritti."],
      ["⏳", "Famiglia antichissima", "È tra i canidi più antichi: la sua linea esiste da milioni di anni."],
      ["🌳", "Letto in alto", "A volte dorme su un ramo o dentro un tronco cavo."],
    ],
  },
  "volpe-rossa": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Red_fox"],
    id: [["⚖️","Peso","2,2–14 kg"],["📏","Lunghezza","45–90 cm, più la coda"],["🎂","Quanto vive","circa 5 anni, 15 in cattività"],["🍽️","Cosa mangia","topi, conigli, frutta e insetti"]],
    facts: [
      ["🧭", "Bussola nel salto", "Quando si tuffa nella neve verso nord-est prende più prede: forse sente il campo magnetico!"],
      ["🌍", "Ovunque", "È il carnivoro selvatico più diffuso del mondo."],
      ["🧣", "Coda-coperta", "D'inverno dorme avvolta nella coda, come in una sciarpa."],
    ],
  },
  "volpe-volante-testa-grigia": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Grey-headed_flying_fox"],
    id: [["⚖️","Peso","fino a 1 kg"],["🪽","Apertura alare","fino a 1 metro"],["🍽️","Cosa mangia","nettare, polline e frutta"]],
    facts: [
      ["🌃", "50 chilometri a notte", "Al tramonto parte e può volare 50 chilometri per trovare i fiori giusti."],
      ["🌡️", "Si fa vento", "Quando fa caldissimo si sventola con le ali e si lecca per rinfrescarsi."],
      ["🧃", "Spremuta", "Schiaccia la frutta con lingua e palato, beve il succo e sputa la polpa."],
    ],
  },
  "volpe-volante-dell-isola-di-natale": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Black-eared_flying_fox"],
    id: [["⚖️","Peso","250–500 grammi"],["🍽️","Cosa mangia","frutta, fiori e nettare"]],
    facts: [
      ["🏝️", "Rimasta sola", "È rimasta l'unica specie di mammifero originaria di quest'isola: le altre sono scomparse."],
      ["🦀", "L'isola dei granchi rossi", "Vive dove ogni anno milioni di granchi rossi marciano verso il mare."],
      ["🌼", "Aiuta la foresta", "Porta polline e semi da una pianta all'altra."],
    ],
  },
  "volpe-volante-di-lyle": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Lyle's_flying_fox"],
    id: [["⚖️","Peso","circa 400 grammi"],["🪽","Apertura alare","85–90 cm"],["🍽️","Cosa mangia","mango, anacardi, fiori e nettare"]],
    facts: [
      ["🛕", "Vicina dei monaci", "Spesso dorme sugli alberi dei templi buddisti, dove nessuno la disturba."],
      ["🥭", "Golosa di mango", "Tra i suoi frutti preferiti ci sono mango, anacardi e sapodilla."],
      ["👃", "Trova la frutta col naso", "Non usa l'eco: si affida agli occhi grandi e all'olfatto."],
    ],
  },
  "wallaby": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Swamp_wallaby"],
    id: [["⚖️","Peso","13–17 kg"],["📏","Lunghezza","70–76 cm, più la coda"],["🍽️","Cosa mangia","foglie di arbusti, felci e erba"]],
    facts: [
      ["🧪", "Stomaco di ferro", "Riesce a mangiare piante velenose per molti altri animali."],
      ["👶", "Sempre incinta", "Una femmina può aspettare un nuovo piccolo mentre un altro è ancora nella tasca!"],
      ["🖤", "Coda nera", "È scuro e salta tenendo la testa bassa e la coda dritta."],
    ],
  },
  "wapiti": {
    source: ["Wikipedia","https://en.wikipedia.org/wiki/Elk"],
    id: [["⚖️","Peso","170–500 kg"],["📏","Altezza","75–150 cm alla spalla"],["🎂","Quanto vive","10–13 anni"],["🍽️","Cosa mangia","erba, foglie e cortecce"]],
    facts: [
      ["🥈", "Secondo solo all'alce", "È il secondo cervo più grande del mondo."],
      ["📛", "Sedere bianco", "\"Wapiti\" viene da una lingua dei nativi americani e vuol dire \"sedere bianco\"!"],
      ["📐", "Palchi da 18 chili", "I palchi cadono ogni anno e ricrescono anche di due centimetri al giorno."],
    ],
  },
};
