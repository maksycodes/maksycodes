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
}: {
  id?: string;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
  ariaLabel?: string;
  // Set on a page's top/hero section only, matching the homepage — renders
  // the faint logo-symbol corner flourish behind the section's content.
  watermark?: boolean;
}) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`py-20 sm:py-28 ${watermark ? "relative overflow-hidden" : ""} ${className}`}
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
  // "inverse" for an eyebrow on a dark (bg-ink-900) section — berry fails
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
