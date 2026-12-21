"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Chevron } from "@/components/icons";
import { Collapse } from "@/components/Collapse";
import { SwapLabel } from "@/components/SwapLabel";
import { asGroups } from "@/features/projects/lib/groups";
import { PROJECTS, type Project, type ProjectId } from "@/features/projects/lib/projects";
import { ShotGallery } from "@/features/projects/components/ShotGallery";
import { cardShotKind, shotNumbers } from "@/features/projects/lib/shots";
import { NightStatus } from "./NightStatus";

// The projects on a desktop: the first one wide, the rest two to a row, cards of a row equally tall with the button at
// the bottom. "Learn more" opens a card in place, one at a time: there are no separate pages on a desktop
// (decided by Dima on 21.12.2026).
export function NightProjectGrid() {
  const [open, setOpen] = useState<ProjectId | null>(null);
  return (
    <div className="mt-8 hidden grid-cols-2 gap-6 md:grid">
      {PROJECTS.map((project, index) => (
        <NightProjectCard
          key={project.id}
          project={project}
          wide={index === 0}
          open={open === project.id}
          onToggle={() => setOpen((current) => (current === project.id ? null : project.id))}
        />
      ))}
    </div>
  );
}

type CardProps = { project: Project; wide: boolean; open: boolean; onToggle: () => void };

function NightProjectCard({ project, wide, open, onToggle }: CardProps) {
  const t = useTranslations("projects");
  const text = useTranslations(`project.${project.id}`);
  const detailsId = `night-details-${project.id}`;

  const kind = cardShotKind(project);
  const screens = (
    <ShotGallery
      name={project.name}
      shots={shotNumbers(project, kind).map((n) => ({ kind, label: t("screen", { name: project.name, n }) }))}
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
      <button
        type="button"
        aria-expanded={open}
        aria-controls={detailsId}
        onClick={onToggle}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-night-edge px-[18px] text-[15px] font-medium text-night-ink transition-[border-color,scale] duration-(--motion-press) ease-out hover:border-lime active:scale-[0.97]"
      >
        <SwapLabel first={t("more")} second={t("less")} showSecond={open} />
        <Chevron size={16} className={`ease-out motion-safe:transition-transform motion-safe:duration-(--motion-enter) ${open ? "rotate-180" : ""}`} />
      </button>
      <NightStatus project={project} />
    </div>
  );
  const details = (
    <div className="mt-4 flex min-w-0 flex-col gap-3.5 border-t border-night-line pt-4">
      {asGroups(text.raw("groups")).map((group, index) => (
        <div key={index} className="flex flex-col gap-2">
          {group.title && <span className="font-label text-xs lowercase text-lime">{group.title}</span>}
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-x-5 gap-y-2">
            {group.items.map((item) => (
              <li key={item} className="relative ps-4 text-[15px] leading-[1.45]">
                <span aria-hidden="true" className="absolute start-0 top-2 size-1.5 rounded-full bg-lime" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="font-label text-xs leading-[1.7] text-night-muted">{project.stack.join(" · ")}</p>
      <p className="text-[13px] text-night-muted">{t("personal")}</p>
    </div>
  );

  // The wide card: text beside the screens, the button held at the bottom of that first row; what opens grows in a
  // row of its own below, so the button stays where it was.
  if (wide) {
    return (
      <article className="col-span-2 grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-x-10 rounded-3xl border border-night-line bg-night-card p-8">
        <div className="flex min-w-0 flex-col gap-4">
          {title}
          {tagline}
          {about}
          <div className="mt-auto">{foot}</div>
        </div>
        <div className="min-w-0">{screens}</div>
        <Collapse id={detailsId} open={open}>
          {details}
        </Collapse>
      </article>
    );
  }
  // A card of a row of two shares its rows with its neighbour (subgrid): titles, texts and buttons line up across the
  // row, and what opens grows under the button in the last row, without moving it.
  return (
    <article className="row-span-5 grid grid-rows-subgrid gap-y-4 rounded-3xl border border-night-line bg-night-card p-8">
      {screens}
      {title}
      {tagline}
      {about}
      <div className="flex min-w-0 flex-col">
        {foot}
        <Collapse id={detailsId} open={open}>
          {details}
        </Collapse>
      </div>
    </article>
  );
}
