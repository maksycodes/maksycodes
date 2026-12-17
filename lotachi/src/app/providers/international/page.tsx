import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { internationalProvidersPage as page } from "@/content/providers";
import { ctas } from "@/content/global";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section, Eyebrow } from "@/components/ui/Section";
import { LinkButton } from "@/components/ui/Button";
import { ProviderForm } from "@/components/forms/ProviderForm";

export const metadata: Metadata = pageMetadata("/providers/international", page.metaTitle, page.metaDescription);

// International provider interest (D-29): same questions as the London
// pilot form, tagged programme "international_partner_interest". No £0
// figures, pilot places, pricing or dates are shown here.
export default function InternationalProvidersPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="Register international provider interest" containerClassName="pt-10 sm:pt-14">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <Eyebrow>{page.eyebrow}</Eyebrow>
              <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
                {page.headline}
              </h1>
              <p className="mt-4 max-w-[44ch] text-ink-600">{page.body}</p>

              <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/for-providers/who-educators.jpg"
                  alt="An educator giving a makeup demonstration to an audience"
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

              <div className="mt-8 flex flex-col gap-3 border-t-2 border-ink-900 pt-6">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-500">{page.ukNote}</p>
                <div className="flex flex-wrap gap-3">
                  <LinkButton href={page.ukLink.href} variant="outline">
                    {page.ukLink.label}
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
                  .
                </p>
              </div>
            </div>

            <div id="provider-form" className="scroll-mt-24 border-t-2 border-ink-900 bg-white p-6 sm:p-8">
              <p className="font-serif text-2xl font-medium text-ink-900">Tell us about your business</p>
              <p className="mt-2 text-sm text-ink-500">
                Registering interest doesn&rsquo;t commit you to anything, and there&rsquo;s nothing to pay.
              </p>
              <div className="mt-6">
                <ProviderForm programme="international_partner_interest" />
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
