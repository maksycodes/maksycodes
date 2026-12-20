"use client";

import { KeyboardEvent, useEffect, useRef, useState } from "react";

export type ComboboxOption = {
  id: string;
  label: string;
  sublabel?: string;
};

const inputClasses =
  "w-full rounded-[2px] border border-[#CDBDB3] bg-paper px-4 py-2.5 text-ink-900 placeholder:text-ink-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:bg-paper-muted disabled:text-ink-400";

// A single accessible combobox implementation (WAI-ARIA combobox pattern)
// shared by the Country and City fields on every registration form. It owns
// its own displayed text and keeps that text authoritative: on blur without
// a confirmed selection, the text reverts to the last selected option (or
// clears) rather than leaving the form holding typed text that doesn't match
// any structured value.
export function Combobox({
  id,
  value,
  onChange,
  onQueryChange,
  options,
  loading,
  disabled,
  placeholder,
  ariaLabel,
  manualOptionLabel,
  onManualSelect,
  noResultsLabel = "No matches found",
  autoComplete,
  error,
}: {
  id: string;
  value: ComboboxOption | null;
  onChange: (option: ComboboxOption | null) => void;
  onQueryChange?: (query: string) => void;
  options: ComboboxOption[];
  loading?: boolean;
  disabled?: boolean;
  placeholder?: string;
  ariaLabel: string;
  manualOptionLabel?: string;
  onManualSelect?: () => void;
  noResultsLabel?: string;
  autoComplete?: string;
  error?: string;
}) {
  const [query, setQuery] = useState(value?.label ?? "");
  const [isOpen, setIsOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(-1);
  const blurTimeout = useRef<ReturnType<typeof setTimeout>>();
  const listboxId = `${id}-listbox`;

  useEffect(() => {
    setQuery(value?.label ?? "");
  }, [value]);

  const totalCount = options.length + (manualOptionLabel ? 1 : 0);

  function openList() {
    if (disabled) return;
    setIsOpen(true);
  }

  function closeList({ revert }: { revert: boolean }) {
    setIsOpen(false);
    setHighlighted(-1);
    if (revert) setQuery(value?.label ?? "");
  }

  function selectOption(option: ComboboxOption) {
    onChange(option);
    setQuery(option.label);
    closeList({ revert: false });
  }

  function selectManual() {
    onManualSelect?.();
    closeList({ revert: false });
  }

  function handleChange(text: string) {
    setQuery(text);
    setHighlighted(-1);
    openList();
    onQueryChange?.(text);
    if (value && text !== value.label) onChange(null);
  }

  function handleBlur() {
    // Delay so a click on an option (mousedown fires first) registers before
    // the listbox unmounts, otherwise the blur would close it first.
    blurTimeout.current = setTimeout(() => closeList({ revert: true }), 120);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (disabled) return;
    if (!isOpen && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      openList();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlighted((i) => Math.min(i + 1, totalCount - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlighted((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      if (!isOpen || highlighted < 0) return;
      e.preventDefault();
      if (highlighted < options.length) selectOption(options[highlighted]);
      else selectManual();
    } else if (e.key === "Escape") {
      closeList({ revert: true });
    }
  }

  const activeId =
    highlighted < 0
      ? undefined
      : highlighted < options.length
        ? `${id}-option-${highlighted}`
        : `${id}-option-manual`;

  return (
    <div className="relative">
      <input
        id={id}
        role="combobox"
        aria-label={ariaLabel}
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-autocomplete="list"
        aria-activedescendant={activeId}
        aria-invalid={Boolean(error)}
        // Matches the error id the wrapping Field renders for this input.
        aria-describedby={error ? `${id}-error` : undefined}
        autoComplete={autoComplete ?? "off"}
        className={inputClasses}
        placeholder={placeholder}
        disabled={disabled}
        value={query}
        onChange={(e) => handleChange(e.target.value)}
        onFocus={openList}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
      />
      {isOpen && !disabled && (
        <ul
          id={listboxId}
          role="listbox"
          className="absolute z-20 mt-1 max-h-64 w-full overflow-auto rounded-[2px] border border-ink-300 bg-white py-1"
        >
          {loading && <li className="px-4 py-2 text-sm text-ink-400">Searching…</li>}
          {!loading && options.length === 0 && (
            <li className="px-4 py-2 text-sm text-ink-400">{noResultsLabel}</li>
          )}
          {!loading &&
            options.map((option, index) => (
              <li
                key={option.id}
                id={`${id}-option-${index}`}
                role="option"
                aria-selected={highlighted === index}
                onMouseDown={(e) => {
                  e.preventDefault();
                  selectOption(option);
                }}
                onMouseEnter={() => setHighlighted(index)}
                className={`cursor-pointer px-4 py-2 text-sm ${
                  highlighted === index ? "bg-paper-muted text-ink-900" : "text-ink-700"
                }`}
              >
                {/* The comma is real text, not spacing, so the option reads
                    "Atlanta, Georgia, United States" to screen readers and
                    when copied, not "AtlantaGeorgia, United States". */}
                <span>{option.label}</span>
                {option.sublabel && <span className="text-ink-400">, {option.sublabel}</span>}
              </li>
            ))}
          {manualOptionLabel && (
            <li
              id={`${id}-option-manual`}
              role="option"
              aria-selected={highlighted === options.length}
              onMouseDown={(e) => {
                e.preventDefault();
                selectManual();
              }}
              onMouseEnter={() => setHighlighted(options.length)}
              className={`cursor-pointer border-t border-ink-100 px-4 py-2 text-sm italic ${
                highlighted === options.length ? "bg-paper-muted text-ink-900" : "text-ink-500"
              }`}
            >
              {manualOptionLabel}
            </li>
          )}
        </ul>
      )}
    </div>
  );
}
