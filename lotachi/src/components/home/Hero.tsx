"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { hero } from "@/content/home";
import { trackEvent } from "@/lib/analytics";
import { LinkButton } from "../ui/Button";
import { Container } from "../ui/Container";

// Tilt offsets are written straight to style.transform on every
// deviceorientation event (which can fire at 30-60Hz) rather than through
// React state, so a sensor-driven hero doesn't force a re-render per frame.
const BACKGROUND_TILT_STRENGTH = 5;
const SUBJECT_TILT_STRENGTH = 16;

type IOSDeviceOrientationEvent = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<"granted" | "denied">;
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollBackgroundRef = useRef<HTMLDivElement>(null);
  const scrollSubjectRef = useRef<HTMLDivElement>(null);
  const scrollTextRef = useRef<HTMLDivElement>(null);
  const tiltBackgroundRef = useRef<HTMLDivElement>(null);
  const tiltSubjectRef = useRef<HTMLDivElement>(null);
  const [needsTiltPermission, setNeedsTiltPermission] = useState(false);
  const [tiltEnabled, setTiltEnabled] = useState(false);

  const applyTilt = useCallback((event: DeviceOrientationEvent) => {
    const gamma = event.gamma ?? 0; // left/right, roughly -90..90
    const beta = event.beta ?? 0; // front/back, roughly 0..180 at rest around 45-90
    const x = Math.max(-1, Math.min(1, gamma / 24));
    const y = Math.max(-1, Math.min(1, (beta - 50) / 24));
    if (tiltBackgroundRef.current) {
      tiltBackgroundRef.current.style.transform = `translate3d(${x * BACKGROUND_TILT_STRENGTH}px, ${y * BACKGROUND_TILT_STRENGTH}px, 0)`;
    }
    if (tiltSubjectRef.current) {
      tiltSubjectRef.current.style.transform = `translate3d(${x * SUBJECT_TILT_STRENGTH}px, ${y * SUBJECT_TILT_STRENGTH}px, 0)`;
    }
  }, []);

  // Scroll parallax: each layer moves at a different fraction of the scroll
  // distance while the hero is in view. Loaded dynamically (gsap touches
  // `window`) and skipped entirely under prefers-reduced-motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let revert: (() => void) | undefined;
    let cancelled = false;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !sectionRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        const scrollConfig = { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: 0.3 };
        gsap.to(scrollBackgroundRef.current, { yPercent: 14, ease: "none", scrollTrigger: scrollConfig });
        gsap.to(scrollSubjectRef.current, { yPercent: 30, ease: "none", scrollTrigger: scrollConfig });
        gsap.to(scrollTextRef.current, { yPercent: 8, ease: "none", scrollTrigger: scrollConfig });
      }, sectionRef);
      revert = () => ctx.revert();
    })();

    return () => {
      cancelled = true;
      revert?.();
    };
  }, []);

  // Device tilt: most Android/desktop browsers with a sensor just fire
  // deviceorientation; iOS 13+ requires an explicit, user-gesture-triggered
  // permission request, so there we show a small opt-in button instead of
  // listening straight away.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof DeviceOrientationEvent === "undefined") return;

    const iosApi = (DeviceOrientationEvent as IOSDeviceOrientationEvent).requestPermission;
    if (typeof iosApi === "function") {
      setNeedsTiltPermission(true);
      return;
    }
    window.addEventListener("deviceorientation", applyTilt);
    return () => window.removeEventListener("deviceorientation", applyTilt);
  }, [applyTilt]);

  async function enableTilt() {
    const iosApi = (DeviceOrientationEvent as IOSDeviceOrientationEvent).requestPermission;
    try {
      const result = await iosApi?.();
      if (result === "granted") {
        window.addEventListener("deviceorientation", applyTilt);
        setTiltEnabled(true);
        setNeedsTiltPermission(false);
      }
    } catch {
      // Permission dismissed or unsupported — scroll parallax still works.
      setNeedsTiltPermission(false);
    }
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      className="relative h-[100svh] max-h-[840px] min-h-[560px] overflow-hidden sm:h-[85vh] sm:max-h-[760px]"
    >
      <div ref={scrollBackgroundRef} className="absolute inset-0">
        <div ref={tiltBackgroundRef} className="absolute -inset-3">
          <Image
            src={hero.backgroundPhoto.src}
            alt=""
            aria-hidden="true"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_12%]"
          />
        </div>
      </div>

      {/* Scrim: darkest at the top-left, where the headline sits, fading
          away toward the bottom-right where the subject stands. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-ink-900/80 via-ink-900/25 to-transparent sm:from-ink-900/75 sm:via-ink-900/10 sm:to-transparent"
      />

      <div ref={scrollSubjectRef} className="absolute inset-0">
        <div ref={tiltSubjectRef} className="absolute inset-0 flex items-end justify-end pr-2 sm:justify-center sm:pr-0">
          <div className="relative h-[70%] w-[85%] sm:h-[90%] sm:w-[60%]">
            <Image
              src={hero.subjectPhoto.src}
              alt={hero.subjectPhoto.alt}
              fill
              priority
              sizes="(min-width: 640px) 50vw, 85vw"
              className="object-contain object-bottom"
            />
          </div>
        </div>
      </div>

      <div ref={scrollTextRef} className="absolute inset-0 flex items-start">
        <Container className="pt-16 sm:pt-20">
          <div className="text-paper">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent-light">{hero.eyebrow}</p>
            <h1 className="mt-3 max-w-[18ch] font-serif text-[2.5rem] font-medium leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
              {hero.headlineLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-5 max-w-[30ch] text-sm text-ink-100 sm:text-base">{hero.explainer}</p>
            <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <LinkButton
                href={hero.ctaModel.href}
                variant="inverse"
                className="whitespace-nowrap"
                onClick={() => trackEvent("model_cta_clicked", { label: hero.ctaModel.label, placement: "hero" })}
              >
                {hero.ctaModel.label}
              </LinkButton>
              <a
                href={hero.ctaProvider.href}
                onClick={() => trackEvent("provider_cta_clicked", { label: hero.ctaProvider.label, placement: "hero" })}
                className="text-sm font-semibold text-paper underline-offset-4 hover:underline"
              >
                {hero.ctaProvider.label} →
              </a>
            </div>
            <p className="mt-5 max-w-[34ch] text-xs text-ink-200 sm:text-sm">{hero.note}</p>
          </div>
        </Container>
      </div>

      {needsTiltPermission && !tiltEnabled && (
        <button
          type="button"
          onClick={enableTilt}
          className="absolute bottom-4 right-4 rounded-full border border-paper/40 bg-ink-900/50 px-4 py-2 text-xs font-medium text-paper backdrop-blur-sm"
        >
          Enable tilt effect
        </button>
      )}
    </section>
  );
}
