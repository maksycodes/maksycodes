# LOTACHI — Business context

Last updated: 2026-12-17. Sources: `PRODUCT.md`, `docs/legal-readiness-checklists.md`,
`docs/media-consent-standard.md`, `src/content/*.ts` (shipped copy), the founder's internal business
plan (a private Google Doc; **v3.2**, 2027–2029, read in full on 17 Dec 2026), and founder instructions
given in Claude sessions, including the **17 Dec 2026 strategic directions**.

The website-versus-plan gap analysis, the conflicts that need a decision and the proposed order of
work are in `docs/strategy-gap-analysis-2026-12.md`.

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

**[Confirmed, founder 17 Dec 2026] Vision:** LOTACHI is building **global model recruitment and beauty
opportunity infrastructure**. It is not only a training-academy marketplace. It serves qualified
professionals, independent hairdressers, salons, clinics, educators, academies, manufacturers and
distributors. The long-term shape is five **conditional** pillars (§4). Only the first is being built.

**[Confirmed]** Today it is a pre-launch marketplace connecting people who want free or discounted hair, beauty,
aesthetics, nails, SPMU, lashes/brows and massage treatments with the professionals, educators and
training providers who need people to practise on, assess against, demonstrate on or build portfolios
with.

**[Hypothesis, business plan §3] Positioning lines:**
- For providers: "Whatever system you use, LOTACHI helps you find the models you need." LOTACHI works
  alongside booking systems, academy software and model coordinators. It doesn't replace them.
- For consumers: "Discover treatments. Find model opportunities. Save on beauty."
- Say "model opportunities", not "appointments" or "free treatments" (plan §7.5; `DECISIONS.md` P-07).
  Never say "volunteers".
- Say plainly when a treatment may be given by a student under supervision.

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
- **[Confirmed, D-27 B] Demand signal, not a launch rule.** Around 1,000 sign-ups in an area is an
  *indicative demand signal*. Expansion also weighs:
  - concentrated local demand
  - provider interest
  - category demand
  - operational feasibility
  - commercial viability
  - local regulation

  The old "we launch at 1,000" copy was reworded on 17 Dec.
- During the pilot, Chi Chis pay providers directly. Nothing runs through LOTACHI.
- Pilot recruiting is done by hand with a founding community. Shipped copy on `/how-it-works` reads:
  "Being tested by hand with our founding community in London."
- A US discovery phase exists (`/us`). It has no US pilot city, launch date or pricing, and the page
  says so.

### Roadmap in the business plan (v3.2) — [Hypothesis, founder's plan]
The plan is a draft "internal baseline" awaiting the founder's approval. It labels each item
Committed, Hypothesis, Conditional or Ambition. **Only discovery and the concierge pilot are
committed.**

The first market is **London and Essex** (all of 2027). The plan is staged, and each later stage is gated:
1. **Discovery** (late 2026 to early 2027): provider interviews, aiming to sign a handful of pilot providers.
2. **Concierge pilot** (early 2027, about 12 weeks): a few providers, matched mostly by hand.
3. **Marketplace MVP**: only after the pilot, and gated on paying demand, retention and funding.
4. **Pro, Connect, Brand Partnerships and Audiences**: each gated on evidence (see §4).

**International (plan §8A):**
- Collect early-access demand worldwide.
- Limited, remote US discovery only.
- No bookings or promises of local availability outside the UK pilot area.
- **[Confirmed, D-27 C]** **"International Partner Interest"** for prospective partners outside the
  London founding-provider pilot. LOTACHI is a global business in development, and London is its
  first operational market.

**Competitors named in the plan:** GoGiniPig, Modelly, WellDrop and NewerU in the UK. In the US: Salon
Model, Project Glammers LEAP and IAFA. Never name competitors on the site without the founder's say-so.

## 3. Audiences

### Chi Chis (consumers) — [Confirmed]
Not industry people. Any age, look or skin type. No photos are needed to join. Adults 18+ only
(self-declared today). The term "Chi Chi" is LOTACHI's own community name. See the language rules in
`DECISIONS.md` (D-03), including the founder's 2026 change of the public nav label to "For Models".

