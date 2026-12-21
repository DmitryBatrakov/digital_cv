import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Links that keep the language of the address: `href="/projects/pinyup"` goes to /en/projects/pinyup and so on.
// Pages use these, never next/link directly.
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
