import { describe, expect, it } from "vitest";
import { visualOrder } from "../og";

describe("a line for the link picture", () => {
  it("leaves a left-to-right line as it is", () => {
    expect(visualOrder("Full-stack developer", false)).toBe("Full-stack developer");
  });

  it("turns a Hebrew name into the order the eye reads it", () => {
    expect(visualOrder("דמיטרי בטרקוב", true)).toBe("בוקרטב ירטימד");
  });

  it("keeps a Latin word inside a Hebrew line in its own order", () => {
    expect(visualOrder("מפתח Full-stack", true)).toBe("Full-stack חתפמ");
  });
});
