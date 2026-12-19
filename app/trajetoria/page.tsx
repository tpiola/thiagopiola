import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Trajetoria } from "@/components/Trajetoria";
import { PageShell } from "@/components/motion/PageShell";
import { site } from "@/lib/content";

const title = "Trajetória — Thiago Piola | Farmacêutico CRF/SP 58.519";
const description =
  "Experiência de Thiago Piola em drogaria e farmácia hospitalar: responsável técnico, gestão de pessoas, compliance ANVISA e execução comercial. Formação em Farmácia, MBAs e IA.";

export const metadata: Metadata = {
  title,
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
        <Footer />
      </main>
    </PageShell>
  );
}
