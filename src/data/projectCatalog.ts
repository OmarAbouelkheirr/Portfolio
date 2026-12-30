import { projects as baseProjects } from './portfolioData.ts'
import type { Project, ProjectDetail } from './portfolioData.ts'

export interface PortfolioProjectDetail extends ProjectDetail {
  features?: string[]
}

export interface PortfolioProject extends Omit<Project, 'detail'> {
  detail: PortfolioProjectDetail
}

const baleghProject: PortfolioProject = {
  id: 'balegh',
  title: 'Balegh',
  category: 'Web & SaaS',
  year: '2026',
  tags: ['.NET 10', 'Angular 20', 'PostgreSQL', 'Redis', 'Docker', 'AWS', 'SSR', 'RBAC'],
  summary:
    'Production Arabic-first LMS for Qudrat and Tahsili preparation, combining course delivery, quizzes, protected learning content, permission-based administration, and AWS-backed infrastructure.',
  featured: true,
  demoUrl: 'https://balegh-academy.com/',
  detail: {
    overview:
      'Balegh is a live Arabic-first learning platform built for Qudrat quantitative/verbal and Tahsili preparation. It brings the public course catalog, student learning experience, course administration, quizzes, files, access management, and operational tooling into one production system.',
    problem:
      'The platform needed to deliver structured Arabic learning content with a strong RTL experience while keeping lessons, files, quizzes, results, and administrative operations secure and manageable. It also had to be deployable as a real production product rather than a demo application.',
    solution:
      'A single-tenant modular-monolith backend built with ASP.NET Core 10 and PostgreSQL, paired with an Angular 20 SSR/hydrated frontend. Redis supports caching and rate-limiting concerns, NSwag keeps the frontend API client aligned with the backend contract, and the production stack runs in Docker behind Nginx on AWS with S3-backed file storage.',
    role:
      'Product & Full-Stack Engineer: designed the backend architecture and domain workflows, implemented authentication, permission-based authorization, learning and administration APIs, database persistence, and production infrastructure, while also building the Angular frontend, Arabic-first RTL user experience, student and admin workflows, SSR/hydration, and frontend-backend integration.',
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
    architecture: [
      'ASP.NET Core 10 modular monolith split into Identity, Student, Admin, Notifications, and Background Jobs modules',
      'PostgreSQL persistence through Entity Framework Core with ASP.NET Core Identity for users and roles',
      'Angular 20 application with SSR, hydration, standalone components, and generated NSwag API clients',
      'Redis for distributed caching, rate-limit state, and operational coordination',
      'Docker Compose deployment on AWS EC2 behind Nginx, with S3 used for platform files and media',
    ],
    challenges: [
      'Building a polished Arabic-first RTL experience across public, student, and admin workflows',
      'Keeping authorization enforced consistently for protected lessons, files, quizzes, results, and admin operations',
      'Designing secure access-token and refresh-token rotation without exposing long-lived credentials to browser storage',
      'Keeping the frontend/backend contract synchronized while the product evolved quickly',
      'Hardening the application and infrastructure for an actual public production launch',
    ],
    screenshots: [],
  },
}

