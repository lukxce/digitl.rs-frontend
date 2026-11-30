import { getClients } from "../_home/data";
import { sans } from "../_home/font";
import { OFFER } from "../_predlog/offer";
import Predlog from "../_predlog/Predlog";

export const revalidate = 3600;

/* Where the 199 € ads land. Out of the index and the sitemap, so it does not
   compete with /usluge/izrada-sajta. */
export const metadata = {
  title: "Prvo vidite svoj sajt",
  description: `Popunite kratku formu i za ${OFFER.days} besplatno dobijate ceo predlog sajta za svoju firmu. Ne svidi vam se? Ne plaćate ništa. Izrada sajta je ${OFFER.price}.`,
  alternates: { canonical: "/predlog" },
  robots: { index: false, follow: true },
};

// sites we built, at the foot of the page
const SHOW = ["moler-nis", "elektromil"];
// four different looks to choose from in the form; shops are a separate offer
const STYLES = ["four-elements", "moler-nis", "praxis-centar", "elektromil"];

export default async function PredlogPage() {
  const clients = await getClients();
  const pick = (slugs, width) =>
    slugs
      .map((slug) => clients.find((c) => c.slug === slug))
      .filter(Boolean)
      .map(({ slug, href, name, category, cover }) => ({
        slug,
        href,
        name,
        category,
        cover: cover.replace("w=1600", `w=${width}`),
      }));
  return (
    <Predlog
      projects={pick(SHOW, 1200)}
      styles={pick(STYLES, 640)}
      fonts={sans.variable}
    />
  );
}
