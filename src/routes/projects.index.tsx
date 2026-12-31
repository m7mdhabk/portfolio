import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { ProjectPanel } from "@/components/site/project-parts";
import { PlaceholderTag, Reveal } from "@/components/site/visuals";
import { useSite } from "@/lib/site-context";

const title = "Projects — Mohamed Roshdy";
const description =
  "Projects by Mohamed Roshdy, with the technologies used, his role and a case study for each.";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const { t } = useSite();
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4 rtl:-scale-x-100" />
        {t.ui.backHome}
      </Link>
      <h1 className="mt-8 text-4xl font-semibold sm:text-5xl lg:text-6xl">
        {t.projects.pageTitle}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        {t.projects.pageIntro}
      </p>
      <p className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <PlaceholderTag>{t.ui.placeholder}</PlaceholderTag>
        {t.ui.placeholderNote}
      </p>
      <div className="mt-16 space-y-20 border-t border-border pt-16 lg:space-y-28">
        {t.projects.items.map((project, i) => (
          <Reveal key={project.slug}>
            <ProjectPanel project={project} index={i} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
