import { useTranslations } from "next-intl";
import { ArrowForward } from "@/components/icons";
import { PROJECTS, type Project } from "@/features/projects/lib/projects";
import { ShotGallery } from "@/features/projects/components/ShotGallery";
import { cardShotKind, shotList } from "@/features/projects/lib/shots";
import { Link } from "@/i18n/navigation";
import { NightStatus } from "./NightStatus";
import { TiltCard } from "@/components/motion/TiltCard";

// The projects on a desktop: the first one wide, the rest two to a row, cards of a row equally tall with the button at
// the bottom. "Learn more" leads to the project's page (decided by Dima on 22.12.2026; earlier the card opened in
// place).
export function NightProjectGrid() {
  return (
    <div className="mt-8 hidden grid-cols-2 gap-6 md:grid">
      {PROJECTS.map((project, index) => (
        <NightProjectCard key={project.id} project={project} wide={index === 0} />
      ))}
    </div>
  );
}

function NightProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  const t = useTranslations("projects");
  const text = useTranslations(`project.${project.id}`);
  const kind = cardShotKind(project);
  const screens = (
    <ShotGallery
      name={project.name}
      shots={shotList(project, kind, (n) => t("screen", { name: project.name, n }))}
      layout={kind === "phone" ? "row" : "carousel"}
      look={
        kind === "phone"
          ? { frame: "rounded-2xl bg-night-slot", slot: "rounded-[18px] bg-night-shot font-label text-[11px] text-night-muted" }
          : { frame: "rounded-2xl bg-night-slot", slot: "bg-night-shot font-label text-night-muted" }
      }
    />
  );

  const title = <h3 className={`font-display font-semibold ${wide ? "text-[40px]" : "text-[32px]"}`}>{project.name}</h3>;
  const tagline = <p className={wide ? "text-xl leading-[1.4]" : "text-lg leading-[1.4]"}>{text("tagline")}</p>;
  const about = <p className={`leading-[1.55] text-night-soft ${wide ? "text-base" : "text-[15px]"}`}>{text("about")}</p>;
  const foot = (
    <div className="flex flex-wrap items-center justify-between gap-3 self-start">
      <Link
        href={`/projects/${project.id}`}
        className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-night-edge px-[18px] text-[15px] font-medium text-night-ink transition-[border-color,scale] duration-(--motion-press) ease-out hover:border-lime active:scale-[0.97]"
      >
        {t("more")}
        <ArrowForward size={16} className="transition-transform duration-(--motion-exit) ease-out group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
      </Link>
      <NightStatus project={project} withSite={false} />
    </div>
  );

  // The wide card: text beside the screens, the button held at the bottom of the text.
  if (wide) {
    return (
      <TiltCard max={2} reveal className="col-span-2 grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-10 rounded-3xl border border-night-line bg-night-card p-8">
        <div className="flex min-w-0 flex-col gap-4">
          {title}
          {tagline}
          {about}
          <div className="mt-auto">{foot}</div>
        </div>
        <div className="min-w-0">{screens}</div>
      </TiltCard>
    );
  }
  // A card of a row of two shares its rows with its neighbour (subgrid): titles, texts and buttons line up across the
  // row.
  return (
    <TiltCard max={3} reveal className="row-span-5 grid grid-rows-subgrid gap-y-4 rounded-3xl border border-night-line bg-night-card p-8">
      {screens}
      {title}
      {tagline}
      {about}
      {foot}
    </TiltCard>
  );
}
