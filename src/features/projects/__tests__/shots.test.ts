import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { PROJECTS, projectById } from "../lib/projects";
import { cardShotKind, pageShotKind, phoneShotList, shotList, shotNumbers, type ShotKind } from "../lib/shots";

describe("project screenshots", () => {
  it("a mobile-only product shows phone screens on the desktop card, the others desktop screens", () => {
    expect(cardShotKind(projectById("pinyup")!)).toBe("phone");
    expect(cardShotKind(projectById("lumi")!)).toBe("desktop");
  });

  it("a project page on a phone shows phone screens when the product has a phone version", () => {
    expect(pageShotKind(projectById("kineo")!)).toBe("phone");
    expect(pageShotKind(projectById("galley")!)).toBe("desktop");
  });

  it("every project has screens of each kind it shows", () => {
    for (const project of PROJECTS) {
      expect(shotNumbers(project, cardShotKind(project)).length, project.id).toBeGreaterThan(0);
      expect(shotNumbers(project, pageShotKind(project)).length, project.id).toBeGreaterThan(0);
    }
  });

  it("numbers the screens from 1", () => {
    expect(shotNumbers(projectById("banka")!, "phone")).toEqual([1, 2, 3]);
  });

  it("lists the screens of a kind with their names", () => {
    expect(shotList(projectById("galley")!, "phone", (n) => `Galley ${n}`)).toEqual([]);
    expect(shotList(projectById("banka")!, "phone", (n) => `Banka ${n}`).map((shot) => shot.label)).toEqual(["Banka 1", "Banka 2", "Banka 3"]);
  });

  it("gives a picture's address only to a kind that has real screenshots", () => {
    expect(shotList(projectById("banka")!, "phone", (n) => `${n}`)[0]).toEqual({ kind: "phone", label: "1", src: "/shots/banka/phone-1.png" });
    expect(shotList(projectById("pinyup")!, "desktop", (n) => `${n}`)).toEqual([]);
    expect(shotList(projectById("galley")!, "desktop", (n) => `${n}`)[0]).toEqual({ kind: "desktop", label: "1", src: "/shots/galley/desktop-1.png" });
  });

  it("shows a phone the project's own mix of screens, numbered in the order shown", () => {
    const lumi = phoneShotList(projectById("lumi")!, (n) => `${n}`);
    expect(lumi).toHaveLength(12);
    expect(lumi[6]).toEqual({ kind: "phone", label: "7", src: "/shots/lumi/phone-7.png" });
    expect(lumi[7]).toEqual({ kind: "desktop", label: "8", src: "/shots/lumi/desktop-8.png" });
    expect(lumi[11]).toEqual({ kind: "phone", label: "12", src: "/shots/lumi/phone-9.png" });
  });

  it("shows a phone the screens of the page kind when the project has no mix", () => {
    const label = (n: number) => `${n}`;
    expect(phoneShotList(projectById("banka")!, label)).toEqual(shotList(projectById("banka")!, "phone", label));
  });

  it("has every screenshot file a project says it has", () => {
    for (const project of PROJECTS) {
      for (const kind of ["phone", "desktop"] as ShotKind[]) {
        if (!project.pictures[kind]) continue;
        for (const n of shotNumbers(project, kind)) {
          const file = join(process.cwd(), "public", "shots", project.id, `${kind}-${n}.png`);
          expect(existsSync(file), file).toBe(true);
        }
      }
    }
  });

  it("has the logo file of every project that says it has one", () => {
    for (const project of PROJECTS.filter((item) => item.logo)) {
      const file = join(process.cwd(), "public", "logos", `${project.id}.svg`);
      expect(existsSync(file), file).toBe(true);
    }
  });
});
