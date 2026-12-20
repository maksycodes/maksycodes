"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/content/global";
import { TAXONOMY_VERSION, categoryIdsFromLabels, otherCategoryLabel, treatmentCategories } from "@/content/taxonomy";
import { CONSENT_VERSION } from "@/lib/consentVersion";
import { modelsPage } from "@/content/models";
import { submitToFormspree, SubmitState } from "@/lib/formspree";
import { getUtmParams, trackEvent } from "@/lib/analytics";
import { isLikelyPilotArea } from "@/lib/location";
import Link from "next/link";
import { Field, TextInput, CheckboxGroup, RadioGroup, Checkbox, FormNotice, FormSuccess, Honeypot, FormSection } from "./fields";
import {
  CountryCombobox,
  CityField,
  MultiCityField,
  CountryValue,
  CityFieldValue,
  PreferredLocation,
  EMPTY_CITY_VALUE,
} from "./LocationFields";
import { Button } from "../ui/Button";
import { useFormSteps, StepProgress, StepNav, BackLink } from "./steps";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const { form } = modelsPage;

// Progressive completion: the error keys each step owns, and its title.
const STEP_KEYS = [
  ["firstName", "email", "country", "city"],
  ["travel", "categories", "availability", "minimumNotice", "priceInterest"],
  ["ageConfirmed", "privacyAck"],
];
const STEP_TITLES = ["About you", "What you'd like", "Confirm"];

