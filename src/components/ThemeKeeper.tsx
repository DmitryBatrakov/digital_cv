"use client";

import { useLayoutEffect } from "react";
import { restoreTheme } from "@/lib/theme";

// Keeps the theme through a change of language; before the paint, so the other layout does not flash.
export function ThemeKeeper() {
  useLayoutEffect(restoreTheme, []);
  return null;
}
