import { useTranslations } from "next-intl";
import { ArrowOut } from "@/components/icons";
import type { Project } from "@/features/projects/lib/projects";

type Size = "small" | "medium" | "large";

// Where a project's site would be: the link to it, or — for a project without a public site — its status. Small on
// the phone cards, medium on the desktop cards, large at the top of a project's page.
const LINK: Record<Size, string> = { small: "text-[13px]", medium: "min-h-11 text-[13px]", large: "min-h-11 text-[15px]" };
const BADGE: Record<Size, string> = { small: "px-2.5 py-1 text-[11px]", medium: "px-3 py-1.5 text-xs", large: "px-4 py-2 text-[15px]" };

// `withSite`: false on the home page cards — the site's link lives on the project's page (decided by Dima on
// 22.12.2026); a status still shows.
export function NightStatus({ project, size = "medium", withSite = true }: { project: Project; size?: Size; withSite?: boolean }) {
  const t = useTranslations("status");
  if (project.site) {
    if (!withSite) return null;
    return (
      <a href={project.site.href} className={`inline-flex items-center gap-1.5 whitespace-nowrap py-1 font-label ${LINK[size]} text-lime underline-offset-4 hover:underline`}>
        {project.site.label}
        <ArrowOut size={size === "large" ? 16 : 14} />
      </a>
    );
  }
  if (!project.status) return null;
  return (
    <span className={`inline-flex items-center whitespace-nowrap rounded-full border border-lime font-label lowercase text-lime ${BADGE[size]}`}>
      {t(project.status)}
    </span>
  );
}
