"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, MessageCircle } from "lucide-react";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { useLocale } from "@/lib/i18n";
import { copy, links, wa, type Copy } from "@/lib/portfolio";
import { Journey } from "./Journey";
import { Cases } from "./Cases";
import "./pf.css";

export function Portfolio() {
  const { locale } = useLocale();
  const c = copy[locale];

  return (
    <SmoothScroll>
      <div className="pf">
        <Nav c={c} />
        <main id="conteudo-principal">
          <Hero c={c} />
          <Proof c={c} />
          <Pillars c={c} />
          <Journey c={c} />
          <Cases c={c} />
          <Skills c={c} />
          <Industry c={c} />
          <Contact c={c} />
        </main>
        <Footer c={c} />
      </div>
    </SmoothScroll>
  );
}

/* ───────── Nav ───────── */
export function Nav({ c }: { c: Copy }) {
  const { locale, setLocale } = useLocale();
  const { scrollY, scrollYProgress } = useScroll();
  const [solid, setSolid] = useState(false);
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 24));

  return (
    <header className="pf-nav" data-solid={solid}>
      <div className="pf-wrap pf-nav-in">
        <a href="#top" className="pf-brand">
          <span className="pf-brand-name">Thiago Piola</span>
          <span className="pf-brand-crf">CRF/SP 58.519</span>
        </a>
        <nav aria-label={locale === "pt" ? "Principal" : "Main"} className="pf-nav-links">
          {c.nav.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="pf-nav-actions">
          <button
            type="button"
            className="pf-lang"
            onClick={() => setLocale(locale === "pt" ? "en" : "pt")}
            aria-label={`${c.lang} · ${c.langLabel}`}
          >
            {c.lang}
          </button>
          <a
            className="pf-btn pf-btn-sm"
            href={wa(c.navCtaMsg)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={15} aria-hidden />
            {c.navCta}
          </a>
        </div>
      </div>
      <motion.div className="pf-progress" style={{ scaleX: progress }} aria-hidden />
    </header>
  );
}

/* ───────── Hero ───────── */
function Hero({ c }: { c: Copy }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0.2]);

  return (
    <section className="pf-hero" id="top" ref={ref} aria-labelledby="pf-title">
      <div className="pf-hero-glow" aria-hidden />
      <div className="pf-wrap pf-hero-grid">
        <motion.div style={{ opacity: fade }} className="pf-hero-copy">
          <p className="pf-kicker pf-in" style={{ ["--d" as string]: "0ms" }}>
            <span className="pf-dot" aria-hidden />
            {c.hero.kicker}
          </p>
          <h1 id="pf-title" className="pf-h1">
            {c.hero.lines.map((line, i) => (
              <span className="pf-line" key={line}>
                <span style={{ ["--d" as string]: `${i * 90}ms` }}>{line}</span>
              </span>
            ))}
            <span className="pf-line">
              <em style={{ ["--d" as string]: "200ms" }}>{c.hero.accent}</em>
            </span>
          </h1>
          <p className="pf-lead pf-in" style={{ ["--d" as string]: "380ms" }}>
            {c.hero.lead}
          </p>
          <div className="pf-hero-ctas pf-in" style={{ ["--d" as string]: "480ms" }}>
            <a
              className="pf-btn"
              href={wa(c.hero.primaryMsg)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} aria-hidden />
              {c.hero.primary}
            </a>
            <a className="pf-btn pf-btn-ghost" href="#trajetoria">
              {c.hero.secondary}
              <ArrowDown size={16} aria-hidden />
            </a>
          </div>
        </motion.div>

        <motion.figure className="pf-portrait" style={{ y }}>
          <div className="pf-portrait-frame">
            <Image
              src="/images/profile.jpg"
              alt={c.hero.portraitAlt}
              fill
              priority
              sizes="(max-width: 900px) 78vw, 420px"
              className="pf-portrait-img"
            />
          </div>
          <figcaption className="pf-badge">
            <span className="pf-badge-star" aria-hidden>
              ✦
            </span>
            {c.hero.badge}
          </figcaption>
        </motion.figure>
      </div>
      <a href="#prova" className="pf-scroll" aria-label={c.hero.scroll}>
        <span>{c.hero.scroll}</span>
        <i aria-hidden />
      </a>
    </section>
  );
}

