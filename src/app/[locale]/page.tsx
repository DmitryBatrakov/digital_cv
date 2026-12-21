import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { PendingSection } from "@/components/PendingSection";
import { CardsHome } from "@/features/home/components/cards/CardsHome";
import { NightHome } from "@/features/home/components/night/NightHome";

// The home page holds both layouts; the theme on <html> shows one of them (src/lib/theme.ts, src/app/globals.css).
export default function Home({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale(use(params).locale);
  return (
    <>
      <PendingSection />
      <div className="theme-light">
        <CardsHome />
      </div>
      <div className="theme-dark">
        <NightHome />
      </div>
    </>
  );
}
