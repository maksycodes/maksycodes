# LOTACHI — Business context

Last updated: 2026-12-17. Sources: `PRODUCT.md`, `docs/legal-readiness-checklists.md`,
`docs/media-consent-standard.md`, `src/content/*.ts` (shipped copy), the founder's internal business
plan (a private Google Doc, v3.0), and founder instructions given in Claude sessions.

> **This repo is public.** Internal figures from the business plan (fee hypotheses, costs, legal
> quotes, break-even, funding) are deliberately left out. Ask the founder for the business plan if
> a task needs them, and never commit them.

Every item is tagged:

- **[Confirmed]** — stated by the founder or shipped on the founder's explicit instruction.
- **[Hypothesis]** — a working assumption or strategy still to be validated. Do not present as fact on the site.
- **[Open]** — undecided. Do not decide it on the founder's behalf.

Decisions with their rationale are logged in `DECISIONS.md`. This file explains the business.

---

## 1. What LOTACHI is

**[Confirmed]** A pre-launch marketplace connecting people who want free or discounted hair, beauty,
aesthetics, nails, SPMU, lashes/brows and massage treatments with the training providers who need
people to practise on, assess against or build portfolios with.

- For consumers ("Chi Chis"): one place to find these opportunities, instead of scattered social
  posts, WhatsApp groups and word of mouth.
- For providers: recruiting and matching, including urgent and hard-to-fill slots. It replaces ad-hoc
  recruiting through WhatsApp, Instagram and spreadsheets. It is not a database providers have to
  maintain.
- **[Confirmed]** Differentiation: **transparency** (who performs the treatment, how they're supervised,
  the price, and how photo/video consent works, always separate from treatment consent) and
  **workflow**, rather than volume of listings.

**[Confirmed]** The name **LOTACHI** is fixed. The founder is **Amaka Ananti**. The founder's photo,
bio, LinkedIn and trading status ("not yet trading — pre-launch") are public on the site.

## 2. Current stage

**[Confirmed]**
- The site is a marketing and lead-capture site. There is **no** marketplace, no accounts, no
  bookings and no payments.
- Early access is **open worldwide**. The **pilot runs in and around London**. The `/brands` page also
  mentions Essex for the brand partnership pilot.
- **Launch rule:** LOTACHI launches in an area once **1,000 people in that area** have joined
  ("spread the love so we can launch near you"). This appears in sign-up success messages.
- During the pilot, Chi Chis pay providers directly. Nothing runs through LOTACHI.
- Pilot recruiting is done by hand with a founding community. Shipped copy on `/how-it-works` reads:
  "Being tested by hand with our founding community in London."
- A US discovery phase exists (`/us`). It has no US pilot city, launch date or pricing, and the page
  says so.

### Roadmap in the business plan — [Hypothesis, founder's plan]
The first market is **London and Essex**. The plan is staged, and each later stage is gated:
1. **Discovery** (late 2026 to early 2027): provider interviews, aiming to sign a handful of pilot providers.
2. **Concierge pilot** (early 2027, about 12 weeks): a few providers, matched mostly by hand.
3. **Marketplace MVP**: only after the pilot, and gated on funding.
4. **Pro, Connect and Brand Partnerships**: each gated on evidence (see §4).

Competitors named in the plan: GoGiniPig and Modelly. The preferred term in the plan is "model
opportunities" rather than "free treatments" or "appointments". Applying it sitewide is still open
(`DECISIONS.md` P-07).

## 3. Audiences

### Chi Chis (consumers) — [Confirmed]
Not industry people. Any age, look or skin type. No photos are needed to join. Adults 18+ only
(self-declared today). The term "Chi Chi" is LOTACHI's own community name. See the language rules in
`DECISIONS.md` (D-03), including the founder's 2026 change of the public nav label to "For Models".

### Training providers — [Confirmed]
Academies, colleges, clinics, salons, tutors and independent practitioners such as hairdressers,
barbers, and makeup, nail, brow and lash artists. "Model" is their normal working word. The founding
provider pilot is open. Sign-up is at `/providers`; the pitch page is `/for-providers`.

### Brands — [Confirmed as scope] / [Hypothesis as business]
Added to scope on 2026-12-06. Manufacturers, distributors and equipment brands that run practitioner
education, demos, workshops and launches. They have different budgets and motives from academies:
for them it's about product adoption, not filling a class.
- **[Confirmed]** It is a real, intended scope. It is a recruitment *service*, not a separate software
  product or dashboard.
- **[Hypothesis]** It is commercially unvalidated. No manufacturer has signed, committed or agreed
  pricing. There are four candidate partnership shapes: direct recruitment, preferred-supplier
  referral, brand-sponsored recruitment, and deeper network/distribution integration. All four are
  discovery hypotheses.

## 4. Product architecture (strategy)

| Layer | What it is | Status |
|---|---|---|
| **Marketplace** | Consumer discovery + provider recruiting core | **[Confirmed]** The only layer being built. Today it's a waitlist and a hand-run pilot. |
| **Pro** | Optional provider operational tooling | **[Hypothesis]** Only if providers show they'd pay for it |
| **Connect** | Distribution/integration for providers with their own systems | **[Hypothesis]** Only if partners commit |
| **Brand Partnerships** | Recruitment service for brands | **[Hypothesis]** Discovery only |

Roadmap items shown publicly as "not live yet" (`/how-it-works` "What's next" and `/for-providers`
"Coming later") are things to explore, not commitments. The site must keep saying so.

## 5. Commercial model

**[Confirmed]**
- **Providers pay only on a successful fill.** There's no subscription and no set-up fee. The fee
  applies only once a LOTACHI-recruited Chi Chi has attended and the provider has confirmed it.
  Shipped copy: "You pay only when a Chi Chi attends." with "£0 subscription or set-up" and "Per fill,
  only after confirmed attendance".
