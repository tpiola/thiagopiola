"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useLocale } from "@/lib/i18n";

/** Conta de 0 até o valor quando entra na tela. O HTML inicial já traz o valor final (SEO e sem JS). */
export function CountUp({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const { locale } = useLocale();
  const [n, setN] = useState(value);
  const fmt = (v: number) => Math.round(v).toLocaleString(locale === "pt" ? "pt-BR" : "en-US");

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: value > 100 ? 2 : 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setN,
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref}>
      <span className="pf-sr">{`${prefix}${fmt(value)}${suffix}`}</span>
      <span aria-hidden>
        {prefix}
        {fmt(n)}
        {suffix}
      </span>
    </span>
  );
}
