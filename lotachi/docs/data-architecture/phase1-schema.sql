-- LOTACHI: Phase 1 schema (early access minimum backend)
-- PROPOSAL FOR REVIEW: see docs/data-architecture-proposal.md. Not run in any
-- environment. Contains structure only: no data, no credentials, no prices.
--
-- Conventions: uuid keys; text + CHECK for enumerations; money in bigint
-- minor units + ISO 4217 code; timestamptz everywhere; ISO 3166 countries.

create extension if not exists citext;

create schema if not exists core;
create schema if not exists privacy;
create schema if not exists prefs;
-- Created empty in Phase 1 so permission boundaries exist from day one.
create schema if not exists ops;
create schema if not exists billing;
create schema if not exists clinical;
create schema if not exists audiences;
create schema if not exists growth;

-- ---------------------------------------------------------------------------
-- Identity
-- ---------------------------------------------------------------------------

create table core.person (
  id               uuid primary key default gen_random_uuid(),
  first_name       text,
  full_name        text,
  country_code     char(2),
  timezone         text,                       -- IANA, e.g. Europe/London
  locale           text,
  merged_into_id   uuid references core.person(id),
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  deleted_at       timestamptz
);

create table core.person_email (
  id           uuid primary key default gen_random_uuid(),
  person_id    uuid not null references core.person(id) on delete cascade,
  email        citext not null unique,         -- trimmed + lower-cased on write
  is_primary   boolean not null default false,
  verified_at  timestamptz,
  created_at   timestamptz not null default now()
);
create unique index person_email_one_primary on core.person_email(person_id) where is_primary;

create table core.person_phone (
  id          uuid primary key default gen_random_uuid(),
  person_id   uuid not null references core.person(id) on delete cascade,
  phone_e164  text not null,
  is_primary  boolean not null default false,
  created_at  timestamptz not null default now()
);

-- A role records what someone registered as. It is NOT a login: auth
-- accounts arrive in Phase 3 as a separate table.
create table core.person_role (
  person_id   uuid not null references core.person(id) on delete cascade,
  role        text not null check (role in ('chi_chi','provider_contact','brand_contact','subscriber','staff')),
  status      text not null default 'registered' check (status in ('registered','active','paused','ended')),
  created_at  timestamptz not null default now(),
  primary key (person_id, role)
);

-- ---------------------------------------------------------------------------
-- Locations (shared by consumers and organisations)
-- ---------------------------------------------------------------------------

