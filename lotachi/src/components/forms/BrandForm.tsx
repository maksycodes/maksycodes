"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/content/global";
import { CONSENT_VERSION } from "@/lib/consentVersion";
import { TAXONOMY_VERSION, categoryIdsFromLabels, otherCategoryLabel } from "@/content/taxonomy";
import { brandsPage } from "@/content/brands";
import { locationFieldsCopy } from "@/content/locationFieldsCopy";
import { submitToFormspree, SubmitState } from "@/lib/formspree";
import { getUtmParams, trackEvent } from "@/lib/analytics";
import { Field, TextInput, Textarea, Select, CheckboxGroup, Checkbox, FormNotice, FormSuccess, Honeypot, FormSection } from "./fields";
import { Button } from "../ui/Button";
import { useFormSteps, StepProgress, StepNav, BackLink } from "./steps";
import {
  LocationRowsField,
  LocationRow,
  EMPTY_LOCATION_ROW,
  rowIsComplete,
  validateLocationRows,
  MultiCountryField,
  CountryTag,
} from "./LocationFields";
import { StakeholderFields, StakeholderValue, EMPTY_STAKEHOLDER_VALUE, validateStakeholder, buildStakeholderPayload } from "./StakeholderFields";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const { form } = brandsPage;

// Progressive completion: two steps. Error keys each step owns:
const STEP_KEYS = [["organisation", "organisationType", "name", "email", "role", "decisionAuthority", "countriesServed"], ["trainingLocations", "privacyAck"]];
const STEP_TITLES = ["About your organisation", "Your training and interests"];

