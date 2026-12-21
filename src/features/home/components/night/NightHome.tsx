import { NightAbout } from "./NightAbout";
import { NightContact } from "./NightContact";
import { NightHeader } from "./NightHeader";
import { NightHero } from "./NightHero";
import { NightProjects } from "./NightProjects";

// The home page in the dark theme, "Night": one layout for a phone and a desktop, the projects differing between them.
export function NightHome() {
  return (
    <div className="min-h-dvh bg-night font-text text-night-ink">
      <div className="mx-auto max-w-[1200px] px-5 md:px-[clamp(20px,4vw,48px)]">
        <NightHeader />
        <main>
          <NightHero />
          <NightProjects />
          <NightAbout />
        </main>
        <NightContact />
      </div>
    </div>
  );
}
