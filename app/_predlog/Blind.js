"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Lock } from "../_home/icons";
import p from "./predlog.module.css";

const PAGE = 390;
const BAR = 74;

/** The site hanging from the address bar like a shop blind, as in the ad.
    A new `roll` pulls it up and lets the next one down; anything else (the
    name, a colour) just changes on the cloth. The ring at the hem shows the
    whole page. `peek` scrolls a sample down to its photograph. */
export default function Blind({ roll, domain, peek, children }) {
  const box = useRef(null);
  const page = useRef(null);
  const still = useReducedMotion();
  const [size, setSize] = useState({ k: 1, page: 940, base: 600 });
  const [full, setFull] = useState(false);

  // Same numbers, same object: nothing re-renders unless a size really changed.
  const read = useCallback(() => {
    if (!box.current) return;
    const k = box.current.clientWidth / PAGE;
    const tall = page.current?.offsetHeight;
    const base = window.matchMedia("(min-width: 1080px)").matches ? 700 : 500;
    setSize((was) =>
      was.k === k && was.base === base && (!tall || was.page === tall)
        ? was
        : { k, base, page: tall || was.page },
    );
  }, []);

  useEffect(() => {
    const ro = new ResizeObserver(read);
    ro.observe(box.current);
    return () => ro.disconnect();
  }, [read]);

  // every new site is a new element, so it brings its own observer
  const measure = useCallback(
    (el) => {
      page.current = el;
      if (!el) return;
      const ro = new ResizeObserver(read);
      ro.observe(el);
      return () => ro.disconnect();
    },
    [read],
  );

  const whole = Math.round(size.page * size.k) + BAR;
  const height = full ? whole : Math.min(whole, size.base);

  return (
    <div className={p.blindBox} ref={box}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={roll}
          className={p.blind}
          initial={{ height: still ? height : 0 }}
          animate={{
            height,
            transition: still
              ? { duration: 0 }
              : { type: "spring", stiffness: 150, damping: 19 },
          }}
          exit={{
            height: 0,
            transition: { duration: still ? 0 : 0.2, ease: [0.7, 0, 0.84, 0] },
          }}
        >
          {/* the cloth is pinned to its hem, so it slides out from the bar */}
          <div className={p.cloth} style={{ height }}>
            <span className={p.url}>
              <Lock size={13} /> {domain}
            </span>
            <div className={p.window}>
              <div
                className={p.scale}
                style={{ transform: `scale(${size.k})` }}
              >
                <div ref={measure} className={peek ? p.peek : undefined}>
                  {children}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
      <span className={p.hem} aria-hidden="true" />
      <button
        type="button"
        className={p.pull}
        aria-expanded={full}
        onClick={() => setFull((v) => !v)}
      >
        <i aria-hidden="true" />
        {full ? "Skupite prikaz" : "Prikažite celu stranu"}
      </button>
    </div>
  );
}
