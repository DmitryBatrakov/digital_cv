import { useTranslations } from "next-intl";
import { ResumeButton } from "@/components/ResumeButton";
import { ArrowDown } from "@/components/icons";
import { resumeAvailable } from "@/lib/resume";
import { SectionLink } from "@/components/SectionLink";
import { Letters } from "@/components/motion/Letters";

// The first screen: a white panel that fills the window, with the same gap below it as at its sides. The name sits low on a phone and in the middle on a desktop;
// "View projects" waits at the bottom.
export function CardsHero() {
  const t = useTranslations("hero");
  return (
    <section className="flex min-h-[calc(100svh-96px)] flex-col gap-6 rounded-[28px] bg-white p-6 pb-4 md:min-h-[calc(100svh-120px)] md:rounded-[32px] md:p-[clamp(32px,6vw,80px)] md:pb-7">
      <div className="flex flex-1 flex-col justify-end gap-5 md:justify-center md:gap-6">
        <p className="text-[15px] font-medium leading-[1.4] text-cards-muted">{t("role")}</p>
        <h1 className="text-[60px] font-bold leading-[0.95] tracking-[-0.045em] md:text-[clamp(48px,7.5vw,104px)] md:leading-[0.98] md:tracking-[-0.04em]">
          <Letters text={`${t("firstName")} ${t("lastName")}`} />
        </h1>
        <div className="flex flex-wrap gap-3">
          <SectionLink to="cards-contact"
            className="flex min-h-14 w-full items-center justify-center rounded-full bg-cards-ink px-7 text-[17px] font-medium text-white transition-opacity hover:opacity-85 md:min-h-[52px] md:w-auto md:text-base"
          >
            {t("contact")}
          </SectionLink>
          <ResumeButton available={resumeAvailable()} className="hidden min-h-[52px] items-center rounded-full bg-cards px-7 text-base font-medium transition-colors hover:bg-cards/70 md:inline-flex">
            {t("resume")}
          </ResumeButton>
        </div>
      </div>
      <SectionLink to="cards-projects" className="inline-flex min-h-12 items-center gap-2.5 self-center rounded-full px-5 text-base font-medium">
        {t("viewProjects")}
        <ArrowDown />
      </SectionLink>
    </section>
  );
}
