# LOTACHI — Handover

Last updated: 2026-12-21. This file covers where the work stands, what's broken and what comes next.
Read `CLAUDE.md` first. Decisions are in `DECISIONS.md`, design rules are in `DESIGN_SYSTEM.md` and
the business is in `BUSINESS_CONTEXT.md`.

### Where to find each topic

| Topic | Where |
|---|---|
| Business strategy: vision, five pillars, plan v3.2 roadmap, international | `BUSINESS_CONTEXT.md` §1–§4 |
| Brand identity: tokens, fonts, components, photo rules, favicon | `DESIGN_SYSTEM.md`; `DECISIONS.md` D-01, D-02, D-21 |
| Architecture | this file §2 |
| Current implementation and verification | this file §1 |
| Outstanding bugs and conflicting copy | this file §4 |
| Commercial decisions (confirmed) and hypotheses | `DECISIONS.md` D-12 to D-14, P-03, P-12; `BUSINESS_CONTEXT.md` §5 |
| Regulatory considerations | `BUSINESS_CONTEXT.md` §8; this file §6; `docs/legal-readiness-checklists.md` |
| Confirmed decisions versus proposals versus open questions | `DECISIONS.md` Parts A, B and C |
| Strategy gap analysis and the P0–P3 plan (awaiting approval) | `docs/strategy-gap-analysis-2026-12.md` |
| Pending tasks | this file §7 |

---

## 1. Where things stand

