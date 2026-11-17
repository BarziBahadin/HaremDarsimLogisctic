# Buyer readiness revision — design QA

final result: passed

Reviewed 2026-11-17 against the user's supplied critique and the business details
provided during this conversation. The later instruction to group products under
**Commodity supply** supersedes the audit's suggested bitumen-only headline.

## Source and evidence

- Audit: `/Users/barzy/.codex/visualizations/2026/11/17/01a1e899-d908-7d22-bb2e-c311b7f07570/site-audit/review.md`.
- Source visual truth: the audit's `01-home.png`, `02-story.png`, `03-services.png`,
  `04-contact.png`, `05-work.png`, `06-mobile.png` and `07-mobile-menu.png`.
- The audit's desktop screenshots are 1265 × 712 pixels. The revised homepage was
  captured at the same 1265 × 712 CSS viewport, device scale factor 1, for
  `test-results/buyer-review/buyer-before-after.png` (two 1265 × 712 panels).
- Complete implementation: `buyer-final-desktop.png` (1440 × 4104 pixels,
  viewport 1440 × 1000 CSS pixels), `buyer-final-mobile.png` (390 × 6833),
  `buyer-final-arabic.png` (390 × 6713), and `buyer-final-turkish.png`
  (390 × 6777), all in `test-results/buyer-review/`. Mobile viewports are
  390 × 844 CSS pixels. All captures use device scale factor 1.
- Focused implementation evidence: `buyer-story-detail.png`,
  `buyer-contact-detail.png`, and `buyer-keyboard-email.png` in the same directory.
- State: light page with closed menu and empty enquiry, except the keyboard
  capture, which shows an email ready to open in the visitor's email app.
- All images were checked for successful loading before the final full-page
  captures. Screenshots are local, ignored test artifacts.

## Findings addressed

1. **Generic positioning:** replaced the slogan with commodity supply and logistics
   positioning. Bitumen, sulfur and diesel appear immediately, together with the
   establishment year, Mersin location and bitumen information. Email and phone
   are the first actions. The hero is shorter.
2. **Story without identity:** reduced four paragraphs to two and removed the
   atmospheric story image. Published the owner-provided 2022 establishment date,
   Mersin registration, tax number and exact registered name. Preserved the
   US/Canada → Mersin → Kurdistan route. No named people or shipment results were
   invented.
3. **Oversized services:** replaced four alternating photo cards with one commodity
   section listing three products, followed by compact freight and vehicle cards.
   Removed decorative service numbering and irrelevant product photographs.
   Product links retain individual bitumen/sulfur/diesel enquiry selections.
4. **Dead-end enquiry:** direct email and telephone links are primary. The optional
   tool now prepares an encoded email addressed to `haremdarsim6@gmail.com`.
   It validates fields, offers review/edit, then opens the visitor's own email app.
   One combined requirement field replaces the overlapping two textareas.
   The page explicitly says the visitor must send from their email app; it does
   not report delivery or imply a server submission.
5. **Misleading portfolio:** removed the illustrative gallery, repeated stock
   photos, unfinished placeholders and portfolio navigation. No project proof
   is claimed without an authentic example.
6. **Mobile and branding:** used readable text for the compact header brand and
   kept the original logo in the footer. Preserved functional native navigation
   and enlarged small labels. Confirmed keyboard and enlarged-text behavior.

The public brand now uses **Harem Darsim Logistics**, matching the registered
spelling. The registered name is published verbatim:
**HAREM DARSIM LOJİSTİK VE OTOMOTİV TİCARET LİMİTED ŞİRKET**.
Both phone numbers, email, address, postcode and tax number were supplied or
confirmed by the owner; they were not independently verified against a registry.
FOB and agreement per shipment are published; the unclear “MT” term is omitted.

## Visual checks and iteration history

- **Typography:** retained locally hosted Geist and Noto Sans Arabic. Increased
  small labels, simplified the header mark and checked the long registered name.
  Headings and labels remain readable in English, Arabic and Turkish.
- **Layout:** the revised desktop page is 4104px tall versus the earlier 7104px
  draft, and mobile is 6833px versus 10278px. The substantive service information
  precedes the short story. Product layout stacks on smaller screens.
