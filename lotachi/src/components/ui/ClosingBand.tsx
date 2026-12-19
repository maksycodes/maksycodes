import Image from "next/image";
import { ReactNode } from "react";
import { LinkButton } from "./Button";
import { ctas } from "@/content/global";

type Photo = { src: string; alt: string; width: number; height: number };

// The shared end-of-page band for inner pages, matching the homepage's
// ClosingCta: photo + a dark panel distinct from the footer's own colour
// (bg-accent-dark, not bg-ink-900: the footer immediately below it is
// ink-900, and the two need to read as separate blocks, not one).
// It always ends on one button. Consumer pages default to the early-access
// registration form (ctas.chiChi); provider and brand pages pass their own
// `cta`. It no longer takes an email: the mailing list lives in the footer,
// so "Join Early Access" only ever means the real registration form.
export function ClosingBand({
  heading,
  body,
  photo,
  cta = ctas.chiChi,
  children,
}: {
  heading: string;
  body?: ReactNode;
  photo: Photo;
  cta?: { label: string; href: string };
  // Extra content after the CTA button, e.g. a second CTA or a note.
  children?: ReactNode;
}) {
  return (
    <section aria-label={heading} className="border-t border-ink-100">
      <div className="grid sm:grid-cols-2">
        <div className="relative aspect-[4/3] w-full sm:aspect-auto">
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
        </div>

        <div className="bg-accent-dark text-paper">
          <div className="px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
            <h2 className="max-w-xl text-balance font-serif text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              {heading}
            </h2>
            {body && <p className="mt-3 max-w-xl text-sm text-paper/85">{body}</p>}
            <div className="mt-6 max-w-xl">
              <LinkButton href={cta.href} variant="inverse">
                {cta.label}
              </LinkButton>
            </div>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
