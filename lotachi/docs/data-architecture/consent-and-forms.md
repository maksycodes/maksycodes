# Consent and form fields (version 2026-12-19b)

Source of truth for the version string: `src/lib/consentVersion.ts` (`CONSENT_VERSION`).

The founder's audit (19 Dec 2026, item 9) asked for the consent wording to be split, and for
location to be stored as separate parts. This records what each form now sends to Formspree and
how older submissions map. **Nothing in production storage has been changed.** The wording below
is a proposal pending solicitor review (see `docs/legal-data-governance-audit-2026-12.md`).

## 1. The consent split

| Element | Required? | Default | Field sent | Proposed lawful basis (to confirm) |
|---|---|---|---|---|
| Privacy acknowledgement ("I've read the Privacy Policy…") | Yes | Unticked | `privacy_acknowledged: true` | Not consent: a record that the notice was given |
| Essential communications notice (text, no box) | n/a | Shown | `service_emails_notice_shown: true` | Legitimate interests: replying about the person's own registration or enquiry |
| Optional news and updates | No | **Unticked** | `marketing_opt_in: true/false` | Consent (PECR for email marketing) |
| 18+ confirmation (model form only) | Yes | Unticked | `age_confirmed: true` | Self-declaration, not verification |
| Pricing research (provider form only) | No | Unticked | `pricing_research_interest` | Consent to be invited to research |
| Version of all the above | n/a | n/a | `consent_version: "2026-12-19b"` | n/a |

**Deliberately not added:** any wording about future sponsored experiences, advertising or
"LOTACHI Audiences". The founder's brief said not to collect consent for those yet. They need
separate, specific, opt-in wording reviewed by a solicitor before they exist.

### Version history

| Version | Change |
|---|---|
| `2026-12-19` | Consent split into the elements above (preview only; never on production). |
| `2026-12-19b` | Model form: the optional box now reads "Also send me occasional updates on the LOTACHI marketplace, and tell me when LOTACHI expands to my area (optional)." One unticked box covers both kinds of update; splitting them is a founder/solicitor choice. Other forms unchanged. |

## 2. Legacy mapping

Before 19 Dec 2026 the model and provider forms had one required box (`consent: true`) that
combined privacy, contact and updates. On import:

| Legacy field | Maps to | Notes |
|---|---|---|
| `consent: true` | `privacy_acknowledged: true`, `consent_version: "legacy-single-box"` | **Not** `marketing_opt_in`. A required box isn't freely given consent, so legacy rows get no marketing permission (`data-architecture-proposal.md` §9.3: no new permissions) |
| `provider_type` (free-text label) | `provider_type` id via the table in §3 | Unknown labels go to `other` |
| `categories` | `category_ids` | See `treatment-taxonomy.md` §4 |
| `location` / postcode only | `city`, `region`, `country_code` where derivable | Otherwise leave city blank and keep the raw text |

## 3. Provider types (ids are stable)

| id | Label (UK) | Label (US) | Kind |
|---|---|---|---|
| `independent_hair` | Independent hairdresser or barber | Independent hairstylist or barber | individual |
| `independent_beauty` | Self-employed beauty professional | Independent beauty professional | individual |
| `aesthetics_practitioner` | Aesthetics practitioner | Aesthetics practitioner | individual |
| `salon_clinic` | Salon, clinic or spa | Salon, clinic or med spa | organisation |
| `academy` | Academy, college or training school | Cosmetology or esthetics school, or academy | training |
| `educator` | Educator or trainer | Educator or trainer | training individual |
| `other` | Something else | Something else | organisation |

Conditional questions: individuals don't see the colleague-contact and decision-maker block, and
the organisation field becomes an optional trading name. Only `academy` and `educator` see the
training days, trainees per session and next training dates questions.

## 4. Location fields

All three registration forms send location as separate parts:

- `country_code`, `country_name`
- `city`, `city_geoname_id` (blank for manual entry)
- `region` (full name, e.g. "Georgia", "England"; from GeoNames or typed by the person)
- `latitude`, `longitude` (GeoNames only)
- `location_data_source`: `geonames` or `user_entered`
- `city_selection_method`: `suggested` or `manual`

Manual fallback: "My city or town isn't listed" switches to free text plus an optional
"State, county or region" input. The old "AtlantaGA, United States" display bug was in the
suggestion list only (two spans, no separator); it now reads "Atlanta, Georgia, United States".

## 5. Form → destination

| Form | Route(s) | Formspree form | Other destinations |
|---|---|---|---|
| Model early access | `/models` | model form id (`siteConfig.formspree`) | `POST /api/signup-count` increments a Vercel Blob counter (no personal data) |
| Provider (pilot, international, US) | `/providers`, `/providers/international`, `/us/providers` | provider form id; `programme` and `market` distinguish them | none |
| Brand | `/brands#brand-form` | brand form id | none |
| Contact | `/contact` | contact form id; `enquiry_category`, `priority` | none |
| Footer / closing "Get updates" (`EmailCaptureForm`) | site-wide | **the contact form id**, told apart by `source`; sends email, optional city and categories (with `category_ids`), `marketing_opt_in: true`, `consent_version` | none |

All submissions also carry UTM parameters (`getUtmParams`) and a honeypot (`_gotcha`).

**Testing note:** `.env.local` can hold a real Blob token. Local tests that submit the model form
must stub both `formspree.io` and `/api/signup-count`, or they may change the live counter.
