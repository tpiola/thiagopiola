import { Journey } from "@/components/pf/Journey";
import { CtaBand, NextPage, PageIntro } from "@/components/pf/sections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/trajetoria",
  "Trajetória",
  "De 2008 na farmácia hospitalar a mais de 12 anos como responsável técnico em grande rede. Formação em Farmácia (UNIFRAN), dois MBAs em gestão e Google GEAR.",
);

export default function TrajetoriaPage() {
  return (
    <>
      <PageIntro page="trajetoria" />
      <Journey />
      <CtaBand />
      <NextPage href="/casos" />
    </>
  );
}
