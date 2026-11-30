/* The trades a visitor can pick on /predlog. The same family of sites as in
   the ads (digitl-motion/src/sites/Biz.tsx): one page, an identity per trade,
   every picture drawn in code. The sample lines promise nothing (no "same
   day", no prices), because they appear under the visitor's own firm name. */

const Svg = ({ children, bg }) => (
  <svg
    aria-hidden="true"
    width="100%"
    height="100%"
    viewBox="0 0 200 160"
    preserveAspectRatio="xMidYMid slice"
    style={{ display: "block" }}
  >
    <rect width="200" height="160" fill={bg} />
    {children}
  </svg>
);
const ArtElectric = ({ c }) => (
  <Svg bg={c.ink}>
    <circle cx="100" cy="80" r="56" fill={c.accent} opacity="0.16" />
    <circle cx="100" cy="80" r="38" fill={c.accent} opacity="0.25" />
    <path d="M108 30 L78 88 H98 L90 132 L124 70 H103 Z" fill={c.accent} />
    <path
      d="M0 40 C40 40 40 20 70 20 M200 120 C160 120 160 140 130 140"
      stroke={c.accent}
      strokeWidth="3"
      fill="none"
      opacity="0.6"
    />
  </Svg>
);
const ArtTooth = ({ c }) => (
  <Svg bg={c.soft}>
    <circle cx="100" cy="80" r="58" fill="#fff" />
    <path
      d="M78 50 C70 50 64 58 66 72 C68 86 72 92 74 108 C76 120 84 120 86 108 L90 92 C92 86 108 86 110 92 L114 108 C116 120 124 120 126 108 C128 92 132 86 134 72 C136 58 130 50 122 50 C112 50 108 56 100 56 C92 56 88 50 78 50 Z"
      fill="#fff"
      stroke={c.accent}
      strokeWidth="4"
      strokeLinejoin="round"
    />
    <path
      d="M150 40 l4 -10 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 Z"
      fill={c.accent}
    />
  </Svg>
);
const ArtScissors = ({ c }) => (
  <Svg bg={c.soft}>
    <circle
      cx="70"
      cy="112"
      r="16"
      fill="none"
      stroke={c.ink}
      strokeWidth="6"
    />
    <circle
      cx="112"
      cy="118"
      r="16"
      fill="none"
      stroke={c.ink}
      strokeWidth="6"
    />
    <path
      d="M80 98 L140 28 M102 104 L118 30"
      stroke={c.ink}
      strokeWidth="6"
      strokeLinecap="round"
    />
    <rect x="146" y="40" width="12" height="96" rx="4" fill={c.accent} />
    {[46, 56, 66, 76, 86, 96, 106, 116, 126].map((y) => (
      <rect key={y} x="158" y={y} width="16" height="3" fill={c.accent} />
    ))}
  </Svg>
);
const ArtScales = ({ c }) => (
  <Svg bg={c.ink}>
    <path
      d="M40 160 V70 A60 60 0 0 1 160 70 V160"
      fill="none"
      stroke={c.accent}
      strokeOpacity="0.5"
      strokeWidth="1.5"
    />
    <g
      transform="translate(100 88) scale(1.25)"
      stroke={c.accent}
      fill="none"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M0 -40 V40 M-18 40 H18 M-34 -28 H34" />
      <path d="M-34 -28 L-46 2 M-34 -28 L-22 2 M-48 2 Q-34 14 -20 2 Z" />
      <path d="M34 -28 L22 2 M34 -28 L46 2 M20 2 Q34 14 48 2 Z" />
    </g>
  </Svg>
);
const ArtRoller = ({ c }) => (
  <Svg bg={c.soft}>
    <rect x="0" y="0" width="120" height="160" fill={c.accent} opacity="0.9" />
    <path
      d="M120 0 Q112 40 122 80 Q112 120 120 160"
      fill={c.accent}
      opacity="0.9"
    />
    <rect x="96" y="40" width="80" height="34" rx="10" fill={c.ink} />
    <rect x="102" y="46" width="68" height="22" rx="6" fill={c.accent} />
    <path
      d="M176 57 H186 V92 H138 V112"
      stroke={c.ink}
      strokeWidth="6"
      fill="none"
      strokeLinejoin="round"
    />
    <rect x="130" y="110" width="16" height="44" rx="5" fill={c.ink} />
  </Svg>
);
const ArtAc = ({ c }) => (
  <Svg bg={c.soft}>
    <rect
      x="34"
      y="34"
      width="132"
      height="48"
      rx="12"
      fill="#fff"
      stroke={c.ink}
      strokeWidth="3"
    />
    <rect
      x="46"
      y="68"
      width="108"
      height="5"
      rx="2"
      fill={c.ink}
      opacity="0.3"
    />
    <circle cx="150" cy="48" r="4" fill={c.accent} />
    {[0, 1, 2].map((i) => (
      <path
        key={i}
        d={`M${66 + i * 34} 92 q-10 16 0 32 q10 16 0 30`}
        stroke={c.accent}
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
    ))}
  </Svg>
);
const ArtPlate = ({ c }) => (
  <Svg bg={c.accent}>
    <circle cx="100" cy="80" r="50" fill={c.bg} />
    <circle
      cx="100"
      cy="80"
      r="34"
      fill="none"
      stroke={c.accent}
      strokeOpacity="0.35"
      strokeWidth="2"
    />
    <path
      d="M40 36 V70 M34 36 V58 M46 36 V58 M34 58 Q40 66 46 58 M40 70 V128"
      stroke={c.bg}
      strokeWidth="4"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M160 36 Q172 60 160 80 V128"
      stroke={c.bg}
      strokeWidth="5"
      strokeLinecap="round"
      fill="none"
    />
    <path d="M88 76 q12 -18 24 0 q-12 14 -24 0" fill={c.accent} opacity="0.7" />
  </Svg>
);
const ArtWrench = ({ c }) => (
  <Svg bg={c.ink}>
    <path
      d="M30 120 h140 l-14 -30 h-40 l-14 -20 h-40 l-14 20 h-18 z"
      fill={c.accent}
    />
    <circle
      cx="66"
      cy="122"
      r="14"
      fill={c.ink}
      stroke="#fff"
      strokeWidth="4"
    />
    <circle
      cx="140"
      cy="122"
      r="14"
      fill={c.ink}
      stroke="#fff"
      strokeWidth="4"
    />
    <path
      d="M128 22 a18 18 0 1 0 14 30 l26 26 a6 6 0 0 0 8 -8 l-26 -26 a18 18 0 0 0 -22 -22 l10 10 -4 10 -10 4 z"
      fill="#fff"
    />
  </Svg>
);
const ArtNails = ({ c }) => (
  <Svg bg={c.soft}>
    {[
      [-24, c.accent],
      [-12, "#e8a9a0"],
      [0, "#8e3b46"],
      [12, "#f2c9bf"],
      [24, c.ink],
    ].map(([turn, col]) => (
      <g key={turn} transform={`rotate(${turn} 100 170)`}>
        <path d="M88 170 V64 Q88 40 100 40 Q112 40 112 64 V170 Z" fill={col} />
      </g>
    ))}
  </Svg>
);
const ArtDumbbell = ({ c }) => (
  <Svg bg={c.ink}>
    <rect x="58" y="74" width="84" height="12" rx="4" fill="#fff" />
    {[38, 50, 138, 150].map((x, i) => (
      <rect
        key={x}
        x={x}
        y={i % 3 === 0 ? 48 : 56}
        width="12"
        height={i % 3 === 0 ? 64 : 48}
        rx="4"
        fill={c.accent}
      />
    ))}
    <path d="M0 140 L200 110 V160 H0 Z" fill={c.accent} opacity="0.25" />
  </Svg>
);
const ArtDrop = ({ c }) => (
  <Svg bg={c.soft}>
    <path
      d="M0 100 H70 Q80 100 80 90 V60 H120 V90 Q120 100 130 100 H200"
      stroke={c.ink}
      strokeWidth="12"
      fill="none"
      strokeLinejoin="round"
    />
    <rect x="72" y="50" width="56" height="16" rx="4" fill={c.ink} />
    <path
      d="M100 104 Q116 126 116 136 A16 16 0 0 1 84 136 Q84 126 100 104 Z"
      fill={c.accent}
    />
  </Svg>
);
const ArtCup = ({ c }) => (
  <Svg bg={c.soft}>
    <path
      d="M60 64 H132 V100 A30 30 0 0 1 102 130 H90 A30 30 0 0 1 60 100 Z"
      fill={c.accent}
    />
    <path
      d="M132 74 H142 A14 14 0 0 1 142 102 H130"
      stroke={c.accent}
      strokeWidth="8"
      fill="none"
    />
    <rect x="48" y="132" width="98" height="8" rx="4" fill={c.ink} />
    {[78, 96, 114].map((x) => (
      <path
        key={x}
        d={`M${x} 52 q-8 -10 0 -20 q8 -10 0 -20`}
        stroke={c.ink}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        opacity="0.5"
      />
    ))}
  </Svg>
);

