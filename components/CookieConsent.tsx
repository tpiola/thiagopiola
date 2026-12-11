"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLocale } from "@/lib/i18n";

/**
 * Aviso de cookies discreto. Só aparece depois da primeira interação
 * (rolagem, toque ou tecla), para não disputar a primeira dobra
 * nem virar o maior elemento da página (LCP).
 */
export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const { locale } = useLocale();

  useEffect(() => {
    if (localStorage.getItem("cookie-consent")) return;
    const show = () => {
      setVisible(true);
      events.forEach((e) => window.removeEventListener(e, show));
    };
    const events = ["scroll", "pointerdown", "keydown", "wheel", "touchstart"] as const;
    events.forEach((e) => window.addEventListener(e, show, { passive: true, once: true }));
    return () => events.forEach((e) => window.removeEventListener(e, show));
  }, []);

  function accept() {
    localStorage.setItem("cookie-consent", "true");
    setVisible(false);
  }

  if (!visible) return null;

  const pt = locale === "pt";
  return (
    <div
      role="region"
      aria-label={pt ? "Aviso de cookies" : "Cookie notice"}
      className="fixed bottom-4 left-4 right-4 z-[100] mx-auto flex max-w-md items-center justify-between gap-4 rounded-2xl px-5 py-3.5 text-[13px] sm:left-auto sm:right-6 sm:bottom-6"
      style={{
        background: "rgba(11,15,24,0.92)",
        color: "#c3ccdb",
        boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.12), 0 20px 50px -20px #000",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <p className="m-0 leading-snug">
        {pt ? "Usamos cookies para medir a visita." : "We use cookies to measure visits."}{" "}
        <Link
          href="/privacidade"
          className="underline underline-offset-2"
          style={{ color: "#eef2f8" }}
        >
          {pt ? "Saiba mais" : "Learn more"}
        </Link>
      </p>
      <button
        type="button"
        onClick={accept}
        className="shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold"
        style={{ background: "#5b93ff", color: "#04070d" }}
      >
        {pt ? "Aceitar" : "Accept"}
      </button>
    </div>
  );
}
