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

// The screens of a kind as the gallery takes them, each named by `label` from its number, with the picture's address
// once the project has real screenshots of that kind.
export function shotList(project: Project, kind: ShotKind, label: (n: number) => string): { kind: ShotKind; label: string; src?: string }[] {
  return shotNumbers(project, kind).map((n) => ({
    kind,
    label: label(n),
    ...(project.pictures[kind] ? { src: shotSrc(project, kind, n) } : {}),
  }));
}

export function shotSrc(project: Project, kind: ShotKind, n: number): string {
  return `/shots/${project.id}/${kind}-${n}.png`;
}
