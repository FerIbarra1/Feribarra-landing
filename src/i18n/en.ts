// English dictionary. It is a faithful translation of es.ts and is typed as
// `Dict`, so a missing or extra key is a compile error. Company, product and
// technology names are not translated.
import type { Dict } from "./context"

export const en: Dict = {
  lang: "en",
  // Search metadata and share cards (built by src/lib/seo.ts). Titles fit in
  // ~60 characters and descriptions in ~155.
  seo: {
    home: {
      title: "Fernando Ibarra · Full Stack Developer & Tech Lead, Mexico",
      description:
        "Tech Lead and full stack developer in Hermosillo, Mexico. NestJS, Spring Boot, React and Angular. Available for freelance projects and remote work.",
    },
    services: {
      title: "Freelance Developer in Hermosillo, Mexico · Fernando Ibarra",
      description:
        "Freelance developer in Hermosillo, Mexico: backends and APIs (NestJS, Spring Boot), web apps (React, Next.js, Angular) and integrations. In person or remote.",
    },
    imageAlt: "Fernando Ibarra, Tech Lead and full stack developer",
    jobTitle: "Tech Lead and full stack developer",
    occupation: "Software developer",
    about:
      "Tech Lead and full stack developer in Hermosillo, Sonora, Mexico. I design distributed backends with NestJS and Spring Boot and ship products to production with React, Next.js and Angular. I work on digital credit, payments and multi-tenant platforms.",
    ogLocale: "en_US",
    ogLocaleAlternate: "es_MX",
  },
  nav: {
    label: "Primary",
    skip: "Skip to content",
    home: "Fernando Ibarra, home",
    start: "Home",
    services: "Services",
    work: "Work",
    experience: "Experience",
    stack: "Stack",
    contact: "Contact",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    cv: "CV",
    downloadCv: "Download CV",
    langSwitch: "Switch language to Spanish",
  },
  theme: {
    toggle: "Change theme",
    light: "Light",
    dark: "Dark",
    system: "System",
  },
  hero: {
    badge: "Open to freelance · Hermosillo",
    title: {
      before: "I build the systems that move ",
      accent: "credit, payments",
      after: " and real operations.",
    },
    intro:
      "I'm Fernando Ibarra, a full stack developer and Tech Lead at Rocket Code, based in Hermosillo, Sonora, Mexico. I design distributed backends with NestJS and Spring Boot, lead teams, and ship products to production with React, Next.js and Angular.",
    ctaWork: "See the work",
    ctaContact: "Let's talk",
    stackLines: [
      "NestJS · Spring Boot · Next.js · Angular",
      "RabbitMQ · PostgreSQL · Oracle",
    ],
    photoAlt: "Portrait of Fernando Ibarra",
    terminal: {
      label: "Current status, as a terminal",
      command: "fer --status",
      rows: [
        { key: "role", value: "tech lead" },
        { key: "company", value: "Rocket Code" },
        { key: "base", value: "Hermosillo, MX · remote" },
      ],
    },
  },
  stats: {
    label: "Numbers",
    items: [
      { value: 3, suffix: "+", unit: "years", label: "shipping software to real users" },
      { value: 47, suffix: "", unit: "", label: "payment strategies behind a single port" },
      { value: 12, suffix: "", unit: "", label: "NestJS microservices with hexagonal architecture" },
      { value: 19, suffix: "", unit: "", label: "certifications (Microsoft · DevTalles)" },
    ],
  },
  services: {
    hero: {
      badge: "Freelance · Hermosillo & remote",
      title: {
        before: "Freelance developer in Hermosillo: ",
        accent: "custom software",
        after: "",
      },
      intro:
        "I design and build backends, web applications and integrations for companies and teams that need software that works in production. I work in person in Hermosillo or remotely, in Spanish or English.",
      ctaContact: "Tell me about your project",
      ctaProjects: "See live projects",
    },
    offers: {
      label: "01 / SERVICES",
      title: "What I can build with you",
      items: [
        {
          id: "backend",
          title: "Backend and APIs",
          desc: "APIs and services with NestJS or Spring Boot: microservices, messaging, payments and business rules that keep working as usage grows.",
          tech: "NestJS · Spring Boot · PostgreSQL · RabbitMQ",
        },
        {
          id: "web",
          title: "Web applications",
          desc: "Sites and applications with React, Next.js or Angular: online stores, operations dashboards and internal tools, from the database to deployment.",
          tech: "React · Next.js · Angular · TypeScript",
        },
        {
          id: "integraciones",
          title: "Integrations and legacy systems",
          desc: "I connect what you already have to new platforms: ERP and cloud synchronization, CFDI electronic invoicing, e-signatures and third-party services.",
          tech: "REST · OpenAPI · Oracle · SQL Server",
        },
        {
          id: "liderazgo",
          title: "Technical leadership and architecture",
          desc: "I define the architecture, review code and support development teams to take a product from idea to production.",
          tech: "Clean Architecture · DDD · Docker · CI/CD",
        },
      ],
    },
    process: {
      label: "02 / HOW I WORK",
      title: "From idea to production",
      steps: [
        {
          title: "Understand",
          desc: "We talk through the problem you want to solve, who will use it and which systems already exist. In person in Hermosillo or over a video call.",
        },
        {
          title: "Propose",
          desc: "I reply with a clear scope: what gets built, with which technology and in which stages.",
        },
        {
          title: "Build",
          desc: "Development in stages, with progress you can see working and adjust along the way.",
        },
        {
          title: "Deliver",
          desc: "Go-live with deployment configured and the project ready to operate.",
        },
      ],
    },
    where: {
      label: "03 / WHERE",
      title: "In Hermosillo or remote",
      items: [
        {
          title: "In person",
          desc: "Meetings and working sessions in Hermosillo, Sonora.",
        },
        {
          title: "Remote",
          desc: "Remote projects for clients in Mexico and the United States, in Spanish or English.",
        },
      ],
    },
    sitesLabel: "04 / LIVE PROJECTS",
    faq: {
      label: "05 / QUESTIONS",
      title: "Frequently asked questions",
      items: [
        {
          q: "Do you work in person or remotely?",
          a: "Both. I meet clients in person in Hermosillo and work remotely with clients across the rest of Mexico and the United States.",
        },
        {
          q: "Which technologies do you work with?",
          a: "Backend with NestJS (Node.js and TypeScript) and Spring Boot (Java); frontend with React, Next.js and Angular; PostgreSQL, SQL Server and Oracle databases; messaging with RabbitMQ and Redis; and deployment with Docker, Terraform and GCP.",
        },
        {
          q: "Can you plug into a system that already exists?",
          a: "Yes. A good part of my work is connecting legacy systems to new platforms: ERP synchronization, analysis of the existing logic and automated processes between the systems and the cloud.",
        },
        {
          q: "What kind of projects have you delivered?",
          a: "Digital credit and insurance platforms, payment engines, an online store with operations consoles, CFDI invoicing, a marketplace and an access-control system. Several are live and you can see them above.",
        },
        {
          q: "Which languages do you work in?",
          a: "Spanish and English.",
        },
        {
          q: "How much does a project cost?",
          a: "It depends on the scope and on each client, so I don't work from a fixed rate card. Tell me what you need and I'll reply with a proposal that includes cost and stages.",
        },
        {
          q: "How do we get started?",
          a: "Write to me through the form or by email with a description of what you need. I reply within a day with a proposal.",
        },
      ],
    },
    contactLabel: "06 / CONTACT",
  },
  work: {
    label: "01 / SELECTED WORK",
    title: "Systems I've worked on",
    note: "Several projects are private or under NDA: here is what they solve and how, not the code.",
    private: "Private",
    teamNote:
      "These are team projects. On the multi-tenant platform I worked on the backend and frontend of the commercial area: payments, policies, procedures, reports and documents. The figures in the strip above are counts taken from the code, not claims of authorship.",
    sicred: {
      meta: "ROCKET CODE → PINK ELEPHANT · QUÁLITAS · 2026",
      title: "SICRED · End-to-end digital credit",
      desc: "A platform to originate, analyze, authorize and disburse credit to an insurer's sales network. Digital file with e-signature, identity verification and credit-bureau lookup with consent, fully traceable for audit.",
      pipelineLabel: "Credit stages",
      steps: ["Application", "Identity", "Bureau", "Decision", "Signature", "Disbursement"],
      metric: "3–21 days → <24 h",
      metricLabel: "process target",
      tech: ["Java 21", "Spring Boot", "Angular", "Oracle", "OpenAPI", "GCP"],
    },
    sgcg: {
      meta: "PINK ELEPHANT · QUÁLITAS",
      title: "SGCG · Government accounts",
      desc: "Account manager and workflow automation engine: alerts, reports and audit package, with infrastructure as code and security CI.",
      alertsLabel: "Sample engine events",
      alerts: [
        { label: "Due in 5 days", tag: "alert", tone: "warn" },
        { label: "Review workflow started", tag: "engine", tone: "accent" },
        { label: "Audit package ready", tag: "report", tone: "ok" },
      ],
      tech: ["Java 21", "Spring Boot", "Angular", "Oracle", "Terraform", "Docker"],
    },
    promass: {
      meta: "ROCKET CODE → PROMASS · 2025–2026",
      title: "Multi-tenant insurance platform",
      desc: "A fleet of 12 NestJS microservices and a React web app for Liverpool and Suburbia, department-store chains with stores across the country. My area: payments, policies, procedures, reports and documents, with one database per tenant resolved from the JWT.",
      fleetLabel: "Fleet of 12 microservices; the payments one is highlighted",
      legend: "payments · 47 strategies · 4 methods × 18 domains",
      tech: ["NestJS", "React", "RabbitMQ", "Redis", "Prisma", "SQL Server"],
    },
    ptm: {
      meta: "OWN CLIENT · 2026",
      status: "In production",
      title: "Punto Textil Mayoreo",
      desc: "Online store and operations consoles: warehouse, deliveries, checkout, tablet kiosk, real-time screens and DTF printing, synced with the stores' ERP.",
      flowLabel: "Journey of an order",
      flow: ["Order", "Warehouse", "Delivery", "Payment"],
      tech: ["NestJS", "Next.js 16", "PostgreSQL", "Prisma", "Socket.IO", "S3"],
    },
    others: [
      { tag: "INSURANCE", title: "Onboarding and policy service", desc: "API gateway and microservices for an international broker." },
      { tag: "INSURANCE", title: "Lead management", desc: "Backends for lead capture and prospect operations for an insurance call center." },
      { tag: "HEALTH", title: "Health API and dashboard", desc: "Integration and dashboard for a life insurer." },
      { tag: "DOCUMENTS", title: "Digital acceptance sheet", desc: "Paperless signing and acceptance in store." },
    ],
  },
  sites: {
    label: "02 / LAUNCHED PRODUCTS",
    title: "Live sites",
    captureAlt: "Screenshot of",
    opens: "Opens in a new tab",
    items: [
      { id: "pstextil", name: "Punto Textil Mayoreo", url: "https://app.pstextil.com", desc: "Wholesale apparel and promotional goods store with operations consoles." },
      { id: "votometrica", name: "Votométrica", url: "https://www.votometrica.com", desc: "Real-time election intelligence with precinct-level maps." },
      { id: "videoremixes", name: "VR Remixes Pack", url: "https://videoremixespacks.com", desc: "Record pool for DJs: audio, video and karaoke by subscription." },
      { id: "wfacturas", name: "WFacturas", url: "https://wfacturas.com", desc: "CFDI invoicing and stamping with self-invoicing." },
      { id: "realdeal", name: "RealDeal", url: "https://www.realdealjc.com", desc: "Buy-and-sell marketplace across several countries." },
      { id: "entrify", name: "Entrify", url: "https://www.entrify.mx", desc: "Identity- and QR-based physical access control." },
    ],
  },
  experience: {
    label: "03 / EXPERIENCE",
    title: "Track record",
    items: [
      {
        period: "OCT 2026 — NOW",
        company: "Rocket Code",
        role: "Tech Lead",
        summary: "I lead the development of platforms for Quálitas as part of the Pink Elephant team: digital credit (SICRED) and government account management (SGCG), from architecture through delivery.",
        tech: "Java 21 · Spring Boot · Angular · Oracle · Terraform · GCP",
      },
      {
        period: "NOV 2025 — NOV 2026",
        company: "Rocket Code",
        role: "Senior Full Stack · assigned to Promass",
        summary: "Backend and frontend of a multi-tenant insurance platform for Liverpool and Suburbia: NestJS microservices (message-driven payments, RPC with correlationId, atomic transactions), the React web app and legacy logic analysis.",
        tech: "NestJS · React · RabbitMQ · Redis · Prisma · SQL Server · Docker",
      },
      {
        period: "DEC 2023 — NOV 2025",
        company: "INOWU Development",
        role: "Full Stack Developer",
        summary: "Web applications and REST APIs; synchronization between legacy systems and cloud platforms through automated processes.",
        tech: "React · Next.js · NestJS · PostgreSQL",
      },
      {
        period: "MAY 2023 — DEC 2024",
        company: "IGRTEC",
        role: "React Native Lead · previously React Native Developer",
        summary: "I joined as a developer (internship, May–Sep 2023) and moved up to lead the mobile department: best practices, code review and performance of cross-platform apps.",
        tech: "React Native · TypeScript · Git",
      },
      {
        period: "2026 — NOW",
        company: "Independent",
        role: "Full product for a client",
        summary: "Online store and operations consoles for Punto Textil Mayoreo, from the database to deployment.",
        tech: "NestJS · Next.js · PostgreSQL · Prisma",
      },
    ],
  },
  stack: {
    label: "04 / STACK",
    title: "What I build with",
    groups: [
      { title: "Backend", items: ["NestJS", "Spring Boot", "Node.js", "Java 21", "REST · OpenAPI", "WebSockets"] },
      { title: "Frontend", items: ["React 19", "Next.js 16", "Angular", "React Native", "TypeScript", "Tailwind"] },
      { title: "Data & messaging", items: ["PostgreSQL", "SQL Server", "Oracle", "Prisma", "RabbitMQ", "Redis · BullMQ"] },
      { title: "Infra & quality", items: ["Docker", "Terraform", "GCP", "GitLab CI", "GitHub Actions", "Keycloak"] },
    ],
    marquee: [
      "Clean Architecture", "Hexagonal", "DDD", "Microservices",
      "Payments", "Multi-tenant", "Event-driven", "Legacy → Cloud",
    ],
  },
  credentials: {
    education: {
      label: "EDUCATION",
      degree: "Bachelor's Degree in Computer Systems Engineering (Ingeniería en Sistemas Computacionales)",
      school: "Tecnológico Nacional de México, Campus Hermosillo",
      period: "Aug 2017 – Dec 2024",
      status: "Graduated",
    },
    certs: {
      label: "CERTIFICATIONS",
      title: "3 Microsoft · LinkedIn, 16 DevTalles",
      desc: "NestJS, React, Next.js, TypeScript, OpenAI, generative AI and more.",
      open: "See all 19",
      close: "Hide certifications",
    },
    cv: {
      label: "CV · PDF · 2 PAGES",
      title: "The full CV",
      es: "Download (ES)",
      en: "Download (EN)",
    },
  },
  certifications: {
    title: "All 19 certifications",
    subtitle: "Continuous learning and certifications backing my technical expertise.",
    button: "View certificate",
    close: "Close",
    providers: [
      {
        provider: "Microsoft",
        certifications: [
          {
            name: "Generative AI Professional Essentials, by Microsoft and LinkedIn",
            description:
              "Learn the fundamentals of generative AI (LLMs, prompts, risks, and ethics) and how to apply it in your work with tools like Microsoft Copilot to automate tasks and boost creativity.",
            technologies: ["Artificial Intelligence", "Generative AI"],
            url: "https://www.linkedin.com/learning/certificates/557f513e7ac29edaff10120c047fcaa20e14f49ad5cb22ada78fb992a133c298",
            image: "/certifications/KZfZAxN-1200.webp",
          },
          {
            name: "Microsoft and LinkedIn Systems Administration Career Essentials",
            description:
              "Overview of the SysAdmin role: managing on-premise and cloud environments, virtualization, storage, security, key tools, and career path.",
            technologies: ["System Administration"],
            url: "https://www.linkedin.com/learning/certificates/6102dccfffdf2a7957f2b873e9b085e337a12fb2e79240241ce644d998838a5d",
            image: "/certifications/j6bKiCz-1200.webp",
          },
          {
            name: "Professional Fundamentals of Software Development, by Microsoft and LinkedIn",
            description:
              "Software development fundamentals: computational thinking, data structures and flow control, programming principles and best practices applied to different languages.",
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
            name: "Modern JavaScript: A Guide to Mastering the Language",
            description:
              "From Zero to Advanced in Modern JavaScript: ES6+, Asynchrony, Modules, Patterns, and Best Practices for a Competitive Level in the Market.",
            technologies: ["JavaScript"],
            url: "https://cursos.devtalles.com/certificates/0ukjpjpu3m",
            image: "/certifications/G0ct8M7-1200.webp",
          },
          {
            name: "React: From Zero to Expert (Hooks and MERN)",
            description:
              "React 100% with Hooks: state, context, router, unit/integration testing, advanced patterns, and production-oriented MERN projects.",
            technologies: ["React", "Hooks", "Context API", "React Router", "Testing Library/Jest", "MongoDB", "Express", "Node", "Firebase", "Bootstrap", "CSS"],
            url: "https://cursos.devtalles.com/certificates/1tufqctqtl",
            image: "/certifications/uOyBwvP-1200.webp",
          },
          {
            name: "React PRO: Take your foundations to the next level",
            description:
              "Improve your React foundation with intermediate/advanced patterns, performance optimization, component composition, and best practices with Hooks.",
            technologies: ["PWA", "NPM", "Formik", "React"],
            url: "https://cursos.devtalles.com/certificates/6pal3nwfr8",
            image: "/certifications/WzpvI6C-1200.webp",
          },
          {
            name: "React: From Zero to Expert (updated edition)",
            description:
              "An update of the React course: revisits the fundamentals and moves to the practices the ecosystem uses today, with Hooks, component composition, and modern development patterns.",
            technologies: ["React", "Hooks", "TypeScript"],
            url: "https://cursos.devtalles.com/certificates/grfoac6egq",
            image: "/certifications/nssarnF-1200.webp",
          },
          {
            name: "TypeScript: Your Complete Guide and Handbook.",
            description:
              "TypeScript from start to finish: static typing, interfaces, generics, util types, compiler configuration, and use with modern frameworks.",
            technologies: ["Typescript"],
            url: "https://cursos.devtalles.com/certificates/hbll5frkg7",
            image: "/certifications/DgrWi3k-1200.webp",
          },
          {
            name: "OpenAI: Hands-on exercises and tutorials with React + NestJS",
            description:
              "Hands-on OpenAI integration: Node/NestJS consumption and React frontend for chat/completions, image generation/editing, TTS/STT audio, and assistants.",
            technologies: ["Nest", "React", "OpenAI API",],
            url: "https://cursos.devtalles.com/certificates/hmg7rnngij",
            image: "/certifications/vbdUQvc-1200.webp",
          },
          {
            name: "TanStack Query - A powerful asynchronous state manager.",
            description:
              "Professional use of TanStack Query for remote data: caching, invalidations, retries, background synchronization, SSR, and fetching patterns in React.",
            technologies: ["TanStack Query", "React"],
            url: "https://cursos.devtalles.com/certificates/irg3nsjnzj",
            image: "/certifications/3OZvkWV-1200.webp",
          },
          {
            name: "React Router: Declarative Navigation and Framework",
            description:
              "React Router as a library and as a framework: nested routes, loaders/actions, route protection, session management, and Docker deployment.",
            technologies: ["React Router", "React"],
            url: "https://cursos.devtalles.com/certificates/etbadnszea",
            image: "/certifications/kHXedJz-1200.webp",
          },
          {
            name: "Zustand: State Manager for React",
            description:
              "Lightweight state manager for React: typed stores, middleware, persistence, slices, and patterns to replace Redux/Context in common use cases.",
            technologies: ["Zustand", "React"],
            url: "https://cursos.devtalles.com/certificates/igzbv9zjly",
            image: "/certifications/dF9hMUJ-1200.webp",
          },
          {
            name: "Next.js: The React Framework for Production",
            description:
              "Next.js in its entirety: routing, data fetching, SSR/SSG, optimization, TypeScript, and exercises geared toward production-ready apps.",
            technologies: ["Next.js", "React"],
            url: "https://cursos.devtalles.com/certificates/f5vsw3jrvt",
            image: "/certifications/xKye8go-1200.webp",
          },
          {
            name: "GIT+GitHub: A complete version control system from scratch",
            description:
              "Professional version control with Git and GitHub: workflow, branches, PRs, issues, wikis, tokens, and team collaboration.",
            technologies: ["Git", "GitHub"],
            url: "https://cursos.devtalles.com/certificates/60yhalceu6",
            image: "/certifications/1TU18ZR-1200.webp",
          },
          {
            name: "GIT+GitHub: Version control from scratch",
            description:
              "Updated edition of the Git and GitHub course: version control from scratch, branches, workflow and team collaboration.",
            technologies: ["Git", "GitHub"],
            url: "https://cursos.devtalles.com/certificates/czd3qegrqn",
            image: "/certifications/aiHXphb-1200.webp",
          },
          {
            name: "Shadcn/ui: Accessible and customizable components",
            description:
              "Implementing shadcn/ui in Next.js projects: installation, component anatomy, and building a dashboard with Tailwind.",
            technologies: ["Tailwind", "Shadcn/UI"],
            url: "https://cursos.devtalles.com/certificates/ymsslzknzy",
            image: "/certifications/eYqQVQG-1200.webp",
          },
          {
            name: "Node.Js: From Zero to Expert",
            description:
              "Practical Node.js: CLI/HTTP/Express, Testing, Deployments, and Docker—from fundamentals to modern patterns and use cases.",
            technologies: ["Node", "Express", "WebSockets", "MongoDB", "PostgreSQL"],
            url: "https://cursos.devtalles.com/certificates/epjl1mza9y",
            image: "/certifications/94HoX2o-1200.webp",
          },
          {
            name: "Nest: Scalable backend development with Node",
            description:
              "NestJS from zero to production: modules, dependency injection, guards/interceptors, websockets, Docker, and backend deployment.",
            technologies: ["Nest", "TypeORM", "WebSockets", "Typescript", "PostgreSQL", "Docker"],
            url: "https://cursos.devtalles.com/certificates/bcdvt6t2hd",
            image: "/certifications/ylYZO0S-1200.webp",
          },
          {
            name: "NestJs + Reports: Generate PDFs from Node",
            description:
              "Generating PDF reports with NestJS: PdfMake, Chart.js, tables, QR codes, reusable styles, HTML→PDF, and database connection (Prisma/PostgreSQL).",
            technologies: ["Nest", "PostgreSQL"],
            url: "https://cursos.devtalles.com/certificates/a6dki5q26m",
            image: "/certifications/OadreRP-1200.webp",
          },
        ],
      },
    ],
  },
  contact: {
    label: "05 / CONTACT",
    title: "Shall we build something?",
    text: "Backends that don't fall over, integrations with legacy systems and complete products end to end. In person in Hermosillo or remote across Mexico and the US. I reply within a day.",
    linkedin: "LinkedIn",
    github: "GitHub",
    formTitle: "Or write to me from here",
    formSubtitle: "Tell me what you need and I'll get back to you with a proposal.",
    namePlaceholder: "Name",
    emailPlaceholder: "Email",
    subjectPlaceholder: "Subject",
    messagePlaceholder: "Message",
    required: "required",
    sendButton: "Send message",
    sending: "Sending…",
    toastSuccess: "Message sent successfully!",
    toastError: "Could not send the message. Please try again later.",
    errors: {
      name: "Your name is too short",
      email: "Invalid email",
      subject: "200 characters max",
      message: "Tell me a bit more (10 characters min.)",
    },
  },
  footer: {
    rights: "Fernando Ibarra · Hermosillo, MX",
    backToTop: "Back to top",
  },
}
