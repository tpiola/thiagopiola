"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import type { Copy } from "@/lib/portfolio";

/** Casos em cartões que se empilham: cada um prende no topo e o próximo desliza por cima. */
export function Cases({ c }: { c: Copy }) {
  const s = c.cases;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = s.items.length;

  return (
    <section id="casos" className="pf-section" aria-labelledby="pf-cases">
      <div className="pf-wrap">
        <header className="pf-head">
          <p className="pf-kicker rv">{s.kicker}</p>
          <h2 id="pf-cases" className="pf-h2 rv-clip">
            {s.title}
          </h2>
        </header>
        <div className="pf-stack" ref={ref}>
          {s.items.map((it, i) => (
            <CaseCard
              key={it.title}
              i={i}
              n={n}
              progress={scrollYProgress}
              item={it}
              labels={s.labels}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

type Item = Copy["cases"]["items"][number];

function CaseCard({
  i,
  n,
  progress,
  item,
  labels,
}: {
  i: number;
  n: number;
  progress: MotionValue<number>;
  item: Item;
  labels: Copy["cases"]["labels"];
}) {
  const reduce = useReducedMotion();
  const target = 1 - (n - 1 - i) * 0.04;
  const scale = useTransform(progress, [i / n, 1], [1, reduce ? 1 : target]);
  const dim = useTransform(
    progress,
    [i / n, Math.min(1, (i + 1) / n + 0.1)],
    [0, reduce || i === n - 1 ? 0 : 0.45],
  );

  return (
    <div className="pf-stack-slot" style={{ ["--i" as string]: i }}>
      <motion.article className="pf-case" style={{ scale }}>
        <motion.span className="pf-case-dim" style={{ opacity: dim }} aria-hidden />
        <div className="pf-case-top">
          <span className="pf-case-n">{String(i + 1).padStart(2, "0")}</span>
          <p className="pf-mono-label">{item.tag}</p>
        </div>
        <h3>{item.title}</h3>
        <dl className="pf-case-grid">
          <div>
            <dt>{labels.found}</dt>
            <dd>{item.found}</dd>
          </div>
          <div>
            <dt>{labels.action}</dt>
            <dd>{item.action}</dd>
          </div>
          <div className="pf-case-out">
            <dt>{labels.outcome}</dt>
            <dd>{item.outcome}</dd>
          </div>
        </dl>
      </motion.article>
    </div>
  );
}
