import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { usProvidersPage as page } from "@/content/us";
import { ctas } from "@/content/global";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { ProviderForm } from "@/components/forms/ProviderForm";

export const metadata: Metadata = pageMetadata("/us/providers", page.metaTitle, page.metaDescription);

// US provider interest: the same ProviderForm and Formspree form as
// /providers/international (programme "international_partner_interest"),
// with US terms and a market: "US" tag. American spelling on this page.
export default function UsProvidersPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="Register US provider interest" spacing="compact">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <Link href={page.backLink.href} className="inline-flex min-h-[44px] items-center text-sm font-medium text-accent underline underline-offset-2">
                <span aria-hidden="true">← </span>
                {page.backLink.label}
              </Link>
              <div className="mt-4">
                <Eyebrow>{page.eyebrow}</Eyebrow>
              </div>
              <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">{page.headline}</h1>
              <p className="mt-4 max-w-[46ch] text-ink-600">{page.body}</p>

              <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/for-providers/who-hair-barbers.jpg"
                  alt="A barber shaping a client's haircut"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>

              <dl className="mt-6 divide-y divide-rule border-y border-rule">
                {page.status.map((row) => (
                  <div key={row.label} className="grid grid-cols-[5.5rem_1fr] gap-3 py-3 text-sm">
                    <dt className="font-medium uppercase tracking-[0.12em] text-accent">{row.label}</dt>
                    <dd className="text-ink-600">{row.text}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-6 text-sm text-ink-500">
                Looking for free or discounted treatments instead?{" "}
                <Link href={ctas.chiChi.href} className="font-medium text-accent underline underline-offset-2">
                  {ctas.chiChi.label}
                </Link>
                .
              </p>
            </div>

            <div id="provider-form" className="scroll-mt-24 border-t-2 border-ink-900 bg-white p-6 sm:p-8">
              <p className="font-serif text-2xl font-medium text-ink-900">{page.formHeading}</p>
              <p className="mt-2 text-sm text-ink-500">{page.formNote}</p>
              <div className="mt-6">
                <ProviderForm programme="international_partner_interest" variant="us" />
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
