# LOTACHI — Handover

Last updated: 2026-12-17. This file covers where the work stands, what's broken and what comes next.
Read `CLAUDE.md` first. Decisions are in `DECISIONS.md`, design rules are in `DESIGN_SYSTEM.md` and
the business is in `BUSINESS_CONTEXT.md`.

---

## 1. Where things stand

- **Live production** is `main`. Its last merge was PR #27, which added the `/us` landing page.
- **All current work** is on branch `editorial-art-direction`, which is **PR #28** → `main`.
  - The PR is open, unmerged and mergeable.
  - The branch is 45 commits ahead of `main` and 0 behind.
  - CI ("Vercel Preview Comments") was green on the last code commit, `dfcdb8c`.
- **Preview:** https://lotachi-git-editorial-art-direction-maksycodes-projects.vercel.app
- **Before PR #28 can merge:** the founder wants the **full registration journey tested** (sign-up
  forms end to end, including Formspree delivery and the sign-up counter). Merge and production
  deploy happen only on the founder's explicit instruction.

### What PR #28 contains (summary)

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
   - Black-cherry pricing band (£0 / Per fill).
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
9. **`Section spacing="compact"`** added (the homepage rhythm), used on those two pages.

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
  accepts analytics in the cookie banner. The ID is currently unset.
- **Env var names** (values are in `.env.local` and Vercel, never in the repo):
  - `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_PROVIDER_EMAIL`
  - `NEXT_PUBLIC_FORMSPREE_MODEL_FORM_ID`, `NEXT_PUBLIC_FORMSPREE_PROVIDER_FORM_ID`,
    `NEXT_PUBLIC_FORMSPREE_CONTACT_FORM_ID`, `NEXT_PUBLIC_FORMSPREE_BRAND_FORM_ID` (not in
    `.env.example`)
  - `BLOB_READ_WRITE_TOKEN`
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
2. **`/brands` CTA is a dead anchor.**
   - "Discuss a partnership" points to `#brand-form`, and `/providers` links to `/brands#brand-form`.
     But `BrandForm` isn't rendered on any page.
   - This is task #16, still undecided. Options: render `BrandForm` on `/brands`, or point the CTA
     at `/contact`. The founder decides. The missing partner images from task #16 are resolved: no
     broken image references remain.
3. **Hero inset photo conflict.** The founder asked for "the small picture on the hero pic" to be
   removed (15 Dec). It was restored ten minutes later and is still live. It also breaks the
   no-shadow rule. Ask the founder (`DECISIONS.md` Part C #17).
4. **Model Care Standard claim.** The homepage says "Every provider agrees to our Model Care
   Standard." (`home.ts`). No providers are live yet, so this reads as a current claim. Proposal
   P-09: make it pilot-scoped or future tense. Needs the founder's OK.
5. **`sitemap.ts` omits `/us`.** `public/robots.txt` exists and is fine.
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
11. **Missing photo.** There's no real training-academy or classroom photo. `audience-providers.jpg`
    stands in for the "Training academies" tile.
12. **Stale docs.**
    - `README.md` still says Inter font, "no photography", no cookie banner and three forms.
    - `PRODUCT.md` has the old palette and London-only scope.
    - `.env.example` says there's no cookie banner and lacks the brand form ID.
    - Update them, or leave them and rely on the five handover files.
13. **`/standards` placeholder: founder to write.** The "If a provider falls short" paragraph is
    a visible `[TODO: …]` placeholder (`src/content/standards.ts`, `fallsShort.body`). The
    founder writes the real policy. Don't invent it.

---

## 5. Paused brief: "Request B" (splitting the forms)

**Status: fully specified by the founder, paused, never started. Don't start it until the storage
question below has been answered.**

### The blocker: put this to the founder first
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
- **Above the form:** the two figures (£0 | subscription or set-up cost; Per fill | only after
  confirmed attendance) instead of the long paragraph.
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

1. **Ask the founder** about:
   - storage for Request B (§5)
   - the `/brands` CTA (bug 2)
   - the hero inset (bug 3)
   - the Model Care Standard line (bug 4)
   - the "model opportunities" terminology (P-07)
2. **Small safe fixes:** add `/us` to the sitemap; correct the `audience-chi-chis.jpg` dimensions;
   add the missing names to `.env.example`.
3. **Test the full registration journey** on the preview (Chi Chi and provider forms, through to
   Formspree and the counter), then report to the founder so they can decide on merging PR #28.
4. **Request B**, once storage is decided.
5. **Optional, ask first:** compact spacing on the other inner pages, and design-drift cleanup.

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