### Providers — [Confirmed, D-27 F]
Training academies, colleges, independent professionals, salons, clinics, educators, manufacturers,
distributors and professional brands. **Training academies are an initial customer segment, not the
boundary of the business.** Independents include hairdressers, barbers, and makeup, nail, brow and
lash artists.

**[Confirmed, D-27 G]** Every opportunity must say:
- who performs it, and their professional or training status
- whether supervision applies, and who supervises
- its purpose
- the total price and any requirements

Never imply every opportunity is student-led. "Model" is
their normal working word. The founding provider pilot is open. Sign-up is at `/providers`; the pitch
page is `/for-providers`.

**[Hypothesis, plan §5] Two ways to segment them:**
- **Type:** academies, colleges, clinics and salons, independents, brands and distributors.
- **Tech maturity:**
  - **A:** no system; uses WhatsApp, Instagram and spreadsheets.
  - **B:** a booking tool but no model-recruiting flow.
  - **C:** mature systems or a model coordinator.
- Mature providers should have matched people routed into *their own* booking journey. There's no
  extra dashboard for them to manage.

### Brands — [Confirmed as scope] / [Hypothesis as business]
Added to scope on 2026-12-06. Manufacturers, distributors and equipment brands that run practitioner
education, demos, workshops and launches. They have different budgets and motives from academies:
for them it's about product adoption, not filling a class.
- **[Confirmed]** It is a real, intended scope. It is a recruitment *service*, not a separate software
  product or dashboard.
- **[Hypothesis]** It is commercially unvalidated. No manufacturer has signed, committed or agreed
  pricing. There are four partnership models in plan v3.2, all of them discovery hypotheses:
  - direct recruitment
  - preferred supplier
  - sponsored education
  - education-network or professional-network distribution
- **[Confirmed direction, 17 Dec]** Expand the brand proposition around those four models, and restore
  the brand partnership form. Both are awaiting the founder's go-ahead on wording.
- Plan §11: brand-funded treatments and events touching prescription-only medicines need specialist
  advice. POM products are B2B discovery only, never consumer promotion.

## 4. Product architecture (strategy)

**[Confirmed, founder 17 Dec 2026]** Five pillars, all **conditional** except the core. On the site
they must appear as conditional roadmap items, with no dates.

| Pillar | What it is | Status |
|---|---|---|
| **Marketplace** | Consumer discovery + provider recruiting core | **[Confirmed]** The only pillar being built. Today it's a waitlist and a hand-run pilot. |
| **Pro** | Optional provider operational tooling | **[Hypothesis]** Only if providers show they'd pay for it |
| **Connect** | Integrations and distribution for providers with their own systems (booking handoffs, feeds, referral links) | **[Hypothesis]** Only if partners commit |
| **Brand Partnerships** | Recruitment and education services for brands (the four models in §3) | **[Hypothesis]** Discovery only |
| **Audiences** | Permission-based, first-party consumer preferences for relevant sponsored opportunities, sampling and research | **[Ambition]** Late in the plan, only after advertiser demand is validated and the consent model has passed legal review |

**Audiences guardrails (plan §8A, founder direction 6):**
- Preferences are optional and collected progressively.
- Clinical and eligibility data stays separate from any advertising profile.
- No health data or inferred sensitive data in targeting.
- Clear notices, opt-outs, deletion and retention periods.
- Partners get aggregated reporting, never a sale of personal records.
- **[Confirmed, D-27 D]** Present Audiences on `/brands` and in the roadmap as a future offering.
  Build the data architecture for it from the start. The proposal is in
  `docs/data-architecture-proposal.md`, awaiting review.
- The site's current privacy and cookie copy says there's no advertising. That stays true until the
  wording has been through legal review.

Roadmap items shown publicly as "not live yet" (`/how-it-works` "What's next" and `/for-providers`
"Coming later") are things to explore, not commitments. The site must keep saying so.

## 5. Commercial model