const nabraProject: PortfolioProject = {
  id: 'nabra',
  title: 'Nabra',
  category: 'AI & ML',
  year: '2026',
  tags: ['Flutter', 'On-Device AI', 'Sherpa ONNX', 'CAM++', 'ResNet34', 'Conformer-CTC', 'RBF-SVM', 'Python'],
  summary:
    '100% offline Android app that identifies Quran reciters (CAM++ + ResNet34 + RBF-SVM) and recited Surah & Ayahs (Conformer-CTC + Smith-Waterman) on-device via Sherpa ONNX and Flutter.',
  videoUrl: 'https://drive.google.com/file/d/1Li4O_cZ82DCyJn3Tnwp_GUWMsZrE7Rtb/view?usp=sharing',
  downloadUrl: 'https://drive.google.com/file/d/1T7oTxwTxZEjLTN5hump6Soc8nfNIRNml/view?usp=sharing',
  githubUrl: 'https://github.com/OmarAbouelkheirr/Nabra',
  detail: {
    overview:
      'Nabra is an applied Machine Learning and Arabic-first Android application that answers a simple question completely offline: who is reciting the Quran, and which Surah and Ayahs are being recited? It combines pretrained speaker embeddings, classical ML, Quran-specific speech recognition, and sequence alignment on-device without a backend or internet permission.',
    problem:
      'Identifying both the Quran reciter and exact recited passage from short noisy microphone recordings or shared media clips typically relies on cloud APIs, struggles with partial or repeated Ayahs, and risks displaying raw ASR errors instead of authentic Quranic text.',
    solution:
      'A dual-engine on-device inference architecture running sequentially in background Dart isolates via Sherpa ONNX: L2-normalized weighted fusion of CAM++ (75%) and ResNet34 (25%) speaker embeddings classified by an OvR RBF-SVM exported to compact float16 QSVM v3, paired with an INT8 Conformer-CTC Quran ASR model, inverted n-gram index, and Smith-Waterman local alignment against the canonical Uthmani corpus.',
    role:
      'ML & Mobile Software Engineer: built the speaker training and evaluation pipeline in Python, exported the compact float16 SVM scorer to native Dart, benchmarked Tiny vs. Small INT8 Quran ASR models, designed the normalization and Smith-Waterman alignment engine, and developed the offline Arabic-first Flutter & Kotlin Android app.',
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
    architecture: [
      'Native Android audio decoding converting microphone, audio, video, or shared media into 16 kHz mono PCM',
      'Reciter engine: 3D-Speaker CAM++ (75%) and WeSpeaker ResNet34 (25%) 768-dim weighted fusion scored by native Dart float16 OvR RBF-SVM with rejection threshold',
      'Passage engine: INT8 Conformer-CTC Quran ASR (34.41 MiB) running on Sherpa ONNX CPU',
      'Deterministic Quran normalization, inverted word/bigram/trigram index, and Smith-Waterman local sequence alignment',
      'Sequential background Dart isolate orchestration merging independent engine results into unified UI and local history',
    ],
    challenges: [
      'Limiting CPU contention and peak memory on mobile by running the two heavy inference engines sequentially off the UI thread',
      'Exporting scikit-learn OvR RBF-SVM into a compact float16 QSVM v3 binary format with native Dart scoring',
      'Tolerating ASR transcription errors, incomplete Ayahs, Basmala prefixes, and repeated phrases while rejecting non-Quran audio',
      'Preventing data leakage during speaker training through recording deduplication, mislabeled-file filtering, and microphone/reverberation augmentation',
    ],
    screenshots: [],
  },
}

