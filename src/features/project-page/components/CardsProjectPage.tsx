import { useTranslations } from "next-intl";
import { ArrowBack, ArrowForward } from "@/components/icons";
import { CardsLanguageMenu, CardsThemeButton } from "@/features/home/components/cards/CardsHeader";
import { CardsStatus } from "@/features/home/components/cards/CardsStatus";
import { ShotGallery } from "@/features/projects/components/ShotGallery";
import { asGroups } from "@/features/projects/lib/groups";
import { nextProject, type Project } from "@/features/projects/lib/projects";
import { cardShotKind, pageShotKind, shotList } from "@/features/projects/lib/shots";
import { BackToSection } from "@/components/BackToSection";
import { Link } from "@/i18n/navigation";

// A project's page in the light theme (the phone layout on the canvas): a card in the project's colour with the name,
// the screens, white cards for "about", "features" and "stack", and the next project in its own colour. On a desktop
// the same column, centred; its screens are those of the desktop strip.
export function CardsProjectPage({ project }: { project: Project }) {
  const t = useTranslations("projects");
  const text = useTranslations(`project.${project.id}`);
  const nextText = useTranslations("project");
  const next = nextProject(project.id);
  const { tint, ink, dot } = project.light;
  const label = (n: number) => t("screen", { name: project.name, n });
  const desktopKind = cardShotKind(project);
  const phoneKind = pageShotKind(project);
  const card = "flex scroll-mt-4 flex-col gap-3 rounded-[26px] bg-white p-6 md:gap-4 md:rounded-[32px] md:p-10";
  const cardTitle = "text-[22px] font-bold tracking-[-0.02em] md:text-[28px]";

  return (
    <div className="min-h-dvh bg-cards font-cards text-cards-ink">
      <div className="mx-auto flex max-w-[960px] flex-col gap-4 px-4 pb-12 pt-3 md:gap-6 md:px-8 md:pb-20 md:pt-6">
        <header className="flex items-center justify-between gap-2 py-0.5">
          <BackToSection
            section="projects"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white pe-4 ps-3 text-[15px] font-medium transition-colors hover:bg-white/70"
          >
            <ArrowBack size={18} />
            {t("back")}
          </BackToSection>
          <div className="flex items-center gap-2">
            <CardsThemeButton />
            <CardsLanguageMenu />
          </div>
        </header>

        <main className="flex flex-col gap-4 md:gap-6">
          <section className="flex flex-col gap-3 rounded-[28px] px-[22px] pb-7 pt-6 md:gap-4 md:rounded-[32px] md:p-12" style={{ background: tint }}>
            <h1 className="text-5xl font-bold leading-none tracking-[-0.04em] md:text-7xl">{project.name}</h1>
            <p className="text-[19px] font-medium leading-[1.4] md:text-2xl">{text("tagline")}</p>
            <CardsStatus project={project} className="mt-1 self-start" />
          </section>

          <section id="cards-shots" className="scroll-mt-4">
            <div className="hidden md:block">
              <ShotGallery
                name={project.name}
                shots={shotList(project, desktopKind, label)}
                layout={desktopKind === "phone" ? "row" : "carousel"}
                look={
                  desktopKind === "phone"
                    ? { frame: "rounded-[32px]", frameStyle: { background: tint }, slot: "rounded-[22px] bg-white ring-1 ring-cards-ink/10", slotStyle: { color: ink } }
                    : { frame: "rounded-[40px]", frameStyle: { background: tint }, clip: "rounded-[32px] ring-1 ring-cards-ink/10", slot: "bg-white", slotStyle: { color: ink } }
                }
              />
            </div>
            <div className="md:hidden">
              <ShotGallery
                name={project.name}
                shots={shotList(project, phoneKind, label)}
                layout="rail"
                look={{ frame: "-mx-4 scroll-px-4 px-4 py-px", slot: "rounded-3xl text-[13px] ring-1 ring-cards-ink/10", slotStyle: { background: tint, color: ink } }}
              />
            </div>
          </section>

          <section id="cards-story" data-reveal="up" className={card}>
            <h2 className={cardTitle}>{t("about")}</h2>
            <p className="text-[17px] leading-[1.55] text-cards-text md:text-lg">{text("about")}</p>
          </section>

          <section id="cards-features" data-reveal="up" className={card}>
            <h2 className={cardTitle}>{t("features")}</h2>
            {asGroups(text.raw("groups")).map((group, index) => (
              <div key={index} className="flex flex-col">
                {group.title && <h3 className="pt-2 text-[15px] font-semibold" style={{ color: ink }}>{group.title}</h3>}
                <ul className="flex flex-col">
                  {group.items.map((item) => (
                    <li key={item} className="relative border-b border-cards py-3 ps-[22px] text-base leading-[1.4] last:border-b-0">
                      <span aria-hidden="true" className="absolute start-0 top-[19px] size-2 rounded-full" style={{ background: dot }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section id="cards-stack" data-reveal="up" className={card}>
            <h2 className={cardTitle}>{t("stack")}</h2>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item} className="rounded-full bg-cards px-3 py-[7px] text-[13px]">
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-[13px] text-cards-muted">{t("personal")}</p>
          </section>

          <section id="cards-next" data-reveal="up" className="scroll-mt-4">
            <Link
              href={`/projects/${next.id}`}
              className="group flex flex-col gap-2 rounded-[26px] p-6 transition-opacity hover:opacity-90 md:rounded-[32px] md:p-10"
              style={{ background: next.light.tint }}
            >
              <span className="text-[13px] font-medium md:text-[15px]" style={{ color: next.light.ink }}>{t("next")}</span>
              <span className="flex items-center justify-between gap-4">
                <span className="text-[30px] font-bold tracking-[-0.03em] md:text-5xl">{next.name}</span>
                <ArrowForward size={22} className="transition-transform duration-(--motion-exit) ease-out group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </span>
              <span className="text-[15px] leading-[1.4] md:text-lg" style={{ color: next.light.ink }}>{nextText(`${next.id}.tagline`)}</span>
            </Link>
          </section>
        </main>
      </div>
    </div>
  );
}
