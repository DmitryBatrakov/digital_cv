import { describe, expect, it } from "vitest";
import { LOCALES } from "../config";
import { loadMessages } from "../messages";

// Every key of a catalogue, as dotted paths; inside a list, each entry by its position (project.kineo.groups.0.title).
function keysOf(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) return value.flatMap((item, index) => keysOf(item, `${prefix}${index}.`));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([key, item]) => keysOf(item, `${prefix}${key}.`));
  }
  return [prefix.slice(0, -1)];
}

describe("the catalogues of the site", () => {
  it.each(LOCALES)("%s has exactly the keys of the English one", async (locale) => {
    const reference = keysOf(await loadMessages("en")).sort();
    expect(keysOf(await loadMessages(locale)).sort()).toEqual(reference);
  });

  it.each(LOCALES)("%s leaves no text empty, except group titles that are meant to be", async (locale) => {
    const messages = await loadMessages(locale);
    const empty = keysOf(messages).filter((path) => {
      const value = path.split(".").reduce<unknown>((node, key) => (node as Record<string, unknown>)[key], messages);
      return value === "" && !path.endsWith(".title");
    });
    expect(empty).toEqual([]);
  });
});
