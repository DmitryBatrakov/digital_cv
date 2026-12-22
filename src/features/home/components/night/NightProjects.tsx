import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowForward } from "@/components/icons";
import { nightFrameOf, withAlpha } from "@/features/projects/lib/colors";
import { PROJECTS } from "@/features/projects/lib/projects";
import { Link } from "@/i18n/navigation";
import { NightProjectGrid } from "./NightProjectGrid";

// The projects. On a phone, a row of cards to swipe through: logo, name, one line, and "Learn more" leading to the
// project's page. On a desktop, a grid of cards with the screens, leading to the same pages (NightProjectGrid).
export function NightProjects() {
  const t = useTranslations("projects");
  const project = useTranslations("project");
  return (
    <section id="night-projects" className="scroll-mt-4 pb-16 pt-12 md:pb-24 md:pt-0">
      <div data-reveal="up" className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-[26px] font-medium md:text-[28px]">{t("title")}</h2>
        <span className="font-label text-xs text-night-muted md:hidden">{t("swipe")}</span>
      </div>
      <p className="mt-2.5 text-[15px] leading-normal text-night-muted md:text-base">{t("note")}</p>

      <div data-reveal="up" className="-mx-5 mt-5 flex snap-x snap-mandatory scroll-px-5 items-stretch gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:hidden">
        {PROJECTS.map((item) => (
          <article key={item.id} className="flex w-[300px] shrink-0 snap-start flex-col gap-3 rounded-3xl border border-night-line bg-night-card p-3.5 pb-[18px]">
            <div className="flex aspect-[4/3] items-center justify-center rounded-2xl" style={{ background: nightFrameOf(item) }}>
              {item.logo ? (
                <Image src={`/logos/${item.id}.svg`} alt={t("logo", { name: item.name })} width={112} height={112} unoptimized className="size-28" />
              ) : (
                <div
                  role="img"
                  aria-label={t("logo", { name: item.name })}
                  className="flex size-28 items-center justify-center rounded-3xl text-center font-label text-[11px]"
                  style={{ background: withAlpha(item.accent, 0.18), color: item.accent }}
                >
                  <span aria-hidden="true">{item.name}</span>
                </div>
              )}
            </div>
            <span className="flex items-center gap-2.5">
              <span aria-hidden="true" className="size-2.5 rounded-full" style={{ background: item.accent }} />
              <h3 className="font-display text-2xl font-semibold">{item.name}</h3>
            </span>
            <p className="min-h-[67px] text-base leading-[1.4] text-night-soft">{project(`${item.id}.tagline`)}</p>
            <Link
              href={`/projects/${item.id}`}
              className="mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-night-edge px-4 text-[15px] font-medium text-night-ink transition-colors hover:border-lime"
            >
              {t("more")}
              <ArrowForward size={16} />
            </Link>
          </article>
        ))}
      </div>

      <NightProjectGrid />
    </section>
  );
}
