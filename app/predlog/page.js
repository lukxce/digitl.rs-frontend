import { getClients } from "../_home/data";
import { sans } from "../_home/font";
import { previewFonts } from "../_predlog/fonts";
import { OFFER } from "../_predlog/offer";
import Predlog from "../_predlog/Predlog";

export const revalidate = 3600;

/* Where the 199 € ads land. Out of the index and the sitemap, so it does not
   compete with /usluge/izrada-sajta. */
export const metadata = {
  title: "Kako bi izgledao vaš sajt?",
  description: `Upišite ime firme i pogledajte kako bi izgledao njen sajt. Besplatan predlog šaljemo za ${OFFER.days}. Izrada sajta ${OFFER.price}.`,
  alternates: { canonical: "/predlog" },
  robots: { index: false, follow: true },
};

// sites of service firms, the closest to who this page is for
const SHOW = ["moler-nis", "elektromil", "praxis-centar"];

export default async function PredlogPage() {
  const clients = await getClients();
  const work = SHOW.map((slug) => clients.find((c) => c.slug === slug))
    .filter(Boolean)
    .map(({ slug, href, name, category, cover }) => ({
      slug,
      href,
      name,
      category,
      cover: cover.replace("w=1600", "w=900"),
    }));
  return <Predlog work={work} fonts={`${sans.variable} ${previewFonts}`} />;
}
