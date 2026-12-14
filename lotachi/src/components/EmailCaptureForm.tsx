"use client";

import { FormEvent, useId, useState } from "react";
import { siteConfig, footer } from "@/content/global";
import { submitToFormspree } from "@/lib/formspree";
import { getUtmParams, trackEvent } from "@/lib/analytics";
import { Honeypot } from "./forms/fields";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// A reusable progressive capture: email is always required, city is
// optional and only shown when `withCity` is set. This is deliberately NOT
// the full ModelForm — it's the lightweight first step of progressive
// onboarding (see the homepage hero and closing CTA), capturing just
// enough to add someone to early access. Anyone who wants to specify
// treatment preferences now can still do that on the full /models form.
export function EmailCaptureForm({
  source = "footer_email_capture",
  emailLabel = "Email address",
  emailPlaceholder,
  withCity = false,
  cityLabel = "Your city",
  cityPlaceholder = "e.g. Manchester, Lagos",
  submitLabel,
  successMessage,
  variant = "dark",
  idPrefix,
}: {
  source?: string;
  emailLabel?: string;
  emailPlaceholder?: string;
  withCity?: boolean;
  cityLabel?: string;
  cityPlaceholder?: string;
  submitLabel?: string;
  successMessage?: string;
  // "dark": pale border/text for a dark (ink-900) background, e.g. the
  // footer and the closing CTA band. "light": for a paper-coloured
  // background, e.g. the hero.
  variant?: "dark" | "light";
  idPrefix?: string;
}) {
  const reactId = useId();
  const prefix = idPrefix ?? reactId;
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [gotcha, setGotcha] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!EMAIL_PATTERN.test(email)) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      await submitToFormspree(siteConfig.formspree.contactFormId, {
        source,
        email,
        ...(withCity && city ? { city } : {}),
        _gotcha: gotcha,
        ...getUtmParams(),
      });
      trackEvent("form_complete", { form: source });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p className={variant === "dark" ? "text-sm text-ink-200" : "text-sm text-ink-600"}>
        {successMessage ?? footer.emailCapture.successMessage}
      </p>
    );
  }

  const inputClasses =
    variant === "dark"
      ? "w-full rounded-[2px] border border-ink-600 bg-transparent px-4 py-2.5 text-sm text-paper placeholder:text-ink-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush"
      : "w-full rounded-[2px] border border-ink-200 bg-paper px-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";
  const buttonClasses =
    variant === "dark"
      ? "inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-blush px-5 py-2.5 text-sm font-medium text-ink-900 transition-colors hover:bg-paper disabled:opacity-60"
      : "inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-accent px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent-dark disabled:opacity-60";

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
      <Honeypot id={`_gotcha-${prefix}`} value={gotcha} onChange={setGotcha} />
      <div className={withCity ? "grid gap-3 sm:grid-cols-2" : "flex flex-col gap-2 sm:flex-row"}>
        <div className="flex-1">
          <label htmlFor={`${prefix}-email`} className={withCity ? "mb-1 block text-sm font-medium" : "sr-only"}>
            {emailLabel}
          </label>
          <input
            id={`${prefix}-email`}
            type="email"
            required
            placeholder={emailPlaceholder ?? footer.emailCapture.placeholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClasses}
          />
        </div>
        {withCity && (
          <div className="flex-1">
            <label htmlFor={`${prefix}-city`} className="mb-1 block text-sm font-medium">
              {cityLabel}
            </label>
            <input
              id={`${prefix}-city`}
              type="text"
              placeholder={cityPlaceholder}
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className={inputClasses}
            />
          </div>
        )}
        {!withCity && (
          <button type="submit" disabled={status === "submitting"} className={buttonClasses}>
            {status === "submitting" ? "Sending…" : submitLabel ?? footer.emailCapture.submitLabel}
          </button>
        )}
      </div>
      {withCity && (
        <button type="submit" disabled={status === "submitting"} className={buttonClasses}>
          {status === "submitting" ? "Sending…" : submitLabel ?? footer.emailCapture.submitLabel}
        </button>
      )}
      {status === "error" && (
        <p role="alert" className={variant === "dark" ? "text-sm text-red-300" : "text-sm text-red-700"}>
          Please enter a valid email address.
        </p>
      )}
    </form>
  );
}
