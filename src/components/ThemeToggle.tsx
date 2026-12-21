"use client";

import { setTheme, type Theme } from "@/lib/theme";

type Props = { to: Theme; label: string; className: string; children: React.ReactNode };

// The theme button: a theme is a whole layout, so pressing it swaps the layout of the page (src/lib/theme.ts).
export function ThemeToggle({ to, label, className, children }: Props) {
  return (
    <button
      type="button"
      aria-label={label}
      className={className}
      onClick={(event) => {
        // The new layout grows from the middle of this button.
        const rect = event.currentTarget.getBoundingClientRect();
        setTheme(to, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
      }}
    >
      {children}
    </button>
  );
}
