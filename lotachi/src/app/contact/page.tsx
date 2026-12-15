import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { contactPage } from "@/content/contact";
import { siteConfig } from "@/content/global";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = pageMetadata("/contact", contactPage.metaTitle, contactPage.metaDescription);

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="Contact" watermark>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-20">
            <div className="lg:col-span-5">
              <Badge tone="accent">{contactPage.eyebrow}</Badge>
              <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-ink-900 sm:text-5xl">Say hello.</h1>
              <p className="mt-4 max-w-[46ch] text-ink-600">{contactPage.body}</p>

              <dl className="mt-7 flex flex-col gap-5">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-500">General enquiries</dt>
                  <dd className="mt-1.5">
                    <a href={`mailto:${siteConfig.emails.general}`} className="font-serif text-2xl text-ink-900 hover:text-accent">
                      {siteConfig.emails.general}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-500">Provider enquiries</dt>
                  <dd className="mt-1.5">
                    <a href={`mailto:${siteConfig.emails.providers}`} className="font-serif text-2xl text-ink-900 hover:text-accent">
                      {siteConfig.emails.providers}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div id="partnerships" className="border-t border-ink-100 pt-4 scroll-mt-24">
                  <h2 className="font-serif text-lg font-medium text-ink-900">{contactPage.partnerships.heading}</h2>
                  <p className="mt-1.5 text-sm text-ink-600">{contactPage.partnerships.body}</p>
                </div>

                <div id="feedback" className="border-t border-ink-100 pt-4 scroll-mt-24">
                  <h2 className="font-serif text-lg font-medium text-ink-900">{contactPage.feedback.heading}</h2>
                  <p className="mt-1.5 text-sm text-ink-600">{contactPage.feedback.body}</p>
                </div>
              </div>
            </div>

            <div className="border-t-[3px] border-ink-900 bg-white p-6 sm:p-8 lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
