import { useTranslations } from "next-intl";
import { ArrowBack, ArrowForward } from "@/components/icons";
import { NightLanguageMenu, NightThemeButton } from "@/features/home/components/night/NightHeader";
import { NightStatus } from "@/features/home/components/night/NightStatus";
import { ShotGallery } from "@/features/projects/components/ShotGallery";
import { withAlpha } from "@/features/projects/lib/colors";
import { asGroups } from "@/features/projects/lib/groups";
import { nextProject, type Project } from "@/features/projects/lib/projects";
import { cardShotKind, pageShotKind, shotList } from "@/features/projects/lib/shots";
import { BackToSection } from "@/components/BackToSection";
import { Link } from "@/i18n/navigation";

// A project's page in the dark theme (layout on the canvas, decided by Dima on 22.12.2026): the name with its colour
// dot, the screens, then "about", "features" and "stack" — on a desktop as rows with the label beside the text — and
// the next project. A desktop shows the screens of the desktop card (phones only for a mobile-only product); a phone
// shows phone screens when the product has them, in a row to swipe through.
// The number of letters of a label printed on scroll (data-reveal="type").
function chars(text: string): React.CSSProperties {
  return { "--chars": text.length } as React.CSSProperties;
}

export function NightProjectPage({ project }: { project: Project }) {
  const t = useTranslations("projects");
  const text = useTranslations(`project.${project.id}`);
  const nextText = useTranslations("project");
  const next = nextProject(project.id);
  const label = (n: number) => t("screen", { name: project.name, n });
  const desktopKind = cardShotKind(project);
  const phoneKind = pageShotKind(project);
  const row = "flex flex-col gap-3.5 md:grid md:grid-cols-[240px_minmax(0,1fr)] md:gap-10 md:border-t md:border-night-line md:py-10";
  const rowLabel = "font-label text-[13px] lowercase text-lime md:text-base";
  const nextArrow = "shrink-0 items-center justify-center rounded-full bg-lime text-night transition-transform duration-(--motion-exit) ease-out group-hover:translate-x-1 rtl:group-hover:-translate-x-1";

  return (
    <div className="min-h-dvh bg-night font-text text-night-ink">
      <div className="mx-auto max-w-[1200px] px-5 md:px-[clamp(20px,4vw,48px)]">
        <header className="flex items-center justify-between gap-4 py-4 md:py-6">
          <BackToSection
            section="projects"
            className="inline-flex min-h-11 items-center gap-2.5 font-label text-[13px] lowercase text-night-muted transition-colors hover:text-night-ink"
          >
            <ArrowBack size={18} />
            {t("back")}
          </BackToSection>
          <div className="flex items-center gap-2 md:gap-3">
            <NightThemeButton />
            <NightLanguageMenu />
          </div>
        </header>

        <main>
          <section className="flex flex-col gap-3.5 pb-7 pt-4 md:grid md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-x-12 md:gap-y-6 md:pb-12 md:pt-[72px]">
            <div className="flex min-w-0 flex-col gap-3.5 md:gap-5">
              <h1 className="flex items-center gap-3.5 font-display text-[44px] font-semibold leading-none md:gap-6 md:text-[clamp(56px,7vw,88px)] md:tracking-[-0.02em]">
                <span aria-hidden="true" className="size-3 shrink-0 rounded-full md:size-[18px]" style={{ background: project.accent }} />
                {/* The name is printed like a terminal line as the page opens (decided by Dima on 22.12.2026). */}
                <span
                  className="intro-type"
                  style={{ "--chars": project.name.length, "--type-step": "80ms", "--type-delay": "150ms" } as React.CSSProperties}
                >
                  {project.name}
                </span>
              </h1>
              <p className="max-w-[720px] text-xl leading-[1.4] md:text-2xl">{text("tagline")}</p>
            </div>
            <div className="self-start md:self-end md:pb-1.5">
              <NightStatus project={project} size="large" />
            </div>
          </section>

          <section id="night-shots" className="scroll-mt-4 pb-10 md:pb-14">
            <div className="hidden md:block">
              <ShotGallery
                name={project.name}
                shots={shotList(project, desktopKind, label)}
                layout={desktopKind === "phone" ? "row" : "carousel"}
                look={
                  desktopKind === "phone"
                    ? { frame: "rounded-3xl border border-night-line bg-night-card", slot: "rounded-[20px] bg-night-slot font-label text-xs text-night-muted" }
                    : { frame: "rounded-3xl border border-night-line bg-night-card", slot: "bg-night-slot font-label text-[13px] text-night-muted" }
                }
              />
            </div>
            <div className="md:hidden">
              <ShotGallery
                name={project.name}
                shots={shotList(project, phoneKind, label)}
                layout="rail"
                look={{ frame: "-mx-5 scroll-px-5 px-5", slot: "rounded-[22px] border border-night-line bg-night-slot font-label text-xs text-night-muted" }}
              />
            </div>
          </section>

          <div className="flex flex-col gap-9 pb-12 md:gap-0 md:pb-0">
            <section id="night-story" data-reveal="up" className={`scroll-mt-4 ${row}`}>
              <h2 data-reveal="type" className={`${rowLabel} self-start`} style={chars(t("about"))}>{t("about")}</h2>
              <p className="max-w-[760px] text-[17px] leading-[1.55] text-night-soft md:text-[21px]">{text("about")}</p>
            </section>

            <div aria-hidden="true" className="h-px w-4/5 self-center bg-night-line md:hidden" />

            <section id="night-features" data-reveal="up" className={`scroll-mt-4 ${row}`}>
              <h2 data-reveal="type" className={`${rowLabel} self-start`} style={chars(t("features"))}>{t("features")}</h2>
              <div className="flex flex-col gap-7">
                {asGroups(text.raw("groups")).map((group, index) => (
                  <div key={index} className="flex flex-col gap-3">
                    {group.title && <h3 className="text-[15px] font-medium text-night-soft">{group.title}</h3>}
                    <ul className="flex flex-col gap-3 md:grid md:grid-cols-2 md:gap-x-8">
                      {group.items.map((item) => (
                        <li key={item} className="relative ps-[18px] text-base leading-[1.45] md:text-[17px]">
                          <span aria-hidden="true" className="absolute start-0 top-[9px] size-1.5 rounded-full" style={{ background: project.accent }} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section id="night-stack" data-reveal="up" className={`scroll-mt-4 ${row}`}>
              <h2 data-reveal="type" className={`${rowLabel} self-start`} style={chars(t("stack"))}>{t("stack")}</h2>
              <div className="flex flex-col gap-4">
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border-2 px-2.5 py-1 font-label text-xs font-medium text-night-ink md:px-3 md:py-[5px] md:text-[13px]"
                      style={{ borderColor: withAlpha(project.accent, 0.7), background: withAlpha(project.accent, 0.1) }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-[13px] text-night-muted md:text-sm">{t("personal")}</p>
              </div>
            </section>
          </div>

          <section id="night-next" data-reveal="up" className="scroll-mt-4 pb-12 md:border-t md:border-night-line md:pb-24 md:pt-10">
            <Link
              href={`/projects/${next.id}`}
              className="group flex flex-col gap-2 rounded-3xl border border-night-line bg-night-card p-[22px] text-night-ink transition-colors hover:border-night-edge md:grid md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-6 md:rounded-[28px] md:p-10"
            >
              <span className="flex min-w-0 flex-col gap-2 md:gap-3">
                <span data-reveal="type" className={`${rowLabel} self-start`} style={chars(t("next"))}>{t("next")}</span>
                <span className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-3 font-display text-[26px] font-semibold md:gap-3.5 md:text-[44px]">
                    <span aria-hidden="true" className="size-2.5 rounded-full md:size-3" style={{ background: next.accent }} />
                    {next.name}
                  </span>
                  {/* On a phone the arrow stands on the name's line; on a desktop it is the round button at the side. */}
                  <span aria-hidden="true" className={`${nextArrow} inline-flex size-10 md:hidden`}>
                    <ArrowForward size={18} />
                  </span>
                </span>
                <span className="text-[15px] leading-[1.4] text-night-soft md:text-lg">{nextText(`${next.id}.tagline`)}</span>
              </span>
              <span aria-hidden="true" className={`${nextArrow} hidden size-16 md:inline-flex`}>
                <ArrowForward size={22} />
              </span>
            </Link>
          </section>
        </main>
      </div>
    </div>
  );
}
