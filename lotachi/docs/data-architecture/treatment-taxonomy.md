# Shared treatment taxonomy (version 2026-12-19)

Source of truth: `src/content/taxonomy.ts` (`TAXONOMY_VERSION = "2026-12-19"`).

The founder's audit (19 Dec 2026, item 4) asked for one category list shared by the homepage, the
For Models page, every registration form and the example opportunity cards. This document records
the list, the legacy mapping, and how stored data would migrate. **No production data has been
touched.** The site has no database; submissions go to Formspree, and an import needs the
founder's approval (`docs/data-architecture-proposal.md` §9).

## 1. The nine parent categories

| id | Label | Notes |
|---|---|---|
| `hair_barbering` | Hair and barbering | Cuts, colour, styling, braids, barbering |
| `skincare_facials` | Skincare and facials | Facials, peels, skin-device treatments |
| `makeup` | Makeup | Bridal, editorial, special effects |
| `nails` | Nails | Manicure, pedicure, gel, BIAB, nail art |
| `lashes_brows` | Lashes and brows | Lash extensions and lifts, brow shaping and lamination |
| `aesthetics` | Aesthetics | **No prescription-only medicines** named or implied in the subcategories |
| `permanent_makeup` | Permanent makeup | Brows, lips, liner (SPMU) |
| `massage_body` | Massage and body treatments | Relaxing and therapeutic treatments |
| `other_beauty_wellness` | Other beauty and wellness | The "Other" option in every form |

Each category has optional `subcategories` (display only for now; not collected by any form) and a
`typicalProviders` line used by the homepage explorer.

## 2. Where it's used

- Homepage category explorer (`CategoryExplorer.tsx`): nine tiles, then a link to
  `/models?interest=<id>#join-form`, which preselects the category on the model form.
- `/for-models` category tiles: same nine, same link.
- Model, provider and brand forms: `categoryOptions = categoryLabels`.
- Example opportunity cards (`home.ts` `exampleOpportunities`): `categoryId` replaces the old free-text
  `category`.

## 3. What forms now send

Every form that asks about categories sends both:

- `categories`: the labels the person ticked (unchanged field, kept for continuity in Formspree)
- `category_ids`: the stable ids from §1 (`categoryIdsFromLabels`)
- `taxonomy_version`: `"2026-12-19"`

Stored analysis should key on `category_ids`, never on labels, so a label can be reworded without
breaking history.

## 4. Legacy values (before 19 Dec 2026)

Submissions already in Formspree used older free-text labels. `legacyCategoryMap` in `taxonomy.ts`
maps each to one or more new ids:

| Legacy value | New id(s) |
|---|---|
| Hair | `hair_barbering` |
| Beauty | `skincare_facials`, `makeup`, `lashes_brows` |
| Skin / Skincare | `skincare_facials` |
| Makeup | `makeup` |
| Nails | `nails` |
| SPMU | `permanent_makeup`, `lashes_brows` |
| Lashes & brows | `lashes_brows` |
| Aesthetics | `aesthetics` |
| Massage | `massage_body` |
| Equipment / devices | `skincare_facials`, `aesthetics` |
| Other | `other_beauty_wellness` |

"Beauty" and "Equipment / devices" fan out to several ids. That widens what a person said they
wanted, so on import flag those rows `category_mapping = "broadened"` and don't use them for
targeted contact until the person confirms (see §5).

## 5. Migration plan (for approval, not run)

1. Export Formspree submissions (all forms) to a private location, never into this repo.
2. For each row: if `category_ids` exists, use it; otherwise map `categories` with
   `legacyCategoryMap`. Unknown labels go to `other_beauty_wellness` with the original text kept in
   `categories_other`.
3. Store the source taxonomy version: rows without `taxonomy_version` get `"legacy"`.
4. Mark fan-out mappings as `broadened` (above).
5. Dry run first, with counts per legacy label, then the founder approves the real import
   (`data-architecture-proposal.md` §9.5).
6. Rollback: the import batch id (`core.import_batch`) lets every imported interest row be deleted.

## 6. Changing the taxonomy later

- Never reuse or rename an id. Add new ids; retire old ones with a mapping entry.
- Bump `TAXONOMY_VERSION` whenever ids change (labels alone don't need a bump).
- Aesthetics subcategories must never name, imply or price a prescription-only medicine.

## 7. Adding future categories (19 Dec 2026)

The taxonomy is built to grow without a redesign:

- **Domains.** Every category has a `domain`: `beauty` (the seven beauty categories), `wellness`
  (massage and body, other beauty and wellness) or `allied_health` (reserved, unused). Forms,
  analytics and the database can filter by domain.
- **New parent categories** get a new permanent id, a `domain`, a `TAXONOMY_VERSION` bump and the
  founder's sign-off. Existing ids never change.
- **Gating.** A category that isn't approved for public use should be added with an explicit
  inactive flag (to be introduced with the first such category) and filtered out of
  `categoryLabels`, the homepage and listings. None exists yet.
- **Database.** `core.consumer_interest.category` and the provider/brand `categories` arrays store
  ids as text, so new ids need no schema change. When the backend is built, add a reference table,
  for example `ref.treatment_category (id text primary key, domain text, label text,
  governance text check (governance in ('standard','clinical')), active boolean, introduced_in text)`,
  and validate stored ids against it.
- **Clinical categories** (physiotherapy, podiatry, rehabilitation) are a proposal only:
  `docs/proposals/wellness-allied-health-expansion.md`. They would need their own consent and
  health-data handling before any category is activated.
