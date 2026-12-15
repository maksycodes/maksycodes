import type { Metadata } from "next";
import Image from "next/image";
import { pageMetadata } from "@/lib/seo";
import { forProvidersPage } from "@/content/forProviders";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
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
        <section aria-label="For providers">
          <Container className="py-14 sm:py-20">
            <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <div className="motion-safe:animate-rise-in">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-dark">
                  {forProvidersPage.eyebrow}
                </p>
                <h1 className="mt-4 font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
                  {forProvidersPage.heading}
                </h1>
                <p className="mt-5 max-w-[46ch] text-ink-600 motion-safe:animate-rise-in [animation-delay:80ms]">
                  {forProvidersPage.intro}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <LinkButton href={forProvidersPage.heroCta.href} variant="accent">
                    {forProvidersPage.heroCta.label}
                  </LinkButton>
                  <LinkButton href={forProvidersPage.heroSecondaryCta.href} variant="outline">
                    {forProvidersPage.heroSecondaryCta.label}
                  </LinkButton>
                </div>
              </div>

              <div className="overflow-hidden rounded-sm motion-safe:animate-rise-in [animation-delay:120ms]">
                <Image
                  src={forProvidersPage.photo.src}
                  alt={forProvidersPage.photo.alt}
                  width={forProvidersPage.photo.width}
                  height={forProvidersPage.photo.height}
                  priority
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="h-[280px] w-full object-cover sm:h-[360px] md:h-[420px]"
                />
              </div>
            </div>
          </Container>
        </section>

        <section aria-label={forProvidersPage.who.heading} className="border-t border-ink-100">
          <Container className="py-14 sm:py-16">
            <h2 className="max-w-xl font-serif text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">
              {forProvidersPage.who.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-ink-600">{forProvidersPage.who.body}</p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
              {forProvidersPage.who.categories.map((category) => (
                <div key={category.label}>
                  <div className="aspect-square overflow-hidden rounded-sm">
                    <Image
                      src={category.image.src}
                      alt={category.image.alt}
                      width={category.image.width}
                      height={category.image.height}
                      sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 45vw"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2 text-sm font-medium text-ink-900">{category.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-ink-900/15 pt-5 text-sm text-ink-600">
              <span className="font-semibold text-ink-900">Use it for:</span>
              {forProvidersPage.who.useItFor.map((use, index) => (
                <span key={use}>
                  {use}
                  {index < forProvidersPage.who.useItFor.length - 1 ? " · " : ""}
                </span>
              ))}
            </div>
          </Container>
        </section>

        <section aria-label={forProvidersPage.help.heading} className="border-t border-ink-100">
          <Container className="py-14 sm:py-16">
            <h2 className="font-serif text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">
              {forProvidersPage.help.heading}
            </h2>

            <div className="mt-8 grid gap-10 sm:grid-cols-2 sm:gap-8">
              {forProvidersPage.help.groups.map((group) => (
                <div key={group.heading}>
                  <h3 className="font-serif text-lg italic text-accent-dark">{group.heading}</h3>
                  <dl className="mt-4 space-y-5 border-t border-ink-900/15 pt-5">
                    {group.items.map((item) => (
                      <div key={item.heading}>
                        <dt className="font-medium text-ink-900">{item.heading}</dt>
                        <dd className="mt-1 text-sm text-ink-600">{item.body}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section aria-label={forProvidersPage.pilot.eyebrow} className="border-t border-ink-100 bg-ink-900 text-paper">
          <Container className="py-14 sm:py-16">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blush">{forProvidersPage.pilot.eyebrow}</p>
              <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight sm:text-3xl">{forProvidersPage.pilot.heading}</h2>
              <p className="mt-3 text-ink-200">{forProvidersPage.pilot.body}</p>
              <ProviderPilotCta
                label={forProvidersPage.pilot.cta.label}
                href={forProvidersPage.pilot.cta.href}
                placement="for_providers_page"
                className="mt-6"
                variant="inverse"
              />
            </div>

            <dl className="mt-10 grid gap-6 border-t border-paper/15 pt-8 sm:grid-cols-3">
              {forProvidersPage.pilot.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-serif text-3xl font-medium">{fact.value}</dt>
                  <dd className="mt-2 text-sm text-ink-300">{fact.label}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 max-w-[70ch] text-xs text-ink-400">{forProvidersPage.pilot.note}</p>
          </Container>
        </section>

        <section aria-label={forProvidersPage.standard.heading} className="border-t border-ink-100 bg-paper-muted">
          <Container className="py-14 sm:py-16">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-dark">{forProvidersPage.standard.eyebrow}</p>
            <h2 className="mt-3 font-serif text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">
              {forProvidersPage.standard.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-ink-600">{forProvidersPage.standard.body}</p>

            <div className="mt-8 grid gap-6 border-t border-ink-900/15 pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {forProvidersPage.standard.items.map((item) => (
                <div key={item.heading}>
                  <span aria-hidden className="block h-px w-8 bg-accent" />
                  <h3 className="mt-3 font-medium text-ink-900">{item.heading}</h3>
                  <p className="mt-1 text-sm text-ink-600">{item.body}</p>
                </div>
              ))}
            </div>

            <LinkButton href={forProvidersPage.standard.cta.href} variant="outline" className="mt-8">
              {forProvidersPage.standard.cta.label}
            </LinkButton>
          </Container>
        </section>

        <section aria-label={forProvidersPage.vision.heading} className="border-t border-ink-100">
          <Container className="py-14 sm:py-16">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-dark">{forProvidersPage.vision.eyebrow}</p>
            <h2 className="mt-3 max-w-xl font-serif text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">
              {forProvidersPage.vision.heading}
            </h2>
            <p className="mt-3 max-w-2xl text-ink-600">{forProvidersPage.vision.intro}</p>

            <div className="mt-8 grid gap-8 border-t border-ink-900/15 pt-6 sm:grid-cols-3">
              {forProvidersPage.vision.themes.map((theme) => (
                <div key={theme.heading}>
                  <h3 className="font-serif text-lg font-medium text-ink-900">{theme.heading}</h3>
                  <p className="mt-2 text-sm text-ink-600">{theme.body}</p>
                  <ul className="mt-4 space-y-2 text-sm text-ink-600">
                    {theme.tags.map((tag) => (
                      <li key={tag} className="border-t border-ink-900/10 pt-2 first:border-t-0 first:pt-0">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section aria-label={forProvidersPage.builtWith.heading} className="border-t border-ink-100">
          <Container className="py-14 sm:py-16">
            <div className="max-w-2xl">
              <h2 className="font-serif text-xl font-medium text-ink-900">{forProvidersPage.builtWith.heading}</h2>
              <p className="mt-3 text-ink-600">{forProvidersPage.builtWith.body}</p>
            </div>
          </Container>
        </section>

        <section aria-label={forProvidersPage.apply.heading} className="border-t border-ink-100">
          <Container className="py-14 sm:py-16">
            <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <div className="overflow-hidden rounded-sm">
                <Image
                  src={forProvidersPage.apply.photo.src}
                  alt={forProvidersPage.apply.photo.alt}
                  width={forProvidersPage.apply.photo.width}
                  height={forProvidersPage.apply.photo.height}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="h-[280px] w-full object-cover sm:h-[360px] md:h-[420px]"
                />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">
                  {forProvidersPage.apply.heading}
                </h2>
                <p className="mt-3 max-w-[46ch] text-ink-700">{forProvidersPage.apply.body}</p>
                <ProviderPilotCta
                  label={forProvidersPage.apply.cta.label}
                  href={forProvidersPage.apply.cta.href}
                  placement="for_providers_apply_section"
                  className="mt-6"
                  variant="accent"
                />
                <p className="mt-4 text-sm text-ink-600">{forProvidersPage.apply.note}</p>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
