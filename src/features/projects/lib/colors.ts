import type { Project } from "./projects";

const NIGHT_CARD = "#15171b";
const NIGHT_SLOT = "#1e2127";

function channels(hex: string): [number, number, number] {
  const value = hex.replace("#", "");
  return [0, 2, 4].map((at) => parseInt(value.slice(at, at + 2), 16)) as [number, number, number];
}

// A colour at a given opacity, for a tint behind something drawn in the same colour.
export function withAlpha(hex: string, alpha: number): string {
  const [r, g, b] = channels(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// A colour mixed into a ground: `share` of the colour, the rest of the ground.
export function mix(hex: string, ground: string, share: number): string {
  const top = channels(hex);
  const bottom = channels(ground);
  return `#${top.map((value, i) => Math.round(share * value + (1 - share) * bottom[i]).toString(16).padStart(2, "0")).join("")}`;
}

// The frame behind a project's logo in the dark theme: a faint shade of the project's colour, or a neutral one for a
// warm colour that would turn brown (projects.ts → neutralFrame).
export function nightFrameOf(project: Project): string {
  return project.neutralFrame ? NIGHT_SLOT : mix(project.accent, NIGHT_CARD, 0.12);
}
