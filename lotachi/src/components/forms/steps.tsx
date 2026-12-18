"use client";

import { RefObject, useRef, useState } from "react";
import { Button } from "../ui/Button";

// Progressive completion for the long sign-up forms: one FormSection at a
// time, with a progress line, Back and Continue. Every question is still
// asked (the research value is unchanged); a visitor just sees a few at a
// time. Each form owns its own validation and passes the error keys that
// belong to each step, so Continue only checks the current step.
export function useFormSteps<K extends string>(stepKeys: K[][]) {
  const total = stepKeys.length;
  const [step, setStep] = useState(1);
  const topRef = useRef<HTMLParagraphElement>(null);

  function goTo(next: number) {
    setStep(next);
    // After the new step renders, move focus to the progress line so
    // keyboard and screen-reader users land at the start of the new step.
    window.requestAnimationFrame(() => {
      const el = topRef.current;
      if (!el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
      el.focus({ preventScroll: true });
    });
  }

  // Returns the errors for the current step only, or null when it's valid.
  function errorsForStep(all: Record<string, string>, which = step) {
    const keys = stepKeys[which - 1] ?? [];
    const picked: Record<string, string> = {};
    for (const key of keys) if (all[key]) picked[key] = all[key];
    return Object.keys(picked).length ? picked : null;
  }

  // The first step holding any of these errors, for a final submit that
  // still finds a problem on an earlier step.
  function firstStepWithError(all: Record<string, string>) {
    const index = stepKeys.findIndex((keys) => keys.some((key) => all[key]));
    return index === -1 ? null : index + 1;
  }

  return { step, total, isLast: step === total, goTo, topRef, errorsForStep, firstStepWithError };
}

export function StepProgress({
  step,
  total,
  title,
  topRef,
}: {
  step: number;
  total: number;
  title: string;
  topRef: RefObject<HTMLParagraphElement>;
}) {
  return (
    <div className="flex flex-col gap-2">
      <p ref={topRef} tabIndex={-1} aria-live="polite" className="scroll-mt-28 text-sm text-ink-500 focus:outline-none">
        Step {step} of {total}: <span className="font-medium text-ink-900">{title}</span>
      </p>
      <div aria-hidden="true" className="flex gap-1.5">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={`h-1 flex-1 rounded-[1px] ${i < step ? "bg-accent" : "bg-ink-100"}`} />
        ))}
      </div>
    </div>
  );
}

export function StepNav({ step, onBack, continueLabel = "Continue" }: { step: number; onBack: () => void; continueLabel?: string }) {
  return (
    <div className="mt-2 flex flex-wrap items-center gap-3">
      {/* Submitting the form on a step before the last one runs Continue,
          so Enter in a text field moves forward instead of sending. */}
      <Button type="submit" variant="accent">
        {continueLabel}
      </Button>
      {step > 1 && (
        <button type="button" onClick={onBack} className="min-h-[44px] px-2 text-sm font-medium text-ink-600 underline underline-offset-2 hover:text-ink-900">
          Back
        </button>
      )}
    </div>
  );
}

export function BackLink({ onBack }: { onBack: () => void }) {
  return (
    <button type="button" onClick={onBack} className="min-h-[44px] self-start px-0 text-sm font-medium text-ink-600 underline underline-offset-2 hover:text-ink-900">
      Back
    </button>
  );
}
