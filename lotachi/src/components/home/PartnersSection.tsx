import Image from "next/image";
import { partnersSection } from "@/content/home";
import { Container } from "../ui/Container";
import { LinkButton } from "../ui/Button";

// A four-tile photo grid — independent professionals, salons & clinics,
// educators & academies, brands & distributors — so a visitor sees the
// full range of partners at a glance, rather than inferring it from two
// abstract category headings. One shared provider CTA below the grid
// (academies, salons/clinics and independent professionals all sign up
// through the same /providers form); brands get a separate, secondary
// link since they go through their own /brands enquiry flow.
export function PartnersSection() {
  return (
    <section aria-label={partnersSection.eyebrow} className="border-t border-ink-100">
      <Container className="py-10 sm:py-14">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500">{partnersSection.eyebrow}</p>
        <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">{partnersSection.heading}</h2>
        <p className="mt-2 max-w-[60ch] text-sm text-ink-600 sm:text-base">{partnersSection.body}</p>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {partnersSection.categories.map((category) => (
            <div key={category.slug}>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px]">
                <Image
                  src={category.image.src}
                  alt={category.image.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-sm font-medium text-ink-900">{category.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <LinkButton href={partnersSection.providerCta.href} variant="primary">
            {partnersSection.providerCta.label}
          </LinkButton>
          <a
            href={partnersSection.brandCta.href}
            className="text-sm font-semibold text-ink-900 underline-offset-4 hover:underline"
          >
            {partnersSection.brandCta.label} →
          </a>
        </div>
        <p className="mt-3 text-xs text-ink-500">{partnersSection.providerCtaNote}</p>
      </Container>
    </section>
  );
}
