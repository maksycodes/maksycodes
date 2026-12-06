import Link from "next/link";
import { modelCareStandardTeaser } from "@/content/home";
import { standardsPage } from "@/content/standards";
import { Section, Eyebrow } from "../ui/Section";

export function ModelCareStandardSection() {
  // Pulled live from standardsPage.principles rather than duplicated, so
  // this teaser can never drift from the full standard at /standards.
  const principles = modelCareStandardTeaser.principleHeadings
    .map((heading) => standardsPage.principles.find((principle) => principle.heading === heading))
    .filter((principle): principle is (typeof standardsPage.principles)[number] => Boolean(principle));

  return (
    <Section ariaLabel="Our standards" className="border-b border-ink-100">
      <div className="grid gap-10 md:grid-cols-[1fr_1.3fr] md:items-start">
        <div>
          <Eyebrow>{modelCareStandardTeaser.eyebrow}</Eyebrow>
          <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
            {modelCareStandardTeaser.heading}
          </h2>
          <p className="mt-4 text-sm text-ink-600">
            {modelCareStandardTeaser.intro}{" "}
            <Link href={modelCareStandardTeaser.moreLink.href} className="font-semibold text-accent-dark hover:underline">
              {modelCareStandardTeaser.moreLink.label} →
            </Link>
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {principles.map((principle) => (
            <div key={principle.heading} className="rounded-2xl bg-white p-5 shadow-sm">
              <p className="text-sm font-semibold text-ink-900">{principle.heading}</p>
              <p className="mt-1 text-sm text-ink-500">{principle.body}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
