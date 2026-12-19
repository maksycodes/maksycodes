"use client";

import { useEffect, useRef, useState } from "react";
import { Combobox, ComboboxOption } from "./Combobox";
import { Field } from "./fields";
import { countries } from "@/content/countries";

export type CountryValue = { code: string; name: string } | null;

export type CityFieldValue = {
  city: string;
  cityId: string | null;
  region: string | null;
  latitude: number | null;
  longitude: number | null;
  selectionMethod: "" | "suggested" | "manual";
};

export const EMPTY_CITY_VALUE: CityFieldValue = {
  city: "",
  cityId: null,
  region: null,
  latitude: null,
  longitude: null,
  selectionMethod: "",
};

type CitySuggestion = {
  id: string;
  name: string;
  region: string | null;
  sublabel: string;
  latitude: number;
  longitude: number;
};

function toCountryOptions(list: { code: string; name: string }[]): ComboboxOption[] {
  return list.map((c) => ({ id: c.code, label: c.name }));
}

// Searches the small, already-bundled country list client-side: only the
// (much larger) city dataset needs a server round trip.
export function CountryCombobox({
  id,
  value,
  onChange,
  error,
  placeholder,
}: {
  id: string;
  value: CountryValue;
  onChange: (country: CountryValue) => void;
  error?: string;
  placeholder?: string;
}) {
  const [options, setOptions] = useState<ComboboxOption[]>(() => toCountryOptions(countries).slice(0, 12));

  function handleQueryChange(query: string) {
    const q = query.trim().toLowerCase();
    if (!q) {
      setOptions(toCountryOptions(countries).slice(0, 12));
      return;
    }
    setOptions(toCountryOptions(countries.filter((c) => c.name.toLowerCase().includes(q))).slice(0, 20));
  }

  return (
    <Combobox
      id={id}
      ariaLabel="Country"
      placeholder={placeholder ?? "Start typing a country"}
      value={value ? { id: value.code, label: value.name } : null}
      onChange={(opt) => onChange(opt ? { code: opt.id, name: opt.label } : null)}
      onQueryChange={handleQueryChange}
      options={options}
      error={error}
      autoComplete="country"
    />
  );
}

