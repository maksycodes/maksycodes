"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/content/global";
import { contactPage, EnquiryCategoryId } from "@/content/contact";
import { CONSENT_VERSION } from "@/lib/consentVersion";
import { submitToFormspree, SubmitState } from "@/lib/formspree";
import { getUtmParams, trackEvent } from "@/lib/analytics";
import { Field, TextInput, Textarea, Select, FormNotice, FormSuccess, Honeypot } from "./fields";
import { Button } from "../ui/Button";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const { form } = contactPage;
// Concerns and privacy requests are time-sensitive: flagged in the data and
// in the subject line so they're seen first.
const PRIORITY: EnquiryCategoryId[] = ["concern", "privacy_request"];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState<EnquiryCategoryId>("general");
  const [message, setMessage] = useState("");
  const [gotcha, setGotcha] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<SubmitState>("idle");
  const label = contactPage.categories.find((c) => c.id === category)?.label ?? "";
  const help = contactPage.categoryHelp[category];

  // Preselect the category when a link asks for one (e.g. "Raise a concern").
  // Read from window rather than useSearchParams so the page stays static.
  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get("reason");
    const preset = key ? contactPage.reasonFromLink[key] : undefined;
    if (preset) setCategory(preset);
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!email.trim()) nextErrors.email = "Please enter your email address.";
    else if (!EMAIL_PATTERN.test(email)) nextErrors.email = "Please enter a valid email address.";
    if (!message.trim()) nextErrors.message = "Please enter a message.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const priority = PRIORITY.includes(category);
    setState("submitting");
    try {
      await submitToFormspree(siteConfig.formspree.contactFormId, {
        _subject: `${priority ? "[Priority] " : ""}${label}`,
        enquiry_category: category,
        priority,
        // `reason` (the label) is kept for continuity with earlier messages.
        reason: label,
        name,
        email,
        message,
        consent_version: CONSENT_VERSION,
        _gotcha: gotcha,
        ...getUtmParams(),
      });
      trackEvent("contact_form_submitted", { reason: category });
      setState("success");
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return <FormSuccess heading={form.successHeading} body={category === "concern" ? form.successBodyConcern : form.successBody} />;
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <Honeypot id="_gotcha-contact" value={gotcha} onChange={setGotcha} />

      <Field label={form.categoryLabel} htmlFor="contact-reason">
        <Select id="contact-reason" name="enquiryCategory" value={category} onChange={(e) => setCategory(e.target.value as EnquiryCategoryId)}>
          {contactPage.categories.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </Select>
      </Field>

      {help && (
        <div
          aria-live="polite"
          className={`border-l-2 pl-3 text-sm ${category === "concern" ? "border-accent text-ink-900" : "border-rule text-ink-600"}`}
        >
          <p>{help.text}</p>
          <Link href={help.link.href} className="mt-1 inline-block font-medium text-accent underline underline-offset-2">
            {help.link.label}
          </Link>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" htmlFor="contact-name" required error={errors.name}>
          <TextInput id="contact-name" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field label="Email" htmlFor="contact-email" required error={errors.email}>
          <TextInput
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Field>
      </div>

      <Field label="Message" htmlFor="contact-message" required error={errors.message}>
        <p id="contact-message-hint" className="mb-2 text-sm text-ink-500">
          {category === "concern" ? contactPage.concernSensitiveNote : contactPage.sensitiveDataNote}
        </p>
        <Textarea
          id="contact-message"
          name="message"
          aria-describedby="contact-message-hint"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </Field>

      {state === "error" && (
        <FormNotice tone="error">
          {form.errorMessage} {siteConfig.emails.general}.
        </FormNotice>
      )}

      <Button type="submit" variant="accent" disabled={state === "submitting"} className="sm:self-start">
        {state === "submitting" ? "Sending…" : form.submitLabel}
      </Button>
      <p className="text-xs text-ink-500">
        We use your details only to reply to this message. See the{" "}
        <Link href="/privacy" className="underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
