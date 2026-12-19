import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { forProvidersPage } from "@/content/forProviders";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { StatusTag } from "@/components/ui/StatusTag";
import { LinkButton } from "@/components/ui/Button";
import { ClosingBand } from "@/components/ui/ClosingBand";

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
        <PageHero
          eyebrow={forProvidersPage.eyebrow}
          heading={forProvidersPage.heading}
          lead={forProvidersPage.lead}
          ctaLabel={forProvidersPage.cta.label}
          ctaHref={forProvidersPage.cta.href}
          secondaryLabel={forProvidersPage.secondaryCta.label}
          secondaryHref={forProvidersPage.secondaryCta.href}
          photo={{
            src: "/for-providers/hero.jpg",
            alt: "A practitioner applying a brow treatment to a client in a professional studio",
            width: 1350,
            height: 900,
          }}
        />

        <Section ariaLabel={forProvidersPage.pilotBenefits.heading} spacing="compact">
          <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
            <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-[3/4] lg:sticky lg:top-24 lg:self-start">
              <Image
                src={forProvidersPage.pilotBenefits.photo.src}
                alt={forProvidersPage.pilotBenefits.photo.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>

            <div>
              <h2 className="font-serif text-4xl font-medium tracking-tight text-ink-900 sm:text-5xl">
                {forProvidersPage.pilotBenefits.heading}
              </h2>
              <p className="mt-3 text-sm font-medium text-ink-500">{forProvidersPage.pilotBenefits.note}</p>

              <div className="mt-8 border-t-2 border-ink-900">
                {forProvidersPage.pilotBenefits.items.map((item) => (
                  <div key={item.heading} className="border-t border-rule py-6 first:border-t-0">
                    <h3 className="font-serif text-[1.75rem] font-medium leading-tight text-ink-900">
                      {item.heading}
                    </h3>
                    <p className="mt-2 text-ink-600">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Two colour blocks side by side: the market problem (the stat,
            moved here from the homepage) and the founder's model
            coordinator message. */}
        <Section ariaLabel={forProvidersPage.coordinator.heading} spacing="compact" containerClassName="!px-0 sm:!px-8">
          <div className="grid lg:grid-cols-2">
            <div className="bg-blush px-6 py-10 sm:px-10 sm:py-12">
              <p className="font-serif text-ink-900">
                <span className="block text-7xl font-medium leading-none sm:text-8xl">{forProvidersPage.marketStat.value}</span>
                <span className="mt-2 block text-2xl font-medium leading-tight sm:text-3xl">{forProvidersPage.marketStat.heading}</span>
              </p>
              <p className="mt-4 max-w-md text-ink-700">{forProvidersPage.marketStat.body}</p>
              <p className="mt-3 text-xs text-ink-600">{forProvidersPage.marketStat.sourceNote}</p>
            </div>
            <div className="bg-paper-muted px-6 py-10 sm:px-10 sm:py-12">
              <h2 className="font-serif text-2xl font-medium leading-tight tracking-tight text-ink-900 sm:text-3xl">
                {forProvidersPage.coordinator.heading}
              </h2>
              <p className="mt-4 max-w-md text-lg text-ink-900">{forProvidersPage.coordinator.body}</p>
              <p className="mt-3 max-w-md text-ink-600">{forProvidersPage.coordinator.note}</p>
            </div>
          </div>
        </Section>

        <Section ariaLabel={forProvidersPage.pricing.heading} spacing="compact" className="bg-ink-900 text-paper">
          <div className="grid gap-10 sm:grid-cols-2 sm:gap-x-16">
            <div className="order-1 sm:col-start-1 sm:row-start-1">
              <h2 className="font-serif text-4xl font-medium tracking-tight sm:text-5xl">
                {forProvidersPage.pricing.heading}
              </h2>
              <p className="mt-4 max-w-md text-paper">{forProvidersPage.pricing.body}</p>
              <p className="mt-3 max-w-md text-sm text-ink-200">{forProvidersPage.pricing.constraints}</p>
            </div>

            <div className="order-2 flex flex-col gap-6 sm:col-start-2 sm:row-start-1 sm:row-span-2 sm:gap-0 sm:divide-y sm:divide-blush sm:self-center">
              {forProvidersPage.pricing.figures.map((figure) => (
                <div key={figure.caption} className="sm:py-5 sm:first:pt-0 sm:last:pb-0">
                  <p className="font-serif text-4xl font-medium text-blush sm:text-5xl">{figure.value}</p>
                  <p className="mt-1 text-sm text-ink-200">{figure.caption}</p>
                </div>
              ))}
            </div>

            <div className="order-3 sm:col-start-1 sm:row-start-2 sm:self-start">
              <LinkButton href={forProvidersPage.pricing.cta.href} variant="inverse" className="mt-1">
                {forProvidersPage.pricing.cta.label}
                <span aria-hidden="true" className="ml-2">
                  →
                </span>
              </LinkButton>
              <p className="mt-6 border-t border-paper/25 pt-4 text-sm text-ink-200">
                {forProvidersPage.pricing.international.lead}{" "}
                <Link
                  href={forProvidersPage.pricing.international.href}
                  className="font-medium text-paper underline underline-offset-4 hover:text-blush"
                >
                  {forProvidersPage.pricing.international.label}
                </Link>
              </p>
            </div>
          </div>
        </Section>

        <Section ariaLabel={forProvidersPage.whoItsFor.eyebrow} spacing="compact" className="border-t border-ink-100">
          <Eyebrow>{forProvidersPage.whoItsFor.eyebrow}</Eyebrow>
          <h2 className="mt-3 max-w-2xl font-serif text-4xl font-medium leading-[1.05] tracking-tight text-ink-900 sm:text-5xl">
            {forProvidersPage.whoItsFor.heading}
          </h2>
          <p className="mt-4 max-w-xl text-ink-600">{forProvidersPage.whoItsFor.note}</p>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10">
            {forProvidersPage.whoItsFor.tiles.map((tile) => (
              <div key={tile.label} className="border-t-2 border-ink-900 pt-3">
                <div className="relative aspect-[3/4] overflow-hidden lg:aspect-[4/5]">
                  <Image
                    src={tile.photo.src}
                    alt={tile.photo.alt}
                    fill
                    sizes="(min-width: 640px) 33vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-4 font-serif text-xl font-medium leading-tight text-ink-900 sm:text-[1.625rem]">
                  {tile.label}
                </h3>
                <p className="mt-1.5 text-sm text-ink-600 sm:text-base">{tile.caption}</p>
              </div>
            ))}
          </div>
        </Section>


        <ClosingBand
          heading={forProvidersPage.closing.heading}
          body={<span className="font-serif italic">{forProvidersPage.closing.quote}</span>}
          cta={{ label: forProvidersPage.cta.label, href: forProvidersPage.cta.href }}
          photo={forProvidersPage.closing.photo}
        >
          <p className="mt-6 border-t border-paper/25 pt-4 text-sm text-paper">
            {forProvidersPage.pricing.international.lead}{" "}
            <Link
              href={forProvidersPage.pricing.international.href}
              className="font-medium text-paper underline underline-offset-4 hover:text-blush"
            >
              {forProvidersPage.pricing.international.label}
            </Link>
          </p>
        </ClosingBand>
      </main>
      <Footer />
    </>
  );
}
