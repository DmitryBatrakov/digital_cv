"use client";

import { useEffect } from "react";

// Blocks marked data-reveal appear once as they come into view (decided by Dima on 22.12.2026): "up" rises and fades
// in, "type" prints like a terminal line (the dark theme's mono labels). Only what starts below the window waits:
// anything already on screen, or in the hidden layout, stays as it is, so nothing flashes. Blocks arriving together
// follow each other by 60 ms, three at most. Motion and its reduced variant: globals.css, [data-reveal].
export function ScrollReveal() {
  useEffect(() => {
    const blocks = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const waiting = blocks.filter((element) => {
      const rect = element.getBoundingClientRect();
      return rect.height > 0 && rect.top > window.innerHeight;
    });
    if (waiting.length === 0) return;
    for (const element of waiting) element.classList.add("reveal-wait");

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
    for (const element of waiting) observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return null;
}
