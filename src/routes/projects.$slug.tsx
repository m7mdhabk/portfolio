import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { ExternalAction, TechList } from "@/components/site/project-parts";
import { PlaceholderTag, ProjectPreview, Reveal } from "@/components/site/visuals";
import { en } from "@/content/en";
import { projectSlugs } from "@/content/site";
import type { ProjectSlug } from "@/content/site";
import { useSite } from "@/lib/site-context";

function isProjectSlug(value: string): value is ProjectSlug {
  return (projectSlugs as readonly string[]).includes(value);
}

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    if (!isProjectSlug(params.slug)) throw notFound();
    const project = en.projects.items.find((item) => item.slug === params.slug);
    return { name: project?.name ?? "Project" };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Case study — Mohamed Roshdy" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${loaderData.name} — Case study | Mohamed Roshdy`;
    const description = `Case study for ${loaderData.name}: overview, role, architecture, technical decisions and implementation details.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CaseStudyPage,
  notFoundComponent: CaseStudyNotFound,
  errorComponent: CaseStudyError,
});

function CaseStudyNotFound() {
  const { t } = useSite();
  return (
    <div className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <h1 className="text-4xl font-semibold">{t.ui.notFoundTitle}</h1>
      <p className="mt-4 text-muted-foreground">{t.ui.notFoundBody}</p>
      <Link to="/projects" className="mt-8 inline-flex items-center gap-2 text-sm text-primary">
        <ArrowLeft className="size-4 rtl:-scale-x-100" />
        {t.ui.backToProjects}
      </Link>
    </div>
  );
}

function CaseStudyError({ error }: ErrorComponentProps) {
  const { t } = useSite();
  console.error(error);
  return (
    <div className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <h1 className="text-4xl font-semibold">{t.ui.notFoundTitle}</h1>
      <Link to="/projects" className="mt-8 inline-flex items-center gap-2 text-sm text-primary">
        <ArrowLeft className="size-4 rtl:-scale-x-100" />
        {t.ui.backToProjects}
      </Link>
    </div>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal>
      <section className="grid gap-5 border-t border-border py-12 lg:grid-cols-12 lg:gap-8">
        <h2 className="label-mono pt-1.5 text-primary lg:col-span-3">{title}</h2>
        <div className="lg:col-span-9">{children}</div>
      </section>
    </Reveal>
  );
}

function CaseStudyPage() {
  const { slug } = Route.useParams();
  const { t } = useSite();
  const items = t.projects.items;
  const index = items.findIndex((item) => item.slug === slug);
  const project = items[index];
  const next = items[(index + 1) % items.length];
  if (!project || !next) return <CaseStudyNotFound />;
  const c = t.caseStudy;

  return (
    <article className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4 rtl:-scale-x-100" />
        {t.ui.backToProjects}
      </Link>

      <header className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="label-mono flex flex-wrap items-center gap-3 text-primary">
            {c.label} / {String(index + 1).padStart(2, "0")}
            <PlaceholderTag>{t.ui.placeholder}</PlaceholderTag>
          </p>
          <h1 className="mt-4 text-4xl font-semibold text-balance sm:text-5xl lg:text-6xl">
            {project.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 lg:col-span-4 lg:justify-end">
          <ExternalAction href={project.demoUrl} label={t.ui.liveDemo} icon="demo" />
          <ExternalAction href={project.repoUrl} label={t.ui.repository} icon="repo" />
        </div>
      </header>

      <div className="mt-12 overflow-hidden rounded-lg border border-border shadow-panel">
        <ProjectPreview variant={index} label={`${t.ui.preview}: ${project.name}`} />
      </div>

      <dl className="mt-10 grid gap-8 sm:grid-cols-2">
        <div>
          <dt className="label-mono text-muted-foreground">{t.ui.role}</dt>
          <dd className="mt-2 leading-relaxed">{project.role}</dd>
        </div>
        <div>
          <dt className="label-mono text-muted-foreground">{t.ui.stack}</dt>
          <dd className="mt-2.5">
            <TechList items={project.tech} />
          </dd>
        </div>
      </dl>

      <div className="mt-12">
        <Block title={c.overview}>
          <p className="max-w-3xl text-lg leading-relaxed">{project.overview}</p>
        </Block>

        <Block title={t.ui.features}>
          <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">
            {project.features.map((feature, i) => (
              <li key={feature} className="bg-card p-6">
                <span className="label-mono text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 leading-relaxed">{feature}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block title={c.screenshots}>
          <ul className="grid gap-5 sm:grid-cols-2">
            {[1, 2].map((n) => (
              <li key={n}>
                <figure>
                  <div className="overflow-hidden rounded-lg border border-border">
                    <ProjectPreview
                      variant={index + n}
                      label={`${c.screenshot} ${n}: ${project.name}`}
                    />
                  </div>
                  <figcaption className="label-mono mt-3 text-muted-foreground">
                    {c.screenshot} {String(n).padStart(2, "0")}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Block>

        <Block title={c.architecture}>
          <p className="text-muted-foreground">{c.architectureNote}</p>
          <ol className="bg-blueprint mt-6 flex flex-col items-stretch gap-3 rounded-lg border border-border p-6 sm:flex-row sm:items-center sm:p-10">
            {project.architecture.map((node, i) => (
              <li key={node} className="flex flex-1 flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <span className="flex-1 rounded-md border border-border-strong bg-card px-5 py-4 text-center text-sm font-medium">
                  <span className="label-mono me-2 text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {node}
                </span>
                {i < project.architecture.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 shrink-0 rotate-90 self-center text-muted-foreground sm:rotate-0 sm:rtl:-scale-x-100"
                  />
                )}
              </li>
            ))}
          </ol>
        </Block>

        <Block title={c.decisions}>
          <div className="space-y-8">
            {project.decisions.map((decision) => (
              <div key={decision.title}>
                <h3 className="text-xl font-semibold">{decision.title}</h3>
                <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                  {decision.body}
                </p>
              </div>
            ))}
          </div>
        </Block>

        <Block title={c.challenges}>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-surface p-6">
              <h3 className="label-mono text-muted-foreground">{t.ui.challenge}</h3>
              <p className="mt-3 leading-relaxed">{project.challenge}</p>
            </div>
            <div className="rounded-lg border border-primary/40 bg-primary/5 p-6">
              <h3 className="label-mono text-primary">{t.ui.solution}</h3>
              <p className="mt-3 leading-relaxed">{project.solution}</p>
            </div>
          </div>
        </Block>

        <Block title={c.implementation}>
          <p className="max-w-3xl leading-relaxed">{project.implementation}</p>
        </Block>
      </div>

      <Link
        to="/projects/$slug"
        params={{ slug: next.slug }}
        className="group mt-4 flex items-center justify-between gap-6 border-y border-border py-10 transition-colors duration-300 hover:border-primary"
      >
        <span>
          <span className="label-mono block text-muted-foreground">{t.ui.nextProject}</span>
          <span className="mt-2 block font-display text-3xl font-semibold transition-colors duration-300 group-hover:text-primary sm:text-4xl">
            {next.name}
          </span>
        </span>
        <ArrowRight className="size-6 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
      </Link>
    </article>
  );
}
