# Progressive profiling and an internal demand dashboard

**Status: PROPOSAL, awaiting the founder's review.** Nothing here is implemented. No data
collection, form field, consent wording or schema change has been made. Founder brief, 20 Dec 2026 (final refinement),
sections 9 and 13.

Builds on `DECISIONS.md` D-25, D-27 D and H, D-28, D-31, D-34, P-06 and P-15, and on the data
architecture proposal v2 and its schema (both awaiting review). Not legal advice: every lawful basis
below is for a solicitor to confirm.

---

## Part 1. Progressive profiling

### 1.1 What the model form collects today

Checked in `src/components/forms/ModelForm.tsx` and `src/content/models.ts` on 20 Dec 2026.
`CONSENT_VERSION` is `2026-12-19b`. Everything goes to Formspree in one submission (D-25).

| Step | Field | Required? |
|---|---|---|
| 1. About you | First name, email | Yes |
| | Country; town or city (with region, GeoNames id, city coordinates, entry method) | Yes |
| | Mobile, postcode, preferred areas (folded away) | Optional |
| 2. What you'd like | Travel distance, categories (plus "Other" text), availability, shortest notice, openness to priced opportunities | Yes |
| | How you heard about LOTACHI | Optional |
| 3. Confirm | 18+ self-declaration; Privacy Policy acknowledgement | Yes |
| | Service-emails notice (text, no box) | Shown |
| | Marketplace updates and expansion to my area | Optional, unticked |
| Hidden | `user_type`, `consent_version`, `taxonomy_version`, `category_ids`, UTM fields, honeypot | n/a |

Also today:
- A sign-up increments the Vercel Blob counter (no personal data).
- With analytics consent only, GA4 receives `model_signup_started`, `model_signup_completed` and
  three field events with no personal values.
- The pilot-area check (`isLikelyPilotArea`) picks the success message, but its result isn't sent.
- The full postcode is sent as typed. The schema would keep only the district.

**The constraint.** Formspree can't add answers to an earlier submission. Until the Phase 1 backend
and resume token exist (P-06), moving a question out of registration means losing it.

### 1.2 The tiers

These follow P-15: Tier 1 join, Tier 2 matching preferences, Tier 3 offers and research under a
separate consent. Eligibility sits outside the profile and is collected per opportunity.

Key: **LI** legitimate interests, **C** consent, **TBC** for the solicitor. Retention periods are
set by the solicitor in `privacy.retention_rule`; none are assumed here.

#### Tier 1. Registration (keep it short)

| Item | Purpose | Basis (TBC) | Sensitivity | Retention | Schema home |
|---|---|---|---|---|---|
| Email, first name | Contact about the registration | LI | Low | While registered | `core.person`, `person_email` |
| Country, town or city | Matching, geographic demand, pilot fit | LI | Low | While registered | `core.location`, `consumer_location` (home) |
| Categories (at least one) | Matching, category demand | LI | Low. "Other" text may attract health detail: add a hint | While registered | `core.consumer_interest` |
| 18+ self-declaration | Eligibility to join | Record of declaration | Low. Never "verified" | While registered | `consumer_profile.age_18_declared_at`, `consent_record` |
| Privacy acknowledgement | Proof the notice was shown | Not consent | None | While registered | `consent_record` (`privacy_ack`) |
| Optional updates (unticked) | Marketplace news, expansion alerts | C (PECR) | Low | Until withdrawn | `consent_record` (`marketing_email`) |
| UTM fields, how you heard | Acquisition analysis | LI | Low | Aggregate after a period TBC | `core.acquisition_touch` |
| Mobile, postcode (optional) | Short-notice contact; pilot-area fit | LI | Low (postcode: district only) | While registered | `core.person_phone`; `core.location.postcode` |

**Recommendation for registration:**
- **Keep now:** the whole current form, step 2 included, while Formspree is the store.
- **Keep country.** Request B suggested dropping it; worldwide registration and demand need it.
- **Move to Tier 2 once Phase 1 is approved:** travel, availability, shortest notice, price
  openness and preferred areas. Registration then needs five answers and two ticks, not nine and two.
