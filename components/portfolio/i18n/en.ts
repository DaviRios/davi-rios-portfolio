import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Davi Rios — Full Stack Software Engineer",
    description:
      "Davi Rios's portfolio: full stack products, APIs, React, Node.js, Java, PostgreSQL, AWS and infrastructure as code.",
    ogDescription: "Digital products from the interface to the infrastructure.",
  },
  header: {
    home: "Davi Rios — home",
    navLabel: "Main navigation",
    languageLabel: "Language",
    nav: { projects: "Projects", experience: "Experience", stack: "Stack", about: "About", contact: "Contact" },
  },
  hero: {
    eyebrow: "Full stack · Product · Cloud",
    titleStart: "Interface to",
    titleEnd: "infrastructure.",
    lead: "I build digital products end to end: React and Astro experiences, Node.js and Java APIs, relational data and delivery with AWS, Docker and Terraform.",
    primaryCta: "Explore systems",
    secondaryCta: "Talk about a project",
    medallion: "Davi Rios's D monogram",
    facts: [
      ["5 years", "building software"],
      ["87%", "less time in an internal flow"],
      ["6", "selected systems"],
    ],
    indicator: "Indicator",
    marquee: "Core technologies",
  },
  projects: {
    eyebrow: "Selected systems",
    title: "Projects seen from the inside.",
    intro:
      "Pick a system to see the problem, the architecture and the delivery. Public cases link to the product and the code; professional ones keep confidential context private.",
    tablist: "Selected projects",
    problem: "Problem",
    decision: "Engineering decision",
    technologiesOf: "Technologies of",
    viewProject: "View project",
    viewCode: "Code on GitHub",
    confidential: "Professional case · details kept private",
    nodes: {
      data: ["OpenStates", "Fastify API", "PostgreSQL", "React query"],
      events: ["Event", "Node service", "AWS ECS", "Delivery"],
      modules: ["Domain A", "Domain B", "Contracts", "Shared UI"],
      cloud: ["VPC", "Security group", "EC2", "Outputs"],
    },
    items: {
      orvian: {
        title: "Orvian",
        category: "Personal product · Full stack CMS",
        summary:
          "A complete editorial system: React dashboard, modular API, relational persistence and media ready for S3-compatible storage.",
        challenge:
          "Organize many content domains without turning the backend into a coupled block or weakening the editorial flow.",
        solution:
          "Nx monorepo with shared Zod contracts, a Fastify API, a React frontend and PostgreSQL through Prisma. Authentication uses short-lived access tokens and rotating refresh tokens.",
        proof: "ADMIN/EDITOR RBAC · soft delete · OpenAPI · Docker · local/S3 adapters",
        imageAlt: "Sign-in screen of the Orvian editorial dashboard",
      },
      kraft: {
        title: "Kraft / OpenStates",
        category: "Technical case · Full stack data sync",
        summary:
          "An application that syncs political data from OpenStates, keeps a relational cache and offers lookup by state and party in a React interface.",
        challenge:
          "Consume a paginated, quota-limited API without passing its latency and instability on to every user interaction.",
        solution:
          "Fastify drives the sync, Prisma upserts into PostgreSQL and the frontend only reads the cache. New syncs respect a seven-day validity window and concurrency.",
        proof: "51 jurisdictions · 7-day cache · idempotent upsert · OpenAPI contract",
      },
      danielle: {
        title: "Dr. Danielle Godoy",
        category: "Digital product · Institutional website",
        summary:
          "An editorial experience for veterinary oncology and hematology, built to communicate delicate topics with clarity, care and performance.",
        challenge:
          "Turn veterinary medical content into an accessible, fast journey that is easy to maintain without shipping unnecessary JavaScript.",
        solution:
          "Astro generates static pages; React only appears in the interactive testimonials. Centralized data is validated with Zod and the pipeline deploys to Vercel.",
        proof: "Astro SSG · React island · responsive images · Vitest/Biome · CI/CD",
        imageAlt: "Home page of Dr. Danielle Godoy's website",
      },
      notifications: {
        title: "Notification service",
        category: "Professional project · Backend & cloud",
        summary:
          "A Node.js service built to run on AWS with containerized delivery, versioned infrastructure and a continuous pipeline.",
        challenge: "Centralize notifications and make operations repeatable across environments, from code to provisioning.",
        solution:
          "Domain, delivery and infrastructure responsibilities kept apart, running on ECS with resources described in Terraform.",
        proof: "Node.js · ECS · Jenkins · Terraform · reproducible infrastructure",
      },
      corporate: {
        title: "Enterprise applications",
        category: "Professional project · Modular architecture",
        summary:
          "Long-lived React interfaces, organized by domain to keep evolution, testing and collaboration predictable.",
        challenge: "Scale business flows without turning the product into a monolithic frontend that is hard to evolve.",
        solution: "Domain-driven modules, shared contracts and clear boundaries between features and common components.",
        proof: "React · TypeScript · NX · domain-based organization",
        stack: ["React", "TypeScript", "NX Monorepo", "Modular architecture"],
      },
      "terraform-vm": {
        title: "Full VM on AWS",
        category: "Infrastructure as code",
        summary: "Reproducible provisioning of a virtual machine and its network and security foundation using Terraform.",
        challenge: "Replace manual setup with auditable, parameterized infrastructure that can be replicated across environments.",
        solution: "Declarative resources for network, access rules, instance and outputs, composed for reuse.",
        proof: "VPC · security groups · EC2 · variables · outputs",
      },
    },
  },
  showcase: {
    eyebrow: "Gallery",
    title: "More projects online.",
    label: "Project carousel",
    previous: "Previous project",
    next: "Next project",
    opensNewTab: "(opens in a new tab)",
    items: {
      danielle: { title: "Dr. Danielle Godoy", category: "Institutional website", alt: "Home page of Dr. Danielle Godoy's website" },
      "sois-garden": { title: "Soi's Garden", category: "Real estate landing page", alt: "Soi's Garden home page showing the building facade" },
      orvian: { title: "Orvian", category: "Full stack CMS", alt: "Sign-in screen of the Orvian editorial dashboard" },
    },
  },
  experience: {
    eyebrow: "Experience in production",
    aside: "Five years across hardware, services, product and cloud.",
    title: "Where engineering met real context.",
    impact: "less time in an internal flow: from roughly 15 down to 2 seconds.",
    impactLabel: "measurable impact",
    roles: [
      {
        system: "CMS & internal systems",
        context: "Internal products",
        summary: "Building enterprise systems, including a CMS created from scratch and automations for internal teams.",
        details: [
          "Cut time logging from roughly 15 to 2 seconds",
          "Fixes, new features and redesigns for different departments",
          "Java/Spring Boot backend, documentation and architecture decisions",
        ],
        technologies: ["Java", "Spring Boot", "React", "TypeScript"],
      },
      {
        system: "Payments & integrations",
        context: "See & Spray product",
        summary:
          "Backend services in Node.js, TypeScript and NestJS for the financial features of a connected agribusiness product.",
        details: [
          "Messaging, service integrations and REST API evolution",
          "AWS, Docker, Terraform and Jenkins across the delivery cycle",
          "Production fixes and cross-functional technical collaboration",
        ],
        technologies: ["Node.js", "NestJS", "AWS", "Terraform", "Jenkins"],
      },
      {
        system: "Firmware & embedded",
        context: "Embedded systems",
        summary: "Firmware and microcontroller integrations for telecommunications, energy and industrial automation.",
        details: [
          "Device-to-device communication and hardware integration",
          "Optimization of performance, stability and resource usage",
          "Automated testing in cross-functional teams",
        ],
        technologies: ["C/C++", "Microcontrollers", "Testing", "Hardware"],
      },
    ],
  },
  skills: {
    eyebrow: "Instrument panel",
    aside: "Technologies are means. The value lies in how the layers connect.",
    title: "A stack that works as a system.",
    flow: "Full stack flow",
    groups: [
      { layer: "Experience", title: "Interfaces that explain the product" },
      { layer: "Services", title: "APIs that carry the business rules" },
      { layer: "Data", title: "Predictable contracts and persistence" },
      { layer: "Operations", title: "Reproducible delivery to production" },
    ],
  },
  profile: {
    imageAlt: "Black and gold Davi Rios brand card with the D monogram",
    caption: ["Personal identity", "Black · Gold"],
    badgeValue: "5 years",
    badgeLabel: "across hardware, backend and product",
    eyebrow: "About Davi",
    title: "Firmware rigor. Product vision.",
    lead: "My path started in embedded systems, where every cycle, byte and failure matters. Today I bring the same care to web experiences, APIs, data and cloud operations.",
    body: "I hold a degree in Systems Analysis and Development from FATEC and work between Campinas and Curitiba, Brazil, in Portuguese or English.",
    principles: [
      ["Clarity before abstraction", "Architecture should lower the cost of understanding and changing the system."],
      ["Product before technical vanity", "The right decision solves the problem with the least sustainable friction."],
      ["Production is part of the code", "Observability, security and delivery join the conversation from day one."],
    ],
  },
  contact: {
    eyebrow: "Next system",
    title: "Let's take your next idea off the diagram.",
    lead: "To talk about full stack products, APIs, interface modernization or infrastructure as code.",
    email: "Email",
    languages: "Portuguese & English",
    footer: "© 2026 Davi Rios · Full Stack Software Engineer",
    backToTop: "Back to top ↑",
  },
};
