import { Golos_Text, JetBrains_Mono, Onest, Rubik, Unbounded } from "next/font/google";

// The fonts of both themes, self-hosted by Next. The dark theme (Night): Unbounded for headings, Golos Text for text,
// JetBrains Mono for labels. The light theme (Cards): Onest. None of them has Hebrew letters, so Rubik stands behind
// each of them in the font stacks (src/app/globals.css) and draws the Hebrew.
export const unbounded = Unbounded({ subsets: ["latin", "cyrillic"], weight: ["500", "600"], variable: "--font-unbounded", display: "swap" });
export const golos = Golos_Text({ subsets: ["latin", "cyrillic"], weight: ["400", "500"], variable: "--font-golos", display: "swap" });
export const jetbrains = JetBrains_Mono({ subsets: ["latin", "cyrillic"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });
export const onest = Onest({ subsets: ["latin", "cyrillic"], weight: ["400", "500", "600", "700"], variable: "--font-onest", display: "swap" });
export const rubik = Rubik({ subsets: ["latin", "cyrillic", "hebrew"], weight: ["400", "500", "600", "700"], variable: "--font-rubik", display: "swap" });

export const FONT_VARIABLES = [unbounded, golos, jetbrains, onest, rubik].map((font) => font.variable).join(" ");
