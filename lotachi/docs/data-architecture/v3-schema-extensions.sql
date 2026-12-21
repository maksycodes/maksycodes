-- LOTACHI data architecture v3: extensions to phase1-schema.sql
-- ===========================================================================
-- PROPOSAL ONLY. Not run in any LOTACHI environment. Apply after
-- phase1-schema.sql. Checked locally against a throwaway PostgreSQL 16 +
-- PostGIS 3 database with synthetic data only (see v3-smoke-test.sql).
--
-- Adds, for docs/registration-platform-proposal-v3.md and
-- docs/communications-proposal.md:
--   api       the only functions the public website may call
--   security  rate limiting and spam counters (no personal data)
--   jobs      the transactional outbox (notifications that must not be lost)
--   geo       a city gazetteer and market (launch area) management
--   comms     purposes, templates, segments, campaigns, sends, delivery
--             events, suppression
--   and small changes to core and privacy.
--
-- Public repo: structure only. No real data, credentials, prices or fees.
-- On Supabase, extensions live in the `extensions` schema; here they are
-- created in the default schema for the local check.
-- ===========================================================================

create extension if not exists pgcrypto;
create extension if not exists postgis;

create schema if not exists api;
create schema if not exists security;
create schema if not exists jobs;
create schema if not exists geo;
create schema if not exists comms;

-- ---------------------------------------------------------------------------
-- 1. core: idempotent intake, geography, staff
-- ---------------------------------------------------------------------------

-- One browser attempt = one client_submission_id (crypto.randomUUID() made
-- when the form loads). A retried or double-clicked submit returns the same
-- registration instead of creating another.
alter table core.registration
  add column client_submission_id uuid unique,
  add column consent_version      text,
  add column outcome              text not null default 'created'
             check (outcome in ('created','updated_existing','pending_review','imported'));

-- Searchable geography. A generated point (city centroid for consumers)
-- with a GiST index supports "within N km of" segments and demand maps.
alter table core.location
  add column geog geography(point, 4326)
    generated always as (
      case when latitude is not null and longitude is not null
           then st_setsrid(st_makepoint(longitude::float8, latitude::float8), 4326)::geography end
    ) stored;
create index location_geog_idx on core.location using gist (geog);
create index location_area_idx on core.location (country_code, subdivision_code, city);

-- The form's travel bands mapped to kilometres for distance search. The
-- original answer stays in travel_radius; null km means "any distance".
alter table core.consumer_profile
  add column travel_radius_km int check (travel_radius_km is null or travel_radius_km between 0 and 20000);

-- The founder (and later staff) who can sign in to the private ops app.
-- auth_user_id is the Supabase Auth user id (auth.users.id on Supabase).
create table core.staff_member (
  id            uuid primary key default gen_random_uuid(),
  auth_user_id  uuid unique,
  email         citext not null unique,
  display_name  text not null,
  staff_role    text not null check (staff_role in ('founder','ops','analyst')),
  can_send_campaigns boolean not null default false,
  can_export_personal_data boolean not null default false,
  active        boolean not null default true,
  created_at    timestamptz not null default now()
);

-- Optional: the raw submission, kept only during the Formspree migration to
-- debug field mapping. Short retention (proposed 30 days), ops-only.
create table core.submission_raw (
  registration_id  uuid primary key references core.registration(id) on delete cascade,
  payload          jsonb not null,
  purge_after      timestamptz not null default now() + interval '30 days'
);

-- ---------------------------------------------------------------------------
-- 2. privacy: purposes and lawful basis on each record
-- ---------------------------------------------------------------------------

-- Communication purposes are rows in comms.purpose (section 6), so the
-- consent_record purpose check is replaced by a foreign key.
alter table privacy.consent_record drop constraint consent_record_purpose_check;
alter table privacy.consent_record drop constraint consent_record_method_check;
alter table privacy.consent_record
  add constraint consent_record_method_check check (method in (
    'checkbox','service_notice','unsubscribe_link','one_click_unsubscribe','preference_centre',
    'email_request','staff_recorded','bounce_or_complaint','legacy_import','legacy_subscribe_action')),
  -- The basis the record relies on. "consent" rows come from an unticked
  -- box the person ticked; "legitimate_interests" rows record that a notice
  -- was shown and the person hasn't objected. Which basis each purpose
  -- needs is set in comms.purpose.required_basis, on solicitor advice.
  add column basis text not null default 'consent'
    check (basis in ('consent','legitimate_interests','contract','notice_only')),
  add column consent_version text,        -- e.g. 2026-12-19b, or legacy-single-box
  add column source text;                 -- form or placement, e.g. model_form, footer_updates

