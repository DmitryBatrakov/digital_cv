"use client";

import { useMemo, useState } from "react";
import { nearShots } from "../lib/near";

// Which screens of a gallery to load: the one shown and its neighbours, plus every screen already loaded. While the
// gallery is not shown at all (a closed full-screen view), none.
export function useNearShots(current: number, count: number, active = true): (index: number) => boolean {
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set());
  const near = useMemo(() => (active ? nearShots(loaded, current, count) : loaded), [active, loaded, current, count]);
  if (near.size !== loaded.size) setLoaded(near);
  return (index) => near.has(index);
}
