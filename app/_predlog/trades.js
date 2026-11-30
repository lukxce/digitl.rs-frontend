/* What a visitor can pick on /predlog. These are the designs of sites we
   really built (Luka, 30 Nov 2026: no made-up sites): Električar 018, Moler
   Niš and Servis Klime Niš, with their colours, corners and photographs, and
   the call card of Servis Klime Beograd for every other trade, because it
   needs no photo. The lines are samples and promise no speed, price or
   guarantee, since they appear under the visitor's own name. */

const photo = (project, file) =>
  `https://cdn.sanity.io/images/${project}/production/${file}?auto=format&q=72&fit=crop`;
const EL = (f) => photo("qmbncw8i", f);
const MO = (f) => photo("i2ploj4y", f);
const KL = (f) => photo("d10dfhk5", f);

export const TRADES = [
  {
    id: "elektro",
    label: "Električar",
    sample: "Elektro Vuković",
    city: "Niš",
    head: ["", "Električar"],
    headCity: true,
    gradient: "#f59e0b",
    text: "Elektroinstalacije, rasveta i popravka kvarova u stanovima, kućama i poslovnom prostoru.",
    second: "Prijavite kvar",
    checks: ["Dogovoren termin", "Cena poznata pre rada", "Uredan rad"],
    accent: "#e8a222",
    accentInk: "#14110a",
    ink: "#0c1420",
    bg: "linear-gradient(200deg, #fbeccb, #f6f5f1 46%, #fdf3dc)",
    radius: 24,
    pill: 999,
    layout: "photo",
    hero: EL("df4f420016f844441ae68640a0bc6707209f874d-1600x1183.webp"),
    services: [
      [
        "Elektroinstalacije",
        "Nova instalacija za stan, kuću ili poslovni prostor.",
        EL("3a644f4d16a72bec37a03353870d0e3e8449da0f-1600x993.webp"),
      ],
      [
        "Osigurači i table",
        "Zamena osigurača i razvodnih tabli.",
        EL("7dde258ac647ab3020dc28d98edd481f2c8f71ad-1600x1068.webp"),
      ],
      [
        "Ugradnja rasvete",
        "Lusteri, LED trake i rasveta po vašem rasporedu.",
        EL("fad342914ed6aa24f12ae9ee268a6819fc57aede-1600x1066.webp"),
      ],
    ],
  },
  {
    id: "moler",
    label: "Moler",
    sample: "Moler Savić",
    city: "Niš",
    head: ["Molerski i ", "fasadni radovi"],
    text: "Gletovanje, krečenje, fasade i sanacija vlage, uredno i po dogovoru.",
    second: "Pogledajte usluge",
    checks: ["Obilazak i procena", "Cena poznata pre rada", "Uredan rad"],
    accent: "#8a2f3c",
    accentInk: "#ffffff",
    ink: "#241f1c",
    bg: "linear-gradient(200deg, #e6cfca, #f5ece8 48%, #f1ddd6)",
    radius: 8,
    pill: 6,
    layout: "photo",
    hero: MO("dc174e937089a72dc8d43bf4d6c43ca18b0bf8f1-2400x1596.webp"),
    services: [
      [
        "Krečenje",
        "Krečenje stanova, kuća i pojedinačnih soba.",
        MO("d64a8261e531c90e160d2564592acb3ec0789366-2000x1333.webp"),
      ],
      [
        "Gletovanje",
        "Ravni zidovi i plafoni, spremni za boju.",
        MO("20c48da0ebda7e9acc768a913af2e8aa507b7025-2000x1334.webp"),
      ],
      [
        "Fasadni radovi",
        "Obrada, izolacija i farbanje fasada.",
        MO("faadc75722d90face06106c5a70a4237188d4331-2000x1333.webp"),
      ],
    ],
  },
  {
    id: "klima",
    label: "Klima servis",
    sample: "Klima Petrov",
    city: "Niš",
    head: ["Servis, montaža i popravka ", "klima uređaja"],
    gradient: "#0ea5e9",
    text: "Montaža, redovan servis i popravka klima uređaja, uz dogovoren termin.",
    second: "Pogledajte usluge",
    checks: ["Dogovoren termin", "Cena poznata pre rada", "Uredna montaža"],
    accent: "#2f6fed",
    accentInk: "#ffffff",
    ink: "#0b1526",
    bg: "linear-gradient(200deg, #dbe6fb, #f5f7fb 48%, #def3fd)",
    radius: 24,
    pill: 999,
    layout: "photo",
    hero: KL("8d3d59b9f9d960250c8b548b1175813dc997fe27-2400x1600.webp"),
    services: [
      [
        "Dijagnostika kvara",
        "Utvrđivanje uzroka kvara pre popravke.",
        KL("35b8a8cb733eb65e614534c81562c831294ae695-2000x1330.webp"),
      ],
      [
        "Montaža klima",
        "Montaža uređaja u stanu, kući ili lokalu.",
        KL("3fa9b5961a1fb9ec1a90ebe3c1ec0522c1269832-2000x1333.webp"),
      ],
      [
        "Servis klima",
        "Redovno čišćenje i provera uređaja.",
        KL("36c914316236abbdebe5ad856a1d828a25f6e8bc-2000x1374.webp"),
      ],
    ],
  },
  {
    id: "drugo",
    label: "Nešto drugo",
    sample: "Vaša firma",
    city: "",
    head: ["", "Vaša delatnost"],
    text: "Ovde stoji čime se bavite, za koga radite i po čemu vas ljudi biraju.",
    second: "Pogledajte usluge",
    checks: [
      "Vaša prva prednost",
      "Vaša druga prednost",
      "Vaša treća prednost",
    ],
    accent: "#14a795",
    accentInk: "#ffffff",
    ink: "#16213a",
    bg: "linear-gradient(200deg, #d3ece9, #e9eef2 52%, #dfe6ec)",
    radius: 12,
    pill: 8,
    layout: "call",
    hero: null,
    services: [
      ["Prva usluga", "Kratak opis vaše usluge.", null],
      ["Druga usluga", "Kratak opis vaše usluge.", null],
      ["Treća usluga", "Kratak opis vaše usluge.", null],
    ],
  },
];

export const tradeById = (id) => TRADES.find((t) => t.id === id);

export const COLORS = [
  { id: "plava", name: "Plava", accent: "#2456e6" },
  { id: "zelena", name: "Zelena", accent: "#1f7a4d" },
  { id: "crvena", name: "Crvena", accent: "#cf2f2f" },
  { id: "narandzasta", name: "Narandžasta", accent: "#c9500a" },
  { id: "ljubicasta", name: "Ljubičasta", accent: "#7a3fd1" },
  { id: "crna", name: "Crna", accent: "#1d1d22" },
];

export const LAYOUTS = [
  { id: "photo", name: "Sa fotografijom" },
  { id: "call", name: "Sa karticom za poziv" },
];