-- ---------------------------------------------------------------------------
-- 3. security: rate limits and spam counters (hashed keys, short-lived)
-- ---------------------------------------------------------------------------

-- Keys are HMAC hashes made in the API route (IP address, normalised email),
-- never the raw values. Rows older than a day are purged.
create table security.rate_bucket (
  bucket        text not null,              -- e.g. 'ip:register', 'email:register'
  key_hash      text not null,
  window_start  timestamptz not null,
  hits          int not null default 0,
  primary key (bucket, key_hash, window_start)
);

-- Counts only, for the dashboard's spam panel. No payloads, no IPs.
create table security.intake_event (
  id         bigint generated always as identity primary key,
  journey    text not null,
  outcome    text not null check (outcome in ('accepted','honeypot','too_fast','rate_limited','invalid','bot_check_failed','duplicate_retry')),
  at         timestamptz not null default now()
);

-- Returns true if the call is allowed. Fixed window; fine at this scale.
create function security.hit(p_bucket text, p_key_hash text, p_limit int, p_window interval)
returns boolean language plpgsql security definer set search_path = security, pg_temp as $$
declare
  w timestamptz := to_timestamp(floor(extract(epoch from now()) / extract(epoch from p_window)) * extract(epoch from p_window));
  n int;
begin
  insert into security.rate_bucket as rb (bucket, key_hash, window_start, hits)
  values (p_bucket, p_key_hash, w, 1)
  on conflict (bucket, key_hash, window_start) do update set hits = rb.hits + 1
  returning hits into n;
  return n <= p_limit;
end $$;

-- ---------------------------------------------------------------------------
-- 4. jobs: transactional outbox
-- ---------------------------------------------------------------------------

-- Written in the SAME transaction as the registration, so a registration
-- can never exist without its notification job, and a notification failure
-- can never lose the registration. A worker sends, retries with backoff and
-- marks the row; after max_attempts it is 'dead' and shown on the dashboard.
create table jobs.outbox (
  id               bigint generated always as identity primary key,
  kind             text not null check (kind in (
                     'founder_notification','welcome_email','provider_ack','brand_ack','contact_ack',
                     'formspree_mirror','esp_contact_sync','esp_suppression_sync','campaign_batch')),
  idempotency_key  text not null unique,     -- e.g. welcome_email:<registration id>
  registration_id  uuid references core.registration(id) on delete cascade,
  person_id        uuid references core.person(id) on delete cascade,
  payload          jsonb not null default '{}',  -- references and flags, not answers
  status           text not null default 'pending' check (status in ('pending','sending','sent','failed','dead','cancelled')),
  attempts         int not null default 0,
  max_attempts     int not null default 8,
  next_attempt_at  timestamptz not null default now(),
  locked_until     timestamptz,
  last_error       text,
  created_at       timestamptz not null default now(),
  sent_at          timestamptz
);
create index outbox_due_idx on jobs.outbox (next_attempt_at) where status in ('pending','failed');

-- Claim a batch safely from several workers at once.
create function jobs.claim(p_limit int default 20)
returns setof jobs.outbox language sql security definer set search_path = jobs, pg_temp as $$
  update jobs.outbox o set status = 'sending', attempts = o.attempts + 1,
         locked_until = now() + interval '2 minutes'
  where o.id in (
    select id from jobs.outbox
    where status in ('pending','failed') and next_attempt_at <= now()
       or (status = 'sending' and locked_until < now())
    order by next_attempt_at
    limit p_limit
    for update skip locked)
  returning o.*;
$$;

create function jobs.finish(p_id bigint, p_ok boolean, p_error text default null)
returns void language sql security definer set search_path = jobs, pg_temp as $$
  update jobs.outbox set
    status = case when p_ok then 'sent' when attempts >= max_attempts then 'dead' else 'failed' end,
    sent_at = case when p_ok then now() end,
    last_error = p_error,
    locked_until = null,
    -- exponential backoff: 1, 2, 4 ... minutes, capped at 6 hours
    next_attempt_at = now() + least(interval '6 hours', interval '1 minute' * power(2, attempts - 1))
  where id = p_id;
$$;

-- ---------------------------------------------------------------------------
-- 5. geo: gazetteer and markets
-- ---------------------------------------------------------------------------

