"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/content/global";
import { CONSENT_VERSION } from "@/lib/consentVersion";
import { TAXONOMY_VERSION, categoryIdsFromLabels, otherCategoryLabel } from "@/content/taxonomy";
import { providersPage } from "@/content/providers";
import { locationFieldsCopy } from "@/content/locationFieldsCopy";
import { submitToFormspree, SubmitState } from "@/lib/formspree";
import { getUtmParams, trackEvent } from "@/lib/analytics";
import { Field, TextInput, Textarea, Select, CheckboxGroup, RadioGroup, Checkbox, FormNotice, FormSuccess, Honeypot, FormSection } from "./fields";
import { Button } from "../ui/Button";
import { useFormSteps, StepProgress, StepNav, BackLink } from "./steps";
import { LocationRowsField, LocationRow, EMPTY_LOCATION_ROW, rowIsComplete, validateLocationRows } from "./LocationFields";
import {
  StakeholderFields,
  StakeholderValue,
  EMPTY_STAKEHOLDER_VALUE,
  validateStakeholder,
  buildStakeholderPayload,
} from "./StakeholderFields";
import { isLikelyPilotArea } from "@/lib/location";
import { CURRENCY_OPTIONS, currencyLabel, defaultCurrencyForCountry } from "@/lib/currency";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const { form } = providersPage;
const pricing = form.pricingResearch;
// Bump when the pricing-research questions change, so answers can be
// interpreted against the wording that was shown.
const PRICING_RESEARCH_VERSION = "2026-12-17";
type ProviderTypeId = (typeof form.providerTypes)[number]["id"];

// "london_pilot": the Founding Provider Pilot application on /providers.
// "international_partner_interest": providers outside the UK registering
// interest on /providers/international. Same questions and same Formspree
// form; the programme key keeps the two apart in the data (D-29).
export type ProviderProgramme = "london_pilot" | "international_partner_interest";
// "us": /us/providers. Same form and programme as international interest,
// with US terms in the provider types and a `market` tag in the data.
export type ProviderFormVariant = "default" | "us";

// Progressive completion: three steps. The optional pricing research and
// the confirmation share the last one. Error keys each step owns:
const STEP_KEYS = [["providerType", "name", "organisation", "email", "role", "decisionAuthority", "locations"], [], ["priceRange", "privacyAck"]];
const STEP_TITLES = ["About you and your business", "How you recruit models", "Pricing and confirm"];

