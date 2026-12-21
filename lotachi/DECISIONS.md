# LOTACHI — Decision log

Last updated: 2026-12-21. The log is split into three parts. Keep them apart.

- **Part A: Confirmed decisions.** The founder stated these, or they shipped on the founder's
  explicit instruction. Follow them. Change one only if the founder asks.
- **Part B: Proposals, hypotheses and superseded ideas.** These are **not** decided.
- **Part C: Open questions.** These need the founder (and sometimes a solicitor). Don't decide them
  in code or copy.

Sources: `PRODUCT.md`, `docs/*.md`, shipped code, and the founder's messages in Claude sessions on
11–17 Dec 2026. Where a newer confirmed decision conflicts with an older document, the newer one wins.
The conflict is noted so nobody "fixes" it back.

---

## Part A — Confirmed decisions

### Brand and positioning

**D-01 · The name is LOTACHI, and the logo stays as it is.** The founder rejected every alternative
logo font and colour that was shown. *Source: PRODUCT.md; founder, Dec 2026.*

**D-02 · The approved visual direction is the Editorial Art Direction (approved 14 Dec 2026).**
- **No more wholesale redesigns.**
- Keep the logo, typography, palette, editorial photography, desktop layouts, the Chi Chi identity and
  the Model Care Standard emblem.
- The founder approved 12 refinements:
  1. On mobile, the hero photo, headline, value proposition and CTA show on or near the first screen.
  2. Keep the hero portrait and use accurate treatment photos.
  3. The categories are hair, skin, nails, makeup, brows & lashes and aesthetics.
  4. Picking a category collects optional preferences.
  5. Better opportunity cards: clearer hierarchy and price placement, and an accessible carousel.
  6. Keep the Chi Chi dictionary, with more aspirational and inclusive wording.
  7. Make provider and brand sections visually distinct, but keep the homepage consumer-first.
  8. The hero sign-up asks for email only. The rest comes later.
  9. Accept sign-ups worldwide, but say clearly that the pilot is in London.
  10. Build the system from tokens and components.
  11. Accessibility: contrast, keyboard use, reduced motion, form validation and image optimisation.
  12. Keep all existing working functionality.
- This **supersedes** PRODUCT.md's espresso/cream/terracotta palette and the earlier "egg-shell blue"
  idea.
- 15 Dec: from the reference design artifact, copy only its themes, colours and fonts, "not the text
  or the reformatting of the pages".

**D-03 · Concise, human, beauty-led copy.** Early feedback was that the site was "too tech focused and
not like a beauty platform" and "too wordy". Every copy pass since has been about making it shorter
and more human. The 17 Dec instruction: roll the editorial redesign out to the other pages and "only
make copy more concise and human like".

**D-04 · LOTACHI is broader than training academies (14 Dec 2026).**
- It connects consumers with independent professionals, salons, clinics, educators, academies and
  brands.
- Say "beauty professionals and providers" rather than "training providers".
- Explicitly welcome hairdressers, barbers, makeup artists, and nail, brow and lash techs. An
  independent professional should "feel just as welcome as the owner of a large training academy".
- Don't ask independents for academy accreditation.
- Opportunity types include training, assessment, portfolio, creative, content, CPD, demos and
  workshops.
- Distinguish student-led, supervised and independently delivered sessions.
- At least one illustrative opportunity comes from an independent hairdresser.

**D-05 · Language: "Chi Chi" for consumers, "model" for the industry, and "For Models" in the nav.**
- Consumer-facing body copy uses **Chi Chi**, "treatment" and "opportunity". *Rationale:* "model"
  suggests photogenic or conventionally beautiful to everyday people. *Source: PRODUCT.md.*
- Provider-facing copy uses "model", because that's the trade's own word.
- **Later change (Dec 2026, the founder chose it from the options):** the nav label and the
  `/for-models` page label changed from "For Chi Chi's" to **"For Models"**. The founder picked this
  over "For the Beauty Savvy". **The eyebrow above the page title must match the nav label.** Keep it,
  even though it departs from the strict rule above.

**D-06 · Pilot in London, sign-ups worldwide, and launch at 1,000 people per area.** In the founder's
words: "We are launching when we hit 1000 people in one of our target areas so spread the love so we
can launch near you!" **Superseded in part by D-27 B (17 Dec):** 1,000 sign-ups in an area is an
*indicative demand signal*, not a launch promise. The success and share copy was reworded to match.

**D-07 · Never overclaim.**
- No fake testimonials, provider commitments, live availability, clinical guarantees or unsupported
  savings claims.
- Never imply that planned features are live.
- Illustrative cards keep their "Illustrative example" label.
- **Status labels (locked wording, 16 Dec):** **Now** = "Available today." **Pilot** = "Being tested by
  hand with our founding community in London." **Planned** = "Not built yet."
  - "No 'Now' tag may sit next to text saying something isn't live."
  - On `/how-it-works`: Discover, Connect, Book and Attend are Pilot. Aftercare is Planned.
  - The founder renamed two stages: "Experience" became "Attend", and "Stay connected" became
    "Aftercare".
  - This supersedes PRODUCT.md's older "Available now / Pilot / Planned" lock.

**D-08 · Brand partnerships: discovery tone only.** Never name or show the logo of a prospective
manufacturer or distributor. Never imply a relationship. Never promote prescription-only medicines.
Never imply that LOTACHI assesses clinical suitability, prescribes or treats. Avoid injectable or
clinical-looking imagery on provider pages.

**D-09 · Clinical judgement and suitability sit with the provider.** Suitability is confirmed by the
provider, "never LOTACHI and never from photos". Shipped copy: "Where clinical judgement applies, the
final decision always sits with the provider."

