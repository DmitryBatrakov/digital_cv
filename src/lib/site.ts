import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALES, type Locale } from "@/i18n/config";

// The site's own address: links in previews, the sitemap and each page's canonical address are built on it. Bought by
// Dima on 22.12.2026.
export const SITE_URL = "https://dmitrybatrakov.dev";

const OG_LOCALE: Record<Locale, string> = { en: "en_US", ru: "ru_RU", he: "he_IL" };

// A page's address in each language: `path` is what follows the language ("" for the home page, "/projects/banka").
export function localizedPaths(path: string): Record<Locale | "x-default", string> {
  const paths = Object.fromEntries(LOCALES.map((locale) => [locale, `/${locale}${path}`])) as Record<Locale, string>;
  return { ...paths, "x-default": paths[DEFAULT_LOCALE] };
}

// What every page tells search engines and link previews about itself: its own address in this language, the same page
// in the others, and the preview's language and name.
export function pageMetadata(locale: Locale, path: string, siteName: string): Metadata {
  const languages = localizedPaths(path);
  return {
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: languages[locale], languages },
    openGraph: {
      type: "website",
      url: languages[locale],
      siteName,
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((other) => other !== locale).map((other) => OG_LOCALE[other]),
    },
  };
}
