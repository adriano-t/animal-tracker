// Names given by the scientists, taken from the tags of the studies: species -> tag -> name shown.
// Checked by hand, because many tags that look like a name are places, collar colors or plain codes: whoever is not
// listed here keeps an invented name (lib/names.mjs). To add one, copy the tag exactly as it is in the data.
const REAL_NAMES = {
  "airone-azzurro": { "Big Blue 3262": "Big Blue", "Cornelia": "Cornelia", "Nokomis": "Nokomis", "Harper": "Harper", "Snark": "Snark", "Sedgey": "Sedgey", "Mariner": "Mariner", "Ragged Richard": "Ragged Richard" },
  "aquila-anatraia": { "Dobry": "Dobry" },
  "aquila-pescatrice-panciabianca": { "Moreton": "Moreton", "Obsidian": "Obsidian", "Snow": "Snow" },
  "avvoltoio-nero": { "Tekoa": "Tekoa", "Lucia": "Lucia", "Buckeye": "Buckeye", "Hugh": "Hugh", "Ethan": "Ethan", "Hillary": "Hillary", "Dush": "Dush", "Earl": "Earl", "Westie": "Westie", "Shadow": "Shadow", "McDevitt": "McDevitt" },
  "avvoltoio-reale": { "Goku": "Goku", "Koki": "Koki" },
  "avvoltoio": { "Malcom": "Malcom", "Julie": "Julie", "Superior": "Superior", "Thomas": "Thomas", "Edgar": "Edgar", "Reggaeton": "Reggaeton" },
  "babbuino-nero": { "Ella": "Ella" },
  "becco-a-forbice": { "Manuel": "Manuel", "Hugo": "Hugo", "Orchid": "Orchid", "Vicky": "Vicky", "Marina": "Marina", "Eleanor": "Eleanor" },
  "bisonte": { "Dayna_dunn": "Dayna", "Donna_dunn": "Donna", "Dani_dunn": "Dani", "Debby_dunn": "Debby", "Dolly_dunn": "Dolly", "Dawn_dunn": "Dawn", "Dana_dunn": "Dana" },
  "bradipo-didattilo": { "Debbie": "Debbie", "Freckle": "Freckle", "Tender": "Tender", "Nacho": "Nacho", "Thanos": "Thanos", "Ponder": "Ponder", "Cacao": "Cacao" },
  "bradipo-tridattilo": { "Luiza": "Luiza", "Luna": "Luna", "Arthur": "Arthur", "Croissant": "Croissant", "Alan": "Alan", "Mango": "Mango", "Maracuya": "Maracuya" },
  "bucero-bicorne": { "1_bill": "Bill", "3_mogambo": "Mogambo", "4_godfather": "Godfather", "5_rifle": "Rifle", "6_tkbhai": "Tkbhai" },
  "bucero-coronato": { "2_gabbar": "Gabbar" },
  "bucero-trombettiere": { "Waka (1530, 1745)": "Waka", "Conrad (349, 353)": "Conrad", "Stuart (673)": "Stuart", "Fred (672)": "Fred", "Clark (1742)": "Clark", "Hanky (1535)": "Hanky", "Ben (346)": "Ben", "Jack (357)": "Jack" },
  "bufalo-africano": { "Pepper": "Pepper", "Queen": "Queen", "Toni": "Toni", "Gabs": "Gabs", "Cilla": "Cilla", "Mvubu": "Mvubu" },
  "camoscio": { "Miri_01": "Miri" },
  "cane": { "Vicky": "Vicky", "Vellian": "Vellian", "Brown": "Brown", "Burger": "Burger", "Grey": "Grey", "Mani": "Mani", "Chan": "Chan", "Kamaru": "Kamaru" },
  "caracal": { "Atticus - TMC10": "Atticus", "Azure - TMC16": "Azure", "Protea - TMC24": "Protea", "Fire Lily - TMC03": "Fire Lily", "Titan - TMC25": "Titan", "Madala - TMC12": "Madala", "Spitfire - TMC22": "Spitfire", "Xolani - TMC20": "Xolani" },
  "caracara-striato": { "Pole Evans": "Pole Evans", "Gojo": "Gojo", "Marilou": "Marilou", "Squawk": "Squawk", "Carcass": "Carcass", "Bobo": "Bobo" },
  "cebo-cappuccino": { "Da Vinci": "Da Vinci", "Ibeth": "Ibeth", "Mimi": "Mimi", "Valoy": "Valoy", "Martinelli": "Martinelli", "Bob": "Bob", "Olga": "Olga", "Norah": "Norah" },
  "cebo-testagrossa": { "Zack": "Zack" },
  "cercoletto": { "Bono": "Bono", "Ms. Cleo": "Ms. Cleo" },
  "cicogna": { "Lumbardha / DER A1X23 (eobs 3040)": "Lumbardha", "Paqe / DER A1X20 (eobs 3963)": "Paqe", "Drin / DER A1X24 (eobs 3335)": "Drin", "Ana / DER A1X21 (eobs 3990)": "Ana", "Lean / DER A1X22 (eobs 2707)": "Lean", "Agron + / DER AZ599 (eobs 4571)": "Agron", "Besi + / DER AZ600 (eobs 4009)": "Besi", "Alban + / DER AZ598 (eobs 4570)": "Alban" },
  "cicogna-live": { "Nina (AHH04, 12167)": "Nina", "Marina (AHH03, 12166)": "Marina", "Alex 10195 ACW90": "Alex" },
  "civetta-delle-nevi": { "PaulAlbert": "Paul Albert", "Jasmine SNOW_13_11": "Jasmine", "Christie SNOW_13_04": "Christie", "Gigi SNOW_13_06": "Gigi", "Ivory SNOW_13_02": "Ivory", "Beatrix SNOW_13_05": "Beatrix", "Penny_SNOW_14_30": "Penny", "Meggie_SNOW_14_02": "Meggie" },
  "coati": { "Aleja": "Aleja", "Anna": "Anna" },
  "coyote": { "Azula": "Azula", "Rahzar": "Rahzar", "Ed": "Ed", "Martha": "Martha", "Cruella": "Cruella" },
  "elefante-di-foresta": { "Nanou": "Nanou", "Iona": "Iona", "Pfeffer": "Pfeffer", "Ella": "Ella", "Lione": "Lione", "Malonge": "Malonge", "Owolo": "Owolo", "Ernestine": "Ernestine" },
  "falco-pescatore": { "423-Humphries_DTE_Ozzie": "Ozzie", "139005-Monroe-Julie": "Julie", "594-Kensington_Kensie": "Kensie", "827-Monroe-DTE-Evabella": "Evabella", "826-Kensington-Sergej": "Sergej", "131050-Pinckney_Leroy": "Leroy", "139004-Kensington_Daniel": "Daniel" },
  "fenicottero-minore": { "90943A-Amani": "Amani", "90946A-Munira": "Munira", "90948A-Manegene": "Manegene", "90949A-Umoja": "Umoja", "90950A-Kisire": "Kisire" },
  "gabbiano-del-caspio": { "Gucio": "Gucio", "Alice": "Alice" },
  "gallo-cedrone": { "1746 Hans Ruhestein": "Hans", "2188 Max Ruhestein": "Max", "664 Fritz Ruhestein/Baiersbronn 2010": "Fritz", "668 Hans Bad Rippoldsau 2010": "Hans 2", "Heini MA0287 (eobs 7212)": "Heini" },
  "gatto-pescatore": { "Dok-bua": "Dok-bua", "Ra-Aong": "Ra-Aong", "Phak-Bung": "Phak-Bung", "Aim-on": "Aim-on", "Kha-Nun": "Kha-Nun", "Feuang-fa": "Feuang-fa", "Cha-Kam": "Cha-Kam" },
  "gatto": { "Wiggles": "Wiggles", "Keytuyn": "Keytuyn", "Soxy2": "Soxy", "BellaBoo": "BellaBoo", "Boots": "Boots", "Diamonds": "Diamonds", "Tiger4": "Tiger", "Alfie": "Alfie" },
  "ghepardo": { "Rain": "Rain" },
  "giaguaro": { "Picole": "Picole", "Fera": "Fera", "Anderson": "Anderson", "Dale": "Dale", "Wendy": "Wendy", "Milagre": "Milagre", "Caiman": "Caiman", "Alice": "Alice" },
  "gnu": { "Kiranto": "Kiranto", "Noontare": "Noontare", "Ntishya": "Ntishya", "Naboisho": "Naboisho", "Kayioni": "Kayioni", "Nenkitirua": "Nenkitirua", "Kikaya": "Kikaya", "Neatoo": "Neatoo" },
  "grifone-dell-himalaya": { "Thang Kaar Ngang Ka (4002)": "Ngang Ka", "Thang Kaar Jig Dor (4003)": "Jig Dor", "Thang Kaar Palya (4009)": "Palya", "Thang Kaar Yoezer (4015)": "Yoezer", "Thang Kaar Dawa (4010)": "Dawa", "Thang Kaar Dorje (4014)": "Dorje", "Thang Kaar Soed Zang (3964)": "Soed Zang", "Thang Kaar Om Zhin (3923)": "Om Zhin" },
  "gru-antigone": { "4237-Reng": "Reng", "4240-Coin": "Coin", "4233-Jeb": "Jeb", "4239-Hom": "Hom", "4235-Honda": "Honda", "4238-Kin": "Kin", "4234-Christel": "Christel", "4242-Sai": "Sai" },
  "gru-collonero": { "Losar Ling": "Losar Ling", "Gaen Tro Ling": "Gaen Tro Ling", "Sam Taen Ling": "Sam Taen Ling", "Ugyen Ling": "Ugyen Ling", "Gang Ling": "Gang Ling", "Zang Ling": "Zang Ling", "Gaser Ling": "Gaser Ling", "Yeshi Ling": "Yeshi Ling" },
  "ibis-eremita": { "Simon": "Simon", "Othello": "Othello", "Aleppo": "Aleppo", "Kleopatra": "Kleopatra", "Khan": "Khan", "Ozzy": "Ozzy", "Taska": "Taska", "Schreckse": "Schreckse" },
  "khulan": { "Zar": "Zar", "Atos": "Atos", "Baira": "Baira", "Gerlee": "Gerlee", "Khushaat": "Khushaat", "Khuyg": "Khuyg", "Sutai": "Sutai", "Leroy": "Leroy" },
  "lamantino": { "Pua": "Pua", "Zelinha": "Zelinha", "Tita": "Tita", "Tuca": "Tuca", "Mel": "Mel", "Clara": "Clara", "Adao": "Adao", "Luiz Gonzaga": "Luiz Gonzaga" },
  "leopardo": { "Brandy": "Brandy", "Ceci": "Ceci", "Little Susie": "Little Susie", "Athena": "Athena", "Misha": "Misha", "Rommel": "Rommel", "Red": "Red", "Adam": "Adam" },
  "nibbio": { "Saskia 191771 (JC63339)": "Saskia", "Heidi 180808 (JC50453)": "Heidi", "Inge 180809 (JC50455)": "Inge", "Speedy + 191767 (JC63335)": "Speedy", "Alexandra + 180812 (JC58942)": "Alexandra" },
  "oca-selvatica": { "X12-DA0171r Gretl": "Gretl", "X17-DA0348r Patschi": "Patschi", "X05-DA0195r Mitzi": "Mitzi", "X03-DA0192r Andi": "Andi", "X04-DA0193r Michi": "Michi", "X08-DA0181r Dani": "Dani", "X01-DA0045r Willi": "Willi" },
  "pavoncella": { "Jorn": "Jorn", "Joris": "Joris" },
  "pettirosso-americano": { "Twitter17": "Twitter 17", "Paul": "Paul", "Robbie": "Robbie", "Hippy": "Hippy", "Twitter": "Twitter", "Star": "Star" },
  "pinguino-di-humboldt": { "CH-A5-16_Arana": "Arana", "CH-W-18_Vendetta": "Vendetta", "CH-A4-41_Pequena": "Pequena", "CH-A4-29_Betty": "Betty", "CH-A5-04_Terco": "Terco", "CH-W-19_Pasta": "Pasta", "CH-A4-39_Calmita": "Calmita", "CH-A4-35_Payaso": "Payaso" },
  "piovanello-degli-scogli": { "Purl": "Purl", "Yoke": "Yoke", "Declan": "Declan", "Skein": "Skein", "Kitchener": "Kitchener" },
  "pivieressa": { "Yanis": "Yanis", "Emma": "Emma", "Magnus": "Magnus", "Alba": "Alba" },
  "poiana-alilarghe": { "Muskoka": "Muskoka", "Skatutakee": "Skatutakee", "Catherine": "Catherine", "Largo": "Largo", "Stuart": "Stuart", "Potts": "Potts", "Seguin": "Seguin", "Kathleen": "Kathleen" },
  "puma": { "Bramble": "Bramble", "Katniss": "Katniss", "Didi": "Didi", "Charlotte": "Charlotte", "Lilu": "Lilu", "Hoko": "Hoko", "Frankie": "Frankie", "Apollo": "Apollo" },
  "scimmia-ragno": { "Limon": "Limon", "Zola": "Zola", "Inez": "Inez", "Emma": "Emma", "Veruca": "Veruca", "Kyle": "Kyle", "Chibi": "Chibi", "Greg": "Greg" },
  "sparviere-levantino": { "Tatev": "Tatev", "Adam": "Adam" },
  "taira": { "Sueno": "Sueno", "Grace": "Grace" },
  "tapiro-di-baird": { "Eli": "Eli" },
  "tartaruga-galapagos": { "Iris_13041": "Iris", "Lenin_13130": "Lenin", "Paulina": "Paulina", "Nigrita": "Nigrita", "Kitty": "Kitty", "Florence": "Florence", "Cecilia": "Cecilia", "Missy": "Missy", "Maris": "Maris", "Alison": "Alison", "Narcissa": "Narcissa", "Angel": "Angel" },
  "volpe-delle-ande": { "Mashca": "Mashca" },
};

/** Gives the individuals of a species their real name, marked with `official`. Added when the tracks are read, so saved journeys get it too. */
export function withRealNames(id, inds) {
  const real = REAL_NAMES[id];
  if (!real) return inds;
  const isReal = (i) => Object.hasOwn(real, i.tag);
  const used = new Set(inds.filter(isReal).map((i) => real[i.tag]));
  return inds.map((i) => {
    if (isReal(i)) return { ...i, name: real[i.tag], official: true };
    return used.has(i.name) ? { ...i, name: `${i.name} 2` } : i; // an invented name that is also somebody's real one
  });
}
