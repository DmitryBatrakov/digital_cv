import { useTranslations } from "next-intl";
import { ArrowOut } from "@/components/icons";
import type { Project } from "@/features/projects/lib/projects";

type Size = "small" | "medium" | "large";

// Where a project's site would be: the link to it, or — for a project without a public site — its status. Small on
// the phone cards, medium on the desktop cards, large at the top of a project's page.
const LINK: Record<Size, string> = { small: "text-[13px]", medium: "min-h-11 text-[13px]", large: "min-h-11 text-[15px]" };
const BADGE: Record<Size, string> = { small: "px-2.5 py-1 text-[11px]", medium: "px-3 py-1.5 text-xs", large: "px-4 py-2 text-[15px]" };

export function NightStatus({ project, size = "medium" }: { project: Project; size?: Size }) {
  const t = useTranslations("status");
  if (project.site) {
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
