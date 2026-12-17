# Data architecture: proposal v2 for review

**Status:**
- v2, 17 Dec 2026.
- The founder approved the **direction in principle** on 17 Dec. That covers PostgreSQL, a unified
  identity model, separate organisation records, multiple roles and locations, versioned consent, and
  separating operational data from advertising data.
- The approval came with nine requirements (`DECISIONS.md` D-28). This version answers them.
- **Nothing here is built.** Before any build, the founder reviews:
  - the entity diagrams (§3)
  - the schema (§4 and `docs/data-architecture/phase1-schema.sql`)
  - the access-control model (§7)
  - environment separation (§8)
  - the migration plan (§9)
  - the phases (§10)
- No production deployment, live data migration or full marketplace build without explicit approval.

> Public repo: the structure can be public. Real data, exports, connection strings, pricing figures
> and fee rates never go in this repo. Pricing *structure* (fixed, commission, hybrid) is modelled
> here, but no amounts are.

---

## 1. Requirements and where each is met

| Founder requirement | How the design meets it | Section |
|---|---|---|
| One person can be a Chi Chi **and** a provider or brand representative | One `person`, many `person_role` rows. Provider and brand details live on organisations, not on the person | §4.1 |
| An organisation can have several authorised contacts and decision-makers | `organisation_member` is many-to-many, with `member_role`, `decision_authority` and authorisation fields | §4.2 |
| One person can represent several organisations | Same `organisation_member` table: one person, many organisations | §4.2 |
| Independent professionals can register without an incorporated business | `organisation.legal_form = 'individual'`. Legal name and company number are optional | §4.2 |
| Registering interest doesn't make someone an authenticated user | `person` exists from registration. `auth_account` is a separate table, created only on real sign-in (Phase 3) | §4.1, §5 |
| Duplicates can be found and safely reconciled | Unique normalised email, a `duplicate_candidate` review queue, a reversible `merge_log` and `pending_update` | §6 |
| International locations: country, state or region, city, postcode, timezone, currency | One `location` table with ISO country and subdivision, city, postcode, IANA timezone and ISO 4217 currency | §4.3 |
| Opportunities and individual model requirements | `ops.opportunity` and `ops.model_requirement` | §4.5 |
| Bookings, referrals and verified attendance | `ops.referral`, `ops.booking`, `ops.attendance_verification` | §4.5 |
| Cancellations, no-shows and replacements | Append-only `ops.booking_event` and `ops.replacement` | §4.5 |
| Fixed fees, commission and hybrid | `billing.pricing_agreement` plus `pricing_term` (a fixed amount and/or basis points, plus a trigger) | §4.6 |
| Invoices, refunds and payment reconciliation | `billing.invoice`, `invoice_line`, `payment`, `refund`, `reconciliation_entry` (Phase 3) | §4.6 |
| Actual model treatment fees | `ops.model_fee_report`. The fee is paid to the provider and only recorded by LOTACHI | §4.5 |
| Provider and consumer acquisition attribution | `core.acquisition_touch` from day one, and referral codes later | §4.4 |
| Brand campaigns and sponsored opportunities | `growth.campaign`, `campaign_provider`, `ops.opportunity.campaign_id` | §4.7 |
| Consumer preferences and geographic demand | `prefs.consumer_preference` and the aggregated demand views | §4.4, §4.8 |
| Provider and consumer retention | Derived from bookings and the pseudonymous `analytics.engagement_event` | §4.8 |
| Matching, preferences, clinical suitability and advertising kept apart | Four separate schemas, a consent gate and database roles that can't cross them | §5 |
| Withdrawal, deletion, retention and access restrictions from the start | Append-only consent, data-subject requests, retention rules and an audit log, all in Phase 1 | §7 |
| Formspree migration documented before import | Field mapping, duplicates, historical consent, incomplete records and rollback | §9 |
| Postgres authoritative, Formspree notification only | The API writes Postgres first, then sends a notification | §9.1 |

---

## 2. Data domains

```mermaid
flowchart LR
  subgraph IDENTITY["core: identity and registration"]
    P[person] --- R[person_role]
    P --- OM[organisation_member] --- O[organisation]
    O --- OL[organisation_location] --- L[location]
    P --- CP[consumer_profile]
  end
  subgraph MATCH["core: matching data"]
    CP --- CI[consumer_interest]
    CP --- CL[consumer_location]
  end
  subgraph PREFS["prefs: consumer preferences"]
    PR[consumer_preference]
  end
  subgraph OPS["ops: opportunities and bookings"]
    OP[opportunity] --- BK[booking]
  end
  subgraph CLIN["clinical: restricted"]
    EA[eligibility_answer]
  end
  subgraph AUD["audiences: advertising"]
    AS[audience_snapshot]
  end
  subgraph PRIV["privacy: consent, requests, audit"]
    CR[consent_record]
  end
  P --> PR
  BK --> EA
  PR -- "only via consent-gated view\n(sponsored_offers granted)" --> AS
  CR -. gates .-> AS
  EA -. "no path, ever" .-x AS
```

**Rules:**
- Matching data (`core`) is used to suggest opportunities.
- Preferences (`prefs`) are optional things a Chi Chi tells us.
- Clinical eligibility (`clinical`) belongs to one application and is visible only to the matching
  service and the provider concerned.
