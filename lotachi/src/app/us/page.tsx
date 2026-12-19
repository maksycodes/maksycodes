import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { usPage } from "@/content/us";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/ui/PageHero";
import { PathwayPanels } from "@/components/ui/PathwayPanels";
import { StatusTag } from "@/components/ui/StatusTag";

export const metadata: Metadata = pageMetadata("/us", usPage.metaTitle, usPage.metaDescription);

// The US page (American spelling). No geo-redirect: visitors reach it from
// the footer's "LOTACHI in the US" link or directly.
export default function UsPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <PageHero
          eyebrow={usPage.eyebrow}
          heading={usPage.heading}
          lead={usPage.intro}
          ctaLabel={usPage.primaryCta.label}
          ctaHref={usPage.primaryCta.href}
          secondaryLabel={usPage.secondaryCta.label}
          secondaryHref={usPage.secondaryCta.href}
          photo={usPage.photo}
        />

        <Section ariaLabel={usPage.status.heading} spacing="compact">
          <div className="grid gap-3 lg:grid-cols-12 lg:gap-4">
            {/* Status first, colour-blocked, so nobody reads the page as a launch. */}
            <div className="bg-ink-900 p-6 text-paper sm:p-8 lg:col-span-7">
              <h2 className="font-serif text-3xl font-medium tracking-tight">{usPage.status.heading}</h2>
              <ul className="mt-5 flex flex-col divide-y divide-paper/15 border-y border-paper/15">
                {usPage.status.rows.map((row) => (
                  <li key={row.text} className="grid grid-cols-[6.5rem_1fr] items-baseline gap-3 py-3 text-sm">
                    <span>
                      <StatusTag
                        status={row.status}
                        className={row.status === "now" ? "!bg-blush !text-ink-900" : "!border-paper/60 !text-paper"}
                      />
                    </span>
                    <span className="text-paper/90">{row.text}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm text-paper/80">{usPage.status.note}</p>
            </div>

            <div className="bg-paper-muted p-6 sm:p-8 lg:col-span-5">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-ink-900">{usPage.who.heading}</h2>
              <ul className="mt-4 flex flex-col gap-2 text-sm text-ink-700">
                {usPage.who.items.map((item) => (
                  <li key={item} className="grid grid-cols-[1rem_1fr]">
                    <span aria-hidden="true" className="text-accent">
                      –
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-ink-900/10 pt-4 text-sm text-ink-600">
                {usPage.who.brandsLink.lead}{" "}
                <Link href={usPage.who.brandsLink.href} className="font-medium text-accent underline underline-offset-2">
                  {usPage.who.brandsLink.label}
                </Link>
              </p>
            </div>
          </div>
        </Section>

        <Section ariaLabel="Register your interest" spacing="compact" className="pt-0 sm:pt-0">
          <PathwayPanels
            pathways={[
              {
                tone: "berry",
                eyebrow: "People in the US",
                heading: usPage.consumer.heading,
                body: usPage.consumer.body,
                cta: usPage.consumer.cta,
                note: usPage.consumer.note,
              },
              {
                tone: "cherry",
                eyebrow: "US providers",
                heading: usPage.business.heading,
                body: usPage.business.body,
                cta: usPage.business.cta,
                note: usPage.business.note,
              },
            ]}
          />
          <div className="mt-8 flex flex-col gap-3 border-t border-rule pt-5 text-sm text-ink-500 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl">{usPage.disclaimer}</p>
            <p className="shrink-0">
              {usPage.globalLink.lead}{" "}
              <Link href={usPage.globalLink.href} className="font-medium text-accent underline underline-offset-2">
                {usPage.globalLink.label}
              </Link>
            </p>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
