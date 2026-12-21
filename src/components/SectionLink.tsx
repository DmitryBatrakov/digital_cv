"use client";

import { scrollToId } from "@/lib/sections";

// `to` is the id of the section in this layout, such as "night-projects".
type Props = { to: string; className?: string; children: React.ReactNode };

// A link to a section of this page: it glides there and leaves the address as it is. The href stays for a browser
// without scripts and for "open in new tab".
export function SectionLink({ to, className, children }: Props) {
  return (
    <a
      href={`#${to}`}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        scrollToId(to);
      }}
    >
      {children}
    </a>
  );
}
