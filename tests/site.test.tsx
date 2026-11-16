import { afterEach, test, vi } from "vitest";
import { createElement, type ComponentProps, type ReactElement } from "react";
import assert from "node:assert/strict";
import { resolve } from "node:path";
import {
  cleanup,
  fireEvent,
  render as renderComponent,
  screen,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToStaticMarkup } from "react-dom/server";
import { company, photos } from "../lib/site-config";
import { contactActions } from "../lib/contact-actions";
import { getDictionary } from "../lib/dictionaries";
import { locales } from "../lib/locales";
import { localizePhoto } from "../lib/site-config";

import HomePage from "../components/company-page";
import { ContactDetails } from "../components/contact-details";
import { Header } from "../components/header";
import {
  EnquiryForm,
  EnquiryLink,
  EnquiryProvider,
} from "../components/enquiry";
import { PhotoGallery, PhotoButton, PhotoProvider } from "../components/photos";
import { LocaleProvider } from "../components/locale";

const render = (ui: ReactElement) => renderComponent(ui, {
  wrapper: ({ children }) => (
    <LocaleProvider
      locale="en"
      ui={getDictionary("en").ui}
      photos={photos.map((photo) => localizePhoto(photo, "en"))}
    >
      {children}
    </LocaleProvider>
  ),
});

// Browser tests cover Next's optimizer; unit tests inspect the image's DOM props.
vi.mock("next/image", () => ({
  default: (props: ComponentProps<"img">) => createElement("img", props),
}));

afterEach(cleanup);

test("supplied image assets exist, have dimensions and translated factual captions", async () => {
  const { access } = await import("node:fs/promises");
  for (const photo of photos.filter((photo) => photo.src)) {
    await access(resolve("public", photo.src!.slice(1)));
    assert.ok(photo.width! > 0 && photo.height! > 0);
    assert.equal(photo.illustrative, true);
    for (const locale of locales) {
      const localized = localizePhoto(photo, locale);
      assert.ok(!("translations" in localized));
      assert.ok(localized.alt.length > 10);
      assert.ok(localized.caption.length > 10);
    }
  }
});

