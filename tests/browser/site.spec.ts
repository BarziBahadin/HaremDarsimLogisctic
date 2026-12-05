import { expect, test } from "@playwright/test";
import { getDictionary } from "../../lib/dictionaries";
import { company } from "../../lib/site-config";

test("mobile menu has clear tap targets and dismisses with outside click or Escape", async ({ page }, testInfo) => {
  test.skip(page.viewportSize()!.width > 1100, "Mobile navigation is hidden on desktop.");
  await page.goto("/");
  const menu = page.locator(".mobile-menu");
  const toggle = menu.locator(".mobile-menu-trigger");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  const nav = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(nav).toBeVisible();
  for (const link of await nav.getByRole("link").all()) {
    const bounds = await link.boundingBox();
    expect(bounds!.height).toBeGreaterThanOrEqual(44);
    expect(bounds!.x).toBeGreaterThanOrEqual(0);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  }
  await page.screenshot({ path: testInfo.outputPath("mobile-menu.png") });
  await page.locator(".site-header .wordmark").click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();
});

test("buyer information fits the viewport, including larger text", async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/");
  const hero = page.locator(".hero-image");
  await expect.poll(() => hero.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  await expect(page.locator(".site-header .wordmark")).toContainText(company.displayName);
  await expect(page.locator(".hero-actions a").first()).toHaveAttribute("href", /^mailto:haremdarsim6@gmail\.com\?/);
  await expect(page.locator(".hero-actions a").nth(1)).toHaveAttribute("href", "tel:+905424093372");
  await expect(page.locator(".company-facts")).toContainText("2022");
  await expect(page.locator(".company-facts")).toContainText("4571509065");
  await expect(page.locator("#contact-details address")).toContainText("33060");
  await expect(page.locator(".photo-placeholder, .service-photo")).toHaveCount(0);
  await expect(page.locator("#gallery .gallery-item")).toHaveCount(4);
  const overflow = () => page.evaluate(() => Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) > innerWidth);
  expect(await overflow()).toBe(false);
  await page.screenshot({ path: testInfo.outputPath("buyer-home.png") });
  await page.evaluate(() => { document.documentElement.style.fontSize = "200%"; });
  expect(await overflow()).toBe(false);
  expect(errors).toEqual([]);
});

test("each commodity selects its enquiry without losing the combined requirement", async ({ page }) => {
  await page.goto("/");
  await page.locator("#message").fill("100 tonnes; packaging and documents to confirm.");
  const links = page.locator(".commodity-list a");
  for (const [index, service] of ["bitumen", "sulfur", "diesel"].entries()) {
    await links.nth(index).click();
    await expect(page.locator("#enquiry-type")).toHaveText(getDictionary("en").ui.form.services[service as "bitumen" | "sulfur" | "diesel"]);
    await expect(page.locator("#message")).toHaveValue("100 tonnes; packaging and documents to confirm.");
  }
  await expect(page.locator('[data-slot="textarea"]')).toHaveCount(1);
});

test("navigation and enquiry prepare an encoded sales email and preserve editing", async ({ page }) => {
  await page.goto("/");
  if (page.viewportSize()!.width <= 1100) await page.locator(".mobile-menu-trigger").click();
  const nav = page.locator(page.viewportSize()!.width <= 1100 ? "#mobile-nav" : "#site-nav");
  await nav.getByRole("link", { name: "How to order" }).click();
  await expect(page).toHaveURL(/#process$/);
  await page.getByRole("link", { name: "Plan your logistics" }).click();
  await expect(page.locator("#enquiry-type")).toHaveText("Freight & logistics");
  await page.locator("#name").fill("مراجع Önizleme");
  await page.locator("#email").fill("reviewer@example.invalid");
  const requirement = "Transport & packaging\nCollection: Mersin → Iraq";
  await page.locator("#message").fill(requirement);
  const deliveries: string[] = [];
  page.on("request", request => { if (request.method() !== "GET") deliveries.push(request.url()); });
  await page.getByRole("button", { name: "Prepare email" }).click();
  await expect(page.getByRole("heading", { name: "Your enquiry email" })).toBeFocused();
  await expect(page.getByText("Your email has not been sent yet.")).toBeVisible();
  const href = await page.getByRole("link", { name: "Open email app" }).getAttribute("href");
  const email = new URL(href!);
  expect(email.pathname).toBe(company.email);
  expect(email.searchParams.get("body")).toContain(requirement);
  expect(email.searchParams.get("body")).toContain("مراجع Önizleme");
  expect(email.searchParams.get("subject")).toContain("Freight & logistics");
  await page.getByRole("button", { name: "Back to editing" }).click();
  await expect(page.locator("#message")).toHaveValue(requirement);
  expect(deliveries).toEqual([]);
});
