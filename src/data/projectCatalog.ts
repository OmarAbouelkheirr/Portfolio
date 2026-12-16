import { projects as baseProjects } from './portfolioData.ts'
import type { Project, ProjectDetail } from './portfolioData.ts'
import { baleghCoverImage, baleghScreenshots } from './baleghImages.ts'
import { howToTrainAICoverImage, howToTrainAIScreenshots } from './howToTrainAIImages.ts'
import { getProjectCoverImage, getProjectScreenshots, type ProjectScreenshot } from './projectImages.ts'

export interface ContributionGroup {
  area: string
  items: string[]
}

export interface FeatureGroup {
  group: string
  items: string[]
}

export interface ArchitectureNode {
  name: string
  detail: string
  badge?: string
}

export interface ArchitectureLayer {
  label: string
  nodes: ArchitectureNode[]
}

export interface ArchitectureDiagramData {
  summary: string
  layers: ArchitectureLayer[]
}

export interface EngineeringDecision {
  title: string
  context: string
  constraint: string
  decision: string
  reasoning: string
  tradeoffs: string
  outcome?: string
}

export interface TechnicalChallenge {
  title: string
  difficulty: string
  approach: string
  solution: string
  outcome: string
}

export interface ResultsAndLessons {
  results: string[]
  lessons: string[]
}

export interface ProjectPreviewBlueprint {
  eyebrow: string
  title: string
  subtitle: string
  layers: Array<{
    label: string
    items: string[]
  }>
  footerMeta: string[]
}

export interface PortfolioProjectDetail extends ProjectDetail {
  features?: string[]
  contributions?: ContributionGroup[]
  featureGroups?: FeatureGroup[]
  architectureDiagram?: ArchitectureDiagramData
  decisions?: EngineeringDecision[]
  structuredChallenges?: TechnicalChallenge[]
  resultsAndLessons?: ResultsAndLessons
}

export interface PortfolioProject extends Omit<Project, 'detail'> {
  featuredOrder?: number
  productType?: string
  status?: string
  roleShort?: string
  highlights?: string[]
  featuredTags?: string[]
  previewBlueprint?: ProjectPreviewBlueprint
  detail: PortfolioProjectDetail
}

