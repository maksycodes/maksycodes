import Image from "next/image";
import { ReactNode } from "react";
import { LinkButton } from "./Button";
import { Eyebrow } from "./Section";

type Photo = { src: string; alt: string; width: number; height: number };

// The inner-page hero, replacing the old pill-eyebrow / dead-space / rounded
// card layout: text sits flush with the page's left margin, the photo bleeds
// to the true right edge of the viewport on desktop (not boxed inside the
// shared Container) and stacks full-bleed under the copy on mobile.
export function PageHero({
  eyebrow,
  heading,
  lead,
  ctaLabel,
  ctaHref,
  secondaryLabel,
  secondaryHref,
  photo,
  photoShape = "portrait",
  photoPosition,
}: {
  eyebrow?: string;
  heading: ReactNode;
  lead: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  photo: Photo;
  // "landscape" keeps a wide group shot whole on phones and tablets (3:2 /
  // 4:3) instead of the default 4:5 crop, which would cut people out.
  photoShape?: "portrait" | "landscape";
  // CSS object-position for the crop, e.g. "60% center", when the default
  // centred crop cuts a face out on narrow screens.
  photoPosition?: string;
}) {
  return (
    <section aria-label={typeof heading === "string" ? heading : eyebrow} className="pt-6 sm:pt-14">
      <div className="grid gap-8 sm:grid-cols-2 sm:items-center lg:grid-cols-[45%_1fr]">
        <div className="px-6 sm:pl-8 sm:pr-0 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))]">
          {eyebrow && (
            <div className="motion-safe:animate-rise-in">
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
          )}
          <h1
            className={`font-serif font-medium leading-[1.02] tracking-tight text-ink-900 motion-safe:animate-rise-in [animation-delay:60ms] ${eyebrow ? "mt-3" : ""}`}
            style={{ fontSize: "clamp(2.25rem, 6vw, 4.5rem)" }}
          >
            {heading}
          </h1>
          <p className="mt-4 max-w-[38ch] text-ink-600 motion-safe:animate-rise-in [animation-delay:120ms]">{lead}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3 motion-safe:animate-rise-in [animation-delay:160ms]">
            <LinkButton href={ctaHref} variant="primary">
              {ctaLabel}
            </LinkButton>
            {secondaryLabel && secondaryHref && (
              <LinkButton href={secondaryHref} variant="outline">
                {secondaryLabel}
              </LinkButton>
            )}
          </div>
        </div>

        <div className={`relative w-full overflow-hidden motion-safe:animate-rise-in [animation-delay:120ms] ${
            photoShape === "landscape"
              ? "aspect-[3/2] sm:aspect-[4/3] lg:aspect-auto lg:h-[64vh] lg:max-h-[680px]"
              : "aspect-[4/5] sm:aspect-auto sm:h-[64vh] sm:max-h-[680px]"
          }`}>
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            priority
            sizes="(min-width: 640px) 55vw, 100vw"
            className="object-cover"
            style={photoPosition ? { objectPosition: photoPosition } : undefined}
          />
        </div>
      </div>
    </section>
  );
}
