import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

/**
 * POST /api/lead — captura de lead do portfólio (Frente B, 2026-12-27).
 *
 * Destino: o MESMO webhook já usado pelo NewsletterForm (Make),
 * agora lido no servidor. Ordem de leitura da URL:
 *   1. MAKE_LEAD_WEBHOOK_URL (server-only, preferida)
 *   2. NEXT_PUBLIC_MAKE_NEWSLETTER_WEBHOOK (a que já existia no projeto)
 * Sem webhook configurado, responde 503 (fail closed) — o formulário
 * oferece o WhatsApp como saída. Nenhum lead é fingido como salvo.
 *
 * Lacuna conhecida: hoje o projeto Vercel `thiagopiola` não tem NENHUMA
 * env var configurada (verificado em 2026-12-27), ou seja, o webhook do
 * NewsletterForm também está inoperante em produção. Configurar a env
 * é o passo único do dono descrito no PR.
 */
function clean(value: unknown, max: number): string {
  return typeof value === "string"
    ? value.replace(/[<>\u0000-\u001f]/g, "").trim().slice(0, max)
    : "";
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const data: unknown = await request.json();
    if (!data || typeof data !== "object" || Array.isArray(data))
      throw new Error();
    body = data as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Confira os dados do formulário." },
      { status: 400 },
    );
  }
  if (body.website)
    return NextResponse.json(
      { error: "Não foi possível validar este envio." },
      { status: 400 },
    );

  const name = clean(body.name, 90);
  const email = clean(body.email, 160).toLowerCase();
  const phone = clean(body.phone, 25).replace(/\D/g, "");
  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Informe seu nome.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    errors.email = "Informe um e-mail válido.";
  if (!/^(?:55)?[1-9]{2}9?\d{8}$/.test(phone))
    errors.phone = "Informe um WhatsApp com DDD.";
  if (body.contactConsent !== true)
    errors.contactConsent = "Autorize o contato para continuar.";
  if (Object.keys(errors).length)
    return NextResponse.json({ errors }, { status: 422 });

  const webhook =
    process.env.MAKE_LEAD_WEBHOOK_URL ||
    process.env.NEXT_PUBLIC_MAKE_NEWSLETTER_WEBHOOK;
  if (!webhook) {
    return NextResponse.json(
      {
        error:
          "O formulário está indisponível no momento. Fale pelo WhatsApp.",
      },
      { status: 503 },
    );
  }
  try {
    if (new URL(webhook).protocol !== "https:") throw new Error();
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        phone: phone.length > 11 ? phone : `55${phone}`,
        source: "thiagopiola-lead-form",
        consent: {
          contact: true,
          purpose: "Responder ao pedido de contato feito no portfólio",
          at: new Date().toISOString(),
        },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) throw new Error();
    return NextResponse.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      {
        error: "Seu pedido não foi confirmado. Tente novamente ou use o WhatsApp.",
      },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
