import { expect, test } from "@playwright/test";
import { getDictionary } from "../../lib/dictionaries";
import { locales } from "../../lib/locales";
import { localizePhoto, showcasePhotos } from "../../lib/site-config";
import type { AgentComponent } from "@ui-sdk/react/agent";
import { chooseOption } from "./select";

type ToolWindow = Window & {
  uiSdkTools: Record<string, { execute: (input: object) => Promise<unknown> }>;
};

for (const locale of locales) {
  test(`${locale}: photo viewer supports every trigger, keyboard navigation and focus return`, async ({ page }) => {
    const t = getDictionary(locale).ui.photo;
    const photos = showcasePhotos.map((photo) => localizePhoto(photo, locale));
    await page.goto(`/${locale}#work`);
    await expect(page.locator("footer .select-trigger")).toBeEnabled();
    await expect(page.locator(".dialog-media img")).toHaveCount(0);
    for (const image of await page.locator("#gallery img").all()) {
      await expect(image).toHaveAttribute("loading", "lazy");
    }
    const triggers = page.locator("#gallery .photo-button");
    const first = triggers.first();
    await first.focus();
    await page.keyboard.press("Enter");
    const viewer = page.getByRole("dialog");
    await expect(viewer).toBeVisible();
    await expect(viewer.locator("img")).toHaveAttribute("loading", "eager");
    await expect(viewer.getByRole("heading")).toHaveText(photos[0].title);
    const close = viewer.getByRole("button", { name: t.closeLabel });
    await expect(close).toBeFocused();
    await viewer.getByRole("button", { name: new RegExp(t.previous) }).click();
    await expect(viewer.getByRole("heading")).toHaveText(photos.at(-1)!.title);
    const next = viewer.getByRole("button", { name: new RegExp(t.next) });
    await next.focus();
    await page.keyboard.press("Space");
    await expect(viewer.getByRole("heading")).toHaveText(photos[0].title);
    await page.keyboard.press("ArrowRight");
    await expect(viewer.getByRole("heading")).toHaveText(photos[locale === "ar" ? photos.length - 1 : 1].title);
    await page.keyboard.press("ArrowLeft");
    await expect(viewer.getByRole("heading")).toHaveText(photos[0].title);
    await close.focus();
    await page.keyboard.press("Shift+Tab");
    await expect(next).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(viewer).not.toBeVisible();
    await expect(page.locator(".dialog-media img")).toHaveCount(0);
    await expect(first).toBeFocused();

    for (const [index, photo] of photos.entries()) {
      const trigger = triggers.nth(index);
      await trigger.click();
      await expect(viewer.getByRole("heading")).toHaveText(photo.title);
      await close.click();
      await expect(viewer).not.toBeVisible();
      await expect(trigger).toBeFocused();
    }
    await first.click();
    await page.mouse.click(3, 3);
    await expect(viewer).not.toBeVisible();
    await expect(first).toBeFocused();
  });
}

test("service selection works with the keyboard and invalid email cannot produce a review", async ({ page }) => {
  await page.goto("/en#contact");
  const service = page.getByRole("combobox", { name: "I’m interested in" });
  await service.focus();
  await page.keyboard.press("Enter");
  const options = page.getByRole("listbox");
  await expect(options.locator('[data-slot="select-item-indicator"][data-selected]')).toHaveCount(1);
  await expect(options.locator('[data-slot="select-item-indicator"][data-selected]')).toBeVisible();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(service).toHaveText("Vehicle sourcing & transport");
  await expect(service).toBeFocused();
  expect(await page.locator("#enquiry-form").evaluate((form: HTMLFormElement) => new FormData(form).get("service"))).toBe("vehicles");
  await service.press("Enter");
  await expect(page.getByRole("option", { name: "Vehicle sourcing & transport", exact: true })
    .locator('[data-slot="select-item-indicator"]')).toHaveAttribute("data-selected", "");
  await page.keyboard.press("Home");
  await page.keyboard.press("Escape");
  await expect(service).toHaveText("Vehicle sourcing & transport");
  await page.locator(".review-button").click();
  await expect(page.locator("#name")).toBeFocused();
  await page.locator("#name").fill("Buyer");
  await page.locator("#email").fill("not-an-email");
  await page.locator("#message").fill("A shipment requirement");
  await page.locator(".review-button").click();
  await expect(page.locator("#email")).toBeFocused();
  await expect(page.locator("#enquiry-review")).toHaveCount(0);
});

