import { Journey } from "@/components/pf/Journey";
import { CtaBand, NextPage, PageIntro, Recognition } from "@/components/pf/sections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/trajetoria",
  "Trajetória",
  "De 2008 na farmácia hospitalar a mais de 12 anos como responsável técnico em grande rede. Formação em Farmácia (UNIFRAN), dois MBAs em gestão e finalista do Farmacêutico Notável RD Saúde 2025.",
);

export default function TrajetoriaPage() {
  return (
    <>
      <PageIntro page="trajetoria" />
      <Journey />
      <Recognition />
      <CtaBand />
      <NextPage href="/casos" />
    </>
  );
}
