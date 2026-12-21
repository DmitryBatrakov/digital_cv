// A block that opens and closes in place: its height follows the content (a grid row from 0fr to 1fr, so nothing is
// measured), the content fades in and settles from a short shift up. Closing is quicker than opening. While closed it
// is inert: out of the tab order and hidden from screen readers. With reduced motion only the fade is left.
type Props = { id: string; open: boolean; className?: string; children: React.ReactNode };

export function Collapse({ id, open, className = "", children }: Props) {
  return (
    <div
      id={id}
      inert={!open}
      className={`grid ease-out motion-safe:transition-[grid-template-rows,opacity] motion-reduce:transition-opacity ${
        open ? "grid-rows-[1fr] opacity-100 duration-(--motion-enter)" : "grid-rows-[0fr] opacity-0 duration-(--motion-exit)"
      } ${className}`}
    >
      <div className="min-h-0 overflow-hidden">
        <div
          className={`ease-out motion-safe:transition-transform ${
            open ? "translate-y-0 duration-(--motion-enter)" : "-translate-y-2 duration-(--motion-exit) motion-reduce:translate-y-0"
          }`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