- Advertising (`audiences`) can read **only** a view of `prefs` plus coarse location. That view
  filters to people with a current `sponsored_offers` consent.
- No database role that can read `clinical` can write `audiences`, and the reverse.

---

## 3. Entity relationship diagrams

### 3a. Phase 1 (now)

Shown as two diagrams so each stays readable. Column lists show only the key columns; the full
definitions are in [`data-architecture/phase1-schema.sql`](data-architecture/phase1-schema.sql).

**3a-i. People, organisations and places**

```mermaid
erDiagram
  PERSON ||--o{ PERSON_EMAIL : "has"
  PERSON ||--o{ PERSON_PHONE : "has"
  PERSON ||--o{ PERSON_ROLE : "holds"
  PERSON ||--o| CONSUMER_PROFILE : "if Chi Chi"
  CONSUMER_PROFILE ||--o{ CONSUMER_INTEREST : "interested in"
  CONSUMER_PROFILE ||--o{ CONSUMER_LOCATION : "home / preferred"
  CONSUMER_LOCATION }o--|| LOCATION : "at"
  PERSON ||--o{ CONSUMER_PREFERENCE : "optional, empty in Phase 1"
  PERSON ||--o{ ORGANISATION_MEMBER : "represents"
  ORGANISATION ||--o{ ORGANISATION_MEMBER : "has contacts"
  ORGANISATION ||--o{ ORGANISATION_LOCATION : "operates at"
  ORGANISATION_LOCATION }o--|| LOCATION : "at"
  ORGANISATION ||--o| PROVIDER_PROFILE : "if provider"
  ORGANISATION ||--o{ PROVIDER_PRICING_RESEARCH : "answered"
  ORGANISATION ||--o| BRAND_PROFILE : "if brand"
  ORGANISATION ||--o{ BRAND_MARKET : "serves"

  PERSON {
    uuid id PK
    text first_name
    char country_code
    text timezone
    uuid merged_into_id FK
    timestamptz deleted_at
  }
  PERSON_EMAIL {
    citext email UK
    bool is_primary
  }
  PERSON_ROLE {
    text role "chi_chi, provider_contact, brand_contact, subscriber, staff"
    text status
  }
  ORGANISATION {
    uuid id PK
    text org_type
    text legal_form "individual allowed"
    text trading_name
    text company_number "optional"
    text programme
    char default_currency
  }
  ORGANISATION_MEMBER {
    text member_role
    text decision_authority
    bool is_primary_contact
    text status "pending_confirmation, active, removed"
  }
  LOCATION {
    char country_code
    text subdivision_code
    text city
    text postcode
    text timezone
    char currency_code
  }
```

**3a-ii. Intake, consent and reconciliation**

```mermaid
erDiagram
  PERSON ||--o{ REGISTRATION : "submitted"
  ORGANISATION ||--o{ REGISTRATION : "about"
  REGISTRATION ||--o{ ACQUISITION_TOUCH : "arrived via"
  IMPORT_BATCH ||--o{ REGISTRATION : "imported"
  IMPORT_BATCH ||--o{ IMPORT_REJECT : "rejected"
  PERSON ||--o{ CONSENT_RECORD : "gave / withdrew"
  CONSENT_WORDING ||--o{ CONSENT_RECORD : "exact text shown"
  PERSON ||--o{ PENDING_UPDATE : "unverified answers"
  PERSON ||--o{ DATA_SUBJECT_REQUEST : "asked"
  PERSON ||--o{ CONTACT_ENQUIRY : "sent"
  DUPLICATE_CANDIDATE }o--|| PERSON : "flags"
  MERGE_LOG }o--|| PERSON : "survivor"

  REGISTRATION {
    text journey
    text form_version
    text source "web or import"
    uuid import_batch_id FK
  }
  CONSENT_RECORD {
    text purpose
    bool granted
    uuid wording_id FK
    text method
    timestamptz captured_at
  }
  DUPLICATE_CANDIDATE {
    text entity_type
    text_array signals
    text status "open, merged, distinct"
  }
```

### 3b. Phase 2 (pilot) and Phase 3 (after validation): operations and commerce