const taqyeemProject: PortfolioProject = {
  id: 'taqyeem',
  title: 'Taqyeem',
  category: 'Web & SaaS',
  year: '2026',
  tags: ['.NET 10', 'Angular 22', 'Flutter', 'PostgreSQL', 'SignalR', 'MCP Server', 'Multi-Tenant SaaS', 'Docker'],
  summary:
    'Multi-tenant Arabic-first educational assessment platform combining teacher question banks, KaTeX/MathLive equations, student mistake-practice, guardian result lookup, a Teacher MCP server, and a protected-exam Flutter Android companion.',
  demoUrl: 'https://taqyeem.systems/',
  detail: {
    overview:
      'Taqyeem is a full-stack, multi-tenant Arabic-first assessment SaaS platform built for teachers, students, guardians, and platform administrators. It brings question bank authoring, assessment lifecycle management, automatic grading and analytics, mistake-based practice, AI client integration via a scoped Teacher MCP server, and a native Android protected-exam companion into one unified system.',
    problem:
      'Educators needed a reliable Arabic RTL assessment platform supporting math and chemistry equations, bulk CSV question import, flexible grading/review policies, guardian progress lookup, and secure exam delivery without sacrificing tenant isolation or operational resilience.',
    solution:
      'A multi-tenant ASP.NET Core 10 and PostgreSQL backend paired with an Angular 22 web workspace, SignalR real-time notifications, a stateless Streamable HTTP MCP server for AI-assisted teacher workflows, and a Flutter Android companion app using short-lived hashed handoff tickets and FLAG_SECURE for protected exams—deployed via Docker Compose behind Caddy with pgBackRest S3 WAL archiving.',
    role:
      'Full-Stack & Product Engineer: architected the multi-tenant .NET 10 backend, PostgreSQL schema, authentication/authorization schemes, Teacher MCP server, Angular 22 RTL web platform, Flutter Android protected-exam companion, and containerized production deployment.',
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
    architecture: [
      'Multi-tenant ASP.NET Core 10 API with role/tenant isolation across Platform Admin, Teacher, Student, and Guardian flows',
      'Angular 22 Arabic-first RTL frontend with shared design-token enforcement, KaTeX/MathLive formula editor, and SignalR client',
      'Stateless Streamable HTTP MCP endpoint authenticated via scoped, revocable Teacher Bearer tokens',
      'Flutter Android companion using HTTPS App Links, QR handoff, single-use hashed tickets, and filtered unique PostgreSQL session index',
      'Production Docker Compose stack behind Caddy automatic HTTPS, with PostgreSQL continuous WAL archiving to S3 via pgBackRest',
    ],
    challenges: [
      'Enforcing strict tenant and role isolation across web JWTs, Teacher MCP Bearer tokens, and dedicated MobileExam session tokens',
      'Designing race-safe single-session protected exam ticket redemption and recovery without losing saved student answers or server deadlines',
      'Supporting bidirectional Arabic RTL layouts alongside left-to-right KaTeX/MathLive mathematical and chemical formulas',
      'Hardening production deployment with non-root containers, internal database networking, automated pgBackRest backups, and Playwright visual/E2E verification',
    ],
    screenshots: [],
  },
}

const platfitProject: PortfolioProject = {
  id: 'platfit',
  title: 'PlatFit',
  category: 'Web & SaaS',
  year: '2026',
  tags: ['.NET 10', 'ASP.NET Core', 'PostgreSQL', 'Redis', 'SignalR', 'Hangfire', 'Firebase FCM', 'Docker'],
  summary:
    'Fitness coaching platform connecting coaches and trainees through workout and nutrition plans, subscriptions, chat, and progress tracking. Published on Google Play.',
  storeUrl: 'https://play.google.com/store/apps/details?id=com.app.platfit',
  detail: {
    overview:
      'PlatFit is a live fitness coaching platform. Coaches publish packages, assign workout and nutrition plans, and follow each trainee, while trainees follow a daily program, log their progress, and talk to their coach in one mobile app. An admin panel covers platform operations.',
    problem:
      'Coaches need one place to manage plans, subscriptions, and follow-up, while trainees need a clear daily program.',
    solution:
      'An ASP.NET Core modular monolith serving a Flutter app and an Angular admin panel, with SignalR chat, scheduled jobs, and push notifications.',
    role:
      'Backend Engineer at Bego, within a team: translated client requirements into business rules and built most of the plan, subscription, and tracking features. The Flutter app and Angular admin panel were built by teammates.',
    stack: [
      '.NET 10',
      'ASP.NET Core',
      'Entity Framework Core',
      'PostgreSQL',
      'Redis',
      'SignalR',
      'Hangfire',
      'Firebase FCM',
      'Amazon S3',
      'NSwag',
      'Docker',
      'Nginx',
      'xUnit',
    ],
    features: [
      'Workout and nutrition plans with start and end dates, and meal alternatives',
      'Daily workout and meal logging with commitment tracking',
      'Coach packages, subscription approval, and free-invite limits',
      'Custom forms, tasks, meetings, and a unified calendar',
      'Real-time chat, push notifications, and automated messages',
      'Coach referrals and an admin panel',
    ],
    architecture: [
      'ASP.NET Core modular monolith split into Identity, Client, Coach, Admin, Messaging, Notifications, and Background Jobs modules',
      'One API behind Nginx serving both the Flutter app and the Angular admin panel',
      'PostgreSQL through Entity Framework Core, with Redis for caching and Amazon S3 for media',
      'SignalR hub for live chat, with Firebase Cloud Messaging for push notifications',
      'Hangfire jobs running inside the API for meeting alerts, automated messages, and subscription and plan expiry',
    ],
    challenges: [
      'Allowing only one active and one pending subscription per trainee',
      'Keeping user claims in sync when a subscription changes status',
      'Preventing scheduled meeting alerts from being missed when a job runs late',
      "Resolving each day's workout from the plan's start date",
    ],
    screenshots: [],
  },
}

