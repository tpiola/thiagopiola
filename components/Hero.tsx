"use client";

import { useCallback } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Mail, MessageCircle, TrendingUp, ShieldCheck } from "lucide-react";
import { duration, easeLuxury, easeOutExpo } from "@/lib/motion";
import { hero, heroEn, site } from "@/lib/content";
import { trackCta } from "@/lib/analytics";
import { HeroAmbience } from "./motion/HeroAmbience";
import { MagneticLink } from "./motion/MagneticLink";
import { Reveal } from "./motion/Reveal";
import { ProfilePortrait } from "./ProfilePortrait";
import { LinkedinIcon } from "./SocialIcons";
import { useLocale } from "@/lib/i18n";
import { Floating3DShapes, Floating3DShapesLazy } from "./effects/Floating3DShapes";

interface HeroProps {
  sectionType?: "default" | "unified";
}

function useReduced() {
  return useReducedMotion();
}

export function Hero({ sectionType = "default" }: HeroProps) {
  void sectionType;
  const { locale } = useLocale();
  const copy = locale === "pt" ? hero : heroEn;
  const reduce = useReduced();
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const heroY = useTransform(scrollY, [0, 500], [0, 60]);
  const heroScale = useTransform(scrollY, [0, 500], [1, 0.975]);
  const ctaSound = useCallback(() => {
    trackCta("cta_whatsapp_click");
  }, []);

  const portraitY = useTransform(scrollY, [0, 400], [0, -20]);

  return (
    <section
      className="relative min-h-[100dvh] overflow-hidden border-b border-border"
      aria-label={locale === "pt" ? "Hero principal" : "Main hero"}
    >
      <HeroAmbience />
      <Floating3DShapes />
      <Floating3DShapesLazy />

      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] opacity-30 dark:opacity-20"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% 0%, color-mix(in srgb, var(--brand) 35%, transparent), transparent)",
        }}
        aria-hidden
      />

      <motion.div
        style={reduce ? undefined : { opacity: heroOpacity, y: heroY, scale: heroScale }}
        className="relative mx-auto grid min-h-[100dvh] max-w-6xl items-center gap-10 px-5 pb-24 pt-16 lg:grid-cols-[1fr_minmax(220px,280px)] lg:gap-12 md:px-8 md:pt-16"
      >
        <div className="flex flex-col justify-center pt-6 sm:pt-0 hero-content hero-gap-mobile">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: -12, scale: 0.95 }}
              animate={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.05, duration: 0.5, ease: easeOutExpo }}
              className="badge w-fit glow-subtle brand-check-0031b4"
            >
              <span className="dot-pulse" />
              <span>{site.credential} &middot; {site.location}</span>
            </motion.div>
          </div>
          <motion.h1
            className="text-[clamp(2.2rem,7vw,4.5rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-foreground"
            initial={reduce ? false : { opacity: 0 }}
            animate={reduce ? undefined : { opacity: 1 }}
            transition={{ delay: 0.12, duration: 0.7, ease: easeLuxury }}
          >
            <motion.span
              className="block"
              initial={reduce ? false : { opacity: 0, y: 50, filter: "blur(12px)" }}
              animate={reduce ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.15, duration: duration.slow, ease: easeLuxury }}
            >
              Thiago Biasoli Garcia Piola
            </motion.span>
          </motion.h1>

          <motion.div
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6, ease: easeOutExpo }}
          >
            <span className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-foreground md:text-xl">
              <ShieldCheck className="h-5 w-5 text-[var(--brand)]" aria-hidden />
              {copy.subtitleBefore}
            </span>
            <span className="hidden h-5 w-px bg-border sm:block" aria-hidden />
            <span className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-foreground md:text-xl">
              <TrendingUp className="h-5 w-5 text-[var(--brand)]" aria-hidden />
              {copy.subtitleAfter}
            </span>
          </motion.div>

          <motion.div
            className="mt-6 max-w-2xl !px-0"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.6, ease: easeOutExpo }}
          >
            <p className="text-[16px] leading-relaxed text-muted md:text-[18px]">
              {copy.description}
            </p>
          </motion.div>


          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6, ease: easeOutExpo }}
          >
            <MagneticLink href={site.linkedin} target="_blank" rel="noopener noreferrer"
              className="btn-primary group relative overflow-hidden text-lg px-7 py-4" onClick={() => trackCta("cta_linkedin_click")}>
              <span className="gradient-shift pointer-events-none absolute inset-0 opacity-20" aria-hidden />
              <LinkedinIcon className="relative h-5 w-5" aria-hidden />
              <span className="relative">{copy.ctaPrincipal}</span>
            </MagneticLink>
            <MagneticLink href={site.whatsapp} target="_blank" rel="noopener noreferrer"
              className="btn-secondary group relative overflow-hidden border-glow text-lg"
              onClick={ctaSound}
              aria-label={locale === "pt" ? "Contato via WhatsApp" : "Contact via WhatsApp"}>
              <MessageCircle className="relative h-5 w-5" aria-hidden />
              <span className="relative">WhatsApp</span>
            </MagneticLink>
            <MagneticLink href="#contato"
              className="btn-secondary group relative overflow-hidden border-glow text-lg"
              aria-label={locale === "pt" ? "Pedir contato pelo formulário" : "Request contact via form"}>
              <Mail className="relative h-5 w-5" aria-hidden />
              <span className="relative">{locale === "pt" ? "Pedir contato" : "Request contact"}</span>
            </MagneticLink>
          </motion.div>



          <Reveal delay={0.65} variant="fade">
            <p className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted">
              <span className="inline-flex items-center gap-2 font-medium text-foreground">
                <TrendingUp className="h-4 w-4 text-[var(--brand)]" aria-hidden />
                {locale === "pt" ? "Fundador de" : "Founder of"}
              </span>
              {[
                { href: site.reidasvendas, label: "Rei das Vendas" },
                { href: "https://www.saudegpt.com", label: "SaúdeGPT" },
                { href: "https://www.thiagolab.com", label: "Thiago Lab" },
              ].map((item) => (
                <span key={item.href} className="inline-flex items-center">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center font-medium text-[var(--brand)] underline decoration-[var(--brand)]/30 underline-offset-4 transition-colors hover:decoration-[var(--brand)]"
                  >
                    {item.label}
                  </a>
                </span>
              ))}
            </p>
          </Reveal>
        </div>

        <motion.div
          className="hidden lg:block"
          style={reduce ? undefined : { y: portraitY }}
        >
          <div className="float-subtle">
            <ProfilePortrait />
          </div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:flex flex-col items-center gap-2 lg:left-[40%]"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }} aria-hidden>
          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.22em] text-muted/40">
            {locale === "pt" ? "Role para explorar" : "Scroll to explore"}
          </span>
          <motion.div className="flex h-9 w-5 items-start justify-center rounded-full border border-border p-1.5"
            animate={{ y: [0, 7, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}>
            <span className="h-1.5 w-0.5 rounded-full bg-muted" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
