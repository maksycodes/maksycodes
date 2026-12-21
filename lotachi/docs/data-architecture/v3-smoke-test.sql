-- Smoke test for v3-schema-extensions.sql. SYNTHETIC DATA ONLY.
-- Run on a throwaway database after phase1-schema.sql and
-- v3-schema-extensions.sql. Every check raises an exception if it fails.

-- Consent wording for the current version (placeholder text here; the real
-- rows hold the exact wording from git history).
insert into privacy.consent_wording (purpose, version, text, effective_from)
select p, '2026-12-19b', 'Synthetic wording for ' || p, '2026-12-19'
from unnest(array['privacy_ack','age_18_declaration','service_contact','news_updates']) p;

insert into core.staff_member (email, display_name, staff_role, can_send_campaigns)
values ('founder@example.test', 'Test founder', 'founder', true);

-- A London-and-Essex style radius market (synthetic centre).
insert into geo.market (key, name, kind, country_code, centre, radius_km)
values ('test-london', 'Test London', 'radius', 'GB', st_setsrid(st_makepoint(-0.1276, 51.5072), 4326)::geography, 40);

do $$
declare r jsonb; r2 jsonb; n int; sid uuid := gen_random_uuid(); camp uuid; tmpl uuid; staff uuid; wid uuid;
begin
  select id into staff from core.staff_member limit 1;

  -- 1. A Chi Chi who ticks the optional box.
  r := api.register_chi_chi(jsonb_build_object(
    'client_submission_id', sid, 'email', '  Amy@Example.TEST ', 'first_name', 'Amy', 'country_code', 'gb',
    'city', 'Hackney', 'region', 'England', 'city_geoname_id', '2647694', 'latitude', '51.545', 'longitude', '-0.055',
    'postcode_outward', 'E8', 'travel_distance', 'Up to 5 miles', 'travel_radius_km', '8',
    'availability', '["Weekday evenings"]'::jsonb, 'minimum_notice', 'Next day', 'price_comfort', 'free_or_low_cost',
    'category_ids', '["hair","nails"]'::jsonb, 'age_confirmed', true, 'privacy_acknowledged', true,
    'marketing_opt_in', true, 'consent_version', '2026-12-19b', 'utm_source', 'tiktok'));
  assert (r->>'ok')::boolean, 'registration ok';

  -- 2. The same browser attempt retried: same reference, nothing new.
  r2 := api.register_chi_chi(jsonb_build_object('client_submission_id', sid, 'email', 'amy@example.test'));
  assert r2->>'reference' = r->>'reference' and (r2->>'retry')::boolean, 'idempotent retry';
  select count(*) into n from core.person; assert n = 1, 'one person after retry';

  -- 3. Same email, new attempt, different name: held for review, not merged or overwritten.
  r2 := api.register_chi_chi(jsonb_build_object('client_submission_id', gen_random_uuid(), 'email', 'AMY@example.test',
    'first_name', 'Bea', 'country_code', 'GB', 'age_confirmed', true, 'privacy_acknowledged', true,
    'marketing_opt_in', false, 'consent_version', '2026-12-19b'));
  select count(*) into n from core.person; assert n = 1, 'still one person';
  select count(*) into n from core.pending_update; assert n = 1, 'second answers held for review';
  assert (select first_name from core.person) = 'Amy', 'name not overwritten';

  -- 4. A second Chi Chi who does NOT tick the box.
  r2 := api.register_chi_chi(jsonb_build_object('client_submission_id', gen_random_uuid(), 'email', 'cal@example.test',
    'first_name', 'Cal', 'country_code', 'GB', 'city', 'Chelmsford', 'latitude', '51.736', 'longitude', '0.468',
    'age_confirmed', true, 'privacy_acknowledged', true, 'marketing_opt_in', false, 'consent_version', '2026-12-19b'));

  -- 5. Nothing inferred: Cal has no news or area permission; one welcome each.
  select count(*) into n from comms.v_permission_current where purpose = 'area_launch' and permitted;
  assert n = 1, 'only Amy may get area launch emails';
  select count(*) into n from jobs.outbox where kind = 'welcome_email'; assert n = 2, 'one welcome per person';
  select count(*) into n from jobs.outbox where kind = 'founder_notification'; assert n = 3, 'one founder notice per registration';

  -- 6. Geography: both are inside the 40 km market; only Amy is eligible.
  select count(*) into n from comms.segment_members(jsonb_build_object('market_id', (select id from geo.market)), 'area_launch');
  assert n = 1, 'segment respects permission';
  select count(*) into n from comms.segment_members('{"categories":["nails"]}', 'news_updates');
  assert n = 1, 'category segment';
  select count(*) into n from comms.segment_members('{"near":{"lat":51.736,"lng":0.468,"km":2}}', 'news_updates');
  assert n = 0, 'Amy is not within 2 km (+8 km travel) of Chelmsford';

  -- 7. Market status change creates ONE draft announcement, never a send.
  insert into comms.template (key, version, purpose, subject, html, text_body)
  values ('new_market', 1, 'area_launch', 'Test', '<p>t</p>', 't') returning id into tmpl;
  camp := geo.set_market_status((select id from geo.market), 'preparing_for_launch', staff, 'test', tmpl);
  assert (select status from comms.campaign where id = camp) = 'draft', 'draft only';
  perform geo.set_market_status((select id from geo.market), 'under_consideration', staff, 'test', tmpl);
  camp := geo.set_market_status((select id from geo.market), 'preparing_for_launch', staff, 'again', tmpl);
  assert camp is null, 'no second announcement for the same market and status';

  -- 8. A campaign cannot be approved without a test send.
  begin
    update comms.campaign set status = 'approved', approved_by = staff where market_id is not null;
    raise exception 'approval without test send was allowed';
  exception when check_violation then null;
  end;

  -- 9. Unsubscribe: appended record, suppression, sync job; Amy drops out.
  select id into wid from privacy.consent_wording where purpose = 'news_updates';
  perform comms.withdraw((select person_id from core.person_email where email = 'amy@example.test'), 'all_marketing', 'one_click_unsubscribe', wid);
  select count(*) into n from comms.segment_members('{}', 'news_updates'); assert n = 0, 'unsubscribed';
  select count(*) into n from privacy.consent_record where granted = false; assert n >= 1, 'withdrawal appended';

  -- 10. Outbox: claim, fail, back off; the registration is untouched.
  perform jobs.finish(o.id, false, 'provider timeout') from jobs.claim(1) o;
  select count(*) into n from jobs.outbox where status = 'failed' and next_attempt_at > now(); assert n = 1, 'retry scheduled';

  -- 11. Counter counts people, not submissions.
  assert api.chi_chi_count() = 2, 'two Chi Chis from three submissions';

  raise notice 'v3 smoke test: all checks passed';
end $$;

-- 12. The website role cannot read any table directly.
set role web_intake;
do $$ begin
  perform 1 from core.person_email;
  raise exception 'web_intake could read person_email';
exception when insufficient_privilege then raise notice 'web_intake has no table access: ok';
end $$;
reset role;
