// The two themes are two layouts: light is "Cards", dark is "Night" (decided by Dima on 21.12.2026). Both are in the
// page; the theme on <html data-theme> shows one and hides the other (src/app/globals.css). The first theme is the
// visitor's own (their device setting), set before the page is painted (THEME_SCRIPT), so the wrong layout never
// flashes; a choice made with the theme button is kept for the next visit.

export type Theme = "light" | "dark";
export const THEME_KEY = "theme";

export function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}

// Runs in <head> before anything is drawn. Kept tiny and self-contained: it is written into every page as is.
export const THEME_SCRIPT = `(function(){var d=document.documentElement;try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}d.dataset.theme=t}catch(e){d.dataset.theme="light"}})();`;

// The sections both layouts share; their ids are "<layout>-<section>". The home page has the first three, a project's
// page the rest. Above the first of them is the first screen.
const SECTIONS = ["projects", "about", "contact", "shots", "story", "features", "stack", "next"] as const;
const LAYOUT: Record<Theme, string> = { light: "cards", dark: "night" };

// Where the reader is in a layout: in which stretch of the page the top of the window is — the first screen or one of
// the sections, each running to the start of the next — and how far through it (0 to 1).
type Place = { index: number; progress: number };

function stretchesOf(layout: string): number[] {
  const starts = SECTIONS.map((section) => document.getElementById(`${layout}-${section}`))
    .filter((element): element is HTMLElement => element !== null)
    .map((element) => element.getBoundingClientRect().top + window.scrollY)
    .sort((a, b) => a - b);
  return [0, ...starts, document.documentElement.scrollHeight];
}

function placeIn(stretches: number[]): Place {
  const y = window.scrollY;
  let index = 0;
  while (index < stretches.length - 2 && stretches[index + 1] <= y + 1) index += 1;
  const length = stretches[index + 1] - stretches[index];
  return { index, progress: length > 0 ? Math.min(1, Math.max(0, (y - stretches[index]) / length)) : 0 };
}

// Swaps the theme and keeps the visitor where they were (decided by Dima on 21.12.2026): the same stretch of the page,
// as far through it, in the other layout — the first screen stays the first screen, a section stays that section.
// The new layout opens as a circle growing from the theme button (`from`, decided by Dima on 22.12.2026), where the
// browser can (View Transitions) and motion is welcome; otherwise it swaps at once.
export function setTheme(theme: Theme, from?: { x: number; y: number }): void {
  const swap = () => applyTheme(theme);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!from || reduced || typeof document.startViewTransition !== "function") {
    swap();
    return;
  }
  const transition = document.startViewTransition(swap);
  const radius = Math.hypot(Math.max(from.x, window.innerWidth - from.x), Math.max(from.y, window.innerHeight - from.y));
  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${from.x}px ${from.y}px)`, `circle(${radius}px at ${from.x}px ${from.y}px)`] },
        { duration: 500, easing: "cubic-bezier(0.77, 0, 0.175, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {
      // Skipped transition (another one started): the theme is already swapped.
    });
}

function applyTheme(theme: Theme): void {
  const from = LAYOUT[theme === "dark" ? "light" : "dark"];
  const place = placeIn(stretchesOf(from));
  const root = document.documentElement;

  root.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Private mode without storage: the theme holds until the page is left.
  }
  const stretches = stretchesOf(LAYOUT[theme]);
  const index = Math.min(place.index, stretches.length - 2);
  const top = stretches[index] + place.progress * (stretches[index + 1] - stretches[index]);
  window.scrollTo({ top: Math.round(top), behavior: "instant" });
  // The layout coming in plays its motion as on a first look (decided by Dima on 22.12.2026): the first screen's
  // entrance restarts by itself (CSS animations start when an element is shown again); the scroll reveal and the
  // count-up listen for this.
  window.dispatchEvent(new Event(THEME_CHANGE));
}

export const THEME_CHANGE = "themechange";

// Puts the theme back on <html>: a change of language renders the root layout anew, and React clears the attributes
// it did not render itself; THEME_SCRIPT runs only when a page is loaded from the server.
export function restoreTheme(): void {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(THEME_KEY);
  } catch {
    // Private mode without storage: the device setting decides.
  }
  const device = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = isTheme(stored) ? stored : device;
}
