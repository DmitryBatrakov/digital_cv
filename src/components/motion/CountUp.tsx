"use client";

import { useEffect, useRef, useState } from "react";
import { THEME_CHANGE } from "@/lib/theme";

// "4 years": the number counts up from zero when the block comes into view (decided by Dima on 22.12.2026), 700 ms,
// slowing at the end — once per look: again after a theme switch shows its layout. Screen readers and reduced motion
// get the final text at once.
const DURATION = 700;

export function CountUp({ text, className }: { text: string; className?: string }) {
  const match = /^(\D*)(\d+)([^]*)$/.exec(text);
  const target = match ? Number(match[2]) : 0;
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(target);

  useEffect(() => {
    const element = ref.current;
    if (!element || !match) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const begin = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - begin) / DURATION);
          setValue(Math.round(target * (1 - Math.pow(1 - t, 3))));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    // Counts in the layout on screen only (the hidden one has no boxes).
    const arm = () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      setValue(target);
      if (matchMedia("(prefers-reduced-motion: reduce)").matches || element.getClientRects().length === 0) return;
      // Waits at zero, so the number is never seen jumping back from its end.
      setValue(0);
      observer.observe(element);
    };
    arm();
    window.addEventListener(THEME_CHANGE, arm);
    return () => {
      window.removeEventListener(THEME_CHANGE, arm);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // The text is fixed for the page.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!match) return <span className={className}>{text}</span>;
  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {match[1]}
        <span className="tabular-nums">{value}</span>
        {match[3]}
      </span>
    </span>
  );
}
