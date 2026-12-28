"use client";

import { motion, useReducedMotion } from "framer-motion";
import { trajetoria } from "@/lib/content";
import { Reveal } from "./motion/Reveal";
import { Stagger, StaggerItem } from "./motion/Stagger";
import { SectionLabel } from "./SectionLabel";
import { useLocale } from "@/lib/i18n";

export function Trajetoria({ asPage = false }: { asPage?: boolean } = {}) {
  const Heading = asPage ? "h1" : "h2";
  const Sub = asPage ? "h2" : "h3";
  const reduce = useReducedMotion();
  const { locale } = useLocale();
  // Na página própria o título é o LCP: aparece já no HTML, sem esperar animação.
  const intro = (
    <>
          <SectionLabel>{locale === "pt" ? "Trajetória" : "Career"}</SectionLabel>
          <Heading className="text-heading-xl mt-4 font-semibold tracking-tight text-foreground">
            {locale === "pt" ? trajetoria.title : trajetoria.titleEn}
          </Heading>
          <div className="divider-brand mt-4 w-24" />
          <p className="mt-5 text-base leading-relaxed text-muted">
            {locale === "pt" ? trajetoria.lead : trajetoria.leadEn}
          </p>
    </>
  );

  return (
    <section
      id="trajetoria"
      className={`relative overflow-hidden border-b border-border ${asPage ? "pt-32 pb-24 md:pt-40 md:pb-36" : "py-24 md:py-36"}`}
    >
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[2px] w-[800px] -translate-x-1/2"
        style={{
          background:
            "linear-gradient(90deg, transparent, color-mix(in srgb, var(--brand) 20%, transparent), transparent)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        {asPage ? (
          <div className="mb-16 max-w-2xl">{intro}</div>
        ) : (
          <Reveal className="mb-16 max-w-2xl" variant="up">
            {intro}
          </Reveal>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal variant="left">
            <div className="h-full border border-border bg-surface-elevated p-6 md:p-8">
              <Sub className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted">
                {locale === "pt" ? "Experiência" : "Experience"}
              </Sub>
              <Stagger className="mt-8 space-y-0" stagger={0.08}>
                {trajetoria.career.map((job) => {
                  const impacts: readonly string[] =
                    locale === "pt"
                      ? job.impacts
                      : (job as typeof job & { impactsEn: readonly string[] }).impactsEn || job.impacts;
                  return (
                  <StaggerItem key={job.company}>
                    <div className="timeline-item relative border-l border-border py-4 pl-6 last:pb-0">
                      <span
                        className="absolute -left-[5px] top-5 h-2 w-2 rounded-full bg-accent"
                        aria-hidden
                      />
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm font-bold text-foreground">
                          {locale === "pt" ? job.company : (job as typeof job & { companyEn: string }).companyEn || job.company}
                        </span>
                        <span className="font-mono text-[10px] text-muted">
                          {locale === "pt" ? job.period : (job as typeof job & { periodEn: string }).periodEn || job.period}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-[var(--brand)]">
                        {locale === "pt" ? job.role : (job as typeof job & { roleEn: string }).roleEn || job.role}
                      </p>
                      <p className="mt-1 text-sm text-muted">
                        {locale === "pt" ? job.desc : (job as typeof job & { descEn: string }).descEn || job.desc}
                      </p>
                      <ul className="mt-3 space-y-1.5">
                        {impacts.map((impact: string) => (
                          <li
                            key={impact}
                            className="flex gap-2 text-xs leading-relaxed text-muted"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--brand)]" />
                            {impact}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </StaggerItem>
                  );
                })}
              </Stagger>
            </div>
          </Reveal>

          <Reveal variant="right" delay={0.1}>
            <div className="h-full border border-border bg-surface-elevated p-6 md:p-8">
              <Sub className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted">
                {locale === "pt" ? "Formação" : "Education"}
              </Sub>
              <Stagger className="mt-8 space-y-2" stagger={0.06}>
                {trajetoria.education.map((item) => (
                  <StaggerItem key={item.course}>
                    <motion.div
                      className="group flex items-center justify-between gap-4 border border-border px-4 py-3.5 text-sm transition-all duration-300 hover:border-[var(--brand)]/30 hover:bg-[color-mix(in_srgb,var(--brand)_3%,transparent)]"
                      whileHover={reduce ? undefined : { x: 4 }}
                    >
                      <span className="leading-snug text-foreground">
                        {locale === "pt" ? item.course : (item as typeof item & { courseEn: string }).courseEn || item.course}
                      </span>
                      <span className="shrink-0 font-mono text-[9px] uppercase tracking-wider text-[var(--brand)]">
                        {locale === "pt" ? item.status : (item as typeof item & { statusEn: string }).statusEn || item.status}
                      </span>
                    </motion.div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
