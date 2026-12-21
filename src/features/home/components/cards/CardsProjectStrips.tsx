"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Chevron } from "@/components/icons";
import { ScreenSlot } from "@/features/projects/components/ScreenSlot";
import { asGroups } from "@/features/projects/lib/groups";
import { PROJECTS, type Project, type ProjectId } from "@/features/projects/lib/projects";
import { CardsStatus } from "./CardsStatus";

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

  return (
    <article className={`flex flex-wrap items-stretch gap-12 rounded-[32px] p-[clamp(28px,4vw,56px)] ${flipped ? "flex-row-reverse" : ""}`} style={{ background: tint }}>
      <div className="flex min-w-0 flex-1 basis-[400px] flex-col gap-[18px]">
        <h3 className="text-5xl font-bold leading-none tracking-[-0.03em]">{project.name}</h3>
        <p className="text-[21px] font-medium leading-[1.4]">{text("tagline")}</p>
        <p className="text-base leading-[1.55]" style={{ color: ink }}>{text("about")}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={detailsId}
            onClick={onToggle}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-cards-ink px-[22px] text-[15px] font-medium text-white transition-opacity hover:opacity-85"
          >
            {open ? t("less") : t("more")}
            <Chevron size={16} className={`transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
          </button>
          <CardsStatus project={project} className="self-center" />
        </div>
        {open && (
          <div id={detailsId} className="flex flex-col gap-3.5 border-t border-cards-ink/10 pt-[18px]">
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
        )}
      </div>
      <div className="min-w-0 flex-1 basis-[420px]">
        {project.mobileOnly ? (
          <div className="flex aspect-[1440/900] items-center justify-center gap-3 rounded-[20px] px-3 py-2" style={{ background: shot }}>
            {[1, 2, 3].map((n) => (
              <ScreenSlot key={n} kind="phone" label={t("screen", { name: project.name, n })} className="h-full rounded-[22px] bg-white" style={{ color: ink }} />
            ))}
          </div>
        ) : (
          <ScreenSlot kind="desktop" label={t("screen", { name: project.name, n: 1 })} className="w-full rounded-[20px]" style={{ background: shot, color: ink }} />
        )}
      </div>
    </article>
  );
}
