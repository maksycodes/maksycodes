"use client";

import { useEffect, useRef, useState } from "react";
import { Combobox, ComboboxOption } from "./Combobox";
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

// Searches the small, already-bundled country list client-side — only the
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

// Not exported — only ever used inside CityField, which also handles the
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
      noResultsLabel="No matches — try a different spelling, or use the option below."
      autoComplete="address-level2"
      error={error}
    />
  );
}

// Combines the searchable city combobox with the "my city isn't listed"
// manual-entry fallback, switching between the two based on how `value` was
// last populated — so resetting `value` (e.g. a cleared or changed country)
// naturally snaps the field back to search mode with no extra state to track.
export function CityField({
  id,
  countryCode,
  value,
  onChange,
  notListedLabel,
  manualPlaceholder,
  searchAgainLabel,
  error,
}: {
  id: string;
  countryCode: string;
  value: CityFieldValue;
  onChange: (value: CityFieldValue) => void;
  notListedLabel: string;
  manualPlaceholder?: string;
  searchAgainLabel: string;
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
          onChange={(e) => onChange({ ...EMPTY_CITY_VALUE, city: e.target.value, selectionMethod: "manual" })}
          className="w-full rounded-lg border border-ink-200 bg-paper px-4 py-2.5 text-ink-900 placeholder:text-ink-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-invalid={Boolean(error)}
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
              className="inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-paper-muted px-3 py-1.5 text-sm text-ink-700"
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
              className="w-full rounded-lg border border-ink-200 bg-paper px-4 py-2.5 text-ink-900 placeholder:text-ink-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            />
            <button
              type="button"
              onClick={handleManualAdd}
              className="shrink-0 rounded-lg border border-ink-300 px-4 py-2.5 text-sm font-medium text-ink-700 hover:border-ink-500"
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
