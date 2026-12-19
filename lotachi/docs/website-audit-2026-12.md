# Website audit and refinement (19 Dec 2026)

The founder's 16-item audit brief, applied on `editorial-art-direction` (PR #28). It refines the
existing editorial identity: logo, palette, type and components are unchanged. **Nothing is merged
or deployed to production.** Decisions: `DECISIONS.md` D-31. Governance:
`docs/legal-data-governance-audit-2026-12.md`. Field mapping:
`docs/data-architecture/consent-and-forms.md` and `docs/data-architecture/treatment-taxonomy.md`.

Commits: `b16edf8` (taxonomy, explorer, provider form, consent), `edc1a04` (brands, providers,
US, contact, noindex), `e401370` (editorial pass) and the verification commit that follows.

## 1. Page-by-page changes

**Site-wide**
- "London" pilot → "in and around London and Essex" in copy, metadata, footer and the
  pilot-area check (`src/lib/location.ts`: Essex postcodes CM, CO, SS and a Chelmsford radius).
- Decorative numbering removed (homepage steps, `/for-models`, `/how-it-works` stages, the
  Standard's 01–08). Form step numbers stay: they're functional.
- `robots.ts` and page metadata: **noindex on Vercel preview and development deployments only**,
  never production. `/us` and `/us/providers` added to the sitemap.
- Footer: "LOTACHI in the US" and "Raise a concern" links. For Businesses menu: "LOTACHI in the US".

**Homepage `/`**
- Hero: one photograph. The old file had the inset portrait and a "London pilot" badge baked into
  its pixels; it's replaced by a clean crop of the same portrait (`home/hero-portrait.jpg`).
- Headline kept. New explainer: models for academies, qualified professionals, independent
  practitioners, educators and brands; early access now, booking planned. Badge: "London & Essex
  pilot".
- New **category explorer**: the nine categories as tiles, with a dark panel showing what each
  involves, who usually offers it, and "Join early access" → `/models?interest=<id>#join-form`
  (category preselected). "See an illustrative example" filters the example cards.
- The 129-spaces stat band moved to `/for-providers`.
- How it works: status-tagged steps (Now / Pilot / Planned) instead of 01–03.
- Provider and brand panels under a "For businesses" heading, each with two CTAs. The brand panel
  uses the new `/brands` positioning.

**For Models `/for-models`**
- The founder's four core benefits, without numbers, plus a primary CTA in the band.
- Category tiles from the shared taxonomy; each opens registration with the category preselected.
- Journey keeps Now/Pilot/Planned tags; numbers removed.
- Model FAQ trimmed to the three questions shown (the 13 unused entries are gone; `/faq` has them).

**Registration `/models`, `/providers`, `/providers/international`, `/us/providers`**
- Categories from the shared taxonomy; `category_ids` and `taxonomy_version` sent.
- City suggestions read "Atlanta, Georgia, United States" (was "AtlantaGA, United States").
  Manual fallback keeps an optional region field. Country, region and city are sent separately.
- Provider form starts with provider type (seven options; US labels on `/us/providers`).
  Individuals don't see the colleague and decision-maker block; only training providers see the
  training questions. New: model coordinator or pool question, pricing research opt-in.
- Consent split on every form (required privacy acknowledgement, service-emails notice, unticked
  optional news). No consent wording for sponsored or advertising use.

**For Providers `/for-providers`**
- Lead welcomes every provider type: "No salon, academy or company needed."
- Market stat (129) beside the founder's verbatim model-coordinator copy.
- Pricing: £0 setup or subscription fees during the pilot; any recruitment fee agreed in writing
  before recruitment begins; pricing after the pilot not set; subject to referral-fee and
  commission rules. No projections or percentages.

**Brands `/brands`** (rebuilt)
- "Connect with the people who shape beauty." with the founder's supporting copy.
- Four areas, colour-blocked and tagged: Professional education and model recruitment (Pilot),
  Practitioner networks (Planned), Sponsored beauty experiences (Exploring), LOTACHI Audiences
  (Exploring: permission-based, aggregated only, never individual records or health data).
- Form: organisation types (manufacturer, distributor, professional brand, consumer brand,
  education organisation, other) and partnership interests. No claim of recruiting in every market.

**US `/us` and `/us/providers`** (rebuilt and new)
- "A new way to find beauty models in the US." American spelling and US terms (cosmetology and
  esthetics schools, med spas). Status: Now (register interest), Exploring (whether and where),
  Planned (a pilot only if interest is there; no city, date, pricing or operations confirmed).
  Regulatory review by state is stated. No auto-redirect; links both ways.

**Model Care Standard `/standards`**
- Eight commitments, unnumbered, with a scope line: student-led and qualified opportunities alike.
- New colour-blocked `#concerns` section: a prominent "Raise a concern" button, then how to raise
  a concern, what we review, provider responsibilities, what we may do (including suspension or
  removal, matching the Provider Terms), self-attestation vs verification, no clinical advice or
  guarantees, and emergency guidance for the UK (999 / NHS 111), US (911) and elsewhere.

**FAQ `/faq`**: six groups (Models and consumers, Providers, Brands and manufacturers,
International and US, Pricing and payments, Safety, privacy and trust) with a jump list.

**Contact `/contact`**: eight enquiry categories with routing help, a concern panel, a sensitive-data
hint (stronger for concerns), `[Priority]` subjects for concerns and privacy requests. Only the two
existing mailboxes are shown; none invented.

**About `/about`**: light touch. One line: "welcoming Chi Chis, providers and brands worldwide while
we pilot in and around London and Essex. Booking through LOTACHI is planned, not live yet."

**Legal pages**: "In short" summary, linked contents, serif hierarchy, fixed "Last updated" date,
privacy field lists corrected, US emergency number added. See the governance audit §1.

## 2. Word count and page height (visible `main` text; before = `f7ed489`)

| Route | Words before → after | Height 390 | Height 1440 |
|---|---|---|---|
| `/` | 357 → 486 | 6819 → 7952 | 4988 → 5618 |
| `/for-models` | 328 → 344 | 6849 → 6782 | 4374 → 4706 |
| `/how-it-works` | 335 → 334 | 5939 → 5827 | 4260 → 4064 |
| `/models` | 130 → 142 | 2986 → 3114 | 1428 → 1472 |
| `/for-providers` | 275 → 386 | 6769 → 7383 | 4560 → 4841 |
| `/providers` | 248 → 226 | 4309 → 4351 | 2221 → 2083 |
| `/providers/international` | 239 → 214 | 4286 → 4328 | 2059 → 1957 |
| `/brands` | 260 → 414 | 5394 → 5911 | 3782 → 3302 |
| `/us` | 169 → 281 | 3212 → 4531 | 1803 → 2231 |
| `/us/providers` | new → 207 | new → 4232 | new → 1957 |
| `/standards` | 435 → 640 | 6602 → 7953 | 3684 → 4267 |
| `/about` | 772 → 772 | 8220 → 8328 | 5296 → 5340 |
| `/faq` | 190 → 264 | 4398 → 5644 | 2459 → 3970 |
| `/contact` | 91 → 118 | 2956 → 3124 | 1342 → 1405 |
| `/privacy` | 1030 → 1328 | 6857 → 8994 | 4067 → 4994 |

**The 20–30% copy reduction was not achieved overall.** Repetition was removed wherever found
(duplicate pricing lines, duplicate status labels, repeated notes, 13 unused model FAQs, the stat
band, decorative numbers). But the brief also added required content: the nine-category explorer,
the four brand areas, the coordinator copy, the US status, the Standard's six explanations and
emergency guidance, two extra FAQ groups, and legal summaries and contents lists. Net words fell
only on `/how-it-works`, `/providers` and `/providers/international`. If the founder wants the
cut as well, the next candidates are the homepage explorer panel text, the Standard's blocks and
the `/us` audience list.

## 3. Routes reviewed

All 19 routes at 390, 768 and 1440: `/`, `/for-models`, `/models`, `/for-providers`, `/providers`,
`/providers/international`, `/brands`, `/us`, `/us/providers`, `/how-it-works`, `/standards`,
`/about`, `/faq`, `/contact`, `/privacy`, `/terms`, `/provider-terms`, `/cookies`, `/safety`.

## 4. Test and build results

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `npm run lint` | Pass, no warnings |
| `npm run build` | Pass (expected Bodoni Moda font-override warning only). All 25 routes static or dynamic as before |
| Unit/integration tests | **None exist** in the repo (no test script) |
| axe-core WCAG 2 A/AA | **0 violations** on all 19 routes × 3 widths |
| Horizontal overflow | None (57 page loads) |
| Broken images | None |
| Duplicate images | None visible. The homepage's three example photos exist twice in the DOM (desktop grid + mobile carousel, one hidden per width), as before |
| One `h1` per page | Yes |
| Dead in-page anchors / duplicate ids | None |
| Console errors | None, apart from sandbox-only noise: TikTok embed 403s, and a localStorage error on `/about` caused by the test script running inside the TikTok iframe (doesn't reproduce on a normal visit) |
| Sticky elements | FAQ jump list, legal contents and homepage explorer panel pin at 96px and release after their section |
| Forms (synthetic data, Formspree intercepted, nothing sent) | Model form: validation errors on empty steps, `?interest=` preselect, country and city autocomplete, manual city with region, required 18+ and privacy boxes, news unticked by default, payload has separate city/region/country, `category_ids`, split consent fields, `consent_version`, no legacy `consent`. Provider form: US labels, individuals hide the colleague block, academies show it. Contact: `?reason=concern` preselects, sensitive-data hint shown |
| Preview indexing | `robots` returns `Disallow: /` and pages carry `noindex` when `VERCEL_ENV` is preview or development (checked against the live preview after push; see the PR summary) |

**Not verified here:** real delivery to Formspree from the preview (the sandbox can't reach it,
and no real submissions were made); keyboard-only walk-through beyond native buttons and links;
whether production exposes `VERCEL_ENV` (if it doesn't, production simply stays indexable, which
is the safe direction).

## 5. Outstanding legal and operational considerations

See `docs/legal-data-governance-audit-2026-12.md`. In short: a postal address for the controller
(solicitor), ICO
registration, retention periods, processor DPAs and transfers, the GA4 wording mismatch between
the Privacy and Cookie policies, opt-out vs deletion wording, describing manual matching before
any sharing happens, and commission/referral-fee rules.

## 6. Data architecture review (against proposal v2)

No database, migration or ad infrastructure was built. How the site's forms now line up with the
proposal (`docs/data-architecture-proposal.md`):

| Requirement | Proposal v2 | Site today | Gap / next step |
|---|---|---|---|
| Multi-role people | `core.person` + `person_role` | Separate forms per role; email is the join key | Import de-duplicates by email (§6) |
| Independents and organisations | `organisation` optional for providers | `provider_type` + `kind`; organisation optional for individuals | Map `kind` → whether to create an organisation row |
| Multiple locations | `core.location`, `organisation_location`, `consumer_location` | Primary location parts + free-text extra locations | Extra locations stay text until Phase 1 |
| Decision-makers | `organisation_member` with authority | `decision_authority`, optional colleague contact | Colleague contact needs a lawful-basis decision |
| Structured preferences | `consumer_interest`, `prefs.consumer_preference` | `category_ids`, availability, notice, price openness | Add `taxonomy_version` to the interest table |
| International demand | `brand_market`, location country | Country code on every form, `market: "US"` on US providers | None |
| Versioned consent | `privacy.consent_wording` + `consent_record` | `consent_version` + split fields | Seed `consent_wording` with version `2026-12-19`; legacy rows get no marketing permission |
| Progressive profiles | `registration` + `pending_update` | Stepped forms, one submission each | Unchanged |
| Future segmentation | Phase 3, aggregated only | Nothing built | Unchanged; no health data ever |

**Proposed schema additions (for approval, not built):** `core.consumer_interest.taxonomy_version`;
`core.provider_profile.provider_type` as an enum of the seven ids;
`core.provider_profile.has_model_coordinator`; `privacy.consent_record.purpose` values
`privacy_notice`, `service_emails`, `marketing_news`, `pricing_research`. Migration and security
plan: unchanged from proposal §8–§9, plus the mappings in the two data-architecture docs.

## 7. Founder decisions needed

1. ~~Data controller identity~~ **answered (D-32)** and now in the Privacy Policy. Still open: ICO
   registration, and whether the Terms and Provider Terms should name the operator too.
2. Approve or adjust the D-31 proposals: FAQ groups, the Standard's concerns section, legal "In
   short" summaries (also for the solicitor), trimmed provider pricing copy.
3. Whether to cut more copy to reach the 20–30% target (§2).
4. "Free treatments" headline vs Business Plan §7.5 "model opportunities" (kept, per your brief).
5. Business plan wording "18+ check, age checked" vs the site's self-declaration rule.
6. Is any manual matching (sharing a Chi Chi's details with a provider) happening yet?
7. Retention periods; who answers concerns and how quickly (unpublished until reliable).
8. Is the GA4 measurement id set in production?
9. A higher-resolution original of the hero portrait, if you have one.
10. Approve the proposed schema additions (§6) with proposal v2.

## 8. Screenshots

Before/after full-page captures for every route at 390 and 1440 (plus 768 after) were taken
locally and sent with the review summary. They aren't committed (the repo is public and they're
large).
