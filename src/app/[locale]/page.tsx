import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { PROJECTS } from "@/features/projects/lib/projects";

// A placeholder for the first step: it only proves the language, the direction and the catalogues work.
// The two layouts of the home page replace it in the next steps.
export default function Home({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale(use(params).locale);
  const hero = useTranslations("hero");
  const project = useTranslations("project");
  return (
    <main className="mx-auto max-w-3xl p-8 font-text">
      <p className="font-label text-sm">{hero("role")}</p>
      <h1 className="font-display text-5xl">
        {hero("firstName")} {hero("lastName")}
      </h1>
      <ul className="mt-8 space-y-2">
        {PROJECTS.map((p) => (
          <li key={p.id}>
            <b>{p.name}</b> · {project(`${p.id}.tagline`)}
          </li>
        ))}
      </ul>
    </main>
  );
}
