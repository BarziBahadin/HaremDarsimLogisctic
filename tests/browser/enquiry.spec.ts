import { expect, test } from "@playwright/test";
import { getDictionary } from "../../lib/dictionaries";
import { locales } from "../../lib/locales";

for (const locale of locales) {
  test(`${locale}: required fields reject whitespace and recover after editing`, async ({
    page,
  }) => {
    const t = getDictionary(locale).ui.form;
    await page.goto(`/${locale}#contact`);
    await page.locator("#name").fill(" \u00a0 ");
    await page.locator("#email").fill("reviewer@example.invalid");
    await page.locator("#message").fill("\n \t");
    await page.locator(".review-button").click();
    await expect(page.locator("#enquiry-review")).toHaveCount(0);
    await expect(page.locator("#name")).toBeFocused();
    expect(
      await page.locator("#name").evaluate(
        (field: HTMLInputElement) => field.validationMessage,
      ),
    ).toBe(t.requiredText);

    await page.locator("#name").fill("مراجع Önizleme");
    await page.locator(".review-button").click();
    await expect(page.locator("#enquiry-review")).toHaveCount(0);
    await expect(page.locator("#message")).toBeFocused();
    expect(
      await page.locator("#message").evaluate(
        (field: HTMLTextAreaElement) => field.validationMessage,
      ),
    ).toBe(t.requiredText);

    await page.locator("#message").fill("  Bitumen supply enquiry  ");
    await page.locator(".review-button").click();
    await expect(page.locator("#review-title")).toBeFocused();
    await expect(page.locator("#review-details")).toContainText(
      "Bitumen supply enquiry",
    );
    await expect(page.getByText(t.notSent)).toBeVisible();
  });

  test(`${locale}: language changes warn before discarding any enquiry draft`, async ({
    page,
  }) => {
    const t = getDictionary(locale).ui.form;
    const nextLocale = locale === "en" ? "ar" : "en";
    await page.goto(`/${locale}#contact`);
    const language = page.locator("footer .language-switcher select");
    let dialogs = 0;
    let accept = false;
    page.on("dialog", async (dialog) => {
      dialogs++;
      expect(dialog.type()).toBe("confirm");
      expect(dialog.message()).toBe(t.discardDraft);
      if (accept) await dialog.accept();
      else await dialog.dismiss();
    });

    // Each field and a service-only selection must protect the draft independently.
    for (const id of ["name", "email", "company", "message", "additional"]) {
      const field = page.locator(`#${id}`);
      await field.fill("Draft detail");
      await language.selectOption(nextLocale);
      await expect(page).toHaveURL(new RegExp(`/${locale}#contact$`));
      await expect(language).toHaveValue(locale);
      await expect(field).toHaveValue("Draft detail");
      await field.fill("");
    }
    await page.locator("#enquiry-type").selectOption("logistics");
    await language.selectOption(nextLocale);
    await expect(page.locator("#enquiry-type")).toHaveValue("logistics");
    expect(dialogs).toBe(6);

    accept = true;
    await language.selectOption(nextLocale);
    await expect(page).toHaveURL(new RegExp(`/${nextLocale}#contact$`));
    await expect(page.locator("#enquiry-type")).toHaveValue("both");
    expect(dialogs).toBe(7);

    // An untouched form must switch freely, without a warning.
    await page.locator("footer .language-switcher select").selectOption(locale);
    await expect(page).toHaveURL(new RegExp(`/${locale}#contact$`));
    expect(dialogs).toBe(7);
  });
}
