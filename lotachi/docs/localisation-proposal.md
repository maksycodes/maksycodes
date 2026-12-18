# Regional localisation: proposal

Status: **proposal, awaiting founder review** (D-29, brief item 7). Nothing here is live except what the
"Already in place" section lists. Don't add region routes, hreflang or geo-redirects until it is approved.

## Principle

One global website, one brand, one palette. Regions get **landing pages and vocabulary**, not separate
sites. LOTACHI's honest status stays the same everywhere: early access is open worldwide, the
Founding Provider Pilot runs in and around London only, and nothing is operating anywhere else.

## Already in place (this branch)

- Canonical CTAs in `src/content/global.ts` (`ctas`), so every page uses the same four journeys:
  | Journey | Label | Route |
  |---|---|---|
  | Consumer registration | Join Early Access | `/models` |
  | London pilot application | Become a Founding Provider | `/providers` (`programme: london_pilot`) |
  | International provider interest | Register international interest | `/providers/international` (`programme: international_partner_interest`) |
  | Brand partnership enquiry | Discuss a brand partnership | `/brands#brand-form` |
- `/providers/international`: same questions as the pilot form, no £0 figures, no pilot place, no
  pricing or dates. Submissions carry `programme` so they can be told apart in Formspree now and in
  the Phase 1 schema later (it maps to `core.organisation.programme`, which already allows these two values).
- `/us`: an existing US discovery page, restyled to the editorial system. Its CTAs now point to the
  canonical journeys, and "injectors" was removed (it implies a prescription-only treatment).

## Proposed structure

```
/                      global (UK English, en-GB), unchanged
/us                    US pre-launch landing page (en-US vocabulary)
/<region>              future regions, same template, only when there is a reason
/providers/international  shared international provider-interest form
```

- **Content by region.** Add `src/content/regions/<region>.ts` exporting a `RegionCopy` object
  (hero, audience panels, terminology map, status lines). `/us` and later regions render one shared
  `RegionLanding` component from that object, so a region is a content file, not new layout.
- **Terminology map.** A small `terms` lookup per region, used only on that region's landing page and
  in its metadata. The global pages stay in UK English.
- **Forms.** One model form and one provider form worldwide. Country, city and currency already come
  from the location fields and `src/lib/currency.ts`. US visitors see "ZIP code" where the form asks
  for a postcode only if it's added later; today the form asks for country and city, so no change is
  needed.
- **SEO.** When `/us` is approved as a real landing page, add `alternates.languages`
  (`en-GB` → `/`, `en-US` → `/us`, `x-default` → `/`) in `src/lib/seo.ts`, and add `/us` to
  `sitemap.ts` (it's missing today). Don't geo-redirect: let visitors choose, with a small
  "Visiting from the US?" link in the footer.
- **Legal.** Privacy, cookies and terms are UK placeholders pending a solicitor. A US page that
  collects US personal data needs the solicitor to confirm US state privacy wording (for example
  California) before any paid promotion in the US. US cosmetology and esthetics scope of practice is
  set state by state, so US copy must never describe what a provider is allowed to do.

## UK ↔ US terminology

| UK (global site) | US (`/us` only) |
|---|---|
| Beauty therapist | Esthetician |
| Academy, beauty school, college | Cosmetology school, esthetics program |
| Student clinic / training salon | Student salon, student clinic |
| Hairdresser | Hairstylist (barber is the same) |
| Aesthetics clinic | Med spa |
| Postcode | ZIP code |
| £ | $ (only if a price is ever validated; none is published today) |
| Treatment model | Model (same) |
| Qualified | Licensed |

## Draft US pre-launch landing page copy

For founder review. It says plainly that LOTACHI is not operating in the US.

- **Eyebrow:** United States · Pre-launch
- **Heading:** Model opportunities, coming to more cities.
- **Lead:** LOTACHI is piloting in London. We're talking to US cosmetology schools, estheticians,
  hairstylists and med spas to understand how they find models today. Nothing is live in the US yet,
  but you can register now.
- **Panel 1 (berry), Chi Chis:** "Beauty, within reach." Free and discounted hair, skin and beauty
  model opportunities, as providers near you join. *Join Early Access →* Note: Free to join. Nothing is
  live in the US yet.
- **Panel 2 (black cherry), providers:** "Your next model starts here." For cosmetology schools,
  esthetics programs, student salons, hairstylists, barbers and med spas who need models for training,
  state board exam practice, new services and portfolio work. *Register international interest →*
  Note: No US pilot places, pricing or launch dates yet.
- **Status strip:** Now: register interest from any state. Pilot: London only. Not yet: US
  operations, pricing or dates.
- **Footnote:** LOTACHI doesn't deliver treatments, prescribe or assess clinical suitability. Scope of
  practice is set by each state; providers are responsible for their own licensing.

Check before publishing: "state board exam practice" is a claim about how US schools use models.
Keep it only if discovery interviews confirm it.

## Decisions needed from the founder

1. Approve `/us` as the first region landing page, and the draft copy above (or edit it).
2. Approve hreflang and the footer "Visiting from the US?" link.
3. Confirm the solicitor will review US privacy wording before any US promotion.
4. Name the next region, if any. Nothing else is planned.
