// Moving to a section of the page without touching the address (decided by Dima on 22.12.2026): no "#projects" in
// the link the visitor copies. The section's id is "<layout>-<section>" (src/lib/theme.ts).

const PENDING = "scroll-to";

function layoutNow(): string {
  return document.documentElement.dataset.theme === "dark" ? "night" : "cards";
}

// Glides to the section of the layout on screen (jumps with reduced motion) and moves the keyboard focus there too.
export function scrollToSection(section: string, behavior: ScrollBehavior = "smooth"): void {
  scrollToId(`${layoutNow()}-${section}`, behavior);
}

export function scrollToId(id: string, behavior: ScrollBehavior = "smooth"): void {
  const element = document.getElementById(id);
  if (!element) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({ block: "start", behavior: reduced ? "instant" : behavior });
  if (!element.hasAttribute("tabindex")) element.setAttribute("tabindex", "-1");
  element.focus({ preventScroll: true });
}

// A link to another page that should open at a section of it: the section waits in the tab's session storage and the
// page takes it on arrival (takePendingSection).
export function setPendingSection(section: string): void {
  try {
    sessionStorage.setItem(PENDING, section);
  } catch {
    // Without storage the page simply opens at its top.
  }
}

export function takePendingSection(): string | null {
  try {
    const section = sessionStorage.getItem(PENDING);
    sessionStorage.removeItem(PENDING);
    return section;
  } catch {
    return null;
  }
}
