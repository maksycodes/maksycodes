import Image from "next/image";
import { categoryGrid } from "@/content/home";
import { Container } from "../ui/Container";

// A browsing entry point, not a filtered search — nothing here is live or
// bookable yet, so each tile is a plain visual label, not a link to a
// results page that doesn't exist.
export function CategoryGrid() {
  return (
    <section id="explore" aria-label="Explore by treatment" className="scroll-mt-20">
      <Container className="py-10 sm:py-14">
        <h2 className="font-serif text-2xl font-medium tracking-tight text-ink-900 sm:text-3xl">{categoryGrid.heading}</h2>
        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4">
          {categoryGrid.items.map((item) => (
            <div key={item.slug}>
              <div className="aspect-square overflow-hidden rounded-[2px]">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  width={item.image.width}
                  height={item.image.height}
                  sizes="(min-width: 640px) 16vw, 33vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-2 text-sm font-medium text-ink-900">{item.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
