import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { providersPage } from "@/content/providers";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { FactsStrip } from "@/components/ui/FactsStrip";
import { ProviderForm } from "@/components/forms/ProviderForm";
import { LinkButton } from "@/components/ui/Button";
import { ctas } from "@/content/global";

export const metadata: Metadata = pageMetadata("/providers", providersPage.metaTitle, providersPage.metaDescription);

export default function ProvidersPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="Join as a provider" containerClassName="pt-10 sm:pt-14">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <Eyebrow>{providersPage.eyebrow}</Eyebrow>
              <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
                {providersPage.headline}
              </h1>
              <p className="mt-4 max-w-[40ch] text-ink-600">
                Chi Chis are LOTACHI members looking for model opportunities. Academies, salons, clinics and
                independent professionals are all welcome. Piloting in London; we&rsquo;re keen to hear from
                providers anywhere as we plan where to expand next.
              </p>

              <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/for-providers/hero.jpg"
                  alt="A practitioner applying a brow treatment to a client in a professional studio"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-6 flex flex-col gap-4 border-t border-rule pt-5 text-sm text-ink-500">
                <p>{providersPage.pilotFocusNote}</p>
              </div>

              <div className="mt-8 flex flex-col gap-3 border-t-2 border-ink-900 pt-6">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-500">Not what you need?</p>
                <div className="flex flex-wrap gap-3">
                  <LinkButton href={ctas.international.href} variant="outline">
                    {ctas.international.label}
                  </LinkButton>
                  <LinkButton href={ctas.brand.href} variant="outline">
                    {ctas.brand.label}
                  </LinkButton>
                </div>
                <p className="text-sm text-ink-500">
                  Looking for model opportunities instead?{" "}
                  <Link href={ctas.chiChi.href} className="font-medium text-accent underline underline-offset-2">
                    {ctas.chiChi.label}
                  </Link>
                  . More detail on{" "}
                  <Link href="/for-providers" className="font-medium text-accent underline underline-offset-2">
                    how it works for providers
                  </Link>{" "}
                  or in the{" "}
                  <Link href="/faq" className="font-medium text-accent underline underline-offset-2">
                    FAQ
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div id="provider-form" className="scroll-mt-24 border-t-2 border-ink-900 bg-white p-6 sm:p-8">
              <FactsStrip items={providersPage.pilotNote.figures} />
              <p className="mt-4 text-sm text-ink-500">{providersPage.pilotNote.constraints}</p>
              <div className="mt-6">
                <ProviderForm programme="london_pilot" />
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