```mermaid
erDiagram
  ORGANISATION ||--o{ OPPORTUNITY : "offers"
  OPPORTUNITY }o--|| LOCATION : "at"
  OPPORTUNITY ||--o{ MODEL_REQUIREMENT : "needs"
  MODEL_REQUIREMENT ||--o{ REFERRAL : "filled by"
  PERSON ||--o{ REFERRAL : "proposed"
  REFERRAL ||--o| BOOKING : "becomes"
  BOOKING ||--o{ BOOKING_EVENT : "history"
  BOOKING ||--o| ATTENDANCE_VERIFICATION : "verified"
  BOOKING ||--o| MODEL_FEE_REPORT : "actual fee"
  BOOKING ||--o{ REPLACEMENT : "replaced by"
  BOOKING ||--o{ MEDIA_CONSENT : "separate consent"
  BOOKING ||--o{ ELIGIBILITY_ANSWER : "clinical, restricted"
  ORGANISATION ||--o{ PRICING_AGREEMENT : "agreed"
  PRICING_AGREEMENT ||--o{ PRICING_TERM : "fixed / % / hybrid"
  BOOKING ||--o{ FEE_CHARGE : "triggers"
  PRICING_TERM ||--o{ FEE_CHARGE : "calculated by"
  FEE_CHARGE }o--o| INVOICE_LINE : "billed on"
  INVOICE ||--o{ INVOICE_LINE : "contains"
  ORGANISATION ||--o{ INVOICE : "billed"
  INVOICE ||--o{ RECONCILIATION_ENTRY : "matched"
  PAYMENT ||--o{ RECONCILIATION_ENTRY : "matched"
  PAYMENT ||--o{ REFUND : "refunded"
  ORGANISATION ||--o{ CAMPAIGN : "brand runs"
  CAMPAIGN ||--o{ CAMPAIGN_PROVIDER : "with providers"
  CAMPAIGN ||--o{ OPPORTUNITY : "sponsors"
  CAMPAIGN ||--o{ AUDIENCE_DEFINITION : "targets (consented only)"
  AUDIENCE_DEFINITION ||--o{ AUDIENCE_SNAPSHOT : "generated"
  PERSON ||--o| AUTH_ACCOUNT : "only on sign-in"

  OPPORTUNITY {
    text purpose
    text performer_display
    text performer_status "student|newly_qualified|qualified|independent"
    bool supervision_applies
    text supervisor_role
    bigint total_price_minor
    char currency_code
    text urgency "standard|urgent"
    bool specialist
    uuid campaign_id FK "sponsored"
  }
  BOOKING {
    text status
    text booked_via "lotachi|provider_system"
    text external_booking_ref
  }
  BOOKING_EVENT {
    text event "confirmed|cancelled_by_model|cancelled_by_provider|no_show|attended|disputed"
    timestamptz at
  }
  PRICING_TERM {
    text applies_to "standard|urgent|specialist|category"
    bigint fixed_fee_minor "nullable"
    int commission_bps "nullable"
    text trigger "attendance_verified|booking_confirmed"
  }
  FEE_CHARGE {
    bigint basis_amount_minor
    bigint amount_minor
    char currency_code
    text status
  }
```

---

## 4. Schema

Full Phase 1 DDL: `docs/data-architecture/phase1-schema.sql`. It's a proposal, not run in any LOTACHI environment. It was checked against a throwaway in-memory Postgres (PGlite): it applies cleanly, and a smoke test confirmed case-insensitive email uniqueness, many-to-many organisation membership, latest-consent-wins with withdrawal, and the price-range check.
Later tables are specified below with their key columns, and get their own DDL when their phase is
approved.

**Conventions:**
- Primary keys are `uuid`.
- Every table has `created_at` and `updated_at`.
- Enumerations are `text` with `CHECK` constraints, so they can be extended without type migrations.
- Money is `bigint` minor units plus `char(3)` ISO 4217. There are no floats.
- Rates are basis points (`int`).
- Timestamps are `timestamptz`. Local times are shown using the location's IANA timezone.
- Countries are ISO 3166-1 alpha-2; subdivisions are ISO 3166-2.

### 4.1 Identity (`core`)

| Table | Phase | Purpose and key columns |
|---|---|---|
| `person` | 1 | One human. `first_name`, `full_name`, `country_code`, `timezone`, `locale`, `merged_into_id` (set when merged into another record), `deleted_at` |
| `person_email` | 1 | `email citext UNIQUE` (trimmed and lower-cased), `is_primary`, `verified_at`. Several per person, so duplicates can merge |
| `person_phone` | 1 | E.164 number, `is_primary`. Optional |
| `person_role` | 1 | (`person_id`, `role`) unique. Roles: `chi_chi`, `provider_contact`, `brand_contact`, `subscriber`, `staff`. Status: `registered`, `active`, `paused`, `ended`. A role records interest; **it isn't a login** |
| `auth_account` | 3 | Created only when a person signs in for the first time (magic link). `auth_subject`, `status`, `last_sign_in_at`. Until then the person is registered but not authenticated |
| `staff_member` | 2 | `person_id`, `staff_role` (`founder`, `ops`, `analyst`), `active`. Pilot: the founder only |

### 4.2 Organisations (`core`)

