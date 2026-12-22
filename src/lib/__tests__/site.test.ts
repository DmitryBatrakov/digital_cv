import { describe, expect, it } from "vitest";
import { localizedPaths, pageMetadata } from "../site";

describe("site addresses", () => {
  it("gives a page its address in every language, English by default", () => {
    expect(localizedPaths("/projects/banka")).toEqual({
      en: "/en/projects/banka",
      ru: "/ru/projects/banka",
      he: "/he/projects/banka",
      "x-default": "/en/projects/banka",
    });
  });

  it("makes a page canonical in its own language and names the others", () => {
    const meta = pageMetadata("he", "", "Dmitry Batrakov");
    expect(meta.alternates?.canonical).toBe("/he");
    expect(meta.openGraph).toMatchObject({ url: "/he", locale: "he_IL", alternateLocale: ["en_US", "ru_RU"] });
  });
});
