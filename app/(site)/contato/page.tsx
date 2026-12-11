import { ContactBlock, NextPage, PageIntro } from "@/components/pf/sections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "/contato",
  "Contato",
  "Fale com Thiago Piola, farmacêutico CRF/SP 58.519 em Franca/SP: WhatsApp, e-mail, LinkedIn e redes sociais.",
);

export default function ContatoPage() {
  return (
    <>
      <PageIntro page="contato" />
      <ContactBlock />
      <NextPage href="/atuacao" />
    </>
  );
}
