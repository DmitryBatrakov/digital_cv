import { describe, expect, it } from "vitest";
import { LOCALES } from "@/i18n/config";
import { loadMessages } from "@/i18n/messages";
import { nextProject, projectById, PROJECTS } from "../lib/projects";

describe("the projects", () => {
  it("each has its texts in every catalogue", async () => {
    for (const locale of LOCALES) {
      const { project } = await loadMessages(locale);
      for (const { id } of PROJECTS) {
        expect(project[id], `${locale}: ${id}`).toBeDefined();
        expect(project[id].groups.length, `${locale}: ${id}`).toBeGreaterThan(0);
      }
    }
  });

  it("show either a link to the site or a status, never both and never neither", () => {
    for (const project of PROJECTS) expect(Boolean(project.site) !== Boolean(project.status), project.id).toBe(true);
  });

  it("a mobile-only product has a phone version", () => {
    for (const project of PROJECTS) if (project.mobileOnly) expect(project.hasMobile, project.id).toBe(true);
  });

  it("the next project goes round: after the last comes the first", () => {
    expect(nextProject("pinyup").id).toBe("galley");
    expect(nextProject(PROJECTS[PROJECTS.length - 1].id).id).toBe(PROJECTS[0].id);
  });

  it("an unknown project is nothing", () => {
    expect(projectById("nope")).toBeNull();
    expect(projectById("banka")?.name).toBe("Banka");
  });
});