// Not exported: only ever used inside CityField, which also handles the
// "isn't listed" manual-entry fallback this component reports up to.
function CityCombobox({
  id,
  countryCode,
  value,
  onSelect,
  onManualSelect,
  manualOptionLabel,
  error,
  placeholder,
}: {
  id: string;
  countryCode: string;
  value: ComboboxOption | null;
  onSelect: (suggestion: CitySuggestion | null) => void;
  onManualSelect: () => void;
  manualOptionLabel: string;
  error?: string;
  placeholder?: string;
}) {
  const [suggestions, setSuggestions] = useState<CitySuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();
  const abortRef = useRef<AbortController | null>(null);

  async function fetchSuggestions(q: string) {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    try {
      const params = new URLSearchParams({ country: countryCode, q });
      const res = await fetch(`/api/locations/cities?${params.toString()}`, { signal: controller.signal });
      if (!res.ok) throw new Error("request failed");
      const data = await res.json();
      setSuggestions(data.results ?? []);
    } catch (err) {
      if ((err as Error).name !== "AbortError") setSuggestions([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setSuggestions([]);
    if (countryCode) fetchSuggestions("");
    return () => abortRef.current?.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countryCode]);

  function handleQueryChange(text: string) {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!countryCode) return;
    debounceRef.current = setTimeout(() => fetchSuggestions(text), 300);
  }

  function handleChange(option: ComboboxOption | null) {
    if (!option) {
      onSelect(null);
      return;
    }
    const match = suggestions.find((s) => s.id === option.id);
    if (match) onSelect(match);
  }

  return (
    <Combobox
      id={id}
      ariaLabel="Town or city"
      placeholder={!countryCode ? "Select a country first" : (placeholder ?? "Start typing your city or town")}
      value={value}
      onChange={handleChange}
      onQueryChange={handleQueryChange}
      options={suggestions.map((s) => ({ id: s.id, label: s.name, sublabel: s.sublabel }))}
      loading={loading}
      disabled={!countryCode}
      manualOptionLabel={manualOptionLabel}
      onManualSelect={onManualSelect}
      noResultsLabel="No matches: try a different spelling, or use the option below."
      autoComplete="address-level2"
      error={error}
    />
  );
}

// Combines the searchable city combobox with the "my city isn't listed"
// manual-entry fallback, switching between the two based on how `value` was
// last populated, so resetting `value` (e.g. a cleared or changed country)
// naturally snaps the field back to search mode with no extra state to track.
export function CityField({
  id,
  countryCode,
  value,
  onChange,
  notListedLabel,
  manualPlaceholder,
  searchAgainLabel,
  regionLabel = "State, county or region (optional)",
  error,
}: {
  id: string;
  countryCode: string;
  value: CityFieldValue;
  onChange: (value: CityFieldValue) => void;
  notListedLabel: string;
  manualPlaceholder?: string;
  searchAgainLabel: string;
  regionLabel?: string;
  error?: string;
}) {
  if (value.selectionMethod === "manual") {
    return (
      <div className="flex flex-col gap-1.5">
        <input
          id={id}
          name={id}
          autoComplete="address-level2"
          placeholder={manualPlaceholder}
          value={value.city}
          onChange={(e) => onChange({ ...EMPTY_CITY_VALUE, region: value.region, city: e.target.value, selectionMethod: "manual" })}
          className="w-full rounded-[2px] border border-[#CDBDB3] bg-paper px-4 py-2.5 text-ink-900 placeholder:text-ink-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-invalid={Boolean(error)}
        />
        {/* Typed places have no gazetteer region, so ask for it as its own
            optional value rather than letting it run into the city name. */}
        <label htmlFor={`${id}-region`} className="mt-2 text-xs font-medium text-ink-700">
          {regionLabel}
        </label>
        <input
          id={`${id}-region`}
          name={`${id}-region`}
          autoComplete="address-level1"
          value={value.region ?? ""}
          onChange={(e) => onChange({ ...value, region: e.target.value || null, selectionMethod: "manual" })}
          className="w-full rounded-[2px] border border-[#CDBDB3] bg-paper px-4 py-2.5 text-ink-900 placeholder:text-ink-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        />
        <button
          type="button"
          onClick={() => onChange(EMPTY_CITY_VALUE)}
          className="self-start text-xs text-accent underline underline-offset-2"
        >
          {searchAgainLabel}
        </button>
        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <CityCombobox
      id={id}
      countryCode={countryCode}
      value={value.cityId ? { id: value.cityId, label: value.city, sublabel: value.region ?? undefined } : null}
      onSelect={(suggestion) =>
        onChange(
          suggestion
            ? {
                city: suggestion.name,
                cityId: suggestion.id,
                region: suggestion.region,
                latitude: suggestion.latitude,
                longitude: suggestion.longitude,
                selectionMethod: "suggested",
              }
            : EMPTY_CITY_VALUE,
        )
      }
      onManualSelect={() => onChange({ ...EMPTY_CITY_VALUE, selectionMethod: "manual" })}
      manualOptionLabel={notListedLabel}
      error={error}
    />
  );
}

export type PreferredLocation = {
  label: string;
  cityId: string | null;
  region: string | null;
  latitude: number | null;
  longitude: number | null;
};

// A tag-style "add several places" field built on the same city search: each
// pick (or manual entry) is appended to `values` and the input immediately
// clears so another can be added, rather than replacing a single selection
// the way CityField does.
export function MultiCityField({
  id,
  countryCode,
  values,
  onChange,
  notListedLabel,
  manualPlaceholder,
  searchPlaceholder,
  addLabel = "Add",
  searchAgainLabel,
  removeLabel = "Remove",
}: {
  id: string;
  countryCode: string;
  values: PreferredLocation[];
  onChange: (values: PreferredLocation[]) => void;
  notListedLabel: string;
  manualPlaceholder?: string;
  searchPlaceholder?: string;
  addLabel?: string;
  searchAgainLabel: string;
  removeLabel?: string;
}) {
  const [draft, setDraft] = useState<CityFieldValue>(EMPTY_CITY_VALUE);

  function addValue(entry: PreferredLocation) {
    const alreadyAdded = values.some((v) =>
      entry.cityId ? v.cityId === entry.cityId : v.label.toLowerCase() === entry.label.toLowerCase(),
    );
    if (!alreadyAdded) onChange([...values, entry]);
    setDraft(EMPTY_CITY_VALUE);
  }

  function handleManualAdd() {
    if (!draft.city.trim()) return;
    addValue({ label: draft.city.trim(), cityId: null, region: null, latitude: null, longitude: null });
  }

  return (
    <div className="flex flex-col gap-2">
      {values.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {values.map((v, index) => (
            <li
              key={`${v.cityId ?? v.label}-${index}`}
              className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#CDBDB3] bg-paper px-3 py-1.5 text-sm text-ink-700"
            >
              {v.label}
              <button
                type="button"
                onClick={() => onChange(values.filter((_, i) => i !== index))}
                aria-label={`${removeLabel}: ${v.label}`}
                className="text-ink-400 hover:text-ink-700"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}

      {draft.selectionMethod === "manual" ? (
        <div className="flex flex-col gap-1.5">
          <div className="flex gap-2">
            <input
              id={id}
              name={id}
              placeholder={manualPlaceholder}
              value={draft.city}
              onChange={(e) => setDraft({ ...EMPTY_CITY_VALUE, city: e.target.value, selectionMethod: "manual" })}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleManualAdd();
                }
              }}
              className="w-full rounded-[2px] border border-[#CDBDB3] bg-paper px-4 py-2.5 text-ink-900 placeholder:text-ink-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            />
            <button
              type="button"
              onClick={handleManualAdd}
              className="shrink-0 rounded-[2px] border border-[#CDBDB3] px-4 py-2.5 text-sm font-medium text-ink-700 hover:border-ink-500"
            >
              {addLabel}
            </button>
          </div>
          <button
            type="button"
            onClick={() => setDraft(EMPTY_CITY_VALUE)}
            className="self-start text-xs text-accent underline underline-offset-2"
          >
            {searchAgainLabel}
          </button>
        </div>
      ) : (
        <CityCombobox
          // Remounts the search box after every pick, which is what actually
          // clears its displayed text for the next entry: the combobox
          // itself has no "selected value" to fall back to here (`value` is
          // always null, since picks are appended to `values` instead), so
          // without a fresh instance its text field would keep showing
          // whatever was last chosen.
          key={values.length}
          id={id}
          countryCode={countryCode}
          value={null}
          onSelect={(suggestion) =>
            suggestion &&
            addValue({
              label: suggestion.region ? `${suggestion.name}, ${suggestion.region}` : suggestion.name,
              cityId: suggestion.id,
              region: suggestion.region,
              latitude: suggestion.latitude,
              longitude: suggestion.longitude,
            })
          }
          onManualSelect={() => setDraft({ ...EMPTY_CITY_VALUE, selectionMethod: "manual" })}
          manualOptionLabel={notListedLabel}
          placeholder={searchPlaceholder}
        />
      )}
    </div>
  );
}

export type CountryTag = { code: string; name: string };

// A tag-style "add several countries" field, for things like a brand's
// markets served, no server round trip needed since the whole country list
// is already bundled, so this just filters it client-side like
// CountryCombobox does, but appends each pick to a list instead of replacing
// a single selection.
export function MultiCountryField({
  id,
  values,
  onChange,
  placeholder,
  removeLabel = "Remove",
}: {
  id: string;
  values: CountryTag[];
  onChange: (values: CountryTag[]) => void;
  placeholder?: string;
  removeLabel?: string;
}) {
  const [options, setOptions] = useState<ComboboxOption[]>(() => toCountryOptions(countries).slice(0, 12));

  function handleQueryChange(query: string) {
    const q = query.trim().toLowerCase();
    if (!q) {
      setOptions(toCountryOptions(countries).slice(0, 12));
      return;
    }
    setOptions(toCountryOptions(countries.filter((c) => c.name.toLowerCase().includes(q))).slice(0, 20));
  }

  function handleSelect(option: ComboboxOption | null) {
    if (!option) return;
    if (values.some((v) => v.code === option.id)) return;
    onChange([...values, { code: option.id, name: option.label }]);
  }

  return (
    <div className="flex flex-col gap-2">
      {values.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {values.map((v, index) => (
            <li
              key={v.code}
              className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#CDBDB3] bg-paper px-3 py-1.5 text-sm text-ink-700"
            >
              {v.name}
              <button
                type="button"
                onClick={() => onChange(values.filter((_, i) => i !== index))}
                aria-label={`${removeLabel}: ${v.name}`}
                className="text-ink-400 hover:text-ink-700"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
      <Combobox
        // Same remount-on-add trick as MultiCityField: `value` is always
        // null here (picks go into `values`, not a single selection), so
        // without a fresh instance the box would keep showing the last pick.
        key={values.length}
        id={id}
        ariaLabel="Country"
        placeholder={placeholder ?? "Start typing a country"}
        value={null}
        onChange={handleSelect}
        onQueryChange={handleQueryChange}
        options={options}
        autoComplete="off"
      />
    </div>
  );
}

export type LocationRow = { country: CountryValue; city: CityFieldValue };
export const EMPTY_LOCATION_ROW: LocationRow = { country: null, city: EMPTY_CITY_VALUE };

export function rowHasContent(row: LocationRow): boolean {
  return Boolean(row.country) || Boolean(row.city.city.trim());
}

export function rowIsComplete(row: LocationRow): boolean {
  return Boolean(row.country) && Boolean(row.city.city.trim());
}

// Validates a set of location rows: when `requireFirst` is true (the
// organisation must give at least one full location), an empty set reports
// one error on row 0; either way, any row that's been partly filled in
// (a country with no city, or vice versa) reports its own error, so nothing
// half-finished is silently dropped from the submission.
export function validateLocationRows(
  rows: LocationRow[],
  copy: { locationRequiredError: string; countryRequiredError: string; cityRequiredError: string },
  requireFirst = true,
): Record<number, string> {
  const errors: Record<number, string> = {};
  const contentRows = rows.filter(rowHasContent);
  if (requireFirst && contentRows.length === 0) {
    errors[0] = copy.locationRequiredError;
    return errors;
  }
  rows.forEach((row, index) => {
    if (rowHasContent(row) && !rowIsComplete(row)) {
      errors[index] = !row.country ? copy.countryRequiredError : copy.cityRequiredError;
    }
  });
  return errors;
}

// Repeatable "country + city" rows: an organisation operating from several
// places (a provider's training sites, a brand's event locations) adds one
// row per location, each with its own independent country, so locations
// scattered across different countries are captured as separate, fully
// structured entries rather than forced into a single country for the whole
// form. Shared by ProviderForm and BrandForm rather than each rebuilding it.
export function LocationRowsField({
  idPrefix,
  rows,
  onChange,
  errors = {},
  maxRows = 5,
  requireFirst = true,
  heading,
  intro,
  countryPlaceholder,
  cityNotListedLabel,
  cityManualPlaceholder,
  citySearchAgainLabel,
  countryRequiredError,
  cityRequiredError,
  locationRequiredError,
  addLabel,
  removeLabel,
}: {
  idPrefix: string;
  rows: LocationRow[];
  onChange: (rows: LocationRow[]) => void;
  // Owned by the consuming form, same as any other field's errors: computed
  // by validateLocationRows() in handleSubmit and only passed in once a
  // submit has actually been attempted, so nothing appears "required" before
  // the person has tried to submit.
  errors?: Record<number, string>;
  maxRows?: number;
  requireFirst?: boolean;
  heading: string;
  intro: string;
  countryPlaceholder?: string;
  cityNotListedLabel: string;
  cityManualPlaceholder?: string;
  citySearchAgainLabel: string;
  countryRequiredError: string;
  cityRequiredError: string;
  locationRequiredError: string;
  addLabel: string;
  removeLabel: string;
}) {
  function updateRowCountry(index: number, country: CountryValue) {
    onChange(rows.map((row, i) => (i === index ? { country, city: EMPTY_CITY_VALUE } : row)));
  }

  function updateRowCity(index: number, city: CityFieldValue) {
    onChange(rows.map((row, i) => (i === index ? { ...row, city } : row)));
  }

  function addRow() {
    if (rows.length < maxRows) onChange([...rows, EMPTY_LOCATION_ROW]);
  }

  function removeRow(index: number) {
    onChange(rows.filter((_, i) => i !== index));
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-sm font-medium text-ink-900">
          {heading}
          {requireFirst && (
            <span aria-hidden="true" className="text-accent">
              {" "}
              *
            </span>
          )}
        </p>
        <p className="mt-1 text-sm text-ink-500">{intro}</p>
      </div>

      {rows.map((row, index) => (
        <div key={index} className="rounded-[2px] border border-rule p-4">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              label="Country"
              htmlFor={`${idPrefix}-${index}-country`}
              required={requireFirst && index === 0}
              error={errors[index] === countryRequiredError ? errors[index] : undefined}
            >
              <CountryCombobox
                id={`${idPrefix}-${index}-country`}
                value={row.country}
                onChange={(country) => updateRowCountry(index, country)}
                placeholder={countryPlaceholder}
              />
            </Field>
            <Field
              label="Town or city"
              htmlFor={`${idPrefix}-${index}-city`}
              required={requireFirst && index === 0}
              error={errors[index] === cityRequiredError ? errors[index] : undefined}
            >
              <CityField
                id={`${idPrefix}-${index}-city`}
                countryCode={row.country?.code ?? ""}
                value={row.city}
                onChange={(city) => updateRowCity(index, city)}
                notListedLabel={cityNotListedLabel}
                manualPlaceholder={cityManualPlaceholder}
                searchAgainLabel={citySearchAgainLabel}
              />
            </Field>
          </div>
          {rows.length > 1 && (
            <button
              type="button"
              onClick={() => removeRow(index)}
              className="mt-3 text-xs text-ink-500 underline underline-offset-2 hover:text-ink-700"
            >
              {removeLabel}
            </button>
          )}
        </div>
      ))}

      {errors[0] === locationRequiredError && (
        <p role="alert" className="text-sm text-red-700">
          {locationRequiredError}
        </p>
      )}

      {rows.length < maxRows && (
        <button type="button" onClick={addRow} className="self-start text-sm font-medium text-accent underline underline-offset-2">
          {addLabel}
        </button>
      )}
    </div>
  );
}
