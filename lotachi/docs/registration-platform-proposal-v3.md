# Registration platform: proposal v3 for approval

**Status:** proposal, 21 Dec 2026. **Nothing here is built, bought or run against production.**
It extends `docs/data-architecture-proposal.md` (v2, direction approved in principle, D-28) and
answers the founder's 21 Dec brief: move registrations from Formspree to a dedicated PostgreSQL
database without interrupting sign-ups, plus a private operations dashboard. The email
communications part of the brief is in `docs/communications-proposal.md`.

> **Public repo.** This document holds structure only. The cost estimates are in a private note
> given to the founder, not in this repo (repo rule: no cost figures). No real data, exports,
> connection strings or keys ever go here.

**Files:**
- this document: architecture, intake, migration, security, dashboard, privacy, roadmap
- `data-architecture/v3-schema-extensions.sql`: the new tables, functions and roles (on top of
  `phase1-schema.sql`)
- `data-architecture/v3-smoke-test.sql`: 12 checks on synthetic data. Both files ran cleanly on a
  throwaway local PostgreSQL 16 + PostGIS database on 21 Dec.
- `communications-proposal.md` and `proposals/email-templates/`: the email system

---

## 0. Decide first: Formspree is close to its limit

Formspree's free plan allows 50 submissions a month. The model, provider, brand and contact forms
all count, and the "Get updates" sign-ups go through the contact form, so they count too.

**What happens at the limit** (Formspree's help pages, read through search on 21 Dec; I couldn't
load them directly, and they disagree):
- The newer pages say extra submissions are kept in an "Over limit" folder. No notification email
  is sent, and you must upgrade (or wait for the reset) to see and reprocess them.
- An older page says the kind of request the site sends gets an error (HTTP 429). The site shows
  its "Something went wrong" message for any error, so **if that page is right, people would see an
  error and may not try again.** Either way, you wouldn't hear about new sign-ups.
- Exporting submissions as CSV needs a paid plan, and the free dashboard shows only the last 30
  days. A complete export is needed to migrate (§6).

