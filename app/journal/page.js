import { tryGetArticlesForHome } from "../../lib/cms.js";
import { countCategories } from "../_blog/categories";
import Listing from "../_blog/Listing";
import { toCard } from "../_blog/util";
import { sans } from "../_home/font";
import Shell from "../_home/Shell";

export const revalidate = 60;

export const metadata = {
  title: "Blog o marketingu za firme: cene, oglasi i SEO",
  description:
    "Koliko koštaju sajt, SEO i oglasi i kako da ih proverite pre nego što platite. Praktični tekstovi o marketingu za firme u Srbiji.",
  alternates: { canonical: "/journal" },
};

export default async function JournalPage() {
  const articles = (await tryGetArticlesForHome(100)).map(toCard);
  return (
    <Shell fonts={sans.variable}>
      <Listing articles={articles} categories={countCategories(articles)} />
    </Shell>
  );
}
