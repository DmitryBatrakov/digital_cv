import { describe, expect, it } from "vitest";
import { asLocale, directionOf, LOCALE_CODES, LOCALE_NAMES, LOCALES } from "../config";

describe("a language of the site", () => {
  it("is recognised by its code", () => {
    for (const locale of LOCALES) expect(asLocale(locale)).toBe(locale);
  });

  it("is nothing for an unknown code, another case, or no value at all", () => {
    for (const value of ["de", "EN", "", "en-US", undefined, null, 7]) expect(asLocale(value), String(value)).toBeNull();
  });

  it("Hebrew is written right to left, English and Russian left to right", () => {
    expect(directionOf("he")).toBe("rtl");
    expect(directionOf("en")).toBe("ltr");
    expect(directionOf("ru")).toBe("ltr");
  });

  it("every language has a name and a short code for the menu", () => {
    for (const locale of LOCALES) {
      expect(LOCALE_NAMES[locale]).toBeTruthy();
      expect(LOCALE_CODES[locale]).toBeTruthy();
    }
  });
});
