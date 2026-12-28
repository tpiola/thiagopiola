import { autoridade, site, socialLinks, trajetoria } from "@/lib/content";

/**
 * Grafo Schema.org da entidade "Thiago Piola".
 * Só fatos que também aparecem no site (copy honesta, AGENTS.md):
 * nada de empregador atual, prêmio, cliente ou métrica que o site não mostre.
 * O FAQ vem do mesmo texto da seção de perguntas frequentes (lib/content.ts).
 */
export function JsonLd() {
  const personId = `${site.url}/#person`;
  const websiteId = `${site.url}/#website`;
  const profilePageId = `${site.url}/#profilepage`;
  const faqId = `${site.url}/#faq`;
  const imageUrl = `${site.url}/images/og-card.webp`;
  const faq = autoridade.pt.faq.items;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: "Thiago Piola — Farmacêutico CRF/SP 58.519",
        inLanguage: ["pt-BR", "en"],
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: site.url,
        name: "Thiago Piola | Farmacêutico CRF/SP 58.519",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        inLanguage: "pt-BR",
        dateModified: "2026-12-27",
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        givenName: "Thiago",
        familyName: "Piola",
        alternateName: ["Thiago Piola", "Thiago Biasoli Piola"],
        url: site.url,
        image: { "@type": "ImageObject", url: imageUrl, width: 1200, height: 630 },
        email: `mailto:${site.email}`,
        telephone: "+55-16-99233-3344",
        jobTitle: "Farmacêutico",
        description:
          "Farmacêutico CRF/SP 58.519 em Franca/SP, com 12 anos de varejo farmacêutico e início na farmácia hospitalar em 2008. Gestão de pessoas, gestão de projetos, execução e conformidade sanitária.",
        hasOccupation: {
          "@type": "Occupation",
          name: "Farmacêutico",
          occupationLocation: { "@type": "City", name: "Franca, SP" },
          skills: [
            "Gestão de pessoas",
            "Gestão de projetos",
            "Execução operacional",
            "Vendas consultivas",
            "Treinamento de equipes",
            "Conformidade sanitária",
          ],
        },
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "Registro profissional",
            name: "CRF/SP 58.519",
            recognizedBy: {
              "@type": "Organization",
              name: "Conselho Regional de Farmácia do Estado de São Paulo",
              url: site.crfConsultaUrl,
            },
          },
          ...trajetoria.education
            .filter((e) => e.status === "Concluído")
            .map((e) => ({
              "@type": "EducationalOccupationalCredential",
              credentialCategory: "Formação",
              name: e.course,
            })),
        ],
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Universidade de Franca (UNIFRAN)",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: site.geo.locality,
          addressRegion: site.geo.region,
          addressCountry: site.geo.country,
        },
        knowsAbout: [
          "Varejo farmacêutico",
          "Farmácia hospitalar",
          "Gestão de pessoas",
          "Gestão de projetos",
          "Treinamento de equipes de farmácia",
          "Boas Práticas Farmacêuticas (RDC 44/2009)",
          "Controle especial (Portaria 344/98)",
          "Acompanhamento pós-dispensação",
          "Adesão ao tratamento",
          "Vendas consultivas",
          "Indicadores de loja",
        ],
        knowsLanguage: ["pt-BR", "en"],
        nationality: { "@type": "Country", name: "Brasil" },
        sameAs: socialLinks.map((l) => l.href),
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: site.url,
        inLanguage: "pt-BR",
        mainEntity: faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
