import Image from "next/image";

type Photo = { src: string; alt: string };

// An asymmetric row of 2-4 photos, alternating ones offset down on desktop;
// horizontal-scrolls on mobile rather than stacking (each photo stays full
// height, so none get cropped into an awkward squarer ratio on small
// screens). Hover zoom is the only motion this introduces beyond the
// existing rise-in fade; the homepage doesn't have an equivalent yet, so
// this keeps it deliberately restrained: transform-only, motion-safe-gated.
export function PhotoBreak({ images, ariaLabel }: { images: Photo[]; ariaLabel: string }) {
  return (
    <div aria-label={ariaLabel} className="flex items-start gap-4 overflow-x-auto px-6 sm:gap-5 sm:overflow-visible sm:px-0">
      {images.map((image, index) => (
        <div
          key={image.src}
          className={`relative aspect-[3/4] w-[70vw] shrink-0 overflow-hidden sm:w-auto sm:flex-1 ${
            index % 2 === 1 ? "sm:mt-10" : ""
          }`}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 640px) 25vw, 70vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:hover:scale-[1.04]"
          />
        </div>
      ))}
    </div>
  );
}