test("the mobile language selector restores focus and preserves the draft after cancellation", async ({ page }) => {
  test.skip(page.viewportSize()!.width > 1100, "Mobile navigation is hidden on desktop.");
  await page.goto("/en#contact");
  await page.locator("#name").fill("Keep this draft");
  await page.locator(".mobile-menu-trigger").click();
  const language = page.locator("#mobile-nav .select-trigger");
  await language.click();
  await expect(page.getByRole("option", { name: "English", exact: true })
    .locator('[data-slot="select-item-indicator"]')).toBeVisible();
  await page.keyboard.press("Escape");
  await chooseOption(language, "العربية");
  await page.getByRole("button", { name: "Keep editing", exact: true }).click();
  await expect(page.locator("#name")).toHaveValue("Keep this draft");
  await expect(language).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator(".mobile-menu-trigger")).toBeFocused();
});

test("WebMCP discovers and changes the real form and requires approval to discard a draft", async ({ page }) => {
  await page.addInitScript(() => {
    const target = window as unknown as ToolWindow;
    target.uiSdkTools = {};
    Object.defineProperty(document, "modelContext", {
      configurable: true,
      value: {
        registerTool: async (tool: { name: string; execute: (input: object) => Promise<unknown> }, { signal }: { signal: AbortSignal }) => {
          target.uiSdkTools[tool.name] = tool;
          signal.addEventListener("abort", () => { delete target.uiSdkTools[tool.name]; }, { once: true });
        },
      },
    });
  });
  await page.goto("/en#contact");
  await expect.poll(() => page.evaluate(() => Object.keys((window as unknown as ToolWindow).uiSdkTools).sort())).toEqual(["act", "query", "snapshot"]);
  const entries = await page.evaluate(async () => (window as unknown as ToolWindow).uiSdkTools.snapshot.execute({})) as AgentComponent[];
  for (const entry of entries.filter((entry) => !entry.offPage && entry.component !== "more")) expect(entry.label).toBeTruthy();
  const service = entries.find((entry) => entry.label === "I’m interested in")!;
  const choice = service.items!.find((item) => item.label === "Freight & logistics")!;
  expect(choice).toBeTruthy();
  const result = await page.evaluate(async ({ ref, label }) => (window as unknown as ToolWindow).uiSdkTools.act.execute({ steps: [
    { ref: "Your name", action: "setValue", args: ["Agent buyer"] },
    { ref: "Email", action: "setValue", args: ["buyer@example.invalid"] },
    { ref: "Company", action: "setValue", args: ["Buyer company"] },
    { ref, action: "setValue", args: [label] },
    { ref: "Product, cargo and delivery details", action: "setValue", args: ["100 tonnes from Mersin to Iraq"] },
    { ref: "Prepare email", action: "press" },
  ] }), { ref: service.ref, label: choice.label }) as { ok: boolean };
  expect(result.ok).toBe(true);
  await expect(page.locator("#enquiry-type")).toHaveText(choice.label);
  await expect(page.locator("#review-details")).toContainText("Agent buyer");
  await expect(page.locator("#review-details")).toContainText("Buyer company");
  await expect(page.locator("#review-details")).toContainText(choice.label);
  const edited = await page.evaluate(async () => (window as unknown as ToolWindow).uiSdkTools.act.execute({ steps: [
    { ref: "Back to editing", action: "press" },
    { ref: "Product, cargo and delivery details", action: "setValue", args: ["Updated shipment"] },
  ] })) as { ok: boolean };
  expect(edited.ok).toBe(true);
  await expect(page.locator("#message")).toHaveValue("Updated shipment");
  await expect(page.locator("#enquiry-review")).toHaveCount(0);

  await chooseOption(page.locator("footer .select-trigger"), "العربية");
  await expect(page.getByRole("alertdialog")).toBeVisible();
  let approvalRequests = 0;
  page.on("dialog", async (dialog) => {
    approvalRequests++;
    expect(dialog.message()).toBe(getDictionary("en").ui.form.discardDraft);
    await dialog.dismiss();
  });
  const refused = await page.evaluate(async () => (window as unknown as ToolWindow).uiSdkTools.act.execute({ steps: [
    { ref: "Change language?", action: "press", args: ["Discard draft and continue"] },
  ] })) as { ok: boolean };
  expect(refused.ok).toBe(false);
  expect(approvalRequests).toBe(1);
  await expect(page).toHaveURL(/\/en#contact$/);
  await expect(page.locator("#message")).toHaveValue("Updated shipment");
});
