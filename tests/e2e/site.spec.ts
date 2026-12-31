import { existsSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const pages = ["/", "/work/campus-placement", "/work/academic-manager", "/work/qr-attendance"];
const hasResume = existsSync("public/soofiya-shajahan-resume.pdf");
const isMobile = (page: Page) => (page.viewportSize()?.width ?? 0) < 1024;

for (const path of pages) {
  test(`${path} loads cleanly, fits the screen and is accessible`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => { if (m.type() === "error") problems.push(m.text()); });
    page.on("pageerror", (e) => problems.push(e.message));
    page.on("response", (r) => { if (r.status() >= 400) problems.push(`${r.status()} ${r.url()}`); });

    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);

    for (const width of [360, 640, 768, 1024, 1120, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `sideways scroll at ${width}px`).toBeLessThanOrEqual(0);
    }
    expect(problems).toEqual([]);
  });
}

test("every internal link leads somewhere", async ({ page, request }) => {
  const links = new Set<string>();
  const ids = new Map<string, string[]>();
  for (const path of pages) {
    await page.goto(path);
    ids.set(path, await page.locator("[id]").evaluateAll((all) => all.map((e) => e.id)));
    for (const href of await page.locator("a[href]").evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement).href))) {
      if (new URL(href).origin === new URL(page.url()).origin) links.add(href);
    }
  }
  for (const path of new Set([...links].map((href) => new URL(href).pathname))) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
  for (const { pathname, hash } of [...links].map((href) => new URL(href))) {
    if (hash) expect(ids.get(pathname), `${pathname}${hash}`).toContain(hash.slice(1));
  }
});

test("navigation reaches a section from another page", async ({ page }) => {
  await page.goto("/work/qr-attendance");
  if (isMobile(page)) await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Experience" }).click();
  await expect(page).toHaveURL(/\/#experience$/);
  await expect(page.getByRole("heading", { name: "Experience", exact: true })).toBeInViewport();
});

test("the hero shows the text and the demo side by side on desktop", async ({ page }) => {
  test.skip(isMobile(page), "Large screens only");
  await page.goto("/");
  await expect(page.getByTestId("qr-demo")).toBeInViewport({ ratio: 1 });
});

test("the menu works by keyboard", async ({ page }) => {
  test.skip(!isMobile(page), "Small screens only");
  await page.goto("/");
  const button = page.getByRole("button", { name: "Menu" });
  await button.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#mobile-menu")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-menu")).toBeHidden();
  await expect(button).toBeFocused();
});

test("the skip link is the first stop", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main")).toBeFocused();
});

test("resume downloads, or no resume link is shown", async ({ page }) => {
  await page.goto("/");
  const links = page.locator('a[href$=".pdf"]');
  if (!hasResume) {
    await expect(links).toHaveCount(0);
    await expect(page.getByText(/resume$/i).filter({ hasText: "Download" })).toHaveCount(0);
    return;
  }
  const [download] = await Promise.all([page.waitForEvent("download"), page.locator("main").getByRole("link", { name: "Download resume" }).click()]);
  expect(download.suggestedFilename()).toBe("soofiya-shajahan-resume.pdf");
});

test("filters show the right projects", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator("[data-tags]:visible");
  await expect(cards).toHaveCount(6);
  await page.getByRole("button", { name: "Education" }).click();
  await expect(cards).toHaveCount(4);
  await page.getByRole("button", { name: "AI", exact: true }).click();
  await expect(cards).toHaveCount(5);
  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(cards).toHaveCount(6);
});

test("case studies open from their cards and link to the next one", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /case study on AI Campus Placement/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("AI Campus Placement Platform");
  await expect(page.getByRole("img", { name: /^Architecture of/ })).toBeVisible();
  await page.getByRole("link", { name: /^Next: Skillage/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Skillage Academic Manager");
});

test("the QR demo accepts the current code and refuses old and fake ones", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-06-01T10:00:02Z") });
  await page.goto("/");
  const demo = page.getByTestId("qr-demo");
  const signature = demo.getByTestId("signature");
  await expect(signature).toHaveText(/^[0-9a-f]{4}…[0-9a-f]{4}$/);
  await demo.getByRole("button", { name: "Current" }).click();
  await expect(demo.getByRole("status")).toContainText("Accepted");
  await demo.getByRole("button", { name: "Old code" }).click();
  await expect(demo.getByRole("status")).toContainText(/expired \d+ seconds? ago/);
  await demo.getByRole("button", { name: "Fake code" }).click();
  await expect(demo.getByRole("status")).toContainText("forged");
  const before = await signature.textContent();
  await page.clock.runFor(16_000);
  await expect(signature).not.toHaveText(before ?? "");
});

test("the assistant is fully off without its settings", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator("#ask")).toHaveCount(0);
  expect((await request.post("/api/ask", { data: { question: "Hello there" } })).status()).toBe(404);
});

test("security headers, sitemap and share image are in place", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-powered-by"]).toBeUndefined();
  expect(await (await request.get("/sitemap.xml")).text()).toContain("/work/qr-attendance");
  const html = await (await request.get("/work/qr-attendance")).text();
  const image = /property="og:image" content="([^"]+)"/.exec(html)?.[1] ?? "";
  expect((await request.get(new URL(image).pathname)).headers()["content-type"]).toBe("image/png");
  expect((await request.get("/nothing-here")).status()).toBe(404);
});
