"use client";

import { MotionConfig } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import b from "../_home/base.module.css";
import { CONTACT } from "../_home/content";
import { ArrowRight, ArrowUpRight, Phone } from "../_home/icons";
import Form from "./Form";
import { Keys, Sign } from "./Objects";
import { OFFER } from "./offer";
import p from "./predlog.module.css";

/* The landing page of the 199 € ads, which all end on "Prvo vidite svoj sajt".
   A short form, one question at a time, asks what we need, and we design the
   whole proposal by hand (Luka, 30 Nov 2026: no automatic preview). */

const FAQ = [
  {
    q: `Šta ulazi u ${OFFER.price}?`,
    a: "Izrada sajta koji predstavlja vašu firmu. Domen i hosting se plaćaju posebno. Za online prodavnicu, kalkulatore i veze sa drugim programima šaljemo zasebnu ponudu.",
  },
  {
    q: "Šta dobijam kao predlog?",
    a: "Predlog celog sajta, dizajniran za vašu firmu, njene usluge i boje. Pravimo ga prema vašim odgovorima iz forme.",
  },
  {
    q: "Da li se predlog plaća?",
    a: `Ne. Predlog je besplatan i šaljemo ga za ${OFFER.days}. Ako vam se ne svidi, ne plaćate ništa.`,
  },
  {
    q: "Na koga glasi domen?",
    a: "Na vašu firmu. Uz sajt dobijate i sve pristupe, pa drugi programer može da nastavi tamo gde smo stali. Ko vodi hosting, dogovaramo u ponudi.",
  },
  {
    q: "Šta ako već imam sajt?",
    a: "Upišite njegovu adresu u formu. Kad postavimo novi sajt, stare adrese preusmeravamo na nove, da ne izgubite posete koje već stižu iz pretrage.",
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

export default function Predlog({ projects, styles, fonts }) {
  const [past, setPast] = useState(false);
  const [done, setDone] = useState(false);
  const cardRef = useRef(null);

  // phones: a way back to the form once it has scrolled away
  useEffect(() => {
    const io = new IntersectionObserver(([e]) =>
      setPast(!e.isIntersecting && e.boundingClientRect.top < 0),
    );
    io.observe(cardRef.current);
    return () => io.disconnect();
  }, []);

  const toForm = () =>
    cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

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
            <Form
              styles={styles}
              cardRef={cardRef}
              onDone={() => setDone(true)}
            >
              <h1>
                Prvo vidite <span>svoj sajt.</span>
              </h1>
              <p>
                Popunite kratku formu i za {OFFER.days} vam besplatno šaljemo
                ceo predlog sajta, napravljen za vašu firmu. Ne svidi vam se? Ne
                plaćate ništa. <b>Izrada sajta je {OFFER.price}.</b>
              </p>
            </Form>
          </main>
        </div>

        <section className={p.steps}>
          <h2>Ne svidi vam se? Ne plaćate ništa.</h2>
          <ol>
            <li>
              <span className={p.s1} aria-hidden="true">
                <i>Ime vaše firme</i>
                <b />
              </span>
              <h3>Popunite formu</h3>
              <p>
                Šest kratkih pitanja. Dovoljni su ime firme, čime se bavite i
                kontakt, a ostalo možete da preskočite.
              </p>
            </li>
            <li>
              <span className={p.s2} aria-hidden="true">
                <b>2</b>
                <i>radna dana</i>
              </span>
              <h3>Stiže predlog</h3>
              <p>
                Dizajniramo ceo predlog sajta za vašu firmu i šaljemo vam ga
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
              <h2>Sajtovi koje smo napravili</h2>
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
            <button type="button" className={p.again} onClick={toForm}>
              Zatražite predlog <ArrowRight size={20} />
            </button>
          </div>
          <Sign />
        </section>

        <footer className={p.footer}>
          <Link href="/">digitl.rs</Link>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>
        </footer>

        {past && !done
          ? <div className={p.sticky}>
              <button type="button" onClick={toForm}>
                Besplatan predlog za {OFFER.days} <ArrowRight size={18} />
              </button>
            </div>
          : null}
      </div>
    </MotionConfig>
  );
}