**D-10 · Treatment consent and media consent are always separate.** Photo and content requirements are
disclosed before a consumer commits. No photos are needed to join, and the site never promises that
photos will never be asked for.

**D-11 · The Model Care Standard is "our own expectations, not an accreditation".** It is a real
policy. Its legal review and enforcement aren't confirmed. Keep proportionate verification, insurance
checks and treatment-specific eligibility as the intent, but never claim them as live guarantees.
Reaffirmed 17 Dec (D-26, point 9): an existing, evolving written policy, not an accreditation.

### Strategy (17 Dec 2026)

**D-26 · The founder's strategic directions.** These were given with the request to review the site
against Business Plan v3.2. They are confirmed *direction*. The exact site wording for each still
needs the founder's approval, and **nothing has been implemented yet** (see
`docs/strategy-gap-analysis-2026-12.md`).

- **Vision:** global model recruitment and beauty opportunity infrastructure.
- **Five conditional pillars:** Marketplace, Pro, Connect, Brand Partnerships and Audiences. Only the
  Marketplace is being built.

The ten points:

1. **Broaden positioning** beyond training academies. Name qualified professionals, independent
   hairdressers, salons, clinics, educators, manufacturers and distributors. This extends D-04.
2. **Strengthen the provider proposition:** LOTACHI complements existing booking systems and model
   coordinators. It doesn't replace them.
3. **Expand brand partnerships:** recruitment, preferred supplier, sponsored education and
   professional-network distribution.
