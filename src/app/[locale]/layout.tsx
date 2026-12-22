import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { asLocale, directionOf, LOCALES } from "@/i18n/config";
import { FONT_VARIABLES } from "@/lib/fonts";
import { pageMetadata } from "@/lib/site";
import { ThemeKeeper } from "@/components/ThemeKeeper";
import { THEME_SCRIPT } from "@/lib/theme";
import "../globals.css";

// The root of every page: the language comes from the address, and with it the direction of the text.
// Each language is prerendered.
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).locale);
  if (!locale) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  const base = pageMetadata(locale, "", t("title"));
  return { ...base, title: t("title"), description: t("description"), openGraph: { ...base.openGraph, title: t("title"), description: t("description") } };
}

export default async function RootLayout({ children, params }: Props) {
  const locale = asLocale((await params).locale);
  if (!locale) notFound();
  setRequestLocale(locale);
  return (
    // The theme is set on <html> by THEME_SCRIPT before the first paint, so React finds an attribute it did not render.
    // data-scroll-behavior: smooth scrolling is for links within a page; moving to another page starts at its top at once.
    <html lang={locale} dir={directionOf(locale)} className={FONT_VARIABLES} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-dvh antialiased">
        <ThemeKeeper />
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
