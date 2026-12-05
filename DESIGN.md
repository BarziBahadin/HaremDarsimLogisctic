# Harem Darsim Logistics — ui-sdk migration

## Purpose

Migrate the existing Next.js site to ui-sdk while retaining its current design,
content and buyer journey. The existing implementation and reference captures in
`test-results/ui-sdk-migration/before-*.png` are the visual baseline. This is a
component migration, not a new brand or a change to the business offering.

## Visual direction

A restrained industrial company site: clear product information, large editorial
headings, compact navigation, generous section spacing and logistics photography.
Keep the existing hero, services, illustrative gallery, story, order process,
contact section and footer in their current order. Preserve factual captions and
illustrative-image badges.

### Color

| Token | Existing value | Use |
| --- | --- | --- |
| `--paper` | `#ffffff` | Page and panel surfaces |
| `--surface` | `#f4f3f1` | Fields, notices and secondary surfaces |
| `--ink` | `#101010` | Primary text and filled actions |
| `--muted` | `#656565` | Supporting copy |
| `--accent` | `#735d40` | Links and focus indicators |
| `--line` | `#e5e3df` | Panel separators |
| `--on-dark` | `#c4c1bc` | Supporting text on dark surfaces |

Retain the field border `#858078`. The header remains translucent near-black;
the footer and order process remain dark. Keep the site light regardless of the
system theme. Scope popup colors to their surface so the dark header's language
selector remains readable.

### Typography and spacing

- Retain local Geist for English/Turkish and Noto Sans Arabic for Arabic.
- Preserve existing type scales, heading weights, line spacing and section gaps.
- Retain the 1040px content maximum, 1080px floating header, 8px panel corners,
  4px field corners and pill-shaped primary actions.
- Keep form controls at least 48px high and interactive targets at least 44px.
- Preserve wrapping and logical spacing at 320, 390, 440, 768 and 1440px,
  including 200% text and Arabic right-to-left layout.

## Component mapping

| Existing behavior | ui-sdk implementation | Required preservation |
| --- | --- | --- |
| Mobile navigation disclosure and document listeners | `Popover`, trigger and content | Same dark dropdown, navigation semantics, outside dismissal, Escape and focus return |
| Native language selectors | `Select`, trigger, value and items inside `Field` | English/Arabic/Turkish, section hash, hydration readiness and draft protection |
| Browser draft-discard confirmation | `AlertDialog` | Cancel keeps the draft and current language; confirm navigates exactly once |
| Enquiry labels and inputs | `Field`, `FieldLabel`, `Input`, `Textarea`, `FieldDescription` | Names, autocomplete, direction, length limits, required/email/whitespace validation |
| Native service selector | Controlled `Select` with localized items | Product links preselect a service without losing typed details |
| Prepare/edit actions | `Button` | Review is local; editing retains text and restores focus |
| Photo buttons and native viewer | `DialogTrigger`, `DialogContent`, title, description and close, plus `Button` navigation | Correct photo per trigger, wrapping previous/next, direction-aware arrows, Escape, backdrop dismissal and focus return |
| Email, phone and section links | Keep semantic anchors | Existing addresses, hash navigation and browser link behavior |

Retain existing CSS classes and add only the rules needed for ui-sdk's markup,
popup positioning, state attributes and default sizing. Import components from
their individual package entries. Use the library's interaction and focus
behavior instead of duplicating it with document listeners.

## State and safety

- Keep locale and translation sources in their existing modules.
- Use ui-sdk value callbacks for field changes so keyboard, pointer and agent
  updates invalidate an outdated enquiry review consistently.
- Use dialog payloads to associate photo triggers with their photos.
- Keep the enquiry entirely in memory. Preparing an email sends no request and
  writes no browser storage. The visitor reviews and sends in their email app.
- Expose named ui-sdk controls through its agent bridge and WebMCP where supported.
  Protect draft-discard confirmation from unattended agent approval.
- Retain semantic landmarks, skip link, visible focus, reduced-motion and
  forced-color support. Decorative icons remain hidden from assistive technology.

## Verification and completion

1. Record this design before changing components.
2. Migrate all controls in the table and remove the behavior they replace.
3. Update tests to use the new accessible controls, retaining all existing
   validation, editing, language, contact and content assertions.
4. Verify agent discovery and value changes against the actual page components.
5. Check menu, selectors, draft confirmation and photo viewer with keyboard and
   pointer input, including Arabic focus and arrow navigation.
6. Run type checking, unit tests, the responsive browser suite and production build.
7. Compare final screenshots with the baseline and record any verification limits.

Do not add a backend, send enquiries, invent company facts, replace photography,
change hosting or deploy as part of this migration.

## Completed verification — 4 December 2026

All mapped interactive controls now use ui-sdk. Ordinary navigation, telephone
and email links retain their link semantics. Draft-discard copy is translated
into English, Arabic and Turkish. The browser agent bridge registers WebMCP
tools when available and asks a person before approving draft disposal.

| Check | Result |
| --- | --- |
| `npm run check` | Exit 0 |
| `npm test` | Exit 0; 11 tests passed, including actual server rendering and agent interaction |
| `npm run test:browser` | Exit 0; 94 passed, 6 skipped by viewport conditions |
| `npm run build` | Exit 0; English, Arabic and Turkish pages generated |
| `git diff --check` | Exit 0 |

