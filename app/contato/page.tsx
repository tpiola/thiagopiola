import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageShell } from "@/components/motion/PageShell";
import { site } from "@/lib/content";

const title = "Contato — Thiago Piola | Farmacêutico CRF/SP 58.519";
const description =
  "Fale com Thiago Piola, farmacêutico CRF/SP 58.519 em Franca/SP: WhatsApp, e-mail e LinkedIn.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: `${site.url}/contato`, locale: "pt_BR" },
  twitter: { card: "summary", title, description },
  alternates: { canonical: `${site.url}/contato` },
  robots: { index: true, follow: true },
};

export default function ContatoPage() {
  return (
    <PageShell>
      <main id="conteudo-principal" className="min-h-screen bg-surface text-foreground">
        <Header />
        <section className="mx-auto max-w-6xl px-5 pt-32 pb-4 md:px-8 md:pt-40">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
            {site.credential} · {site.location}
          </p>
          <h1 className="text-heading-xl mt-4 font-semibold tracking-tight text-foreground">Contato</h1>
          <p className="mt-5 max-w-2xl !px-0 text-base leading-relaxed text-muted">
            Para vagas, projetos ou uma conversa sobre operação farmacêutica, o caminho mais rápido é o
            WhatsApp. Também respondo por e-mail e pelo LinkedIn.
          </p>
        </section>
        <Footer />
      </main>
    </PageShell>
  );
}
