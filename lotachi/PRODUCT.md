# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences:

- **Chi Chis** — Londoners seeking free or heavily discounted hair, beauty, aesthetics, nails and SPMU treatments, received by taking part as the practice/assessment subject for a supervised student or newly qualified practitioner. Not industry people; "model" language reads to them as "photogenic/conventionally beautiful," which is explicitly wrong for this audience and must be avoided in Chi Chi-facing copy.
- **Training providers** — academies, colleges, clinics, salons, tutors and independent practitioners who need suitable, reliable people to practise on, assess against, or build a portfolio with. Industry audience; "model" is their normal working term and stays in provider-facing copy only.
- **Brands (manufacturers, distributors, equipment companies)** — a B2B segment added to scope [date: 2026-12-06]: companies that deliver practitioner education, product demos, workshops and launches and sometimes need models for those sessions. Distinct from training academies — different budgets, procurement and buying motivation (product adoption/equipment sales, not just filling a class). Confirmed as real, intended scope by the founder, but commercially unvalidated: no manufacturer has signed, committed to introduce LOTACHI to its network, or agreed to any pricing. Four candidate partnership shapes exist (direct recruitment, preferred-supplier referral, brand-sponsored recruitment, deeper network/distribution integration) — all are hypotheses to validate via discovery conversations, not committed product work.

## Product Purpose

LOTACHI is a pre-launch, London-only marketplace and workflow layer connecting Chi Chis with training providers. For Chi Chis, it's one place to discover free/discounted treatment opportunities instead of scattered social posts and word of mouth. For providers, it's a recruiting and workflow tool that replaces ad-hoc WhatsApp/Instagram/spreadsheet recruiting, with a successful-fill fee model (no subscription; a fee applies only once a LOTACHI-recruited Chi Chi has attended and the provider has confirmed it).

Currently: a public marketing site plus two waitlist/early-access forms (Chi Chi sign-up, provider sign-up). No live bookings or payments run through LOTACHI yet — Chi Chis pay providers directly during the pilot.

**Brand Partnerships** (added to scope 2026-12-06): a recruitment service for manufacturers/distributors/equipment brands, built on the same model network and recruitment infrastructure as the core product — explicitly *not* a separate software product or dashboard. Internal product architecture now has four named layers: **Marketplace** (the existing consumer + recruiting core), **Pro** (optional future provider operational tooling, conditional on demonstrated willingness to pay), **Connect** (future distribution/integration layer for providers with their own infrastructure, conditional on committed partners), and **Brand Partnerships** (the manufacturer recruitment service). Only Marketplace is built today; Pro, Connect and Brand Partnerships are strategy, not shipped capability.

## Positioning

Differentiates on transparency and workflow, not just listings volume: every opportunity is meant to disclose who performs the treatment, the supervision level, pricing, and exactly how photo/video consent works (always separate from treatment consent, never assumed). For providers, the pitch is recruiting + matching + handling urgent/hard-to-fill slots, not a database to maintain.

## Operating Context

Next.js site with page-specific copy files under `src/content/`. Pilot focus categories are hair and aesthetics, with beauty, nails and SPMU also supported and visible everywhere else. Formspree receives form submissions; a Vercel Blob-backed counter (added this session) shows a live Chi Chi sign-up count on the homepage. Legal pages (Privacy, Terms, Provider Terms, Cookie Policy, Safety) are explicitly pre-launch placeholders flagged for solicitor review.

## Capabilities and Constraints

