"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import b from "../_home/base.module.css";
import { CONTACT } from "../_home/content";
import { ArrowRight, ArrowUpRight, Check, Phone } from "../_home/icons";
import Blind from "./Blind";
import { cleanDomain, isRs, suggest } from "./domain";
import { Keys, Sign } from "./Objects";
import { OFFER } from "./offer";
import p from "./predlog.module.css";
import Site from "./Site";
import { COLORS, LAYOUTS, TRADES, tradeById } from "./trades";

/* The landing page of the 199 € ads, which all end on "Prvo vidite svoj sajt"
   and this same bar: a firm's name goes in and its site rolls down from under
   it, in a design we really built. The preview is automatic and says so; the
   form asks for the real proposal. */

const DEMO = ["elektro", "moler", "klima"];

const FAQ = [
  {
    q: `Šta ulazi u ${OFFER.price}?`,
    a: "Izrada sajta koji predstavlja vašu firmu. Domen i hosting se plaćaju posebno. Za online prodavnicu, kalkulatore i veze sa drugim programima šaljemo zasebnu ponudu.",
  },
  {
    q: "Da li se predlog plaća?",
    a: `Ne. Predlog početne strane je besplatan i šaljemo ga za ${OFFER.days}. Ako vam se ne svidi, ne plaćate ništa.`,
  },
  {
    q: "Da li će sajt izgledati kao prikaz na ovoj strani?",
    a: "Prikaz koristi dizajn sajtova koje smo napravili i sam ubacuje vaše podatke. Tekst i slike su primer. Predlog koji vam šaljemo pravimo za vašu firmu i njene usluge.",
  },
  {
    q: "Na koga glasi domen?",
    a: "Na vašu firmu. Uz sajt dobijate i sve pristupe, pa drugi programer može da nastavi tamo gde smo stali. Ko vodi hosting, dogovaramo u ponudi.",
  },
  {
    q: "Šta ako već imam sajt?",
    a: "Upišite njegov domen i označite da je vaš. Kad postavimo novi sajt, stare adrese preusmeravamo na nove, da ne izgubite posete koje već stižu iz pretrage.",
  },
];

