import type { MouseEvent } from "react";

// Animated open/close for native <details>, with optional one-open-at-a-time
// groups. Wire it to the <summary>'s onClick. Details that share a
// data-accordion value form a group: opening one folds the others shut.
// Both run together over the same duration, so the page eases into its new
// layout instead of jumping when an answer above the clicked one closes.
// With reduced motion the switch is instant and the clicked summary is held
// in place by scrolling.

const DURATION = 300;
const EASING = "cubic-bezier(0.4, 0, 0.2, 1)";
const HEADER_OFFSET = 112; // sticky nav (96px) plus a little air

type State = { animation: Animation; closing: boolean };
const running = new WeakMap<HTMLDetailsElement, State>();

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function closedHeight(el: HTMLDetailsElement) {
  const summary = el.querySelector<HTMLElement>(":scope > summary");
  const cs = getComputedStyle(el);
  return (
    (summary?.offsetHeight ?? 0) +
    parseFloat(cs.paddingTop) +
    parseFloat(cs.paddingBottom) +
    parseFloat(cs.borderTopWidth) +
    parseFloat(cs.borderBottomWidth)
  );
}

function animateHeight(el: HTMLDetailsElement, from: number, to: number, closing: boolean) {
  running.get(el)?.animation.cancel();
  el.style.overflow = "hidden";
  const animation = el.animate([{ height: `${from}px` }, { height: `${to}px` }], {
    duration: DURATION,
    easing: EASING,
    fill: "forwards",
  });
  running.set(el, { animation, closing });
  animation.onfinish = () => {
    if (closing) el.open = false;
    running.delete(el);
    animation.cancel();
    el.style.overflow = "";
  };
}

function isEffectivelyOpen(el: HTMLDetailsElement) {
  const state = running.get(el);
  return state ? !state.closing : el.open;
}

function close(el: HTMLDetailsElement) {
  animateHeight(el, el.getBoundingClientRect().height, closedHeight(el), true);
}

function open(el: HTMLDetailsElement) {
  const from = el.getBoundingClientRect().height;
  running.get(el)?.animation.cancel();
  running.delete(el);
  el.open = true;
  const to = el.getBoundingClientRect().height;
  animateHeight(el, from, to, false);
}

function others(el: HTMLDetailsElement) {
  const group = el.dataset.accordion;
  if (!group) return [];
  return Array.from(document.querySelectorAll<HTMLDetailsElement>(`details[data-accordion="${group}"]`)).filter(
    (other) => other !== el && isEffectivelyOpen(other),
  );
}

export function handleSummaryClick(event: MouseEvent<HTMLElement>) {
  const el = event.currentTarget.parentElement;
  if (!(el instanceof HTMLDetailsElement)) return;
  event.preventDefault();

  const opening = !isEffectivelyOpen(el);

  if (prefersReducedMotion()) {
    const before = el.getBoundingClientRect().top;
    if (opening) others(el).forEach((other) => (other.open = false));
    el.open = opening;
    const shift = el.getBoundingClientRect().top - before;
    if (shift !== 0) window.scrollBy({ top: shift, behavior: "instant" });
    return;
  }

  if (!opening) {
    close(el);
    return;
  }

  others(el).forEach(close);
  open(el);

  // If an answer above folded away and pulled this one under the sticky
  // nav, bring it back into view once the motion has settled.
  window.setTimeout(() => {
    const top = el.getBoundingClientRect().top;
    if (top < HEADER_OFFSET - 16) {
      window.scrollBy({ top: top - HEADER_OFFSET, behavior: "smooth" });
    }
  }, DURATION + 20);
}
