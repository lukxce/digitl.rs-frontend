import { NextResponse } from "next/server";

/* The blog is off the site for now (Luka, 10 Nov 2026): the old posts were
   industry news and the site is to read as an agency's, page by service.
   Back on 13 Nov 2026 with the new posts written to the blog-writer rules.
   Their addresses answer 410 Gone, which tells search engines the pages were
   removed on purpose, so they drop out of the index faster than with a 404.
   The posts themselves are still in Sanity. To bring the blog back, set
   BLOG_LIVE to true and put Blog back on the homepage, in the nav and in the
   sitemap. */
export const BLOG_LIVE = true;

/* Addresses removed for good: the seven industry-news posts deleted from
   Sanity on 11 Nov 2026 (backup GitHub/digitl-blog-backup/articles-2026-11-11.json)
   and the Servis Klime Niš showcase taken off /projects on 18 Nov 2026.
   Google still shows some of them (Search Console, 26 Nov 2026), and a 410
   drops them faster than the 404 they answered until now. */
const REMOVED = new Set([
  "/journal/3-proverena-nacina-da-podignete-vrednost-korpe-pre-nego-sto-jurite-nove-kanale",
  "/journal/chat-gpt-oglasi-sada-nemaju-minimalni-budzet-evo-da-li-je-to-zaista-dobra-vest-za-tebe",
  "/journal/e-novac-raste-48-u-srbiji-da-li-vasa-prodavnica-prihvata-ovaj-nacin-placanja",
  "/journal/google-menja-automatsko-budzetiranje-17-avgusta-evo-sta-treba-proveriti-pre-tog-datuma",
  "/journal/meta-menja-definiciju-klika-zasto-ce-vase-konverzije-pasti-ovog-meseca-a-zapravo-nisu",
  "/journal/srpska-e-trgovina-obara-rekorde-sta-958-miliona-evra-u-q1-2026-znaci-za-vasu-prodavnicu",
  "/journal/sta-cracker-barrelova-rebrend-katastrofa-uci-male-biznise",
  "/projects/servis-klime-nis",
]);

const GONE = `<!doctype html><html lang="sr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>Stranica je uklonjena · Digitl</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;font-family:system-ui,sans-serif;color:#0b0b16;background:#fff}
main{max-width:30em;padding:24px;text-align:center}h1{font-size:28px;letter-spacing:-.03em;margin:0 0 12px}
p{color:#575764;line-height:1.55;margin:0 0 22px}a{display:inline-block;padding:12px 20px;border-radius:999px;background:#2a29ff;color:#fff;text-decoration:none;font-weight:700}</style>
</head><body><main><h1>Ova stranica je uklonjena.</h1>
<p>Ova stranica više nije na sajtu. Šta radimo i kako možemo da pomognemo, pogledajte na stranici usluga.</p>
<a href="/usluge">Pogledajte usluge</a></main></body></html>`;

export function proxy(request) {
  const removed = REMOVED.has(request.nextUrl.pathname.replace(/\/$/, ""));
  if (BLOG_LIVE && !removed) return NextResponse.next();
  return new NextResponse(GONE, {
    status: 410,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "x-robots-tag": "noindex",
    },
  });
}

export const config = {
  matcher: [
    "/journal",
    "/journal/:path*",
    "/v2-journal",
    "/v2-journal/:path*",
    "/projects/servis-klime-nis",
  ],
};
