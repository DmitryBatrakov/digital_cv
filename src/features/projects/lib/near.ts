// The screens of a gallery worth loading now: the one shown and its neighbours on either side (the row wraps round),
// added to those loaded before, so a screen once fetched is never dropped. A slow line spends itself on what is seen.
export function nearShots(loaded: ReadonlySet<number>, current: number, count: number): Set<number> {
  const next = new Set(loaded);
  if (count === 0) return next;
  for (const at of [current - 1, current, current + 1]) next.add((at + count) % count);
  return next;
}
