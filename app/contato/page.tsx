import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageShell } from "@/components/motion/PageShell";
import { FloatingCta } from "@/components/FloatingCta";
import { ContactBlock, NextPage, PageIntro } from "@/components/authority/Sections";
import { site } from "@/lib/content";

const title = "Contato — Thiago Piola | Farmacêutico CRF/SP 58.519";
const description =
  "Fale com Thiago Piola, farmacêutico CRF/SP 58.519 em Franca/SP: WhatsApp, e-mail, LinkedIn, currículo e redes sociais.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { title, description, url: `${site.url}/contato`, locale: "pt_BR", type: "profile" },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: `${site.url}/contato` },
  robots: { index: true, follow: true },
};

export default function ContatoPage() {
  return (
    <PageShell>
      <main id="conteudo-principal" className="min-h-screen bg-surface text-foreground">
        <Header />
        <PageIntro page="contato" />
        <ContactBlock />
        <NextPage href="/atuacao" />
        <Footer />
        <FloatingCta />
      </main>
    </PageShell>
  );
}