const taqyeemProject: PortfolioProject = {
  id: 'taqyeem',
  title: 'Taqyeem',
  category: 'Web & SaaS',
  productType: 'Multi-Tenant Assessment SaaS',
  status: 'Production-Ready Full-Stack System',
  year: '2026',
  featured: true,
  featuredOrder: 1,
  roleShort: 'Full-Stack & Product Engineer',
  tags: ['.NET 10', 'Angular 22', 'PostgreSQL', 'Flutter', 'SignalR', 'MCP Server', 'Docker', 'Caddy'],
  featuredTags: ['.NET 10', 'Angular 22', 'PostgreSQL', 'Flutter', 'Docker'],
  summary:
    'An Arabic-first multi-tenant assessment platform that enables teachers to manage question banks, publish exams, track student performance, and deliver protected Android exams.',
  highlights: [
    'Multi-Tenant Architecture & Tenant Isolation',
    'Protected Android Exam Delivery (Flutter + FLAG_SECURE)',
    'Real-Time Notifications via SignalR',
    'AI-Assisted Teacher Workflows via Scoped MCP Server',
    'Continuous PostgreSQL Backup & Recovery (pgBackRest + S3)',
  ],
  previewBlueprint: {
    eyebrow: 'Verified System Topology',
    title: 'Multi-Tenant Assessment Platform',
    subtitle: 'Web Workspace · Protected Android Companion · Teacher MCP',
    layers: [
      {
        label: 'Clients & Surfaces',
        items: ['Angular 22 RTL Web', 'Flutter Android Companion', 'Guardian Portal (/parent)', 'AI Clients (Teacher MCP)'],
      },
      {
        label: 'Application Core (.NET 10)',
        items: ['Tenant Isolation & Auth', 'Question Banks & Equations', 'Exam Lifecycle & Grading', 'SignalR Real-Time Hub'],
      },
      {
        label: 'Data & Operations',
        items: ['PostgreSQL + Unique Session Index', 'Caddy Auto-HTTPS', 'Docker Compose', 'pgBackRest WAL → S3'],
      },
    ],
    footerMeta: ['ASP.NET Core 10', 'PostgreSQL', 'Streamable HTTP MCP', 'FLAG_SECURE'],
  },
  detail: {
    overview:
      'Taqyeem is a full-stack, multi-tenant Arabic-first assessment SaaS platform built for teachers, students, guardians, and platform administrators. It brings question bank authoring, assessment lifecycle management, automatic grading and analytics, mistake-based practice, AI client integration via a scoped Teacher MCP server, and a native Android protected-exam companion into one unified system.',
    problem:
      'Teachers running Arabic assessments often juggle disconnected tools for writing math and chemistry equations, organizing question banks by grade, distributing timed exams, sharing progress with guardians, and deterring screen capture on mobile—while still needing strict separation between each teacher workspace.',
    solution:
      'A multi-tenant ASP.NET Core 10 and PostgreSQL backend paired with an Angular 22 RTL web workspace, SignalR real-time notifications, a stateless Streamable HTTP MCP server for AI-assisted teacher workflows, and a Flutter Android companion app using short-lived hashed handoff tickets and FLAG_SECURE for protected exams—deployed via Docker Compose behind Caddy with pgBackRest S3 WAL archiving.',
    role:
      'Full-Stack & Product Engineer: architected the multi-tenant .NET 10 backend, PostgreSQL schema, authentication and authorization schemes, Teacher MCP server, Angular 22 RTL web platform, Flutter Android protected-exam companion, and containerized production deployment.',
    contributions: [
      {
        area: 'Backend Engineering & Architecture',
        items: [
          'Architected the multi-tenant ASP.NET Core 10 API isolating Platform Admin, Teacher, Student, and Guardian flows.',
          'Implemented three distinct auth surfaces: web JWT sessions, revocable Teacher MCP Bearer tokens, and isolated MobileExam session tokens.',
          'Built the stateless Streamable HTTP Teacher MCP server enabling AI assistants to manage questions, exams, and analytics within teacher permissions.',
          'Added real-time notification delivery and platform announcements over SignalR.',
        ],
      },
      {
        area: 'Database Design & Reliability',
        items: [
          'Designed the PostgreSQL schema for multi-tenant question banks, folders, tags, published exams, attempts, and guardian inquiry codes.',
          'Enforced race-safe single active protected-exam sessions via filtered unique indexes and 60-second SHA-256 hashed handoff tickets.',
          'Configured continuous PostgreSQL WAL archiving and point-in-time recovery to S3 using pgBackRest.',
        ],
      },
      {
        area: 'Frontend & Mobile Development',
        items: [
          'Built the Arabic-first Angular 22 RTL web workspace with shared design-token enforcement and bidirectional MathLive/KaTeX/mhchem equation authoring.',
          'Developed the Flutter Android protected-exam companion integrating HTTPS App Links, QR handoff, and Android FLAG_SECURE screen capture mitigation.',
        ],
      },
      {
        area: 'Infrastructure & Verification',
        items: [
          'Packaged the production stack with non-root Docker Compose containers, internal database networking, and Caddy automatic HTTPS.',
          'Added Playwright visual and end-to-end verification across core user flows.',
        ],
      },
    ],
    stack: [
      '.NET 10',
      'ASP.NET Core 10',
      'Entity Framework Core',
      'PostgreSQL',
      'SignalR',
      'Angular 22',
      'TypeScript',
      'KaTeX & MathLive',
      'Flutter',
      'Android App Links',
      'Streamable HTTP MCP',
      'Docker Compose',
      'Caddy',
      'pgBackRest',
      'Playwright',
    ],
    features: [
      'Multi-tenant teacher workspaces with self-registration onboarding, trial management, and platform-admin provisioning',
      'Grade-linked question banks, folders, tags, difficulty levels, CSV preview/import, and automatic filtered quiz generation',
      'Rich equation authoring and rendering using MathLive, KaTeX, LaTeX, and mhchem formulas',
      'Full assessment lifecycle: scheduling, timers, shuffling, attempt/result visibility policies, public links/codes, and QR sharing',
      'Automatic grading, question accuracy analytics, Excel-compatible CSV export, and student mistake-review practice mode',
      'Guardian inquiry portal (/parent) using shareable and rotatable student inquiry codes without exposing unreleased scores',
      'Stateless Streamable HTTP Teacher MCP server with scoped, revocable Bearer tokens for AI-assisted question, quiz, and analytics workflows',
      'Protected Exam Mode with Flutter Android companion, FLAG_SECURE screen capture mitigation, 60-second SHA-256 hashed handoff tickets, and isolated MobileExam sessions',
      'Real-time notification inbox via SignalR with feature-gated scheduling and platform announcements',
    ],
    featureGroups: [
      {
        group: 'Multi-Tenancy & Authoring',
        items: [
          'Teacher workspaces with self-registration onboarding, trial management, and platform-admin provisioning.',
          'Grade-linked question banks with folders, tags, difficulty levels, CSV preview/import, and filtered exam generation.',
          'Bidirectional equation authoring and rendering via MathLive, KaTeX, LaTeX, and mhchem.',
        ],
      },
      {
        group: 'Assessment Lifecycle & Analytics',
        items: [
          'Scheduling, server-enforced timers, question/option shuffling, attempt/result visibility policies, and link/code/QR sharing.',
          'Automatic grading, question accuracy analytics, Excel-compatible CSV export, and student mistake-review practice.',
          'Guardian inquiry portal (/parent) with rotatable student inquiry codes that respect result-release policies.',
        ],
      },
      {
        group: 'Protected Mobile Exams & AI Integration',
        items: [
          'Flutter Android companion with FLAG_SECURE, HTTPS App Links, QR handoff, and 60-second single-use hashed tickets.',
          'Stateless Streamable HTTP Teacher MCP server with scoped, revocable Bearer tokens for AI-assisted teacher workflows.',
          'Real-time SignalR notifications and platform-wide announcements.',
        ],
      },
    ],
    architecture: [
      'Multi-tenant ASP.NET Core 10 API with role/tenant isolation across Platform Admin, Teacher, Student, and Guardian flows',
      'Angular 22 Arabic-first RTL frontend with shared design-token enforcement, KaTeX/MathLive formula editor, and SignalR client',
      'Stateless Streamable HTTP MCP endpoint authenticated via scoped, revocable Teacher Bearer tokens',
      'Flutter Android companion using HTTPS App Links, QR handoff, single-use hashed tickets, and filtered unique PostgreSQL session index',
      'Production Docker Compose stack behind Caddy automatic HTTPS, with PostgreSQL continuous WAL archiving to S3 via pgBackRest',
    ],
    architectureDiagram: {
      summary:
        'Four entry surfaces connect to a single multi-tenant ASP.NET Core 10 API behind Caddy, backed by PostgreSQL with continuous WAL archiving to S3.',
      layers: [
        {
          label: 'Client Surfaces',
          nodes: [
            { name: 'Angular 22 Web App', detail: 'Arabic-first RTL workspace, KaTeX/MathLive editor, SignalR inbox', badge: 'Web' },
            { name: 'Flutter Android App', detail: 'Protected Exam Mode, FLAG_SECURE, App Links & QR handoff', badge: 'Mobile' },
            { name: 'AI MCP Clients', detail: 'Teacher workflows via stateless Streamable HTTP MCP', badge: 'MCP' },
          ],
        },
        {
          label: 'Edge & API Core',
          nodes: [
            { name: 'Caddy Reverse Proxy', detail: 'Automatic HTTPS termination and routing to containerized services', badge: 'Edge' },
            { name: 'ASP.NET Core 10 API', detail: 'Tenant isolation, Web JWT / MCP Bearer / MobileExam auth, Exam & Question domains', badge: 'Backend' },
            { name: 'SignalR Hub', detail: 'Real-time notification inbox and scheduled announcements', badge: 'Real-Time' },
          ],
        },
        {
          label: 'Persistence & Recovery',
          nodes: [
            { name: 'PostgreSQL', detail: 'Tenant-scoped relational store + filtered unique active MobileExam session index', badge: 'Database' },
            { name: 'pgBackRest → S3', detail: 'Continuous WAL archiving and automated backup recovery pipeline', badge: 'DR' },
          ],
        },
      ],
    },
    decisions: [
      {
        title: 'Separate Authentication Schemes for Web, Teacher MCP, and Protected Mobile Exams',
        context: 'Taqyeem exposes teacher authoring in the browser, AI tool access via MCP, and locked-down exam sessions on Android.',
        constraint: 'Reusing general web JWTs across AI clients or mobile exam sessions would widen blast radius and complicate revocation.',
        decision: 'Separated authentication into web JWTs, scoped revocable Teacher MCP Bearer tokens, and short-lived isolated MobileExam sessions exchanged from 60-second SHA-256 hashed handoff tickets.',
        reasoning: 'Each client surface receives only the permissions and lifetime it needs, and teachers can revoke AI tokens without invalidating their web sessions.',
        tradeoffs: 'Requires maintaining multiple authentication schemes and explicit policy boundaries in ASP.NET Core rather than a single token handler.',
        outcome: 'Clear tenant and role boundaries across browser, AI tool, and protected-exam channels.',
      },
      {
        title: 'Database-Enforced Single Active Session for Protected Android Exams',
        context: 'Students hand off from the web or QR code into the Flutter Android companion to take protected exams.',
        constraint: 'Concurrent ticket redemptions or reconnects could otherwise create duplicate active sessions or lose saved answers.',
        decision: 'Paired single-use 60-second hashed handoff tickets with a filtered unique index in PostgreSQL for active MobileExam sessions while keeping server-side deadlines authoritative.',
        reasoning: 'Enforcing uniqueness at the database layer prevents race conditions that in-memory checks miss under concurrent requests.',
        tradeoffs: 'Session recovery and handoff flows must explicitly handle conflict states and resume existing valid attempts cleanly.',
      },
      {
        title: 'Stateless Streamable HTTP MCP Endpoint for Teacher AI Workflows',
        context: 'Teachers spend significant time authoring questions, tagging banks, and reviewing exam analytics.',
        constraint: 'Integrating AI assistants directly into the platform without coupling to a single LLM vendor or holding sticky server sessions.',
        decision: 'Exposed a stateless Streamable HTTP MCP server inside the backend authenticated by scoped Teacher Bearer tokens.',
        reasoning: 'Stateless HTTP fits containerized deployments cleanly while letting any compatible MCP client operate strictly within the teacher’s tenant scope.',
        tradeoffs: 'Every tool invocation must re-validate tenant scope and permissions against the database rather than relying on long-lived session state.',
      },
      {
        title: 'Continuous PostgreSQL WAL Archiving with pgBackRest to S3',
        context: 'Question banks, published exams, and student grading records are business-critical data that cannot rely on ad-hoc dumps.',
        constraint: 'Needed automated, repeatable recovery without complex managed-database lock-in inside a Docker Compose deployment.',
        decision: 'Integrated pgBackRest with continuous WAL archiving to S3 alongside non-root containers and internal database networking.',
        reasoning: 'WAL archiving narrows potential data loss windows compared to periodic logical dumps while keeping backups off-host.',
        tradeoffs: 'Adds backup configuration, credential management, and restore verification as operational responsibilities.',
      },
    ],
    structuredChallenges: [
      {
        title: 'Multi-Surface Tenant & Authorization Isolation',
        difficulty: 'Tenant boundaries had to hold consistently across four user roles and three separate authentication mechanisms (Web JWT, Teacher MCP Bearer, and MobileExam tokens).',
        approach: 'Centralized tenant context resolution and scoped authorization policies per endpoint group.',
        solution: 'Enforced strict tenant and role checks across Platform Admin, Teacher, Student, and Guardian endpoints, including rotatable guardian inquiry codes that never expose unreleased scores.',
        outcome: 'Consistent access boundaries across web, guardian lookup, AI MCP tools, and mobile exam sessions.',
      },
      {
        title: 'Race-Safe Protected Exam Handoff & Session Recovery',
        difficulty: 'Switching from browser/QR to the Flutter Android app over unstable mobile networks risks double-redemption, dropped answers, or clock skew.',
        approach: 'Treated the server and PostgreSQL as the single source of truth for deadlines and active session state.',
        solution: 'Combined 60-second SHA-256 hashed single-use handoff tickets, a filtered unique PostgreSQL index for active MobileExam sessions, and server-side deadline tracking.',
        outcome: 'Protected exam handoffs remain race-safe while preserving saved student answers during recovery.',
      },
      {
        title: 'Bidirectional Arabic RTL Layout with LTR Scientific Equations',
        difficulty: 'Math and chemistry formulas (LaTeX/mhchem) read left-to-right inside right-to-left Arabic exam prose, which frequently breaks cursor behavior and layout alignment.',
        approach: 'Isolated equation authoring and rendering regions with explicit directionality and shared design tokens.',
        solution: 'Integrated MathLive and KaTeX with mhchem inside the Angular 22 RTL workspace and verified layouts with Playwright.',
        outcome: 'Teachers can author and students can read Arabic assessments with embedded mathematical and chemical notation cleanly.',
      },
    ],
    challenges: [
      'Enforcing strict tenant and role isolation across web JWTs, Teacher MCP Bearer tokens, and dedicated MobileExam session tokens',
      'Designing race-safe single-session protected exam ticket redemption and recovery without losing saved student answers or server deadlines',
      'Supporting bidirectional Arabic RTL layouts alongside left-to-right KaTeX/MathLive mathematical and chemical formulas',
      'Hardening production deployment with non-root containers, internal database networking, automated pgBackRest backups, and Playwright visual/E2E verification',
    ],
    resultsAndLessons: {
      results: [
        'Delivered a complete multi-tenant assessment platform spanning Angular 22 web, ASP.NET Core 10 API, Flutter Android companion, and Streamable HTTP MCP server.',
        'Hardened deployment with non-root Docker containers, Caddy automatic HTTPS, internal PostgreSQL networking, pgBackRest S3 WAL archiving, and Playwright verification.',
      ],
      lessons: [
        'Separating authentication schemes per client surface keeps security boundaries explicit and easier to audit as new clients (like MCP or mobile) are added.',
        'Enforcing critical invariants—such as single active exam sessions—in PostgreSQL eliminates whole classes of concurrency bugs.',
      ],
    },
    screenshots: [],
  },
}