-- Loaded from GeoNames (the same source as the site's city search).
create table geo.city (
  geoname_id        bigint primary key,
  name              text not null,
  ascii_name        text,
  country_code      char(2) not null,
  subdivision_code  text,
  population        int,
  point             geography(point, 4326) not null,
  timezone          text
);
create index geo_city_point_idx on geo.city using gist (point);
create index geo_city_country_idx on geo.city (country_code, subdivision_code);

-- A market is an area LOTACHI may launch in: a country, a region, a city,
-- or a centre point plus radius (e.g. "London and Essex").
create table geo.market (
  id                uuid primary key default gen_random_uuid(),
  key               text not null unique,                -- e.g. gb-london-essex
  name              text not null,
  kind              text not null check (kind in ('country','subdivision','city','radius')),
  country_code      char(2) not null,
  subdivision_codes text[] not null default '{}',
  city_geoname_ids  bigint[] not null default '{}',
  centre            geography(point, 4326),
  radius_km         int check (radius_km is null or radius_km between 1 and 1000),
  status            text not null default 'collecting_interest' check (status in (
                      'collecting_interest','under_consideration','preparing_for_launch',
                      'pilot_active','marketplace_live','temporarily_paused')),
  public_note       text,
  created_at        timestamptz not null default now(),
  check (kind <> 'radius' or (centre is not null and radius_km is not null))
);

create table geo.market_status_change (
  id            uuid primary key default gen_random_uuid(),
  market_id     uuid not null references geo.market(id) on delete cascade,
  from_status   text,
  to_status     text not null,
  reason        text,
  changed_by    uuid not null references core.staff_member(id),
  changed_at    timestamptz not null default now(),
  draft_campaign_id uuid                 -- set when an announcement draft is created
);

-- Is a location inside a market?
create function geo.location_in_market(p_location_id uuid, p_market_id uuid)
returns boolean language sql stable set search_path = geo, core, public, pg_temp as $$
  select case m.kind
    when 'country'     then l.country_code = m.country_code
    when 'subdivision' then l.country_code = m.country_code and l.subdivision_code = any(m.subdivision_codes)
    when 'city'        then l.geoname_id = any(m.city_geoname_ids)
    when 'radius'      then l.geog is not null and st_dwithin(l.geog, m.centre, m.radius_km * 1000)
  end
  from core.location l, geo.market m
  where l.id = p_location_id and m.id = p_market_id;
$$;

-- ---------------------------------------------------------------------------
-- 6. comms: purposes, templates, segments, campaigns, sends, suppression
-- ---------------------------------------------------------------------------

-- One row per communication purpose. `required_basis` is what a person's
-- latest record for the purpose must rest on for them to be eligible.
-- `also_satisfied_by` lets a legacy purpose count, ONLY if the solicitor
-- confirms it (empty by default: nothing is inferred).
create table comms.purpose (
  key                text primary key,
  category           text not null check (category in ('service','marketing','sponsored')),
  label              text not null,
  required_basis     text[] not null,
  also_satisfied_by  text[] not null default '{}',
  active             boolean not null default true,
  description        text
);

insert into comms.purpose (key, category, label, required_basis, active, description) values
  ('privacy_ack',        'service',   'Privacy notice acknowledged', '{notice_only}', true, 'A record that the notice was shown, not consent'),
  ('age_18_declaration', 'service',   '18+ self-declaration',        '{notice_only}', true, 'Self-declared, never "verified"'),
  ('service_contact',    'service',   'About my registration or enquiry', '{legitimate_interests,contract}', true, 'Confirmations, replies, pilot logistics'),
  ('news_updates',       'marketing', 'LOTACHI news and updates',    '{consent}', true, 'Founder updates, development news'),
  ('area_launch',        'marketing', 'Tell me when LOTACHI comes to my area', '{consent}', true, 'Market announcements'),
  ('opportunity_alerts', 'marketing', 'Opportunities that match me', '{legitimate_interests,consent}', true,
     'Basis to be confirmed by the solicitor; if consent is required, set required_basis to {consent}'),
  ('provider_updates',   'marketing', 'Updates for providers',       '{consent}', true, 'B2B; sole traders are individual subscribers under PECR'),
  ('brand_updates',      'marketing', 'Updates for brands and manufacturers', '{consent}', true, 'B2B'),
  ('research_contact',   'marketing', 'Research invitations',        '{consent}', true, 'Interviews and surveys'),
  ('sponsored_offers',   'sponsored', 'Sponsored offers (not active)', '{consent}', false, 'Phase 3 only, separate screen, after solicitor review and a DPIA'),
  ('legacy_opportunities_and_updates', 'marketing', 'Legacy combined box (before 19 Dec 2026)', '{consent}', false,
     'Stored as given; not mapped to any current purpose unless the solicitor confirms');

alter table privacy.consent_record
  add constraint consent_record_purpose_fk foreign key (purpose) references comms.purpose(key);

-- Effective permission per person and purpose, honouring required_basis and
-- the suppression list. Used by every send.
create table comms.suppression (
  email_hash   text primary key,               -- hmac/sha256 of the normalised email
  reason       text not null check (reason in ('unsubscribed_all','hard_bounce','spam_complaint','manual','erased')),
  source       text not null,                  -- 'webhook:<provider>', 'ops', 'erasure'
  created_at   timestamptz not null default now()
);

create function comms.email_hash(p_email text)
returns text language sql immutable set search_path = extensions, public, pg_temp as $$
  -- In production: an HMAC with a secret pepper held in Supabase Vault.
  select encode(digest(lower(btrim(p_email)), 'sha256'), 'hex');
$$;

create view comms.v_permission_current as
select c.person_id, p.key as purpose, p.category,
       (c.granted and c.basis = any(p.required_basis)) as permitted,
       c.basis, c.captured_at, c.consent_version, c.method
from comms.purpose p
join privacy.v_consent_current v on v.purpose = p.key
join privacy.consent_record c
  on c.person_id = v.person_id and c.purpose = v.purpose and c.captured_at = v.captured_at and c.granted = v.granted;

create table comms.template (
  id           uuid primary key default gen_random_uuid(),
  key          text not null,                  -- e.g. welcome_registration
  version      int not null,
  purpose      text not null references comms.purpose(key),
  subject      text not null,
  preheader    text,
  html         text not null,
  text_body    text not null,
  status       text not null default 'draft' check (status in ('draft','approved','retired')),
  approved_by  uuid references core.staff_member(id),
  approved_at  timestamptz,
  created_at   timestamptz not null default now(),
  unique (key, version)
);

-- Saved recipient rules. A JSON document with allowlisted keys only
-- (see comms.segment_members); never raw SQL from the dashboard.
create table comms.segment (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  definition   jsonb not null,
  created_by   uuid references core.staff_member(id),
  created_at   timestamptz not null default now()
);

create table comms.campaign (
  id              uuid primary key default gen_random_uuid(),
  key             text not null unique,        -- used as utm_campaign
  name            text not null,
  purpose         text not null references comms.purpose(key),
  template_id     uuid not null references comms.template(id),
  segment_definition jsonb not null,           -- frozen copy at approval
  market_id       uuid references geo.market(id),
  market_status   text,                        -- for launch announcements
  status          text not null default 'draft' check (status in (
                    'draft','pending_approval','approved','scheduled','sending','sent','cancelled','failed')),
  estimated_recipients int,
  approved_recipient_count int,                -- count shown at approval time
  test_sent_at    timestamptz,
  approved_by     uuid references core.staff_member(id),
  approved_at     timestamptz,
  scheduled_for   timestamptz,
  created_by      uuid references core.staff_member(id),
  created_at      timestamptz not null default now(),
  sent_at         timestamptz,
  -- Nothing sends without an approval, and approval needs a test send.
  check (status not in ('approved','scheduled','sending','sent') or (approved_by is not null and test_sent_at is not null))
);

-- A launch announcement can be created once per market and status.
create unique index campaign_one_announcement
  on comms.campaign (market_id, market_status)
  where market_id is not null and status <> 'cancelled';

-- One row per person per campaign: the duplicate-send guard.
create table comms.campaign_recipient (
  campaign_id     uuid not null references comms.campaign(id) on delete cascade,
  person_id       uuid not null references core.person(id) on delete cascade,
  consent_record_id uuid references privacy.consent_record(id),  -- the permission relied on
  status          text not null default 'queued' check (status in ('queued','skipped','sent','delivered','bounced','complained','failed')),
  skip_reason     text,
  message_id      uuid,
  primary key (campaign_id, person_id)
);

-- Never tell the same person twice that the same market reached the same
-- status, even across campaigns.
create table comms.market_notification (
  person_id   uuid not null references core.person(id) on delete cascade,
  market_id   uuid not null references geo.market(id) on delete cascade,
  status      text not null,
  campaign_id uuid not null references comms.campaign(id),
  notified_at timestamptz not null default now(),
  primary key (person_id, market_id, status)
);

-- Every email sent, transactional or campaign.
create table comms.message (
  id                   uuid primary key default gen_random_uuid(),
  idempotency_key      text not null unique,   -- also sent to the provider's API
  person_id            uuid references core.person(id) on delete set null,
  purpose              text not null references comms.purpose(key),
  template_id          uuid references comms.template(id),
  campaign_id          uuid references comms.campaign(id),
  stream               text not null check (stream in ('transactional','marketing')),
  provider             text not null,          -- e.g. resend
  provider_message_id  text unique,
  status               text not null default 'queued' check (status in ('queued','sent','delivered','bounced','complained','failed','suppressed')),
  created_at           timestamptz not null default now(),
  sent_at              timestamptz
);

-- Verified webhook events, stored once (provider_event_id is unique).
create table comms.delivery_event (
  id                 bigint generated always as identity primary key,
  provider           text not null,
  provider_event_id  text not null,
  provider_message_id text,
  event              text not null check (event in ('sent','delivered','delivery_delayed','bounced','complained','opened','clicked','unsubscribed','failed')),
  bounce_type        text,
  occurred_at        timestamptz not null,
  received_at        timestamptz not null default now(),
  processed_at       timestamptz,
  unique (provider, provider_event_id)
);

-- Allowlisted segment rules -> eligible people for a purpose.
-- Keys: countries[], subdivisions[], city_ids[], near {lat,lng,km},
-- market_id, roles[], categories[], availability[], notice[], price[],
-- registered_from, registered_to. Clinical data is not reachable from here.
create function comms.segment_members(p_def jsonb, p_purpose text)
returns table (person_id uuid, email text, first_name text, consent_record_id uuid)
language sql stable security definer set search_path = comms, core, privacy, geo, public, pg_temp as $$
  with perm as (
    select v.person_id, c.id as consent_record_id
    from comms.purpose p
    join privacy.v_consent_current v
      on v.purpose = p.key or v.purpose = any(p.also_satisfied_by)
    join privacy.consent_record c
      on c.person_id = v.person_id and c.purpose = v.purpose and c.captured_at = v.captured_at and c.granted = v.granted
    where p.key = p_purpose and p.active and c.granted
      and (c.basis = any(p.required_basis) or v.purpose = any(p.also_satisfied_by))
  )
  select distinct on (pe.id) pe.id, e.email::text, pe.first_name, perm.consent_record_id
  from perm
  join core.person pe on pe.id = perm.person_id and pe.deleted_at is null and pe.merged_into_id is null
  join core.person_email e on e.person_id = pe.id and e.is_primary
  where not exists (select 1 from comms.suppression s where s.email_hash = comms.email_hash(e.email))
    and (not p_def ? 'roles' or exists (
          select 1 from core.person_role r where r.person_id = pe.id
            and r.role = any(array(select jsonb_array_elements_text(p_def->'roles')))))
    and (not p_def ? 'registered_from' or pe.created_at >= (p_def->>'registered_from')::timestamptz)
    and (not p_def ? 'registered_to'   or pe.created_at <  (p_def->>'registered_to')::timestamptz)
    and (not (p_def ?| array['countries','subdivisions','city_ids','near','market_id']) or exists (
          select 1 from core.consumer_location cl
          join core.location l on l.id = cl.location_id
          left join core.consumer_profile cp on cp.person_id = cl.person_id
          where cl.person_id = pe.id
            and (not p_def ? 'countries' or l.country_code = any(array(select jsonb_array_elements_text(p_def->'countries'))))
            and (not p_def ? 'subdivisions' or l.subdivision_code = any(array(select jsonb_array_elements_text(p_def->'subdivisions'))))
            and (not p_def ? 'city_ids' or l.geoname_id = any(array(select (jsonb_array_elements_text(p_def->'city_ids'))::bigint)))
            and (not p_def ? 'market_id' or geo.location_in_market(l.id, (p_def->>'market_id')::uuid))
            and (not p_def ? 'near' or (l.geog is not null and st_dwithin(
                   l.geog,
                   st_setsrid(st_makepoint((p_def->'near'->>'lng')::float8, (p_def->'near'->>'lat')::float8), 4326)::geography,
                   -- the area's radius plus the person's own travel distance (when stated)
                   ((p_def->'near'->>'km')::float8 + coalesce(cp.travel_radius_km, 0)) * 1000)))
        )
        -- organisations: their locations count for provider and brand contacts
        or exists (
          select 1 from core.organisation_member om
          join core.organisation_location ol on ol.organisation_id = om.organisation_id
          join core.location l on l.id = ol.location_id
          where om.person_id = pe.id and om.status = 'active'
            and (not p_def ? 'countries' or l.country_code = any(array(select jsonb_array_elements_text(p_def->'countries'))))
            and (not p_def ? 'market_id' or geo.location_in_market(l.id, (p_def->>'market_id')::uuid))
        ))
    and (not p_def ? 'categories' or exists (
          select 1 from core.consumer_interest ci where ci.person_id = pe.id
            and ci.category = any(array(select jsonb_array_elements_text(p_def->'categories')))))
    and (not p_def ? 'availability' or exists (
          select 1 from core.consumer_profile cp where cp.person_id = pe.id
            and cp.availability && array(select jsonb_array_elements_text(p_def->'availability'))))
    and (not p_def ? 'notice' or exists (
          select 1 from core.consumer_profile cp where cp.person_id = pe.id
            and cp.shortest_notice = any(array(select jsonb_array_elements_text(p_def->'notice')))))
    and (not p_def ? 'price' or exists (
          select 1 from core.consumer_profile cp where cp.person_id = pe.id
            and cp.price_comfort = any(array(select jsonb_array_elements_text(p_def->'price')))))
  order by pe.id, perm.consent_record_id;
$$;

-- Changing a market's status records the change and, for announcement
-- statuses, creates a DRAFT campaign only. Nothing is sent: a person must
-- preview, send a test and approve it in the ops app.
create function geo.set_market_status(p_market_id uuid, p_to text, p_staff uuid, p_reason text, p_template_id uuid default null)
returns uuid language plpgsql security definer set search_path = geo, comms, core, pg_temp as $$
declare
  m geo.market;
  chg uuid;
  camp uuid;
begin
  select * into m from geo.market where id = p_market_id for update;
  if not found then raise exception 'market not found'; end if;
  if m.status = p_to then return null; end if;

  insert into geo.market_status_change (market_id, from_status, to_status, reason, changed_by)
  values (m.id, m.status, p_to, p_reason, p_staff) returning id into chg;
  update geo.market set status = p_to where id = m.id;

  if p_template_id is not null and p_to in ('preparing_for_launch','pilot_active','marketplace_live') then
    insert into comms.campaign (key, name, purpose, template_id, segment_definition, market_id, market_status, created_by)
    values (m.key || '-' || replace(p_to, '_', '-'), m.name || ': ' || replace(p_to, '_', ' '), 'area_launch',
            p_template_id, jsonb_build_object('market_id', m.id), m.id, p_to, p_staff)
    on conflict do nothing
    returning id into camp;
    update geo.market_status_change set draft_campaign_id = camp where id = chg;
  end if;
  return camp;
end $$;

-- Withdraw one purpose (or all marketing) from an unsubscribe link or the
-- preference centre. Appends records; never updates or deletes.
create function comms.withdraw(p_person uuid, p_purpose text, p_method text, p_wording uuid)
returns void language plpgsql security definer set search_path = comms, privacy, core, pg_temp as $$
begin
  insert into privacy.consent_record (person_id, purpose, granted, wording_id, method, basis, source)
  select p_person, p.key, false, p_wording, p_method, 'consent', 'email'
  from comms.purpose p
  where (p_purpose = 'all_marketing' and p.category in ('marketing','sponsored')) or p.key = p_purpose;

  if p_purpose = 'all_marketing' then
    insert into comms.suppression (email_hash, reason, source)
    select comms.email_hash(e.email), 'unsubscribed_all', p_method
    from core.person_email e where e.person_id = p_person
    on conflict (email_hash) do nothing;
  end if;

  insert into jobs.outbox (kind, idempotency_key, person_id, payload)
  values ('esp_suppression_sync', 'suppress:' || p_person || ':' || p_purpose || ':' || extract(epoch from now()),
          p_person, jsonb_build_object('purpose', p_purpose));
end $$;

-- ---------------------------------------------------------------------------
-- 7. api: the public website's only entry point (worked example: Chi Chi)
-- ---------------------------------------------------------------------------

-- Validation is done twice: in the API route (zod, shared with the form)
-- and here (constraints and these checks). Returns a reference the success
-- screen can show; the same response whether or not the email was known.
create function api.register_chi_chi(p jsonb)
returns jsonb language plpgsql security definer set search_path = core, privacy, jobs, comms, public, pg_temp as $$
declare
  v_sub      uuid := (p->>'client_submission_id')::uuid;
  v_email    text := lower(btrim(p->>'email'));
  v_existing core.registration;
  v_person   uuid;
  v_reg      uuid;
  v_loc      uuid;
  v_known    boolean := false;
  v_wording  uuid;
  v_outcome  text;
begin
  -- 1. Idempotent retry: same browser attempt, same answer.
  select * into v_existing from core.registration where client_submission_id = v_sub;
  if found then
    return jsonb_build_object('ok', true, 'reference', v_existing.id, 'retry', true);
  end if;

  if v_email is null or v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or length(v_email) > 254 then
    raise exception 'invalid email' using errcode = '22023';
  end if;
  if coalesce((p->>'age_confirmed')::boolean, false) is not true
     or coalesce((p->>'privacy_acknowledged')::boolean, false) is not true then
    raise exception 'required declarations missing' using errcode = '22023';
  end if;

  -- 2. Known email? Never overwrite or reveal: hold the new answers for review.
  select person_id into v_person from core.person_email where email = v_email;
  v_known := found;

  if not v_known then
    insert into core.person (first_name, country_code)
    values (left(btrim(p->>'first_name'), 80), upper(p->>'country_code'))
    returning id into v_person;
    insert into core.person_email (person_id, email, is_primary) values (v_person, v_email, true);
    if nullif(p->>'mobile_e164', '') is not null then
      insert into core.person_phone (person_id, phone_e164, is_primary) values (v_person, p->>'mobile_e164', true);
    end if;
  end if;

  insert into core.person_role (person_id, role) values (v_person, 'chi_chi') on conflict do nothing;

  v_outcome := case when v_known then 'pending_review' else 'created' end;
  insert into core.registration (journey, form_version, person_id, source, client_submission_id, consent_version, outcome)
  values ('chi_chi', p->>'form_version', v_person, 'web', v_sub, p->>'consent_version', v_outcome)
  returning id into v_reg;

  if v_known then
    -- Possible different person sharing an email is flagged, never merged.
    insert into core.pending_update (person_id, journey, payload) values (v_person, 'chi_chi', p - 'client_submission_id');
  else
    insert into core.consumer_profile (person_id, age_18_declared_at, travel_radius, travel_radius_km,
                                       availability, shortest_notice, price_comfort)
    values (v_person, now(), p->>'travel_distance', nullif(p->>'travel_radius_km', '')::int,
            case when jsonb_typeof(p->'availability') = 'array'
                 then array(select jsonb_array_elements_text(p->'availability')) else '{}' end,
            p->>'minimum_notice', nullif(p->>'price_comfort', ''));

    insert into core.location (country_code, region_name, subdivision_code, city, geoname_id, postcode, latitude, longitude, source)
    values (upper(p->>'country_code'), p->>'region', nullif(p->>'subdivision_code', ''), p->>'city',
            nullif(p->>'city_geoname_id', '')::bigint,
            nullif(p->>'postcode_outward', ''),          -- outward part only: the API strips the rest
            nullif(p->>'latitude', '')::numeric, nullif(p->>'longitude', '')::numeric,
            case when nullif(p->>'city_geoname_id', '') is null then 'user_entered' else 'geonames' end)
    returning id into v_loc;
    insert into core.consumer_location (person_id, location_id, kind) values (v_person, v_loc, 'home');

    insert into core.consumer_interest (person_id, category)
    select v_person, c from jsonb_array_elements_text(
      case when jsonb_typeof(p->'category_ids') = 'array' then p->'category_ids' else '[]' end) c
    on conflict do nothing;
  end if;

  insert into core.acquisition_touch (registration_id, touch, utm_source, utm_medium, utm_campaign, utm_term, utm_content, heard_about)
  values (v_reg, 'last', p->>'utm_source', p->>'utm_medium', p->>'utm_campaign', p->>'utm_term', p->>'utm_content', p->>'heard_about_us');

  -- 3. Consent: exactly what was shown, nothing inferred.
  select id into v_wording from privacy.consent_wording where purpose = 'privacy_ack' and version = p->>'consent_version';
  if v_wording is null then raise exception 'unknown consent version %', p->>'consent_version'; end if;
  insert into privacy.consent_record (person_id, purpose, granted, wording_id, method, basis, consent_version, source, source_registration_id)
  values (v_person, 'privacy_ack', true, v_wording, 'checkbox', 'notice_only', p->>'consent_version', 'model_form', v_reg);

  select id into v_wording from privacy.consent_wording where purpose = 'age_18_declaration' and version = p->>'consent_version';
  insert into privacy.consent_record (person_id, purpose, granted, wording_id, method, basis, consent_version, source, source_registration_id)
  values (v_person, 'age_18_declaration', true, v_wording, 'checkbox', 'notice_only', p->>'consent_version', 'model_form', v_reg);

  -- The service notice ("we'll email you about your registration and about
  -- opportunities that match"): recorded as a notice, basis per solicitor.
  select id into v_wording from privacy.consent_wording where purpose = 'service_contact' and version = p->>'consent_version';
  insert into privacy.consent_record (person_id, purpose, granted, wording_id, method, basis, consent_version, source, source_registration_id)
  values (v_person, 'service_contact', true, v_wording, 'service_notice', 'legitimate_interests', p->>'consent_version', 'model_form', v_reg),
         (v_person, 'opportunity_alerts', true, v_wording, 'service_notice', 'legitimate_interests', p->>'consent_version', 'model_form', v_reg);

  -- The optional box (2026-12-19b) covers two purposes in one sentence, so
  -- it creates two records pointing at the same wording. Unticked = no row.
  if coalesce((p->>'marketing_opt_in')::boolean, false) then
    select id into v_wording from privacy.consent_wording where purpose = 'news_updates' and version = p->>'consent_version';
    insert into privacy.consent_record (person_id, purpose, granted, wording_id, method, basis, consent_version, source, source_registration_id)
    values (v_person, 'news_updates', true, v_wording, 'checkbox', 'consent', p->>'consent_version', 'model_form', v_reg),
           (v_person, 'area_launch',  true, v_wording, 'checkbox', 'consent', p->>'consent_version', 'model_form', v_reg);
  end if;

  -- 4. Notifications go in the same transaction (outbox).
  insert into jobs.outbox (kind, idempotency_key, registration_id, person_id, payload) values
    ('founder_notification', 'founder:' || v_reg, v_reg, v_person, jsonb_build_object('journey', 'chi_chi', 'outcome', v_outcome)),
    ('welcome_email',        'welcome:' || v_person, v_reg, v_person, '{}')
  on conflict (idempotency_key) do nothing;     -- one welcome per person, ever

  return jsonb_build_object('ok', true, 'reference', v_reg, 'retry', false);
end $$;

-- The homepage counter: unique, live Chi Chis, read through a function.
create function api.chi_chi_count()
returns bigint language sql stable security definer set search_path = core, pg_temp as $$
  select count(*) from core.person_role r
  join core.person p on p.id = r.person_id and p.deleted_at is null and p.merged_into_id is null
  where r.role = 'chi_chi';
$$;

-- ---------------------------------------------------------------------------
-- 8. Dashboard views (aggregates; ops app reads these)
-- ---------------------------------------------------------------------------

create view core.v_registrations_daily as
select date_trunc('day', received_at)::date as day, journey, source, count(*) as registrations,
       count(*) filter (where outcome = 'created') as new_people
from core.registration group by 1, 2, 3;

create view core.v_acquisition as
select r.journey, coalesce(a.utm_source, '(none)') as utm_source, coalesce(a.utm_medium, '(none)') as utm_medium,
       coalesce(a.utm_campaign, '(none)') as utm_campaign, coalesce(a.heard_about, '(not asked)') as heard_about,
       count(*) as registrations
from core.registration r left join core.acquisition_touch a on a.registration_id = r.id
group by 1, 2, 3, 4, 5;

create view comms.v_permission_summary as
select purpose, category, count(*) filter (where permitted) as permitted, count(*) filter (where not permitted) as not_permitted
from comms.v_permission_current group by 1, 2;

-- ---------------------------------------------------------------------------
-- 9. Roles and grants (additions to phase1-schema.sql)
-- ---------------------------------------------------------------------------

do $$ begin
  create role ops_app nologin;        -- the private dashboard's server code
  create role comms_worker nologin;   -- outbox and campaign sender
exception when duplicate_object then null; end $$;

revoke all on all tables in schema api, security, jobs, geo, comms from public;
revoke all on all functions in schema api, security, jobs, geo, comms from public;

-- The public website: two functions, nothing else.
grant usage on schema api to web_intake;
grant execute on function api.register_chi_chi(jsonb), api.chi_chi_count() to web_intake;
grant usage on schema security to web_intake;
grant execute on function security.hit(text, text, int, interval) to web_intake;

-- The worker: claim and finish jobs, read what it needs to address an email.
grant usage on schema jobs, comms, core to comms_worker;
grant execute on function jobs.claim(int), jobs.finish(bigint, boolean, text) to comms_worker;
grant execute on function comms.segment_members(jsonb, text) to comms_worker;
grant select on core.person, core.person_email to comms_worker;
grant select, insert, update on comms.message, comms.campaign_recipient, comms.delivery_event, comms.market_notification to comms_worker;
grant select, update on comms.campaign to comms_worker;
grant select on comms.template, comms.purpose to comms_worker;
grant insert on comms.suppression to comms_worker;

-- The ops app: aggregates and admin workflows. Personal-data reads go
-- through audited functions in the build (not shown); no clinical, no audiences.
grant usage on schema core, privacy, comms, geo, jobs, security to ops_app;
grant select on core.v_registrations_daily, core.v_acquisition, core.v_demand_by_area, comms.v_permission_summary to ops_app;
grant select, insert, update on comms.template, comms.segment, comms.campaign, geo.market to ops_app;
grant select on geo.market_status_change, comms.message, comms.delivery_event, comms.suppression, jobs.outbox, security.intake_event to ops_app;
grant execute on function geo.set_market_status(uuid, text, uuid, text, uuid), comms.segment_members(jsonb, text), comms.withdraw(uuid, text, text, uuid) to ops_app;
