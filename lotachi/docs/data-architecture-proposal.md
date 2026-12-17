# Data architecture: proposal for review

Prepared 17 Dec 2026, following the founder's decision H (see `DECISIONS.md` D-27). **This is a
proposal. Nothing here is built.** No storage changes, no migrations and no production deploy until
the founder has reviewed it, and the consent wording has been through a solicitor where noted.

> Public repo: the schema and approach can be public. Real data, exports, connection strings and
> internal figures never go in this repo.

---

## 1. What the founder asked for

- **One backend** for all three journeys, which stay distinct but connected: consumers (Chi Chis),
  providers and brand partners.
- **A single identity system**, with roles and separate profile entities. One person can hold several
  roles. For example, an independent hairdresser who also wants discounted skincare is both a provider
  contact and a Chi Chi.
- **Progressive profile completion.** Save enough first, before any optional research or enrichment
  step.
- Support for:
  - multiple provider locations
  - decision-makers
  - consumer preferences
  - marketing permissions
  - future opportunity history
- **Data separation:**
  - No unnecessary sensitive data.
  - Clinical eligibility data is restricted and kept apart from advertising profiles.
  - Marketing and advertising permissions are kept apart from matching data.
- **Audiences must not need a rebuild later.** The structure for it exists from day one, but stays
  empty until it's legally ready.

## 2. Recommendation in one paragraph

- **Store:** a managed **Postgres** database (for example Neon or Supabase through the Vercel
  Marketplace, hosted in a UK or EU region). It sits behind Next.js API routes.
- **Formspree** stays only as the notification email to the founder.
- **Why Postgres:** the data is relational (people, roles, organisations, locations, consents). It
  needs updatable records for save-as-you-go, and it needs database-level access separation between
  ordinary, audience and clinical data.
- **Why not Vercel KV or Blob:** neither offers that separation.

## 3. Pilot versus later

| Capability | Pilot (build first) | Later (structure ready, not built) |
|---|---|---|
| Identity | One record per email; a person can hold several roles; duplicates handled silently | Sign-in by magic link and a self-serve account |
| Chi Chi profile | Tier 1 join: email, first name, town or city, country, 18+ declaration. Tier 2 matching preferences (skippable) | Preference centre (edit, withdraw, delete) |
| Provider | Organisation, contact person, decision-maker flag, **multiple locations**, needs and research answers (Request B) | Several team members per organisation; integrations data (Connect) |
| Brand partner | Organisation, contact, markets served, training locations, interest in the four partnership models | Campaigns and sponsored education records |
| International | Programme tag: `london_pilot`, `international_partner_interest` or `brand_discovery` | Market-specific terms |
| Consent | Versioned, timestamped records per purpose; marketing is separate and unticked | Tier 3 sponsored-offers and research consent |
| Audiences | **Empty tables and roles only**, with no collection | Tier 3 preferences and aggregated reporting, after legal review |
| Opportunities | None (still hand-run in the pilot) | Opportunity listings with full disclosure (decision G), applications, attendance and history |
| Clinical eligibility | **Not collected** | Per-application answers in a restricted schema, after an Article 9 condition and a DPIA |
| Notifications | Formspree email to the founder for each submission | The same, or a transactional email provider |
| Sign-up counter | Counted from the database | Same |

## 4. Proposed schema

There are three Postgres **schemas**, each with its own database role. The website's API only gets
the access it needs.

- **`core`**: identity, roles, profiles, organisations, locations and consents. The website API reads
  and writes it.
- **`audiences`**: optional marketing preferences (Tier 3). The website API can only write it, and only
  after a valid `sponsored_offers` consent. Reporting comes from aggregated views. **Empty in the
  pilot.**
- **`clinical`**: eligibility answers attached to a specific application. Only the matching service
  can read it. **No foreign key or view joins it to `audiences`.** Not created until it's legally ready.

### `core`

**`identity`**: one row per person.
- Fields:
  - `id` (uuid)
  - `email` (citext, unique)
  - `email_verified_at` (nullable)
  - `first_name`
  - `country_code`
  - `locale`
  - `created_at`, `updated_at`
  - `deleted_at` (soft delete, then purged)
- Holds no address, date of birth, gender or photo.

**`identity_role`**: what a person is to LOTACHI.
- Fields:
  - `identity_id`
  - `role`: `chi_chi` | `provider_contact` | `brand_contact` | `admin`
  - `created_at`
- Unique on (`identity_id`, `role`). This is how "one account, multiple roles" works.

**`consumer_profile`**: 1:1 with an identity that has the `chi_chi` role.
- **Tier 1 fields:**
  - `town_city`, `region`, `country_code`
  - `geoname_id` (city level, never street level)
  - `age_18_declared_at` and `age_wording_version`: a self-declaration, not verification