4. **Restore the brand partnership form.** This answers the old open question on the `/brands` CTA.
5. **An international founding-partner pathway,** distinct from the London-first pilot. The name and
   wording are still open (Part C #21).
6. **Progressive consumer profiles** for future matching and permission-based relevant advertising,
   without collecting unnecessary sensitive data.
7. **Future software, integrations and audiences appear only as conditional roadmap items.**
8. **Keep the editorial visual identity.** This reaffirms D-02.
9. **The Model Care Standard** is an existing, evolving written policy, not an accreditation (D-11).
10. **No unvalidated prices, projections or launch dates in public claims.**

Standing guardrail with this brief, in the founder's words: "Do not introduce new commercial
commitments, deploy to production or redesign the visual identity without my approval."

**D-27 · The founder's decisions on conflicts A–H (17 Dec 2026).** These answer Part C #19–28.

- **A. Hero.**
  - The headline stays "Free and discounted beauty treatments."
  - The supporting copy names training academies, qualified professionals, independent
    practitioners, educators and brands.
  - LOTACHI is not only for student-led treatments.
- **B. 1,000 sign-ups is an indicative demand signal, not a launch commitment.** Expansion decisions
  also weigh:
  - concentrated local consumer demand
  - provider interest
  - category demand
  - operational feasibility
  - commercial viability
  - local regulation
- **C. "International Partner Interest"** is the name for prospective partners outside the London
  founding-provider pilot. LOTACHI is a global business in development, and London is its first
  operational market.
- **D. Audiences.**
  - Present it on `/brands` and in the roadmap as a *future* commercial offering.
  - Design the consumer profile and data architecture for progressive preference collection from the
    start, so Audiences needs no rebuild.
  - Keep marketing and advertising permissions separate from matching data and clinical eligibility
    data.
- **E. Fees.**
  - Fixed recruitment fees, percentage commission and hybrid pricing are all hypotheses in the
    business plan.
  - Public wording: **"Recruitment fees are agreed with you before we begin sourcing models."**
  - Never commit to a fee structure, and never claim LOTACHI will never take a commission.
  - During the pilot, consumers keep paying providers directly.
- **F. Broader provider market.**
  - LOTACHI serves training academies, colleges, independent professionals, salons, clinics,
    educators, manufacturers, distributors and professional brands.
  - Training academies are an initial segment, not the boundary of the business.
- **G. Practitioner disclosure.** Every opportunity identifies:
  - who performs the service
  - their professional or training status
  - whether supervision applies
  - who supervises, where applicable
  - the purpose
  - the total price and any requirements

  Never imply every opportunity is student-led or supervised.
- **H. Storage and profiles.**
  - A unified backend with distinct but connected journeys for consumers, providers and brand
    partners.
  - A single identity system with roles and separate profile entities.
  - Progressive completion, multiple provider locations, decision-makers, consumer preferences,
    marketing permissions and future opportunity history.
  - Save enough first, before any optional steps.
  - No unnecessary sensitive data, and clinical data restricted and kept apart from advertising
    profiles.
  - **Before building:** a proposal covering the schema, migration, consent and pilot-versus-later
    split. It's in `docs/data-architecture-proposal.md`, **awaiting review**.
  - No production deploy until it's reviewed.

**D-28 · Data architecture approved in principle, with requirements (17 Dec 2026).** The founder
approved the direction in `docs/data-architecture-proposal.md`: PostgreSQL, a unified identity model,
separate organisation records, multiple roles and locations, versioned consent, and operational data
kept apart from advertising data. The approval comes with these requirements:

1. **Provider pricing copy.**
   - Keep "£0 set-up or subscription", scoped to the founding-provider pilot.
   - "Per fill" becomes **"Performance-based recruitment fees"**.
   - Supporting copy: "Recruitment fees are agreed before we begin sourcing models. During the
     pilot, any model treatment fee is paid directly to the provider."
   - Never commit publicly to a commission rate or a permanent pricing structure. Fixed, commission
     and hybrid pricing are all being tested.
2. **Provider pricing research on the form.** It asks:
   - whether they charge models, and their typical price range in local currency
   - whether those fees cover materials or bring in income
   - fixed, percentage or hybrid preference
   - willingness to pay more for urgent or specialist recruitment

   All of it is optional, so registration doesn't get longer.
3. **Identity rules.**
   - One person can be a Chi Chi and also a provider or brand contact.
   - An organisation can have several authorised contacts and decision-makers.
   - One person can represent several organisations.
   - Independent professionals register without a company.
   - Registering interest does not create a sign-in.
   - Duplicates are identified and reconciled safely.
   - Locations carry country, region, city, postcode, timezone and currency.
4. **Room to grow.** The design must take these later without restructuring:
   - opportunities and individual model requirements
   - referrals, bookings and verified attendance
   - cancellations, no-shows and replacements
   - fixed, commission and hybrid fees
   - invoices, refunds and reconciliation
   - actual model fees
   - acquisition attribution for providers and consumers
   - brand campaigns and sponsored opportunities
   - preferences and geographic demand
   - retention

   **Not to be built now.**
5. **Profiles and Audiences.**
   - Matching, preferences, clinical suitability and advertising stay separate.
   - Clinical information is never exposed to advertising or used for audience selection.
   - No detailed sensitive data at early-access sign-up.
   - Withdrawal, deletion, retention and access control are designed in from the start.
6. **Formspree migration is documented before any import.** It covers:
   - mapping
   - duplicates
   - historical consent, preserved without assuming new permissions
   - incomplete records
   - rollback

   PostgreSQL becomes the source of truth. Formspree stays only as a notification channel.
7. **The Model Care Standard gets a reporting and escalation process.**
   - The steps are review, corrective action, restricted listings and suspension.
   - It must not imply that LOTACHI investigates clinical negligence or guarantees outcomes.
8. **Design.** Keep the editorial art direction, and remove repeated photography where it weakens the
   design. No major redesign.
9. **Before building, show:**
   - the ERD and schema
   - the access-control model
   - environment separation
   - the phased plan, split into now, pilot and after validation

   After review, build the minimum backend for early access and the concierge pilot. **No production
   deploy, live data migration or full-marketplace build without approval.**

Status: items 1, 2, 7 and 8 are on the preview branch. Items 3–6 and 9 are in the proposal v2,
`docs/data-architecture/phase1-schema.sql` and the rendered ERDs, **awaiting review**.

**D-29 · Conversion design and international positioning (17 Dec 2026).** The founder approved the
editorial direction and asked for stronger conversion design. On the preview branch:
1. **CTA canon** (`src/content/global.ts` `ctas`), used everywhere: "Join Early Access" (consumer),
   "Become a Founding Provider" (London pilot), "Register international interest" (providers outside
   the UK, `/providers/international`), "Discuss a brand partnership" (`/brands#brand-form`).
   Understated text links became buttons or colour-blocked `PathwayPanels` (berry, black cherry,
   blush only).
2. **Nav:** "For partners" became a "For Businesses" menu: Find models, Brand partnerships,
   International enquiries.
3. **`/for-providers` "Who it's for"**: six categories with the founder's descriptions.
4. **Pricing:** the "Performance-based" figure is replaced by the founder's mockup wording ("Flexible
   pricing: Recruitment fees agreed before sourcing begins"; "£0 Setup or subscription fees during
   the pilot"; "recruitment fees are agreed upfront and linked to successful recruitment"). No fee
   structure or rate is published.
5. **`/standards`:** "When something isn't right." concern copy (founder wording). Possible actions are
   "may" language with no fixed sequence or timeline, because the escalation process isn't
   established. This replaces D-28 item 7's five ordered steps. **"Still a draft, and we'll say so"
   is replaced by "A standard that grows with us."** at the founder's request. The legal limits stay
   in that block: not legally reviewed, not an accreditation, no outcome guarantee, can't yet verify
   every provider.
6. **International form:** same questions as the pilot form, tagged `programme`
   (`london_pilot` / `international_partner_interest`, matching `core.organisation.programme`).
7. **Localisation:** one global site. Region landing pages are proposed in
   `docs/localisation-proposal.md`, **awaiting review**. The existing `/us` page was restyled and its
   CTAs canonicalised; "injectors" was removed because it implies a prescription-only treatment.
8. **Photos:** `/for-models` gallery is now silver-hair, dark-hijab (founder's choice from seven
   options), laughing (all dark backgrounds, all smiling). The light salon portrait and then the blonde portrait were replaced
   there at the founder's request.

**D-30 · Editorial simplification (18 Dec 2026). PROPOSAL, awaiting the founder's review.** The
founder asked for a site-wide cut of about 30–40% of the visible copy, with detail moved into the
FAQ, the Model Care Standard and expandables. This is on the preview branch only; details are in
`docs/editorial-simplification-2026-12.md`.
1. Visible copy is down 35% across 13 pages (5,781 → 3,747 words).
2. `/for-models` is rebuilt as an acquisition page: new hero, "Why become a Chi Chi?", category
   grid, Now/Pilot/Planned journey, and a Model Care Standard trust section.
3. "Join Early Access" always means the registration form. The mailing list is labelled "Get
   updates" and appears only in the home closing band and the footer. The homepage hero no longer
   takes an email.
4. The registration forms are stepped on the client side (3/3/2 steps) with the same questions
   and payload. This is not Request B (HANDOVER §5).

**D-31 · Website audit and refinement (19 Dec 2026).** The founder's full website audit brief
(16 items). Founder **directions** in the brief, now applied on the preview branch:
1. **Pilot area: in and around London and Essex** (previously "London"). Early access stays open
   worldwide, with no promised launch elsewhere. `isLikelyPilotArea` now includes Essex postcodes
   (CM, CO, SS) and a Chelmsford radius.
2. Keep the headline "Free and discounted beauty treatments." **Flag:** Business Plan §7.5 prefers
   "model opportunities" over "free treatments"; the founder's instruction wins on the site.
3. One hero photograph (the overlapping inset is gone; this closes Part C #17).
4. One nine-category treatment taxonomy for every page and form
   (`docs/data-architecture/treatment-taxonomy.md`).
5. `/brands` headline "Connect with the people who shape beauty." with four areas, each tagged
   Pilot, Planned or Exploring. Audiences is future, permission-based and aggregated only.
6. Model-coordinator copy on `/for-providers`, verbatim.
7. `/us` headline "A new way to find beauty models in the US.", and a new `/us/providers`.
8. Consent split on every form: required privacy acknowledgement, a service-emails notice and an
   unticked optional news box (`docs/data-architecture/consent-and-forms.md`). **No** wording for
   sponsored or advertising use.

**Proposals in the same pass, awaiting the founder's review** (wording and layout, not
commitments): the FAQ's six groups; the Model Care Standard concerns section and emergency
guidance; the legal-page "In short" summaries (also for the solicitor); trimmed provider pricing
copy. The full report is `docs/website-audit-2026-12.md`; the governance questions are in
`docs/legal-data-governance-audit-2026-12.md` §9–§10.

### Commercial

**D-12 · Providers pay a successful-fill fee only.** *Qualified by D-27 E (17 Dec): the fee
structure itself (fixed recruitment fee, percentage commission or hybrid) is a hypothesis. Public copy
must not commit to one. Public wording is now "Performance-based recruitment fees" with £0 set-up or
subscription scoped to the founding-provider pilot (D-28 item 1; Part C #29 closed).* £0 subscription or set-up. The fee is charged
only after confirmed attendance. A short written pilot agreement comes before any recruiting. Pilot
places are limited.

**D-13 · Free for Chi Chis to join.** During the pilot, Chi Chis pay providers directly and the price
is confirmed upfront. Opportunities can be free, discounted or low-cost (for example, a massage
example at £20–£30). No money passes through LOTACHI.

**D-14 · Internal pricing hypotheses are never published,** on the site or in this (public) repo.
The figures live only in the founder's private business plan.

### Legal and regulatory

**D-15 · Minimum age is 18+, phased.**
- Now: self-declared.
- Once bookings exist: third-party age assurance that returns only an 18+ result.
- For injectables: checks by both LOTACHI and the provider.
- Providers check photo ID in person and record only an "18+ verified" flag.
- Never say "age-verified platform" while checks are self-declared.

*Source: docs/legal-readiness-checklists.md. The self-declared 18+ rule is live and confirmed. The
later phases are the documented plan and were not re-confirmed by the founder in the Dec 2026
sessions.*

**D-16 · Incorporate LOTACHI LTD separately from Osari (the founder's sole-trader name) before
bookings, payments or provider contracts.** Decided, **not yet done**. Don't add placeholder company
details anywhere.

**D-32 · Data controller confirmed (19 Dec 2026).** The founder confirmed: LOTACHI is currently
operated by Chukwuamaka Opeoluwa Nkem Ananti, **trading as LOTACHI**, who is the current data
controller. The privacy contact is hello@lotachi.com. The Privacy Policy now says so, and has a
section on a future move to a limited company (the company would become controller; the policy is
updated and people told before it takes effect). D-16 still stands: incorporate before bookings,
payments or provider contracts, and add no placeholder company details until then. Earlier notes
call the founder's sole-trader name "Osari"; for the controller identity, use the founder's
wording above. **Open for the solicitor:** whether a postal address must be published, the ICO
fee, and how the Terms, Provider Terms and any pilot agreement move to a company. At the
founder's request (19 Dec) the Terms and Provider Terms now name the operator too, with the same
future-company wording.

**D-33 · First-time visitor pass (19 Dec 2026).** Feedback from a prospective user new to treatment
modelling: the site assumed too much industry knowledge. The founder asked for the site to be written
for first-timers, on the preview branch only. Applied:
- **Homepage hero:** LOTACHI is "a new marketplace for beauty model opportunities"; you get a
  treatment free or discounted by being the treatment model for a beauty professional, academy,
  educator or brand. A prominent row says "No modelling experience needed", "No particular look
  required" and "Free to join, 18+". Early-access, pilot and planned-booking wording is unchanged.
- **Directly under the hero:** "Why would a treatment be free or discounted?", with four photo
  examples: practical training, professional development, demonstrations, portfolio and content.
  Each says how often photos are involved; the section says these are examples, not bookable.
  Photos are reused from provider pages, so none appears twice on the homepage.
- **Chi Chi definition:** the founder's wording, verbatim: "A member of the LOTACHI community who
  accesses beauty opportunities by becoming a treatment model for beauty professionals, educators or
  brands." Two dictionary-style usage notes: not a fashion model, and photos vary (media consent is
  separate from treatment consent, D-10).
- **Navigation:** Discover · For Models · For Businesses ▾ · About us ▾ · Join Early Access. About us
  holds Our Story, How It Works, Model Care Standard, FAQ and Contact. A compact founder strip on the
  homepage links to Our Story.
- **Plain language:** FAQ, `/for-models`, `/how-it-works`, `/models` and category summaries now
  explain "treatment model", why it's free or discounted, and patch tests; SPMU and BIAB are spelled
  out or replaced.
- This **updates D-05**: consumer copy may now say "treatment model", always explained, alongside
  "Chi Chi".

**D-17 · Legal pages stay marked as placeholders** until a UK solicitor reviews them.

**D-18 · GA4 runs only with consent.** Consent Mode v2 defaults to denied. A cookie banner exists. The
script loads only after analytics consent, and only if a Measurement ID is set. The ID **is set** in
Vercel for production and preview (checked 17 Dec by name only).

### Design (details in DESIGN_SYSTEM.md)

**D-19 · Email-capture fields are filled blush, and their copy says it's "just our mailing list, not
the model or provider sign-up"** (Dec 2026). This came from the founder's feedback that "two email
sign-ups bleed into one".

**D-20 · One sign-up action per page.** Audience CTAs must be obviously different (models versus
providers).

**D-21 · Photo rules.**
- No image used twice on a page.
- No cropped or low-resolution images.
- Subjects look happy, and the people shown are diverse.
- Nothing that looks out of place.
- Don't use the wood-therapy image on `/for-providers`.
- Founder picks that must not be reverted:
  - The `/about` photo is the founder speaking on stage (`/about/founder-stage.jpg`).
  - The `/for-models` hero is the uncropped preferred photo.
  - The `/how-it-works` hero is the freckled close-up portrait, in the higher-resolution crop.
  - The `/how-it-works` photo row has three photos.
  - One sad-looking photo was replaced sitewide with "an older female model that looks happier".

**D-22 · Homepage section rhythm (`py-10 sm:py-14`) for rebuilt inner pages** (`Section
spacing="compact"`), as the `/for-providers` and `/how-it-works` briefs required. On rebuilt pages:
no pills, no rounded cards, no centred body text and no box shadows. The founder explicitly asked for
centred FeatureBand text earlier. **Ask before un-centring older sections.**

**D-23 · Category tiles must do something.** The founder flagged that they were clickable but went
nowhere. They now filter the example opportunities (`CategoryGrid.tsx`, as buttons).

### Process

**D-24 · Branch `editorial-art-direction` (PR #28).** "Don't merge or deploy to production; push to the
branch and summarise for review." Test the **full registration journey** before any production deploy.
The founder asked Claude to watch PR #28 for CI and review comments. **Closed out by D-36:** PR #28 was merged
and deployed on 19 Dec on the founder's instruction. The rule itself (no merge or production
deploy without explicit approval) still applies to all new work.

**D-25 · Forms submit to Formspree, and there's no database.** Every submission carries `user_type`,
UTM fields and a `_gotcha` honeypot. The founder said "don't change the storage destination" (Request B
brief). See P-06 for the conflict that creates.

**D-34 · Photo disclosures, registration wording and wellness proposal (19 Dec 2026).** On the
preview branch only:
- **Photos and video.** The "Photos: sometimes/often/usually" labels were ambiguous. The homepage
  "Why free or discounted?" section now opens with an "About photos and video" panel (purposes:
  private consultation, treatment records, assessment, teaching, portfolio, public content; many
  opportunities involve none; the provider should explain purpose, visibility and whether it's
  optional; agreeing to a treatment never means agreeing to photos). Each card has a purpose-based
  "Photos and video" line instead of a frequency. Structured disclosure fields for future listings
  are in `docs/media-consent-standard.md` (purpose, visibility, required or optional, separate
  consent). This refines D-10 and D-33.
- **Consumer CTA.** "Join Early Access" becomes **"Become a LOTACHI Model"** (`ctas.chiChi`) in the
  nav, hero, footer, forms and pages. **"Become a Chi Chi"** (`ctas.chiChiCommunity`) is used only
  where Chi Chi has already been explained (homepage dictionary and closing band, `/for-models`,
  FAQ closing band). Copy now separates three things: **model registration** (open worldwide),
  the **London and Essex pilot** (manual matching) and the **LOTACHI marketplace** (in development,
  not live). Registering books nothing and guarantees nothing. Outside the pilot: more registrations
  in an area help LOTACHI prioritise it, alongside provider availability and operational readiness.
- **Optional updates.** The model form's single unticked box now covers marketplace updates and
  expansion to the person's area; `CONSENT_VERSION` is `2026-12-19b`. The legal pages still say
  "waitlist" and "early access" pending the solicitor. Formspree autoresponse emails are set up
  outside the repo and need the same wording change by the founder.
- **Wellness and allied health.** Physiotherapy, sports massage, rehabilitation and podiatry are a
  **proposal only**: `docs/proposals/wellness-allied-health-expansion.md`. Not advertised, no
  clinical recruitment. The pilot stays on its approved categories. The taxonomy gained a `domain`
  field (beauty, wellness, reserved allied_health) so future categories need no redesign.


**D-35 · Concise homepage (19 Dec 2026).** The founder: the mobile homepage was too long because
feedback had been answered by adding content. The homepage now introduces LOTACHI and links out
for detail (progressive disclosure), on the preview branch only. Mobile page height went from
10,764px to 6,250px (−42%); desktop (1440) from 7,292px to 4,336px (−41%); main-content words from
889 to 519. Sections, in order:
- **Hero:** shorter explainer, "No modelling experience needed · Any look · Free to register, 18+",
  one CTA plus a "How it works" link, and the pre-launch status (marketplace in development, London
  and Essex pilot, registering books nothing and guarantees nothing).
- **Why free or discounted?** Two sentences and a one-line photo reassurance (media consent is
  separate from treatment consent), linking to `/how-it-works#opportunity-types`.
- **Explore:** the nine categories as compact chips with thumbnails. No panel shows until a
  category is tapped; tap again or Close to hide it. Three illustrative examples, labelled "Example ·
  not bookable", filtered by the chosen category.
- **Chi Chi:** headword, pronunciation, the founder's definition, four portraits, "Become a Chi
  Chi". The usage notes and quote were dropped (their points are in the hero and the photo note).
- **Trust band:** founder (→ `/about`, unchanged) and the Model Care Standard (→ `/standards`).
  At the founder's request the Standard block is hidden on phones (under 640px); it stays in the
  footer and the About us menu.
- **For businesses:** one dark band, two pathways (providers, brands), same pricing and
  "no partnerships yet" wording.
- **Closing band** (also on `/how-it-works`): registration CTA, the worldwide demand message, a
  now / pilot / in-development list, and the mailing list behind a disclosure.
- **Moved to `/how-it-works`:** the four opportunity-type cards and the full "About photos and
  video" panel (D-34), replacing that page's decorative photo strip. Anchors:
  `#opportunity-types`, `#photos-and-video`.
- **Sitewide:** the footer's link columns sit two across on phones; the cookie-choices button moves
  above the homepage's mobile join bar instead of covering its button.

**D-36 · PR #28 merged and deployed (19 Dec 2026).** On the founder's explicit instruction ("Merge
and deploy the changes"), PR #28 (`editorial-art-direction`, everything from D-02 to D-35) was
merged into `main` (`0ed0cab`) and deployed to lotachi.com. This was before the full registration
journey test the founder had asked for (D-24), so that test is now owed on production
(`HANDOVER.md` §7). The previous production deployment (`de7c884`) is the rollback point.

**D-37 · Final refinement (20 Dec 2026).** The founder's final refinement brief (14 sections),
built on the preview branch `final-refinement`, then merged as PR #29 (`4e7aeb5`) and deployed to
lotachi.com on 20 Dec on the founder's instruction ("Merge and deploy"). The rollback point is the
PR #28 deployment (`0ed0cab`). Founder **directions** in the brief, applied:
- **Homepage hero:** LOTACHI "is building a marketplace where everyday people become treatment
  models for students, qualified professionals, independent practitioners, educators and brands";
  reassurances "No modelling experience · No particular look or following · Free to register, 18+";
  the badge reads "Model registration open worldwide". Directly under the CTA, the founder's global
  demand line, verbatim: "Starting in London and Essex. Register from anywhere in the world and
  help shape where we launch next." The closing bands say, positively, that areas with more
  registrations become stronger launch candidates, alongside provider availability and operational
  readiness.
- **Chi Chi definition:** the founder's suggested wording, verbatim after "A Chi Chi is" (replaces
  D-33's): "A member of the LOTACHI community who is interested in receiving free or discounted
  beauty treatments by taking part in professional training, demonstrations, portfolio sessions or
  new service development." Plus a usage note: not a fashion or commercial model; not every
  opportunity involves public photos or content.
- **Photos and video (refines D-34):** the `/how-it-works` panel now lists five purposes (consultation
  and treatment records; training and assessment records; educational demonstrations; professional
  portfolios; social media, advertising and promotion) before the opportunity examples. Frequency
  words ("many don't", "usually", "often") were removed from photo copy. Wording now says agreeing
  to a treatment never means agreeing to **promotional** photos or video, because private treatment
  records can be part of a treatment.
- **Model Care Standard principle**, verbatim on the homepage, `/for-models` and `/standards` (it
  replaces the "help someone train" commitment, so the standard covers every model): "Every LOTACHI
  model deserves the same dignity, respect and standard of care, regardless of the price they pay or
  the purpose of the session."
- **Aftercare (updates D-07):** aftercare is the provider's responsibility now, so the
  `/how-it-works` Aftercare stage is **Pilot**, not Planned. Only keeping aftercare notes in LOTACHI
  is planned.
- **Providers:** outcomes framed as pilot aims, "not yet proven" (less time sourcing, last-minute
  cancellations, a wider pool, works with booking systems, WhatsApp groups and model pools). Pricing
  is pilot-scoped: any recruitment fee is agreed in writing before recruitment begins and linked to
  successful recruitment during the pilot; pricing after the pilot isn't set and may vary by service.
  The heading "Without another subscription" became "No subscription during the pilot", so no
  future pricing model is implied. "Manufacturers" joins the educators tile; "med spas" stays on `/us`.
- **Brands:** the four models are named as in the brief, each with one illustrative example (haircare,
  skincare, cosmetics, aesthetics), and the intro says LOTACHI is not an influencer agency.
- **US route:** linked from the homepage business band ("In the US?"), as well as the nav and footer.
- **Technical fixes:** the static `public/robots.txt` that overrode `robots.ts` (and its preview
  noindex guard) is removed. The signup counter no longer resets to 1 on a read failure. Form errors
  are tied to their fields. Country search accepts "UK", "USA" and similar. Oversized source photo
  resized (no crop). Buttons use semibold labels.
- **Consent fixes (factual):** the "Get updates" forms now show "Unsubscribe any time" and a Privacy
  Policy link; the international and US provider forms no longer say they'll email "about the pilot";
  the `/about` TikTok video loads only when the visitor presses play, so nothing reaches TikTok before.
- **Copy reduction** (visible words at 1440): `/for-models` 413 → 362, `/for-providers` 386 → 366,
  `/how-it-works` 660 → 580, `/brands` 414 → 411 (it gained four examples). The homepage gained the
  required demand line and usage note, so it's roughly flat. Details: `docs/final-refinement-2026-12.md`.
- **Matching hasn't started (founder, 20 Dec: "No not yet").** No model's details have been shared
  with providers. Copy that said "we match by hand" now says "we'll match … once matching starts"
  (`/models`, `/for-models`, `/how-it-works`, the homepage status list and the FAQ), matching the
  Privacy Policy. Update this copy, and have the Privacy Policy reviewed, before matching begins.
- **Proposals in the same pass, awaiting review:** `docs/proposals/progressive-profiling-and-demand-dashboard.md`
  (what to collect at registration and later, consent and privacy review, and an internal demand
  dashboard). Nothing was collected, built or changed in the data layer.

**D-38 · No "UK first" on the US page (20 Dec 2026).** The founder: "Remove the line about the London
pilot happening first. If I get a US pilot agreed I will launch there so it's very much dependent on
who signs up first." The `/us` intro no longer says "Our first pilot is in the UK." Don't present the
UK pilot as coming before any US launch: where LOTACHI launches depends on who signs up. The US page
still confirms no city, date, pricing or operations.

---

## Part B — Proposals, hypotheses and superseded ideas (not decided)

| # | Item | Status / what would decide it |
|---|---|---|
| P-01 | ~~Four product layers~~ → now **five conditional pillars** (Marketplace, Pro, Connect, Brand Partnerships, Audiences) | The pillars as a *structure* are confirmed direction (D-26). Each one beyond the Marketplace is still a hypothesis: Pro depends on willingness to pay, Connect on committed partners, Brand Partnerships on discovery, Audiences on validated advertiser demand plus legal review. |
| P-02 | Four brand partnership models (plan v3.2 §6): direct recruitment, preferred supplier, sponsored education, education/professional-network distribution | Discovery conversations. Showing them on `/brands` is proposed (gap analysis P1, item 3). |
| P-03 | The per-fill fee amount (hypotheses are in the private business plan) | Internal. **Never publish or commit the figures.** The old £ fee bands are gone. The provider form now has optional pricing research in local currency, with no LOTACHI prices (D-28 item 2). |
| P-04 | Roadmap items shown publicly as "not live yet" (`/how-it-works` "What's next", `/for-providers` "Coming later") | Exploration, depending on what the pilot teaches |
| P-05 | US expansion: `/us` page, US terms, a discovery exercise with US beauty schools | Exploratory only. `/us` is live, with no city, date or pricing. It came from advisor-style text the founder pasted in. |
| P-06 | **Request B**: split the sign-up forms into a short required sign-up plus an optional one-question-at-a-time follow-up, with save-as-you-go, versioned consent and silent duplicate handling | **Fully specified, paused, never started.** It needs records that can be updated, but Formspree is one-shot and the founder said not to change storage. **This must go to the founder before any work starts.** The full spec is in `HANDOVER.md` §5. |
| P-07 | Change "free treatments"/"appointment" to "model opportunities" across the whole site | The founder said "yes" in principle, but the change was never applied sitewide. Confirm before a bulk change. |
| P-08 | Compact spacing on the remaining inner pages | Recommendation. Not requested. |
| P-09 | Make the homepage "Every provider agrees to our Model Care Standard." pilot-scoped or future-tense | Recommendation. It reads as a claim while no providers are live. |
| P-10 | Make the media consent standard a mandatory listing schema (`src/types/opportunity.ts`) | Proposed. Becomes binding once listings exist and a solicitor has reviewed it. |
| P-11 | Motion effects and extra design skills (taste, Playwright CLI, frontend-design and others) | The founder asked about them. Only `impeccable` is installed. Nothing was decided about where motion goes. |
| P-12 | **Commission experiment** (plan v3.2 §6.1): a provider-paid commission on the model fee | Hypothesis. Needs legal review for each treatment category. No commission on POMs or medical referrals. The rate stays internal. Conflicts with the live FAQ (Part C #23). |
| P-13 | **Provider page section "Works with what you already use"**: booking systems, academy software, model coordinators, WhatsApp and mailing lists. In the pilot, LOTACHI hands matched people to the provider's own booking route, by hand | Proposed (gap analysis P1, item 2). Implements D-26 point 2. |
| P-14 | **International Partner Interest route** on `/providers` and `/brands`. It offers no pilot place, pricing or dates. A form field records "London pilot" or "International Partner Interest" | Name decided (D-27 C). The brand form's outside-UK success message uses it now. The `/providers` route and form field are still to build (P1, item 5). |
| P-15 | **Progressive consumer profile in three tiers**: 1 join, 2 matching preferences, 3 offers and research under a separate consent. Eligibility data is collected per opportunity and never used for advertising | Direction approved in principle (D-27 D, H; D-28). Proposal v2 (ERD, schema, access, environments and phases) is in `docs/data-architecture-proposal.md`, **awaiting review before the Phase 1 build**. Tier 3 waits for a solicitor, a DPIA and ICO registration. |
| P-16 | **"Where LOTACHI is heading" five-pillar roadmap block** (on `/about` or `/how-it-works`), with status tags and no dates | Proposed (P1, item 4). Implements D-26 point 7. How visible Audiences should be is open (Part C #22). |
| P-17 | **Prioritised plan P0–P3** in `docs/strategy-gap-analysis-2026-12.md` | Awaiting the founder's approval. Nothing is implemented. |
| P-18 | Business plan v3.3: bring §1 and §5 in line with the broader vision | Proposed (P3). Founder's document. |
| P-19 | **Registration platform v3**: Supabase Postgres (London), server-side intake with an outbox, a Formspree mirror and then cut-over, and a private ops dashboard (`docs/registration-platform-proposal-v3.md`) | Founder's brief, 21 Dec. **Awaiting approval.** No infrastructure, production change or data migration without explicit approval |
| P-20 | **Email communications**: Resend on `mail.` and `news.` subdomains, purpose-specific permissions with nothing inferred, approval-gated campaigns, market statuses that create drafts only, and proposed templates (`docs/communications-proposal.md`) | Founder's brief, 21 Dec. **Awaiting approval.** No live email, subscription or DNS change without approval |
| ✗ | Egg-shell blue palette | **Superseded** by D-02. Don't revive it. |
| ✗ | Espresso/cream/terracotta palette (PRODUCT.md) | **Superseded** by D-02 |

---

## Part C — Open questions (founder and/or solicitor)

1. Pricing after the pilot (the per-fill amount, or another model), and pricing for brands.
2. What "provider verification" will mean once it's introduced.
3. Fixed data retention periods.
4. ~~Whether to switch GA4 on.~~ The Measurement ID is set in Vercel (see D-18). Still to confirm:
   the founder intends analytics to be on, and the cookie policy names GA4 correctly.
5. LOTACHI's own insurance (professional indemnity, cyber).
6. A disputes and escalation process.
7. Governing law and jurisdiction for users outside England and Wales.
8. How "models" are characterised in law: a free or discounted service in exchange for being a
   training subject.
9. A safeguarding policy for LOTACHI's own role.
10. Media consent withdrawal versus already-published content (Article 17).
11. The legal-review status and enforcement of the Model Care Standard.
12. Whether the "129 model spaces" stat has been verified. Keep the source note regardless.
13. Whether blush should formally become the general light accent (see D-19 and DESIGN_SYSTEM §2).
14. ~~`/brands`: restore an enquiry form, or point the CTA at `/contact`.~~ **Answered 17 Dec**
    (D-26, point 4): restore the brand partnership form. It's queued as gap analysis P0, item 1, and
    awaits the go-ahead to implement.
15. ~~Storage for Request B.~~ **Decided (D-27 H):** a unified backend. The proposal awaits review.
16. Provider-type wording: the founder asked "Which of these would a hairdresser pick? It's not very
    clear." Request B proposes adding "Independent professional". Not yet done.
17. ~~**Homepage hero inset photo.**~~ **Closed by D-31 (19 Dec): removed.** On 15 Dec the founder wrote "REMOVE the small picture on the hero
    pic". It was removed, then restored about ten minutes later (commit `829a0fa`, "cropped exactly
    from the source brand-design PDF") without a new instruction in the log. It is still live
    (`Hero.tsx`, `home.ts` `insetPhoto`). Ask the founder whether it should go.
18. Wording: "model opportunities" sitewide (P-07).

**Raised by the 17 Dec strategy review.** Conflicts A–H are in
`docs/strategy-gap-analysis-2026-12.md` §2. **#19–28 were answered the same day (D-27)**, and the
resulting copy changes are on the branch. They are kept here for the record.

19. **[Decided, D-27 A] (A) Hero wording.** Keep "Free and discounted beauty treatments", or adopt the plan's line
    "Discover treatments. Find model opportunities. Save on beauty." The live explainer "Be a model
    for practitioners in training" and the share text are narrower than D-26 point 1.
20. **[Decided, D-27 B] (B) The 1,000-people launch rule** (D-06) versus the plan's gates. Recommendation: reword it as
    a demand signal, not a launch promise.
21. **[Decided, D-27 C] (C) What to call the international pathway.** "Founding partner" outside London may imply the
    same future benefits as the London Founding Provider pilot, and those need solicitor drafting.
    Recommendation: "international partner interest".
22. **[Decided, D-27 D] (D) How public to make Audiences.** Recommendation: name it only on `/brands` and in the roadmap
    block ("only with permission"), and keep it off consumer sign-up pages until the consent wording
    has been through legal review.
23. **[Decided, D-27 E] (E) FAQ "LOTACHI doesn't take a cut… during the pilot"** versus the commission experiment (P-12).
    Recommendation: neutral wording ("the fee is agreed in your pilot agreement before any recruiting").
24. **[Decided, D-28 item 2] Fee-range question on the provider form.** The £ bands are retired. They're
    replaced by optional pricing research: the provider's *own* model prices in local currency, plus
    their fee-structure and premium preferences. Old answers are kept as text only.
25. **[Decided, D-27 F] (F) Plan §1 and §5 say "training providers"; the founder's vision is broader.** Recommendation:
    the site follows the newer direction, and the plan is updated in v3.3 (P-18).
26. **[Decided, D-27 G] (G) "Say plainly a student may perform the treatment"** versus broadening to qualified
    professionals. Recommendation: show the delivery type on every opportunity (as D-04 already asks).
27. **[Decided, D-27 H] (H) Storage.** Request B's "don't change storage" versus progressive profiles. One decision
    covers both (#15).
28. **Removing comparison "normal prices"** from the illustrative cards (DMCC Act risk). Done as P0
    (all `comparablePrice` values are now null). They weren't rendered on any live card.
29. **[Decided, D-28 item 1] Provider pricing wording after D-27 E.** It's now "£0 set-up or subscription
    (founding-provider pilot)" and "Performance-based recruitment fees". The text below is the original
    question. `/for-providers`, `/providers` and the `/providers`
    meta still say "£0 subscription or set-up" and "Per fill, only after confirmed attendance". This
    describes a contingent per-fill fee, which fits fixed, commission and hybrid models *if* every fee
    is charged only after attendance. Founder to confirm: keep it, or switch to the neutral line
    everywhere.
