import Image from "next/image";

type Photo = { src: string; alt: string; caption?: string };

// An asymmetric row of 2-4 photos, alternating ones offset down on desktop;
// horizontal-scrolls on mobile rather than stacking (each photo stays full
// height, so none get cropped into an awkward squarer ratio on small
// screens). Hover zoom is the only motion this introduces beyond the
// existing rise-in fade; the homepage doesn't have an equivalent yet, so
// this keeps it deliberately restrained: transform-only, motion-safe-gated.
export function PhotoBreak({ images, ariaLabel }: { images: Photo[]; ariaLabel: string }) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      tabIndex={0}
      className="flex items-start gap-4 overflow-x-auto px-6 sm:gap-5 sm:overflow-visible sm:px-0"
    >
      {images.map((image, index) => (
        <div key={image.src} className={`w-[70vw] shrink-0 sm:w-auto sm:flex-1 ${index % 2 === 1 ? "sm:mt-10" : ""}`}>
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 640px) 25vw, 70vw"
              className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:hover:scale-[1.04]"
            />
          </div>
          {image.caption && <p className="mt-2 text-xs text-ink-500">{image.caption}</p>}
        </div>
      ))}
    </div>
  );
}
