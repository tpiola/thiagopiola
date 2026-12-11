"use client";

import Link from "next/link";
import { SiteShell } from "@/components/pf/SiteShell";
import { useLocale } from "@/lib/i18n";

export default function NotFound() {
  const { locale } = useLocale();
  const pt = locale === "pt";
  return (
    <SiteShell>
      <section
        className="pf-intro"
        style={{ minHeight: "80vh", display: "grid", alignContent: "center" }}
      >
        <div className="pf-wrap">
          <p className="pf-kicker">404</p>
          <h1 className="pf-display">{pt ? "Página não encontrada." : "Page not found."}</h1>
          <p className="pf-sub">
            {pt
              ? "O link pode estar desatualizado ou a página foi movida."
              : "The link may be outdated or the page has moved."}
          </p>
          <p style={{ marginTop: 32 }}>
            <Link className="pf-btn" href="/">
              {pt ? "Voltar ao início" : "Back home"}
            </Link>
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
