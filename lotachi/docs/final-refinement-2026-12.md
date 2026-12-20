# Final refinement review (20 Dec 2026)

The founder's final refinement brief (14 sections). The work is on the preview branch
`final-refinement`, which is cut from `main` plus the handover docs update. **Update, 20 Dec: merged
as PR #29 (`4e7aeb5`) and deployed to lotachi.com on the founder's instruction.** Decision log entry: `DECISIONS.md` D-37.

The method was:
- Read the decision log against the brief, so completed work wasn't repeated.
- Measure every public page.
- Run three parallel audits: legal and consent, forms and technical, and a profiling and dashboard
  proposal.
- Apply the safe fixes, then verify.

---

## 1. Already addressed before this pass (not repeated)

| Brief section | Already in place | Where |
|---|---|---|
| 1. Primary CTA "Become a LOTACHI Model" | Yes | D-34 |
| 1. Separating registration, pilot and marketplace | Yes | D-34, D-35 |
| 3. Homepage progressive disclosure | Yes, shortened by 42% on 19 Dec | D-35 |
| 4. Purpose-based photo lines in place of "sometimes/often/usually" | Mostly | D-34 |
| 5. Independent professionals welcomed; "no salon, academy or company needed" | Yes | D-04, D-31 |
| 5. Model coordinator wording (founder's, verbatim) | Yes | D-31 item 6 |
| 6. No published fee structure; "£0 setup or subscription during the pilot" | Yes | D-27 E, D-28, D-29 |
| 7. Four brand areas with Pilot, Planned and Exploring tags | Yes | D-31 item 5 |
| 8. `/us` and `/us/providers` in US terms; international interest route | Yes | D-29, D-31 |
| 9. Approved data architecture (proposal v2) | Awaiting review | D-28 |
| 10. The standard as a written policy, not an accreditation; review-status disclosures | Yes | D-11, D-29 |
| 11. Optional boxes unticked; consent version on every form; operator named | Yes (audit re-checked) | D-31, D-32 |
| 13. Provider form conditional fields for self-employed providers; decision-maker questions; searchable city with "not listed" | Yes (audit re-ran) | D-31 |

---

## 2. Outstanding issues, prioritised

### Critical

| # | Issue | Status |
|---|---|---|
| C1 | `public/robots.txt` conflicted with `src/app/robots.ts`. In dev, `/robots.txt` returned a 500. Elsewhere the static file wins, so the noindex guard for preview deployments was lost. | **Fixed:** static file removed. Production now serves `Allow: /`, `Disallow: /api/` and the sitemap. |
| C2 | Consumer copy says "we match models with providers by hand" (homepage, `/how-it-works`, `/models`, FAQ). The Privacy Policy says details aren't shared with providers. | **Answered 20 Dec: not yet.** The copy now says "we'll match … once matching starts", consistent with the Privacy Policy. The solicitor must review the Privacy Policy before any details are shared. |
| C3 | The model form's notice treats opportunity emails as part of registration (legitimate interests). The Privacy Policy treats the same emails as consent. | **Solicitor:** choose one lawful basis. |
| C4 | The signup counter overwrote the real count with 1 if a read failed. Anyone can also call it to inflate the number. | **Fixed:** the count is only reset when the file genuinely doesn't exist. Rate limiting is recommended (R10). |
| C5 | The `/about` TikTok video loaded from TikTok before any consent, and no policy mentions it. | **Fixed:** the video loads only when the visitor presses "Play the video", which notes that TikTok may set cookies. |
| C6 | When the "Get updates" form failed on the server, it told visitors their email was invalid. | **Fixed:** it now shows a separate message saying something went wrong sending. |
| C7 | The site says providers "agree in writing" to the Model Care Standard and self-attest. The provider form never shows or asks them to accept the Provider Terms. | **Founder and solicitor:** add an acceptance step before any provider is listed. |
| C8 | The full registration journey has never been tested on production (owed since the 19 Dec merge, D-36). | **Founder's go-ahead needed.** It requires one real submission. |

### Recommended refinements (not done; most need a solicitor or a founder choice)

- **R1 Privacy Policy accuracy:**
  - It says GA4 runs "if and when it is switched on", but the Measurement ID is set.
  - It doesn't list what GA4 receives (form-interaction events), the cookie names or lifetimes, or Google as a US recipient.
  - Its provider field list still has the retired fee range and leaves out newer pricing-research fields.
- **R2 Withdrawing consent may not delete GA cookies:** `consent.ts` deletes them without a `domain=`. Test this in a browser on the preview.
- **R3 The cookie choice starts as a 44px dot.** The Cookie Policy describes a banner. Decide which the site should have.
- **R4 The mailing list** sends `marketing_opt_in: true` without a privacy acknowledgement. An unsubscribe line and a Privacy Policy link are now shown. Whether that's enough is for the solicitor.
- **R5 The mobile number** says it "helps with short-notice opportunities", but contact by phone or SMS isn't described anywhere.
- **R6 Legal pages** hide their draft or review notices, so they read as final. D-17 says they stay marked as placeholders.
- **R7 The contact form's concern route** invites health details. The Privacy Policy says no health data is collected.
- **R8 Analytics:**
  - Add standard `sign_up` and `generate_lead` events.
  - Track the hero, sticky bar and explore CTAs. Only the nav and footer are tracked today.
  - `provider_signup_completed` now carries `programme` and `market`.
- **R9 Category preselection** works only on the model form. Provider and brand forms could take one too.
- **R10 Rate-limit** the signup counter.
- **R11 US provider form:** the stored `provider_type_label` uses the UK label, and one error says "organisation".
- **R12 Insurance wording** differs: the Safety page says "where relevant", while the Provider Terms require both types.
- **R13 Response times:** "within a few working days" is published (`/contact`). The audit said not to publish one until it's reliable.

### Future development (proposals only)

- **Progressive profiling and an internal demand dashboard:** `docs/proposals/progressive-profiling-and-demand-dashboard.md`.
- The Phase 1 backend (D-28).
- Changing "model opportunities" wording sitewide (P-07).
- A structured listing schema for photo and video disclosure (P-10).

---

## 3. Changes made on the preview branch

**Homepage**
- **Hero:**
  - "LOTACHI is building a marketplace where everyday people become treatment models for students, qualified professionals, independent practitioners, educators and brands."
  - Reassurances: "No modelling experience · No particular look or following · Free to register, 18+".
  - Badge: "Model registration open worldwide".
  - Under the CTA, the founder's line, verbatim and in bold: "Starting in London and Essex. Register from anywhere in the world and help shape where we launch next."
  - Then: "The marketplace is still in development. Registering doesn't book a treatment or guarantee an opportunity."
- **Why free:** shorter. The photo line no longer makes a frequency claim. It says a yes to a treatment is never a yes to promotional photos.
- **Chi Chi:** the founder's new definition, plus "Not a fashion or commercial model: no experience needed, and not every opportunity involves public photos or content."
- **Trust band:** the founder's Model Care Standard principle, verbatim.
- **Business band:** "In the US? LOTACHI in the US" link; "No salon or company needed".
- **Closing band:** demand worded positively ("Areas with more registrations become stronger candidates for launch, alongside provider availability and operational readiness"). The same wording is now on `/models`, `/us` and the FAQ.

**/how-it-works**
- A new panel, "Why photos or video might be requested", sits before the examples. It lists five purposes: consultation and treatment records; training and assessment records; educational demonstrations; professional portfolios; social media, advertising and promotion.
- Requirements are explained before you agree. Promotional use needs separate consent.
- The cards' photo lines make no frequency claims.
- **Aftercare stage: Planned → Pilot.** Aftercare comes from the provider now; keeping notes in LOTACHI is planned.
- The repeated status paragraph was removed. "What's next" went from six items to four.

**/for-models**
- Shorter hero and benefits. The Chi Chi line follows the new definition.
- "Treatment modelling, not fashion modelling".
- The founder's principle in the care section.
- The photo FAQ now explains the purposes.
- One FAQ was dropped (supervision is covered in the care section). One journey step merged.

**/for-providers**
- **Outcomes framed as pilot aims, "not yet proven":**
  - less time sourcing models
  - help with last-minute cancellations
  - a wider pool of models
  - works with booking systems, WhatsApp groups and model pools
- **Pricing**, scoped to the pilot:
  - Heading: "No subscription during the pilot". It was "Without another subscription".
  - During the pilot, any recruitment fee is linked to successful recruitment and agreed in writing before recruitment begins.
  - Treatment payments go directly to the provider.
  - Pricing after the pilot isn't set and may vary by service, within the referral and commission rules for the provider's work and location.
- **Tiles:** "Salons, clinics & spas"; "Educators, trainers & manufacturers". Captions tightened.

**/brands**
- Intro: LOTACHI connects consumers, professionals, educators and manufacturers through real treatments and education. "Not an influencer agency."
- The four models are named as in the brief. Each has one illustrative example (haircare, skincare, cosmetics, aesthetics) in place of its bullet list. No brand, campaign or result is implied.

**/standards**
- The "help someone train" commitment is replaced by the founder's principle, so the standard covers every model.
- The intro calls the standard "our written policy".

**Forms, consent and technical**
- "Get updates" forms: an "Unsubscribe any time. See our Privacy Policy." line, and a separate message when sending fails.
- International and US provider forms no longer say they'll email "about the pilot".
- Model form, step 3: "providers ask for promotional photo or video consent separately".
- **Country search** accepts UK, USA, Britain, England, UAE, Holland and similar.
- **Error messages** are tied to their fields (`aria-invalid` and `aria-describedby`), comboboxes included.
- **Tap targets** of 44px for "Add another location", the US back link, the /for-models text links and "View on TikTok".
- **SEO:**
  - Homepage meta description: 330 → 150 characters. `/for-models` shortened too.
  - Titles no longer repeat "LOTACHI".
  - `/about` description expanded.
- **Images:**
  - The 2.4 MB, 4000×6000 hairdresser photo is resized to 2000×3000 (850 KB). It is not cropped.
  - Logos get a `sizes` hint, so the optimiser stops serving 1920px-wide versions.
- **Buttons:** labels are semibold, to set actions apart from nav links. No other visual change.

---

## 4. Word count and page height

Visible `main` words at 1440. Heights are full-page `scrollHeight` at 390 and 1440. "Before" is
`a0d3d2d`.

| Page | Words before → after | Change | Target | Height 390 | Height 1440 |
|---|---|---|---|---|---|
| `/` | 517 → 538 | +4% | −5–10% | 6,032 → 6,190 | 4,336 → 4,378 |
| `/for-models` | 413 → 362 | −12% | −20–25% | 6,775 → 6,550 | 4,859 → 4,760 |
| `/for-providers` | 386 → 366 | −5% | −15–20% | 7,075 → 7,051 | 4,861 → 4,837 |
| `/how-it-works` | 660 → 580 | −12% | −15–20% | 6,965 → 6,709 | 4,776 → 4,849 |
| `/brands` | 414 → 411 | −1% | −10% | 5,603 → 5,483 | 3,322 → 3,221 |

**Targets missed, and why:**
- The brief also asked for content these pages didn't have:
  - the homepage demand line and Chi Chi usage note
  - provider outcomes and the "aims, not proven" note
  - the five photo purposes on `/how-it-works`
  - one example per brand model
- Most of the old copy was already short after D-30 and D-35.
- To reach the targets, the next cuts would remove things the brief says to keep: the provider tile captions, the 129-spaces stat, the For Models FAQ, the "Do I get paid?" answer. They're listed for the founder's choice (§7).

---

## 5. Test results (20 Dec)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `npm run lint` | Pass, no warnings |
| `npm run build` | Pass. `/robots.txt` is now the route handler. |
| All 19 routes at 390, 768 and 1440 (57 loads): axe WCAG 2 A/AA, overflow, broken images, duplicate images, console errors, dead anchors | 57/57 pass. The only flag is the known homepage "duplicate": the mobile carousel and desktop grid share images, and only one is visible. The `/about` page error from the TikTok iframe is gone. |
| Internal links (technical audit; 108 hrefs including menus) | 0 404s, 0 dead anchors |
| Model form journey (Formspree and counter stubbed) | Pass: category preselect, validation, US city search, manual "not listed" city, unticked marketing box, consent version `2026-12-19b`, one intercepted post |
| Provider forms (audit) | Pass: self-employed types hide role and decision-maker questions; business types require them |
| This pass's fixes | Pass: country aliases; error links on all fields; 0 TikTok requests before "Play"; mailing list failure message; Privacy link; international notice |
| GA4 before consent | 0 Google requests in 38 audited loads (the Measurement ID is empty locally) |

Screenshots: homepage at 390 and 1440, `/how-it-works` at 1440, `/for-providers` at 390, `/brands` at
1440 and `/for-models` at 390. These were sent in the session; they aren't committed.

---

## 6. What could not be verified

- lotachi.com itself, the Vercel preview and production headers, and what production serves for
  `/robots.txt` today. The sandbox can't reach them.
- That GA4 loads after consent, and which cookies it sets. No Measurement ID locally.
- That the brand form submits. Its Formspree ID isn't set locally.
- The Formspree autoresponse emails, and their unsubscribe links.
- Whether any manual matching or sharing with providers is happening (C2).
- Cookie deletion on withdrawal (R2).
- The legal conclusions. Everything in §2 marked "solicitor" is a question, not a finding.

---

## 7. Decisions for the founder

1. **Approve the copy on the preview.** Especially:
   - the Aftercare status change (Planned → Pilot)
   - the pricing heading "No subscription during the pilot"
   - "Not an influencer agency"
   - the four brand examples
   - "Educators, trainers & manufacturers"
   - the reworded photo consent line (promotional photos need separate consent; private treatment records can be part of a treatment)
2. ~~**Matching (C2).**~~ Answered: not yet. The copy is now future-tense.
3. **Solicitor brief.**
   - Points to brief: C3, C7, R1–R7, R12 and the proposal's §1.5.
   - Should I prepare the factual Privacy Policy and Cookie Policy corrections (GA4 status, the TikTok click-to-load, the field list) as a marked draft for the solicitor?
4. **Provider Terms acceptance (C7).** Add an acceptance step to the provider form?
5. **Cookie choice (R3):** keep the dot, or show a visible first-visit banner?
6. **Word-count targets.** Accept the current lengths, or cut further? Candidates: the provider tile captions, the 129-spaces stat, one more For Models FAQ.
7. **Progressive profiling and dashboard.** The nine decisions at the end of the proposal.
8. **Production.**
   - The registration journey test (C8): still owed on production.
   - ~~Whether to merge `final-refinement` to `main` and deploy.~~ Done on 20 Dec (PR #29).
9. **Still open from 19 Dec:**
   - the hero photo crop
   - the Formspree autoresponse wording
