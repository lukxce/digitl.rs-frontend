import s from "./site.module.css";

/* The visitor's site, as a 390px page. Everything that is theirs (name,
   place, services, phone) comes in as props; colours and type are set as
   custom properties, the three layouts are data attributes. */

const FONT = {
  archivo: "var(--p-archivo), sans-serif",
  fraunces: "var(--p-fraunces), serif",
  dm: "var(--p-dm), serif",
  space: "var(--p-space), sans-serif",
  outfit: "var(--p-outfit), sans-serif",
};

/* "Salon Lana" should get an L, not another S */
const COMMON =
  /^(salon|studio|ordinacija|advokat|advokatska kancelarija|moler|auto servis|autoservis|kafe|kafić|bistro|restoran|elektro|frigo|vodo|teretana|frizerski salon|dr)\s+/i;
const initial = (name) => {
  const rest = name.trim().replace(COMMON, "");
  return (rest || name).trim().charAt(0).toUpperCase() || "V";
};

export default function Site({ trade, look, name, city, services, phone }) {
  const t = trade;
  const colour = look.colour;
  const skin = {
    ...t,
    accent: colour?.accent ?? t.accent,
    accentInk: colour ? "#ffffff" : t.accentInk,
    ink: t.id === "fit" ? t.ink : (colour?.ink ?? t.ink),
    soft:
      colour && t.id !== "fit"
        ? `color-mix(in oklab, ${colour.accent} 13%, white)`
        : t.soft,
    bg: colour && t.id !== "fit" ? "#ffffff" : t.bg,
  };
  const Art = t.Art;
  const list = services.length ? services : t.services;
  const kind = [t.id === "drugo" ? null : t.label, city]
    .filter(Boolean)
    .join(" · ");
  const picture = (
    <div className={s.art}>
      <Art c={skin} />
    </div>
  );
  const cta = <span className={s.cta}>{t.cta}</span>;

  return (
    <div
      className={s.page}
      data-hero={look.layout}
      data-dark={t.id === "fit" ? "" : undefined}
      data-caps={t.display === "archivo" ? "" : undefined}
      style={{
        "--bg": skin.bg,
        "--fg": t.id === "fit" ? "#ffffff" : skin.ink,
        "--band": skin.ink,
        "--acc": skin.accent,
        "--acc-ink": skin.accentInk,
        "--soft": skin.soft,
        "--display": FONT[t.display],
        "--weight": t.weight,
        "--ui": FONT[t.ui],
      }}
    >
      <div className={s.top}>
        <span className={s.logo}>{initial(name)}</span>
        <span className={s.brand}>
          <b>{name}</b>
          {kind ? <em>{kind}</em> : null}
        </span>
        <span className={s.menu}>
          <i />
          <i />
        </span>
      </div>

      {look.layout === "band"
        ? <div className={s.band}>
            {picture}
            <div className={s.bandText}>
              <strong className={s.head}>{t.headline}</strong>
              {cta}
            </div>
          </div>
        : look.layout === "card"
          ? <div className={s.cardHero}>
              {picture}
              <strong className={s.head}>{t.headline}</strong>
              {cta}
            </div>
          : <div className={s.splitHero}>
              <strong className={s.head}>{t.headline}</strong>
              {picture}
              {cta}
            </div>}

      <div className={s.block}>
        <em className={s.eyebrow}>Usluge</em>
        <div className={s.services}>
          {list.slice(0, 4).map((x, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: two services may share a name while typing
            <span key={i}>{x}</span>
          ))}
        </div>
      </div>

      <div className={s.strip}>
        <span>
          <em>Radno vreme</em>
          <b>Upisujete vi</b>
        </span>
        <span>
          <em>Telefon</em>
          <b>{phone || "Vaš broj"}</b>
        </span>
      </div>
    </div>
  );
}
