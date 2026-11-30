import { Calendar, Layers, Message, Phone, Pin, Tag } from "../_home/icons";

/* The answers on offer in the form on /predlog. The ads speak to every firm,
   so the kinds of business are broad and the exact work is typed in. */
export const WORK = [
  "Majstorski poslovi",
  "Lepota i nega",
  "Restoran ili kafić",
  "Zdravlje",
  "Automobili",
  "Smeštaj",
  "Prodaja",
  "Nešto drugo",
];

export const GOALS = [
  ["Da pozove", Phone],
  ["Da pošalje poruku", Message],
  ["Da traži termin", Calendar],
  ["Da vidi radove", Layers],
  ["Da vidi cene", Tag],
  ["Da nas nađe na mapi", Pin],
];

export const ONLINE = ["Još ništa", "Imam domen", "Imam sajt"];

/* `short` names the answer in the summary. A step without `need` can be
   skipped: we ask for what we need to make the proposal, and no more. */
export const STEPS = [
  { id: "firma", short: "Firma", q: "Kako se zove vaša firma?", need: true },
  { id: "posao", short: "Posao", q: "Čime se bavite?", need: true },
  {
    id: "cilj",
    short: "Posetilac treba",
    q: "Šta posetilac treba da uradi?",
    hint: "Izaberite sve što vam je važno.",
  },
  {
    id: "stil",
    short: "Stil",
    q: "Koji sajtovi vam se sviđaju?",
    hint: "Ovo su naši projekti. Vaš predlog pravimo posebno, a ovo nam pokazuje šta volite.",
  },
  {
    id: "net",
    short: "Na internetu",
    q: "Šta već imate na internetu?",
  },
  {
    id: "kontakt",
    short: "Kontakt",
    q: "Gde da pošaljemo predlog?",
    hint: "Telefon ili mejl, dovoljno je jedno.",
    need: true,
  },
];
