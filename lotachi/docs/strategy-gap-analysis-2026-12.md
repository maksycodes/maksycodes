# Website vs Business Plan v3.2: gap analysis and plan

Prepared 17 Dec 2026 for the founder's review.

> **Status update, 17 Dec.**
> - The founder decided conflicts A–H the same day (`DECISIONS.md` D-27).
> - **Done on the branch:**
>   - P0 items 1–4 (brand form rendered, comparison prices removed, neutral fee wording, accurate
>     Model Care Standard strip)
>   - hero and share copy (A)
>   - the 1,000-sign-up wording (B)
>   - "International Partner Interest" in the brand form's outside-UK message (C)
>   - purpose and requirements on the example cards (G)
> - **Still to do:** P0 item 5 (the founder's "falls short" text) and the remaining P1 items.
> - **P2** has a written proposal awaiting review: `docs/data-architecture-proposal.md`.
>
> The original analysis follows unchanged. It maps the
editorial redesign (branch `editorial-art-direction`, PR #28) against the internal Business Plan v3.2
(2027–2029) and the founder's 17 Dec strategic directions. It lists conflicts that need a decision and
proposes an order of work.

> Public repo: internal fee hypotheses, costs, forecasts, quotes, funding details and the names of
> prospective brands are deliberately left out. They live only in the private business plan.

## Sources

- **Business Plan v3.2.** All of it was read, §1–§19 plus the sources and appendix. It is labelled
  "draft for the founder's approval as the internal baseline". v3.2 adds the commission experiment
  (§6.1).
- **The founder's 17 Dec directions.** Ten points:
  - the five conditional pillars (Marketplace, Pro, Connect, Brand Partnerships, Audiences)
  - broader positioning
  - a stronger provider proposition
  - the brand form
  - an international pathway
  - progressive profiles
  - a conditional roadmap
  - keep the visual identity
  - an accurate Model Care Standard
  - no unvalidated prices, projections or dates
- **The site's copy.** Read from `src/content/*.ts` on the branch at `dc7e1a1`.

---

## 1. Gap analysis

Status key: **OK** = matches · **Partial** = partly there · **Gap** = missing · **Risk** = live copy
that conflicts with the plan or the founder's rules.

| # | Founder direction | What the site says today | What the plan says | Status | Proposed change |
|---|---|---|---|---|---|
| 1 | **Broaden positioning** to qualified professionals, independent hairdressers, salons, clinics, educators, manufacturers and distributors | `/for-providers` lead already names academies, salons, clinics and independents. But the **homepage hero** says "Be a model for practitioners in training", the **share text** says "treatments for practitioners in training", and the FAQ "What is LOTACHI?" is generic. Brands appear only on `/brands` and in a footer link. | §1 and §5 still describe *training* providers plus brands. The founder's 14 Dec decision (D-04) and today's direction are broader. | **Partial / Risk** | Rewrite the hero explainer, share text, meta descriptions and the FAQ answer. Add one compact "Who LOTACHI works with" strip on the homepage naming all seven groups. Founder approves the copy. |
| 2 | **Provider proposition: complement booking systems and model coordinators** | "Keep your own system: LOTACHI works alongside your booking system." FAQ: "Does LOTACHI replace our booking software? No." Model coordinators aren't mentioned. Nothing explains how a matched Chi Chi reaches the provider's own booking route. | §3 "Whatever system you use, LOTACHI helps you find the models you need." Design principle: no extra platform to manage. §5 segments A/B/C; mature providers get people routed into *their* booking journey. §15: referral links first, no extra dashboard. | **Partial** | On `/for-providers`, add a short "Works with what you already use" section. It covers booking systems, academy software, model coordinators, WhatsApp and mailing lists. In the pilot, LOTACHI hands matched Chi Chis to the provider's own booking route or coordinator, by hand. Booking handoffs and feeds stay under "Coming later" (Connect). |
| 3 | **Brand partnerships:** recruitment, preferred supplier, sponsored education, professional network distribution | `/brands` lists five operational services (training recruitment, workshop support, last-minute replacement, multi-location, practitioner network). "Preferred supplier" appears only as a form option. The tone is honest ("early-stage, never name a brand"). | §6 has four partnership models: direct recruitment, preferred supplier, sponsored education, education-network integration. All are hypotheses, and no brand has agreed anything. §4: a small discovery test, no software. §11: brand-funded treatments and POM-related events need specialist advice, and POM products are B2B discovery only. | **Gap** | Restructure `/brands` around the four models, each marked as being explored (not live). Keep the services as detail under "Direct recruitment". Add one line: sponsored education is subject to regulatory checks for each treatment. No brand names or logos. |
| 4 | **Restore the brand partnership form** | `BrandForm.tsx` is fully built and its Formspree ID **is set in Vercel** (production and preview). It just **isn't rendered on any page**. "Discuss a partnership" (`#brand-form`) and the `/providers` link to `/brands#brand-form` both go nowhere. | §7.4 brand discovery conversations need an intake route. | **Gap (bug)** | Render `BrandForm` at `#brand-form` on `/brands`. Then send a test submission on the preview and have the founder confirm it arrives in Formspree. No new commitments. |
| 5 | **International founding partner pathway**, separate from the London-first pilot | Provider and brand forms accept any location and show different success messages for the pilot area and elsewhere. `/us` is a discovery page with no city, date or price. No page sets out a non-London partner route. | §8A: collect global early-access demand. 2027 is London and Essex only. Limited remote US discovery. No US bookings or promises of local availability. §7.3: founding-provider benefits (reduced fees and early access in return for exclusivity) need solicitor drafting. | **Gap** | One clearly labelled route on `/providers` and `/brands`: "Outside London? Register partner interest", explaining it gives no pilot place, no pricing and no dates. The form records "London pilot" or "International interest". **See conflict C on naming.** |
| 6 | **Progressive consumer profiles** for future matching and permission-based relevant advertising, without unnecessary sensitive data | The `/models` form asks about 16 things in one go (postcode, preferred areas, travel, availability, notice, price comfort, categories, source, mobile and more). It has one combined consent: "relevant model opportunities and updates". The privacy and cookie copy says there's no advertising today. Formspree can't update a record. | §8A Audiences: optional first-party preferences collected progressively (country, city, travel radius, interests, product categories, budget bands, marketing choices). Clinical and eligibility data are kept apart from advertising profiles. No health or inferred sensitive data in targeting. Clear notices, opt-outs, deletion and retention. Validate advertiser demand first. §7.5: treatment history is health data. | **Gap (blocked)** | Three tiers. See §3 below. Building it needs a datastore (the Request B blocker) and solicitor-reviewed privacy and consent wording before any advertising consent is collected. **Design now, build after approval.** |
| 7 | **Future software, integrations and audiences shown as conditional roadmap items** | `/how-it-works` "What's next" lists six consumer features, Planned. `/for-providers` "Coming later" has nine provider items, Planned. The pillars (Pro, Connect, Brand Partnerships, Audiences) aren't named anywhere. | §4 and §12: only discovery and the concierge pilot are committed. Every other module is gated. Audiences is an [Ambition] for late in the roadmap. | **Partial** | One "Where LOTACHI is heading" block (on `/about`, or `/how-it-works`) listing the five pillars with honest status: Marketplace = Pilot (hand-run, London); Pro, Connect and Audiences = Planned; Brand Partnerships = exploring. One line: "Each depends on what the pilot shows. None is promised." **No dates.** See conflict D on how visible Audiences should be. |
| 8 | **Keep the editorial visual identity** | Rebuilt pages use the approved tokens and components. | — | **OK** | All the changes above reuse existing components (StatusTag, EditorialList, link blocks, Section). No new visual language. |
| 9 | **Model Care Standard as an existing, evolving written policy, not an accreditation** | `/standards`: "What we ask of every provider, written down. It isn't a certification…" plus the "Still a draft" band. **But** the homepage strip says "Every provider agrees to our Model Care Standard." That's present tense, and no providers are live. The new "If a provider falls short" paragraph is still a placeholder. | §10: LOTACHI *would* check the documents providers supply against the standard. It doesn't guarantee outcomes. Enforcement (warning, suspension, removal) is proposed, subject to legal and clinical review. | **Partial / Risk** | Reword the homepage strip, for example "A written standard every pilot provider agrees to. Still evolving." (founder approves). The founder writes the "falls short" policy. Keep the plan's proposed checks and sanctions off the site until a solicitor has reviewed them. |
| 10 | **No unvalidated prices, projections or launch dates in public claims** | No launch dates found (`/us` says so explicitly). **Four risks:** (a) the illustrative example cards show "standard salon/clinic rate" comparison prices. These are invented "normal price" references, a DMCC Act 2024 risk. (b) "We launch in an area once 1,000 people there have joined" (subscribe success and share text) is a public launch rule that the plan's gates don't support. (c) The provider form's fee-range question shows £ bands, which providers may read as LOTACHI's intended price. (d) FAQ: "LOTACHI doesn't take a cut… during the pilot" contradicts the v3.2 commission experiment. | §6 and §6.1: all fees are hypotheses, and the commission rate is an experiment. §11 DMCC: total price and a genuine "normal price". §12: the Marketplace is gated on paying demand, retention and funding, not on sign-up counts. | **Risk** | (a) Remove the comparison prices from the illustrative cards and keep only the illustrative model price. (b) Founder decides the wording (conflict B). (c) Founder decides: keep it as a research question, or ask an open question instead. (d) Replace with "Your fee is agreed with you in a short pilot agreement before any recruiting." |

### Things already right

- Status tags: Now (only the legend), Pilot (hand-run, London) and Planned.
- The Chi Chi pays the provider directly.
- 18+ is self-declared.
- Media consent is separate.
- Clinical judgement stays with the provider.
- No brand names or logos.
- The 129-space stat has its source note.
- `/us` is framed as discovery.

---

## 2. Conflicting decisions (need the founder)

| | Conflict | Sides | Recommendation |
|---|---|---|---|
| A | **Wording: "free and discounted beauty treatments" vs "model opportunities"** | The hero headline (live) vs plan §3 and §7.5 ("model opportunities, not appointments or free treatments"). P-07: approved in principle but never applied. | Keep the benefit-led headline, but make "model opportunities" the noun everywhere else. Let the founder choose the hero: e.g. keep "Free and discounted beauty treatments." with the explainer "Model opportunities with salons, clinics, educators and academies", or the plan's own line, "Discover treatments. Find model opportunities. Save on beauty." |
| B | **"We launch in an area at 1,000 people"** | The founder's 15 Dec copy (D-06) vs plan §12 gates (Marketplace needs paying demand, retention and funding; 2027 is London-only). | Reword as a demand signal, not a promise: "When 1,000 people join in an area, it helps us make the case to bring LOTACHI there." |
| C | **"Founding partner" outside London** | The founder's direction (international founding partner pathway) vs plan §7.3 (founding-provider benefits imply terms that need solicitor drafting) and §8A (no promises of local availability). | Call it "international partner interest" or "founding partner waitlist". Say it gives no pilot place, pricing or benefits yet. Don't reuse the London "Founding Provider" label unless the founder accepts that it implies the same future terms. |
| D | **How public to make "Audiences"** | The founder's direction (show all five pillars) vs plan §8A ([Ambition], late, validate advertiser demand first) and today's privacy notice (no advertising). | Name it on `/brands` and in the roadmap block as "Planned: sponsored opportunities and consumer research, only with permission". Don't mention it on consumer sign-up pages until the consent wording has been through legal review. |
| E | **Commission vs "doesn't take a cut"** | The FAQ (live) vs plan §6.1 (provider-paid commission on the model fee is being tested; it needs legal review for each category, and no commission on POM or medical referrals). | Remove "doesn't take a cut". Keep "the fee is agreed in your pilot agreement before any recruiting, and only charged after confirmed attendance". |
| F | **Plan vs site on who LOTACHI serves** | Plan §1 and §5 ("training providers", "heavily discounted treatments") vs the founder's broader vision. | The founder's newer direction wins on the site. Suggest updating the plan's §1 and §5 in a v3.3 so the documents agree. |
| G | **Plan §3 "say plainly treatments are supervised training, may be performed by a student"** vs broadening to qualified professionals | Not every opportunity will be student-led. | Show the delivery type on each opportunity: student-led and supervised, or qualified professional (D-04 already asks for this). Site copy says "who is doing your treatment, and who is supervising" (already in the standard). |
| H | **Request B "don't change storage" vs progressive profiles** | D-25 vs direction 6. | One storage decision covers both: a small datastore behind an API route, with Formspree kept for notifications. |

---

## 3. Progressive consumer profile: proposed design (not built)

| Tier | When | Fields | Purpose and consent |
|---|---|---|---|
| **1. Join** | Sign-up (about 30 seconds) | Email, first name, town or city, country (defaulted from locale; US gets state and ZIP), **18+ declaration**, privacy acknowledgement | Account of interest. Optional, unticked: "Email me about model opportunities and LOTACHI updates." |
| **2. Matching preferences** | Straight after sign-up, skippable, one question at a time | Treatment interests, travel radius, availability, shortest notice, price comfort (free / low-cost / discounted), mobile (optional) | Used only to match opportunities. No health data. |
| **3. Offers and research** (future, after legal review) | Later, from the preference centre | Product categories, budget bands, interest in sponsored opportunities, samples and research | **A separate, unticked consent** for sponsored or brand offers and research. Stored apart from Tier 2. Aggregated reporting to partners only, never a sale of personal records. |
| **Per opportunity only** | When a Chi Chi applies for a specific opportunity | Eligibility questions (hair length, skin type and so on); any treatment history *only if that opportunity needs it* | Provider-set and kept separately. **Never used for advertising.** Health-adjacent data needs an Article 9 condition and a DPIA first. |

Controls in every tier:
- a preference centre with edit, withdraw and delete
- a timestamp and wording version stored with every consent
- duplicate emails never reveal who has signed up
- retention periods set by a solicitor

**Prerequisites:** the datastore decision, solicitor review of the privacy notice and consent wording,
a DPIA and ICO registration.

---

## 4. Prioritised plan (each step needs the founder's go-ahead)

**P0: fix what's broken or risky (no new commitments).**
1. Render the brand partnership form on `/brands` and test it end to end.
2. Remove the comparison "normal prices" from the illustrative cards.
3. Replace "doesn't take a cut" with neutral fee wording (conflict E).
4. Make the homepage Model Care Standard strip accurate (direction 9).
5. Founder: write the `/standards` "If a provider falls short" policy before PR #28 goes live.

**P1: positioning copy (founder approves wording).**
1. Hero explainer, share text, meta descriptions and FAQ "What is LOTACHI?" broadened (direction 1,
   conflict A). Add the homepage "Who LOTACHI works with" strip.
2. `/for-providers`: "Works with what you already use" (direction 2).
3. `/brands`: the four partnership models, honest status and the regulatory line (direction 3).
4. The "Where LOTACHI is heading" five-pillar block, with no dates (direction 7, conflict D).
5. The international partner pathway on `/providers` and `/brands`, plus the form field (direction 5,
   conflict C).
6. The 1,000-people wording (conflict B).

**P2: needs infrastructure and legal review.**
1. Storage decision (conflict H). Then build Request B plus the progressive profile, Tiers 1–2.
2. Tier 3 offers and research consent: only after solicitor review, a DPIA and ICO registration.

**P3: documents.**
1. Bring the business plan's §1 and §5 into line with the broader vision (v3.3), so the plan and the
   site agree (conflict F).

**Verification for every step:** tsc, lint and build. Playwright at 390/768/1440 (overflow, images,
axe). One sign-up action per page. "Now" tags only for things that are genuinely live. A sweep for
prices, dates and "launch" wording before each push.