const baleghProject: PortfolioProject = {
  id: 'balegh',
  title: 'Balegh',
  category: 'Web & SaaS',
  productType: 'Production Learning Management System',
  status: 'Live Production',
  year: '2026',
  featured: true,
  featuredOrder: 2,
  roleShort: 'Product & Full-Stack Engineer',
  tags: ['.NET 10', 'Angular 20', 'PostgreSQL', 'Redis', 'Docker', 'AWS', 'SSR', 'NSwag', 'Ansible'],
  featuredTags: ['.NET 10', 'Angular 20 SSR', 'PostgreSQL', 'Redis', 'AWS'],
  summary:
    'Live Arabic-first LMS for Qudrat and Tahsili exam preparation, combining structured courses, protected learning content, quizzes, permission-based administration, and AWS infrastructure.',
  demoUrl: 'https://balegh-academy.com/',
  highlights: [
    'ASP.NET Core 10 Modular Monolith Architecture',
    'Permission-Based RBAC & Rotating Refresh Token Auth',
    'Protected Educational Content & Stable Quiz History',
    'Redis Caching, Rate Limiting & Angular 20 SSR',
    'Dockerized AWS EC2, S3, Nginx & Ansible Deployment',
  ],
  detail: {
    overview:
      'Balegh is a live Arabic-first learning platform built for Qudrat quantitative/verbal and Tahsili preparation. It brings the public course catalog, student learning experience, course administration, quizzes, files, access management, and operational tooling into one production system.',
    problem:
      'The platform needed to deliver structured Arabic learning content with a strong RTL experience while keeping lessons, files, quizzes, results, and administrative operations secure and manageable—and it had to operate reliably as a real public production product.',
    solution:
      'A single-tenant modular-monolith backend built with ASP.NET Core 10 and PostgreSQL, paired with an Angular 20 SSR/hydrated frontend. Redis supports caching and rate-limiting concerns, NSwag keeps the frontend API client aligned with the backend contract, and the production stack runs in Docker behind Nginx on AWS with S3-backed file storage.',
    role:
      'Product & Full-Stack Engineer: designed the backend architecture and domain workflows, implemented authentication, permission-based authorization, learning and administration APIs, database persistence, and production infrastructure, while also building the Angular frontend, Arabic-first RTL user experience, student and admin workflows, SSR/hydration, and frontend-backend integration.',
    contributions: [
      {
        area: 'Backend Engineering & Architecture',
        items: [
          'Designed the ASP.NET Core 10 Modular Monolith split into Identity, Student, Admin, Notifications, and Background Jobs modules.',
          'Implemented student and admin authentication using ASP.NET Core Identity, JWT access tokens, rotating refresh-token sessions, and permission-based Owner/Admin/Student authorization.',
          'Built domain APIs for structured course catalogs, protected lessons and files, persisted quiz attempts, historical results, and manual course-access activation.',
        ],
      },
      {
        area: 'Database & Caching',
        items: [
          'Modeled PostgreSQL persistence through Entity Framework Core for courses, sections, lessons, quiz attempts, and access rules.',
          'Integrated Redis for distributed caching, API rate-limiting state, and operational coordination.',
        ],
      },
      {
        area: 'Frontend Integration & SSR',
        items: [
          'Built the Arabic-first RTL Angular 20 frontend with standalone components, Server-Side Rendering (SSR), and hydration for public pages.',
          'Automated Angular API client generation from the backend OpenAPI contract using NSwag to prevent schema drift.',
        ],
      },
      {
        area: 'Infrastructure & Deployment',
        items: [
          'Provisioned and deployed the containerized Docker Compose stack on AWS EC2 behind Nginx using Ansible.',
          'Configured Amazon S3 for production media and protected learning file storage.',
        ],
      },
    ],
    stack: [
      '.NET 10',
      'ASP.NET Core 10',
      'Entity Framework Core',
      'PostgreSQL',
      'Redis',
      'ASP.NET Core Identity',
      'JWT + Refresh Tokens',
      'Angular 20',
      'TypeScript',
      'Angular SSR & Hydration',
      'SCSS',
      'NSwag',
      'Docker Compose',
      'Nginx',
      'AWS EC2',
      'Amazon S3',
      'Ansible',
    ],
    features: [
      'Arabic-first, fully RTL public and student learning experience',
      'Course catalog with structured sections, lessons, files, and protected learning content',
      'Quiz workflows with persisted attempts and stable historical results',
      'Student authentication with JWT access tokens and rotating refresh-token sessions',
      'Permission-based roles for Owner, Admin, and Student responsibilities',
      'Administrative course and content management workflows',
      'Manual course-access activation with a WhatsApp-based subscription/contact flow',
      'Redis-backed caching and API rate limiting',
      'Generated Angular API clients from the backend OpenAPI contract using NSwag',
      'Server-side rendering and hydration for fast public-facing Angular pages',
      'Production file storage through Amazon S3',
      'Containerized AWS deployment behind Nginx with Ansible-based server provisioning',
    ],
    featureGroups: [
      {
        group: 'Learning & Assessment Experience',
        items: [
          'Arabic-first RTL public course catalog and structured student learning paths (sections, lessons, protected files).',
          'Quiz workflows with persisted attempts and stable historical result records.',
          'Manual course-access activation paired with a WhatsApp-based subscription/contact flow.',
        ],
      },
      {
        group: 'Security & Administration',
        items: [
          'JWT access tokens paired with rotating refresh-token sessions without storing long-lived credentials in browser storage.',
          'Permission-based Owner, Admin, and Student roles protecting lessons, files, quizzes, and admin operations.',
          'Administrative workflows for managing courses, content, and student access.',
        ],
      },
      {
        group: 'Performance & Operations',
        items: [
          'Angular 20 SSR and hydration for public-facing pages and faster initial rendering.',
          'Redis-backed caching and API rate limiting alongside NSwag-generated API clients.',
          'Docker Compose deployment on AWS EC2 behind Nginx with Amazon S3 storage and Ansible provisioning.',
        ],
      },
    ],
    architecture: [
      'ASP.NET Core 10 modular monolith split into Identity, Student, Admin, Notifications, and Background Jobs modules',
      'PostgreSQL persistence through Entity Framework Core with ASP.NET Core Identity for users and roles',
      'Angular 20 application with SSR, hydration, standalone components, and generated NSwag API clients',
      'Redis for distributed caching, rate-limit state, and operational coordination',
      'Docker Compose deployment on AWS EC2 behind Nginx, with S3 used for platform files and media',
    ],
    architectureDiagram: {
      summary:
        'Nginx fronts an Angular 20 SSR web tier and an ASP.NET Core 10 Modular Monolith API running in Docker on AWS EC2, backed by PostgreSQL, Redis, and Amazon S3.',
      layers: [
        {
          label: 'Edge & Frontend',
          nodes: [
            { name: 'Nginx Reverse Proxy', detail: 'Routes public SSR traffic and API requests on AWS EC2', badge: 'Edge' },
            { name: 'Angular 20 (SSR + Hydration)', detail: 'Arabic-first RTL UI with NSwag-generated strongly typed API clients', badge: 'Web' },
          ],
        },
        {
          label: 'ASP.NET Core 10 Modular Monolith',
          nodes: [
            { name: 'Identity & RBAC', detail: 'ASP.NET Core Identity, JWT, rotating refresh tokens, permission policies', badge: 'Module' },
            { name: 'Student & Admin', detail: 'Course catalog, protected lessons/files, quizzes, manual enrollment workflows', badge: 'Module' },
            { name: 'Notifications & Jobs', detail: 'Operational notifications and background processing', badge: 'Module' },
          ],
        },
        {
          label: 'Data, Cache & Storage',
          nodes: [
            { name: 'PostgreSQL', detail: 'Primary relational store via Entity Framework Core', badge: 'Database' },
            { name: 'Redis', detail: 'Distributed caching and API rate-limiting state', badge: 'Cache' },
            { name: 'Amazon S3', detail: 'Production storage for course media and learning files', badge: 'Storage' },
          ],
        },
      ],
    },
    decisions: [
      {
        title: 'Modular Monolith Over Microservices',
        context: 'Balegh spans Identity, Student learning, Admin content management, Notifications, and Background Jobs.',
        constraint: 'As a production LMS operated without a large platform team, distributed services would add deployment, networking, and transaction overhead.',
        decision: 'Structured the ASP.NET Core 10 backend as a single-tenant Modular Monolith with clear internal module boundaries.',
        reasoning: 'Preserves clean separation of domain responsibilities and strong ACID transactions in PostgreSQL while keeping deployment and debugging simple.',
        tradeoffs: 'Modules scale together within one deployable unit and require discipline to avoid cross-module coupling.',
        outcome: 'Shipped and operated cleanly in production on AWS EC2 with Docker Compose.',
      },
      {
        title: 'Redis for Caching and API Rate Limiting',
        context: 'Public catalog pages and authenticated API endpoints need predictable response times and protection against abusive traffic.',
        constraint: 'In-memory rate limiting and caching do not survive container restarts or share state cleanly across processes.',
        decision: 'Introduced Redis as the shared backing store for caching, API rate-limiting state, and operational coordination.',
        reasoning: 'Offloads repeated read queries from PostgreSQL and keeps rate-limit counters fast and centralized.',
        tradeoffs: 'Requires explicit cache invalidation when admins update courses or permissions, plus operating an additional container.',
      },
      {
        title: 'Angular 20 SSR & Hydration with NSwag Client Generation',
        context: 'Balegh’s public course catalog and landing pages are the primary discovery entry point for Arabic-speaking students.',
        constraint: 'Client-only SPAs delay first meaningful content and hurt search discoverability, while rapid API changes risk frontend contract bugs.',
        decision: 'Enabled Angular 20 Server-Side Rendering with hydration for public pages and generated TypeScript API clients from OpenAPI via NSwag.',
        reasoning: 'SSR improves public page load speed and SEO, while generated clients catch backend-to-frontend contract mismatches at build time.',
        tradeoffs: 'SSR requires browser-safe guards in Angular code and adds a server rendering process to the Docker deployment.',
        outcome: 'Fast public Arabic pages and synchronized full-stack API contracts during active development.',
      },
    ],
    structuredChallenges: [
      {
        title: 'Consistent Authorization Across Protected Content & Admin Operations',
        difficulty: 'Courses contain mixed public previews and protected lessons, files, quizzes, and results that must stay strictly gated by enrollment and role permissions.',
        approach: 'Centralized permission policies across Owner, Admin, and Student roles rather than relying on ad-hoc controller checks.',
        solution: 'Enforced permission-based authorization and enrollment verification on every protected lesson, file, quiz attempt, and admin mutation endpoint.',
        outcome: 'Protected educational assets and administrative actions remain consistently guarded across the API.',
      },
      {
        title: 'Secure Token Rotation Without Long-Lived Browser Credentials',
        difficulty: 'Keeping students signed in smoothly while avoiding long-lived tokens exposed in browser storage.',
        approach: 'Separated short-lived access tokens from rotating server-tracked refresh sessions.',
        solution: 'Implemented JWT access tokens paired with rotating refresh-token sessions integrated with ASP.NET Core Identity.',
        outcome: 'Reduced credential exposure window while preserving a seamless learning experience.',
      },
      {
        title: 'Keeping Frontend & Backend Contracts Synchronized During Rapid Iteration',
        difficulty: 'Frequent domain updates across courses, quizzes, and admin screens made hand-maintained TypeScript DTOs error-prone.',
        approach: 'Made the ASP.NET Core OpenAPI specification the single source of truth.',
        solution: 'Automated Angular API client generation via NSwag directly from the backend OpenAPI contract.',
        outcome: 'Contract mismatches surface immediately as TypeScript compile errors instead of runtime failures.',
      },
    ],
    challenges: [
      'Building a polished Arabic-first RTL experience across public, student, and admin workflows',
      'Keeping authorization enforced consistently for protected lessons, files, quizzes, results, and admin operations',
      'Designing secure access-token and refresh-token rotation without exposing long-lived credentials to browser storage',
      'Keeping the frontend/backend contract synchronized while the product evolved quickly',
      'Hardening the application and infrastructure for an actual public production launch',
    ],
    resultsAndLessons: {
      results: [
        'Launched and operated live in production at balegh-academy.com on AWS EC2 with Docker Compose, Nginx, Ansible provisioning, and Amazon S3.',
        'Delivered full Arabic-first RTL public catalog, student learning/quiz workflows, and permission-based administration in one unified platform.',
      ],
      lessons: [
        'Automated API client generation (NSwag) pays for itself immediately on fast-moving full-stack products.',
        'Treating deployment automation (Docker Compose + Ansible) as a first-class part of development makes production hardening repeatable.',
      ],
    },
    screenshots: [],
  },
}

