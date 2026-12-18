import { ReactNode } from "react";
import { Container } from "./Container";
import { BrandWatermark } from "./BrandWatermark";

export function Section({
  id,
  className = "",
  containerClassName = "",
  children,
  ariaLabel,
  watermark = false,
  spacing = "default",
}: {
  id?: string;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
  ariaLabel?: string;
  // Set on a page's top/hero section only, matching the homepage: renders
  // the faint logo-symbol corner flourish behind the section's content.
  watermark?: boolean;
  // "compact" matches the homepage's section rhythm (py-10 / sm:py-14).
  spacing?: "default" | "compact";
}) {
  const padding = spacing === "compact" ? "py-10 sm:py-14" : "py-20 sm:py-28";
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`${padding} ${watermark ? "relative overflow-hidden" : ""} ${className}`}
    >
      {watermark && <BrandWatermark />}
      <Container className={`relative ${containerClassName}`}>{children}</Container>
    </section>
  );
}

export function Eyebrow({
  children,
  variant = "default",
}: {
  children: ReactNode;
  // "inverse" for an eyebrow on a dark (bg-ink-900) section: berry fails
  // contrast there, so it switches to blush, same rule as Button.tsx.
  variant?: "default" | "inverse";
}) {
  return (
    <p
      className={`text-sm font-medium uppercase tracking-[0.14em] ${
        variant === "inverse" ? "text-blush" : "text-accent"
      }`}
    >
      {children}
    </p>
  );
}
