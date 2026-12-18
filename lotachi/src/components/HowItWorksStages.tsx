"use client";

import { useEffect, useRef, useState } from "react";
import { StatusTag } from "./ui/StatusTag";

type Stage = {
  number: string;
  id: string;
  name: string;
  status: "now" | "pilot" | "planned";
  sentence: string;
  todayLabel: string;
  todayBody: string;
};

// The five-stage breakdown: a sticky jump-nav (desktop only — on mobile the
// stages already read top-to-bottom, so a side nav adds nothing) tracks
// which stage is in view via IntersectionObserver, mirroring the pattern
// Nav.tsx already uses for its own hash-highlighting. Clicking a name
// smooth-scrolls to that stage and moves focus to its heading (not just the
// hash), since the heading isn't a link target browsers focus on their own.
export function HowItWorksStages({ stages, note }: { stages: Stage[]; note: string }) {
  const [activeId, setActiveId] = useState(stages[0]?.id);
  const headingRefs = useRef<Record<string, HTMLHeadingElement | null>>({});
  const stageRefs = useRef<Record<string, HTMLLIElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;
        const topMost = visible.reduce((a, b) => (a.boundingClientRect.top <= b.boundingClientRect.top ? a : b));
        setActiveId(topMost.target.id);
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 },
    );
    stages.forEach((stage) => {
      const el = stageRefs.current[stage.id];
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [stages]);

  function handleJumpClick(event: React.MouseEvent, id: string) {
    event.preventDefault();
    stageRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => headingRefs.current[id]?.focus(), 450);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
      <div className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
        <h2 className="font-serif text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">Five steps</h2>
        <nav aria-label="Jump to a step" className="mt-6 flex flex-col">
          {stages.map((stage) => {
            const active = stage.id === activeId;
            return (
              <a
                key={stage.id}
                href={`#${stage.id}`}
                aria-current={active ? "true" : undefined}
                onClick={(event) => handleJumpClick(event, stage.id)}
                className={`flex items-center gap-3 border-l-2 py-2.5 pl-4 transition-colors ${
                  active ? "border-accent text-ink-900" : "border-transparent text-ink-400 hover:text-ink-600"
                }`}
              >
                <span className="font-serif text-sm italic">{stage.number}</span>
                <span className="font-serif text-base font-medium">{stage.name}</span>
              </a>
            );
          })}
        </nav>
      </div>

      <div>
        <ol className="flex flex-col">
          {stages.map((stage, index) => (
            <li
              key={stage.id}
              id={stage.id}
              ref={(el) => {
                stageRefs.current[stage.id] = el;
              }}
              className={`scroll-mt-24 py-10 first:pt-0 sm:py-12 ${index > 0 ? "border-t border-rule" : ""}`}
            >
              <span className="font-serif text-4xl italic text-accent">{stage.number}</span>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <h3
                  ref={(el) => {
                    headingRefs.current[stage.id] = el;
                  }}
                  tabIndex={-1}
                  className="font-serif text-3xl font-medium text-ink-900 focus:outline-none sm:text-4xl"
                >
                  {stage.name}
                </h3>
                <StatusTag status={stage.status} />
              </div>
              <p className="mt-4 max-w-2xl text-ink-700">{stage.sentence}</p>
              <p className="mt-3 text-sm text-ink-600">
                <span className="font-semibold text-ink-900">{stage.todayLabel}</span> {stage.todayBody}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-2 border-t border-rule pt-6 text-sm text-ink-500">{note}</p>
      </div>
    </div>
  );
}
