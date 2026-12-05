# Harem Darsim Logistics — local website

English, Arabic and Turkish company website built with Next.js 16.4.6, React 19, ui-sdk and TypeScript. The pages are statically generated. It has not been published.

## Run and verify

Use Node.js 22.22.2+, 24.15.0+, or 26+ as specified in `package.json`.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. The root redirects to `/en`; `/ar` uses right-to-left layout and `/tr` contains Turkish copy. Languages retain the current section.

```sh
npm run check
npm test
npm run test:browser
npm run build
```

The browser suite uses installed Chrome at 320, 390, 440, 768 and 1440px widths. It checks contact links, commodity selection, email preparation, validation, editing, language changes, draft warnings, navigation and overflow at normal and enlarged text sizes. It does not send email or call a number. Browser evidence is saved under ignored `test-results/`.

## Project layout

- `app/` — Next.js pages, global styles and locally hosted fonts.
- `components/` — shared page and interactive UI components.
- `lib/` — company details, photo metadata, translations and contact helpers.
- `public/assets/brand/` — website logo.
- `public/assets/photos/hero/` — main background photographs.
- `public/assets/photos/showcase/` — photographs displayed in the gallery.
- `public/assets/photos/reference/` — earlier reference images retained with their metadata.
- `assets/originals/` — original uploaded files, preserving their source filenames; these are not served publicly.
- `docs/design-qa.md` — design review and verification notes.
- `DESIGN.md` — existing visual style, ui-sdk component mapping and migration verification.
- `tests/` — unit and browser tests; generated screenshots go to ignored `test-results/`.

Image URLs are updated in `components/company-page.tsx` and `lib/site-config.ts`.
Keep raw uploads in `assets/originals/` and place website-ready images in the appropriate public photo folder.

## Business information

`lib/site-config.ts` contains the public business identity and contacts. The owner supplied the establishment year (2022), Mersin registration location, office address/postcode (33060), tax number (4571509065), and receiving address `haremdarsim6@gmail.com` on 17 November 2026. These are owner-provided facts, not independently registry-verified.

The owner also confirmed both listed phone numbers and supplied the registered name: **HAREM DARSIM LOJİSTİK VE OTOMOTİV TİCARET LİMİTED ŞİRKET**. The brand and registered name are displayed separately. Unknown contacts must remain null. The business name in the header is readable text; the original detailed logo remains in the footer.

English page copy is in `lib/translations/en.ts`, English interface copy in `en-ui.ts`, and Arabic/Turkish copy in their dictionaries. Commodity supply lists bitumen, sulfur and diesel, followed by independent freight and vehicle services. Each product retains its selection when preparing an enquiry. FOB was supplied by the owner; unclear payment terminology is withheld pending clarification. No stock levels, minimum orders, certificates, delivery coverage or response times are invented.

The company story retains the supplied US/Canada → Mersin → Kurdistan vehicle import route. The photo showcase displays four high-resolution port and truck images as illustrative industry photography. No completed project portfolio, stock-photo project claims or unfinished photo slots appear on the page. Authentic shipment examples, product photos, team details and any further product specifications can be added when the owner provides them. The ui-sdk photo dialog uses the four localized `showcasePhotos` records; older placeholder records remain unused by the page.

## Enquiries

Direct email and telephone links are the primary contact routes. The optional enquiry tool validates name, email and a single combined requirement field, preserves edits and service selections, and generates an encoded `mailto:` link to the receiving address. The visitor opens their own email app, reviews and sends the message there. The website does not claim that a message has been sent, call a delivery API, or store enquiry data.

Changing language opens a ui-sdk confirmation dialog before discarding a typed draft or service selection. An untouched form switches without a warning. Interactive controls, including the mobile menu, need JavaScript; direct contact links and section links remain available without it.

Form controls, selectors, the mobile menu and photo viewer use ui-sdk while retaining the site's existing CSS. The browser loads and registers ui-sdk's agent tools only when WebMCP is available, and unregisters them on unmount. Agent changes follow the same validation and review flow; approving draft disposal requires a person.

There is no server-side form delivery integration. If direct submission is later required, configure a real delivery provider with server-side validation, abuse protection and explicit success/failure states; validate actual receipt before changing the wording. Keep credentials out of source and chat messages.

## Images and presentation

The owner-supplied daytime port photo (3000 × 1687) is the desktop hero and sunset harbor photo (4192 × 3144) is the mobile hero. Both live in `public/assets/photos/hero/` as `port-day.jpg` and `port-sunset.jpg`; Next.js generates responsive optimized sources. Mobile image sizing accounts for the tall background crop. These are atmospheric backgrounds, not evidence of completed company projects or ownership of port facilities.

The photo viewer keeps its title and controls available for agent discovery while mounting its full-size image only when open. Viewer images load immediately on opening; gallery thumbnails remain lazy-loaded.

Geist and Noto Sans Arabic are locally hosted, with their licenses under `app/fonts/`. Layout and color tokens live in `app/globals.css`. Navigation uses a ui-sdk Popover and supports outside-click and Escape dismissal. Main content includes a keyboard skip link.

## Before publication

- Confirm any additional payment options and product specifications. FOB and agreement per shipment are published; the unclear “MT” term is omitted.
- Approve the draft translations and publication rights for all imagery.
- Test the real sales inbox/phones; automated tests cannot verify that the business receives or answers enquiries.
- Add authentic project evidence only when supplied and authorized for publication.
- Review screen-reader behavior and actual mobile devices. Current automated/browser checks do not constitute full accessibility certification.
- Approve hosting/domain details before deployment. `robots` metadata remains set to noindex for this draft.
