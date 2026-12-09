export type ProjectId = "orvian" | "kraft" | "danielle" | "notifications" | "corporate" | "terraform-vm";
export type ShowcaseId = "danielle" | "sois-garden" | "orvian";
export type DiagramKind = "data" | "events" | "modules" | "cloud";

export type ProjectCopy = {
  title: string;
  category: string;
  summary: string;
  challenge: string;
  solution: string;
  proof: string;
  imageAlt?: string;
  /** Substitui a stack padrão quando algum item precisa de tradução. */
  stack?: readonly string[];
};

type Pair = readonly [string, string];

export type Dictionary = {
  meta: { title: string; description: string; ogDescription: string };
  header: {
    home: string;
    navLabel: string;
    languageLabel: string;
    nav: { projects: string; experience: string; stack: string; about: string; contact: string };
  };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleEnd: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    medallion: string;
    facts: readonly [Pair, Pair, Pair];
    indicator: string;
    marquee: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    intro: string;
    tablist: string;
    problem: string;
    decision: string;
    technologiesOf: string;
    viewProject: string;
    viewCode: string;
    confidential: string;
    nodes: Record<DiagramKind, readonly string[]>;
    items: Record<ProjectId, ProjectCopy>;
  };
  showcase: {
    eyebrow: string;
    title: string;
    label: string;
    previous: string;
    next: string;
    opensNewTab: string;
    items: Record<ShowcaseId, { title: string; category: string; alt: string }>;
  };
  experience: {
    eyebrow: string;
    aside: string;
    title: string;
    impact: string;
    impactLabel: string;
    roles: readonly {
      system: string;
      context: string;
      summary: string;
      details: readonly string[];
      technologies: readonly string[];
    }[];
  };
  skills: {
    eyebrow: string;
    aside: string;
    title: string;
    flow: string;
    groups: readonly { layer: string; title: string }[];
  };
  profile: {
    imageAlt: string;
    caption: Pair;
    badgeValue: string;
    badgeLabel: string;
    eyebrow: string;
    title: string;
    lead: string;
    body: string;
    principles: readonly Pair[];
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    email: string;
    languages: string;
    footer: string;
    backToTop: string;
  };
};
