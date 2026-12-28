import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageShell } from "@/components/motion/PageShell";
import { FloatingCta } from "@/components/FloatingCta";
import { Cases, CtaBand, NextPage, PageIntro } from "@/components/authority/Sections";
import { site } from "@/lib/content";

const title = "Casos — Thiago Piola | Farmacêutico CRF/SP 58.519";
const description =
  "Casos reais de farmácia conduzidos por Thiago Piola: acompanhamento pós-dispensação, orientação padronizada de suspensões e termolábeis, leitura competitiva de preço e mix e gestão da equipe de loja.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, url: `${site.url}/casos`, locale: "pt_BR", type: "profile" },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: `${site.url}/casos` },
  robots: { index: true, follow: true },
};

export default function CasosPage() {
  return (
    <PageShell>
      <main id="conteudo-principal" className="min-h-screen bg-surface text-foreground">
        <Header />
        <PageIntro page="casos" />
        <Cases headless />
        <CtaBand />
        <NextPage href="/contato" />
        <Footer />
        <FloatingCta />
      </main>
    </PageShell>
  );
}
