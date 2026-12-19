import Image from "next/image";
import { closingCta } from "@/content/home";
import { EmailCaptureForm } from "../EmailCaptureForm";
import { LinkButton } from "../ui/Button";

// The closing registration band (homepage and /how-it-works): the CTA, why
// registering from anywhere helps, and where LOTACHI is today (now, pilot,
// in development). The mailing list is a lighter ask behind a disclosure.
// The id is what StickyMobileJoinBar watches to hide itself.
export function ClosingCta() {
  return (
    <section id="join-band" aria-labelledby="join-band-heading" className="border-t border-ink-100">
      <div className="grid sm:grid-cols-2">
        <div className="relative aspect-[16/9] w-full sm:aspect-auto">
          <Image
            src={closingCta.photo.src}
            alt={closingCta.photo.alt}
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-cover object-[50%_35%]"
          />
        </div>

        <div className="bg-accent-dark text-paper">
          <div className="px-6 py-10 sm:px-10 sm:py-14 lg:px-14">
            <h2 id="join-band-heading" className="max-w-xl text-balance font-serif text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              {closingCta.heading}
            </h2>
            <p className="mt-3 max-w-xl text-sm text-paper/85 sm:text-base">{closingCta.body}</p>
            <LinkButton href={closingCta.cta.href} variant="inverse" className="mt-6">
              {closingCta.cta.label}
            </LinkButton>

            <dl aria-label={closingCta.statusLabel} className="mt-8 max-w-md border-t border-paper/25 pt-4 text-sm">
              {closingCta.status.map((row) => (
                <div key={row.label} className="flex gap-3 py-1">
                  <dt className="w-32 shrink-0 text-xs font-semibold uppercase leading-5 tracking-[0.1em] text-blush">{row.label}</dt>
                  <dd className="text-paper/90">{row.body}</dd>
                </div>
              ))}
            </dl>

            <details className="group mt-5 max-w-md border-t border-paper/25 pt-2">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-paper marker:content-none [&::-webkit-details-marker]:hidden">
                {closingCta.mailingListLead}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="shrink-0 transition-transform duration-200 group-open:rotate-45">
                  <path d="M7 1.5v11M1.5 7h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </summary>
              <div className="pb-1 pt-2">
                <EmailCaptureForm
                  source="closing_cta_email_capture"
                  emailLabel={closingCta.emailLabel}
                  emailPlaceholder={closingCta.emailPlaceholder}
                  submitLabel={closingCta.mailingListLabel}
                  variant="dark"
                  idPrefix="closing-cta"
                />
              </div>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