function Mark() {
  return (
    <svg viewBox="73 0 366 512" className={p.mark} aria-hidden="true">
      <circle
        cx="255.8"
        cy="182.8"
        r="149"
        fill="none"
        stroke="currentColor"
        strokeWidth="67.6"
      />
      <path
        d="M439 5.3 A93.2 93.2 0 0 0 370.8 95.1 L370.8 182.8 L439 182.8 Z"
        fill="currentColor"
      />
      <path
        d="M113.5 444 L398.1 444 A182.5 182.5 0 0 1 113.5 444 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Asks the registry about a .rs name, a moment after typing stops. */
function useDomainCheck(domain, on) {
  const [result, setResult] = useState({ domain: "", state: "" });
  useEffect(() => {
    if (!on || !isRs(domain)) return;
    const ctrl = new AbortController();
    const id = setTimeout(async () => {
      try {
        const res = await fetch(`/api/domen?d=${encodeURIComponent(domain)}`, {
          signal: ctrl.signal,
        });
        const json = res.ok ? await res.json() : null;
        setResult({ domain, state: json?.state ?? "unknown" });
      } catch {
        if (!ctrl.signal.aborted) setResult({ domain, state: "unknown" });
      }
    }, 700);
    return () => {
      clearTimeout(id);
      ctrl.abort();
    };
  }, [domain, on]);
  if (!on || !domain) return "";
  if (!isRs(domain)) return "other";
  return result.domain === domain ? result.state : "checking";
}

const DOMAIN_NOTE = {
  checking: "Proveravamo da li je slobodan…",
  free: "Ovaj domen je trenutno slobodan.",
  taken: "Ovaj domen je zauzet. Ako je vaš, označite to ispod.",
  unknown: "Registar sada ne odgovara, pa ćemo domen proveriti mi.",
  other: "Uživo proveravamo samo .rs domene. Ovaj ćemo proveriti mi.",
};

export default function Predlog({ projects, fonts }) {
  // the site being shown
  const [name, setName] = useState("");
  const [tradeId, setTradeId] = useState("");
  const [trade2, setTrade2] = useState(""); // their own trade, when it is not on the list
  const [city, setCity] = useState("");
  const [services, setServices] = useState("");
  const [colour, setColour] = useState("");
  const [layout, setLayout] = useState("");
  // the request
  const [typedDomain, setTypedDomain] = useState(null);
  const [owned, setOwned] = useState(false);
  const [person, setPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState({ field: "", text: "" });
  const [source, setSource] = useState("");
  // the samples play until the visitor touches anything
  const [demo, setDemo] = useState(0);
  const [mine, setMine] = useState(false);
  const [shown, setShown] = useState(0);
  const [past, setPast] = useState(false);

  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const emailRef = useRef(null);
  const stageRef = useRef(null);
  const formRef = useRef(null);
  const doneRef = useRef(null);

  // an ad can open the page on a trade or a name: /predlog?d=frizer&firma=…
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const d = q.get("d");
    const firm = q.get("firma");
    if (d && tradeById(d)) {
      setTradeId(d);
      setMine(true);
    }
    if (firm) {
      setName(firm.slice(0, 60));
      setMine(true);
    }
    setSource(
      ["utm_source", "utm_medium", "utm_campaign", "utm_content"]
        .map((k) => (q.get(k) ? `${k.slice(4)}: ${q.get(k)}` : null))
        .filter(Boolean)
        .join(", ")
        .slice(0, 300),
    );
  }, []);

  useEffect(() => {
    if (mine || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const id = setInterval(() => setDemo((n) => (n + 1) % DEMO.length), 3800);
    return () => clearInterval(id);
  }, [mine]);

  // phones: a way back to the form once it has scrolled away
  useEffect(() => {
    const io = new IntersectionObserver(([e]) =>
      setPast(!e.isIntersecting && e.boundingClientRect.top < 0),
    );
    io.observe(stageRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (status === "done") doneRef.current?.focus();
  }, [status]);

  const sample = tradeById(DEMO[demo]);
  const trade = mine ? (tradeById(tradeId) ?? tradeById("drugo")) : sample;
  const firm = name.trim();
  const list = useMemo(
    () =>
      services
        .split(/[,;\n]/)
        .map((x) => x.trim())
        .filter(Boolean),
    [services],
  );
  const hero = trade.hero ? layout || trade.layout : "call";
  const domain =
    typedDomain === null ? suggest(firm) : cleanDomain(typedDomain);
  const check = useDomainCheck(domain, mine && !owned);

  const site = mine
    ? {
        name: firm || "Vaša firma",
        city: city.trim(),
        services: list,
        phone: phone.trim(),
        work: trade2.trim(),
        domain: domain || "vasa-firma.rs",
      }
    : {
        name: sample.sample,
        city: sample.city,
        services: [],
        phone: "",
        work: "",
        domain: suggest(sample.sample),
      };
  const roll = mine ? `mine-${trade.id}-${hero}-${shown}` : `demo-${demo}`;

  const touch = (set) => (value) => {
    setMine(true);
    set(value);
    // an answer clears the complaint about the missing one
    if (error.text) setError({ field: "", text: "" });
  };

  function toBar() {
    nameRef.current?.focus({ preventScroll: true });
    const top =
      nameRef.current.getBoundingClientRect().top + window.scrollY - 120;
    window.scrollTo({ top, behavior: "smooth" });
  }

  function show(e) {
    e.preventDefault();
    if (!firm) {
      nameRef.current?.focus();
      return;
    }
    setMine(true);
    setShown((n) => n + 1);
    nameRef.current?.blur(); // the phone keyboard would cover the site
  }

  function fail(field, text, ref) {
    setError({ field, text });
    ref.current?.focus();
  }

  async function submit(e) {
    e.preventDefault();
    const mail = email.trim();
    const digits = phone.replace(/\D/g, "");
    if (!firm) return fail("firma", "Upišite ime firme.", nameRef);
    if (!digits && !mail)
      return fail(
        "telefon",
        "Upišite telefon ili mejl, da imamo gde da pošaljemo predlog.",
        phoneRef,
      );
    if (digits && (digits.length < 8 || digits.length > 15))
      return fail("telefon", "Proverite broj telefona.", phoneRef);
    if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail))
      return fail("email", "Proverite mejl adresu.", emailRef);
    setError({ field: "", text: "" });
    setStatus("sending");
    const domainState = owned
      ? " (njihov domen)"
      : { free: " (slobodan)", taken: " (zauzet)" }[check] || "";
    try {
      const res = await fetch("/api/predlog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: {
            firma: firm,
            delatnost:
              (tradeId === "drugo" && trade2.trim()) ||
              (tradeById(tradeId)?.label ?? ""),
            mesto: city,
            usluge: list.join(", "),
            domen: domain ? `${domain}${domainState}` : "",
            izgled: [
              `boja: ${COLORS.find((x) => x.id === colour)?.name ?? "po delatnosti"}`,
              `prvi ekran: ${LAYOUTS.find((x) => x.id === hero)?.name}`,
            ].join(", "),
            ime: person,
            telefon: phone,
            email: mail,
            napomena: note,
            izvor: source,
            website,
          },
        }),
      });
      if (!res.ok) throw new Error("send");
      setStatus("done");
      // for the Meta pixel and Tag Manager, when they are on the site
      window.fbq?.("track", "Lead");
      window.dataLayer?.push({ event: "predlog_poslat" });
    } catch {
      setStatus("idle");
      setError({
        field: "form",
        text: `Zahtev nije poslat. Pokušajte ponovo, ili pozovite ${CONTACT.phone}.`,
      });
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className={`${b.root} ${p.root} ${fonts}`} data-own-chrome>
        <div className={p.hero}>
          <header className={p.header}>
            <Link href="/" className={p.home} aria-label="Digitl, početna">
              <Mark />
              digitl
            </Link>
            <a href={`tel:${CONTACT.tel}`} className={p.call}>
              <Phone size={16} />
              <span>{CONTACT.phone}</span>
            </a>
          </header>

          <main>
            <div className={p.intro}>
              <h1>
                Prvo vidite <span>svoj sajt.</span>
              </h1>
              <p>
                Upišite ime firme i pogledajte. Za {OFFER.days} šaljemo
                besplatan predlog. Ne svidi vam se? Ne plaćate ništa.{" "}
                <b>Izrada sajta je {OFFER.price}.</b>
              </p>
            </div>

            <form className={p.bar} onSubmit={show} noValidate>
              <label htmlFor="firma" className={b.srOnly}>
                Ime vaše firme
              </label>
              <input
                id="firma"
                ref={nameRef}
                type="text"
                autoComplete="organization"
                enterKeyHint="go"
                placeholder="Ime vaše firme"
                maxLength={60}
                value={name}
                aria-invalid={error.field === "firma" || undefined}
                aria-describedby={
                  error.field === "firma" ? "greska" : undefined
                }
                onChange={(e) => touch(setName)(e.target.value)}
              />
              <button type="submit" aria-label="Prikažite sajt">
                <span>Prikažite sajt</span>
                <ArrowRight size={22} />
              </button>
            </form>

            <div className={p.stage} ref={stageRef}>
              <div className={p.view}>
                <Blind roll={roll} domain={site.domain} peek={!mine}>
                  <Site
                    trade={trade}
                    layout={hero}
                    colour={
                      mine ? COLORS.find((x) => x.id === colour) : undefined
                    }
                    name={site.name}
                    city={site.city}
                    work={site.work}
                    services={site.services}
                    phone={site.phone}
                  />
                </Blind>
                <p className={p.auto}>
                  {mine
                    ? "Automatski prikaz. Dizajn je naš, a tekst i slike su primer."
                    : "Dizajn je sa sajta koji smo napravili. Firma je izmišljena."}
                </p>
              </div>

              <section className={p.look} aria-labelledby="podesite">
                <h2 id="podesite">Podesite prikaz</h2>
                <fieldset>
                  <legend>Čime se bavite</legend>
                  <div className={p.trades}>
                    {TRADES.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        aria-pressed={mine && tradeId === t.id}
                        onClick={() => {
                          touch(setTradeId)(t.id);
                          setLayout("");
                        }}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                  {tradeId === "drugo"
                    ? <input
                        type="text"
                        className={p.other}
                        aria-label="Vaša delatnost"
                        placeholder="Upišite, na primer Stolar"
                        maxLength={40}
                        value={trade2}
                        onChange={(e) => touch(setTrade2)(e.target.value)}
                      />
                    : null}
                </fieldset>
                <div className={p.pair}>
                  <label>
                    <span>Mesto</span>
                    <input
                      type="text"
                      autoComplete="address-level2"
                      placeholder="Niš"
                      maxLength={40}
                      value={city}
                      onChange={(e) => touch(setCity)(e.target.value)}
                    />
                  </label>
                  <label>
                    <span>Usluge, sa zarezom</span>
                    <input
                      type="text"
                      placeholder="Krečenje, fasade"
                      maxLength={200}
                      value={services}
                      onChange={(e) => touch(setServices)(e.target.value)}
                    />
                  </label>
                </div>
                <fieldset>
                  <legend>Boja</legend>
                  <div className={p.colours}>
                    <button
                      type="button"
                      className={p.own}
                      aria-pressed={colour === ""}
                      aria-label="Boja po delatnosti"
                      title="Po delatnosti"
                      style={{ "--c": trade.accent, "--c2": trade.ink }}
                      onClick={() => touch(setColour)("")}
                    />
                    {COLORS.map((x) => (
                      <button
                        key={x.id}
                        type="button"
                        aria-pressed={colour === x.id}
                        aria-label={x.name}
                        title={x.name}
                        style={{ "--c": x.accent }}
                        onClick={() => touch(setColour)(x.id)}
                      />
                    ))}
                  </div>
                </fieldset>
                {trade.hero
                  ? <fieldset>
                      <legend>Prvi ekran</legend>
                      <div className={p.layouts}>
                        {LAYOUTS.map((x) => (
                          <button
                            key={x.id}
                            type="button"
                            aria-pressed={hero === x.id}
                            onClick={() => touch(setLayout)(x.id)}
                          >
                            {x.name}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                  : null}
              </section>

              <section
                className={p.ask}
                aria-labelledby="zatrazite"
                ref={formRef}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {status === "done"
                    ? <motion.div
                        key="done"
                        className={p.done}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                      >
                        <span className={p.doneMark}>
                          <Check size={28} strokeWidth={3} />
                        </span>
                        <h2 id="zatrazite" tabIndex={-1} ref={doneRef}>
                          Zahtev je stigao
                        </h2>
                        <p>
                          Predlog početne strane za firmu <b>{firm}</b> šaljemo
                          za {OFFER.days}. Javljamo se na{" "}
                          <b>{email.trim() || phone.trim()}</b>.
                        </p>
                        <Link href="/projects" className={p.doneLink}>
                          Pogledajte naše projekte <ArrowRight size={16} />
                        </Link>
                      </motion.div>
                    : <motion.form
                        key="form"
                        onSubmit={submit}
                        exit={{ opacity: 0 }}
                        noValidate
                      >
                        <h2 id="zatrazite">Zatražite pravi predlog</h2>
                        <label>
                          <span>{owned ? "Vaš domen" : "Željeni domen"}</span>
                          <input
                            type="text"
                            inputMode="url"
                            autoCapitalize="none"
                            autoCorrect="off"
                            spellCheck={false}
                            placeholder="vasa-firma.rs"
                            maxLength={80}
                            value={typedDomain ?? domain}
                            aria-describedby="domen-stanje"
                            onChange={(e) =>
                              touch(setTypedDomain)(e.target.value)
                            }
                          />
                        </label>
                        <p
                          id="domen-stanje"
                          className={p.domainNote}
                          data-state={check || undefined}
                          aria-live="polite"
                        >
                          {owned
                            ? "Novi sajt postavljamo na ovaj domen."
                            : DOMAIN_NOTE[check] ||
                              "Predlažemo ga po imenu firme, a možete ga promeniti."}
                        </p>
                        <label className={p.tick}>
                          <input
                            type="checkbox"
                            checked={owned}
                            onChange={(e) => touch(setOwned)(e.target.checked)}
                          />
                          <span>Već imam ovaj domen</span>
                        </label>
                        <label>
                          <span>Vaše ime</span>
                          <input
                            type="text"
                            autoComplete="name"
                            maxLength={100}
                            value={person}
                            onChange={(e) => setPerson(e.target.value)}
                          />
                        </label>
                        <fieldset className={p.reach}>
                          <legend>Telefon ili mejl, dovoljno je jedno</legend>
                          <input
                            ref={phoneRef}
                            type="tel"
                            autoComplete="tel"
                            aria-label="Telefon"
                            placeholder="Telefon"
                            maxLength={40}
                            value={phone}
                            aria-invalid={
                              error.field === "telefon" || undefined
                            }
                            aria-describedby={
                              error.field === "telefon" ? "greska" : undefined
                            }
                            onChange={(e) => touch(setPhone)(e.target.value)}
                          />
                          <input
                            ref={emailRef}
                            type="email"
                            autoComplete="email"
                            aria-label="Mejl"
                            placeholder="Mejl"
                            maxLength={254}
                            value={email}
                            aria-invalid={error.field === "email" || undefined}
                            aria-describedby={
                              error.field === "email" ? "greska" : undefined
                            }
                            onChange={(e) => touch(setEmail)(e.target.value)}
                          />
                        </fieldset>
                        <label>
                          <span>Napomena, ako želite</span>
                          <textarea
                            rows={2}
                            maxLength={1500}
                            placeholder="Šta sajt treba da ima?"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                          />
                        </label>
                        <input
                          type="text"
                          name="website"
                          tabIndex={-1}
                          autoComplete="off"
                          aria-hidden="true"
                          className={p.trap}
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                        />
                        <p id="greska" className={p.error} role="alert">
                          {error.text}
                        </p>
                        <button
                          type="submit"
                          className={p.send}
                          disabled={status === "sending"}
                        >
                          {status === "sending"
                            ? "Šaljemo…"
                            : "Pošaljite zahtev"}
                          <ArrowRight size={20} />
                        </button>
                        <p className={p.micro}>
                          Ne svidi vam se predlog? Ne plaćate ništa. Izrada
                          sajta je {OFFER.price}. {OFFER.note} Podatke koristimo
                          samo da vam pošaljemo predlog i javimo se.
                        </p>
                      </motion.form>}
                </AnimatePresence>
              </section>
            </div>
          </main>
        </div>

        <section className={p.steps}>
          <h2>Ne svidi vam se? Ne plaćate ništa.</h2>
          <ol>
            <li>
              <span className={p.s1} aria-hidden="true">
                <i>{firm || "Ime firme"}</i>
                <b />
              </span>
              <h3>Pošaljete zahtev</h3>
              <p>
                Uz ime firme stižu nam i delatnost, boja i izgled koje ste
                izabrali.
              </p>
            </li>
            <li>
              <span className={p.s2} aria-hidden="true">
                <b>2</b>
                <i>radna dana</i>
              </span>
              <h3>Stiže predlog</h3>
              <p>
                Pravimo predlog početne strane za vašu firmu i šaljemo vam ga
                besplatno.
              </p>
            </li>
            <li>
              <span className={p.s3} aria-hidden="true">
                <b>
                  Radimo <em>{OFFER.price}</em>
                </b>
                <i>
                  Ne, hvala <em>0 €</em>
                </i>
              </span>
              <h3>Odlučujete</h3>
              <p>
                Ako vam se predlog sviđa, dogovaramo izradu. Ako ne, tu je kraj.
              </p>
            </li>
          </ol>
        </section>

        <section className={p.priceWrap}>
          <div className={p.price}>
            <div>
              <h2>Izrada sajta</h2>
              <p className={p.sum}>{OFFER.price}</p>
              <dl>
                <div>
                  <dt>U ceni</dt>
                  <dd>Izrada sajta koji predstavlja firmu</dd>
                </div>
                <div>
                  <dt>Posebno</dt>
                  <dd>
                    Domen i hosting. Za online prodavnicu, kalkulatore i veze sa
                    drugim programima šaljemo zasebnu ponudu.
                  </dd>
                </div>
              </dl>
            </div>
            <div className={p.yours}>
              <Keys />
              <h3>Ključevi ostaju kod vas.</h3>
              <p>
                Domen glasi na vašu firmu, sajt je vaš, a uz njega dobijate sve
                pristupe.
              </p>
            </div>
          </div>
        </section>

        {projects.length
          ? <section className={p.work}>
              <h2>Sajtovi koje smo napravili za majstore</h2>
              <ul>
                {projects.map((w) => (
                  <li key={w.slug}>
                    <Link href={w.href}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={w.cover}
                        alt={`Sajt za firmu ${w.name}`}
                        width={1600}
                        height={900}
                        loading="lazy"
                      />
                      <span>
                        <b>{w.name}</b>
                        <em>{w.category}</em>
                      </span>
                      <ArrowUpRight size={20} />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          : null}

        <section className={p.faq}>
          <h2>Pre nego što pošaljete</h2>
          <div>
            {FAQ.map((x, i) => (
              <details key={x.q} open={i === 0}>
                <summary>
                  {x.q}
                  <i aria-hidden="true" />
                </summary>
                <p>{x.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={p.close}>
          <div>
            <h2>
              Radnja se zatvori. <span>Sajt ne.</span>
            </h2>
            <button type="button" className={p.again} onClick={toBar}>
              Upišite svoju firmu <ArrowRight size={20} />
            </button>
          </div>
          <Sign />
        </section>

        <footer className={p.footer}>
          <Link href="/">digitl.rs</Link>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
        </footer>

        {past && status !== "done"
          ? <div className={p.sticky}>
              <button
                type="button"
                onClick={() =>
                  formRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  })
                }
              >
                Besplatan predlog za {OFFER.days} <ArrowRight size={18} />
              </button>
            </div>
          : null}
      </div>
    </MotionConfig>
  );
}
