import { marketOpportunity, whereWeAreToday } from "@/content/home";
import { Section, Eyebrow } from "../ui/Section";
import { LinkButton } from "../ui/Button";
import { SignupCounter } from "./SignupCounter";

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark"
    >
      <circle cx="8" cy="8" r="7.25" stroke="currentColor" strokeWidth="1.25" />
      <path d="M5 8.2 7.1 10.3 11.2 5.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WhereWeAreSection() {
  return (
    <Section ariaLabel="Where we are" className="border-b border-ink-100 bg-paper-muted">
      <div className="grid gap-10 md:grid-cols-2 md:gap-14">
        {/* The opportunity is already here */}
        <div className="flex flex-col gap-4">
          <Eyebrow>{marketOpportunity.eyebrow}</Eyebrow>
          <h2 className="max-w-[20ch] font-serif text-2xl font-semibold leading-tight tracking-tight text-ink-900 sm:text-3xl">
            {marketOpportunity.heading}
          </h2>
          <p className="max-w-[42ch] text-ink-600">{marketOpportunity.intro}</p>

          <dl className="mt-2 flex items-start gap-6 sm:gap-10">
            {marketOpportunity.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <dd className="font-serif text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">
                  {stat.value}
                </dd>
                <dt className="mt-1 max-w-[12ch] text-xs text-ink-500">{stat.label}</dt>
              </div>
            ))}
          </dl>

          <p className="mt-1 max-w-[48ch] text-xs text-ink-400">{marketOpportunity.sourceNote}</p>
        </div>

        {/* Where we are today */}
        <div className="flex flex-col gap-4 border-t border-ink-100 pt-8 md:border-t-0 md:border-l md:pl-14 md:pt-0">
          <Eyebrow>{whereWeAreToday.eyebrow}</Eyebrow>
          <h2 className="max-w-[18ch] font-serif text-2xl font-semibold leading-tight tracking-tight text-ink-900 sm:text-3xl">
            {whereWeAreToday.heading}
          </h2>
          <p className="max-w-[42ch] text-ink-600">{whereWeAreToday.body}</p>

          <ul className="mt-1 flex flex-col gap-2">
            {whereWeAreToday.checklist.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-ink-700">
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <SignupCounter />

          <div className="mt-2 flex flex-col items-start gap-2">
            <LinkButton href={whereWeAreToday.cta.href} variant="accent">
              {whereWeAreToday.cta.label}
            </LinkButton>
            <p className="text-xs text-ink-400">{whereWeAreToday.disclosure}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
