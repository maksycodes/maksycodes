# Email communications and campaigns: proposal for approval

**Status:** proposal, 21 Dec 2026. **Nothing is built, bought or sent.**

This extends `registration-platform-proposal-v3.md` with the founder's 21 Dec communications brief.
- **Schema:** `data-architecture/v3-schema-extensions.sql` §5–§6.
- **Templates:** `proposals/email-templates/`.
- **Prices** for the providers compared here are in the private cost note, not in this public repo.

**Ground rules this design enforces:**
- LOTACHI's database is the authoritative record of every contact, permission and suppression.
  The email provider only delivers.
- Service (administrative) and marketing email are separate: different purposes, footers,
  subdomains and sending paths.
- **During the pilot nothing marketing-related sends without a person approving it.** A market
  status change creates a draft, never a send.
- Eligibility comes only from recorded permissions and preferences. Clinical or health data is
  unreachable from segmentation.
- No sponsored or advertising sends, no new profiling, no new questions.

---

## 1. Communication purposes

| # | Purpose (`comms.purpose`) | Stream | Examples | Proposed basis (solicitor to confirm) | Sends when |
|---|---|---|---|---|---|
| 1 | `service_contact` | Service | Welcome and registration confirmation, enquiry acknowledgements, replies, pilot logistics, preference-centre links | Legitimate interests (the person asked to register) | Automatically, after registration |
| 2 | `news_updates` | Marketing | Founder updates, development news | **Consent** (the unticked box) | Approved campaign |
| 3 | `area_launch` | Marketing | "LOTACHI is preparing to launch in {{market}}" | **Consent** (the model form's box covers it; nothing else does) | Approved campaign, drafted from a market status change |
| 4 | `opportunity_alerts` | Marketing (separate stream setting) | "A free nails opportunity near you" | **Open question:** the model form's notice says we'll email "about opportunities that match what you've told us". It may count as legitimate interests, or PECR may require consent. Stored so either answer works (§7.2) | Approved per opportunity during the pilot |
| 5 | `provider_updates` | Marketing (B2B) | Pilot news for providers, onboarding next steps beyond their enquiry | Consent for sole traders and partnerships (PECR treats them as individuals). Companies may be a different rule; solicitor to confirm | Approved campaign |
| 6 | `brand_updates` | Marketing (B2B) | Brand-partnership news | As for providers | Approved campaign |
| 7 | `sponsored_offers` | Sponsored | Future sponsored opportunities | Consent on a separate screen. **Inactive**: the purpose exists but can't be selected | Not in this implementation |
| — | `research_contact` | Marketing | Interview and survey invitations | Consent (the provider form's research box) | Approved campaign |

**Provider onboarding** emails to someone who registered as a provider are `service_contact`: they
are about their own enquiry. Anything broader is `provider_updates`.

---

## 2. Architecture

```mermaid
flowchart TB
  subgraph DB["PostgreSQL (authoritative)"]
    P[people, roles, locations, preferences]
    C[consent_record: purpose, basis, version, source, time]
    S[suppression]
    CA[campaign: draft, approved, scheduled, sent]
    CR[campaign_recipient: one row per person per campaign]
    M[message: one row per email, unique idempotency key]
    E[delivery_event: unique provider event id]
    O[jobs.outbox]
  end
  OPS[Ops app: campaigns, segments, markets, templates] -->|"approve with count + test send"| CA
  CA -->|"at schedule time"| W[Worker]
  W -->|"re-check permission + suppression per batch"| CR
  W -->|"batch send, Idempotency-Key = campaign:person"| RS[Resend API]
  O --> W
  RS -->|"Svix-signed webhooks"| WH[Webhook receiver] --> E
  E -->|"bounce / complaint"| S
  U[Unsubscribe link, one-click POST, preference centre] --> C
  U --> S
  S -->|"suppression sync job"| RS
```

### 2.1 Sending pipeline

1. **Service email** (welcome, acknowledgements) comes from the outbox written in the registration
   transaction (v3 §3.3).
2. **Campaigns:**
   - At the scheduled time the worker works out the recipients:
     `comms.segment_members(segment, purpose)` returns only people with a current permission for
     the campaign's purpose, minus suppressions, merged and deleted records.
   - It writes `campaign_recipient` rows. The primary key (campaign, person) means a person can't be
     queued twice.
   - Then it sends in batches of up to 100, re-checking permission and suppression immediately
     before each batch, so an unsubscribe a minute earlier is honoured.
3. **Every email** is a `comms.message` row with a unique idempotency key (for example
   `campaign:<id>:<person>` or `welcome:<person>`). The same key goes to Resend's `Idempotency-Key`
   header, so a retry after a timeout can't produce a second email.
4. **Launch announcements** also write `comms.market_notification` (person, market, status) with a
   unique key. Nobody is told twice that the same area reached the same stage, even across
   campaigns.
5. **Retries:** temporary failures back off exponentially (1 minute up to 6 hours, 8 attempts),
   then the job is marked dead and shown on the dashboard. Permanent failures (hard bounce, invalid
   address) aren't retried and add a suppression.
6. **Pacing:** new sending domains start slowly. The worker caps sends per hour (configurable) for
   the first weeks to build reputation.

### 2.2 Webhooks

- An endpoint in the ops app receives Resend's events (delivered, bounced, complained, delayed,
  failed, suppressed, and opened or clicked only if tracking is ever enabled).
- **Verify the Svix signature** with `RESEND_WEBHOOK_SECRET`; reject a missing or invalid
  signature, or a timestamp more than 5 minutes old.
- **Store before acting:** insert into `comms.delivery_event`. The unique
  `(provider, provider_event_id)` makes replays harmless. Return `200` straight away, then process.
- **Processing is idempotent:** update the message and recipient status. A hard bounce or
  complaint adds a suppression and an append-only consent withdrawal (`method =
  bounce_or_complaint`) for that stream's purposes.
- **Missed events:** Resend retries webhooks. A nightly job also reconciles Resend's suppression
  list with ours, both ways.

### 2.3 Delivery logs and retention

- `comms.message` and `comms.delivery_event` are the delivery log: who was sent what, when, under
  which permission (`campaign_recipient.consent_record_id`) and what happened.
- Proposed retention: 24 months for message records (proof of consent and opt-out handling), then
  aggregate. The solicitor sets the period.

### 2.4 Provider independence

All sending goes through one small adapter (`send`, `sendBatch`, `addSuppression`,
`removeSuppression`, `verifyWebhook`). Moving to Amazon SES at very high volume, or to an
EU-hosted provider if the transfer assessment requires it, then means writing one adapter. No data
model change.

---

## 3. Email service comparison

Checked 21 Dec 2026 from the vendors' own pricing and documentation pages. **Prices are in the
private cost note.**

| | Resend | Brevo | Postmark | Amazon SES | MailerLite | Loops |
|---|---|---|---|---|---|---|
| Billing model | Per email (API); Broadcasts per contact | Per email, contact caps per tier | Per email | Per email, lowest at scale | Per subscriber | Per contact |
| Transactional + marketing | Yes; API for both, separate subdomains | Yes | Yes, true separate streams | Yes (DIY) | Marketing only (transactional is a separate product) | Yes |
| API fit for our own dashboard | Excellent: batch, scheduling, **idempotency keys**, suppressions API | Good | Good | Good, more to build | Weaker for transactional | Good |
| Signed webhooks | **Yes (Svix)** | No (basic auth or token) | No (basic auth + IP allowlist) | Yes (SNS signatures) | Not verified | Yes |
| One-click unsubscribe (RFC 8058) | Yes; we send our own headers | Yes | Yes (broadcast stream) | Via subscription management | Yes | Not verified |
| Open/click tracking | **Off by default**, per domain | Not verified per message | Per message (not re-verified) | Per configuration set (not verified) | On by default | Not verified |
| Data location | **Account data and logs in the US** (sending can be from Ireland) | **EU** | US | Region you choose (London not re-verified) | EU | US |
| DPA | Yes (UK addendum not verified) | Yes | Yes, EU SCCs | AWS GDPR DPA | Yes | Not verified |
| Next.js and Postgres integration | Best: React Email, Node SDK, Supabase guides | REST SDK | SDKs | AWS SDK | REST | SDK |

**Gmail, Yahoo and Microsoft bulk-sender rules** (above about 5,000 a day to Gmail, but worth
meeting from day one):
- SPF and DKIM, plus a DMARC policy aligned to the From domain
- one-click unsubscribe on marketing, honoured within 2 days
- a spam-complaint rate under 0.3% (aim for under 0.1%)

**Recommendation: Resend, for both streams, through its per-email API.** Don't use its Broadcasts
product, because our dashboard is the campaign tool.
- **Why:** the best fit for the stack, signed webhooks, idempotency keys and a suppressions API,
  tracking off by default, and low cost at our volumes.
- **One provider, not two:** a second provider would add a second DPA, a second suppression sync
  and a second reputation to manage, for no benefit at this scale.
- **Main caveat:** Resend holds account data in the US. Its DPA must include the UK addendum
  (check before signing up), and the Privacy Policy must name it as a transfer.
- **If the solicitor prefers EU hosting:** Brevo, accepting unsigned webhooks (protected by a
  secret token and an IP allowlist instead).
- **At very high volume:** Amazon SES, behind the same adapter.

---

## 4. Sending domain and DNS (SPF, DKIM, DMARC)

`lotachi.com`'s DNS is at Namecheap (`HANDOVER.md`). The existing `hello@lotachi.com` mailbox must
keep working, so **we don't touch the root domain's SPF**. Sending uses subdomains:

| Subdomain | Use | Records (values come from Resend's dashboard; nothing is invented here) |
|---|---|---|
| `mail.lotachi.com` | Service email, From "LOTACHI <hello@mail.lotachi.com>", Reply-To hello@lotachi.com | Resend's MX and SPF TXT on its bounce subdomain, plus its DKIM TXT or CNAME |
| `news.lotachi.com` | Marketing email | Same set, separately, so a marketing complaint can't hurt confirmations |
| `lotachi.com` (root) | DMARC policy for everything | `_dmarc` TXT starting `v=DMARC1; p=none; rua=mailto:<a reports address>`. After 4–6 weeks of clean reports, move to `p=quarantine`, then `p=reject` |

**Before adding DMARC:** check that the current mailbox provider for `hello@lotachi.com` sends with
SPF and DKIM aligned, or its replies will start failing once the policy tightens. **I don't know
which mailbox provider is used; please confirm.**

Later (optional): MTA-STS and BIMI. Not needed to start.

---

## 5. Market (launch area) management

**Statuses** (`geo.market.status`):

| Status | Meaning | Draft created on entering it? |
|---|---|---|
| Collecting interest | Default for any area with registrations | No |
| Under consideration | Being assessed | No |
| Preparing for launch | Providers being recruited | **Yes:** an "area launch" draft |
| Pilot active | Matching by hand | **Yes** |
| Marketplace live | Self-service (future) | **Yes** |
| Temporarily paused | Stopped for now | No (optionally a service notice to people with live arrangements, written by hand) |

**How a market is defined:** a country, a region (for example `US-GA`), a set of cities, or a centre
point plus radius (for example London and Essex). `geo.location_in_market()` decides who is inside.
For consumers, it can widen by their own stated travel distance.

**Flow (tested in the smoke test):**
1. An admin changes the status in the ops app, giving a reason. The change is logged in
   `geo.market_status_change`.
2. If the new status is an announcement status, **a draft campaign** is created, with:
   - purpose `area_launch`
   - the segment "people in this market"
   - the new-market template
3. **Nothing sends.** The draft goes through the normal approval flow (§6).
4. **Duplicates are prevented twice over:**
   - one announcement campaign per market and status (a unique index)
   - one notification per person, market and status (`comms.market_notification`)

   So flipping a status back and forth can't re-announce.

Market statuses are internal. Whether any appear on the public site is a separate copy decision.

---

## 6. Campaign management dashboard

Part of the private ops app. Founder only. Sending needs the `can_send_campaigns` flag.

### 6.1 Screens

| Screen | Contents |
|---|---|
| **Campaigns** | A list with status (draft, awaiting approval, approved, scheduled, sending, sent, cancelled), purpose, segment, recipient count, sent date and outcome |
| **Campaign editor** | Purpose (only active purposes); template and version; subject and preheader; body blocks; links get UTM tags automatically; **live preview** at mobile and desktop widths with a sample recipient's merge values |
| **Segment builder** | Allowlisted filters only: country, region and city; market; near a point within N km (plus the person's travel distance); preferred locations; treatment categories; availability; shortest notice; price openness; registration type; registration date range. **The permission filter for the campaign's purpose is always applied and can't be removed.** It shows the recipient count, a breakdown by country and city, and up to 10 example first names (never a full list on screen) |
| **Test send** | Sends to staff addresses only, marked [TEST]. A campaign can't be approved until a test has been sent (enforced in the database) |
| **Approve and schedule** | A summary of purpose, segment, count, template version and the test-send time. To approve, **type the recipient count**. Then choose the send time (recipients' time zone, or a fixed time). The count is recomputed at send time; if it rose by more than 10%, sending pauses for re-approval |
| **Campaign report** | Sent, delivered, bounced (hard and soft), complaints, unsubscribes; skipped (with reasons: no permission, suppressed); site visits from the campaign's UTM (consenting visitors only) |
| **Templates** | Versioned and approved before use; HTML and plain text; editing creates a new version |
| **Markets** | Areas, statuses, history, people inside (count), linked drafts |
| **Suppression list** | Search by exact email; reason and source; add manually (for example someone who asked by email); removal only with a reason and only if the person re-opts in. Erasure entries are hashes and can't be removed |
| **Deliverability** | Bounce and complaint rates per stream over 30 days, with an alert if complaints exceed 0.1% |

### 6.2 Engagement metrics: what's measured

- **Open tracking stays off.** A tracking pixel reads information from the recipient's device, so
  PECR likely needs consent, and Apple Mail's privacy protection makes opens unreliable anyway.
- **Click tracking stays off at the provider.** Links carry UTM tags, so visits show up in GA4 only
  for visitors who accepted analytics, and only in aggregate.
- **What is reported:** deliveries, bounces, complaints, unsubscribes and site visits from the UTM.
- Turning on opens or clicks later would need a new consent purpose and a Privacy Policy change.

---

## 7. Consent and preference management

### 7.1 Records

- Every permission is an **append-only** `privacy.consent_record` holding:
  - the person and purpose
  - granted or withdrawn
  - the **basis** (consent, legitimate interests, notice)
  - the **wording ID and version**
  - the **source** (form or placement)
  - the method (checkbox, notice, unsubscribe link, one-click, preference centre, email request,
    staff, bounce or complaint, legacy import)
  - the registration it came from, and the time
- **Current state** is the latest record per purpose (`v_consent_current`). On a tie, the more
  restrictive record wins.
- **Eligibility** (`v_permission_current`, `segment_members`) needs the latest record to be granted
  **and** to rest on a basis that purpose allows (`comms.purpose.required_basis`).

### 7.2 Nothing is inferred

| Source | Gives | Doesn't give |
|---|---|---|
| Model form box (`2026-12-19b`) | `news_updates`, `area_launch` | Opportunity, research, sponsored |
| Model form service notice | `service_contact`, `opportunity_alerts` (notice-based; counts only if the solicitor confirms the basis) | Any marketing consent |
| Provider or brand box | `news_updates` | Provider or brand marketing, area launches |
| Provider research box | `research_contact` | Anything else |
| "Get updates" | `news_updates` | Area launches (even if a city was given), opportunity alerts |
| Legacy single box (before 19 Dec) | `legacy_opportunities_and_updates` only | Anything current, until the solicitor confirms (then `also_satisfied_by` is set) |
| Any import | The above, with the original time | No new purpose |

**Re-permission:** people with only legacy or partial permissions can be sent **one** service email
inviting them to choose their preferences, if the solicitor agrees it's a service message. It must
not itself be marketing.

### 7.3 Unsubscribe and preference centre

- **Every marketing email** carries:
  - a visible "Unsubscribe" link
  - "Manage preferences"
  - `List-Unsubscribe` and `List-Unsubscribe-Post: List-Unsubscribe=One-Click` headers pointing at
    our own endpoint
- **One click** withdraws that email's purpose. "Unsubscribe from everything" withdraws all
  marketing purposes and adds a suppression.
- **Preference centre** (`lotachi.com/preferences`):
  - Opened from a **signed, expiring link** in any email. There's no account and no password.
  - Shows each purpose with a plain-English description, and its current state.
  - "Email me a link" re-sends the link to the address on file. It never reveals whether an
    address is registered.
  - Changes are new consent records with `method = preference_centre` and the page's wording
    version.
- **Sync:** every withdrawal queues `esp_suppression_sync` in the outbox, so it's retried until
  Resend confirms. Webhook suppressions from Resend flow back into our table. A nightly job
  reconciles both lists.
- **Service email** carries "Manage your email preferences", but no unsubscribe from service
  messages about an active registration. Erasure is handled as a data-subject request.
- **Erasure** deletes the person and keeps only a **hash** of the email in the suppression list, so
  a later import can't re-add them.

---

## 8. Legal review (for the solicitor; not legal advice)

| Topic | Question or requirement | Design status |
|---|---|---|
| **PECR reg. 22** (UK marketing email) | Consent for individuals. Is the "soft opt-in" available when registration is free, and for opportunity alerts promoting third-party providers? | Purposes and bases are configurable; strict by default |
| **PECR: corporate vs individual subscribers** | Sole traders and partnerships are individuals: consent needed. Limited companies: identify the sender and offer an opt-out | `provider_updates` and `brand_updates` require consent by default |
| **PECR reg. 6** (tracking pixels) | Consent for open tracking | Off |
| **UK GDPR** | Lawful basis per purpose; legitimate interests assessment for service email and opportunity alerts; transparency (Privacy Policy update); data minimisation; retention; data-subject rights; DPIA screening for segmentation and future Audiences | Records, purposes, preference centre, audit, DSAR workflow |
| **Processors and transfers** | Resend (US): DPA with UK addendum or IDTA, transfer risk assessment. Supabase: DPA with UK addendum (stated) | Check before sign-up |
| **EU GDPR** | Registration is open worldwide: Article 3(2) may apply to EU residents. Is an EU representative (Article 27) needed? | Flag |
| **US: CAN-SPAM** | Postal address in every marketing email; clear sender; honest subject; opt-out honoured within 10 business days | Templates carry an address placeholder; opt-outs are immediate |
| **US state privacy laws** | Thresholds (for example California): likely not met now; review before Audiences | Flag |
| **Canada: CASL; Australia: Spam Act** | Express consent; sender identification; unsubscribe | The unticked box meets the pattern; confirm |
| **Sponsored offers (future)** | Separate consent, separate screen, DPIA, cohort minimums | Inactive |

---

## 9. Future LOTACHI Audiences, without a rebuild

The pieces that let it be added later:
- **A separate purpose:** `sponsored_offers` is already a row, inactive. Activating it needs new
  wording, a separate screen, solicitor review and a DPIA. No schema change.
- **A separate schema** (`audiences`, v2 §4.7):
  - fed only by a consent-gated view of preferences
  - pseudonymous member keys
  - aggregate-only reporting with minimum cohort sizes
- **The same send pipeline:** an Audiences campaign is a `comms.campaign` with purpose
  `sponsored_offers`, so it gets the same approval, suppression, idempotency and logging.
  Partners never receive email addresses.
- **Clinical data has no path in:** `segment_members` can't read `clinical`, and no role that can
  read `clinical` can write `audiences`.

---

## 10. Email templates

These are proposed, LOTACHI-branded drafts in `proposals/email-templates/` (HTML and plain text,
with a README). They are for review; nothing is sent.

| Template | Purpose | Footer |
|---|---|---|
| Welcome and registration confirmation | `service_contact` | Service |
| Founder update | `news_updates` | Marketing |
| Marketplace development announcement | `news_updates` | Marketing |
| New market announcement | `area_launch` | Marketing |
| Model opportunity alert (example layout, with placeholders) | `opportunity_alerts` | Marketing |
| Provider onboarding | `service_contact` | Service |
| Provider and manufacturer update | `provider_updates` / `brand_updates` | Marketing |

All copy in them is a draft for the founder's approval. They don't make claims beyond the site's
approved wording, and they use placeholders where facts aren't known (for example the postal
address).

---

## 11. Implementation roadmap (each step needs approval)

| Step | Contents | Needs |
|---|---|---|
| C1 | Domain set-up on `mail.` and `news.`; Resend account (free tier for testing); DMARC `p=none` | Approval (DNS change, new processor; DPA checked) |
| C2 | Service emails from the outbox: founder notification, welcome, acknowledgements | Registration platform step E |
| C3 | Preference centre and one-click unsubscribe; suppression sync | Solicitor on purposes; Privacy Policy update |
| C4 | Campaign dashboard: templates, segments, test send, approval, scheduling, reports | C3 |
| C5 | Markets and drafted announcements | C4 |
| C6 | Optional: re-permission service email for legacy registrants | Solicitor |
| Later | Opportunity alerts tied to pilot opportunities (`ops` tables, v2 Phase 2); Audiences (Phase 3) | Their own approvals |

---

## 12. Testing and security plan

**Unit and database tests** (extending `v3-smoke-test.sql`):
- eligibility per purpose and basis
- nothing inferred (every row of §7.2)
- suppression wins over permission
- campaign approval needs a test send
- one announcement per market and status, and one notification per person
- idempotent sends
- webhook replay is a no-op
- a bounce adds a suppression

**Integration on staging:**
- Resend test mode and addresses
- a signed webhook verified, and an unsigned one rejected
- a timeout after send followed by a retry gives one email (same idempotency key)

**Rendering:**
- templates at 390 and 600 px
- dark mode
- Gmail, Outlook and Apple Mail (a rendering service, or manual tests to staff accounts)
- plain-text versions
- axe-core on the HTML

**Deliverability:**
- SPF, DKIM and DMARC pass (check the headers of a test send)
- one-click unsubscribe works from Gmail's own button

**Security:**
- campaign endpoints require MFA sessions and `can_send_campaigns`
- segment definitions are validated against the allowlist (no SQL from the browser)
- unsubscribe and preference tokens are signed and expire, and can't be enumerated
- rate limits on the preference-link request
- audit log entries for approve, send, suppression removal and market change

**Never in testing:** real recipients. Staging uses synthetic addresses at domains we control, and
Resend's test addresses.

---

## 13. Decisions for the founder

1. **Resend** as the single email provider (or Brevo if EU hosting is preferred)?
2. **Subdomains** `mail.lotachi.com` and `news.lotachi.com`, and DMARC on the root; and which
   service hosts the `hello@lotachi.com` mailbox?
3. The **purposes** in §1 and the **"nothing inferred" mapping** in §7.2.
4. **Open and click tracking off** (recommended)?
5. **Approval rule:** typed recipient count and a mandatory test send for every marketing send.
6. **Market statuses** as listed, and which statuses create a draft announcement.
7. A **postal address** for marketing emails (US law requires one; a PO box or virtual office is
   common).
8. Send §8 to the **solicitor** together with the registration platform's §9.
9. Approve the **email templates' copy** (see their README).
