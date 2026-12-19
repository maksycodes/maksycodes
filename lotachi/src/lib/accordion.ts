// One-open-at-a-time behaviour for groups of native <details> elements.
// Call from a <details> onToggle handler. When `el` opens, every other
// open <details data-accordion={group}> on the page closes. If closing
// something above `el` would pull it upwards, scroll by the same amount
// so the item the visitor just opened stays where they clicked it.
export function closeOtherDetails(el: HTMLDetailsElement, group: string) {
  if (!el.open) return;
  const before = el.getBoundingClientRect().top;
  document.querySelectorAll<HTMLDetailsElement>(`details[data-accordion="${group}"][open]`).forEach((other) => {
    if (other !== el) other.open = false;
  });
  const shift = el.getBoundingClientRect().top - before;
  if (shift !== 0) window.scrollBy({ top: shift, behavior: "instant" });
}
