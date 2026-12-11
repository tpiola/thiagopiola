"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useRef, type PointerEvent } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { links, wa, type Copy } from "@/lib/content";
import { useCopy } from "./useCopy";
import { Magnetic } from "./Magnetic";
import { CountUp } from "./CountUp";
import { SocialList } from "./SiteShell";

/* luz que segue o cursor dentro do cartão */
function spotlight(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/** Divide um texto em palavras animadas (entrada da página). */
function Words({ text, start = 0, step = 55 }: { text: string; start?: number; step?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span className="pf-w">
            <span style={{ ["--d" as string]: `${start + i * step}ms` }}>{w}</span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

/* ═════════ HOME ═════════ */

export function Hero() {
  const c = useCopy();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "28%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0.15]);

  // inclinação 3D do retrato seguindo o mouse
  const rx = useSpring(0, { stiffness: 150, damping: 15 });
  const ry = useSpring(0, { stiffness: 150, damping: 15 });
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 14);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
  };
  const untilt = () => {
    rx.set(0);
    ry.set(0);
  };

  const counts = c.hero.lines.map((l) => l.split(" ").length);
  const starts = counts.map((_, i) => counts.slice(0, i).reduce((a, b) => a + b, 0));
  const total = counts.reduce((a, b) => a + b, 0);

  return (
    <section className="pf-hero" ref={ref} aria-labelledby="pf-title">
      <div className="pf-hero-glow" aria-hidden />
      <div className="pf-grid-bg" aria-hidden />
      <div className="pf-wrap pf-hero-grid">
        <motion.div style={{ opacity: fade }} className="pf-hero-copy">
          <p className="pf-kicker pf-in" style={{ ["--d" as string]: "0ms" }}>
            <span className="pf-dot" aria-hidden />
            {c.hero.kicker}
          </p>
          <h1 id="pf-title" className="pf-h1">
            {c.hero.lines.map((line, i) => (
              <span className="pf-line" key={line}>
                <Words text={line} start={starts[i] * 45} step={45} />
              </span>
            ))}
            <span className="pf-line">
              <em>
                <Words text={c.hero.accent} start={total * 45 + 60} step={60} />
              </em>
            </span>
          </h1>
          <ul className="pf-hero-skills" aria-label={c.expertise.kicker}>
            {c.hero.skills.map((sk, i) => (
              <li key={sk} className="pf-in" style={{ ["--d" as string]: `${480 + i * 70}ms` }}>
                {sk}
              </li>
            ))}
          </ul>
          <p className="pf-lead pf-in" style={{ ["--d" as string]: "620ms" }}>
            {c.hero.lead}
          </p>
          <div className="pf-hero-ctas pf-in" style={{ ["--d" as string]: "740ms" }}>
            <Magnetic>
              <a
                className="pf-btn"
                href={wa(c.hero.primaryMsg)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={17} aria-hidden />
                {c.hero.primary}
              </a>
            </Magnetic>
            <Magnetic>
              <Link className="pf-btn pf-btn-ghost" href="/casos">
                {c.hero.secondary}
                <ArrowRight size={16} aria-hidden />
              </Link>
            </Magnetic>
          </div>
        </motion.div>

        <motion.figure className="pf-portrait" style={{ y }}>
          <div className="pf-portrait-stage" onPointerMove={tilt} onPointerLeave={untilt}>
            <motion.div className="pf-portrait-frame" style={{ rotateX: rx, rotateY: ry }}>
              <span className="pf-ring" aria-hidden />
              <div className="pf-portrait-clip">
                <Image
                  src="/images/profile.jpg"
                  alt={c.hero.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 900px) 200px, 280px"
                  className="pf-portrait-img"
                />
              </div>
            </motion.div>
          </div>
          <figcaption className="pf-badge">
            <span className="pf-badge-star" aria-hidden>
              ✦
            </span>
            {c.hero.badge}
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}

export function Proof() {
  const c = useCopy();
  return (
    <section className="pf-proof" aria-label={c.proof[0].label}>
      <div className="pf-wrap pf-proof-grid">
        {c.proof.map((p) => (
          <div className="pf-proof-item rv" key={p.label}>
            <strong>
              <CountUp value={p.value} prefix={p.prefix} suffix={p.suffix} />
            </strong>
            <span>{p.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Palavras que acendem conforme a rolagem. */
export function Manifesto() {
  const c = useCopy();
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = c.manifesto.split(" ");
  return (
    <section className="pf-section pf-manifesto" aria-label="Manifesto">
      <div className="pf-wrap">
        <p ref={ref} className="pf-manifesto-text">
          {words.map((w, i) => (
            <LitWord
              key={`${w}-${i}`}
              word={w}
              i={i}
              n={words.length}
              progress={scrollYProgress}
              reduce={!!reduce}
            />
          ))}
        </p>
      </div>
    </section>
  );
}

function LitWord({
  word,
  i,
  n,
  progress,
  reduce,
}: {
  word: string;
  i: number;
  n: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const opacity = useTransform(progress, [i / n, (i + 1) / n], [reduce ? 1 : 0.42, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{word}</motion.span>{" "}
    </>
  );
}

export function Value({ heading = true }: { heading?: boolean }) {
  const c = useCopy();
  const v = c.value;
  return (
    <section className="pf-section" aria-labelledby="pf-value">
      <div className="pf-wrap">
        {heading && (
          <header className="pf-head">
            <p className="pf-kicker rv">{v.kicker}</p>
            <h2 id="pf-value" className="pf-h2 rv-clip">
              {v.title}
            </h2>
          </header>
        )}
        {!heading && (
          <h2 id="pf-value" className="pf-sr">
            {v.title}
          </h2>
        )}
        <div className="pf-pillars">
          {v.items.map((it) => (
            <article key={it.n} className="pf-card rv-s" onPointerMove={spotlight}>
              <span className="pf-card-n">{it.n}</span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
              <ul className="pf-tags">
                {it.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Expertise() {
  const c = useCopy();
  const e = c.expertise;
  return (
    <section className="pf-section pf-expertise" aria-labelledby="pf-expertise">
      <div className="pf-wrap">
        <header className="pf-head">
          <p className="pf-kicker rv">{e.kicker}</p>
          <h2 id="pf-expertise" className="pf-h2 rv-clip">
            {e.title}
          </h2>
        </header>
        <ol className="pf-exp-list">
          {e.items.map((it, i) => (
            <li key={it.title} className="pf-exp rv-l" onPointerMove={spotlight}>
              <span className="pf-exp-i">{String(i + 1).padStart(2, "0")}</span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Explore({ exclude }: { exclude?: string }) {
  const c = useCopy();
  const items = c.explore.items.filter((i) => i.href !== exclude);
  return (
    <section className="pf-section pf-explore" aria-label={c.explore.kicker}>
      <div className="pf-wrap">
        <p className="pf-kicker rv">{c.explore.kicker}</p>
        <ul className="pf-explore-list">
          {items.map((it, i) => (
            <li key={it.href} className="rv-l">
              <Link href={it.href} className="pf-explore-link">
                <span className="pf-explore-i">{String(i + 1).padStart(2, "0")}</span>
                <span className="pf-explore-t">{it.title}</span>
                <span className="pf-explore-d">{it.text}</span>
                <ArrowUpRight className="pf-explore-a" size={28} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CtaBand() {
  const c = useCopy();
  return (
    <section className="pf-cta" aria-labelledby="pf-cta">
      <div className="pf-cta-glow" aria-hidden />
      <div className="pf-wrap pf-cta-in">
        <h2 id="pf-cta" className="pf-h2 rv-clip">
          {c.cta.title}
        </h2>
        <div className="pf-cta-actions rv">
          <Magnetic>
            <a
              className="pf-btn pf-btn-lg"
              href={wa(c.cta.msg)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={19} aria-hidden />
              {c.cta.button}
            </a>
          </Magnetic>
          <a className="pf-link" href={links.cv} target="_blank" rel="noopener noreferrer">
            {c.cta.secondary} <ArrowUpRight size={15} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ═════════ PÁGINAS INTERNAS ═════════ */

type PageKey = keyof Copy["pages"];

export function PageIntro({ page }: { page: PageKey }) {
  const c = useCopy();
  const p = c.pages[page];
  return (
    <section className="pf-intro" aria-labelledby="pf-page-title">
      <div className="pf-hero-glow pf-intro-glow" aria-hidden />
      <div className="pf-wrap">
        <p className="pf-kicker pf-in" style={{ ["--d" as string]: "0ms" }}>
          <span className="pf-dot" aria-hidden />
          {p.kicker}
        </p>
        <h1 id="pf-page-title" className="pf-h1 pf-h1-page">
          <span className="pf-line">
            <Words text={p.title} start={60} step={50} />
          </span>
        </h1>
        <p className="pf-lead pf-in" style={{ ["--d" as string]: "380ms" }}>
          {p.lead}
        </p>
      </div>
    </section>
  );
}

export function NextPage({ href }: { href: string }) {
  const c = useCopy();
  const item = c.explore.items.find((i) => i.href === href);
  if (!item) return null;
  return (
    <section className="pf-next" aria-label={c.next}>
      <Link href={href} className="pf-wrap pf-next-link">
        <span className="pf-mono-label">{c.next}</span>
        <span className="pf-next-t">
          {item.title}
          <ArrowRight className="pf-next-a" aria-hidden />
        </span>
      </Link>
    </section>
  );
}

/** Competências: faixa em movimento + lista detalhada. */
export function Skills() {
  const c = useCopy();
  const s = c.skills;
  const all = s.groups.flatMap((g) => g.chips);
  const half = Math.ceil(all.length / 2);
  return (
    <section className="pf-section pf-skills-sec" aria-labelledby="pf-skills">
      <div className="pf-wrap">
        <header className="pf-head">
          <p className="pf-kicker rv">{s.kicker}</p>
          <h2 id="pf-skills" className="pf-h2 rv-clip">
            {s.title}
          </h2>
        </header>
      </div>
      <div className="pf-marquee" aria-hidden>
        {[all.slice(0, half), all.slice(half)].map((row, r) => (
          <div className="pf-marquee-row" data-reverse={r === 1} key={r}>
            {[0, 1].map((k) => (
              <div className="pf-marquee-track" key={k}>
                {row.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="pf-wrap pf-skills">
        {s.groups.map((g, i) => (
          <div className="pf-skill rv-l" key={g.kicker}>
            <span className="pf-skill-i">{String(i + 1).padStart(2, "0")}</span>
            <div className="pf-skill-head">
              <p className="pf-mono-label">{g.kicker}</p>
              <h3>{g.title}</h3>
            </div>
            <ul className="pf-tags">
              {g.chips.map((ch) => (
                <li key={ch}>{ch}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Industry() {
  const c = useCopy();
  const s = c.industry;
  return (
    <section className="pf-section pf-industry" aria-labelledby="pf-industry">
      <div className="pf-wrap pf-industry-grid">
        <header>
          <p className="pf-kicker rv">{s.kicker}</p>
          <h2 id="pf-industry" className="pf-h3 rv-clip">
            {s.title}
          </h2>
          <p className="pf-sub rv">{s.lead}</p>
        </header>
        <ol className="pf-formats">
          {s.items.map(([t, d]) => (
            <li key={t} className="rv">
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function ContactBlock() {
  const c = useCopy();
  const s = c.contact;
  return (
    <section className="pf-section pf-contact" aria-labelledby="pf-intents">
      <div className="pf-contact-glow" aria-hidden />
      <div className="pf-wrap">
        <h2 id="pf-intents" className="pf-h3 rv-clip">
          {s.intentsTitle}
        </h2>
        <div className="pf-intents">
          {s.intents.map((it, i) => (
            <a
              key={it.label}
              className="pf-intent rv-s"
              href={wa(it.msg)}
              target="_blank"
              rel="noopener noreferrer"
              onPointerMove={spotlight}
            >
              <span className="pf-intent-i">{String(i + 1).padStart(2, "0")}</span>
              <span className="pf-intent-l">{it.label}</span>
              <ArrowUpRight className="pf-intent-a" size={22} aria-hidden />
            </a>
          ))}
        </div>

        <div className="pf-contact-cols">
          <div className="rv">
            <p className="pf-mono-label">{s.direct}</p>
            <ul className="pf-direct">
              <li>
                <a href={wa(c.navCtaMsg)} target="_blank" rel="noopener noreferrer">
                  <span>{s.whatsapp}</span>
                  <strong>{links.phone}</strong>
                </a>
              </li>
              <li>
                <a href={`mailto:${links.email}`}>
                  <span>{s.email}</span>
                  <strong>{links.email}</strong>
                </a>
              </li>
            </ul>
          </div>
          <div className="rv">
            <p className="pf-mono-label">{s.socialsTitle}</p>
            <SocialList big />
          </div>
        </div>
        <p className="pf-notice rv">{s.notice}</p>
      </div>
    </section>
  );
}
