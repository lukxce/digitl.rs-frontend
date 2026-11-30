"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CONTACT } from "../_home/content";
import { ArrowLeft, ArrowRight, Check, Pen } from "../_home/icons";
import { cleanDomain, isRs, suggest } from "./domain";
import { OFFER } from "./offer";
import p from "./predlog.module.css";
import { GOALS, ONLINE, STEPS, WORK } from "./steps";

/* One question at a time. The ring of our mark rolls along the track one full
   turn a step, as it does in the ads, and the answers collect beside the form,
   where each can be opened again. When the request is sent, the ring gets its
   smile. */

const EMPTY = {
  firma: "",
  mesto: "",
  vrsta: "",
  opis: "",
  ciljevi: [],
  stil: [],
  prepusti: false,
  uzor: "",
  boje: "",
  net: "",
  domen: null, // null: still the one we suggest from the name
  profil: "",
  ime: "",
  telefon: "",
  email: "",
  napomena: "",
  website: "",
};
const LAST = STEPS.length - 1;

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
  taken: "Ovaj domen je zauzet. Ako je vaš, izaberite „Imam domen“.",
  unknown: "Registar sada ne odgovara, pa ćemo domen proveriti mi.",
  other: "Uživo proveravamo samo .rs domene. Ovaj ćemo proveriti mi.",
};

function Ring({ smile }) {
  return (
    <svg viewBox="73 0 366 512" aria-hidden="true">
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
      {smile
        ? <motion.path
            d="M113.5 444 L398.1 444 A182.5 182.5 0 0 1 113.5 444 Z"
            fill="currentColor"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", bounce: 0.6, delay: 0.5 }}
          />
        : null}
    </svg>
  );
}

