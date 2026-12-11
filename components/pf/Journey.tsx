"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useCopy } from "./useCopy";

/**
 * Efeito-assinatura: a trajetória trava na tela e a rolagem vertical
 * anda pela linha do tempo na horizontal (desktop, sem reduced-motion).
 * No celular ou com reduced-motion vira lista vertical, sem pin.
 */
export function Journey() {
  const j = useCopy().journey;
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const measure = () => {
      const on = mq.matches && !reduce;
      setPinned(on);
      if (on && track.current) {
        setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
      } else {
        setDistance(0);
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, [reduce]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (p) => -p * distance);
  const rail = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const yearX = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section
      id="trajetoria"
      ref={section}
      className="pf-journey"
      data-pinned={pinned}
      style={pinned && distance ? { height: `calc(100vh + ${distance}px)` } : undefined}
      aria-label={j.educationTitle === "Formação" ? "Linha do tempo" : "Timeline"}
    >
      <h2 className="pf-sr">{j.educationTitle === "Formação" ? "Linha do tempo" : "Timeline"}</h2>
      <div className="pf-journey-sticky">
        <motion.div ref={track} className="pf-journey-track" style={pinned ? { x } : undefined}>
          {pinned && (
            <div className="pf-jpanel pf-jintro" aria-hidden>
              <p className="pf-jhint">
                {j.hint} <span>→</span>
              </p>
            </div>
          )}

          {j.steps.map((s, i) => (
            <article
              className="pf-jpanel pf-jstep"
              key={s.when}
              data-last={i === j.steps.length - 1}
            >
              <motion.span
                className="pf-jyear"
                aria-hidden
                style={pinned ? { x: yearX } : undefined}
              >
                {s.year}
              </motion.span>
              <div className="pf-jbody">
                <p className="pf-mono-label">{s.when}</p>
                <h3>{s.role}</h3>
                <p className="pf-jorg">{s.org}</p>
                <p className="pf-jtext">{s.text}</p>
              </div>
            </article>
          ))}

          <div className="pf-jpanel pf-jedu">
            <h3 className="pf-mono-label">{j.educationTitle}</h3>
            <ul>
              {j.education.map(([course, status]) => (
                <li key={course}>
                  <span>{course}</span>
                  <em>{status}</em>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {pinned && (
          <div className="pf-jrail" aria-hidden>
            <motion.i style={{ scaleX: rail }} />
            <div className="pf-jrail-years">
              {j.steps.map((s) => (
                <span key={s.year}>{s.year}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
