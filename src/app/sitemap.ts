import type { MetadataRoute } from "next";
import { LOCALES } from "@/i18n/config";
import { PROJECTS } from "@/features/projects/lib/projects";
import { SITE_URL, localizedPaths } from "@/lib/site";

// Every page in every language, each naming its versions in the others.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...PROJECTS.map((project) => `/projects/${project.id}`)];
  return paths.flatMap((path) => {
    const versions = localizedPaths(path);
    const languages = Object.fromEntries(LOCALES.map((locale) => [locale, `${SITE_URL}${versions[locale]}`]));
    return LOCALES.map((locale) => ({ url: `${SITE_URL}${versions[locale]}`, alternates: { languages } }));
  });
}
