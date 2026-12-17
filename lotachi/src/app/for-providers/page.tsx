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
                  <div key={item.number} className="border-t border-rule py-7 first:border-t-0">
                    <span className="font-serif text-3xl italic text-accent sm:text-4xl">{item.number}</span>
                    <h3 className="mt-2 font-serif text-[1.75rem] font-medium leading-tight text-ink-900">
                      {item.heading}
                    </h3>
                    <p className="mt-2 text-ink-600">{item.body}</p>
                  </div>
                ))}
              </div>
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
          <div className="mt-10 flex flex-col gap-4 bg-blush px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="font-serif text-xl font-medium text-ink-900 sm:text-2xl">Recruiting models in or around London?</p>
            <LinkButton href={forProvidersPage.cta.href} variant="primary" className="shrink-0 self-start sm:self-auto">
              {forProvidersPage.cta.label}
              <span aria-hidden="true" className="ml-2">
                →
              </span>
            </LinkButton>
          </div>
        </Section>

        <Section ariaLabel={forProvidersPage.comingLater.label} spacing="compact" className="border-t border-ink-100">
          <div className="flex items-center gap-3">
            <Eyebrow>{forProvidersPage.comingLater.label}</Eyebrow>
            <StatusTag status="planned" />
          </div>
          <p className="mt-3 max-w-2xl text-ink-600">{forProvidersPage.comingLater.intro}</p>

          <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-3">
            {forProvidersPage.comingLater.columns.map((column) => (
              <div key={column.heading}>
                <h3 className="font-serif text-xl font-medium text-ink-900 sm:text-2xl">{column.heading}</h3>
                <div className="mt-3 divide-y divide-rule border-t border-rule">
                  {column.items.map((item) => (
                    <p key={item} className="py-3 text-sm text-ink-600">
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <ClosingBand
          heading={forProvidersPage.closing.heading}
          variant="cta"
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
