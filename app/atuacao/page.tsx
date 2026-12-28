import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageShell } from "@/components/motion/PageShell";
import { FloatingCta } from "@/components/FloatingCta";
import {
  Atuacao,
  CtaBand,
  Expertise,
  Industry,
  NextPage,
  PageIntro,
} from "@/components/authority/Sections";
import { site } from "@/lib/content";

const title = "Atuação — Thiago Piola | Farmacêutico CRF/SP 58.519";
const description =
  "Atuação de Thiago Piola, farmacêutico CRF/SP 58.519: conformidade sanitária (RDC 44/2009, Portaria 344/98), gestão de pessoas e treinamento, gestão de projetos e execução comercial no varejo farmacêutico.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, url: `${site.url}/atuacao`, locale: "pt_BR", type: "profile" },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: `${site.url}/atuacao` },
  robots: { index: true, follow: true },
};

export default function AtuacaoPage() {
  return (
    <PageShell>
      <main id="conteudo-principal" className="min-h-screen bg-surface text-foreground">
        <Header />
        <PageIntro page="atuacao" />
        <Atuacao withMore={false} headless />
        <Expertise />
        <Industry />
        <CtaBand />
        <NextPage href="/trajetoria" />
        <Footer />
        <FloatingCta />
      </main>
    </PageShell>
  );
}