create table core.location (
  id                uuid primary key default gen_random_uuid(),
  country_code      char(2) not null,          -- ISO 3166-1 alpha-2
  subdivision_code  text,                      -- ISO 3166-2, e.g. US-NY
  region_name       text,
  city              text,
  geoname_id        bigint,
  postcode          text,                      -- consumers: outward/district part only
  latitude          numeric(8,5),              -- consumers: city centroid only
  longitude         numeric(8,5),
  timezone          text,                      -- IANA
  currency_code     char(3),                   -- ISO 4217, defaulted from country
  source            text not null default 'user_entered' check (source in ('geonames','user_entered','import')),
  created_at        timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Consumers (matching data lives here; optional preferences live in prefs)
-- ---------------------------------------------------------------------------

create table core.consumer_profile (
  person_id           uuid primary key references core.person(id) on delete cascade,
  age_18_declared_at  timestamptz,             -- self-declaration, never "verified"
  age_wording_id      uuid,                    -- fk added after privacy.consent_wording
  travel_radius       text,
  availability        text[] not null default '{}',
  shortest_notice     text,
  price_comfort       text check (price_comfort in ('free_only','free_or_low_cost','open_to_discounted')),
  profile_stage       text not null default 'joined'
                      check (profile_stage in ('joined','preferences_partial','preferences_complete','incomplete_import')),
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create table core.consumer_location (
  person_id    uuid not null references core.consumer_profile(person_id) on delete cascade,
  location_id  uuid not null references core.location(id),
  kind         text not null check (kind in ('home','preferred')),
  primary key (person_id, location_id, kind)
);

create table core.consumer_interest (
  person_id    uuid not null references core.consumer_profile(person_id) on delete cascade,
  category     text not null,
  subcategory  text not null default '',
  created_at   timestamptz not null default now(),
  primary key (person_id, category, subcategory)
);

-- Optional preferences for personalisation and (Phase 3, consent-gated)
-- Audiences. Table exists from Phase 1; nothing collects into it yet.
create table prefs.consumer_preference (
  id          uuid primary key default gen_random_uuid(),
  person_id   uuid not null references core.person(id) on delete cascade,
  kind        text not null check (kind in ('beauty_interest','product_category','favourite_brand','budget_band','wishlist_treatment')),
  value       text not null,
  source      text not null default 'self_declared' check (source = 'self_declared'),
  created_at  timestamptz not null default now(),
  deleted_at  timestamptz
);

-- ---------------------------------------------------------------------------
-- Organisations (providers and brands, incl. unincorporated independents)
-- ---------------------------------------------------------------------------

create table core.organisation (
  id               uuid primary key default gen_random_uuid(),
  org_type         text not null check (org_type in (
                     'training_academy','college','salon','clinic','salon_or_clinic',
                     'independent_professional','educator','manufacturer','distributor',
                     'professional_brand','other')),
  legal_form       text not null default 'unknown' check (legal_form in (
                     'individual','partnership','limited_company','llp','charity','public_body','other','unknown')),
  trading_name     text not null,              -- an independent may use their own name
  legal_name       text,
  company_number   text,
  website          text,
  website_domain   text,                       -- normalised, for duplicate checks
  country_code     char(2),
  default_currency char(3),
  tech_maturity    text check (tech_maturity in ('A','B','C')),
  programme        text not null check (programme in ('london_pilot','international_partner_interest','brand_discovery')),
  status           text not null default 'interest' check (status in ('interest','pilot_applicant','pilot_active','paused','ended')),
  merged_into_id   uuid references core.organisation(id),
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index organisation_domain_idx on core.organisation(website_domain);

-- Many-to-many: one person can represent several organisations; one
-- organisation can have several contacts and decision-makers.
create table core.organisation_member (
  organisation_id          uuid not null references core.organisation(id) on delete cascade,
  person_id                uuid not null references core.person(id) on delete cascade,
  job_title                text,
  member_role              text not null default 'authorised_contact' check (member_role in (
                             'owner','decision_maker','authorised_contact','model_coordinator','educator','admin')),
  decision_authority       text check (decision_authority in ('can_approve','shared','can_recommend','someone_else','unsure')),
  is_primary_contact       boolean not null default false,
  status                   text not null default 'active' check (status in ('pending_confirmation','active','removed')),
  added_via                text not null default 'self_registered' check (added_via in ('self_registered','named_by_colleague','staff')),
  authorised_by_person_id  uuid references core.person(id),
  authorised_at            timestamptz,
  created_at               timestamptz not null default now(),
  primary key (organisation_id, person_id)
);

create table core.organisation_location (
  organisation_id  uuid not null references core.organisation(id) on delete cascade,
  location_id      uuid not null references core.location(id),
  kind             text not null check (kind in ('treatment','training','event','office')),
  is_primary       boolean not null default false,
  primary key (organisation_id, location_id, kind)
);

create table core.provider_profile (
  organisation_id            uuid primary key references core.organisation(id) on delete cascade,
  categories                 text[] not null default '{}',
  purposes                   text[] not null default '{}',
  models_per_month           text,
  requirements_next_30_days  text,
  urgent_value               text,
  hardest_to_fill            text,
  fill_difficulty            text,
  last_minute_frequency      text,
  current_sources            text[] not null default '{}',
  current_process            text,
  biggest_challenge          text,
  training_days              text,
  trainees_per_session       text,
  next_training_dates        text,
  booking_system             text,
  uses_model_coordinator     boolean,
  pilot_interest             boolean,
  has_live_requirements      boolean,
  updated_at                 timestamptz not null default now()
);

-- Research answers only. Never a LOTACHI price, rate or commitment.
create table core.provider_pricing_research (
  id                         uuid primary key default gen_random_uuid(),
  organisation_id            uuid not null references core.organisation(id) on delete cascade,
  answered_by_person_id      uuid references core.person(id),
  research_version           text not null,
  charges_models             text,
  price_currency             char(3),
  price_from_minor           bigint check (price_from_minor >= 0),
  price_to_minor             bigint check (price_to_minor >= 0),
  fee_covers                 text,
  fee_interest               text,
  fee_structure_preference   text,
  urgent_specialist_premium  text,
  legacy_fee_range           text,             -- old £ band, imported as text only
  answered_at                timestamptz not null default now(),
  check (price_from_minor is null or price_to_minor is null or price_to_minor >= price_from_minor)
);

create table core.brand_profile (
  organisation_id        uuid primary key references core.organisation(id) on delete cascade,
  categories             text[] not null default '{}',
  education_types        text[] not null default '{}',
  partnership_interests  text[] not null default '{}',
  current_arrangements   text,
  challenges             text,
  pilot_interest         boolean,
  updated_at             timestamptz not null default now()
);

create table core.brand_market (
  organisation_id  uuid not null references core.organisation(id) on delete cascade,
  country_code     char(2) not null,
  primary key (organisation_id, country_code)
);

-- ---------------------------------------------------------------------------
-- Intake, attribution, enquiries
-- ---------------------------------------------------------------------------

create table core.import_batch (
  id           uuid primary key default gen_random_uuid(),
  source       text not null,                  -- e.g. 'formspree:model'
  started_at   timestamptz not null default now(),
  finished_at  timestamptz,
  status       text not null default 'running' check (status in ('running','completed','rolled_back')),
  report       jsonb                           -- counts, duplicates, rejects (no personal data)
);

-- One row per form step received. Holds no copy of the answers.
create table core.registration (
  id               uuid primary key default gen_random_uuid(),
  journey          text not null check (journey in ('chi_chi','provider','brand','newsletter','contact')),
  step             text not null default 'initial',
  form_version     text,
  person_id        uuid references core.person(id) on delete set null,
  organisation_id  uuid references core.organisation(id) on delete set null,
  source           text not null default 'web' check (source in ('web','import')),
  import_batch_id  uuid references core.import_batch(id) on delete cascade,
  external_ref     text,                       -- e.g. Formspree submission id
  received_at      timestamptz not null default now(),
  notified_at      timestamptz
);

create table core.acquisition_touch (
  id               uuid primary key default gen_random_uuid(),
  registration_id  uuid not null references core.registration(id) on delete cascade,
  touch            text not null check (touch in ('first','last')),
  utm_source       text,
  utm_medium       text,
  utm_campaign     text,
  utm_term         text,
  utm_content      text,
  heard_about      text,
  referrer_domain  text,
  landing_path     text,
  captured_at      timestamptz not null default now()
);

create table core.contact_enquiry (
  id           uuid primary key default gen_random_uuid(),
  person_id    uuid references core.person(id) on delete set null,
  name         text,
  email        citext not null,
  reason       text,
  message      text,
  received_at  timestamptz not null default now()
);

-- Answers for an existing email that arrived without a valid resume token.
-- Reviewed by staff, never auto-applied. Short retention.
create table core.pending_update (
  id           uuid primary key default gen_random_uuid(),
  person_id    uuid not null references core.person(id) on delete cascade,
  journey      text not null,
  payload      jsonb not null,
  status       text not null default 'pending' check (status in ('pending','applied','discarded')),
  received_at  timestamptz not null default now()
);

create table core.import_reject (
  id               uuid primary key default gen_random_uuid(),
  import_batch_id  uuid not null references core.import_batch(id) on delete cascade,
  external_ref     text,
  reason           text not null check (reason in ('invalid_email','spam','test_entry','unmappable','other')),
  detail           text
);

-- ---------------------------------------------------------------------------
-- Duplicates and reconciliation
-- ---------------------------------------------------------------------------

create table core.duplicate_candidate (
  id           uuid primary key default gen_random_uuid(),
  entity_type  text not null check (entity_type in ('person','organisation')),
  a_id         uuid not null,
  b_id         uuid not null,
  signals      text[] not null,                -- e.g. {same_phone,name_and_city}
  status       text not null default 'open' check (status in ('open','merged','distinct')),
  reviewed_by  uuid references core.person(id),
  reviewed_at  timestamptz,
  created_at   timestamptz not null default now(),
  check (a_id <> b_id)
);

create table core.merge_log (
  id            uuid primary key default gen_random_uuid(),
  entity_type   text not null check (entity_type in ('person','organisation')),
  survivor_id   uuid not null,
  merged_id     uuid not null,
  moved         jsonb not null,                -- rows moved + values superseded, for reversal
  merged_by     uuid references core.person(id),
  merged_at     timestamptz not null default now(),
  reversed_at   timestamptz
);

-- ---------------------------------------------------------------------------
-- Privacy: consent, requests, retention, audit
-- ---------------------------------------------------------------------------

create table privacy.consent_wording (
  id              uuid primary key default gen_random_uuid(),
  purpose         text not null,
  version         text not null,
  text            text not null,               -- exact wording shown
  locale          text not null default 'en-GB',
  effective_from  timestamptz not null,
  retired_at      timestamptz,
  unique (purpose, version, locale)
);

alter table core.consumer_profile
  add constraint consumer_profile_age_wording_fk foreign key (age_wording_id) references privacy.consent_wording(id);

-- Append-only: withdrawal is a new row, never an update.
create table privacy.consent_record (
  id                      uuid primary key default gen_random_uuid(),
  person_id               uuid not null references core.person(id) on delete cascade,
  purpose                 text not null check (purpose in (
                            'privacy_ack','age_18_declaration','service_contact','marketing_email',
                            'research_contact','sponsored_offers','legacy_opportunities_and_updates')),
  granted                 boolean not null,
  wording_id              uuid not null references privacy.consent_wording(id),
  method                  text not null check (method in (
                            'checkbox','unsubscribe_link','email_request','staff_recorded',
                            'legacy_import','legacy_subscribe_action')),
  source_registration_id  uuid references core.registration(id) on delete set null,
  captured_at             timestamptz not null default now()
);
create index consent_record_lookup on privacy.consent_record(person_id, purpose, captured_at desc);

-- Effective state per purpose: the latest explicit record; on an exact
-- timestamp tie the more restrictive (granted = false) wins.
create view privacy.v_consent_current as
select distinct on (person_id, purpose)
       person_id, purpose, granted, captured_at, wording_id, method
from privacy.consent_record
order by person_id, purpose, captured_at desc, granted asc;

create table privacy.data_subject_request (
  id            uuid primary key default gen_random_uuid(),
  person_id     uuid references core.person(id) on delete set null,
  kind          text not null check (kind in ('access','erasure','rectification','restriction','objection','portability')),
  received_at   timestamptz not null default now(),
  due_at        timestamptz not null,
  status        text not null default 'open' check (status in ('open','in_progress','completed','refused')),
  completed_at  timestamptz,
  notes         text
);

-- Periods are set on solicitor advice; none are assumed here.
create table privacy.retention_rule (
  data_category   text primary key,
  retain_for      interval,
  trigger         text not null check (trigger in ('last_activity','consent_withdrawn','enquiry_closed','booking_completed','statutory')),
  basis_note      text,
  approved_by     text,
  approved_at     timestamptz
);

create table privacy.audit_log (
  id         bigint generated always as identity primary key,
  actor      text not null,                    -- db role or staff person id
  action     text not null,                    -- read_clinical, export, merge, staff_change, ...
  target     text not null,                    -- schema.table[:row]
  reason     text,
  at         timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Demand (aggregated counts only)
-- ---------------------------------------------------------------------------

create view core.v_demand_by_area as
select l.country_code, l.region_name, l.city, ci.category, count(distinct cp.person_id) as chi_chis
from core.consumer_profile cp
join core.consumer_location cl on cl.person_id = cp.person_id and cl.kind = 'home'
join core.location l on l.id = cl.location_id
left join core.consumer_interest ci on ci.person_id = cp.person_id
join core.person p on p.id = cp.person_id and p.deleted_at is null and p.merged_into_id is null
group by 1, 2, 3, 4;

-- ---------------------------------------------------------------------------
-- Roles (least privilege). Passwords/credentials are set per environment
-- outside this file and never committed.
-- ---------------------------------------------------------------------------

do $$ begin
  create role web_intake nologin;
  create role ops_admin nologin;
  create role analytics_reader nologin;
  create role audiences_service nologin;
  create role matching_service nologin;
exception when duplicate_object then null; end $$;

-- Nobody gets anything by default.
revoke all on all tables in schema core, privacy, prefs, ops, billing, clinical, audiences, growth from public;

-- web_intake: no table access at all; it may only execute registration
-- functions (SECURITY DEFINER, defined with the API in Phase 1 build).
grant usage on schema core, privacy to web_intake;

-- ops_admin: the founder's operational access. No clinical, no audiences.
grant usage on schema core, privacy, prefs, ops, billing to ops_admin;
grant select, insert, update, delete on all tables in schema core, privacy to ops_admin;
grant select on all tables in schema prefs to ops_admin;

-- analytics_reader: aggregated views only.
grant usage on schema core to analytics_reader;
grant select on core.v_demand_by_area to analytics_reader;

-- audiences_service (Phase 3): will receive only a consent-gated view over
-- prefs plus its own schema. Explicitly nothing in core, ops or clinical.
grant usage on schema audiences to audiences_service;