- **Postcode:** keep optional, but ask only for the first part (for example "E8").
- **Drop:** nothing. **Add:** nothing.

#### Tier 2. Shortly after (optional matching preferences)

Shown as the "Get matched faster" follow-up in Request B. Every question can be skipped.

| Item | Brief item | Purpose | Basis (TBC) | Sensitivity | Schema home |
|---|---|---|---|---|---|
| Travel distance, preferred areas | 6 | Matching | LI or C | Low | `consumer_profile.travel_radius`; `consumer_location` (preferred) |
| Availability, shortest notice | 6 | Matching, short-notice fills | LI or C | Low | `consumer_profile.availability`, `shortest_notice` |
| Openness to priced opportunities | 3 (part) | Matching to free, low-cost or discounted | LI or C | Low | `consumer_profile.price_comfort` |
| Specific treatments within a category | 1 | Better matching, demand by service | LI or C | **Flag:** treatments named after a condition (acne, hair loss, scarring, camouflage) reveal health. Keep the list cosmetic | `consumer_interest.subcategory` |
| Kinds of opportunity welcome: training, assessment, demonstration, portfolio, content | 8 | Matching | LI or C | Low. A preference, **never** media consent | **Needs schema addition** (e.g. `consumer_profile.opportunity_purposes[]`) |
| Haircare: hair length, services wanted | 5 (part) | Matching to hair training | LI or C | Low | **Needs schema addition**, or `consumer_interest` |
| Age band, with "prefer not to say" | 4 | Opportunities with age criteria; demand | C | **Flag:** a protected characteristic; small areas plus age bands can identify people | **Needs schema addition** (`consumer_profile.age_band`) |

Hair type or texture is **not** proposed as a profile field. It can act as a proxy for ethnicity,
which is special-category data. Where a training session needs a hair type (braiding, for
example), the provider asks per opportunity and explains why (below). Age band is deferred by
default: collect it only if providers show a real need.

Retention: until the person deletes it, or after a period of inactivity (TBC).

#### Per opportunity (eligibility, never advertising)

| Item | Who collects | Sensitivity | Schema home |
|---|---|---|---|
| Medical history, allergies, medication, pregnancy, skin conditions, patch tests | The provider. In the pilot LOTACHI records only "eligible or not" | **Health data (Art 9)** | `ops.booking` outcome; `clinical.eligibility_answer` only after an Art 9 condition and a DPIA |
| Non-clinical requirements (hair or nail length, willing to have a cut) | Provider, or LOTACHI for the provider | Low | `ops.model_requirement.criteria` (Phase 2) |
| Hair type or texture, only where the training needs it | Provider, with the purpose stated | **Proxy for ethnicity** | `model_requirement.criteria`, per application; solicitor to confirm |
| Photo and video consent | Provider, per booking | Separate from treatment consent (D-10) | `privacy.media_consent` (Phase 2) |

None of this is ever copied into `prefs` or `audiences`. Retention is the shortest of any tier,
tied to the booking (TBC).

#### Tier 3. Separate opt-in (offers, brands, spending, research)

Phase 3 only, on its own screen, every box unticked. It needs solicitor-approved wording, a DPIA
and ICO registration first (P-15). No such wording exists today, deliberately (D-31 item 8).

