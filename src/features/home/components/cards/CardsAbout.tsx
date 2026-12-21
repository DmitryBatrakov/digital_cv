import { useTranslations } from "next-intl";
import { CountUp } from "@/components/motion/CountUp";

// About me on a white card: the years large with the rest under a line on a phone, the whole text on a desktop.
export function CardsAbout() {
  const t = useTranslations("about");
  return (
    <section id="cards-about" data-reveal="up" className="mt-5 flex scroll-mt-4 flex-col gap-3.5 rounded-[28px] bg-white px-6 py-7 md:mt-10 md:flex-row md:flex-wrap md:gap-8 md:rounded-[32px] md:p-[clamp(32px,5vw,72px)]">
      <h2 className="text-[28px] font-bold tracking-[-0.03em] md:flex-1 md:basis-[200px] md:text-4xl">{t("title")}</h2>
      <div className="flex flex-col gap-3.5 md:hidden">
        <div className="flex flex-col gap-1.5">
          <CountUp text={t("years")} className="text-[56px] font-bold leading-none tracking-[-0.04em]" />
          <span className="text-base leading-[1.4] text-cards-muted">{t("yearsLabel")}</span>
        </div>
        <div aria-hidden="true" className="h-px bg-cards" />
        <p className="text-[17px] leading-[1.55] text-cards-text">{t("short")}</p>
      </div>
      <p className="hidden text-[clamp(21px,2.3vw,28px)] font-medium leading-[1.45] md:block md:flex-[3_1_520px]">{t("text")}</p>
    </section>
  );
}
