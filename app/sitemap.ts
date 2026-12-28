import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const updated = new Date("2026-12-27");
  const page = (
    path: string,
    priority: number,
    changeFrequency: "monthly" | "yearly" = "monthly",
  ) => ({
    url: `${site.url}${path}`,
    changeFrequency,
    priority,
    lastModified: updated,
  });
  return [
    page("", 1),
    page("/atuacao", 0.9),
    page("/trajetoria", 0.9),
    page("/casos", 0.9),
    page("/contato", 0.8),
    page("/privacidade", 0.3, "yearly"),
  ];
}