- Founding Provider Pilot commercial terms are set in a separate written pilot agreement before
  LOTACHI recruits for any requirement (`legal.ts`, Provider Terms). The website terms create no fee
  obligation.
- **Free for Chi Chis to join.**

**[Open]**
- The fee amount, and pricing after the pilot. Internal hypotheses exist in the business plan. They
  **must never be published**, on the site or in this repo. (The provider form asks providers which
  fee range they'd accept. That's a research question, not a price.)
- Pricing for brands.
- Whether LOTACHI will ever take consumer payments, and what that means for regulation (client money,
  FCA, PCI). See `HANDOVER.md` §6.
- Willingness to pay for Pro.

## 6. Evidence and traction

- **[Confirmed, on site]** Stat band: "129 model spaces. One college. Eight days." The source note
  reads "17 to 24 November 2026. Not LOTACHI listings, bookings or confirmed unfilled spaces."
  `PRODUCT.md` records the founder had not formally verified this stat. Keep the source note whenever
  you use it.
- **[Confirmed]** Early discovery: tutors interviewed at two London training providers said they
  would "probably" pay per model. Treat this as a signal, not validation.
- **[Confirmed]** There are **no real testimonials, no real opportunity photography and no traction
  numbers** yet. Don't fabricate quotes. Example opportunity cards must keep the "Illustrative
  example — not a live listing" label (homepage heading "What an opportunity looks like —
  Illustrative examples. Nothing here can be booked yet.").
- **[Confirmed]** The homepage sign-up counter shows only real sign-ups recorded since the Vercel Blob
  store went live. It hides itself rather than show 0 or an error.

## 7. Model Care Standard

**[Confirmed]** A real internal policy, published at `/standards`. It covers transparent pricing,
disclosure of who treats and who supervises, credentials and insurance, informed and separate
consent, fair cancellation, aftercare, a way to complain, and fair treatment.
**[Open]** Its legal-review status and how it would be enforced across providers. Site copy
may present it as "our own expectations, not an accreditation". It must not be presented as a
certified or enforced guarantee. The page itself says "Still a draft, and we'll say so".

> Flag: the homepage strip says "Every provider agrees to our Model Care Standard." No providers are
> live yet. Consider whether this should be future-tense or pilot-scoped. See `HANDOVER.md` §4.

## 8. Regulatory and compliance boundaries

**[Confirmed — hard rules for all copy and product work]**
- LOTACHI does **not** deliver treatments, prescribe medicines or assess clinical suitability. Never
  imply it does. "Where clinical judgement applies, the final decision always sits with the provider."
- Don't promote **prescription-only medicines** in any listing, campaign or brand content.
- Never name or show the logo of a prospective manufacturer or distributor, and never imply a
  commercial relationship that doesn't exist.
- No provider verification guarantee. Providers self-attest qualifications and insurance under the
  Provider Terms. Never claim verification, availability or a look/age requirement the product
  doesn't back up.
- **Treatment consent and media consent are always separate.** Photos are never a blanket requirement,
  and the site never makes a blanket promise that no photos will ever be asked for. See
  `docs/media-consent-standard.md` and `src/types/opportunity.ts` (`MediaConsent`).
- No health or treatment-history data is collected on the site today.
- **Age:** self-declared 18+ now. The phased plan is in `DECISIONS.md` (D-12).
- Legal pages (`/privacy`, `/terms`, `/provider-terms`, `/cookies`, `/safety`) are pre-launch
  placeholders. Each carries a "not final legal advice" banner and inline "Solicitor review
  recommended" flags.
- Cookies: GA4 is wired with Consent Mode v2 (default denied). A cookie-consent banner exists
  (`CookieConsent.tsx`) with a "Cookie settings" footer link. GA4 stays inert until a Measurement ID
  is set **and** the visitor accepts analytics.

**[Open — needs a UK solicitor]** The full lists are in `docs/legal-readiness-checklists.md`:
- Incorporating **LOTACHI LTD**, separate from Osari (the founder's sole-trader trading name), before
  bookings. Decided in principle but not yet done. Still to do: a Companies House name check,
  trademark clearance, then incorporation. Don't add placeholder company details before that. Entity details, company number, registered address
  and the ICO fee are all pending.
- Before bookings or payments: payment processor/PCI, Booking Terms, cancellation and refunds, Consumer
  Rights Act 2015 and CCRs 2013, LOTACHI's own insurance, client money/FCA, verification meaning,
  disputes, a media consent flow, and age assurance.
- Before any health-adjacent data: an Article 9 condition, a DPIA, privacy updates, retention, access
  controls, and solicitor/DPO sign-off.
- Regulation the business plan flags for solicitor review: advertising rules for prescription-only
  medicines (Human Medicines Regulations 2012 reg. 284; CAP Code 12.12), the Botox and Fillers
  (Children) Act 2021, the DHSC's proposed licensing for higher-risk non-surgical cosmetic
  procedures, the DMCC Act 2024 (show total prices, and any "normal price" must be genuine), and
  UK GDPR (DPIA, ICO registration). Any "verification" means document checks only.
- Also undecided: governing law, the legal characterisation of "models", safeguarding, media erasure
  (Article 17), and retention periods.

## 9. Contacts and channels

- **[Confirmed]** Public inboxes: `hello@lotachi.com` (general) and `providers@lotachi.com`.
  **[Open]** Confirm both are monitored before launch.
- Social: TikTok, Instagram and YouTube `@joinlotachi`, LinkedIn `company/lotachi`, and a Facebook page.
  All are in `src/content/global.ts`.
- Domain `lotachi.com` (registered at Namecheap). DNS cut-over to Vercel is on the launch checklist.