- **Tier 2 fields** (all nullable):
  - `travel_radius`: enum
  - `availability`: array of enums, weekday or weekend × daytime or evening
  - `shortest_notice`: enum
  - `price_comfort`: free only / free or low-cost / open to discounted
  - `mobile` (optional)
  - `heard_about`: enum
- `profile_stage`: `joined` | `preferences_partial` | `preferences_complete`

**`consumer_interest`**: one row per interest.
- Fields: `identity_id`, `category` (Hair / Skin / Nails / Makeup / Brows & lashes / Aesthetics /
  Massage / SPMU / Other), `subcategory` (nullable).
- Treatment *interests* are not health data. Treatment *history* is, so it isn't stored here.

**`organisation`**: providers and brands.
- Fields:
  - `id`, `name`, `website`
  - `org_type`: training academy, college, salon, clinic, independent professional, educator,
    manufacturer, distributor, professional brand, other
  - `country_code`
  - `programme`: `london_pilot` | `international_partner_interest` | `brand_discovery`
  - `tech_maturity`: A/B/C, internal and nullable
  - `created_at`

**`organisation_member`**: links a person to an organisation.
- Fields:
  - `organisation_id`, `identity_id`
  - `job_title`
  - `is_decision_maker`: yes | no | shared | unknown
  - `is_primary_contact`
- Supports several contacts per organisation, and a separate decision-maker, later.

**`organisation_location`**: multiple per organisation.
- Fields:
  - `id`, `organisation_id`
  - `location_kind`: `treatment` | `training` | `event`
  - `country_code`, `city`, `region`, `geoname_id`
  - `latitude`, `longitude` (city centroid only)
  - `is_primary`

**`provider_profile`**: 1:1 with a provider organisation.
- Fields:
  - `categories[]`
  - `models_per_month`: enum
  - `need_purposes[]`: training, assessment, demonstration, portfolio, content, CPD, workshop
  - `fill_difficulty`, `cancellations`: enums
  - `current_sourcing[]`
  - `booking_system` (free text: relevant to Connect)
  - `uses_model_coordinator`
  - `has_live_requirements`
- **Research answers:** `fee_willingness` and `fee_range`. These are kept as research answers, never
  as a price.

**`brand_profile`**: 1:1 with a brand organisation.
- Fields:
  - `categories[]`
  - `education_types[]`
  - `partnership_interests[]`: includes the four models (direct recruitment, preferred supplier,
    sponsored education, professional-network distribution)
  - `pilot_interest`
- Markets served are kept in **`brand_market`** (`organisation_id`, `country_code`).

**`consent_record`**: append-only, never updated.
- Fields:
  - `id`, `identity_id`
  - `purpose`: see §6
  - `granted` (bool)
  - `wording_version`
  - `captured_at`
  - `source`: the form and page
- The current state is a view of the latest record per purpose. Withdrawing consent adds a new row.

**`consent_wording`**
- Fields: `version`, `purpose`, `text`, `effective_from`.
- Each version is the exact text the person saw, so any consent can be reproduced later.

**`submission`**: audit of each form step.
- Fields: `id`, `identity_id`, `journey`, `step`, `received_at`, `utm_*`, `forwarded_to_formspree_at`.
- Holds no duplicate copy of the answers.

**`pending_update`**: answers that arrive for an email already on file without a valid resume token
(see §5). They're held for review rather than overwriting the record, and the response never reveals
that the email exists.

### `audiences` (created empty in the pilot)

**`marketing_preference`**
- Fields:
  - `identity_id`
  - `product_categories[]`
  - `budget_band`: enum
  - `interested_in_sponsored`, `interested_in_research`
  - `updated_at`
- It can be written only while a `sponsored_offers` consent is granted, and is purged when that
  consent is withdrawn.

**Aggregated reporting views** only. They have a minimum cohort size, set on legal advice. Personal
records are never exported or sold.

### Later: opportunities (not in the pilot)

**`opportunity`**: carries the full disclosure from decision G.
- **Who and how:**
  - `performer_display`: who performs the service
  - `performer_status`: student / newly qualified / qualified professional / independent
  - `supervision_applies` and `supervisor_role`
- **What and why:**
  - `purpose`: training, assessment, portfolio, demonstration, content, CPD
  - `requirements[]`
- **Price:** `total_price_pence`, `additional_charges`, and `comparable_price` (only if the provider
  supplies a genuine one).
- **Media:** `media_*` fields, following `src/types/opportunity.ts`.

**`application`**: (`identity_id`, `opportunity_id`, `status`, timestamps).

**`attendance`**: confirmed attendance. This is what fee calculation and opportunity history build on.