| Table | Phase | Purpose and key columns |
|---|---|---|
| `organisation` | 1 | **`org_type`:** training academy, college, salon, clinic, independent professional, educator, manufacturer, distributor, professional brand, other.<br>**`legal_form`:** `individual` (no incorporation needed), partnership, limited company, LLP, charity, public body, other, unknown.<br>**Other columns:** `trading_name`, `legal_name` (nullable), `company_number` (nullable), `website`, `website_domain` (normalised, for duplicate checks), `country_code`, `default_currency`, `tech_maturity` (A/B/C, internal), `status` (`interest`, `pilot_applicant`, `pilot_active`, `paused`, `ended`).<br>**`programme`:** `london_pilot`, `international_partner_interest` or `brand_discovery` |
| `organisation_member` | 1 | (`organisation_id`, `person_id`) unique, so one person can be in many organisations and one organisation can have many people.<br>**`member_role`:** owner, decision-maker, authorised contact, model coordinator, educator, admin.<br>**`decision_authority`:** can approve, shared, can recommend, someone else approves, unsure. This uses the existing form options.<br>**Other columns:** `is_primary_contact`, `status` (`pending_confirmation`, `active`, `removed`), `added_via` (`self_registered`, `named_by_colleague`, `staff`), `authorised_by_person_id`, `authorised_at` |
| `organisation_location` | 1 | `organisation_id`, `location_id`, `kind` (`treatment`, `training`, `event`, `office`), `is_primary` |
| `provider_profile` | 1 | 1:1 with an organisation.<br>**Categories and needs:** `categories[]`, `purposes[]`, `models_per_month`, `requirements_next_30_days`, `hardest_to_fill`.<br>**Difficulty:** `fill_difficulty`, `last_minute_frequency`, `urgent_value`.<br>**How they work now:** `current_sources[]`, `current_process`, `biggest_challenge`.<br>**Academy fields:** `training_days`, `trainees_per_session`, `next_training_dates`.<br>**Pilot and systems:** `pilot_interest`, `has_live_requirements`, `booking_system`, `uses_model_coordinator` |
| `provider_pricing_research` | 1 | **Research answers, never prices.** One row per answer set.<br>**Columns:** `research_version`, `charges_models`, `price_currency`, `price_from_minor`, `price_to_minor`, `fee_covers`, `fee_interest`, `fee_structure_preference`, `urgent_specialist_premium`.<br>**`legacy_fee_range`:** the old £ band, imported as text only |
| `brand_profile` | 1 | `categories[]`, `education_types[]`, `partnership_interests[]` (including the four partnership models), `current_arrangements`, `challenges`, `pilot_interest` |
| `brand_market` | 1 | `organisation_id`, `country_code` |

### 4.3 Locations (`core`)

`location` (Phase 1). One shared table for every place.

**Columns:**
- `country_code` (ISO 3166-1)
- `subdivision_code` (ISO 3166-2: a US state, Canadian province or UK nation/region), `region_name`
- `city`, `geoname_id`
- `postcode`
- `latitude`, `longitude`
- `timezone` (IANA, e.g. `Europe/London`, `America/New_York`)
- `currency_code` (ISO 4217, defaulted from the country and editable)
- `source` (`geonames`, `user_entered`, `import`)

**Privacy rule for consumer locations:**
- Postcode is stored as the outward or district part only, e.g. `E8`, or the first three digits of
  a US ZIP code.
- Latitude and longitude are the city centroid.
- An organisation's own business addresses may hold a full postcode.

`consumer_location` (Phase 1) links a Chi Chi to locations: `kind` is `home` or `preferred`.

### 4.4 Consumer profile, preferences, acquisition and intake

