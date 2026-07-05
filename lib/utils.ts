type ClassValue = string | number | boolean | undefined | null;

/**
 * Lightweight classnames combiner — avoids adding a dependency
 * just for conditional Tailwind class merging.
 */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Smoothly scrolls to a section by id, accounting for the fixed navbar height.
 */
export function scrollToSection(id: string) {
  const el = document.querySelector(id);
  if (!el) return;
  const yOffset = -80;
  const y =
    el.getBoundingClientRect().top + window.pageYOffset + yOffset;
  window.scrollTo({ top: y, behavior: "smooth" });
}
