"use client";

import Link from "next/link";
import { FormEvent, useId, useState } from "react";
import { siteConfig, footer } from "@/content/global";
import { modelsPage } from "@/content/models";
import { submitToFormspree } from "@/lib/formspree";
import { getUtmParams, trackEvent } from "@/lib/analytics";
import { categoryIdsFromLabels, TAXONOMY_VERSION } from "@/content/taxonomy";
import { CONSENT_VERSION } from "@/lib/consentVersion";
import { Honeypot, CheckboxGroup } from "./forms/fields";
import { ShareButton } from "./ShareButton";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// A reusable progressive capture: email is always required, city is
// optional and only shown when `withCity` is set. This is deliberately NOT
// the full ModelForm: it's the lightweight first step of progressive
// onboarding (see the homepage hero and closing CTA), capturing just
// enough to add someone to early access. Anyone who wants to specify
// treatment preferences now can still do that on the full /models form.
//
// `twoStep` (Part 5.3, used by the hero and closing CTA only, not the
// footer) adds a second "what are you curious about" screen between the
// email step and submission: email is validated but not sent until the
// categories step is done or skipped, so a Formspree submission always
// carries both fields together. The optional `categories` string this
// adds to the payload is additive: existing records without it are
// unaffected.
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
  twoStep = false,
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
  twoStep?: boolean;
}) {
  const reactId = useId();
  const prefix = idPrefix ?? reactId;
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [gotcha, setGotcha] = useState("");
  const [categories, setCategories] = useState<string[]>([]);
  const [step, setStep] = useState<"email" | "categories">("email");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error" | "server-error">("idle");

  async function submit(chosenCategories: string[]) {
    setStatus("submitting");
    try {
      await submitToFormspree(siteConfig.formspree.contactFormId, {
        source,
        email,
        ...(withCity && city ? { city } : {}),
        ...(chosenCategories.length
          ? {
              categories: chosenCategories.join(", "),
              category_ids: categoryIdsFromLabels(chosenCategories),
              taxonomy_version: TAXONOMY_VERSION,
            }
          : {}),
        // Asking for updates is itself the opt-in: this form's only purpose.
        marketing_opt_in: true,
        consent_version: CONSENT_VERSION,
        _gotcha: gotcha,
        ...getUtmParams(),
      });
      trackEvent("form_complete", { form: source });
      setStatus("success");
      window.dispatchEvent(new CustomEvent("lotachi:signup-success"));
    } catch {
      // A sending failure isn't the visitor's mistake: don't blame their email.
      setStatus("server-error");
    }
  }

  async function handleEmailSubmit(e: FormEvent) {
    e.preventDefault();
    if (!EMAIL_PATTERN.test(email)) {
      setStatus("error");
      return;
    }
    if (twoStep) {
      setStatus("idle");
      setStep("categories");
    } else {
      await submit([]);
    }
  }

  function handleCategoriesSubmit(e: FormEvent) {
    e.preventDefault();
    submit(categories);
  }

  const inputClasses =
    variant === "dark"
      ? "w-full rounded-[2px] border border-blush bg-blush px-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-900"
      : "w-full rounded-[2px] border border-ink-200 bg-paper px-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";
  const buttonClasses =
    variant === "dark"
      ? "inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-blush px-5 py-2.5 text-sm font-medium text-ink-900 transition-colors hover:bg-paper disabled:opacity-60"
      : "inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-accent px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent-dark disabled:opacity-60";
  const skipLinkClasses = variant === "dark" ? "text-sm text-ink-300 underline hover:text-paper" : "text-sm text-ink-500 underline hover:text-ink-900";

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-3">
        <p className={variant === "dark" ? "text-sm text-ink-200" : "text-sm text-ink-600"}>
          {successMessage ?? footer.emailCapture.successMessage}
        </p>
        <ShareButton variant={variant} />
      </div>
    );
  }

  if (step === "categories") {
    return (
      <form onSubmit={handleCategoriesSubmit} className="flex flex-col gap-4">
        <CheckboxGroup
          legend="What are you curious about?"
          name={`${prefix}-categories`}
          options={modelsPage.form.categoryOptions}
          values={categories}
          onChange={setCategories}
        />
        <div className="flex items-center gap-5">
          <button type="submit" disabled={status === "submitting"} className={buttonClasses}>
            {status === "submitting" ? "Saving…" : "Done"}
          </button>
          <button type="button" onClick={() => submit([])} className={skipLinkClasses}>
            Skip
          </button>
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={handleEmailSubmit} noValidate className="flex flex-col gap-3">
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
      {status === "server-error" && (
        <p role="alert" className={variant === "dark" ? "text-sm text-red-300" : "text-sm text-red-700"}>
          Something went wrong sending your email. Please try again in a moment.
        </p>
      )}
      <p className={variant === "dark" ? "text-xs text-paper/70" : "text-xs text-ink-500"}>
        {footer.emailCapture.privacyNote.before}
        <Link href={footer.emailCapture.privacyNote.href} className="underline underline-offset-2">
          {footer.emailCapture.privacyNote.linkLabel}
        </Link>
        {footer.emailCapture.privacyNote.after}
      </p>
    </form>
  );
}
