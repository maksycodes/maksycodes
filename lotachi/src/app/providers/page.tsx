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

              <p className="mt-6 text-sm text-ink-400">
                Want more detail first?{" "}
                <Link href="/for-providers" className="text-accent underline underline-offset-2">
                  Read more for providers
                </Link>{" "}
                or see the{" "}
                <Link href="/faq" className="text-accent underline underline-offset-2">
                  FAQ
                </Link>
                .
              </p>

              <p className="mt-1 text-sm text-ink-400">
                Looking for model opportunities instead?{" "}
                <Link href="/models" className="text-accent underline underline-offset-2">
                  Join Early Access
                </Link>
                .
              </p>

              <p className="mt-1 text-sm text-ink-400">
                Manufacturer, distributor or professional brand?{" "}
                <Link href="/brands#brand-form" className="text-accent underline underline-offset-2">
                  Explore a partnership
                </Link>{" "}
                instead.
              </p>
            </div>

            <div id="provider-form" className="scroll-mt-24 border-t-2 border-ink-900 bg-white p-6 sm:p-8">
              <FactsStrip
                items={[
                  { value: "£0", caption: "Subscription or set-up" },
                  { value: "Per fill", caption: "Only after confirmed attendance" },
                ]}
              />
              <p className="mt-4 text-sm text-ink-500">{providersPage.pilotNote.constraints}</p>
              <div className="mt-6">
                <ProviderForm />
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
