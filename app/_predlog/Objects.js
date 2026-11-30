"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import p from "./predlog.module.css";

/* The other two objects from the ads. */

function Key({ turn, fill, label, square }) {
  return (
    <g transform={`rotate(${turn})`}>
      <g className={p.key} style={{ "--d": `${turn * -6}ms` }}>
        <g transform="translate(0 106)">
          <rect
            x="-17"
            y="-8"
            width="34"
            height="112"
            rx="17"
            fill="none"
            stroke="#fff"
            strokeWidth="10"
          />
          <path
            fill={fill}
            d="M-25 262 H25 V378 H64 V416 H25 V444 H52 V482 H25 V508 L0 536 L-25 508 Z"
          />
          <path
            fill={fill}
            fillRule="evenodd"
            d={`${
              square
                ? "M-54 74 H54 A42 42 0 0 1 96 116 V228 A42 42 0 0 1 54 270 H-54 A42 42 0 0 1 -96 228 V116 A42 42 0 0 1 -54 74 Z"
                : "M0 72 A100 100 0 1 1 -0.1 72 Z"
            } M0 84 A14 14 0 1 0 0.1 84 Z`}
          />
          <text
            x="0"
            y="192"
            textAnchor="middle"
            fontSize={label.length > 6 ? 45 : 56}
            fontWeight="800"
            letterSpacing="-2"
            fill="#0b0b16"
          >
            {label}
          </text>
        </g>
      </g>
    </g>
  );
}

/** The ring of our mark holding the three things the client keeps. */
export function Keys() {
  return (
    <svg
      viewBox="-500 -170 1000 850"
      className={p.keys}
      role="img"
      aria-label="Tri ključa na jednom prstenu: domen, sajt i pristupi"
    >
      <Key turn={45} fill="#ffffff" label="Domen" />
      <Key turn={-45} fill="#799cff" label="Sajt" square />
      <Key turn={0} fill="#c9d6ff" label="Pristupi" />
      <circle r="114" fill="none" stroke="#fff" strokeWidth="52" />
    </svg>
  );
}

/** The shop sign. It turns to open by itself when it is seen; a tap turns it. */
export function Sign() {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.8 });
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!seen) return;
    const id = setTimeout(() => setOpen(true), 700);
    return () => clearTimeout(id);
  }, [seen]);
  return (
    <button
      ref={ref}
      type="button"
      className={p.sign}
      data-open={open ? "" : undefined}
      aria-label={open ? "Tabla: otvoreno" : "Tabla: zatvoreno"}
      onClick={() => setOpen((v) => !v)}
    >
      <svg viewBox="0 0 400 90" aria-hidden="true">
        <path
          d="M60 90 L200 16 L340 90"
          fill="none"
          stroke="#fff"
          strokeWidth="4"
        />
        <circle
          cx="200"
          cy="16"
          r="11"
          fill="none"
          stroke="#fff"
          strokeWidth="6"
        />
      </svg>
      <span className={p.board} aria-hidden="true">
        <span className={p.shut}>
          <i />
          <b>Zatvoreno</b>
          <em>Radnja, 08 do 17h</em>
        </span>
        <span className={p.open}>
          <i />
          <b>Otvoreno</b>
          <em>Sajt, 0 do 24h</em>
        </span>
      </span>
    </button>
  );
}
