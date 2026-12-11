import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-11");
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1, lastModified: now },
    ...["/atuacao", "/trajetoria", "/casos", "/contato"].map((p) => ({
      url: site.url + p,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      lastModified: now,
    })),
    {
      url: `${site.url}/privacidade`,
      changeFrequency: "yearly",
      priority: 0.3,
      lastModified: new Date("2026-06-01"),
    },
  ];
}
