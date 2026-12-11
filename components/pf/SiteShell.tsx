"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { useLocale } from "@/lib/i18n";
import { links, socials, wa } from "@/lib/portfolio";
import { useCopy } from "./useCopy";
import { Magnetic } from "./Magnetic";
import "./pf.css";

const EASE = [0.76, 0, 0.24, 1] as const;

/** Casca de todas as páginas: navegação, transição entre páginas e rodapé. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <div className="pf">
        <Curtain />
        <Nav />
        <main id="conteudo-principal">{children}</main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}

/* ───────── Logo ───────── */
export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className="pf-brand-in">
      <span className="pf-logo">
        <Image src="/logo.png" alt="" width={40} height={40} priority />
      </span>
      {!compact && (
        <span className="pf-brand-txt">
          <span className="pf-brand-name">Thiago Piola</span>
          <span className="pf-brand-crf">CRF/SP 58.519</span>
        </span>
      )}
    </span>
  );
}

/* ───────── Transição entre páginas (cortina) ───────── */
type Phase = "idle" | "cover" | "reveal";

function Curtain() {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const c = useCopy();
  const [phase, setPhase] = useState<Phase>("idle");
  const [label, setLabel] = useState("");
  const pending = useRef<string | null>(null);

  // Intercepta cliques em links internos para cobrir a tela antes de trocar de página.
  useEffect(() => {
    if (reduce) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return; // âncora na mesma página
      e.preventDefault();
      const match = [...c.nav, { href: "/", label: c.menu.home }].find(
        (n) => n.href === url.pathname,
      );
      setLabel(match?.label ?? "");
      pending.current = url.pathname + url.search + url.hash;
      setPhase("cover");
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [reduce, c]);

  // Nova página montada: volta ao topo e revela.
  useEffect(() => {
    if (phase !== "cover" || pending.current) return;
    window.__lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    setPhase("reveal");
  }, [pathname, phase]);

  const onCovered = () => {
    if (phase !== "cover" || !pending.current) return;
    const to = pending.current;
    pending.current = null;
    router.push(to, { scroll: true });
  };

  return (
    <AnimatePresence>
      {phase !== "idle" && (
        <motion.div className="pf-curtain" aria-hidden key="curtain">
          <motion.div
            className="pf-curtain-a"
            initial={{ y: "100%" }}
            animate={{ y: phase === "cover" ? "0%" : "-100%" }}
            transition={{ duration: 0.6, ease: EASE, delay: phase === "reveal" ? 0.08 : 0 }}
          />
          <motion.div
            className="pf-curtain-b"
            initial={{ y: "100%" }}
            animate={{ y: phase === "cover" ? "0%" : "-100%" }}
            transition={{ duration: 0.6, ease: EASE, delay: phase === "cover" ? 0.08 : 0.16 }}
            onAnimationComplete={() => (phase === "cover" ? onCovered() : setPhase("idle"))}
          >
            <motion.span
              className="pf-curtain-label"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: phase === "cover" ? 1 : 0, y: phase === "cover" ? 0 : -24 }}
              transition={{ duration: 0.4, ease: EASE, delay: phase === "cover" ? 0.25 : 0 }}
            >
              <Brand compact />
              {label}
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ───────── Navegação ───────── */
function Nav() {
  const c = useCopy();
  const { locale, setLocale } = useLocale();
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 24));

  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    document.documentElement.classList.toggle("pf-lock", open);
  }, [open]);

  return (
    <>
      <header className="pf-nav" data-solid={solid || open}>
        <div className="pf-wrap pf-nav-in">
          <Link href="/" className="pf-brand">
            <Brand />
          </Link>
          <nav aria-label={locale === "pt" ? "Principal" : "Main"} className="pf-nav-links">
            {c.nav.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  data-active={active}
                >
                  {active && (
                    <motion.span
                      layoutId="pf-nav-pill"
                      className="pf-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="pf-nav-label">{l.label}</span>
                </Link>
              );
            })}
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
            <Magnetic>
              <a
                className="pf-btn pf-btn-sm pf-nav-wa"
                href={wa(c.navCtaMsg)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={15} aria-hidden />
                {c.navCta}
              </a>
            </Magnetic>
            <button
              type="button"
              className="pf-burger"
              aria-expanded={open}
              aria-controls="pf-menu"
              aria-label={open ? c.menu.close : c.menu.open}
              onClick={() => setOpen((v) => !v)}
            >
              <i />
              <i />
            </button>
          </div>
        </div>
        <motion.div className="pf-progress" style={{ scaleX: progress }} aria-hidden />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="pf-menu"
            className="pf-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <nav className="pf-wrap pf-menu-links" aria-label={locale === "pt" ? "Menu" : "Menu"}>
              {[{ href: "/", label: c.menu.home }, ...c.nav].map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.18 + i * 0.06 }}
                >
                  <Link href={l.href} aria-current={pathname === l.href ? "page" : undefined}>
                    <span className="pf-menu-i">{String(i).padStart(2, "0")}</span>
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              className="pf-wrap pf-menu-foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <a
                className="pf-btn"
                href={wa(c.navCtaMsg)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={17} aria-hidden />
                {c.hero.primary}
              </a>
              <SocialList limit={5} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ───────── Redes sociais ───────── */
export function SocialList({ limit, big = false }: { limit?: number; big?: boolean }) {
  const list = limit ? socials.slice(0, limit) : socials;
  return (
    <ul className={big ? "pf-socials pf-socials-big" : "pf-socials"}>
      {list.map((s) => (
        <li key={s.href}>
          <a href={s.href} target="_blank" rel="noopener noreferrer me">
            <span>{s.label}</span>
            <ArrowUpRight size={big ? 18 : 13} aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ───────── Rodapé ───────── */
function Footer() {
  const c = useCopy();
  const f = c.footer;
  return (
    <footer className="pf-footer">
      <div className="pf-wrap pf-footer-grid">
        <div className="pf-footer-brand">
          <Brand />
          <p>{f.line}</p>
          <a className="pf-footer-crf" href={links.crf} target="_blank" rel="noopener noreferrer">
            {f.crf} <ArrowUpRight size={13} aria-hidden />
          </a>
        </div>
        <nav aria-label={f.pages} className="pf-footer-col">
          <p className="pf-mono-label">{f.pages}</p>
          <Link href="/">{c.menu.home}</Link>
          {c.nav.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
          <Link href="/privacidade">{f.privacy}</Link>
        </nav>
        <div className="pf-footer-col">
          <p className="pf-mono-label">{f.socials}</p>
          <SocialList />
        </div>
        <div className="pf-footer-col">
          <p className="pf-mono-label">{f.contact}</p>
          <a href={wa(c.navCtaMsg)} target="_blank" rel="noopener noreferrer">
            WhatsApp {links.phone}
          </a>
          <a href={`mailto:${links.email}`}>{links.email}</a>
          <a href="#conteudo-principal">{f.top} ↑</a>
        </div>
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