function Choice({ on, onClick, children, className = "" }) {
  return (
    <motion.button
      type="button"
      className={`${p.choice} ${className}`}
      aria-pressed={on}
      onClick={onClick}
      animate={on ? { rotate: [0, -3, 2.4, -1.2, 0] } : { rotate: 0 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.button>
  );
}

function Field({ label, children }) {
  return (
    // biome-ignore lint/a11y/noLabelWithoutControl: the control is the child
    <label className={p.field}>
      <span>{label}</span>
      {children}
    </label>
  );
}

const item = {
  from: (dir) => ({ opacity: 0, x: dir * 70, rotate: dir * 2 }),
  in: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: { type: "spring", bounce: 0.34, duration: 0.65 },
  },
};

export default function Form({ styles, children, cardRef, onDone }) {
  const [a, setA] = useState(EMPTY);
  const [step, setStep] = useState(0);
  const [far, setFar] = useState(0); // the furthest step reached
  const [dir, setDir] = useState(1);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState({ field: "", text: "" });
  const [source, setSource] = useState("");
  const bodyRef = useRef(null);
  const titleRef = useRef(null);
  const moved = useRef(false);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const firma = q.get("firma");
    if (firma) setA((x) => ({ ...x, firma: firma.slice(0, 60) }));
    setSource(
      ["utm_source", "utm_medium", "utm_campaign", "utm_content"]
        .map((k) => (q.get(k) ? `${k.slice(4)}: ${q.get(k)}` : null))
        .filter(Boolean)
        .join(", ")
        .slice(0, 300),
    );
  }, []);

  const set = (key) => (value) => {
    setA((x) => ({ ...x, [key]: value }));
    // an answer clears the complaint about the missing one
    if (error.text) setError({ field: "", text: "" });
  };
  const typed = (key) => ({
    value: a[key],
    onChange: (e) => set(key)(e.target.value),
    "aria-invalid": error.field === key || undefined,
    "aria-describedby": error.field === key ? "greska" : undefined,
  });
  const toggle = (key, value) =>
    set(key)(
      a[key].includes(value)
        ? a[key].filter((x) => x !== value)
        : [...a[key], value],
    );

  const firma = a.firma.trim();
  const has = a.net === ONLINE[1] || a.net === ONLINE[2];
  const domain =
    a.domen === null ? (has ? "" : suggest(firma)) : cleanDomain(a.domen);
  const check = useDomainCheck(domain, a.net === ONLINE[0]);
  const styleNames = a.prepusti
    ? ["Prepuštam vama"]
    : a.stil.map((s) => styles.find((x) => x.slug === s)?.name);

  // what each step amounts to, for the summary and the Skip label
  const said = {
    firma: [firma, a.mesto.trim()].filter(Boolean).join(", "),
    posao: a.opis.trim() || a.vrsta,
    cilj: a.ciljevi.join(", "),
    stil: [...styleNames, a.uzor.trim(), a.boje.trim()]
      .filter(Boolean)
      .join(", "),
    net: [a.net, a.net ? domain : "", a.profil.trim()]
      .filter(Boolean)
      .join(", "),
    kontakt: [a.ime, a.telefon, a.email, a.napomena].join("").trim(),
  };

  function problem(id) {
    if (id === "firma" && !firma) return ["firma", "Upišite ime firme."];
    if (id === "posao" && !said.posao)
      return ["opis", "Izaberite delatnost ili upišite čime se bavite."];
    if (id !== "kontakt") return null;
    const digits = a.telefon.replace(/\D/g, "");
    const mail = a.email.trim();
    if (!digits && !mail)
      return [
        "telefon",
        "Upišite telefon ili mejl, da imamo gde da pošaljemo predlog.",
      ];
    if (digits && (digits.length < 8 || digits.length > 15))
      return ["telefon", "Proverite broj telefona."];
    if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail))
      return ["email", "Proverite mejl adresu."];
    return null;
  }

  function fail([field, text]) {
    setError({ field, text });
    bodyRef.current?.querySelector(`[name="${field}"]`)?.focus();
  }

  function go(n) {
    if (n === step) return;
    moved.current = true;
    setDir(n > step ? 1 : -1);
    setError({ field: "", text: "" });
    setStep(n);
    setFar((x) => Math.max(x, n));
  }

  /* Once the new question is in: a mouse gets the cursor in its first field, a
     phone only the question, because its keyboard would cover the answers. */
  function entered() {
    if (!moved.current) return;
    moved.current = false;
    const top = cardRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0 || top > window.innerHeight * 0.5)
      cardRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    const first = window.matchMedia("(pointer: fine)").matches
      ? bodyRef.current?.querySelector("input:not([tabindex]), textarea")
      : null;
    (first ?? titleRef.current)?.focus({ preventScroll: true });
  }

  async function submit(e) {
    e.preventDefault();
    if (status === "sending") return;
    const wrong = problem(STEPS[step].id);
    if (wrong) return fail(wrong);
    if (step < LAST) return go(step + 1);
    // an earlier answer can be emptied from the summary
    const back = STEPS.findIndex((s) => problem(s.id));
    if (back >= 0) return go(back);
    setError({ field: "", text: "" });
    setStatus("sending");
    const state = { free: " (slobodan)", taken: " (zauzet)" }[check] || "";
    try {
      const res = await fetch("/api/predlog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: {
            firma,
            mesto: a.mesto,
            delatnost: a.vrsta,
            usluge: a.opis,
            ciljevi: a.ciljevi.join(", "),
            stil: styleNames.filter(Boolean).join(", "),
            uzor: a.uzor,
            boje: a.boje,
            internet: a.net,
            domen: a.net && domain ? `${domain}${state}` : "",
            profil: a.profil,
            ime: a.ime,
            telefon: a.telefon,
            email: a.email.trim(),
            napomena: a.napomena,
            izvor: source,
            website: a.website,
          },
        }),
      });
      if (!res.ok) throw new Error("send");
      setStatus("done");
      onDone();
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

  const done = status === "done";
  const s = STEPS[step];
  const at = done ? STEPS.length : step;
  const answered = STEPS.slice(0, LAST).filter(
    (x, i) => said[x.id] && i <= far && (i !== step || done),
  );

  const fields = {
    firma: (
      <div className={p.two}>
        <Field label="Ime firme">
          <input
            name="firma"
            type="text"
            autoComplete="organization"
            maxLength={60}
            placeholder="Ime vaše firme"
            className={p.big}
            {...typed("firma")}
          />
        </Field>
        <Field label="Mesto">
          <input
            name="mesto"
            type="text"
            autoComplete="address-level2"
            maxLength={80}
            placeholder="Na primer Niš"
            className={p.big}
            {...typed("mesto")}
          />
        </Field>
      </div>
    ),
    posao: (
      <>
        <div className={p.choices}>
          {WORK.map((x) => (
            <Choice
              key={x}
              on={a.vrsta === x}
              onClick={() => set("vrsta")(a.vrsta === x ? "" : x)}
            >
              {x}
            </Choice>
          ))}
        </div>
        <Field label="Koje usluge ili proizvode nudite?">
          <textarea
            name="opis"
            rows={2}
            maxLength={300}
            placeholder="Na primer: krečenje, gletovanje i fasade"
            {...typed("opis")}
          />
        </Field>
      </>
    ),
    cilj: (
      <div className={p.goals}>
        {GOALS.map(([x, Icon]) => (
          <Choice
            key={x}
            className={p.goal}
            on={a.ciljevi.includes(x)}
            onClick={() => toggle("ciljevi", x)}
          >
            <Icon size={24} />
            {x}
          </Choice>
        ))}
      </div>
    ),
    stil: (
      <>
        {styles.length
          ? <div className={p.styles}>
              {styles.map((x) => {
                const on = !a.prepusti && a.stil.includes(x.slug);
                return (
                  <Choice
                    key={x.slug}
                    className={p.style}
                    on={on}
                    onClick={() => {
                      toggle("stil", x.slug);
                      if (a.prepusti)
                        setA((y) => ({
                          ...y,
                          prepusti: false,
                          stil: [x.slug],
                        }));
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={x.cover} alt={x.name} width={480} height={270} />
                    {on
                      ? <motion.i
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", bounce: 0.6 }}
                        >
                          <Check size={18} strokeWidth={3.4} />
                        </motion.i>
                      : null}
                  </Choice>
                );
              })}
            </div>
          : null}
        <div className={p.choices}>
          <Choice on={a.prepusti} onClick={() => set("prepusti")(!a.prepusti)}>
            Prepuštam vama
          </Choice>
        </div>
        <div className={p.two}>
          <Field label="Boje firme">
            <input
              name="boje"
              type="text"
              maxLength={120}
              placeholder="Na primer plava i bela"
              {...typed("boje")}
            />
          </Field>
          <Field label="Sajt koji vam se sviđa">
            <input
              name="uzor"
              type="text"
              inputMode="url"
              autoCapitalize="none"
              maxLength={200}
              placeholder="Link, ako ga imate"
              {...typed("uzor")}
            />
          </Field>
        </div>
      </>
    ),
    net: (
      <>
        <div className={p.choices}>
          {ONLINE.map((x) => (
            <Choice key={x} on={a.net === x} onClick={() => set("net")(x)}>
              {x}
            </Choice>
          ))}
        </div>
        {a.net
          ? <div>
              <Field label={has ? "Adresa vašeg domena" : "Željeni domen"}>
                <input
                  name="domen"
                  type="text"
                  inputMode="url"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  maxLength={80}
                  placeholder="vasa-firma.rs"
                  aria-describedby="domen-stanje"
                  value={a.domen ?? domain}
                  onChange={(e) => set("domen")(e.target.value)}
                />
              </Field>
              <p
                id="domen-stanje"
                className={p.domainNote}
                data-state={check || undefined}
                aria-live="polite"
              >
                {has
                  ? "Novi sajt možemo da postavimo na taj domen."
                  : DOMAIN_NOTE[check] ||
                    "Predlažemo ga po imenu firme, a možete da ga promenite."}
              </p>
            </div>
          : null}
        <Field label="Instagram, Facebook ili Google profil">
          <input
            name="profil"
            type="text"
            inputMode="url"
            autoCapitalize="none"
            maxLength={200}
            placeholder="Link ili ime profila"
            {...typed("profil")}
          />
        </Field>
        <p className={p.domainNote}>
          Tu možemo da vidimo vaš rad i fotografije, pa će predlog više ličiti
          na vašu firmu.
        </p>
      </>
    ),
    kontakt: (
      <>
        <div className={p.two}>
          <Field label="Telefon">
            <input
              name="telefon"
              type="tel"
              autoComplete="tel"
              maxLength={40}
              placeholder="06x xxx xxxx"
              {...typed("telefon")}
            />
          </Field>
          <Field label="Mejl">
            <input
              name="email"
              type="email"
              autoComplete="email"
              maxLength={254}
              placeholder="ime@firma.rs"
              {...typed("email")}
            />
          </Field>
        </div>
        <Field label="Vaše ime">
          <input
            name="ime"
            type="text"
            autoComplete="name"
            maxLength={100}
            {...typed("ime")}
          />
        </Field>
        <Field label="Još nešto što treba da znamo?">
          <textarea
            name="napomena"
            rows={2}
            maxLength={1500}
            {...typed("napomena")}
          />
        </Field>
      </>
    ),
  };

  return (
    <div className={p.stage}>
      <div className={p.intro}>{children}</div>

      <section className={p.card} ref={cardRef} aria-labelledby="pitanje">
        <div
          className={p.track}
          role="progressbar"
          aria-label="Napredak"
          aria-valuemin={0}
          aria-valuemax={STEPS.length}
          aria-valuenow={at}
          aria-valuetext={
            done ? "Poslato" : `Pitanje ${step + 1} od ${STEPS.length}`
          }
        >
          <motion.span
            className={p.fill}
            initial={false}
            animate={{ scaleX: at / STEPS.length }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.9 }}
          />
          <motion.span
            className={p.ring}
            data-done={done ? "" : undefined}
            initial={false}
            animate={{
              left: `${(at / STEPS.length) * 100}%`,
              rotate: at * 360,
            }}
            transition={{ type: "spring", bounce: 0.2, duration: 0.9 }}
          >
            <Ring smile={done} />
          </motion.span>
        </div>

        {done
          ? <motion.div
              className={p.done}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              onAnimationComplete={() =>
                titleRef.current?.focus({ preventScroll: true })
              }
            >
              <h2 id="pitanje" tabIndex={-1} ref={titleRef}>
                Stiglo je. Sad je red na nas.
              </h2>
              <p>
                Predlog sajta za firmu <b>{firma}</b> šaljemo za {OFFER.days}.
                Javljamo se na <b>{a.email.trim() || a.telefon.trim()}</b>.
              </p>
              <Link href="/projects" className={p.doneLink}>
                Pogledajte naše projekte <ArrowRight size={16} />
              </Link>
            </motion.div>
          : <form onSubmit={submit} noValidate>
              <AnimatePresence mode="wait" initial={false} custom={dir}>
                <motion.div
                  key={s.id}
                  ref={bodyRef}
                  className={p.body}
                  custom={dir}
                  variants={{
                    from: {},
                    in: { transition: { staggerChildren: 0.07 } },
                    out: (d) => ({
                      opacity: 0,
                      x: d * -60,
                      transition: { duration: 0.16 },
                    }),
                  }}
                  initial="from"
                  animate="in"
                  exit="out"
                  onAnimationComplete={(v) => v === "in" && entered()}
                >
                  <motion.div variants={item} custom={dir}>
                    <h2 id="pitanje" tabIndex={-1} ref={titleRef}>
                      {s.q}
                    </h2>
                    {s.hint ? <p className={p.hint}>{s.hint}</p> : null}
                  </motion.div>
                  <motion.div className={p.fields} variants={item} custom={dir}>
                    {fields[s.id]}
                  </motion.div>
                </motion.div>
              </AnimatePresence>
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className={p.trap}
                value={a.website}
                onChange={(e) => set("website")(e.target.value)}
              />
              <p id="greska" className={p.error} role="alert">
                {error.text}
              </p>
              <div className={p.nav}>
                {step > 0
                  ? <button
                      type="button"
                      className={p.back}
                      aria-label="Prethodno pitanje"
                      onClick={() => go(step - 1)}
                    >
                      <ArrowLeft size={22} />
                    </button>
                  : null}
                <button
                  type="submit"
                  className={p.send}
                  disabled={status === "sending"}
                >
                  {step < LAST
                    ? s.need || said[s.id]
                      ? "Dalje"
                      : "Preskočite"
                    : status === "sending"
                      ? "Šaljemo…"
                      : "Zatražite predlog"}
                  <ArrowRight size={20} />
                </button>
              </div>
              {step === LAST
                ? <p className={p.micro}>
                    Ne svidi vam se predlog? Ne plaćate ništa. Podatke koristimo
                    samo da napravimo predlog i javimo vam se.
                  </p>
                : null}
            </form>}
      </section>

      <ul className={p.recap} aria-label="Vaši odgovori">
        <AnimatePresence initial={false}>
          {answered.map((x) => (
            <motion.li
              key={x.id}
              layout
              initial={{ opacity: 0, x: 60, rotate: 5 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", bounce: 0.4, duration: 0.7 }}
            >
              <button
                type="button"
                disabled={done || status === "sending"}
                onClick={() => go(STEPS.indexOf(x))}
              >
                <span>{x.short}</span>
                <b>{said[x.id]}</b>
                {done ? null : <Pen size={16} />}
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
