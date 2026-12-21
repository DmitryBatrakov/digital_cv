"use client";

import { Link } from "@/i18n/navigation";
import { setPendingSection } from "@/lib/sections";

type Props = { section: string; className?: string; children: React.ReactNode };

// A link to the home page that opens it at a section ("← Projects" on a project's page), with a clean address.
export function BackToSection({ section, className, children }: Props) {
  return (
    <Link href="/" className={className} onClick={() => setPendingSection(section)}>
      {children}
    </Link>
  );
}