**[Confirmed]**
- **Founding-provider pilot: no set-up or subscription cost.** Recruitment fees are
  performance-based and agreed before LOTACHI begins sourcing models (D-28 item 1, which supersedes
  the earlier "per fill, only after confirmed attendance" wording).
  - Shipped copy: "No set-up cost for founding providers." with "£0, set-up or subscription in the
    founding-provider pilot" and "Performance-based, recruitment fees".
  - The body reads: "Recruitment fees are agreed before we begin sourcing models. During the pilot,
    any model treatment fee is paid directly to the provider."
  - Never publish a commission rate or a permanent pricing structure.
- Founding Provider Pilot commercial terms are set in a separate written pilot agreement before
  LOTACHI recruits for any requirement (`legal.ts`, Provider Terms). The website terms create no fee
  obligation.
- **Free for Chi Chis to join.**

**[Open]**
- The fee amount, and pricing after the pilot. Internal hypotheses exist in the business plan. They
  **must never be published**, on the site or in this repo. (The provider form's optional "Pricing research"
  step asks about the provider's *own* model prices, in local currency, and their fee-structure
  preferences. It's research, not a LOTACHI price.)
- Pricing for brands.
- **[Hypothesis, plan v3.2]** The provider fee structure:
  - a **fixed recruitment fee**
  - a **percentage commission** on the model fee (§6.1 experiment; legal review for each category,
    and no commission on POMs or medical referrals)
  - or a **hybrid**

  The figures stay internal.
- **[Confirmed, D-27 E] Public wording:** "Recruitment fees are agreed with you before we begin
  sourcing models."
  - Never commit to a fee structure, and never claim LOTACHI won't take a commission.
  - The FAQ was reworded on 17 Dec.
  - The provider pages moved to "Performance-based recruitment fees" (D-28; Part C #29 closed).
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
**[Confirmed, founder 17 Dec 2026]** Present it as an **existing, evolving written policy, not an
accreditation**.
**[Open]** Its legal-review status and how it would be enforced across providers. Site copy
may present it as "our own expectations, not an accreditation". It must not be presented as a
certified or enforced guarantee. The page itself says "A standard that grows with us." and keeps the legal limits (D-29).
- Plan §10 *proposes* document checks against the standard, and warnings, suspension or removal for
  breaches. Those are subject to solicitor and clinical review, so keep them off the site until then.
- The "If a provider falls short" text on `/standards` is a placeholder for the founder to write.

> Flag: the homepage strip says "Every provider agrees to our Model Care Standard." No providers are
> live yet. It should be pilot-scoped (gap analysis P0, item 4; founder approves the wording). See
> `HANDOVER.md` §4.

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
  (`CookieConsent.tsx`) with a "Cookie settings" footer link. A Measurement ID **is set** in Vercel
  (production and preview), so GA4 loads once a visitor accepts analytics, and not before.
- Advertising: there is none today, and the privacy and cookie copy says so. Any future Audiences
  consent needs solicitor-reviewed wording, a DPIA and ICO registration first.

**[Open — needs a UK solicitor]** The full lists are in `docs/legal-readiness-checklists.md`:
- **Data controller today (D-32, 19 Dec):** the founder, Chukwuamaka Opeoluwa Nkem Ananti, trading
  as LOTACHI. Privacy contact: hello@lotachi.com.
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
  procedures, the DMCC Act 2024 (show total prices, and any "normal price" must be genuine; the
  illustrative cards' invented "standard salon/clinic rate" comparisons are a risk here, gap analysis
  P0 item 2), and
  UK GDPR (DPIA, ICO registration). Any "verification" means document checks only.
- Also undecided: governing law, the legal characterisation of "models", safeguarding, media erasure
  (Article 17), and retention periods.

## 9. Contacts and channels

- **[Confirmed]** Public inboxes: `hello@lotachi.com` (general) and `providers@lotachi.com`.
  **[Open]** Confirm both are monitored before launch.
- Social: TikTok, Instagram and YouTube `@joinlotachi`, LinkedIn `company/lotachi`, and a Facebook page.
  All are in `src/content/global.ts`.
- Domain `lotachi.com` (registered at Namecheap). DNS cut-over to Vercel is on the launch checklist.
