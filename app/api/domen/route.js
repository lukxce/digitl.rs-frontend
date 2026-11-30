import net from "node:net";
import { cleanDomain, isRs } from "../../_predlog/domain.js";

export const runtime = "nodejs";

/* Is a .rs name free? Asks the public registry (RNIDS whois) and returns only
   yes, no or unknown: nothing about the owner leaves this route. Any doubt is
   "unknown", so the page never calls a taken name free. */
const HOST = "whois.rnids.rs";

function ask(domain) {
  return new Promise((resolve) => {
    let out = "";
    let done = false;
    const end = (value) => {
      if (done) return;
      done = true;
      socket.destroy();
      resolve(value);
    };
    const socket = net.connect({ host: HOST, port: 43 }, () =>
      socket.write(`${domain}\r\n`),
    );
    socket.setTimeout(4000, () => end(null));
    socket.on("data", (chunk) => {
      out += chunk.toString("utf8");
      if (out.length > 20000) end(out);
    });
    socket.on("end", () => end(out));
    socket.on("error", () => end(null));
  });
}

export async function GET(request) {
  const domain = cleanDomain(new URL(request.url).searchParams.get("d") ?? "");
  if (!isRs(domain))
    return Response.json({ error: "Only .rs names." }, { status: 400 });
  const text = await ask(domain);
  let state = "unknown";
  if (text && /Domain is not registered/i.test(text)) state = "free";
  else if (text && /^Domain name:/im.test(text)) state = "taken";
  return Response.json(
    { domain, state },
    {
      headers: {
        "Cache-Control":
          state === "unknown" ? "no-store" : "public, max-age=60, s-maxage=600",
      },
    },
  );
}