- **Live production** is `main`, at `522b8b4`: PR #31 (the `/us` "UK first" line removed, D-38),
  deployed 20 Dec as `dpl_UU3Adp5GEd9NMMQWfoFKZXAFS9Bw`. To undo just that change, promote
  `dpl_8GHTcjB6MZGDVSofF6YqG8YPdaT3` (`f47a0d7`, PR #30, docs only). **PR #29 (`final-refinement`,
  D-37) was merged and deployed on 20 Dec 2026** on the founder's explicit instruction ("Merge and
  deploy").
  - Vercel deployment for PR #29: `dpl_6czacXEzJwggKUtjZw4HFREd4mU6`, READY. Checked on the deployment
    after deploy: `/robots.txt` serves the production rules (Allow `/`, Disallow `/api/`, sitemap),
    and `/us` no longer has the regulatory-review sentence.
  - **Rollback:** the previous production deployment is `dpl_EWQYpvh9Lvqw8qLU63Rg7EHhVtXq`
    (`0ed0cab`, PR #28). Promote it in the Vercel dashboard if needed. The one before that is
    `dpl_BVFDrFvUaRzJjjTkgvaoNkimipkQ` (`de7c884`).
  - PR #28 (`editorial-art-direction`) was merged and deployed on 19 Dec 2026 ("Merge and deploy the
    changes").
  - **Not yet verified on production:** the live registration journey (a real model sign-up reaching
    Formspree and the counter going up), and the `X-Robots-Tag` header on lotachi.com itself (the
    sandbox can't reach lotachi.com; the unique deployment URL sends `noindex`, as Vercel does for
    deployment URLs).
  - No pull request is open. All earlier PRs are merged except #26 (a rebrand preview), which was
    closed unmerged on purpose.
- **New work** goes on a branch from `main` (see `CLAUDE.md`, Working rules), reviewed on that
  branch's Vercel preview, and reaches production only when the founder says so.
- **Strategy review (17 Dec).** The gap analysis against Business Plan v3.2 is in
  `docs/strategy-gap-analysis-2026-12.md`. The founder decided conflicts A–H the same day
  (`DECISIONS.md` D-27).
  - **On the branch:** P0 items 1–4 plus the copy for A, B, C (partly) and G (see item 13 below).
  - **Data architecture (D-28).** The founder approved the direction in principle on 17 Dec, with
    nine requirements.
    - Proposal **v2** answers them: `docs/data-architecture-proposal.md` (ERDs, table catalogue,
      access model, environments, migration and phases), plus `docs/data-architecture/phase1-schema.sql`.
    - The SQL was checked against an in-memory Postgres (PGlite): it applies cleanly, and a smoke
      test confirmed case-insensitive email uniqueness, one person in several organisations, several
      contacts per organisation, latest-consent-wins and the price-range check.
    - **Awaiting review before the Phase 1 build.** No database exists yet. Build nothing, run no
      import and make no production change until the founder approves.
  - **Not started:** the remaining P1 items.
- **Previews** are per branch: `https://lotachi-git-<branch>-maksycodes-projects.vercel.app`.
- **Still owed from before the merge:** the founder had asked for the **full registration journey to
  be tested** before PR #28 merged. It was merged on instruction before that test ran on a live
  deployment, so do it now on production (see §7). Merges and production deploys happen only on the
  founder's explicit instruction.

- **Final refinement (20 Dec, D-37): merged (PR #29) and live since 20 Dec.** Hero demand line, the
  founder's Chi Chi definition, five photo and video purposes on `/how-it-works`, the Model Care
  Standard principle, pilot-scoped provider outcomes and pricing, four brand models with examples,
  a US link on the homepage, consent and technical fixes (static `robots.txt` removed, counter
  hardened, TikTok click-to-load, error linking). Review report with the prioritised issues, test
  results and founder decisions: `docs/final-refinement-2026-12.md`. Proposal:
  `docs/proposals/progressive-profiling-and-demand-dashboard.md`.

- **Concise homepage (19 Dec, D-35).** Homepage cut to hero, why-free, explore (chips plus three
  examples), Chi Chi, trust band, businesses band and closing band: about 42% shorter on mobile.
  The opportunity-type cards and full photo panel moved to `/how-it-works`. Retired components:
  `CategoryExplorer`, `MarketOpportunitySection`, `OpportunityFilterContext`, `FounderStrip`,
  `HowItWorksAndStandard`.

- **Photo disclosures and registration wording (19 Dec, D-34).** Homepage "About photos and
  video" panel plus purpose-based lines on the four opportunity cards; consumer CTA is now "Become a
  LOTACHI Model" ("Become a Chi Chi" once the term is explained); copy separates model registration,
  the London and Essex pilot and the in-development marketplace; `CONSENT_VERSION` is `2026-12-19b`.
  **Founder to do:** update Formspree autoresponse emails to the new wording. Wellness/allied-health
  expansion is a proposal only (`docs/proposals/wellness-allied-health-expansion.md`).

- **First-time visitor pass (19 Dec, D-33).** Homepage hero explains the marketplace and treatment
  modelling, with "no experience or particular look needed"; a new "Why would a treatment be free or
  discounted?" section with four photo examples (`OpportunityTypes.tsx`); the founder's Chi Chi
  definition plus usage notes; a homepage founder strip (`FounderStrip.tsx`); and the nav regrouped
  under For Businesses and About us menus (`Nav.tsx` now renders both menus from `global.ts`).

- **Website audit (19 Dec, D-31).** The founder's 16-item audit brief is applied on the branch:
  London and Essex pilot wording, the shared taxonomy, the homepage category explorer, the provider
  form by provider type, split consent, `/brands` rebuilt, `/us` rebuilt plus `/us/providers`,
  contact routing, FAQ groups, the Model Care Standard concerns section, legal-page layout and a
  `robots` noindex guard for preview deployments.
  - Report: `docs/website-audit-2026-12.md`. Governance: `docs/legal-data-governance-audit-2026-12.md`.
    Field mapping: `docs/data-architecture/consent-and-forms.md` and `treatment-taxonomy.md`.
  - **Testing gotcha:** `.env.local` may hold a real Vercel Blob token. Any local test that submits
    the model form must stub `formspree.io` **and** `/api/signup-count`.

### What PR #28 contained (summary; merged and live since 19 Dec)

1. **Editorial Art Direction** rebuild of the homepage (approved 14 Dec), with the 12 refinements
   listed in `DECISIONS.md` D-02. Includes a paper-grain overlay, restrained motion, the category
   filter, an accessible opportunity carousel and a mobile sticky join bar.
2. **Broader positioning:** independent professionals are welcomed alongside academies (D-04).
3. **Every inner page redesigned** with shared editorial components, and copy made concise.
4. **Photo fixes the founder asked for:** heroes swapped, low-res and cropped images replaced, no
   repeats, no sad-looking subjects.
5. **Nav label** "For Models" (D-05).
6. **Email-capture fields** filled blush, with copy saying they are not the model or provider
   sign-up (`06675c5`).
7. **`/for-providers` rebuilt below the hero** (`a073764`, spacing in `dfcdb8c`):
   - Sticky image with four numbered benefits.
   - Black-cherry pricing band (£0 / Performance-based since D-28; the figures stack on mobile).
   - Four "Who it's for" tiles.
   - Compact "Coming later".
   - Berry closing band with the quote.
8. **`/how-it-works` rebuilt below the hero** (`047a253`):
   - Status key.
   - Five stages with a sticky jump-nav and one tag each (four Pilot, Aftercare Planned).
   - "What's next".
   - Two "Who it's for" link blocks.
   - Homepage join band.
   - The footer newsletter is hidden, so there's one sign-up per page.
9. **`Section spacing="compact"`** added (the homepage rhythm), used on those pages and on
   `/standards`.
10. **`/standards` rebuilt below the hero** (`f29433a`):
    - The eight commitments grouped into four moments, numbered 01–08 (DOM and visual order match).
    - An "If a provider falls short" section. Since D-28 it has a five-step escalation process plus a
      clinical-limits note (bug 13).
    - The three-photo row removed.
    - The "Still a draft" band left-aligned, wording unchanged (legal qualifier).
    - The newsletter band replaced by two closing link blocks (to `/models` and `/providers`).
    - Height at 1440: 3346 → 2751. 0 axe violations.
11. **Favicon** (`dc7e1a1`): the founder's ring-and-dot SVG (`public/icon.svg`, adapts to dark mode),
    plus a regenerated `favicon.ico` and `apple-touch-icon.png` on ivory. In `layout.tsx` the ICO is
    declared `sizes: "32x32"`, not `"any"`, so Chrome prefers the SVG.
12. **The reset-endpoint removal** (`304e5d8`), the same change as the `main` hotfix.
13. **Strategy decisions applied (17 Dec, D-27):**
    - `BrandForm` is rendered at `/brands#brand-form`. It replaces the closing band, and the footer
      newsletter is hidden there, so there's one sign-up per page.
    - Comparison prices were removed from the example data.
    - FAQ fee answer: "Recruitment fees are agreed with you before we begin sourcing models…"
    - Homepage strip: "A written standard every pilot provider agrees to."
    - The hero explainer, Chi Chi definition and share text are broadened.
    - The subscribe-success and share text treat 1,000 as a demand signal.
    - The brand form's outside-UK message says "international partner interest".
    - The example cards' "What to expect" list now shows Purpose and Requirements.

14. **D-28 items applied (17 Dec, late):**
    - **Provider pricing copy.** On `/for-providers`, `/providers` (FactsStrip, pilot note and meta),
      the heading is now "No set-up cost for founding providers." The figures are "£0, set-up or
      subscription in the founding-provider pilot" and "Performance-based, recruitment fees". The
      body is the founder's wording.
    - **Provider form.** The two £ fee-band questions are replaced by an optional step 3, "Pricing
      research", collapsed in a `<details>`. It asks:
      - whether they charge models
      - their price range in a local currency (defaulted from the first location's country by
        `src/lib/currency.ts`; 27 currencies plus Other)
      - what the fees cover
      - their interest in a recruitment fee
      - fixed, percentage or hybrid preference
      - urgent or specialist premium

      Price and currency appear only if they charge models. "To" must be at least "From".
      - Payload keys: `pricing_research_version`, `charges_models`, `model_price_currency`,
        `model_price_from`, `model_price_to`, `model_fee_covers`, `successful_fill_fee_interest`,
        `recruitment_fee_structure_preference`, `urgent_specialist_premium`.
      - `successful_fill_fee_range` is sent as null.
    - **`/standards` "If a provider falls short".** Five steps: you tell us → we review it → we ask
      for it to be put right → we restrict their opportunities → we suspend them. A bordered note
      says LOTACHI doesn't investigate clinical negligence or guarantee outcomes, and points to 999 or
      NHS 111 and the provider's professional or regulatory body. **Solicitor review is needed**
      (the page sits above the "A standard that grows with us." band; D-29 replaced the ordered steps with "may" language).
    - **Repeated photos removed.**
      - `/about`: the closing band now uses the founder's own `about/founder-story.jpg` instead of
        repeating `rediscovering.jpg`.
      - `/brands`: the photo row uses `home/opportunity-biab.jpg` instead of repeating `hero.jpg`.
      - A scan of 12 routes at 390 and 1440 found no visible repeated image.
    - **Homepage Chi Chi portraits (D-29).** All four now have dark backgrounds:
      `chichi-portrait-studio-short-hair.jpg`, `chichi-portrait-2.jpg`,
      `chichi-portrait-studio-laughing.jpg`, `chichi-portrait-4.jpg`. The earlier
      `chichi-portrait-smiling-studio.jpg` (Pexels 16154298) was dropped because its Pexels page shows
      no camera data, so it couldn't be checked as a real photograph.
    - **`/for-models` gallery (D-29):** `chichi-portrait-2`, `chichi-portrait-studio-hijab` and
      `chichi-portrait-4`. `chichi-portrait-3` (blonde bob) was removed at the founder's request.
      `chichi-portrait-1` is still used on `/models` and `/how-it-works`.
    - **Photo provenance (new photos, Pexels licence, camera data read from each Pexels page):**
      | File | Pexels ID | Camera, date |
      |---|---|---|
      | `home/chichi-portrait-studio-short-hair.jpg` | 38197025 | Canon EOS 70D, Oct 2023 |
      | `home/chichi-portrait-studio-laughing.jpg` | 2997544 | Canon EOS 7D, Mar 2019 |
      | `home/chichi-portrait-studio-hijab.jpg` | 35295548 | Canon EOS 5D Mark II, Nov 2025 |
      | `for-providers/who-academies.jpg` | 18186944 | Canon EOS R6, London, Oct 2021 |
      | `for-providers/who-hair-barbers.jpg` | 7697320 | Canon 5D Mark IV, Apr 2021 |
      | `for-providers/who-independent.jpg` | 8031807 | Canon 5D Mark II, May 2021 |
      | `for-providers/who-educators.jpg` | 35983895 | Sony ILCE-7M3, Jan 2025 |
      | `brands/hero.jpg` (19 Dec, founder's choice, replacing a more colourful photo; `photoPosition="55% center"` keeps both faces in the phone crop) | 7446917 | Canon EOS 5D Mark III, Mar 2021 |
      | `home/category-permanent-makeup.jpg` (19 Dec, square crop) | 8826403 | Nikon D850 |
      | `home/category-other-wellness.jpg` (19 Dec, square crop) | 3852192 | No camera data on Pexels (2020 upload): treat as unverified |
      | `home/category-makeup.jpg` (19 Dec) | crop of `for-models/opportunity-makeup.jpg` | as that photo |
      | `home/hero-portrait.jpg` (19 Dec) | crop of the old hero composite, source not documented | unverified |

      Camera data is evidence of a real photograph, not proof. `chichi-portrait-1/2/4` predate this
      record and their source isn't documented; treat them as unverified.

### Editorial simplification (18 Dec), awaiting review

The founder asked for about 30–40% less copy site-wide. It's on the branch, awaiting review:
**`docs/editorial-simplification-2026-12.md`** has the page structure, the copy, the numbers and the
open questions (`DECISIONS.md` D-30, a proposal).
- Visible copy is down 35% (5,781 → 3,747 words).
- `/for-models` is rebuilt as an acquisition page. Its hero photo is Pexels 5253943 (Sony ILCE-7M3,
  Aug 2020), and the makeup tile is Pexels 8031803 (Canon 5D Mark II, May 2021). The old
  body-contouring hero was removed.
- "Join Early Access" always goes to `/models`. The mailing list is "Get updates" (home closing
  band and footer). `ClosingBand` no longer takes an email.
- The forms are stepped with `useFormSteps` (`src/components/forms/steps.tsx`), on the client side
  only, with the same payload. Stepped `FormSection`s need the `hidden` *class*, because Tailwind's
  `flex` overrides the `hidden` attribute.
- New `Expandable` component (`<details>`, light or dark tone) for detail moved out of the main flow.

### Last verification results (17 Dec)

| Check | `/for-providers` | `/how-it-works` |
|---|---|---|
| Overflow, broken images, console errors at 390/768/1440 | none | none |
| axe-core WCAG 2 A/AA | 0 violations | 0 violations |
| Images | 7, all unique | all unique |
| Sticky | pins at 96px, releases | pins at 96px, releases; jump links focus the H3 |
| Words | 368 → 282 | 638 → 385 |
| Height at 1440 | 4882 → 3817 | 5920 → 4443 |

- **Site-wide "Now" tag audit (17 routes):** the only "Now" tag is the legend definition on
  `/how-it-works`.
- **Largest empty band at 1440:** homepage 57–61px, `/how-it-works` 65–81px, `/for-providers`
  70–86px.

---

## 2. Architecture

- **Stack:** Next.js 14.2 App Router, React 18, TypeScript strict and Tailwind 3.4. Vercel's root
  directory is `lotachi/`.
- **Copy:** every page's copy lives in `src/content/<page>.ts`. Shared nav, footer, emails, socials
  and form IDs are in `src/content/global.ts`. Legal copy is in `src/content/legal.ts`.
- **Routes** (`src/app/`):
  - Marketing: `/`, `/about`, `/for-models`, `/for-providers`, `/brands`, `/how-it-works`,
    `/standards`, `/faq`, `/contact`, `/us`.
  - Forms: `/models` (Chi Chi sign-up) and `/providers` (Founding Provider application).
  - Legal placeholders: `/privacy`, `/terms`, `/provider-terms`, `/cookies`, `/safety`.
  - Other: `sitemap.ts`, `opengraph-image.tsx` and `api/signup-count`.
- **Components:**
  - `src/components/ui/`: shared editorial primitives (see `DESIGN_SYSTEM.md` §8).
  - `src/components/home/`: homepage sections.
  - `src/components/forms/`: `ModelForm`, `ProviderForm`, `BrandForm` and `ContactForm`.
  - Also `EmailCaptureForm`, `Nav`, `Footer`, `CookieConsent`, `GA4Loader`, `UtmCapture` and
    `HowItWorksStages`.
- **Forms:**
  - All forms submit from the browser to **Formspree** (`submitToFormspree`). Each sends a
    `_gotcha` honeypot, `user_type` and UTM fields.
  - Formspree is one-shot: there's no database and no way to update a record.
  - `ModelForm` (about 16 fields) also posts to `/api/signup-count` on success, and picks London or
    elsewhere success copy using `lib/location.ts`.
  - `ProviderForm` has about 25 fields.
  - The footer email capture submits to the contact form, tagged with a source.
- **Sign-up counter:** `api/signup-count` stores a count in **Vercel Blob**. The homepage hides the
  counter when the store is missing or errors.
- **Analytics:** GA4 loads only if `NEXT_PUBLIC_GA4_MEASUREMENT_ID` is set **and** the visitor
  accepts analytics in the cookie banner. The ID **is set** in Vercel for production and preview
  (checked 17 Dec by name, without reading the value). It may be unset in a local `.env.local`.
- **Env var names** (values are in `.env.local` and Vercel, never in the repo):
  - `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_PROVIDER_EMAIL`
  - `NEXT_PUBLIC_FORMSPREE_MODEL_FORM_ID`, `NEXT_PUBLIC_FORMSPREE_PROVIDER_FORM_ID`,
    `NEXT_PUBLIC_FORMSPREE_CONTACT_FORM_ID`, `NEXT_PUBLIC_FORMSPREE_BRAND_FORM_ID` (not in
    `.env.example`; **set in Vercel** for production and preview, so `BrandForm` will work once
    rendered)
  - `BLOB_READ_WRITE_TOKEN` (not listed among the project env vars; probably injected by the Blob
    store integration, unverified)
  - `NEXT_PUBLIC_GA4_MEASUREMENT_ID`
- **Images** are in `public/`: `home/`, `for-providers/`, `about/` and `brand/` (logos). After
  replacing a file, run `rm -rf .next/cache/images` and restart the dev server.
- **Skill:** `lotachi/.claude/skills/impeccable` (a design skill) is installed.

---

## 3. Known gotchas

- **The repo is public.** Don't commit internal figures, personal details or secrets.
- After `scrollIntoView`, sticky-header overlap needs `scroll-mt-24` on the target.
- A sticky-position check must use `getBoundingClientRect().top + scrollY`. Don't mix viewport and
  document coordinates.
- Playwright: scroll the whole page before a full-page screenshot so lazy images load.
- The `/about` TikTok embed returns 403 in the cloud sandbox. That's the proxy, not a site bug.
- `npm run build` warns "Failed to find font override values for Bodoni Moda". This is harmless.
- When counting sign-ups on a page, count email inputs across the **whole page**, footer included.

---

## 4. Known bugs and loose ends

1. **Security: hardcoded reset token. FIXED everywhere (17 Dec).**
   - The `DELETE` handler in `src/app/api/signup-count/route.ts` let anyone holding a hardcoded
     token reset the counter. The repo is public, so the token was exposed.
   - Removed on this branch (`304e5d8`) and hotfixed to `main` (`de7c884`) on the founder's
     instruction. Production on lotachi.com is serving the fix. `DELETE` now returns 405.
   - The token stays in git history. That's harmless now that the handler is gone.
   - If the live count looks wrong, reset the Blob value by hand in the Vercel dashboard.
   - Never copy the token's value anywhere.
2. **`/brands` CTA. FIXED on the branch (17 Dec).** `BrandForm` is rendered at `#brand-form`.
   **Not yet verified:** a real test submission reaching Formspree on the preview (the sandbox can't
   reach the preview). The founder should send one.
   - ~~`/brands/hero.jpg` appeared twice.~~ **FIXED** (D-28 item 8).
3. ~~**Hero inset photo conflict.**~~ **FIXED (19 Dec, D-31).** The inset and an old "London pilot"
   badge were baked into the pixels of `home/hero-editorial.jpg`, so removing the code wasn't
   enough. The hero is now `home/hero-portrait.jpg`, a crop of the same portrait that excludes both
   (697×1300). It's a little soft on large retina screens; a higher-resolution original would help
   if the founder has one.
4. **Model Care Standard claim. FIXED on the branch (17 Dec):** "A written standard every pilot
   provider agrees to." / "Our own expectations, still evolving. Not an accreditation."
5. ~~**`sitemap.ts` omits `/us`.**~~ **FIXED (19 Dec).** `public/robots.txt` exists and is fine.
6. **`home.ts` has 8 TODOs:** a nanoblading reference photo, and placeholder "What happens" lines on
   the illustrative example cards.
7. **Design drift**, listed in `DESIGN_SYSTEM.md` §2 and §4:
   - Pills, circles and shadows in `CookieConsent`, `Badge`, `SocialLinks`, the Nav menu button and
     the hero inset.
   - Blush used beyond its documented "Chi Chi only" rule.
   - Unused `ui/OpportunityCard` and `StepFlow`.
   - `EmailCaptureForm` has an unused "light" variant.
8. **Wrong image dimensions.** `audience-chi-chis.jpg` is declared as 1600×1200 but is really
   1200×800 (in `closingCta.photo` and the `/for-providers` closing). Nothing renders wrong today.
9. **Spacing consistency.** Only `/for-providers`, `/how-it-works` and `/standards` use the compact homepage
   rhythm. Other inner pages still use the larger `Section` default (P-08, not requested).
10. **Centred text.** The FeatureBand on `/brands` is centred, at the founder's earlier request,
    while rebuilt pages follow "no centred body text". Ask before changing it. (`/standards` was
    left-aligned at the founder's request on 17 Dec.)
11. **Training-academy photo.** Resolved (D-29): `for-providers/who-academies.jpg` shows lash practice
    on a training head. There's still no classroom-wide photo.
12. **Stale docs.**
    - `README.md` still says Inter font, "no photography", no cookie banner and three forms.
    - `PRODUCT.md` has the old palette and London-only scope.
    - `.env.example` says there's no cookie banner and lacks the brand form ID.
    - Update them, or leave them and rely on the five handover files.
13. ~~**`/standards` placeholder.**~~ **FIXED (D-28 item 7).** The escalation process the founder
    specified replaces the TODO (`src/content/standards.ts`, `fallsShort`). The founder and a solicitor
    should still review the exact wording (it went live with PR #28 on 19 Dec).

**Copy that conflicts with Business Plan v3.2 or the 17 Dec directions** (found in the strategy
review; each fix awaits approval):

14. ~~Comparison "normal prices" on illustrative cards.~~ **FIXED** (all `comparablePrice` values are
    now null).
15. ~~FAQ "doesn't take a cut".~~ **FIXED** (D-27 E wording). ~~Provider pages "Per fill".~~
    **FIXED** (D-28 item 1).
16. ~~The "we launch at 1,000" copy.~~ **FIXED** (D-27 B).
17. ~~Narrow hero and share positioning.~~ **FIXED** (D-27 A). Meta descriptions and the FAQ
    "What is LOTACHI?" answer haven't been reviewed yet (P1, item 1).
18. ~~**Fee-range question** £ bands.~~ **FIXED** (D-28 item 2): replaced by optional pricing
    research in local currency.
19. **Provider types** on the provider form lack manufacturers and distributors. Those currently go
    through the (unrendered) brand form.
20. **The five pillars aren't named anywhere on the site** (P1, item 4).

---

## 5. Paused brief: "Request B" (splitting the forms)

**Status: fully specified by the founder, paused, never started.**

**Storage decided 17 Dec (D-27 H):** a unified backend. Option (a) below, in its fuller form. The
schema, migration and consent design are in `docs/data-architecture-proposal.md`, **awaiting the
founder's review**. Request B starts once that's approved.

### The original blocker (kept for the record)
The brief needs:
- answers saved one at a time to an existing record
- a check that reloads the stored record
- consent stored with a timestamp and wording version
- duplicate emails handled silently

Formspree is one-shot and can't update records. The brief also says "don't change where
submissions are stored". The founder must choose between:
- **(a)** a real datastore behind an API route (for example Vercel KV or Postgres), keeping
  Formspree for notifications, or
- **(b)** a second Formspree submission for the follow-up answers, and dropping the save-as-you-go
  and reload checks.

### Spec (founder's wording condensed)

**Step 0: inventory.**
- List every form: homepage hero, homepage join band, footer newsletter, `/models`, `/providers`,
  `/contact`, `/brands`.
- For each, record its fields, destination, validation, spam protection and success state.
- Keep the honeypot. Don't remove backend fields; add new fields as nullable.

**Shared rules for all forms.**
- **Fields:** white or ivory, 1px `#CDBDB3` border, 2px corners, at least 48px tall, black-cherry
  labels above the field (never placeholder-only).
- **Chips:** ivory with the same border, at least 44px. Selected chips are black cherry with ivory
  text. Berry focus ring and berry primary button. No pills.
- **Required and optional fields:** a berry asterisk plus "Required" for screen readers;
  "(optional)" on optional fields. Keep required fields to a minimum.
- **Validation:** inline, on blur and on submit. Link errors with `aria-describedby`, move focus to
  the first error and keep what the user typed.
- **Input types:** correct types and `autocomplete` (email, given-name, organization,
  address-level2, tel).
- **Submitting:** a loading state, and double submits blocked.
- **Duplicate email:** same success message ("You're on the list. We'll be in touch."). Never
  reveal who has signed up.
- **Consent:** privacy acknowledgement and marketing consent are separate. Marketing is an unticked,
  optional box. Store a timestamp and the consent-wording version.
- **Robustness:** works with reduced motion. Sign-up works without JavaScript where possible.

**Chi Chi sign-up** (`/models`, homepage hero, homepage join band).
- **Required:** email, first name, town or city. Keep country only if the backend needs it,
  defaulted from the browser locale.
- **Interest chips:** Hair, Aesthetics, Beauty, Nails, SPMU, Other (at least one).
- **Checkboxes:** required "I'm 18 or over and I accept the Privacy Policy."; optional "Email me
  about model opportunities and LOTACHI updates."
- **Button:** "Join free", with "About 30 seconds." next to it.
- **Homepage versions:** email first, then the other required fields appear in place.
- **Remove:** postcode, preferred areas and the separate country field.

**Chi Chi follow-up "Get matched faster".**
- **Header:** "You're signed up. These help us match you, and you can skip any."
- **One question per screen:**
  - Progress bar and "3 of 6", plus Back, Skip and Finish later.
  - Single-choice answers auto-advance after about 250ms; the first screen says "Tap an answer to
    continue".
  - Multi-select and text questions use Next.
  - On each advance, focus moves to the heading and an aria-live region announces "Question N of 6".
  - Each answer is saved as it's given.
- **Questions:**
  1. Travel distance: 3 / 5 / 10 miles / Further, if it's worth it / Any distance.
  2. When free: weekday or weekend × daytime or evening, multi-select.
  3. Shortest notice: Same day / Next day / 2–3 days / A week or more.
  4. Priced opportunities: Free only / Free or low-cost / Open to discounted.
  5. Mobile number (optional).
  6. How they heard about LOTACHI: TikTok / Instagram / Friend or family / A provider or academy /
     Search / Other.
- **End screen:** "You're all set.", "Tell a friend" (Web Share API, or copy link) and a link home.

**Founding Provider application** (`/providers`).
- **Required:** name, organisation or business, email, town or city.
- **Categories:** Hair / Beauty / Aesthetics / Nails / SPMU / Other (multi-select).
- **Models needed per month:** 1–2 / 3–5 / 6–10 / 11–20 / 21–50 / 50+ / Varies a lot.
- **Checkboxes:** optional "I have real model opportunities LOTACHI could help fill during the
  pilot."; required privacy; optional updates.
- **Button:** "Apply for a pilot place", with "About a minute. Nothing is binding until you sign a
  pilot agreement."
- **Above the form:** the two figures instead of the long paragraph. Since D-28 they're "£0 |
  set-up or subscription (pilot)" and "Performance-based | recruitment fees".
- **Stop asking** "Your role", "Are you responsible for approving new partnerships?" and the
  recruitment-description box. Keep those backend fields.

**Provider follow-up "Help shape the pilot, 2 minutes".**
- Same pattern as the Chi Chi follow-up.
- **Questions:**
  1. Provider type: Training academy / College / Salon / Clinic / Independent professional / Other.
     This also answers the founder's "which would a hairdresser pick?".
  2. What they need models for: Training / Assessment / Demonstration / Portfolio / Content
     creation.
  3. How often places are hard to fill: Often / Sometimes / Rarely / Never.
  4. Last-minute cancellations: Frequently / Occasionally / Rarely / Never.
  5. How they find models today: Facebook / WhatsApp / Customer database / Mailing list / Friends or
     family / Instagram / Own website / Other.
  6. Requirements expected in the next 30 days: None yet … More than 10 / Not sure yet.
  7. Would they pay a successful-fill fee: Yes / Possibly, depends on the fee / Only for certain
     requirements / No.
  8. Fee range: Under £5 / £5–£10 / £10–£20 / £20+ / Depends. Show only if question 7 isn't "No".
     This is already the public research question on the form.
  9. Biggest challenge (optional text).
  10. Phone and website (optional), plus "Add another location".
- **End screen:** "Thank you. We'll be in touch about a pilot place, and we'll send the short pilot
  agreement before anything starts."

**`/contact`.**
- **Fields:** name, email, reason (General / Provider / Partnership / Feedback), message.
- **`#feedback`:** preselects Feedback and focuses the message.
- **Success:** "Thanks. Your message is with us and we'll reply by email."

**`/brands`.** Five fields at most: name, company, work email, "What would you like to explore?"
(Product training models / Launch or demo events / Educator network / Other), message (optional).

**Footer newsletter.**
- Email plus "Subscribe".
- Consent line: "By subscribing you agree to receive occasional LOTACHI updates. Unsubscribe any
  time."
- Same success and duplicate handling.

**Checks.**
- Build and lint.
- Playwright at 390/768/1440 for every form: overflow, validation, error focus and announcements,
  duplicates, honeypot, follow-up flows, saved answers confirmed by reloading the stored record,
  the conditional fee question and `#feedback`.
- axe-core, a keyboard-only run and reduced motion.
- Field counts before and after.
- Summary with the inventory, backend changes, and screenshots of `/models` and `/providers` at 390
  and 1440.

---

## 6. Before real bookings or payments (not website work, but they block launch)

Full lists are in `docs/legal-readiness-checklists.md`. These need a UK solicitor and the founder.

- **Controller (D-32, 19 Dec):** the founder, trading as LOTACHI, is the data controller; the
  Privacy Policy names them and covers a later move to a company.
- **Company:** incorporate LOTACHI LTD (separate from the founder's sole-trader name). Still to do:
  a Companies House name check, trademark clearance, ICO registration and LOTACHI's own insurance.
- **Bookings and payments:**
  - Booking terms, cancellations and refunds (Consumer Rights Act 2015; CCRs 2013).
  - Payment processor and PCI.
  - Client money and FCA questions, if LOTACHI ever takes consumer payments.
- **Age:** age assurance once bookings exist (D-15).
- **Media:** a media consent flow (`docs/media-consent-standard.md`).
- **Health data:** before any health-adjacent data, an Article 9 condition, a DPIA and a privacy
  update.
- **Legal pages:** a solicitor reviews them before launch.
- **Inboxes:** confirm `hello@` and `providers@` are monitored.
- **Domain:** move `lotachi.com` DNS (Namecheap) to Vercel. Steps are in `README.md`.

---

## 7. Suggested next steps (in order)

**21 Dec: Formspree is at 75% of its 50-a-month free limit.** The founder asked for a move to a
PostgreSQL database plus email campaigns. The proposals, awaiting approval, **nothing built or
bought**, are:
- `docs/registration-platform-proposal-v3.md`
- `docs/communications-proposal.md`
- `docs/data-architecture/v3-schema-extensions.sql` and `v3-smoke-test.sql` (passes locally,
  synthetic data only)
- `docs/proposals/email-templates/`

The cost estimates were given to the founder privately and are not in the repo. **First decision:**
a short paid Formspree bridge (proposal v3 §0). Don't create infrastructure, change production or
import data without approval.

**20 Dec: final refinement (D-37) is merged (PR #29) and live.** Its open decisions are
`docs/final-refinement-2026-12.md` §7. Matching hasn't started (founder, 20 Dec), so the "we'll match
… once matching starts" copy stands; update it and have the Privacy Policy reviewed before matching
begins. Most urgent: the production registration test below (still owed, now covering both PR #28
and PR #29), then the solicitor brief. Merges and deploys happen only on the founder's explicit
instruction.

**19 Dec, late: PR #28 is merged and live.** First:
- **Test the registration journey on lotachi.com:** one real model registration (and, if the
  founder agrees, a provider and a brand enquiry), confirm each arrives in Formspree and the sign-up
  counter rises. Report the result to the founder.
- **Founder to do (outside the repo):** update the Formspree autoresponse emails to the "Become a
  LOTACHI Model" wording (D-34).
- **Open question:** the hero photo crop on phones (220px tall, D-35). The founder asked why it was
  cropped; options offered were restoring 280px on phones, a purpose-made wider crop, and restoring
  620px on desktop. No decision yet.
- **Solicitor:** legal pages still say "waitlist" and "early access" (D-34), plus the D-32 items.

**19 Dec:** the website audit (D-31) is on the preview for review. The founder decisions it needs
are listed in `docs/website-audit-2026-12.md` §7; the governance questions are in
`docs/legal-data-governance-audit-2026-12.md` §9–§10.

**18 Dec:** the editorial simplification (D-30) awaits the founder's review; see
`docs/editorial-simplification-2026-12.md` §8 for the questions.

**Current status (17 Dec, end of day):** A–H are decided (D-27). The data architecture is approved in
principle (D-28). Its items 1, 2, 7 and 8 are on the branch. Proposal v2 awaits review before the
Phase 1 build.

1. **Get the founder's review** of:
   - proposal v2: the ERDs (§3), schema (§4 and `docs/data-architecture/phase1-schema.sql`), access
     model (§7), environments (§8), migration (§9), phases (§10) and the decisions list (§11)
   - the escalation wording on `/standards`, also for the solicitor
2. **Founder test:** send one brand enquiry on the preview and confirm it arrives in Formspree.
3. **Small safe fixes:** ~~add `/us` to the sitemap~~ (done 19 Dec, with `/us/providers`); correct the `audience-chi-chis.jpg` dimensions;
   add the missing names to `.env.example`.
4. ~~**Test the full registration journey on the preview, then decide on merging PR #28.**~~ PR #28
   was merged on 19 Dec; the journey test now happens on production (top of this section).
5. **Remaining P1 items**, with the founder approving the wording item by item:
   - meta descriptions and the FAQ "What is LOTACHI?" answer (the hero and share text are done)
   - "Works with what you already use" on `/for-providers`
   - `/brands` rebuilt around the four models, with Audiences as a future offering (D-27 D)
   - the five-pillar roadmap block
   - the International Partner Interest route and form field on `/providers`
   - provider-type options that include manufacturers, distributors and educators (D-27 F)
6. **Phase 1 backend**, once the founder approves v2: the minimum backend for early access and the
   concierge pilot, built on the preview only behind the `REGISTRATION_BACKEND` flag, with Request B
   as the screen spec.
   - No production database, no Formspree import and no production deploy without explicit approval.
   - Phase 2 (pilot operations) and Phase 3 (accounts, billing, Audiences) follow the proposal §10.
   - Audiences also waits for a solicitor review, a DPIA and ICO registration.
7. **Optional, ask first:** compact spacing on the other inner pages, and design-drift cleanup.

**Every strategy change must keep to:** no new commercial commitments, no prices, projections or
launch dates, no visual redesign (D-26), and no production deploy without explicit approval.
Explicit approval covers the change it was given for; ask again for the next one.

---

## 8. Working with the founder

- Messages are short and informal, often with a screenshot. "preview" or "link" means: send the
  Vercel preview URL. Check mobile too.
- The founder often answers a multiple-choice question by sending a new message instead. Treat that
  message as the answer.
- Big changes come as long, precise briefs. Follow them literally. End with a review summary: what
  changed, checks, word counts and page heights before and after, and screenshots.
- Wants concise, human, warm beauty copy, not tech. No more wholesale redesigns.
- Very particular about photos: no cropping, no low resolution, no repeats, happy and diverse
  subjects, nothing out of place.
- One clear sign-up action per page. Model and provider CTAs must be obviously different.
- Never merge or deploy to production without explicit approval.
