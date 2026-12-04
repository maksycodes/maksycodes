import { whereWeAre } from "@/content/home";
import { Section, Eyebrow } from "../ui/Section";
import { SignupCounter } from "./SignupCounter";

export function WhereWeAreSection() {
  return (
    <Section ariaLabel="Where we are" className="border-b border-ink-100 bg-paper-muted">
      <div className="mx-auto flex max-w-2xl flex-col items-start gap-4">
        <Eyebrow>{whereWeAre.eyebrow}</Eyebrow>
        <h2 className="text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl">{whereWeAre.heading}</h2>

        <SignupCounter />

        <p className="text-ink-600">{whereWeAre.stat}</p>
      </div>
    </Section>
  );
}
