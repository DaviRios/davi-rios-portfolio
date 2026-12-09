import type { Dictionary } from "./types";

export const es: Dictionary = {
  meta: {
    title: "Davi Rios — Full Stack Software Engineer",
    description:
      "Portafolio de Davi Rios: productos full stack, APIs, React, Node.js, Java, PostgreSQL, AWS e infraestructura como código.",
    ogDescription: "Productos digitales de la interfaz a la infraestructura.",
  },
  header: {
    home: "Davi Rios — inicio",
    navLabel: "Navegación principal",
    languageLabel: "Idioma",
    nav: { projects: "Proyectos", experience: "Experiencia", stack: "Stack", about: "Sobre mí", contact: "Contacto" },
  },
  hero: {
    eyebrow: "Full stack · Producto · Cloud",
    titleStart: "De la interfaz a la",
    titleEnd: "infraestructura.",
    lead: "Construyo productos digitales de punta a punta: experiencias en React y Astro, APIs en Node.js y Java, datos relacionales y entrega con AWS, Docker y Terraform.",
    primaryCta: "Explorar sistemas",
    secondaryCta: "Hablar sobre un proyecto",
    medallion: "Monograma D de Davi Rios",
    facts: [
      ["5 años", "construyendo software"],
      ["87%", "menos tiempo en un flujo interno"],
      ["6", "sistemas seleccionados"],
    ],
    indicator: "Indicador",
    marquee: "Tecnologías principales",
  },
  projects: {
    eyebrow: "Sistemas seleccionados",
    title: "Proyectos vistos por dentro.",
    intro:
      "Elige un sistema para ver el problema, la arquitectura y la entrega. Los casos públicos enlazan al producto y al código; los profesionales preservan el contexto confidencial.",
    tablist: "Proyectos seleccionados",
    problem: "Problema",
    decision: "Decisión de ingeniería",
    technologiesOf: "Tecnologías de",
    viewProject: "Ver proyecto",
    viewCode: "Código en GitHub",
    confidential: "Caso profesional · detalles reservados",
    nodes: {
      data: ["OpenStates", "Fastify API", "PostgreSQL", "React query"],
      events: ["Evento", "Node service", "AWS ECS", "Entrega"],
      modules: ["Dominio A", "Dominio B", "Contratos", "UI compartida"],
      cloud: ["VPC", "Security group", "EC2", "Outputs"],
    },
    items: {
      orvian: {
        title: "Orvian",
        category: "Producto propio · Full stack CMS",
        summary:
          "Un sistema editorial completo: panel en React, API modular, persistencia relacional y medios preparados para almacenamiento compatible con S3.",
        challenge:
          "Organizar muchos dominios de contenido sin convertir el backend en un bloque acoplado ni debilitar el flujo editorial.",
        solution:
          "Monorepo Nx con contratos Zod compartidos, API en Fastify, frontend en React y PostgreSQL con Prisma. La autenticación usa access tokens de corta duración y refresh tokens rotativos.",
        proof: "RBAC ADMIN/EDITOR · soft delete · OpenAPI · Docker · adaptadores local/S3",
        imageAlt: "Pantalla de acceso del panel editorial Orvian",
      },
      kraft: {
        title: "Kraft / OpenStates",
        category: "Caso técnico · Full stack data sync",
        summary:
          "Aplicación que sincroniza datos políticos de OpenStates, mantiene una caché relacional y permite consultar por estado y partido en una interfaz React.",
        challenge:
          "Consumir una API paginada y con cuota sin trasladar su latencia e inestabilidad a cada interacción del usuario.",
        solution:
          "Fastify controla la sincronización, Prisma hace upsert en PostgreSQL y el frontend consulta solo la caché. Las nuevas sincronizaciones respetan una validez de siete días y la concurrencia.",
        proof: "51 jurisdicciones · caché de 7 días · upsert idempotente · contrato OpenAPI",
      },
      danielle: {
        title: "Dra. Danielle Godoy",
        category: "Producto digital · Sitio institucional",
        summary:
          "Experiencia editorial para oncología y hematología veterinaria, creada para comunicar temas delicados con claridad, cercanía y rendimiento.",
        challenge:
          "Convertir contenido médico veterinario en un recorrido accesible, rápido y fácil de mantener sin enviar JavaScript innecesario.",
        solution:
          "Astro genera páginas estáticas; React solo aparece en la sección interactiva de testimonios. Los datos centralizados se validan con Zod y el pipeline publica en Vercel.",
        proof: "Astro SSG · React island · imágenes responsivas · Vitest/Biome · CI/CD",
        imageAlt: "Página de inicio del sitio de la Dra. Danielle Godoy",
      },
      notifications: {
        title: "Servicio de notificaciones",
        category: "Proyecto profesional · Backend & cloud",
        summary:
          "Servicio en Node.js preparado para operar en AWS con entrega en contenedores, infraestructura versionada y pipeline continuo.",
        challenge: "Centralizar las notificaciones y hacer la operación repetible entre entornos, del código al aprovisionamiento.",
        solution:
          "Responsabilidades de dominio, entrega e infraestructura separadas, con ejecución en ECS y recursos descritos en Terraform.",
        proof: "Node.js · ECS · Jenkins · Terraform · infraestructura reproducible",
      },
      corporate: {
        title: "Aplicaciones corporativas",
        category: "Proyecto profesional · Arquitectura modular",
        summary:
          "Interfaces React de larga duración, organizadas por dominio para que la evolución, las pruebas y la colaboración sigan siendo predecibles.",
        challenge: "Escalar flujos de negocio sin convertir el producto en un frontend monolítico y difícil de evolucionar.",
        solution: "Módulos guiados por dominio, contratos compartidos y fronteras claras entre funcionalidades y componentes comunes.",
        proof: "React · TypeScript · NX · organización por dominio",
        stack: ["React", "TypeScript", "NX Monorepo", "Arquitectura modular"],
      },
      "terraform-vm": {
        title: "VM completa en AWS",
        category: "Infraestructura como código",
        summary: "Aprovisionamiento reproducible de una máquina virtual y de su base de red y seguridad con Terraform.",
        challenge: "Reemplazar la configuración manual por infraestructura auditable, parametrizada y replicable entre entornos.",
        solution: "Recursos declarativos para red, reglas de acceso, instancia y outputs, con una composición lista para reutilizar.",
        proof: "VPC · security groups · EC2 · variables · outputs",
      },
    },
  },
  showcase: {
    eyebrow: "Galería",
    title: "Más proyectos en línea.",
    label: "Carrusel de proyectos",
    previous: "Proyecto anterior",
    next: "Proyecto siguiente",
    opensNewTab: "(se abre en una pestaña nueva)",
    items: {
      danielle: { title: "Dra. Danielle Godoy", category: "Sitio institucional", alt: "Página de inicio del sitio de la Dra. Danielle Godoy" },
      "sois-garden": { title: "Soi's Garden", category: "Landing page inmobiliaria", alt: "Página de inicio de Soi's Garden con la fachada del edificio" },
      orvian: { title: "Orvian", category: "CMS full stack", alt: "Pantalla de acceso del panel editorial Orvian" },
    },
  },
  experience: {
    eyebrow: "Experiencia en producción",
    aside: "Cinco años entre hardware, servicios, producto y nube.",
    title: "Donde la ingeniería encontró contexto real.",
    impact: "menos tiempo en un flujo interno: de unos 15 a 2 segundos.",
    impactLabel: "impacto medible",
    roles: [
      {
        system: "CMS y sistemas internos",
        context: "Productos internos",
        summary: "Desarrollo de sistemas corporativos, incluido un CMS creado desde cero y automatizaciones para áreas internas.",
        details: [
          "Reducción del registro de horas de unos 15 a 2 segundos",
          "Correcciones, nuevas funcionalidades y rediseño para distintos departamentos",
          "Backend Java/Spring Boot, documentación y decisiones de arquitectura",
        ],
        technologies: ["Java", "Spring Boot", "React", "TypeScript"],
      },
      {
        system: "Pagos e integraciones",
        context: "Producto See & Spray",
        summary:
          "Servicios backend en Node.js, TypeScript y NestJS para las funcionalidades financieras de un producto conectado al agronegocio.",
        details: [
          "Mensajería, integraciones entre servicios y evolución de APIs REST",
          "AWS, Docker, Terraform y Jenkins en el ciclo de entrega",
          "Correcciones en producción y colaboración técnica multidisciplinaria",
        ],
        technologies: ["Node.js", "NestJS", "AWS", "Terraform", "Jenkins"],
      },
      {
        system: "Firmware y embebidos",
        context: "Sistemas embebidos",
        summary: "Firmware e integraciones con microcontroladores para telecomunicaciones, energía y automatización industrial.",
        details: [
          "Comunicación entre dispositivos e integración de hardware",
          "Optimización de rendimiento, estabilidad y uso de recursos",
          "Pruebas automatizadas en equipos multidisciplinarios",
        ],
        technologies: ["C/C++", "Microcontroladores", "Pruebas", "Hardware"],
      },
    ],
  },
  skills: {
    eyebrow: "Panel de instrumentos",
    aside: "Las tecnologías son medios. El valor está en la conexión entre las capas.",
    title: "Un stack que funciona como sistema.",
    flow: "Flujo full stack",
    groups: [
      { layer: "Experiencia", title: "Interfaces que explican el producto" },
      { layer: "Servicios", title: "APIs que sostienen la lógica de negocio" },
      { layer: "Datos", title: "Contratos y persistencia predecibles" },
      { layer: "Operación", title: "Entrega reproducible en producción" },
    ],
  },
  profile: {
    imageAlt: "Tarjeta negra y dorada de la marca Davi Rios con el monograma D",
    caption: ["Identidad personal", "Negro · Oro"],
    badgeValue: "5 años",
    badgeLabel: "entre hardware, backend y producto",
    eyebrow: "Sobre Davi",
    title: "Rigor de firmware. Visión de producto.",
    lead: "Mi trayectoria empezó en sistemas embebidos, donde cada ciclo, byte y fallo importa. Hoy llevo el mismo cuidado a experiencias web, APIs, datos y operación en la nube.",
    body: "Graduado en Análisis y Desarrollo de Sistemas por la FATEC, trabajo entre Campinas y Curitiba, Brasil, en portugués o inglés.",
    principles: [
      ["Claridad antes que abstracción", "La arquitectura debe reducir el costo de entender y cambiar el sistema."],
      ["Producto antes que vanidad técnica", "La decisión correcta resuelve el problema con la menor fricción sostenible."],
      ["Producción es parte del código", "Observabilidad, seguridad y entrega entran en la conversación desde el inicio."],
    ],
  },
  contact: {
    eyebrow: "Próximo sistema",
    title: "Saquemos tu próxima idea del diagrama.",
    lead: "Para hablar de productos full stack, APIs, modernización de interfaces o infraestructura como código.",
    email: "Correo",
    languages: "Portugués e inglés",
    footer: "© 2026 Davi Rios · Full Stack Software Engineer",
    backToTop: "Volver arriba ↑",
  },
};
