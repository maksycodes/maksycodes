import Image from "next/image";
import { ReactNode } from "react";
import { EmailCaptureForm } from "../EmailCaptureForm";
import { LinkButton } from "./Button";
import { ctas } from "@/content/global";

type Photo = { src: string; alt: string; width: number; height: number };

// The shared end-of-page band for inner pages, matching the homepage's
// ClosingCta: photo + a dark panel distinct from the footer's own colour
// (bg-accent-dark, not bg-ink-900: the footer immediately below it is
// ink-900, and the two need to read as separate blocks, not one).
// "capture" (consumer pages): email + Join free, same as the homepage.
// "cta" (provider/brand pages): a single button, no second email ask so
// soon after a provider-facing form elsewhere on the page.
export function ClosingBand({
  heading,
  body,
  photo,
  variant = "capture",
  emailSource,
  cta,
  children,
}: {
  heading: string;
  body?: ReactNode;
  photo: Photo;
  variant?: "capture" | "cta";
  emailSource?: string;
  cta?: { label: string; href: string };
  // Extra content after the email form / CTA button, e.g. a second CTA
  // that doesn't fit this component's single-button "cta" variant.
  children?: ReactNode;
}) {
  return (
    <section aria-label={heading} className="border-t border-ink-100">
      <div className="grid sm:grid-cols-2">
        <div className="relative aspect-[4/3] w-full sm:aspect-auto">
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
        </div>

        <div className="bg-accent-dark text-paper">
          <div className="px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
            <h2 className="max-w-xl font-serif text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              {heading}
            </h2>
            {body && <p className="mt-3 max-w-xl text-sm text-paper/85">{body}</p>}
            <div className="mt-6 max-w-xl">
              {variant === "capture" ? (
                <EmailCaptureForm
                  source={emailSource ?? "closing_band_email_capture"}
                  variant="dark"
                  idPrefix="closing-band"
                  submitLabel={ctas.chiChi.label}
                  twoStep
                />
              ) : (
                cta && (
                  <LinkButton href={cta.href} variant="inverse">
                    {cta.label}
                  </LinkButton>
                )
              )}
            </div>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