const nabraProject: PortfolioProject = {
  id: 'nabra',
  title: 'Nabra',
  category: 'AI & ML',
  productType: 'Offline On-Device AI Android App',
  status: 'Open Source · Offline Android APK',
  year: '2026',
  featured: true,
  featuredOrder: 3,
  roleShort: 'ML & Mobile Software Engineer',
  tags: ['Flutter', 'On-Device AI', 'Sherpa ONNX', 'CAM++', 'ResNet34', 'Conformer-CTC', 'RBF-SVM', 'Python'],
  featuredTags: ['Flutter', 'Sherpa ONNX', 'CAM++ / ResNet34', 'Conformer-CTC', 'Python'],
  summary:
    '100% offline Android app that identifies Quran reciters and exact recited Surahs & Ayahs on-device using fused speaker embeddings, INT8 speech recognition, and Quranic text alignment.',
  videoUrl: 'https://drive.google.com/file/d/1Li4O_cZ82DCyJn3Tnwp_GUWMsZrE7Rtb/view?usp=sharing',
  downloadUrl: 'https://drive.google.com/file/d/1T7oTxwTxZEjLTN5hump6Soc8nfNIRNml/view?usp=sharing',
  githubUrl: 'https://github.com/OmarAbouelkheirr/Nabra',
  highlights: [
    '100% Offline On-Device Inference (Zero Internet Permission)',
    'Fused CAM++ (75%) + ResNet34 (25%) Speaker Recognition (31 Reciters)',
    'INT8 Conformer-CTC Quran ASR (34.41 MiB) via Sherpa ONNX',
    'Deterministic Normalization & Smith-Waterman Uthmani Alignment',
    'Sequential Background Dart Isolate Orchestration',
  ],
  previewBlueprint: {
    eyebrow: 'Verified On-Device Pipeline',
    title: 'Dual-Engine Offline Quran AI',
    subtitle: '100% Local Execution · Zero Cloud API · Android Flutter + Kotlin',
    layers: [
      {
        label: 'Audio Capture & Native Decoding (Kotlin)',
        items: ['10s Microphone Capture', 'Audio / Video Import', 'Android Share Sheet', '16 kHz Mono PCM Decoder'],
      },
      {
        label: 'Engine 1 — Reciter Identification (Dart Isolate)',
        items: ['3D-Speaker CAM++ (75%)', 'WeSpeaker ResNet34 (25%)', '768-dim Weighted Fusion', 'Float16 OvR RBF-SVM (QSVM v3)'],
      },
      {
        label: 'Engine 2 — Passage Alignment (Dart Isolate)',
        items: ['INT8 Conformer-CTC (34.41 MiB)', 'Inverted n-gram Index', 'Smith-Waterman Alignment', 'Canonical Uthmani Corpus (6,236 Ayahs)'],
      },
    ],
    footerMeta: ['89.83% Accuracy (31 Reciters)', '87.88% Macro-F1', 'Sherpa ONNX CPU', '114 Surahs'],
  },
  detail: {
    overview:
      'Nabra is an applied Machine Learning and Arabic-first Android application that answers a simple question completely offline: who is reciting the Quran, and which Surah and Ayahs are being recited? It combines pretrained speaker embeddings, classical ML, Quran-specific speech recognition, and sequence alignment on-device without a backend or internet permission.',
    problem:
      'Identifying both the Quran reciter and exact recited passage from short noisy microphone recordings or shared media clips typically relies on cloud APIs, struggles with partial or repeated Ayahs, and risks displaying raw ASR errors instead of authentic Quranic text.',
    solution:
      'A dual-engine on-device inference architecture running sequentially in background Dart isolates via Sherpa ONNX: L2-normalized weighted fusion of CAM++ (75%) and ResNet34 (25%) speaker embeddings classified by an OvR RBF-SVM exported to compact float16 QSVM v3, paired with an INT8 Conformer-CTC Quran ASR model, inverted n-gram index, and Smith-Waterman local alignment against the canonical Uthmani corpus.',
    role:
      'ML & Mobile Software Engineer: built the speaker training and evaluation pipeline in Python, exported the compact float16 SVM scorer to native Dart, benchmarked Tiny vs. Small INT8 Quran ASR models, designed the normalization and Smith-Waterman alignment engine, and developed the offline Arabic-first Flutter & Kotlin Android app.',
    contributions: [
      {
        area: 'AI & Machine Learning Engineering',
        items: [
          'Built the Python training and evaluation pipeline for 31 enrolled reciters with recording deduplication, mislabeled-file filtering, and microphone/reverberation augmentation.',
          'Engineered the 768-dim L2-normalized weighted fusion of 3D-Speaker CAM++ (75%) and WeSpeaker ResNet34 (25%) scored by an OvR RBF-SVM (89.83% closed-set accuracy, 87.88% Macro-F1) with unknown-reciter rejection.',
          'Exported the scikit-learn OvR RBF-SVM into a compact float16 QSVM v3 binary format and implemented native Dart scoring.',
          'Benchmarked Tiny vs. Small INT8 Conformer-CTC Quran ASR models (34.41 MiB) for CPU inference via Sherpa ONNX.',
        ],
      },
      {
        area: 'Algorithms & Quranic Text Alignment',
        items: [
          'Designed deterministic Quran text normalization, an inverted word/bigram/trigram index, and Smith-Waterman local sequence alignment across all 114 Surahs (6,236 Ayahs).',
          'Handled partial Ayahs, consecutive Ayah ranges, Basmala prefixes, repeated phrases, and non-Quran rejection without surfacing raw ASR errors.',
        ],
      },
      {
        area: 'Mobile Development (Flutter & Kotlin)',
        items: [
          'Implemented native Kotlin Android audio decoding from microphone, local audio/video files, and Android Share Sheet into 16 kHz mono PCM.',
          'Orchestrated sequential background Dart isolates to control CPU contention and peak mobile memory while keeping the Arabic RTL UI responsive.',
          'Built local recognition history and Arabic RTL typography (Cairo UI + Amiri Quran) with light and dark themes.',
        ],
      },
    ],
    stack: [
      'Flutter',
      'Dart',
      'Kotlin',
      'Sherpa ONNX',
      '3D-Speaker CAM++',
      'WeSpeaker ResNet34',
      'Conformer-CTC INT8',
      'scikit-learn (OvR RBF-SVM)',
      'Smith-Waterman Alignment',
      'Python',
      'FastAPI',
      'FFmpeg',
    ],
    features: [
      '100% offline on-device recognition with no internet permission or cloud API required',
      'Reciter recognition across 31 enrolled reciters (89.83% closed-set accuracy, 87.88% Macro-F1) with unknown-reciter rejection',
      'Surah and Ayah passage identification supporting partial Ayahs and consecutive Ayah ranges across all 114 Surahs (6,236 Ayahs)',
      'Displays authentic canonical Uthmani Quran text from the local dataset rather than raw ASR output',
      'Handles ambiguous and repeated Quran phrases without forcing false single-location matches',
      'Supports 10-second microphone recording, local audio/video import, and Android Share Sheet media sharing',
      'Local recognition history storing past results and Quran references without rerunning inference',
      'Arabic-first RTL interface with Cairo UI typography, Amiri Quran typography, and light/dark themes',
    ],
    featureGroups: [
      {
        group: 'Offline Reciter Recognition',
        items: [
          '100% on-device recognition with zero internet permission or cloud API dependency.',
          'Identifies 31 enrolled reciters (89.83% closed-set accuracy, 87.88% Macro-F1) with confidence-based unknown-reciter rejection.',
        ],
      },
      {
        group: 'Quranic Passage Identification',
        items: [
          'Matches partial Ayahs and consecutive Ayah ranges across all 114 Surahs (6,236 Ayahs).',
          'Displays authentic canonical Uthmani text from the local dataset instead of raw ASR transcripts, and flags ambiguous repeated phrases.',
        ],
      },
      {
        group: 'Mobile Capture & UX',
        items: [
          'Supports 10-second microphone recording, local audio/video import, and Android Share Sheet media sharing.',
          'Stores local recognition history for instant review without re-running inference, in an Arabic-first RTL interface (Cairo + Amiri).',
        ],
      },
    ],
    architecture: [
      'Native Android audio decoding converting microphone, audio, video, or shared media into 16 kHz mono PCM',
      'Reciter engine: 3D-Speaker CAM++ (75%) and WeSpeaker ResNet34 (25%) 768-dim weighted fusion scored by native Dart float16 OvR RBF-SVM with rejection threshold',
      'Passage engine: INT8 Conformer-CTC Quran ASR (34.41 MiB) running on Sherpa ONNX CPU',
      'Deterministic Quran normalization, inverted word/bigram/trigram index, and Smith-Waterman local sequence alignment',
      'Sequential background Dart isolate orchestration merging independent engine results into unified UI and local history',
    ],
    architectureDiagram: {
      summary:
        'Native Kotlin audio decoding feeds 16 kHz mono PCM into two sequential background Dart isolates running Sherpa ONNX CPU inference, native Dart SVM scoring, and Smith-Waterman Quran alignment.',
      layers: [
        {
          label: 'Audio Ingestion (Kotlin / Android)',
          nodes: [
            { name: 'Capture & Share Inputs', detail: '10s microphone recording, local audio/video files, Android Share Sheet', badge: 'Input' },
            { name: 'Native PCM Decoder', detail: 'Normalizes media streams into 16 kHz mono PCM buffers on-device', badge: 'Kotlin' },
          ],
        },
        {
          label: 'Sequential Background Inference (Dart Isolates)',
          nodes: [
            { name: 'Reciter Engine', detail: 'CAM++ (75%) + ResNet34 (25%) 768-dim fusion → native Dart float16 OvR RBF-SVM (QSVM v3)', badge: 'Isolate 1' },
            { name: 'Passage ASR Engine', detail: 'INT8 Conformer-CTC Quran ASR (34.41 MiB) on Sherpa ONNX CPU', badge: 'Isolate 2' },
          ],
        },
        {
          label: 'Verification & Local Persistence',
          nodes: [
            { name: 'Text Alignment Engine', detail: 'Deterministic normalization, inverted n-gram index, Smith-Waterman vs. 6,236 Uthmani Ayahs', badge: 'Corpus' },
            { name: 'Flutter RTL UI & History', detail: 'Unified reciter + canonical Uthmani output cached in local history', badge: 'App' },
          ],
        },
      ],
    },
    decisions: [
      {
        title: '100% Offline On-Device Inference Instead of Cloud APIs',
        context: 'Users often want to identify a Quran recitation from a short clip or live audio without depending on connectivity or external servers.',
        constraint: 'Mobile CPUs and RAM are tightly constrained compared to server GPUs, and APK size must stay practical.',
        decision: 'Ran both speaker embedding extraction and INT8 Conformer-CTC ASR locally through Sherpa ONNX without any internet permission.',
        reasoning: 'Eliminates network latency, cloud inference costs, and server operational overhead while guaranteeing offline privacy.',
        tradeoffs: 'Requires INT8 quantization, compact model exports, and sequential execution to avoid exhausting mobile memory.',
        outcome: 'Fully self-contained Android APK with zero network dependency.',
      },
      {
        title: 'Compact Float16 QSVM v3 Binary Export with Native Dart Scoring',
        context: 'Fused 768-dim speaker embeddings (CAM++ 75% + ResNet34 25%) were trained and evaluated using scikit-learn’s OvR RBF-SVM in Python.',
        constraint: 'Shipping a Python runtime on Android is impractical, and raw float32 support vectors inflate asset size.',
        decision: 'Exported the trained OvR RBF-SVM into a custom compact float16 binary format (QSVM v3) and implemented the RBF kernel scorer directly in Dart.',
        reasoning: 'Removes Python runtime dependencies while keeping support vector weights small and fast to evaluate on-device.',
        tradeoffs: 'Requires maintaining a custom binary serialization format and verifying numerical parity between Python and Dart.',
        outcome: 'Achieved 89.83% closed-set accuracy and 87.88% Macro-F1 across 31 enrolled reciters on-device.',
      },
      {
        title: 'Aligning Raw ASR Output Against the Canonical Uthmani Corpus',
        context: 'Speech recognition models inevitably produce minor spelling or phonetic errors on noisy mobile recordings.',
        constraint: 'Displaying raw ASR text for Quranic verses is unacceptable because even single-character errors distort sacred text.',
        decision: 'Passed ASR transcripts through deterministic normalization, an inverted n-gram index, and Smith-Waterman local alignment to retrieve canonical Uthmani text from the local dataset.',
        reasoning: 'Guarantees that displayed Ayahs always come from the verified Uthmani corpus while tolerating partial verses, Basmala prefixes, and minor ASR noise.',
        tradeoffs: 'Repeated phrases across Surahs can remain genuinely ambiguous and must be surfaced honestly rather than forced to a single guess.',
      },
    ],
    structuredChallenges: [
      {
        title: 'Controlling Peak Mobile RAM and CPU Contention',
        difficulty: 'Running two speaker-embedding models plus a Conformer-CTC ASR model simultaneously on mobile hardware causes UI jank and memory spikes.',
        approach: 'Decoupled the two inference pipelines and moved execution off the main UI isolate.',
        solution: 'Orchestrated the reciter and passage engines sequentially inside background Dart isolates and merged their outputs into the UI.',
        outcome: 'Responsive UI during inference with controlled peak memory usage on Android devices.',
      },
      {
        title: 'Handling Partial Ayahs, ASR Noise, and Repeated Quranic Phrases',
        difficulty: 'Short 10-second clips frequently start mid-verse, include Basmala prefixes, contain ASR typos, or match phrases that appear in multiple Surahs.',
        approach: 'Used candidate retrieval followed by gap-tolerant local sequence alignment rather than exact string matching.',
        solution: 'Built deterministic Arabic normalization, an inverted word/bigram/trigram index, and Smith-Waterman local alignment with ambiguity detection and non-Quran rejection.',
        outcome: 'Accurate passage identification across 114 Surahs (6,236 Ayahs) without forcing false single-location matches.',
      },
      {
        title: 'Preventing Data Leakage During Reciter Model Training',
        difficulty: 'Duplicate recordings, mislabeled audio files, and studio-only samples inflate offline accuracy while failing on real microphone input.',
        approach: 'Cleaned dataset splits strictly before training and simulated real-world capture acoustics.',
        solution: 'Applied recording deduplication, mislabeled-file filtering, and microphone/reverberation augmentation in the Python training pipeline.',
        outcome: 'Reliable generalization to real phone microphone and shared media clips.',
      },
    ],
    challenges: [
      'Limiting CPU contention and peak memory on mobile by running the two heavy inference engines sequentially off the UI thread',
      'Exporting scikit-learn OvR RBF-SVM into a compact float16 QSVM v3 binary format with native Dart scoring',
      'Tolerating ASR transcription errors, incomplete Ayahs, Basmala prefixes, and repeated phrases while rejecting non-Quran audio',
      'Preventing data leakage during speaker training through recording deduplication, mislabeled-file filtering, and microphone/reverberation augmentation',
    ],
    resultsAndLessons: {
      results: [
        'Achieved 89.83% closed-set accuracy and 87.88% Macro-F1 across 31 enrolled reciters with unknown-reciter rejection.',
        'Delivered a 100% offline Android APK with a 34.41 MiB INT8 Conformer-CTC model and full 114-Surah (6,236 Ayahs) Uthmani alignment.',
      ],
      lessons: [
        'For mobile AI, system engineering—quantization, isolate orchestration, and memory ceilings—matters as much as model selection.',
        'Combining neural ASR with deterministic sequence alignment (Smith-Waterman) provides strong correctness guarantees when raw neural output is unsafe to display directly.',
      ],
    },
    screenshots: [],
  },
}

