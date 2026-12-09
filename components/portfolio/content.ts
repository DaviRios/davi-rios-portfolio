import type { DiagramKind, ProjectId, ShowcaseId } from "./i18n/types";

export type ProjectVisual = DiagramKind | "orvian" | "danielle";

/** Dados estruturais de cada projeto. Os textos ficam nos dicionários de i18n/. */
export type Project = {
  id: ProjectId;
  index: string;
  stack: readonly string[];
  visual: ProjectVisual;
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
};

export const projects: readonly Project[] = [
  {
    id: "orvian",
    index: "01",
    stack: ["React", "Fastify", "TypeScript", "PostgreSQL", "Prisma", "Nx", "Docker"],
    visual: "orvian",
    image: "/projects/orvian-dashboard.png",
    liveUrl: "https://orvian-demo.onrender.com/",
    repoUrl: "https://github.com/DaviRios/Orvian",
  },
  {
    id: "kraft",
    index: "02",
    stack: ["React", "Fastify", "Prisma", "PostgreSQL", "TanStack Query", "Docker"],
    visual: "data",
    repoUrl: "https://github.com/DaviRios/KraftWorks-Challenge",
  },
  {
    id: "danielle",
    index: "03",
    stack: ["Astro", "React", "TypeScript", "Tailwind CSS", "Zod", "Vercel"],
    visual: "danielle",
    image: "/projects/danielle-site.jpg",
    liveUrl: "https://doutora-onco-hemato.vercel.app/",
    repoUrl: "https://github.com/DaviRios/DrDanielleHematoOnco",
  },
  {
    id: "notifications",
    index: "04",
    stack: ["Node.js", "AWS", "ECS", "Jenkins", "Terraform"],
    visual: "events",
  },
  {
    id: "corporate",
    index: "05",
    stack: ["React", "TypeScript", "NX Monorepo", "Arquitetura modular"],
    visual: "modules",
  },
  {
    id: "terraform-vm",
    index: "06",
    stack: ["Terraform", "AWS", "EC2", "VPC", "IaC"],
    visual: "cloud",
  },
];

/**
 * Carrossel de projetos: imagem e link de cada slide. Títulos e textos
 * alternativos ficam em i18n/ (showcase.items). Para incluir um projeto,
 * adicione o id em ShowcaseId, a imagem em public/projects/ e os textos nos três idiomas.
 */
export const showcase: readonly { id: ShowcaseId; image: string; url: string }[] = [
  { id: "danielle", image: "/projects/danielle-site.jpg", url: "https://doutora-onco-hemato.vercel.app/" },
  { id: "sois-garden", image: "/projects/sois-garden.jpg", url: "https://sois-garden.vercel.app/" },
  { id: "orvian", image: "/projects/orvian-dashboard.png", url: "https://orvian-demo.onrender.com/" },
];

/** Marcas e períodos da experiência; textos traduzidos em i18n/. */
export const experience = [
  { mark: "IL", wordmark: "ilegra", period: "2025 — 2026", company: "Ilegra" },
  { mark: "JD", wordmark: "ilegra × John Deere", period: "2025", company: "Ilegra · John Deere" },
  { mark: "FT", wordmark: "FITec", period: "2022 — 2025", company: "FITec" },
] as const;

/** Tecnologias de cada camada da stack (nomes próprios, sem tradução). */
export const skills = [
  { items: ["React", "Astro", "TypeScript", "Tailwind CSS", "Vite"] },
  { items: ["Node.js", "Fastify", "NestJS", "Java", "Spring Boot", "REST"] },
  { items: ["PostgreSQL", "Prisma", "MySQL", "MongoDB", "Zod", "OpenAPI"] },
  { items: ["AWS", "ECS", "Docker", "Terraform", "Jenkins", "CI/CD"] },
] as const;
