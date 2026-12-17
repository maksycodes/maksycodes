import Image from "next/image";
import { closingCta } from "@/content/home";
import { EmailCaptureForm } from "../EmailCaptureForm";

export function ClosingCta() {
  return (
    <section id="join-band" aria-label="Join the founding Chi Chis" className="border-t border-ink-100">
      <div className="grid sm:grid-cols-2">
        <div className="relative aspect-[4/3] w-full sm:aspect-auto">
          <Image
            src={closingCta.photo.src}
            alt={closingCta.photo.alt}
            fill
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="bg-accent-dark text-paper">
          <div className="px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
            <h2 className="max-w-xl font-serif text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              {closingCta.heading}
            </h2>
            <p className="mt-3 max-w-xl text-sm text-paper/85">{closingCta.body}</p>
            <div className="mt-6 max-w-xl">
              <EmailCaptureForm
                source="closing_cta_email_capture"
                emailLabel={closingCta.emailLabel}
                emailPlaceholder={closingCta.emailPlaceholder}
                submitLabel={closingCta.ctaLabel}
                variant="dark"
                idPrefix="closing-cta"
                twoStep
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
