import type { Metadata } from "next";

const base = "https://thiagopiola.com.br";

/** Metadados padrão de cada página: título, descrição, canonical e cartão de compartilhamento. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  const url = base + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "profile",
      locale: "pt_BR",
      url,
      siteName: "Thiago Piola — Farmacêutico CRF/SP 58.519",
      title: `${title} | Thiago Piola`,
      description,
      images: [
        {
          url: "/images/og-card.webp",
          width: 1200,
          height: 630,
          alt: "Thiago Piola — Farmacêutico CRF/SP 58.519",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Thiago Piola`,
      description,
      images: ["/images/og-card.webp"],
    },
  };
}
