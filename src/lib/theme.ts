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

export function setTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Private mode without storage: the theme holds until the page is left.
  }
  window.scrollTo({ top: 0 });
}