const rebootProject: PortfolioProject = {
  id: 'reboot',
  title: 'REBOOT',
  category: 'Games',
  year: '2026',
  tags: ['React Three Fiber', 'TypeScript', 'Python', 'FastAPI', 'LangGraph', 'QLoRA', 'Cloudflare Workers'],
  summary:
    '3D city-builder that teaches programming, with an AI tutor that guides players without giving away the answer. Top 10 of 188 teams at the AI Summit 2026 Hackathon.',
  demoUrl: 'https://reboot-game.3mora-tech.workers.dev/landing',
  videoUrl: 'https://youtu.be/527m196pvR4',
  // GitHub redirects this URL after the planned repo rename.
  githubUrl: 'https://github.com/OmarAbouelkheirr/REbuilt',
  detail: {
    overview:
      'REBOOT is a browser game built for the AI Summit 2026 Hackathon, where it placed in the top 10 of 188 teams. Players rebuild a dark city by programming its carts, buildings, and residents across nine chapters. They can start with cards, move to blocks, and end up writing code, while HUB, the in-game AI tutor, helps when they get stuck.',
    problem:
      'Beginners need help at the moment they get stuck, but an AI assistant that hands over the solution takes the learning away.',
    solution:
      'A 3D game with editors for different levels, paired with an AI tutor that reads the live game state, raises its help one step at a time, and has guarded replies checked for leaked answers.',
    role:
      'AI & Game Engineer, within a team: built the HUB tutor server and its connection to the game, HUB voice, the fine-tuned tutor model, and the block and adaptive code editors. The 3D city, Arabic code mode, and My Journey were led by a teammate.',
    stack: [
      'React',
      'TypeScript',
      'Three.js / React Three Fiber',
      'Zustand',
      'Blockly',
      'CodeMirror 6',
      'Python',
      'FastAPI',
      'WebSocket',
      'LangGraph',
      'LiteLLM',
      'Qwen2.5-1.5B + QLoRA',
      'llama.cpp',
      'SQLite / Cloudflare D1',
      'Cloudflare Workers',
      'Vitest, Playwright, pytest',
    ],
    features: [
      'Nine chapters, from sequences and loops to functions, lists, and error handling, plus Free Play',
      'Cards, blocks, guided, and text editors, suggested by experience and adjusted to performance',
      'REBOOT Script in English or Egyptian Arabic, with a right-to-left code editor',
      'HUB tutor that reads the program, errors, and execution trace, by chat or voice',
      'Step-by-step runs with line highlighting and a trace',
      'My Journey: a read-only view of the saved city, with progress and a parent summary',
    ],
    architecture: [
      'React Three Fiber game client that runs the simulation and player programs locally, so the campaign works without the AI server',
      'FastAPI server connected over WebSocket, with a LangGraph loop coordinating model calls, tools, and reply review',
      'Semantic router that picks a Guide, Tutor, or Debugger mode, each with its own tools',
      'Shared contract of 12 tools for reading the game state and pointing to the interface',
      'Player memory in SQLite locally and D1 on Cloudflare, with the game and server hosted on Workers',
      'Separate experimental model: Qwen2.5-1.5B fine-tuned with QLoRA and run on CPU with llama.cpp, not yet wired into the game',
    ],
    challenges: [
      'Helping a stuck player without revealing the solution, using a hint ladder and a reply guard',
      'Cutting token use per turn while keeping HUB aware of the current game state',
      'Stopping a small model from inventing facts: good replies rose from 32% to 68% on 150 new questions in a blind test against the base model',
      'Accepting different valid programs for the same task instead of one fixed answer',
    ],
    screenshots: [],
  },
}

