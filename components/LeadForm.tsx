"use client";

import { useState } from "react";
import Link from "next/link";
import { formatPhoneBR, isValidEmail, isValidPhoneBR } from "@/lib/phone-br";

/**
 * LeadForm — contato rápido do portfólio (Frente B, 2026-12-27).
 * Nome + e-mail + WhatsApp (máscara BR) + consentimento LGPD.
 * Destino: POST /api/lead (app/api/lead/route.ts), que repassa ao
 * webhook Make já existente no projeto. Se a API responder 503
 * (webhook não configurado), o formulário mostra o WhatsApp —
 * número público já exibido no próprio site.
 */
const WHATSAPP_URL = "https://wa.me/5516992333344";

export function LeadForm() {
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");
  const [done, setDone] = useState(false);
  const [pending, setPending] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNotice("");
    const f = new FormData(e.currentTarget);
    const values = {
      name: String(f.get("name") || "").trim(),
      email: String(f.get("email") || "").trim(),
      phone,
      contactConsent: f.get("contactConsent") === "on",
      website: String(f.get("website") || ""),
    };
    const err: Record<string, string> = {};
    if (values.name.length < 2) err.name = "Informe seu nome.";
    if (!isValidEmail(values.email)) err.email = "Informe um e-mail válido.";
    if (!isValidPhoneBR(values.phone))
      err.phone = "Informe um WhatsApp com DDD: (16) 99999-9999.";
    if (!values.contactConsent)
      err.contactConsent = "Autorize o contato para continuar.";
    setErrors(err);
    if (Object.keys(err).length) return;

    setPending(true);
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        setErrors(result.errors || {});
        throw new Error(result.error || "Confira os campos indicados.");
      }
      setDone(true);
    } catch (error) {
      setNotice(
        error instanceof Error
          ? error.message
          : "Não foi possível confirmar o envio. Use o WhatsApp.",
      );
    } finally {
      setPending(false);
    }
  }

  if (done) {
    return (
      <p className="rounded-2xl border border-[var(--brand)]/20 bg-[var(--brand)]/5 p-8 text-center text-base font-medium text-foreground">
        Pedido recebido. Eu respondo pessoalmente — obrigado pelo contato.
      </p>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-border bg-surface-elevated px-4 py-3 text-sm text-foreground placeholder:text-muted outline-none focus:border-[var(--brand)] focus:ring-1 focus:ring-[var(--brand)]/30 transition-all disabled:opacity-50";

  return (
    <form onSubmit={submit} noValidate className="mx-auto max-w-xl text-left">
      <div className="flex flex-col gap-3">
        <div>
          <label htmlFor="lead-name" className="mb-1 block text-sm font-medium">
            Seu nome
          </label>
          <input
            id="lead-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={!!errors.name}
            className={inputClass}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-500">{errors.name}</p>
          )}
        </div>
        <div>
          <label htmlFor="lead-email" className="mb-1 block text-sm font-medium">
            Seu e-mail
          </label>
          <input
            id="lead-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={!!errors.email}
            className={inputClass}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email}</p>
          )}
        </div>
        <div>
          <label htmlFor="lead-phone" className="mb-1 block text-sm font-medium">
            WhatsApp com DDD
          </label>
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="(16) 99999-9999"
            value={phone}
            onChange={(e) => setPhone(formatPhoneBR(e.target.value))}
            required
            aria-invalid={!!errors.phone}
            className={inputClass}
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
          )}
        </div>
      </div>
      <div aria-hidden="true" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>
        <label>
          Não preencha
          <input name="website" type="text" tabIndex={-1} autoComplete="off" style={{ width: 1, height: 1 }} />
        </label>
      </div>
      <label htmlFor="lead-consent" className="mt-4 flex items-start gap-2 text-sm text-muted">
        <input
          id="lead-consent"
          name="contactConsent"
          type="checkbox"
          className="mt-1"
          aria-invalid={!!errors.contactConsent}
        />
        <span>
          Autorizo o contato por WhatsApp e e-mail sobre este pedido, conforme
          a <Link href="/privacidade" className="underline">política de privacidade</Link>{" "}
          (LGPD — Lei nº 13.709/2018). Posso revogar quando quiser.
        </span>
      </label>
      {errors.contactConsent && (
        <p className="mt-1 text-sm text-red-500">{errors.contactConsent}</p>
      )}
      {notice && (
        <p role="alert" className="mt-3 text-sm text-red-500">
          {notice}{" "}
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="underline">
            Falar no WhatsApp
          </a>
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="btn-primary mt-5 w-full whitespace-nowrap disabled:opacity-50 sm:w-auto"
      >
        {pending ? "Enviando…" : "Quero ser contatado"}
      </button>
    </form>
  );
}
