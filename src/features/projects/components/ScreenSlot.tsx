import Image from "next/image";

// A screenshot in the exact proportions of its screen — a phone at 390×844, a laptop at 1440×900. With `src` it shows
// the picture (next/image serves a light format at the size drawn); without one, a placeholder naming the screen.

type Props = { label: string; kind: "phone" | "desktop"; src?: string; sizes?: string; className?: string; style?: React.CSSProperties };

export function ScreenSlot({ label, kind, src, sizes = "(min-width: 768px) 33vw, 60vw", className = "", style }: Props) {
  const aspect = kind === "phone" ? "aspect-[390/844]" : "aspect-[1440/900]";
  if (src) {
    return (
      <div style={style} className={`relative overflow-hidden ${aspect} ${className}`}>
        <Image src={src} alt={label} fill sizes={sizes} className="object-cover" />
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
