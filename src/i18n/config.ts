// The languages of the site. Every page lives under its language in the address — /en/…, /ru/…, /he/… — so a link
// brings a person straight to their language. English is the default: the site is read by recruiters first.
// Three languages, decided by Dima on 21.12.2026.
export const LOCALES = ["en", "ru", "he"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

// Each language by its own name and by its short code, as the language menu shows them.
export const LOCALE_NAMES: Record<Locale, string> = { en: "English", ru: "Русский", he: "עברית" };
export const LOCALE_CODES: Record<Locale, string> = { en: "EN", ru: "RU", he: "HE" };

export function asLocale(value: unknown): Locale | null {
  return LOCALES.find((locale) => locale === value) ?? null;
}

const RTL = new Set<string>(["he"]);

export function directionOf(locale: string): "ltr" | "rtl" {
  return RTL.has(locale) ? "rtl" : "ltr";
}