- **Colors:** retained the restrained black/white/warm-gray theme. Main color-token
  contrast tests pass. Form borders were darkened. Sampling the brightest
  background pixel behind the muted hero detail text gives conservative minimum
  contrast ratios of 5.04:1 on English desktop, 7.21:1 on English mobile, 6.89:1
  on Arabic mobile and 6.83:1 on Turkish mobile in the checked captures.
- **Images:** the two high-resolution atmospheric hero photos remain, with
  responsive optimized sources. No stock image is presented as project evidence.
- **Content:** confirmed business facts replace provisional identity. Product
  availability, documentation, specifications and terms are not fabricated.

Iteration findings:

- [P2] Turkish capability text overflowed at 320px with 200% font size. Fixed by
  allowing long words to wrap within grid cells. Rechecked all three languages
  at that width with enlarged text, with both open and closed mobile menus.
- [P2] A language selection made immediately after navigation could precede client
  hydration and lose its change handler. The selector now remains disabled until
  its handler is ready. Navigation tests also wait for actual page navigation.
  The final full browser suite passes.
- Initial whole-page captures contained unloaded lazy images; the accepted final
  captures explicitly scroll and verify every image before capture.

## Verification

- Type checking: passed.
- Unit tests: 10 passed, including encoded email content and safe text rendering.
- Final complete browser suite: 65 passed, 5 skipped by existing viewport rules.
- Browser widths: 320, 390, 440, 768 and 1440px, with English, Arabic and Turkish
  content and 200% text checks. No horizontal overflow remains in checked states.
- Extra keyboard check: Tab to skip link, Enter to main, then complete the form,
  select a service, prepare the email with Space, and Tab from the review heading
  to the email action. No email was sent.
- Final screenshot checks: no console errors or page exceptions.
- Production build: passed for all three language pages.

## Remaining information and practical limits

- Authentic shipment examples, product photographs, people and detailed product
  specifications still require owner-supplied evidence. These are omitted rather
  than replaced with stock-photo portfolio claims or invented facts.
- This is the owner's approved email/phone workflow. There is no server-side email
  service; visitors need an email app for the optional email preparation tool.
  Direct email address and telephone links remain available separately.
- Mailbox receipt, telephone response, real devices, translation approval and
  screen-reader output are not verified by these checks. No accessibility
  certification or independent business verification is claimed.
- No deployment was requested or performed. The site remains a local noindex draft.

## Implementation checklist

- [x] Apply the requested buyer-focused content and layout corrections.
- [x] Publish supplied identity and contacts, withholding unclear terms.
- [x] Replace the dead-end preview with a usable email preparation path.
- [x] Preserve commodity selection, validation, editing and draft protection.
- [x] Remove the misleading portfolio and unfinished placeholders.
- [x] Check same-viewport before/after composition and focused detail captures.
- [x] Fix significant responsive and interaction findings, then reverify.

No actionable P0/P1/P2 implementation findings remain within the agreed scope.

## Photo showcase restored at the owner's request

The owner subsequently asked to bring photographs back. A dedicated **Logistics
in pictures** section now follows the services. It displays the four newer
high-resolution port and truck photographs, with a two-column desktop grid and
one column on phones. The section and badges identify the images as illustrative;
it makes no completed-project or asset-ownership claim. Placeholder records remain
excluded. Photos navigation is available in the header, mobile menu and footer.

The existing native viewer is reused for enlargement, next/previous controls,
direction-aware arrow keys, Escape dismissal and focus return. Captures are in
`test-results/photo-showcase/`: desktop at 1440 × 1000, mobile at 390px wide,
and Arabic/Turkish viewer states. `showcase-mobile-normal.png` and
`showcase-mobile-section.png` show normal text; the earlier `showcase-en-390.png`
capture shows enlarged text. Full-resolution sources range from 4000 to 6000px
wide and are served through Next.js responsive image optimization.

All four images loaded in desktop English and mobile English/Arabic/Turkish.
Keyboard viewer navigation, Escape, focus return and 200% text overflow checks
passed. No page exceptions occurred. Type checking, all 10 unit tests, 20 targeted
browser checks and the production build passed for this revision. The earlier
65-check run covers the broader buyer-readiness changes; it was not repeated in
full for this scoped gallery restoration. No deployment was performed.
