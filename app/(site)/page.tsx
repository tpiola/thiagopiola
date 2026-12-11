import type { Metadata } from "next";
import {
  CtaBand,
  Explore,
  Hero,
  Manifesto,
  Proof,
  Expertise,
  Value,
} from "@/components/pf/sections";

export const metadata: Metadata = {
  title: { absolute: "Thiago Piola | Farmacêutico Responsável Técnico CRF/SP 58.519" },
  description:
    "Farmacêutico especialista em operação de varejo de alta demanda: mais de 12 anos como responsável técnico em grande rede, com experiência em vendas, gestão de pessoas, gestão de projetos e execução.",
  alternates: { canonical: "https://thiagopiola.com.br" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Proof />
      <Expertise />
      <Manifesto />
      <Value />
      <Explore />
      <CtaBand />
    </>
  );
}