| Item | Brief item | Purpose | Basis (TBC) | Sensitivity | Schema home |
|---|---|---|---|---|---|
| Interest in sponsored offers | 7 | The only route into Audiences | C (PECR for email) | Low | `consent_record` (`sponsored_offers`; purpose exists, no wording) |
| Product categories used | 2 | Personalised offers; aggregated insight | C | Low | `prefs.consumer_preference` (`product_category`) |
| Favourite brands | 2 | As above | C | Low. **Flag:** a pick-list would name brands on the site and could imply relationships. Use free text or categories until decided | `prefs.consumer_preference` (`favourite_brand`) |
| Haircare products and routines | 5 (part) | As above | C | **Flag:** products for textured hair can proxy ethnicity | `prefs.consumer_preference` (`product_category`) |
| Spending habits, budget band, with "prefer not to say" | 3 | Offer relevance; aggregated insight | C | Low, but personal. Bands to be set later; none here | `prefs.consumer_preference` (`budget_band`) |
| Wishlist treatments | 1 (part) | Offers and demand | C | As for subcategories | `prefs.consumer_preference` (`wishlist_treatment`) |
| Surveys and interviews | — | Research | C | Low | `consent_record` (`research_contact`; purpose exists) |

Retention: until consent is withdrawn. Withdrawal deletes the preferences used for offers.

### 1.3 The founder's eight items at a glance

| # | Item | Tier | Recommendation |
|---|---|---|---|
| 1 | Specific treatments and services | 2 (and 3 for wishlist) | Cosmetic subcategories only |
| 2 | Product and brand preferences | 3 | Separate opt-in; no brand pick-list yet |
| 3 | Spending habits and price ranges | 2 (price openness, exists) and 3 (spending) | Optional, "prefer not to say" |
| 4 | Optional age bands | 2, deferred | Only on proven need |
| 5 | Haircare preferences | 2 (length, services), 3 (products) | No hair texture in the profile |
| 6 | Availability and travel | 2 (collected today at registration) | Move out of registration at Phase 1 |
| 7 | Sponsored offers | 3 | Solicitor wording first |
| 8 | Demonstrations and content | 2 (preference) | Never treated as media consent |

### 1.4 Hard rules

1. **Clinical suitability stays separate from audience profiling.** Health answers live only in
   `clinical`, per booking. No role that reads `clinical` can write `audiences` (proposal v2 §7.3).
2. **No sensitive data at sign-up.** No health, hair texture, ethnicity, age band or spending
   question at registration (D-28 item 5).
3. **Marketing and sponsored permissions are separate and unticked.** Each purpose has its own box
   and its own `consent_record` row with the wording version. Legacy consents are never upgraded.
4. **Withdrawal is as easy as giving.** Every preference can be edited or deleted. Withdrawing
   `sponsored_offers` removes the person from future audiences. Unsubscribing is not deletion.
5. **Audiences are aggregated and permission-based only** (D-27 D). Partners receive counts above a
   minimum cohort size, never names, emails or individual profiles.
6. **Media consent is per booking.** A Tier 2 "open to content opportunities" answer is a matching
   preference, not permission to photograph anyone.

### 1.5 Consent and privacy review needed

Questions for the solicitor, not conclusions:

1. Is a DPIA needed before Tier 2, or only before Tier 3 and any clinical data?
2. For each Tier 1 and Tier 2 item: consent or legitimate interests?
3. Is the current single "updates and expansion to my area" box acceptable under PECR, or should
   expansion alerts be a service message or a separate box?
4. Is any planned item special-category data, directly or by inference (hair texture,
   condition-named treatments, haircare products)? If so, which Art 9 condition, or should we not
   collect it?
5. Age bands: is filtering opportunities by age lawful under equality law, and what minimum cell
   size makes reports safe?
6. Profiling: does matching or audience selection engage the right to object (Art 21) or rules on
   automated decisions (Art 22)? We propose a person always reviews matches during the pilot.
7. What must the Privacy Policy add before Tier 2 and Tier 3? It doesn't mention profiling or
   sponsored offers today.
8. US registrants: do state privacy laws (California and others) apply at current volumes, and do
   they need a separate notice or opt-out for "sharing" or "sale" before Audiences?
9. Is double opt-in needed for marketing and sponsored email?
10. Retention periods for each tier, and for unconverted registrations.

---

## Part 2. Internal demand dashboard

### 2.1 Purpose

A founder-only view of where demand is, where it came from, what people want, which providers
are interested and how visitors convert. It informs expansion alongside provider availability and
operational readiness (D-27 B).