**Recommendation (needs your approval: it's a paid subscription):** upgrade Formspree to its
lowest paid plan for one to two months, as a bridge. It restores headroom now, allows the full
export the migration needs, and covers the mirror period in §6. Cancel it after cut-over. Before
paying, check on Formspree's plans page that the price is month to month.

---

## 1. The proposal in brief

| Question | Answer |
|---|---|
| Database | **PostgreSQL on Supabase, London region (eu-west-2), Pro plan.** Two projects: production and a staging project for previews (synthetic data only) |
| Is Supabase appropriate? | Yes, used as "managed Postgres plus sign-in for the dashboard". It gives backups, a London region, a DPA with the UK addendum, multi-factor sign-in, scheduled jobs and PostGIS. **We don't use its browser API keys on the public site** (§5) |
| Public site | **Looks and works exactly as now.** The forms post to the site's own server route instead of Formspree. Same fields, steps, wording and success screens |
| When does the visitor see "success"? | Only after the database transaction has committed (§3) |
| Notifications | Written into the database in the same transaction (an "outbox") and sent afterwards, with retries. A failed email never loses a registration (§3.3) |
| Formspree | Kept as a **mirror** for about 14 days after cut-over (to compare records), then as a read-only archive until you're satisfied |
| Dashboard | A separate private app at a subdomain (for example `ops.lotachi.com`). Founder only, with multi-factor sign-in. Aggregates by default; personal records only through logged actions (§7) |
| Email | Resend for both service and marketing email, on separate subdomains, with our database as the record (`communications-proposal.md`) |
| What it doesn't do | No marketplace, accounts for the public, bookings, payments, advertising profiles or new questions |

**Why not stay on Formspree with a bigger plan?** It would solve the limit, but not de-duplication,
multiple roles, versioned purpose-specific consent, geographic search, the dashboard or email
segmentation. Each of those would mean exports and spreadsheets, which is founder time the
business plan doesn't have (§13: half an hour a week for technical automation).

**Why Supabase over Neon (the main alternative)?** Neon is as good for the database, and cheaper
when idle. But Supabase also covers the dashboard sign-in with multi-factor authentication,
scheduled jobs and queues, and PostGIS, in one place with one DPA, so there's less to run.

---

## 2. Architecture

```mermaid
flowchart LR
  V[Visitor's browser<br/>forms unchanged] -->|"HTTPS POST /api/register/{journey}"| R
  subgraph VERCEL_SITE["Vercel: lotachi.com (London functions)"]
    R[Register route<br/>validate, bot checks, rate limit]
    C[Counter route]
  end
  R -->|"one transaction, role web_intake"| DB
  C -->|"api.chi_chi_count()"| DB
  subgraph SUPA["Supabase: London"]
    DB[(PostgreSQL<br/>core, privacy, geo, comms, jobs)]
    AUTH[Auth: founder sign-in + MFA]
    CRON[pg_cron: every minute]
  end
  CRON -->|"signed call"| W
  subgraph VERCEL_OPS["Vercel: ops app (private)"]
    D[Dashboard]
    W[Worker: outbox and campaigns]
    WH[Webhook receiver]
  end
  D -->|"role ops_app"| DB
  D --- AUTH
  W -->|"role comms_worker"| DB
  W -->|"API, idempotency keys"| ESP[Resend]
  W -.->|"mirror, 14 days"| FS[Formspree]
  ESP -->|"signed webhooks"| WH --> DB
```

**Why the dashboard is a separate app:** the public site then holds no admin code paths or admin
credentials. If the public site were ever compromised, it could still only call the two intake
functions. The ops app lives in the same repo (its own folder) as a second Vercel project, with its
own environment variables.

**Vercel plan:** Vercel's terms limit the free Hobby plan to personal, non-commercial use. LOTACHI
is a business, so the project should be on Pro (one seat). Pro also allows more firewall
rate-limit rules. **Please check which plan the account is on**; I couldn't see it.

---

## 3. How a registration is saved

### 3.1 The request

1. **In the browser** (no visible change), the form makes a `client_submission_id` when it loads
   and sends it with the answers to `/api/register/{chi-chi|provider|brand|updates|contact}`.
2. **The server route** (Node runtime, pinned to Vercel's London region next to the database):
   - checks the body size (under 32 KB) and content type
   - validates every field with the same rules as the form (shared `zod` schemas). Enumerations
     come from the site's own lists (categories, countries, provider types); free text has length
     limits
   - normalises: trims and lower-cases email, formats phone numbers to E.164, keeps only the
     **outward part of a postcode** (for example `E8`), maps travel bands to kilometres
   - runs bot checks and rate limits (§5.3)
   - calls **one database function** in **one transaction**, as the `web_intake` role
3. **The database function** (`api.register_chi_chi()` is the worked example in the SQL) writes:
   - the person, email, role, profile, location, interests and acquisition source
   - the registration row
   - **consent records: exactly what was shown, nothing inferred** (§8)
   - **outbox jobs** for the notifications
4. **Only after the commit** the route returns `201` with a reference, and the form shows its
   existing success screen.
5. **On any failure** the route returns an error and the form shows its existing "Something went
   wrong… please try again" message. Nothing half-saved is left behind, because it's one
   transaction.

### 3.2 Duplicates without wrong merges

| Situation | What happens |
|---|---|
| Double-click, network retry, back button | Same `client_submission_id`: the same reference is returned and nothing new is created |
| Same email, new registration (same journey) | Treated as the same person. The new answers go to `pending_update` for review, nothing is overwritten, and the visitor sees the normal success message (so the form can't reveal who is registered) |
| Same email, **different first name** | As above. The review queue highlights the name difference as "possibly a different person sharing an email", and the founder decides (same person, or contact them to separate the records). Never auto-merged |
| Same email, different journey (a Chi Chi who later registers as a provider) | One person, a second role. Provider details go on the organisation |
| Same phone, same name and city, plus-addressed email (`name+tag@`) | A `duplicate_candidate` for review. Never auto-merged |
| Two providers from one organisation | One organisation, two members (same website domain raises a candidate for review) |

Merges are done by the founder in the dashboard, logged, and reversible (v2 §6). Consent never
increases through a merge.

### 3.3 Notifications that can't lose a registration

- Each registration writes outbox jobs **inside its transaction**:
  - a founder notification (journey, reference, "new" or "needs review"; no answers in the email)
  - the welcome or acknowledgement email
  - during the mirror period, a Formspree copy
- After commit, the route asks the worker to send at once (a short background task). If that
  doesn't happen, **a scheduled job every minute picks up anything due**.
- Each send uses an **idempotency key** (for example `welcome:<person>`), both in our table and in
  the email provider's API, so a retry can't send twice. There's one welcome email per person, ever.
- Failures retry with exponential backoff (1, 2, 4… minutes, up to 6 hours, 8 attempts). After
  that the job is marked **dead** and shown in red on the dashboard. The registration itself is
  never affected.

### 3.4 The sign-up counter

The homepage counter reads `api.chi_chi_count()`: unique, current Chi Chis (merged and deleted
records excluded), cached for a minute. This replaces the Vercel Blob counter, which counts every
submission and can lose increments.

---

## 4. Data model changes (on top of v2)

v2 (`phase1-schema.sql`) already covers people, multiple roles, organisations with several
locations and decision-makers, consumer preferences, acquisition, versioned consent, duplicates,
data-subject requests, retention and audit. v3 adds:

| Area | Addition | Why |
|---|---|---|
| Intake | `registration.client_submission_id` (unique), `consent_version`, `outcome` | Idempotent retries; reconciliation |
| Intake | `core.submission_raw`, **purged after 30 days** | Optional, during the migration only, to debug field mapping |
| Geography | `location.geog` (a PostGIS point, generated from the city centre) with a spatial index; `geo.city` gazetteer from GeoNames | "Within N km" searches, maps, market areas |
| Matching | `consumer_profile.travel_radius_km` | Distance search uses the person's own travel limit. The original answer is kept |
| Markets | `geo.market`, `geo.market_status_change` | Launch areas and their status (communications proposal §5) |
| Staff | `core.staff_member` (linked to the Supabase sign-in, with `can_send_campaigns` and `can_export_personal_data`) | Dashboard access |
| Security | `security.rate_bucket`, `security.intake_event` | Rate limits and spam counts, with hashed keys and no personal data |
| Jobs | `jobs.outbox` with `claim()` and `finish()` | Reliable notifications |
| Consent | `consent_record.basis`, `consent_version`, `source`; purposes become rows in `comms.purpose` | Purpose-specific permissions whose required basis can change on legal advice without rewriting data |
| Comms | `comms.*` | See `communications-proposal.md` |

**Kept apart, as v2 requires:** no table in `geo` or `comms` can reach `clinical` (empty and
unconnected), and segments can only use allowlisted, non-health fields. **Advertising profiles**
stay in a future `audiences` schema, fed only by a consent-gated view (v2 §2). None of it is built.

**No new personal information is collected.** Every column maps to a field the forms already send,
or is derived from one (the point from the city chosen, km from the travel band). The postcode is
reduced to its outward part, so this stores *less* than Formspree does today.

---

## 5. Security

### 5.1 Access

| Who or what | Connects as | Can do |
|---|---|---|
| Public site's server routes | Postgres role `web_intake` via the Supabase pooler | Execute `api.register_*`, `api.chi_chi_count`, `security.hit`. **No table reads at all** (tested: smoke test check 12) |
| Worker | `comms_worker` | Claim and finish jobs; read the name and email for a send; write delivery records |
| Dashboard | `ops_app` | Aggregate views; admin workflows through functions; personal-data reads through audited functions only |
| Founder in the dashboard | Supabase Auth: email magic link **plus a TOTP authenticator code** (MFA required), and must be in `staff_member` | Checked on the server for every page and action |
| Founder in Supabase itself | Supabase account with MFA enforced for the organisation | Break-glass only. Everyday work goes through the dashboard, so it's logged |
| Migrations | `migrator`, from a developer machine or CI | Schema changes. Production only with your approval |

**Supabase-specific hardening:**
- No Supabase browser keys on the public site. The auto-generated Data API is restricted to no
  exposed schemas, and **row-level security is switched on for every table** anyway, as defence in
  depth.
- The `service_role` key isn't used by either app. Each app uses its own least-privilege Postgres
  role and password.
- SSL enforced; organisation MFA enforced; separate passwords per environment, rotated when anyone
  leaves.
- Spend cap left on.

### 5.2 Secrets

- Values live only in Vercel environment variables marked *Sensitive* and in Supabase. **Never in
  the repo, never `NEXT_PUBLIC_`.**
- Names (values never written down here): `DATABASE_URL_INTAKE`, `DATABASE_URL_OPS`,
  `DATABASE_URL_WORKER`, `DATABASE_URL_MIGRATOR`, `REGISTRATION_BACKEND`, `RATE_LIMIT_PEPPER`,
  `WORKER_SIGNING_SECRET`, `RESEND_API_KEY`, `RESEND_WEBHOOK_SECRET`, `FORMSPREE_MIRROR_*`,
  `SUPABASE_URL`, `SUPABASE_ANON_KEY` (ops app only, for sign-in).
- The worker endpoint accepts only calls signed with `WORKER_SIGNING_SECRET` from the scheduled job.

### 5.3 Spam and abuse (no change to how the forms look)

Layered, starting light:
1. **Honeypot** (already on every form). A filled honeypot gets a normal-looking success and is
   counted, not stored.
2. **Time check:** a submission less than about three seconds after the form loaded is treated the
   same way.
3. **Rate limits** in Postgres (`security.hit`), keyed by an HMAC of the IP address or the email
   (never stored raw; purged daily). Proposed limits:
   - 5 registrations per IP per 10 minutes
   - 3 per email per hour
   - a site-wide brake that alerts the founder if exceeded
4. **Server-side validation** of every field (§3.1).
5. **Vercel Firewall** rate-limit rule on `/api/register/*`, as an outer layer.
6. **Only if spam gets through:** Cloudflare Turnstile in invisible mode (free), or Vercel BotID.
   Either adds a provider to the Privacy Policy, and whether Turnstile needs cookie consent is
   unclear (Cloudflare's own documents differ), so it's held back until needed.

### 5.4 Data protection in the system

- Encryption at rest (Supabase) and TLS in transit.
- No special-category data is collected in this phase. `clinical` stays empty.
- **Audit log** entries for: every personal-record view in the dashboard, every export, merge,
  consent change by staff, campaign approval and send, and market status change.
- **Backups:** daily backups (7 days) on Pro. **Point-in-time recovery** is a paid add-on;
  recommended from cut-over, because it makes rollback precise (§6.5). See the private cost note.
- **Retention:** purge jobs for `submission_raw` (30 days), `rate_bucket` (1 day), `pending_update`
  and contact enquiries (periods from the solicitor, v2 §7.2).

---

## 6. Migration from Formspree (safe, reversible, no interruption)

The mode is switched by one setting, `REGISTRATION_BACKEND`:

| Mode | What it does |
|---|---|
| `formspree` | Today's behaviour: the browser posts to Formspree |
| `mirror` | Database first, then a copy to Formspree from the outbox |
| `postgres` | Database only |

### 6.1 Stages

| Stage | What | Approval needed |
|---|---|---|
| **0. Bridge** | Formspree paid plan for 1–2 months (§0). Export every form's CSV as a safety copy, stored privately, never in the repo | Yes (spend) |
| **1. Build and test** | Code and schema on a branch; staging Supabase; previews with synthetic data; all tests (§10) | Approval of this proposal |
| **2. Production database** | Create the London Supabase project (Pro); apply the schema; no data yet; seed `consent_wording` with the exact historical wording from git history | Yes (paid infrastructure) |
| **3. Privacy Policy update live** | The revised Privacy Policy (§9) is published **before** any registration is written to the new database | Yes (legal wording; solicitor review recommended) |
| **4. Mirror mode** | Production switches to `mirror` for about 14 days. Visitors see no change | Yes (production change) |
| **5. Historical import** | Dry run in a temporary database → reconciliation report → your approval → import with a batch ID (v2 §9) | Yes (live personal data) |
| **6. Reconcile** | Daily automatic comparison of the database against the Formspree mirror (§6.3) | No |
| **7. Cut-over** | Switch to `postgres`. Formspree stops receiving data | Yes |
| **8. Retire** | After a quiet period you decide whether to delete the data held in Formspree and cancel the plan | Yes |

### 6.2 Preserving existing registrations and their consent

- Every historical submission is imported with its **original timestamp**, form, `consent_version`
  and `method = legacy_import`. It points to the **exact wording shown at the time**, from git
  history.
- **Mapping by version:**
  - **Before 19 Dec 2026** (one required box, "relevant model opportunities and updates"):
    `privacy_ack` plus the legacy purpose `legacy_opportunities_and_updates`. It is **not**
    converted into news, area or opportunity permissions. Whether it can count for any of them is
    a solicitor question (`comms.purpose.also_satisfied_by` stays empty until then).
  - **`2026-12-19b`, model form:** the optional box ("occasional updates on the LOTACHI marketplace,
    and tell me when LOTACHI expands to my area") becomes **two** records, `news_updates` and
    `area_launch`, pointing at the same wording. Unticked means no record.
  - **Provider and brand forms:** "Send me occasional LOTACHI news and updates" becomes
    `news_updates` only. **Not** provider or brand marketing, and not area launches.
  - **"Get updates" sign-ups:** "Get occasional updates as LOTACHI develops" becomes
    `news_updates` only.
  - **The service notice** on each form becomes `service_contact`, recorded as a notice with the
    basis to be confirmed by the solicitor. On the model form it also covers `opportunity_alerts`,
    because the notice says "about opportunities that match what you've told us".
- **Nobody** gets research, sponsored or provider-marketing permission from an import.
- **Rejects** (invalid email, honeypot, your test entries) go to `import_reject` with a reason,
  for you to confirm.

### 6.3 Reconciliation (no personal data in the report)

A report per form and per day:
- counts in Formspree versus the database
- records matched on `client_submission_id`, or email plus a time window
- records missing on either side
- field-level differences
- consent mappings by version
- duplicates found
- rejects
- the counter difference against the Vercel Blob

**Cut-over criteria:** 14 consecutive days with zero unexplained differences, no dead outbox jobs,
and a successful test registration on production that you submit yourself.

### 6.4 The gap between export and import

The import runs from an export taken at time T. Submissions after T arrive in both systems during
mirror mode. They're matched by `client_submission_id`, so they're never counted twice. A final
delta export at cut-over catches anything missed.

### 6.5 Rollback

| Problem | Rollback | Time |
|---|---|---|
| New intake misbehaving | Set `REGISTRATION_BACKEND=formspree` and redeploy (or Vercel instant rollback to the previous deployment). The database keeps everything already saved | Minutes |
| Bad import | Delete by `import_batch_id` (cascades), before anything depends on it | Minutes |
| Data corrupted after live writes | Point-in-time restore to just before the problem, then replay live registrations from the mirror or outbox log | An hour or two |
| Supabase unavailable | Forms show the retry message; switch to `formspree` mode if it lasts | Minutes |

---

## 7. The private operations dashboard (minimal)

**Access:** founder only to start. Magic link plus authenticator code. Sessions expire after 12
hours. No search-engine indexing, and Vercel deployment protection as an extra gate. Aggregates are
shown by default; a person's details appear only on a record page, and every view is logged.

| Page | What it shows | Data |
|---|---|---|
| **Overview** | Total unique people by role; registrations today, this week and this month; daily and weekly growth charts; dead jobs or bounces needing attention | `v_registrations_daily` |
| **Demand** | Chi Chis by country, then region, then city, then treatment category; pilot-area flag; preferred locations; a map of city-level points (no individual pins); travel and availability mix | `v_demand_by_area`, `geo` |
| **Providers and brands** | Enquiries by type, programme (pilot, international, US), location, category and pilot interest; a simple status pipeline (new, contacted, in discussion, pilot, not now) | `organisation`, `provider_profile`, `brand_profile` |
| **Acquisition** | Registrations by UTM source, medium and campaign, and "how did you hear"; by journey and week | `v_acquisition` |
| **Consent** | Permitted versus not, by purpose and by consent version; withdrawals over time; legacy records awaiting a re-permission decision | `v_permission_summary` |
| **Records** | Search by exact email (for access or erasure requests); the person page with roles, registrations, consent history and messages; correct, merge, erase | audited functions |
| **Review queues** | Pending updates, duplicate candidates, import rejects, possible test entries | v2 tables |
| **Requests** | Data-subject requests with due dates (one month by default) | `data_subject_request` |
| **Exports** | Aggregate CSVs by default. A personal-data export needs `can_export_personal_data`, a reason, and expires after 24 hours; every one is logged | audit log |
| **Spam and health** | Honeypot, rate-limit and invalid counts; outbox status; webhook backlog | `intake_event`, `jobs.outbox` |
| **Communications** | Campaigns, templates, segments, markets, suppression list, delivery health (`communications-proposal.md` §6) | `comms`, `geo` |

**Small numbers:** any figure the founder shares outside the dashboard hides cells under 5 (as in
the profiling proposal §2.4).

**Build approach:** Next.js server-rendered pages with simple tables and charts, no third-party
analytics or BI tool (which would be another processor). GA4 stays separate and is never joined to
these records.

---

## 8. Consent and purposes (summary)

The detail is in `communications-proposal.md` §7.
- **One purpose per kind of message:** service contact, news, area launches, opportunity alerts,
  provider updates, brand updates, research, and sponsored offers (inactive).
- **Append-only records**, each with the wording version, source, method, basis and time.
- **Each purpose has a required basis** (`comms.purpose.required_basis`), set on solicitor advice.
  If the solicitor says opportunity alerts need consent, one row changes and the existing
  notice-based records stop counting, with no data rewritten.
- **Nothing is inferred:** a news sign-up is not an area-launch permission; a provider's news
  opt-in is not provider marketing; the legacy combined box maps to nothing until confirmed. Smoke
  test check 5 covers this.

---

## 9. Privacy Policy and data-processing changes needed before cut-over

For the solicitor (add to the existing brief). **I haven't changed any legal wording.**

1. **New processors:** Supabase (data stored in London; a Singapore contracting entity; transfers
   under the SCCs with the UK addendum; transfer assessment available) and Resend (US company;
   account data and logs in the US even when sending from the EU, so a transfer). Accept both DPAs
   before use.
   - Formspree remains a processor until it's retired; Vercel is already listed.
   - Cloudflare would be added only if Turnstile is used.
2. **Purposes and lawful bases**, one by one (communications proposal §8), including whether
   opportunity alerts and provider emails to sole traders need consent (PECR).
3. **What we store and for how long:** outward postcode only, city-level location, the hashed IP
   for rate limiting (24 hours), raw submissions during the migration (30 days), the email logs.
4. **No email tracking pixels** (open tracking off); link clicks are measured by UTM on the site,
   and only for visitors who accept analytics.
5. **The preference centre and one-click unsubscribe.**
6. **International users:**
   - EU/EEA residents: whether LOTACHI needs an EU representative (GDPR Article 27), since
     registration is open worldwide.
   - US: CAN-SPAM postal address; the state privacy-law thresholds.
   - Canada: CASL (express consent, sender identification).
7. **Record of processing**, a **legitimate interests assessment** for the service notice, and a
   **DPIA screening** before segmented campaigns.
8. **ICO registration** (data protection fee) before the new database holds live data.
   `HANDOVER.md` still lists it as to do.

Bump `CONSENT_VERSION` when the wording changes, and seed the new wording into `consent_wording`.

---

## 10. Testing before anything touches production

| Layer | Tests |
|---|---|
| Database | The smoke test (12 checks, synthetic) extended to every journey: idempotent retry, duplicate handling, consent mapping by version, rate limits, outbox backoff, role isolation, merge and unmerge, erasure |
| API | Unit tests for the validation schemas (shared with the forms); route tests for 201, 4xx and 5xx; honeypot and time checks; payload limits |
| End to end | Playwright on the preview (staging database): every form at 390, 768 and 1440; the same screens and wording as today (screenshot diff); success only after commit (inject a database failure and see the error message); double-submit gives one record |
| Migration | Import the real CSV export **into a temporary database only**, after approval; reconciliation report reviewed; then deleted |
| Security | `web_intake` can't read tables; no `NEXT_PUBLIC_` secrets in the bundle (grep the build); dashboard routes refuse a session without MFA; webhook signature checks; dependency audit |
| Load | A burst of 200 registrations in a minute on staging (a TikTok spike): no errors; pooler connections stay within limits |
| Accessibility | axe-core on every form state: unchanged from today |

---

## 11. Roadmap (each step needs your approval)

| Step | Contents | Depends on |
|---|---|---|
| A | Formspree bridge (§0) | Your go-ahead (spend) |
| B | Approve this proposal and the communications proposal, with changes | You |
| C | Build intake and schema on staging; tests | B |
| D | Solicitor review of §9 and the communications purposes | B (can run alongside C) |
| E | Production Supabase project, the Privacy Policy update, mirror mode | C, D, your go-ahead |
| F | Historical import and reconciliation; cut-over | E, your go-ahead |
| G | Dashboard: overview, demand, acquisition, consent, records, exports | C |
| H | Communications: service emails, preference centre, then campaigns and markets | D, E (see the communications roadmap) |

---

## 12. Decisions for the founder

1. **Formspree bridge:** upgrade for one to two months now (§0)?
2. Approve **Supabase (London, Pro)** with a staging project, or prefer Neon?
3. Approve the **architecture** (§2), including the separate private dashboard app.
4. Approve the **consent mapping** for existing registrations (§6.2), pending the solicitor's
   view on the legacy box.
5. Approve the **migration stages and cut-over criteria** (§6).
6. **Point-in-time recovery** from cut-over (cost in the private note)?
7. Confirm the **Vercel plan** (Pro is needed for commercial use).
8. Approve the **dashboard scope** (§7) and that it's founder-only for now.
9. Send §9 to the **solicitor**, and start the ICO registration.
