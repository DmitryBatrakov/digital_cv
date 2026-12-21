// The site's few icons, drawn as strokes in the current text colour. Directional ones carry `rtl:-scale-x-100`, so an
// arrow that points "forward" points left in Hebrew.

type IconProps = { size?: number; className?: string };

function Stroke({ size = 18, className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {children}
    </svg>
  );
}

export function ArrowForward({ size, className = "" }: IconProps) {
  return <Stroke size={size} className={`rtl:-scale-x-100 ${className}`}><path d="M5 12h14M13 6l6 6-6 6" /></Stroke>;
}

export function ArrowBack({ size, className = "" }: IconProps) {
  return <Stroke size={size} className={`rtl:-scale-x-100 ${className}`}><path d="M19 12H5M11 6l-6 6 6 6" /></Stroke>;
}

export function ArrowOut({ size, className = "" }: IconProps) {
  return <Stroke size={size} className={`rtl:-scale-x-100 ${className}`}><path d="M7 17L17 7M8 7h9v9" /></Stroke>;
}

export function ArrowDown({ size, className }: IconProps) {
  return <Stroke size={size} className={className}><path d="M12 5v14M6 13l6 6 6-6" /></Stroke>;
}

export function Chevron({ size, className }: IconProps) {
  return <Stroke size={size} className={className}><path d="M6 9l6 6 6-6" /></Stroke>;
}

export function Sun({ size, className }: IconProps) {
  return (
    <Stroke size={size} className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </Stroke>
  );
}

export function Moon({ size, className }: IconProps) {
  return <Stroke size={size} className={className}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></Stroke>;
}
