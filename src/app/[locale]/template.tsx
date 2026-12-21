"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

// Each page anew: moving between pages inside the site, the new one fades in (decided by Dima on 22.12.2026). The
// first page of a visit shows at once, as it came from the server. The scroll reveal starts over on every page.
let firstPage = true;

export default function Template({ children }: { children: React.ReactNode }) {
  const [enter] = useState(() => {
    if (typeof window === "undefined") return false;
    const later = !firstPage;
    firstPage = false;
    return later;
  });
  return (
    <div className={enter ? "page-in" : undefined}>
      {children}
      <ScrollReveal />
    </div>
  );
}
