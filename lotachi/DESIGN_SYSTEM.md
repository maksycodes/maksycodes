# LOTACHI — Design system

Last updated: 2026-12-17. The source of truth is the code: `tailwind.config.ts`, `src/app/layout.tsx`,
`src/app/globals.css`, `src/components/ui/*`. This file explains the rules behind them.

> **Supersedes** the "visual system" paragraph in `PRODUCT.md` (espresso #2C1D15 / cream #EFE7DA /
> terracotta #B5532F / Instrument Sans only). That palette is retired. Don't reintroduce it.

Tags: **[Confirmed]** = approved and shipped. **[Drift]** = code that currently breaks a rule
(fix it, or get the founder's approval to keep it). **[Open]** = undecided.

---

## 1. Direction — [Confirmed]

The approved direction is "**editorial, warm, clear**". It reads like a magazine, not a beauty-industry
template. It should feel calm and trustworthy rather than trend-chasing. A conventional glossy beauty
look is part of what makes "model" feel exclusionary to everyday people, so the brand avoids it.

Imagery shows **real, diverse people** (age, skin tone, hair type, gender). It must never suggest
LOTACHI is for one look. Images must never stand in for suitability.

## 2. Colour tokens — [Confirmed]

| Token | Hex | Use |
|---|---|---|
| `ink-900` / `ink` ("black cherry") | `#2E1A22` | Body text and headings on ivory, dark bands, the "Now" tag |
| `ink-400` | `#756667` | Muted text on paper. Darkened to pass AA. Don't lighten it. |
| `ink-300` | `#A09390` | Muted text **on dark** (ink-900) surfaces |
| `paper` ("warm ivory") | `#FBF6EF` | Page ground |
| `paper-muted` | `#F3EAE0` | Alternate band background |
| `accent` ("berry") | `#A8395A` | **The single action colour**: primary buttons, links, numbers, active nav. Never body text. Never on dark surfaces. |
| `accent-dark` | `#8E2D4B` | Berry hover |
| `blush` | `#EBC9C6` | On dark surfaces: buttons (`inverse`), accents, dividers. See the drift note below. |
| `blush-light` | `#F7E6E3` | Chi Chi community moment |
| `rule` | `#E3D6CC` | Hairlines and dividers |

Contrast (checked): black cherry on ivory 15.2:1 · berry on ivory 5.7:1 · white on berry 6.2:1 ·
blush on black cherry 10.6:1. Re-check WCAG AA after any colour change.

**Pairing rule:** on paper, use berry for actions. On black cherry, switch to blush (or paper). Never
put berry text on ink-900.

**[Drift / needs a decision]** The config comment says blush is "reserved only for the Chi·Chi
community moment". In Dec 2026 the founder asked for **every email-capture input** to be filled blush
(`EmailCaptureForm.tsx`, dark variant: hero, footer, closing bands). Blush is also used for buttons
and dividers on dark bands. In practice the rule is now "blush = light accent on dark surfaces + email
fields + Chi Chi moment". Update the comment, or confirm the original rule with the founder.

## 3. Typography — [Confirmed]

- **Sans (body and UI):** Instrument Sans, `--font-instrument-sans` → `font-sans`.
- **Serif (display):** Bodoni Moda, with a genuine italic for emphasis → `font-serif`. The CSS variable
  is still called `--font-fraunces` (left over from an earlier font). Leave the name as is.
- Serif italic in berry is used for step and benefit numbers (`font-serif italic text-accent`,
  3xl–4xl). Headings are mostly serif. Body copy is sans.
- **No centred body text.** Layouts are left-aligned. (FeatureBand headings were centred on
  request in Dec 2026. Keep centring to that kind of short display moment.)

## 4. Shape, depth and texture — [Confirmed]

- Corners are **2px** (`rounded-[2px]`). **No pills, no rounded cards, no shadows, no gradients.**
- Structure comes from **rules** (`border-rule`, or `border-ink-900` for emphasis), not from boxes.
- There's a site-wide **paper-grain overlay** (`body.grain::after`, fixed SVG noise, multiply blend,
  `pointer-events:none`).
- Logo files are in `public/brand/` (horizontal and symbol, in colour/black/white, plus an app icon).
- **Favicon (17 Dec, supplied by the founder):** `public/icon.svg` is the main favicon. It's the ring
  and dot, and the ring switches to ivory in dark mode. `favicon.ico` (16/32/48 px, on an ivory tile)
  and `apple-touch-icon.png` (180 px, ivory) are rendered from it. If the SVG changes, regenerate
  both. `icon-512.png` is the transparent 512 px version and isn't linked in `<head>`.
  The symbol is a ring with a small approaching dot. `BrandWatermark` uses it decoratively.

**[Drift]** These still use pill or round shapes and/or shadows:
- `CookieConsent.tsx`: `rounded-full` buttons, `shadow-lg` on the minimised button.
- `Badge.tsx`: `rounded-full`.
- `SocialLinks.tsx`: circular icon buttons.
- The Nav mobile menu button: `rounded-full`.
- Homepage hero inset photo (`Hero.tsx`): `rounded-sm border-4 shadow-sm`. The founder also asked for
  this photo to be removed; see `HANDOVER.md` §4.
- The Nav gets `shadow-sm` once the page scrolls. This was deliberate (it marks the scrolled state),
  but it is still a shadow.
- `ui/OpportunityCard.tsx` (`rounded-2xl`, shadows) is **unused** by any page; the homepage uses
  `home/ExampleOpportunityCard.tsx`. Delete it or restyle it before reusing it.
- Small decorative dots (`rounded-full h-1 w-1`) are fine. They're bullets, not containers.

## 5. Buttons — [Confirmed]

`src/components/ui/Button.tsx` (`Button` and `LinkButton`). The minimum height is 44px. The variants:

| Variant | Surface | Look |
|---|---|---|
| `primary` (alias `accent`) | paper | berry fill, ivory text |
| `outline` | paper | ink border |
| `inverse` | ink-900 | blush fill, ink text |
| `outline-inverse` | ink-900 | paper border |

There is one primary action per view. The header CTA is "Join free" → `/models`.

## 6. Status tags — [Confirmed]

`StatusTag`: `now` (ink-900 fill), `pilot` (berry fill), `planned` (bordered).
- Legend copy (`howItWorksPage.ts` `stageLegend`): Now = "Available today.", Pilot = "Being tested
  by hand with our founding community in London.", Planned = "Not built yet."
- **Rule:** use a "Now" tag only for something genuinely available today. An audit on 2026-12-17
  found exactly one: the legend definition on `/how-it-works`. Nothing in the product is "Now" yet.
  Don't add `status="now"` to anything else without checking it's real.

## 7. Layout and spacing — [Confirmed]

- Container: `maxWidth.content = 72rem` (`Container.tsx`).
- **Section rhythm:** the homepage uses `py-10 sm:py-14`. `Section` defaults to `py-20 sm:py-28`.
  Pass **`spacing="compact"`** to get the homepage rhythm. `/for-providers` and `/how-it-works` use
  compact. **[Open]** The other inner pages still use the larger default (see `HANDOVER.md`).
- Target: no empty band taller than about 90px at 1440px wide, counting text, images, controls,
  coloured bands and visible rules.
- **Sticky columns:** `lg:sticky lg:top-24 lg:self-start`. The nav is sticky (h-16/sm:h-20, shrinking
  to h-14/sm:h-16 when scrolled). Anchor targets use `scroll-mt-24`.
- The nav is five links plus one CTA: Discover (`/#explore`), How it works, For Models, Model Care
  Standard, For partners (`/for-providers`). About, FAQ, Contact and Brands are in the footer.
- **One email capture per page.** Pages that already end with an email-capture band pass
  `showNewsletter={false}` to `Footer` (the homepage and `/how-it-works`).

## 8. Shared editorial components (`src/components/ui/`)

| Component | Purpose |
|---|---|
| `PageHero` | Inner-page hero: eyebrow, heading, lead, primary and secondary CTA, photo |
| `Section` + `Eyebrow` | Section wrapper (`spacing`, background) and small-caps label |
| `PhotoBreak` | An offset row of 2–3 photos with captions |
| `FeatureBand` | Dark band with heading, body, optional facts and CTA |
| `FactsStrip` | Value/caption pairs, `tone` light or dark |
| `EditorialList` | Numbered list on rules, 1, 2 or 4 columns, optional tag |
| `PullQuote` | Serif quote. **Never a fabricated quote.** |
| `ClosingBand` | End-of-page band, `variant="capture"` (email) or `"cta"` (button). `body` accepts ReactNode. |
| `StatusTag`, `Badge`, `BrandWatermark`, `Container`, `Button` | as named |
| `FAQAccordion` (`/for-models`), `GroupedFAQ` (`/faq`) | older components, still in use |
| `StepFlow`, `OpportunityCard` | older components, not used by any page |

Other components: `HowItWorksStages.tsx` (sticky jump-nav with IntersectionObserver highlighting and
focus management) and `home/*` (homepage sections, including `ClosingCta`, `StatBand` with a count-up,
`OpportunityCarousel`, `ChiChiWordReveal`, `StickyMobileJoinBar`).

## 9. Motion — [Confirmed]

Motion is restrained. Hero `rise-in` (650ms, expo-out), `dot-settle` beside the hero badge, `ViewTransitions`
and the stat count-up. All motion sits behind `motion-safe:`. Never animate layout-critical content in a
way that hides it from no-JS users or screen readers.

## 10. Imagery rules — [Confirmed]

- **Don't use any image more than once on a page.** Check the rendered page, not just the source.
- Specific founder choices: no wood-therapy massage image on `/for-providers`, no images where the
  subject looks sad, and no hero images repeated lower down the page.
- When replacing a `public/` image, clear Next's image cache (`rm -rf .next/cache/images`) and restart
  the dev server, or you'll see the old file.
- Declare each image's real width and height. **[Drift]** `closingCta.photo` and the `/for-providers`
  closing photo declare `audience-chi-chis.jpg` as 1600×1200. The file is 1200×800. `ClosingBand`
  ignores these props, so nothing renders wrong today.
- There's no literal training-academy photo. `audience-providers.jpg` stands in. **[Open]** Source a
  real one.

## 11. Accessibility baseline — [Confirmed practice]

No formal standard has been adopted. In practice: **0 axe-core WCAG 2 A/AA violations** on every page
touched. Semantic landmarks, visible focus rings (`focus-visible:ring-2`), 44px touch targets, no
horizontal overflow at 390, 768 and 1440 widths, and programmatic focus after in-page jumps.

## 12. Language in UI — [Confirmed]

See `DECISIONS.md` D-03 (Chi Chi vs model) and D-04 (honesty labels). Write in short, plain
sentences in British English (American English only on `/us`).