export function ModelForm() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [country, setCountry] = useState<CountryValue>(null);
  const [cityValue, setCityValue] = useState<CityFieldValue>(EMPTY_CITY_VALUE);
  const [postcode, setPostcode] = useState("");
  const [preferredLocations, setPreferredLocations] = useState<PreferredLocation[]>([]);
  const [travel, setTravel] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [categoriesOther, setCategoriesOther] = useState("");
  const [availability, setAvailability] = useState<string[]>([]);
  const [minimumNotice, setMinimumNotice] = useState("");
  const [priceInterest, setPriceInterest] = useState("");
  const [heardAboutUs, setHeardAboutUs] = useState("");
  const [heardAboutUsOther, setHeardAboutUsOther] = useState("");
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [privacyAck, setPrivacyAck] = useState(false);
  const [gotcha, setGotcha] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<SubmitState>("idle");
  const hasStarted = useRef(false);
  const hasCapturedLocation = useRef(false);
  const steps = useFormSteps(STEP_KEYS);

  // Arriving from the homepage category explorer (/models?interest=<id>)
  // preselects that category. Read once on mount; the visitor can untick it.
  useEffect(() => {
    const interest = new URLSearchParams(window.location.search).get("interest");
    const match = treatmentCategories.find((c) => c.id === interest);
    if (match) setCategories((current) => (current.includes(match.label) ? current : [...current, match.label]));
  }, []);

  function markStarted() {
    if (hasStarted.current) return;
    hasStarted.current = true;
    trackEvent("model_signup_started");
  }

  function handleCategoriesChange(next: string[]) {
    setCategories(next);
    trackEvent("category_selected", { context: "model", categories: next });
  }

  function handleMinimumNoticeChange(next: string) {
    setMinimumNotice(next);
    trackEvent("short_notice_selected", { context: "model", minimum_notice: next });
  }

  function handleCityChange(next: CityFieldValue) {
    setCityValue(next);
    // Only records that a location was entered, never the value itself,
    // which isn't needed for analytics and shouldn't be collected purely
    // to track form progress.
    if (!hasCapturedLocation.current && next.city.trim()) {
      hasCapturedLocation.current = true;
      trackEvent("location_captured", { context: "model" });
    }
  }

  function handleCountryChange(next: CountryValue) {
    setCountry(next);
    // A city (and any region/coordinates that came with it) only makes
    // sense for the country it was found in.
    setCityValue(EMPTY_CITY_VALUE);
  }

  function validate() {
    const nextErrors: Record<string, string> = {};
    if (!firstName.trim()) nextErrors.firstName = "Please enter your first name.";
    if (!email.trim()) nextErrors.email = "Please enter your email address.";
    else if (!EMAIL_PATTERN.test(email)) nextErrors.email = "Please enter a valid email address.";
    if (!country) nextErrors.country = form.countryRequiredError;
    if (!cityValue.city.trim()) nextErrors.city = form.cityRequiredError;
    if (!travel) nextErrors.travel = form.travelRequiredError;
    if (categories.length === 0) nextErrors.categories = form.categoriesRequiredError;
    if (availability.length === 0) nextErrors.availability = form.availabilityRequiredError;
    if (!minimumNotice) nextErrors.minimumNotice = form.minimumNoticeRequiredError;
    if (!priceInterest) nextErrors.priceInterest = form.priceInterestRequiredError;
    if (!ageConfirmed) nextErrors.ageConfirmed = "Please confirm you're 18 or over to join.";
    if (!privacyAck) nextErrors.privacyAck = "Please confirm you've read the Privacy Policy.";
    return nextErrors;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors = validate();

    // Before the last step, submitting means "Continue": check this step only.
    if (!steps.isLast) {
      const stepErrors = steps.errorsForStep(nextErrors);
      setErrors(stepErrors ?? {});
      if (!stepErrors) steps.goTo(steps.step + 1);
      return;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = steps.firstStepWithError(nextErrors);
      if (first && first !== steps.step) steps.goTo(first);
      return;
    }

    setState("submitting");
    try {
      await submitToFormspree(siteConfig.formspree.modelFormId, {
        user_type: "model",
        first_name: firstName,
        email,
        mobile,
        country_code: country?.code ?? "",
        country_name: country?.name ?? "",
        city: cityValue.city,
        city_geoname_id: cityValue.cityId,
        region: cityValue.region,
        latitude: cityValue.latitude,
        longitude: cityValue.longitude,
        location_data_source:
          cityValue.selectionMethod === "suggested" ? "geonames" : cityValue.selectionMethod === "manual" ? "user_entered" : "",
        city_selection_method: cityValue.selectionMethod || null,
        postcode,
        preferred_locations: preferredLocations.map((p) => ({
          city: p.label,
          city_geoname_id: p.cityId,
          region: p.region,
          latitude: p.latitude,
          longitude: p.longitude,
        })),
        travel_distance: travel,
        categories,
        category_ids: categoryIdsFromLabels(categories),
        taxonomy_version: TAXONOMY_VERSION,
        categories_other: categoriesOther,
        availability,
        minimum_notice: minimumNotice,
        price_interest: priceInterest,
        heard_about_us: heardAboutUs,
        heard_about_us_other: heardAboutUsOther,
        age_confirmed: ageConfirmed,
        // Replaces the old single `consent` field (see
        // docs/data-architecture/consent-and-forms.md for the mapping).
        privacy_acknowledged: privacyAck,
        service_emails_notice_shown: true,
        marketing_opt_in: marketingOptIn,
        consent_version: CONSENT_VERSION,
        _gotcha: gotcha,
        ...getUtmParams(),
      });
      trackEvent("model_signup_completed");
      setState("success");
      // Best-effort: the sign-up itself already succeeded above, so a
      // failure here shouldn't affect the visitor's experience.
      fetch("/api/signup-count", { method: "POST" }).catch(() => {});
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    const inPilotArea = isLikelyPilotArea(
      country?.code ?? "",
      cityValue.city,
      postcode,
      cityValue.latitude !== null && cityValue.longitude !== null
        ? { latitude: cityValue.latitude, longitude: cityValue.longitude }
        : null,
    );
    return (
      <FormSuccess
        heading={inPilotArea ? form.successHeadingPilotArea : form.successHeadingElsewhere}
        body={inPilotArea ? form.successBodyPilotArea : form.successBodyElsewhere}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <Honeypot id="_gotcha-model" value={gotcha} onChange={setGotcha} />

      <StepProgress step={steps.step} total={steps.total} title={STEP_TITLES[steps.step - 1]} topRef={steps.topRef} />

      <FormSection step={1} title="About you" hidden={steps.step !== 1}>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="First name" htmlFor="model-first-name" required error={errors.firstName}>
            <TextInput
              id="model-first-name"
              name="firstName"
              autoComplete="given-name"
              value={firstName}
              onFocus={markStarted}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </Field>
          <Field label="Email" htmlFor="model-email" required error={errors.email}>
            <TextInput
              id="model-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Country" htmlFor="model-country" required error={errors.country}>
            <CountryCombobox
              id="model-country"
              value={country}
              onChange={handleCountryChange}
              error={errors.country}
              placeholder={form.countryPlaceholder}
            />
          </Field>
          <Field label="Town or city, where you live" htmlFor="model-city" required error={errors.city}>
            <CityField
              id="model-city"
              countryCode={country?.code ?? ""}
              value={cityValue}
              onChange={handleCityChange}
              notListedLabel={form.cityNotListedLabel}
              manualPlaceholder={form.cityManualPlaceholder}
              searchAgainLabel={form.citySearchAgainLabel}
              error={errors.city}
            />
          </Field>
        </div>

        {/* Optional extras, folded away so the first step stays short. */}
        <details className="group border-t border-ink-100 pt-4">
          <summary className="cursor-pointer list-none text-sm font-medium text-ink-900">
            <span className="text-accent group-open:hidden">+ </span>
            <span className="hidden text-accent group-open:inline">− </span>
            Add a mobile number, postcode or preferred areas (optional)
          </summary>
          <div className="mt-5 flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Mobile (helps with short-notice opportunities)" htmlFor="model-mobile" optional>
                <TextInput
                  id="model-mobile"
                  name="mobile"
                  type="tel"
                  autoComplete="tel"
                  placeholder="e.g. +44 7700 900000"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                />
              </Field>
              <Field label="Postcode / ZIP code" htmlFor="model-postcode" optional>
                <TextInput
                  id="model-postcode"
                  name="postcode"
                  autoComplete="postal-code"
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value)}
                />
              </Field>
            </div>
            <Field label="Preferred areas, where you'd attend an opportunity" htmlFor="model-preferred-locations" optional>
              <MultiCityField
                id="model-preferred-locations"
                countryCode={country?.code ?? ""}
                values={preferredLocations}
                onChange={setPreferredLocations}
                notListedLabel={form.preferredLocationsNotListedLabel}
                manualPlaceholder={form.preferredLocationsManualPlaceholder}
                searchPlaceholder={form.preferredLocationsSearchPlaceholder}
                searchAgainLabel={form.preferredLocationsSearchAgainLabel}
                addLabel={form.preferredLocationsAddLabel}
                removeLabel={form.preferredLocationsRemoveLabel}
              />
            </Field>
          </div>
        </details>

        <StepNav step={1} onBack={() => steps.goTo(steps.step - 1)} />
      </FormSection>

      <FormSection
        step={2}
        title="What you'd like"
        description="Helps us match you to opportunities that suit you."
        hidden={steps.step !== 2}
      >
        <RadioGroup
          legend="How far are you willing to travel?"
          name="travel"
          options={form.travelOptions}
          value={travel}
          onChange={setTravel}
          required
          error={errors.travel}
        />

        <CheckboxGroup
          legend="Categories interested in"
          name="categories"
          options={form.categoryOptions}
          otherOption={otherCategoryLabel}
          values={categories}
          onChange={handleCategoriesChange}
          required
          error={errors.categories}
          otherValue={categoriesOther}
          onOtherChange={setCategoriesOther}
        />

        <CheckboxGroup
          legend="Availability"
          name="availability"
          options={form.availabilityOptions}
          values={availability}
          onChange={setAvailability}
          required
          error={errors.availability}
        />

        <RadioGroup
          legend="What's the shortest notice you could make an opportunity?"
          name="minimumNotice"
          options={form.minimumNoticeOptions}
          value={minimumNotice}
          onChange={handleMinimumNoticeChange}
          required
          error={errors.minimumNotice}
        />

        <RadioGroup
          legend="How open are you to priced opportunities?"
          name="priceInterest"
          options={form.priceInterestOptions}
          value={priceInterest}
          onChange={setPriceInterest}
          required
          error={errors.priceInterest}
        />

        <RadioGroup
          legend="How did you hear about LOTACHI? (optional)"
          name="heardAboutUs"
          options={form.heardAboutUsOptions}
          value={heardAboutUs}
          onChange={setHeardAboutUs}
          otherValue={heardAboutUsOther}
          onOtherChange={setHeardAboutUsOther}
        />

        <StepNav step={2} onBack={() => steps.goTo(1)} />
      </FormSection>

      <FormSection
        step={3}
        title="Confirm"
        description="Suitability, consent and supervision always stay with the provider. Under our Model Care Standard, providers ask for promotional photo or video consent separately from treatment consent."
        hidden={steps.step !== 3}
      >
        <div className="flex flex-col gap-3">
          <Checkbox id="model-age" checked={ageConfirmed} onChange={setAgeConfirmed} required>
            {form.ageConfirmLabel}
          </Checkbox>
          {errors.ageConfirmed && (
            <p role="alert" className="-mt-2 text-sm text-red-700">
              {errors.ageConfirmed}
            </p>
          )}

          <Checkbox id="model-privacy" checked={privacyAck} onChange={setPrivacyAck} required>
            I&apos;ve read the{" "}
            <Link href="/privacy" className="text-accent underline underline-offset-2">
              Privacy Policy
            </Link>
            , which explains how LOTACHI uses my details.
          </Checkbox>
          {errors.privacyAck && (
            <p role="alert" className="-mt-2 text-sm text-red-700">
              {errors.privacyAck}
            </p>
          )}

          <p className="border-l-2 border-rule pl-3 text-sm text-ink-600">{form.serviceEmailsNotice}</p>

          <Checkbox id="model-marketing" checked={marketingOptIn} onChange={setMarketingOptIn}>
            {form.marketingLabel}
          </Checkbox>
        </div>

        {state === "error" && (
          <FormNotice tone="error">
            {form.errorMessage} {siteConfig.emails.general}.
          </FormNotice>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-4">
          <Button type="submit" variant="accent" disabled={state === "submitting"}>
            {state === "submitting" ? "Sending…" : form.submitLabel}
          </Button>
          <BackLink onBack={() => steps.goTo(2)} />
        </div>
      </FormSection>
    </form>
  );
}