- No provider verification guarantee yet — providers self-attest to qualifications/insurance per the Provider Terms; the Safety page states this plainly rather than overclaiming.
- No live booking/payment flow — waitlist-only today.
- **Hard content rule, confirmed this session: "model" language is reserved for provider-facing surfaces only** (`/providers`, `/for-providers`, and provider-addressed sections). Chi Chi-facing copy (homepage Chi Chi sections, `/for-models`, the Chi Chi FAQ) uses "Chi Chi"/"treatment"/"opportunity" instead.
- **Legal wording and the "Available now / Pilot / Planned" labels (`src/content/howItWorksPage.ts` `stageLegend`) are locked** — no design or copy pass may alter them.
- No photos are required to join as a Chi Chi; any age, look or skin type is welcome. Individual opportunities may still involve photos (e.g. portfolio work), always with separate consent — the site must never imply a blanket photo requirement or a blanket guarantee that none will ever be asked for.
- **Brand Partnerships regulatory boundaries:** never name or logo a prospective manufacturer/distributor on the public site, and never imply an existing commercial relationship with one — every name in the candidate list the founder supplied is a research target, not a partner. Public content must stay B2B-discovery in tone; no public listings, promotions or recruitment campaigns that advertise prescription-only medicines, and no implication that LOTACHI assesses clinical suitability, prescribes or treats. Internal pricing hypotheses (e.g. "£5–£10 per attended model") are not for publication anywhere on the site.
- **Model Care Standard:** a real, already-written internal policy (not a placeholder name) covering transparent pricing/add-ons, disclosure of who treats and who supervises, provider credentials/insurance, model consent, cancellation/no-show/refund terms, aftercare and corrective-treatment handling, complaints/escalation, and fair treatment of models. The policy exists but its legal-review status and cross-provider enforcement are unconfirmed — site copy may describe it as LOTACHI's standard/expectations, not as a legally certified or fully enforced guarantee. Don't invent requirements beyond the themes above without the source document.

## Brand Commitments

- **Name "LOTACHI" is fixed** — the founder is fine with it and it is not in scope for change.
- **Founder:** Amaka Ananti. Photo, short bio, LinkedIn (uk.linkedin.com/in/amaka-ananti) and trading status ("not yet trading — pre-launch") are already live in the homepage's "Who we are" section.
- **Current visual system, explicitly in question and being treated as evidence/anti-reference, not a locked constraint:** ink/espresso (`#2C1D15`), soft cream/paper (`#EFE7DA`), terracotta accent (`#B5532F`); Instrument Sans typeface throughout; a ring-with-a-small-dot symbol mark (`public/brand/`). The founder has said she doesn't know if she likes the colors, the logo/symbol, or the overall tone — all three are open for a redesign conversation.

## Evidence on Hand

- Full site copy already exists and has been iteratively refined across every page (home, models, providers, for-models, for-providers, FAQ, legal pages) — real product content, not placeholder.
- One real, as-yet-unverified-by-the-founder stat: "One London college advertised 129 model spaces across 36 sessions in November 2026."
- No customer testimonials or real opportunity photography exist yet. A placeholder provider quote card was deliberately removed from the homepage rather than shipped with a "not real yet" label — future work must not re-add a fabricated quote.
- No real example opportunity photos; the homepage's six example opportunity cards are explicitly labelled "Illustrative example — not a live listing" and must keep that label if touched.

## Product Principles

1. Lead with the Chi Chi's benefit in Chi Chi-facing copy; never make them parse provider/industry jargon to understand what's in it for them.
2. Disclose, don't imply: who performs a treatment, the supervision level, and consent mechanics are always stated plainly, never left to assumption.
3. Never claim a guarantee (verification, availability, a specific look/age requirement — or its absolute opposite) that current functionality doesn't actually back up.
4. Calm and trustworthy over trend-chasing — the brand is explicitly trying not to read like a conventional beauty-industry aesthetic, since that aesthetic is part of what makes "model" language feel exclusionary to Chi Chis in the first place.

## Accessibility & Inclusion

No formal accessibility standard has been confirmed as a target; the codebase already uses semantic landmarks, aria-labels and accessible form/consent controls. The one confirmed inclusion commitment is product-level, not a11y-technical: the site must never imply conventional-beauty, specific-age, or specific-appearance eligibility requirements to join as a Chi Chi.

---

*Compiled from this project's existing codebase and an extended prior conversation with the founder (copy decisions, FAQ content, legal content, and explicit instructions on "model" vs "Chi Chi" language), not a fresh interview. Every fact above was either stated directly by the founder earlier in that conversation or is drawn verbatim from already-shipped site copy. Flag anything here that's wrong — in particular, the "Brand Commitments" visual-system section is deliberately being treated as open-to-replace, not locked.*
