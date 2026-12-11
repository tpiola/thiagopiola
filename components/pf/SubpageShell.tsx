"use client";

import type { ReactNode } from "react";
import { useLocale } from "@/lib/i18n";
import { copy } from "@/lib/portfolio";
import { Footer, Nav } from "./Portfolio";
import "./pf.css";

/** Mesma navegação e rodapé da home para as páginas internas. */
export function SubpageShell({ children }: { children: ReactNode }) {
  const { locale } = useLocale();
  const c = { ...copy[locale], nav: copy[locale].nav.map((l) => ({ ...l, href: "/" + l.href })) };
  return (
    <div className="pf pf-sub-page">
      <Nav c={c} />
      <main id="conteudo-principal">{children}</main>
      <Footer c={c} />
    </div>
  );
}
