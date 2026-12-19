# Legal and data governance audit (19 Dec 2026)

Scope: the founder's audit brief, item 12. It reviews Privacy, Terms, Provider Terms, Cookie Policy,
Safety & Marketplace Disclaimer, the Model Care Standard and the form notices **together**, against
what the code actually does on the `editorial-art-direction` branch.

**This is not legal advice.** Every item marked **Solicitor** needs a qualified UK solicitor or
data-protection specialist. Nothing here claims compliance. The repo is public, so no fee
hypotheses, entity details or contact details beyond the two public mailboxes appear here.

## 1. What changed on the legal pages (19 Dec)

Presentation only, plus factual fixes. No legal judgement was rewritten.

| Change | Why |
|---|---|
| New layout: "In short" summary box, linked contents list (sticky on desktop), serif hierarchy, related-documents links | Founder brief: summaries, table of contents, hierarchy |
| "Last updated" is now a fixed date (`LEGAL_LAST_UPDATED`) | The old layout printed the current month on every visit, which wasn't a true date |
| Privacy: the form field lists now match what each form sends (country, city, region, 18+ confirmation, privacy acknowledgement, optional news opt-in, provider type, decision authority, model coordinator, pricing research, brand form, colleague contact) | Factual accuracy. The brand form and colleague contact weren't listed at all before |
| Safety disclaimer: emergency line adds "911 in the US, or your local emergency number elsewhere" | Founder brief: geographically appropriate emergency guidance |
| Internal `flag` on lawful bases updated to describe the new consent split | The old flag described the removed required checkbox |

**Solicitor:** confirm each "In short" summary says no more than its document (they're written as
digests of the existing text, `src/content/legal.ts`).

## 2. Form fields and destinations

Full field-by-field mapping: `docs/data-architecture/consent-and-forms.md` §1–§5.

| Form | Personal data | Destination | Sensitive data risk |
|---|---|---|---|
| Model early access | Name, email, optional mobile, location parts, travel, categories, availability, notice, price openness, source, 18+, acknowledgements | Formspree | Low. No health or treatment questions. Free text "Other" boxes could attract health detail |
| Provider (UK, international, US) | Contact and role details, organisation, locations, business questions, optional pricing answers, optional colleague contact | Formspree | Low. Business data |
| Brand | Organisation and contact, markets, interests | Formspree | Low |
| Contact | Name, email, category, message | Formspree, `[Priority]` subject for concerns and privacy requests | **Medium.** A concern may include health details. The form now shows a hint not to include medical details, and a stronger one for concerns |
| Get updates | Email, optional city and categories | Formspree (contact form id) | Low |
| Signup counter | No personal data, just a number | Vercel Blob | None |

## 3. Processors and international transfers

| Processor | Role | Data | Transfer outside UK? | Status |
|---|---|---|---|---|
| Formspree | Receives and stores submissions, emails them on | All form data | Likely (US) | **Solicitor:** confirm the DPA and transfer mechanism |
| Vercel | Hosting, logs, Blob counter | IP addresses, request logs; counter only | Likely (US and global edge) | **Solicitor:** confirm the DPA |
| Google (GA4) | Analytics, only after consent | Pages, approximate location, device | Yes (US) | Only if a measurement id is configured; see §4 |
| GeoNames data (`all-the-cities`) | Bundled dataset, runs on our server | Search text only, not stored | No | No processor relationship |

## 4. GA4 behaviour

- **Before consent:** `GA4Loader.tsx` renders nothing. No request goes to Google at all, not even a
  cookieless Consent Mode ping.
- **After analytics consent:** gtag loads with `analytics_storage: granted` and all ad signals
  `denied`. Page views are sent manually.
- **Withdrawal:** reopening "Cookie settings" and rejecting updates stored consent. **Not verified
  this session:** whether already-set `_ga` cookies are deleted on withdrawal. Check before launch.
- **Inconsistency to fix (Solicitor + founder):** the Privacy Policy says "if and when Google
  Analytics 4 is switched on", while the Cookie Policy says "LOTACHI uses Google Analytics 4" and
  mentions Consent Mode. The code doesn't load gtag at all before consent, which is stricter than
  Consent Mode. The two policies should describe the same thing. Whether a measurement id is set in
  production is an env-var question (`NEXT_PUBLIC_GA4_MEASUREMENT_ID`; the value is not recorded here).

