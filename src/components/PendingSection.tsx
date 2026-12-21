"use client";

import { useEffect } from "react";
import { scrollToSection, takePendingSection } from "@/lib/sections";

// On the home page: if the visitor came by a link to one of its sections, opens the page there at once.
export function PendingSection() {
  useEffect(() => {
    const section = takePendingSection();
    if (section) scrollToSection(section, "instant");
  }, []);
  return null;
}