const projectLinkOverrides: Record<string, Pick<PortfolioProject, 'demoUrl' | 'githubUrl'>> = {
  eventhub: {
    demoUrl: 'http://onlineticketing.runasp.net/',
    githubUrl: 'https://github.com/OmarAbouelkheirr/EventTicketingSystem',
  },
  cinemaverse: {
    demoUrl: undefined,
    githubUrl: 'https://github.com/OmarAbouelkheirr/CinemaVerse',
  },
  taskmint: {
    demoUrl: undefined,
    githubUrl: undefined,
  },
  dvld: {
    demoUrl: undefined,
    githubUrl: 'https://github.com/OmarAbouelkheirr/Driving-Vehicles-and-Licenses-Department-System',
  },
  'blood-bank': {
    demoUrl: undefined,
    githubUrl: 'https://github.com/OmarAbouelkheirr/BBMS-Project',
  },
  'how-to-train-your-ai': {
    demoUrl: undefined,
    githubUrl: 'https://github.com/OmarAbouelkheirr/HowToTrainYourAI-Game',
  },
  'keyword-guard': {
    demoUrl: undefined,
    githubUrl: undefined,
  },
  'study-tracker': {
    demoUrl: 'https://devsclubtracker.tryasp.net/',
    githubUrl: 'https://github.com/OmarAbouelkheirr/StudyTracker',
  },
  'kau-medreg': {
    demoUrl: undefined,
    githubUrl: undefined,
  },
  uniconnect: {
    demoUrl: 'https://graduation-team-builder.vercel.app/',
    githubUrl: 'https://github.com/OmarAbouelkheirr/graduation-team-builder',
  },
}

