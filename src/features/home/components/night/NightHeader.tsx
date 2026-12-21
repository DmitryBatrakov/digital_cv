import { useTranslations } from "next-intl";
import { LanguageMenu } from "@/components/LanguageMenu";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Sun } from "@/components/icons";
import { SectionLink } from "@/components/SectionLink";

// The header of the dark layout: the theme button where a name would be, the sections and the language on the other
// side. It scrolls away with the page (decided by Dima on 21.12.2026).
export function NightHeader() {
  const t = useTranslations("nav");
  const link = "py-3 font-label text-[13px] lowercase text-night-muted transition-colors hover:text-night-ink";
  return (
    <header className="flex items-center justify-between gap-x-7 gap-y-4 py-4 md:py-6">
      <NightThemeButton />
      <div className="flex items-center gap-7">
        <nav className="hidden gap-7 md:flex">
          <SectionLink to="night-projects" className={link}>{t("projects")}</SectionLink>
          <SectionLink to="night-about" className={link}>{t("about")}</SectionLink>
          <SectionLink to="night-contact" className={link}>{t("contact")}</SectionLink>
        </nav>
        <NightLanguageMenu />
      </div>
    </header>
  );
}

// The theme button and the language menu of the dark layout, on the home page and on a project's page.
export function NightThemeButton() {
  const t = useTranslations("nav");
  return (
    <ThemeToggle
      to="light"
      label={t("toLight")}
      className="inline-flex size-11 items-center justify-center rounded-full border border-night-edge text-night-ink transition-colors hover:border-lime"
    >
      <Sun />
    </ThemeToggle>
  );
}

export function NightLanguageMenu() {
  return (
    <LanguageMenu
      buttonClassName="inline-flex h-11 w-12 items-center justify-center rounded-full border border-night-edge font-label text-[13px] text-night-ink transition-colors hover:border-lime"
      listClassName="absolute inset-x-0 top-[52px] z-10 flex flex-col rounded-3xl border border-night-line bg-night-card p-1 shadow-[0_12px_32px_rgba(0,0,0,0.5)]"
      itemClassName="flex min-h-10 items-center justify-center rounded-full text-[15px] text-night-ink"
      currentClassName="bg-night-slot text-lime"
    />
  );
}