/* ───────── Proof ───────── */
function Proof({ c }: { c: Copy }) {
  return (
    <section id="prova" className="pf-proof" aria-label={c.proof[0].label}>
      <div className="pf-wrap pf-proof-grid">
        {c.proof.map((p, i) => (
          <div className="pf-proof-item rv" key={p.value} style={{ ["--i" as string]: i }}>
            <strong>{p.value}</strong>
            <span>{p.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────── Pillars ───────── */
function spotlight(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

function Pillars({ c }: { c: Copy }) {
  const p = c.pillars;
  return (
    <section id="atuacao" className="pf-section" aria-labelledby="pf-pillars">
      <div className="pf-wrap">
        <header className="pf-head">
          <p className="pf-kicker rv">{p.kicker}</p>
          <h2 id="pf-pillars" className="pf-h2 rv-clip">
            {p.title}
          </h2>
          <p className="pf-sub rv">{p.lead}</p>
        </header>
        <div className="pf-pillars">
          {p.items.map((it) => (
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

/* ───────── Skills ───────── */
function Skills({ c }: { c: Copy }) {
  const s = c.skills;
  return (
    <section id="competencias" className="pf-section" aria-labelledby="pf-skills">
      <div className="pf-wrap">
        <header className="pf-head">
          <p className="pf-kicker rv">{s.kicker}</p>
          <h2 id="pf-skills" className="pf-h2 rv-clip">
            {s.title}
          </h2>
        </header>
        <div className="pf-skills">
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
      </div>
    </section>
  );
}

/* ───────── Industry ───────── */
function Industry({ c }: { c: Copy }) {
  const s = c.industry;
  return (
    <section id="industria" className="pf-section pf-industry" aria-labelledby="pf-industry">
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

/* ───────── Contact ───────── */
function Contact({ c }: { c: Copy }) {
  const s = c.contact;
  return (
    <section id="contato" className="pf-section pf-contact" aria-labelledby="pf-contact">
      <div className="pf-contact-glow" aria-hidden />
      <div className="pf-wrap">
        <p className="pf-kicker rv">{s.kicker}</p>
        <h2 id="pf-contact" className="pf-display rv-clip">
          {s.title}
        </h2>
        <p className="pf-sub rv">{s.lead}</p>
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
        <div className="pf-contact-alt rv">
          <span>{s.or}</span>
          <a href={`mailto:${links.email}`}>
            {s.email} <ArrowUpRight size={14} aria-hidden />
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
            {s.linkedin} <ArrowUpRight size={14} aria-hidden />
          </a>
          <a href={links.cv} target="_blank" rel="noopener noreferrer">
            {s.cv} <ArrowUpRight size={14} aria-hidden />
          </a>
        </div>
        <p className="pf-notice rv">{s.notice}</p>
      </div>
    </section>
  );
}

/* ───────── Footer ───────── */
export function Footer({ c }: { c: Copy }) {
  const f = c.footer;
  return (
    <footer className="pf-footer">
      <div className="pf-wrap pf-footer-row">
        <p>{f.line}</p>
        <nav aria-label="Rodapé" className="pf-footer-links">
          <a href={links.crf} target="_blank" rel="noopener noreferrer">
            {f.crf}
          </a>
          <Link href="/privacidade">{f.privacy}</Link>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={links.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href="#top">{f.top} ↑</a>
        </nav>
      </div>
      <div className="pf-wordmark" aria-hidden>
        Thiago Piola
      </div>
      <p className="pf-wrap pf-copy">
        © {new Date().getFullYear()} Thiago Biasoli Garcia Piola · {f.rights}
      </p>
    </footer>
  );
}
