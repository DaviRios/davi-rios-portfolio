import type { Dictionary } from "./types";

export const pt: Dictionary = {
  meta: {
    title: "Davi Rios — Full Stack Software Engineer",
    description:
      "Portfólio de Davi Rios: produtos full stack, APIs, React, Node.js, Java, PostgreSQL, AWS e infraestrutura como código.",
    ogDescription: "Produtos digitais da interface à infraestrutura.",
  },
  header: {
    home: "Davi Rios — início",
    navLabel: "Navegação principal",
    languageLabel: "Idioma",
    nav: { projects: "Projetos", experience: "Experiência", stack: "Stack", about: "Sobre", contact: "Contato" },
  },
  hero: {
    eyebrow: "Full stack · Produto · Cloud",
    titleStart: "Da interface à",
    titleEnd: "infraestrutura.",
    lead: "Construo produtos digitais ponta a ponta: experiências em React e Astro, APIs Node.js e Java, dados relacionais e entrega com AWS, Docker e Terraform.",
    primaryCta: "Explorar sistemas",
    secondaryCta: "Conversar sobre um projeto",
    medallion: "Monograma D de Davi Rios",
    facts: [
      ["5 anos", "construindo software"],
      ["87%", "menos tempo em fluxo interno"],
      ["6", "sistemas selecionados"],
    ],
    indicator: "Indicador",
    marquee: "Tecnologias principais",
  },
  projects: {
    eyebrow: "Sistemas selecionados",
    title: "Projetos vistos por dentro.",
    intro:
      "Escolha um sistema para ver problema, arquitetura e entrega. Os cases públicos abrem o produto e o código; os profissionais preservam o contexto confidencial.",
    tablist: "Projetos selecionados",
    problem: "Problema",
    decision: "Decisão de engenharia",
    technologiesOf: "Tecnologias de",
    viewProject: "Ver projeto",
    viewCode: "Código no GitHub",
    confidential: "Case profissional · detalhes preservados",
    nodes: {
      data: ["OpenStates", "Fastify API", "PostgreSQL", "React query"],
      events: ["Evento", "Node service", "AWS ECS", "Entrega"],
      modules: ["Domínio A", "Domínio B", "Contratos", "UI compartilhada"],
      cloud: ["VPC", "Security group", "EC2", "Outputs"],
    },
    items: {
      orvian: {
        title: "Orvian",
        category: "Produto autoral · Full stack CMS",
        summary:
          "Um sistema editorial completo: painel React, API modular, persistência relacional e mídia preparada para armazenamento compatível com S3.",
        challenge:
          "Organizar muitos domínios de conteúdo sem transformar o backend em um bloco acoplado ou fragilizar o fluxo editorial.",
        solution:
          "Monorepo Nx com contratos Zod compartilhados, API Fastify, frontend React e PostgreSQL via Prisma. Autenticação usa access token curto e refresh token rotativo.",
        proof: "RBAC ADMIN/EDITOR · soft delete · OpenAPI · Docker · adaptadores local/S3",
        imageAlt: "Tela de acesso do painel editorial Orvian",
      },
      kraft: {
        title: "Kraft / OpenStates",
        category: "Case técnico · Full stack data sync",
        summary:
          "Aplicação que sincroniza dados políticos da OpenStates, persiste um cache relacional e oferece consulta por estado e partido em uma interface React.",
        challenge:
          "Consumir uma API paginada e sujeita a cota sem transferir latência e instabilidade para toda interação do usuário.",
        solution:
          "Fastify controla a sincronização, Prisma faz upsert no PostgreSQL e o frontend consulta apenas o cache. Novas sincronizações respeitam validade de sete dias e concorrência.",
        proof: "51 jurisdições · cache de 7 dias · upsert idempotente · contrato OpenAPI",
      },
      danielle: {
        title: "Dra. Danielle Godoy",
        category: "Produto digital · Site institucional",
        summary:
          "Experiência editorial para oncologia e hematologia veterinária, construída para comunicar temas delicados com clareza, acolhimento e performance.",
        challenge:
          "Transformar conteúdo médico-veterinário em uma jornada acessível, rápida e simples de manter sem enviar JavaScript desnecessário.",
        solution:
          "Astro gera páginas estáticas; React aparece apenas na experiência interativa de feedbacks. Dados centralizados passam por validação Zod e o pipeline publica na Vercel.",
        proof: "Astro SSG · React island · imagens responsivas · Vitest/Biome · CI/CD",
        imageAlt: "Página inicial do site da Dra. Danielle Godoy",
      },
      notifications: {
        title: "Serviço de notificações",
        category: "Projeto profissional · Backend & cloud",
        summary:
          "Serviço Node.js preparado para operar na AWS com entrega conteinerizada, infraestrutura versionada e pipeline contínuo.",
        challenge: "Centralizar notificações e tornar a operação repetível entre ambientes, do código ao provisionamento.",
        solution:
          "Responsabilidades de domínio, entrega e infraestrutura separadas, com execução no ECS e recursos descritos em Terraform.",
        proof: "Node.js · ECS · Jenkins · Terraform · infraestrutura reproduzível",
      },
      corporate: {
        title: "Aplicações corporativas",
        category: "Projeto profissional · Arquitetura modular",
        summary:
          "Interfaces React de longa duração, organizadas por domínio para manter evolução, testes e colaboração previsíveis.",
        challenge: "Escalar fluxos de negócio sem transformar o produto em um frontend monolítico e difícil de evoluir.",
        solution: "Módulos guiados por domínio, contratos compartilhados e fronteiras claras entre funcionalidades e componentes comuns.",
        proof: "React · TypeScript · NX · organização por domínio",
      },
      "terraform-vm": {
        title: "VM completa na AWS",
        category: "Infraestrutura como código",
        summary: "Provisionamento reproduzível de uma máquina virtual e de sua base de rede e segurança usando Terraform.",
        challenge: "Substituir configuração manual por infraestrutura auditável, parametrizada e replicável entre ambientes.",
        solution: "Recursos declarativos para rede, regras de acesso, instância e outputs, com composição pronta para reuso.",
        proof: "VPC · security groups · EC2 · variáveis · outputs",
      },
    },
  },
  showcase: {
    eyebrow: "Galeria",
    title: "Mais projetos no ar.",
    label: "Carrossel de projetos",
    previous: "Projeto anterior",
    next: "Próximo projeto",
    opensNewTab: "(abre em nova aba)",
    items: {
      danielle: { title: "Dra. Danielle Godoy", category: "Site institucional", alt: "Página inicial do site da Dra. Danielle Godoy" },
      "sois-garden": { title: "Soi's Garden", category: "Landing page imobiliária", alt: "Página inicial do Soi's Garden, com a fachada do prédio" },
      orvian: { title: "Orvian", category: "Full stack CMS", alt: "Tela de acesso do painel editorial Orvian" },
    },
  },
  experience: {
    eyebrow: "Experiência em produção",
    aside: "Cinco anos atravessando hardware, serviços, produto e nuvem.",
    title: "Onde engenharia encontrou contexto real.",
    impact: "menos tempo em um fluxo interno: de aproximadamente 15 para 2 segundos.",
    impactLabel: "impacto mensurável",
    roles: [
      {
        system: "CMS & sistemas internos",
        context: "Produtos internos",
        summary: "Desenvolvimento de sistemas corporativos, incluindo um CMS criado do zero e automações para áreas internas.",
        details: [
          "Redução do lançamento de horas de aproximadamente 15 para 2 segundos",
          "Correções, novas funcionalidades e redesign para diferentes departamentos",
          "Backend Java/Spring Boot, documentação e decisões de arquitetura",
        ],
        technologies: ["Java", "Spring Boot", "React", "TypeScript"],
      },
      {
        system: "Pagamentos & integrações",
        context: "Produto See & Spray",
        summary:
          "Serviços backend em Node.js, TypeScript e NestJS para funcionalidades financeiras de um produto conectado ao agronegócio.",
        details: [
          "Mensageria, integrações entre serviços e evolução de APIs REST",
          "AWS, Docker, Terraform e Jenkins no ciclo de entrega",
          "Correções em produção e colaboração técnica multidisciplinar",
        ],
        technologies: ["Node.js", "NestJS", "AWS", "Terraform", "Jenkins"],
      },
      {
        system: "Firmware & embedded",
        context: "Sistemas embarcados",
        summary: "Firmware e integrações com microcontroladores para telecomunicações, energia e automação industrial.",
        details: [
          "Comunicação entre dispositivos e integração de hardware",
          "Otimização de desempenho, estabilidade e uso de recursos",
          "Testes automatizados em equipes multidisciplinares",
        ],
        technologies: ["C/C++", "Microcontroladores", "Testes", "Hardware"],
      },
    ],
  },
  skills: {
    eyebrow: "Painel de instrumentos",
    aside: "Tecnologias são meios. O valor está na conexão entre as camadas.",
    title: "Uma stack que trabalha como sistema.",
    flow: "Fluxo full stack",
    groups: [
      { layer: "Experiência", title: "Interfaces que explicam o produto" },
      { layer: "Serviços", title: "APIs que sustentam a regra de negócio" },
      { layer: "Dados", title: "Contratos e persistência previsíveis" },
      { layer: "Operação", title: "Entrega reproduzível em produção" },
    ],
  },
  profile: {
    imageAlt: "Cartão preto e dourado da marca Davi Rios com monograma D",
    caption: ["Identidade pessoal", "Preto · Ouro"],
    badgeValue: "5 anos",
    badgeLabel: "entre hardware, backend e produto",
    eyebrow: "Sobre Davi",
    title: "Rigor de firmware. Visão de produto.",
    lead: "Minha trajetória começou em sistemas embarcados, onde cada ciclo, byte e falha importa. Hoje levo o mesmo cuidado para experiências web, APIs, dados e operação em nuvem.",
    body: "Formado em Análise e Desenvolvimento de Sistemas pela FATEC, trabalho entre Campinas e Curitiba, em português ou inglês.",
    principles: [
      ["Clareza antes de abstração", "Arquitetura deve reduzir o custo de entender e mudar o sistema."],
      ["Produto antes de vaidade técnica", "A decisão certa resolve o problema com o menor atrito sustentável."],
      ["Produção faz parte do código", "Observabilidade, segurança e entrega entram na conversa desde o início."],
    ],
  },
  contact: {
    eyebrow: "Próximo sistema",
    title: "Vamos tirar a próxima ideia do diagrama.",
    lead: "Para conversar sobre produtos full stack, APIs, modernização de interfaces ou infraestrutura como código.",
    email: "E-mail",
    languages: "Português & Inglês",
    footer: "© 2026 Davi Rios · Full Stack Software Engineer",
    backToTop: "Voltar ao topo ↑",
  },
};
