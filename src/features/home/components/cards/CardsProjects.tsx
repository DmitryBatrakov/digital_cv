import { useTranslations } from "next-intl";
import { ArrowForward } from "@/components/icons";
import { PROJECTS } from "@/features/projects/lib/projects";
import { Link } from "@/i18n/navigation";
import { CardsProjectStrips } from "./CardsProjectStrips";
import { CardsStatus } from "./CardsStatus";

// The projects. A phone shows compact cards in each project's colour, text only, with "Learn more" leading to the
// project's page; the pictures live there. A desktop shows wide strips that open in place (CardsProjectStrips).
export function CardsProjects() {
  const t = useTranslations("projects");
  const project = useTranslations("project");
  return (
    <section id="cards-projects" className="flex scroll-mt-4 flex-col gap-3 md:gap-6">
      <div data-reveal="up" className="mt-5 px-1.5 md:mt-10 md:px-2">
        <h2 className="text-[28px] font-bold tracking-[-0.03em] md:text-4xl">{t("title")}</h2>
        <p className="mt-1 text-[15px] leading-normal text-cards-muted md:mt-2 md:text-base">{t("note")}</p>
      </div>

      <div className="flex flex-col gap-3 md:hidden">
        {PROJECTS.map((item) => (
          <article key={item.id} data-reveal="up" className="flex min-h-[206px] flex-col gap-2 rounded-3xl p-[18px]" style={{ background: item.light.tint }}>
            <h3 className="text-[28px] font-bold leading-none tracking-[-0.03em]">{item.name}</h3>
            <p className="text-[15px] leading-[1.4]" style={{ color: item.light.ink }}>{project(`${item.id}.tagline`)}</p>
            <CardsStatus project={item} withSite={false} />
            <Link
              href={`/projects/${item.id}`}
              className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-end rounded-full bg-cards-ink px-4 text-sm font-medium text-white transition-opacity hover:opacity-85"
            >
              {t("more")}
              <ArrowForward size={15} />
            </Link>
          </article>
        ))}
      </div>

      <CardsProjectStrips />
    </section>
  );
}