## 5. Retention, opt-out and deletion

- Retention is undefined ("as long as reasonably needed"). **Founder + Solicitor:** set fixed
  periods per category (the proposal's `privacy.retention_rule` table is ready for them).
- **Opt-out vs deletion:** unsubscribing from news (`marketing_opt_in` false) is not deletion. The
  person stays on the early-access list for service emails about their own registration. Deletion
  is a separate request to the privacy mailbox, now routed as the contact category "Privacy or
  data request" with a `[Priority]` subject. The Privacy Policy should say this plainly.
- Formspree holds the only copy today. A deletion request means deleting it there by hand, and
  from any inbox the submission was forwarded to.

## 6. Current vs planned processing

| Processing | Status |
|---|---|
| Collecting registrations and enquiries | **Now** |
| Manual matching in London and Essex (sharing a person's details with a provider) | **Pilot**. The Privacy Policy says details aren't shared with providers "at this stage". **Founder:** if matching by hand is happening, the policy must describe it before any sharing |
| Booking, payments, provider listings | **Planned** |
| Clinical or health data (patch tests, contraindications) | **Not collected.** Must stay with the provider. Needs an Article 9 condition and DPIA before LOTACHI ever holds it |
| Sponsored experiences, Audiences, advertising | **Exploring.** No consent wording collected. Aggregated, permission-based only, and never clinical or health data, if it ever exists |

## 7. Regional disclosures

The legal text is written for England and Wales. US pages take expressions of interest only.

- **Solicitor:** state privacy notices (e.g. California) if US registrations grow.
- **Solicitor:** governing law for non-UK users.
- The content structure allows per-region documents later (`legalPages` is a list; a `region` key
  could be added) without changing the layout.

## 8. Model Care Standard vs Provider Terms

| Standard says | Provider Terms say | Aligned? |
|---|---|---|
| Providers self-attest to qualifications, supervision and insurance | Provider confirms qualifications and insurance, gives evidence if asked | Yes |
| We may pause or remove opportunities, suspend or remove a provider | "may suspend or remove a provider's participation… where we reasonably believe these terms have been breached…" | Yes |
| Photo consent separate from treatment consent | Treatment consent "must never be bundled with" photo consent | Yes |
| A way to complain; concerns reviewed within marketplace scope | "Complaints and adverse events" section | Broadly. **Solicitor:** response times aren't promised anywhere; keep it that way until a process exists |
| Emergency: 999 / NHS 111 (UK), 911 (US), local number elsewhere | Safety disclaimer now says the same | Yes |

## 9. Questions for the founder

1. ~~**Data controller identity.**~~ **Answered 19 Dec (D-32):** Chukwuamaka Opeoluwa Nkem
   Ananti, trading as LOTACHI; privacy contact hello@lotachi.com. The Privacy Policy now names the
   controller and covers a future move to a limited company. Still open: whether a postal address
   must be published, and how the Terms, Provider Terms and pilot agreements transfer to a company.
   The Terms and Provider Terms now also name the operator (founder's request, 19 Dec).
2. ICO registration (data protection fee).
3. Retention periods per data category.
4. Is any manual matching (sharing a Chi Chi's details with a provider) happening yet?
5. Is a GA4 measurement id set in production?
6. Who reads the two mailboxes, and how fast are concerns answered? (Don't publish a time until
   it's reliable.)

## 10. Questions for the solicitor

1. Lawful basis for service emails (legitimate interests) vs optional news (consent), as split on
   19 Dec.
2. Contacting a colleague whose work details a provider or brand gives us
   (`stakeholder.ts` `additionalContactPrivacyNote`).
3. Whether the business plan's "18+ check, age checked" wording should be dropped: the site only
   asks for self-declaration and must never say "age-verified".
4. Commission and referral-fee rules for recruitment fees (UK and, later, US states).
5. Transfer mechanisms for Formspree, Vercel and Google.
6. Accuracy of each "In short" summary.
7. Any wording for future sponsored or Audiences consent: none exists, deliberately.
