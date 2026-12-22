import { useTranslations } from "next-intl";
import { ArrowOut } from "@/components/icons";
import type { Project } from "@/features/projects/lib/projects";

// Where a project's site would be: the link to it, or — without a public site — its status on a white pill.
export function CardsStatus({ project, className = "self-start" }: { project: Project; className?: string }) {
  const t = useTranslations("status");
  if (project.site) {
    return (
      <a href={project.site.href} className={`${className} inline-flex items-center gap-1.5 whitespace-nowrap py-1.5 text-[15px] font-medium underline-offset-4 hover:underline`} style={{ color: project.light.ink }}>
        {project.site.label}
        <ArrowOut size={15} />
      </a>
    );
  }
  if (!project.status) return null;
  return (
    <span className={`${className} inline-flex items-center whitespace-nowrap rounded-full bg-white px-3.5 py-2 text-[13px] font-semibold`} style={{ color: project.light.ink }}>
      {t(project.status)}
    </span>
  );
}
