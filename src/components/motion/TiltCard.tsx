"use client";

import { useRef } from "react";

// `reveal`: the card also rises into view on scroll (ScrollReveal).
type Props = { className?: string; style?: React.CSSProperties; max: number; reveal?: boolean; children: React.ReactNode };

// A project card that leans a little towards the mouse on a desktop (decided by Dima on 22.12.2026): up to `max`
// degrees, eased, back flat when the mouse leaves. Touch, pens and reduced motion leave it still. The lean is the
// card's `transform`; the scroll reveal moves it with `translate`, so the two never fight.
export function TiltCard({ className, style, max, reveal = false, children }: Props) {
  const ref = useRef<HTMLElement>(null);

  const lean = (event: React.PointerEvent) => {
    const element = ref.current;
    if (!element || event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = element.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    element.style.transition = "transform 160ms var(--ease-out)";
    element.style.transform = `perspective(1200px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`;
  };
  const settle = () => {
    const element = ref.current;
    if (!element) return;
    element.style.transition = "transform 400ms var(--ease-out)";
    element.style.transform = "";
  };

  return (
    <article ref={ref} className={className} style={style} data-reveal={reveal ? "up" : undefined} onPointerMove={lean} onPointerLeave={settle}>
      {children}
    </article>
  );
}
