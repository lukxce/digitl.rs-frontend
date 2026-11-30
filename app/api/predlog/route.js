import { createMessage } from "../../../lib/cms.js";
import { notifyLead } from "../../../lib/leadNotify.js";

/* A request for a free proposal, from /predlog. A phone number or an email is
   enough: many small firms would rather be called. Saved and mailed the same
   way as every other enquiry (see /api/messages). */

const LINES = [
  ["firma", "Firma", 120],
  ["delatnost", "Delatnost", 60],
  ["mesto", "Mesto", 80],
  ["usluge", "Usluge", 300],
  ["ciljevi", "Posetilac treba", 200],
  ["stil", "Sviđaju im se", 200],
  ["boje", "Boje", 120],
  ["uzor", "Sajt koji im se sviđa", 200],
  ["internet", "Već imaju", 40],
  ["domen", "Domen", 120],
  ["profil", "Profil na mrežama", 200],
  ["ime", "Ime", 100],
  ["telefon", "Telefon", 40],
  ["napomena", "Napomena", 1500],
  ["izvor", "Izvor", 300],
];

const clean = (value, max) =>
  typeof value === "string"
    ? value
        .replace(/[\r\n\t]+/g, " ")
        .trim()
        .slice(0, max)
    : "";

export async function POST(request) {
  let data;
  try {
    data = (await request.json())?.data;
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }
  if (!data || typeof data !== "object")
    return Response.json({ error: "Missing data." }, { status: 400 });

  // Honeypot: humans never fill it. Pretend success so bots move on.
  if (typeof data.website === "string" && data.website.trim())
    return Response.json({ ok: true }, { status: 201 });

  const rawEmail = clean(data.email, 254);
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail) ? rawEmail : null;
  const digits = clean(data.telefon, 40).replace(/\D/g, "");
  const phoneOk = digits.length >= 8 && digits.length <= 15;

  if (!clean(data.firma, 120))
    return Response.json(
      { error: "A firm name is required." },
      { status: 400 },
    );
  if ((rawEmail && !email) || (digits && !phoneOk) || (!email && !phoneOk))
    return Response.json(
      { error: "A valid phone number or email is required." },
      { status: 400 },
    );

  const text = [
    "Zahtev za predlog celog sajta (rok: 2 radna dana)",
    ...LINES.map(([key, label, max]) => {
      const value = clean(data[key], max);
      return value ? `${label}: ${value}` : null;
    }),
  ]
    .filter(Boolean)
    .join("\n");

  const [saved, mailed] = await Promise.allSettled([
    createMessage({ email: email ?? undefined, text, page: "/predlog" }),
    notifyLead({ email, text, page: "/predlog" }),
  ]);
  if (saved.status === "rejected")
    console.error("[predlog] save failed:", saved.reason);
  if (mailed.status === "rejected")
    console.error("[predlog] email failed:", mailed.reason);
  const ok =
    saved.status === "fulfilled" ||
    (mailed.status === "fulfilled" && mailed.value?.sent);
  if (!ok)
    return Response.json(
      { error: "Unable to receive the request." },
      { status: 502 },
    );
  return Response.json({ ok: true }, { status: 201 });
}