const projectMetaOverrides: Record<string, Pick<PortfolioProject, 'productType' | 'roleShort'>> = {
  eventhub: { productType: 'Event Ticketing Platform', roleShort: 'Team Lead & Lead Backend Engineer' },
  cinemaverse: { productType: 'Cinema Booking & Operations Platform', roleShort: 'Backend Engineer' },
  taskmint: { productType: 'Production Telegram Mini App', roleShort: 'Full-Stack Product Engineer' },
  dvld: { productType: 'Enterprise Desktop System', roleShort: 'Software Engineer' },
  'blood-bank': { productType: 'Medical Inventory Desktop System', roleShort: 'Co-Developer' },
  'how-to-train-your-ai': { productType: 'Unity 6 First-Person Game', roleShort: 'Gameplay Contributor' },
  'keyword-guard': { productType: 'Arabic NLP Moderation Bot', roleShort: 'Sole Creator' },
  'study-tracker': { productType: 'Student Productivity Web App', roleShort: 'Full-Stack Developer' },
  'kau-medreg': { productType: 'University Registration Bot', roleShort: 'Developer' },
  uniconnect: { productType: 'Team Matching Web Platform', roleShort: 'Full-Stack Developer' },
}

export const FEATURED_ID = 'taqyeem'

export const projects: PortfolioProject[] = [
  taqyeemProject,
  baleghProject,
  nabraProject,
  ...(baseProjects
    .filter((project) => project.id !== 'masar')
    .map((project) => ({
      ...project,
      featured: false,
      ...(projectLinkOverrides[project.id] ?? {}),
      ...(projectMetaOverrides[project.id] ?? {}),
    })) as PortfolioProject[]),
]

