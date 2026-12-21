import type { Locale } from "./config";
import type en from "../../messages/en.json";

// The texts of each language, loaded only when that language is asked for. en.json is the reference: every other
// catalogue has exactly its keys (src/i18n/__tests__/messages.test.ts).
export type Messages = typeof en;

const CATALOGUES: Record<Locale, () => Promise<Messages>> = {
  en: () => import("../../messages/en.json").then((module) => module.default),
  ru: () => import("../../messages/ru.json").then((module) => module.default),
  he: () => import("../../messages/he.json").then((module) => module.default),
};

export function loadMessages(locale: Locale): Promise<Messages> {
  return CATALOGUES[locale]();
}