test("all languages render translated content, form labels and photo captions with the new name", () => {
  assert.equal(company.displayName, "Harem Dersim Logistics");
  for (const locale of locales) {
    const copy = getDictionary(locale);
    const container = document.createElement("div");
    container.innerHTML = renderToStaticMarkup(<HomePage locale={locale} />);
    assert.ok(
      container.querySelector("h1")!.textContent!.includes(copy.hero.first),
    );
    assert.equal(
      container.querySelector('label[for="message"]')!.textContent,
      `${copy.ui.form.requirement} ${copy.ui.form.required}`,
    );
    assert.equal(
      container.querySelector(".placeholder-label")!.textContent,
      copy.ui.photo.placeholder,
    );
    assert.equal(
      container.querySelector("#gallery .photo-caption")!.textContent,
      `${localizePhoto(photos[0], locale).title}↗`,
    );
    assert.ok(
      container
        .querySelector(".about-copy")!
        .textContent!.includes(company.displayName),
    );
    assert.ok(!container.textContent!.includes("{company}"));
    assert.equal(
      container.querySelectorAll(".language-switcher select").length,
      3,
    );
    assert.equal(copy.services.cards.length, 4);
    assert.equal(copy.process.steps.length, 3);
    assert.deepEqual(
      [...container.querySelectorAll("#contact-details a")].map((link) =>
        link.getAttribute("href"),
      ),
      [
        "mailto:info@haremdersim.com",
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

test("unconfirmed contacts have no active actions", () => {
  const identity = {
    ...company,
    email: null,
    phones: { iraq: null, turkiye: null },
    whatsapp: null,
    address: null,
  };
  render(<ContactDetails identity={identity} ui={getDictionary("en").ui} />);
  assert.equal(screen.queryAllByRole("link").length, 0);
  assert.ok(
    screen.getByText("Direct contact details will be added once confirmed."),
  );
  assert.ok(contactActions(identity).every((action) => action.href === null));
});

test("confirmed contact values generate the expected contact actions", () => {
  const identity = {
    ...company,
    email: "test@example.invalid",
    phones: { iraq: "+964 771 0297793", turkiye: "+90 542 409 33 72" },
    whatsapp: "+1 202 555 0100",
    address: "Test address",
  };
  render(<ContactDetails identity={identity} ui={getDictionary("en").ui} />);
  assert.deepEqual(
    screen.getAllByRole("link").map((link) => link.getAttribute("href")),
    [
      "mailto:test@example.invalid",
      "tel:+9647710297793",
      "tel:+905424093372",
      "https://wa.me/12025550100",
    ],
  );
  assert.ok(screen.getByText(identity.address));
});

test("server-rendered page contains content, labelled fields and valid internal navigation", () => {
  const markup = renderToStaticMarkup(<HomePage />);
  const container = document.createElement("div");
  container.innerHTML = markup;
  assert.equal(container.querySelectorAll("h1").length, 1);
  assert.equal(container.querySelectorAll(".service-card").length, 4);
  assert.equal(container.querySelectorAll(".brand-logo").length, 2);
  for (const image of container.querySelectorAll<HTMLImageElement>(
    ".brand-logo",
  )) {
    assert.equal(image.getAttribute("src"), company.logo!.src);
    assert.equal(image.alt, company.logo!.alt);
  }
  assert.match(
    container.querySelector(".hero-intro")!.textContent!,
    /coordination\.\s+Together/,
  );
  assert.equal(
    container.querySelectorAll("#gallery .gallery-item").length,
    photos.length,
  );
  assert.ok(container.textContent?.includes(company.displayName));
  for (const link of container.querySelectorAll('a[href^="#"]'))
    assert.ok(container.querySelector(link.getAttribute("href")!));
  for (const field of container.querySelectorAll("input, select, textarea"))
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

test("mobile disclosure closes on navigation and Escape returns focus", async () => {
  const { container } = render(<Header />);
  const menu = container.querySelector("details")!;
  menu.open = true;
  fireEvent.keyDown(menu, { key: "Escape" });
  assert.equal(menu.open, false);
  assert.equal(document.activeElement, container.querySelector("summary"));
  menu.open = true;
  fireEvent.click(container.querySelector("#mobile-nav a")!);
  assert.equal(menu.open, false);
});

test("service links select the matching enquiry while preserving typed details", async () => {
  const user = userEvent.setup();
  render(
    <EnquiryProvider>
      <EnquiryLink service="logistics">Plan logistics</EnquiryLink>
      <EnquiryForm />
    </EnquiryProvider>,
  );
  fireEvent.change(
    screen.getByLabelText("Additional details", { exact: false }),
    { target: { value: "Keep these details" } },
  );
  await user.click(screen.getByRole("link", { name: "Plan logistics" }));
  assert.equal(
    (screen.getByLabelText("I’m interested in") as HTMLSelectElement).value,
    "logistics",
  );
  assert.equal(
    (
      screen.getByLabelText("Additional details", {
        exact: false,
      }) as HTMLTextAreaElement
    ).value,
    "Keep these details",
  );
});

test("enquiry validates required fields, safely reviews extra details and never sends data", async () => {
  const user = userEvent.setup();
  const originalFetch = globalThis.fetch;
  let requests = 0;
  globalThis.fetch = async () => {
    requests++;
    throw new Error("Preview must not send data");
  };
  try {
    render(
      <EnquiryProvider>
        <EnquiryForm />
      </EnquiryProvider>,
    );
    await user.click(screen.getByRole("button", { name: /Review enquiry/ }));
    assert.equal(
      screen.queryByRole("heading", { name: "Your enquiry preview" }),
      null,
    );
    fireEvent.change(screen.getByLabelText("Your name", { exact: false }), {
      target: { value: "Preview reviewer" },
    });
    fireEvent.change(screen.getByLabelText("Email", { exact: false }), {
      target: { value: "reviewer@example.invalid" },
    });
    fireEvent.change(
      screen.getByLabelText("Your requirement", { exact: false }),
      { target: { value: "Bitumen supply enquiry" } },
    );
    const extra = "<img src=x onerror=alert(1)>\nPlease discuss packaging.";
    fireEvent.change(
      screen.getByLabelText("Additional details", { exact: false }),
      { target: { value: extra } },
    );
    await user.click(screen.getByRole("button", { name: /Review enquiry/ }));
    const heading = await screen.findByRole("heading", {
      name: "Your enquiry preview",
    });
    assert.equal(document.activeElement, heading);
    assert.ok(screen.getByText("Nothing has been sent."));
    assert.ok(
      document.querySelector("#review-details")?.textContent?.includes(extra),
    );
    assert.equal(document.querySelectorAll("#review-details img").length, 0);
    assert.equal(requests, 0);
    assert.equal(window.localStorage.length, 0);
    assert.equal(window.sessionStorage.length, 0);
    assert.equal(window.location.search, "");
    await user.click(screen.getByRole("button", { name: /Back to editing/ }));
    assert.equal(
      screen.queryByRole("heading", { name: "Your enquiry preview" }),
      null,
    );
    assert.equal(
      (
        screen.getByLabelText("Additional details", {
          exact: false,
        }) as HTMLTextAreaElement
      ).value,
      extra,
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("gallery and service photos open the same viewer with keyboard navigation and focus return", async () => {
  const user = userEvent.setup();
  render(
    <PhotoProvider>
      <div className="service-photo">
        <PhotoButton photoId="bitumen" />
      </div>
      <PhotoGallery />
    </PhotoProvider>,
  );
  assert.equal(
    screen.getAllByRole("button", { name: /^Enlarge/ }).length,
    photos.length + 1,
  );
  const gallery = screen.getByRole("list", { name: "Work photos" });
  for (const photo of photos) {
    const card = gallery.querySelector<HTMLButtonElement>(
      `button[aria-label="Enlarge ${photo.title}${photo.src ? "" : " placeholder"}"]`,
    )!;
    assert.equal(card.querySelectorAll(".photo-caption").length, 1);
    assert.equal(card.textContent!.split(photo.title).length - 1, 1);
  }
  const trigger = screen.getAllByRole("button", {
    name: `Enlarge ${photos[0].title}${photos[0].src ? "" : " placeholder"}`,
  })[0];
  await user.click(trigger);
  const dialog = await screen.findByRole("dialog");
  assert.ok(screen.getByRole("heading", { name: photos[0].title }));
  await user.click(screen.getByRole("button", { name: /Previous/ }));
  assert.ok(screen.getByRole("heading", { name: photos.at(-1)!.title }));
  await user.keyboard("{ArrowRight}");
  assert.ok(screen.getByRole("heading", { name: photos[0].title }));
  assert.equal((dialog as HTMLDialogElement).open, true);
  await user.click(screen.getByRole("button", { name: "Close photo viewer" }));
  await waitFor(() => assert.equal(screen.queryByRole("dialog"), null));
  await waitFor(() => assert.equal(document.activeElement, trigger));
});

test("brand text and primary color tokens meet normal-text contrast minimums", async () => {
  const { readFile } = await import("node:fs/promises");
  const css = await readFile(resolve("app/globals.css"), "utf8");
  const luminance = (hex: string) => {
    const values = hex
      .match(/\w\w/g)!
      .map((value) => parseInt(value, 16) / 255)
      .map((value) =>
        value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
      );
    return values[0] * 0.2126 + values[1] * 0.7152 + values[2] * 0.0722;
  };
  const color = (token: string) =>
    css.match(new RegExp(`--${token}: #(\\w{6})`))![1];
  for (const [foreground, background] of [
    ["ink", "paper"],
    ["muted", "paper"],
    ["muted", "surface"],
    ["accent", "paper"],
    ["on-dark", "ink"],
  ]) {
    const lightness = [
      luminance(color(foreground)),
      luminance(color(background)),
    ].sort((a, b) => b - a);
    assert.ok(
      (lightness[0] + 0.05) / (lightness[1] + 0.05) >= 4.5,
      `${foreground} on ${background} must pass 4.5:1`,
    );
  }
});
