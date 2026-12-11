import { Cases } from "@/components/pf/Cases";
import { CtaBand, NextPage, PageIntro } from "@/components/pf/sections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/casos",
  "Casos",
  "Casos reais de farmácia: acompanhamento pós-dispensação, orientação padronizada de suspensões e termolábeis, leitura competitiva de preço e mix e gestão da equipe de loja.",
);

export default function CasosPage() {
  return (
    <>
      <PageIntro page="casos" />
      <Cases />
      <CtaBand />
      <NextPage href="/contato" />
    </>
  );
}
