import { useTranslations } from "next-intl";
import type { Project } from "@/features/projects/lib/projects";

// Where a project's site would be: the link to it, or — for a project without a public site — its status.
export function NightStatus({ project, small = false }: { project: Project; small?: boolean }) {
  const t = useTranslations("status");
  if (project.site) {
    return (
      <a href={project.site.href} className={`inline-flex items-center whitespace-nowrap py-1 font-label ${small ? "" : "min-h-11"} text-[13px] text-lime underline-offset-4 hover:underline`}>
        {project.site.label}
      </a>
    );
  }
  if (!project.status) return null;
  return (
    <span className={`inline-flex items-center whitespace-nowrap rounded-full border border-lime font-label lowercase text-lime ${small ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-xs"}`}>
      {t(project.status)}
    </span>
  );
}
