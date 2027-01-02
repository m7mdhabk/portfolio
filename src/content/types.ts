import type { ServiceId } from "./service-ids";
import type { ProjectSlug, SectionId, TimelineKind } from "./site";

export interface Project {
  slug: ProjectSlug;
  cover: string;
  coverAlt: string;
  comparison: string;
  comparisonAlt: string;
  name: string;
  summary: string;
  tech: string[];
  role: string;
  features: string[];
  challenge: string;
  solution: string;
  demoUrl: string | null;
  repoUrl: string | null;
  overview: string;
  architecture: string[];
  decisions: { title: string; body: string }[];
  implementation: string;
}

export interface Content {
  name: string;
  title: string;
  nav: Record<SectionId, string>;
  ui: {
    placeholder: string;

    notAdded: string;
    soon: string;
    menu: string;
    close: string;
    switchLanguage: string;
    toLight: string;
    toDark: string;
    liveDemo: string;
    repository: string;
    caseStudy: string;
    allProjects: string;
    backHome: string;
    backToProjects: string;
    nextProject: string;
    role: string;
    stack: string;
    features: string;
    challenge: string;
    solution: string;
    links: string;
    preview: string;
    notFoundTitle: string;
    notFoundBody: string;
  };
  hero: {
    greeting: string;
    headline: string;
    headlineAccent: string;
    intro: string;
    ctaWork: string;
    ctaCv: string;
    facts: { label: string; value: string }[];
    visualLabel: string;
  };
  about: {
    title: string;
    quote: string;
    blocks: { heading: string; body: string }[];
  };
  skills: {
    title: string;
    intro: string;
    groups: { name: string; note: string; items: string[] }[];
  };
  projects: {
    title: string;
    intro: string;
    pageTitle: string;
    pageIntro: string;
    items: Project[];
  };
  caseStudy: {
    label: string;
    overview: string;
    screenshots: string;
    screenshot: string;
    architecture: string;
    architectureNote: string;
    decisions: string;
    challenges: string;
    implementation: string;
  };
  experience: {
    title: string;
    intro: string;
    workGroup: string;
    learningGroup: string;
    kinds: Record<TimelineKind, string>;
    items: { kind: TimelineKind; period: string; title: string; org: string; body: string }[];
  };
  services: {
    title: string;
    intro: string;
    valueLabel: string;
    request: string;
    field: string;
    other: string;
    items: { id: ServiceId; tech: string; title: string; body: string; value: string }[];
  };
  approach: {
    title: string;
    intro: string;
    stepLabel: string;
    outcomeLabel: string;
    steps: { title: string; body: string; outcome: string }[];
  };
  contact: {
    title: string;
    intro: string;
    availabilityLabel: string;
    availability: string | null;
    channels: string;
    email: string;
    hire: string;
    topic: string;
    general: string;
    freelance: string;
    role: string;
    internship: string;
    budget: string;
    budgetHint: string;
    privacy: string;
    limit: string;
    copy: string;
    copied: string;
    copyError: string;
    form: {
      name: string;
      email: string;
      message: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      messagePlaceholder: string;
      send: string;
      sending: string;
      success: string;
      failure: string;
      errors: { required: string; invalidEmail: string; tooLong: string };
    };
  };
  footer: {
    tagline: string;
    navTitle: string;
    socialTitle: string;
    rights: string;
  };
}
