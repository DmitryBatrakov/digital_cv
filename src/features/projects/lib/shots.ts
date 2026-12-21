import type { Project } from "./projects";

export type ShotKind = "phone" | "desktop";

// The screens a project shows on a desktop card: the phone screens of a mobile-only product, the desktop ones of the
// rest; and on its page on a phone: phone screens when the product has a phone version, desktop ones otherwise.
export function cardShotKind(project: Project): ShotKind {
  return project.mobileOnly ? "phone" : "desktop";
}

export function pageShotKind(project: Project): ShotKind {
  return project.hasMobile ? "phone" : "desktop";
}

// The numbers of a project's screens of a kind, from 1: they name the placeholders now and the files later.
export function shotNumbers(project: Project, kind: ShotKind): number[] {
  return Array.from({ length: project.shots[kind] }, (_, i) => i + 1);
}
