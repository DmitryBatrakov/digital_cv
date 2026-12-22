"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Chevron } from "@/components/icons";
import { Collapse } from "@/components/Collapse";
import { SwapLabel } from "@/components/SwapLabel";
import { CardsStatus } from "./CardsStatus";
import { ShotGallery } from "@/features/projects/components/ShotGallery";
import { cardShotKind, shotList } from "@/features/projects/lib/shots";
import { asGroups } from "@/features/projects/lib/groups";
import { PROJECTS, type Project, type ProjectId } from "@/features/projects/lib/projects";
import { TiltCard } from "@/components/motion/TiltCard";

// The projects on a desktop: one strip per project in its own colour, the picture switching sides from strip to
// strip, the button at the bottom of the text. "Learn more" opens a strip in place, one at a time.
export function CardsProjectStrips() {
  const [open, setOpen] = useState<ProjectId | null>(null);
  return (
    <div className="hidden flex-col gap-6 md:flex">
      {PROJECTS.map((project, index) => (
        <CardsProjectStrip
          key={project.id}
          project={project}
          flipped={index % 2 === 1}
          open={open === project.id}
          onToggle={() => setOpen((current) => (current === project.id ? null : project.id))}
        />
      ))}
    </div>
  );
}

type StripProps = { project: Project; flipped: boolean; open: boolean; onToggle: () => void };

function CardsProjectStrip({ project, flipped, open, onToggle }: StripProps) {
  const t = useTranslations("projects");
  const text = useTranslations(`project.${project.id}`);
  const { tint, shot, ink, dot } = project.light;
  const detailsId = `cards-details-${project.id}`;
  const kind = cardShotKind(project);

  // Two rows: the text with the button held at its bottom beside the picture, and below it what "Learn more" opens,
  // growing in place — so opening a strip never moves its button.
  return (
    <TiltCard max={1} reveal className={`grid gap-x-12 ${flipped ? "grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : "grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"} rounded-[32px] p-[clamp(28px,4vw,56px)]`} style={{ background: tint }}>
      <div className={`row-start-1 flex min-w-0 flex-col gap-[18px] ${flipped ? "col-start-2" : "col-start-1"}`}>
        <h3 className="text-5xl font-bold leading-none tracking-[-0.03em]">{project.name}</h3>
        <p className="text-[21px] font-medium leading-[1.4]">{text("tagline")}</p>
        <p className="text-base leading-[1.55]" style={{ color: ink }}>{text("about")}</p>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={detailsId}
          onClick={onToggle}
          className="mt-auto inline-flex min-h-12 self-start items-center gap-2 rounded-full bg-cards-ink px-[22px] text-[15px] font-medium text-white transition-[opacity,scale] duration-(--motion-press) ease-out hover:opacity-85 active:scale-[0.97]"
        >
          <SwapLabel first={t("more")} second={t("less")} showSecond={open} />
          <Chevron size={16} className={`ease-out motion-safe:transition-transform motion-safe:duration-(--motion-enter) ${open ? "rotate-180" : ""}`} />
        </button>
      </div>
      <div className={`row-start-1 min-w-0 ${flipped ? "col-start-1" : "col-start-2"}`}>
        <ShotGallery
          name={project.name}
          shots={shotList(project, kind, (n) => t("screen", { name: project.name, n }))}
          layout={kind === "phone" ? "row" : "carousel"}
          look={
            kind === "phone"
              ? { frame: "rounded-[20px]", frameStyle: { background: shot }, slot: "rounded-[22px] bg-white ring-1 ring-cards-ink/10", slotStyle: { color: ink } }
              : { frame: "rounded-[20px]", frameStyle: { background: shot }, clip: "rounded-xl ring-1 ring-cards-ink/10", slot: "bg-white", slotStyle: { color: ink } }
          }
        />
      </div>
      <Collapse id={detailsId} open={open} className={`row-start-2 ${flipped ? "col-start-2" : "col-start-1"}`}>
        <div className="mt-[18px] flex min-w-0 flex-col gap-3.5 border-t border-cards-ink/10 pt-[18px]">
          {/* The site's link or the status: a light strip opening in place is the project's page on a desktop. */}
          <CardsStatus project={project} />
          {asGroups(text.raw("groups")).map((group, index) => (
            <div key={index} className="flex flex-col gap-2">
              {group.title && <span className="text-sm font-semibold" style={{ color: ink }}>{group.title}</span>}
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 rounded-full bg-white px-4 py-[9px] text-sm leading-[1.3]">
                    <span aria-hidden="true" className="size-1.5 rounded-full" style={{ background: dot }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="text-[13px] leading-[1.6]" style={{ color: ink }}>{project.stack.join(", ")}</p>
          <p className="text-[13px]" style={{ color: ink }}>{t("personal")}</p>
        </div>
      </Collapse>
    </TiltCard>
  );
}
