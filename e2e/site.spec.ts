import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { socials } from "../lib/content";

const PAGES = [
  { path: "/", title: /Farmacêutico Responsável Técnico/ },
  { path: "/atuacao", title: /Atuação/ },
  { path: "/trajetoria", title: /Trajetória/ },
  { path: "/casos", title: /Casos/ },
  { path: "/contato", title: /Contato/ },
  { path: "/privacidade", title: /Privacidade/ },
];

/** Coleta erros de JavaScript e de console (ignora scripts da Vercel, que só existem em produção). */
function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const t = m.text();
    if (t.includes("_vercel") || t.includes("status of 404")) return;
    errors.push(t);
  });
  return errors;
}

test.describe("páginas", () => {
  for (const p of PAGES) {
    test(`${p.path} abre sem erro, com título, h1 único e canonical`, async ({ page }) => {
      const errors = watchErrors(page);
      const res = await page.goto(p.path);
      expect(res?.status()).toBe(200);
      await expect(page).toHaveTitle(p.title);
      await expect(page.locator("h1")).toHaveCount(1);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      expect(canonical).toBe(`https://thiagopiola.com.br${p.path === "/" ? "" : p.path}`);
      await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute(
        "content",
        /og-card/,
      );
      await page.waitForTimeout(600);
      expect(errors).toEqual([]);
    });

    test(`${p.path} sem violações de acessibilidade graves`, async ({ page }) => {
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

    test(`${p.path} sem rolagem horizontal`, async ({ page }) => {
      await page.goto(p.path);
      const [sw, iw] = await page.evaluate(() => [
        document.documentElement.scrollWidth,
        window.innerWidth,
      ]);
      expect(sw).toBeLessThanOrEqual(iw);
    });
  }

  test("404 para endereço inexistente", async ({ page }) => {
    const res = await page.goto("/nao-existe");
    expect(res?.status()).toBe(404);
    await expect(page.locator("h1")).toContainText(/não encontrada|not found/i);
  });
});

test.describe("navegação", () => {
  test("cada item do menu abre uma página própria", async ({ page, isMobile }) => {
    await page.goto("/");
    for (const [label, path] of [
      ["Atuação", "/atuacao"],
      ["Trajetória", "/trajetoria"],
      ["Casos", "/casos"],
      ["Contato", "/contato"],
    ] as const) {
      if (isMobile) {
        await page.getByRole("button", { name: "Abrir menu" }).click();
        await page.locator("#pf-menu").getByRole("link", { name: label }).click();
      } else {
        await page
          .getByRole("navigation", { name: "Principal" })
          .getByRole("link", { name: label })
          .click();
      }
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(page.locator("h1")).toBeVisible();
      if (!isMobile) {
        await expect(
          page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: label }),
        ).toHaveAttribute("aria-current", "page");
      }
    }
  });

  test("menu não usa âncoras de rolagem", async ({ page }) => {
    await page.goto("/");
    const hrefs = await page
      .locator(".pf-nav-links a")
      .evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    expect(hrefs).toEqual(["/atuacao", "/trajetoria", "/casos", "/contato"]);
  });

  test("alvos de toque com pelo menos 44 px no topo", async ({ page }) => {
    await page.goto("/");
    const sizes = await page.locator("header a:visible, header button:visible").evaluateAll((els) =>
      els.map((e) => {
        const r = e.getBoundingClientRect();
        return { h: r.height, w: r.width, t: e.textContent?.trim() };
      }),
    );
    for (const s of sizes) expect(s.h, `altura de "${s.t}"`).toBeGreaterThanOrEqual(44);
  });

  test("troca de idioma", async ({ page }) => {
    await page.goto("/");
    await page.locator("button.pf-lang").click();
    await expect(page.locator("h1")).toContainText("Expert in high-demand");
    await page.locator("button.pf-lang").click();
    await expect(page.locator("h1")).toContainText("Especialista em operação");
  });
});

test.describe("contato e redes", () => {
  test("redes sociais na página de contato e no rodapé", async ({ page }) => {
    await page.goto("/contato");
    for (const s of socials) {
      await expect(page.locator(`.pf-contact a[href="${s.href}"]`)).toHaveCount(1);
      await expect(page.locator(`footer a[href="${s.href}"]`)).toHaveCount(1);
    }
    const ext = await page
      .locator('a[target="_blank"]')
      .evaluateAll((as) => as.every((a) => (a.getAttribute("rel") ?? "").includes("noopener")));
    expect(ext).toBe(true);
  });

  test("botões de assunto abrem o WhatsApp com mensagem pronta", async ({ page }) => {
    await page.goto("/contato");
    const hrefs = await page
      .locator(".pf-intent")
      .evaluateAll((as) => as.map((a) => a.getAttribute("href") ?? ""));
    expect(hrefs).toHaveLength(3);
    for (const h of hrefs) {
      const u = new URL(h);
      expect(u.host).toBe("wa.me");
      expect(u.pathname).toBe("/5516992333344");
      expect(u.searchParams.get("text")?.length).toBeGreaterThan(20);
    }
  });

  test("logo presente no topo e no rodapé", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('header img[src*="logo"]')).toBeVisible();
    await expect(page.locator('footer img[src*="logo"]')).toHaveCount(1);
  });
});

test.describe("movimento", () => {
  test("com movimento reduzido a trajetória vira lista e tudo fica visível", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/trajetoria");
    await expect(page.locator("#trajetoria")).toHaveAttribute("data-pinned", "false");
    await expect(page.getByText("Hospital Unimed")).toBeVisible();
  });

  test("trajetória fixa com rolagem horizontal no desktop", async ({ page, isMobile }) => {
    test.skip(isMobile, "só no desktop");
    await page.goto("/trajetoria");
    await expect(page.locator("#trajetoria")).toHaveAttribute("data-pinned", "true");
    const before = await page
      .locator(".pf-journey-track")
      .evaluate((el) => el.getBoundingClientRect().x);
    const top = await page
      .locator("#trajetoria")
      .evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    await page.evaluate((y) => window.scrollTo(0, y + 900), top);
    await page.waitForTimeout(700);
    const after = await page
      .locator(".pf-journey-track")
      .evaluate((el) => el.getBoundingClientRect().x);
    expect(after).toBeLessThan(before - 200);
  });
});

test.describe("SEO e redirecionamentos", () => {
  test("sitemap e robots", async ({ request }) => {
    const sm = await (await request.get("/sitemap.xml")).text();
    for (const p of ["/atuacao", "/trajetoria", "/casos", "/contato", "/privacidade"]) {
      expect(sm).toContain(`https://thiagopiola.com.br${p}`);
    }
    expect((await request.get("/robots.txt")).status()).toBe(200);
  });

  for (const [from, to] of [
    ["/sobre", "/trajetoria"],
    ["/empresas/treinamento", "/atuacao"],
    ["/oferta", "/contato"],
    ["/diagnostico", "/contato"],
    ["/blog", "/"],
    ["/blog/qualquer-artigo", "/"],
    ["/politica-de-privacidade", "/privacidade"],
  ]) {
    test(`redireciona ${from} → ${to}`, async ({ request }) => {
      const r = await request.get(from, { maxRedirects: 0 });
      expect(r.status()).toBe(308);
      expect(new URL(r.headers()["location"], "http://x").pathname).toBe(to);
    });
  }
});
