import { useTranslations } from "next-intl";
import { LanguageMenu } from "@/components/LanguageMenu";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Moon } from "@/components/icons";
import { SectionLink } from "@/components/SectionLink";

// The header of the light layout: the theme button on one side; the sections, the language and "Contact me" on the
// other (a phone keeps only the language).
export function CardsHeader() {
  const nav = useTranslations("nav");
  const hero = useTranslations("hero");
  const pill = "inline-flex min-h-11 items-center rounded-full bg-white px-4 text-[15px] transition-colors hover:bg-white/70";
  return (
    <header className="flex items-center justify-between gap-4 pb-1 pt-4 md:pt-6">
      <CardsThemeButton />
      <div className="flex items-center gap-2">
        <nav className="hidden gap-2 md:flex">
          <SectionLink to="cards-projects" className={pill}>{nav("projects")}</SectionLink>
          <SectionLink to="cards-about" className={pill}>{nav("about")}</SectionLink>
        </nav>
        <CardsLanguageMenu />
        <SectionLink to="cards-contact" className="hidden min-h-11 items-center rounded-full bg-cards-ink px-[18px] text-[15px] text-white transition-opacity hover:opacity-85 md:inline-flex">
          {hero("contact")}
        </SectionLink>
      </div>
    </header>
  );
}

// The theme button and the language menu of the light layout, on the home page and on a project's page.
export function CardsThemeButton() {
  const nav = useTranslations("nav");
  return (
    <ThemeToggle to="dark" label={nav("toDark")} className="inline-flex size-11 items-center justify-center rounded-full bg-white text-cards-ink transition-colors hover:bg-white/70">
      <Moon />
    </ThemeToggle>
  );
}

export function CardsLanguageMenu() {
  return (
    <LanguageMenu
      buttonClassName="inline-flex h-11 w-12 items-center justify-center rounded-full bg-white text-sm font-medium text-cards-ink transition-colors hover:bg-white/70"
      listClassName="absolute inset-x-0 top-[52px] z-10 flex flex-col rounded-3xl bg-white p-1 shadow-[0_12px_32px_rgba(22,24,29,0.16)]"
      itemClassName="flex min-h-10 items-center justify-center rounded-full text-[15px] text-cards-ink"
      currentClassName="bg-cards font-semibold"
    />
  );
}