| Table | Schema | Phase | Purpose and key columns |
|---|---|---|---|
| `consumer_profile` | core | 1 | **Tier 1:** `age_18_declared_at`, `age_wording_id` (a self-declaration, not verification).<br>**Tier 2 matching:** `travel_radius`, `availability[]`, `shortest_notice`, `price_comfort`.<br>**`profile_stage`:** `joined`, `preferences_partial`, `preferences_complete`, `incomplete_import` |
| `consumer_interest` | core | 1 | `category`, `subcategory`. Used for matching. Treatment *interests* are not health data |
| `consumer_preference` | prefs | 1 (table only, no collection) | `kind`: beauty interest, product category, favourite brand, budget band, wishlist treatment. Also `value`, `source='self_declared'`, `deleted_at`. Filled in Phase 3 from the preference centre |
| `acquisition_touch` | core | 1 | `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `referrer_domain`, `landing_path`, `touch` (`first` or `last`). Linked to the registration and so to the person or organisation |
| `registration` | core | 1 | One row per form step received.<br>**Columns:** `journey` (`chi_chi`, `provider`, `brand`, `newsletter`, `contact`), `step`, `form_version`, `person_id`, `organisation_id`, `source` (`web` or `import`), `import_batch_id`, `external_ref` (the Formspree submission ID), `notified_at`.<br>**Holds no copy of the answers** |
| `contact_enquiry` | core | 1 | `name`, `email`, `reason`, `message`, `person_id` (if the email is known). Short retention |
| `pending_update` | core | 1 | Answers for an email already on file that arrived without a valid resume token. Held for review, never auto-applied. Short retention |
| `referral_code`, `referral_redemption` | growth | 3 | Invite and referral attribution |

### 4.5 Opportunities and bookings (`ops`, Phase 2)

| Table | Purpose and key columns |
|---|---|
| `opportunity` | **Decision G disclosure:**<br>- `performer_display` and `performer_status`<br>- `supervision_applies` and `supervisor_role`<br>- `purpose`, `requirements[]`<br>- `total_price_minor`, `currency_code`, `additional_charges`<br>- `comparable_price_minor`: nullable, provider-supplied genuine prices only<br>**Media:** `media_photos_taken`, `media_usage[]`, `media_face_identifiable`, `media_separate_consent`.<br>**Logistics:** `aftercare_provided`, `cancellation_policy`, `starts_at`, `ends_at`, `timezone`, `capacity`.<br>**Type:** `urgency`, `specialist`, `visibility` (`concierge` or `listed`), `campaign_id` (sponsored), `status` |
| `model_requirement` | One opportunity can need different models. `label`, `criteria jsonb` (non-clinical only, e.g. hair length), `count_needed`, `count_filled` |
| `referral` | LOTACHI proposes a Chi Chi for a requirement. Status: `proposed`, `model_accepted`, `model_declined`, `provider_accepted`, `provider_declined`, `expired` |
| `booking` | `referral_id`, `person_id`, `opportunity_id`, `status`, `booked_via` (`lotachi`, or `provider_system` for Connect), `external_booking_ref` |
| `booking_event` | Append-only history: confirmed, rescheduled, cancelled by model, cancelled by provider, no-show, attended, disputed. Each event has a `reason` and `recorded_by` |
| `attendance_verification` | `verified_by_member_id`, `method` (provider confirmation or check-in code), `verified_at`, `disputed`. This is "verified attendance" |
| `replacement` | Links the original and replacement bookings, with `reason` and `urgency` |
| `model_fee_report` | The **actual** model treatment fee (`amount_minor`, `currency`), which the Chi Chi pays to the provider, plus `reported_by` and `reported_at`. LOTACHI records it but never holds the money |
| `privacy.media_consent` | Per booking and purpose. Always separate from treatment consent |
| `clinical.eligibility_answer` | Per booking or application, and only when that opportunity needs it. Encrypted, short retention, restricted role. **Needs an Article 9 condition and a DPIA before the table exists** |

### 4.6 Fees, invoices and payments (`billing`)

| Table | Phase | Purpose and key columns |
|---|---|---|
| `pricing_agreement` | 2 | One per signed pilot or later agreement. `model` (`fixed`, `commission`, `hybrid`), `agreement_ref` (a reference to the signed document, not the document itself), `currency_code`, `effective_from`, `effective_to`, `status` |
| `pricing_term` | 2 | Rules within an agreement.<br>**Scope:** `applies_to` (standard, urgent, specialist or a category).<br>**Amounts:** `fixed_fee_minor`, `commission_bps`, `minimum_fee_minor`, `cap_minor`. A hybrid uses both a fixed fee and a commission.<br>**`trigger`:** `attendance_verified` or `booking_confirmed`. This is what makes a fee performance-based |
| `fee_charge` | 2 | Calculated per booking: `basis_amount_minor` (the model fee, for commission), `amount_minor`, `status` (`pending`, `invoiced`, `waived`, `credited`). In the pilot, invoices are made outside the system from these rows |
| `invoice`, `invoice_line` | 3 | Provider invoices, including `external_ref` in the accounting or payments tool |
| `payment`, `refund` | 3 | `processor`, `processor_ref`, `amount_minor`, `currency_code` |
| `reconciliation_entry` | 3 | Matches payments to invoices (`method`: automatic or manual) |

**Agreement figures are entered only in the production database. They never go in this repo or in
seed data.**

### 4.7 Brands and Audiences (Phase 3)

| Table | Schema | Purpose |
|---|---|---|
| `campaign` | growth | Brand campaign. `kind`: direct recruitment, preferred supplier, sponsored education, network distribution. Plus `markets[]`, `status`, dates |
| `campaign_provider` | growth | Providers taking part in a campaign |
| `audience_definition` | audiences | Criteria over the consent-gated preferences view only, with `min_cohort_size` (set on legal advice) |
| `audience_snapshot`, `audience_member` | audiences | A frozen cohort. Members are a pseudonymous `person_key`, not an email |
| `audience_delivery` | audiences | What was sent, when and through which channel. A separate send service maps keys to emails only while consent is current |
| `aggregate_report` | audiences | What partners receive: counts only, above the minimum cohort size |

### 4.8 Demand and retention

**Views:**
- `core.v_demand_by_area`: sign-ups and interests by country, region, city and category. Counts only.
- `core.v_provider_demand`: provider interest by area and category.

**Retention:**
- Bookings give provider and consumer retention from Phase 2.
- `analytics.engagement_event` (Phase 3) is pseudonymous: `person_key`, `event`, `at`. There's no
  email, so it can't be joined to clinical data.

---

## 5. How registration works (Phase 1)

1. **Enough is saved first.** The required fields for each journey are saved in one transaction,
   before any optional step:
   - **Chi Chi:** email, first name, town or city, country, the 18+ declaration and privacy
     acknowledgement.
   - **Provider:** name, organisation or trading name (an independent can use their own name), email,
     and one location.
   - **Brand:** name, organisation, email, and one market.
2. **The API returns a resume token.**
   - It's short-lived, signed and HTTP-only.
   - The optional steps (matching preferences, the provider's pricing research, more locations) update
     the **same** records one answer at a time.
   - **This isn't sign-in.** The person stays registered but unauthenticated.
3. **Duplicate emails always get the same success message.**
   - With a valid token, answers apply.
   - Without one, they go to `pending_update` for review, and nothing is overwritten or revealed.
4. **Multiple roles.**
   - A Chi Chi who registers as a provider keeps one `person` and gains `provider_contact`.
   - The provider details go on the organisation.
5. **A colleague named on a form** (the "additional contact" field) is created as a person with an
   `organisation_member` row in `pending_confirmation`.
   - They get no consent records and no marketing.
   - They're contacted only about that enquiry, and the basis is checked with the solicitor.
6. **Formspree** receives a server-side notification after the database write. It's never the record.

---

## 6. Duplicates and reconciliation

**Prevented outright:** the same normalised email can't create two people (a unique constraint).

**Flagged for review, never auto-merged:**

| Entity | Signals that raise a `duplicate_candidate` |
|---|---|
| Person | Same phone number; the same full name in the same city; an email that differs only in plus-addressing or dots (for example `name+tag@`) |
| Organisation | Same `website_domain`; same `company_number`; a near-identical trading name in the same city; the same primary contact |

**Merging** (in Phase 1, the founder does this through a saved procedure):
- The founder chooses the record that survives.
- Child rows move across: emails, roles, memberships, locations, registrations and consent records.
- The merged record keeps `merged_into_id`, so links still resolve. `merge_log` stores what moved, so
  a merge can be reversed.
- **Profile fields:** the newest non-empty value wins. Each value it replaces is kept in
  `merge_log`.
- **Consent never increases through a merge:**
  - Every consent record from both people is kept, with its original time.
  - For each purpose, the effective state is the most recent explicit record.
  - If two records have the same timestamp, the more restrictive one wins.
- **Organisations** can have many members, so merging two organisations keeps all their contacts.

---

## 7. Privacy, consent and access control

### 7.1 Consent purposes

| Purpose | Phase | Default | Notes |
|---|---|---|---|
| `privacy_ack` | 1 | Required acknowledgement | A notice, not consent |
| `age_18_declaration` | 1 | Required self-declaration | Never called "verification" |
| `service_contact` | 1 | Part of registering | Contact about the registration or pilot. Basis per solicitor |
| `marketing_email` | 1 | **Unticked** | Newsletter and updates (UK GDPR and PECR consent) |
| `research_contact` | 1 | Unticked | Invitations to interviews and surveys |
| `sponsored_offers` | 3 | Unticked, on a separate screen | The **only** route into Audiences |
| `media` | 2 | Per booking | Separate from treatment consent |
| `clinical_eligibility` | 2 or 3 | Per application, only if needed | Article 9 condition |

**`consent_record` is append-only.**
- Each row stores the purpose, `granted`, the exact wording version, the method (checkbox,
  unsubscribe link, email request, staff-recorded or `legacy_import`), the source registration and the
  time.
- Withdrawing consent adds a row.
- A view, `privacy.v_consent_current`, gives the effective state per purpose.

### 7.2 Withdrawal, deletion, retention and access requests (all Phase 1)

- **Withdrawal** takes effect immediately in `v_consent_current`.
- **Withdrawing `sponsored_offers`** also purges that person from future audience snapshots and
  deletes their `prefs` rows used for advertising.
- **`data_subject_request`** records access, erasure, rectification, restriction, objection and
  portability requests: `received_at`, `due_at`, `status`.
- **Erasure:**
  - Personal fields are deleted, or nulled with a tombstone.
  - Matching, preference and clinical rows are deleted.
  - Financial records (Phase 2 and 3) are pseudonymised and kept only for the statutory period the
    solicitor confirms.
- **`retention_rule`:** one row per data category with its period and trigger (last activity, consent
  withdrawn, booking completed). A scheduled job purges what's due.
  - **The periods are set by the solicitor.** None are assumed here.
- **`audit_log`:** every read of `clinical` and `audiences`, every merge, every export and every
  staff change is logged.

### 7.3 Access-control model

Separate Postgres roles, least privilege. The website never connects as an owner.

| Database role | Used by | core | prefs | ops | billing | clinical | audiences | privacy |
|---|---|---|---|---|---|---|---|---|
| `web_intake` | Public API routes | **Functions only**¹ | — | — | — | — | — | Functions only |
| `ops_admin` | The founder (console and saved queries; later an admin UI) | Read/write | Read | Read/write | Read/write | — | — | Read/write |
| `matching_service` | Phase 2 matching | Read matching fields | — | Read/write | — | Read, per assigned booking² | — | Read consent |
| `finance` | Phase 3 | Read organisations | — | Read bookings | Read/write | — | — | — |
| `audiences_service` | Phase 3 | — | **Consent-gated view only** | — | — | **Never** | Read/write | Read consent |
| `analytics_reader` | Reporting | Aggregated views | — | Aggregated views | Aggregated views | — | Aggregated views | — |
| `migrator` | Schema migrations only | DDL | DDL | DDL | DDL | DDL | DDL | DDL |

¹ `web_intake` can only call `SECURITY DEFINER` functions such as `register_chi_chi()`,
`register_provider()`, `register_brand()`, `update_registration_step(token, …)`, `subscribe()` and
`withdraw_consent()`. It can't `SELECT` any table, so a compromised route can't read other people's
data.

² Clinical reads go through a function that checks the booking assignment and writes `audit_log`.

**Later, for the provider portal (Phase 3):** row-level security, so organisation members see only
their own organisation's opportunities, bookings and invoices, and Chi Chis see only their own
records.

**People:**
- Pilot: only the founder has console access, with multi-factor authentication on the database
  provider account.
- No shared logins.
- Staff roles are recorded in `staff_member`.

---

## 8. Environment separation

| Environment | Database | Data | Flag `REGISTRATION_BACKEND` | Notifications |
|---|---|---|---|---|
| Local | Docker Postgres or a personal dev branch | Synthetic seed only | `postgres` | Off (logged) |
| Preview (Vercel previews) | Its own database or branch, separate credentials | Synthetic data and the founder's own test entries. Wiped on request | `postgres` | Test Formspree form, or off |
| Production | Its own project, UK or EU region, point-in-time recovery backups | Real data | `formspree` until the founder approves the switch | Live Formspree notification |

**Rules:**
- **Production data is never copied** to preview or local.
- The dry run of the historical import uses a temporary production-grade database in the same region,
  deleted afterwards (§9.4).
- **One set of SQL migration files** for all environments.
  - Preview is migrated by command.
  - Production migrations run only with the founder's approval.
- **Env var names** (values live in Vercel, never in the repo):
  - `DATABASE_URL` (pooled), `DATABASE_URL_UNPOOLED` (migrations)
  - `REGISTRATION_BACKEND`
  - `RESUME_TOKEN_SECRET`
  - server-side `FORMSPREE_*` IDs
- **Database roles** have separate credentials per environment.
- **Rollback:** setting `REGISTRATION_BACKEND=formspree` returns the forms to direct Formspree posting
  in one deploy, and the database keeps what it already has.

---

## 9. Formspree migration plan (no import until the founder approves)

### 9.1 After the switch

- PostgreSQL is the **only** authoritative record.
- The API writes the database first, then sends Formspree a **notification**: a short summary with the
  journey, name, organisation and a reference.
- Formspree's own storage isn't used as a record. Its retention should be set as low as its plan
  allows (to check in Formspree settings).

### 9.2 Field mapping

**Chi Chi form** (`user_type: model`):

| Formspree field | Becomes |
|---|---|
| `first_name`, `email`, `mobile` | `person`, `person_email`, `person_phone` |
| `country_code`, `region`, `city`, `city_geoname_id`, `latitude`, `longitude` | `location` + `consumer_location(kind = home)`. Coordinates are reduced to the city centroid |
| `postcode` | Only the outward or district part is kept. The rest is discarded at import |
| `preferred_locations[]` | `location` + `consumer_location(kind = preferred)` |
| `categories`, `categories_other` | `consumer_interest` |
| `travel_distance`, `availability`, `minimum_notice`, `price_interest` | `consumer_profile` matching fields |
| `heard_about_us`, `utm_*` | `acquisition_touch` |
| `age_confirmed` | `consumer_profile.age_18_declared_at`, set to the submission time, with the legacy wording |
| `privacy_acknowledged` | `consent_record(privacy_ack, legacy_import)` |
| `consent` (the old combined box, "relevant model opportunities and updates") | See §9.3 |

**Provider form** (`user_type: provider`):

| Formspree field | Becomes |
|---|---|
| `name`, `email`, `phone` | `person` (`full_name`), `person_email`, `person_phone`, plus role `provider_contact` |
| `organisation`, `website` | `organisation` (`trading_name`, `website`, `website_domain`) |
| `provider_type` | `org_type`. "Independent…" becomes `independent_professional` with `legal_form = individual`. Anything else gets `legal_form = unknown` |
| `role`, `decision_authority` | `organisation_member` (`member_role`, `decision_authority`, `is_primary_contact`) |
| `additional_contact_*` | A second `person` + `organisation_member(pending_confirmation)`, with no consent records |
| `locations[]` | `location` + `organisation_location`. The first one sets `programme`: London area gives `london_pilot`, anywhere else `international_partner_interest` |
| Needs and operations fields | `provider_profile` |
| `successful_fill_fee_interest`, `successful_fill_fee_range` | `provider_pricing_research` (`fee_interest`, and `legacy_fee_range` as text). There is no currency unless the provider is in the UK |
| `charges_models` … `urgent_specialist_premium` (form version 2026-12-17) | `provider_pricing_research` |
| `pilot_interest`, `has_appointments_to_fill` | `provider_profile` |

**Brand form** (`user_type: brand`):

| Formspree field | Becomes |
|---|---|
| Person and organisation fields | As for providers, plus role `brand_contact` |
| `countries_served[]` | `brand_market` |
| `training_locations[]` | `organisation_location(kind = training)` |
| The rest | `brand_profile` |

**Newsletter** (contact form ID with a `source`):
- Becomes `person` + role `subscriber` + `consent_record(marketing_email, legacy_import)`. See §9.3.

**Contact form:**
- Becomes `contact_enquiry`, linked to the person if the email is already known.
- No role and no consent are created.

### 9.3 Historical consent (no new permissions)

- Every imported consent keeps its **original timestamp** and uses `method = legacy_import`.
- It points to a `consent_wording` row holding the **exact text shown at the time**, from git
  history.
- **The old combined box** ("relevant model opportunities and updates") is stored as its own purpose,
  `legacy_opportunities_and_updates`.
  - It is **not** converted into `marketing_email`, `research_contact` or `sponsored_offers`.
  - It permits contact within its original wording only.
  - Whether it counts as marketing consent is a solicitor question.
  - A re-permission email can ask people to choose the new options.
- **Newsletter sign-ups** had no checkbox; subscribing was the action. They're stored as
  `marketing_email` granted, with `method = legacy_subscribe_action` and the placement's wording,
  flagged for the solicitor to confirm.
- **Provider and brand enquiries** become `service_contact` only, for that enquiry ("By submitting,
  you agree to LOTACHI contacting you about this enquiry"). There's no marketing.
- **Nobody** gets `sponsored_offers`, `research_contact` or `clinical_eligibility` from an import.

### 9.4 Duplicates, incomplete records and rejects

- **The same email in several submissions** becomes one person.
  - Roles are combined.
  - Profile fields: the newest non-empty value wins, and every replaced value is logged.
  - All consent records are kept (§6).
- **Possible duplicates** under other signals (phone, name and city, organisation domain) go into
  `duplicate_candidate` for the founder to review. They're never auto-merged.
- **Incomplete records:** the import needs only a valid email and the journey.
  - Missing fields stay null, and the profile is marked `incomplete_import`.
  - These people can be invited to complete their profile later, with no assumptions filled in.
- **Rejected rows** go to `import_reject` with a reason, for review:
  - invalid emails
  - honeypot or spam submissions
  - the founder's own test entries (the founder lists or confirms them)
- **Sign-up counter:** recalculated from imported Chi Chi records and compared with the current Blob
  count. Any difference is reported, not silently overwritten.

### 9.5 Running and rolling back the import

1. **Export.** The founder exports each Formspree form as CSV. The files never go in the repo.
2. **Dry run.**
   - The import goes into a temporary production-grade database in the same region.
   - It produces counts per table, duplicates found, rejects, consent mappings and the counter
     difference.
   - That database is then deleted.
3. **Approve.** The founder reviews the dry-run report and approves.
4. **Import.**
   - Take a point-in-time backup marker.
   - Run each form as its own transaction. Every row carries `import_batch_id`.
5. **Roll back if needed.**
   - Before live writes depend on the imported rows: delete by `import_batch_id` (cascading).
   - After that: restore from the point-in-time backup, then replay live registrations from the
     `registration` log.
6. **Keep Formspree as an archive** until the founder is satisfied. Then the founder decides whether
   to delete it there.

---

## 10. Phased implementation plan

Each phase needs the founder's approval. Each phase is built and tested on the preview first.

### Phase 1: now (the minimum backend for early access)

**Tables:**
- `core`:
  - `person`, `person_email`, `person_phone`, `person_role`
  - `location`, `consumer_profile`, `consumer_location`, `consumer_interest`
  - `organisation`, `organisation_member`, `organisation_location`
  - `provider_profile`, `provider_pricing_research`, `brand_profile`, `brand_market`
  - `registration`, `acquisition_touch`, `contact_enquiry`, `pending_update`
  - `duplicate_candidate`, `merge_log`, `import_batch`, `import_reject`
- `privacy`: `consent_wording`, `consent_record`, `data_subject_request`, `retention_rule`,
  `audit_log`
- `prefs.consumer_preference`: the table exists, but nothing collects into it yet.
- The `ops`, `billing`, `clinical`, `audiences` and `growth` schemas and roles are created **empty**,
  so the permission boundaries exist from day one.

**Features:**
- Registration API for Chi Chis, providers, brands, the newsletter and contact.
- Progressive steps with resume tokens, using the Request B screens (`HANDOVER.md` §5).
- Duplicate-safe responses.
- Versioned consent.
- Formspree notifications.
- The sign-up counter read from the database.
- Founder exports and data-subject-request procedures as saved SQL. There's no admin UI.
- The feature flag.

**Then, separately approved:** the historical import (§9).

**Before production:**
- solicitor review of the privacy notice (new processor, purposes and retention)
- ICO registration
- the database host's data processing agreement (DPA)

### Phase 2: during the concierge pilot

**Tables:**
- `ops`: `opportunity`, `model_requirement`, `referral`, `booking`, `booking_event`,
  `attendance_verification`, `replacement`, `model_fee_report`
- `privacy.media_consent`
- `billing`: `pricing_agreement`, `pricing_term`, `fee_charge`
- `core.staff_member`
- the demand views

**Features:**
- A simple founder-only admin to log opportunities, referrals, bookings, attendance, cancellations,
  no-shows and replacements.
- Fee calculation per booking. Invoices are still issued outside the system.

**Clinical:** in the pilot, providers handle eligibility themselves, and LOTACHI records only the
outcome (eligible or not) on the booking. `clinical.eligibility_answer` is added only if a pilot
opportunity truly needs LOTACHI to hold answers, and only after an Article 9 condition and a DPIA.

### Phase 3: after commercial validation

**Tables and features:**
- `auth_account` and magic-link sign-in.
- A provider portal with row-level security.
- A consumer preference centre: edit, withdraw, delete, and Tier 3 preferences.
- `growth`: campaigns, campaign providers, sponsored opportunities and referral codes.
- `audiences`: definitions, snapshots, delivery and aggregated reports, after solicitor review, a DPIA
  and validated advertiser demand.
- `billing`: invoices, payments, refunds and reconciliation through a payment processor.
- `analytics.engagement_event` and retention reporting.
- Connect integrations: booking-system handoffs and webhooks.

**Not before** commercial validation, and not without the founder's approval.

---

## 11. Decisions needed before Phase 1 is built

1. Approve the diagrams, the Phase 1 schema, the access model, the environments and the phase split.
2. The database provider and region (for example Neon or Supabase, in the UK or EU).
3. The solicitor:
   - consent purposes and wording
   - lawful bases
   - retention periods
   - how the legacy combined consent should be treated
   - the newsletter legacy consent
   - the "named colleague" contacts
4. Whether marketing email needs double opt-in from the start.
5. Whether Formspree notifications should carry full answers or only a summary (fewer copies of
   personal data is safer).
