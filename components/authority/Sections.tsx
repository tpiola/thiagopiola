"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircle, ShieldCheck } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { autoridade, provasEntrega, site, socialLinks, waLink } from "@/lib/content";
import { useLocale } from "@/lib/i18n";
import { spring } from "@/lib/motion";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticLink } from "@/components/motion/MagneticLink";
import { SectionLabel } from "@/components/SectionLabel";
import { LeadForm } from "@/components/LeadForm";

function useCopy() {
  const { locale } = useLocale();
  return { a: autoridade[locale], locale };
}

/** Cartão com entrada suave, escalonada pelo índice. */
function Card({
  i,
  className,
  children,
  as = "div",
}: {
  i: number;
  className?: string;
  children: React.ReactNode;
  as?: "div" | "li";
}) {
  const reduce = useReducedMotion();
  const M = as === "li" ? motion.li : motion.div;
  return (
    <M
      // Sem opacidade 0: cartões visíveis na primeira dobra contam para o LCP.
      initial={reduce ? false : { y: 24 }}
      whileInView={reduce ? undefined : { y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: i * 0.08, ...spring.soft }}
      className={className}
    >
      {children}
    </M>
  );
}

function SectionHead({
  label,
  title,
  lead,
  id,
  as: Tag = "h2",
}: {
  label: string;
  title: string;
  lead?: string;
  id: string;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className="mb-12 max-w-3xl md:mb-16" variant="up">
      <SectionLabel>{label}</SectionLabel>
      <Tag
        id={id}
        className="text-heading-xl mt-4 font-semibold tracking-tight text-foreground balance"
      >
        {title}
      </Tag>
      <div className="divider-brand mt-4 w-24" />
      {lead ? (
        <p className="mt-5 max-w-2xl !px-0 text-base leading-relaxed text-muted md:text-lg">
          {lead}
        </p>
      ) : null}
    </Reveal>
  );
}

/* ───────── Credenciais verificáveis ───────── */
export function ProofStrip() {
  const { a, locale } = useCopy();
  return (
    <section aria-label={a.proofLabel} className="border-b border-border bg-surface-elevated">
      <div className="mx-auto grid max-w-6xl grid-cols-2 px-5 md:px-8 lg:grid-cols-4">
        {provasEntrega.map((p, i) => {
          const body = (
            <>
              <strong className="block text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.03em] text-foreground">
                {p.value}
              </strong>
              <span className="mt-3 block text-sm font-semibold text-foreground">
                {locale === "pt" ? p.label : p.labelEn}
              </span>
              <span className="mt-1.5 block text-[13px] leading-relaxed text-muted">
                {locale === "pt" ? p.detail : p.detailEn}
              </span>
            </>
          );
          const cls = `block py-8 pr-4 md:py-10 ${i % 2 === 1 ? "border-l border-border pl-5 md:pl-8" : ""} ${i >= 2 ? "border-t border-border lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-8" : ""}`;
          return (
            <Card i={i} key={p.label} className={cls}>
              {"href" in p && p.href ? (
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="group block">
                  {body}
                  <span className="mt-2 inline-flex min-h-11 items-center gap-1 text-[13px] font-medium text-[var(--brand)]">
                    <ShieldCheck className="h-4 w-4" aria-hidden />
                    {locale === "pt" ? "Consultar no CRF-SP" : "Check at CRF-SP"}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </a>
              ) : (
                body
              )}
            </Card>
          );
        })}
      </div>
    </section>
  );
}

