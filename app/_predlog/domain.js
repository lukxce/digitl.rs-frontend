/* Firm name → a .rs name to suggest. Shared by the page and the checks. */
const CYR = {
  а: "a",
  б: "b",
  в: "v",
  г: "g",
  д: "d",
  ђ: "dj",
  е: "e",
  ж: "z",
  з: "z",
  и: "i",
  ј: "j",
  к: "k",
  л: "l",
  љ: "lj",
  м: "m",
  н: "n",
  њ: "nj",
  о: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  ћ: "c",
  у: "u",
  ф: "f",
  х: "h",
  ц: "c",
  ч: "c",
  џ: "dz",
  ш: "s",
};

export function slugify(name) {
  return String(name)
    .toLowerCase()
    .replace(/[Ѐ-ӿ]/g, (ch) => CYR[ch] ?? "")
    .replaceAll("đ", "dj")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\b(d\.?o\.?o|s\.?z\.?r|pr)\b\.?/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40)
    .replace(/-+$/, "");
}

export const suggest = (name) => {
  const s = slugify(name);
  return s.length >= 2 ? `${s}.rs` : "";
};

/** "https://www.Firma.rs/kontakt" → "firma.rs" */
export function cleanDomain(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/[/?#].*$/, "")
    .slice(0, 80);
}

/* a name directly under .rs, the only kind the registry check answers for */
export const isRs = (d) => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])\.rs$/.test(d);
