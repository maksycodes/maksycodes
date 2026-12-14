import { closingCta } from "@/content/home";
import { EmailCaptureForm } from "../EmailCaptureForm";
import { Container } from "../ui/Container";

export function ClosingCta() {
  return (
    <section aria-label="Join the founding Chi Chis" className="border-t border-ink-100 bg-ink-900 text-paper">
      <Container className="py-12 sm:py-16">
        <h2 className="max-w-2xl font-serif text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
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
      </Container>
    </section>
  );
}