/* ───────── Atuação (3 frentes) ───────── */
export function Atuacao({
  withMore = true,
  headless = false,
}: {
  withMore?: boolean;
  headless?: boolean;
}) {
  const { a } = useCopy();
  const s = a.atuacao;
  return (
    <section className="border-b border-border py-20 md:py-28" aria-labelledby="sec-atuacao">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {headless ? (
          <h2 id="sec-atuacao" className="sr-only">
            {s.title}
          </h2>
        ) : (
          <SectionHead label={s.label} title={s.title} lead={s.lead} id="sec-atuacao" />
        )}
        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          {s.items.map((it, i) => (
            <Card
              i={i}
              key={it.title}
              className="group flex flex-col rounded-2xl border border-border bg-surface-elevated p-7 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-[var(--brand)]/40 hover:shadow-lg md:p-8"
            >
              <span className="font-mono text-[12px] text-[var(--brand)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground">
                {it.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{it.desc}</p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                {it.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-border px-3 py-1 text-[12px] text-muted"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
        {withMore ? (
          <Reveal variant="fade" className="mt-10">
            <Link
              href="/atuacao"
              className="inline-flex min-h-11 items-center gap-2 font-medium text-[var(--brand)] underline decoration-[var(--brand)]/30 underline-offset-4 hover:decoration-[var(--brand)]"
            >
              {s.more} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

/* ───────── Especialidade (4 competências) ───────── */
export function Expertise() {
  const { a } = useCopy();
  const s = a.expertise;
  return (
    <section
      className="border-b border-border bg-surface-elevated py-20 md:py-28"
      aria-labelledby="sec-expertise"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHead label={s.label} title={s.title} id="sec-expertise" />
        <ol className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-4">
          {s.items.map((it, i) => (
            <Card
              as="li"
              i={i}
              key={it.title}
              className={`relative list-none py-8 sm:pr-6 ${i > 0 ? "border-t border-border sm:border-t-0" : ""} ${i % 2 === 1 ? "sm:border-l sm:pl-6" : ""} ${i >= 2 ? "sm:border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}
            >
              <span className="font-mono text-[12px] text-[var(--brand)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
                {it.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{it.desc}</p>
            </Card>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────── Indústria (público secundário) ───────── */
export function Industry() {
  const { a } = useCopy();
  const s = a.industry;
  return (
    <section className="border-b border-border py-20 md:py-28" aria-labelledby="sec-industry">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <SectionHead label={s.label} title={s.title} lead={s.lead} id="sec-industry" />
        <ol className="self-start border-t border-border">
          {s.items.map((it, i) => (
            <Card
              as="li"
              i={i}
              key={it.title}
              className="grid list-none grid-cols-[40px_1fr] border-b border-border py-6"
            >
              <span className="pt-1 font-mono text-[12px] text-[var(--brand)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{it.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{it.desc}</p>
              </div>
            </Card>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────── Casos ───────── */
export function Cases({ limit, headless = false }: { limit?: number; headless?: boolean }) {
  const { a } = useCopy();
  const s = a.cases;
  const items = limit ? s.items.slice(0, limit) : s.items;
  return (
    <section className="border-b border-border py-20 md:py-28" aria-labelledby="sec-cases">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {headless ? (
          <h2 id="sec-cases" className="sr-only">
            {s.label}
          </h2>
        ) : (
          <SectionHead label={s.label} title={s.title} lead={s.lead} id="sec-cases" />
        )}
        <div className="space-y-6">
          {items.map((c, i) => (
            <Card i={i} key={c.title}>
              <article className="rounded-3xl border border-border bg-surface-elevated p-7 md:p-10">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[13px] text-[var(--brand)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                    {c.tag}
                  </span>
                </div>
                <h3 className="mt-4 max-w-3xl text-[clamp(1.4rem,2.6vw,2rem)] font-semibold leading-tight tracking-tight text-foreground">
                  {c.title}
                </h3>
                <dl className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
                  {(
                    [
                      [s.labels.found, c.found, false],
                      [s.labels.action, c.action, false],
                      [s.labels.outcome, c.outcome, true],
                    ] as const
                  ).map(([dt, dd, strong]) => (
                    <div
                      key={dt}
                      className={
                        strong
                          ? "rounded-2xl bg-[color-mix(in_srgb,var(--brand)_7%,transparent)] p-5"
                          : ""
                      }
                    >
                      <dt
                        className={`font-mono text-[11px] uppercase tracking-[0.14em] ${strong ? "text-[var(--brand)]" : "text-muted"}`}
                      >
                        {dt}
                      </dt>
                      <dd
                        className={`mt-2 text-[15px] leading-relaxed ${strong ? "font-medium text-foreground" : "text-muted"}`}
                      >
                        {dd}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            </Card>
          ))}
        </div>
        {limit && limit < s.items.length ? (
          <Reveal variant="fade" className="mt-10">
            <Link
              href="/casos"
              className="inline-flex min-h-11 items-center gap-2 font-medium text-[var(--brand)] underline decoration-[var(--brand)]/30 underline-offset-4 hover:decoration-[var(--brand)]"
            >
              {s.more} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

/* ───────── Perguntas frequentes (mesmo texto do JSON-LD) ───────── */
export function Faq() {
  const { a } = useCopy();
  const s = a.faq;
  return (
    <section
      className="border-b border-border bg-surface-elevated py-20 md:py-28"
      aria-labelledby="sec-faq"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHead label={s.label} title={s.title} id="sec-faq" />
        <div className="border-t border-border">
          {s.items.map((f) => (
            <details key={f.q} className="group border-b border-border py-5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  className="text-[var(--brand)] transition-transform duration-300 group-open:rotate-45"
                  aria-hidden
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl !px-0 text-[15px] leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Chamada final ───────── */
export function CtaBand() {
  const { a } = useCopy();
  return (
    <section
      className="relative overflow-hidden border-b border-border py-24 md:py-32"
      aria-labelledby="sec-cta"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 50% 100%, color-mix(in srgb, var(--brand) 14%, transparent), transparent)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <Reveal variant="up">
          <h2
            id="sec-cta"
            className="max-w-3xl text-[clamp(2rem,5vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-foreground balance"
          >
            {a.cta.title}
          </h2>
        </Reveal>
        <Reveal variant="fade" delay={0.15}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <MagneticLink
              href={waLink(a.cta.msg)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-7 py-4 text-lg"
            >
              <MessageCircle className="h-5 w-5" aria-hidden />
              {a.cta.button}
            </MagneticLink>
            <a
              href={site.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-[var(--brand)]"
            >
              {a.cta.secondary} <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── Abertura das páginas internas ───────── */
export function PageIntro({ page }: { page: "atuacao" | "casos" | "contato" }) {
  const { a } = useCopy();
  const p = a.pages[page];
  // Sem Reveal: o título é o maior elemento da página (LCP) e precisa aparecer já no HTML.
  return (
    <section
      className="border-b border-border pt-32 pb-16 md:pt-44 md:pb-24"
      aria-labelledby="page-title"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-3xl">
          <SectionLabel>{`${site.credential} · ${p.label}`}</SectionLabel>
          <h1
            id="page-title"
            className="text-heading-xl mt-4 font-semibold tracking-tight text-foreground balance"
          >
            {p.title}
          </h1>
          <div className="divider-brand mt-4 w-24" />
          <p className="mt-5 max-w-2xl !px-0 text-base leading-relaxed text-muted md:text-lg">
            {p.lead}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ───────── Próxima página ───────── */
export function NextPage({ href }: { href: string }) {
  const { a, locale } = useCopy();
  const labels: Record<string, [string, string]> = {
    "/atuacao": ["Atuação", "Expertise"],
    "/trajetoria": ["Trajetória", "Career"],
    "/casos": ["Casos", "Cases"],
    "/contato": ["Contato", "Contact"],
  };
  const [pt, en] = labels[href] ?? ["", ""];
  return (
    <section className="border-b border-border" aria-label={a.next}>
      <Link
        href={href}
        className="group mx-auto flex max-w-6xl flex-col gap-2 px-5 py-16 md:px-8 md:py-24"
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          {a.next}
        </span>
        <span className="inline-flex items-center gap-3 text-[clamp(2.6rem,8vw,6rem)] font-semibold leading-none tracking-[-0.04em] text-foreground transition-colors group-hover:text-[var(--brand)]">
          {locale === "pt" ? pt : en}
          <ArrowRight
            className="h-[0.55em] w-[0.55em] text-[var(--brand)] transition-transform duration-500 group-hover:translate-x-2"
            aria-hidden
          />
        </span>
      </Link>
    </section>
  );
}

/* ───────── Contato completo ───────── */
export function ContactBlock() {
  const { a, locale } = useCopy();
  const s = a.contact;
  return (
    <>
      <section className="border-b border-border py-16 md:py-24" aria-labelledby="sec-intents">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h2
            id="sec-intents"
            className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl"
          >
            {s.intentsTitle}
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {s.intents.map((it, i) => (
              <Card i={i} key={it.label}>
                <a
                  href={waLink(it.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full min-h-[150px] flex-col justify-between rounded-2xl border border-border bg-surface-elevated p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-[var(--brand)]"
                >
                  <span className="flex items-center justify-between font-mono text-[12px] text-muted">
                    {String(i + 1).padStart(2, "0")}
                    <ArrowUpRight
                      className="h-5 w-5 text-[var(--brand)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                  <span className="mt-8 text-xl font-semibold leading-snug text-foreground">
                    {it.label}
                  </span>
                </a>
              </Card>
            ))}
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-2">
            <div>
              <SectionLabel>{s.direct}</SectionLabel>
              <ul className="mt-4 border-t border-border">
                {(
                  [
                    [s.whatsapp, site.phone, site.whatsapp],
                    [s.email, site.email, `mailto:${site.email}`],
                    [s.linkedin, "/in/thiago-piolaoficial", site.linkedin],
                    [s.cv, "thiagopiola.notion.site", site.cvUrl],
                  ] as const
                ).map(([label, value, href]) => (
                  <li key={label} className="border-b border-border">
                    <a
                      href={href}
                      {...(href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group flex min-h-11 flex-col py-4"
                    >
                      <span className="text-[13px] text-muted">{label}</span>
                      <span className="mt-0.5 text-lg font-semibold text-foreground transition-colors group-hover:text-[var(--brand)] md:text-xl">
                        {value}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionLabel>{s.socialsTitle}</SectionLabel>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 border-t border-border">
                {socialLinks.map((l) => (
                  <li key={l.href} className="border-b border-border">
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer me"
                      className="group flex min-h-11 items-center justify-between py-3.5 font-medium text-foreground hover:text-[var(--brand)]"
                    >
                      {l.label}
                      <ArrowUpRight
                        className="h-4 w-4 text-[var(--brand)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        id="formulario"
        className="border-b border-border bg-surface-elevated py-16 md:py-24"
        aria-labelledby="sec-form"
      >
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <h2
            id="sec-form"
            className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl"
          >
            {s.formTitle}
          </h2>
          <p className="mt-3 !px-0 text-muted">{s.formLead}</p>
          <div className="mt-8">
            <LeadForm />
          </div>
          <p className="mt-6 !px-0 text-[13px] text-muted">{s.notice}</p>
        </div>
      </section>
    </>
  );
}
