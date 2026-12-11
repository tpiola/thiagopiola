import { CtaBand, Industry, NextPage, PageIntro, Skills, Value } from "@/components/pf/sections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/atuacao",
  "Atuação",
  "Conformidade sanitária, treinamento de equipe e leitura da operação para drogarias e redes. RDC 44/2009, Portaria 344/98, indicadores e atendimento consultivo.",
);

export default function AtuacaoPage() {
  return (
    <>
      <PageIntro page="atuacao" />
      <Value heading={false} />
      <Skills />
      <Industry />
      <CtaBand />
      <NextPage href="/trajetoria" />
    </>
  );
}
