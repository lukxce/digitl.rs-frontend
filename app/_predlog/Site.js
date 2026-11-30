import { Phone } from "../_home/icons";
import s from "./site.module.css";

/* The visitor's site in one of our real designs, as a 390px page. Whatever is
   theirs (name, place, trade, services, phone) comes in as props. */

/* "Moler Savić" should get an S, as on our own sites */
const COMMON =
  /^(salon|studio|ordinacija|advokat|moler|auto servis|autoservis|kafe|kafić|bistro|restoran|elektro|električar|klima servis|klima|servis|frigo|vodo|vodoinstalater|stolarija|frizerski salon|dr|pr|szr)\s+/i;
const initial = (name) => {
  const rest = name.trim().replace(COMMON, "");
  return (rest || name).trim().charAt(0).toUpperCase() || "V";
};

export default function Site({
  trade: t,
  layout,
  colour,
  name,
  city,
  work,
  services,
  phone,
}) {
  const accent = colour?.accent ?? t.accent;
  const call = phone ? `Pozovite ${phone}` : "Pozovite nas";
  const head = t.id === "drugo" && work ? ["", work] : t.head;
  const list = services.length
    ? services.slice(0, 4).map((x) => [x, "", null])
    : t.services;
  const photo = layout === "photo" && t.hero;

  return (
    <div
      className={s.page}
      style={{
        "--acc": accent,
        "--acc-ink": colour ? "#ffffff" : t.accentInk,
        "--acc-2": colour ? accent : (t.gradient ?? accent),
        "--fg": t.ink,
        "--bg": colour
          ? `linear-gradient(200deg, color-mix(in oklab, ${accent} 17%, white), #f7f7f9 50%, color-mix(in oklab, ${accent} 11%, white))`
          : t.bg,
        "--r": `${t.radius}px`,
        "--pill": `${t.pill}px`,
      }}
    >
      <div className={s.top}>
        <span className={s.menu}>
          <i />
          <i />
          <i />
        </span>
        <span className={s.logo}>{initial(name)}</span>
        <b>{name}</b>
        <span className={s.contact}>Kontakt</span>
      </div>

      <div className={s.hero}>
        {city ? <span className={s.badge}>{city} i okolina</span> : null}
        <strong className={s.head}>
          {head[0]}
          <span>
            {head[1]}
            {t.headCity && city ? ` ${city}` : ""}
          </span>
        </strong>
        <p>{t.text}</p>
        <span className={s.call}>{call}</span>
        <span className={s.second}>{t.second}</span>
        <ul>
          {t.checks.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        {photo
          ? <div className={s.photo}>
              <span>Vaše radno vreme</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${photo}&w=720&h=606`}
                alt=""
                width={360}
                height={303}
                decoding="async"
              />
              <i>
                <Phone size={21} />
              </i>
            </div>
          : <div className={s.card}>
              <em>Zakažite termin</em>
              <b>{phone || "Vaš broj telefona"}</b>
              <div>
                <span>Radno vreme</span>
                <span>Upisujete vi</span>
              </div>
              <div>
                <span>Pokrivamo</span>
                <span>{city ? `${city} i okolina` : "Vaše mesto"}</span>
              </div>
              <span className={s.ask}>Pošaljite upit</span>
            </div>}
      </div>

      <div className={s.block}>
        <em>Usluge</em>
        <strong>Naše usluge</strong>
        {list.map(([title, text, img], i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: two services may share a name while typing
          <div className={s.service} key={i}>
            {img
              ? // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={`${img}&w=720&h=330`}
                  alt=""
                  width={360}
                  height={165}
                  loading="lazy"
                  decoding="async"
                />
              : null}
            <div>
              <b>{title}</b>
              {text ? <p>{text}</p> : null}
              <span>Saznajte više →</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
