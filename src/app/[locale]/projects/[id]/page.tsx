import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { pageMetadata } from "@/lib/site";
import { CardsProjectPage } from "@/features/project-page/components/CardsProjectPage";
import { NightProjectPage } from "@/features/project-page/components/NightProjectPage";
import { PROJECTS, projectById } from "@/features/projects/lib/projects";
import { asLocale } from "@/i18n/config";

// A project's page, in both layouts like the home page (src/lib/theme.ts). Every project is prerendered in every
// language; any other address is a 404.
export function generateStaticParams() {
  return PROJECTS.map((project) => ({ id: project.id }));
}

export const dynamicParams = false;

type Props = { params: Promise<{ locale: string; id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw, id } = await params;
  const locale = asLocale(raw);
  const project = projectById(id);
  if (!locale || !project) return {};
  const hero = await getTranslations({ locale, namespace: "hero" });
  const text = await getTranslations({ locale, namespace: `project.${project.id}` });
  const title = `${project.name} · ${hero("firstName")} ${hero("lastName")}`;
  const base = pageMetadata(locale, `/projects/${project.id}`, `${hero("firstName")} ${hero("lastName")}`);
  // A page that sets its own openGraph loses the picture of the layout above it, so it names that picture itself: the
  // site's card in this language (src/app/[locale]/opengraph-image.tsx).
  const images = [{ url: `/${locale}/opengraph-image/card`, width: 2400, height: 1260, alt: title }];
  return { ...base, title, description: text("tagline"), openGraph: { ...base.openGraph, title, description: text("tagline"), images } };
}

export default function ProjectPage({ params }: Props) {
  const { locale, id } = use(params);
  setRequestLocale(locale);
  const project = projectById(id);
  if (!project) notFound();
  return (
    <>
      <div className="theme-light">
        <CardsProjectPage project={project} />
      </div>
      <div className="theme-dark">
        <NightProjectPage project={project} />
      </div>
    </>
  );
}
