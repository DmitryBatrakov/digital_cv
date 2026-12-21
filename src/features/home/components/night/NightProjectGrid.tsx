"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Chevron } from "@/components/icons";
import { asGroups } from "@/features/projects/lib/groups";
import { PROJECTS, type Project, type ProjectId } from "@/features/projects/lib/projects";
import { ScreenSlot } from "@/features/projects/components/ScreenSlot";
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

  const screens = project.mobileOnly ? (
    <div className="flex aspect-[1440/900] items-center justify-center gap-3 rounded-2xl bg-night-slot px-3 py-2">
      {[1, 2, 3].map((n) => (
        <ScreenSlot key={n} kind="phone" label={t("screen", { name: project.name, n })} className="h-full rounded-[18px] bg-night-shot font-label text-[11px] text-night-muted" />
      ))}
    </div>
  ) : (
    <ScreenSlot kind="desktop" label={t("screen", { name: project.name, n: 1 })} className="w-full rounded-2xl bg-night-slot font-label text-night-muted" />
  );

  const body = (
    <div className={`flex min-w-0 flex-1 flex-col gap-4 ${wide ? "basis-[420px]" : ""}`}>
      <h3 className={`font-display font-semibold ${wide ? "text-[40px]" : "text-[32px]"}`}>{project.name}</h3>
      <p className={wide ? "text-xl leading-[1.4]" : "text-lg leading-[1.4]"}>{text("tagline")}</p>
      <p className={`leading-[1.55] text-night-soft ${wide ? "text-base" : "text-[15px]"}`}>{text("about")}</p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={detailsId}
          onClick={onToggle}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-night-edge px-[18px] text-[15px] font-medium text-night-ink transition-colors hover:border-lime"
        >
          {open ? t("less") : t("more")}
          <Chevron size={16} className={`transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
        </button>
        <NightStatus project={project} />
      </div>
      {open && (
        <div id={detailsId} className="flex flex-col gap-3.5 border-t border-night-line pt-4">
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
      )}
    </div>
  );

  if (wide) {
    return (
      <article className="col-span-2 flex flex-wrap gap-10 rounded-3xl border border-night-line bg-night-card p-8">
        {body}
        <div className="min-w-0 flex-1 basis-[420px]">{screens}</div>
      </article>
    );
  }
  return (
    <article className="flex flex-col gap-4 rounded-3xl border border-night-line bg-night-card p-8">
      {screens}
      {body}
    </article>
  );
}
