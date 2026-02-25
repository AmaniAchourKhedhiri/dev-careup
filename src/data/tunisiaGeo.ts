export type Governorate = { id: string; name: string };
export type Delegation  = { id: string; name: string; governorateId: string };

export const GOVERNORATES: Governorate[] = [
  { id: "tunis",      name: "Tunis" },
  { id: "ariana",     name: "Ariana" },
  { id: "ben_arous",  name: "Ben Arous" },
  { id: "manouba",    name: "Manouba" },
  { id: "nabeul",     name: "Nabeul" },
  { id: "zaghouan",   name: "Zaghouan" },
  { id: "bizerte",    name: "Bizerte" },
  { id: "beja",       name: "Béja" },
  { id: "jendouba",   name: "Jendouba" },
  { id: "kef",        name: "Le Kef" },
  { id: "siliana",    name: "Siliana" },
  { id: "sousse",     name: "Sousse" },
  { id: "monastir",   name: "Monastir" },
  { id: "mahdia",     name: "Mahdia" },
  { id: "sfax",       name: "Sfax" },
  { id: "kairouan",   name: "Kairouan" },
  { id: "kasserine",  name: "Kasserine" },
  { id: "sidi_bouzid",name: "Sidi Bouzid" },
  { id: "gabes",      name: "Gabès" },
  { id: "mednine",    name: "Médenine" },
  { id: "tataouine",  name: "Tataouine" },
  { id: "gafsa",      name: "Gafsa" },
  { id: "tozeur",     name: "Tozeur" },
  { id: "kebili",     name: "Kébili" },
];

export const DELEGATIONS: Delegation[] = [
  // Tunis
  { id: "bab_el_bhar", name: "Bab El Bhar",  governorateId: "tunis" },
  { id: "bab_souika",  name: "Bab Souika",    governorateId: "tunis" },
  { id: "carthage",    name: "Carthage",       governorateId: "tunis" },
  { id: "medina",      name: "Médina",         governorateId: "tunis" },
  { id: "el_omrane",   name: "El Omrane",      governorateId: "tunis" },
  { id: "el_menzah",   name: "El Menzah",      governorateId: "tunis" },
  { id: "la_marsa",    name: "La Marsa",        governorateId: "tunis" },
  { id: "le_bardo",    name: "Le Bardo",        governorateId: "tunis" },
  // Ariana
  { id: "ariana_ville",  name: "Ariana Ville",        governorateId: "ariana" },
  { id: "ettadhamen",    name: "Ettadhamen",           governorateId: "ariana" },
  { id: "la_soukra",     name: "La Soukra",            governorateId: "ariana" },
  { id: "mnihla",        name: "Mnihla",               governorateId: "ariana" },
  { id: "raoued",        name: "Raoued",               governorateId: "ariana" },
  { id: "sidi_thabet",   name: "Sidi Thabet",          governorateId: "ariana" },
  // Ben Arous
  { id: "ben_arous_v",   name: "Ben Arous",            governorateId: "ben_arous" },
  { id: "ezzahra",       name: "Ezzahra",              governorateId: "ben_arous" },
  { id: "hammam_lif",    name: "Hammam Lif",           governorateId: "ben_arous" },
  { id: "megrine",       name: "Mégrine",              governorateId: "ben_arous" },
  { id: "rades",         name: "Radès",                governorateId: "ben_arous" },
  { id: "fouchana",      name: "Fouchana",             governorateId: "ben_arous" },
  // Manouba
  { id: "manouba_v",     name: "Manouba",              governorateId: "manouba" },
  { id: "den_den",       name: "Den Den",              governorateId: "manouba" },
  { id: "oued_ellil",    name: "Oued Ellil",           governorateId: "manouba" },
  { id: "tebourba",      name: "Tébourba",             governorateId: "manouba" },
  // Nabeul
  { id: "nabeul_v",      name: "Nabeul",               governorateId: "nabeul" },
  { id: "hammamet",      name: "Hammamet",             governorateId: "nabeul" },
  { id: "kelibia",       name: "Kélibia",              governorateId: "nabeul" },
  { id: "korba",         name: "Korba",                governorateId: "nabeul" },
  { id: "grombalia",     name: "Grombalia",            governorateId: "nabeul" },
  // Sousse
  { id: "sousse_v",         name: "Sousse Ville",      governorateId: "sousse" },
  { id: "hammam_sousse",    name: "Hammam Sousse",     governorateId: "sousse" },
  { id: "akouda",           name: "Akouda",            governorateId: "sousse" },
  { id: "msaken",           name: "Msaken",            governorateId: "sousse" },
  { id: "enfidha",          name: "Enfidha",           governorateId: "sousse" },
  // Sfax
  { id: "sfax_v",        name: "Sfax Ville",           governorateId: "sfax" },
  { id: "sfax_ouest",    name: "Sfax Ouest",           governorateId: "sfax" },
  { id: "sakiet_ezzit",  name: "Sakiet Ezzit",         governorateId: "sfax" },
  { id: "mahres",        name: "Mahres",               governorateId: "sfax" },
];

export function getDelegationsByGovernorate(governorateId: string): Delegation[] {
  return DELEGATIONS.filter((d) => d.governorateId === governorateId);
}