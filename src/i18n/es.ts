// Todo el texto visible del sitio vive aquí y en en.ts. `Dict` sale de este
// diccionario: agregar una clave a uno y no al otro es un error de tipos.
export const es = {
  lang: "es",
  // Metadata para buscadores y tarjetas al compartir (la arma src/lib/seo.ts).
  // Los títulos caben en ~60 caracteres y las descripciones en ~155.
  seo: {
    home: {
      title: "Fernando Ibarra · Desarrollador Full Stack en Hermosillo",
      description:
        "Tech Lead y desarrollador full stack en Hermosillo, Sonora. NestJS, Spring Boot, React y Angular. Disponible para proyectos freelance y trabajo remoto.",
    },
    services: {
      title: "Desarrollador freelance en Hermosillo · Fernando Ibarra",
      description:
        "Desarrollador freelance en Hermosillo: backends y APIs (NestJS, Spring Boot), aplicaciones web (React, Next.js, Angular) e integraciones. En persona o remoto.",
    },
    imageAlt: "Fernando Ibarra, Tech Lead y desarrollador full stack",
    jobTitle: "Tech Lead y desarrollador full stack",
    occupation: "Desarrollador de software",
    about:
      "Tech Lead y desarrollador full stack en Hermosillo, Sonora. Diseño backends distribuidos con NestJS y Spring Boot y llevo productos a producción con React, Next.js y Angular. Trabajo en crédito digital, pagos y plataformas multi-inquilino.",
    ogLocale: "es_MX",
    ogLocaleAlternate: "en_US",
  },
  nav: {
    label: "Principal",
    skip: "Saltar al contenido",
    home: "Fernando Ibarra, inicio",
    start: "Inicio",
    services: "Servicios",
    work: "Trabajo",
    experience: "Experiencia",
    stack: "Stack",
    contact: "Contacto",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    cv: "CV",
    downloadCv: "Descargar CV",
    langSwitch: "Cambiar idioma a inglés",
  },
  theme: {
    toggle: "Cambiar tema",
    light: "Claro",
    dark: "Oscuro",
    system: "Sistema",
  },
  hero: {
    badge: "Freelance disponible · Hermosillo",
    title: {
      before: "Construyo los sistemas que mueven ",
      accent: "crédito, pagos",
      after: " y operación real.",
    },
    intro:
      "Soy Fernando Ibarra, desarrollador full stack y Tech Lead en Rocket Code, desde Hermosillo, Sonora. Diseño backends distribuidos con NestJS y Spring Boot, lidero equipos y llevo productos a producción con React, Next.js y Angular.",
    ctaWork: "Ver el trabajo",
    ctaContact: "Hablemos",
    stackLines: [
      "NestJS · Spring Boot · Next.js · Angular",
      "RabbitMQ · PostgreSQL · Oracle",
    ],
    photoAlt: "Retrato de Fernando Ibarra",
    terminal: {
      label: "Estado actual, en formato de terminal",
      command: "fer --status",
      rows: [
        { key: "rol", value: "tech lead" },
        { key: "empresa", value: "Rocket Code" },
        { key: "base", value: "Hermosillo, MX · remoto" },
      ],
    },
  },
  stats: {
    label: "Cifras",
    items: [
      { value: 3, suffix: "+", unit: "años", label: "enviando software a usuarios reales" },
      { value: 47, suffix: "", unit: "", label: "estrategias de pago detrás de un mismo puerto" },
      { value: 12, suffix: "", unit: "", label: "microservicios NestJS con arquitectura hexagonal" },
      { value: 19, suffix: "", unit: "", label: "certificaciones (Microsoft · DevTalles)" },
    ],
  },
  services: {
    hero: {
      badge: "Freelance · Hermosillo y remoto",
      title: {
        before: "Desarrollador freelance en Hermosillo: ",
        accent: "software a la medida",
        after: "",
      },
      intro:
        "Diseño y construyo backends, aplicaciones web e integraciones para empresas y equipos que necesitan software que funcione en producción. Trabajo en persona en Hermosillo o a distancia, en español o en inglés.",
      ctaContact: "Cuéntame tu proyecto",
      ctaProjects: "Ver proyectos en vivo",
    },
    offers: {
      label: "01 / SERVICIOS",
      title: "Qué puedo construir contigo",
      items: [
        {
          id: "backend",
          title: "Backend y APIs",
          desc: "APIs y servicios con NestJS o Spring Boot: microservicios, mensajería, pagos y reglas de negocio que siguen funcionando cuando el uso crece.",
          tech: "NestJS · Spring Boot · PostgreSQL · RabbitMQ",
        },
        {
          id: "web",
          title: "Aplicaciones web",
          desc: "Sitios y aplicaciones con React, Next.js o Angular: tiendas en línea, paneles de operación y herramientas internas, de la base de datos al despliegue.",
          tech: "React · Next.js · Angular · TypeScript",
        },
        {
          id: "integraciones",
          title: "Integraciones y sistemas legacy",
          desc: "Conecto lo que ya tienes con plataformas nuevas: sincronización con ERP y la nube, facturación electrónica CFDI, firma electrónica y servicios de terceros.",
          tech: "REST · OpenAPI · Oracle · SQL Server",
        },
        {
          id: "liderazgo",
          title: "Liderazgo técnico y arquitectura",
          desc: "Defino la arquitectura, reviso código y acompaño a equipos de desarrollo para llevar un producto de la idea a producción.",
          tech: "Clean Architecture · DDD · Docker · CI/CD",
        },
      ],
    },
    process: {
      label: "02 / CÓMO TRABAJO",
      title: "De la idea a producción",
      steps: [
        {
          title: "Entender",
          desc: "Platicamos qué problema quieres resolver, quién lo va a usar y qué sistemas ya existen. En persona en Hermosillo o por videollamada.",
        },
        {
          title: "Proponer",
          desc: "Te respondo con un alcance claro: qué se construye, con qué tecnología y en qué etapas.",
        },
        {
          title: "Construir",
          desc: "Desarrollo por etapas, con avances que puedes ver funcionando y ajustar en el camino.",
        },
        {
          title: "Entregar",
          desc: "Salida a producción con el despliegue configurado y el proyecto listo para operar.",
        },
      ],
    },
    where: {
      label: "03 / DÓNDE",
      title: "En Hermosillo o a distancia",
      items: [
        {
          title: "En persona",
          desc: "Reuniones y sesiones de trabajo en Hermosillo, Sonora.",
        },
        {
          title: "Remoto",
          desc: "Proyectos a distancia para clientes en México y Estados Unidos, en español o en inglés.",
        },
      ],
    },
    sitesLabel: "04 / PROYECTOS EN VIVO",
    faq: {
      label: "05 / PREGUNTAS",
      title: "Preguntas frecuentes",
      items: [
        {
          q: "¿Trabajas en persona o a distancia?",
          a: "Las dos. Me reúno en persona con clientes de Hermosillo y trabajo a distancia con clientes del resto de México y de Estados Unidos.",
        },
        {
          q: "¿Con qué tecnologías trabajas?",
          a: "Backend con NestJS (Node.js y TypeScript) y Spring Boot (Java); frontend con React, Next.js y Angular; bases de datos PostgreSQL, SQL Server y Oracle; mensajería con RabbitMQ y Redis; y despliegue con Docker, Terraform y GCP.",
        },
        {
          q: "¿Puedes integrarte a un sistema que ya existe?",
          a: "Sí. Buena parte de mi trabajo es conectar sistemas heredados con plataformas nuevas: sincronización con ERP, análisis de la lógica existente y procesos automatizados entre los sistemas y la nube.",
        },
        {
          q: "¿Qué tipo de proyectos has entregado?",
          a: "Plataformas de crédito digital y de seguros, motores de pagos, una tienda en línea con consolas de operación, facturación CFDI, un marketplace y un sistema de control de acceso. Varios están en vivo y puedes verlos arriba.",
        },
        {
          q: "¿En qué idiomas trabajas?",
          a: "En español y en inglés.",
        },
        {
          q: "¿Cuánto cuesta un proyecto?",
          a: "Depende del alcance y de cada cliente, por eso no manejo tarifas fijas. Cuéntame qué necesitas y te respondo con una propuesta que incluye costo y etapas.",
        },
        {
          q: "¿Cómo empezamos?",
          a: "Escríbeme por el formulario o por correo con una descripción de lo que necesitas. Respondo en menos de un día con una propuesta.",
        },
      ],
    },
    contactLabel: "06 / CONTACTO",
  },
  work: {
    label: "01 / TRABAJO SELECCIONADO",
    title: "Sistemas en los que he trabajado",
    note: "Varios proyectos son privados o están bajo NDA: aquí va qué resuelven y cómo, no el código.",
    private: "Privado",
    teamNote:
      "Son proyectos de equipo. En la plataforma multi-inquilino trabajé en backend y frontend del área comercial: pagos, pólizas, trámites, reportes y documentos. Las cifras de la franja superior son conteos del código, no afirmaciones de autoría.",
    sicred: {
      meta: "ROCKET CODE → PINK ELEPHANT · QUÁLITAS · 2026",
      title: "SICRED · Crédito digital de punta a punta",
      desc: "Plataforma para originar, analizar, autorizar y desembolsar créditos a la red comercial de una aseguradora. Expediente digital con firma electrónica, verificación de identidad y consulta a Buró con consentimiento, con trazabilidad completa para auditoría.",
      pipelineLabel: "Etapas del crédito",
      steps: ["Solicitud", "Identidad", "Buró", "Dictamen", "Firma", "Desembolso"],
      metric: "3–21 días → <24 h",
      metricLabel: "objetivo del proceso",
      tech: ["Java 21", "Spring Boot", "Angular", "Oracle", "OpenAPI", "GCP"],
    },
    sgcg: {
      meta: "PINK ELEPHANT · QUÁLITAS",
      title: "SGCG · Cuentas de gobierno",
      desc: "Administrador de cuentas y motor de automatización de flujos: alertas, reportes y paquete de auditoría, con infraestructura como código y CI de seguridad.",
      alertsLabel: "Ejemplos de eventos del motor",
      alerts: [
        { label: "Vencimiento en 5 días", tag: "alerta", tone: "warn" },
        { label: "Flujo de revisión iniciado", tag: "motor", tone: "accent" },
        { label: "Paquete de auditoría listo", tag: "reporte", tone: "ok" },
      ],
      tech: ["Java 21", "Spring Boot", "Angular", "Oracle", "Terraform", "Docker"],
    },
    promass: {
      meta: "ROCKET CODE → PROMASS · 2025–2026",
      title: "Plataforma de seguros multi-inquilino",
      desc: "Flota de 12 microservicios NestJS y una aplicación web en React para Liverpool y Suburbia, cadenas departamentales con tiendas en todo el país. Mi área: pagos, pólizas, trámites, reportes y documentos, con una base de datos por inquilino resuelta desde el JWT.",
      fleetLabel: "Flota de 12 microservicios; el de pagos está resaltado",
      legend: "pagos · 47 estrategias · 4 métodos × 18 dominios",
      tech: ["NestJS", "React", "RabbitMQ", "Redis", "Prisma", "SQL Server"],
    },
    ptm: {
      meta: "CLIENTE PROPIO · 2026",
      status: "En producción",
      title: "Punto Textil Mayoreo",
      desc: "Tienda en línea y consolas de operación: almacén, entregas, caja, kiosko en tablet, pantallas en tiempo real e impresión DTF, sincronizado con el ERP de las tiendas.",
      flowLabel: "Recorrido de un pedido",
      flow: ["Pedido", "Almacén", "Entregas", "Pago"],
      tech: ["NestJS", "Next.js 16", "PostgreSQL", "Prisma", "Socket.IO", "S3"],
    },
    others: [
      { tag: "SEGUROS", title: "Onboarding y servicio de pólizas", desc: "API gateway y microservicios para un bróker internacional." },
      { tag: "SEGUROS", title: "Gestión de leads", desc: "Backends de captación y operación de prospectos para un call center de seguros." },
      { tag: "SALUD", title: "API y dashboard de salud", desc: "Integración y tablero para una aseguradora de vida." },
      { tag: "DOCUMENTOS", title: "Hoja de aceptación digital", desc: "Firma y aceptación sin papel en tienda." },
    ],
  },
  sites: {
    label: "02 / PRODUCTOS LANZADOS",
    title: "Sitios en vivo",
    captureAlt: "Captura de",
    opens: "Se abre en una pestaña nueva",
    items: [
      { id: "pstextil", name: "Punto Textil Mayoreo", url: "https://app.pstextil.com", desc: "Tienda de ropa y promocionales al mayoreo con consolas de operación." },
      { id: "votometrica", name: "Votométrica", url: "https://www.votometrica.com", desc: "Inteligencia electoral en tiempo real con mapas por sección." },
      { id: "videoremixes", name: "VR Remixes Pack", url: "https://videoremixespacks.com", desc: "Record pool para DJs: audio, video y karaoke por suscripción." },
      { id: "wfacturas", name: "WFacturas", url: "https://wfacturas.com", desc: "Facturación y timbrado CFDI con autofactura." },
      { id: "realdeal", name: "RealDeal", url: "https://www.realdealjc.com", desc: "Marketplace de compra y venta en varios países." },
      { id: "entrify", name: "Entrify", url: "https://www.entrify.mx", desc: "Control de acceso físico basado en identidad y QR." },
    ],
  },
  experience: {
    label: "03 / EXPERIENCIA",
    title: "Trayectoria",
    items: [
      {
        period: "OCT 2026 — HOY",
        company: "Rocket Code",
        role: "Tech Lead",
        summary: "Lidero el desarrollo de plataformas para Quálitas como parte del equipo de Pink Elephant: crédito digital (SICRED) y gestión de cuentas de gobierno (SGCG), de la arquitectura a la entrega.",
        tech: "Java 21 · Spring Boot · Angular · Oracle · Terraform · GCP",
      },
      {
        period: "NOV 2025 — NOV 2026",
        company: "Rocket Code",
        role: "Senior Full Stack · asignado a Promass",
        summary: "Backend y frontend de una plataforma de seguros multi-inquilino para Liverpool y Suburbia: microservicios NestJS (pagos dirigidos por mensajería, RPC con correlationId, transacciones atómicas), la aplicación web en React y análisis de lógica legacy.",
        tech: "NestJS · React · RabbitMQ · Redis · Prisma · SQL Server · Docker",
      },
      {
        period: "DIC 2023 — NOV 2025",
        company: "INOWU Development",
        role: "Full Stack Developer",
        summary: "Aplicaciones web y APIs REST; sincronización entre sistemas legacy y plataformas cloud con procesos automatizados.",
        tech: "React · Next.js · NestJS · PostgreSQL",
      },
      {
        period: "MAY 2023 — DIC 2024",
        company: "IGRTEC",
        role: "Líder de React Native · antes React Native Developer",
        summary: "Entré como developer (prácticas, may–sep 2023) y pasé a liderar el departamento móvil: buenas prácticas, revisión de código y rendimiento de apps multiplataforma.",
        tech: "React Native · TypeScript · Git",
      },
      {
        period: "2026 — HOY",
        company: "Independiente",
        role: "Producto completo para cliente",
        summary: "Tienda en línea y consolas de operación para Punto Textil Mayoreo, de la base de datos al despliegue.",
        tech: "NestJS · Next.js · PostgreSQL · Prisma",
      },
    ],
  },
  stack: {
    label: "04 / STACK",
    title: "Con qué construyo",
    groups: [
      { title: "Backend", items: ["NestJS", "Spring Boot", "Node.js", "Java 21", "REST · OpenAPI", "WebSockets"] },
      { title: "Frontend", items: ["React 19", "Next.js 16", "Angular", "React Native", "TypeScript", "Tailwind"] },
      { title: "Datos y mensajería", items: ["PostgreSQL", "SQL Server", "Oracle", "Prisma", "RabbitMQ", "Redis · BullMQ"] },
      { title: "Infra y calidad", items: ["Docker", "Terraform", "GCP", "GitLab CI", "GitHub Actions", "Keycloak"] },
    ],
    marquee: [
      "Clean Architecture", "Hexagonal", "DDD", "Microservicios",
      "Pagos", "Multi-tenant", "Event-driven", "Legacy → Cloud",
    ],
  },
  credentials: {
    education: {
      label: "FORMACIÓN",
      degree: "Ingeniería en Sistemas Computacionales",
      school: "Tecnológico Nacional de México, Campus Hermosillo",
      period: "ago 2017 – dic 2024",
      status: "Titulado",
    },
    certs: {
      label: "CERTIFICACIONES",
      title: "3 Microsoft · LinkedIn, 16 DevTalles",
      desc: "NestJS, React, Next.js, TypeScript, OpenAI, IA generativa y más.",
      open: "Ver las 19",
      close: "Ocultar certificaciones",
    },
    cv: {
      label: "CV · PDF · 2 PÁGINAS",
      title: "El CV completo",
      es: "Descargar (ES)",
      en: "Download (EN)",
    },
  },
  certifications: {
    title: "Las 19 certificaciones",
    subtitle: "Formación continua y certificaciones que respaldan mi experiencia técnica.",
    button: "Ver certificado",
    close: "Cerrar",
    providers: [
      {
        provider: "Microsoft",
        certifications: [
          {
            name: "Generative AI Professional Essentials, by Microsoft and LinkedIn",
            description:
              "Aprende los fundamentos de la IA generativa (LLMs, prompts, riesgos y ética) y cómo aplicarla en el trabajo con herramientas como Microsoft Copilot para automatizar tareas y potenciar la creatividad.",
            technologies: ["Inteligencia Artificial", "IA Generativa"],
            url: "https://www.linkedin.com/learning/certificates/557f513e7ac29edaff10120c047fcaa20e14f49ad5cb22ada78fb992a133c298",
            image: "/certifications/KZfZAxN-1200.webp",
          },
          {
            name: "Microsoft and LinkedIn Systems Administration Career Essentials",
            description:
              "Panorama del rol de SysAdmin: administración de entornos on-premise y cloud, virtualización, almacenamiento, seguridad, herramientas clave y ruta de desarrollo profesional.",
            technologies: ["System Administration"],
            url: "https://www.linkedin.com/learning/certificates/6102dccfffdf2a7957f2b873e9b085e337a12fb2e79240241ce644d998838a5d",
            image: "/certifications/j6bKiCz-1200.webp",
          },
          {
            name: "Professional Fundamentals of Software Development, by Microsoft and LinkedIn",
            description:
              "Fundamentos de desarrollo de software: pensamiento computacional, estructuras de datos y control de flujo, principios de programación y buenas prácticas aplicadas a distintos lenguajes.",
            technologies: ["Software Development", "Programming"],
            url: "https://www.linkedin.com/learning/certificates/099ea9806183134afcfa1ba686fc97525ac1e387ae7838aee28dd6db7fa5d48a",
            image: "/certifications/Ey2UJyU-1200.webp",
          },
        ],
      },
      {
        provider: "DevTalles",
        certifications: [
          {
            name: "JavaScript Moderno: Guía para dominar el lenguaje",
            description:
              "De cero a avanzado en JavaScript moderno: ES6+, asincronía, módulos, patrones y buenas prácticas para un nivel competitivo en el mercado.",
            technologies: ["JavaScript"],
            url: "https://cursos.devtalles.com/certificates/0ukjpjpu3m",
            image: "/certifications/G0ct8M7-1200.webp",
          },
          {
            name: "React: De cero a experto ( Hooks y MERN )",
            description:
              "React 100% con Hooks: estado, contexto, router, pruebas unitarias/integración, patrones avanzados y proyectos MERN orientados a producción.",
            technologies: ["React", "Hooks", "Context API", "React Router", "Testing Library/Jest", "MongoDB", "Express", "Node", "Firebase", "Bootstrap", "CSS"],
            url: "https://cursos.devtalles.com/certificates/1tufqctqtl",
            image: "/certifications/uOyBwvP-1200.webp",
          },
          {
            name: "React PRO: Lleva tus bases al siguiente nivel",
            description:
              "Perfecciona bases de React con patrones intermedios/avanzados, optimización de rendimiento, composición de componentes y mejores prácticas con Hooks.",
            technologies: ["PWA", "NPM", "Formik", "React"],
            url: "https://cursos.devtalles.com/certificates/6pal3nwfr8",
            image: "/certifications/WzpvI6C-1200.webp",
          },
          {
            name: "React: De cero a experto (edición actualizada)",
            description:
              "Actualización del curso de React: repaso de fundamentos y adopción de las prácticas vigentes del ecosistema, con Hooks, composición de componentes y patrones modernos de desarrollo.",
            technologies: ["React", "Hooks", "TypeScript"],
            url: "https://cursos.devtalles.com/certificates/grfoac6egq",
            image: "/certifications/nssarnF-1200.webp",
          },
          {
            name: "TypeScript: Tu completa guía y manual de mano.",
            description:
              "TypeScript de principio a fin: tipado estático, interfaces, genéricos, util types, configuración del compilador y uso con frameworks modernos.",
            technologies: ["Typescript"],
            url: "https://cursos.devtalles.com/certificates/hbll5frkg7",
            image: "/certifications/DgrWi3k-1200.webp",
          },
          {
            name: "OpenAI: Ejercicios prácticos y asistentes con React + NestJS",
            description:
              "Integración práctica de OpenAI: consumo desde Node/NestJS y frontend en React para chat/completions, generación/edición de imágenes, audio TTS/STT y asistentes.",
            technologies: ["Nest", "React", "OpenAI API"],
            url: "https://cursos.devtalles.com/certificates/hmg7rnngij",
            image: "/certifications/vbdUQvc-1200.webp",
          },
          {
            name: "TanStack Query - Un poderoso gestor de estado asíncrono.",
            description:
              "Uso profesional de TanStack Query para datos remotos: caché, invalidaciones, reintentos, sincronización en segundo plano, SSR y patrones de fetching en React.",
            technologies: ["TanStack Query", "React"],
            url: "https://cursos.devtalles.com/certificates/irg3nsjnzj",
            image: "/certifications/3OZvkWV-1200.webp",
          },
          {
            name: "React Router: Navegación declarativa y framework",
            description:
              "React Router como librería y como framework: rutas anidadas, loaders/acciones, protección de rutas, manejo de sesiones y despliegue con Docker.",
            technologies: ["React Router", "React"],
            url: "https://cursos.devtalles.com/certificates/etbadnszea",
            image: "/certifications/kHXedJz-1200.webp",
          },
          {
            name: "Zustand: Gestor de estado para React",
            description:
              "Gestor de estado ligero para React: stores tipados, middlewares, persistencia, slices y patrones para reemplazar Redux/Context en casos comunes.",
            technologies: ["Zustand", "React"],
            url: "https://cursos.devtalles.com/certificates/igzbv9zjly",
            image: "/certifications/dF9hMUJ-1200.webp",
          },
          {
            name: "Next.js: El framework de React para producción",
            description:
              "Next.js de forma integral: enrutamiento, data-fetching, SSR/SSG, optimización, TypeScript y ejercicios orientados a apps listas para producción.",
            technologies: ["Next.js", "React"],
            url: "https://cursos.devtalles.com/certificates/f5vsw3jrvt",
            image: "/certifications/xKye8go-1200.webp",
          },
          {
            name: "GIT+GitHub: Todo un sistema de control de versiones de cero",
            description:
              "Control de versiones profesional con Git y GitHub: flujo de trabajo, ramas, PRs, issues, wikis, tokens y colaboración en equipos.",
            technologies: ["Git", "GitHub"],
            url: "https://cursos.devtalles.com/certificates/60yhalceu6",
            image: "/certifications/1TU18ZR-1200.webp",
          },
          {
            name: "GIT+GitHub: Control de versiones desde Cero",
            description:
              "Edición actualizada del curso de Git y GitHub: control de versiones desde cero, ramas, flujo de trabajo y colaboración en equipo.",
            technologies: ["Git", "GitHub"],
            url: "https://cursos.devtalles.com/certificates/czd3qegrqn",
            image: "/certifications/aiHXphb-1200.webp",
          },
          {
            name: "Shadcn/ui: Componentes accesibles y personalizables",
            description:
              "Implementación de shadcn/ui en proyectos Next.js: instalación, anatomía de componentes y construcción de un dashboard con Tailwind.",
            technologies: ["Tailwind", "Shadcn/UI"],
            url: "https://cursos.devtalles.com/certificates/ymsslzknzy",
            image: "/certifications/eYqQVQG-1200.webp",
          },
          {
            name: "Node.Js: De cero a experto",
            description:
              "Node.js práctico: CLI/HTTP/Express, pruebas, despliegues y Docker; desde fundamentos hasta patrones y casos de uso modernos.",
            technologies: ["Node", "Express", "WebSockets", "MongoDB", "PostgreSQL"],
            url: "https://cursos.devtalles.com/certificates/epjl1mza9y",
            image: "/certifications/94HoX2o-1200.webp",
          },
          {
            name: "Nest: Desarrollo backend escalable con Node",
            description:
              "NestJS de cero a producción: módulos, inyección de dependencias, guards/interceptors, websockets, Docker y despliegue de backends.",
            technologies: ["Nest", "TypeORM", "WebSockets", "Typescript", "PostgreSQL", "Docker"],
            url: "https://cursos.devtalles.com/certificates/bcdvt6t2hd",
            image: "/certifications/ylYZO0S-1200.webp",
          },
          {
            name: "NestJs + Reportes: Genera PDFs desde Node",
            description:
              "Generación de reportes PDF con NestJS: PdfMake, Chart.js, tablas, QR, estilos reutilizables, HTML→PDF y conexión a BD (Prisma/PostgreSQL).",
            technologies: ["Nest", "PostgreSQL"],
            url: "https://cursos.devtalles.com/certificates/a6dki5q26m",
            image: "/certifications/OadreRP-1200.webp",
          },
        ],
      },
    ],
  },
  contact: {
    label: "05 / CONTACTO",
    title: "¿Construimos algo?",
    text: "Backends que no se caen, integraciones con sistemas legacy y productos completos de punta a punta. En persona en Hermosillo o remoto para México y EE. UU. Respondo en menos de un día.",
    linkedin: "LinkedIn",
    github: "GitHub",
    formTitle: "O escríbeme desde aquí",
    formSubtitle: "Cuéntame qué necesitas y te respondo con una propuesta.",
    namePlaceholder: "Nombre",
    emailPlaceholder: "Email",
    subjectPlaceholder: "Asunto",
    messagePlaceholder: "Mensaje",
    required: "obligatorio",
    sendButton: "Enviar mensaje",
    sending: "Enviando…",
    toastSuccess: "¡Mensaje enviado correctamente!",
    toastError: "Error al enviar el mensaje. Por favor, inténtalo de nuevo más tarde.",
    errors: {
      name: "Tu nombre es muy corto",
      email: "Correo inválido",
      subject: "Máximo 200 caracteres",
      message: "Cuéntame un poco más (mín. 10 caracteres)",
    },
  },
  footer: {
    rights: "Fernando Ibarra · Hermosillo, MX",
    backToTop: "Volver arriba",
  },
}
