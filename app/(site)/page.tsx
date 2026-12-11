import type { Metadata } from "next";
import { CtaBand, Explore, Hero, Manifesto, Proof, Recognition, Value } from "@/components/pf/sections";

export const metadata: Metadata = {
  title: { absolute: "Thiago Piola | Farmacêutico Responsável Técnico CRF/SP 58.519" },
  description:
    "Farmacêutico responsável técnico em grande rede há mais de 12 anos e finalista do Farmacêutico Notável RD Saúde 2025. Equipe treinada, operação em conformidade e processo que vira indicador.",
  alternates: { canonical: "https://thiagopiola.com.br" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Proof />
      <Manifesto />
      <Value />
      <Recognition />
      <Explore />
      <CtaBand />
    </>
  );
}
