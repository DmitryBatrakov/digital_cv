import { useTranslations } from "next-intl";
import { ResumeButton } from "@/components/ResumeButton";
import { ArrowDown } from "@/components/icons";
import { resumeAvailable } from "@/lib/resume";
import { SectionLink } from "@/components/SectionLink";
import { Letters, letterCount } from "@/components/motion/Letters";

// The first screen fills the window. On a phone the name sits low, over a full-width "Contact me"; on a desktop it is
// centred with the resume beside the button. "View projects" waits at the bottom.
export function NightHero() {
  const t = useTranslations("hero");
  return (
    <section className="flex min-h-[calc(100svh-76px)] flex-col gap-7 pb-8 pt-6 md:min-h-[calc(100svh-92px)] md:pt-12">
      <div className="flex flex-1 flex-col justify-end gap-6 md:justify-center md:gap-7">
        <p className="intro-type flex items-start gap-2.5 font-label text-[13px] leading-normal text-lime" style={{ "--chars": t("role").length } as React.CSSProperties}>
          <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full bg-lime" />
          {t("role")}
        </p>
        <h1 className="font-display text-[50px] font-semibold uppercase leading-[0.98] tracking-[-0.02em] md:text-[clamp(44px,7vw,92px)] md:normal-case md:leading-[1.02]">
          <Letters text={t("firstName")} />
          <br />
          <Letters text={t("lastName")} start={letterCount(t("firstName"))} />
        </h1>
        <div className="flex flex-wrap gap-3 md:mt-2">
          <SectionLink to="night-contact"
            className="flex min-h-14 w-full items-center justify-center rounded-full bg-lime px-7 text-[17px] font-medium text-night transition-colors hover:bg-lime-hi md:min-h-[52px] md:w-auto md:text-base"
          >
            {t("contact")}
          </SectionLink>
          <ResumeButton available={resumeAvailable()} className="hidden min-h-[52px] items-center px-5 text-base text-night-ink underline-offset-4 hover:underline md:inline-flex">
            {t("resume")}
          </ResumeButton>
        </div>
      </div>
      <SectionLink to="night-projects" className="inline-flex min-h-12 items-center gap-2.5 self-center rounded-full px-5 text-base font-medium text-night-ink">
        {t("viewProjects")}
        <ArrowDown />
      </SectionLink>
    </section>
  );
}
