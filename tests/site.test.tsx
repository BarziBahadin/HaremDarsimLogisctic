import { afterEach, test, vi } from "vitest";
import { createElement, StrictMode, type ComponentProps, type ReactElement } from "react";
import assert from "node:assert/strict";
import { resolve } from "node:path";
import {
  cleanup,
  act,
  fireEvent,
  render as renderComponent,
  screen,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createAgent } from "@ui-sdk/react/agent";
import { company, photos, showcasePhotos } from "../lib/site-config";
import { contactActions } from "../lib/contact-actions";
import { getDictionary } from "../lib/dictionaries";
import { locales } from "../lib/locales";
import { localizePhoto } from "../lib/site-config";

import { ContactDetails } from "../components/contact-details";
import { Header } from "../components/header";
import {
  EnquiryForm,
  EnquiryLink,
  EnquiryProvider,
} from "../components/enquiry";
import { PhotoGallery, PhotoButton, PhotoProvider } from "../components/photos";
import { LocaleProvider } from "../components/locale";
import HomePage from "../components/company-page";

const agent = createAgent();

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
vi.mock("next/image", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/image")>()),
  default: (props: ComponentProps<"img">) => createElement("img", props),
}));

afterEach(cleanup);

test("WebMCP registers once in Strict Mode and unregisters after unmount", async () => {
  const tools = new Map<string, object>();
  const registrations: string[] = [];
  Object.defineProperty(document, "modelContext", {
    configurable: true,
    value: {
      registerTool: async (tool: { name: string }, { signal }: { signal: AbortSignal }) => {
        registrations.push(tool.name);
        tools.set(tool.name, tool);
        signal.addEventListener("abort", () => tools.delete(tool.name), { once: true });
      },
    },
  });
  try {
    const view = renderComponent(<StrictMode><HomePage /></StrictMode>);
    await waitFor(() => assert.deepEqual([...tools.keys()].sort(), ["act", "query", "snapshot"]));
    assert.deepEqual(registrations.sort(), ["act", "query", "snapshot"]);
    view.unmount();
    await waitFor(() => assert.equal(tools.size, 0));
  } finally {
    Reflect.deleteProperty(document, "modelContext");
  }
});

test("an agent discovers the site's controls and prepares and edits an enquiry", async () => {
  renderComponent(<HomePage />);
  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== "more");
  for (const entry of components) assert.ok(entry.label, `${entry.component} must have a name`);
  for (const name of ["Your name", "Email", "Company", "I’m interested in", "Product, cargo and delivery details", "Prepare email", "Language"]) {
    assert.ok(components.some((entry) => entry.label?.includes(name)), `${name} is missing`);
  }
  const services = components.find((entry) => entry.label === "I’m interested in")!;
  const choice = services.items?.find((item) => item.label === "Freight & logistics");
  assert.ok(choice, "service choices must be discoverable before opening the list");
  await act(async () => {
    const result = await agent.act({ steps: [
      { ref: "Your name", action: "setValue", args: ["Agent reviewer"] },
      { ref: "Email", action: "setValue", args: ["agent@example.invalid"] },
      { ref: "Company", action: "setValue", args: ["Draft company"] },
      { ref: "Product, cargo and delivery details", action: "setValue", args: ["A shipment from Mersin to Iraq"] },
      { ref: "Prepare email", action: "press" },
    ] });
    assert.equal(result.ok, true, JSON.stringify(result));
  });
  assert.equal(screen.getByRole("combobox", { name: "I’m interested in" }).textContent, "Supply & logistics");
  assert.ok(screen.getByRole("heading", { name: "Your enquiry email" }));
  assert.ok(document.querySelector("#review-details")?.textContent?.includes("Draft company"));
  const link = screen.getByRole("link", { name: "Open email app" });
  assert.ok(new URL(link.getAttribute("href")!).searchParams.get("body")!.includes("Agent reviewer"));
  await act(async () => {
    const result = await agent.act({ steps: [{ ref: "Your name", action: "setValue", args: ["Changed after review"] }] });
    assert.equal(result.ok, true, JSON.stringify(result));
  });
  assert.equal(screen.queryByRole("heading", { name: "Your enquiry email" }), null);
  assert.equal((screen.getByLabelText("Your name", { exact: false }) as HTMLInputElement).value, "Changed after review");
});

