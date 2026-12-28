"use client";

import { useCallback } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";
import { duration, easeLuxury, easeOutExpo } from "@/lib/motion";
import { hero, heroEn, site } from "@/lib/content";
import { trackCta } from "@/lib/analytics";
import { HeroAmbience } from "./motion/HeroAmbience";
import { MagneticLink } from "./motion/MagneticLink";
import { ProfilePortrait } from "./ProfilePortrait";
import { LinkedinIcon } from "./SocialIcons";
import { useLocale } from "@/lib/i18n";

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
          <h1 className="text-[clamp(2.2rem,7vw,4.5rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-foreground">
            <motion.span
              className="block"
              initial={reduce ? false : { y: 24, filter: "blur(8px)" }}
              animate={reduce ? undefined : { y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.15, duration: duration.slow, ease: easeLuxury }}
            >
              Thiago Biasoli Garcia Piola
            </motion.span>
          </h1>

          <motion.p
            className="mt-6 text-[clamp(1.35rem,2.6vw,1.9rem)] font-semibold leading-snug tracking-tight text-foreground"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6, ease: easeOutExpo }}
          >
            {copy.statement}
          </motion.p>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label={locale === "pt" ? "Competências centrais" : "Core skills"}>
            {copy.pillars.map((p, i) => (
              <motion.li
                key={p}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={reduce ? undefined : { opacity: 1, y: 0 }}
                transition={{ delay: 0.38 + i * 0.06, duration: 0.5, ease: easeOutExpo }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--brand)]/25 bg-[color-mix(in_srgb,var(--brand)_8%,transparent)] px-3.5 py-1.5 text-[14px] font-medium text-foreground"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--brand)]" aria-hidden />
                {p}
              </motion.li>
            ))}
          </ul>

          <motion.div
            className="mt-6 max-w-2xl !px-0"
            initial={reduce ? false : { y: 16 }}
            animate={reduce ? undefined : { y: 0 }}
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
            <MagneticLink href={site.whatsapp} target="_blank" rel="noopener noreferrer"
              className="btn-primary group relative overflow-hidden text-lg px-7 py-4"
              onClick={ctaSound}
              aria-label={locale === "pt" ? "Conversar com Thiago Piola no WhatsApp" : "Chat with Thiago Piola on WhatsApp"}>
              <span className="gradient-shift pointer-events-none absolute inset-0 opacity-20" aria-hidden />
              <MessageCircle className="relative h-5 w-5" aria-hidden />
              <span className="relative">{locale === "pt" ? "Conversar no WhatsApp" : "Chat on WhatsApp"}</span>
            </MagneticLink>
            <MagneticLink href="/casos"
              className="btn-secondary group relative overflow-hidden border-glow text-lg">
              <span className="relative">{copy.ctaCases}</span>
              <ArrowRight className="relative h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
            </MagneticLink>
            <MagneticLink href={site.linkedin} target="_blank" rel="noopener noreferrer"
              className="btn-secondary group relative overflow-hidden border-glow text-lg"
              onClick={() => trackCta("cta_linkedin_click")}>
              <LinkedinIcon className="relative h-5 w-5" aria-hidden />
              <span className="relative">LinkedIn</span>
            </MagneticLink>
          </motion.div>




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
