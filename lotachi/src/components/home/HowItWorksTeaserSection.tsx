import Link from "next/link";
import { howItWorksTeaser } from "@/content/home";
import { Section } from "../ui/Section";

export function HowItWorksTeaserSection() {
  return (
    <Section ariaLabel="How it works" className="border-b border-ink-100">
      <h2 className="font-serif text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
        {howItWorksTeaser.heading}
      </h2>

      <ol className="mt-8 flex flex-col gap-8 md:flex-row md:gap-8">
        {howItWorksTeaser.steps.map((step) => (
          <li key={step.number} className="flex flex-1 gap-4 md:flex-col md:gap-3">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-paper-muted font-serif text-sm font-semibold text-ink-900"
            >
              {step.number}
            </span>
            <div>
              <h3 className="font-serif text-base font-semibold text-ink-900">{step.title}</h3>
              <p className="mt-1 text-sm text-ink-500">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <Link
        href={howItWorksTeaser.moreLink.href}
        className="mt-8 inline-block text-sm font-semibold text-accent-dark hover:underline"
      >
        {howItWorksTeaser.moreLink.label} →
      </Link>
    </Section>
  );
}
