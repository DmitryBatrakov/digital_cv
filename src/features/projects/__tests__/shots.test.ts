import { describe, expect, it } from "vitest";
import { PROJECTS, projectById } from "../lib/projects";
import { cardShotKind, pageShotKind, shotNumbers } from "../lib/shots";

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
});
