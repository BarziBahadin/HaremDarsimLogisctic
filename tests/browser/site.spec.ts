import { expect, test } from "@playwright/test";
import { company, photos } from "../../lib/site-config";

test("mobile menu has clear tap targets and dismisses with outside click or Escape", async ({
  page,
}, testInfo) => {
  test.skip(
    page.viewportSize()!.width > 1100,
    "Mobile navigation is hidden on desktop.",
  );
  await page.goto("/");
  const menu = page.locator(".mobile-menu");
  const toggle = menu.locator("summary");
  await toggle.click();
  await expect(menu).toHaveAttribute("open");
  const nav = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(nav).toBeVisible();
  for (const link of await nav.getByRole("link").all()) {
    const bounds = await link.boundingBox();
    expect(bounds!.height).toBeGreaterThanOrEqual(44);
    expect(bounds!.x).toBeGreaterThanOrEqual(0);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(
      page.viewportSize()!.width,
    );
  }
  await page.screenshot({ path: testInfo.outputPath("mobile-menu.png") });
  await page.locator(".site-header .wordmark").click();
  await expect(menu).not.toHaveAttribute("open");
  await toggle.click();
  await page.keyboard.press("Escape");
  await expect(menu).not.toHaveAttribute("open");
  await expect(toggle).toBeFocused();
});

test("page and gallery fit the viewport, including larger text", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/#work");
  const headerLogo = page.locator(".site-header .brand-logo");
  await expect(headerLogo).toHaveAttribute("alt", company.logo!.alt);
  await expect
    .poll(() =>
      headerLogo.evaluate(
        (element) =>
          (element as HTMLImageElement).complete &&
          (element as HTMLImageElement).naturalWidth > 0,
      ),
    )
    .toBe(true);
  const gallery = page.getByRole("list", { name: "Work photos" });
  await expect(gallery.locator(".gallery-item")).toHaveCount(photos.length);
  const images = gallery.locator("img");
  await expect(images).toHaveCount(photos.filter((photo) => photo.src).length);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate(
          (element) =>
            (element as HTMLImageElement).complete &&
            (element as HTMLImageElement).naturalWidth > 0,
        ),
      )
      .toBe(true);
  }
  await page
    .locator("#work")
    .evaluate((element) => element.scrollIntoView({ block: "start" }));
  const columns = await gallery.evaluate(
    (element) =>
      getComputedStyle(element).gridTemplateColumns.split(" ").length,
  );
  expect(columns).toBe(
    page.viewportSize()!.width < 672
      ? 1
      : page.viewportSize()!.width < 1024
        ? 2
        : 3,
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
    path: testInfo.outputPath("gallery.png"),
    fullPage: false,
  });
  await page.evaluate(() => {
    document.documentElement.style.fontSize = "200%";
  });
  expect(await overflow()).toBe(false);
  expect(errors).toEqual([]);
});

test("native photo viewer keeps the background inactive and closes with Escape", async ({
  page,
}, testInfo) => {
  await page.goto("/#work");
  const trigger = page.locator("#gallery").getByRole("button").first();
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  expect(
    await dialog.evaluate(
      (element) => element.scrollWidth <= element.clientWidth,
    ),
  ).toBe(true);
  expect(await dialog.evaluate((element) => element.matches(":modal"))).toBe(
    true,
  );
  await expect(dialog.getByRole("heading")).toHaveText(photos[0].title);
  await dialog.getByRole("button", { name: "Next →" }).click();
  await expect(dialog.getByRole("heading")).toHaveText(photos[1].title);
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.getByRole("heading")).toHaveText(photos[0].title);
  for (let step = 0; step < 6; step++) {
    await page.keyboard.press("Tab");
    expect(
      // A native modal still permits focus to reach the browser toolbar.
      await dialog.evaluate(
        (element) =>
          !document.hasFocus() || element.contains(document.activeElement),
      ),
    ).toBe(true);
  }
  await page.screenshot({ path: testInfo.outputPath("viewer.png") });
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test("navigation and enquiry work without losing additional details", async ({
  page,
}) => {
  await page.goto("/");
  if (page.viewportSize()!.width <= 1100) {
    await page.locator(".mobile-menu summary").click();
    await page
      .locator("#mobile-nav")
      .getByRole("link", { name: "Our work" })
      .click();
    await expect(page.locator(".mobile-menu")).not.toHaveAttribute("open");
  } else {
    await page
      .locator("#site-nav")
      .getByRole("link", { name: "Our work" })
      .click();
  }
  await expect(page).toHaveURL(/#work$/);
  await page.getByRole("link", { name: "Plan your logistics" }).click();
  await expect(page.getByLabel("I’m interested in")).toHaveValue("logistics");
  await page.getByLabel("Your name", { exact: false }).fill("Preview reviewer");
  await page
    .getByLabel("Email", { exact: false })
    .fill("reviewer@example.invalid");
  await page
    .getByLabel("Your requirement", { exact: false })
    .fill("Transport enquiry");
  await page
    .getByLabel("Additional details", { exact: false })
    .fill("Please discuss collection arrangements.");
  const deliveries: string[] = [];
  page.on("request", (request) => {
    if (request.method() !== "GET") deliveries.push(request.url());
  });
  await page.getByRole("button", { name: "Review enquiry" }).click();
  await expect(
    page.getByRole("heading", { name: "Your enquiry preview" }),
  ).toBeFocused();
  await expect(page.getByText("Nothing has been sent.")).toBeVisible();
  await page.getByRole("button", { name: "Back to editing" }).click();
  await expect(
    page.getByLabel("Additional details", { exact: false }),
  ).toHaveValue("Please discuss collection arrangements.");
  expect(deliveries).toEqual([]);
});
