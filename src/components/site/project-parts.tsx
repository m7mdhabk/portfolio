import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import type { Project } from "@/content/types";
import { useSite } from "@/lib/site-context";
import { clsx as cn } from "clsx";

import { GithubIcon } from "./icons";
import { PlaceholderTag, ProjectPreview } from "./visuals";

const actionBase =
  "inline-flex h-10 items-center gap-2 rounded-md border px-4 text-sm font-medium transition-colors duration-200";

export function ExternalAction({
  href,
  label,
  icon,
}: {
  href: string | null;
  label: string;
  icon: "demo" | "repo";
}) {
  const { t } = useSite();
  const glyph =
    icon === "repo" ? (
      <GithubIcon className="size-4" />
    ) : (
      <ArrowUpRight className="size-4 rtl:-scale-x-100" />
    );
  if (!href) {
    return (
      <span
        aria-disabled="true"
        title={t.ui.notAdded}
        className={cn(
          actionBase,
          "cursor-not-allowed border-dashed border-border-strong text-muted-foreground",
        )}
      >
        {glyph}
        {label}
        <span className="sr-only">({t.ui.notAdded})</span>
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        actionBase,
        "border-border-strong text-foreground hover:border-primary hover:text-primary",
      )}
    >
      {glyph}
      {label}
    </a>
  );
}

export function TechList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item, i) => (
        <li
          key={`${item}-${i}`}
          className="label-mono rounded-sm border border-border bg-muted px-2 py-1 text-muted-foreground"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Large project panel: preview on one side, details on the other, alternating. */
export function ProjectPanel({ project, index }: { project: Project; index: number }) {
  const { t } = useSite();
  const flipped = index % 2 === 1;
  return (
    <article className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <Link
        to="/projects/$slug"
        params={{ slug: project.slug }}
        aria-label={`${t.ui.caseStudy}: ${project.name}`}
        className={cn(
          "relative block overflow-hidden rounded-lg border border-border bg-surface shadow-panel transition-colors duration-300 hover:border-primary/60 lg:col-span-7",
          flipped && "lg:order-last",
        )}
      >
        <ProjectPreview
          variant={index}
          label={`${t.ui.preview}: ${project.name}`}
          className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <span className="absolute start-4 top-4">
          <PlaceholderTag>{t.ui.placeholder}</PlaceholderTag>
        </span>
        <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between border-t border-border bg-background/90 px-5 py-3 text-sm backdrop-blur-sm transition-transform duration-300 group-hover:translate-y-0 group-focus-within:translate-y-0">
          {t.ui.caseStudy}
          <ArrowUpRight className="size-4 text-primary rtl:-scale-x-100" />
        </span>
      </Link>

      <div className="lg:col-span-5">
        <p className="label-mono text-primary">{String(index + 1).padStart(2, "0")}</p>
        <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">{project.name}</h3>
        <p className="mt-4 leading-relaxed text-muted-foreground">{project.summary}</p>

        <dl className="mt-6 space-y-5 border-t border-border pt-6 text-sm">
          <div>
            <dt className="label-mono text-muted-foreground">{t.ui.role}</dt>
            <dd className="mt-1.5 leading-relaxed">{project.role}</dd>
          </div>
          <div>
            <dt className="label-mono text-muted-foreground">{t.ui.features}</dt>
            <dd className="mt-1.5">
              <ul className="space-y-1.5">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-2.5 leading-relaxed">
                    <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          <div>
            <dt className="label-mono text-muted-foreground">{t.ui.stack}</dt>
            <dd className="mt-2">
              <TechList items={project.tech} />
            </dd>
          </div>
        </dl>

        <div className="mt-7 flex flex-wrap gap-2.5">
          <Link
            to="/projects/$slug"
            params={{ slug: project.slug }}
            className={cn(
              actionBase,
              "border-primary bg-primary text-primary-foreground hover:bg-primary/90",
            )}
          >
            {t.ui.caseStudy}
          </Link>
          <ExternalAction href={project.demoUrl} label={t.ui.liveDemo} icon="demo" />
          <ExternalAction href={project.repoUrl} label={t.ui.repository} icon="repo" />
        </div>
      </div>
    </article>
  );
}
