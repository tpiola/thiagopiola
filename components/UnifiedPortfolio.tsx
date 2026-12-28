"use client";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Trajetoria } from "@/components/Trajetoria";
import { PageShell } from "@/components/motion/PageShell";
import {
  Atuacao,
  Cases,
  CtaBand,
  Expertise,
  Faq,
  ProofStrip,
} from "@/components/authority/Sections";
import { FloatingCta } from "./FloatingCta";

/**
 * Home — ordem pensada para quem decide contratação:
 * quem é → credenciais verificáveis → o que entrega → competências →
 * prova em casos reais → trajetória → perguntas diretas → conversa.
 */
export function UnifiedPortfolio() {
  return (
    <PageShell>
      <main
        id="conteudo-principal"
        className="min-h-screen bg-surface text-foreground font-sans selection:bg-[var(--brand)] selection:text-white"
      >
        <Header />
        <Hero sectionType="unified" />
        <ProofStrip />
        <Atuacao />
        <Expertise />
        <Cases limit={2} />
        <Trajetoria />
        <Faq />
        <CtaBand />
        <Footer />
        <FloatingCta />
      </main>
    </PageShell>
  );
}
