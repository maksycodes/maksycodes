import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { contactPage } from "@/content/contact";
import { siteConfig } from "@/content/global";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = pageMetadata("/contact", contactPage.metaTitle, contactPage.metaDescription);

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Section ariaLabel="Contact" containerClassName="pt-10 sm:pt-14">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16">
            <div>
              <h1 className="font-serif text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
                {contactPage.heading}
              </h1>
              <p className="mt-4 max-w-[46ch] text-ink-600">{contactPage.body}</p>

              {/* The concern route gets its own colour block, not a line of
                  body text. A plain <a> (full navigation) so the form below
                  picks up the preselected category even from this page. */}
              <div className="mt-8 bg-ink-900 p-6 text-paper sm:p-8">
                <h2 className="font-serif text-2xl font-medium tracking-tight">{contactPage.concernPanel.heading}</h2>
                <p className="mt-2 text-paper/85">{contactPage.concernPanel.body}</p>
                <a
                  href={contactPage.concernPanel.cta.href}
                  className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-blush px-6 py-3 text-sm font-medium text-ink-900 transition-colors hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
                >
                  {contactPage.concernPanel.cta.label}
                </a>
              </div>

              <div className="mt-8 border-t border-rule pt-6">
                <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-500">{contactPage.emailsHeading}</h2>
                <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:gap-12">
                  <div>
                    <p className="text-sm text-ink-500">General enquiries</p>
                    <a
                      href={`mailto:${siteConfig.emails.general}`}
                      className="mt-1 block py-1.5 font-serif text-xl font-medium text-ink-900 hover:text-accent"
                    >
                      {siteConfig.emails.general}
                    </a>
                  </div>
                  <div>
                    <p className="text-sm text-ink-500">Provider enquiries</p>
                    <a
                      href={`mailto:${siteConfig.emails.providers}`}
                      className="mt-1 block py-1.5 font-serif text-xl font-medium text-ink-900 hover:text-accent"
                    >
                      {siteConfig.emails.providers}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div id="contact-form" className="scroll-mt-24 border-t-2 border-ink-900 bg-white p-6 sm:p-8">
              <ContactForm />
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