**`clinical.eligibility_answer`**: per `application_id`.
- Encrypted, with short retention, readable only by the matching service and the provider concerned.
- Needs an Article 9 condition and a DPIA before any field exists.

## 5. How the journeys work

1. **Step 1, saved immediately.**
   - Each journey's minimum required fields create or reuse the `identity`, add the role, and save
     the profile at `joined`.
   - The founder gets the Formspree notification email.
2. **The API returns a resume token.**
   - It's short-lived, signed and HTTP-only, so the optional follow-up questions update the *same*
     record one answer at a time (save as you go).
   - There's no account or password in the pilot.
3. **Duplicate emails** always get the same success message.
   - With a valid token, answers update the record.
   - Without one, they go to `pending_update`, and nothing is overwritten or revealed.
4. **Multiple roles.**
   - A Chi Chi who later applies as a provider keeps one identity and gains a role.
   - The provider details go on the organisation, not the person.
5. **Several locations.**
   - Providers can add more locations.
   - Brands list markets and training locations.
6. **The international route** sets `programme = international_partner_interest`. That gives no pilot
   place, pricing or dates.

The screens and field-level spec for these journeys are already written: Request B, `HANDOVER.md` §5.
This schema is the storage that spec was missing.

## 6. Consent approach

Each purpose is separate. Nothing is bundled and nothing is pre-ticked. A solicitor confirms each
lawful basis.

| Purpose | When | Default | Likely basis (solicitor to confirm) |
|---|---|---|---|
| `privacy_ack` | Every sign-up | Required acknowledgement, not consent | — |
| `age_18_declaration` | Chi Chi sign-up | Required self-declaration | — |
| `service_contact` | Every sign-up | Needed to run the waitlist or pilot | Legitimate interests or contract |
| `marketing_email` | Optional box at sign-up | **Unticked** | Consent (UK GDPR and PECR) |
| `sponsored_offers` | **Later**, from the preference centre only | Unticked, separate screen | Consent |
| `research_contact` | Optional, providers, brands and Chi Chis | Unticked | Consent |
| `media` | **Later**, per opportunity | Separate from treatment consent | Consent |
| `clinical_eligibility` | **Later**, per application | Only if that opportunity needs it | Article 9 condition |

**Rules:**
- Every record stores the purpose, timestamp, wording version and source.
- Withdrawing is as easy as giving.
- Unsubscribe links cover marketing.
- Analytics cookies stay on the existing banner.
- Audiences data is never filled from matching data or eligibility answers.

## 7. Migration strategy

**Phase 0 (now).** No change. The forms keep posting to Formspree from the browser.

**Phase 1 (preview only).**
- Provision Postgres. Its env var names are documented, and the values stay out of the repo.
- Add schema migrations as SQL files in the repo.
- Add API routes: `POST /api/register/{chi-chi|provider|brand}` and `PATCH /api/profile/step`.
- The API writes to the database, then forwards to Formspree server-side. Notifications keep working,
  and the Formspree IDs can stop being public.
- A feature flag env var switches the forms between direct Formspree and the API. It's on for preview
  and off for production.

**Phase 2 (backfill).**
- The founder exports past submissions from Formspree as CSV. The file stays outside the repo.
- A one-off script imports them:
  - Old consents are recorded as `legacy-formspree` wording. The old combined "opportunities and
    updates" box is **not** treated as separate marketing consent.
  - A re-permission email can ask people to confirm their marketing preference.

**Phase 3 (test).**
- The founder tests the full journey on the preview: each form, save-as-you-go, duplicates, multiple
  roles, the counter and the Formspree emails.
- Production only with the founder's explicit approval.

**Rollback.** Flip the flag back to direct Formspree. The database keeps what it has.

**Retire.** Once the database is stable in production, the Blob counter and browser-side Formspree
posting are removed.

## 8. Not collected (by design)

- Full postcode and street address. Location is city-level.
- Date of birth. The 18+ declaration is enough for now.
- Photos.
- Gender and ethnicity.
- Health conditions and treatment history.
- Anything inferred about sensitive characteristics.

## 9. Decisions needed before building

1. Approval of this proposal: Postgres plus API routes, the three schemas, and pilot versus later.
2. The database provider and hosting region (UK or EU).
3. The solicitor:
   - lawful bases (§6)
   - the consent and privacy-notice wording
   - retention periods
   - the processor DPAs (database host, Formspree)
   - ICO registration
4. Whether marketing email needs double opt-in (email verification) from the start.
5. Request B wording (`HANDOVER.md` §5) still stands as the screen spec, unless the founder changes it.

Estimated build once approved: Phase 1 and 3 together are one focused piece of work on the branch
(schema, three API routes, form wiring, tests). No dates are promised.