export function ProviderForm({
  programme = "london_pilot",
  variant = "default",
}: {
  programme?: ProviderProgramme;
  variant?: ProviderFormVariant;
}) {
  const international = programme === "international_partner_interest";
  const us = variant === "us";
  const [name, setName] = useState("");
  const [stakeholder, setStakeholder] = useState<StakeholderValue>(EMPTY_STAKEHOLDER_VALUE);
  const [organisation, setOrganisation] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [locationRows, setLocationRows] = useState<LocationRow[]>([EMPTY_LOCATION_ROW]);
  const [locationErrors, setLocationErrors] = useState<Record<number, string>>({});
  const [providerType, setProviderType] = useState<ProviderTypeId | "">("");
  const [providerTypeOther, setProviderTypeOther] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [categoriesOther, setCategoriesOther] = useState("");
  const [trainingDays, setTrainingDays] = useState("");
  const [traineesPerSession, setTraineesPerSession] = useState("");
  const [volume, setVolume] = useState("");
  const [requirementsNext30Days, setRequirementsNext30Days] = useState("");
  const [urgentHardToFillValue, setUrgentHardToFillValue] = useState("");
  const [chargesModels, setChargesModels] = useState("");
  const [priceCurrency, setPriceCurrency] = useState("");
  const [priceCurrencyOther, setPriceCurrencyOther] = useState("");
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");
  const [feeCovers, setFeeCovers] = useState("");
  const [feeInterest, setFeeInterest] = useState("");
  const [feeStructure, setFeeStructure] = useState("");
  const [premium, setPremium] = useState("");
  const [nextTrainingDates, setNextTrainingDates] = useState("");
  const [purposes, setPurposes] = useState<string[]>([]);
  const [purposesOther, setPurposesOther] = useState("");
  const [hardestToFill, setHardestToFill] = useState("");
  const [fillDifficulty, setFillDifficulty] = useState("");
  const [lastMinute, setLastMinute] = useState("");
  const [sources, setSources] = useState<string[]>([]);
  const [sourcesOther, setSourcesOther] = useState("");
  const [currentProcess, setCurrentProcess] = useState("");
  const [challenge, setChallenge] = useState("");
  const [coordinator, setCoordinator] = useState("");
  const [pricingResearchInterest, setPricingResearchInterest] = useState(false);
  const [privacyAck, setPrivacyAck] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [pilot, setPilot] = useState(false);
  const [hasAppointments, setHasAppointments] = useState(false);
  const [gotcha, setGotcha] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<SubmitState>("idle");
  const steps = useFormSteps(STEP_KEYS);
  const hasStarted = useRef(false);
  const typeKind = form.providerTypes.find((t) => t.id === providerType)?.kind;
  // Individuals work for themselves: no organisation, role or "who approves
  // partnerships" questions. Only training providers get class questions.
  const isIndividual = typeKind === "individual" || typeKind === "training_individual";
  const isTrainingProvider = typeKind === "training" || typeKind === "training_individual";
  const typeLabel = (t: (typeof form.providerTypes)[number]) => (us ? t.usLabel : t.label);
  // Preselect the currency from the first location's country until the
  // provider picks one themselves.
  const firstCountryCode = locationRows.find((row) => row.country)?.country?.code ?? "";
  const effectiveCurrency = priceCurrency || defaultCurrencyForCountry(firstCountryCode);
  const chargesModelsAnswered = chargesModels !== "" && chargesModels !== pricing.noChargeOption;

  function markStarted() {
    if (hasStarted.current) return;
    hasStarted.current = true;
    trackEvent("provider_signup_started");
  }

  function handleCategoriesChange(next: string[]) {
    setCategories(next);
    trackEvent("category_selected", { context: "provider", categories: next });
  }

  function handleLastMinuteChange(next: string) {
    setLastMinute(next);
    trackEvent("short_notice_selected", { context: "provider", frequency: next });
  }

  function validate() {
    const nextErrors: Record<string, string> = {};
    if (!providerType) nextErrors.providerType = form.providerTypeRequiredError;
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!isIndividual && !organisation.trim()) nextErrors.organisation = "Please enter your organisation.";
    if (!email.trim()) nextErrors.email = "Please enter your email address.";
    else if (!EMAIL_PATTERN.test(email)) nextErrors.email = "Please enter a valid email address.";
    if (!isIndividual) Object.assign(nextErrors, validateStakeholder(stakeholder));
    if (!privacyAck) nextErrors.privacyAck = form.privacyAckRequiredError;
    if (priceFrom && priceTo && Number(priceTo) < Number(priceFrom)) nextErrors.priceRange = pricing.priceRangeError;

    const nextLocationErrors = validateLocationRows(locationRows, {
      locationRequiredError: form.locationRequiredError,
      countryRequiredError: locationFieldsCopy.countryRequiredError,
      cityRequiredError: locationFieldsCopy.cityRequiredError,
    });
    return { nextErrors, nextLocationErrors };
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const { nextErrors, nextLocationErrors } = validate();
    const hasLocationErrors = Object.keys(nextLocationErrors).length > 0;
    // Location rows keep their own error state; a marker key ties them to step 1.
    const all = hasLocationErrors ? { ...nextErrors, locations: "invalid" } : nextErrors;

    // Before the last step, submitting means "Continue": check this step only.
    if (!steps.isLast) {
      const stepErrors = steps.errorsForStep(all);
      setErrors(stepErrors ?? {});
      setLocationErrors(steps.step === 1 ? nextLocationErrors : {});
      if (!stepErrors) steps.goTo(steps.step + 1);
      return;
    }

    setLocationErrors(nextLocationErrors);
    setErrors(nextErrors);
    if (hasLocationErrors || Object.keys(nextErrors).length > 0) {
      const first = steps.firstStepWithError(all);
      if (first && first !== steps.step) steps.goTo(first);
      return;
    }

    const completeRows = locationRows.filter(rowIsComplete);

    setState("submitting");
    try {
      await submitToFormspree(siteConfig.formspree.providerFormId, {
        user_type: "provider",
        programme,
        market: us ? "US" : "",
        name,
        organisation,
        email,
        phone,
        website,
        ...(isIndividual ? {} : buildStakeholderPayload(stakeholder)),
        locations: completeRows.map((row) => ({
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
        provider_type: providerType,
        provider_type_label: form.providerTypes.find((t) => t.id === providerType)?.label ?? "",
        provider_type_other: providerTypeOther,
        categories,
        category_ids: categoryIdsFromLabels(categories),
        taxonomy_version: TAXONOMY_VERSION,
        categories_other: categoriesOther,
        training_days_per_month: isTrainingProvider ? trainingDays : "",
        trainees_per_session: isTrainingProvider ? traineesPerSession : "",
        model_coordinator_or_pool: coordinator,
        model_volume: volume,
        model_requirements_next_30_days: requirementsNext30Days,
        urgent_hard_to_fill_value: urgentHardToFillValue,
        // Optional pricing research. The old key successful_fill_fee_interest
        // is kept for continuity with earlier submissions; the £ range
        // question was retired, so its key is sent empty.
        successful_fill_fee_interest: feeInterest,
        successful_fill_fee_range: null,
        pricing_research_version: PRICING_RESEARCH_VERSION,
        charges_models: chargesModels,
        model_price_currency: chargesModelsAnswered ? (effectiveCurrency === "Other" ? priceCurrencyOther.trim().toUpperCase() : effectiveCurrency) : "",
        model_price_from: chargesModelsAnswered && priceFrom !== "" ? Number(priceFrom) : null,
        model_price_to: chargesModelsAnswered && priceTo !== "" ? Number(priceTo) : null,
        model_fee_covers: chargesModelsAnswered ? feeCovers : "",
        recruitment_fee_structure_preference: feeStructure,
        urgent_specialist_premium: premium,
        next_training_dates: isTrainingProvider ? nextTrainingDates : "",
        purposes,
        purposes_other: purposesOther,
        hardest_to_fill: hardestToFill,
        fill_difficulty: fillDifficulty,
        last_minute_need: lastMinute,
        current_sources: sources,
        current_sources_other: sourcesOther,
        current_process: currentProcess,
        biggest_challenge: challenge,
        pilot_interest: pilot,
        pricing_research_interest: pricingResearchInterest,
        privacy_acknowledged: privacyAck,
        service_emails_notice_shown: true,
        marketing_opt_in: marketingOptIn,
        consent_version: CONSENT_VERSION,
        has_appointments_to_fill: hasAppointments,
        _gotcha: gotcha,
        ...getUtmParams(),
      });
      trackEvent("provider_signup_completed", { has_appointments_to_fill: hasAppointments, programme, market: us ? "US" : "" });
      setState("success");
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    const firstRow = locationRows.find(rowIsComplete);
    const inPilotArea = isLikelyPilotArea(
      firstRow?.country?.code ?? "",
      firstRow?.city.city ?? "",
      "",
      firstRow?.city.latitude != null && firstRow?.city.longitude != null
        ? { latitude: firstRow.city.latitude, longitude: firstRow.city.longitude }
        : null,
    );
    if (international) {
      return <FormSuccess heading={form.international.successHeading} body={form.international.successBody} />;
    }
    return (
      <FormSuccess
        heading={inPilotArea ? form.successHeadingPilotArea : form.successHeadingElsewhere}
        body={inPilotArea ? form.successBodyPilotArea : form.successBodyElsewhere}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <Honeypot id="_gotcha-provider" value={gotcha} onChange={setGotcha} />

      <StepProgress step={steps.step} total={steps.total} title={(us ? form.us.stepTitles : STEP_TITLES)[steps.step - 1]} topRef={steps.topRef} />

      <FormSection step={1} title="About you & your business" hidden={steps.step !== 1}>
        <fieldset className="flex flex-col">
          <legend className="text-sm font-medium text-ink-900">
            {form.providerTypeLegend}
            <span aria-hidden="true" className="text-accent">
              {" "}
              *
            </span>
          </legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {form.providerTypes.map((t) => {
              const checked = providerType === t.id;
              return (
                <label
                  key={t.id}
                  htmlFor={`provider-type-${t.id}`}
                  className={`flex min-h-[44px] cursor-pointer flex-col justify-center rounded-[2px] border px-4 py-2.5 text-sm transition-colors duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent has-[:focus-visible]:ring-offset-2 ${
                    checked ? "border-ink-900 bg-ink-900 text-paper" : "border-[#CDBDB3] bg-paper text-ink-700 hover:border-ink-400"
                  }`}
                >
                  <input
                    id={`provider-type-${t.id}`}
                    type="radio"
                    name="providerType"
                    value={t.id}
                    checked={checked}
                    onChange={() => {
                      setProviderType(t.id);
                      markStarted();
                    }}
                    className="sr-only"
                  />
                  <span className="font-medium">{typeLabel(t)}</span>
                  {"hint" in t && <span className={`mt-0.5 text-xs ${checked ? "text-paper/80" : "text-ink-500"}`}>{t.hint}</span>}
                </label>
              );
            })}
          </div>
          {providerType === "other" && (
            <TextInput
              className="mt-3"
              name="providerTypeOther"
              placeholder="Please tell us briefly"
              aria-label="Provider type: please describe"
              value={providerTypeOther}
              onChange={(e) => setProviderTypeOther(e.target.value)}
            />
          )}
          {errors.providerType && (
            <p role="alert" className="mt-2 text-sm text-red-700">
              {errors.providerType}
            </p>
          )}
        </fieldset>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Name" htmlFor="provider-name" required error={errors.name}>
            <TextInput
              id="provider-name"
              name="name"
              autoComplete="name"
              value={name}
              onFocus={markStarted}
              onChange={(e) => setName(e.target.value)}
            />
          </Field>
        </div>

        <Field
          label={isIndividual ? form.tradingNameLabel : us ? form.us.organisationLabel : form.organisationLabel}
          htmlFor="provider-org"
          required={!isIndividual}
          optional={isIndividual}
          error={errors.organisation}
        >
          <TextInput
            id="provider-org"
            name="organisation"
            autoComplete="organization"
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Professional email address" htmlFor="provider-email" required error={errors.email}>
            <TextInput
              id="provider-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Field>
          <Field label="Phone" htmlFor="provider-phone" optional>
            <TextInput
              id="provider-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Website or social link" htmlFor="provider-website" optional>
            <TextInput
              id="provider-website"
              name="website"
              placeholder="https://"
              autoComplete="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </Field>
        </div>

        <LocationRowsField
          idPrefix="provider-location"
          rows={locationRows}
          onChange={setLocationRows}
          errors={locationErrors}
          heading="Operating or training location(s)"
          intro={us ? form.us.locationsIntro : form.locationsIntro}
          countryPlaceholder={locationFieldsCopy.countryPlaceholder}
          cityNotListedLabel={locationFieldsCopy.cityNotListedLabel}
          cityManualPlaceholder={locationFieldsCopy.cityManualPlaceholder}
          citySearchAgainLabel={locationFieldsCopy.citySearchAgainLabel}
          countryRequiredError={locationFieldsCopy.countryRequiredError}
          cityRequiredError={locationFieldsCopy.cityRequiredError}
          locationRequiredError={form.locationRequiredError}
          addLabel={locationFieldsCopy.addLocationLabel}
          removeLabel={locationFieldsCopy.removeLocationLabel}
        />

        {providerType && !isIndividual && (
          <StakeholderFields
            idPrefix="provider"
            roleOptions={form.roleOptions}
            value={stakeholder}
            onChange={setStakeholder}
            errors={{ role: errors.role, decisionAuthority: errors.decisionAuthority }}
          />
        )}

        <StepNav step={1} onBack={() => steps.goTo(1)} />
      </FormSection>

      <FormSection
        step={2}
        title="How you recruit models"
        description="Every question here is optional, and helps us match you to suitable models."
        hidden={steps.step !== 2}
      >
        <CheckboxGroup
          legend="Categories"
          name="categories"
          options={form.categoryOptions}
          otherOption={otherCategoryLabel}
          values={categories}
          onChange={handleCategoriesChange}
          otherValue={categoriesOther}
          onOtherChange={setCategoriesOther}
        />

        {isTrainingProvider && (
          <>
            <RadioGroup
              legend="How many training days do you run per month?"
              name="trainingDays"
              options={form.trainingDaysOptions}
              value={trainingDays}
              onChange={setTrainingDays}
            />

            <RadioGroup
              legend="Roughly how many trainees per session?"
              name="traineesPerSession"
              options={form.traineesPerSessionOptions}
              value={traineesPerSession}
              onChange={setTraineesPerSession}
            />
          </>
        )}

        <RadioGroup
          legend="Approximately how many models do you need per month?"
          name="volume"
          options={form.volumeOptions}
          value={volume}
          onChange={setVolume}
        />

        <RadioGroup
          legend="How many model requirements do you expect in the next 30 days?"
          name="requirementsNext30Days"
          options={form.requirementsNext30DaysOptions}
          value={requirementsNext30Days}
          onChange={setRequirementsNext30Days}
        />

        <RadioGroup
          legend="How valuable would help with urgent or hard-to-fill requirements be?"
          name="urgentHardToFillValue"
          options={form.urgentHardToFillValueOptions}
          value={urgentHardToFillValue}
          onChange={setUrgentHardToFillValue}
        />

        {isTrainingProvider && (
          <Field label={form.nextTrainingDatesLabel} htmlFor="provider-next-training-dates" optional>
            <TextInput
              id="provider-next-training-dates"
              name="nextTrainingDates"
              placeholder="e.g. every Tuesday, or specific dates if you have them"
              value={nextTrainingDates}
              onChange={(e) => setNextTrainingDates(e.target.value)}
            />
          </Field>
        )}

        <CheckboxGroup
          legend="What do you usually need models for?"
          name="purposes"
          options={form.purposeOptions}
          values={purposes}
          onChange={setPurposes}
          otherValue={purposesOther}
          onOtherChange={setPurposesOther}
        />

        <Field label="What's the hardest type of model requirement for you to fill?" htmlFor="provider-hardest-to-fill" optional>
          <TextInput
            id="provider-hardest-to-fill"
            name="hardestToFill"
            placeholder="e.g. a specific hair type, last-minute cover, a rare skin condition"
            value={hardestToFill}
            onChange={(e) => setHardestToFill(e.target.value)}
          />
        </Field>

        <RadioGroup
          legend="Do you ever struggle to fill model opportunities?"
          name="fillDifficulty"
          options={form.fillDifficultyOptions}
          value={fillDifficulty}
          onChange={setFillDifficulty}
        />

        <RadioGroup
          legend="Are last-minute cancellations a recurring issue for you?"
          name="lastMinute"
          options={form.lastMinuteOptions}
          value={lastMinute}
          onChange={handleLastMinuteChange}
        />

        <CheckboxGroup
          legend="How do you currently find models?"
          name="sources"
          options={form.sourceOptions}
          values={sources}
          onChange={setSources}
          otherValue={sourcesOther}
          onOtherChange={setSourcesOther}
        />

        <div className="flex flex-col gap-2">
          <RadioGroup
            legend={form.coordinatorLegend}
            name="coordinator"
            options={form.coordinatorOptions}
            value={coordinator}
            onChange={setCoordinator}
          />
          <p className="text-sm text-ink-500">{form.coordinatorNote}</p>
        </div>

        <Field label="Briefly describe how model recruitment works for you today" htmlFor="provider-current-process" optional>
          <Textarea
            id="provider-current-process"
            name="currentProcess"
            rows={3}
            value={currentProcess}
            onChange={(e) => setCurrentProcess(e.target.value)}
          />
        </Field>

        <Field label="What is the biggest challenge you currently face when finding or managing models?" htmlFor="provider-challenge" optional>
          <TextInput id="provider-challenge" name="challenge" value={challenge} onChange={(e) => setChallenge(e.target.value)} />
        </Field>

        <StepNav step={2} onBack={() => steps.goTo(1)} />
      </FormSection>

      <FormSection step={3} title={pricing.title} description={pricing.description} hidden={steps.step !== 3}>
        {/* Collapsed by default so registration stays short; opening it
            keeps every answer optional. */}
        <details className="group" open={Boolean(errors.priceRange) || undefined}>
          <summary className="cursor-pointer list-none text-sm font-medium text-accent-dark marker:content-none">
            <span className="border-b border-accent-dark/40">{pricing.toggleLabel}</span>
            <span aria-hidden="true" className="ml-1 inline-block transition-transform group-open:rotate-90">
              →
            </span>
          </summary>
          <div className="mt-6 flex flex-col gap-5">
            <RadioGroup
              legend={pricing.chargesModelsLegend}
              name="chargesModels"
              options={pricing.chargesModelsOptions}
              value={chargesModels}
              onChange={setChargesModels}
            />

            {chargesModelsAnswered && (
              <>
                <fieldset className="flex flex-col">
                  <legend className="text-sm font-medium text-ink-900">{pricing.priceRangeLegend}</legend>
                  <p className="mt-1 text-sm text-ink-500">{pricing.priceRangeHint}</p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    <Field label={pricing.currencyLabel} htmlFor="provider-price-currency">
                      <Select
                        id="provider-price-currency"
                        name="priceCurrency"
                        value={effectiveCurrency}
                        onChange={(e) => setPriceCurrency(e.target.value)}
                      >
                        <option value="">Select…</option>
                        {CURRENCY_OPTIONS.map((code) => (
                          <option key={code} value={code}>
                            {currencyLabel(code)}
                          </option>
                        ))}
                        <option value="Other">Other</option>
                      </Select>
                      {effectiveCurrency === "Other" && (
                        <TextInput
                          className="mt-3"
                          name="priceCurrencyOther"
                          maxLength={3}
                          placeholder="e.g. THB"
                          aria-label={pricing.currencyOtherLabel}
                          value={priceCurrencyOther}
                          onChange={(e) => setPriceCurrencyOther(e.target.value)}
                        />
                      )}
                    </Field>
                    <Field label={pricing.priceFromLabel} htmlFor="provider-price-from">
                      <TextInput
                        id="provider-price-from"
                        name="priceFrom"
                        type="number"
                        inputMode="decimal"
                        min={0}
                        step="any"
                        value={priceFrom}
                        onChange={(e) => setPriceFrom(e.target.value)}
                      />
                    </Field>
                    <Field label={pricing.priceToLabel} htmlFor="provider-price-to" error={errors.priceRange}>
                      <TextInput
                        id="provider-price-to"
                        name="priceTo"
                        type="number"
                        inputMode="decimal"
                        min={0}
                        step="any"
                        value={priceTo}
                        onChange={(e) => setPriceTo(e.target.value)}
                      />
                    </Field>
                  </div>
                </fieldset>

                <RadioGroup
                  legend={pricing.feeCoversLegend}
                  name="feeCovers"
                  options={pricing.feeCoversOptions}
                  value={feeCovers}
                  onChange={setFeeCovers}
                />
              </>
            )}

            <RadioGroup
              legend={pricing.feeInterestLegend}
              name="feeInterest"
              options={pricing.feeInterestOptions}
              value={feeInterest}
              onChange={setFeeInterest}
            />

            <RadioGroup
              legend={pricing.feeStructureLegend}
              name="feeStructure"
              options={pricing.feeStructureOptions}
              value={feeStructure}
              onChange={setFeeStructure}
            />

            <RadioGroup
              legend={pricing.premiumLegend}
              name="premium"
              options={pricing.premiumOptions}
              value={premium}
              onChange={setPremium}
            />
          </div>
        </details>
      </FormSection>

      <FormSection step={4} title="Confirm" hidden={steps.step !== 3}>
        <div className="flex flex-col gap-3 border-t border-rule pt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-400">
            {international ? form.international.checkboxGroupLabel : "Founding Provider Pilot"}
          </p>
          <Checkbox id="provider-pilot" checked={pilot} onChange={setPilot}>
            {international ? form.international.pilotLabel : form.pilotLabel}
          </Checkbox>
          {!international && (
            <Checkbox id="provider-has-appointments" checked={hasAppointments} onChange={setHasAppointments}>
              {form.hasAppointmentsLabel}
            </Checkbox>
          )}
          <Checkbox id="provider-pricing-research" checked={pricingResearchInterest} onChange={setPricingResearchInterest}>
            {form.pricingResearchInterestLabel}
          </Checkbox>
        </div>

        <div className="flex flex-col gap-3 border-t border-rule pt-4">
          <Checkbox id="provider-privacy" checked={privacyAck} onChange={setPrivacyAck} required>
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
          <p className="border-l-2 border-rule pl-3 text-sm text-ink-600">{international ? form.international.serviceEmailsNotice : form.serviceEmailsNotice}</p>
          <Checkbox id="provider-marketing" checked={marketingOptIn} onChange={setMarketingOptIn}>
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
            {state === "submitting" ? "Sending…" : international ? form.international.submitLabel : form.submitLabel}
          </Button>
          <BackLink onBack={() => steps.goTo(2)} />
        </div>
      </FormSection>
    </form>
  );
}
