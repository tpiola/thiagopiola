import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Trajetoria } from "@/components/Trajetoria";
import { PageShell } from "@/components/motion/PageShell";
import { FloatingCta } from "@/components/FloatingCta";
import { CtaBand, NextPage } from "@/components/authority/Sections";
import { site } from "@/lib/content";

const title = "Trajetória — Thiago Piola | Farmacêutico CRF/SP 58.519";
const description =
  "Trajetória de Thiago Piola, farmacêutico CRF/SP 58.519: 12 anos de varejo farmacêutico e início na farmácia hospitalar (Hospital Unimed, 2008–2011). Formação em Farmácia (UNIFRAN) e MBAs em gestão.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, url: `${site.url}/trajetoria`, locale: "pt_BR", type: "profile" },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: `${site.url}/trajetoria` },
  robots: { index: true, follow: true },
};

export default function TrajetoriaPage() {
  return (
    <PageShell>
      <main id="conteudo-principal" className="min-h-screen bg-surface text-foreground">
        <Header />
        <Trajetoria asPage />
        <CtaBand />
        <NextPage href="/casos" />
        <Footer />
        <FloatingCta />
      </main>
    </PageShell>
  );
}
