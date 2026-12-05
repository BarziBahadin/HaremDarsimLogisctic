// @vitest-environment node
import { test, vi } from "vitest";
import { createElement, type ComponentProps } from "react";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { renderToStaticMarkup } from "react-dom/server";
import { company, showcasePhotos } from "../lib/site-config";
import { getDictionary } from "../lib/dictionaries";
import { locales } from "../lib/locales";
import HomePage from "../components/company-page";

const { JSDOM } = createRequire(import.meta.url)("jsdom") as {
  JSDOM: new (html: string) => { window: { document: Document } };
};

vi.mock("next/image", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/image")>()),
  default: (props: ComponentProps<"img">) => createElement("img", props),
}));

test("all languages render buyer information and contacts without portfolio claims", () => {
  assert.equal(company.displayName, "Harem Darsim Logistics");
  for (const locale of locales) {
    const copy = getDictionary(locale);
    const container = new JSDOM(renderToStaticMarkup(<HomePage locale={locale} />)).window.document;
    assert.ok(
      container.querySelector("h1")!.textContent!.includes(copy.hero.first),
    );
    assert.equal(
      container.querySelector('label[for="message"]')!.textContent,
      `${copy.ui.form.requirement} ${copy.ui.form.required}`,
    );
    assert.equal(container.querySelector(".placeholder-label"), null);
    assert.equal(container.querySelectorAll("#gallery .gallery-item").length, showcasePhotos.length);
    assert.equal(container.querySelectorAll(".commodity-list li").length, 3);
    assert.ok(container.querySelector(".company-facts")!.textContent!.includes("2022"));
    assert.ok(container.querySelector(".company-facts")!.textContent!.includes("4571509065"));
    assert.ok(
      container
        .querySelector(".about-copy")!
        .textContent!.includes(company.displayName),
    );
    assert.ok(!container.body.textContent!.includes("{company}"));
    assert.equal(
      container.querySelectorAll('.language-switcher [data-slot="select-trigger"]').length,
      3,
    );
    assert.equal(copy.services.cards.length, 3);
    assert.equal(copy.process.steps.length, 3);
    assert.deepEqual(
      [...container.querySelectorAll("#contact-details a")].map((link) =>
        link.getAttribute("href"),
      ),
      [
        "mailto:haremdarsim6@gmail.com",
        "tel:+9647710297793",
        "tel:+905424093372",
      ],
    );
    assert.ok(
      container
        .querySelector("#contact-details")!
        .textContent!.includes(copy.ui.contactLabels.IraqPhone),
    );
    assert.ok(
      container
        .querySelector("#contact-details")!
        .textContent!.includes(copy.ui.contactLabels.TurkiyePhone),
    );
  }
});


test("server-rendered page contains content, labelled fields and valid internal navigation", () => {
  const markup = renderToStaticMarkup(<HomePage />);
  const container = new JSDOM(markup).window.document;
  assert.equal(container.querySelectorAll("h1").length, 1);
  assert.equal(container.querySelectorAll(".service-card").length, 3);
  assert.equal(container.querySelectorAll(".brand-logo").length, 1);
  for (const image of container.querySelectorAll<HTMLImageElement>(
    ".brand-logo",
  )) {
    assert.equal(image.getAttribute("src"), company.logo!.src);
    assert.equal(image.alt, company.logo!.alt);
  }
  assert.ok(container.querySelector(".hero-intro")!.textContent!.includes("Bitumen, sulfur and diesel"));
  assert.equal(container.querySelectorAll("#gallery .gallery-item").length, showcasePhotos.length);
  assert.equal(container.querySelector(".dialog-media img"), null);
  assert.equal(container.querySelectorAll('[data-slot="textarea"]').length, 1);
  assert.ok(container.body.textContent?.includes(company.displayName));
  for (const link of container.querySelectorAll('a[href^="#"]'))
    assert.ok(container.querySelector(link.getAttribute("href")!));
  for (const field of container.querySelectorAll('[data-slot="input"], [data-slot="textarea"], [role="combobox"]'))
    assert.ok(
      container.querySelector(`label[for="${field.id}"]`) ||
        field.closest("label"),
    );
  assert.equal(
    container.querySelector<HTMLButtonElement>(".review-button")?.type,
    "button",
  );
  assert.equal(container.querySelectorAll("#contact-details a").length, 3);
});

