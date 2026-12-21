import { useTranslations } from "next-intl";

// About me on a lime ground. A phone shows the years large with the rest under a line; a desktop, the whole text.
export function NightAbout() {
  const t = useTranslations("about");
  return (
    <section id="night-about" className="flex scroll-mt-4 flex-col gap-5 rounded-3xl bg-lime px-6 py-8 text-night md:gap-6 md:rounded-[28px] md:px-14 md:py-[72px]">
      <span className="font-label text-[13px] lowercase">{t("title")}</span>
      <div className="flex flex-col gap-5 md:hidden">
        <div className="flex flex-col gap-1.5">
          <span className="font-display text-[56px] font-semibold leading-none">{t("years")}</span>
          <span className="text-base leading-[1.4]">{t("yearsLabel")}</span>
        </div>
        <div aria-hidden="true" className="h-px bg-night/20" />
        <p className="text-[17px] leading-[1.55]">{t("short")}</p>
      </div>
      <p className="hidden max-w-[900px] font-display text-[clamp(22px,2.6vw,34px)] font-medium leading-[1.35] md:block">{t("text")}</p>
    </section>
  );
}
