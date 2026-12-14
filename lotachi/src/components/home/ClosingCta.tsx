import Image from "next/image";
import { closingCta } from "@/content/home";
import { EmailCaptureForm } from "../EmailCaptureForm";

export function ClosingCta() {
  return (
    <section aria-label="Join the founding Chi Chis" className="border-t border-ink-100">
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

        <div className="bg-ink-900 text-paper">
          <div className="px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
            <h2 className="max-w-xl font-serif text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              {closingCta.headlineLines.map((line, index) => (
                <span key={line} className={index === closingCta.headlineEmphasisIndex ? "italic text-blush" : undefined}>
                  {line}
                </span>
              ))}
            </h2>
            <p className="mt-3 max-w-[52ch] text-ink-200">{closingCta.body}</p>
            <div className="mt-6 max-w-xl">
              <EmailCaptureForm
                source="closing_cta_email_city_capture"
                emailLabel={closingCta.emailLabel}
                emailPlaceholder={closingCta.emailPlaceholder}
                withCity
                cityLabel={closingCta.cityLabel}
                cityPlaceholder={closingCta.cityPlaceholder}
                submitLabel={closingCta.ctaLabel}
                variant="dark"
                idPrefix="closing-cta"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
