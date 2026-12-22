import { describe, expect, it } from "vitest";
import { nearShots } from "../lib/near";

describe("screens worth loading", () => {
  it("takes the one shown and its neighbours, wrapping round", () => {
    expect([...nearShots(new Set(), 0, 5)].sort()).toEqual([0, 1, 4]);
  });

  it("keeps the screens loaded before", () => {
    expect([...nearShots(new Set([0, 1, 4]), 2, 5)].sort()).toEqual([0, 1, 2, 3, 4]);
  });

  it("gives a single screen alone", () => {
    expect([...nearShots(new Set(), 0, 1)]).toEqual([0]);
  });
});
