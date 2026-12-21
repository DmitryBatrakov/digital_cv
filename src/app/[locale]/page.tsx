import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { NightHome } from "@/features/home/components/night/NightHome";

// The home page. For now only the dark layout; the light one joins it in the next step, and the theme decides which
// of the two is shown (src/lib/theme.ts).
export default function Home({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale(use(params).locale);
  return <NightHome />;
}
