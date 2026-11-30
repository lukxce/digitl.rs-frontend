import { getClients } from "../_home/data";
import { sans } from "../_home/font";
import { previewFonts } from "../_predlog/fonts";
import { OFFER } from "../_predlog/offer";
import Predlog from "../_predlog/Predlog";

export const revalidate = 3600;

/* Where the 199 € ads land. Out of the index and the sitemap, so it does not
   compete with /usluge/izrada-sajta. */
export const metadata = {
  title: "Prvo vidite svoj sajt",
  description: `Upišite ime firme i pogledajte kako bi izgledao njen sajt. Besplatan predlog šaljemo za ${OFFER.days}. Ne svidi vam se? Ne plaćate ništa. Izrada sajta je ${OFFER.price}.`,
  alternates: { canonical: "/predlog" },
  robots: { index: false, follow: true },
};

// tradesmen's sites, the people this page is for
const SHOW = ["moler-nis", "elektromil"];

export default async function PredlogPage() {
  const clients = await getClients();
  const projects = SHOW.map((slug) => clients.find((c) => c.slug === slug))
    .filter(Boolean)
    .map(({ slug, href, name, category, cover }) => ({
      slug,
      href,
      name,
      category,
      cover: cover.replace("w=1600", "w=1200"),
    }));
  return (
    <Predlog projects={projects} fonts={`${sans.variable} ${previewFonts}`} />
  );
}
