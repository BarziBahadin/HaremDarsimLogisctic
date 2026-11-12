import { expect, test } from "@playwright/test";
import { getDictionary } from "../../lib/dictionaries";
import { company, photos, localizePhoto } from "../../lib/site-config";

for (const locale of ["ar", "tr"] as const) {
  test(`${locale}: translated content, responsive layout, enquiry and photo viewer`, async ({
    page,
  }, testInfo) => {
    const copy = getDictionary(locale);
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(`/${locale}#work`);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator("html")).toHaveAttribute(
      "dir",
      locale === "ar" ? "rtl" : "ltr",
    );
    await expect(page).toHaveTitle(
      `${company.displayName} | ${copy.meta.title}`,
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      copy.meta.description,
    );
    await expect(page.locator("body")).not.toContainText("KLC");
    await expect(page.locator('label[for="message"]')).toContainText(
      copy.ui.form.requirement,
    );
    const gallery = page.getByRole("list", { name: copy.ui.photo.gallery });
    await expect(gallery.locator(".gallery-item")).toHaveCount(photos.length);
    await expect(gallery.locator(".photo-caption").first()).toContainText(
      localizePhoto(photos[0], locale).title,
    );
    const overflow = () =>
      page.evaluate(
        () =>
          Math.max(
            document.body.scrollWidth,
            document.documentElement.scrollWidth,
          ) > window.innerWidth,
      );
    expect(await overflow()).toBe(false);
    await page.screenshot({
      path: testInfo.outputPath(`${locale}-gallery.png`),
    });
    await page.evaluate(() => {
      document.documentElement.style.fontSize = "200%";
    });
    expect(await overflow()).toBe(false);
    await page.evaluate(() => {
      document.documentElement.style.fontSize = "";
    });
    await gallery.getByRole("button").first().click();
    const dialog = page.getByRole("dialog");
    await expect(dialog.getByRole("heading")).toHaveText(
      localizePhoto(photos[0], locale).title,
    );
    await page.keyboard.press(locale === "ar" ? "ArrowLeft" : "ArrowRight");
    await expect(dialog.getByRole("heading")).toHaveText(
      localizePhoto(photos[1], locale).title,
    );
    expect(
      await dialog.evaluate(
        (element) => element.scrollWidth <= element.clientWidth,
      ),
    ).toBe(true);
    await page.screenshot({
      path: testInfo.outputPath(`${locale}-viewer.png`),
    });
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
    const toggle = page.locator(".mobile-menu summary");
    if (await toggle.isVisible()) {
      await toggle.click();
      await expect(page.locator("#mobile-nav")).toContainText(
        copy.ui.nav.enquiry,
      );
      await page.screenshot({
        path: testInfo.outputPath(`${locale}-menu.png`),
      });
      await page.keyboard.press("Escape");
    }
    await page.getByRole("link", { name: copy.hero.logistics }).click();
    await expect(page.getByLabel(copy.ui.form.interested)).toHaveValue(
      "logistics",
    );
    await page
      .locator("#name")
      .fill(locale === "ar" ? "مراجع المعاينة" : "Önizleme kullanıcısı");
    await page.locator("#email").fill("reviewer@example.invalid");
    await page.locator("#message").fill(copy.contact.intro);
    await page.locator("#additional").fill(copy.ui.form.additionalHint);
    await page.getByRole("button", { name: copy.ui.form.review }).click();
    await expect(
      page.getByRole("heading", { name: copy.ui.form.reviewTitle }),
    ).toBeFocused();
    await expect(page.getByText(copy.ui.form.notSent)).toBeVisible();
    await page.getByRole("button", { name: copy.ui.form.edit }).click();
    await expect(page.locator("#additional")).toHaveValue(
      copy.ui.form.additionalHint,
    );
    expect(errors).toEqual([]);
  });
}

test("language selection keeps the current section and survives reload", async ({
  page,
}) => {
  await page.goto("/en#contact");
  for (const locale of ["ar", "tr", "en"] as const) {
    await page.locator("footer .language-switcher select").selectOption(locale);
    await expect(page).toHaveURL(new RegExp(`/${locale}#contact$`));
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
  }
});

test("English is the default and unsupported language routes return 404", async ({
  page,
}) => {
  test.skip(
    page.viewportSize()!.width !== 1440,
    "Route behaviour is independent of viewport.",
  );
  await page.goto("/");
  await expect(page).toHaveURL(/\/en$/);
  const response = await page.goto("/fr");
  expect(response?.status()).toBe(404);
});
