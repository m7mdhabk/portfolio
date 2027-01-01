import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Download, Mail } from "lucide-react";
import { useState } from "react";
import type { ServiceId } from "@/content/service-ids";
import type { ReactNode, Ref } from "react";

import { site, workKinds } from "@/content/site";
import type { SectionId } from "@/content/site";
import { useSite } from "@/lib/site-context";
import { clsx as cn } from "clsx";

import { ContactForm } from "./contact-form";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./icons";
import { ProjectPanel } from "./project-parts";
import { SocialLinks } from "./social";
import { PlaceholderTag, Reveal, ShieldVisual } from "./visuals";

function Section({
  id,
  index,
  title,
  intro,
  children,
  tinted,
}: {
  id: SectionId;
  index: number;
  title: string;
  intro?: string;
  children: ReactNode;
  tinted?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("border-t border-border", tinted && "bg-surface")}
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="label-mono text-primary">{String(index).padStart(2, "0")}</span>
            <span aria-hidden="true" className="h-px w-10 bg-border-strong" />
          </div>
          <h2
            id={`${id}-title`}
            className="mt-5 max-w-3xl text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl"
          >
            {title}
          </h2>
          {intro && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
          )}
        </Reveal>
        <div className="mt-12 lg:mt-16">{children}</div>
      </div>
    </section>
  );
}

