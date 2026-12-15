import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { forProvidersPage } from "@/content/forProviders";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { ProviderPilotCta } from "@/components/ProviderPilotCta";

export const metadata: Metadata = pageMetadata(
  "/for-providers",
  forProvidersPage.metaTitle,
  forProvidersPage.metaDescription,
);

export default function ForProvidersPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="For providers" containerClassName="py-14 sm:py-20">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div className="motion-safe:animate-rise-in">
              <Badge tone="accent">{forProvidersPage.eyebrow}</Badge>
              <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
                {forProvidersPage.heading}
              </h1>
              <p className="mt-5 max-w-[46ch] text-ink-600 motion-safe:animate-rise-in [animation-delay:80ms]">
                {forProvidersPage.intro}
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl motion-safe:animate-rise-in [animation-delay:120ms]">
              <Image
                src="/for-providers/hero.jpg"
                alt="A practitioner applying brow treatment to a client in a professional studio, representing the training and assessment work providers bring to LOTACHI"
                width={1350}
                height={900}
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-[280px] w-full object-cover sm:h-[360px] md:h-[420px]"
              />
            </div>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {forProvidersPage.sections.map((section, index) => (
              <div key={section.heading} className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent-dark">
                  {index + 1}
                </span>
                <h2 className="mt-4 font-serif text-lg font-semibold text-ink-900">{section.heading}</h2>
                <p className="mt-2 text-sm text-ink-600">{section.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section ariaLabel="Provider pilot" className="border-t border-ink-100 bg-ink-900 text-paper">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl font-semibold tracking-tight">{forProvidersPage.pilot.heading}</h2>
            <p className="mt-3 text-ink-200">{forProvidersPage.pilot.body}</p>
            <p className="mt-2 text-sm text-ink-300">{forProvidersPage.pilot.constraints}</p>
            <ProviderPilotCta
              label={forProvidersPage.pilot.cta.label}
              href={forProvidersPage.pilot.cta.href}
              placement="for_providers_page"
              className="mt-6"
              variant="inverse"
            />
          </div>
        </Section>

        <Section ariaLabel="Where LOTACHI is heading" className="border-t border-ink-100">
          <Eyebrow>{forProvidersPage.vision.eyebrow}</Eyebrow>
          <h2 className="mt-2 max-w-xl font-serif text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
            {forProvidersPage.vision.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-ink-600">{forProvidersPage.vision.intro}</p>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {forProvidersPage.vision.themes.map((theme) => (
              <div key={theme.heading} className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm">
                <h3 className="font-serif text-lg font-semibold text-ink-900">{theme.heading}</h3>
                <p className="mt-2 text-sm text-ink-600">{theme.body}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {theme.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-ink-200 px-3 py-1 text-sm text-ink-600">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section ariaLabel="Built with provider conversations" className="border-t border-ink-100">
          <div className="max-w-2xl">
            <h2 className="font-serif text-xl font-semibold text-ink-900">{forProvidersPage.builtWith.heading}</h2>
            <p className="mt-3 text-ink-600">{forProvidersPage.builtWith.body}</p>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
