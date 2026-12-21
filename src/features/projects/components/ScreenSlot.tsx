// A place for a screenshot until the real ones are taken: the frame has the exact proportions of the screen it will
// hold — a phone at 390×844, a laptop at 1440×900 — and names the screen inside.

type Props = { label: string; kind: "phone" | "desktop"; className?: string; style?: React.CSSProperties };

export function ScreenSlot({ label, kind, className = "", style }: Props) {
  return (
    <div
      role="img"
      aria-label={label}
      style={style}
      className={`flex items-center justify-center text-center text-xs ${kind === "phone" ? "aspect-[390/844]" : "aspect-[1440/900]"} ${className}`}
    >
      <span aria-hidden="true">
        {label}
        <br />
        <span dir="ltr">{kind === "phone" ? "390×844" : "1440×900"}</span>
      </span>
    </div>
  );
}
