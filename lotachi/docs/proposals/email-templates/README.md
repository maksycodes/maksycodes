# LOTACHI email templates (proposal)

Proposals awaiting approval, not connected to any sender. Highlighted `[bracketed]` text must be replaced before sending.

## Merge tags

Handlebars syntax, rendered server-side from the LOTACHI database. `Hello{{#if first_name}} {{first_name}}{{/if}},` falls back to "Hello,".

- **Shared:** `campaign_key`, `preferences_url`, `unsubscribe_url`, `reason_line`, `registration_date`, `sent_date`.
- **Conditions:** `in_pilot_area`, `is_international`, `is_provider`, `is_brand`.
- **Content:** `market_name`, `match_summary`, `response_url`, plus template 05's listing fields (see its comments).

All lotachi.com links carry `utm_source=email&utm_medium=email&utm_campaign={{campaign_key}}`. Token links don't, so tokens never reach analytics. There's no tracking pixel.

## Footers

- **(a) Service (01, 06):** says why the email was sent and links to preferences. No marketing.
- **(b) Marketing (02–05, 07):** a purpose-specific reason, a purpose-level unsubscribe link, preferences, the operator line, a contact address and `[Postal address to be confirmed]`.

## Fonts and dark mode

- **Fonts:** headings use `'Bodoni Moda', Didot, 'Bodoni 72', Georgia, serif`. Body text uses `'Instrument Sans', Helvetica, Arial, sans-serif`. Outlook for Windows is forced to Georgia and Arial.
- **Dark mode:** clients that support `prefers-color-scheme`, plus Outlook.com, switch to black cherry. Text turns ivory, actions turn blush and the logo switches to the white version. Gmail may invert colours itself; every pairing stays legible either way.

## Accessibility

- `lang="en-GB"`, presentation-role tables, one `h1`.
- Underlined links, 48px buttons, a single column at 390px.
- Contrast is at least 4.5:1 in both themes.
- axe-core WCAG 2 A/AA: 0 violations.

## Copy needing the founder's approval

**New sentences:**

- 01: "If you didn't register with LOTACHI, email hello@lotachi.com and we'll remove your details."
- 04: "You asked us to tell you when LOTACHI expands to your area." and the share line.
- 05: "This matches what you told us."
- 05: "Whether a treatment is suitable for you is always the provider's decision, made with you at consultation."
- 05: "Telling us you're interested doesn't book a treatment or guarantee a place."
- 05: "Photo or video consent is asked separately."
- 06: "There are no setup or subscription fees during the pilot."
- The service-footer reason line.
- The "Amaka Ananti, Founder" sign-off.

**Reused verbatim from `src/content`:** the status band (re-check "not started yet" before each send), the footer status line, the success messages, the "What to expect" lines, the founder bio, the Model Care Standard line, the provider pilot facts, "Early stage: no partnerships yet." and the international-status lines.
