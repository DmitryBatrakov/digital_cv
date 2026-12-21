"use client";

import { useEffect, useRef, useState } from "react";

// "4 years": the number counts up from zero the first time the block comes into view (decided by Dima on 22.12.2026),
// 700 ms, slowing at the end. Screen readers and reduced motion get the final text at once.
const DURATION = 700;

export function CountUp({ text, className }: { text: string; className?: string }) {
  const match = /^(\D*)(\d+)([^]*)$/.exec(text);
  const target = match ? Number(match[2]) : 0;
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(target);

  useEffect(() => {
    const element = ref.current;
    if (!element || !match || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
        setValue(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // The text is fixed for the page; counting starts once.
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