test("supplied image assets exist, have dimensions and translated factual captions", async () => {
  const { access } = await import("node:fs/promises");
  for (const photo of [...photos, ...showcasePhotos].filter((photo) => photo.src)) {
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

test("mobile disclosure closes on navigation and Escape returns focus", async () => {
  const user = userEvent.setup();
  const { container } = render(<Header />);
  const toggle = screen.getByRole("button", { name: "Navigation menu" });
  await user.click(toggle);
  await waitFor(() => assert.equal(toggle.getAttribute("aria-expanded"), "true"));
  await user.keyboard("{Escape}");
  await waitFor(() => assert.equal(toggle.getAttribute("aria-expanded"), "false"));
  await waitFor(() => assert.equal(document.activeElement, toggle));
  await user.click(toggle);
  await user.click(container.querySelector("#mobile-nav a")!);
  await waitFor(() => assert.equal(toggle.getAttribute("aria-expanded"), "false"));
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
    screen.getByLabelText("Product, cargo and delivery details", { exact: false }),
    { target: { value: "Keep these details" } },
  );
  await user.click(screen.getByRole("link", { name: "Plan logistics" }));
  assert.equal(
    screen.getByRole("combobox", { name: "I’m interested in" }).textContent,
    "Freight & logistics",
  );
  assert.equal(
    (
      screen.getByLabelText("Product, cargo and delivery details", {
        exact: false,
      }) as HTMLTextAreaElement
    ).value,
    "Keep these details",
  );
});

test("enquiry validates required fields, safely encodes the combined requirement into an email without sending data", async () => {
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
    await user.click(screen.getByRole("button", { name: /Prepare email/ }));
    assert.equal(
      screen.queryByRole("heading", { name: "Your enquiry email" }),
      null,
    );
    fireEvent.change(screen.getByLabelText("Your name", { exact: false }), {
      target: { value: "Preview reviewer" },
    });
    fireEvent.change(screen.getByLabelText("Email", { exact: false }), {
      target: { value: "reviewer@example.invalid" },
    });
    fireEvent.change(
      screen.getByLabelText("Product, cargo and delivery details", { exact: false }),
      { target: { value: "Bitumen supply enquiry" } },
    );
    const extra = "<img src=x onerror=alert(1)>\nPlease discuss packaging.";
    fireEvent.change(
      screen.getByLabelText("Product, cargo and delivery details", { exact: false }),
      { target: { value: extra } },
    );
    await user.click(screen.getByRole("button", { name: /Prepare email/ }));
    const heading = await screen.findByRole("heading", {
      name: "Your enquiry email",
    });
    assert.equal(document.activeElement, heading);
    assert.ok(screen.getByText("Your email has not been sent yet."));
    assert.ok(
      document.querySelector("#review-details")?.textContent?.includes(extra),
    );
    assert.equal(document.querySelectorAll("#review-details img").length, 0);
    const emailLink = screen.getByRole("link", { name: /Open email app/ });
    const emailUrl = new URL(emailLink.getAttribute("href")!);
    assert.equal(emailUrl.pathname, "haremdarsim6@gmail.com");
    assert.ok(emailUrl.searchParams.get("body")!.includes(extra));
    assert.ok(emailUrl.searchParams.get("body")!.includes("reviewer@example.invalid"));
    assert.ok(emailUrl.searchParams.get("subject")!.includes("Supply & logistics"));

    assert.equal(requests, 0);
    assert.equal(window.localStorage.length, 0);
    assert.equal(window.sessionStorage.length, 0);
    assert.equal(window.location.search, "");
    await user.click(screen.getByRole("button", { name: /Back to editing/ }));
    assert.equal(
      screen.queryByRole("heading", { name: "Your enquiry email" }),
      null,
    );
    assert.equal(
      (
        screen.getByLabelText("Product, cargo and delivery details", {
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
  const gallery = screen.getByRole("list", { name: "Photo showcase" });
  assert.equal(document.querySelector(".dialog-media img"), null);
  for (const image of gallery.querySelectorAll("img")) {
    assert.equal(image.getAttribute("loading"), "lazy");
  }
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
  assert.equal(dialog.querySelector("img")?.getAttribute("loading"), "eager");
  assert.ok(screen.getByRole("heading", { name: photos[0].title }));
  await user.click(screen.getByRole("button", { name: /Previous/ }));
  assert.ok(screen.getByRole("heading", { name: photos.at(-1)!.title }));
  await user.keyboard("{ArrowRight}");
  assert.ok(screen.getByRole("heading", { name: photos[0].title }));
  assert.equal(dialog.hasAttribute("data-open"), true);
  await user.click(screen.getByRole("button", { name: "Close photo viewer" }));
  await waitFor(() => assert.equal(screen.queryByRole("dialog"), null));
  assert.equal(document.querySelector(".dialog-media img"), null);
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
