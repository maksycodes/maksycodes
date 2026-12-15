import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { providersPage } from "@/content/providers";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { ProviderForm } from "@/components/forms/ProviderForm";
import { ProviderPilotCta } from "@/components/ProviderPilotCta";

export const metadata: Metadata = pageMetadata("/providers", providersPage.metaTitle, providersPage.metaDescription);

export default function ProvidersPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="Join as a provider" watermark>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <Badge tone="accent">{providersPage.eyebrow}</Badge>
              <h1 className="mt-4 font-serif text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
                {providersPage.headline}
              </h1>
              <p className="mt-5 text-ink-600">{providersPage.body}</p>

              <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-[2px]">
                <Image
                  src={providersPage.photo.src}
                  alt={providersPage.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>

              <p className="mt-6 rounded-[2px] border border-ink-200 bg-paper-muted p-4 text-sm text-ink-700">
                {providersPage.pilotFocusNote}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-5 border-y border-ink-100 py-5">
                {providersPage.terms.map((term) => (
                  <div key={term.label}>
                    <dt className="font-serif text-3xl font-medium text-ink-900 sm:text-4xl">{term.value}</dt>
                    <dd className="mt-1 text-sm text-ink-500">{term.label}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 rounded-[2px] bg-paper-muted p-5">
                <h2 className="font-serif font-semibold text-ink-900">{providersPage.pilotNote.heading}</h2>
                <p className="mt-2 text-sm text-ink-600">{providersPage.pilotNote.body}</p>
                <p className="mt-2 text-sm text-ink-500">{providersPage.pilotNote.constraints}</p>
                <ProviderPilotCta placement="providers_page" className="mt-3" />
              </div>

              <p className="mt-4 text-sm text-ink-400">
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

            <div id="provider-form" className="scroll-mt-24 rounded-[2px] border border-ink-100 border-t-4 border-t-ink-900 bg-white p-6 sm:p-8">
              <h2 className="font-serif text-xl font-medium text-ink-900 sm:text-2xl">{providersPage.formIntro.heading}</h2>
              <p className="mt-2 text-sm text-ink-600">{providersPage.formIntro.subcopy}</p>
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
