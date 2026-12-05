import type { Locator } from "@playwright/test";

export async function chooseOption(trigger: Locator, label: string) {
  await trigger.click();
  await trigger.page().getByRole("option", { name: label, exact: true }).click();
}
