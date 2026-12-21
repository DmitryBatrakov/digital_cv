"use client";

import { useEffect } from "react";
import { THEME_CHANGE } from "@/lib/theme";

// Blocks marked data-reveal appear once as they come into view (decided by Dima on 22.12.2026): "up" rises and fades
// in, "type" prints like a terminal line (the dark theme's mono labels). Only what starts below the window, or in its
// bottom tenth, waits: anything clearly on screen, or in the hidden layout, stays as it is, so nothing flashes.
// Blocks arriving together follow each other by 60 ms, three at most. A theme switch arms the layout coming in again.
// Motion and its reduced variant: globals.css, [data-reveal].
export function ScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const arriving = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target as HTMLElement);
        arriving.forEach((element, order) => {
          element.style.setProperty("--reveal-delay", `${Math.min(order, 3) * 60}ms`);
          element.classList.remove("reveal-wait");
          element.classList.add("reveal-in");
          observer.unobserve(element);
        });
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    // The blocks of the layout on screen (the hidden one has no size): those below the window wait for it.
    const arm = () => {
      observer.disconnect();
      for (const element of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
        const rect = element.getBoundingClientRect();
        if (rect.height === 0) continue;
        element.classList.remove("reveal-in");
        // Below the window, or just peeking in at its bottom edge (where the reveal itself starts, see rootMargin).
        if (rect.top > window.innerHeight * 0.9) {
          element.classList.add("reveal-wait");
          observer.observe(element);
        } else {
          element.classList.remove("reveal-wait");
        }
      }
    };

    arm();
    window.addEventListener(THEME_CHANGE, arm);
    return () => {
      window.removeEventListener(THEME_CHANGE, arm);
      observer.disconnect();
    };
  }, []);
  return null;
}
