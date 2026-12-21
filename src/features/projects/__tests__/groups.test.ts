import { describe, expect, it } from "vitest";
import { LOCALES } from "@/i18n/config";
import { loadMessages } from "@/i18n/messages";
import { asGroups } from "../lib/groups";
import { PROJECTS } from "../lib/projects";

describe("feature groups", () => {
  it("are read from a list of titled item lists", () => {
    expect(asGroups([{ title: "", items: ["a", "b"] }])).toEqual([{ title: "", items: ["a", "b"] }]);
  });

  it("drop anything that is not a group, and nothing at all for a non-list", () => {
    expect(asGroups([{ title: 1, items: [] }, { title: "x" }, { title: "y", items: [2] }, null])).toEqual([]);
    expect(asGroups("groups")).toEqual([]);
  });

  it("every project's groups in every catalogue are all valid", async () => {
    for (const locale of LOCALES) {
      const { project } = await loadMessages(locale);
      for (const { id } of PROJECTS) expect(asGroups(project[id].groups), `${locale}: ${id}`).toHaveLength(project[id].groups.length);
    }
  });
});