const ArtShop = ({ c }) => (
  <Svg bg={c.soft}>
    <rect
      x="42"
      y="70"
      width="116"
      height="74"
      rx="4"
      fill="#fff"
      stroke={c.ink}
      strokeWidth="4"
    />
    <path d="M34 42 H166 L174 74 H26 Z" fill={c.accent} />
    <path
      d="M62 42 L58 74 M100 42 V74 M138 42 L142 74"
      stroke="#fff"
      strokeWidth="5"
    />
    <rect
      x="56"
      y="88"
      width="46"
      height="34"
      rx="3"
      fill={c.accent}
      opacity="0.22"
    />
    <rect x="114" y="88" width="30" height="56" rx="3" fill={c.ink} />
    <circle cx="137" cy="117" r="3" fill="#fff" />
  </Svg>
);

export const TRADES = [
  {
    id: "elektro",
    label: "Električar",
    sample: "Elektro Mitić",
    city: "Niš",
    headline: "Struja, rešena kako treba.",
    cta: "Pozovite",
    services: [
      "Popravka kvarova",
      "Elektroinstalacije",
      "Rasveta",
      "Razvodne table",
    ],
    bg: "#fffaf0",
    ink: "#141414",
    accent: "#ffc53d",
    accentInk: "#141414",
    soft: "#fff1c9",
    display: "archivo",
    weight: 900,
    ui: "outfit",
    hero: "band",
    Art: ArtElectric,
  },
  {
    id: "zubar",
    label: "Stomatolog",
    sample: "Ordinacija Dr Ilić",
    city: "Beograd",
    headline: "Osmeh sa kojim se lepo živi.",
    cta: "Zakažite pregled",
    services: ["Pregled", "Beljenje zuba", "Implanti", "Dečja stomatologija"],
    bg: "#ffffff",
    ink: "#0f2a3d",
    accent: "#1aa596",
    accentInk: "#ffffff",
    soft: "#dff4f1",
    display: "fraunces",
    weight: 600,
    ui: "outfit",
    hero: "card",
    Art: ArtTooth,
  },
  {
    id: "frizer",
    label: "Frizerski salon",
    sample: "Salon Lana",
    city: "Novi Sad",
    headline: "Frizura po vašoj meri.",
    cta: "Zakažite termin",
    services: ["Šišanje", "Feniranje", "Farbanje", "Pramenovi"],
    bg: "#f6f0e7",
    ink: "#1b1714",
    accent: "#c0643c",
    accentInk: "#ffffff",
    soft: "#ecdfcd",
    display: "dm",
    weight: 400,
    ui: "outfit",
    hero: "split",
    Art: ArtScissors,
  },
  {
    id: "advokat",
    label: "Advokatska kancelarija",
    sample: "Advokat Marković",
    city: "Niš",
    headline: "Pravni savet, jasno objašnjen.",
    cta: "Zakažite razgovor",
    services: [
      "Porodično pravo",
      "Nasledno pravo",
      "Radno pravo",
      "Ugovori i nekretnine",
    ],
    bg: "#fbf9f5",
    ink: "#13203a",
    accent: "#b08d57",
    accentInk: "#ffffff",
    soft: "#f1ebe0",
    display: "fraunces",
    weight: 600,
    ui: "outfit",
    hero: "band",
    Art: ArtScales,
  },
  {
    id: "moler",
    label: "Molerski radovi",
    sample: "Moler Kostić",
    city: "Kragujevac",
    headline: "Zidovi kakve želite.",
    cta: "Zatražite procenu",
    services: ["Krečenje", "Gletovanje", "Dekorativne tehnike", "Fasade"],
    bg: "#ffffff",
    ink: "#1c1917",
    accent: "#f97316",
    accentInk: "#ffffff",
    soft: "#fff1e6",
    display: "space",
    weight: 700,
    ui: "outfit",
    hero: "card",
    Art: ArtRoller,
  },
  {
    id: "klima",
    label: "Klima servis",
    sample: "Frigo Klima",
    city: "Niš",
    headline: "Vazduh kakav vam prija.",
    cta: "Pozovite servis",
    services: [
      "Montaža klima",
      "Godišnji servis",
      "Čišćenje",
      "Prodaja uređaja",
    ],
    bg: "#f5fbff",
    ink: "#0c2340",
    accent: "#0ea5e9",
    accentInk: "#ffffff",
    soft: "#e0f3fd",
    display: "outfit",
    weight: 700,
    ui: "outfit",
    hero: "band",
    Art: ArtAc,
  },
  {
    id: "bistro",
    label: "Restoran",
    sample: "Bistro Lipa",
    city: "Subotica",
    headline: "Sto je spreman za vas.",
    cta: "Rezervišite sto",
    services: ["Meni", "Rezervacije", "Proslave", "Dostava"],
    bg: "#f4efe1",
    ink: "#26301a",
    accent: "#5c6b2e",
    accentInk: "#ffffff",
    soft: "#e7e0c8",
    display: "dm",
    weight: 400,
    ui: "outfit",
    hero: "split",
    Art: ArtPlate,
  },
  {
    id: "auto",
    label: "Auto servis",
    sample: "Auto servis Brzi",
    city: "Čačak",
    headline: "Vaš auto u dobrim rukama.",
    cta: "Zakažite servis",
    services: [
      "Mali i veliki servis",
      "Dijagnostika",
      "Gume i trap",
      "Auto klima",
    ],
    bg: "#f7f7f8",
    ink: "#1f2937",
    accent: "#dc2626",
    accentInk: "#ffffff",
    soft: "#e5e7eb",
    display: "archivo",
    weight: 800,
    ui: "outfit",
    hero: "band",
    Art: ArtWrench,
  },
  {
    id: "salon",
    label: "Salon lepote",
    sample: "Studio Mila",
    city: "Niš",
    headline: "Vreme samo za vas.",
    cta: "Zakažite termin",
    services: ["Manikir", "Trepavice", "Tretman lica", "Obrve"],
    bg: "#fcf8f5",
    ink: "#2b1d1a",
    accent: "#c4837d",
    accentInk: "#ffffff",
    soft: "#f6ece6",
    display: "dm",
    weight: 400,
    ui: "outfit",
    hero: "card",
    Art: ArtNails,
  },
  {
    id: "fit",
    label: "Teretana",
    sample: "Fit Zona",
    city: "Zrenjanin",
    headline: "Vaš trening počinje ovde.",
    cta: "Prijavite se",
    services: [
      "Članarine",
      "Personalni trening",
      "Grupni treninzi",
      "Plan ishrane",
    ],
    bg: "#111111",
    ink: "#111111",
    accent: "#ff4d2e",
    accentInk: "#ffffff",
    soft: "#1e1e1e",
    display: "archivo",
    weight: 900,
    ui: "outfit",
    hero: "band",
    Art: ArtDumbbell,
  },
  {
    id: "vodo",
    label: "Vodoinstalater",
    sample: "Vodo Pavlović",
    city: "Šabac",
    headline: "Voda tamo gde treba.",
    cta: "Pozovite",
    services: ["Popravke", "Odgušenje", "Kupatila", "Bojleri"],
    bg: "#f6f9ff",
    ink: "#0f1f45",
    accent: "#1d4ed8",
    accentInk: "#ffffff",
    soft: "#e3ebff",
    display: "space",
    weight: 700,
    ui: "outfit",
    hero: "split",
    Art: ArtDrop,
  },
  {
    id: "kafe",
    label: "Kafić",
    sample: "Kafe Ugao",
    city: "Niš",
    headline: "Vaše mesto za kafu.",
    cta: "Pogledajte meni",
    services: ["Kafa", "Doručak", "Kolači", "Terasa"],
    bg: "#fbf6f0",
    ink: "#3b2418",
    accent: "#8a5232",
    accentInk: "#ffffff",
    soft: "#f1e4d6",
    display: "fraunces",
    weight: 600,
    ui: "outfit",
    hero: "card",
    Art: ArtCup,
  },
  {
    id: "drugo",
    label: "Nešto drugo",
    sample: "Vaša firma",
    city: "Vaš grad",
    headline: "Dobro došli kod nas.",
    cta: "Kontaktirajte nas",
    services: ["Prva usluga", "Druga usluga", "Treća usluga", "Četvrta usluga"],
    bg: "#ffffff",
    ink: "#14142b",
    accent: "#2a29ff",
    accentInk: "#ffffff",
    soft: "#eeeeff",
    display: "outfit",
    weight: 700,
    ui: "outfit",
    hero: "card",
    Art: ArtShop,
  },
];

export const tradeById = (id) => TRADES.find((t) => t.id === id);

export const COLORS = [
  { id: "plava", name: "Plava", accent: "#2456e6", ink: "#0f1f45" },
  { id: "zelena", name: "Zelena", accent: "#1f7a4d", ink: "#12301f" },
  { id: "crvena", name: "Crvena", accent: "#cf2f2f", ink: "#2b1414" },
  { id: "narandzasta", name: "Narandžasta", accent: "#d9590c", ink: "#2c1a10" },
  { id: "ljubicasta", name: "Ljubičasta", accent: "#7a3fd1", ink: "#22133d" },
  { id: "crna", name: "Crna", accent: "#1d1d22", ink: "#111114" },
];

export const LAYOUTS = [
  { id: "band", name: "Slika do ivica" },
  { id: "card", name: "Slika u kartici" },
  { id: "split", name: "Prvo naslov" },
];