The browser suite covers 320, 390, 440, 768 and 1440px, enlarged text,
localized validation, draft cancellation/confirmation, keyboard selection,
photo payloads, wrapping navigation, right-to-left arrows, focus trapping,
focus return and agent approval refusal. No email was sent.

Visual comparison against the previous revision used fully loaded images and
matching viewports. Hero, services, gallery, story and process bounds remain
identical in the checked English desktop and Arabic/Turkish phone captures.
Contact height differs slightly with the new controls. Before/after screenshots
and measured bounds are in the ignored `test-results/ui-sdk-migration/` folder.
Fresh development and production loads in all three languages reported no
console warnings/errors or page exceptions while opening selectors and the
production photo viewer.

Interactive controls require JavaScript; static content and ordinary links
remain server-rendered. Chrome automation and visual checks do not replace
real-device or screen-reader testing. Live mailbox/telephone delivery and
translation approval were not checked. No deployment was performed.

## Optimization follow-up — 5 December 2026

The WebMCP bridge now loads from a separate chunk only when the browser provides
`modelContext.registerTool`. Its effect cancels pending setup and unregisters tools
on unmount, including React Strict Mode's setup/cleanup cycle. The browser API's
registration options are not detailed in the installed guide; a small API probe
confirmed that ui-sdk passes an AbortSignal for cleanup, which the test mocks use.

The photo dialog retains its title and controls for agent discovery, but mounts
its image only while open. Viewer images load eagerly; gallery images stay lazy.
Both selectors now use `SelectItemIndicator`, with a black keyboard highlight and
white text. Production browser measurements found 19.03:1 highlight text contrast
in English, Arabic and Turkish.

Initial English page script references total 814,203 bytes, down from 863,433
bytes before this pass: 49,230 fewer uncompressed bytes (5.7%). Static English HTML
decreased from 58,925 to 57,421 bytes. These are build-output measurements, not
network compression or page-speed scores. Production browser checks confirmed
that the separate agent chunk loads only with WebMCP support.

| Final verification | Result |
| --- | --- |
| `npm run verify` | Exit 0; 12 unit tests, 94 browser tests passed, 6 viewport skips, static production build |
| `npm run check` and `npm test` after selector changes | Exit 0; 12 unit tests passed |
| `npm run test:browser -- tests/browser/ui-sdk.spec.ts` after selector changes | Exit 0; 29 passed, 1 desktop skip |
| `npm run build` after selector changes | Exit 0; all three locales generated |
| Production browser self-check | Exit 0; loaded images, focus return, selected indicators, contrast, named agent controls and conditional chunk loading |
| `git diff --check` | Exit 0 |

The full responsive suite passed before the final selector indicators/highlight
change; the affected ui-sdk tests were then rerun across all five viewport sizes.
Final English desktop and Arabic/Turkish phone screenshots were inspected.
Production checks reported no console errors or page exceptions. Development
tests still emit Next's lazy-image LCP advice when opening the gallery section
directly; ordinary page loads retain lazy gallery images intentionally.
Evidence is saved under ignored `test-results/ui-sdk-optimization/`.
Real devices, screen readers, mailbox delivery and deployment were not checked.

## Native Safari accessibility check — 5 December 2026

Checked the running local site in native Safari on macOS 27.2.1 through the
operating system's accessibility tree and keyboard input. These checks add
desktop WebKit coverage to the existing Chrome tests; they are not a completed
spoken screen-reader or physical iPhone/iPad test.

| Check | Observed result |
| --- | --- |
| English, Arabic and Turkish semantics | Translated page titles, heading hierarchy, field names, required labels, selector values and photo-trigger names are exposed to macOS accessibility |
| Skip link | Safari's Option-Tab reaches Skip to content; activation moves focus to main content |
| Service selector | Space opens the named list; End and Enter select Vehicle sourcing & transport and close it |
| Invalid email | Safari exposes Enter an email address in its validation popover and focuses the email field; no review appears |
| Enquiry review/editing | Review exposes a heading and labelled values; focus moves to the review heading, then back to the requirement field when editing |
| Draft warning | The accessibility tree contains the warning and its two actions while the background is hidden; Keep editing is focused initially; Escape preserves the draft and restores language-selector focus |
| Photo dialog | Title, image description, caption, position and controls are exposed; background content leaves the accessibility tree; Shift-Tab wraps from Close to Next; Escape restores the English trigger's focus |
| Arabic photo navigation | Right Arrow moves from the first photo to the fourth, with translated image descriptions and controls |

No source changes were required by these observed flows. No email or telephone
action was activated. VoiceOver was started for investigation, but spoken output
and its caption panel could not be captured reliably through the available
automation, so spoken announcements and rotor navigation remain unverified.
VoiceOver was confirmed off afterward, matching its initial setting.

The USB inventory showed only the Mac's built-in buses. The user has an iPhone
or iPad available, but it had not appeared as connected at the end of this pass.
The installed command-line tools also lack `simctl` and `devicectl`. Physical
mobile touch, software-keyboard, zoom, safe-area and iOS VoiceOver checks remain
pending device access. Nothing was deployed.
