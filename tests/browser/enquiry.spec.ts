import { expect, test } from "@playwright/test";
import { getDictionary } from "../../lib/dictionaries";
import { locales } from "../../lib/locales";
import { languageNames } from "../../lib/locales";
import { chooseOption } from "./select";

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
    const language = page.locator("footer .language-switcher .select-trigger");

    // Each field and a service-only selection must protect the draft independently.
    for (const id of ["name", "email", "company", "message"]) {
      const field = page.locator(`#${id}`);
      await field.fill("Draft detail");
      await chooseOption(language, languageNames[nextLocale]);
      const confirmation = page.getByRole("alertdialog", { name: t.discardTitle });
      await expect(confirmation).toContainText(t.discardDraft);
      await expect(confirmation.getByRole("button", { name: t.keepDraft })).toBeFocused();
      await confirmation.getByRole("button", { name: t.keepDraft }).click();
      await expect(page).toHaveURL(new RegExp(`/${locale}#contact$`));
      await expect(language).toHaveText(languageNames[locale]);
      await expect(field).toHaveValue("Draft detail");
      await field.fill("");
    }
    await chooseOption(page.locator("#enquiry-type"), t.services.logistics);
    await chooseOption(language, languageNames[nextLocale]);
    await page.getByRole("button", { name: t.keepDraft }).click();
    await expect(page.locator("#enquiry-type")).toHaveText(t.services.logistics);

    await chooseOption(language, languageNames[nextLocale]);
    await page.getByRole("button", { name: t.discardContinue }).click();
    await page.waitForURL(new RegExp(`/${nextLocale}#contact$`));
    await expect(page.locator("#enquiry-type")).toHaveText(getDictionary(nextLocale).ui.form.services.both);

    // An untouched form must switch freely, without a warning.
    await chooseOption(page.locator("footer .language-switcher .select-trigger"), languageNames[locale]);
    await expect(page).toHaveURL(new RegExp(`/${locale}#contact$`));
    await expect(page.getByRole("alertdialog")).toHaveCount(0);
  });
}
