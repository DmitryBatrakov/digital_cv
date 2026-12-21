import { describe, expect, it } from "vitest";
import { mix, nightFrameOf, withAlpha } from "../lib/colors";
import { projectById } from "../lib/projects";

describe("project colours", () => {
  it("a colour at an opacity keeps its channels", () => {
    expect(withAlpha("#3CCFC0", 0.18)).toBe("rgba(60, 207, 192, 0.18)");
  });

  it("a mix takes the given share of the colour and the rest of the ground", () => {
    expect(mix("#ffffff", "#000000", 0.5)).toBe("#808080");
    expect(mix("#123456", "#000000", 1)).toBe("#123456");
    expect(mix("#123456", "#abcdef", 0)).toBe("#abcdef");
  });

  it("a warm colour keeps a neutral frame behind the logo, the others a faint shade of their own", () => {
    expect(nightFrameOf(projectById("kineo")!)).toBe("#1e2127");
    expect(nightFrameOf(projectById("pinyup")!)).toBe(mix("#5C8FE8", "#15171b", 0.12));
  });
});