const hubTutorProject: PortfolioProject = {
  id: 'reboot-hub-tutor',
  title: 'REBOOT HUB Tutor',
  category: 'AI & ML',
  year: '2026',
  tags: ['Qwen2.5-1.5B', 'QLoRA', 'PEFT', 'Transformers', 'GGUF', 'llama.cpp', 'Python'],
  summary:
    'Small tutor model for the game REBOOT, fine-tuned from Qwen2.5-1.5B with QLoRA. It runs offline on a CPU and raised good replies from 32% to 68% in a blind test.',
  modelUrl: 'https://huggingface.co/dev3mora/reboot-hub-tutor',
  githubUrl: 'https://github.com/OmarAbouelkheirr/REbuilt/tree/main/ml/hub-tutor',
  detail: {
    overview:
      "REBOOT HUB Tutor is an experimental English model for HUB, the AI tutor in the programming game REBOOT. It handles the easy, repetitive questions: what to do next, mission facts, and first-level lesson help. It is published on Hugging Face as a GGUF file and a LoRA adapter, and is not wired into the game yet.",
    problem:
      'Many player questions are simple, but each one costs a cloud call. A small base model is cheaper, yet it invents facts about the game.',
    solution:
      'Fine-tune a 1.5B model to answer only from mission facts placed in the prompt, admit when a detail is missing, and leave concepts and debugging to the cloud tutor.',
    role:
      'ML Engineer: built and checked the dataset, trained the model, ran the blind evaluation and error analysis, compared it with the cloud tutor, and published it.',
    stack: [
      'Python',
      'PyTorch',
      'Transformers',
      'PEFT',
      'bitsandbytes',
      'Qwen2.5-1.5B-Instruct',
      'QLoRA (4-bit NF4)',
      'llama.cpp',
      'GGUF Q4_K_M',
      'Hugging Face Hub',
    ],
    features: [
      'Three modes: next step, lesson clarification, and concept explanation',
      'Median reply time of 1.6 s on a desktop CPU, with no GPU or internet',
      'File of about 1 GB for llama.cpp, LM Studio, or Ollama',
      'Admits missing details: 39 of 50 unanswerable questions, against 1 for the base model',
      'Model card with the exact prompt format, results, and limitations',
    ],
    architecture: [
      'Dataset of 600 training and 100 validation examples over 50 mission and concept groups, with facts traced to the game code',
      'Builder check that rejects any reply containing a number missing from its facts',
      'QLoRA training for 14.4 minutes on an RTX 2060 with 6 GB, keeping the checkpoint with the best validation loss',
      'Adapter merged and quantized to Q4_K_M GGUF for CPU use with llama.cpp',
      'Blind A/B evaluation on 150 new questions, graded by an LLM, with a second reader agreeing on 84 of 90 replies',
    ],
    challenges: [
      'The first version learned the style but invented facts on new missions, so the second puts the facts in the prompt',
      'Concept explanations did not improve (18 to 17 of 36), so they stay with the cloud tutor',
      '27 test questions were close to training ones; on the other 123, good replies still rose from 32% to 63%',
      'Some correct replies still end with an invented extra step, so they need checking before reaching players',
    ],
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

export const FEATURED_ID = 'balegh'

const LIVE_PROJECT_IDS = new Set([
  'balegh',
  'taqyeem',
  'platfit',
  'reboot',
  'nabra',
  'taskmint',
  'study-tracker',
  'keyword-guard',
  'kau-medreg',
])

export const projects: PortfolioProject[] = [
  baleghProject,
  taqyeemProject,
  platfitProject,
  rebootProject,
  hubTutorProject,
  nabraProject,
  ...(baseProjects
    .filter((project) => project.id !== 'masar')
    .map((project) => ({
      ...project,
      ...(projectLinkOverrides[project.id] ?? {}),
    })) as PortfolioProject[]),
].map((project) => ({ ...project, live: LIVE_PROJECT_IDS.has(project.id) }))

export function findProject(id: string | undefined): PortfolioProject | undefined {
  if (!id) return undefined
  return projects.find((project) => project.id === id)
}
