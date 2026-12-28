import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { autoridade, nav, socialLinks } from "../lib/content";

const PAGES = [
  { path: "/", title: /Thiago Piola \| Farmacêutico CRF\/SP 58\.519/ },
  { path: "/atuacao", title: /Atuação/ },
  { path: "/trajetoria", title: /Trajetória/ },
  { path: "/casos", title: /Casos/ },
  { path: "/contato", title: /Contato/ },
  { path: "/privacidade", title: /Privacidade/i },
];

/** Erros de JavaScript e de console (ignora scripts da Vercel, que só existem em produção). */
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const t = m.text();
    if (t.includes("_vercel") || t.includes("status of 404") || t.includes("googletagmanager"))
      return;
    errors.push(t);
  });
  return errors;
}

test.describe("páginas", () => {
  for (const p of PAGES) {
    test(`${p.path} abre sem erro, com título, um h1 e canonical`, async ({ page }) => {
      const errors = watchErrors(page);
      const res = await page.goto(p.path);
      expect(res?.status()).toBe(200);
      await expect(page).toHaveTitle(p.title);
      await expect(page.locator("h1")).toHaveCount(1);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(canonical?.replace(/\/$/, "")).toBe(
        `https://thiagopiola.com.br${p.path === "/" ? "" : p.path}`,
      );
      await page.waitForTimeout(500);
      expect(errors).toEqual([]);
    });

    test(`${p.path} sem violações graves de acessibilidade`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(p.path);
      await page.waitForTimeout(400);
      const r = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      const serious = r.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(
        serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`),
      ).toEqual([]);
    });

    test(`${p.path} sem rolagem lateral`, async ({ page }) => {
      await page.goto(p.path);
      const [sw, iw] = await page.evaluate(() => [
        document.documentElement.scrollWidth,
        window.innerWidth,
      ]);
      expect(sw).toBeLessThanOrEqual(iw);
    });
  }
});

test.describe("autoridade e conteúdo", () => {
  test("nada de agência, prêmio ou claims removidos no HTML público", async ({ page }) => {
    for (const p of ["/", "/atuacao", "/casos", "/trajetoria", "/contato"]) {
      await page.goto(p);
      const html = (await page.content()).toLowerCase();
      for (const banned of [
        "rei das vendas",
        "reidasvendas",
        "saudegpt",
        "thiagolab",
        "notável",
        "metodologia proprietária",
        "grande rede",
        "n8n",
        "reddit",
        "newsletter",
      ]) {
        expect(html, `"${banned}" em ${p}`).not.toContain(banned);
      }
    }
  });

  test("home mostra credenciais verificáveis e casos reais", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByText("Especialista em operação de varejo farmacêutico.").first(),
    ).toBeVisible();
    await expect(page.locator('a[href="https://www.crfsp.org.br"]').first()).toBeAttached();
    await expect(
      page.getByRole("heading", { name: autoridade.pt.cases.items[0].title }),
    ).toBeAttached();
  });

  test("JSON-LD válido com Person e FAQ iguais ao site", async ({ page }) => {
    await page.goto("/");
    const raw = await page.locator('script[type="application/ld+json"]').first().textContent();
    const graph = JSON.parse(raw ?? "{}")["@graph"] as Array<Record<string, unknown>>;
    const person = graph.find((n) => n["@type"] === "Person");
    expect(person?.name).toBe("Thiago Biasoli Garcia Piola");
    const faq = graph.find((n) => n["@type"] === "FAQPage") as {
      mainEntity: Array<{ name: string }>;
    };
    expect(faq.mainEntity.map((q) => q.name)).toEqual(autoridade.pt.faq.items.map((f) => f.q));
  });
});

test.describe("navegação", () => {
  test("menu leva a páginas próprias", async ({ page, isMobile }) => {
    await page.goto("/");
    for (const item of nav) {
      if (isMobile) {
        await page.getByRole("button", { name: "Abrir menu" }).click();
        await page
          .getByRole("dialog")
          .or(page.locator('[aria-label="Menu mobile"]'))
          .getByRole("link", { name: item.label })
          .click();
      } else {
        await page
          .getByRole("navigation", { name: "Principal" })
          .getByRole("link", { name: item.label })
          .click();
      }
      await expect(page).toHaveURL(new RegExp(`${item.href}$`));
      await expect(page.locator("h1")).toBeVisible();
    }
  });

  test("troca de idioma", async ({ page, isMobile }) => {
    await page.goto("/");
    if (isMobile) await page.getByRole("button", { name: "Abrir menu" }).click();
    await page
      .getByRole("button", { name: "EN", exact: true })
      .locator("visible=true")
      .first()
      .click();
    if (isMobile)
      await page
        .getByRole("button", { name: /Close menu|Fechar menu/ })
        .first()
        .click();
    await expect(
      page.getByText("Expert in pharmaceutical retail operations.").first(),
    ).toBeVisible();
  });
});

test.describe("contato", () => {
  test("assuntos abrem o WhatsApp com mensagem pronta", async ({ page }) => {
    await page.goto("/contato");
    for (const it of autoridade.pt.contact.intents) {
      const href = await page
        .getByRole("link", { name: new RegExp(it.label) })
        .first()
        .getAttribute("href");
      const u = new URL(href ?? "");
      expect(u.host).toBe("wa.me");
      expect(u.searchParams.get("text")).toBe(it.msg);
    }
  });

  test("redes sociais na página de contato e no rodapé", async ({ page }) => {
    await page.goto("/contato");
    for (const s of socialLinks) {
      await expect(page.locator(`main section a[href="${s.href}"]`).first()).toBeAttached();
      await expect(page.locator(`footer a[href="${s.href}"]`).first()).toBeAttached();
    }
    const safe = await page
      .locator('a[target="_blank"]')
      .evaluateAll((as) => as.every((a) => (a.getAttribute("rel") ?? "").includes("noopener")));
    expect(safe).toBe(true);
  });

  test("formulário de contato presente com consentimento LGPD", async ({ page }) => {
    await page.goto("/contato");
    await expect(page.locator('input[name="name"]')).toBeVisible();
    await expect(page.locator('input[name="contactConsent"]')).toBeAttached();
  });
});

test.describe("SEO e redirecionamentos", () => {
  test("sitemap e llms.txt", async ({ request }) => {
    const sm = await (await request.get("/sitemap.xml")).text();
    for (const p of ["/atuacao", "/trajetoria", "/casos", "/contato"])
      expect(sm).toContain(`https://thiagopiola.com.br${p}`);
    expect(sm).not.toContain("/blog");
    const llms = await (await request.get("/llms.txt")).text();
    expect(llms).toContain("CRF/SP 58.519");
  });

  for (const [from, to] of [
    ["/blog", "/"],
    ["/blog/qualquer-artigo", "/"],
    ["/sobre", "/trajetoria"],
    ["/industria", "/atuacao"],
    ["/empresas/x", "/atuacao"],
    ["/politica-de-privacidade", "/privacidade"],
  ]) {
    test(`redireciona ${from} → ${to}`, async ({ request }) => {
      const r = await request.get(from, { maxRedirects: 0 });
      expect(r.status()).toBe(308);
      expect(new URL(r.headers()["location"], "http://x").pathname).toBe(to);
    });
  }

  test("ofertas de agência saem do domínio pessoal", async ({ request }) => {
    for (const p of ["/oferta", "/diagnostico"]) {
      const r = await request.get(p, { maxRedirects: 0 });
      expect([307, 308]).toContain(r.status());
      expect(r.headers()["location"]).toContain("reidasvendas.com.br");
    }
  });
});