export function BrandForm() {
  const [organisation, setOrganisation] = useState("");
  const [website, setWebsite] = useState("");
  const [organisationType, setOrganisationType] = useState("");
  const [organisationTypeOther, setOrganisationTypeOther] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [stakeholder, setStakeholder] = useState<StakeholderValue>(EMPTY_STAKEHOLDER_VALUE);
  const [countriesServed, setCountriesServed] = useState<CountryTag[]>([]);
  const [trainingLocationRows, setTrainingLocationRows] = useState<LocationRow[]>([EMPTY_LOCATION_ROW]);
  const [trainingLocationErrors, setTrainingLocationErrors] = useState<Record<number, string>>({});
  const [categories, setCategories] = useState<string[]>([]);
  const [categoriesOther, setCategoriesOther] = useState("");
  const [educationTypes, setEducationTypes] = useState<string[]>([]);
  const [educationTypesOther, setEducationTypesOther] = useState("");
  const [partnershipInterests, setPartnershipInterests] = useState<string[]>([]);
  const [partnershipInterestsOther, setPartnershipInterestsOther] = useState("");
  const [currentArrangements, setCurrentArrangements] = useState("");
  const [challenges, setChallenges] = useState("");
  const [pilotInterest, setPilotInterest] = useState(false);
  const [privacyAck, setPrivacyAck] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [gotcha, setGotcha] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<SubmitState>("idle");
  const steps = useFormSteps(STEP_KEYS);
  const hasStarted = useRef(false);

  function markStarted() {
    if (hasStarted.current) return;
    hasStarted.current = true;
    trackEvent("brand_enquiry_started");
  }

  function validate() {
    const nextErrors: Record<string, string> = {};
    if (!organisation.trim()) nextErrors.organisation = form.organisationRequiredError;
    if (!organisationType) nextErrors.organisationType = form.organisationTypeRequiredError;
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!email.trim()) nextErrors.email = "Please enter your email address.";
    else if (!EMAIL_PATTERN.test(email)) nextErrors.email = "Please enter a valid email address.";
    if (countriesServed.length === 0) nextErrors.countriesServed = form.countriesServedRequiredError;
    Object.assign(nextErrors, validateStakeholder(stakeholder));
    if (!privacyAck) nextErrors.privacyAck = form.privacyAckRequiredError;

    // Training/event locations are optional discovery, not required, but a
    // half-filled row (a country with no city, or vice versa) still isn't a
    // usable location, so that's still reported rather than silently sent.
    const nextTrainingLocationErrors = validateLocationRows(
      trainingLocationRows,
      {
        locationRequiredError: "",
        countryRequiredError: locationFieldsCopy.countryRequiredError,
        cityRequiredError: locationFieldsCopy.cityRequiredError,
      },
      false,
    );
    return { nextErrors, nextTrainingLocationErrors };
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const { nextErrors, nextTrainingLocationErrors } = validate();
    const hasLocationErrors = Object.keys(nextTrainingLocationErrors).length > 0;
    const all = hasLocationErrors ? { ...nextErrors, trainingLocations: "invalid" } : nextErrors;

    // Before the last step, submitting means "Continue": check this step only.
    if (!steps.isLast) {
      const stepErrors = steps.errorsForStep(all);
      setErrors(stepErrors ?? {});
      if (!stepErrors) steps.goTo(steps.step + 1);
      return;
    }

    setTrainingLocationErrors(nextTrainingLocationErrors);
    setErrors(nextErrors);
    if (hasLocationErrors || Object.keys(nextErrors).length > 0) {
      const first = steps.firstStepWithError(all);
      if (first && first !== steps.step) steps.goTo(first);
      return;
    }

    setState("submitting");
    try {
      await submitToFormspree(siteConfig.formspree.brandFormId, {
        user_type: "brand",
        organisation,
        website,
        organisation_type: organisationType,
        organisation_type_other: organisationTypeOther,
        name,
        email,
        ...buildStakeholderPayload(stakeholder),
        countries_served: countriesServed.map((c) => ({ country_code: c.code, country_name: c.name })),
        training_locations: trainingLocationRows.filter(rowIsComplete).map((row) => ({
          country_code: row.country?.code ?? "",
          country_name: row.country?.name ?? "",
          city: row.city.city,
          city_geoname_id: row.city.cityId,
          region: row.city.region,
          latitude: row.city.latitude,
          longitude: row.city.longitude,
          location_data_source: row.city.selectionMethod === "suggested" ? "geonames" : "user_entered",
          city_selection_method: row.city.selectionMethod || null,
        })),
        categories,
        category_ids: categoryIdsFromLabels(categories),
        taxonomy_version: TAXONOMY_VERSION,
        categories_other: categoriesOther,
        education_types: organisationType === form.consumerBrandOption ? [] : educationTypes,
        education_types_other: educationTypesOther,
        partnership_interests: partnershipInterests,
        partnership_interests_other: partnershipInterestsOther,
        current_arrangements: currentArrangements,
        challenges,
        pilot_interest: pilotInterest,
        privacy_acknowledged: privacyAck,
        service_emails_notice_shown: true,
        marketing_opt_in: marketingOptIn,
        consent_version: CONSENT_VERSION,
        _gotcha: gotcha,
        ...getUtmParams(),
      });
      trackEvent("brand_enquiry_completed");
      setState("success");
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    // No single coordinate to check (countries served is a list, and
    // training locations are optional), so the pilot-area signal here is
    // simply "is GB one of the markets they named", simpler than, but
    // consistent with, the bounded heuristic the other forms use.
    const inPilotArea = countriesServed.some((c) => c.code === "GB");
    return (
      <FormSuccess
        heading={inPilotArea ? form.successHeadingPilotArea : form.successHeadingElsewhere}
        body={inPilotArea ? form.successBodyPilotArea : form.successBodyElsewhere}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <Honeypot id="_gotcha-brand" value={gotcha} onChange={setGotcha} />

      <StepProgress step={steps.step} total={steps.total} title={STEP_TITLES[steps.step - 1]} topRef={steps.topRef} />

      <FormSection step={1} title="About your organisation" hidden={steps.step !== 1}>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Organisation name" htmlFor="brand-organisation" required error={errors.organisation}>
            <TextInput
              id="brand-organisation"
              name="organisation"
              autoComplete="organization"
              value={organisation}
              onFocus={markStarted}
              onChange={(e) => setOrganisation(e.target.value)}
            />
          </Field>
          <Field label="Website" htmlFor="brand-website" optional>
            <TextInput
              id="brand-website"
              name="website"
              placeholder="https://"
              autoComplete="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </Field>
        </div>

        <Field label="Organisation type" htmlFor="brand-organisation-type" required error={errors.organisationType}>
          <Select
            id="brand-organisation-type"
            name="organisationType"
            value={organisationType}
            onChange={(e) => setOrganisationType(e.target.value)}
          >
            <option value="">Select…</option>
            {form.organisationTypeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
          {organisationType === "Other" && (
            <TextInput
              className="mt-3"
              name="organisationTypeOther"
              placeholder="Please specify"
              aria-label="Organisation type: please specify &quot;Other&quot;"
              value={organisationTypeOther}
              onChange={(e) => setOrganisationTypeOther(e.target.value)}
            />
          )}
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Your name" htmlFor="brand-name" required error={errors.name}>
            <TextInput id="brand-name" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          </Field>
          <Field label="Professional email address" htmlFor="brand-email" required error={errors.email}>
            <TextInput
              id="brand-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Field>
        </div>

        <StakeholderFields
          idPrefix="brand"
          roleOptions={form.roleOptions}
          value={stakeholder}
          onChange={setStakeholder}
          errors={{ role: errors.role, decisionAuthority: errors.decisionAuthority }}
        />

        <Field label={form.countriesServedLabel} htmlFor="brand-countries-served" required error={errors.countriesServed}>
          <p className="mb-2 text-sm text-ink-500">{form.countriesServedIntro}</p>
          <MultiCountryField
            id="brand-countries-served"
            values={countriesServed}
            onChange={setCountriesServed}
            placeholder={form.countriesServedPlaceholder}
          />
        </Field>

        <StepNav step={1} onBack={() => steps.goTo(1)} />
      </FormSection>

      <FormSection
        step={2}
        title="Tell us more"
        description="Optional, and helps us understand your model recruitment needs."
        hidden={steps.step !== 2}
      >
        <LocationRowsField
          idPrefix="brand-training-location"
          rows={trainingLocationRows}
          onChange={setTrainingLocationRows}
          errors={trainingLocationErrors}
          requireFirst={false}
          heading={form.trainingLocationsHeading}
          intro={form.trainingLocationsIntro}
          countryPlaceholder={locationFieldsCopy.countryPlaceholder}
          cityNotListedLabel={locationFieldsCopy.cityNotListedLabel}
          cityManualPlaceholder={locationFieldsCopy.cityManualPlaceholder}
          citySearchAgainLabel={locationFieldsCopy.citySearchAgainLabel}
          countryRequiredError={locationFieldsCopy.countryRequiredError}
          cityRequiredError={locationFieldsCopy.cityRequiredError}
          locationRequiredError=""
          addLabel={locationFieldsCopy.addLocationLabel}
          removeLabel={locationFieldsCopy.removeLocationLabel}
        />

        <CheckboxGroup
          legend="Product, treatment or equipment categories"
          name="categories"
          options={form.categoryOptions}
          otherOption={otherCategoryLabel}
          values={categories}
          onChange={setCategories}
          otherValue={categoriesOther}
          onOtherChange={setCategoriesOther}
        />

        {organisationType !== form.consumerBrandOption && (
        <CheckboxGroup
          legend="Types of practitioner education you deliver"
          name="educationTypes"
          options={form.educationTypeOptions}
          values={educationTypes}
          onChange={setEducationTypes}
          otherValue={educationTypesOther}
          onOtherChange={setEducationTypesOther}
        />
        )}

        <CheckboxGroup
          legend={form.partnershipInterestsLegend}
          name="partnershipInterests"
          options={form.partnershipInterestOptions}
          values={partnershipInterests}
          onChange={setPartnershipInterests}
          otherValue={partnershipInterestsOther}
          onOtherChange={setPartnershipInterestsOther}
        />

        <Field label={form.currentArrangementsLabel} htmlFor="brand-current-arrangements" optional>
          <Textarea
            id="brand-current-arrangements"
            name="currentArrangements"
            rows={3}
            value={currentArrangements}
            onChange={(e) => setCurrentArrangements(e.target.value)}
          />
        </Field>

        <Field label={form.challengesLabel} htmlFor="brand-challenges" optional>
          <Textarea id="brand-challenges" name="challenges" rows={3} value={challenges} onChange={(e) => setChallenges(e.target.value)} />
        </Field>
      </FormSection>

      <FormSection step={3} title="Confirm" hidden={steps.step !== 2}>
        <div className="flex flex-col gap-3">
          <Checkbox id="brand-pilot-interest" checked={pilotInterest} onChange={setPilotInterest}>
            {form.pilotInterestLabel}
          </Checkbox>
          <Checkbox id="brand-privacy" checked={privacyAck} onChange={setPrivacyAck} required>
            I&apos;ve read the{" "}
            <Link href="/privacy" className="text-accent underline underline-offset-2">
              Privacy Policy
            </Link>
            , which explains how LOTACHI uses these details.
          </Checkbox>
          {errors.privacyAck && (
            <p role="alert" className="-mt-2 text-sm text-red-700">
              {errors.privacyAck}
            </p>
          )}
          <p className="border-l-2 border-rule pl-3 text-sm text-ink-600">{form.serviceEmailsNotice}</p>
          <Checkbox id="brand-marketing" checked={marketingOptIn} onChange={setMarketingOptIn}>
            {form.marketingLabel}
          </Checkbox>
        </div>

        {state === "error" && (
          <FormNotice tone="error">
            {form.errorMessage} {siteConfig.emails.providers}.
          </FormNotice>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-4">
          <Button type="submit" variant="accent" disabled={state === "submitting"}>
            {state === "submitting" ? "Sending…" : form.submitLabel}
          </Button>
          <BackLink onBack={() => steps.goTo(1)} />
        </div>
      </FormSection>
    </form>
  );
}
