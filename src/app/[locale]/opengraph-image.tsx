import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { asLocale, DEFAULT_LOCALE, directionOf } from "@/i18n/config";
import { visualOrder } from "@/lib/og";

// The picture a link to the site shows in a messenger, one per language, in the dark theme (Night): its ground, the
// lime role in JetBrains Mono over the name in Unbounded, the address in grey. A link has one picture whatever the
// reader's theme, so it is the dark one: it stands out in a feed (decided by Dima on 22.12.2026). next/og reads TTF,
// so the site's fonts are kept as TTF in assets/fonts (Latin and Cyrillic in one file each, as Satori takes one file per
// family and weight); Rubik draws the Hebrew, which the others have no letters for.
// Twice the usual 1200×630, so the picture stays sharp on a Retina screen or opened full size; networks scale it down.
const X = 2;
const SIZE = { width: 1200 * X, height: 630 * X };
const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));
const FONTS = Promise.all(
  [
    ["Unbounded", 600, "Unbounded-600.ttf"],
    ["JetBrains Mono", 400, "JetBrainsMono-400.ttf"],
    ["Rubik", 600, "Rubik-600-hebrew.ttf"],
    ["Rubik", 400, "Rubik-400-hebrew.ttf"],
  ].map(async ([name, weight, file]) => ({ name: name as string, weight: weight as 400 | 600, style: "normal" as const, data: await font(file as string) })),
);

const NIGHT = "#0d0e10", INK = "#e8e8e6", MUTED = "#9a9da3", LIME = "#c8f169";

type Props = { params: Promise<{ locale: string }> };

export async function generateImageMetadata({ params }: Props) {
  const locale = asLocale((await params).locale) ?? DEFAULT_LOCALE;
  const t = await getTranslations({ locale, namespace: "meta" });
  return [{ id: "card", alt: t("title"), size: SIZE, contentType: "image/png" }];
}

export default async function Image({ params }: Props) {
  const locale = asLocale((await params).locale) ?? DEFAULT_LOCALE;
  const t = await getTranslations({ locale, namespace: "hero" });
  const rtl = directionOf(locale) === "rtl";
  const line = (text: string) => visualOrder(text, rtl);
  const side = rtl ? "flex-end" : "flex-start";
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: NIGHT, color: INK, padding: `${72 * X}px ${80 * X}px` }}>
      <div style={{ display: "flex", justifyContent: rtl ? "flex-start" : "flex-end", fontFamily: "JetBrains Mono", fontSize: 24 * X, color: MUTED }}>
        dmitrybatrakov.dev
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: side }}>
        <div style={{ display: "flex", flexDirection: rtl ? "row-reverse" : "row", alignItems: "center", gap: 16 * X, marginBottom: 30 * X, fontFamily: "JetBrains Mono, Rubik", fontSize: 30 * X, color: LIME }}>
          <div style={{ width: 14 * X, height: 14 * X, borderRadius: 7 * X, background: LIME }} />
          {line(t("role"))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: side, fontFamily: "Unbounded, Rubik", fontWeight: 600, fontSize: 112 * X, lineHeight: 1.02, letterSpacing: "-0.02em" }}>
          <span>{line(t("firstName"))}</span>
          <span>{line(t("lastName"))}</span>
        </div>
      </div>
    </div>,
    { ...SIZE, fonts: await FONTS },
  );
}
