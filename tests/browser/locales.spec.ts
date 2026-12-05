import { expect, test } from "@playwright/test";
import { getDictionary } from "../../lib/dictionaries";
import { chooseOption } from "./select";
import { languageNames } from "../../lib/locales";
import { company } from "../../lib/site-config";

for (const locale of ["ar", "tr"] as const) {
  test(`${locale}: translated buyer information, responsive layout and enquiry email`, async ({ page }, testInfo) => {
    const copy = getDictionary(locale);
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(`/${locale}`);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator("html")).toHaveAttribute("dir", locale === "ar" ? "rtl" : "ltr");
    await expect(page).toHaveTitle(`${company.displayName} | ${copy.meta.title}`);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", copy.meta.description);
    await expect(page.locator('label[for="message"]')).toContainText(copy.ui.form.requirement);
    await expect(page.locator(".commodity-list li")).toHaveCount(3);
    await expect(page.locator(".company-facts")).toContainText("4571509065");
    await expect(page.locator(".photo-placeholder")).toHaveCount(0);
    await expect(page.locator("#gallery .gallery-item")).toHaveCount(4);
    const overflow = () => page.evaluate(() => Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) > innerWidth);
    expect(await overflow()).toBe(false);
    await page.screenshot({ path: testInfo.outputPath(`${locale}-home.png`) });
    await page.evaluate(() => { document.documentElement.style.fontSize = "200%"; });
    expect(await overflow()).toBe(false);
    await page.evaluate(() => { document.documentElement.style.fontSize = ""; });
    const toggle = page.locator(".mobile-menu-trigger");
    if (await toggle.isVisible()) {
      await toggle.click();
      await expect(page.locator("#mobile-nav")).toContainText(copy.ui.nav.enquiry);
      await page.keyboard.press("Escape");
    }
    await page.locator(".commodity-list a").first().click();
    await expect(page.getByRole("combobox", { name: copy.ui.form.interested })).toHaveText(copy.ui.form.services.bitumen);
    const name = locale === "ar" ? "مراجع المبيعات" : "Satış kullanıcısı";
    await page.locator("#name").fill(name);
    await page.locator("#email").fill("reviewer@example.invalid");
    await page.locator("#message").fill(copy.contact.intro);
    await page.getByRole("button", { name: copy.ui.form.review }).click();
    await expect(page.getByRole("heading", { name: copy.ui.form.reviewTitle })).toBeFocused();
    await expect(page.getByText(copy.ui.form.notSent)).toBeVisible();
    const href = await page.getByRole("link", { name: copy.ui.form.sendEmail }).getAttribute("href");
    const email = new URL(href!);
    expect(email.pathname).toBe(company.email);
    expect(email.searchParams.get("body")).toContain(name);
    expect(email.searchParams.get("body")).toContain(copy.contact.intro);
    expect(email.searchParams.get("subject")).toContain(copy.ui.form.services.bitumen);
    await page.getByRole("button", { name: copy.ui.form.edit }).click();
    await expect(page.locator("#message")).toHaveValue(copy.contact.intro);
    expect(errors).toEqual([]);
  });
}

test("language selection keeps the current section and survives reload", async ({ page }) => {
  await page.goto("/en#contact");
  for (const locale of ["ar", "tr", "en"] as const) {
    await chooseOption(page.locator("footer .language-switcher .select-trigger"), languageNames[locale]);
    await page.waitForURL(new RegExp(`/${locale}#contact$`));
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
  }
});

test("English is the default and unsupported language routes return 404", async ({ page }) => {
  test.skip(page.viewportSize()!.width !== 1440, "Route behaviour is independent of viewport.");
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);
  const response = await page.goto("/fr");
  expect(response?.status()).toBe(404);
});