export function getFeaturedProjects(list: PortfolioProject[] = projects): PortfolioProject[] {
  return list
    .filter((project) => project.featured)
    .sort((a, b) => (a.featuredOrder ?? 999) - (b.featuredOrder ?? 999))
}

export function getOtherProjects(list: PortfolioProject[] = projects): PortfolioProject[] {
  return list.filter((project) => !project.featured)
}

export function findProject(id: string | undefined): PortfolioProject | undefined {
  if (!id) return undefined
  return projects.find((project) => project.id === id)
}

export function getNextProject(currentId: string, list: PortfolioProject[] = projects): PortfolioProject | undefined {
  const index = list.findIndex((project) => project.id === currentId)
  if (index === -1 || list.length < 2) return undefined
  return list[(index + 1) % list.length]
}

const projectCoverOverrides: Record<string, string> = {
  balegh: baleghCoverImage,
  'how-to-train-your-ai': howToTrainAICoverImage,
}

const projectScreenshotOverrides: Record<string, ProjectScreenshot[]> = {
  balegh: baleghScreenshots,
  'how-to-train-your-ai': howToTrainAIScreenshots,
}

export function getProjectCover(projectId: string): string | undefined {
  return projectCoverOverrides[projectId] ?? getProjectCoverImage(projectId)
}

export function getProjectGalleryScreenshots(projectId: string): ProjectScreenshot[] {
  return projectScreenshotOverrides[projectId] ?? getProjectScreenshots(projectId)
}
