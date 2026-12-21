import { useTranslations } from "next-intl";
import { CountUp } from "@/components/motion/CountUp";

// About me on a lime ground. A phone shows the years large with the rest under a line; a desktop, the whole text.
export function NightAbout() {
  const t = useTranslations("about");
  return (
    <section id="night-about" data-reveal="up" className="flex scroll-mt-4 flex-col gap-5 rounded-3xl bg-lime px-6 py-8 text-night md:gap-6 md:rounded-[28px] md:px-14 md:py-[72px]">
      <span data-reveal="type" className="self-start font-label text-[13px] lowercase" style={{ "--chars": t("title").length } as React.CSSProperties}>
        {t("title")}
      </span>
      <div className="flex flex-col gap-5 md:hidden">
        <div className="flex flex-col gap-1.5">
          <CountUp text={t("years")} className="font-display text-[56px] font-semibold leading-none" />
          <span className="text-base leading-[1.4]">{t("yearsLabel")}</span>
        </div>
        <div aria-hidden="true" className="h-px bg-night/20" />
        <p className="text-[17px] leading-[1.55]">{t("short")}</p>
      </div>
      <p className="hidden max-w-[900px] font-display text-[clamp(22px,2.6vw,34px)] font-medium leading-[1.35] md:block">{t("text")}</p>
    </section>
  );
}