export function Hero() {
  const { t, locale } = useSite();
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-blueprint absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-14 pb-20 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pt-20 lg:pb-28">
        <div className="lg:col-span-7">
          <p className="rise label-mono flex items-center gap-3 text-primary">
            <span aria-hidden="true" className="h-px w-8 bg-primary" />
            {t.hero.greeting}
          </p>
          <h1
            className="rise mt-6 text-4xl leading-[1.08] font-semibold text-balance sm:text-5xl lg:text-6xl"
            style={{ animationDelay: "80ms" }}
          >
            {t.hero.headline}{" "}
            <span className="text-primary">{t.hero.headlineAccent}</span>
          </h1>
          <p
            className="rise mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
            style={{ animationDelay: "160ms" }}
          >
            {t.hero.intro}
          </p>
          {t.contact.availability && (
            <Link to={locale === "ar" ? "/ar" : "/"} hash="contact"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-2 text-sm font-medium hover:border-primary">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-emerald-500" />
              {t.contact.availability}
            </Link>
          )}
          <div
            className="rise mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "240ms" }}
          >
            <Link
              to={locale === 'ar' ? '/ar' : '/'}
              hash="projects"
              className="inline-flex h-12 items-center gap-2 rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors duration-200 hover:bg-primary/90"
            >
              {t.hero.ctaWork}
              <ArrowDown className="size-4" />
            </Link>
            {site.cvUrl ? (
              <a
                href={site.cvUrl}
                download
                className="inline-flex h-12 items-center gap-2 rounded-md border border-border-strong px-6 text-sm font-semibold transition-colors duration-200 hover:border-primary hover:text-primary"
              >
                <Download className="size-4" />
                {t.hero.ctaCv}
              </a>
            ) : (
              <span
                aria-disabled="true"
                title={t.ui.notAdded}
                className="inline-flex h-12 cursor-not-allowed items-center gap-2 rounded-md border border-dashed border-border-strong px-6 text-sm font-semibold text-muted-foreground"
              >
                <Download className="size-4" />
                {t.hero.ctaCv}
                <PlaceholderTag>{t.ui.soon}</PlaceholderTag>
              </span>
            )}
          </div>
          <div className="rise mt-8" style={{ animationDelay: "320ms" }}>
            <SocialLinks />
          </div>
        </div>
        <div className="rise mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none" style={{ animationDelay: "200ms" }}>
          <ShieldVisual label={t.hero.visualLabel} />
        </div>
      </div>
      <div className="relative border-t border-border">
        <dl className="mx-auto grid max-w-6xl divide-y divide-border px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 rtl:sm:divide-x-reverse">
          {t.hero.facts.map((fact) => (
            <div key={fact.label} className="py-5 sm:px-6 sm:first:ps-0 sm:last:pe-0">
              <dt className="label-mono text-muted-foreground">{fact.label}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function About() {
  const { t } = useSite();
  return (
    <Section id="about" index={1} title={t.about.title}>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <blockquote className="border-s-2 border-primary ps-6 font-display text-2xl leading-snug font-medium text-balance sm:text-3xl lg:sticky lg:top-28">
            {t.about.quote}
          </blockquote>
        </Reveal>
        <div className="lg:col-span-7">
          {t.about.blocks.map((block, i) => (
            <Reveal key={block.heading}>
              <div className="grid gap-2 border-t border-border py-7 sm:grid-cols-[11rem_1fr] sm:gap-8">
                <h3 className="label-mono pt-1 text-muted-foreground">
                  <span className="text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <span className="ms-3">{block.heading}</span>
                </h3>
                <p className="leading-relaxed text-foreground/90">{block.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Skills() {
  const { t } = useSite();
  return (
    <Section id="skills" index={2} title={t.skills.title} intro={t.skills.intro} tinted>
      <div className="grid overflow-hidden rounded-lg border border-border bg-border gap-px md:grid-cols-2">
        {t.skills.groups.map((group, i) => (
          <Reveal key={group.name} className="bg-card">
            <div className="group h-full p-7 transition-colors duration-300 hover:bg-accent/40 sm:p-9">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-semibold">{group.name}</h3>
                <span className="label-mono shrink-0 text-muted-foreground">
                  {String.fromCharCode(65 + i)} / {String(group.items.length).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-muted-foreground">{group.note}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-background px-3 py-1.5 text-sm transition-colors duration-200 hover:border-primary hover:text-primary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function FeaturedProjects() {
  const { t } = useSite();
  return (
    <Section id="projects" index={3} title={t.projects.title} intro={t.projects.intro}>
      <p className="mb-12 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <PlaceholderTag>{t.ui.placeholder}</PlaceholderTag>
        {t.ui.placeholderNote}
      </p>
      <div className="space-y-20 lg:space-y-28">
        {t.projects.items.map((project, i) => (
          <Reveal key={project.slug}>
            <ProjectPanel project={project} index={i} />
          </Reveal>
        ))}
      </div>
      <div className="mt-16 border-t border-border pt-8">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary"
        >
          <span className="link-underline">{t.ui.allProjects}</span>
          <ArrowUpRight className="size-4 rtl:-scale-x-100" />
        </Link>
      </div>
    </Section>
  );
}

export function Experience() {
  const { t } = useSite();
  return (
    <Section id="experience" index={4} title={t.experience.title} intro={t.experience.intro} tinted>
      <div className="mb-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
        <span className="flex items-center gap-2.5">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-primary" />
          {t.experience.workGroup}
        </span>
        <span className="flex items-center gap-2.5">
          <span aria-hidden="true" className="size-2.5 rounded-full border border-muted-foreground" />
          {t.experience.learningGroup}
        </span>
        <PlaceholderTag>{t.ui.placeholder}</PlaceholderTag>
      </div>
      <ol className="relative border-s border-border-strong">
        {t.experience.items.map((item) => {
          const work = workKinds.includes(item.kind);
          return (
            <li key={`${item.kind}-${item.title}`} className="relative ps-8 pb-10 last:pb-0 sm:ps-10">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute start-0 top-1.5 size-2.5 -translate-x-1/2 rounded-full ring-4 ring-surface rtl:translate-x-1/2",
                  work ? "bg-primary" : "border border-muted-foreground bg-surface",
                )}
              />
              <Reveal>
                <div className="grid gap-3 sm:grid-cols-[10rem_1fr] sm:gap-8">
                  <div>
                    <span
                      className={cn(
                        "label-mono inline-block rounded-sm border px-2 py-1",
                        work
                          ? "border-primary/50 bg-primary/10 text-primary"
                          : "border-border-strong text-muted-foreground",
                      )}
                    >
                      {t.experience.kinds[item.kind]}
                    </span>
                    <p className="label-mono mt-3 text-muted-foreground">{item.period}</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">{item.org}</p>
                    <p className="mt-3 max-w-2xl leading-relaxed text-foreground/90">{item.body}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

export function Services({ onRequest }: { onRequest: (id: ServiceId) => void }) {
  const { t } = useSite();
  return (
    <Section id="services" index={5} title={t.services.title} intro={t.services.intro}>
      <ul className="grid gap-5 md:grid-cols-2">
        {t.services.items.map((service, i) => (
          <li key={service.id} className="group flex flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-primary/70 focus-within:border-primary sm:p-7">
            <div className="flex items-baseline gap-4">
              <span aria-hidden="true" className="label-mono text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl font-semibold tracking-tight">{service.title}</h3>
            </div>
            <p className="mt-3 leading-relaxed text-muted-foreground">{service.body}</p>
            <p className="mt-5 text-sm leading-relaxed">
              <strong className="me-2 font-medium text-primary">{t.services.valueLabel}</strong>
              {service.value}
            </p>
            <div className="mt-auto pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <bdi dir="ltr" className="text-xs text-muted-foreground">{service.tech}</bdi>
                <button type="button" onClick={() => onRequest(service.id)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary/10 px-4 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary">
                  {t.services.request}<span className="sr-only"> — {service.title}</span>
                  <ArrowDown aria-hidden="true" className="size-4" />
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Approach() {
  const { t } = useSite();
  const [active, setActive] = useState(0);
  const steps = t.approach.steps;
  const step = steps[active] ?? steps[0];
  return (
    <Section id="approach" index={6} title={t.approach.title} intro={t.approach.intro} tinted>
      <Reveal>
        <div role="tablist" aria-label={t.approach.title} className="grid grid-cols-3 gap-y-6 lg:grid-cols-6">
          {steps.map((item, i) => {
            const selected = i === active;
            const done = i <= active;
            return (
              <button
                key={item.title}
                type="button"
                role="tab"
                id={`step-tab-${i}`}
                aria-selected={selected}
                aria-controls="step-panel"
                onClick={() => setActive(i)}
                className="group relative pe-3 pt-7 text-start"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 top-[9px] h-px transition-colors duration-300",
                    done ? "bg-primary" : "bg-border-strong",
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute start-0 top-0 grid size-[19px] place-items-center rounded-full border bg-surface transition-colors duration-300",
                    done ? "border-primary" : "border-border-strong group-hover:border-primary",
                  )}
                >
                  <span
                    className={cn(
                      "size-[7px] rounded-full transition-colors duration-300",
                      selected ? "bg-primary" : "bg-transparent",
                    )}
                  />
                </span>
                <span
                  className={cn(
                    "label-mono block transition-colors",
                    selected ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "mt-1.5 block text-sm leading-snug font-medium transition-colors",
                    selected ? "text-foreground" : "text-muted-foreground group-hover:text-foreground",
                  )}
                >
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>
        {step && (
          <div
            role="tabpanel"
            id="step-panel"
            aria-labelledby={`step-tab-${active}`}
            className="mt-10 grid gap-8 rounded-lg border border-border bg-card p-7 shadow-panel sm:p-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-8">
              <p className="label-mono text-primary">
                {t.approach.stepLabel} {String(active + 1).padStart(2, "0")} /{" "}
                {String(steps.length).padStart(2, "0")}
              </p>
              <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">{step.title}</h3>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </div>
            <div className="border-t border-border pt-6 lg:col-span-4 lg:border-s lg:border-t-0 lg:ps-8 lg:pt-0">
              <p className="label-mono text-muted-foreground">{t.approach.outcomeLabel}</p>
              <p className="mt-2 leading-relaxed">{step.outcome}</p>
            </div>
          </div>
        )}
      </Reveal>
    </Section>
  );
}

function Channel({
  name,
  value,
  href,
  icon,
}: {
  name: string;
  value: string | null;
  href: string | null;
  icon: ReactNode;
}) {
  const { t } = useSite();
  const inner = (
    <>
      <span className="grid size-10 shrink-0 place-items-center rounded-md border border-border text-muted-foreground transition-colors duration-200 group-hover:border-primary group-hover:text-primary">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="label-mono block text-muted-foreground">{name}</span>
        <span className="mt-0.5 block truncate text-sm" dir={value ? "ltr" : undefined}>
          {value ?? t.ui.notAdded}
        </span>
      </span>
    </>
  );
  const cls = "group flex items-center gap-4 border-t border-border py-4 text-start";
  return href ? (
    <a
      href={href}
      className={cls}
      {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {inner}
    </a>
  ) : (
    <div className={cn(cls, "text-muted-foreground")}>{inner}</div>
  );
}

function CopyEmail() {
  const { t } = useSite();
  const [state, setState] = useState<"copy" | "copied" | "copyError">("copy");
  return (
    <button type="button" className="rounded-md px-2 py-2 text-sm font-medium text-primary hover:underline"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(site.email);
          setState("copied");
        } catch {
          setState("copyError");
        }
      }} onBlur={() => setState("copy")}>
      <span aria-live="polite">{t.contact[state]}</span>
    </button>
  );
}

export function Contact({ requestRef }: { requestRef: Ref<(id: ServiceId) => void> }) {
  const { t } = useSite();
  return (
    <Section id="contact" index={7} title={t.contact.title} intro={t.contact.intro}>
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <ContactForm requestRef={requestRef} />
        </Reveal>
        <Reveal className="lg:col-span-5">
          <div className="rounded-lg border border-border bg-surface p-6">
            <p className="label-mono text-muted-foreground">{t.contact.availabilityLabel}</p>
            <p className="mt-2 flex flex-wrap items-center gap-2.5 text-sm">
              {t.contact.availability ? (
                <>
                  <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
                  {t.contact.availability}
                </>
              ) : (
                <>
                  <PlaceholderTag>{t.ui.placeholder}</PlaceholderTag>
                  <span className="text-muted-foreground">{t.ui.notAdded}</span>
                </>
              )}
            </p>
          </div>
          <h3 className="label-mono mt-8 mb-3 text-muted-foreground">{t.contact.channels}</h3>
          <div className="border-b border-border">
            <Channel
              name={t.contact.email}
              value={site.email}
              href={`mailto:${site.email}`}
              icon={<Mail className="size-4" />}
            />
            <CopyEmail />
            <Channel
              name="LinkedIn"
              value={site.linkedin}
              href={site.linkedin}
              icon={<LinkedinIcon className="size-4" />}
            />
            <Channel
              name="GitHub"
              value={site.github}
              href={site.github}
              icon={<GithubIcon className="size-4" />}
            />
            <Channel
              name="WhatsApp"
              value={site.whatsapp}
              href={site.whatsapp ? `https://wa.me/${site.whatsapp.replace(/\D/g, "")}` : null}
              icon={<WhatsappIcon className="size-4" />}
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
