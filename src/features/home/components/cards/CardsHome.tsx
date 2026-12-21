import { CardsAbout } from "./CardsAbout";
import { CardsContact } from "./CardsContact";
import { CardsHeader } from "./CardsHeader";
import { CardsHero } from "./CardsHero";
import { CardsProjects } from "./CardsProjects";

// The home page in the light theme, "Cards": white and pastel cards on a grey ground, each project in its own colour.
export function CardsHome() {
  return (
    <div className="min-h-dvh bg-cards font-cards text-cards-ink">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 pb-8 md:gap-6 md:px-[clamp(16px,3vw,48px)]">
        <CardsHeader />
        <main className="flex flex-col gap-4 md:gap-6">
          <CardsHero />
          <CardsProjects />
          <CardsAbout />
        </main>
        <CardsContact />
      </div>
    </div>
  );
}
