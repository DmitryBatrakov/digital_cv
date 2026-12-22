import { afterEach, describe, expect, it, vi } from "vitest";
import { restoreTheme } from "../theme";

// <html> as React leaves it after a change of language: without the theme.
function page(stored: () => string | null, deviceDark: boolean) {
  const root = { dataset: {} as Record<string, string> };
  vi.stubGlobal("document", { documentElement: root });
  vi.stubGlobal("localStorage", { getItem: stored });
  vi.stubGlobal("matchMedia", () => ({ matches: deviceDark }));
  return root;
}

afterEach(() => vi.unstubAllGlobals());

describe("theme after a change of language", () => {
  it("keeps the visitor's choice over the device setting", () => {
    const dark = page(() => "dark", false);
    restoreTheme();
    expect(dark.dataset.theme).toBe("dark");

    const light = page(() => "light", true);
    restoreTheme();
    expect(light.dataset.theme).toBe("light");
  });

  it("follows the device when nothing valid is stored", () => {
    const root = page(() => "blue", true);
    restoreTheme();
    expect(root.dataset.theme).toBe("dark");
  });

  it("follows the device when storage is closed", () => {
    const root = page(() => {
      throw new Error("denied");
    }, true);
    restoreTheme();
    expect(root.dataset.theme).toBe("dark");
  });
});
