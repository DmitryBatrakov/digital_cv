"use client";

import Image from "next/image";
import { useState } from "react";

// A screenshot in the exact proportions of its screen — a phone at 390×844, a laptop at 1440×900. With `src` it shows
// the picture (next/image serves a light format at the size drawn): until it arrives the slot keeps its colour and a
// soft light sweeps across it, under the picture, so the picture shows the moment it is here, script or no script —
// on a slow line the page's code comes later than the pictures. Once the code runs the sweep stops for a loaded one.
// `load` false keeps the slot waiting without fetching yet (a screen of a gallery far from the one shown). Without
// `src`, a placeholder naming the screen.

type Props = { label: string; kind: "phone" | "desktop"; src?: string; sizes?: string; load?: boolean; className?: string; style?: React.CSSProperties };

export function ScreenSlot({ label, kind, src, sizes = "(min-width: 768px) 33vw, 60vw", load = true, className = "", style }: Props) {
  const [ready, setReady] = useState(false);
  const aspect = kind === "phone" ? "aspect-[390/844]" : "aspect-[1440/900]";
  if (src) {
    return (
      <div
        role={load ? undefined : "img"}
        aria-label={load ? undefined : label}
        style={style}
        className={`relative overflow-hidden ${aspect} ${ready ? "" : "shot-loading"} ${className}`}
      >
        {load && (
          <Image
            src={src}
            alt={label}
            fill
            sizes={sizes}
            onLoad={() => setReady(true)}
            className="z-[1] object-cover"
          />
        )}
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={label}
      style={style}
      className={`flex items-center justify-center text-center text-xs ${aspect} ${className}`}
    >
      <span aria-hidden="true">
        {label}
        <br />
        <span dir="ltr">{kind === "phone" ? "390×844" : "1440×900"}</span>
      </span>
    </div>
  );
}