### 2.2 Metrics

| Metric | Today (Formspree + consent-gated GA4) | After the Phase 1 database |
|---|---|---|
| Geographic demand: country, region, city | Yes, from Formspree exports | `core.v_demand_by_area` |
| Postcode district | Partly: postcode is optional and typed freely | District stored; **needs view change** |
| Pilot-area flag (London and Essex) | Recalculated by hand from city or postcode | **Needs addition:** a derived flag or view column |
| Acquisition source | UTM fields (current session only) and "how you heard" | `core.acquisition_touch`; referrer and landing path are in the schema but not captured today |
| Category interest | Yes, by `category_ids` | `v_demand_by_area` |
| Matching preferences (travel, notice, price openness) | Yes | `consumer_profile` aggregates |
| Provider interest by type and location | Yes: `provider_type`, `programme`, locations | `v_provider_demand` (described in v2, **not yet in the SQL**) |
| Brand enquiries | Yes: brand form submissions | `brand_profile`, `brand_market` |
| Registration conversion | Started and completed events, **only for visitors who accept analytics** | Completions exact from `core.registration`; rates still from GA4 |

### 2.3 What can't be measured reliably today

- **True conversion.** GA4 sees only consenting visitors, so rates are indicative, not exact.
- **Step drop-off.** There are no events for steps 1 to 3. A `model_signup_step_completed` event
  with the step number only would fix this (needs approval).
- **Unique people.** Formspree doesn't de-duplicate, and the Blob counter counts every successful
  submission, including repeats and the founder's test entries.
- **Attribution across visits.** UTM values live in session storage and are lost on a later visit.
- GA4 and Formspree are not joined, and shouldn't be.

### 2.4 Access control

- **Founder only** during the pilot, with multi-factor sign-in.
- **No personal data on screen by default.** Aggregates only; individual records stay in the
  operational tool (`ops_admin`).
- **Small-number suppression.** Hide or merge any cell under a threshold agreed with the solicitor
  (for example, fewer than 5), especially for postcode district and age band.
- Reads through the `analytics_reader` role, which sees aggregated views only (proposal v2 §7.3).
- Exports and raw CSVs never go in this repo. Every export is logged once `privacy.audit_log`
  exists.

### 2.5 Phased build option

| Phase | What | Needs |
|---|---|---|
| **0. Now** | The founder exports Formspree CSVs to a private spreadsheet and builds pivot tables (country, city, category, source, provider type, programme). Delete raw exports after use. GA4 for the funnel | Check that the Formspree plan allows export (not verified). No code change |
| **1. With the Phase 1 database** | Read-only aggregated views: extend `v_demand_by_area` (district, pilot flag, suppression), add `v_provider_demand`, `v_acquisition`, `v_registration_funnel`. Read through saved queries or a small founder-only page | Phase 1 approval; choice of reporting tool; no new data collected |
| **2. During the pilot** | Add fills, no-shows and replacements from `ops` | Phase 2 approval |

### 2.6 What needs approval

- Starting Phase 0; the Phase 1 views and any reporting tool or page.
- Two tracking changes with no new personal data: the step event and a derived pilot-area flag.
- Capturing referrer domain and landing path at Phase 1 (the privacy notice must cover it).

---

## Decisions for the founder

1. Approve the four-part split: Tier 1 registration, Tier 2 matching, per-opportunity eligibility,
   Tier 3 separate opt-in.
2. Keep registration unchanged until the Phase 1 backend exists, then move travel, availability,
   notice, price openness and preferred areas to Tier 2.
3. Ask for the first part of the postcode only.
4. Defer age bands until providers show a need.
5. Confirm hair texture is never a profile field, only a per-opportunity requirement.
6. No brand pick-list until brand preferences are approved with the solicitor.
7. Brief a solicitor on §1.5, including a DPIA, before any Tier 2 or Tier 3 build.
8. Start the Phase 0 spreadsheet dashboard now, or wait for Phase 1.
9. Approve the step-completion event and the pilot-area flag.
